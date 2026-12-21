/* Live OpenStreetMap search for hospitals and AEDs (ports iOS locators; Overpass instead of Apple Maps / bundled file) */
(function () {
  var S = D.S, EP = ['https://overpass.openstreetmap.fr/api/interpreter', 'https://overpass-api.de/api/interpreter', 'https://overpass.kumi.systems/api/interpreter'];
  var KIND = document.body.getAttribute('data-kind'), HOSP = KIND === 'hospital';
  var map, me, markers = [], marks = {};
  function dist(a, b, c, d) { var R = 6371000, r = Math.PI / 180, x = (c - a) * r, y = (d - b) * r, h = Math.sin(x / 2) * Math.sin(x / 2) + Math.cos(a * r) * Math.cos(c * r) * Math.sin(y / 2) * Math.sin(y / 2); return 2 * R * Math.asin(Math.sqrt(h)); }
  function fmt(m) { return m < 1000 ? Math.round(m) + ' m' : (m / 1000).toFixed(1) + ' km'; }
  function q(lat, lon, r) {
    var f = HOSP ? 'amenity"="hospital' : 'emergency"="defibrillator';
    var a = '["' + f + '"](around:' + r + ',' + lat + ',' + lon + ')';
    return '[out:json][timeout:25];(node' + a + ';way' + a + ';);out center 200;';
  }
  function ask(i, query) {
    if (i >= EP.length) return Promise.reject(new Error('all servers busy'));
    var ctl = new AbortController(), t = setTimeout(function () { ctl.abort(); }, 15000);
    return fetch(EP[i] + '?data=' + encodeURIComponent(query), { signal: ctl.signal }).then(function (r) { clearTimeout(t); return r.json(); })
      .then(function (j) { if (!j || !j.elements) throw 0; return j.elements; }).catch(function () { clearTimeout(t); return ask(i + 1, query); });
  }
  function status(t, err) { var e = document.getElementById('status'); e.textContent = t; e.style.color = err ? '#ff3b30' : ''; }
  function render(items) {
    markers.forEach(function (m) { map.removeLayer(m); }); markers = []; marks = {};
    var nm = document.getElementById('near'), all = document.getElementById('all');
    if (!items.length) { nm.innerHTML = ''; all.innerHTML = ''; status(HOSP ? 'No hospitals found nearby.' : S.aeds_none_nearby, true); return; }
    function row(it, i, badge) {
      return '<div class="mrow res" data-i="' + i + '"><div class="sq" style="background:' + (HOSP ? '#0a84ff' : '#34c759') + '">' + icon(HOSP ? 'medbag' : 'heart') + '</div><div class="grow"><div class="t">' + esc(it.name) + (badge ? ' <span class="badge">NEAREST</span>' : '') + '</div><div class="s">' + esc(it.sub) + '</div></div><div class="d">' + fmt(it.d) + '</div></div>';
    }
    nm.innerHTML = '<div class="sec">' + (HOSP ? S.hospitals_nearest : S.aeds_nearest) + '</div><div class="glass">' + row(items[0], 0, true) + '</div>';
    all.innerHTML = '<div class="sec">' + (HOSP ? S.hospitals_all_nearby : S.aeds_all_nearby) + ' (' + items.length + ')</div><div class="glass">' + items.map(function (it, i) { return row(it, i, false); }).join('') + '</div>';
    items.forEach(function (it, i) { var m = L.marker([it.lat, it.lon]).addTo(map).bindPopup('<b>' + esc(it.name) + '</b><br>' + fmt(it.d)); markers.push(m); marks[i] = m; });
    var b = L.latLngBounds([[me[0], me[1]]].concat(items.slice(0, 5).map(function (x) { return [x.lat, x.lon]; }))); map.fitBounds(b.pad(0.25));
    status('Live results from OpenStreetMap'); window._items = items;
  }
  function search(lat, lon) {
    me = [lat, lon]; if (!map) { map = L.map('map', { zoomControl: false }).setView(me, 14); L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© OpenStreetMap' }).addTo(map); }
    L.circleMarker(me, { radius: 8, color: '#fff', weight: 3, fillColor: '#0a84ff', fillOpacity: 1 }).addTo(map);
    status(HOSP ? S.hospitals_finding : S.aeds_finding);
    var radii = HOSP ? [10000, 50000] : [3000, 50000];
    function go(k) {
      ask(0, q(lat, lon, radii[k])).then(function (els) {
        var items = els.map(function (e) {
          var la = e.lat != null ? e.lat : (e.center && e.center.lat), lo = e.lon != null ? e.lon : (e.center && e.center.lon), t = e.tags || {}; if (la == null) return null;
          var addr = [t['addr:housenumber'], t['addr:street'], t['addr:city']].filter(Boolean).join(' ');
          return { name: t.name || (HOSP ? 'Hospital' : (S.aeds_station_label || 'AED Station')), sub: addr || t['defibrillator:location'] || t.operator || (HOSP ? 'Emergency care' : S.aeds_address_unavailable), lat: la, lon: lo, d: dist(lat, lon, la, lo) };
        }).filter(Boolean).sort(function (a, b) { return a.d - b.d; });
        if (!items.length && k + 1 < radii.length) return go(k + 1); render(items.slice(0, 100));
      }).catch(function () { status('Map servers are busy. Tap refresh to try again.', true); });
    }
    go(0);
  }
  function locate() {
    status(HOSP ? S.hospitals_finding : S.aeds_finding); document.getElementById('fallback').style.display = 'none';
    if (!navigator.geolocation) { noLoc(); return; }
    navigator.geolocation.getCurrentPosition(function (p) { search(p.coords.latitude, p.coords.longitude); }, noLoc, { enableHighAccuracy: true, timeout: 12000, maximumAge: 60000 });
  }
  function noLoc() { status('Location access is required. Allow location for this app in iPhone Settings, or use approximate location below.', true); document.getElementById('fallback').style.display = 'block'; }
  document.getElementById('rf').onclick = locate;
  document.getElementById('ip').onclick = function () {
    status('Getting approximate location…');
    fetch('https://ipapi.co/json/').then(function (r) { return r.json(); }).then(function (j) { if (j && j.latitude) search(j.latitude, j.longitude); else throw 0; }).catch(function () { status(S.aeds_location_failed, true); });
  };
  document.addEventListener('click', function (e) { var r = e.target.closest('.res'); if (!r || !window._items) return; var i = +r.dataset.i, it = window._items[i]; map.setView([it.lat, it.lon], 17); marks[i].openPopup(); document.getElementById('map').scrollIntoView({ behavior: 'smooth', block: 'center' }); });
  document.getElementById('bk').onclick = function () { go('more.html'); };
  document.getElementById('c911').onclick = function () { document.getElementById('mod').classList.add('show'); };
  document.getElementById('no').onclick = function () { document.getElementById('mod').classList.remove('show'); };
  document.getElementById('yes').onclick = function () { document.getElementById('mod').classList.remove('show'); bridge('call911'); };
  locate();
})();

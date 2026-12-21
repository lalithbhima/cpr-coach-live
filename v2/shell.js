/* CPR Coach v2 shell: icons, tab bar, storage, audio, native bridge */
(function () {
  var SP = '<svg xmlns="http://www.w3.org/2000/svg" style="display:none">' +
    '<symbol id="i-ecg" viewBox="0 0 24 24"><path d="M2 12.5h4.2l2.3-6.2 4 12 3-8.3 1.7 2.5H22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></symbol>' +
    '<symbol id="i-medbag" viewBox="0 0 24 24"><path fill-rule="evenodd" d="M9 3h6a2 2 0 0 1 2 2v2h2a2.5 2.5 0 0 1 2.5 2.5v8A2.5 2.5 0 0 1 19 20H5a2.5 2.5 0 0 1-2.500-2.500v-8A2.5 2.5 0 0 1 5 7h2V5a2 2 0 0 1 2-2zm0 2v2h6V5H9zm2.200 5.500v2H9.200v1.600h2v2h1.600v-2h2v-1.600h-2v-2z"/></symbol>' +
    '<symbol id="i-book" viewBox="0 0 24 24"><path d="M12 6.300C10.500 5 8.200 4.300 5 4.300H3v13.200h2.300c3 0 5.200.7 6.700 2 1.500-1.300 3.700-2 6.700-2H21V4.300h-2c-3.200 0-5.500.7-7 2zm-.9 1.800v9.300c-1.500-.8-3.300-1.200-5.500-1.300V6.200c2.200.1 4 .6 5.500 1.900z"/></symbol>' +
    '<symbol id="i-chat" viewBox="0 0 24 24"><path d="M3 6a3 3 0 0 1 3-3h7a3 3 0 0 1 3 3v4.500a3 3 0 0 1-3 3H8.500L5 16.300v-2.900A3 3 0 0 1 3 10.500V6z"/><path d="M17.500 8H18a3 3 0 0 1 3 3v4.500a3 3 0 0 1-2 2.800v2.800l-3.700-2.600H11a3 3 0 0 1-2.800-2h5.300a4 4 0 0 0 4-4V8z" opacity=".8"/></symbol>' +
    '<symbol id="i-more" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><circle cx="7.500" cy="12" r="1.500" fill="#fff"/><circle cx="12" cy="12" r="1.500" fill="#fff"/><circle cx="16.500" cy="12" r="1.500" fill="#fff"/></symbol>' +
    '<symbol id="i-chev" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/></symbol>' +
    '<symbol id="i-back" viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/></symbol>' +
    '<symbol id="i-phone" viewBox="0 0 24 24"><path d="M6.600 3.500c.6-.6 1.600-.6 2.200 0l1.900 2.100c.5.600.5 1.500 0 2.100L9.600 8.900c.9 2 2.400 3.600 4.400 4.700l1.200-1.200c.6-.6 1.500-.6 2.100 0l2.100 1.900c.6.600.6 1.600 0 2.200l-1 1c-1.300 1.300-3.300 1.500-5.100.7-4.800-2-8.200-5.400-10.200-10.200-.8-1.800-.6-3.800.7-5.100l1.200-1.400z"/></symbol>' +
    '<symbol id="i-map" viewBox="0 0 24 24"><path d="M3 6.500l5.500-2.200v14.200L3 20.700V6.500zm6.500-2.200l5 2.200v14.200l-5-2.200V4.300zm6 2.200L21 4.300v14.200l-5.500 2.200V6.500z"/></symbol>' +
    '<symbol id="i-mic" viewBox="0 0 24 24"><path d="M12 14.500a3.500 3.500 0 0 0 3.500-3.500V6.500a3.500 3.500 0 0 0-7 0V11a3.500 3.500 0 0 0 3.500 3.500zM6 11a1 1 0 1 0-2 0 8 8 0 0 0 7 7.900V21H8.500a1 1 0 1 0 0 2h7a1 1 0 1 0 0-2H13v-2.100A8 8 0 0 0 20 11a1 1 0 1 0-2 0 6 6 0 0 1-12 0z"/></symbol>' +
    '<symbol id="i-globe" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.900"/><path d="M3 12h18M12 3c2.700 2.600 2.700 15.400 0 18M12 3c-2.700 2.600-2.700 15.400 0 18" fill="none" stroke="currentColor" stroke-width="1.700"/></symbol>' +
    '<symbol id="i-play" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M10 7.800v8.400l6.500-4.200z" fill="#fff"/></symbol>' +
    '<symbol id="i-stop" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><rect x="8" y="8" width="8" height="8" rx="1.500" fill="#fff"/></symbol>' +
    '<symbol id="i-refresh" viewBox="0 0 24 24"><path d="M19.500 12a7.500 7.500 0 1 1-2.400-5.500" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/><path d="M19.800 3.500v4.800h-4.800" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/></symbol>' +
    '<symbol id="i-share" viewBox="0 0 24 24"><path d="M12 15V3.500M8 7l4-4 4 4M6 11H5a1.500 1.500 0 0 0-1.500 1.500v7A1.500 1.500 0 0 0 5 21h14a1.500 1.500 0 0 0 1.500-1.500v-7A1.500 1.500 0 0 0 19 11h-1" fill="none" stroke="currentColor" stroke-width="2.100" stroke-linecap="round" stroke-linejoin="round"/></symbol>' +
    '<symbol id="i-gear" viewBox="0 0 24 24"><path fill-rule="evenodd" d="M10.400 2.500h3.200l.5 2.400 1.700.7 2.100-1.300 2.300 2.300-1.300 2.100.7 1.700 2.400.5v3.200l-2.400.5-.7 1.700 1.300 2.100-2.300 2.300-2.100-1.300-1.700.7-.5 2.400h-3.200l-.5-2.400-1.700-.7-2.100 1.300-2.300-2.300 1.300-2.100-.7-1.700-2.400-.5v-3.200l2.400-.5.7-1.700-1.300-2.100 2.300-2.300 2.100 1.300 1.700-.7.5-2.400zM12 8.500a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7z"/></symbol>' +
    '<symbol id="i-target" viewBox="0 0 24 24"><circle cx="12" cy="12" r="7.500" fill="none" stroke="currentColor" stroke-width="2.200"/><circle cx="12" cy="12" r="2.200"/><path d="M12 1.500v4M12 18.500v4M1.500 12h4M18.500 12h4" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/></symbol>' +
    '<symbol id="i-chart" viewBox="0 0 24 24"><path d="M4 4v16h16" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/><path d="M7 15l4-4.500 3 2.500 5-6" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/></symbol>' +
    '<symbol id="i-heart" viewBox="0 0 24 24"><path d="M12 21.500S3 16 3 9.500A4.700 4.700 0 0 1 7.700 4.800c1.700 0 3.200.9 4.300 2.400 1.100-1.500 2.600-2.400 4.300-2.400A4.700 4.700 0 0 1 21 9.500c0 6.500-9 12-9 12z"/><path d="M13.200 8.800l-3 4.200h2.200l-.8 3.200 3.200-4.400h-2.200z" fill="#fff"/></symbol>' +
    '<symbol id="i-eye" viewBox="0 0 24 24"><path d="M12 5C6.500 5 2.500 9.200 1.200 12c1.300 2.800 5.300 7 10.800 7s9.500-4.200 10.800-7C21.500 9.200 17.500 5 12 5zm0 11a4 4 0 1 1 0-8 4 4 0 0 1 0 8z"/><circle cx="12" cy="12" r="2"/></symbol>' +
    '<symbol id="i-hands" viewBox="0 0 24 24"><path d="M7 11.500V6.500a1.400 1.400 0 0 1 2.800 0v4.500M9.800 10.500V4.700a1.400 1.400 0 0 1 2.800 0v5.800M12.600 10.500V5.500a1.400 1.400 0 0 1 2.800 0V11.500M15.400 11.500V8.700a1.400 1.400 0 0 1 2.800 0V15c0 3.800-2.700 6.500-6.200 6.500-2.800 0-4.400-1.400-5.800-3.700L3.800 13.700a1.400 1.400 0 0 1 2.400-1.400L7 13.700" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></symbol>' +
    '<symbol id="i-bars" viewBox="0 0 24 24"><rect x="3" y="12" width="5" height="9" rx="1.200"/><rect x="9.500" y="7" width="5" height="14" rx="1.200"/><rect x="16" y="3" width="5" height="18" rx="1.200"/></symbol>' +
    '<symbol id="i-speaker" viewBox="0 0 24 24"><path d="M3 9.500v5h3.500L11 19V5L6.500 9.500H3z"/><path d="M14.500 8.800a4.500 4.500 0 0 1 0 6.400M17 6.300a8 8 0 0 1 0 11.400" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></symbol>' +
    '<symbol id="i-check" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M7.500 12.500l3 3 6-6.500" fill="none" stroke="#fff" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"/></symbol>' +
    '<symbol id="i-up" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12"/><path d="M12 18V7M7.500 11.500L12 7l4.500 4.500" fill="none" stroke="#fff" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"/></symbol>' +
    '<symbol id="i-doc" viewBox="0 0 24 24"><path d="M6 3h8l4 4v14H6z" fill="none" stroke="currentColor" stroke-width="1.900" stroke-linejoin="round"/><path d="M9 11h6M9 14.500h6M9 18h4" stroke="currentColor" stroke-width="1.800" stroke-linecap="round"/></symbol>' +
    '</svg>';
  window.icon = function (id, cls) { return '<svg class="i ' + (cls || '') + '"><use href="#i-' + id + '"/></svg>'; };
  window.$ = function (id) { return document.getElementById(id); };
  window.esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  window.store = {
    get: function (k, d) { try { var v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
  };
  window.go = function (u) { location.href = u; };
  window.bridge = function (cmd) { location.href = 'bridge.html?cmd=' + cmd + '&back=' + encodeURIComponent(location.href); };

  /* sequential audio player (one shared element, unlocked by the user's tap) */
  var el = null, token = 0;
  window.Snd = {
    ok: true,
    unlock: function () {
      if (el) return; el = new Audio(); el.preload = 'auto';
      try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {}
    },
    play: function (list, cb) {   /* list of urls; cb.item(i), cb.end(), cb.fail(err) */
      this.unlock(); var my = ++token, i = 0; cb = cb || {};
      function next() {
        if (my !== token) return;
        if (i >= list.length) { if (cb.end) cb.end(); return; }
        if (cb.item) cb.item(i);
        el.onended = function () { i++; next(); };
        el.onerror = function () { if (cb.fail) cb.fail('audio'); };
        el.src = list[i];
        var p = el.play(); if (p && p.catch) p.catch(function (e) { if (cb.fail) cb.fail(e && e.name || e); });
      }
      next();
    },
    stop: function () { token++; if (el) { try { el.pause(); } catch (e) {} } }
  };

  var TABS = [['index.html', 'ecg', 'Coach', 'coach'], ['emergency.html', 'medbag', 'Emergency', 'emergency'], ['learn.html', 'book', 'Learn', 'learn'],
              ['chat.html', 'chat', 'ChatCPR', 'chat'], ['more.html', 'more', 'More', 'more']];
  document.addEventListener('DOMContentLoaded', function () {
    var b = document.body;
    b.insertAdjacentHTML('afterbegin', '<div class="bgfx"></div>' + SP);
    if (!b.hasAttribute('data-notab')) {
      var on = b.getAttribute('data-tab') || '', h = '<nav class="tabbar glass">';
      TABS.forEach(function (t) { h += '<a class="tab' + (t[3] === on ? ' on' : '') + '" href="' + t[0] + '">' + icon(t[1]) + '<span>' + t[2] + '</span></a>'; });
      b.insertAdjacentHTML('beforeend', h + '</nav>');
    }
  });
})();

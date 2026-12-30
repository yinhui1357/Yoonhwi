(function () {
  if (location.hostname.indexOf('m.') !== 0) return;
  if (window.self !== window.top) return;
  var isDetail = /\/product\/detail|\/product\/[^/]+\/\d+\//i.test(location.pathname) || !!document.getElementById('orderFixArea');
  if (!isDetail) return;
  document.documentElement.classList.add('yh-mo-detail');
  /* make mo.js detailFix compute bottom = 28 + barH + 16 (add +26 to reported bar height) */
  function patchBar() {
    var bar = document.getElementById('orderFixArea');
    if (!bar || bar.__yhShift2) return;
    bar.__yhShift2 = true;
    var og = bar.getBoundingClientRect.bind(bar);
    bar.getBoundingClientRect = function () {
      var r = og();
      try { return new DOMRect(r.x, r.y - 26, r.width, r.height + 26); } catch (e) { return r; }
    };
  }
  /* bottom C band on detail (weather-js only builds it when tabbar exists) */
  function ensureBand() {
    if (document.getElementById('yh-bottom-band')) return;
    if (!document.body) return;
    var band = document.createElement('div');
    band.id = 'yh-bottom-band'; band.setAttribute('aria-hidden', 'true');
    var tr = document.createElement('div'); tr.className = 'yh-bb-track';
    var T = 'YOONHWI \u00b7 100% REAL COWHIDE \u00b7 FINE LEATHER CRAFT \u00b7 OFFICIAL STORE';
    for (var i = 0; i < 8; i++) { var sp = document.createElement('span'); sp.textContent = T; tr.appendChild(sp); }
    band.appendChild(tr);
    document.body.appendChild(band);
  }
  var SKEY = 'yh_bgm_stop';
  var P = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6.2 L18.6 12 L9 17.8 Z" fill="#f8f3ec"></path></svg>';
  var S = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6.8" y="6.8" width="10.4" height="10.4" rx="1.6" fill="#f8f3ec"></rect></svg>';
  function ensureAudio() {
    var a = document.getElementById('yh-bgm-auto-audio');
    if (!a) {
      a = document.createElement('audio'); a.id = 'yh-bgm-auto-audio';
      a.src = 'https://cdn.jsdelivr.net/gh/yinhui1357/Yoonhwi@main/yh-bgm-jazz.mp3';
      a.loop = true; a.preload = 'auto'; a.volume = 0.38;
      a.setAttribute('playsinline', ''); a.setAttribute('webkit-playsinline', '');
      a.style.cssText = 'position:fixed;width:0;height:0;opacity:0;pointer-events:none;border:0;';
      document.body.appendChild(a);
    }
    window.__yhMasterAudio = a;
    window.__yhBgmUserStopped = false;
    return a;
  }
  function playing(a) { return !!(a && !a.paused && !a.muted && a.volume > 0 && !a.ended); }
  function stopped() { try { return sessionStorage.getItem(SKEY) === '1'; } catch (e) { return false; } }
  function render() {
    var b = document.getElementById('yh-bgm-toggle'); if (!b) return;
    var a = ensureAudio(); var on = playing(a);
    var cl = (b.className || '').replace(/\byh-on\b/g, '').replace(/\s+/g, ' ').trim() + (on ? ' yh-on' : '');
    if (b.className !== cl) b.className = cl;
    var k = on ? '1' : '0';
    if (b.getAttribute('data-yh-ico') !== k) { b.setAttribute('data-yh-ico', k); b.innerHTML = on ? S : P; }
    var lab = on ? '\ubc30\uacbd \uc74c\uc545 \ub044\uae30' : '\ubc30\uacbd \uc74c\uc545 \ucf1c\uae30';
    if (b.getAttribute('aria-label') !== lab) { b.setAttribute('aria-label', lab); b.title = lab; }
  }
  function tryPlay(a) {
    try { window.__yhBgmUserStopped = false; a.muted = false; a.volume = 0.38; } catch (e) {}
    try { var pr = a.play(); if (pr && pr.catch) pr.catch(function () {}); } catch (e) {}
  }
  function mkBtn() {
    var set = document.querySelector('.icon_set'); if (!set) return;
    if (document.getElementById('yh-bgm-toggle')) return;
    var ul = set.querySelector('ul') || set;
    var li = document.createElement('li'); li.id = 'yh-bgm-li';
    var b = document.createElement('button'); b.type = 'button'; b.id = 'yh-bgm-toggle'; b.className = 'yh-btg-mo';
    li.appendChild(b); ul.insertBefore(li, ul.firstChild);
    b.addEventListener('click', function (ev) {
      ev.preventDefault(); ev.stopPropagation(); if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
      var a = ensureAudio();
      if (playing(a)) { try { a.pause(); } catch (e) {} try { sessionStorage.setItem(SKEY, '1'); } catch (e) {} }
      else { try { sessionStorage.removeItem(SKEY); } catch (e) {} tryPlay(a); }
      setTimeout(render, 60);
    }, true);
    render();
  }
  document.addEventListener('click', function (ev) {
    var t = ev.target;
    if (t && t.closest && (t.closest('#yh-bgm-toggle') || t.closest('.icon_set'))) return;
    if (stopped()) return;
    var a = ensureAudio(); if (playing(a)) return;
    tryPlay(a);
  }, true);
  function all() { patchBar(); ensureBand(); mkBtn(); render(); }
  all();
  setInterval(all, 400);
  window.addEventListener('load', all);
})();

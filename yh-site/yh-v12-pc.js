(function () {
  var mob = location.hostname.indexOf('m.') === 0;
  if (mob) return;
  try {
    if (window.self !== window.top || /basket_option|layer_option|product_option|option\.html|stocklayer|popup/i.test(location.pathname + location.search)) {
      document.documentElement.classList.add('yh-nochrome');
      return;
    }
  } catch (e) {}
  var path = location.pathname || '';
  var isOrder = (path === '/order' || path.indexOf('/order/') === 0);
  var detail = !!document.querySelector('.xans-product-detail');

  /* ---- detail_notice3.jpg -> 032-710-6286 image (PC + MO) ---- */
  (function () {
    var NEW = 'https://cdn.jsdelivr.net/gh/yinhui1357/Yoonhwi@15bcaec/yh-site/detail_notice3-032.jpg';
    function swap(root) {
      var l = (root && root.querySelectorAll) ? root.querySelectorAll('img') : [];
      for (var i = 0; i < l.length; i++) {
        var im = l[i];
        var s = im.getAttribute('src') || '';
        var d = im.getAttribute('data-src') || '';
        var o = im.getAttribute('data-original') || '';
        if (s.indexOf('detail_notice3.jpg') >= 0 && s !== NEW) im.setAttribute('src', NEW);
        if (d.indexOf('detail_notice3.jpg') >= 0) im.setAttribute('data-src', NEW);
        if (o.indexOf('detail_notice3.jpg') >= 0) im.setAttribute('data-original', NEW);
      }
    }
    window.__yhV12Notice = swap;
    swap(document);
    var n = 0;
    var iv = setInterval(function () { swap(document); if (++n > 30) clearInterval(iv); }, 400);
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { swap(document); });
    window.addEventListener('load', function () { swap(document); });
    if (window.MutationObserver && document.documentElement) {
      try {
        new MutationObserver(function (ms) {
          for (var i = 0; i < ms.length; i++) {
            var m = ms[i];
            if (m.type === 'childList') { for (var j = 0; j < m.addedNodes.length; j++) swap(m.addedNodes[j]); }
            else if (m.type === 'attributes' && m.target && m.target.tagName === 'IMG') swap(m.target.parentNode || document);
          }
        }).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['src', 'data-src', 'data-original'] });
      } catch (e) {}
    }
  })();

  if (isOrder) return;

  /* ---- PC sidebar v12 DOM (logo tagline, dedupe CATEGORY, badges, dividers) ---- */
  (function () {
    if (window.__yhV12Sb) return; window.__yhV12Sb = true;
    function mk(cls) { var d = document.createElement('div'); d.className = cls; return d; }
    function run() {
      var hd = document.getElementById('header');
      if (hd && !document.getElementById('yh-top-logo-link')) {
        var la = document.createElement('a'); la.id = 'yh-top-logo-link'; la.href = '/'; la.setAttribute('aria-label', 'YOONHWI');
        hd.insertBefore(la, hd.firstChild);
      }
      var lm = document.getElementById('left_menu');
      if (!lm) return;
      var h1a = lm.querySelector('h1 a');
      if (h1a && h1a.getAttribute('href') !== '/') h1a.setAttribute('href', '/');
      var csLogo = lm.querySelector('.red .yh-cs-logo');
      if (csLogo && csLogo.tagName === 'IMG' && csLogo.parentNode && csLogo.parentNode.className.indexOf('yh-cs-logo-link') < 0) {
        var ca = document.createElement('a'); ca.className = 'yh-cs-logo-link'; ca.href = '/'; ca.setAttribute('aria-label', 'YOONHWI');
        csLogo.parentNode.insertBefore(ca, csLogo); ca.appendChild(csLogo);
      }
      var white = lm.querySelector('.white');
      var h1 = lm.querySelector('h1');
      if (white && h1 && !white.querySelector('.yh-sb-tag')) {
        var tag = mk('yh-sb-tag'); tag.textContent = 'FINE COWHIDE ATELIER';
        h1.parentNode.insertBefore(tag, h1.nextSibling);
        var d0 = mk('yh-sb-div');
        tag.parentNode.insertBefore(d0, tag.nextSibling);
      }
      var cat = lm.querySelector('#category');
      if (cat) {
        var spec = cat.querySelector('ul.special');
        var main = cat.querySelector('ul.notosans:not(.special)');
        if (spec && main) {
          var sl = [].slice.call(spec.children);
          var best = sl[2];
          if (best && !best.__yhMoved) {
            best.__yhMoved = true;
            best.className = (best.className || '') + ' yh-sb-best';
            main.insertBefore(best, main.children[2] || null);
          }
          if (spec.parentNode) spec.parentNode.removeChild(spec);
        }
        if (main) {
          var ml = [].slice.call(main.children);
          for (var i = 0; i < ml.length; i++) {
            var li = ml[i];
            if (li.className.indexOf('yh-sb-i' + (i + 1)) < 0) li.className = (li.className || '') + ' yh-sb-i' + (i + 1);
            if (i === 2) { if (li.className.indexOf('yh-sb-best') < 0) li.className += ' yh-sb-best'; }
          }
          var a1 = ml[1] ? ml[1].querySelector('a') : null;
          if (a1 && !a1.querySelector('.yh-sb-badge')) {
            a1.textContent = '\ud2b9\uac00 SALE';
            var b = document.createElement('span'); b.className = 'yh-sb-badge'; b.textContent = '30~50%%';
            a1.appendChild(b);
          }
        }
      }
      if (white) {
        var h2s = white.querySelectorAll('h2.title');
        if (h2s.length >= 2) {
          var pv = h2s[1].previousElementSibling;
          if (!pv || pv.className.indexOf('yh-sb-div') < 0) white.insertBefore(mk('yh-sb-div'), h2s[1]);
        }
        var last = white.lastElementChild;
        if (!last || last.className.indexOf('yh-sb-div') < 0) white.appendChild(mk('yh-sb-div'));
      }
      /* kakao pill text: 'kakao talk : ' -> 'kakao \u00b7 ' */
      var kk = lm.querySelector('.red .cs li.kakao span:first-child');
      if (kk && kk.textContent.indexOf('talk') >= 0) kk.textContent = 'kakao \u00b7 ';
    }
    run();
    var n = 0, t = setInterval(function () { run(); if (++n > 30) clearInterval(t); }, 300);
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
    window.addEventListener('load', run);
  })();

  /* ---- BGM v12 : click-to-play + honest icon + single master audio ---- */
  if (!(mob && detail)) {
    (function () {
      if (window.__yhV12Bgm) return; window.__yhV12Bgm = true;
      var SKEY = 'yh_bgm_stop', UKEY = 'yh_v12_stop', INIT = 'yh_v12_init';
      try {
        if (!sessionStorage.getItem(INIT)) {
          sessionStorage.removeItem(SKEY); sessionStorage.removeItem(UKEY); sessionStorage.setItem(INIT, '1');
        }
      } catch (e) {}
      function stopper() { try { return sessionStorage.getItem(SKEY) === '1'; } catch (e) { return false; } }
      function setStopper(v) { try { if (v) sessionStorage.setItem(SKEY, '1'); else sessionStorage.removeItem(SKEY); } catch (e) {} }
      function ustop() { try { return sessionStorage.getItem(UKEY) === '1'; } catch (e) { return false; } }
      function setUstop(v) { try { if (v) sessionStorage.setItem(UKEY, '1'); else sessionStorage.removeItem(UKEY); } catch (e) {} }
      var au = null, natPlay = null, natPause = null, prepped = false;
      function getNative() {
        if (natPlay) return true;
        try {
          var f = document.createElement('iframe');
          f.style.cssText = 'display:none;width:0;height:0;border:0;';
          (document.body || document.documentElement).appendChild(f);
          natPlay = f.contentWindow.HTMLMediaElement.prototype.play;
          natPause = f.contentWindow.HTMLMediaElement.prototype.pause;
          try { if (f.parentNode) f.parentNode.removeChild(f); } catch (e) {}
          return !!natPlay;
        } catch (e) { return false; }
      }
      function findAu() {
        if (au && document.body && document.body.contains(au)) return;
        var a = document.getElementById('yh-bgm-auto-audio');
        if (a) {
          au = a;
          try { window.__yhMasterAudio = au; } catch (e) {}
          prep();
        }
      }
      function prep() {
        if (!au || prepped) return; prepped = true;
        try { if (au.hasAttribute('crossorigin') || au.crossOrigin) { au.removeAttribute('crossorigin'); try { au.crossOrigin = null; } catch (e2) {} try { au.load(); } catch (e3) {} } } catch (e) {}
        try { if ((au.getAttribute('src') || '').indexOf('yh-bgm-jazz.mp3') < 0) au.src = 'https://cdn.jsdelivr.net/gh/yinhui1357/Yoonhwi@main/yh-bgm-jazz.mp3'; } catch (e) {}
      }
      function isPlaying() { return !!(au && !au.paused && !au.muted && au.volume > 0 && !au.ended); }
      function realPlay() {
        if (!au) findAu();
        if (!au) return;
        try { window.__yhMasterAudio = au; window.__yhBgmUserStopped = false; au.muted = false; au.volume = 0.38; } catch (e) {}
        try {
          if (!getNative()) return;
          var p = natPlay.call(au);
          if (p && p.catch) p.catch(function (e) { window.__yhV12LastErr = String((e && e.message) || e); });
        } catch (e) { window.__yhV12LastErr = String(e); }
      }
      function realPause() {
        if (!au) return;
        try { if (natPause) natPause.call(au); else HTMLMediaElement.prototype.pause.call(au); } catch (e) {}
      }
      var wasPlaying = false, everStarted = false;
      function sync() {
        findAu();
        if (!au) return;
        var p = isPlaying();
        if (p) {
          everStarted = true;
          if (stopper()) setStopper(false);
          if (ustop()) setUstop(false);
          if (window.__yhBgmUserStopped) window.__yhBgmUserStopped = false;
        } else {
          if (wasPlaying && stopper() && !document.hidden) setUstop(true);
          if (!stopper()) setStopper(true);
          window.__yhBgmUserStopped = true;
        }
        wasPlaying = p;
      }
      function onGesture(ev) {
        var t = ev && ev.target;
        if (t && t.closest && t.closest('#yh-bgm-toggle')) return;
        if (document.hidden) return;
        if (ustop() || isPlaying()) return;
        findAu();
        if (!au) return;
        if (stopper()) setStopper(false);
        realPlay();
      }
      ['click', 'pointerup', 'touchend', 'keydown'].forEach(function (ev) { window.addEventListener(ev, onGesture, true); });
      function bindAu() {
        findAu();
        if (!au || au.__yhV12Bound) return;
        au.__yhV12Bound = true;
        ['play', 'playing', 'pause', 'ended', 'volumechange'].forEach(function (ev) { au.addEventListener(ev, sync); });
      }
      document.addEventListener('visibilitychange', function () {
        if (document.hidden) return;
        if (!ustop() && everStarted && !isPlaying()) { if (stopper()) setStopper(false); realPlay(); }
      });
      function tick() { findAu(); bindAu(); sync(); }
      var n = 0;
      var iv = setInterval(function () { tick(); if (++n > 1200) clearInterval(iv); }, 250);
      setTimeout(tick, 700);
      if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', tick); else tick();
      window.addEventListener('load', function () { setTimeout(tick, 300); });
    })();
  }

})();

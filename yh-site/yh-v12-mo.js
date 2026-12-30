(function () {
  var mob = location.hostname.indexOf('m.') === 0;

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

  if (!mob) return;
  try {
    if (window.self !== window.top || /basket_option|layer_option|product_option|option\.html|stocklayer|popup/i.test(location.pathname + location.search)) {
      document.documentElement.classList.add('yh-nochrome');
      var kill = function () {
        var els = document.querySelectorAll('#yh-ticker,#yh-bottom-band,#yh-live-clock,#yh-bgm-toggle,#yh-bgm-li,#yh-snow-v2-canvas,#yh-weather-widget,#yh-weather-fx-canvas,#yh-tabbar,#yh-bgm-embed-btn,#yh-bgm-embed-box,#yh-snow-canvas,#yh-bgm-btn,#yh-bgm-tip');
        for (var i = 0; i < els.length; i++) { try { if (els[i].parentNode) els[i].parentNode.removeChild(els[i]); } catch (e) {} }
        var au = document.querySelectorAll('audio');
        for (var j = 0; j < au.length; j++) { try { HTMLMediaElement.prototype.pause.call(au[j]); au[j].muted = true; au[j].removeAttribute('src'); au[j].load(); if (au[j].parentNode) au[j].parentNode.removeChild(au[j]); } catch (e) {} }
      };
      try {
        var op = HTMLMediaElement.prototype.play;
        HTMLMediaElement.prototype.play = function () {
          if (document.documentElement.classList.contains('yh-nochrome')) { try { return Promise.reject(new Error('yh-nochrome')); } catch (e) {} }
          return op.apply(this, arguments);
        };
      } catch (e) {}
      kill();
      var k = 0, kt = setInterval(function () { kill(); if (++k > 60) clearInterval(kt); }, 200);
      window.addEventListener('load', kill);
      document.addEventListener('DOMContentLoaded', kill);
      return;
    }
  } catch (e) {}
  var path = location.pathname || '';
  var isOrder = (path === '/order' || path.indexOf('/order/') === 0);
  var detail = !!document.querySelector('.xans-product-detail');
  if (isOrder) return;
  /* ---- mobile top ticker height var (33px) + top recompute ---- */
  var TH = 33;
  function tickerFix() {
    if (document.getElementById('yh-ticker') === null && document.getElementById('yh-ticker-host') === null) { /* still set vars */ }
    var r = document.documentElement;
    if (r.style.getPropertyValue('--yh-th') !== TH + 'px') r.style.setProperty('--yh-th', TH + 'px');
    var h = document.getElementById('header');
    if (!h) return;
    var nv = h.querySelector('nav.xans-layout-mobilenavigation');
    if (!nv) return;
    var nt = nv.getBoundingClientRect().top;
    if (!(nt > 0)) return;
    var tk = Math.max(0, Math.round(nt - TH));
    if (r.style.getPropertyValue('--yh-tk') !== tk + 'px') r.style.setProperty('--yh-tk', tk + 'px');
  }
  tickerFix();
  setInterval(tickerFix, 400);
  window.addEventListener('load', tickerFix);
  window.addEventListener('resize', tickerFix);
  window.addEventListener('orientationchange', function () { setTimeout(tickerFix, 200); });
  /* ---- mobile product detail: lift icon_set above #orderFixArea ---- */
  function detailFix() {
    var de = document.documentElement;
    if (!/\/product\/detail|\/product\/[^/]+\/\d+\//i.test(location.pathname) && !document.getElementById('orderFixArea')) return;
    if (!de.classList.contains('yh-mo-detail')) de.classList.add('yh-mo-detail');
    var bar = document.getElementById('orderFixArea') || document.querySelector('.ec-base-button.gFixed, #product_detail_button');
    var set = document.querySelector('.icon_set');
    if (!set) return;
    var cl = bar ? Math.ceil(bar.getBoundingClientRect().height) : 64;
    var v = (cl + 18) + 'px';
    if (set.style.getPropertyValue('bottom') !== v) set.style.setProperty('bottom', v, 'important');
    if (set.style.getPropertyValue('right') !== '10px') set.style.setProperty('right', '10px', 'important');
    if (set.style.getPropertyValue('z-index') !== '90') set.style.setProperty('z-index', '90', 'important');
  }
  detailFix();
  setInterval(detailFix, 400);
  window.addEventListener('load', detailFix);
  window.addEventListener('resize', detailFix);
  /* ---- mobile drawer DOM (logo, ko pills, dedupe category, badges, dividers, cs bar) ---- */
  (function () {
    if (window.__yhV12Dr) return; window.__yhV12Dr = true;
    function mk(cls) { var d = document.createElement('div'); d.className = cls; return d; }
    function run() {
      var a = document.getElementById('aside');
      if (!a) return;
      var cate = a.querySelector('#slideCateList');
      if (!cate) return;
      if (!a.querySelector('.yh-dr-logo')) {
        var lg = document.createElement('a'); lg.className = 'yh-dr-logo'; lg.href = '/'; lg.setAttribute('aria-label', 'YOONHWI');
        if (a.firstChild) a.insertBefore(lg, a.firstChild); else a.appendChild(lg);
      }
      var bj = a.querySelector('a.btnJoin'), bl = a.querySelector('a.btnLogin');
      if (bl && bl.textContent.replace(/\s/g, '') !== '\ub85c\uadf8\uc778') bl.textContent = '\ub85c\uadf8\uc778';
      if (bj && bj.textContent.replace(/\s/g, '') !== '\ud68c\uc6d0\uac00\uc785') bj.textContent = '\ud68c\uc6d0\uac00\uc785';
      var cl = cate.querySelector('ul.categoryList');
      var dup = cate.querySelector('ul.customlist');
      if (dup && cl && !a.querySelector('li.yh-dr-best')) {
        var dl = [].slice.call(dup.children);
        var best = dl[2];
        if (best) {
          best.className = 'noChild yh-dr-best';
          cl.insertBefore(best, cl.children[2] || null);
        }
        if (dup.parentNode) dup.parentNode.removeChild(dup);
      }
      var c80 = a.querySelector('#cate80');
      if (c80) {
        var a80 = c80.querySelector('a.cate');
        if (a80 && !a80.querySelector('.yh-sb-badge')) {
          a80.textContent = '\ud2b9\uac00 SALE';
          var b = document.createElement('span'); b.className = 'yh-sb-badge'; b.textContent = '30~50%';
          a80.appendChild(b);
        }
      }
      var h2s = cate.querySelectorAll('h2');
      if (h2s.length >= 2) {
        var p0 = h2s[0].previousElementSibling;
        if (!p0 || p0.className.indexOf('yh-dr-div') < 0) cate.insertBefore(mk('yh-dr-div'), h2s[0]);
        var p1 = h2s[1].previousElementSibling;
        if (!p1 || p1.className.indexOf('yh-dr-div') < 0) cate.insertBefore(mk('yh-dr-div'), h2s[1]);
      }
      var comm = cate.querySelector('ul.customlist');
      if (comm && !a.querySelector('.yh-dr-cs')) {
        var cs = mk('yh-dr-cs');
        cs.innerHTML = '<div class="yh-dr-div"></div>'
          + '<a class="yh-dr-phone" href="tel:032-710-6286">032-710-6286</a>'
          + '<div class="yh-dr-hours">\ud3c9\uc77c 10:00~17:00 \u00b7 \uc810\uc2ec 12~13 \u00b7 \uc8fc\ub9d0 \ud734\ubb34</div>'
          + '<a class="yh-dr-kakao" href="http://pf.kakao.com/_qDvAxj" target="_blank" rel="noopener">kakao \u00b7 \uc724\ud718\ubc31</a>';
        comm.parentNode.insertBefore(cs, comm.nextSibling);
      }
    }
    run();
    var n = 0, t = setInterval(function () { run(); if (++n > 40) clearInterval(t); }, 300);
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

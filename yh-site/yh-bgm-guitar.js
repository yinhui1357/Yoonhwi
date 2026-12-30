/* YH French Cafe BGM Override (PC + Mobile shared):
   Redirects ANY yh-bgm-jazz.mp3 load/play to custom YOONHWI French chanson accordion cafe track (9feb740),
   single master <audio>, instant autoplay (fallback: first gesture), instant stop on #yh-bgm-toggle (■). */
(function () {
  if (window.__yhGuitarBgm) return;
  window.__yhGuitarBgm = true;

  var NEW_URL = 'https://cdn.jsdelivr.net/gh/yinhui1357/Yoonhwi@b3d783dd4e83fc808df94e8a7c8bceaf55e6467c/yh-site/yh-bgm-guitar-breeze.mp3';
  var STOP_KEY = 'yh_bgm_gt_stop';
  var PLAY_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6.2 L18.6 12 L9 17.8 Z" fill="#f8f3ec"></path></svg>';
  var STOP_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6.8" y="6.8" width="10.4" height="10.4" rx="1.6" fill="#f8f3ec"></rect></svg>';

  var master = null;
  var trying = false;

  function isStopped() {
    try { return sessionStorage.getItem(STOP_KEY) === '1'; } catch (e) { return false; }
  }
  function setStopped(v) {
    try {
      if (v) sessionStorage.setItem(STOP_KEY, '1');
      else sessionStorage.removeItem(STOP_KEY);
    } catch (e) {}
    try {
      if (v) { sessionStorage.setItem('yh_bgm_stop', '1'); sessionStorage.setItem('yh_v12_stop', '1'); }
      else { sessionStorage.removeItem('yh_bgm_stop'); sessionStorage.removeItem('yh_v12_stop'); }
    } catch (e) {}
  }

  function swapUrl(el) {
    if (!el || !el.tagName || el.tagName !== 'AUDIO') return;
    var cur = '';
    try { cur = el.getAttribute('src') || el.src || ''; } catch (e) {}
    if (cur.indexOf('yh-bgm-jazz.mp3') !== -1 || cur.indexOf('yh-bgm-french-cafe.mp3') !== -1 || cur === '') {
      try {
        el.removeAttribute('crossorigin');
        el.src = NEW_URL;
      } catch (e) {}
    }
  }

  function silenceAllExcept(keep) {
    var list = document.querySelectorAll('audio');
    for (var i = 0; i < list.length; i++) {
      var a = list[i];
      if (a === keep) continue;
      try {
        a.muted = true;
        a.volume = 0;
        a.pause();
        if ((a.src || '').indexOf('yh-bgm-jazz.mp3') !== -1 || (a.src || '').indexOf('yh-bgm-french-cafe.mp3') !== -1) a.src = '';
      } catch (e) {}
    }
  }

  function getMaster() {
    if (master && master.parentNode && master.id === 'yh-bgm-auto-audio') {
      if ((master.src || '').indexOf('yh-bgm-guitar-breeze.mp3') === -1) {
        try { master.removeAttribute('crossorigin'); master.src = NEW_URL; master.loop = true; } catch (e) {}
      }
      return master;
    }
    var existing = document.querySelectorAll('audio#yh-bgm-auto-audio');
    if (existing.length > 0) {
      var keep = existing[0];
      for (var j = 1; j < existing.length; j++) {
        try { existing[j].pause(); existing[j].muted = true; existing[j].src = ''; existing[j].parentNode && existing[j].parentNode.removeChild(existing[j]); } catch (e) {}
      }
      try {
        keep.removeAttribute('crossorigin');
        if ((keep.src || '').indexOf('yh-bgm-guitar-breeze.mp3') === -1) keep.src = NEW_URL;
        keep.loop = true;
        keep.preload = 'auto';
        keep.volume = 0.42;
        keep.muted = false;
        keep.setAttribute('playsinline', '');
        keep.setAttribute('webkit-playsinline', '');
      } catch (e) {}
      if (!keep.parentNode) (document.body || document.documentElement).appendChild(keep);
      master = keep;
      if (!master.__yhFrBound) {
        master.__yhFrBound = true;
        master.addEventListener('play', syncBtn);
        master.addEventListener('playing', syncBtn);
        master.addEventListener('pause', syncBtn);
        master.addEventListener('ended', syncBtn);
      }
      silenceAllExcept(master);
      return master;
    }
    var a = document.createElement('audio');
    a.id = 'yh-bgm-auto-audio';
    a.src = NEW_URL;
    a.loop = true;
    a.preload = 'auto';
    a.volume = 0.42;
    a.setAttribute('playsinline', '');
    a.setAttribute('webkit-playsinline', '');
    (document.body || document.documentElement).appendChild(a);
    master = a;
    master.__yhFrBound = true;
    a.addEventListener('play', syncBtn);
    a.addEventListener('playing', syncBtn);
    a.addEventListener('pause', syncBtn);
    a.addEventListener('ended', syncBtn);
    silenceAllExcept(master);
    return master;
  }

  function isPlaying() {
    var a = master;
    return !!(a && !a.paused && !a.ended && !a.muted && a.volume > 0);
  }

  function syncBtn() {
    var b = document.getElementById('yh-bgm-toggle');
    if (!b) return;
    var on = isPlaying();
    b.classList.toggle('yh-on', on);
    b.setAttribute('data-yh-ico', on ? '1' : '0');
    b.setAttribute('aria-label', on ? '배경음악 정지' : '배경음악 재생');
    b.innerHTML = on ? STOP_SVG : PLAY_SVG;
  }

  /* Intercept ALL legacy audio play() calls so old jazz NEVER plays double audio! */
  var origPlay = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () {
    if (this.tagName === 'AUDIO') {
      if (this !== master && this.id !== 'yh-bgm-auto-audio') {
        swapUrl(this);
        try { this.pause(); this.muted = true; } catch (e) {}
        if (!isStopped()) {
          var m = getMaster();
          return origPlay.call(m).catch(function () {});
        }
        return Promise.resolve();
      }
      if (isStopped()) {
        try { this.pause(); } catch (e) {}
        return Promise.resolve();
      }
    }
    return origPlay.apply(this, arguments);
  };

  function tryPlay() {
    if (isStopped() || isPlaying() || trying) return;
    trying = true;
    var a = getMaster();
    silenceAllExcept(a);
    a.muted = false;
    a.volume = 0.42;
    var p;
    try { p = origPlay.call(a); } catch (e) { trying = false; return; }
    if (p && p.then) {
      p.then(function () {
        trying = false;
        syncBtn();
      }, function () {
        trying = false;
        syncBtn();
      });
    } else {
      trying = false;
      syncBtn();
    }
  }

  function stopNow() {
    setStopped(true);
    trying = false;
    var list = document.querySelectorAll('audio');
    for (var i = 0; i < list.length; i++) {
      try { list[i].pause(); } catch (e) {}
    }
    if (master) {
      try { master.pause(); } catch (e) {}
    }
    syncBtn();
  }

  /* Capture-phase toggle handler — ALWAYS wins over legacy scripts! */
  document.addEventListener('click', function (ev) {
    var t = ev.target;
    var btn = t && t.closest ? t.closest('#yh-bgm-toggle') : null;
    if (btn) {
      ev.preventDefault();
      ev.stopImmediatePropagation();
      if (isPlaying()) {
        stopNow();
      } else {
        setStopped(false);
        tryPlay();
      }
      return;
    }
    if (t && t.closest && t.closest('.icon_set')) return;
    if (!isStopped() && !isPlaying()) tryPlay();
  }, true);

  function onFirstGesture(ev) {
    var t = ev && ev.target;
    if (t && t.closest && t.closest('#yh-bgm-toggle')) return;
    if (isStopped() || isPlaying()) return;
    tryPlay();
  }
  document.addEventListener('touchend', onFirstGesture, { passive: true, capture: true });
  document.addEventListener('keydown', onFirstGesture, { passive: true, capture: true });

  /* Reset stop state on fresh page session visit once */
  try {
    if (!sessionStorage.getItem('yh_bgm_fr_boot')) {
      sessionStorage.setItem('yh_bgm_fr_boot', '1');
      setStopped(false);
    }
  } catch (e) {}

  /* Kill any legacy jazz elements immediately and try autoplay */
  function boot() {
    var a = getMaster();
    silenceAllExcept(a);
    syncBtn();
    if (!isStopped()) tryPlay();
  }
  boot();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  window.addEventListener('load', boot);
  setTimeout(boot, 500);
  setTimeout(function () { silenceAllExcept(master); syncBtn(); }, 1800);
})();

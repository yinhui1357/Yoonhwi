/* v12 fix6 : Mobile top ticker smooth horizontal marquee using pure scrollLeft (zero GPU transform/keyframes layer!) */
(function () {
  if (window.__yhFix6Slide) return; window.__yhFix6Slide = true;
  if (location.hostname.indexOf('m.') !== 0) return;
  if (window.self !== window.top) return;

  var TXT = '\uc724\ud718(Yoonhwi) \uc790\uc0ac\ubab0 \u00b7 \ud569\ud53c\uac00 \uc544\ub2cc \uc9c4\uc9dc \ucc9c\uc5f0 \uc18c\uac00\uc8fd \u00b7 \uaf3c\uaf3c\ud55c \ub9c8\uac10 \ub514\ud14c\uc77c \u00b7 \ub124\uc774\ubc84 \ud1a1\ud1a1: \uc724\ud718\uac00\ubc29 \u00b7 \uce74\uce74\uc624\ud1a1: @\uc724\ud718\ubc31';
  var SPEED = 42; /* CSS px per second */
  var pos = 0;
  var lastT = 0;
  var rafOn = false;

  function build() {
    var tk = document.getElementById('yh-ticker');
    if (!tk) return false;
    var sv = document.getElementById('yh-tk-sv');
    if (!sv) {
      sv = document.createElement('div');
      sv.id = 'yh-tk-sv';
      var inner = document.createElement('div');
      inner.className = 'yh-sv-in';
      /* 3 copies ensures zero blank gap even on wide tablets */
      for (var i = 0; i < 3; i++) {
        var sp = document.createElement('span');
        sp.className = 'yh-sv-i';
        sp.textContent = TXT;
        inner.appendChild(sp);
      }
      sv.appendChild(inner);
      tk.appendChild(sv);
    }
    if (!rafOn) {
      rafOn = true;
      lastT = performance.now();
      function step(now) {
        var dt = (now - lastT) / 1000;
        if (dt > 0.1) dt = 0.016;
        lastT = now;
        var s = document.getElementById('yh-tk-sv');
        if (s) {
          var first = s.querySelector('.yh-sv-i');
          var w = first ? first.offsetWidth : 0;
          if (w > 50) {
            pos += SPEED * dt;
            if (pos >= w) pos -= w;
            s.scrollLeft = pos;
          }
        }
        requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }
    return true;
  }

  build();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  window.addEventListener('load', build);
  var n = 0;
  var iv = setInterval(function () {
    build();
    if (++n > 30) clearInterval(iv);
  }, 250);
})();

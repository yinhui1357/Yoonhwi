/* v12 fix5 : Replace mobile top marquee with rock-solid 2.5s opacity fade rotator (0% iOS jitter) */
(function () {
  if (window.__yhFix5Fade) return; window.__yhFix5Fade = true;
  if (location.hostname.indexOf('m.') !== 0) return;
  if (window.self !== window.top) return;

  var MSGS = [
    '\uc724\ud718(Yoonhwi) \uc790\uc0ac\ubab0',
    '\ud569\ud53c\uac00 \uc544\ub2cc \uc9c4\uc9dc \ucc9c\uc5f0 \uc18c\uac00\uc8fd',
    '\uaf3c\uaf3c\ud55c \ub9c8\uac10 \ub514\ud14c\uc77c',
    '\ub124\uc774\ubc84 \ud1a1\ud1a1: \uc724\ud718\uac00\ubc29 \u00b7 \uce74\uce74\uc624\ud1a1: @\uc724\ud718\ubc31'
  ];
  var idx = 0;
  var started = false;

  function ensureFade() {
    var tk = document.getElementById('yh-ticker');
    if (!tk) return false;
    var el = document.getElementById('yh-tk-fade');
    if (!el) {
      el = document.createElement('div');
      el.id = 'yh-tk-fade';
      el.textContent = MSGS[0];
      tk.appendChild(el);
    }
    if (!started) {
      started = true;
      setInterval(function () {
        var cur = document.getElementById('yh-tk-fade');
        if (!cur) return;
        cur.classList.add('yh-fade-out');
        setTimeout(function () {
          idx = (idx + 1) % MSGS.length;
          var c2 = document.getElementById('yh-tk-fade');
          if (c2) {
            c2.textContent = MSGS[idx];
            c2.classList.remove('yh-fade-out');
          }
        }, 360);
      }, 2500);
    }
    return true;
  }

  ensureFade();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ensureFade);
  window.addEventListener('load', ensureFade);
  var n = 0;
  var iv = setInterval(function () {
    ensureFade();
    if (++n > 30) clearInterval(iv);
  }, 250);
})();

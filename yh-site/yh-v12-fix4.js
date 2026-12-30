/* v12 fix4 : dock #yh-ticker into #header normal flow right before nav.xans-layout-mobilenavigation */
(function () {
  if (window.__yhFix4) return; window.__yhFix4 = true;
  if (location.hostname.indexOf('m.') !== 0) return;
  if (window.self !== window.top) return;
  function dock() {
    var hdr = document.getElementById('header');
    var tk = document.getElementById('yh-ticker');
    if (!hdr || !tk) return;
    var nav = hdr.querySelector('nav.xans-layout-mobilenavigation');
    if (nav) {
      if (tk.parentNode !== hdr || tk.nextSibling !== nav) hdr.insertBefore(tk, nav);
    } else if (tk.parentNode !== hdr) {
      hdr.appendChild(tk);
    }
    if (tk.className.indexOf('yh-tk-inflow') < 0) tk.className += ' yh-tk-inflow';
    var cont = document.getElementById('container');
    if (cont) {
      var hh = Math.round(hdr.getBoundingClientRect().height);
      if (hh > 0) {
        var cur = parseFloat(getComputedStyle(cont).paddingTop) || 0;
        if (Math.abs(cur - hh) > 1) cont.style.setProperty('padding-top', hh + 'px', 'important');
      }
    }
  }
  function patchBody() {
    var b = document.body;
    if (!b || b.__yhFix4Ap) return;
    b.__yhFix4Ap = 1;
    var orig = b.appendChild.bind(b);
    b.appendChild = function (c) {
      if (c && c.id === 'yh-ticker') { dock(); return c; }
      return orig(c);
    };
  }
  function all() { patchBody(); dock(); }
  all();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', all);
  window.addEventListener('load', all);
  window.addEventListener('resize', dock);
  window.addEventListener('orientationchange', function () { setTimeout(dock, 150); });
  var n = 0;
  var fast = setInterval(function () { all(); if (++n > 40) { clearInterval(fast); slow = setInterval(dock, 600); } }, 150);
  var slow = null;
})();

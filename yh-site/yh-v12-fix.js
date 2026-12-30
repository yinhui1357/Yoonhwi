(function () {
  function badge() {
    var bs = document.querySelectorAll('.yh-sb-badge');
    for (var i = 0; i < bs.length; i++) {
      if ((bs[i].textContent || '').indexOf('%%') >= 0) bs[i].textContent = '30~50%';
    }
  }
  badge();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', badge);
  window.addEventListener('load', badge);
  setInterval(badge, 400);
})();

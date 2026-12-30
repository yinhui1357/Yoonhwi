/* YH Quick Icons v2 JS: ZERO MutationObserver, ZERO removeChild — just insert 배송조회 right after 당일 출고! CSS hides old CS row at 0% CPU. */
(function () {
  if (window.__yhQuick6v2) return;
  window.__yhQuick6v2 = true;

  var DELIVERY_URL = 'https://www.ilogen.com/web/personal/tkSearch';
  var DELIVERY_IMG = 'https://yoonhwi.com/web/upload/yh-cs-2-delivery.png';

  function insertDelivery() {
    var box = document.getElementById('yh-quick-icons');
    if (!box) return false;
    if (document.getElementById('yh-q-delivery')) return true;

    var anchors = box.querySelectorAll(':scope > a');
    if (!anchors.length) return false;

    for (var j = 0; j < anchors.length; j++) {
      if ((anchors[j].textContent || '').indexOf('배송') !== -1) {
        anchors[j].id = 'yh-q-delivery';
        return true;
      }
    }

    var a = document.createElement('a');
    a.id = 'yh-q-delivery';
    a.href = DELIVERY_URL;
    a.target = '_blank';
    a.rel = 'noopener';
    a.innerHTML = '<img src="' + DELIVERY_IMG + '" alt="배송조회">배송조회 \u203A';

    var first = anchors[0];
    if (first.nextSibling) {
      box.insertBefore(a, first.nextSibling);
    } else {
      box.appendChild(a);
    }
    return true;
  }

  insertDelivery();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', insertDelivery);
  }
  window.addEventListener('load', insertDelivery);
  setTimeout(insertDelivery, 400);
  setTimeout(insertDelivery, 1200);
  setTimeout(insertDelivery, 2500);
})();

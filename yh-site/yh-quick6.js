/* YH Quick Icons v1 JS: Insert 배송조회 right after 당일 출고 in #yh-quick-icons + remove 공지사항·문의게시판·리뷰 row */
(function () {
  if (window.__yhQuick6) return;
  window.__yhQuick6 = true;

  var DELIVERY_URL = 'https://www.ilogen.com/web/personal/tkSearch';
  var DELIVERY_IMG = 'https://yoonhwi.com/web/upload/yh-cs-2-delivery.png';

  function apply() {
    /* 1. Hide/remove old CS row (공지사항 · 배송조회 · 문의게시판 · 리뷰) */
    var oldRows = document.querySelectorAll('#yh-cs-icons, #yh-cs-row, .yh-cs-icons');
    for (var i = 0; i < oldRows.length; i++) {
      var el = oldRows[i];
      el.style.setProperty('display', 'none', 'important');
      if (el.parentNode) el.parentNode.removeChild(el);
    }

    /* 2. Ensure 배송조회 sits right AFTER 당일 출고 inside #yh-quick-icons */
    var box = document.getElementById('yh-quick-icons');
    if (!box) return;
    if (document.getElementById('yh-q-delivery')) return;

    var anchors = box.querySelectorAll(':scope > a');
    if (!anchors.length) return;

    /* Remove any duplicate 배송조회 link already inside */
    for (var j = 0; j < anchors.length; j++) {
      if ((anchors[j].textContent || '').indexOf('배송') !== -1) {
        anchors[j].id = 'yh-q-delivery';
        return;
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
  }

  apply();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', apply);
  }
  window.addEventListener('load', apply);
  setTimeout(apply, 300);
  setTimeout(apply, 900);
  setTimeout(apply, 2000);

  if (window.MutationObserver && document.documentElement) {
    var obs = new MutationObserver(function () {
      if (document.getElementById('yh-cs-icons') || document.getElementById('yh-cs-row') ||
          (document.getElementById('yh-quick-icons') && !document.getElementById('yh-q-delivery'))) {
        apply();
      }
    });
    obs.observe(document.documentElement, { childList: true, subtree: true });
    setTimeout(function () { obs.disconnect(); }, 10000);
  }
})();

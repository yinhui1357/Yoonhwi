(function () {
  if (location.hostname.indexOf('m.') === 0) return;
  try {
    if (window.self !== window.top || /basket_option|layer_option|product_option|option\.html|stocklayer|popup/i.test(location.pathname + location.search)) {
      return;
    }
  } catch (e) {}

  var html = document.documentElement;
  var LOGO_URL = 'https://cdn.jsdelivr.net/gh/yinhui1357/Yoonhwi@f0644336840b5b65d0a950398e468921efd34562/yh-site/yh-logo-black-hd.png';
  var CATS = [
    { label: '\ub2f9\uc77c\ucd9c\uace0', href: '/product/list.html?cate_no=81', dot: true },
    { label: '\ucc9c\uc5f0\uac00\uc8fd\u00b7\uac00\ubc29', href: '/category/\uc5ec\uc131\uac00\ubc29/24/' },
    { label: '\uc624\ub298\uc758 \uc2e0\uc0c1', href: '/category/\uc624\ub298\uc758-\uc2e0\uc0c1/79/', dot: true },
    { label: '\ud2b9\uac00 SALE', href: '/category/\ud2b9\uac00-sale/80/', accent: true, dot: true },
    { label: '\ubca0\uc2a4\ud2b8', href: '/product/list.html?cate_no=81' },
    { label: '\ub0a8\uc131\uac00\ubc29', href: '/category/\ub0a8\uc131\uac00\ubc29/132/' },
    { label: '\uba85\ud488\ubc31', href: '/category/\uba85\ud488\ubc31/25/' },
    { label: '\uac00\uc8fd\uc18c\ud488', href: '/category/\uac00\uc8fd\uc18c\ud488/133/' },
    { label: '\ucee4\ubba4\ub2c8\ud2f0', href: '/board/\uacf5\uc9c0\uc0ac\ud56d/1/' }
  ];

  function openDrawer() {
    html.classList.add('yh-pb-open');
    var btn = document.getElementById('yh-pb-btn');
    if (btn) btn.setAttribute('aria-expanded', 'true');
  }
  function closeDrawer() {
    html.classList.remove('yh-pb-open');
    var btn = document.getElementById('yh-pb-btn');
    if (btn) btn.setAttribute('aria-expanded', 'false');
  }
  function toggleDrawer() {
    if (html.classList.contains('yh-pb-open')) closeDrawer();
    else openDrawer();
  }

  function isLoggedIn() {
    if (document.querySelector('.xans-layout-statelogon a[href*="logout"]')) return true;
    var hdr = document.getElementById('header');
    if (hdr && hdr.querySelector('a[href*="logout"]')) return true;
    return false;
  }

  function getCartCount() {
    var selectors = [
      '.EC-Layout-Basket-count',
      '.xans-layout-orderbasketcount span',
      '.xans-layout-orderbasketcount a',
      'a[href*="/order/basket.html"] span'
    ];
    for (var i = 0; i < selectors.length; i++) {
      var el = document.querySelector(selectors[i]);
      if (el) {
        var m = (el.textContent || '').match(/\d+/);
        if (m) return m[0];
      }
    }
    return '0';
  }

  function buildShell() {
    if (!document.body) return false;
    var shell = document.getElementById('yh-pb-shell');
    if (!shell) {
      shell = document.createElement('div');
      shell.id = 'yh-pb-shell';

      /* Row 1: Dead-center real YH YOONHWI logo + Search pill right (Weather floats neatly on left) */
      var logoRow = document.createElement('div');
      logoRow.id = 'yh-pb-logorow';

      var logoA = document.createElement('a');
      logoA.id = 'yh-pb-logo-a';
      logoA.href = '/';
      logoA.setAttribute('aria-label', 'YOONHWI \ud648\uc73c\ub85c');
      var logoImg = document.createElement('img');
      logoImg.src = LOGO_URL;
      logoImg.alt = 'YH YOONHWI';
      logoA.appendChild(logoImg);
      logoRow.appendChild(logoA);

      var sform = document.createElement('form');
      sform.id = 'yh-pb-search';
      sform.action = '/product/search.html';
      sform.method = 'get';
      var sinp = document.createElement('input');
      sinp.type = 'text';
      sinp.name = 'keyword';
      sinp.placeholder = '\uac80\uc0c9\ud574 \ubcf4\uc138\uc694!';
      var sbtn = document.createElement('button');
      sbtn.type = 'submit';
      sbtn.setAttribute('aria-label', '\uac80\uc0c9');
      sbtn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.8-3.8"/></svg>';
      sform.appendChild(sinp);
      sform.appendChild(sbtn);
      logoRow.appendChild(sform);
      shell.appendChild(logoRow);

      /* Row 2: Bold Putbag-style Horizontal Menu Bar */
      var bar = document.createElement('nav');
      bar.id = 'yh-pb-bar';
      bar.setAttribute('aria-label', '\uc8fc\uc694 \uba54\ub274');

      var left = document.createElement('div');
      left.id = 'yh-pb-left';

      var btn = document.createElement('button');
      btn.type = 'button';
      btn.id = 'yh-pb-btn';
      btn.setAttribute('aria-label', '\uc804\uccb4 \uba54\ub274 \uc5f4\uae30');
      btn.setAttribute('aria-expanded', 'false');
      btn.innerHTML = '<span></span><span></span><span></span>';
      btn.addEventListener('click', function (ev) {
        ev.preventDefault();
        ev.stopPropagation();
        toggleDrawer();
      });
      left.appendChild(btn);

      var ul = document.createElement('ul');
      ul.id = 'yh-pb-cats';
      for (var i = 0; i < CATS.length; i++) {
        var c = CATS[i];
        var li = document.createElement('li');
        var a = document.createElement('a');
        a.href = c.href;
        a.textContent = c.label;
        if (c.accent) a.className += ' yh-pb-accent';
        if (c.dot) a.className += ' yh-pb-dot';
        li.appendChild(a);
        ul.appendChild(li);
      }
      left.appendChild(ul);
      bar.appendChild(left);

      var right = document.createElement('div');
      right.id = 'yh-pb-right';
      var logged = isLoggedIn();
      var links = logged
        ? [
            { label: '\ub85c\uadf8\uc544\uc6c3', href: '/exec/front/Member/logout/' },
            { label: '\uc8fc\ubb38\uc870\ud68c', href: '/myshop/order/list.html' },
            { label: '\ub9c8\uc774\ud398\uc774\uc9c0', href: '/myshop/index.html' }
          ]
        : [
            { label: '\ub85c\uadf8\uc778', href: '/member/login.html' },
            { label: '\ud68c\uc6d0\uac00\uc785', href: '/member/join.html' },
            { label: '\uc8fc\ubb38\uc870\ud68c', href: '/myshop/order/list.html' },
            { label: '\ub9c8\uc774\ud398\uc774\uc9c0', href: '/myshop/index.html' }
          ];
      for (var j = 0; j < links.length; j++) {
        var ra = document.createElement('a');
        ra.href = links[j].href;
        ra.textContent = links[j].label;
        right.appendChild(ra);
      }
      var cart = document.createElement('a');
      cart.href = '/order/basket.html';
      cart.className = 'yh-pb-cart';
      cart.innerHTML = '\uc7a5\ubc14\uad6c\ub2c8 <span id="yh-pb-cart-cnt">' + getCartCount() + '</span>';
      right.appendChild(cart);
      bar.appendChild(right);

      shell.appendChild(bar);
      document.body.insertBefore(shell, document.body.firstChild);
    }

    /* Re-verify cart count */
    var cntEl = document.getElementById('yh-pb-cart-cnt');
    if (cntEl) cntEl.textContent = getCartCount();

    /* Force weather widget cleanly onto left side of Row 1 if present */
    var ww = document.getElementById('yh-weather-widget');
    if (ww && ww.parentNode !== document.body) {
      document.body.appendChild(ww);
    }

    /* Dim backdrop */
    if (!document.getElementById('yh-pb-dim')) {
      var dim = document.createElement('div');
      dim.id = 'yh-pb-dim';
      dim.addEventListener('click', closeDrawer);
      document.body.appendChild(dim);
    }

    /* Close button inside wine #left_menu */
    var lm = document.getElementById('left_menu');
    if (lm && !document.getElementById('yh-pb-close')) {
      var cb = document.createElement('button');
      cb.type = 'button';
      cb.id = 'yh-pb-close';
      cb.setAttribute('aria-label', '\uba54\ub274 \ub2eb\uae30');
      cb.textContent = '\u00d7';
      cb.addEventListener('click', function (ev) {
        ev.preventDefault();
        ev.stopPropagation();
        closeDrawer();
      });
      lm.appendChild(cb);
    }

    if (!window.__yhPbKey) {
      window.__yhPbKey = true;
      document.addEventListener('keydown', function (ev) {
        if (ev.key === 'Escape') closeDrawer();
      });
    }

    /* Position Cafe24 hover .sub-category cleanly OUTSIDE right edge of 280px drawer (never clipped, never overlapping parent text!) */
    if (!window.__yhPbSubObs && window.MutationObserver && lm) {
      window.__yhPbSubObs = true;
      function placeSub() {
        var sc = lm.querySelector('.sub-category');
        if (!sc) return;
        var parentLi = sc.closest ? sc.closest('li') : sc.parentNode;
        var r = parentLi ? parentLi.getBoundingClientRect() : null;
        var lmR = lm.getBoundingClientRect();
        var leftPx = Math.max(280, Math.round(lmR.right));
        sc.style.setProperty('position', 'fixed', 'important');
        sc.style.setProperty('left', (leftPx - 2) + 'px', 'important');
        if (r) {
          var h = sc.offsetHeight || 220;
          var topPx = Math.round(r.top - 4);
          if (topPx + h > window.innerHeight - 16) topPx = Math.max(12, window.innerHeight - h - 16);
          if (topPx < 12) topPx = 12;
          sc.style.setProperty('top', topPx + 'px', 'important');
        }
      }
      new MutationObserver(function () {
        placeSub();
        requestAnimationFrame(placeSub);
      }).observe(lm, { childList: true, subtree: true });
      lm.addEventListener('mouseover', placeSub, true);
    }

    /* Dock #yh-ticker directly under <body> so position:fixed top:0 stays rock-solid while scrolling */
    function dockTicker() {
      var tk = document.getElementById('yh-ticker');
      if (tk && tk.parentNode && tk.parentNode !== document.body) {
        document.body.insertBefore(tk, document.body.firstChild);
      }
    }
    dockTicker();
    setTimeout(dockTicker, 600);
    setTimeout(dockTicker, 1800);

    /* Ensure PC category/list pages (/product/list.html, /category/*) also display the 3 brand cards + 6 quick icons row! */
    function ensureCategoryShowcase() {
      var p = location.pathname || '';
      var isCat = (p.indexOf('/product/list.html') !== -1 || p.indexOf('/category/') !== -1);
      if (!isCat) return;
      if (document.getElementById('yh-brand-cards') || document.getElementById('yh-quick-icons')) return;
      var contents = document.getElementById('contents') || document.getElementById('container');
      if (!contents) return;
      var IMG = 'https://yoonhwi.com/web/upload/';
      var wrap = document.createElement('div');
      wrap.id = 'yh-cat-showcase';
      wrap.innerHTML = ''
        + '<div class="yh-brand-cards" id="yh-brand-cards">'
        + '<a href="/product/list.html?cate_no=79"><img src="' + IMG + 'yh-card-1-leather.jpg" alt="진짜 천연 소가죽"></a>'
        + '<a href="/product/list.html?cate_no=81"><img src="' + IMG + 'yh-card-2-detail.jpg" alt="꼼꼼한 마감 디테일"></a>'
        + '<a href="/product/detail.html?product_no=1338"><img src="' + IMG + 'yh-card-3-atelier.jpg" alt="거품 뺀 데일리백"></a>'
        + '</div>'
        + '<div class="yh-quick-icons" id="yh-quick-icons">'
        + '<a href="/product/list.html?cate_no=79"><img src="' + IMG + 'yh-icon-1-shipping.png" alt="당일 출고">당일 출고 \u203A</a>'
        + '<a id="yh-q-delivery" href="https://www.ilogen.com/web/personal/tkSearch" target="_blank" rel="noopener"><img src="' + IMG + 'yh-cs-2-delivery.png" alt="배송조회">배송조회 \u203A</a>'
        + '<a href="/product/list.html?cate_no=79"><img src="' + IMG + 'yh-icon-2-new-v2.png" alt="NEW IN">NEW IN \u203A</a>'
        + '<a href="/product/list.html?cate_no=81"><img src="' + IMG + 'yh-icon-3-best-v2.png" alt="베스트">베스트 \u203A</a>'
        + '<a href="/product/list.html?cate_no=80"><img src="' + IMG + 'yh-icon-4-sale-v2.png" alt="특가 SALE">특가 SALE \u203A</a>'
        + '<a href="/product/list.html?cate_no=133"><img src="' + IMG + 'yh-icon-5-small-v2.png" alt="가죽소품">가죽소품 \u203A</a>'
        + '</div>';
      contents.insertBefore(wrap, contents.firstChild);
    }
    ensureCategoryShowcase();
    setTimeout(ensureCategoryShowcase, 400);

    html.classList.add('yh-pb-ready');
    return true;
  }

  function init() {
    buildShell();
    var tries = 0;
    var iv = setInterval(function () {
      buildShell();
      if (++tries > 20) clearInterval(iv);
    }, 350);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
  window.addEventListener('load', buildShell);
})();

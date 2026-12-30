(function () {
  if (location.hostname.indexOf('m.') === 0) return;
  try {
    if (window.self !== window.top || /basket_option|layer_option|product_option|option\.html|stocklayer|popup/i.test(location.pathname + location.search)) {
      return;
    }
  } catch (e) {}

  var html = document.documentElement;
  var CATS = [
    { label: '\uc624\ub298\uc758 \uc2e0\uc0c1', href: '/category/\uc624\ub298\uc758-\uc2e0\uc0c1/79/', dot: true },
    { label: '\ud2b9\uac00 SALE', href: '/category/\ud2b9\uac00-sale/80/', accent: true, dot: true },
    { label: '\ubca0\uc2a4\ud2b8', href: '/product/list.html?cate_no=81' },
    { label: '\uc5ec\uc131\uac00\ubc29', href: '/category/\uc5ec\uc131\uac00\ubc29/24/' },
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
    var bodyTxt = document.getElementById('header');
    if (bodyTxt && bodyTxt.querySelector('a[href*="logout"]')) return true;
    return false;
  }

  function getCartCount() {
    var selectors = [
      '.EC-Layout-Basket-count',
      '.xans-layout-orderbasketcount a',
      '.xans-layout-statelogoff a[href*="basket"]',
      '.xans-layout-statelogon a[href*="basket"]',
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

  function buildBar() {
    var hdr = document.getElementById('header');
    if (!hdr) return false;
    var bar = document.getElementById('yh-pb-bar');
    if (!bar) {
      bar = document.createElement('nav');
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

      hdr.appendChild(bar);
    }

    var cntEl = document.getElementById('yh-pb-cart-cnt');
    if (cntEl) cntEl.textContent = getCartCount();

    /* Backdrop dim */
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

    /* Ensure ESC closes drawer */
    if (!window.__yhPbKey) {
      window.__yhPbKey = true;
      document.addEventListener('keydown', function (ev) {
        if (ev.key === 'Escape') closeDrawer();
      });
    }

    /* Recompute container top padding cleanly only when header height changes */
    var cont = document.getElementById('container');
    if (cont && hdr) {
      var hh = Math.round(hdr.getBoundingClientRect().height);
      var pt = parseFloat(cont.style.paddingTop || '0');
      if (hh > 40 && Math.abs(pt - hh) > 2) {
        /* Only adjust if header is fixed */
        var pos = '';
        try { pos = getComputedStyle(hdr).position; } catch (e) {}
        if (pos === 'fixed') cont.style.paddingTop = hh + 'px';
      }
    }

    html.classList.add('yh-pb-ready');
    return true;
  }

  function init() {
    buildBar();
    var tries = 0;
    var iv = setInterval(function () {
      buildBar();
      if (++tries > 20) clearInterval(iv);
    }, 350);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
  window.addEventListener('load', buildBar);
})();

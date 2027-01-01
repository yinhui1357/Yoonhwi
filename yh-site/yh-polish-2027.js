/* ==========================================================================
   YOONHWI POLISH 2027-01-01  (yh-polish-2027.js)
   - Wholesale hub (board_no=5/1002/3001/101)
     · MEMBERSHIP card : 사업자회원(도매) 로그인 시 '사업자회원 [전체 열람]' + 열림/체크 아이콘
                         비로그인·일반회원은 '일반회원 [일부 잠금]' + 자물쇠 유지
     · copy unification : '사업자 승인 완료 후 …' → '사업자 회원가입 시 즉시 …'
   - join_result.html : 사업자 가입 완료 안내 '가입 즉시 도매관이 열립니다'
   ========================================================================== */
(function () {
  if (window.__yhPolish2027) return;
  window.__yhPolish2027 = true;

  var PATH = location.pathname || '';

  var IC_LOCK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
  var IC_OPEN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V7.4a4 4 0 0 1 7.5-1.9"/><path d="M9.5 15.7l2 2 3.6-4.2"/></svg>';

  function setText(el, txt) { if (el && el.textContent !== txt) el.textContent = txt; }

  /* ---------- join_result : 사업자 가입 완료 안내 문구 통일 ---------- */
  function fixJoinResult() {
    if (PATH !== '/member/join_result.html') return;
    var box = document.getElementById('yh-biz-result-notice');
    if (!box) return;
    var want = '<strong>도매·주문제작 전용관 안내</strong> 사업자 회원(개인사업자·법인사업자·기관·단체)으로 가입하시면 가입 즉시 도매관이 열립니다. 문의: 카카오톡 @윤휘백 또는 032-710-6286';
    if (box.getAttribute('data-yh-pol') !== '1' || box.innerHTML !== want) {
      box.setAttribute('data-yh-pol', '1');
      if (box.innerHTML !== want) box.innerHTML = want;
    }
  }

  /* ---------- wholesale hub ---------- */
  var bizState = 'unknown'; /* unknown | guest | locked | biz */
  var probing = false;

  function isLoggedIn() {
    if (document.querySelector('a[href*="/exec/front/Member/logout" i], a[href*="/member/logout" i]')) return true;
    try { if (window.CAPP_ASYNC_METHODS && window.CAPP_ASYNC_METHODS.IS_LOGIN) return true; } catch (e) {}
    return false;
  }

  function probeMembership() {
    if (bizState !== 'unknown' || probing) return;
    if (!isLoggedIn()) { bizState = 'guest'; return; }
    probing = true;
    try {
      fetch('/board/free/list.html?board_no=1002', { credentials: 'include', cache: 'no-store' })
        .then(function (r) { return r.text(); })
        .then(function (t) {
          var denied = t.indexOf('그룹에게만 글 읽기 권한') >= 0 || t.indexOf('권한이 없습니다') >= 0;
          var ok = !denied && (t.indexOf('xans-board-listpackage') >= 0 || t.indexOf('xans-board-list') >= 0);
          bizState = ok ? 'biz' : 'locked';
          probing = false;
          applyMembership();
        })
        .catch(function () { probing = false; bizState = 'locked'; applyMembership(); });
    } catch (e) { probing = false; bizState = 'locked'; }
  }

  function applyMembership() {
    var w = document.getElementById('yhwh');
    if (!w) return;
    var isBiz = bizState === 'biz';

    /* --- sidebar MEMBERSHIP card (PC) --- */
    var mem = w.querySelector('.yh-mem');
    if (mem) {
      var r1 = mem.querySelector('.yh-mem-r1');
      if (r1) {
        var b = r1.querySelector('b');
        var tg = r1.querySelector('.yh-tag');
        var ic = r1.querySelector('.yh-mem-ico');
        if (isBiz) {
          setText(b, '사업자회원');
          setText(tg, '전체 열람');
          if (ic) { if (ic.getAttribute('data-s') !== 'open') { ic.innerHTML = IC_OPEN; ic.setAttribute('data-s', 'open'); } }
          if (mem.className.indexOf('yh-pol-biz') < 0) mem.className += ' yh-pol-biz';
          setText(mem.querySelector('.yh-mem-p1'), '도매 신상 카탈로그 · 주문제작 견적 · 소싱 문의 전체 열람 가능');
          setText(mem.querySelector('.yh-mem-p2'), '사업자 회원 인증 완료 · 도매 단가 1:1 안내');
          var p3 = mem.querySelector('.yh-mem-p3');
          if (p3) {
            if (p3.getAttribute('data-yh-upd') !== '1') p3.setAttribute('data-yh-upd', '1');
            if (p3.getAttribute('data-yh-copy') !== 'v3') p3.setAttribute('data-yh-copy', 'v3');
            setText(p3, '※ 사업자등록증 확인 완료 · 도매 회원');
          }
        } else {
          setText(b, '일반회원');
          setText(tg, '일부 잠금');
          if (ic) { if (ic.getAttribute('data-s') !== 'lock') { ic.innerHTML = IC_LOCK; ic.setAttribute('data-s', 'lock'); } }
          if (mem.className.indexOf(' yh-pol-biz') >= 0) mem.className = mem.className.replace(/\s*yh-pol-biz/g, '');
          setText(mem.querySelector('.yh-mem-p2'), '사업자 회원가입 시 즉시 전체 열람');
          var p3g = mem.querySelector('.yh-mem-p3');
          if (p3g) {
            if (p3g.getAttribute('data-yh-upd') !== '1') p3g.setAttribute('data-yh-upd', '1');
            if (p3g.getAttribute('data-yh-copy') !== 'v3') p3g.setAttribute('data-yh-copy', 'v3');
          }
        }
        if (!ic) {
          ic = document.createElement('span');
          ic.className = 'yh-mem-ico';
          ic.setAttribute('aria-hidden', 'true');
          ic.innerHTML = isBiz ? IC_OPEN : IC_LOCK;
          ic.setAttribute('data-s', isBiz ? 'open' : 'lock');
          r1.insertBefore(ic, r1.firstChild);
        }
      }
    }

    /* --- mobile membership bar (.yh-mem2) --- */
    var mem2 = w.querySelector('.yh-mem2');
    if (mem2) {
      var b2 = mem2.querySelector('b');
      var t2 = mem2.querySelector('.yh-tag');
      var m2t = mem2.querySelector('.yh-m2t');
      var ic2 = mem2.querySelector('.yh-mem-ico');
      if (isBiz) {
        setText(b2, '사업자회원');
        setText(t2, '전체 열람');
        if (m2t) {
          if (m2t.getAttribute('data-yh-upd') !== '1') m2t.setAttribute('data-yh-upd', '1');
          if (m2t.getAttribute('data-yh-copy') !== 'v3') m2t.setAttribute('data-yh-copy', 'v3');
        }
        setText(m2t, '도매 신상 카탈로그 · 견적·샘플 · 소싱 문의 전체 열람 가능');
        if (mem2.className.indexOf('yh-pol-biz') < 0) mem2.className += ' yh-pol-biz';
      } else {
        setText(b2, '일반회원');
        setText(t2, '일부 잠금');
      }
      if (!ic2) {
        ic2 = document.createElement('span');
        ic2.className = 'yh-mem-ico';
        ic2.setAttribute('aria-hidden', 'true');
        ic2.innerHTML = isBiz ? IC_OPEN : IC_LOCK;
        ic2.setAttribute('data-s', isBiz ? 'open' : 'lock');
        if (b2 && b2.parentNode) b2.parentNode.insertBefore(ic2, b2); else mem2.insertBefore(ic2, mem2.firstChild);
      } else {
        if (ic2.getAttribute('data-s') !== (isBiz ? 'open' : 'lock')) {
          ic2.innerHTML = isBiz ? IC_OPEN : IC_LOCK;
          ic2.setAttribute('data-s', isBiz ? 'open' : 'lock');
        }
      }
    }

    /* --- mobile board chips lock emoji --- */
    if (isBiz) {
      var cls = w.querySelectorAll('.yh-chip .yh-cl');
      for (var i = 0; i < cls.length; i++) {
        if (cls[i].textContent !== '✓') cls[i].textContent = '✓';
        if (cls[i].className.indexOf('yh-pol-open') < 0) cls[i].className += ' yh-pol-open';
      }
    }
  }

  function fixHubCopy() {
    var w = document.getElementById('yhwh');
    if (!w) return;
    /* hero headline swap: remove '중간 마진 없는' */
    var h1 = w.querySelector('.yh-hero-l h1');
    if (h1 && h1.textContent.indexOf('중간 마진 없는') >= 0) {
      h1.innerHTML = '윤휘가방 중국 직영 공장 ·<br>원하시는 모든 상품 찾아 드립니다';
    }
    /* sidebar / infobox leftover '승인 후' copy */
    var spans = w.querySelectorAll('.yh-infobox span');
    for (var i = 0; i < spans.length; i++) {
      if (spans[i].textContent.replace(/\s+/g, ' ').trim() === '사업자등록증 확인 후 관리자 승인') {
        spans[i].textContent = '사업자 회원가입 시 즉시 열람';
      }
    }
    /* gate card body (login?returnUrl=locked board) */
    var gp = document.querySelectorAll('#yhwh-gate p');
    for (var j = 0; j < gp.length; j++) {
      if (gp[j].textContent.indexOf('승인 완료 후') >= 0) {
        gp[j].setAttribute('data-yh-pol', '1');
        gp[j].innerHTML = '사업자 회원가입 시 즉시 전용관(공장 영상 · 카탈로그 · 견적 문의)을 열람할 수 있습니다.';
      }
    }
  }

  /* ---------- 전체 컬렉션 : · 71 / 설명 / 기존 전체 칩 제거 + 4버튼 반짝임 & 서브 카테고리 펼침 ---------- */
  var COL_CATS = [
    {
      key: 'women',
      label: '여성가방',
      cate: 24,
      subs: [
        ['전체', 24, 1],
        ['크로스백', 30],
        ['토트백', 31],
        ['숄더백', 29],
        ['클러치백', 107],
        ['백팩', 117],
        ['미니백', 43],
        ['지갑', 162]
      ]
    },
    {
      key: 'men',
      label: '남성가방',
      cate: 132,
      subs: [
        ['전체', 132, 1],
        ['숄더백', 150],
        ['크로스백', 151],
        ['남성백팩', 155],
        ['남성서류가방', 152],
        ['남성클러치백', 153]
      ]
    },
    {
      key: 'charm',
      label: '백참·키링',
      cate: 25,
      hideBags: 1,
      emptyMsg: '등록된 인형 상품이 없습니다.',
      subs: [
        ['인형', 25]
      ]
    },
    {
      key: 'acc',
      label: '가죽소품',
      cate: 133,
      hideBags: 1,
      emptyMsg: '등록된 가죽소품 상품이 없습니다.',
      subs: [
        ['키링', 25],
        ['악세사리', 158]
      ]
    }
  ];

  var activeColKey = '';

  function renderColSub(key) {
    var subBox = document.getElementById('yh-col-sub');
    var nav = document.getElementById('yh-col-nav');
    var sec = document.getElementById('yh-all-bags');
    var emptyEl = document.getElementById('yh-col-empty');
    if (!subBox || !nav) return;
    var btns = nav.querySelectorAll('.yh-col-main-btn');
    for (var i = 0; i < btns.length; i++) {
      var isOn = btns[i].getAttribute('data-col-key') === key;
      btns[i].classList.toggle('is-open', isOn);
      btns[i].setAttribute('aria-expanded', isOn ? 'true' : 'false');
    }
    if (!key) {
      subBox.classList.remove('is-open');
      subBox.innerHTML = '';
      if (sec) sec.classList.remove('yh-hide-bags');
      if (emptyEl) emptyEl.textContent = '';
      return;
    }
    var cat = null;
    for (var j = 0; j < COL_CATS.length; j++) {
      if (COL_CATS[j].key === key) { cat = COL_CATS[j]; break; }
    }
    if (!cat) return;
    var html = '';
    for (var k = 0; k < cat.subs.length; k++) {
      var item = cat.subs[k];
      var cls = item[2] ? 'yh-col-sub-btn is-all' : 'yh-col-sub-btn';
      html += '<a class="' + cls + '" href="/product/list.html?cate_no=' + item[1] + '">' + item[0] + '</a>';
    }
    subBox.innerHTML = html;
    subBox.classList.add('is-open');
    if (sec) {
      if (cat.hideBags) {
        sec.classList.add('yh-hide-bags');
        if (!emptyEl) {
          emptyEl = document.createElement('div');
          emptyEl.id = 'yh-col-empty';
          var grid = document.getElementById('yh-allbags-grid') || sec.querySelector('.yh-clean-grid');
          if (grid && grid.parentNode) grid.parentNode.insertBefore(emptyEl, grid);
          else sec.appendChild(emptyEl);
        }
        emptyEl.textContent = cat.emptyMsg || '등록된 상품이 없습니다.';
      } else {
        sec.classList.remove('yh-hide-bags');
        if (emptyEl) emptyEl.textContent = '';
      }
    }
  }

  function buildCollectionNav() {
    var titleEl = document.getElementById('yh-allbags-title');
    if (!titleEl) return;
    /* Strip · 71 text/span safely */
    var cntEl = document.getElementById('yh-allbags-count');
    if (cntEl && cntEl.textContent !== '') cntEl.textContent = '';
    var subEl = document.getElementById('yh-allbags-sub');
    if (subEl && subEl.textContent !== '') subEl.textContent = '';
    var nd = titleEl.childNodes;
    for (var i = 0; i < nd.length; i++) {
      if (nd[i].nodeType === 3 && nd[i].nodeValue.indexOf('·') >= 0) {
        nd[i].nodeValue = '전체 컬렉션';
      }
    }
    if (document.getElementById('yh-col-nav')) return;
    var head = titleEl.parentNode;
    if (!head) return;
    var nav = document.createElement('div');
    nav.id = 'yh-col-nav';
    var row = document.createElement('div');
    row.className = 'yh-col-main-row';
    for (var c = 0; c < COL_CATS.length; c++) {
      var cat = COL_CATS[c];
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'yh-col-main-btn';
      btn.setAttribute('data-col-key', cat.key);
      btn.setAttribute('aria-expanded', 'false');
      btn.innerHTML = '<span>' + cat.label + '</span><span class="yh-col-arr" aria-hidden="true">▼</span>'
        + '<span class="yhwh-b2b-star s1" aria-hidden="true"></span>'
        + '<span class="yhwh-b2b-star s2" aria-hidden="true"></span>';
      (function (k) {
        btn.addEventListener('click', function (ev) {
          ev.preventDefault();
          activeColKey = (activeColKey === k) ? '' : k;
          renderColSub(activeColKey);
        });
      })(cat.key);
      row.appendChild(btn);
    }
    var subBox = document.createElement('div');
    subBox.id = 'yh-col-sub';
    subBox.setAttribute('role', 'region');
    subBox.setAttribute('aria-label', '세부 카테고리');
    nav.appendChild(row);
    nav.appendChild(subBox);
    if (head.nextSibling) {
      head.parentNode.insertBefore(nav, head.nextSibling);
    } else {
      head.parentNode.appendChild(nav);
    }
  }

  /* ---------- PC only : move '사업자 로그인' right next to '도매·주문제작 B2B' pill (B2B stays put!) ---------- */
  function movePcBizNextToB2B() {
    if (/^m\./.test(location.hostname)) return;
    var cats = document.getElementById('yh-pb-cats');
    if (!cats) return;
    var b2bLi = cats.querySelector('li.yhwh-navli:not(.yhwh-bizli)');
    if (!b2bLi) return;
    var right = document.getElementById('yh-pb-right');
    var bizLi = cats.querySelector('li.yhwh-bizli');
    if (isLoggedIn()) {
      if (bizLi && bizLi.parentNode) bizLi.parentNode.removeChild(bizLi);
      return;
    }
    var bizA = (bizLi && bizLi.querySelector('a.yhwh-pc-biz')) || (right && right.querySelector('a.yhwh-pc-biz'));
    if (!bizA) return;
    if (!bizLi) {
      bizLi = document.createElement('li');
      bizLi.className = 'yhwh-navli yhwh-bizli';
      if (b2bLi.nextSibling) cats.insertBefore(bizLi, b2bLi.nextSibling);
      else cats.appendChild(bizLi);
    } else if (bizLi.previousSibling !== b2bLi) {
      if (b2bLi.nextSibling) cats.insertBefore(bizLi, b2bLi.nextSibling);
      else cats.appendChild(bizLi);
    }
    if (bizA.parentNode !== bizLi) {
      bizLi.appendChild(bizA);
    }
    if (bizA.className.indexOf('yhwh-biz-twin') < 0) {
      bizA.className += ' yhwh-biz-twin';
    }
    bizA.setAttribute('href', '/member/login.html?yhbiz=1');
    if (!bizA.textContent || bizA.textContent.trim().indexOf('사업자') < 0) {
      bizA.textContent = '사업자 로그인';
    }
  }


  /* ---------- 11. PC left drawer (#left_menu): sparkling B2B bar above CATEGORY ---------- */
  function ensurePcDrawerB2B() {
    if (/^m\./.test(location.hostname) || window.innerWidth < 768) return;
    var lm = document.getElementById('left_menu');
    if (!lm) return;
    var white = lm.querySelector('.white') || lm;
    if (document.getElementById('yh-pc-dr-b2b')) return;
    var catH = null;
    var h2s = white.querySelectorAll('h2');
    for (var i = 0; i < h2s.length; i++) {
      if ((h2s[i].textContent || '').indexOf('CATEGORY') >= 0) { catH = h2s[i]; break; }
    }
    var a = document.createElement('a');
    a.id = 'yh-pc-dr-b2b';
    a.className = 'yh-pc-dr-b2b';
    a.href = '/board/free/list.html?board_no=5';
    a.innerHTML =
      '<span class="yh-drb-left"><span class="yh-drb-txt">도매·주문제작</span><span class="yh-drb-tag">B2B</span></span>' +
      '<span class="yh-drb-go">사업자 회원 신청 &rarr;</span>' +
      '<i class="yhwh-b2b-star s1" aria-hidden="true"></i>' +
      '<i class="yhwh-b2b-star s2" aria-hidden="true"></i>' +
      '<i class="yhwh-b2b-star s3" aria-hidden="true"></i>' +
      '<i class="yhwh-b2b-star s4" aria-hidden="true"></i>' +
      '<i class="yhwh-b2b-star s5" aria-hidden="true"></i>' +
      '<i class="yhwh-b2b-star s6" aria-hidden="true"></i>';
    if (catH && catH.parentNode) catH.parentNode.insertBefore(a, catH);
    else white.insertBefore(a, white.firstChild);
  }

  /* ---------- tick ---------- */
  function tick() {
    try { fixJoinResult(); } catch (e) {}
    try { buildCollectionNav(); } catch (e) {}
    try { movePcBizNextToB2B(); } catch (e) {}
    try { ensurePcDrawerB2B(); } catch (e) {}
    try {
      var w = document.getElementById('yhwh');
      if (w) {
        fixHubCopy();
        probeMembership();
        applyMembership();
      }
      fixGate();
    } catch (e) {}
  }

  function fixGate() {
    var gp = document.querySelectorAll('#yhwh-gate p');
    for (var j = 0; j < gp.length; j++) {
      if (gp[j].textContent.indexOf('승인 완료 후') >= 0) {
        gp[j].setAttribute('data-yh-pol', '1');
        gp[j].innerHTML = '사업자 회원가입 시 즉시 전용관(공장 영상 · 카탈로그 · 견적 문의)을 열람할 수 있습니다.';
      }
    }
  }

  tick();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', tick);
  window.addEventListener('load', tick);
  var n = 0, iv = window.setInterval(function () { tick(); if (++n > 60) window.clearInterval(iv); }, 300);
  var mo = null, moT = 0;
  function safeTick() {
    if (mo) { try { mo.disconnect(); } catch (e) {} }
    try { tick(); } finally {
      if (mo && document.documentElement) {
        try { mo.observe(document.documentElement, { childList: true, subtree: true }); } catch (e) {}
      }
    }
  }
  if (window.MutationObserver && document.documentElement) {
    try {
      mo = new MutationObserver(function () {
        if (moT) return;
        moT = window.setTimeout(function () { moT = 0; safeTick(); }, 100);
      });
      mo.observe(document.documentElement, { childList: true, subtree: true });
    } catch (e) {}
  }
})();

/* ---------- 2027-01-01 실시간 날씨·계절 3겹 입체 효과 (12종 · 홈 전용 · 은은한 명품샵 톤) ---------- */
(function () {
  if (window.__yhWfx3d) return;
  window.__yhWfx3d = true;

  var p = (location.pathname || '/').replace(/\/+$/, '') || '/';
  var isHome = (p === '/' || p === '/index.html' || p === '/skin-mobile/index.html');
  var VALID = ['snow','rain','thunder','hail','wind','sakura','summer','heatwave','brightsun','leaf','earlywinter','xmas'];

  function hideLegacy() {
    var ids = ['yh-snow-v2-canvas', 'yh-snow-canvas', 'yh-weather-fx-canvas'];
    for (var i = 0; i < ids.length; i++) {
      var el = document.getElementById(ids[i]);
      if (el) { el.style.setProperty('display', 'none', 'important'); el.style.setProperty('opacity', '0', 'important'); }
    }
  }
  hideLegacy();
  var hIv = 0, hT = setInterval(function () { hideLegacy(); if (++hIv > 40) clearInterval(hT); }, 250);

  if (!isHome) return;

  var qMatch = (location.search || '').match(/[?&]yhfx=([a-z]+)/i);
  var forced = (qMatch && VALID.indexOf(qMatch[1].toLowerCase()) >= 0) ? qMatch[1].toLowerCase() : null;

  var API = 'https://api.open-meteo.com/v1/forecast?latitude=37.5164&longitude=126.7889&current=temperature_2m,weather_code,wind_speed_10m,precipitation,snowfall&timezone=Asia%2FSeoul';
  var CACHE_KEY = 'yh_wfx3d_cache_v1';

  function pickSeason(now) {
    var m = now.getMonth() + 1, d = now.getDate();
    if (m === 12) return 'xmas';
    if (m >= 3 && m <= 5) return 'sakura';
    if (m >= 6 && m <= 8) return 'summer';
    if (m === 11 && d >= 20) return 'earlywinter';
    if (m >= 9 && m <= 11) return 'leaf';
    return 'earlywinter';
  }

  function decideMode(w) {
    if (forced) return forced;
    var now = new Date();
    var m = now.getMonth() + 1;
    if (w && typeof w.code === 'number') {
      var code = w.code, wind = Number(w.wind) || 0, temp = Number(w.temp), sf = Number(w.snowfall) || 0;
      if (code === 96 || code === 99) return 'hail';
      if (code === 95) return 'thunder';
      if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return 'rain';
      if ((code >= 71 && code <= 77) || code === 85 || code === 86 || sf > 0) return 'snow';
      if (wind >= 25) return 'wind';
      if (!isNaN(temp) && temp >= 30) return 'heatwave';
      if (m === 12) return 'xmas';
      if (code === 0) return 'brightsun';
    }
    return pickSeason(now);
  }

  var cv = null, ctx = null, W = 0, H = 0, DPR = 1, raf = 0, mode = '', parts = [], bolts = [], nextBolt = 0, flashA = 0, activeBolt = null, lastTs = 0;

  function rnd(a, b) { return a + Math.random() * (b - a); }
  function layerZ() {
    var r = Math.random();
    if (r < 0.42) return 0.48; // back: small, slow, soft
    if (r < 0.78) return 0.78; // mid
    return 1.12;               // front: bigger, faster, crisp
  }

  var SAK = ['#f7c6d2','#f2a9bc','#fce1e8','#e898b0'];
  var LEAF = ['#c45036','#d6802d','#a93d2e','#dfb044','#8d422c'];

  function makeCanvas() {
    if (cv && cv.parentNode) return;
    cv = document.createElement('canvas');
    cv.id = 'yh-wfx3d-canvas';
    cv.setAttribute('aria-hidden', 'true');
    cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9985;display:block;';
    (document.body || document.documentElement).appendChild(cv);
    ctx = cv.getContext('2d');
    resize();
  }

  function resize() {
    if (!cv) return;
    DPR = Math.min(window.devicePixelRatio || 1, 1.5);
    W = window.innerWidth || document.documentElement.clientWidth || 390;
    H = window.innerHeight || document.documentElement.clientHeight || 844;
    cv.width = Math.round(W * DPR);
    cv.height = Math.round(H * DPR);
    if (ctx) ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  }

  function initParts() {
    parts = [];
    var areaScale = Math.min(1.5, Math.max(0.85, (W * H) / (390 * 844)));
    var i, z, n;
    if (mode === 'snow' || mode === 'earlywinter') {
      n = Math.round((mode === 'snow' ? 38 : 16) * areaScale);
      for (i = 0; i < n; i++) {
        z = layerZ();
        parts.push({ x: rnd(0, W), y: rnd(0, H), z: z, r: rnd(1.5, 3.6) * z, vy: rnd(20, 48) * z, ph: rnd(0, 6.283), fr: rnd(0.8, 1.8), op: (mode === 'snow' ? 0.34 : 0.28) + z * 0.28 });
      }
    } else if (mode === 'rain' || mode === 'thunder') {
      n = Math.round((mode === 'thunder' ? 62 : 44) * areaScale);
      for (i = 0; i < n; i++) {
        z = layerZ();
        parts.push({ x: rnd(0, W + 80), y: rnd(0, H), z: z, len: rnd(14, 28) * z, vy: rnd(340, 560) * z, vx: -rnd(80, 130) * z, op: 0.16 + z * 0.24 });
      }
      nextBolt = performance.now() + rnd(4200, 7500);
      if (forced === 'thunder') nextBolt = performance.now() + 900;
    } else if (mode === 'hail') {
      n = Math.round(34 * areaScale);
      for (i = 0; i < n; i++) {
        z = layerZ();
        parts.push({ t: i % 3 === 0 ? 'sleet' : 'ice', x: rnd(0, W + 50), y: rnd(0, H), z: z, r: rnd(1.8, 3.8) * z, len: rnd(12, 22) * z, vy: rnd(280, 470) * z, vx: -rnd(75, 120) * z, op: 0.28 + z * 0.36 });
      }
    } else if (mode === 'wind') {
      var wn = Math.round(11 * areaScale);
      for (i = 0; i < wn; i++) {
        z = layerZ();
        parts.push({ t: 'line', x: rnd(-140, W + 80), y: rnd(40, H - 40), z: z, len: rnd(70, 150) * z, vx: rnd(140, 240) * z, ph: rnd(0, 6.283), op: 0.14 + z * 0.16 });
      }
      var dn = Math.round(16 * areaScale);
      for (i = 0; i < dn; i++) {
        z = layerZ();
        parts.push({ t: 'dust', x: rnd(0, W), y: rnd(0, H), z: z, r: rnd(1.0, 2.2) * z, vx: rnd(110, 210) * z, ph: rnd(0, 6.283), op: 0.16 + z * 0.18 });
      }
    } else if (mode === 'sakura' || mode === 'leaf') {
      n = Math.round((mode === 'sakura' ? 20 : 16) * areaScale);
      for (i = 0; i < n; i++) {
        z = layerZ();
        parts.push({ x: rnd(0, W), y: rnd(0, H), z: z, s: rnd(mode === 'sakura' ? 4.8 : 6.2, mode === 'sakura' ? 8.2 : 10.6) * z, vy: rnd(24, 52) * z, vx: rnd(-10, 20) * z, rot: rnd(0, 6.283), vr: rnd(-1.4, 1.4), ph: rnd(0, 6.283), fr: rnd(0.9, 1.9), c: Math.floor(Math.random() * (mode === 'sakura' ? SAK.length : LEAF.length)), op: 0.36 + z * 0.34 });
      }
    } else if (mode === 'summer' || mode === 'brightsun') {
      n = Math.round((mode === 'brightsun' ? 14 : 16) * areaScale);
      for (i = 0; i < n; i++) {
        z = layerZ();
        parts.push({ x: rnd(0, W), y: rnd(0, H), z: z, r: rnd(1.8, 4.2) * z, vy: -rnd(8, 22) * z, ph: rnd(0, 6.283), fr: rnd(0.7, 1.5), cool: (mode === 'summer' && Math.random() < 0.32), op: 0.18 + z * 0.24 });
      }
    } else if (mode === 'heatwave') {
      n = Math.round(7 * areaScale);
      for (i = 0; i < n; i++) {
        parts.push({ t: 'wave', y: rnd(H * 0.25, H), vy: -rnd(18, 36), ph: rnd(0, 6.283), op: rnd(0.08, 0.16) });
      }
      for (i = 0; i < 12; i++) {
        z = layerZ();
        parts.push({ t: 'ember', x: rnd(0, W), y: rnd(0, H), z: z, r: rnd(1.4, 3.0) * z, vy: -rnd(20, 44) * z, ph: rnd(0, 6.283), op: 0.16 + z * 0.18 });
      }
    } else if (mode === 'xmas') {
      n = Math.round(20 * areaScale);
      for (i = 0; i < n; i++) {
        z = layerZ();
        parts.push({ t: 'snow', x: rnd(0, W), y: rnd(0, H), z: z, r: rnd(1.3, 3.0) * z, vy: rnd(18, 40) * z, ph: rnd(0, 6.283), op: 0.28 + z * 0.26 });
      }
      for (i = 0; i < 10; i++) {
        z = layerZ();
        parts.push({ t: 'star', x: rnd(14, W - 14), y: rnd(34, H - 40), z: z, r: rnd(3.8, 7.6) * z, ph: rnd(0, 6.283), fr: rnd(1.1, 2.2), red: Math.random() < 0.26 });
      }
    }
  }

  function makeBolt() {
    var x0 = rnd(W * 0.22, W * 0.82), x1 = x0 + rnd(-W * 0.25, W * 0.25), y1 = H * rnd(0.55, 0.78);
    var main = [{ x: x0, y: 0 }], brs = [];
    for (var i = 1; i <= 8; i++) {
      var u = i / 8, nx = x0 + (x1 - x0) * u + rnd(-22, 22), ny = y1 * u;
      main.push({ x: nx, y: ny });
      if (i >= 2 && i <= 6 && Math.random() < 0.55) {
        var b = [{ x: nx, y: ny }], bx = nx, by = ny, dir = Math.random() < 0.5 ? -1 : 1;
        for (var j = 0; j < 3; j++) { bx += dir * rnd(16, 30); by += rnd(22, 36); b.push({ x: bx, y: by }); }
        brs.push(b);
      }
    }
    return { main: main, brs: brs };
  }

  function drawStar(cx, cy, r, fill) {
    var ri = r * 0.28;
    ctx.beginPath();
    for (var k = 0; k < 8; k++) {
      var a = k * Math.PI / 4, rr = (k % 2 === 0) ? r : ri;
      var px = cx + Math.cos(a) * rr, py = cy + Math.sin(a) * rr;
      if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
  }

  function drawPetal(p, col) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.scale(1, 0.34 + 0.66 * Math.abs(Math.cos(p.ph)));
    ctx.beginPath();
    var s = p.s;
    ctx.moveTo(0, -s);
    ctx.bezierCurveTo(s * 0.85, -s * 0.72, s * 0.88, s * 0.52, 0, s);
    ctx.bezierCurveTo(-s * 0.88, s * 0.52, -s * 0.85, -s * 0.72, 0, -s);
    ctx.globalAlpha = Math.min(0.82, p.op);
    ctx.fillStyle = col;
    ctx.fill();
    ctx.restore();
  }

  function tick(ts) {
    if (document.hidden) { lastTs = ts; raf = requestAnimationFrame(tick); return; }
    if (!lastTs) lastTs = ts;
    var dt = Math.min(0.05, Math.max(0.004, (ts - lastTs) / 1000));
    lastTs = ts;

    ctx.clearRect(0, 0, W, H);
    var i, p, g;

    if (mode === 'snow' || mode === 'earlywinter') {
      if (mode === 'earlywinter') {
        g = ctx.createLinearGradient(0, 0, 0, H * 0.22);
        g.addColorStop(0, 'rgba(195,218,240,0.16)');
        g.addColorStop(1, 'rgba(195,218,240,0)');
        ctx.fillStyle = g; ctx.fillRect(0, 0, W, H * 0.22);
      }
      for (i = 0; i < parts.length; i++) {
        p = parts[i];
        p.ph += p.fr * dt;
        p.y += p.vy * dt;
        p.x += Math.sin(p.ph) * 14 * p.z * dt;
        if (p.y > H + 12) { p.y = -12; p.x = rnd(0, W); }
        g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 1.4);
        g.addColorStop(0, 'rgba(255,255,255,' + p.op.toFixed(2) + ')');
        g.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 1.4, 0, 6.283); ctx.fill();
      }
    } else if (mode === 'rain' || mode === 'thunder') {
      ctx.fillStyle = (mode === 'thunder') ? 'rgba(16,24,38,0.14)' : 'rgba(22,34,50,0.08)';
      ctx.fillRect(0, 0, W, H);
      for (i = 0; i < parts.length; i++) {
        p = parts[i];
        p.x += p.vx * dt; p.y += p.vy * dt;
        if (p.y > H + 30 || p.x < -40) { p.y = -rnd(10, 60); p.x = rnd(0, W + 90); }
        ctx.beginPath();
        ctx.strokeStyle = 'rgba(218,234,252,' + p.op.toFixed(2) + ')';
        ctx.lineWidth = Math.max(0.7, 0.9 * p.z);
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x + p.vx * 0.036, p.y + p.len);
        ctx.stroke();
      }
      if (mode === 'thunder') {
        if (ts >= nextBolt) {
          activeBolt = makeBolt();
          flashA = 0.85;
          nextBolt = ts + (forced === 'thunder' ? rnd(2800, 4600) : rnd(6500, 11000));
        }
        if (flashA > 0.02) {
          ctx.fillStyle = 'rgba(220,238,255,' + (flashA * 0.18).toFixed(3) + ')';
          ctx.fillRect(0, 0, W, H);
          if (activeBolt) {
            ctx.save();
            ctx.lineCap = 'round'; ctx.lineJoin = 'round';
            var drawLine = function (pts, stroke, lw) {
              ctx.beginPath(); ctx.strokeStyle = stroke; ctx.lineWidth = lw;
              ctx.moveTo(pts[0].x, pts[0].y);
              for (var k = 1; k < pts.length; k++) ctx.lineTo(pts[k].x, pts[k].y);
              ctx.stroke();
            };
            drawLine(activeBolt.main, 'rgba(120,185,255,' + (flashA * 0.55).toFixed(2) + ')', 9);
            drawLine(activeBolt.main, 'rgba(255,255,255,' + (flashA * 0.88).toFixed(2) + ')', 2.4);
            for (var b = 0; b < activeBolt.brs.length; b++) {
              drawLine(activeBolt.brs[b], 'rgba(155,205,255,' + (flashA * 0.4).toFixed(2) + ')', 4);
              drawLine(activeBolt.brs[b], 'rgba(248,252,255,' + (flashA * 0.72).toFixed(2) + ')', 1.2);
            }
            ctx.restore();
          }
          flashA *= Math.pow(0.06, dt);
        }
      }
    } else if (mode === 'hail') {
      ctx.fillStyle = 'rgba(20,34,52,0.10)'; ctx.fillRect(0, 0, W, H);
      for (i = 0; i < parts.length; i++) {
        p = parts[i];
        p.x += p.vx * dt; p.y += p.vy * dt;
        if (p.y > H + 20 || p.x < -30) { p.y = -rnd(10, 40); p.x = rnd(0, W + 60); }
        if (p.t === 'sleet') {
          ctx.beginPath(); ctx.strokeStyle = 'rgba(215,235,255,0.28)'; ctx.lineWidth = 1;
          ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - p.len * 0.3, p.y + p.len); ctx.stroke();
        } else {
          ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283);
          ctx.fillStyle = 'rgba(235,246,255,' + p.op.toFixed(2) + ')'; ctx.fill();
          ctx.strokeStyle = 'rgba(135,190,235,' + (p.op * 0.75).toFixed(2) + ')'; ctx.lineWidth = 0.8; ctx.stroke();
        }
      }
    } else if (mode === 'wind') {
      for (i = 0; i < parts.length; i++) {
        p = parts[i];
        p.x += p.vx * dt; p.ph += 2.2 * dt;
        if (p.x > W + 160) { p.x = -150; p.y = rnd(30, H - 30); }
        if (p.t === 'line') {
          g = ctx.createLinearGradient(p.x, p.y, p.x + p.len, p.y);
          g.addColorStop(0, 'rgba(255,250,242,0)');
          g.addColorStop(0.5, 'rgba(255,250,242,' + p.op.toFixed(2) + ')');
          g.addColorStop(1, 'rgba(255,250,242,0)');
          ctx.beginPath(); ctx.strokeStyle = g; ctx.lineWidth = Math.max(1, 1.4 * p.z);
          ctx.moveTo(p.x, p.y); ctx.quadraticCurveTo(p.x + p.len * 0.5, p.y - 7 * p.z, p.x + p.len, p.y + 4);
          ctx.stroke();
        } else {
          var yy = p.y + Math.sin(p.ph) * 6;
          ctx.beginPath(); ctx.fillStyle = 'rgba(138,112,84,' + p.op.toFixed(2) + ')';
          ctx.arc(p.x, yy, p.r, 0, 6.283); ctx.fill();
        }
      }
    } else if (mode === 'sakura' || mode === 'leaf') {
      for (i = 0; i < parts.length; i++) {
        p = parts[i];
        p.ph += p.fr * dt; p.rot += p.vr * dt;
        p.y += p.vy * dt; p.x += (p.vx + Math.cos(p.ph) * 18 * p.z) * dt;
        if (p.y > H + 20) { p.y = -18; p.x = rnd(-10, W + 10); }
        if (p.x < -25) p.x = W + 20; else if (p.x > W + 25) p.x = -20;
        drawPetal(p, mode === 'sakura' ? SAK[p.c] : LEAF[p.c]);
      }
    } else if (mode === 'summer' || mode === 'brightsun') {
      var bright = (mode === 'brightsun');
      g = ctx.createRadialGradient(22, 16, 8, 22, 16, Math.max(W, H) * 0.85);
      g.addColorStop(0, bright ? 'rgba(255,244,196,0.28)' : 'rgba(255,222,140,0.20)');
      g.addColorStop(0.38, bright ? 'rgba(255,242,190,0.10)' : 'rgba(255,222,140,0.06)');
      g.addColorStop(1, 'rgba(255,230,170,0)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      if (bright) {
        ctx.save();
        var tS = ts * 0.0007;
        var angs = [0.22, 0.48, 0.78, 1.06];
        for (var r = 0; r < angs.length; r++) {
          var a0 = angs[r] + Math.sin(tS + r) * 0.025, L = Math.max(W, H) * 1.4;
          ctx.beginPath(); ctx.moveTo(22, 16);
          ctx.lineTo(22 + Math.cos(a0 - 0.045) * L, 16 + Math.sin(a0 - 0.045) * L);
          ctx.lineTo(22 + Math.cos(a0 + 0.045) * L, 16 + Math.sin(a0 + 0.045) * L);
          ctx.closePath();
          ctx.fillStyle = 'rgba(255,248,214,' + (0.048 + 0.02 * Math.sin(tS * 2 + r)).toFixed(3) + ')';
          ctx.fill();
        }
        // Subtle lens flare orbs
        var orbs = [[0.28, 16, 'rgba(255,242,185,0.09)'], [0.54, 24, 'rgba(255,228,170,0.06)']];
        for (var o = 0; o < orbs.length; o++) {
          ctx.beginPath();
          ctx.arc(22 + (W - 22) * orbs[o][0], 16 + (H - 16) * orbs[o][0], orbs[o][1], 0, 6.283);
          ctx.fillStyle = orbs[o][2]; ctx.fill();
        }
        ctx.restore();
      }
      for (i = 0; i < parts.length; i++) {
        p = parts[i];
        p.ph += p.fr * dt; p.y += p.vy * dt;
        if (p.y < -10) { p.y = H + 8; p.x = rnd(0, W); }
        var al = p.op * (0.45 + 0.55 * Math.abs(Math.sin(p.ph)));
        ctx.beginPath();
        ctx.fillStyle = p.cool ? ('rgba(180,238,255,' + al.toFixed(2) + ')') : ('rgba(255,244,202,' + al.toFixed(2) + ')');
        ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
      }
    } else if (mode === 'heatwave') {
      ctx.fillStyle = 'rgba(255,142,54,0.075)'; ctx.fillRect(0, 0, W, H);
      for (i = 0; i < parts.length; i++) {
        p = parts[i]; p.ph += 1.6 * dt; p.y += p.vy * dt;
        if (p.y < -20) p.y = H + 10;
        if (p.t === 'wave') {
          ctx.beginPath(); ctx.strokeStyle = 'rgba(255,228,174,' + p.op.toFixed(2) + ')'; ctx.lineWidth = 3;
          for (var x = 0; x <= W; x += 18) {
            var wy = p.y + Math.sin(x * 0.028 + p.ph) * 6;
            if (x === 0) ctx.moveTo(x, wy); else ctx.lineTo(x, wy);
          }
          ctx.stroke();
        } else {
          ctx.beginPath(); ctx.fillStyle = 'rgba(255,216,144,' + p.op.toFixed(2) + ')';
          ctx.arc(p.x + Math.sin(p.ph) * 6, p.y, p.r, 0, 6.283); ctx.fill();
        }
      }
    } else if (mode === 'xmas') {
      var cols = ['rgba(248,214,132,', 'rgba(208,58,64,', 'rgba(72,152,98,', 'rgba(255,238,184,'];
      var nBulbs = Math.max(7, Math.round(W / 44));
      ctx.beginPath(); ctx.strokeStyle = 'rgba(226,192,118,0.42)'; ctx.lineWidth = 1.4;
      for (var bi = 0; bi < nBulbs; bi++) {
        var bx = 14 + bi * (W - 28) / (nBulbs - 1), by = 6 + Math.sin(bi * 0.72) * 5;
        if (bi === 0) ctx.moveTo(bx, by); else ctx.lineTo(bx, by);
      }
      ctx.stroke();
      for (var bj = 0; bj < nBulbs; bj++) {
        var lx = 14 + bj * (W - 28) / (nBulbs - 1), ly = 6 + Math.sin(bj * 0.72) * 5;
        var pls = 0.55 + 0.45 * Math.sin(ts * 0.0022 + bj * 0.9);
        ctx.beginPath(); ctx.fillStyle = cols[bj % cols.length] + (0.28 * pls).toFixed(2) + ')';
        ctx.arc(lx, ly, 9, 0, 6.283); ctx.fill();
        ctx.beginPath(); ctx.fillStyle = 'rgba(255,248,224,' + (0.72 * pls).toFixed(2) + ')';
        ctx.arc(lx, ly, 2.8, 0, 6.283); ctx.fill();
      }
      for (i = 0; i < parts.length; i++) {
        p = parts[i]; p.ph += 1.4 * dt;
        if (p.t === 'snow') {
          p.y += p.vy * dt; p.x += Math.sin(p.ph) * 11 * p.z * dt;
          if (p.y > H + 12) { p.y = -12; p.x = rnd(0, W); }
          ctx.beginPath(); ctx.fillStyle = 'rgba(255,252,245,' + p.op.toFixed(2) + ')';
          ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
        } else {
          var sr = p.r * (0.55 + 0.45 * Math.abs(Math.sin(p.ph)));
          drawStar(p.x, p.y, sr, p.red ? 'rgba(222,74,78,0.58)' : 'rgba(248,216,132,0.68)');
        }
      }
    }

    raf = requestAnimationFrame(tick);
  }

  function start(m) {
    if (mode === m && cv) return;
    mode = m;
    document.documentElement.setAttribute('data-yh-wfx3d', m);
    makeCanvas();
    initParts();
    if (!raf) raf = requestAnimationFrame(tick);
  }

  function boot() {
    if (forced) { start(forced); return; }
    var cached = null;
    try { cached = JSON.parse(localStorage.getItem(CACHE_KEY) || 'null'); } catch (e) {}
    if (cached && cached.t && (Date.now() - cached.t) < 900000) {
      start(decideMode(cached));
      return;
    }
    start(decideMode(cached));
    if (window.fetch) {
      fetch(API).then(function (r) { return r.json(); }).then(function (j) {
        var c = j && j.current;
        if (!c) return;
        var w = { t: Date.now(), temp: Number(c.temperature_2m), code: Number(c.weather_code) || 0, wind: Number(c.wind_speed_10m) || 0, snowfall: Number(c.snowfall) || 0 };
        try { localStorage.setItem(CACHE_KEY, JSON.stringify(w)); } catch (e) {}
        start(decideMode(w));
      }).catch(function () {});
    }
  }

  window.addEventListener('resize', function () { if (cv) { resize(); initParts(); } });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

/* ---------- 11. 2027-01-02 PC 상세페이지 #prdInfo 전화번호 띠 모바일 동일 풀폭 래퍼 ---------- */
(function () {
  var NEW_NOTICE = 'https://cdn.jsdelivr.net/gh/yinhui1357/Yoonhwi@15bcaec/yh-site/detail_notice3-032.jpg';
  function fixPhoneStrip() {
    var box = document.getElementById('prdInfo');
    if (!box) return;
    var imgs = box.querySelectorAll('img');
    for (var i = 0; i < imgs.length; i++) {
      var im = imgs[i];
      var s = im.getAttribute('src') || '';
      if (s.indexOf('detail_notice3') < 0) continue;
      if (s !== NEW_NOTICE) im.setAttribute('src', NEW_NOTICE);
      if (im.parentNode === box) {
        var wrap = document.createElement('div');
        wrap.className = 'yh-phone-strip';
        box.insertBefore(wrap, im);
        wrap.appendChild(im);
      }
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fixPhoneStrip);
  else fixPhoneStrip();
  window.addEventListener('load', fixPhoneStrip);
})();

/* ---------- 12. 2027-01-02 태블릿(768~1023px)·아이폰 데스크탑 보기(980px) #yh-pc-wide 와이드 배너 활성화 ---------- */
(function () {
  if (/^m\./.test(location.hostname)) return;
  if (!window.matchMedia || !window.matchMedia('(min-width: 768px)').matches) return;
  var IMG = 'https://cdn.jsdelivr.net/gh/yinhui1357/Yoonhwi@main/pc-wide/';
  var ITEMS = [
    { f: 'yh-pcw-1-ivory.jpg', href: '/product/detail.html?product_no=1338', alt: '윤휘가방 5230 에토프 — DAILY ELEGANCE' },
    { f: 'yh-pcw-2-dark.jpg', href: '/product/detail.html?product_no=1338', alt: '윤휘가방 5230 블랙 — TIMELESS LEATHER' },
    { f: 'yh-pcw-3-cognac.jpg', href: '/product/list.html?cate_no=24', alt: '윤휘가방 코냑 위빙 컬렉션 — AUTUMN IN MILAN' },
    { f: 'yh-pcw-4-gallery.jpg', href: '/product/list.html?cate_no=24', alt: '윤휘가방 시그니처 4백 — SIGNATURE GALLERY' },
    { f: 'yh-pcw-5-editorial.jpg', href: '/product/list.html?cate_no=24', alt: '윤휘가방 위빙 토트 컬렉션 — WOVEN ARCHIVE' }
  ];
  function ensureWide() {
    if (document.getElementById('yh-pc-wide')) {
      document.documentElement.classList.add('yh-pcw-wide-live');
      return true;
    }
    var host = document.querySelector('[app4you-smart-banner="smart-banner-admin-PC00001"]');
    if (!host || !host.parentNode) return false;
    window.__yhPcWide = true;
    window.__yhPcWideFast = true;
    document.documentElement.classList.add('yh-pcw-on', 'yh-pcw-wide-live');
    var wrap = document.createElement('div');
    wrap.id = 'yh-pc-wide';
    wrap.setAttribute('role', 'region');
    wrap.setAttribute('aria-label', '윤휘가방 메인 화보 슬라이더');
    var A = [], B = [];
    for (var i = 0; i < ITEMS.length; i++) {
      var it = ITEMS[i];
      var a = document.createElement('a');
      a.className = 'yh-pcw-slide' + (i === 0 ? ' on' : '');
      a.href = it.href;
      var im = document.createElement('img');
      im.src = IMG + it.f;
      im.alt = it.alt;
      im.setAttribute('width', '1493');
      im.setAttribute('height', '640');
      if (i === 0) { im.loading = 'eager'; im.setAttribute('fetchpriority', 'high'); }
      else { im.loading = 'lazy'; im.decoding = 'async'; }
      a.appendChild(im);
      wrap.appendChild(a);
      A.push(a);
    }
    var prev = document.createElement('button');
    prev.type = 'button'; prev.className = 'yh-pcw-arrow yh-pcw-prev';
    prev.setAttribute('aria-label', '이전 슬라이드'); prev.innerHTML = '‹';
    wrap.appendChild(prev);
    var next = document.createElement('button');
    next.type = 'button'; next.className = 'yh-pcw-arrow yh-pcw-next';
    next.setAttribute('aria-label', '다음 슬라이드'); next.innerHTML = '›';
    wrap.appendChild(next);
    var dots = document.createElement('div');
    dots.className = 'yh-pcw-dots';
    for (var k = 0; k < ITEMS.length; k++) {
      (function (k) {
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'yh-pcw-dot' + (k === 0 ? ' on' : '');
        b.setAttribute('aria-label', (k + 1) + '번째 슬라이드 보기');
        if (k === 0) b.setAttribute('aria-current', 'true');
        var dot = document.createElement('i');
        if (k === 0) dot.className = 'on';
        b.appendChild(dot);
        b.addEventListener('click', function (ev) { ev.preventDefault(); show(k); restart(); });
        dots.appendChild(b);
        B.push(b);
      })(k);
    }
    wrap.appendChild(dots);
    host.parentNode.insertBefore(wrap, host.nextSibling);
    var n = ITEMS.length, idx = 0, timer = null;
    function show(k) {
      idx = ((k % n) + n) % n;
      for (var j = 0; j < n; j++) {
        var on = (j === idx);
        A[j].className = 'yh-pcw-slide' + (on ? ' on' : '');
        B[j].className = 'yh-pcw-dot' + (on ? ' on' : '');
        B[j].firstChild.className = on ? 'on' : '';
        if (on) B[j].setAttribute('aria-current', 'true');
        else B[j].removeAttribute('aria-current');
      }
    }
    function restart() {
      if (timer) { clearInterval(timer); timer = null; }
      timer = setInterval(function () {
        if (!document.body.contains(wrap)) { clearInterval(timer); timer = null; return; }
        show(idx + 1);
      }, 2800);
    }
    prev.addEventListener('click', function (e) { e.preventDefault(); show(idx - 1); restart(); });
    next.addEventListener('click', function (e) { e.preventDefault(); show(idx + 1); restart(); });
    var sx = 0, tk = false, sw = false;
    wrap.addEventListener('touchstart', function (e) { if (e.touches.length !== 1) return; tk = true; sx = e.touches[0].clientX; }, { passive: true });
    wrap.addEventListener('touchmove', function (e) {
      if (!tk || e.touches.length !== 1) return;
      var dx = e.touches[0].clientX - sx;
      if (Math.abs(dx) > 55) {
        tk = false; sw = true; show(idx + (dx < 0 ? 1 : -1)); restart();
        setTimeout(function () { sw = false; }, 450);
      }
    }, { passive: true });
    wrap.addEventListener('touchend', function () { tk = false; }, { passive: true });
    wrap.addEventListener('click', function (e) { if (sw) { e.preventDefault(); e.stopPropagation(); sw = false; } }, true);
    show(0); restart();
    return true;
  }
  ensureWide();
  var tries = 0, iv = setInterval(function () { if (ensureWide() || ++tries > 40) clearInterval(iv); }, 80);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ensureWide);
  window.addEventListener('load', ensureWide);
})();

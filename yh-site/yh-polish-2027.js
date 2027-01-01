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
    return !!document.querySelector('a[href*="/exec/front/Member/logout"], a[href*="/member/logout"]');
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
          if (p3) p3.textContent = '사업자등록증 확인 완료 · 사업자회원(도매)';
        } else {
          setText(b, '일반회원');
          setText(tg, '일부 잠금');
          if (ic) { if (ic.getAttribute('data-s') !== 'lock') { ic.innerHTML = IC_LOCK; ic.setAttribute('data-s', 'lock'); } }
          if (mem.className.indexOf(' yh-pol-biz') >= 0) mem.className = mem.className.replace(/\s*yh-pol-biz/g, '');
          setText(mem.querySelector('.yh-mem-p2'), '사업자 회원가입 시 즉시 전체 열람');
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
        if (m2t) m2t.textContent = '도매 신상 카탈로그 · 견적·샘플 · 소싱 문의 전체 열람 가능';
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
      subs: [
        ['여성가방', 32],
        ['남성가방', 52],
        ['전체 보기', 25, 1]
      ]
    },
    {
      key: 'acc',
      label: '가죽소품',
      cate: 133,
      subs: [
        ['악세사리', 158],
        ['동전지갑', 163],
        ['전체 보기', 133, 1]
      ]
    }
  ];

  var activeColKey = '';

  function renderColSub(key) {
    var subBox = document.getElementById('yh-col-sub');
    var nav = document.getElementById('yh-col-nav');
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
  if (window.MutationObserver && document.documentElement) {
    try {
      var mo = new MutationObserver(function () { tick(); });
      mo.observe(document.documentElement, { childList: true, subtree: true });
    } catch (e) {}
  }
})();

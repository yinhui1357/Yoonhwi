/* ==========================================================================
   YOONHWI WHOLESALE — 도매·주문제작 전용관 (2026-12-31)
   - Builds the Naver-Cafe-style wholesale hub on the 4 Cafe24 wholesale boards
     (도매 공지·이용안내 5 / 도매 신상 카탈로그 1002 / 주문제작 견적·샘플 문의 3001 /
      가방 외 소싱·구매대행 문의 101)
   - PC top nav: adds 도매·주문제작 B2B pill + renames leftover 명품백 → 백참·키링
   - Mobile drawer: adds gold 도매·주문제작 B2B button
   - Footer (PC + MO): adds 도매·주문제작 · 사업자 회원 신청 → link
   - Login page: shows a burgundy B2B gate banner when redirected from a locked board
   ========================================================================== */
(function () {
  if (window.__yhWholesale) return;
  window.__yhWholesale = true;

  var doc = document;
  var html = doc.documentElement;
  var IS_MO = /^m\./.test(location.hostname);
  try { if (html.classList.contains('yh-w-mo')) IS_MO = true; if (html.classList.contains('yh-w-pc')) IS_MO = false; } catch (e) {}

  var SHA = '937385b0a7ea41ae8c4f4d31bb96abe13ba05c19';
  var VIDEO_SRC = 'https://cdn.jsdelivr.net/gh/yinhui1357/Yoonhwi@' + SHA + '/yh-site/yh-factory-9cuts.mp4';
  var POSTER = 'https://yoonhwi.com/web/upload/yh-factory-poster.jpg';
  var LOGO = 'https://cdn.jsdelivr.net/gh/yinhui1357/Yoonhwi@main/yh-site/yh-logo-black-hd.png';

  var BOARDS = [
    { no: '5', name: '도매 공지·이용안내', short: '공지·이용안내', tag: '공개', lock: false, sub: '공지 · 이용안내', icon: 'megaphone' },
    { no: '1002', name: '도매 신상 카탈로그', short: '신상 카탈로그', tag: '사업자', lock: true, sub: '신상품 사진 · 스펙 · 도매 단가 1:1 안내', icon: 'factory' },
    { no: '3001', name: '주문제작 견적·샘플 문의', short: '견적·샘플', tag: '사업자', lock: true, sub: 'OEM·ODM · 샘플 · 1:1 비밀글', icon: 'lock' },
    { no: '101', name: '가방 외 소싱·구매대행 문의', short: '소싱·구매대행', tag: '사업자', lock: true, sub: '찾으시는 상품 사진·링크 → 현지 확인·구매', icon: 'box' }
  ];

  var IC = {
    megaphone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11v2a1 1 0 0 0 1 1h2l4 3V7L6 10H4a1 1 0 0 0-1 1z"/><path d="M14 8a5 5 0 0 1 0 8"/><path d="M17 5a9 9 0 0 1 0 14"/></svg>',
    factory: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21V10l5 3V10l5 3V8l6 4v9z"/><path d="M7 21v-3h3v3"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
    box: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5l8 4.5 8-4.5"/><path d="M12 12v9"/></svg>'
  };

  function listUrl(no) { return '/board/free/list.html?board_no=' + no; }
  function findBoard(no) { for (var i = 0; i < BOARDS.length; i++) if (BOARDS[i].no === no) return BOARDS[i]; return null; }

  function detectBoardNo() {
    var q = location.search || '';
    var m = /[?&]board_no=(\d+)/.exec(q);
    if (m) return m[1];
    m = /^\/article\/[^\/]+\/(\d+)\//.exec(location.pathname || '');
    if (m) return m[1];
    return '';
  }
  function isWholesaleBoard() { return !!findBoard(detectBoardNo()); }

  /* ---------------- wholesale page builder ---------------- */

  function topHTML() {
    return '<div class="yh-top"><div class="yh-top-in">'
      + '<span class="yh-top-l">YOONHWI WHOLESALE · 별이컴퍼니 직영 공장 · 남·여 가죽가방 · 지갑 · 동전지갑 · 키지갑 · 여권지갑 등 가죽 전 품목 직영 생산</span>'
      + '<span class="yh-top-m">YOONHWI WHOLESALE · 도매·주문제작 전용관</span>'
      + '<span class="yh-top-r">사업자 승인 문의 032-710-6286 · 카카오톡 @윤휘백</span>'
      + '<span class="yh-top-rs">032-710-6286 · kakao @윤휘백</span>'
      + '</div></div>';
  }

  function headHTML() {
    return '<div class="yh-head"><div class="yh-head-in">'
      + '<a class="yh-logo" href="/" aria-label="YOONHWI"><img src="' + LOGO + '" alt="YH YOONHWI"></a>'
      + '<span class="yh-vsep"></span>'
      + '<div class="yh-ttl"><b>도매·주문제작 전용관</b><span>WHOLESALE &amp; CUSTOM ORDER</span></div>'
      + '<div class="yh-hr">'
      + '<a class="yh-back" href="/"><i>←</i> 소매 쇼핑몰 돌아가기</a>'
      + '<a class="yh-join" href="/member/join.html">사업자 회원 신청</a>'
      + '</div></div></div>';
  }

  function sideHTML(cur) {
    var menu = '';
    for (var i = 0; i < BOARDS.length; i++) {
      var b = BOARDS[i];
      menu += '<a class="yh-mi' + (b.no === cur ? ' on' : '') + '" href="' + listUrl(b.no) + '">'
        + '<span class="yh-ic">' + (IC[b.icon] || IC.lock) + '</span>'
        + '<span class="yh-mn">' + b.name + '</span>'
        + '<em class="yh-tg ' + (b.lock ? 'yh-tg-lock' : 'yh-tg-pub') + '">' + b.tag + '</em></a>';
    }
    return '<div class="yh-mem">'
      + '<div class="yh-eyebrow">MEMBERSHIP</div>'
      + '<div class="yh-mem-r1"><b>일반회원</b><span class="yh-tag">일부 잠금</span></div>'
      + '<p class="yh-mem-p1">공지·공장 소식만 공개 · 도매가·견적·단가표는 잠김</p>'
      + '<div class="yh-mem-div"></div>'
      + '<p class="yh-mem-p2">사업자 승인 후 전체 열람</p>'
      + '<p class="yh-mem-p3">사업자등록증 확인 후 관리자 승인</p>'
      + '</div>'
      + '<a class="yh-all" href="' + listUrl('5') + '">전체글 보기</a>'
      + '<nav class="yh-menu" aria-label="도매 전용관 게시판">' + menu + '</nav>'
      + '<div class="yh-infobox">'
      + '<b>한 컬러당 최소 50개부터</b>'
      + '<span>사업자등록증 확인 후 관리자 승인</span>'
      + '<span>가방·지갑·여권지갑 등 가죽 전 품목</span>'
      + '<span>소량 주문제작 · OEM/ODM</span>'
      + '<div class="yh-infodiv"></div>'
      + '<b>가방 외 상품 소싱 · 구매대행 가능</b>'
      + '<span>찾는 상품 사진·링크 → 현지 확인·구매</span>'
      + '</div>'
      + '<div class="yh-cs">'
      + '<div class="yh-eyebrow">CUSTOMER CENTER</div>'
      + '<a class="yh-cs-num" href="tel:0327106286">032-710-6286</a>'
      + '<span>평일 10:00~17:00 · kakao 윤휘백</span>'
      + '<span>별이컴퍼니 · 경기 부천시 원미구 도당동 21-3 4층</span>'
      + '</div>';
  }

  function mbarHTML(cur) {
    var chips = '<a class="yh-chip' + (cur === '5' ? ' on' : '') + '" href="' + listUrl('5') + '">공지·이용안내</a>';
    for (var i = 0; i < BOARDS.length; i++) {
      var b = BOARDS[i];
      if (b.no === '5') continue;
      chips += '<a class="yh-chip' + (b.no === cur ? ' on' : '') + '" href="' + listUrl(b.no) + '">'
        + '<span class="yh-cl" aria-hidden="true">🔒</span>' + b.short + '</a>';
    }
    return '<div class="yh-mbar">'
      + '<div class="yh-chips">' + chips + '</div>'
      + '<div class="yh-mem2"><b>일반회원</b><span class="yh-tag">일부 잠금</span><span class="yh-m2t">공지·공장 소식만 공개 · 사업자 승인 후 전체 열람</span></div>'
      + '</div>';
  }

  function heroHTML() {
    return '<section class="yh-hero">'
      + '<div class="yh-hero-l">'
      + '<div class="yh-hero-ey">YOONHWI WHOLESALE · 직영 공장</div>'
      + '<h1>윤휘가방 중국 직영 공장 ·<br>원하시는 모든 상품 찾아 드립니다</h1>'
      + '<p class="yh-hero-p">남·여 가죽가방 · 지갑 · 동전지갑 · 키지갑 · 여권지갑 등 가죽 전 품목 직영 생산</p>'
      + '<p class="yh-hero-s">소량(컬러당 50개) 주문제작 OEM/ODM 가능</p>'
      + '<div class="yh-hero-btns">'
      + '<a class="yh-bt-gold" href="/member/join.html">사업자 회원 신청하기 →</a>'
      + '<a class="yh-bt-ghost" id="yhwh-videobtn" href="#yhwh-video">▶ 공장 영상 보기</a>'
      + '</div></div>'
      + '<div class="yh-hero-v" id="yhwh-video">'
      + '<video id="yhwh-video-el" muted autoplay playsinline loop controls preload="metadata" poster="' + POSTER + '">'
      + '<source src="' + VIDEO_SRC + '" type="video/mp4">'
      + '</video>'
      + '<span class="yh-vtag">공개</span>'
      + '<div class="yh-vcap">직영 공장 9컷 무음 영상 (16초)</div>'
      + '<span class="yh-vtime">16s</span>'
      + '</div></section>';
  }

  function termsHTML() {
    return '<div class="yh-terms">'
      + '<span class="yh-terms-k">주문 조건</span>'
      + '<span class="yh-terms-i"><i>1</i>상품대금 · 물류비 별도 (물류비 주문자 본인 부담)</span>'
      + '<span class="yh-terms-i"><i>2</i>선결제 확인 후 제작 · 주문 진행</span>'
      + '<span class="yh-terms-r">한 컬러당 최소 50개부터 · 사업자등록증 확인 후 관리자 승인</span>'
      + '</div>';
  }

  function footHTML() {
    return '<div class="yh-foot"><div class="yh-foot-in">'
      + '<span class="yh-foot-l">YOONHWI WHOLESALE · 별이컴퍼니 · 경기 부천시 원미구 도당동 21-3 4층 · 사업자번호 208-48-00625</span>'
      + '<span class="yh-foot-r">여성·남성 가죽가방 · 지갑 · 동전지갑 · 키지갑 · 여권지갑 직영 생산 · 컬러당 50개부터</span>'
      + '</div></div>';
  }

  var HIDE_SEL = ['#yh-live-clock', '#yh-weather-widget', '#yh-bottom-band', '#yh-pb-dim', '#yh-tabbar', '#yh-ticker',
    '#yh-snow-v2-canvas', '#yh-snow-canvas', '#yh-bgm-btn', '#yh-bgm-tip', '#yh-bgm-li', '#yh-bgm-embed-btn', '#yh-bgm-embed-box',
    '#yh-pb-shell', '#header', '#footer', '#wrap', '#left_menu', '#right_menu', '#aside', '.icon_set', '#yh-weather-fx-canvas',
    '.search_wrap', '#skipNavigation', 'hr.layout', '.xans-layout-footerpackage', '#progressPaybar', '.xans-layout-multishopshipping'];

  function hideChrome() {
    for (var i = 0; i < HIDE_SEL.length; i++) {
      var els = doc.querySelectorAll(HIDE_SEL[i]);
      for (var j = 0; j < els.length; j++) {
        var el = els[j];
        if (el.style.getPropertyValue('display') !== 'none') {
          try { el.style.setProperty('display', 'none', 'important'); } catch (e) {}
        }
      }
    }
  }

  function markNoticeRows() {
    var rows = doc.querySelectorAll('#yhwh .xans-board-listpackage tbody tr');
    var postRows = 0;
    for (var i = 0; i < rows.length; i++) {
      var td = rows[i].cells && rows[i].cells[0];
      if (td && td.textContent.replace(/\s/g, '') === '공지') {
        if ((' ' + rows[i].className + ' ').indexOf(' yh-rownotice ') < 0) rows[i].className += ' yh-rownotice';
        if (!td.querySelector('.yh-pill')) td.innerHTML = '<span class="yh-pill">공지</span>';
      } else if (rows[i].cells && rows[i].cells.length > 1) {
        postRows++;
      }
    }
    if (postRows > 0 || rows.length > 0) {
      var em = doc.querySelectorAll('#yhwh .xans-board-listpackage .xans-board-empty');
      for (var k = 0; k < em.length; k++) em[k].style.display = 'none';
    }
    /* mobile ul list: mark notice li (contains strong.subject starting with 공지) */
    var lis = doc.querySelectorAll('#yhwh .xans-board-listpackage ul > li');
    for (var j = 0; j < lis.length; j++) {
      var st = lis[j].querySelector('strong.subject');
      if (st && /^공지/.test(st.textContent.replace(/\s+/g, ' ').trim())) {
        if ((' ' + lis[j].className + ' ').indexOf(' yh-rownotice ') < 0) lis[j].className += ' yh-rownotice';
      }
    }
    if (lis.length > 0) {
      var em2 = doc.querySelectorAll('#yhwh .xans-board-listpackage .xans-board-empty');
      for (var k2 = 0; k2 < em2.length; k2++) em2[k2].style.display = 'none';
    }
  }

  function bindVideo() {
    var v = doc.getElementById('yhwh-video-el');
    if (v) {
      try {
        v.muted = true;
        var p = v.play();
        if (p && p.catch) p.catch(function () {});
      } catch (e) {}
    }
    var b = doc.getElementById('yhwh-videobtn');
    if (b) {
      b.addEventListener('click', function (ev) {
        ev.preventDefault();
        var host = doc.getElementById('yhwh-video');
        if (host) { try { host.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) { host.scrollIntoView(); } }
        if (v) { try { v.play(); } catch (e) {} }
      });
    }
  }

  function buildWholesale() {
    if (doc.getElementById('yhwh')) return true;
    var cur = detectBoardNo();
    var b = findBoard(cur);
    if (!b) return false;
    var contents = doc.getElementById('contents');
    if (!contents) return false;

    html.classList.add('yhwh-on');

    var isList = /\/board\/free\/list\.html/.test(location.pathname || '');
    var app = doc.createElement('div');
    app.id = 'yhwh';
    app.className = 'yhwh ' + (IS_MO ? 'yhwh-mo' : 'yhwh-pc');

    var inner = topHTML() + headHTML();
    if (IS_MO) inner += mbarHTML(cur);
    inner += '<div class="yh-wrap">';
    if (!IS_MO) inner += '<aside class="yh-side">' + sideHTML(cur) + '</aside>';
    inner += '<main class="yh-main">';
    if (cur === '5' && isList) inner += heroHTML();
    inner += termsHTML();
    inner += '<section class="yh-board" id="yhwh-board">'
      + '<div class="yh-bhead"><h2>' + b.name + '</h2><span class="yh-bsub">' + b.sub + '</span></div>'
      + '<div id="yhwh-board-in"></div>'
      + '</section>';
    inner += '</main></div>' + footHTML();
    app.innerHTML = inner;

    doc.body.appendChild(app);

    var host = app.querySelector('#yhwh-board-in');
    var guard = 0;
    while (contents.firstChild && guard++ < 200) host.appendChild(contents.firstChild);

    markNoticeRows();
    bindVideo();
    hideChrome();
    return true;
  }

  /* ---------------- login gate ---------------- */

  function lockedBoardFromReturn() {
    if (!/login\.html/.test(location.pathname || '')) return null;
    var q = location.search || '';
    var m = /[?&]returnUrl=([^&]*)/.exec(q);
    if (!m) return null;
    var ru = m[1];
    try { ru = decodeURIComponent(ru); } catch (e) {}
    if (ru.indexOf('%') >= 0) { try { ru = decodeURIComponent(ru); } catch (e) {} }
    var bm = /[?&]board_no=(\d+)/.exec(ru);
    if (!bm) return null;
    var b = findBoard(bm[1]);
    return (b && b.lock) ? b : null;
  }

  function buildGate() {
    if (doc.getElementById('yhwh-gate')) return true;
    var b = lockedBoardFromReturn();
    if (!b) return false;
    var box = doc.querySelector('.xans-member-login');
    if (!box || !box.parentNode) return false;
    var g = doc.createElement('div');
    g.id = 'yhwh-gate';
    g.innerHTML = '<div class="yhwh-gate-lock" aria-hidden="true">🔒</div>'
      + '<div class="yhwh-gate-ey">MEMBERS ONLY &middot; B2B</div>'
      + '<h3>사업자 전용 공간입니다</h3>'
      + '<p><b>' + b.name + '</b> — 비로그인 · 일반 회원은 입장할 수 없습니다.</p>'
      + '<p>사업자 승인 완료 후 전용관(공장 영상 · 카탈로그 · 견적 문의)을 열람할 수 있습니다.</p>'
      + '<div class="yhwh-gate-btns"><a class="yhwh-gate-gold" href="/member/join.html">사업자 회원 가입 · 승인 신청 →</a></div>'
      + '<p class="yhwh-gate-note">※ 사업자등록증 확인 후 관리자 승인 · 승인된 사업자 회원은 아래에서 로그인해 주세요</p>';
    box.parentNode.insertBefore(g, box);
    return true;
  }

  /* ---------------- PC nav / MO drawer / footer ---------------- */

  function enhanceNav() {
    if (IS_MO) return false;
    var cats = doc.getElementById('yh-pb-cats');
    if (!cats) return false;
    var as = cats.querySelectorAll('a');
    for (var i = 0; i < as.length; i++) {
      if (as[i].textContent.replace(/\s/g, '') === '명품백') {
        as[i].textContent = '백참·키링';
        as[i].setAttribute('href', '/category/백참-·-키링/25/');
      }
    }
    if (!cats.querySelector('.yhwh-navli')) {
      var comm = null;
      for (var j = 0; j < as.length; j++) {
        if (as[j].textContent.replace(/\s/g, '') === '커뮤니티') comm = as[j];
      }
      var li = doc.createElement('li');
      li.className = 'yhwh-navli';
      li.innerHTML = '<a class="yhwh-navpill" href="/board/free/list.html?board_no=5" aria-label="도매·주문제작 B2B 전용관">도매·주문제작 <em>B2B</em></a>';
      if (comm && comm.parentNode && comm.parentNode.parentNode) {
        comm.parentNode.parentNode.insertBefore(li, comm.parentNode.nextSibling);
      } else {
        cats.appendChild(li);
      }
    }
    html.classList.add('yhwh-haspill');
    return true;
  }

  function enhanceFooter() {
    var f = doc.querySelector('#yh-lux-footer .yhf-inner');
    if (!f) return false;
    if (f.querySelector('.yhwh-flink')) return true;
    var p = doc.createElement('p');
    p.className = 'yhwh-flink';
    p.innerHTML = '<a href="/board/free/list.html?board_no=5">도매·주문제작 · 사업자 회원 신청 →</a>';
    var bl = f.querySelector('.yhf-bottom-links');
    if (bl && bl.parentNode) bl.parentNode.insertBefore(p, bl.nextSibling);
    else f.appendChild(p);
    return true;
  }

  function enhanceDrawer() {
    if (!IS_MO) return false;
    var a = doc.getElementById('aside');
    if (!a) return false;
    if (a.querySelector('a.yhwh-dr-b2b')) return true;
    var host = a.querySelector('.yh-dr-cs') || a.querySelector('#slideCateList');
    if (!host || !host.parentNode) return false;
    var el = doc.createElement('a');
    el.className = 'yhwh-dr-b2b';
    el.href = '/board/free/list.html?board_no=5';
    el.innerHTML = '도매·주문제작 <em>B2B</em><span class="yhwh-dr-go">사업자 회원 신청 →</span>';
    host.parentNode.insertBefore(el, host);
    return true;
  }

  /* ---------------- init ---------------- */

  var navDone = false, footDone = false, drDone = false, built = false, gateDone = false;

  function tick() {
    if (!built && isWholesaleBoard()) { built = buildWholesale(); }
    if (built) hideChrome();
    if (!gateDone && lockedBoardFromReturn()) { gateDone = buildGate(); }
    if (!navDone) navDone = enhanceNav() || IS_MO;
    if (!footDone) footDone = enhanceFooter();
    if (!drDone) drDone = enhanceDrawer() || !IS_MO;
  }

  tick();
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', tick);
  window.addEventListener('load', tick);

  var n = 0;
  var iv = setInterval(function () {
    tick();
    if (++n > 40) clearInterval(iv);
  }, 300);
})();

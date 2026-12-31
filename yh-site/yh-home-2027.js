/* ===== YH 2027-01-01 : +3,000P 말풍선 · 드로어 B2B 바 이동/반짝임 · 도매 승인 안내 ===== */
(function () {
  if (window.__yhHome2027v4) return;
  window.__yhHome2027v4 = true;
  var IS_MO = /^m\./.test(location.hostname);
  var PATH = location.pathname || '';

  /* ---------- 1. +3,000P 말풍선 (로그인 전 '회원가입' 버튼 위에만) ---------- */
  function ensureBadge() {
    try {
      var a = null;
      if (IS_MO) {
        a = document.querySelector('#header nav.xans-layout-mobilenavigation li.xans-layout-statelogoff a[href*="/member/agreement.html"]')
         || document.querySelector('#header nav.xans-layout-mobilenavigation li.xans-layout-statelogoff a[href*="/member/join.html"]');
      } else {
        a = document.querySelector('#yh-pb-right a[href*="/member/join.html"]');
      }
      if (!a) return false;
      if (a.querySelector('.yh-join-p-badge')) return true;
      if (a.className.indexOf('yh-join-p-host') < 0) a.className += ' yh-join-p-host';
      var b = document.createElement('span');
      b.className = 'yh-join-p-badge';
      b.setAttribute('aria-hidden', 'true');
      b.textContent = '+3,000P';
      a.appendChild(b);
      if (IS_MO) {
        var nav = a.closest ? a.closest('nav.xans-layout-mobilenavigation') : null;
        if (nav && nav.className.indexOf('yh-has-pbadge') < 0) nav.className += ' yh-has-pbadge';
      }
      return true;
    } catch (e) { return false; }
  }

  /* ---------- 2. 모바일 ≡ 드로어: 도매·주문제작 B2B 바를 '로그인·회원가입' 줄 바로 아래로 + 별 6개 ---------- */
  function ensureDrawer() {
    if (!IS_MO) return;
    try {
      var aside = document.getElementById('aside');
      if (!aside) return;
      var b2b = aside.querySelector('a.yhwh-dr-b2b');
      if (!b2b) return;
      if (!b2b.querySelector('.yhwh-b2b-star')) {
        for (var i = 1; i <= 6; i++) {
          var s = document.createElement('i');
          s.className = 'yhwh-b2b-star s' + i;
          s.setAttribute('aria-hidden', 'true');
          b2b.appendChild(s);
        }
      }
      var kids = aside.children, row = null;
      for (var k = 0; k < kids.length; k++) {
        var c = kids[k];
        if (c.tagName === 'P' && /xans-layout-statelog/.test(c.className || '')) { row = c; break; }
      }
      if (row && b2b.previousElementSibling !== row) {
        row.parentNode.insertBefore(b2b, row.nextSibling);
      }
      if (b2b.className.indexOf('yhwh-b2b-moved') < 0) b2b.className += ' yhwh-b2b-moved';
    } catch (e) {}
  }

  /* ---------- 3. 회원가입 페이지: 사업자 회원 선택 시 '관리자 승인 후 오픈' 안내 ---------- */
  var joinSync = null;
  function ensureBizNotice() {
    try {
      if (PATH !== '/member/join.html') return;
      var form = document.getElementById('joinForm');
      if (!form) return;
      var cw = document.getElementById('companyWrap');
      if (!cw) return;
      var box = document.getElementById('yh-biz-approval-notice');
      if (!box) {
        var table = cw.closest ? cw.closest('table') : null;
        if (!table) return;
        var wrap = table.closest ? (table.closest('.ec-base-table') || table) : table;
        box = document.createElement('div');
        box.id = 'yh-biz-approval-notice';
        box.className = 'yh-biz-approval-notice';
        wrap.parentNode.insertBefore(box, wrap.nextSibling);
      }
      if (box.getAttribute('data-yh-copy') !== 'v3') {
        box.setAttribute('data-yh-copy', 'v3');
        box.innerHTML = '<strong class="yh-ban-t">도매·주문제작 전용관 이용 안내</strong>'
          + '<span class="yh-ban-b">사업자 회원(개인사업자·법인사업자·기관·단체)으로 가입하시면 도매·주문제작 전용관(신상 카탈로그·견적·소싱 문의)이 가입 즉시 열립니다. 도매 상담: 카카오톡 @윤휘백 또는 032-710-6286</span>';
      }
      if (!joinSync) {
        joinSync = function () {
          var b = document.getElementById('yh-biz-approval-notice');
          if (!b) return;
          var sel = form.querySelector('input[name="member_type"]:checked');
          var on = !!sel && sel.value === 'c';
          var want = on ? '' : 'none';
          if (b.style.display !== want) b.style.display = want;
          if (on) { try { sessionStorage.setItem('yh_biz_join', '1'); } catch (e) {} }
        };
        form.addEventListener('change', function (e) {
          if (e.target && e.target.name === 'member_type') joinSync();
        });
        document.addEventListener('click', function (e) {
          var t = e.target;
          if (t && t.closest && t.closest('label[for=member_type0],label[for=member_type1],#member_type0,#member_type1')) setTimeout(joinSync, 60);
        }, true);
        window.setInterval(joinSync, 300);
      }
      joinSync();
    } catch (e) {}
  }

  /* ---------- 4. 가입 완료 페이지: 사업자 가입 직후에만 작은 도매 승인 안내 ---------- */
  function ensureResultNotice() {
    try {
      if (PATH !== '/member/join_result.html') return;
      var flag = false;
      try { flag = sessionStorage.getItem('yh_biz_join') === '1'; } catch (e) {}
      if (!flag) return;
      if (document.getElementById('yh-biz-result-notice')) return;
      var host = document.getElementById('contents');
      if (!host) return;
      var box = document.createElement('div');
      box.id = 'yh-biz-result-notice';
      box.className = 'yh-biz-result-notice';
      box.innerHTML = '<strong>도매·주문제작 전용관 안내</strong> 사업자 회원(개인사업자·법인사업자·기관·단체)으로 가입하시면 도매관(신상 카탈로그·견적·소싱 문의)이 바로 열립니다. 문의: 카카오톡 @윤휘백 또는 032-710-6286';
      host.insertBefore(box, host.firstChild);
      try { sessionStorage.removeItem('yh_biz_join'); } catch (e) {}
    } catch (e) {}
  }

  /* ---------- 5. 도매관 게이트·허브 안내 문구 보강 (승인 후 열림 명확화) ---------- */
  function strengthenWholesale() {
    try {
      var gnote = document.querySelector('#yhwh-gate .yhwh-gate-note');
      if (gnote && gnote.getAttribute('data-yh-copy') !== 'v3') {
        gnote.setAttribute('data-yh-copy', 'v3');
        gnote.textContent = '※ 도매관은 사업자 회원(개인사업자·법인사업자·기관·단체)으로 가입하면 즉시 열립니다. 개인회원으로 가입하셨다면 사업자 회원으로 다시 가입하시거나 카톡 @윤휘백 · 032-710-6286으로 문의해 주세요.';
      }
      var p3 = document.querySelector('#yhwh .yh-mem-p3');
      if (p3 && p3.getAttribute('data-yh-copy') !== 'v3') {
        p3.setAttribute('data-yh-copy', 'v3');
        p3.textContent = '※ 사업자 회원가입(개인사업자·법인사업자·기관·단체) 시 즉시 열림 · 문의 카톡 @윤휘백 · 032-710-6286';
      }
      var m2t = document.querySelector('#yhwh .yh-m2t');
      if (m2t && m2t.getAttribute('data-yh-copy') !== 'v3') {
        m2t.setAttribute('data-yh-copy', 'v3');
        m2t.textContent = '공지·공장 소식만 공개 · 사업자 회원가입(개인사업자·법인·기관·단체) 시 즉시 전체 열람';
      }
    } catch (e) {}
  }

  /* ---------- 6. 도매관(board_no=5) 헤더: '사업자 로그인'/'로그아웃' 버튼 + 히어로 '이미 가입·승인되셨나요? 로그인 →' ---------- */
  var HUB_LOGIN_URL = '/member/login.html?returnUrl=%2Fboard%2Ffree%2Flist.html%3Fboard_no%3D5';
  function ensureHubAuth() {
    try {
      var hr = document.querySelector('#yhwh .yh-head-in .yh-hr');
      if (!hr) return;
      var join = hr.querySelector('a.yh-join');
      if (!join) return;
      var lo = document.querySelector('a[href*="/exec/front/Member/logout"], a[href*="/member/logout"]');
      var btn = hr.querySelector('.yhwh-authbtn');
      if (!btn) {
        btn = document.createElement('a');
        btn.className = 'yhwh-authbtn';
        hr.insertBefore(btn, join);
      }
      var mode = lo ? 'out' : 'in';
      if (btn.getAttribute('data-mode') !== mode) {
        btn.setAttribute('data-mode', mode);
        if (lo) {
          btn.setAttribute('href', lo.getAttribute('href') || '/exec/front/Member/logout/');
          btn.textContent = '로그아웃';
          btn.setAttribute('aria-label', '로그아웃');
        } else {
          btn.setAttribute('href', HUB_LOGIN_URL);
          btn.textContent = IS_MO ? '로그인' : '사업자 로그인';
          btn.setAttribute('aria-label', '사업자 회원 로그인');
        }
      }
      var gold = document.querySelector('#yhwh .yh-bt-gold');
      if (gold) {
        var row = gold.parentElement;
        var line = document.querySelector('#yhwh .yhwh-hero-login');
        if (!lo) {
          if (!line) {
            line = document.createElement('p');
            line.className = 'yhwh-hero-login';
            line.innerHTML = '<span>이미 가입·승인되셨나요?</span> <a href="' + HUB_LOGIN_URL + '">로그인 →</a>';
            row.parentNode.insertBefore(line, row.nextSibling);
          }
          if (line.style.display !== '') line.style.display = '';
        } else if (line) {
          if (line.style.display !== 'none') line.style.display = 'none';
        }
      }
    } catch (e) {}
  }

  /* ---------- 7. 모바일 ≡ 드로어 [로그인][회원가입] 오른쪽 [사업자 로그인] + PC 헤더 [사업자 로그인] ---------- */
  var HUB_LOGIN_URL2 = '/member/login.html?returnUrl=%2Fboard%2Ffree%2Flist.html%3Fboard_no%3D5';
  var HUB_HOME_URL = '/board/free/list.html?board_no=5';

  function styleDrawerBiz(a) {
    if (!a || a.getAttribute('data-yh-styled') === '1') return;
    a.setAttribute('data-yh-styled', '1');
    var st = [['display','inline-flex'],['align-items','center'],['justify-content','center'],['flex','0 0 auto'],['order','5'],['height','34px'],['padding','0 12px'],['margin','0'],['border-radius','999px'],['border','1px solid #e8ca94'],['background','linear-gradient(180deg,#f3dfbd 0%,#e8ca94 100%)'],['color','#341216'],['font-size','12px'],['font-weight','800'],['line-height','1'],['letter-spacing','-0.3px'],['text-decoration','none'],['white-space','nowrap'],['box-sizing','border-box'],['box-shadow','0 2px 8px rgba(0,0,0,0.22)']];
    for (var i = 0; i < st.length; i++) { try { a.style.setProperty(st[i][0], st[i][1], 'important'); } catch (e) {} }
  }

  function ensureDrawerBizLogin() {
    if (!IS_MO) return;
    try {
      var aside = document.getElementById('aside');
      if (!aside) return;
      var row = null;
      for (var i = 0; i < aside.children.length; i++) {
        var c = aside.children[i];
        if (c.tagName === 'P' && /xans-layout-statelogoff/.test(c.className || '')) { row = c; break; }
      }
      if (row) {
        var a = row.querySelector('a.yhwh-drawer-biz');
        if (!a) { a = document.createElement('a'); a.className = 'yhwh-drawer-biz'; row.insertBefore(a, row.firstChild); }
        styleDrawerBiz(a);
        if (a.getAttribute('data-mode') !== 'in') {
          a.setAttribute('data-mode', 'in');
          a.setAttribute('href', HUB_LOGIN_URL2);
          a.textContent = '사업자 로그인';
          a.setAttribute('aria-label', '사업자 회원 로그인');
        }
        return;
      }
      var row2 = null;
      for (var j = 0; j < aside.children.length; j++) {
        var c2 = aside.children[j];
        if (c2.tagName === 'P' && /xans-layout-statelogon/.test(c2.className || '')) { row2 = c2; break; }
      }
      if (row2) {
        var a2 = row2.querySelector('a.yhwh-drawer-biz');
        if (!a2) { a2 = document.createElement('a'); a2.className = 'yhwh-drawer-biz'; row2.appendChild(a2); }
        styleDrawerBiz(a2);
        if (a2.getAttribute('data-mode') !== 'out') {
          a2.setAttribute('data-mode', 'out');
          a2.setAttribute('href', HUB_HOME_URL);
          a2.textContent = '도매관';
          a2.setAttribute('aria-label', '도매·주문제작 전용관');
        }
      }
    } catch (e) {}
  }

  function ensurePcBizLogin() {
    if (IS_MO) return;
    try {
      var right = document.getElementById('yh-pb-right');
      if (!right) return;
      var lo = document.querySelector('a[href*="/exec/front/Member/logout"], a[href*="/member/logout"]');
      var a = right.querySelector('a.yhwh-pc-biz');
      if (!lo) {
        if (!a) {
          a = document.createElement('a');
          a.className = 'yhwh-pc-biz';
          var join = right.querySelector('a[href*="/member/join.html"]');
          if (join && join.parentNode === right) right.insertBefore(a, join.nextSibling);
          else right.appendChild(a);
        }
        if (a.getAttribute('data-mode') !== 'in') {
          a.setAttribute('data-mode', 'in');
          a.setAttribute('href', HUB_LOGIN_URL2);
          a.textContent = '사업자 로그인';
          a.setAttribute('aria-label', '사업자 회원 로그인');
        }
        if (right.className.indexOf('yh-has-biz') < 0) right.className += ' yh-has-biz';
      } else {
        if (a && a.parentNode) a.parentNode.removeChild(a);
      }
    } catch (e) {}
  }

  /* ---------- 8. PC 헤더 도매·주문제작 B2B 필 반짝임(글로우 span + 별 4개) ---------- */
  function ensurePcPillSparkle() {
    if (IS_MO) return;
    try {
      var pill = document.querySelector('#yh-pb-cats li.yhwh-navli a.yhwh-navpill');
      if (!pill) return;
      if (!pill.querySelector('.yhwh-pc-glow')) {
        var g = document.createElement('span');
        g.className = 'yhwh-pc-glow';
        g.setAttribute('aria-hidden', 'true');
        pill.insertBefore(g, pill.firstChild);
      }
      if (!pill.querySelector('.yhwh-b2b-star')) {
        for (var i = 1; i <= 4; i++) {
          var s = document.createElement('i');
          s.className = 'yhwh-b2b-star p' + i;
          s.setAttribute('aria-hidden', 'true');
          pill.appendChild(s);
        }
      }
      if (pill.className.indexOf('yhwh-pc-spark') < 0) pill.className += ' yhwh-pc-spark';
    } catch (e) {}
  }

  function tick() {
    ensureBadge();
    ensureDrawer();
    ensureBizNotice();
    ensureResultNotice();
    strengthenWholesale();
    ensureHubAuth();
    ensureDrawerBizLogin();
    ensurePcBizLogin();
    ensurePcPillSparkle();
  }

  tick();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', tick);
  window.addEventListener('load', tick);
  var n = 0, iv = window.setInterval(function () { tick(); if (++n > 60) window.clearInterval(iv); }, 300);
  if (window.MutationObserver && document.documentElement) {
    try { new MutationObserver(function () { tick(); }).observe(document.documentElement, { childList: true, subtree: true }); } catch (e) {}
  }
})();

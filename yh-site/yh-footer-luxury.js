/* YH Luxury Footer JS — Option A: Royal Burgundy + Champagne Gold (PC + Mobile, ZERO MutationObserver, ZERO loop) */
(function () {
  if (window.__yhLuxFooterInit) return;
  window.__yhLuxFooterInit = true;

  var LOGO_URL = 'https://cdn.jsdelivr.net/gh/yinhui1357/Yoonhwi@main/yh-site/yh-logo-gold.png';
  var KAKAO_URL = 'https://pf.kakao.com/_qDvAxj';
  var NAVER_TALK = 'https://talk.naver.com/profile/wcdopy';
  var ACCOUNT = '301-0237-1691-71';

  function showToast(msg) {
    var t = document.getElementById('yhf-toast');
    if (!t) {
      t = document.createElement('div');
      t.id = 'yhf-toast';
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(window.__yhfToastTimer);
    window.__yhfToastTimer = setTimeout(function () {
      t.classList.remove('show');
    }, 1800);
  }

  function copyAccount() {
    var txt = ACCOUNT;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(function () {
        showToast('계좌번호가 복사되었어요!');
      }, function () {
        fallbackCopy(txt);
      });
    } else {
      fallbackCopy(txt);
    }
  }

  function fallbackCopy(txt) {
    try {
      var ta = document.createElement('textarea');
      ta.value = txt;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      showToast('계좌번호가 복사되었어요!');
    } catch (e) {
      showToast(txt);
    }
  }

  function buildFooter() {
    if (document.getElementById('yh-lux-footer')) {
      document.documentElement.classList.add('yh-ft-ready');
      return true;
    }
    var host = document.getElementById('footer') || document.querySelector('footer.xans-layout-footerpackage');
    if (!host) return false;

    var isMo = /^m\./.test(location.hostname) || host.tagName === 'FOOTER';
    var agreeHref = isMo ? '/member/mall_agreement.html' : '/member/agreement.html';

    var wrap = document.createElement('div');
    wrap.id = 'yh-lux-footer';
    wrap.innerHTML = ''
      + '<div class="yhf-inner">'
      + '  <div class="yhf-mo-pills">'
      + '    <a href="#wrap">TOP</a>'
      + '    <a href="#none" id="yhf-pc-ver">PC VER</a>'
      + '  </div>'
      + '  <ul class="yhf-util">'
      + '    <li><a href="/index.html">HOME</a></li>'
      + '    <li class="yhf-dot">&middot;</li>'
      + '    <li><a href="' + agreeHref + '">이용약관</a></li>'
      + '    <li class="yhf-dot">&middot;</li>'
      + '    <li><a href="/member/privacy.html">개인정보처리방침</a></li>'
      + '    <li class="yhf-dot">&middot;</li>'
      + '    <li><a href="/shopinfo/guide.html">이용안내</a></li>'
      + '  </ul>'
      + '  <div class="yhf-brand">'
      + '    <a class="yhf-logo-link" href="/"><img src="' + LOGO_URL + '" alt="YOONHWI"></a>'
      + '    <p class="yhf-tagline">Fine Cowhide Atelier</p>'
      + '  </div>'
      + '  <div class="yhf-div"></div>'
      + '  <div class="yhf-grid">'
      + '    <div class="yhf-col">'
      + '      <h3 class="yhf-h">Customer Center</h3>'
      + '      <a class="yhf-phone" href="tel:0327106286">032-710-6286</a>'
      + '      <p class="yhf-hours">평일(월~금) 10:00 ~ 17:00<br>점심시간 12:00 ~ 13:00</p>'
      + '      <p class="yhf-off">토 &middot; 일 &middot; 공휴일 휴무</p>'
      + '      <a class="yhf-kakao" href="' + KAKAO_URL + '" target="_blank" rel="noopener">'
      + '        <span class="yhf-kakao-dot" aria-hidden="true"></span><span>kakao &middot; 윤휘백 상담하기</span>'
      + '      </a>'
      + '    </div>'
      + '    <div class="yhf-col">'
      + '      <h3 class="yhf-h">Bank Info</h3>'
      + '      <div class="yhf-bank-row">'
      + '        <span class="yhf-bank-name">농협은행</span>'
      + '        <span class="yhf-bank-num">' + ACCOUNT + '</span>'
      + '        <button type="button" class="yhf-copy-btn" id="yhf-copy-acct">복사</button>'
      + '      </div>'
      + '      <p class="yhf-bank-holder">예금주 : 별이컴퍼니(윤휘)</p>'
      + '    </div>'
      + '    <div class="yhf-col">'
      + '      <h3 class="yhf-h">Company Info</h3>'
      + '      <ul class="yhf-info-list">'
      + '        <li><span>회사명 &middot; 대표</span><span>별이컴퍼니 &middot; 윤휘</span></li>'
      + '        <li><span>사업자번호</span><span>208-48-00625<a href="http://www.ftc.go.kr/bizCommPop.do?wrkr_no=2084800625" target="_blank" rel="noopener">[사업자정보확인]</a></span></li>'
      + '        <li><span>통신판매번호</span><span>제 2022-경기부천-2022호</span></li>'
      + '        <li><span>주소</span><span>경기 부천시 원미구 도당동 21-3 4층 별이컴퍼니</span></li>'
      + '      </ul>'
      + '    </div>'
      + '  </div>'
      + '  <p class="yhf-bottom-links">'
      + '    <a href="' + NAVER_TALK + '" target="_blank" rel="noopener">네이버 톡톡</a>&middot;'
      + '    <a href="https://smartstore.naver.com/yoonhwibag" target="_blank" rel="noopener">스마트스토어</a>&middot;'
      + '    <a href="' + KAKAO_URL + '" target="_blank" rel="noopener">카카오톡</a>'
      + '  </p>'
      + '  <p class="yhf-copy">&copy; YOONHWI &middot; BYEOLI COMPANY. ALL RIGHTS RESERVED.</p>'
      + '</div>';

    host.appendChild(wrap);
    document.documentElement.classList.add('yh-ft-ready');

    var btn = document.getElementById('yhf-copy-acct');
    if (btn) btn.addEventListener('click', copyAccount);

    var pcBtn = document.getElementById('yhf-pc-ver');
    if (pcBtn) {
      pcBtn.addEventListener('click', function (ev) {
        ev.preventDefault();
        if (typeof window.isPCver === 'function') window.isPCver();
        else location.href = 'https://yoonhwi.com/';
      });
    }
    return true;
  }

  buildFooter();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', buildFooter);
  }
  window.addEventListener('load', buildFooter);
  setTimeout(buildFooter, 400);
})();

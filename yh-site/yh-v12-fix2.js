(function () {
  if (location.hostname.indexOf('m.') !== 0) return;
  if (window.self !== window.top) return;
  var isDetail = /\/product\/detail|\/product\/[^/]+\/\d+\//i.test(location.pathname) || !!document.getElementById('orderFixArea');
  if (!isDetail) return;
  document.documentElement.classList.add('yh-mo-detail');
  /* shift icon_set bottom writes by +26px (28px band + 16px gap - 18px base) */
  function patchSet() {
    var set = document.querySelector('.icon_set');
    if (!set || set.__yhShift) return;
    set.__yhShift = true;
    var st = set.style, orig = st.setProperty.bind(st);
    st.setProperty = function (k, v, p) { if (k === 'bottom' && /px$/i.test(String(v))) v = (parseFloat(v) + 26) + 'px'; return orig(k, v, p); };
  }
  var SKEY = 'yh_bgm_stop';
  var P = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6.2 L18.6 12 L9 17.8 Z" fill="#f8f3ec"></path></svg>';
  var S = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6.8" y="6.8" width="10.4" height="10.4" rx="1.6" fill="#f8f3ec"></rect></svg>';
  function ensureAudio() {
    var a = document.getElementById('yh-bgm-auto-audio');
    if (!a) {
      a = document.createElement('audio'); a.id = 'yh-bgm-auto-audio';
      a.src = 'https://cdn.jsdelivr.net/gh/yinhui1357/Yoonhwi@main/yh-bgm-jazz.mp3';
      a.loop = true; a.preload = 'auto'; a.volume = 0.38;
      a.setAttribute('playsinline', ''); a.setAttribute('webkit-playsinline', '');
      a.style.cssText = 'position:fixed;width:0;height:0;opacity:0;pointer-events:none;border:0;';
      document.body.appendChild(a);
    }
    return a;
  }
  function playing(a) { return !!(a && !a.paused && !a.muted && a.volume > 0 && !a.ended); }
  function stopped() { try { return sessionStorage.getItem(SKEY) === '1'; } catch (e) { return false; } }
  function render() {
    var b = document.getElementById('yh-bgm-toggle'); if (!b) return;
    var a = ensureAudio(); var on = playing(a);
    var cl = (b.className || '').replace(/\byh-on\b/g, '').replace(/\s+/g, ' ').trim() + (on ? ' yh-on' : '');
    if (b.className !== cl) b.className = cl;
    var k = on ? '1' : '0';
    if (b.getAttribute('data-yh-ico') !== k) { b.setAttribute('data-yh-ico', k); b.innerHTML = on ? S : P; }
    var lab = on ? '\ubc30\uacbd \uc74c\uc545 \ub044\uae30' : '\ubc30\uacbd \uc74c\uc545 \ucf1c\uae30';
    if (b.getAttribute('aria-label') !== lab) { b.setAttribute('aria-label', lab); b.title = lab; }
  }
  function mkBtn() {
    var set = document.querySelector('.icon_set'); if (!set) return;
    if (document.getElementById('yh-bgm-toggle')) return;
    var ul = set.querySelector('ul') || set;
    var li = document.createElement('li'); li.id = 'yh-bgm-li';
    var b = document.createElement('button'); b.type = 'button'; b.id = 'yh-bgm-toggle'; b.className = 'yh-btg-mo';
    li.appendChild(b); ul.insertBefore(li, ul.firstChild);
    b.addEventListener('click', function (ev) {
      ev.preventDefault(); ev.stopPropagation(); if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
      var a = ensureAudio();
      if (playing(a)) { try { a.pause(); } catch (e) {} try { sessionStorage.setItem(SKEY, '1'); } catch (e) {} }
      else { try { sessionStorage.removeItem(SKEY); } catch (e) {} try { a.muted = false; a.volume = 0.38; } catch (e) {} var pr = a.play(); if (pr && pr.catch) pr.catch(function () {}); }
      setTimeout(render, 60);
    }, true);
    render();
  }
  document.addEventListener('click', function (ev) {
    var t = ev.target;
    if (t && t.closest && (t.closest('#yh-bgm-toggle') || t.closest('.icon_set'))) return;
    if (stopped()) return;
    var a = ensureAudio(); if (playing(a)) return;
    try { a.muted = false; a.volume = 0.38; } catch (e) {}
    var pr = a.play(); if (pr && pr.catch) pr.catch(function () {});
  }, true);
  patchSet(); mkBtn(); render();
  setInterval(function () { patchSet(); mkBtn(); render(); }, 400);
  window.addEventListener('load', function () { patchSet(); mkBtn(); render(); });
})();

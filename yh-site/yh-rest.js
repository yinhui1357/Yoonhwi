/* YOONHWI 2026-12-30 mobile rest bundle */
/* ==== yh-bgm-move-js ==== */
(function () {
  if (window.__yhBgmMove) return; window.__yhBgmMove = true;
  var p = location.pathname || '';
  if (p === '/order' || p.indexOf('/order/') === 0) return;
  function run() {
    var el = document.getElementById('yh-bgm-toggle');
    var ul = document.querySelector('.icon_set ul');
    if (!el || !ul) return false;
    if (el.parentNode && el.parentNode.id === 'yh-bgm-li') return true;
    var li = document.createElement('li');
    li.id = 'yh-bgm-li';
    ul.insertBefore(li, ul.firstChild);
    el.style.cssText = '';
    li.appendChild(el);
    if (document.documentElement.className.indexOf('yh-bgm-in-iconset') < 0) document.documentElement.className += ' yh-bgm-in-iconset';
    return true;
  }
  run();
  var n = 0, t = setInterval(function () { if (run() || ++n > 80) clearInterval(t); }, 250);
  window.addEventListener('load', run);
  if (window.MutationObserver && document.documentElement) {
    new MutationObserver(function () { run(); }).observe(document.documentElement, { childList: true, subtree: true });
  }
})();
/* ==== yh-weather-js ==== */
(function () {
  if (window.__yhWeather) return; window.__yhWeather = true;
  var root = document.documentElement;
  var mob = location.hostname.indexOf('m.') === 0;
  function hasCls(c) { return (' ' + root.className + ' ').indexOf(' ' + c + ' ') >= 0; }
  function addCls(c) { if (!hasCls(c)) root.className += ' ' + c; }
  function clearFxCls() {
    var a = root.className.split(' '), o = [];
    for (var i = 0; i < a.length; i++) { if (a[i] && a[i].indexOf('yh-wfx-') !== 0) o.push(a[i]); }
    root.className = o.join(' ');
  }
  addCls(mob ? 'yh-w-mo' : 'yh-w-pc');
  var path = location.pathname || '';
  var isOrder = (path === '/order' || path.indexOf('/order/') === 0);
  var detail = !!document.querySelector('.xans-product-detail');
  var reduce = false;
  try { reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) {}
  var ICON = 'https://cdn.jsdelivr.net/gh/yinhui1357/Yoonhwi@main/weather-icons/';
  var TYPES = ['snow', 'rain', 'thunder', 'wind', 'sakura', 'sun', 'leaf', 'partly_cloudy', 'cloudy'];
  var KOR = { snow: '눈', rain: '비', thunder: '천둥번개', wind: '바람', sakura: '봄 벚꽃', sun: '맑은 햇살', leaf: '가을 단풍', partly_cloudy: '구름 조금', cloudy: '흐림·안개' };
  var override = '';
  try { var q = new URLSearchParams(location.search).get('yhfx') || ''; if (TYPES.indexOf(q) >= 0) override = q; } catch (e) {}
  var WKEY = 'yh_weather_v1';
  var API = 'https://api.open-meteo.com/v1/forecast?latitude=37.5164&longitude=126.7889&'+'current=temperature_2m,weather_code,wind_speed_10m&timezone=Asia%2FSeoul';
  var widget = null, imgEl = null, tempEl = null;
  var curType = '', fxType = '', curTemp = null, started = false;
  var cv = null, ctx = null, W = 0, H = 0, DPR = 1, RAF = 0, parts = [], lastT = 0, nextFlash = 0, flashT = -1;
  var raf = window.requestAnimationFrame ? function (f) { return window.requestAnimationFrame(f); } : function (f) { return setTimeout(function () { f(Date.now()); }, 16); };
  var caf = window.cancelAnimationFrame ? function (id) { window.cancelAnimationFrame(id); } : function (id) { clearTimeout(id); };

  function seasonType(m) { if (m >= 3 && m <= 5) return 'sakura'; if (m >= 6 && m <= 8) return 'sun'; if (m >= 9 && m <= 11) return 'leaf'; return 'snow'; }
  function iconOf(code, windKmh) {
    if (code === 95 || code === 96 || code === 99) return 'thunder';
    if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return 'rain';
    if ((code >= 71 && code <= 77) || code === 85 || code === 86) return 'snow';
    if (windKmh >= 25) return 'wind';
    if (code === 0) return 'sun';
    if (code === 1 || code === 2) return 'partly_cloudy';
    if (code === 3 || code === 45 || code === 48) return 'cloudy';
    return 'sun';
  }
  function skyIcon(t) { return t === 'partly_cloudy' || t === 'cloudy'; }
  function fxOverride(t, m) { return skyIcon(t) ? fxOf(0, 0, m) : t; }
  function fxOf(code, windKmh, m) {
    if (code === 95 || code === 96 || code === 99) return 'thunder';
    if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return 'rain';
    if (m === 12 || m <= 2) return 'snow';
    return seasonType(m);
  }
  function buildWidget() {
    if (widget && widget.parentNode) return true;
    var host = mob ? document.querySelector('#header .top') : document.getElementById('header');
    if (!host) return false;
    widget = document.createElement('div');
    widget.id = 'yh-weather-widget';
    widget.setAttribute('role', 'img');
    imgEl = document.createElement('img');
    imgEl.id = 'yh-weather-icon'; imgEl.alt = ''; imgEl.setAttribute('aria-hidden', 'true'); imgEl.decoding = 'async';
    tempEl = document.createElement('span');
    tempEl.id = 'yh-weather-temp'; tempEl.setAttribute('aria-hidden', 'true');
    widget.appendChild(imgEl); widget.appendChild(tempEl);
    host.appendChild(widget);
    return true;
  }
  function apply(iconType, fxType, temp) {
    curType = iconType;
    curTemp = (typeof temp === 'number' && isFinite(temp)) ? temp : null;
    if (buildWidget()) {
      var lab = '현재 날씨 ' + KOR[iconType] + (curTemp === null ? '' : ' ' + Math.round(curTemp) + '도');
      if (imgEl && (imgEl.getAttribute('data-yh-t') !== iconType || imgEl.alt !== lab)) { imgEl.setAttribute('data-yh-t', iconType); imgEl.alt = lab; imgEl.src = ICON + iconType + '.png'; }
      if (tempEl) tempEl.textContent = (curTemp === null) ? '' : (Math.round(curTemp) + '°');
      widget.setAttribute('aria-label', lab);
    }
    setupFx(fxType);
  }
  function decide(d) {
    var m = new Date().getMonth() + 1;
    var code = Number(d.code) || 0, wind = Number(d.wind) || 0;
    if (override) { apply(override, fxOverride(override, m), Number(d.temp)); return; }
    apply(iconOf(code, wind), fxOf(code, wind, m), Number(d.temp));
  }
  function fetchWeather() {
    if (!window.fetch) return;
    fetch(API, { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (j) {
      var c = j && j.current;
      if (!c || typeof c.temperature_2m !== 'number') return;
      var d = { t: Date.now(), temp: c.temperature_2m, code: Number(c.weather_code) || 0, wind: Number(c.wind_speed_10m) || 0 };
      try { localStorage.setItem(WKEY, JSON.stringify(d)); } catch (e) {}
      decide(d);
    }).catch(function () {});
  }
  function boot() {
    if (isOrder) { addCls('yh-wfx-nofx'); return true; }
    if (!buildWidget()) return false;
    if (started) return true;
    started = true;
    var c = null;
    try { c = JSON.parse(localStorage.getItem(WKEY) || 'null'); } catch (e) {}
    var fresh = (c && typeof c.temp === 'number' && c.t && (Date.now() - c.t) < 900000);
    if (fresh) { decide(c); }
    else { if (override) apply(override, fxOverride(override, new Date().getMonth() + 1), null); else apply('sun', fxOf(0, 0, new Date().getMonth() + 1), null); fetchWeather(); }
    return true;
  }

  /* ---- canvas effects ---- */
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function resize() {
    if (!cv) return;
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth || document.documentElement.clientWidth || 390;
    H = window.innerHeight || document.documentElement.clientHeight || 844;
    cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
    cv.style.width = W + 'px'; cv.style.height = H + 'px';
    if (ctx) ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  }
  function initParts() {
    parts = [];
    var small = (W <= 767);
    var i, n;
    if (fxType === 'rain' || fxType === 'thunder') {
      n = small ? 74 : 132;
      for (i = 0; i < n; i++) parts.push({ x: rnd(-40, W + 80), y: rnd(-H, H), len: rnd(14, 30), sp: rnd(9, 17), op: rnd(0.18, 0.42), w: rnd(0.9, 1.5) });
    } else if (fxType === 'wind') {
      n = small ? 9 : 16;
      for (i = 0; i < n; i++) parts.push({ kind: 'gust', x: rnd(-200, W), y: rnd(20, H - 20), len: rnd(70, 170), sp: rnd(1.6, 3.6), amp: rnd(3, 9), ph: rnd(0, 6.28), op: rnd(0.14, 0.28), w: rnd(1, 1.8) });
      n = small ? 16 : 28;
      for (i = 0; i < n; i++) parts.push({ kind: 'dust', x: rnd(0, W), y: rnd(0, H), s: rnd(1.2, 2.8), sp: rnd(1.4, 3.2), ph: rnd(0, 6.28), fr: rnd(0.02, 0.05), op: rnd(0.18, 0.4) });
    } else if (fxType === 'sakura' || fxType === 'leaf') {
      n = small ? 26 : 44;
      for (i = 0; i < n; i++) parts.push({ x: rnd(0, W), y: rnd(-H, H), s: fxType === 'sakura' ? rnd(5, 10) : rnd(7, 13), vy: rnd(0.7, 1.7), vx: rnd(-0.5, -0.1), ph: rnd(0, 6.28), fr: rnd(0.012, 0.03), rot: rnd(0, 6.28), vr: rnd(-0.03, 0.03), c: Math.floor(Math.random() * 5) });
    } else if (fxType === 'sun') {
      n = small ? 22 : 40;
      for (i = 0; i < n; i++) parts.push({ x: rnd(0, W * 0.85), y: rnd(0, H * 0.85), s: rnd(1.2, 3.2), ph: rnd(0, 6.28), fr: rnd(0.006, 0.02), vy: rnd(-0.25, -0.05), op: rnd(0.18, 0.45) });
    }
  }
  var SAK = ['rgba(255,183,205,0.92)', 'rgba(255,205,220,0.9)', 'rgba(250,165,192,0.9)', 'rgba(255,220,232,0.9)', 'rgba(244,155,185,0.9)'];
  var LEAF = ['rgba(176,100,42,0.92)', 'rgba(196,122,53,0.92)', 'rgba(140,74,34,0.92)', 'rgba(208,146,70,0.92)', 'rgba(162,90,43,0.92)'];
  function loop(now) {
    if (!ctx || !cv) return;
    var dt = lastT ? Math.min(2.2, (now - lastT) / 16.667) : 1;
    lastT = now;
    ctx.clearRect(0, 0, W, H);
    var i, p;
    if (fxType === 'rain' || fxType === 'thunder') {
      if (fxType === 'thunder') { ctx.fillStyle = 'rgba(32,30,48,0.10)'; ctx.fillRect(0, 0, W, H); }
      ctx.lineCap = 'round';
      for (i = 0; i < parts.length; i++) {
        p = parts[i];
        p.y += p.sp * dt; p.x -= p.sp * 0.28 * dt;
        if (p.y > H + 30) { p.y = -30 - Math.random() * 60; p.x = rnd(0, W + 140); }
        if (p.x < -60) p.x = W + 60;
        ctx.beginPath();
        ctx.strokeStyle = (fxType === 'thunder') ? 'rgba(205,215,235,' + p.op + ')' : 'rgba(176,204,228,' + p.op + ')';
        ctx.lineWidth = p.w;
        ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - p.len * 0.28, p.y + p.len);
        ctx.stroke();
      }
      if (fxType === 'thunder') {
        if (!nextFlash) nextFlash = now + rnd(8000, 12000);
        if (now >= nextFlash) { flashT = now; nextFlash = now + rnd(8000, 12000); }
        if (flashT >= 0) {
          var e = (now - flashT) / 120;
          if (e >= 1) { flashT = -1; }
          else {
            var a = (1 - e) * 0.34;
            var g = ctx.createLinearGradient(W * 0.6, 0, W * 0.35, H);
            g.addColorStop(0, 'rgba(255,228,160,' + (a * 1.1) + ')');
            g.addColorStop(0.55, 'rgba(255,220,150,' + (a * 0.55) + ')');
            g.addColorStop(1, 'rgba(255,220,150,0)');
            ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
          }
        }
      }
    } else if (fxType === 'wind') {
      for (i = 0; i < parts.length; i++) {
        p = parts[i];
        if (p.kind === 'gust') {
          p.x -= p.sp * dt * 2.4;
          if (p.x < -p.len - 40) { p.x = W + rnd(40, 220); p.y = rnd(30, H - 30); }
          ctx.beginPath();
          ctx.strokeStyle = 'rgba(140,118,96,' + p.op + ')';
          ctx.lineWidth = p.w; ctx.lineCap = 'round';
          for (var k = 0; k <= 20; k++) {
            var tt = k / 20, gx = p.x + tt * p.len, gy = p.y + Math.sin(p.ph + tt * 6.28) * p.amp;
            if (k === 0) ctx.moveTo(gx, gy); else ctx.lineTo(gx, gy);
          }
          ctx.stroke();
        } else {
          p.x -= p.sp * dt * 2; p.ph += p.fr * dt; p.y += Math.sin(p.ph) * 0.6 * dt;
          if (p.x < -10) { p.x = W + 10; p.y = rnd(0, H); }
          ctx.beginPath(); ctx.fillStyle = 'rgba(138,112,84,' + p.op + ')'; ctx.arc(p.x, p.y, p.s, 0, 6.283); ctx.fill();
        }
      }
    } else if (fxType === 'sakura' || fxType === 'leaf') {
      for (i = 0; i < parts.length; i++) {
        p = parts[i];
        p.y += p.vy * dt; p.ph += p.fr * dt; p.x += (p.vx + Math.cos(p.ph) * 0.9) * dt; p.rot += p.vr * dt;
        if (p.y > H + 20) { p.y = -20; p.x = rnd(-20, W + 20); }
        if (p.x < -30) p.x = W + 20; else if (p.x > W + 30) p.x = -20;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.scale(1, Math.abs(Math.cos(p.ph)) * 0.8 + 0.28);
        ctx.beginPath();
        ctx.moveTo(0, -p.s);
        ctx.bezierCurveTo(p.s * 0.85, -p.s * 0.75, p.s * 0.9, p.s * 0.55, 0, p.s);
        ctx.bezierCurveTo(-p.s * 0.9, p.s * 0.55, -p.s * 0.85, -p.s * 0.75, 0, -p.s);
        ctx.fillStyle = (fxType === 'sakura') ? SAK[p.c] : LEAF[p.c];
        ctx.fill(); ctx.restore();
      }
    } else if (fxType === 'sun') {
      var sg = ctx.createRadialGradient(W * 0.08, H * 0.02, 10, W * 0.08, H * 0.02, Math.max(W, H) * 0.85);
      sg.addColorStop(0, 'rgba(255,214,140,0.34)');
      sg.addColorStop(0.45, 'rgba(255,214,140,0.14)');
      sg.addColorStop(1, 'rgba(255,214,140,0)');
      ctx.fillStyle = sg; ctx.fillRect(0, 0, W, H);
      for (i = 0; i < parts.length; i++) {
        p = parts[i];
        p.ph += p.fr * dt; p.y += p.vy * dt; p.x += Math.sin(p.ph) * 0.15 * dt;
        if (p.y < -10) { p.y = H * 0.9; p.x = rnd(0, W * 0.8); }
        var al = p.op * (0.55 + 0.45 * Math.sin(p.ph));
        ctx.beginPath(); ctx.fillStyle = 'rgba(255,236,190,' + al + ')'; ctx.arc(p.x, p.y, p.s, 0, 6.283); ctx.fill();
      }
    }
    RAF = raf(loop);
  }
  function setupFx(type) {
    if (isOrder) { addCls('yh-wfx-nofx'); return; }
    if (detail) { if (fxType !== 'nofx') { fxType = 'nofx'; clearFxCls(); addCls('yh-wfx-nofx'); if (cv && cv.parentNode) cv.parentNode.removeChild(cv); cv = null; ctx = null; if (RAF) { caf(RAF); RAF = 0; } } return; }
    if (reduce) { if (fxType !== 'nomotion') { fxType = 'nomotion'; clearFxCls(); addCls('yh-wfx-nomotion'); if (cv && cv.parentNode) cv.parentNode.removeChild(cv); cv = null; ctx = null; if (RAF) { caf(RAF); RAF = 0; } } return; }
    if (type === fxType && (type === 'snow' || cv)) return;
    fxType = type;
    clearFxCls();
    addCls('yh-wfx-on'); addCls('yh-wfx-' + type);
    if (type === 'snow') {
      if (cv && cv.parentNode) cv.parentNode.removeChild(cv);
      cv = null; ctx = null;
      if (RAF) { caf(RAF); RAF = 0; }
      return;
    }
    if (!cv) {
      cv = document.createElement('canvas');
      cv.id = 'yh-weather-fx-canvas';
      cv.setAttribute('aria-hidden', 'true');
      document.body.appendChild(cv);
      ctx = cv.getContext('2d');
    }
    if (!ctx) return;
    resize(); initParts();
    lastT = 0; nextFlash = 0; flashT = -1;
    if (RAF) caf(RAF);
    RAF = raf(loop);
  }
  window.addEventListener('resize', function () { if (cv && ctx) { resize(); initParts(); } });

  /* ---- bottom C band ---- */
  function buildBand() {
    if (document.getElementById('yh-bottom-band')) return true;
    if (!document.body || isOrder) return true;
    var host = document.body;
    if (mob) {
      if (!hasCls('yh-has-tabbar')) return false;
      host = document.getElementById('yh-tabbar');
      if (!host) return false;
    }
    var band = document.createElement('div');
    band.id = 'yh-bottom-band'; band.setAttribute('aria-hidden', 'true');
    var tr = document.createElement('div'); tr.className = 'yh-bb-track';
    var T = 'YOONHWI · 100% REAL COWHIDE · FINE LEATHER CRAFT · OFFICIAL STORE';
    for (var i = 0; i < 8; i++) { var sp = document.createElement('span'); sp.textContent = T; tr.appendChild(sp); }
    band.appendChild(tr);
    host.appendChild(band);
    return true;
  }

  boot(); buildBand();
  var tries = 0;
  var iv = setInterval(function () {
    var ok = boot();
    if (ok) buildBand();
    if ((ok && document.getElementById('yh-bottom-band')) || ++tries > 120) clearInterval(iv);
  }, 250);
})();
/* ==== yh-upgrade-js ==== */
(function () {
  if (window.__yhUpgrade) return; window.__yhUpgrade = true;
  var MAP = {
    '1338': '데일리 미니 크로스백 5230',
    '1335': '토고가죽 미니 크로스백 9986',
    '1334': '체인 스트랩 숄더백 66072',
    '1333': '투톤 미니 크로스백 NJ88206',
    '1332': '악어무늬 크로스백 88-301',
    '1331': '콩단추 미니 새들백 6938',
    '1330': '숄더 데일리 미니 크로스백 7002',
    '1328': '크로커다일 오피스 숄더백 7001',
    '1294': '크로커 패턴 토트 숄더백',
    '1296': '데일리 천연소가죽 토트백',
    '1297': '위빙 빅 숄더 쇼퍼백 3612',
    '1298': '빅사이즈 데일리 보스턴백',
    '1299': '스웨이드 호보 숄더백',
    '1300': '클래식 호보 숄더백',
    '1301': '데일리 핸드백 숄더백',
    '1302': '클래식 보스턴백 3308',
    '1325': '모던 미니멀 백팩 263',
    '1323': '스웨이드 데일리 숄더백',
    '1187': '모던 소가죽 백팩 ML-8003',
    '1254': '숄더 토트 겸용백 tn8862'
  };
  var STRIPS = ['윤휘', '천연소가죽가방', '천연소가죽', '천연 소가죽', '여성소가죽가방', '여성 소가죽가방', '여성가죽가방', '여성 소가죽', '여성소가죽', '소가죽가방', '가죽가방', '소가죽', '여성'];
  var TA = 'YOONHWI 공식 자사몰 · 합피가 아닌 진짜 천연 소가죽 · 꼼꼼한 마감 디테일 · 네이버 톡톡 · 카카오톡 1:1 상담';
  var CHIPS = [['', '전체'], ['크로스백', '크로스백'], ['토트', '토트'], ['숄더', '숄더'], ['미니백', '미니백'], ['지갑', '지갑']];
  var activeFilter = '';

  function squash(s) {
    s = String(s == null ? '' : s);
    s = s.split(String.fromCharCode(160)).join(' ').split(String.fromCharCode(10)).join(' ').split(String.fromCharCode(13)).join(' ').split(String.fromCharCode(9)).join(' ');
    while (s.indexOf('  ') >= 0) s = s.split('  ').join(' ');
    return s.trim();
  }
  function tickerA() {
    var tk = document.getElementById('yh-ticker');
    if (!tk) return false;
    var tr = tk.querySelector('.yh-ticker-track');
    if (!tr) return false;
    var sp = tr.querySelectorAll('span');
    if (sp.length < 2) return false;
    for (var i = 0; i < sp.length; i++) { if (sp[i].textContent !== TA) sp[i].textContent = TA; }
    return true;
  }
  function shortName(no, orig) {
    if (MAP[no]) return MAP[no];
    var s = squash(orig), i;
    for (i = 0; i < STRIPS.length; i++) s = s.split(STRIPS[i]).join(' ');
    s = squash(s);
    while (s.length && ['-', '·', ',', ' '].indexOf(s.charAt(0)) >= 0) s = s.slice(1);
    while (s.length && ['-', '·', ',', ' '].indexOf(s.charAt(s.length - 1)) >= 0) s = s.slice(0, -1);
    var w = s.split(' '), o = [];
    for (i = 0; i < w.length; i++) { if (!w[i]) continue; if (o.length && o[o.length - 1] === w[i]) continue; o.push(w[i]); }
    if (o.length && o[0] === '가방') o.shift();
    s = o.join(' ');
    return s || squash(orig);
  }
  function chipMatch(k, nm) {
    if (k === '크로스백') return nm.indexOf('크로스') >= 0;
    if (k === '토트') return nm.indexOf('토트') >= 0;
    if (k === '숄더') return nm.indexOf('숄더') >= 0;
    if (k === '미니백') return (nm.indexOf('미니') >= 0 && nm.indexOf('미니멀') < 0) || nm.indexOf('핸드폰') >= 0 || nm.indexOf('휴대폰') >= 0;
    if (k === '지갑') return nm.indexOf('지갑') >= 0;
    return true;
  }
  function processCard(a) {
    if (!a || !a.getAttribute) return;
    var href = a.getAttribute('href') || '';
    var m = href.match(/product_no=([0-9]+)/);
    var no = m ? m[1] : '';
    var nm = a.querySelector('.yh-tcard-name');
    if (nm && nm.getAttribute('data-yh-short') !== '1') {
      var orig = squash(nm.textContent);
      a.setAttribute('data-orig-name', orig);
      nm.setAttribute('data-orig-name', orig);
      nm.setAttribute('title', orig);
      nm.textContent = shortName(no, orig);
      nm.setAttribute('data-yh-short', '1');
    }
    var pr = a.querySelector('.yh-tcard-price');
    if (pr && pr.getAttribute('data-yh-pr') !== '1') {
      var pt = squash(pr.textContent);
      var m2 = pt.match(/^([0-9,]+)(.*)$/);
      if (m2) {
        while (pr.firstChild) pr.removeChild(pr.firstChild);
        var s1 = document.createElement('span'); s1.className = 'yh-pnum'; s1.textContent = m2[1];
        var s2 = document.createElement('span'); s2.className = 'yh-pwon'; s2.textContent = m2[2] || '원';
        pr.appendChild(s1); pr.appendChild(s2);
      }
      pr.setAttribute('data-yh-pr', '1');
    }
    if (no === '1338') {
      if (!a.querySelector('.yh-colors')) {
        var row = document.createElement('div'); row.className = 'yh-colors';
        var cols = ['#201e1d', '#92b0c6', '#4e3424', '#a89b8b'];
        for (var i = 0; i < cols.length; i++) { var d = document.createElement('span'); d.className = 'yh-dot'; d.style.backgroundColor = cols[i]; row.appendChild(d); }
        var lb = document.createElement('span'); lb.className = 'yh-clabel'; lb.textContent = '4 color'; row.appendChild(lb);
        var nm2 = a.querySelector('.yh-tcard-name');
        if (nm2 && nm2.parentNode === a) a.insertBefore(row, nm2);
      }
    } else if (!a.querySelector('.yh-kicker') && !a.querySelector('.yh-colors')) {
      var k = document.createElement('span'); k.className = 'yh-kicker'; k.textContent = '천연 소가죽';
      var nm3 = a.querySelector('.yh-tcard-name');
      if (nm3 && nm3.parentNode === a) a.insertBefore(k, nm3);
    }
  }
  function markBest(tabs) {
    if (!tabs) return;
    var p0 = tabs.querySelector('.yh-tabs-panel[data-yh-panel="0"]');
    if (!p0) return;
    var first = p0.querySelector('.yh-tcard');
    if (!first || first.querySelector('.yh-best-label')) return;
    var th = first.querySelector('.yh-tcard-thumb');
    if (!th) return;
    var b = document.createElement('span'); b.className = 'yh-best-label'; b.textContent = 'BEST';
    th.appendChild(b);
  }
  function applyFilter() {
    var grid = document.getElementById('yh-allbags-grid');
    if (!grid) return;
    var cards = grid.querySelectorAll('.yh-tcard');
    if (!cards.length) return;
    var shown = 0;
    for (var i = 0; i < cards.length; i++) {
      var c = cards[i], ok = true;
      if (activeFilter) { var nm = c.getAttribute('data-orig-name') || ''; ok = chipMatch(activeFilter, nm); }
      var dv = ok ? '' : 'none';
      if (c.style.display !== dv) c.style.display = dv;
      if (ok) shown++;
    }
    var cnt = document.getElementById('yh-allbags-count');
    if (cnt) { var txt = '· ' + (activeFilter ? shown : cards.length); if (cnt.textContent !== txt) cnt.textContent = txt; }
  }
  function setFilter(k) {
    activeFilter = k;
    var btns = document.querySelectorAll('#yh-allbags-chips .yh-chip');
    for (var i = 0; i < btns.length; i++) {
      var on = btns[i].getAttribute('data-yh-chip') === k;
      var cn = 'yh-chip' + (on ? ' on' : '');
      if (btns[i].className !== cn) btns[i].className = cn;
    }
    applyFilter();
  }
  function updateChipCounts() {
    var grid = document.getElementById('yh-allbags-grid');
    if (!grid) return;
    var cards = grid.querySelectorAll('.yh-tcard');
    if (!cards.length) return;
    var names = [];
    for (var i = 0; i < cards.length; i++) names.push(cards[i].getAttribute('data-orig-name') || '');
    var btns = document.querySelectorAll('#yh-allbags-chips .yh-chip');
    for (var j = 0; j < btns.length; j++) {
      var k = btns[j].getAttribute('data-yh-chip');
      if (!k) continue;
      var n = 0;
      for (var x = 0; x < names.length; x++) if (chipMatch(k, names[x])) n++;
      btns[j].setAttribute('data-yh-count', String(n));
      var dv = n > 0 ? '' : 'none';
      if (btns[j].style.display !== dv) btns[j].style.display = dv;
    }
  }
  function buildChips(all) {
    if (document.getElementById('yh-allbags-chips')) return;
    var head = all.querySelector('.yh-clean-head');
    if (!head) return;
    var wrap = document.createElement('div'); wrap.id = 'yh-allbags-chips'; wrap.className = 'yh-chips';
    for (var i = 0; i < CHIPS.length; i++) {
      (function (key, label) {
        var b = document.createElement('button'); b.type = 'button';
        b.className = 'yh-chip' + (key === '' ? ' on' : '');
        b.setAttribute('data-yh-chip', key);
        b.textContent = label;
        b.addEventListener('click', function (ev) { ev.preventDefault(); setFilter(key); });
        wrap.appendChild(b);
      })(CHIPS[i][0], CHIPS[i][1]);
    }
    var grid = all.querySelector('.yh-clean-grid');
    if (grid && grid.parentNode === all) all.insertBefore(wrap, grid); else head.appendChild(wrap);
  }
  function enhance() {
    var B = document.body;
    if (!B) return true;
    if (B.id !== 'main') return true;
    var tabs = document.getElementById('yh-tabs'), all = document.getElementById('yh-all-bags');
    if (!tabs || !all) return false;
    if (!document.getElementById('yh-best-edit')) {
      var eb = document.createElement('p'); eb.id = 'yh-best-edit'; eb.className = 'yh-eyebrow'; eb.textContent = 'BEST EDIT';
      tabs.insertBefore(eb, tabs.firstChild);
    }
    if (!document.getElementById('yh-craft')) {
      var craft = document.createElement('section'); craft.id = 'yh-craft'; craft.className = 'yh-craft';
      craft.innerHTML = '<div class="yh-craft-in"><p class="yh-craft-eyebrow">YOONHWI · REAL COWHIDE</p><h3 class="yh-craft-title">매일 들기 좋은 진짜 소가죽 가방</h3><p class="yh-craft-sub">좋은 가죽, 부담 없는 가격으로 전해드립니다.</p><div class="yh-craft-tags"><span>100% 소가죽</span><span>데일리 디자인</span><span>합리적 가격</span><span>빠른 출고</span></div></div>';
      all.parentNode.insertBefore(craft, all);
    }
    var t = document.getElementById('yh-allbags-title');
    if (t && t.getAttribute('data-yh-ren') !== '1') {
      var nd = t.childNodes;
      for (var i = 0; i < nd.length; i++) {
        if (nd[i].nodeType === 3 && nd[i].nodeValue.indexOf('전체 가방') >= 0) nd[i].nodeValue = nd[i].nodeValue.split('전체 가방').join('전체 컬렉션');
      }
      t.setAttribute('data-yh-ren', '1');
    }
    buildChips(all);
    var cards = document.querySelectorAll('.yh-tcard');
    for (var c = 0; c < cards.length; c++) processCard(cards[c]);
    markBest(tabs);
    updateChipCounts();
    applyFilter();
    return true;
  }
  var mo = null;
  function schedule() { if (mo) clearTimeout(mo); mo = setTimeout(function () { enhance(); tickerA(); }, 80); }
  tickerA(); enhance();
  var n = 0, t = setInterval(function () { tickerA(); if (enhance() && document.getElementById('yh-allbags-chips')) clearInterval(t); if (++n > 120) clearInterval(t); }, 300);
  window.addEventListener('load', function () { tickerA(); enhance(); });
  if (window.MutationObserver && document.documentElement) {
    new MutationObserver(schedule).observe(document.documentElement, { childList: true, subtree: true });
  }
})();
/* ==== yh-kicker-fix ==== */
(function(){if(window.__yhKickerFix)return;window.__yhKickerFix=true;var BAD=String.fromCharCode(0xC5F2),GOOD=String.fromCharCode(0xC5F0);function fx(){var ks=document.querySelectorAll('.yh-kicker');for(var i=0;i<ks.length;i++){var t=ks[i].textContent;if(t&&t.indexOf(BAD)>=0)ks[i].textContent=t.split(BAD).join(GOOD);}}fx();var n=0,iv=setInterval(function(){fx();if(++n>80)clearInterval(iv);},300);if(window.MutationObserver&&document.documentElement){new MutationObserver(fx).observe(document.documentElement,{childList:true,subtree:true});}})();

/* ==== 2026-12-30 hotfix: winter class + single BGM icon (innerHTML one svg) ==== */
(function(){var m=new Date().getMonth()+1;var de=document.documentElement;if((m===12||m<=2)&&de.className.indexOf('yh-winter')<0)de.className+=' yh-winter';})();
(function(){if(window.__yhBgmIcoFix)return;window.__yhBgmIcoFix=true;var P='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6.2 L18.6 12 L9 17.8 Z" fill="#f8f3ec"></path></svg>';var S='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6.8" y="6.8" width="10.4" height="10.4" rx="1.6" fill="#f8f3ec"></rect></svg>';function fx(){var el=document.getElementById('yh-bgm-toggle');if(!el)return;var on=el.classList.contains('yh-on');var k=on?'1':'0';if(el.getAttribute('data-yh-ico')!==k){el.setAttribute('data-yh-ico',k);el.innerHTML=on?S:P;}}fx();var n=0,iv=setInterval(function(){fx();if(++n>120)clearInterval(iv);},300);if(window.MutationObserver&&document.documentElement){new MutationObserver(fx).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});}})();

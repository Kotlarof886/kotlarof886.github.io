/* === Сборка №196 (29.12.2026) — Канон v1.1 (единый zaharBusOpen + MOE_CLASS_TO_ROUTE_154 + __zaharTurn59e) и закрытие 6 пунктов ОТК v8.2 === */
/* === (было №183) Сборка №183 (28.12.2026) — Горизонтальный конвейер Канона v1.1 (Лампа-1 наверху) + фикс давления/влажности и колод === */
/* === Сборка №180 (27.12.2026) — Погодный модуль + барнаульский снег + газета с телефона === */
/* === Сборка №177 (27.12.2026) — Единый ключ осадков 'prc' + стабильная отправка JPEG-газеты в Telegram === */
/* === Сборка №172 (27.12.2026) — Анти-рекурсия (Render process gone) + Модули zahar_klev и zahar_stars с релейными замками === */
/* === №133 (20.12.2026): sendOnUnload(force) — перезагрузка/закрытие уходит всегда (pagehide, beforeunload → force=true);
   переключение вкладки (visibilitychange hidden) остаётся с часовым троттлингом (force=false).
   Прочие триггеры (idle, periodic, переполнение) — без изменений. === */
/* === №132 (20.12.2026): Telegram вместо ntfy — CHUNK_SIZE 3900 (лимит Telegram 4096),
   после отправки ленты автоматически уходит дайджест отдельным сообщением (через zaharLogDigest),
   в sendOnUnload дайджест уходит beacon'ом. Триггеры (idle/periodic/переполнение/уход) сохранены. === */
/* === №131 (19.12.2026): топикъ zahar_barnaul_1896_v2 (выходъ изъ-подъ блокировки старого); блокировка 403 въ send() и въ zaharLogDigest съ проверкой до fetch (пауза 1 часъ); троттлингъ разбора сбоевъ 45 сек. (zahar_digest_last_try). === */
/* === №130-3 эт.2 (19.12.2026): заголовки ленты и разбора — латиницей («Zahar Log», «Zahar Digest») — ntfy.sh не возвращаетъ 403. === */
/* === №130-3 (19.12.2026): стражъ fetch въ send() съ отпиской и снятіемъ sending; заголовки ленты — латиницей (эт.2); статусы v12.0 → v12.1 (console, versionHeader, zaharLogStatus). === */
/* ============================================================
   zahar_log.js v14 — СТАБИЛЬНАЯ ВЕРСІЯ (Telegram-каналъ)
   - Лента уходитъ однимъ сообщеніемъ до 3900 знаковъ (лимитъ Telegram 4096)
   - Дайджестъ сбоевъ уходитъ отдельнымъ сообщеніемъ сразу после ленты
   - Перезагрузка / закрытие — уходитъ всегда (force=true)
   - Переключение вкладки — с часовымъ троттлингомъ (force=false)
   - XHR + Beacon для мобильных
   ============================================================ */
(function () {
  if (window.__zaharLogLoaded) return;
  window.__zaharLogLoaded = true;

  /* №182: чистая газета — буферъ инцидентовъ прошлой сессии въ Рубрику I не тянемъ */
  try { localStorage.removeItem('zahar_digest_buf_118'); } catch (eClr182) {}

  var CFG = {
    idleMs: 30 * 60 * 1000,        // №191: отправка через полчаса тишины
    minIntervalMs: 60 * 60 * 1000, // Не чаще раза в час (для periodic/idle)
    rateLimitMs: 60 * 60 * 1000,   // Пауза при 429/403 ошибке
    retryNetMs: 2 * 60 * 1000,
    hideMs: 60 * 1000,
    maxBuf: 500,
    periodicMs: 5 * 60 * 1000,     // Периодическая отправка раз в 5 минут
    chunkSize: 3900                // №132: лимит Telegram 4096, оставлено ~200 знаков на заголовок
  };

  var LOG_ENDPOINT = 'https://zahar-log-proxy.kotlarof.workers.dev/';

  var BUF = [];
  var idleTimer = null, hideTimer = null, periodicTimer = null;
  var recaps = 0;
  var guardFrozen = false;
  var lastKey = '', lastAt = 0;
  var sending = false;
  var isUnloading = false;
  var _idleGaz180 = null; /* №180: таймер паузы сессии для страховочной отправки */

  var LOG = { lastTry: null, lastOk: null, lastErr: null, retryTimer: null };

  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  function stamp(t) {
    var d = new Date(t || Date.now());
    return pad(d.getDate()) + '.' + pad(d.getMonth() + 1) + '.' + d.getFullYear() +
      ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds());
  }

  function getNum(key) {
    try { return Number(localStorage.getItem(key)) || 0; } catch (e) { return 0; }
  }
  function setNum(key, val) {
    try { localStorage.setItem(key, String(val)); } catch (e) {}
  }
  function persist() {
    try { localStorage.setItem('zahar_log_v4', JSON.stringify(BUF)); } catch (e) {}
  }
  function restore() {
    try {
      var s = localStorage.getItem('zahar_log_v4') || localStorage.getItem('zahar_log_v3') ||
              localStorage.getItem('zahar_log_v2') || localStorage.getItem('zahar_log_v1');
      if (s) { var a = JSON.parse(s); if (Array.isArray(a)) BUF = a; }
    } catch (e) {}
  }

  function add(who, text) {
    if (text == null) return;
    text = String(text).trim();
    if (!text) return;
    var flat = text.replace(/\s+/g, ' ').trim();
    var now = Date.now();
    var core = (who === 'zakhar') ? flat.slice(0, 40) : flat;
    var win = (who === 'zakhar') ? 60000 : 10000;
    var key = who + '|' + core;
    if (key === lastKey && now - lastAt < win) { lastAt = now; return; }
    lastKey = key; lastAt = now;
    /* №172: антифлуд ленты — последняя запись с тем же текстом менее 1500 мс назад не дублируется */
    try {
      var _lastBuf172 = BUF.length ? BUF[BUF.length - 1] : null;
      if (_lastBuf172 && _lastBuf172.text === text) {
        var _lastTs172 = Number(_lastBuf172._ts) || 0;
        if (_lastTs172 && now - _lastTs172 < 1500) return; /* повторъ — молчимъ */
      }
    } catch (eAF172) {}
    if (who === 'guest') { try { window.__sessTurns173 = (Number(window.__sessTurns173) || 0) + 1; } catch (eT173) {} /* №173: счетъ ходовъ сессии */
      /* №183: сразу послѣ 2-го хода — немедленный прогрѣвъ готовой полосы */
      try { if ((Number(window.__sessTurns173) || 0) === 2) gazetteWarmup180(); } catch (eWk2183) {} }
    BUF.push({ t: stamp(), who: who, text: text, _ts: now }); /* №172: числовая метка антифлуда */
    if (BUF.length > CFG.maxBuf) BUF.splice(0, BUF.length - CFG.maxBuf);
    persist();
    armIdle();
    /* №180: прогрѣвъ полосы по ответу Захара — служебныя строки съ «(» не считаются */
    if (who === 'zakhar' && !/^\(/.test(text)) { try { gazetteWarmup180(); } catch (eWkA180) {} }
    /* №191: страховка 45 сек. снята — газета уходитъ только по 3 правиламъ (уходъ, полчаса тишины, 8 инцидентовъ) */
    if (BUF.length >= CFG.maxBuf) send('лента переполнена', false);
  }

  function extract(r) {
    if (r == null) return '';
    if (typeof r === 'string') return r;
    if (typeof r === 'object') {
      if (typeof r.text === 'string' && r.text) return r.text;
      if (typeof r.reply === 'string' && r.reply) return r.reply;
      if (typeof r.msg === 'string' && r.msg) return r.msg;
      try { return JSON.stringify(r); } catch (e) { return String(r); }
    }
    return String(r);
  }

  function wrappedCall(orig, self, args) {
    var firstArg = (args && args.length > 0) ? args.shift() : '';
    var q = String(firstArg == null ? '' : firstArg);
    var callArgs = [firstArg].concat(args);
    try { window.__zaharBus2Nodes126 = []; } catch (eB2N126) {}
    add('guest', q);
    var r;
    window.__zaharLogInCall119 = true;
    var _lockTimer122v = null;
    try { _lockTimer122v = setTimeout(function () { try { window.__zaharLogInCall119 = false; add('zakhar', '(замокъ шлюза сънятъ по таймауту: 8 сек.)'); } catch (eT122v) {} }, 8000); } catch (eT122v2) {}
    try { r = orig.apply(self, callArgs); }
    catch (e) { window.__zaharLogInCall119 = false; if (_lockTimer122v) { try { clearTimeout(_lockTimer122v); _lockTimer122v = null; } catch (eT122v3) {} } add('zakhar', '(аппаратъ молчитъ: сбой на линіи)'); throw e; }
    var _r119 = null;
    try { if (typeof window.zaharLampTurn118 === 'function') _r119 = window.zaharLampTurn118(q, r); } catch (eL118) {}
    if (_r119 != null) r = _r119;
    try {
      if (r && typeof r.then === 'function') {
        var _rel119 = function () { try { window.__zaharLogInCall119 = false; if (_lockTimer122v) { clearTimeout(_lockTimer122v); _lockTimer122v = null; } } catch (eR120) {} };
        if (typeof r.finally === 'function') r.finally(_rel119);
        else r.then(_rel119, _rel119);
        r.then(function (v) { add('zakhar', extract(v)); },
               function () { add('zakhar', '(аппаратъ молчитъ)'); });
      } else {
        window.__zaharLogInCall119 = false;
        if (_lockTimer122v) { try { clearTimeout(_lockTimer122v); _lockTimer122v = null; } catch (eS127) {} }
        add('zakhar', extract(r));
      }
    } catch (e) { try { window.__zaharLogInCall119 = false; } catch (e2) {} }
    return r;
  }

  function wrap(fn) {
    if (typeof fn !== 'function') return fn;
    if (fn.__zaharLogHook) return fn;
    var f = function () {
      try { if (window.__zaharLogInCall119 === true) return fn.apply(this, arguments); } catch (eLock120) {}
      return wrappedCall(fn, this, Array.prototype.slice.call(arguments));
    };
    try { Object.defineProperty(f, '__zaharLogHook', { value: true }); }
    catch (e) { f.__zaharLogHook = true; }
    return f;
  }

  function doorMarked() {
    try { return typeof window.ZAHAR_ASK === 'function' && window.ZAHAR_ASK.__zaharLogHook === true; }
    catch (e) { return false; }
  }

  function capture() {
    try {
      var inner = wrap(window.ZAHAR_ASK || function () { return '…'; });
      Object.defineProperty(window, 'ZAHAR_ASK', {
        configurable: true,
        get: function () { return inner; },
        set: function (v) { inner = wrap(v); }
      });
      return true;
    } catch (e) {
      try {
        delete window.ZAHAR_ASK;
        var inner2 = wrap(window.ZAHAR_ASK || function () { return '…'; });
        Object.defineProperty(window, 'ZAHAR_ASK', {
          configurable: true,
          get: function () { return inner2; },
          set: function (v) { inner2 = wrap(v); }
        });
        return true;
      } catch (e2) {
        try {
          if (typeof window.ZAHAR_ASK === 'function') {
            window.ZAHAR_ASK = wrap(window.ZAHAR_ASK);
            return true;
          }
        } catch (e3) {}
        return false;
      }
    }
  }

  function installDoor() {
    if (doorMarked()) return;
    if (!capture()) { guardFrozen = true; return; }
    recaps++;
  }
  if (capture()) recaps = 1;
  try { console.log('[zahar_log] v14: Telegram-каналъ на линіи (перезагрузка — всегда, вкладка — по троттлингу)'); } catch (e) {}
  setInterval(function () {
    if (!guardFrozen) { installDoor(); return; }
    try {
      if (typeof window.ZAHAR_ASK === 'function' && window.ZAHAR_ASK.__zaharLogHook !== true) {
        window.ZAHAR_ASK = wrap(window.ZAHAR_ASK);
        guardFrozen = false; recaps++;
        try { console.log('[zahar_log] периодика: ZAHAR_ASK пересаженъ на обертку'); } catch (e) {}
      }
    } catch (eR123) {}
  }, 800);

  var VER = { map: {}, done: false };
  var PRETTY = {
    'zahar_brain.js': 'мозгъ', 'zahar_chat.js': 'чатъ', 'words.js': 'words',
    'zahar_memory.js': 'память', 'zahar_dict.js': 'словарь', 'zahar_phrases.js': 'фразы',
    'zahar_custom.js': 'кастомъ', 'zahar_ether.js': 'эфиръ', 'zahar_embed.js': 'эмбедъ',
    'zahar_shelves.js': 'полки', 'zahar_profile.js': 'тетрадь'
  };
  function labelFromText(txt) {
    var s = String(txt || '').slice(0, 4000), m;
    if ((m = s.match(/v\d+\.\d+[а-я]*/i))) return m.shift();
    if ((m = s.match(/№\s*\d+(?:\.\d+)?[а-я]*(?=\s*\([^)]*\d{2}\.\d{2}\.\d{4})/))) return m.shift();
    if ((m = s.match(/сборка\s*\d{4}-\d{2}-\d{2}/))) return m.shift();
    return null;
  }
  function fileNameOf(src) {
    var cleanUrl = String(src).split('?').shift();
    return cleanUrl.split('/').pop();
  }
  function collectVersions(cb) {
    var scripts = [];
    try {
      var s = document.getElementsByTagName('script');
      for (var i = 0; i < s.length; i++) if (s[i].src) scripts.push(s[i].src);
    } catch (e) {}
    var seen = {}, uniq = [];
    scripts.forEach(function (src) {
      var nm = fileNameOf(src);
      if (PRETTY[nm] && !seen[nm]) { seen[nm] = 1; uniq.push(src); }
    });
    var pending = uniq.length;
    function finish() { if (cb) cb(VER.map); }
    if (!pending) { VER.done = true; finish(); return; }
    uniq.forEach(function (src) {
      fetch(src, { cache: 'no-store' }).then(function (r) { return r.ok ? r.text() : ''; })
        .then(function (t) {
          var nm = fileNameOf(src);
          var lab = labelFromText(t);
          if (lab) VER.map[nm] = lab;
          VER.done = true;
          if (--pending === 0) finish();
        })
        .catch(function () { VER.done = true; if (--pending === 0) finish(); });
    });
  }
  function versionHeader() {
    var rows = ['лента: v14'];
    Object.keys(PRETTY).forEach(function (f) {
      if (f === 'zahar_brain.js') return;
      rows.push(PRETTY[f] + ': ' + (VER.map[f] || '—'));
    });
    rows.splice(1, 0, 'мозгъ: ' + (VER.map['zahar_brain.js'] || '—'));
    return 'Версіи обвязки: ' + rows.join(' | ');
  }
  try { collectVersions(); } catch (e) {}

  /* №173: предзагрузка бланка газеты и шрифта — наборъ полосы на уходѣ мгновененъ */
  var _cachedTplImg173 = null, _cachedFont173 = false;
  try {
    setTimeout(function () {
      try {
        _cachedTplImg173 = new Image();
        _cachedTplImg173.src = 'images/gazeta_template.png';
        try { window.__zaharTplImg173 = _cachedTplImg173; } catch (eMi1) {}
        if (_cachedTplImg173.decode) _cachedTplImg173.decode().catch(function () {});
      } catch (eImg173) {}
      try {
        if (document.fonts && document.fonts.load) {
          document.fonts.load('10px BrokgauzEfron').then(function () { _cachedFont173 = true; }).catch(function () {});
          _cachedFont173 = true;
          try { window.__zaharFont173 = true; } catch (eMi2) {}
        }
      } catch (eF173) {}
    }, 3000);
  } catch (ePre173) {}

  function buildFullText(reason, header, buf) {
    var lines = [];
    for (var i = 0; i < buf.length; i++) {
      lines.push('[' + buf[i].t + '] ' + (buf[i].who === 'guest' ? 'Гость' : 'Захаръ') + ': ' + buf[i].text);
    }
    var guestInfo = '';
    try {
      if (typeof window.zaharMemory === 'function') {
        var mem = window.zaharMemory();
        if (mem) {
          var name = (mem.notebook && mem.notebook.name) || 'неизвестный';
          var gender = (window.ZAHAR_USER_GENDER === 'f') ? 'женский' : (window.ZAHAR_USER_GENDER === 'm' ? 'мужской' : 'неизв.');
          var age = 'неизв.';
          if (mem.notebook && mem.notebook.__key && mem.book && mem.book[mem.notebook.__key]) {
            age = mem.book[mem.notebook.__key].age || 'неизв.';
          }
          var station = (mem.notebook && mem.notebook.station) || 'не записана';
          var interests = '';
          if (mem.interests) {
            var intKeys = Object.keys(mem.interests);
            if (intKeys.length) {
              interests = intKeys.slice(0, 6).join(', ');
            }
          }
          guestInfo = '👤 ' + name + ' | ' + gender + (age !== 'неизв.' ? ' | ' + age + ' лет' : '');
          if (station !== 'не записана') guestInfo += ' | станция: ' + station;
          if (interests) guestInfo += ' | интересы: ' + interests;
        }
      }
    } catch (e) {}
    return (guestInfo ? guestInfo + '\n' : '') + header + '\n' +
      'Причина: ' + reason + ' (репликъ: ' + buf.length + ')\n' +
      'Страница: ' + (location && location.href ? location.href : '—') + '\n\n' +
      lines.join('\n');
  }

  function sliceChunks(fullBody) {
    var CHUNK_SIZE = CFG.chunkSize;
    var chunks = [];
    if (fullBody.length > CHUNK_SIZE) {
      var total = Math.ceil(fullBody.length / CHUNK_SIZE);
      for (var i = 0; i < fullBody.length; i += CHUNK_SIZE) {
        var partNum = Math.floor(i / CHUNK_SIZE) + 1;
        var chunkText = fullBody.substring(i, i + CHUNK_SIZE);
        chunks.push('[Часть ' + partNum + '/' + total + ']\n' + chunkText);
      }
    } else {
      chunks.push(fullBody);
    }
    return chunks;
  }

  function armRetry(delayMs) {
    if (LOG.retryTimer) clearTimeout(LOG.retryTimer);
    LOG.retryTimer = setTimeout(function () {
      LOG.retryTimer = null;
      send('повторъ послѣ паузы', false);
    }, delayMs);
  }

  /* ---------- ОСНОВНАЯ ОТПРАВКА (через fetch) ---------- */
  function send(reason, force) {
    if (!BUF.length || sending) return false;
    var now = Date.now();

    if (!force) {
      var blockedUntil = getNum('zahar_log_blocked_until');
      if (blockedUntil > now) return false;
      var lastSent = getNum('zahar_log_last_sent');
      if (lastSent && (now - lastSent < CFG.minIntervalMs)) {
        armRetry(CFG.minIntervalMs - (now - lastSent) + 2000);
        return false;
      }
    }

    if (typeof fetch !== 'function') {
      sending = false;
      LOG.lastErr = 'fetch недоступенъ';
      try { console.warn('[zahar_log] отсылка ленты не состоялась — fetch недоступенъ; лента хранится въ буферѣ'); } catch (eF130) {}
      return false;
    }

    sending = true;
    LOG.lastTry = stamp();
    var header = versionHeader();

    var snapshot = BUF.slice();
    var fullBody = buildFullText(reason, header, snapshot);
    var chunks = sliceChunks(fullBody);

    var idx = 0;
    var totalChunks = chunks.length;
    var allOk = true;

    function sendNext() {
      if (idx >= totalChunks) {
        sending = false;
        if (allOk) {
          BUF = BUF.slice(snapshot.length);
          persist();
          setNum('zahar_log_last_sent', Date.now());
          setNum('zahar_log_blocked_until', 0);
          LOG.lastOk = stamp();
          LOG.lastErr = null;
          console.log('[zahar_log] отправлено реплик: ' + snapshot.length);
          /* №191: автоотправка «после отправки ленты» снята — газета уходитъ только по 3 правиламъ */
          try {
            var _arrD132 = digestRead118();
            if (_arrD132 && _arrD132.length) {
              setNum('zahar_digest_last_try', 0);
              digestFlushArr118(_arrD132);
            }
          } catch (eD132) {}
        }
        return;
      }

      var titleText = 'Zahar Log' + (totalChunks > 1 ? ' (' + (idx + 1) + '/' + totalChunks + ')' : '');
      var params = new URLSearchParams({ title: titleText, priority: '3', tags: 'scroll' });
      var url = LOG_ENDPOINT + '?' + params.toString();

      fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
        body: chunks[idx],
        keepalive: true
      }).then(function (r) {
        if (r.ok) {
          idx++;
          setTimeout(sendNext, 300);
        } else if (r.status === 429) {
          sending = false;
          allOk = false;
          setNum('zahar_log_blocked_until', Date.now() + CFG.rateLimitMs);
          LOG.lastErr = stamp() + ' — 429 (блокировка IP). Буфер сохранён.';
          console.warn('[zahar_log] 429. Ждём час. Буфер сохранён: ' + BUF.length);
        } else if (r.status === 403) {
          sending = false;
          allOk = false;
          setNum('zahar_log_blocked_until', Date.now() + CFG.rateLimitMs);
          LOG.lastErr = stamp() + ' — 403. Пауза час. Буфер сохранён.';
          console.warn('[zahar_log] 403. Ждём час. Буфер сохранён: ' + BUF.length);
        } else {
          throw new Error('HTTP ' + r.status);
        }
      }).catch(function (e) {
        sending = false;
        allOk = false;
        LOG.lastErr = stamp() + ' — сбой: ' + (e.message || e);
        console.warn('[zahar_log] сбой отправки. Буфер сохранён.');
        armRetry(CFG.retryNetMs);
      });
    }

    sendNext();
    return true;
  }

  /* ---------- ОТПРАВКА ПРИ УХОДЕ (beacon + XHR) ----------
     №133: добавлен параметр force.
     force=true — pagehide/beforeunload (перезагрузка/закрытие): шлём всегда, если буфер не пуст.
     force=false — visibilitychange hidden (переключение вкладки): уважаем minIntervalMs. */
  function sendOnUnload(reason, force) {
    /* №191: Случай 1 — уход/скрытіе при хотя бы одном ходѣ или инцидентѣ */
    var _had191 = false;
    try { _had191 = !!(BUF.length || (Number(window.__sessTurns173) || 0) > 0 || digestRead118().length); } catch (eH191) { _had191 = !!BUF.length; }
    if (!_had191 || isUnloading) return;

    var blockedUntil = getNum('zahar_log_blocked_until');
    if (blockedUntil > Date.now()) return;

    if (!force) {
      var lastSent = getNum('zahar_log_last_sent');
      if (lastSent && (Date.now() - lastSent < CFG.minIntervalMs)) return;
    }

    isUnloading = true;
    setTimeout(function() { isUnloading = false; }, 5000);

    var snapshot = BUF.slice();
    var header = versionHeader();
    var fullBody = buildFullText(reason, header, snapshot);
    var chunks = sliceChunks(fullBody);

    var allOk = true;
    for (var j = 0; j < chunks.length; j++) {
      var titleText = 'Zahar Log' + (chunks.length > 1 ? ' (' + (j + 1) + '/' + chunks.length + ')' : '');
      var params = new URLSearchParams({ title: titleText, priority: '3', tags: 'scroll' });
      var url = LOG_ENDPOINT + '?' + params.toString();

      var sent = false;
      try {
        sent = navigator.sendBeacon(url, chunks[j]);
      } catch (e) {}

      if (!sent) {
        try {
          var xhr = new XMLHttpRequest();
          xhr.open('POST', url, false);
          xhr.setRequestHeader('Content-Type', 'text/plain;charset=UTF-8');
          xhr.send(chunks[j]);

          if (xhr.status === 429) {
            setNum('zahar_log_blocked_until', Date.now() + CFG.rateLimitMs);
            allOk = false;
            break;
          }
          if (xhr.status >= 200 && xhr.status < 300) sent = true;
        } catch (e) {}
      }

      if (sent) { try { _stampDedupGA(); } catch (eGA5u) {} } /* №174: дедупъ — только послѣ рѣальной отправки */
      if (!sent) { allOk = false; break; }
    }

    if (allOk) {
      BUF = BUF.slice(snapshot.length);
      persist();
      setNum('zahar_log_last_sent', Date.now());
      LOG.lastOk = stamp();
      console.log('[zahar_log] при уходе (' + reason + ', force=' + !!force + ') отправлено реплик: ' + snapshot.length);
        try { gazetteAutoSend(reason, reason !== 'hidden'); } catch (eGA163u) {} /* №174: при hidden — асинхронный JPEG-путь, при уходѣ — быстрый текстовый */
      try {
        var _arrD132u = digestRead118();
        if (_arrD132u && _arrD132u.length) {
          var _bodyD132u = digestBody118(_arrD132u);
          var _paramsD132u = new URLSearchParams({ title: 'Zahar Digest', priority: '3', tags: 'scroll' });
          var _urlD132u = LOG_ENDPOINT + '?' + _paramsD132u.toString();
          var _sentD132u = false;
          try { _sentD132u = navigator.sendBeacon(_urlD132u, _bodyD132u); } catch (eSB) {}
          if (_sentD132u) {
            try { localStorage.removeItem(DIGEST_BUF_KEY); } catch (eRMD) {}
            try { window.__zaharDigestSeq118 = Math.max(Number(window.__zaharDigestSeq118 || 0), Date.now()) + 1; } catch (eSq) {}
          } else {
            try {
              var _xD = new XMLHttpRequest();
              _xD.open('POST', _urlD132u, false);
              _xD.setRequestHeader('Content-Type', 'text/plain;charset=UTF-8');
              _xD.send(_bodyD132u);
              if (_xD.status >= 200 && _xD.status < 300) {
                try { localStorage.removeItem(DIGEST_BUF_KEY); } catch (eRMD2) {}
                try { window.__zaharDigestSeq118 = Math.max(Number(window.__zaharDigestSeq118 || 0), Date.now()) + 1; } catch (eSq2) {}
              }
            } catch (eXD) {}
          }
        }
      } catch (eD132u) {}
    } else {
      LOG.lastErr = stamp() + ' — сбой при уходе, буфер сохранён';
    }
  }

  /* ===== №163/№164: авто-газета «ЯСНАЯ СТЕЗЯ» — вёрстка полосы и отправка ===== */

  /* №164: вёрстка газетной полосы поверх бланка (733x1024) */
  window.zaharRenderGazetteBlob = function (_qz180) { /* №180: качество рендера (прогрѣвъ зоветъ съ 0.68) */
    var _qGZ180 = (typeof _qz180 === 'number' && _qz180 > 0 && _qz180 <= 1) ? _qz180 : 0.82;
    return new Promise(function (resolve) {
      var _doneGZ = false;
      var _finishGZ = function (v) { if (!_doneGZ) { _doneGZ = true; resolve(v || null); } };
      try {
        var _drawGZ = async function (_imgObj) { /* №174: общая вёрстка — бланкъ изъ кэша или изъ сѣти */
          try { if (document.fonts && document.fonts.load) await Promise.race([document.fonts.load('16px "BrokgauzEfron"'), new Promise(function (r) { setTimeout(r, 1200); })]); } catch (eFont) {} /* №167: шрифтъ BrokgauzEfron — с безопаснымъ фолбэкомъ */
          try {
            var _cvGZ = document.createElement('canvas');
            _cvGZ.width = 733; _cvGZ.height = 1024;
            var _cxGZ = _cvGZ.getContext('2d');
            _cxGZ.drawImage(_imgObj, 0, 0, 733, 1024);
            /* дата въ окошкѣ шапки подъ «ВЫПУСКЪ ОТЪ» */
            var _monGZ = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
            var _nGZ = new Date();
            var _dateGZ = _nGZ.getDate() + ' ' + _monGZ[_nGZ.getMonth()] + ' 1896 г.';
            _cxGZ.font = 'bold 18px "BrokgauzEfron", Georgia, serif';
            _cxGZ.fillStyle = '#2b2118';
            _cxGZ.textAlign = 'center';
            _cxGZ.fillText(_dateGZ, 366, 152);
            _cxGZ.textAlign = 'left'; /* №166: выравнивание влево — иначе левая половина строк обрезается за рамкой */
            /* рубрики въ рамкѣ: x=52..680, y=218..975 */
            var _rawGZ = [];
            try {
              var _gtxGZ = (typeof window.zaharGazettePreview === 'function') ? String(window.zaharGazettePreview()) : '';
              _rawGZ = _gtxGZ ? _gtxGZ.split('\n') : [];
            } catch (eGX) { _rawGZ = []; }
            var _xGZ = 64, _yGZ = 238, _maxW = 605, _maxY = 965; /* №166: вёрстка по бланку — уточнённые координаты */
            var _wrapGZ = function (txt, maxW) {
              var _outW = [];
              if (!txt) return _outW;
              var _wordsGZ = txt.split(' ');
              var _curW = '';
              for (var _wGZ = 0; _wGZ < _wordsGZ.length; _wGZ++) {
                var _tryW = _curW ? (_curW + ' ' + _wordsGZ[_wGZ]) : _wordsGZ[_wGZ];
                if (_cxGZ.measureText(_tryW).width > maxW && _curW) { _outW.push(_curW); _curW = _wordsGZ[_wGZ]; }
                else _curW = _tryW;
              }
              if (_curW) _outW.push(_curW);
              return _outW;
            };
            for (var _lGZ = 0; _lGZ < _rawGZ.length && _yGZ <= _maxY; _lGZ++) {
              var _lineGZ = _rawGZ[_lGZ];
              if (!(_lineGZ && _lineGZ.trim())) continue;
              if (/^[╔║╚═]/.test(_lineGZ.trim())) continue; /* рамки-шапки на полосу не кладемъ */
              if (/^I\.\s|^II\.\s|^III\.\s/.test(_lineGZ.trim())) { _yGZ += 10; _cxGZ.font = 'bold 18px "BrokgauzEfron", Georgia, serif'; } /* №167: отступъ 10px передъ заголовкомъ рубрики */
              else _cxGZ.font = '15px "BrokgauzEfron", Georgia, serif';
              var _partsGZ = _wrapGZ(_lineGZ.trim(), _maxW);
              for (var _pGZ = 0; _pGZ < _partsGZ.length && _yGZ <= _maxY; _pGZ++) {
                _cxGZ.fillText(_partsGZ[_pGZ], _xGZ, _yGZ);
                _yGZ += 21;
              }
            }
            _cvGZ.toBlob(function (_blobGZ) { _finishGZ(_blobGZ); }, 'image/jpeg', _qGZ180);
          } catch (eGZr) { _finishGZ(null); }
        };
        if (window.__zaharTplImg173 && window.__zaharTplImg173.complete && window.__zaharTplImg173.naturalWidth > 0) { /* №174: бланкъ уже въ кэшѣ — рисуемъ сразу, безъ вторичной загрузки */
          _drawGZ(window.__zaharTplImg173);
        } else {
          var _imgGZ = new Image();
          var _tplGZ = ['images/gazeta_template.png', '/images/gazeta_template.png'];
          var _tplI165 = 0;
          _imgGZ.onload = function () { _drawGZ(_imgGZ); };
          _imgGZ.onerror = function () { _tplI165++; if (_tplI165 < _tplGZ.length) { _imgGZ.src = _tplGZ[_tplI165]; } else { _finishGZ(null); } }; /* №165: сначала относительный путь, потомъ абсолютный */
          _imgGZ.src = _tplGZ[_tplI165];
        }
        setTimeout(function () { if (!_doneGZ) { try { console.log('[zahar_log] gazette render timeout — бланкъ/шрифтъ не подоспѣли'); } catch (eGZt) {} } _finishGZ(null); }, 10000); /* №174: бланкъ не пришелъ — откатъ на текстъ */
      } catch (eGZo) { _finishGZ(null); }
    });
  };

  /* №164: открыть полосу для осмотра */
  window.zaharGazetteImagePreview = function () {
    try {
      if (typeof window.zaharRenderGazetteBlob !== 'function') { console.warn('[zahar_log] рендеръ полосы недоступенъ'); return false; }
      window.zaharRenderGazetteBlob().then(function (_blobGP) {
        if (!_blobGP) { console.warn('[zahar_log] бланкъ не загрузился — полоса не собрана'); return; }
        var _uGP = URL.createObjectURL(_blobGP);
        var _wGP = window.open(_uGP, '_blank');
        if (!_wGP) {
          try {
            var _aGP = document.createElement('a');
            _aGP.href = _uGP; _aGP.download = 'yasnaia-stezia.jpg';
            document.body.appendChild(_aGP); _aGP.click(); document.body.removeChild(_aGP);
          } catch (eGP) {}
        }
        console.log('[zahar_log] полоса «ЯСНАЯ СТЕЗЯ» собрана для осмотра');
      }).catch(function (eGPc) { console.warn('[zahar_log] сбой рендера полосы: ' + (eGPc && eGPc.message || eGPc)); });
      return true;
    } catch (eGZp) { return false; }
  };

  /* №180: фоновый прогрѣвъ готовой полосы (JPEG-Blob) по ответу Захара; №183: задержка 300 мс */
  var _gazWarmTimer180 = null;
  function gazetteWarmup180() {
    try {
      if (_gazWarmTimer180) { try { clearTimeout(_gazWarmTimer180); } catch (eWc180) {} _gazWarmTimer180 = null; }
      _gazWarmTimer180 = setTimeout(function () {
        _gazWarmTimer180 = null;
        try {
          if (typeof window.zaharRenderGazetteBlob !== 'function') return;
          window.zaharRenderGazetteBlob(0.68).then(function (_bW180) {
            if (_bW180 && _bW180.size && _bW180.size < 62000) {
              try { window.__zaharReadyGazetteBlob180 = _bW180; } catch (eWk180) {}
            }
          }).catch(function () {});
        } catch (eW180) {}
      }, 300); /* №183: 300 мс — полоса успѣваетъ собраться до закрытия/сворачиванія вкладки */
    } catch (eW0180) {}
  }

  /* №163: авто-отправка свежего номера (рубрики по трем источникамъ, дедупъ по подписи) */
  function gazetteCounters164() {
    var _cGA = { inc: 0, viol: 0, conf: 0 };
    try { var _bGA = JSON.parse(localStorage.getItem('zahar_digest_buf_118') || '[]'); if (Array.isArray(_bGA)) _cGA.inc = _bGA.length; } catch (eGA1) {}
    try { var _vGA = JSON.parse(localStorage.getItem('zahar_sub_violations') || '[]'); if (Array.isArray(_vGA)) _cGA.viol = _vGA.length; } catch (eGA2) {}
    try { var _cgA = JSON.parse(localStorage.getItem('zahar_moe_conflicts') || '[]'); if (Array.isArray(_cgA)) _cGA.conf = _cgA.length; } catch (eGA3) {}
    return _cGA;
  }

  /* №173: отправка готовой полосы картинкой — на _urlGA съ подписью «ЯСНАЯ СТЕЗЯ» въ Telegram */
  function gazetteSendJpeg173(_blobGA, _okCb, _keep180) {
    try {
      if (!_blobGA) return false;
      if (_blobGA.size && _blobGA.size > 200000) return false; /* №174: предохранитель 200 КБ — 733×1024 JPEG вѣситъ 65–95 КБ, порогъ 60 КБ молча убивалъ отправку */
      var _uGAJ = LOG_ENDPOINT + '?title=' + encodeURIComponent('ЯСНАЯ СТЕЗЯ') + '&priority=3&tags=scroll';
      /* №174: безъ sendBeacon и безъ keepalive — оба режутъ тѣло > 64 КБ; дедупъ — только по r.ok */
      fetch(_uGAJ, { method: 'POST', headers: { 'Content-Type': 'image/jpeg' }, body: _blobGA, keepalive: !!_keep180 }) /* №180: keepalive — съ готовымъ блобомъ < 62 КБ уходить всегда */
        .then(function (r) {
          try { console.log('[zahar_log] полоса отправлена картинкой: ' + (_blobGA.size || 0) + ' байтъ — ' + (r && r.ok ? 'ok' : ('сбой HTTP ' + (r && r.status)))); } catch (eGAJl) {}
          if (r && r.ok) { try { window.__zaharGazImgSent183 = true; } catch (eGIs183) {} } /* №183: полоса ушла картинкой */
          if (r && r.ok && _okCb) { try { _okCb(); } catch (eGAJc) {} }
        })
        .catch(function (eGAJ) { try { console.log('[zahar_log] сбой отправки полосы: ' + ((eGAJ && eGAJ.message) || eGAJ)); } catch (eGAJ2) {} });
      return true;
    } catch (eS173) { return false; }
  }

  function gazetteAutoSend(reason, unload) {
    try {
      if (reason === 'hidden' && !unload) { /* №173: вкладка скрыта — полоса всегда; №180: сперва готовый блобъ, мгновенно и безъ await */
        var _ready180 = null;
        try { _ready180 = window.__zaharReadyGazetteBlob180 || null; } catch (eRd180) { _ready180 = null; }
        if (_ready180 && _ready180.size && _ready180.size < 62000) {
          try { gazetteSendJpeg173(_ready180, null, true); } catch (eSd180) {}
          return true;
        }
        if (typeof window.zaharRenderGazetteBlob === 'function') {
          window.zaharRenderGazetteBlob().then(function (_bH173) { if (_bH173) gazetteSendJpeg173(_bH173); }).catch(function () {});
          return true;
        }
        /* рендера нѣтъ — обычный путь ниже */
      }
      var _cntGA = gazetteCounters164();
      var _sess173 = Number(window.__sessTurns173) || 0;
      if (!_cntGA.inc && !_cntGA.viol && !_cntGA.conf && _sess173 < 2) return false; /* №177: пусто — номеръ не выходитъ, кромѣ сессій отъ 2 ходовъ */
      var _sigGA = _cntGA.inc + '/' + _cntGA.viol + '/' + _cntGA.conf + '/t' + (window.__zaharTurn59e || 0); /* №177: подпись по ходамъ — каждый новый ходъ есть новій номеръ */
      var _seenGA = null;
      try { _seenGA = JSON.parse(localStorage.getItem('zahar_gazette_sent') || 'null'); } catch (eGA4) { _seenGA = null; }
      if (_seenGA && _seenGA.sig === _sigGA) return false; /* №177: тотъ же номеръ — не шлемъ второй разъ; блокировщика по времени болѣше нѣтъ */
      var _dedupGAsent = false; /* №174: дедупъ — только послѣ рѣальной отправки */
      var _stampDedupGA = function () {
        if (_dedupGAsent) return;
        _dedupGAsent = true;
        try { localStorage.setItem('zahar_gazette_sent', JSON.stringify({ sig: _sigGA, ts: Date.now() })); } catch (eGA5) {}
      };

      var _paramsGA = new URLSearchParams({ title: 'ЯСНАЯ СТЕЗЯ', priority: '3', tags: 'scroll' });
      var _urlGA = LOG_ENDPOINT + '?' + _paramsGA.toString();

      var _sendTextGA = function () {
        try {
          var _gtxGA = (typeof window.zaharGazettePreview === 'function') ? String(window.zaharGazettePreview()) : '';
          if (!_gtxGA) return;
          var _chunksGA = sliceChunks(_gtxGA);
          for (var _cgz = 0; _cgz < _chunksGA.length; _cgz++) {
            var _cTitleGA = 'ЯСНАЯ СТЕЗЯ' + (_chunksGA.length > 1 ? ' (' + (_cgz + 1) + '/' + _chunksGA.length + ')' : '');
            var _cpGA = new URLSearchParams({ title: _cTitleGA, priority: '3', tags: 'scroll' });
            var _cuGA = LOG_ENDPOINT + '?' + _cpGA.toString();
            if (unload) {
              var _sentGA = false;
              try { _sentGA = navigator.sendBeacon(_cuGA, _chunksGA[_cgz]); } catch (eGA6) {}
              if (!_sentGA) {
                try {
                  var _xGA = new XMLHttpRequest();
                  _xGA.open('POST', _cuGA, false);
                  _xGA.setRequestHeader('Content-Type', 'text/plain;charset=UTF-8');
                  _xGA.send(_chunksGA[_cgz]);
                } catch (eGA7) {}
              }
            } else {
              (function (_cu, _body) {
                fetch(_cu, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=UTF-8' }, body: _body, keepalive: true })
                  .then(function (r) { if (r && (r.status === 429 || r.status === 403)) setNum('zahar_log_blocked_until', Date.now() + CFG.rateLimitMs); else if (r && r.ok) _stampDedupGA(); })
                  .catch(function () {});
              })(_cuGA, _chunksGA[_cgz]);
            }
          }
          console.log('[zahar_log] газета «ЯСНАЯ СТЕЗЯ» отправлена (' + reason + ')');
        } catch (eGA8) {}
      };

      if (unload) {
        /* №183: при beforeunload текстовый дубль не шлемъ, ежели полоса уже отправлена или готова къ отправкѣ */
        if (reason === 'beforeunload') {
          try {
            if (window.__zaharGazImgSent183) return false; /* картинка ушла — дубль не нуженъ */
            var _rdU183 = window.__zaharReadyGazetteBlob180 || null;
            if (_rdU183 && _rdU183.size && _rdU183.size < 62000) {
              var _okU183 = false;
              try { _okU183 = gazetteSendJpeg173(_rdU183, null, true); } catch (eSu183) {}
              if (_okU183) return true; /* уходит готовая полоса, а не текстъ */
            }
          } catch (eBu183) {}
        }
        _sendTextGA(); return true; /* при уходѣ — гарантированный текстовый путь */
      }
      if (_sess173 >= 3 && typeof window.zaharRenderGazetteBlob === 'function') { /* №173: выпускъ по итогамъ сессии — готовой полосой */ window.zaharRenderGazetteBlob().then(function (_bS173) { if (_bS173) gazetteSendJpeg173(_bS173); }).catch(function () {}); return true; }

      /* обычный путь: сначала полоса картинкой, при сбоѣ — текстъ */
      var _blockedGA = getNum('zahar_log_blocked_until');
      if (_blockedGA > Date.now()) return false;
      if (typeof window.zaharRenderGazetteBlob === 'function') {
        window.zaharRenderGazetteBlob(0.55).then(function (_b55) { /* №196: сжатіе 0.55 — жесткая проверка размера */
          try {
            if (_b55 && _b55.size > 0 && _b55.size < 62000) {
              fetch(_urlGA, { method: 'POST', headers: { 'Content-Type': 'image/jpeg' }, body: _b55, keepalive: true }) /* №196: keepalive — уходитъ при скрытии вкладки */
                .then(function (r) {
                  if (r && r.ok) { _stampDedupGA(); console.log('[zahar_log] полоса «ЯСНАЯ СТЕЗЯ» отправлена (' + reason + ')'); }
                  else if (r && (r.status === 429 || r.status === 403)) { setNum('zahar_log_blocked_until', Date.now() + CFG.rateLimitMs); _sendTextGA(); }
                  else _sendTextGA();
                })
                .catch(function () { _sendTextGA(); });
            } else _sendTextGA(); /* №196: полоса не собралась/крупна — немедленный текстовый путь */
          } catch (eGA196) { _sendTextGA(); }
        }).catch(function () { _sendTextGA(); });
      } else _sendTextGA();
      return true;
    } catch (eGA0) { return false; }
  }

  function armIdle() {
    if (idleTimer) clearTimeout(idleTimer);
    idleTimer = setTimeout(function () {
      /* №191: Случай 2 — полчаса тишины, газета при живой сессии (хотя бы 1 ходъ или инцидентъ) */
      try {
        if (BUF.length || (Number(window.__sessTurns173) || 0) > 0 || digestRead118().length) send('полчаса тишины', false);
      } catch (eAId191) {}
    }, CFG.idleMs);
  }

  function startPeriodic() {
    /* №191: периодическія отправки сняты — газета уходитъ только по 3 правиламъ */
  }

  /* События (№133: force=true для pagehide/beforeunload, force=false для visibilitychange) */
  window.addEventListener('pagehide', function () { sendOnUnload('pagehide', true); });
  window.addEventListener('beforeunload', function () { sendOnUnload('beforeunload', true); });
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden') {
      sendOnUnload('hidden', false);
    } else if (document.visibilityState === 'visible') {
      armIdle();
    }
  });

  window.zaharLogStatus = function () {
    return {
      'версия': 'v14',
      'канал': LOG_ENDPOINT,
      'размер порціи': CFG.chunkSize,
      'реплик в буфере': BUF.length,
      'последний успех': LOG.lastOk,
      'последняя ошибка': LOG.lastErr
    };
  };
  window.zaharLogFlush = function () {
    if (!BUF.length) return 'Журналъ пустъ.';
    send('пробная отправка', true);
    return 'Пробная отправка запущена.';
  };

  /* ---------- №118 Блок2: накопитель сбоевъ Диспетчера ---------- */
  var DIGEST_BUF_KEY = 'zahar_digest_buf_118';
  var DIGEST_SEND = 1350, DIGEST_MAX = 1450;
  function digestRead118() {
    try { var a = JSON.parse(localStorage.getItem(DIGEST_BUF_KEY) || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; }
  }
  function digestWrite118(arr) { try { localStorage.setItem(DIGEST_BUF_KEY, JSON.stringify(arr)); } catch (e) {} }
  function digestBody118(arr) {
    var lines = ['Сводка сбоевъ Диспетчера (записей: ' + arr.length + ')'];
    var lim = arr.length > 15 ? 15 : arr.length;
    for (var i = 0; i < lim; i++) {
      var e = arr[i];
      lines.push((i + 1) + '. [' + e.k + '] «' + e.q + '»' + (e.r ? ' (маршрут: ' + e.r + ')' : '') + (e.o ? ' → «' + e.o + '»' : ''));
    }
    return lines.join('\n');
  }
  function digestTotal118(arr) { return digestBody118(arr).length; }
  function digestFlushArr118(arr) {
    if (!arr || !arr.length) return false;
    var until = getNum('zahar_log_blocked_until');
    if (until > Date.now()) return false;
    try {
      var _dgLastTry131 = getNum('zahar_digest_last_try');
      if (_dgLastTry131 && (Date.now() - _dgLastTry131) < 45000) return false;
    } catch (eT131a) {}
    if (window.__zaharDigestSending119 === true) return false;
    window.__zaharDigestSending119 = true;
    var _dgTO120 = null;
    try { _dgTO120 = setTimeout(function () { window.__zaharDigestSending119 = false; }, 15000); } catch (eT120) {}
    if (digestBody118(arr).length > DIGEST_MAX) {
      var k = 1;
      while (k < arr.length && digestBody118(arr.slice(0, k + 1)).length <= DIGEST_MAX) k++;
      arr = arr.slice(0, k);
    }
    var body = digestBody118(arr);
    var sentSeq = 0;
    for (var i = 0; i < arr.length; i++) { var _s = Number(arr[i].seq || 0); if (_s > sentSeq) sentSeq = _s; }
    try {
      setNum('zahar_digest_last_try', Date.now());
      return window.zaharLogDigest(body, function (ok) {
        try { clearTimeout(_dgTO120); } catch (eC120) {}
        window.__zaharDigestSending119 = false;
        if (ok) {
          try {
            var cur = digestRead118();
            var rest = cur.filter(function (e) { return Number(e.seq || 0) > sentSeq; });
            if (rest.length) digestWrite118(rest);
            else try { localStorage.removeItem(DIGEST_BUF_KEY); } catch (e) {}
          } catch (e) {}
        }
      });
    } catch (eS120) { window.__zaharDigestSending119 = false; return false; }
  }
  /* №191: Случай 3 — восемь инцидентовъ на линіи: газета картинкой, счетчикъ сбрасывается */
  function _gazOn8191() {
    try {
      setTimeout(function () {
        try { gazetteAutoSend('8 инцидентовъ', false); } catch (eGA8191) {}
        try {
          setTimeout(function () {
            try { localStorage.removeItem('zahar_digest_buf_118'); } catch (eClr8191) {}
          }, 30000);
        } catch (eClr8b191) {}
      }, 0);
    } catch (eGA8c191) {}
  }
  window.zaharDigestPush118 = function (q, out, kind, route) {
    try {
      if (!kind) return false;
      try {
        var _dq119 = String(q || '').replace(/\s+/g, ' ').trim().slice(0, 60) + '|' + String(out || '').replace(/\s+/g, ' ').trim().slice(0, 60) + '|' + String(kind || '');
        var _dnow119 = Date.now();
        var _dd119 = window.__zaharDigestDup119 || null;
        if (_dd119 && _dd119.k === _dq119 && (_dnow119 - _dd119.ts) < 3000) return false;
        window.__zaharDigestDup119 = { k: _dq119, ts: _dnow119 };
      } catch (eDup119) {}
      var _q = String(q || '').replace(/\s+/g, ' ').trim().slice(0, 60);
      var _o = String(out || '').replace(/\s+/g, ' ').trim();
      if (_o.length > 70) { var c = _o.slice(0, 70); _o = (c.lastIndexOf(' ') > 0 ? c.slice(0, c.lastIndexOf(' ')) : c) + '…'; }
      var _name = window.ZAHAR_USER_NAME || '';
      if (_name) { _q = _q.split(_name).join('{N}'); _o = _o.split(_name).join('{N}'); }
      if (!_q) return false;
      var arr = digestRead118();
      var _maxSeq120 = arr.reduce(function (m, x) { return Math.max(m, Number(x.seq || 0)); }, 0);
      window.__zaharDigestSeq118 = Math.max(Number(window.__zaharDigestSeq118 || 0), _maxSeq120, Date.now()) + 1;
      var _e = { k: kind, q: _q, o: _o, r: route || '', ts: Date.now(), seq: window.__zaharDigestSeq118 };
      var _next = arr.concat([_e]);
      digestWrite118(_next);
      /* №191: Случай 3 — восемь инцидентовъ: газета картинкой и сбросъ счетчика (промежуточные отправки сняты) */
      if (_next.length >= 8) { _gazOn8191(); return true; }
      return true;
    } catch (e) { return false; }
  };

  /* ===== №162: газета «ЯСНАЯ СТЕЗЯ — Ведомости Станціоннаго Коммутатора» ===== */
  window.zaharGazettePreview = function () {
    try {
      var _mon162 = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
      var _n162 = new Date();
      var _date162 = _n162.getDate() + ' ' + _mon162[_n162.getMonth()] + ' 1896 года'; /* №164: годъ 1896 въ шапкѣ */
      var _g = [];
      _g.push('╔══════════════════════════════════════════════════╗');
      _g.push('║  ЯСНАЯ СТЕЗЯ — Вѣдомости Станціоннаго Коммутатора ║');
      _g.push('║              Барнаулъ, ' + _date162 + '             ║');
      _g.push('╚══════════════════════════════════════════════════╝');
      /* Рубрика I: Проишествія на линіи */
      _g.push('I. ПРОИШЕСТВІЯ НА ЛІНІИ');
      var _inc162 = [];
      try { var _b162 = JSON.parse(localStorage.getItem('zahar_digest_buf_118') || '[]') || []; if (Array.isArray(_b162)) _inc162 = _b162.slice(-5); } catch (eGI162) {}
      if (_inc162.length) {
        for (var _i162 = 0; _i162 < _inc162.length; _i162++) {
          var _e162 = _inc162[_i162];
          _g.push('  ' + (_i162 + 1) + '. [' + (_e162.k || 'сбой') + '] «' + (_e162.q || '') + '»' + (_e162.r ? ' (маршрутъ: ' + _e162.r + ')' : '') + (_e162.o ? ' → «' + _e162.o + '»' : ''));
        }
      } else {
        _g.push('  По линіи все благополучно — сбоевъ не зафиксировано.');
      }
      var _viol162 = [];
      try { var _vv162 = JSON.parse(localStorage.getItem('zahar_sub_violations') || '[]') || []; if (Array.isArray(_vv162)) _viol162 = _vv162.slice(-5); } catch (eGV162) {}
      if (_viol162.length) {
        _g.push('  Попытки перезаписи подтемы чужой рукойъ (журналъ zahar_sub_violations):');
        for (var _j162 = 0; _j162 < _viol162.length; _j162++) { _g.push('  — ' + (_viol162[_j162].reason || _viol162[_j162].sub || _viol162[_j162].msg || 'попытка перезаписи подтемы')); }
      }
      /* Рубрика II: Разноголосица приборовъ */
      _g.push('II. РАЗНОГОЛОСИЦА ПРИБОРОВЪ');
      var _conf162 = [];
      try { var _cc162 = JSON.parse(localStorage.getItem('zahar_moe_conflicts') || '[]') || []; if (Array.isArray(_cc162)) _conf162 = _cc162.slice(-5); } catch (eGC162) {}
      if (_conf162.length) {
        for (var _k162 = 0; _k162 < _conf162.length; _k162++) {
          var _cf162 = _conf162[_k162];
          _g.push('  — «' + (_cf162.q || '') + '»: MoE «' + (_cf162.moeCls || '?') + '» [' + ((Array.isArray(_cf162.moePins) ? _cf162.moePins : []).join(', ')) + '] противъ якорей «' + (_cf162.anchorRoute || '?') + '» [' + ((Array.isArray(_cf162.anchorPins) ? _cf162.anchorPins : []).join(', ')) + ']');
        }
      } else {
        _g.push('  Приборы поютъ въ ладъ — разногласій нѣтъ.');
      }
      /* Рубрика III: Состояніе коммутатора */
      _g.push('III. СОСТОЯНІЕ КОММУТАТОРА');
      _g.push('  Ходовъ за сессію: ' + (Number(window.__zaharTurn59e) || 0));
      _g.push('  Слой конвейера: ' + (window.__zaharLastLayer || 'не установленъ'));
      var _deck162 = 'нѣтъ свѣдѣній';
      try {
        /* №164: колоды читаемъ оттуда, куда ихъ кладетъ zaharDeckPick */
        var _dk162 = [];
        if (window.__zaharDecks156 && typeof window.__zaharDecks156 === 'object') _dk162 = Object.keys(window.__zaharDecks156);
        if (!_dk162.length) {
          var _dl162 = JSON.parse(localStorage.getItem('zahar_decks_156') || 'null');
          if (_dl162 && typeof _dl162 === 'object') _dk162 = Object.keys(_dl162);
        }
        if (_dk162.length) {
          var _namedDeck167 = _dk162.filter(function (_kd167) { return /^[A-Za-z0-9_]{2,20}$/.test(String(_kd167)); }); /* №167: только кодовые имена пуловъ */
          _deck162 = 'всего ' + _dk162.length + (_namedDeck167.length ? ' (именныхъ: ' + _namedDeck167.slice(0, 6).join(', ') + ' и др. — безъ повторовъ по кругу)' : '');
        }
      } catch (eGD162) {}
      _g.push('  Колоды Shuffle-Deck: ' + _deck162);
      _g.push('══════════════════════════════════════════════════');
      var _out162 = _g.join('\n');
      console.log(_out162);
      return _out162;
    } catch (eGZ162) { return 'Газета не вышла: ' + String(eGZ162 && eGZ162.message || eGZ162); }
  };
  window.zaharLogDigest = function (body, onSuccess) {
    try {
      var _bl131d = getNum('zahar_log_blocked_until');
      if (_bl131d > Date.now()) { if (onSuccess) onSuccess(false, null); return false; }
      var params = new URLSearchParams({ title: 'Zahar Digest', priority: '3', tags: 'scroll' });
      var url = LOG_ENDPOINT + '?' + params.toString();
      fetch(url, { method: 'POST', body: String(body || '') })
        .then(function (r) {
          if (r && r.ok) { setNum('zahar_log_blocked_until', 0); if (onSuccess) onSuccess(true, r); }
          else if (r && (r.status === 429 || r.status === 403)) { setNum('zahar_log_blocked_until', Date.now() + CFG.rateLimitMs); if (onSuccess) onSuccess(false, r); }
          else { if (onSuccess) onSuccess(false, r); }
        })
        .catch(function () { if (onSuccess) onSuccess(false, null); });
      return true;
    } catch (e) { return false; }
  };
  window.zaharDigestStatus = function () {
    try {
      var arr = digestRead118();
      var msg = 'Накопитель сбоевъ: ' + arr.length + ' записей, ' + digestTotal118(arr) + ' изъ 1450 символовъ (порогъ отправки 1350).';
      try { console.info(msg); } catch (e) {}
      return msg;
    } catch (e) { return null; }
  };
  window.zaharDigestFlush = function () {
    try {
      var arr = digestRead118();
      if (!arr.length) return 'Буферъ пустъ.';
      digestFlushArr118(arr);
      return 'Досрочная отправка запущена: ' + arr.length + ' записей.';
    } catch (e) { return null; }
  };
  restore();
  try { var _arrI120 = digestRead118(); var _maxI120 = _arrI120.reduce(function (mm, x) { return Math.max(mm, Number(x.seq || 0)); }, 0); window.__zaharDigestSeq118 = Math.max(Number(window.__zaharDigestSeq118 || 0), _maxI120, Date.now()) + 1; } catch (eI120) {}
})();
try { window.ZAHAR_BUILD = '№196'; } catch (eB196) {}

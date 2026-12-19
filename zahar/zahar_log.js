/* === №131 (19.12.2026): топикъ zahar_barnaul_1896_v2 (выходъ изъ-подъ блокировки старого); блокировка 403 въ send() и въ zaharLogDigest съ проверкой до fetch (пауза 1 часъ); троттлингъ разбора сбоевъ 45 сек. (zahar_digest_last_try). === */
/* === №130-3 эт.2 (19.12.2026): заголовки ленты и разбора — латиницей («Zahar Log», «Zahar Digest») — ntfy.sh не возвращаетъ 403. === */
/* === №130-3 (19.12.2026): стражъ fetch въ send() съ отпиской и снятіемъ sending; заголовки ленты — латиницей (эт.2); статусы v12.0 → v12.1 (console, versionHeader, zaharLogStatus). === */
/* ============================================================
   zahar_log.js v12.1 — СБОРКА №127 (Блокъ 1: таймаутъ замка 8 сек.,
   снятіе замка сразу послѣ Лампы въ синхронной веткѣ)
   ============================================================ */
/* ============================================================
   zahar_log.js v12.1 — СТАБИЛЬНАЯ ВЕРСІЯ
   - Буфер не теряется при ошибках
   - Защита от шторма событий
   - XHR + Beacon для мобильных
   ============================================================ */
(function () {
  if (window.__zaharLogLoaded) return;
  window.__zaharLogLoaded = true;

  var CFG = {
    idleMs: 60 * 60 * 1000,        // Отправка через час тишины
    minIntervalMs: 60 * 60 * 1000, // Не чаще раза в час
    rateLimitMs: 60 * 60 * 1000,   // Пауза при 429 ошибке
    retryNetMs: 2 * 60 * 1000,
    hideMs: 60 * 1000,
    maxBuf: 500,
    periodicMs: 5 * 60 * 1000      // Периодическая отправка раз в 5 минут
  };

  var NTFY_TOPIC = 'zahar_barnaul_1896_v2'; /* №131 Блокъ 4: свежий топикъ — старый подъ блокировкой на публичномъ ntfy.sh */

  var BUF = [];
  var idleTimer = null, hideTimer = null, periodicTimer = null;
  var recaps = 0;
  var guardFrozen = false;
  var lastKey = '', lastAt = 0;
  var sending = false;
  var isUnloading = false; // Защита от дублей при закрытии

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
    BUF.push({ t: stamp(), who: who, text: text });
    if (BUF.length > CFG.maxBuf) BUF.splice(0, BUF.length - CFG.maxBuf);
    persist();
    armIdle();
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
    /* №126 Блокъ 1: узлы Шины 2 — новый ходъ, чистый реестръ узловъ */
    try { window.__zaharBus2Nodes126 = []; } catch (eB2N126) {}
    add('guest', q);
    var r;
    window.__zaharLogInCall119 = true; /* №120: замокъ подъят ДО вызова реле */
    /* №127 Блокъ 1: страховочный таймаутъ замка — зависший Promise не держитъ шлюзъ вечно (8 сек.) */
    var _lockTimer122v = null;
    /* №127 Блокъ 1: страховочный таймаутъ замка — 8 секундъ (было 50) */
    try { _lockTimer122v = setTimeout(function () { try { window.__zaharLogInCall119 = false; add('zakhar', '(замокъ шлюза сънятъ по таймауту: 8 сек.)'); } catch (eT122v) {} }, 8000); } catch (eT122v2) {}
    try { r = orig.apply(self, callArgs); }
    catch (e) { window.__zaharLogInCall119 = false; if (_lockTimer122v) { try { clearTimeout(_lockTimer122v); _lockTimer122v = null; } catch (eT122v3) {} } add('zakhar', '(аппаратъ молчитъ: сбой на линіи)'); throw e; } /* №122в-2: таймеръ снятъ */
    /* №118 Блок1: Лампы и накопитель сбоевъ на каждомъ ходѣ */
    var _r119 = null;
    try { if (typeof window.zaharLampTurn118 === 'function') _r119 = window.zaharLampTurn118(q, r); } catch (eL118) {}
    if (_r119 != null) r = _r119;
    try {
      if (r && typeof r.then === 'function') {
        var _rel119 = function () { try { window.__zaharLogInCall119 = false; if (_lockTimer122v) { clearTimeout(_lockTimer122v); _lockTimer122v = null; } } catch (eR120) {} }; /* №122в-2: таймеръ снятъ */
        if (typeof r.finally === 'function') r.finally(_rel119);
        else r.then(_rel119, _rel119); /* запасной двойник, если finally не дался */
        r.then(function (v) { add('zakhar', extract(v)); },
               function () { add('zakhar', '(аппаратъ молчитъ)'); });
      } else {
        /* №127 Блокъ 1: замокъ снятъ сразу послѣ Лампы — синхронныя строки шлюзъ не держатъ */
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
      /* №120: при подъятой замкѣ вложенный вызов идёт мимо Лампъ и накопителя */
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
  try { console.log('[zahar_log] v12.1: стабильная версия на линіи'); } catch (e) {}
  setInterval(function () {
    if (!guardFrozen) { installDoor(); return; }
    /* №123: заморозка — проверяем, не переписан ли ZAHAR_ASK мимо обёртки, и пересаживаем */
    try {
      if (typeof window.ZAHAR_ASK === 'function' && window.ZAHAR_ASK.__zaharLogHook !== true) {
        window.ZAHAR_ASK = wrap(window.ZAHAR_ASK);
        guardFrozen = false; recaps++;
        try { console.log('[zahar_log] периодика: ZAHAR_ASK пересаженъ на обертку после заморозки'); } catch (e) {}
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
    var rows = ['лента: v12.1'];
    Object.keys(PRETTY).forEach(function (f) {
      if (f === 'zahar_brain.js') return;
      rows.push(PRETTY[f] + ': ' + (VER.map[f] || '—'));
    });
    rows.splice(1, 0, 'мозгъ: ' + (VER.map['zahar_brain.js'] || '—'));
    return 'Версіи обвязки: ' + rows.join(' | ');
  }
  try { collectVersions(); } catch (e) {}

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
    var CHUNK_SIZE = 1500;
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

    /* №130-3: стражъ отсылки — ежели fetch въ этой средѣ недоступенъ, честная отписка и снятіе замка */
    if (typeof fetch !== 'function') {
      sending = false;
      LOG.lastErr = 'fetch недоступенъ';
      try { console.warn('[zahar_log] №130-3: отсылка ленты не состоялась — fetch въ этой средѣ недоступенъ; лента хранится въ буферѣ'); } catch (eF130) {}
      return false;
    }

    sending = true;
    LOG.lastTry = stamp();
    var header = versionHeader();
    
    // Снимок буфера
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
          // Успех: удаляем только отправленные сообщения
          BUF = BUF.slice(snapshot.length);
          persist();
          setNum('zahar_log_last_sent', Date.now());
          setNum('zahar_log_blocked_until', 0);
          LOG.lastOk = stamp();
          LOG.lastErr = null;
          console.log('[zahar_log] отправлено реплик: ' + snapshot.length);
        }
        return;
      }

      var titleText = 'Zahar Log' + (totalChunks > 1 ? ' (' + (idx + 1) + '/' + totalChunks + ')' : '');
      var params = new URLSearchParams({ title: titleText, priority: '3', tags: 'scroll' });
      var url = 'https://ntfy.sh/' + NTFY_TOPIC + '?' + params.toString();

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
          console.warn('[zahar_log] 429 от ntfy.sh. Ждём час. Буфер сохранён: ' + BUF.length);
        } else if (r.status === 403) { /* №131 Блокъ 4: пауза часъ, чтобы браузеръ не спамилъ 403 на каждомъ ходѣ */
          sending = false;
          allOk = false;
          setNum('zahar_log_blocked_until', Date.now() + CFG.rateLimitMs);
          LOG.lastErr = stamp() + ' — 403 (запретъ ntfy.sh). Пауза часъ. Буфер сохранён.';
          console.warn('[zahar_log] 403 от ntfy.sh. Ждём час. Буфер сохранён: ' + BUF.length);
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

  /* ---------- ОТПРАВКА ПРИ УХОДЕ (beacon + XHR) ---------- */
  function sendOnUnload(reason) {
    if (!BUF.length || isUnloading) return;

    var blockedUntil = getNum('zahar_log_blocked_until');
    if (blockedUntil > Date.now()) return;

    var lastSent = getNum('zahar_log_last_sent');
    if (lastSent && (Date.now() - lastSent < CFG.minIntervalMs)) return;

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
      var url = 'https://ntfy.sh/' + NTFY_TOPIC + '?' + params.toString();

      var sent = false;
      try {
        sent = navigator.sendBeacon(url, chunks[j]);
      } catch (e) {}

      if (!sent) {
        try {
          var xhr = new XMLHttpRequest();
          xhr.open('POST', url, false); // Синхронный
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

      if (!sent) { allOk = false; break; }
    }

    if (allOk) {
      BUF = BUF.slice(snapshot.length);
      persist();
      setNum('zahar_log_last_sent', Date.now());
      LOG.lastOk = stamp();
      console.log('[zahar_log] при уходе отправлено реплик: ' + snapshot.length);
    } else {
      LOG.lastErr = stamp() + ' — сбой при уходе, буфер сохранён';
    }
  }

  function armIdle() {
    if (idleTimer) clearTimeout(idleTimer);
    idleTimer = setTimeout(function () { send('часъ тишины', false); }, CFG.idleMs);
  }

  function startPeriodic() {
    if (periodicTimer) clearInterval(periodicTimer);
    periodicTimer = setInterval(function () {
      if (document.visibilityState === 'visible' && BUF.length > 0) {
        send('периодическая (5 минут)', false);
      }
    }, CFG.periodicMs);
  }

  /* События */
  window.addEventListener('pagehide', function () { sendOnUnload('pagehide'); });
  window.addEventListener('beforeunload', function () { sendOnUnload('beforeunload'); });
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden') {
      sendOnUnload('hidden');
    } else if (document.visibilityState === 'visible') {
      armIdle();
      startPeriodic();
    }
  });

  window.zaharLogStatus = function () {
    return {
      'версия': 'v12.1',
      'канал': NTFY_TOPIC,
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



  /* ---------- №118 Блок2: накопитель сбоевъ Диспетчера (ntfy, одним сообщениемъ 1350–1450) ---------- */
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
    if (until > Date.now()) return false; /* общий учёт 429 */
    /* №131 Блокъ 4: троттлингъ 45 сек. — отсылки разбора не чаще раза въ 45 секундъ */
    try {
      var _dgLastTry131 = getNum('zahar_digest_last_try');
      if (_dgLastTry131 && (Date.now() - _dgLastTry131) < 45000) return false;
    } catch (eT131a) {}
    /* №120: замокъ отправки — вторая порція въ полётѣ не запускается */
    if (window.__zaharDigestSending119 === true) return false;
    window.__zaharDigestSending119 = true;
    var _dgTO120 = null;
    try { _dgTO120 = setTimeout(function () { window.__zaharDigestSending119 = false; }, 15000); } catch (eT120) {}
    /* порція ≤1450: при накопленіи за время блокировки уходит первыми записями */
    if (digestBody118(arr).length > DIGEST_MAX) {
      var k = 1;
      while (k < arr.length && digestBody118(arr.slice(0, k + 1)).length <= DIGEST_MAX) k++;
      arr = arr.slice(0, k);
    }
    var body = digestBody118(arr);
    var sentSeq = 0;
    for (var i = 0; i < arr.length; i++) { var _s = Number(arr[i].seq || 0); if (_s > sentSeq) sentSeq = _s; }
    try {
      setNum('zahar_digest_last_try', Date.now()); /* №131 Блокъ 4: штампъ попытки — только после всѣхъ стражей */
      return window.zaharLogDigest(body, function (ok) {
      try { clearTimeout(_dgTO120); } catch (eC120) {}
      window.__zaharDigestSending119 = false;
      if (ok) {
        /* атомарная очистка СТРОГО при 200: вычитаются только отправленные записи (по seq) */
        try {
          var cur = digestRead118();
          var rest = cur.filter(function (e) { return Number(e.seq || 0) > sentSeq; });
          if (rest.length) digestWrite118(rest);
          else try { localStorage.removeItem(DIGEST_BUF_KEY); } catch (e) {}
        } catch (e) {}
      }
      /* при ошибке сети или 429 буферъ не чистится */
    });
    } catch (eS120) { window.__zaharDigestSending119 = false; return false; }
  }
  window.zaharDigestPush118 = function (q, out, kind, route) {
    try {
      if (!kind) return false;
      /* №119: дедупъ по (вопрос + ответ) въ окнѣ 3000 мс — накопитель не задваивается */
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
      var arr = digestRead118(); /* №120-фиксъ: буферъ читается ДО вычисленія seq, иначе arr неопределенъ и пушъ молча падаетъ */
      var _maxSeq120 = arr.reduce(function (m, x) { return Math.max(m, Number(x.seq || 0)); }, 0);
      window.__zaharDigestSeq118 = Math.max(Number(window.__zaharDigestSeq118 || 0), _maxSeq120, Date.now()) + 1;
      var _e = { k: kind, q: _q, o: _o, r: route || '', ts: Date.now(), seq: window.__zaharDigestSeq118 };
      var _next = arr.concat([_e]);
      if (digestTotal118(_next) > DIGEST_MAX && arr.length) {
        /* переполнение: накопленное (≤1450) — досрочная отправка, новая запись въ очереди */
        digestWrite118(_next); /* сначала всё на дискъ — не теряется */
        digestFlushArr118(arr);
        return true;
      }
      digestWrite118(_next);
      if (digestTotal118(_next) >= DIGEST_SEND) digestFlushArr118(_next);
      return true;
    } catch (e) { return false; }
  };
  window.zaharLogDigest = function (body, onSuccess) {
    try {
      /* №131 Блокъ 4: блокировка 403/429 проверяется до отсылки — браузеръ не спамитъ запрещенный серверъ */
      var _bl131d = getNum('zahar_log_blocked_until');
      if (_bl131d > Date.now()) { if (onSuccess) onSuccess(false, null); return false; }
      var params = new URLSearchParams({ title: 'Zahar Digest', priority: '3', tags: 'scroll' });
      var url = 'https://ntfy.sh/' + NTFY_TOPIC + '?' + params.toString();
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
  /* №120: монотонный seq — перезагрузка страницы нумерацию не сбрасываетъ */
  try { var _arrI120 = digestRead118(); var _maxI120 = _arrI120.reduce(function (mm, x) { return Math.max(mm, Number(x.seq || 0)); }, 0); window.__zaharDigestSeq118 = Math.max(Number(window.__zaharDigestSeq118 || 0), _maxI120, Date.now()) + 1; } catch (eI120) {}
  startPeriodic();
})();

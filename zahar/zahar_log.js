/* ============================================================
   zahar_log.js v10.3 — журнальная лента (ntfy.sh, beacon на pagehide,
   публикация plain text с параметрами в URL)
   ============================================================ */
(function () {
  if (window.__zaharLogLoaded) return;
  window.__zaharLogLoaded = true;

  var CFG = {
    idleMs: 60 * 60 * 1000,
    minIntervalMs: 60 * 60 * 1000,
    rateLimitMs: 60 * 60 * 1000,
    retryNetMs: 2 * 60 * 1000,
    hideMs: 60 * 1000,
    maxBuf: 500
  };

  var NTFY_TOPIC = 'zahar_log_99f2b_2026';

  var BUF = [];
  var idleTimer = null, hideTimer = null;
  var recaps = 0;
  var guardFrozen = false;
  var lastKey = '', lastAt = 0;
  var sending = false;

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
    add('guest', q);
    var r;
    try { r = orig.apply(self, callArgs); }
    catch (e) { add('zakhar', '(аппаратъ молчитъ: сбой на линіи)'); throw e; }
    try {
      if (r && typeof r.then === 'function') {
        r.then(function (v) { add('zakhar', extract(v)); },
               function () { add('zakhar', '(аппаратъ молчитъ)'); });
      } else {
        add('zakhar', extract(r));
      }
    } catch (e) {}
    return r;
  }

  function wrap(fn) {
    if (typeof fn !== 'function') return fn;
    if (fn.__zaharLogHook) return fn;
    var f = function () {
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
  try { console.log('[zahar_log] v10.3: лента на линіи (ntfy.sh, beacon plain text)'); } catch (e) {}
  setInterval(function () {
    if (!guardFrozen) installDoor();
  }, 800);

  var VER = { map: {}, done: false };
  var PRETTY = {
    'zahar_brain.js': 'мозгъ', 'zahar_chat.js': 'чатъ', 'words.js': 'words',
    'zahar_memory.js': 'память', 'zahar_dict.js': 'словарь', 'zahar_phrases.js': 'фразы',
    'zahar_custom.js': 'кастомъ', 'zahar_ether.js': 'эфиръ', 'zahar_embed.js': 'эмбедъ'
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
    var rows = ['лента: v10.3'];
    Object.keys(PRETTY).forEach(function (f) {
      if (f === 'zahar_brain.js') return;
      rows.push(PRETTY[f] + ': ' + (VER.map[f] || '—'));
    });
    rows.splice(1, 0, 'мозгъ: ' + (VER.map['zahar_brain.js'] || '—'));
    return 'Версіи обвязки: ' + rows.join(' | ');
  }
  try { collectVersions(); } catch (e) {}

  function buildFullText(reason, header) {
    var lines = [];
    for (var i = 0; i < BUF.length; i++) {
      lines.push('[' + BUF[i].t + '] ' + (BUF[i].who === 'guest' ? 'Гость' : 'Захаръ') + ': ' + BUF[i].text);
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
      'Причина: ' + reason + ' (репликъ: ' + BUF.length + ')\n' +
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

  /* ---------- Обычная отправка (по таймеру, по кнопке) ---------- */
  function send(reason, force) {
    if (!BUF.length || sending) return false;
    var now = Date.now();

    if (!force) {
      var blockedUntil = getNum('zahar_log_blocked_until');
      if (blockedUntil > now) {
        var waitMin = Math.ceil((blockedUntil - now) / 60000);
        LOG.lastErr = stamp() + ' — ожидание снятія лимита (осталось ~' + waitMin + ' мин.)';
        return false;
      }
      var lastSent = getNum('zahar_log_last_sent');
      if (lastSent && (now - lastSent < CFG.minIntervalMs)) {
        var nextMin = Math.ceil((CFG.minIntervalMs - (now - lastSent)) / 60000);
        LOG.lastErr = stamp() + ' — отложено: отправка не чаще 1 раза въ часъ (черезъ ~' + nextMin + ' мин.)';
        armRetry(CFG.minIntervalMs - (now - lastSent) + 2000);
        return false;
      }
    }

    sending = true;
    LOG.lastTry = stamp();
    var header = versionHeader();
    var fullBody = buildFullText(reason, header);
    var chunks = sliceChunks(fullBody);

    var idx = 0;
    var totalChunks = chunks.length;

    function sendNext() {
      if (idx >= totalChunks) {
        sending = false;
        LOG.lastOk = stamp();
        LOG.lastErr = null;
        setNum('zahar_log_last_sent', Date.now());
        setNum('zahar_log_blocked_until', 0);
        BUF = [];
        persist();
        console.log('[zahar_log] журнал отправлен в ntfy.sh (частей: ' + totalChunks + ')');
        return;
      }

      var titleText = 'Журнал Захара: ' + reason + (totalChunks > 1 ? ' (' + (idx + 1) + '/' + totalChunks + ')' : '');
      var url = 'https://ntfy.sh/' + NTFY_TOPIC +
        '?title=' + encodeURIComponent(titleText) +
        '&priority=3' +
        '&tags=scroll';

      fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
        body: chunks[idx],
        keepalive: true
      }).then(function (r) {
        if (r.ok) {
          idx++;
          setTimeout(sendNext, 300);
        } else {
          throw new Error('HTTP ' + r.status);
        }
      }).catch(function (e) {
        sending = false;
        LOG.lastErr = stamp() + ' — сбой: ' + (e.message || e);
        noteShow('Ошибка отправки: ' + e.message);
        armRetry(CFG.retryNetMs);
      });
    }

    sendNext();
    return true;
  }

  /* ---------- Отправка при закрытии/обновлении страницы (beacon) ---------- */
  function sendOnUnload(reason) {
    if (!BUF.length) return;

    /* Защита от частого спама: не чаще раза в час, как и обычная отправка */
    var lastSent = getNum('zahar_log_last_sent');
    if (lastSent && (Date.now() - lastSent < CFG.minIntervalMs)) {
      return;
    }

    var header = versionHeader();
    var fullBody = buildFullText(reason, header);
    var chunks = sliceChunks(fullBody);

    var queued = 0;
    for (var j = 0; j < chunks.length; j++) {
      var titleText = 'Журнал Захара: ' + reason + (chunks.length > 1 ? ' (' + (j + 1) + '/' + chunks.length + ')' : '');
      /* Публикация plain text. Заголовки — через query-параметры URL. */
      var url = 'https://ntfy.sh/' + NTFY_TOPIC +
        '?title=' + encodeURIComponent(titleText) +
        '&priority=3' +
        '&tags=scroll';
      try {
        var blob = new Blob([chunks[j]], { type: 'text/plain;charset=UTF-8' });
        var ok = navigator.sendBeacon(url, blob);
        if (ok) queued++;
      } catch (e) {
        console.warn('[zahar_log] beacon error:', e);
      }
    }

    if (queued === chunks.length) {
      BUF = [];
      persist();
      setNum('zahar_log_last_sent', Date.now());
      setNum('zahar_log_blocked_until', 0);
      LOG.lastOk = stamp();
      LOG.lastErr = null;
      console.log('[zahar_log] при уходѣ передано кусковъ: ' + queued);
    } else {
      LOG.lastErr = stamp() + ' — beacon передал ' + queued + '/' + chunks.length;
      console.warn('[zahar_log] beacon передал не всё: ' + queued + '/' + chunks.length);
    }
  }

  function armIdle() {
    if (idleTimer) clearTimeout(idleTimer);
    idleTimer = setTimeout(function () { send('часъ тишины', false); }, CFG.idleMs);
  }

  /* 1. pagehide — десктоп: закрытие или перезагрузка вкладки */
  window.addEventListener('pagehide', function () {
    sendOnUnload('страница обновлена или закрыта');
  });

  /* 2. visibilitychange — мобильный: сворачивание браузера */
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden') {
      sendOnUnload('вкладка свёрнута (мобильный)');
    } else if (document.visibilityState === 'visible') {
      /* Вернулись на вкладку — перезапускаем таймер тишины с этой точки */
      armIdle();
    }
  });

  /* 3. beforeunload — страховка для старых браузеров, где pagehide может не сработать */
  window.addEventListener('beforeunload', function () {
    sendOnUnload('страница закрывается');
  });

  window.zaharLogSendNow = function (причина) {
    var r = send(причина || 'смена режима', false);
    return r ? 'Отправка журнала запущена.' : (LOG.lastErr || 'Журналъ пустъ — отправлять нечего.');
  };

  window.zaharLogStatus = function () {
    var doorState;
    if (guardFrozen) doorState = 'дверь заморожена — перехват невозможен';
    else if (doorMarked()) doorState = 'дверь обернута журналом';
    else doorState = 'дверь не обернута (сторож подхватит за 0,8 сек)';
    return {
      'стоитъ': true,
      'версія': 'v10.3',
      'каналъ': 'ntfy.sh → ' + NTFY_TOPIC,
      'лимитъЧастоты': 'не чаще 1 раза въ часъ',
      'репликъВъБуферѣ': BUF.length,
      'дверьОбернута': doorMarked(),
      'состояниеДвери': doorState,
      'перехватовДвери': recaps,
      'последняяПопытка': LOG.lastTry,
      'последнийУспех': LOG.lastOk,
      'последняяОшибка': LOG.lastErr
    };
  };

  window.zaharLogVersions = function () { return versionHeader(); };

  window.zaharLogFlush = function () {
    if (!BUF.length) return 'Журналъ пустъ — отправлять нечего.';
    send('пробная отправка', true);
    return 'Пробная отправка запущена (безъ учёта часового фильтра).';
  };

  restore();
})();

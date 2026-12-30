/* === Сборка №203А (30.12.2026) — Температура воды на Шине 7, погода без NaN и 5 пулов Блоков 25–27 === */
/* ============================================================
   zahar_river.js — мостъ рѣки для Захара (уровень Оби въ Барнаулѣ)
   Версія 4: фразологія живетъ въ scripts/zahar_ob.js и приходитъ
   готовой въ data/ob-level.json (полѣ phrase). Мостъ только несетъ:
   кэшъ полчаса, запасъ — старая сборка изъ полей, вода въ запасѣ изъ
   data/klev.json. Ничего не дублируемъ.
   ============================================================ */
(function () {
  'use strict';
  try { window.ZAHAR_BUILD = '№199'; } catch (eB199) {} /* №199 */

  var TTL = 30 * 60 * 1000;
  var KEY = 'barnaul-ob-level';
  var WKEY = 'zahar-klev-water';
  var SRC = 'data/ob-level.json';
  var KSRC = 'data/klev.json';

  function readCache() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return null;
      var o = JSON.parse(raw);
      if (o && typeof o.level === 'number' && typeof o.ts === 'number') return o;
    } catch (e) {}
    return null;
  }

  function writeCache(d) {
    try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {}
  }

  function load(src, cb) {
    var x = new XMLHttpRequest();
    x.open('GET', src, true);
    x.timeout = 10000;
    x.onload = function () {
      if (x.status !== 200) return cb(null);
      try { cb(JSON.parse(x.responseText)); } catch (e) { cb(null); }
    };
    x.onerror = function () { cb(null); };
    x.ontimeout = function () { cb(null); };
    x.send();
  }

  /* вода изъ кэша мгновенно — для запасной сборки, если въ JSON фразы нѣтъ */
  function waterNow() {
    try {
      var raw = localStorage.getItem(WKEY);
      if (raw) {
        var o = JSON.parse(raw);
        if (o && typeof o.temp === 'number' && typeof o.ts === 'number' && Date.now() - o.ts < TTL) return o.temp;
      }
    } catch (e) {}
    return null;
  }

  /* запасная сборка — только если въ ob-level.json фраза не доехала */
  function fallbackPhrase(d) {
    var s;
    var delta = (typeof d.delta === 'number') ? d.delta : 0;
    if (delta > 0) s = 'Уровень Оби въ Барнаулѣ нынче ' + d.level + ' смъ, идетъ на подъемъ (+' + delta + ' смъ за сутки)';
    else if (delta < 0) s = 'Уровень Оби въ Барнаулѣ нынче ' + d.level + ' смъ, идетъ на спадъ (−' + Math.abs(delta) + ' смъ за сутки)';
    else s = 'Уровень Оби въ Барнаулѣ нынче ' + d.level + ' смъ, за сутки — безъ перемѣнъ';
    var tw = waterNow();
    if (tw !== null) s += ', вода въ Оби ' + String(tw).replace('.', ',') + '°С';
    return s + '.';
  }

  /* №197: валидация данныхъ гидропоста */
  function validOb197(o) {
    try {
      if (!o || typeof o !== 'object') return false;
      if (typeof o.level !== 'number' || !isFinite(o.level)) return false;
      if (typeof o.ts !== 'number' || !isFinite(o.ts)) return false;
      return true;
    } catch (eV197) { return false; }
  }
  function serve(d, stale) {
    var s = d.phrase ? String(d.phrase) : fallbackPhrase(d);
    if (stale) s += ' (Данные могли устарѣть — запрошу свежіе при следующей депешѣ.)';
    if (!s || !String(s).trim()) s = 'Погодите чутокъ: вѣсти съ водомѣрнаго поста на Оби еще идутъ по проводу.'; /* №197: пустой строки не бываетъ */
    return s;
  }

  /* главный входъ: Promise со строкой-ответомъ */
  function ask(q) { /* №192: принимает вопрос — для самозащиты */
    try { /* №190/№192 П.5: самозащита реле — на чужіе вопросы река молчитъ */
      if (typeof q === 'string' && q.trim() && !/(?:уровен|об[ьи]|р[еѣ]к|вод[аыу]|ледостав|ледоход|гидропост|водом[еѣ]р|температур[аыуе]?\s+вод|градус\s+вод)/i.test(q)) return Promise.resolve(null); /* №203А */
    } catch (eRiv190) {}
    /* №203А: температура воды Оби — гидропостъ (ТЗ №203А п.1.3) */
    try {
      var _tw203 = (typeof q === 'string' && /(?:температур[аыуе]?\s+вод|вод[аы]\s+в\s+об|градус\s+вод)/i.test(String(q)));
      if (_tw203) {
        var _ob203 = readCache();
        if (_ob203 && typeof _ob203.temp === 'number' && isFinite(_ob203.temp) && Date.now() - _ob203.ts < TTL) {
          return Promise.resolve('Вода въ Оби въ Барнаулѣ нынче ' + String(_ob203.temp).replace('.', ',') + '°С, {N}.');
        }
        return Promise.resolve('Погодите чутокъ: вѣсти съ водомѣрнаго поста на Оби еще идутъ по проводу.');
      }
    } catch (eTW203) {}
    var d = readCache();
    if (d && Date.now() - d.ts < TTL) {   /* кэшъ живой — отвечаемъ сразу */
      return Promise.resolve(serve(d, false));
    }
    return new Promise(function (res) {
      try { load(SRC, function (o) {
        if (validOb197(o)) { /* №197 */
          writeCache(o);
          load(KSRC, function () {}); /* вода прогрѣвается впрокъ для запаса */
          res(serve(o, false));
        } else if (validOb197(d)) {   /* источникъ не ответилъ — старый кэшъ лучше пустоты */ /* №197 */
          res(serve(d, true));
        } else {
          res('Погодите чутокъ: вѣсти съ водомѣрнаго поста на Оби еще идутъ по проводу.');
        }
      }); } catch (eLoadSync192) { res('Погодите чутокъ: вѣсти съ водомѣрнаго поста на Оби еще идутъ по проводу.'); }
    });
  }

  /* ============================================================
     №186: речной и ледовый движокъ (Шина 7) — переносъ изъ
     zahar_chat.js байтъ въ байтъ. Замки: сводка — Шина 7,
     замеры тетради — безъ замка (записи не теряются).
     ============================================================ */
/* №127 Блокъ 4: даты тетради по UTC+7 */
function _rDstr127(ms) {
  try {
    var d = new Date(ms + 7 * 3600000);
    var _m127 = d.getUTCMonth() + 1, _day127 = d.getUTCDate();
    return d.getUTCFullYear() + '-' + (_m127 < 10 ? '0' + _m127 : _m127) + '-' + (_day127 < 10 ? '0' + _day127 : _day127);
  } catch (eD127) { return String(new Date(ms).toISOString()).slice(0, 10); }
}
/* №127 Блокъ 4: запись замера въ тетрадь; ob == null — читать свежій изъ хранилища; дедуп 10 минутъ */
function zaharRiverNote127(ob) {
  try {
    if (!ob || typeof ob !== 'object') {
      try { ob = JSON.parse(localStorage.getItem('barnaul-ob-level') || 'null'); } catch (eNR127a) { ob = null; }
      if (!ob || typeof ob !== 'object') return;
    }
    var ts = (typeof ob.ts === 'number') ? ob.ts : Date.now();
    var hist = null;
    try { hist = JSON.parse(localStorage.getItem('zahar_river_hist') || '[]'); } catch (eRN127a) { hist = null; }
    if (!hist || !hist.length) hist = [];
    for (var i127 = 0; i127 < hist.length; i127++) { if (String(hist[i127].ts) === String(ts)) return; }
    for (var j127 = 0; j127 < hist.length; j127++) { if (Math.abs(ts - hist[j127].ts) < 10 * 60000) return; }
    hist.push({ d: _rDstr127(ts), ts: ts, temp: (typeof ob.temp === 'number') ? ob.temp : null, level: (ob.level != null) ? ob.level : null });
    var _cut127 = Date.now() - 14 * 86400000;
    hist = hist.filter(function (h) { return h.ts >= _cut127; });
    try { localStorage.setItem('zahar_river_hist', JSON.stringify(hist)); } catch (eRN127b) {}
  } catch (eRN127c) {}
}
/* №127 Блокъ 4: замеръ тетради за сегодня+off; за день — последний за дату */
function zaharRiverHistGet127(off) {
  try {
    off = (typeof off === 'number') ? off : 0;
    var _want127 = _rDstr127(Date.now() + off * 86400000);
    var hist = JSON.parse(localStorage.getItem('zahar_river_hist') || '[]');
    if (!hist || !hist.length) return null;
    var _best127 = null;
    for (var k127 = 0; k127 < hist.length; k127++) {
      if (hist[k127].d === _want127 && (!_best127 || hist[k127].ts > _best127.ts)) _best127 = hist[k127];
    }
    return _best127;
  } catch (eRG127) { return null; }
}
/* №127 Блокъ 4: падежъ «сантиметръ/сантиметра/сантиметровъ» */
function zaharCmWord127(n) {
  n = Math.round(Math.abs(+n || 0)) % 100;
  var d = n % 10;
  if (n >= 11 && n <= 14) return 'сантиметровъ';
  if (d === 1) return 'сантиметръ';
  if (d >= 2 && d <= 4) return 'сантиметра';
  return 'сантиметровъ';
}
/* №110: единый источник градуса воды — мост прежде кэша */
function zaharWater110(){
  try {
    /* №111: замер гидропоста первым — какъ естьъ, безъ формулы (свѣжій не старше 48 часовъ) */
    try {
      var _ob110 = JSON.parse(localStorage.getItem('barnaul-ob-level') || 'null');
      try { zaharRiverNote127(_ob110); } catch (eNB127h) {}
      if (_ob110 && typeof _ob110.temp === 'number' && typeof _ob110.ts === 'number' && Date.now() - _ob110.ts < 48 * 3600000) {
        /* №113: свежесть — по датѣ замера изъ json, не по моменту штампа */
        var _md113 = String(_ob110.date || '').match(/(\d{1,2})\.(\d{1,2})\.(\d{4})/);
        if (_md113 && Date.now() - new Date(+_md113[3], +_md113[2] - 1, +_md113[1], 23, 59, 59).getTime() > 48 * 3600000) return null;
        var _mm110 = new Date().getMonth() + 1;
        if (!(( _mm110 === 11 || _mm110 === 12 || _mm110 <= 3 ) && ( _ob110.temp > 3 || _ob110.temp < -0.5 ))) {
          return Math.round(_ob110.temp * 10) / 10;
        }
      }
    } catch (eW110b) {}
    /* №112: только замеръ гидропоста — формулы и мостъ неба изъяты */
    return null;
  } catch (eW110c) { return null; }
}

/* №129 (18.12.2026): свежесть тетради гидропоста — штампъ не старше 6 часовъ, дата замера не старше 48 часовъ;
   тихое паденіе на старую ведомость (пусто — считаемъ устарѣвшей) */
function zaharObFresh129(ob129) {
  try {
    if (!ob129 || typeof ob129 !== 'object') return false;
    if (typeof ob129.ts !== 'number' || (Date.now() - ob129.ts) > 6 * 3600 * 1000) return false;
    var _md129o = String(ob129.date || '').match(/(\d{1,2})\.(\d{1,2})\.(\d{4})/);
    if (_md129o && Date.now() - new Date(+_md129o[3], +_md129o[2] - 1, +_md129o[1], 23, 59, 59).getTime() > 48 * 3600000) return false;
    return true;
  } catch (eOF129) { return false; }
}
  /* №186: экспорты прямые (ТЗ №186) */
  window.zaharRiverNote127 = zaharRiverNote127;
  window.zaharRiverHistGet127 = zaharRiverHistGet127;
  window.zaharCmWord127 = zaharCmWord127;
  window.zaharWater110 = zaharWater110;
  window.zaharObFresh129 = zaharObFresh129;
  /* №186: уникальные мосты для шимов chat — не перезаписываются */
  window.__zSh186_zaharRiverNote127 = zaharRiverNote127;
  window.__zSh186_zaharRiverHistGet127 = zaharRiverHistGet127;
  window.__zSh186_zaharCmWord127 = zaharCmWord127;
  window.__zSh186_zaharWater110 = zaharWater110;
  window.__zSh186_zaharObFresh129 = zaharObFresh129;
  /* №186: релейный замокъ Шины 7 — сводка только при открытой шинѣ */
  var _askRaw7 = ask;
  ask = function () {
    try {
      if (typeof window.zaharBusOpen === 'function' && !window.zaharBusOpen(7)) return Promise.resolve(null);
    } catch (eB7186) {}
    return _askRaw7.apply(null, arguments);
  };
  window.ZAHAR_RIVER_ASK = ask;
  /* №187: саморегистрація якорей рѣки Оби въ Лампѣ-1 (Канонъ v1.1, раздѣлъ V.2) */
  try {
    var _pass187 = { id: 'river_187', pin: 7, route: 'river', anchors: [{ re: /(?:^|[^а-яёіѣ])(?:уровен[а-я]*\s+об|об[ьи]\s+уровен|вода\s+в\s+об|лед\s+на\s+об|ледостав|ледоход)/i, intent: 'river_ask', conf: 90 }, { re: /(?:^|[^а-яёіѣ])температур[аыуе]?\s+вод/i, intent: 'river_ask', conf: 95 }], exec: window.ZAHAR_RIVER_ASK || null }; /* №203А: якорь температуры воды */
    if (window.ZaharRelayRegistry && typeof window.ZaharRelayRegistry.register === 'function') window.ZaharRelayRegistry.register(_pass187);
    else { window.__zaharPendingRelays = window.__zaharPendingRelays || []; window.__zaharPendingRelays.push(_pass187); }
  } catch (eRegR187) {}


  try { window.ZAHAR_BUILD = '№203'; window.ZAHAR_VERSION = '№203'; window.ZAHAR_EMBED_VERSION = '№203'; } catch (eB203) {} /* №203А */
})();
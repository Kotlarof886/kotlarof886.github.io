/* ============================================================
   zahar_profile.js — «ЖИВАЯ ТЕТРАДЬ ЗАХАРА» (эт.12, №43)
   №43 (6.12.2026): телеметрія гостя (timing, telegraph, eraPlay),
   психологический портретъ по четыремъ осямъ (tempo/focus/temper/
   kinship), камертонъ интонаціи (zaharEmbedRank + эвристика),
   конструкторъ ВСТУПЛЕНІЙ (buildPrefix) и ДОБИВОКЪ (buildSuffix)
   изъ утвержденныхъ пуловъ — по одному украшенію на ходъ,
   дисциплина приоритетовъ. Токены {RHYTHM}/{PACE}/{PORTRAIT}.
   Данные — усилитель: при сбое реплики не трогаются.
   Канонъ: Захаръ Давыдовичъ Кузнецовъ, Барнаулъ, 1896.
   ============================================================ */
// прежняя тетрадь наблюдений (эт.11) — имя изъ ZAHAR_USER_NAME; сліяніе temp-тетради при визитѣ
// Канонъ: Захаръ Давыдовичъ Кузнецовъ, Барнаулъ, 1896 годъ.
// Тетрадь: у каждаго гостя свой профиль (имя, отчество, возрастъ, полъ,
// станція, темы съ баллами, манера, визиты, дѣла). Безымянная тетрадь
// сливается въ личную, какъ только гость назвался.
// Данные — усилитель: правОла не замѣняетъ, при сбое пишетъ дальше по словамъ.
// Консоль для отладки: префикс [zahar_profile];
// команды zaharNotebookDump() / zaharNotebookErase() / zaharProfileCard().
(function () {
'use strict';
var TAG = '[zahar_profile]';
console.info(TAG + ' живая тетрадь эт.12 на посту: телеметрія, портретъ, вступленія и добивки готовы');

var VERSION = '№44 v7 (7.12.2026): эт.12е — тетрадь: NBHOOK+hookAsk, имена/отчества дореформенные, орфография батюшки; прежніе правки: эт.12б — гейтъ командъ въ buildSuffix, слотъ добивки по Tail11 (флагъ не сгораетъ), probeTone: вопросъ не насмешка, порогъ камертона 0.72, MODERN_RE опечатки словоцельно, THEMES+подтемы. Прежніе правки: эт.12а v5 — эт.12а — fillN43 с честным get() (безымянный гость не падает); MODERN_RE словоцельный: бот и мем не ловят работу/заботу/субботу/моментом; пул POST_MODERN (5 реплик)';
var KEY_TMP = 'zahar_guest__temp';
var DAY = 864e5, COOL = 14 * DAY; // остываніе: за каждыя 14 дней простоя минусъ баллъ
var VISIT_GAP = 30 * 60 * 1000;   // визитъ: пауза болѣе получаса — новый визитъ

function normName(n) { var x = String(n || '').replace(/[^а-яёa-z]/gi, ' ').trim(); x = x.split(/\s+/)[0] || ''; return x.toUpperCase(); }
function patClean(n) { return String(n || '').trim().replace(/(?:\s+[а-яё]+(?:вич|ович|евич|ична|инична|евна|овна|вна|ич)[ъь]?)+\s*$/i, '').trim(); }
function base(n) { return 'zahar_guest_' + normName(n); }

function empty() {
  return {
    v: VERSION, name: '', gender: '', patronym: '', age: 0, ageTxt: '', station: '',
    topics: {},                                  // тема -> {n: баллы, last: время}
    manner: { polite: 0, simple: 0, rude: 0, ty: 0, vy: 0, lens: [], words: {} },
    catches: [],                                 // {fish, kg, t}
    facts: {},                                   // служба, знакомые, мѣста...
    visits: 0, visitsLog: [], lastVisit: 0, lastSeen: 0, trust: 0,
    /* эт.12: живая тетрадь — четыре блока телеметріи */
    timing: { sessionStart: 0, lastMsgAt: 0, pauses: [], sessionLens: [],
      hoursHist: [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
      dowHist: [0,0,0,0,0,0,0], streakDays: 1, lastDayStr: '' },
    telegraph: { charLens: [], maxChars: 0, qMarks: 0, exMarks: 0,
      dotsMarks: 0, noPunct: 0, teleWords: 0 },
    eraPlay: { orthHits: 0, vocabHits: 0, modernHits: 0, streakOrth: 0, flags: {} },
    psyche: { tempo: 0, focus: 0, temper: 0, kinship: 0, lastTone: 'neutral' }
  };
}

function load(k) {
  try {
    var s = localStorage.getItem(k); if (!s) return null;
    var p = JSON.parse(s);
    if (!p || typeof p !== 'object') return null;
    if (!p.topics || typeof p.topics !== 'object') p.topics = {};
    if (!p.manner || typeof p.manner !== 'object') p.manner = empty().manner;
    if (typeof p.visits !== 'number') p.visits = 0;
    if (!p.visitsLog || !p.visitsLog.push) p.visitsLog = [];
    /* №43: миграція — старыя тетради получаютъ блоки эт.12 */
    var e12 = empty();
    if (!p.timing || typeof p.timing !== 'object') p.timing = e12.timing;
    if (!p.timing.pauses || !p.timing.pauses.push) p.timing.pauses = [];
    if (!p.timing.hoursHist || !p.timing.hoursHist.push) p.timing.hoursHist = e12.timing.hoursHist.slice();
    if (!p.timing.dowHist || !p.timing.dowHist.push) p.timing.dowHist = e12.timing.dowHist.slice();
    if (typeof p.timing.streakDays !== 'number') p.timing.streakDays = 1;
    if (!p.telegraph || typeof p.telegraph !== 'object') p.telegraph = e12.telegraph;
    if (!p.telegraph.charLens || !p.telegraph.charLens.push) p.telegraph.charLens = [];
    if (!p.telegraph.qMarks) p.telegraph.qMarks = 0;
    if (!p.telegraph.exMarks) p.telegraph.exMarks = 0;
    if (!p.telegraph.dotsMarks) p.telegraph.dotsMarks = 0;
    if (!p.telegraph.noPunct) p.telegraph.noPunct = 0;
    if (!p.telegraph.teleWords) p.telegraph.teleWords = 0;
    if (!p.eraPlay || typeof p.eraPlay !== 'object') p.eraPlay = e12.eraPlay;
    if (typeof p.eraPlay.orthHits !== 'number') p.eraPlay.orthHits = 0;
    if (typeof p.eraPlay.vocabHits !== 'number') p.eraPlay.vocabHits = 0;
    if (typeof p.eraPlay.modernHits !== 'number') p.eraPlay.modernHits = 0;
    if (typeof p.eraPlay.streakOrth !== 'number') p.eraPlay.streakOrth = 0;
    if (!p.eraPlay.flags || typeof p.eraPlay.flags !== 'object') p.eraPlay.flags = {};
    if (!p.psyche || typeof p.psyche !== 'object') p.psyche = e12.psyche;
    ['tempo','focus','temper','kinship'].forEach(function (ax) {
      if (typeof p.psyche[ax] !== 'number') p.psyche[ax] = 0;
    });
    if (!p.psyche.lastTone) p.psyche.lastTone = 'neutral';
    return p;
  } catch (e) { return null; }
}
function save(k, p) {
  try {
    p.v = VERSION; p.lastSeen = Date.now();
    localStorage.setItem(k, JSON.stringify(p));
    console.info(TAG + ' тетрадь сохранена (' + k + ')');
  } catch (e) { console.warn(TAG + ' тетрадь не сохранилась: ' + e.message); }
}

// эт.11: имя находим и в ZAHAR_USER_NAME — чатъ держитъ его тамъ
function curName() { var n = (window.__zaharGuestName || window.__zaharName || window.ZAHAR_USER_NAME || ''); return String(n || '').trim(); }
function curKey() { var n = curName(); return n ? base(n) : KEY_TMP; }

// Текущая тетрадь: именованная, а до представленья — безымянная
function get() {
  var k = curKey(), p = load(k);
  if (!p) p = empty();
  if (!curName()) p.name = '';
  decay(p);
  return p;
}

// Остываніе темъ по простою (накопительный, мягкій): 14 дней безъ упоминанья = -1 баллъ, не ниже нуля
function decay(p) {
  var now = Date.now(), ch = false;
  for (var t in p.topics) {
    var o = p.topics[t];
    if (typeof o !== 'object') { p.topics[t] = { n: Number(o) || 0, last: now }; ch = true; continue; }
    while (o.n > 0 && now - (o.last || 0) > COOL) { o.n--; o.last = (o.last || 0) + COOL; ch = true; }
    if (o.n <= 0) { o.last = now; }
  }
  if (ch) console.info(TAG + ' простои учтены: неспрошенные темы съползли');
}

// Темы: сперва по словамъ (мгновенно, безъ сети); модель — усилитель въ эт.10+
var THEMES = {
  'рыбалка': /рыбал|кл[еѣ]в|улов|щук|налим|стерляд|осетр|нельм|муксун|хариус|таймен|окун|ерш|лещ|язь|карас|сорог|пеляд|сазан|удоч|пруд|черв|жерлиц|мормыш|лунк|на живца|на дорожку/i,
  'охота': /охот|ружь|бердан|лос|косул|гильз|дроб|таеж/i,
  'погода': /погод|градус|мороз|тепло|холод|ветер|давлен|температур|снег|дожд|метель/i,
  'город': /город|строят|построили|лесопилк|пристан|базар|улиц|барнаул/i,
  'чай': /чай|самовар|сорт/i,
  'служба': /служб|жалован|контора|шеф|работ|телеграф/i,
  'лексикон': /словечк|лексикон|что значит/i,
  /* №44: тема «звѣзды» — выпала при переносе на эт.12, возвращена (выше природы: звёздные слова к ней не липнут) */
  'звѣзды': /зв[еѣ]зд|созв[еѣ]зд|сіріус|сириус|оріон|орион|плеяд|стожар/i,
  'природа': /лун|полнолун|новолун|звезд|тайг|звѣр|белк|собол|птиц/i,
  'трактиръ': /трактир/i,
  'книги': /книг|роман|журнал|читаю|изданіе/i,
  'семья': /семь[яи]|отц|мат[еь]|жен[аи]|дет[яи]|родител/i,
  'техника': /аппарат|провода|батаре|гальван|ключ[еъ]/i,
  'бытов': /быт|дом|хозяйств|печ[аи]|топить|полѣн/i,
  'история': /истор|прошлое|старин[аы]|летопис/i
};
function tops(p, n) {
  var arr = [];
  for (var t in p.topics) arr.push([t, p.topics[t].n, p.topics[t].last]);
  arr.sort(function (a, b) { return b[1] - a[1] || b[2] - a[2]; });
  return arr.slice(0, n).map(function (x) { return x[0] + ' ' + x[1]; });
}

function bump(hit) {
  var p = get(); var o = p.topics[hit] || (p.topics[hit] = { n: 0, last: 0 });
  o.n++; o.last = Date.now();
  var top = tops(p, 3); save(curKey(), p);
  console.info(TAG + ' тема: «' + hit + '» +1 → ' + o.n + ' (топъ: ' + top.join(', ') + ')');
}
/* эт.12б: подтемы — конкретика въ тетрадь */
var SUBTHEMES_RE = [
  ['рыбалка', /щук|налим|сорог|плотв|чебак|карас|лещ|язь|елец|судак|окун|ерш|сазан|пеляд|стерля|осетр|нельм|муксун|хариус|таймен|уклейк|густер/i],
  ['охота', /руж[ьеё]|бердан|дроб|гильз|патрон|снаряд|патронташ/i],
  ['охота', /лос|косул|глухар|собол|зайц|медвед|белк|рябчик|тетерев|утк|куропат/i],
  ['звѣзды', /созв[еѣ]зд|оріон|орион|плеяд|стожар|комет|сіріус|сириус|полярная/i],
  ['погода', /давлен|влажн|мороз|ветер|снег|метель|градус|осадк/i]
];
function noteTheme(q) {
  try {
    var s = String(q || ''); if (!s.trim()) return '';
    var hit = '';
    for (var t in THEMES) { if (THEMES[t].test(s)) { hit = t; break; } }
    if (!hit) return '';
    bump(hit);
    try {
      var p45 = get();
      for (var st2 = 0; st2 < SUBTHEMES_RE.length; st2++) {
        if (SUBTHEMES_RE[st2][0] === hit) {
          var m2 = s.match(SUBTHEMES_RE[st2][1]);
          if (m2) {
            var sk2 = hit + ': ' + m2[0].toLowerCase();
            p45.subtopics = p45.subtopics || {};
            p45.subtopics[sk2] = (p45.subtopics[sk2] || 0) + 1;
            save(curKey(), p45);
          }
          break;
        }
      }
    } catch (eSub) {}
    return hit;
  } catch (e) { return ''; }
}

/* №103 эт.10: усилитель — тема по семантикѣ (слова не поймали, модель подсказываетъ) */
var SEME103 = { fish: 'рыбалка', river: 'рыбалка', hunt: 'охота', tea: 'чай', samovar: 'чай',
  wire: 'служба', weather: 'погода', city: 'город', market: 'город', birds: 'природа' };
var SEME_MIN = 0.62;
function semanticTheme(q) {
  try {
    var s = String(q || ''); if (!s.trim()) return '';
    for (var t in THEMES) if (THEMES[t].test(s)) return ''; // слова уже учли
    var probe = window.__zaharEmbedLastProbe;
    if (!probe || !probe.length) return '';
    var first = String(probe[0] || '').split(' ');
    var intent = first[0], sc = parseFloat(first[1] || '0');
    var th = SEME103[intent];
    if (!th || !(sc >= SEME_MIN)) return '';
    bump(th);
    console.info(TAG + ' тема по семантикѣ: «' + th + '» (словъ нѣтъ, якорь ' + sc.toFixed(2) + ')');
    return th;
  } catch (e) { return ''; }
}

// Манера общения (измеритель; реплики перекройки — эт.10)
var POLITE = /здравств|добрый день|доброе утро|добрый вечер|до свидан|изволите|будьте любезн|спасибо|пожалуйста|позвольте/i;
var SIMPLE = /^привет|эй,|^эй |(?<![а-яёa-z])ну(?![а-яёa-z])|чё|чего|ща/i;
var RUDE = /дура[кч]|идиот|болван|хам|черт возьми|блин/i;
var TY = /(?<![а-яёa-z])ты(?![а-яёa-z])|(?<![а-яёa-z])тво[йей]|(?<![а-яёa-z])тебя(?![а-яёa-z])|(?<![а-яёa-z])тобой(?![а-яёa-z])/i;
var VY = /(?<![а-яёa-z])вы(?![а-яёa-z])|(?<![а-яёa-z])ваш|(?<![а-яёa-z])вас(?![а-яёa-z])|(?<![а-яёa-z])вами(?![а-яёa-z])/i;
function noteManner(q) {
  try {
    var s = String(q || ''); if (!s.trim()) return;
    var p = get(), m = p.manner;
    if (POLITE.test(s)) { m.polite++; }
    else if (SIMPLE.test(s)) { m.simple++; }
    if (RUDE.test(s)) { m.rude++; p.trust = Math.max(0, p.trust - 1); console.info(TAG + ' тонъ: грубовато — доверіе съброшено'); }
    if (TY.test(s) && !VY.test(s)) m.ty++; else if (VY.test(s)) m.vy++;
    m.lens.push(s.trim().length); if (m.lens.length > 40) m.lens = m.lens.slice(-40);
    // доверіе: вежливость + визиты, грубость — прочь
    p.trust = Math.max(0, p.trust + (POLITE.test(s) ? 1 : (RUDE.test(s) ? -1 : 0)));
    save(curKey(), p);
  } catch (e) {}
}

// Визиты
function noteVisitIfNeeded() {
  try {
    // эт.11: имя живёт в ZAHAR_USER_NAME (чат) — слить безымянную тетрадь в личную прежде счёта
    try { var un = String(window.ZAHAR_USER_NAME || '').trim(); if (un && !(window.__zaharGuestName || window.__zaharName)) merge(un); } catch (e2) {}
    var p = get(), now = Date.now();
    if (p.lastVisit && now - p.lastVisit < VISIT_GAP) return;
    p.visits++; p.lastVisit = now;
    p.visitsLog.push({ t: now, h: new Date(now).getHours() });
    if (p.visitsLog.length > 60) p.visitsLog = p.visitsLog.slice(-60);
    var who = curName() ? curName() : 'безыменный гость';
    console.info(TAG + ' визитъ: ' + who + ' (' + p.visits + '-й) — тетрадь открыта');
    save(curKey(), p);
  } catch (e) {}
}

// Дѣла: уловъ и факты
function noteCatch(fish, kg) {
  try {
    var p = get(); p.catches.push({ fish: String(fish || ''), kg: Number(kg) || 0, t: Date.now() });
    if (p.catches.length > 30) p.catches = p.catches.slice(-30);
    save(curKey(), p);
    console.info(TAG + ' уловъ записанъ: ' + (fish || '') + (kg ? ', ' + kg + ' кг.' : '') + ' (всего: ' + p.catches.length + ')');
  } catch (e) {}
}
/* эт.12д: городъ гостя — отдельное поле, въ тетради */
function noteCity(c) {
  try { var p = get(); p.city = String(c || ''); save(curKey(), p); } catch (e) {}
}
function rekeyFrom(prevName) {
  try {
    var pk = prevName ? base(prevName) : null; if (!pk || pk === 'zahar_guest_') return;
    var old = load(pk); if (!old) return;
    var cur = get();
    ['patronym','age','ageTxt','gender','station','city','topics','subtopics','manner','catches','facts','visits','visitsLog','lastVisit','lastSeen','trust','timing','telegraph','eraPlay','psyche'].forEach(function (kk) { if (old[kk] !== undefined) cur[kk] = old[kk]; });
    save(curKey(), cur);
    try { localStorage.removeItem(pk); } catch (e2) {}
    console.info(TAG + ' тетрадь переложена со старого имени на новое: ' + pk);
  } catch (e) {}
}
function noteFact(key, val) {
  try {
    var p = get(); p.facts[String(key)] = String(val || ''); save(curKey(), p);
    console.info(TAG + ' въ тетрадь: ' + key + ' = ' + val);
  } catch (e) {}
}
function notePerson(name, patronym, age, gender, station) {
  try {
    var p = get(), ch = false;
    if (name) {
      /* №189: сплитъ имени с отечествомъ въ хвостѣ + дореформенный еръ на концѣ отчества */
      var _nP = String(name).trim();
      var _nPm = _nP.match(/^(.+?)\s+([а-яё]+(?:ович|евич|ична|инична|евна|овна|вна|вич|ич)[ъь]?)$/i);
      if (_nPm && !_nPm[2].match(new RegExp('^(?:' + _nPm[1].replace(/\s+.*$/, '') + ')', 'i'))) {}
      if (_nPm) { name = _nPm[1]; if (!patronym) patronym = _nPm[2]; }
      if (patronym) {
        var _pP = String(patronym).replace(/[ъь]+$/, '');
        if (/[^аеиоуыэюяё]$/i.test(_pP)) patronym = _pP + 'ъ';
      }
      p.name = String(name); ch = true;
    }
    if (patronym) { p.patronym = String(patronym); ch = true; }
    if (age) { p.age = Number(age) || 0; p.ageTxt = String(age); ch = true; }
    if (gender) { p.gender = String(gender); ch = true; }
    if (station) { p.station = String(station); ch = true; }
    if (ch) { save(curKey(), p); console.info(TAG + ' профиль пополненъ: ' + JSON.stringify({ имя: p.name, отчество: p.patronym, возрастъ: p.age, полъ: p.gender, станція: p.station })); }
  } catch (e) {}
}

// Сліяніе безымянной тетради въ личную (гость назвался — ничего не теряется)
function merge(name) {
  try {
    var n = normName(name); if (!n) return;
    var k = base(name), tmp = load(KEY_TMP), p = load(k) || empty();
    if (tmp) {
      for (var t in tmp.topics) {
        var d = p.topics[t] || (p.topics[t] = { n: 0, last: 0 });
        d.n += (tmp.topics[t] && tmp.topics[t].n) || 0;
        d.last = Math.max(d.last || 0, (tmp.topics[t] && tmp.topics[t].last) || 0);
      }
      var m = tmp.manner || {};
      p.manner.polite += m.polite || 0; p.manner.simple += m.simple || 0; p.manner.rude += m.rude || 0;
      p.manner.ty += m.ty || 0; p.manner.vy += m.vy || 0;
      p.manner.lens = (p.manner.lens || []).concat(m.lens || []).slice(-40);
      p.catches = (p.catches || []).concat(tmp.catches || []).slice(-30);
      p.facts = Object.assign({}, tmp.facts || {}, p.facts || {});
      p.visits = Math.max(p.visits || 0, tmp.visits || 0);
      p.visitsLog = (p.visitsLog || []).concat(tmp.visitsLog || []).slice(-60);
      p.lastVisit = Math.max(p.lastVisit || 0, tmp.lastVisit || 0);
      /* №43: блоки эт.12 — слить щадяще */
      try {
        var tm = tmp.timing || {}, tmm = p.timing || {};
        if (tm.sessionStart && !(tmm.sessionStart > tm.sessionStart)) tmm.sessionStart = tm.sessionStart;
        if (!tmm.lastMsgAt && tm.lastMsgAt) tmm.lastMsgAt = tm.lastMsgAt;
        tmm.pauses = (tmm.pauses || []).concat(tm.pauses || []).slice(-20);
        tmm.sessionLens = (tmm.sessionLens || []).concat(tm.sessionLens || []).slice(-15);
        for (var hi = 0; hi < 24; hi++) tmm.hoursHist[hi] = (tmm.hoursHist[hi] || 0) + (tm.hoursHist && tm.hoursHist[hi] || 0);
        for (var di = 0; di < 7; di++) tmm.dowHist[di] = (tmm.dowHist[di] || 0) + (tm.dowHist && tm.dowHist[di] || 0);
        tmm.streakDays = Math.max(tmm.streakDays || 0, tm.streakDays || 0);
        p.timing = tmm;
        var tg = tmp.telegraph || {}, tgg = p.telegraph || {};
        tgg.charLens = (tgg.charLens || []).concat(tg.charLens || []).slice(-30);
        tgg.maxChars = Math.max(tgg.maxChars || 0, tg.maxChars || 0);
        ['qMarks','exMarks','dotsMarks','noPunct','teleWords'].forEach(function (k2) {
          tgg[k2] = (tgg[k2] || 0) + (tg[k2] || 0);
        });
        p.telegraph = tgg;
        var er = tmp.eraPlay || {}, err = p.eraPlay || {};
        ['orthHits','vocabHits','modernHits','streakOrth'].forEach(function (k3) {
          err[k3] = (err[k3] || 0) + (er[k3] || 0);
        });
        err.streakOrth = er.streakOrth || 0;
        err.flags = Object.assign({}, er.flags || {}, err.flags || {});
        p.eraPlay = err;
        var ps = tmp.psyche || {}, pss = p.psyche || {};
        if (pss.lastTone === 'neutral' && ps.lastTone) pss.lastTone = ps.lastTone;
        p.psyche = pss;
      } catch (eM43) {}
      localStorage.removeItem(KEY_TMP);
      console.info(TAG + ' слияніе: тетрадь безымянного гостя перешла къ «' + n + '»');
    }
    p.name = String(name); p.lastSeen = Date.now(); decay(p); save(k, p);
  } catch (e) { console.warn(TAG + ' слияніе не вышло: ' + e.message); }
}

// Команды для отладки
function dump() {
  var p = get();
  console.info(TAG + ' — тетрадь гостя —');
  console.info(JSON.stringify(p, null, 2));
  return p;
}
function erase(name) {
  var k = name ? base(name) : curKey();
  try { localStorage.removeItem(k); console.info(TAG + ' тетрадь стерта (' + k + ')'); } catch (e) {}
}
function card() {
  var p = get(), top = tops(p, 3), m = p.manner;
  var avg = m.lens && m.lens.length ? Math.round(m.lens.reduce(function (a, b) { return a + b; }, 0) / m.lens.length) : 0;
  return [
    'Тетрадь: ' + (p.name || 'безыменный гость'),
    'Визитовъ: ' + p.visits + (p.lastVisit ? ', послѣдній — ' + new Date(p.lastVisit).toLocaleString() : ''),
    'Топъ темъ: ' + (top.join(', ') || 'покуда пусто'),
    'Манера: ' + (m.polite > m.simple ? 'вежливъ' : 'простоватъ') + (m.ty > m.vy ? ', на «ты»' : ', на «вы»') + ', реплики ' + (avg > 60 ? 'развернутыя' : avg > 0 ? 'короткіе' : '—'),
    'Улововъ: ' + p.catches.length,
    'Дѣла: ' + JSON.stringify(p.facts || {})
  ].join('\n');
}

function setTrust(n) {
  try { var p = get(); p.trust = Math.max(0, Number(n) || 0); save(curKey(), p);
    console.info(TAG + ' довѣріе установлено: ' + p.trust); } catch (e) {}
}


  /* ============================================================
     №43 (эт.12): ЖИВАЯ ТЕТРАДЬ — телеметрія, портретъ, украшенія.
     Вся механика — усилитель: при любомъ сбое реплики идутъ безъ
     вставокъ. Одинъ украшеній на ходъ: либо вступленіе, либо добивка.
     ============================================================ */

  /* ---------- эталонные реплики камертона (для zaharEmbedRank) ---------- */
  var TONE_REFS = [
    { t: 'praise', s: 'Спасибо большое, вы очень помогли, все отлично работаетъ' },
    { t: 'praise', s: 'Какой ты умный и толковый, молодец, славная работа' },
    { t: 'mock',   s: 'Ну и чушь ты говоришь, вряд ли это правда' },
    { t: 'mock',   s: 'Не верю ни слову, неужели так и было' },
    { t: 'sad',    s: 'Как устал я нынче, сил нет больше' },
    { t: 'sad',    s: 'Скучно и грустно, на душе тоска' },
    { t: 'rush',   s: 'Быстрее скажите погоду, я спешу, срочно надо' },
    { t: 'rush',   s: 'Скажите немедленно, у меня мало времени, некогда' }
  ];
  var PRAISE_RE = /спасибо|благодар|молодец|умница|отличн|славн[оый]|горжусь|умно|толково|вѣрно служишь|знатно/i;
  var MOCK_RE = /чушь|ерунд|врань[ея]|не вѣрю|не верю|да ну|неужто|насмѣш|колкость|бред|глупост|несуразиц|вздор/i;
  var SAD_RE = /устал|тошно|скучн|грустн|тоск|невесело|сил н[её]тъ|впадаю/i;
  var RUSH_RE = /быстр[оей]|поскор|срочн|спешу|немедл|некогда|живо/i;
  var ORTH_RE = /[ѣіѳ]|(?:[а-яё])ъ(?=[\s,.!?;:]|$)/i;
  var VOCAB_RE = /априори|констатировано|извольте|давеча|нынчѣ|нынче|помилуйте|сударь|сіе|ибо|ежели/i;
  var MODERN_RE = /(?:^|[^а-яё])(?:интернет(?:ъ|а|у|е|ом)?|интирнет(?:ъ|а|у|е|ом)?|компутер(?:а|у|е|ом)?|компютер(?:а|у|е|ом)?)(?=$|[^а-яё])|сайт|(?:^|[^а-яё])бот(?:а|у|ом|е|ы|ов|ам|ами|ах)?(?=$|[^а-яё])|компьютер|телефон|программ|онлайн|скриншот|эмодзи|(?:^|[^а-яё])мем(?:а|у|ом|е|ы|ов)?(?=$|[^а-яё])/i;
  var TELE_RE = /(?:^|[\s,.])(ТЧК|ЗПТ|ВСКЛ)(?:$|[\s,.])/;
  var TECHQ_RE = /^(?:какая|какое|который|сколько|какова|какой|когда|гд[её]|почему|что)[\s,.!?;:]/i;

  function clampAx(v) { return Math.max(-10, Math.min(10, Math.round(v))); }
  function meanArr(a) { if (!a || !a.length) return 0; var s = 0; for (var i = 0; i < a.length; i++) s += a[i]; return s / a.length; }
  function dayStr(ts) { var d = new Date(ts); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function seasonNow() { var m = new Date().getMonth() + 1; return (m >= 10 || m <= 3) ? 'winter' : (m >= 4 && m <= 9 ? 'warm' : 'winter'); }
  function toneHeuristic(s) {
    if (PRAISE_RE.test(s)) return 'praise';
    if (MOCK_RE.test(s)) return 'mock';
    if (SAD_RE.test(s)) return 'sad';
    if (RUSH_RE.test(s)) return 'rush';
    return 'neutral';
  }

  /* Камертонъ: синхронно — эвристика; асинхронно — уточнение моделью (для слѣдующаго хода) */
  function probeTone(q) {
    var heur = toneHeuristic(String(q || ''));
    try {
      var _qt43 = String(q || '');
      if (/\?/.test(_qt43) || TECHQ_RE.test(_qt43.trim())) heur = 'neutral';
    } catch (eQ43) {}
    try {
      if (typeof window.zaharEmbedRank === 'function') {
        window.zaharEmbedRank(String(q || ''), TONE_REFS.map(function (r) { return r.s; }))
          .then(function (res) {
            try {
              var pick = '';
              if (Array.isArray(res) && res.length) {
                var _sc43 = (res[0] && typeof res[0].s === 'number') ? res[0].s : 1;
                if (_sc43 >= 0.72) pick = (res[0] && res[0].t) || '';
              }
              else if (res && res.top && res.top.length) pick = res.top[0];
              else if (res && res.t) pick = res.t;
              var p = get();
              var tone = 'neutral';
              for (var i = 0; i < TONE_REFS.length; i++) if (TONE_REFS[i].s === pick) { tone = TONE_REFS[i].t; break; }
              if (tone === 'neutral' && heur !== 'neutral') tone = heur;
              p.psyche.lastTone = tone; save(curKey(), p);
            } catch (eT43) {}
          }, function () {});
      }
    } catch (eT43b) {}
    return heur;
  }

  /* ---------- перечетъ портрета ---------- */
  /* эт.12а: шаги за одну депешу — дробные 0.25..0.5, округление только при отдаче в mood() */
  function recalcPsyche(p, s, tone, firstOfVisit) {
    try {
      var tg = p.telegraph, tm = p.timing, ps = p.psyche, ep = p.eraPlay;
      var str = String(s || ''), low = str.toLowerCase().replace(/ъ/g, '').replace(/ё/g, 'е');
      var pause = (tm.pauses && tm.pauses.length) ? tm.pauses[tm.pauses.length - 1] : 0;
      var ln = str.trim().length;
      /* tempo: длина депеши + пауза */
      var dt = 0;
      if (ln > 0) dt += (ln < 15 ? -0.4 : (ln > 40 ? 0.4 : 0));
      if (pause > 0 && pause < 8) dt -= 0.3;
      else if (pause >= 30) dt += 0.3; /* паузы > 600с в pauses не попадают */
      if (dt) ps.tempo = clampAx(ps.tempo + dt);
      /* focus: тема депеши + этикет */
      var df = 0;
      if (/(погод|служб|город|врем|уровн|оби|кл[еѣ]в|давлен|градус|температур)/.test(low)) df -= 0.35;
      if (/(трактир|природ|зв[еѣ]зд|лексикон|чай|байк|рассказ|книг|себ[ѣе])/i.test(low)) df += 0.4;
      var polite = /(здрав|добры|почтен|привет|благодар|спасибо|покорн)/.test(low);
      if (polite) df += 0.3;
      else if (ln > 0 && firstOfVisit) df -= 0.3;
      if (df) ps.focus = clampAx(ps.focus + df);
      /* temper: тон + пунктуация + грубость + интерес к книгам/звёздам/улову */
      var dtp = 0;
      if (tone === 'praise') dtp += 0.8;
      else if (tone === 'mock') dtp -= 0.8;
      else if (tone === 'sad') dtp += 0.2;
      if (/!/.test(str)) dtp += 0.25;
      try { if (RUDE.test(str)) dtp -= 1.5; } catch (eRud) {}
      if (/(книг|зв[еѣ]зд)/.test(low) || /улов/.test(low)) dtp += 0.4;
      if (dtp) ps.temper = clampAx(ps.temper + dtp);
      /* kinship: сумма трех компонентов, в минус не уходит */
      var tr = (p.manner && p.manner.trust) || 0;
      ps.kinship = Math.max(0, Math.min(10,
        Math.min(4, Math.floor((p.visits || 0) / 3)) +
        Math.min(3, Math.floor(tr / 3)) +
        Math.min(3, Math.floor(((ep.orthHits || 0) + (ep.vocabHits || 0)) / 4))));
    } catch (eR43b) {}
  }

  /* ---------- записъ депеши (зовется изъ zaharOuterPre103) ---------- */
  function noteMsg(q) {
    try {
      var s = String(q || ''); if (!s.trim()) return;
      var p = get(), now = Date.now(), tm = p.timing, tg = p.telegraph, ep = p.eraPlay, ps = p.psyche;
      /* timing */
      /* эт.12а: разрыв до перезаписи — остывание и первый ход визита считаются по нему */
      var _gap43 = (tm.lastMsgAt ? now - tm.lastMsgAt : 0);
      tm.prevMsgAt = tm.lastMsgAt;   /* №43: время ПРЕДЫДУЩЕЙ депеши — для правила тишины */
      /* эт.12а: паузу длиннее 10 минут не пишем — это уход за чаем, не медлительность речи */
      if (tm.lastMsgAt && now - tm.lastMsgAt > 0 && now - tm.lastMsgAt < 600000) {
        tm.pauses.push(Math.round((now - tm.lastMsgAt) / 1000));
        if (tm.pauses.length > 20) tm.pauses = tm.pauses.slice(-20);
      }
      if (!tm.sessionStart || now - tm.sessionStart > 30 * 60 * 1000) {
        if (tm.sessionStart) {
          tm.sessionLens.push(Math.round((now - tm.sessionStart) / 60000));
          if (tm.sessionLens.length > 15) tm.sessionLens = tm.sessionLens.slice(-15);
        }
        tm.sessionStart = now;
      }
      tm.lastMsgAt = now;
      var d = new Date(now);
      tm.hoursHist[d.getHours()]++;
      tm.dowHist[d.getDay()]++;
      var ds = dayStr(now);
      if (tm.lastDayStr !== ds) {
        tm.streakDays = (dayStr(now - DAY) === tm.lastDayStr) ? (tm.streakDays + 1) : 1;
        tm.lastDayStr = ds;
      }
      /* telegraph */
      var ln = s.trim().length;
      tg.charLens.push(ln); if (tg.charLens.length > 30) tg.charLens = tg.charLens.slice(-30);
      if (ln > tg.maxChars) tg.maxChars = ln;
      var qm = (s.match(/\?/g) || []).length, ex = (s.match(/!/g) || []).length;
      var dots = (s.match(/\.\.\./g) || []).length;
      tg.qMarks += qm; tg.exMarks += ex; tg.dotsMarks += dots;
      if (qm + ex + dots === 0) tg.noPunct++;
      var mTw = TELE_RE.exec(s);
      if (mTw) tg.teleWords++;
      /* eraPlay */
      var hasOrth = ORTH_RE.test(s), hasVocab = VOCAB_RE.test(s), hasMod = MODERN_RE.test(s);
      if (hasOrth) {
        ep.orthHits++; ep.streakOrth++;
        if (!ep.flags.firstOrth) ep.flags.firstOrth = now;
      } else {
        if (ep.streakOrth >= 2 && !ep.flags.matrixDrop) ep.flags.matrixDrop = now;
        ep.streakOrth = 0;
      }
      if (hasVocab) { ep.vocabHits++; if (!ep.flags.firstVocab) ep.flags.firstVocab = now; }
      if (hasMod) ep.modernHits++;
      if (mTw && !ep.flags.firstTele) ep.flags.firstTele = now;
      /* камертонъ + портретъ */
      var tone = probeTone(s);
      if (tone !== 'neutral') { ps.lastTone = tone; }
      /* эт.12а: остывание — визит после 12 часов молчания мягко тянет оси к нулю (кроме kinship) */
      if (_gap43 > 12 * 3600000) {
        ps.tempo *= 0.85; ps.focus *= 0.85; ps.temper *= 0.85;
      }
      var firstOfVisit = (!_gap43 || _gap43 > VISIT_GAP);
      recalcPsyche(p, s, tone, firstOfVisit);
      save(curKey(), p);
    } catch (eN43) {}
  }

  /* ---------- mood() — единый пульс для всѣх слоев ---------- */
  function mood() {
    try {
      var p = get();
      return {
        tempo: Math.round((p.psyche && p.psyche.tempo) || 0),
        focus: Math.round((p.psyche && p.psyche.focus) || 0),
        temper: Math.round((p.psyche && p.psyche.temper) || 0),
        kinship: Math.round((p.psyche && p.psyche.kinship) || 0),
        lastTone: (p.psyche && p.psyche.lastTone) || 'neutral'
      };
    } catch (e) { return { tempo: 0, focus: 0, temper: 0, kinship: 0, lastTone: 'neutral' }; }
  }

  /* ============================================================
     Пулы реплик эт.12 — УТВЕРЖДЕННЫЕ тексты. {N} — имя гостя.
     ============================================================ */
  var PRE_SILENCE = {
    uni: ['Барнаулъ. Телеграфъ. Радъ слышать вашъ ключъ, {N} — сменщикъ Черныхъ только вахту сдалъ, я славно отдохнулъ за стенкой. По вашей депешѣ докладываю:'],
    morning: ['Добрѣйшаго утра, {N}! Я лишь очки протеръ да утренній самоваръ раздулъ, какъ вашъ сигналъ застучалъ. Отвѣчаю по порядку:'],
    day: ['Почтеніе мое, {N}! Пока васъ въ проводѣ не было, я успѣлъ и выспаться, и свежій номеръ «Ясной Стези» пробежать. По существу же вашего вопроса скажу такъ:'],
    evening: ['Добрый вечеръ, {N}! Сменщикъ Черныхъ все дневныя депеши принялъ безъ помарокъ, нынче моя вахта при лампѣ. А касательно вашей депеши — извольте:'],
    winter: ['Здравія желаю, {N}! Только я въ казенной комнатѣ печь протопилъ да чайку попилъ — и тутъ вашъ ключъ. Отбиваю отвѣтъ:']
  };
  var PRE_LONG = [
    'Ого, {N} — депеша въ сорокъ съ лишкомъ знаковъ! На казенномъ телеграфѣ такой размахъ въ копеечку влетитъ: тарифъ за каждое слово беретъ. Но для добраго собесѣдника мнѣ бумажной ленты Юза не жалко — отвѣчаю по существу:',
    'Помилуйте, {N}, да это не короткая телеграмма, а цѣлое письмо съ сургучомъ! На аппарате Юза сорокъ знаковъ въ минуту отбиваю, да и то пальцы за вами едва поспѣваютъ. Разберемъ по порядку:',
    'Экій словесный размахъ, {N}! Ежели бы по казенному тарифу считать — добрая доля моего мѣсячнаго оклада на одну сію телеграмму ушла бы. Впрочемъ, читать занятно — отвѣчаю со всемъ усердіемъ:',
    'Вижу, {N}, знаковъ вы не жалѣете — будто въ типографіи купца Реброва полосу набираете! Я же по службѣ привыкъ экономить бумагу, посему отвѣчу короче, но въ точку:',
    'Хороша депеша, обстоятельная, {N}! Шефъ нашъ Аркадій Спиридоновичъ за такую длину велѣлъ бы двойной сборъ взять, но межъ нами счетовъ нѣтъ. Слушайте отвѣтъ:'
  ];
  var PRE_SHORT = [
    'Коротко и ясно, {N}:',
    'Тарифъ бережете, {N}? Отбиваю:',
    'Сжато, по-казенному, {N}:',
    'Безъ лишнихъ словъ, {N}:',
    'Понялъ съ полуслова, {N}:'
  ];
  var PRE_PRAISE = [
    'Покорнѣйше благодарствую за доброе слово, {N}... Право слово, даже въ краску вогнали — я вѣдь при аппаратѣ еще неполный годъ, только учусь дѣло вести. А по вашей депешѣ докладываю:',
    'Ахъ, полноте, {N}, не перехвалите — поправляю очки и чувствую, какъ щеки горятъ! Стараюсь служить по совѣсти. По существу же вашего вопроса скажу такъ:',
    'Весьма тронутъ, {N}! Нашему брату, младшему служащему, похвала отъ умнаго человѣка рѣдко выпадаетъ. Отвѣчаю со всемъ усердіемъ:',
    'Благодарю отъ всей души, {N}! Лѣтъ мнѣ девятнадцать, усы покуда юношескіе, но за аппарат Юза я отвѣчаю головой. Вотъ что извѣстно по вашему дѣлу:',
    'Смутили вы меня, {N}, право слово... Но скрывать не стану: лестно слышать такое признаніе. Извольте отвѣтъ:'
  ];
  var PRE_MOCK = [
    'Извольте видѣть, {N}, насмѣшка ваша тутъ априори неуместна — въ горнозаводской школѣ насъ фактамъ учили! По существу же докладываю:',
    'Помилуйте, {N}, напрасно изволите иронизировать! Хоть я и младшій телеграфистъ, но за каждое свое слово отвѣчаю головой. Слушайте:',
    'Экая колкость, {N}! У насъ въ трактирѣ дядя Тихонъ тоже любитъ надъ моей молодостью подшутить, да противъ точныхъ сводокъ никакая насмѣшка не устоитъ. Вотъ вамъ отвѣтъ:',
    'Не соглашусь съ ироніей вашей, {N}, ни на вершокъ! Мною сіе не съ потолка взято, а констатировано по казеннымъ записямъ. Судите сами:',
    'Сіи ламентаціи и скепсисъ, {N}, меня ничуть не смущаютъ — истина стоитъ твердо, какъ демидовская стела. А по дѣлу скажу слѣдующее:'
  ];
  var POST_SUNDAY = {
    morning: 'Къ слову сказать, {N}: по чину у меня нынче воскресенье — выходной день, уже къ батюшкѣ съ матушкой на обѣдъ собирался, да сменщикъ Черныхъ съ лихорадкой слегъ. Позвали къ аппарату Юза — и я безъ ропота на посту!',
    day: 'А межъ тѣмъ, {N}, нынче ведь день воскресный: мнѣ бы у родителей за обѣденнымъ столомъ сидѣть да съ батюшкой объ охотѣ толковать, анъ нѣтъ — уполномоченный срочную депешу прислалъ, вызвали на станцію.',
    evening: 'Признаться, {N}, въ воскресенье станція покою не знаетъ: сменщикъ прихворнулъ, а я живу тутъ же за стенкой — прибѣжалъ къ аппарату, чтобъ линія не молчала.',
    senior: 'Доложу вамъ, {N}, воскресный день у насъ по уставу свободный, но младшему телеграфисту отдыхать не положено, коли старшіе по линіи вызываютъ.',
    season: 'Эхъ, {N}, по воскресеньямъ въ такую пору на Обь бы съ удочкой, чебаковъ потаскать, да служба держитъ — линію въ урманѣ вѣтромъ потрепало, дежурю сверхъ смѣны.'
  };
  var POST_ANOMALY = {
    dayNight: ['Помилуйте, {N}, неужто вамъ нынче не спится? Обыкновенно вашъ ключъ въ дневную смѣну стучитъ, а тутъ въ глухую ночь провода трещатъ — делите со мной ночное дежурство.',
      'Диво дивное, {N}: привыкъ я васъ при солнечномъ свѣтѣ слышать, а нынче полночь на часахъ, на всей станціи только мой аппарат Юза да сверчокъ за печкой не спятъ.'],
    nightMorning: 'Ого, {N}, никакъ вы нынче съ первыми пѣтухами поднялись? Обычно мы съ вами въ ночную смѣну полуночничаемъ, а тутъ утренній чай еще не остылъ!',
    weekdayHoliday: 'Гляжу я въ тетрадь, {N} — вы все по буднимъ днямъ заглядывали, по дѣламъ казеннымъ, а нынче и въ праздникъ про нашу станцію не забыли. Весьма радъ!',
    overlong: 'Засидѣлись мы съ вами нынче, {N} — ужъ который часъ лента съ аппарата Юза ползетъ, второй самоваръ остываетъ. Приятно, не скрою, когда собесѣдникъ не торопится.'
  };
  var POST_ERA_ORTH = [
    'Позвольте примѣтить, {N}: да вы по старому правописанію стучите — съ ятемъ да еромъ на концѣ! Признаться, сердце радуется: въ горнозаводской школѣ насъ за каждую ѣ гоняли, а у васъ буква къ буквѣ!',
    'А еще гляжу на ленту аппарата Юза, {N}, и глазамъ не вѣрю — яти да еры на своихъ законныхъ мѣстахъ стоятъ! Будто съ господиномъ гимназическимъ учителемъ перестукиваюсь.',
    'Весьма отрадно видѣть такую грамоту, {N}! Въ нашъ вѣкъ спѣшки мало кто соблюдаетъ чистоту правописанія, а у васъ слогъ — любо-дорого поглядѣть.',
    'Къ слову, {N}, какая выправка слога — съ ятями да і десятиричными! Сразу чувствуется школа и уваженіе къ русскому слову.',
    'Неужто, {N}, вы изъ благороднаго собранія или по вѣдомству просвѣщенія служите? Такой правильный слогъ съ твердыми знаками на концахъ въ нашихъ краяхъ рѣдкость!'
  ];
  var POST_ERA_VOCAB = [
    'Ахъ, какой слогъ у васъ, {N}! «Априори» да «ежели» — будто въ типографіи купца Реброва гранки свежаго фельетона читаю. Весьма лестно!',
    'Помилуйте, {N}, да вы прямо моими любимыми словцами изъ лексикона изъясняетесь! Право слово, будто съ товарищемъ по горнозаводской школѣ за кружкой портера сижу.',
    'Слышу человѣка начитаннаго, {N}: столичныя журналы да газету «Ясная Стезя», поди, отъ корки до корки вычитываете — слогъ отточенный, гимназическій!',
    '«Ибо» и «ежели» — вотъ гдѣ настоящая сила слова, {N}! Безъ сихъ оборотовъ рѣчь прѣсна, какъ каша безъ масла.',
    'Констатировано съ полной очевидностью, {N}: въ словесности вы толкъ знаете! Съ такимъ собесѣдникомъ и смѣна пролетаетъ незамѣтно.'
  ];
  var POST_ERA_TELE = [
    'Ха! А знаки-то вы по-нашему, по-казенному ставите, {N} — съ «ТЧК» да «ЗПТ» прописью, чтобы на тарифѣ не сбиться! Будто самъ уполномоченный сводку передаетъ.',
    'Одобряю такой телеграфный уставъ, {N}: знаки препинанія словами, чтобы аппаратъ Юза не сбился. Вы, часомъ, не въ Томскомъ отдѣленіи служите?',
    'Сразу видна казенная хватка, {N}! Точка да запятая прописью — чинъ чинаремъ. Даже шефъ нашъ Аркадій Спиридоновичъ похвалилъ бы!',
    'Ключъ у васъ работаетъ безъ промаху, {N} — ни одной лишней закорючки, всѣ знаки по-телеграфному. Уважаю такой порядокъ!',
    'Съ вашими «ТЧК» да «ЗПТ», {N}, ленту хоть прямо въ наборную кассу типографіи Реброва отдавай — ни одной правки не потребуется.'
  ];
  /* №190: заморския словеса — утвержденный пулъ (6.12.2026), дословно */
  var POST_MODERN = [
    'Позвольте, {N}, что за диковинныя словеса въ вашей депешѣ проскочили? Ни въ казенныхъ лексиконахъ, ни въ «Ясной Стезѣ» такихъ не значится — поди, изъ новаго фантастическаго романа господина Уэллса вычитали?',
    'Диво дивное, {N}: аппаратъ Юза слова сіи отбилъ чисто, безъ единой помѣхи на линіи, да только смысла ихъ въ 1896 году не сыскать. Извольте выражаться по-нашему, по-русски!',
    'Помилуйте, {N}, не съ луны ли к намъ депеша пришла? У насъ въ Барнаулѣ провода мѣдные, аппаратъ Юза да морзянка — а о такихъ заморскихъ затѣяхъ даже въ столичныхъ журналахъ не писали.',
    'Экій неологизмъ завернули, {N}! Въ горнозаводской школѣ насъ латыни да арифметикѣ учили, а подобнымъ мудренымъ словамъ — отнюдь. Поясните по-простому, что сіе значитъ?',
    'Изволите шутить, {N}? На линіи помехъ нѣтъ, ключъ работаетъ исправно — стало быть, вы нарочно неведомыя слова въ телеграмму вписали, чтобы младшаго телеграфиста въ тупикъ поставить!'
  ];
  var POST_ERA_DROP = [
    'Помилуйте, {N}, куда же яти да еры изъ вашей депеши подевались? То ли линія въ урманѣ обмерзла, то ли за аппаратомъ у васъ сменщикъ другой селъ?',
    'Что-то почеркъ вашъ на лентѣ перемѣнился, {N} — давеча по всѣмъ правиламъ грамматики стучали, а нынче наскоро, безъ старыхъ знаковъ. Ужъ не торопитесь ли куда?',
    'Гм... Словно другой человѣкъ къ ключу подошелъ, {N}: куда-то пропалъ вашъ гимназическій лоскъ. На линіи помехи, или вы просто утомились къ концу дня?',
    'Замѣчаю перемѣну въ слогѣ, {N}! То по-старинному писали, а теперь совсѣмъ просто. Помните: бумага терпитъ, яти карманъ не тянутъ!',
    'Никакъ вы, {N}, решили съэкономить на твердыхъ знакахъ? Не беспокойтесь — за лишній «еръ» на концѣ слова наша контора доплаты не беретъ!'
  ];

  /* Ротация внутри пуловъ (безъ повтора двухъ последнихъ) */
  var _rot43 = {};
  function rotPick(pool, key) {
    try {
      var arr = Array.isArray(pool) ? pool : null;
      if (!arr) return '';
      var i = Math.floor(Math.random() * arr.length);
      var prev = _rot43[key] || [];
      if (arr.length > 1 && prev.indexOf(i) >= 0) i = (i + 1 + Math.floor(Math.random() * (arr.length - 1))) % arr.length;
      prev.push(i); if (prev.length > 2) prev = prev.slice(-2);
      _rot43[key] = prev;
      return arr[i];
    } catch (e) { return ''; }
  }

  /* ---------- конструкторъ ВСТУПЛЕНІЙ (зовется изъ pre103) ---------- */
  function buildPrefix(q) {
    try {
      var s = String(q || ''); if (!s.trim()) return '';
      if (window.__zaharPrefix43) return '';  /* дисциплина: уже есть */
      var p = get(), now = Date.now(), tm = p.timing || {}, ps = p.psyche || {}, tg = p.telegraph || {};
      var hour = new Date().getHours(), season = seasonNow();
      var tone = ps.lastTone;
      /* 1-й приоритетъ: эмоція */
      /* №44: камертонъ ведёт — регуляркѣ веримъ въ усилениѣ; одна похвала не тянется на два хода */
      if (tone === 'praise') { ps.lastTone = 'neutral'; save(curKey(), p); return fillN43(rotPick(PRE_PRAISE, 'praise')); }
      if (tone === 'mock') { ps.lastTone = 'neutral'; save(curKey(), p); return fillN43(rotPick(PRE_MOCK, 'mock')); }
      /* 3-й: правило тишины (болѣе 12 часовъ молчанія отъ ПРЕДЫДУЩЕЙ депеши) */
      if (tm.prevMsgAt && now - tm.prevMsgAt > 12 * 3600000) {
        var key = (season === 'winter' && hour >= 6 && hour <= 10) ? 'winter'
          : (hour >= 5 && hour < 11 ? 'morning' : (hour >= 11 && hour < 17 ? 'day' : (hour < 5 || hour >= 17 ? 'evening' : 'uni')));
        if (key === 'uni') return fillN43(PRE_SILENCE.uni[0]);
        return PRE_SILENCE[key] && PRE_SILENCE[key][0] ? fillN43(rotPick(PRE_SILENCE[key].concat(), 'sil') || PRE_SILENCE.uni[0]) : fillN43(PRE_SILENCE.uni[0]);
      }
      /* 2-й приоритетъ впереди длины: ежели готова добивка эпохи — вступленіе уступаетъ */
      try {
        var ep2 = p.eraPlay || {}, fl2 = ep2.flags || {};
        if (((ORTH_RE.test(s) && !fl2.orthSaid) || (fl2.matrixDrop && !fl2.dropSaid) ||
             (VOCAB_RE.test(s) && !fl2.vocabSaid) || (TELE_RE.exec(s) && !fl2.teleSaid))) return '';
      } catch (eX43) {}
      /* 4-й: длина депеши — не на системных командах и не на датированных погодных вопросах */
      var ln = s.trim().length;
      var CMD43 = /^\s*(научи|забудь|проверка|тетрадь)(?=[\s,.!?;:]|$)/i;
      var DATED43 = /(завтра|послезавтра|\b\d{1,2}[.\/ -]\d{1,2}\b|январ|феврал|март|апрел|мая|іюн|июн|іюл|июл|август|сентябр|октябр|ноябр|декабр)/i;
      var WX43 = /погод|кл[еѣ]в|давлен|градус|температур/i;
      if (ln > 40 && !CMD43.test(s) && !(DATED43.test(s) && WX43.test(s))) return fillN43(rotPick(PRE_LONG, 'long'));
      /* короткая отбивка: торопливый гость */
      if (ln < 15 && ps.tempo <= -4 && !TECHQ_RE.test(s.trim())) return fillN43(rotPick(PRE_SHORT, 'short'));
      return '';
    } catch (e) { return ''; }
  }

  /* №190: подстановка имени гарантированно здесь — чат не обязан подменять {N} */
  function fillN43(t) {
    try {
      var nm43 = curName();
      if (!nm43) {
        var pr43 = get();
        var gp43 = (pr43 && pr43.gender) ? String(pr43.gender).toLowerCase().charAt(0) : '';
        nm43 = (gp43 === 'ж') ? 'сударыня' : 'сударь';
      } else {
        nm43 = nm43.replace(/\S+/g, function (w) { return w.charAt(0).toUpperCase() + w.slice(1); });
      }
      return String(t || '').replace(/\{N\}/g, nm43).replace(/\{A\}/g, nm43);
    } catch (eFN43) { return String(t || ''); }
  }

  /* ---------- конструкторъ ДОБИВОКЪ (зовется изъ post103) ---------- */
  function buildSuffix(q, out) {
    try {
      out = String(out || '');
      var s = String(q || '');
      var p = get(), ep = p.eraPlay || {}, ps = p.psyche || {}, tm = p.timing || {};
      var now = Date.now();
      var flags = ep.flags || {};
      var vf = (window.__zaharVisitFlags43 = window.__zaharVisitFlags43 || {});
      var hasOrth = ORTH_RE.test(s), hasVocab = VOCAB_RE.test(s);
      var mTw = TELE_RE.exec(s);
      var hour = new Date().getHours(), dow = new Date().getDay();
      var season = seasonNow();
      var post = '', mark = '';
      /* 2-й приоритетъ: подыгрываніе эпохѣ (одноразовые пасхалки) */
      if (hasOrth && !flags.orthSaid) { post = rotPick(POST_ERA_ORTH, 'orth'); mark = 'orthSaid'; }
      else if (flags.matrixDrop && !flags.dropSaid) { post = rotPick(POST_ERA_DROP, 'drop'); mark = 'dropSaid'; }
      else if (hasVocab && !flags.vocabSaid) { post = rotPick(POST_ERA_VOCAB, 'vocab'); mark = 'vocabSaid'; }
      else if (mTw && !flags.teleSaid) { post = rotPick(POST_ERA_TELE, 'tele'); mark = 'teleSaid'; }
      /* 3-й: заморския словеса (интернетъ, ботъ, телефонъ...) — первый разъ непременно, далее 35% */
      else if (MODERN_RE.test(s) && (!flags.modernSaid || Math.random() < 0.35)) {
        post = rotPick(POST_MODERN, 'modern'); mark = 'modernSaid';
      }
      /* 5-й: воскресенье (раз за визитъ) */
      else if (dow === 0 && !vf.sunday) {
        var age = p.age || 0;
        if (age > 40) post = POST_SUNDAY.senior;
        else if (season === 'warm') post = POST_SUNDAY.season;
        else if (hour < 12) post = POST_SUNDAY.morning;
        else if (hour < 18) post = POST_SUNDAY.day;
        else post = POST_SUNDAY.evening;
        mark = 'sunday'; vf.sunday = now;
      }
      /* 5-й: аномалія графика (раз за визитъ) */
      else if (!vf.anomaly) {
        var dayW = 0, nightW = 0;
        for (var h = 0; h < 24; h++) {
          var c = (tm.hoursHist && tm.hoursHist[h]) || 0;
          if (h >= 9 && h <= 18) dayW += c; if (h >= 22 || h <= 5) nightW += c;
        }
        var isNight = (hour >= 22 || hour < 5), isMorning = (hour >= 5 && hour < 11);
        var sessLen = tm.sessionStart ? Math.round((now - tm.sessionStart) / 60000) : 0;
        if (sessLen >= 45) post = POST_ANOMALY.overlong;
        else if (isNight && dayW > nightW * 2) post = rotPick(POST_ANOMALY.dayNight, 'dn');
        else if (isMorning && nightW > dayW * 2) post = POST_ANOMALY.nightMorning;
        else if (dow === 0 || dow === 6) {
          var bW = 0, wW = 0;
          for (var d2 = 0; d2 < 7; d2++) { var c2 = (tm.dowHist && tm.dowHist[d2]) || 0; if (d2 === 0 || d2 === 6) wW += c2; else bW += c2; }
          if (bW > wW * 2) post = POST_ANOMALY.weekdayHoliday;
        }
        if (post) { mark = 'anomaly'; vf.anomaly = now; }
      }
      if (window.__zaharTail11) post = '';
      if (/^\s*(научи|забудь|забыть|проверка|тетрадь|да|нет|ок|ясно|ладно|понятно|спасибо)(?=[\s,.!?;:]|$)/i.test(s.trim())) post = '';
      if (post) {
        window.__zaharTail11 = true;  /* одна добивка на ходъ — байки и прочее откладываются */
        if (mark && ep.flags) { ep.flags[mark] = now; p.eraPlay = ep; save(curKey(), p); }
        return out + ' ' + fillN43(post);
      }
      /* токены {RHYTHM}/{PACE}/{PORTRAIT} — если встрѣчаются въ ответѣ */
      if (out.indexOf('{RHYTHM}') >= 0 || out.indexOf('{PACE}') >= 0 || out.indexOf('{PORTRAIT}') >= 0) {
        var tm2 = p.timing || {}, tg2 = p.telegraph || {};
        var hh = tm2.hoursHist || [], sumH = 0; for (var i = 0; i < 24; i++) sumH += hh[i] || 0;
        var nh = 0; for (var j = 22; j <= 23; j++) nh += hh[j] || 0; nh += hh[0] || 0;
        var rhythm = (tm2.streakDays >= 3 ? 'ходите исправно, который день кряду' : (nh * 2 > sumH ? 'на линію выходите чаще въ ночную смѣну' : 'держите связь въ дневную пору'));
        var avg2 = meanArr(tg2.charLens);
        var pace = (avg2 && avg2 < 20 ? 'пишете сжато, бережете казенный тарифъ' : (avg2 > 45 ? 'въ депешахъ не суетитесь, словомъ владеете обстоятельно' : 'пишете въ мѣру, ровно'));
        /* №44: портретъ живой речью 1896 года, не выпиской изъ тетради */
        var portrait = 'человѣкъ ' +
          (ps.tempo <= -4 ? 'скорой руки, въ депешахъ не мешкаете' : (ps.tempo >= 4 ? 'степенный да обстоятельный' : 'въ рѣчи ровный, безъ суеты')) + ', ' +
          (ps.focus <= -4 ? 'строгаго дѣла — лишнихъ словъ на вѣтеръ не бросаете' : (ps.focus >= 4 ? 'собесѣдникъ душевный, къ доброй бесѣдѣ расположенный' : 'и къ дѣлу годный, и потолковать не прочь')) + ', ' +
          (ps.temper <= -4 ? 'нраву строгаго да пытливаго, всякій фактъ на зубъ пробуете' : (ps.temper >= 4 ? 'живой да горячій, съ искрой въ глазѣ' : 'уравновѣшеннаго нрава')) +
          (p.eraPlay && p.eraPlay.orthHits > 0 ? '; а еще слогомъ владеете по-старинному, съ ятемъ да еромъ — любо-дорого на лентѣ глядѣть' : '');
        out = out.replace(/\{RHYTHM\}/g, rhythm).replace(/\{PACE\}/g, pace).replace(/\{PORTRAIT\}/g, portrait);
      }
      return out;
    } catch (e) { return String(out || ''); }
  }

/* эт.12д: единый рендеръ тетради — прехватъ въ pre103, заглушекъ болѣе нѣтъ */
function renderNotebook(isFull) {
  try {
    var p = get();
    var full = p.name ? (p.name + (p.patronym ? ' ' + p.patronym : '')) : (String(window.ZAHAR_USER_NAME || '') || 'безыменный гость');
    var age = p.ageTxt || (p.age ? p.age : '');
    var pol = p.gender === 'f' ? 'женска пола' : (p.gender === 'm' ? 'мужеска пола' : 'не записалъ');
    var st = p.station || 'Барнаулъ';
    var city = p.city || '';
    var vis = String(p.visits || 0);
    if (!isFull) {
      var tops3 = ['—', '—', '—'];
      var arrN = [];
      if (p.topics) for (var tk in p.topics) { var ob = p.topics[tk]; arrN.push([tk, (ob && typeof ob === 'object') ? (ob.n || 0) : (ob || 0)]); }
      arrN.sort(function (a, b) { return b[1] - a[1]; });
      for (var ti = 0; ti < 3; ti++) if (arrN[ti]) tops3[ti] = arrN[ti][0] + ' (' + arrN[ti][1] + ')';
      var cat = 'покуда пусто';
      if (p.catches && p.catches.length) cat = p.catches[p.catches.length - 1].fish + (p.catches[p.catches.length - 1].kg ? ' — ' + p.catches[p.catches.length - 1].kg + ' кг.' : '');
      var _pnB = patClean(p.name);
      var _patR = String(p.patronym || '').replace(/\s*[а-яё]+(?:вич|ович|евич|ична|инична|евна|овна|вна|ич)[ъь]?/gi, '').trim();
      if (_patR && _pnB.toLowerCase().endsWith(_patR.toLowerCase())) _patR = '';
      full = ((_pnB || String(p.name || '').trim()) + (_patR ? ' ' + _patR : '')) || (String(window.ZAHAR_USER_NAME || '') || 'безыменный гость');
      return 'Роспись по тетради, {N}: имя ваше — ' + full + (age ? ', возрастъ — ' + age : '') + ', полъ — ' + pol + ', станція — ' + st + (city ? ', городъ проживания — ' + city : '') + ', визитовъ — ' + vis + '. Записалъ: ' + tops3[0] + ', ' + tops3[1] + ', ' + tops3[2] + '. Уловъ послѣдній: ' + cat + '. Къ подробностямъ — «тетрадь подробную» изволите.';
    }
    var L2 = [];
    L2.push('Подробная роспись тетради, {N}:');
    L2.push('— имя ваше: ' + full + (age ? '; возрастъ — ' + age : '; возрастъ покуда не докладывали') + '; полъ — ' + pol + ';');
    L2.push('— станція — ' + st + '; городъ проживания — ' + (city || 'не указанъ') + '; визитовъ по счёту — ' + vis + ';');
    var arrN2 = [];
    if (p.topics) for (var tk2 in p.topics) { var ob2 = p.topics[tk2]; arrN2.push([tk2, (ob2 && typeof ob2 === 'object') ? (ob2.n || 0) : (ob2 || 0)]); }
    arrN2.sort(function (a, b) { return b[1] - a[1]; });
    L2.push('— Всѣ темы: ' + (arrN2.length ? arrN2.map(function (x) { return x[0] + ' (' + x[1] + ')'; }).join(', ') : 'покуда ни одной') + ';');
    if (p.subtopics && typeof p.subtopics === 'object') {
      var subs = Object.keys(p.subtopics).sort(function (a, b) { return (p.subtopics[b] || 0) - (p.subtopics[a] || 0); }).slice(0, 5);
      if (subs.length) L2.push('— подтемы: ' + subs.map(function (sk) { return sk + ' — ' + p.subtopics[sk] + ' разъ'; }).join('; ') + ';');
    }
    if (p.catches && p.catches.length) {
      L2.push('— уловы (' + p.catches.length + '): ' + p.catches.slice(-6).reverse().map(function (c) { return c.fish + (c.kg ? ' — ' + c.kg + ' кг.' : '') + ' (' + (new Date(c.t).getDate()) + '-е)'; }).join('; ') + ';');
    } else L2.push('— улововъ покуда не записалъ;');
    var taught = 0;
    try { ['zahar_learned_v1', 'zahar_dict_v1'].forEach(function (kk) { var tp = JSON.parse(localStorage.getItem(kk) || 'null'); if (Array.isArray(tp)) taught += tp.length; else if (tp) for (var kk2 in tp) if (tp[kk2]) taught++; }); } catch (eTnb) {}
    L2.push('— словъ на полкахъ: ' + (taught ? String(taught) : 'покуда ни единаго') + ';');
    try { var pp = JSON.parse(localStorage.getItem('zahar_prefs101') || 'null'); if (pp && pp.pref) L2.push('— вкусъ вашъ: ' + String(pp.pref) + ';'); } catch (eLn) {}
    var tm2 = p.timing || {}, tg2 = p.telegraph || {}, ps2 = p.psyche || {};
    var hh = tm2.hoursHist || [], sumH = 0; for (var i = 0; i < 24; i++) sumH += hh[i] || 0;
    var nh = 0; for (var j = 22; j <= 23; j++) nh += hh[j] || 0; nh += hh[0] || 0;
    var rhythm = (tm2.streakDays >= 3 ? 'ходите исправно, который день кряду' : (nh * 2 > sumH ? 'на линію выходите чаще въ ночную смѣну' : 'держите связь въ дневную пору'));
    var avg2 = 0; if (tg2.charLens && tg2.charLens.length) { for (var a2 = 0; a2 < tg2.charLens.length; a2++) avg2 += tg2.charLens[a2]; avg2 = Math.round(avg2 / tg2.charLens.length); }
    var pace = (avg2 && avg2 < 20 ? 'пишете сжато, бережете казенный тарифъ' : (avg2 > 45 ? 'въ депешахъ не суетитесь, словомъ владеете обстоятельно' : 'пишете въ мѣру, ровно'));
    var portrait = 'человѣкъ ' +
      (ps2.tempo <= -4 ? 'скорой руки, въ депешахъ не мешкаете' : (ps2.tempo >= 4 ? 'степенный да обстоятельный' : 'въ рѣчи ровный, безъ суеты')) + ', ' +
      (ps2.focus <= -4 ? 'строгаго дѣла — лишнихъ словъ на вѣтеръ не бросаете' : (ps2.focus >= 4 ? 'собесѣдникъ душевный, къ доброй бесѣдѣ расположенный' : 'и къ дѣлу годный, и потолковать не прочь')) + ', ' +
      (ps2.temper <= -4 ? 'нраву строгаго да пытливаго, всякій фактъ на зубъ пробуете' : (ps2.temper >= 4 ? 'живой да горячій, съ искрой въ глазѣ' : 'уравновѣшеннаго нрава')) +
      (p.eraPlay && p.eraPlay.orthHits > 0 ? '; а еще слогомъ владеете по-старинному, съ ятемъ да еромъ — любо-дорого на лентѣ глядѣть' : '');
    L2.push('— характеръ записалъ: ' + rhythm + '; ' + pace + '; ' + portrait + '.');
    return L2.join(' ');
  } catch (eRN) { return 'Веду я тетрадь, {N}: полка моя отставала — покуда по памяти. Извольте спрашивать дѣлом.';
  }
}
window.ZAHAR_PROFILE = {
  version: VERSION,
  renderNotebook: renderNotebook,
    modernReply: function () { try { return fillN43(rotPick(POST_MODERN, 'modern')); } catch (eMR189) { return ''; } },
  setTrust: setTrust,
  get: get, noteTheme: noteTheme, noteManner: noteManner, noteVisitIfNeeded: noteVisitIfNeeded,
  noteCatch: noteCatch, noteFact: noteFact, notePerson: notePerson, merge: merge, noteCity: noteCity, rekeyFrom: rekeyFrom,
  tops: function (n) { return tops(get(), n || 3); },
  dump: dump, erase: erase, card: card
};
/* №43: Единый пульт настроения — публичное API для всѣх слоевъ */
window.ZAHAR_PROFILE.noteMsg = noteMsg;
window.ZAHAR_PROFILE.mood = mood;
window.ZAHAR_PROFILE.buildPrefix = buildPrefix;
window.ZAHAR_PROFILE.buildSuffix = buildSuffix;

// Обёртка надъ ZAHAR_ASK: тему, манеру и визитъ пишемъ на каждый ходъ (гость -> Захаръ)
function hookAsk() {
  if (window.__zhpHook) return true;
  if (typeof window.ZAHAR_ASK !== 'function') return false;
  window.__zhpHook = true;
  var orig = window.ZAHAR_ASK;
  window.ZAHAR_ASK = function (q) {
    /* №189: тетрадный перехватъ на самомъ входѣ (решеніе Б) */
    try {
      var _nbQ = String(q || '').trim().toLowerCase();
      if (/^\s*(?:покажи\s+)?(?:подробн[а-яё]*\s+тетрад[а-яё]*|тетрад[а-яё]*(?:\s+подробн[а-яё]*)?|досье)(?=$|[\s,.!?;:])/.test(_nbQ) || /^(?:что ты про меня записал|что про меня записал|что у тебя в тетради|что знаешь обо мне)(?:\s|$|[,.!?;:])/.test(_nbQ)) {
        var _nbOut = renderNotebook(/подробн/.test(_nbQ));
        var _pNb = get();
        var _nNb = (_pNb.name ? (_pNb.name + (_pNb.patronym ? ' ' + _pNb.patronym : '')) : (String(window.ZAHAR_USER_NAME || '') || 'сударь'));
        var _aNb = _pNb.patronym || 'сударь';
        _nbOut = _nbOut.split('{N}').join(_nNb).split('{A}').join(_aNb);
        if (String(window.ZAHAR_USER_GENDER || '') === 'f') _nbOut = _nbOut.replace(/сударь/g, 'сударыня');
        try { noteVisitIfNeeded(); noteManner(String(q || '')); } catch (eNbM) {}
        return Promise.resolve(_nbOut);
      }
    } catch (eNbHook189) {}
    var th = '';
    try { noteVisitIfNeeded(); noteManner(String(q || '')); th = noteTheme(String(q || '')); } catch (e) {}
    var res = orig.apply(this, arguments);
    if (!th && res && typeof res.then === 'function') {
      res.then(function () { try { semanticTheme(q); } catch (e3) {} }, function () {});
    }
    return res;
  };
  console.info(TAG + ' тетрадь при проводѣ: каждое слово записывается');
  return true;
}
// Сліяніе при представленье: обёртка надъ zaharSetName
function hookName() {
  var f = window.zaharSetName;
  if (typeof f !== 'function' || f.__zhp) return false;
  var wrapped = function (n) { var r = f.apply(this, arguments); try { merge(String(n || '')); } catch (e) {} return r; };
  wrapped.__zhp = true;
  window.zaharSetName = wrapped;
  console.info(TAG + ' ловецъ имени при тетради: представился — тетрадь слита');
  return true;
}
var tries = 0;
(function wait() {
  var a = hookAsk(), b = hookName();
  if ((!a || !b) && ++tries < 40) setTimeout(wait, 500);
})();
})();

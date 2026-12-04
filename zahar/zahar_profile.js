// zahar_profile.js — тетрадь наблюдений Захара (эт.11: имя изъ ZAHAR_USER_NAME; сліяніе temp-тетради при визитѣ)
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
console.info(TAG + ' эт.11 на посту: тетрадь наблюдений открывается (имя изъ ZAHAR_USER_NAME, сліяніе при визитѣ)');

var VERSION = 'эт.11';
var KEY_TMP = 'zahar_guest__temp';
var DAY = 864e5, COOL = 14 * DAY; // остываніе: за каждыя 14 дней простоя минусъ баллъ
var VISIT_GAP = 30 * 60 * 1000;   // визитъ: пауза болѣе получаса — новый визитъ

function normName(n) { return String(n || '').replace(/[^а-яёa-z]/gi, '').toUpperCase(); }
function base(n) { return 'zahar_guest_' + normName(n); }

function empty() {
  return {
    v: VERSION, name: '', gender: '', patronym: '', age: 0, ageTxt: '', station: '',
    topics: {},                                  // тема -> {n: баллы, last: время}
    manner: { polite: 0, simple: 0, rude: 0, ty: 0, vy: 0, lens: [], words: {} },
    catches: [],                                 // {fish, kg, t}
    facts: {},                                   // служба, знакомые, мѣста...
    visits: 0, visitsLog: [], lastVisit: 0, lastSeen: 0, trust: 0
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
  'звѣзды': /зв[еѣ]зд|созв[еѣ]зд|сіріус|сириус|оріон|орион|плеяд|стожар|волосожар|сіян[іи]|сиян|комет|метеор|планет|вег[ау]|кассіоп|кассиоп|близнец|сатурн|юпітер|юпитер|альтаир|денеб|регул|полынн|про марс|марс(а|е|у|ом)|меркур|вечерниц|утренниц/i,
  'природа': /лун|полнолун|новолун|звезд|тайг|звѣр|белк|собол|птиц/i,
  'трактиръ': /трактир/i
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
function noteTheme(q) {
  try {
    var s = String(q || ''); if (!s.trim()) return '';
    var hit = '';
    for (var t in THEMES) { if (THEMES[t].test(s)) { hit = t; break; } }
    if (!hit) return '';
    bump(hit);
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
function noteFact(key, val) {
  try {
    var p = get(); p.facts[String(key)] = String(val || ''); save(curKey(), p);
    console.info(TAG + ' въ тетрадь: ' + key + ' = ' + val);
  } catch (e) {}
}
function notePerson(name, patronym, age, gender, station) {
  try {
    var p = get(), ch = false;
    if (name) { p.name = String(name); ch = true; }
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

window.ZAHAR_PROFILE = {
  version: VERSION,
  setTrust: setTrust,
  get: get, noteTheme: noteTheme, noteManner: noteManner, noteVisitIfNeeded: noteVisitIfNeeded,
  noteCatch: noteCatch, noteFact: noteFact, notePerson: notePerson, merge: merge,
  tops: function (n) { return tops(get(), n || 3); },
  dump: dump, erase: erase, card: card
};

// Обёртка надъ ZAHAR_ASK: тему, манеру и визитъ пишемъ на каждый ходъ (гость -> Захаръ)
function hookAsk() {
  if (window.__zhpHook) return true;
  if (typeof window.ZAHAR_ASK !== 'function') return false;
  window.__zhpHook = true;
  var orig = window.ZAHAR_ASK;
  window.ZAHAR_ASK = function (q) {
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

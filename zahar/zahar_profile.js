/* === Сборка №148 (22.12.2026): аудитъ орфографіи — «ё» въ рѣчи Захара нѣтъ (только нормализация и регэкспы); измененийъ логики нѣтъ. === */
/* === Сборка №146 (21.12.2026): ежели ружье ужѣ въ тетради — планы покупки («купить РЬЖЬЁ») гасятся въ load/factWeave98/renderNotebook/zaharPlanClean140; орфографія безъ «ё» въ рѣчи; имена «женой/мужем» въ стопѣ капитализаціи памятныхъ сроковъ. === */
/* === Хотфиксъ №140.1 (20.12.2026): «Телеграфъ Барнаулъ 1896» — чистка плановъ «рожь» → «ружье» (load/save/zaharPlanClean140), графа ружья съ фолбэкомъ на zahar_gun_139, дедупъ дня рожденія и имена съ заглавной въ памятныхъ срокахъ. === */
/* === Сборка №138 (20.12.2026): планы съ глаголомъ покупки (купить/приобрести/заказать) — напоминанье «купили ли, какъ собирались?» въ factWeave98 (полка plans), а не «сходили». === */
/* === Сборка №128/№129 (18.12.2026): хелпер ZaharWarmGate128 — врата добивокъ (мостикъ, барабаны,
   климатическая заметка): дѣловой/собранный гость (tempo|focus <= -4), дурное настроеніе и прогретая
   дорожка (__zaharWarm120 свежее 30 сек.) украшеній не получаютъ; врата ставятся по готовому тексту
   ДО списанія кулдауна — пулы не гаснутъ впустую. === */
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

var VERSION = '№44 v10 (7.12.2026): эт.14 — зачистка по прогону: анкетная лесенка, дисциплина добивокъ, анти-повторъ барабановъ, мостики въ тонкій настройкѣ, городъ въ тетради, дубль отчества и вѣсъ; прежніе правки: №44 v9 (7.12.2026): эт.13 — мостики ассоціативные и барабаны мыслей, якоря въ тетради; прежніе правки: №44 v8 (7.12.2026): эт.12з — тетрадь: краткая роспись — полное имя съ отчествомъ, городъ проживания графа, уловъ безъ двойной точки, концовка по чину; подтемы «раза/разъ»; прежніе правки: №44 v7 — эт.12е: NBHOOK+hookAsk, имена/отчества дореформенные, орфография батюшки; эт.12б — гейтъ командъ въ buildSuffix, слотъ добивки по Tail11 (феминизация «сударь/сударыня» при счетѣ)';
VERSION = VERSION + ' … №97: городъ по GeoIP въ syncGuest95, гейтъ вкуса въ tasteReply15 (глаголъ любви безъ «не»); прежніе правки: №96 Часть1: контрактъ украшеній (стейджингъ → валидация въ attach43 → коммитъ), анти-повторъ 30 въ карточкѣ гостя, кулдаунъ пуловъ 30 минутъ, гейты профиля, заморозка спец-событій, mood, отчество по фиксамъ 1.6';
var KEY_TMP = 'zahar_guest__temp';
var DAY = 864e5, COOL = 14 * DAY; // остываніе: за каждыя 14 дней простоя минусъ баллъ
var VISIT_GAP = 30 * 60 * 1000;   // визитъ: пауза болѣе получаса — новый визитъ

function normName(n) { /* №117-2: канон ключа карточки — первое слово, ѣ→е, і→и, безъ ъ/ь, верхний регистъ */ var x = String(n || '').trim().split(/\s+/)[0] || ''; return x.toLowerCase().replace(/ё/g, 'е').replace(/ѣ/g, 'е').replace(/і/g, 'и').replace(/[ъь]/g, '').replace(/[^а-яa-z0-9]/g, '').toUpperCase(); }
function patClean(n) { return String(n || '').trim().replace(/(?:\s+[а-яё]+(?:вич|ович|евич|ична|инична|евна|овна|вна|ич)[ъь]?)+\s*$/i, '').trim(); }
/* №140: прочистка мусорныхъ плановъ (фразы со словом «хочу»/«себе») — остаются только очищенныя намѣренія */
function zaharPlanClean140(raw) {
  try {
    var v = String(raw || '').trim(); if (!v) return '';
    var low = v.toLowerCase().replace(/ё/g, 'е').replace(/\s+/g, ' ');
    if (!/(?:^|\s)(?:хочу|хотелъ?|хотѣлъ?)(?:\s|$)/.test(low) && !/(?:^|\s)себ[ея](?:\s|$)/.test(low)) return v;
    var c = v.replace(/ё/g, 'е').replace(/^я\s+/i, '').replace(/^(?:хочу|хотелъ?|хотѣлъ?)\s+(?:себ[ея]\s+)?/i, '').replace(/^(?:хочу|хотелъ?|хотѣлъ?)\s+/i, '').replace(/\s+/g, ' ').trim();
    c = c.replace(/(^|[^а-яёіѣ])р[уьъ]ж[ьъ]?[еёюя]/gi, '$1ружье').replace(/(^|[^а-яёіѣ])рж[ьъ]?[еёюя]/gi, '$1ружье'); /* №140.1: опечатки «рьжье/ржье/ружья» — только въ «ружье», «рожь» въ чисткѣ болѣе не заводится */
    var _kb = c.match(/^(.+?)\s+(?:купить|куплю)$/i); if (_kb) c = 'купить ' + _kb[1];
    var _ok140 = (c && c.length >= 4 && /(?:^|\s)(?:купить|куплю|приобр|заказат|сходить|съездить|пойт[иѣ])/i.test(c.toLowerCase())); /* №140.1: врата прежде схлопыванія — «купить ружье» не гаснетъ */
    if (_ok140 && zaharGunRecorded146() && /(?:рьж|ржь|ружь|бердан|тулк)/i.test(c)) return ''; /* №146: ружье ужѣ въ тетради — старый план покупки мимо */
    if (/^(?:купить|куплю)\s+ружь[ея]$/i.test(c)) c = 'ружье';
    return _ok140 ? c : '';
  } catch (ePc140) { return ''; }
}
/* №146: ружье ужѣ записано въ тетрадь? — графа карточки (facts.gun / p.gun), карточки гостейъ или журналъ zahar_gun_139 */
function zaharGunRecorded146(p) {
  try {
    if (p && ((p.facts && p.facts.gun) || p.gun)) return true;
    try {
      var _ki146, _keys146 = [];
      for (_ki146 = 0; _ki146 < localStorage.length; _ki146++) {
        var _kn146 = localStorage.key(_ki146);
        if (_kn146 && /^zahar_guest_/.test(_kn146)) _keys146.push(_kn146);
      }
      for (var _kj146 = 0; _kj146 < _keys146.length; _kj146++) {
        var _c146 = JSON.parse(localStorage.getItem(_keys146[_kj146]) || 'null');
        if (_c146 && typeof _c146 === 'object' && ((_c146.facts && _c146.facts.gun) || _c146.gun)) return true;
      }
    } catch (eG146a) {}
    try {
      var _g146 = JSON.parse(localStorage.getItem('zahar_gun_139') || '[]');
      if (Array.isArray(_g146) && _g146.length) return true; /* №146: записи журнала — ружье въ тетради */
    } catch (eG146b) {}
    return false;
  } catch (eG146c) { return false; }
}
function base(n) { return 'zahar_guest_' + normName(n); }

/* №95 эт.2: синхронизація тетради — глобалы и тетрадь чата держатъ одно и то же */
function syncGuest95(p) {
  try {
    if (!p || typeof p !== 'object') return;
    try { splitPatron96(p); } catch (e96s) {} /* №96 1.6 */
    /* №130-3 (Багъ 5): отчество — съ прописной буквы (при каждой синхронизаціи) */
    try {
      if (p.patronym) {
        var _pt130 = String(p.patronym).trim();
        if (_pt130) p.patronym = _pt130.charAt(0).toUpperCase() + _pt130.slice(1).toLowerCase();
      }
    } catch (eP130) {}
    try { /* №97 2.3: свежій GeoIP обновляетъ городъ въ карточкѣ (отъ VPN къ Барнаулу) */
      var _g97c = window.__zaharGeo15;
      if (_g97c && _g97c.ok && !p.cityManual) {
        var _M97c = window.ZAHAR_MEMORY15;
        var _rus97 = null;
        if (_M97c) {
          var _low97 = String(_g97c.city || '').toLowerCase();
          if (_M97c.CITY_RUS15 && _M97c.CITY_RUS15[_low97]) _rus97 = _M97c.CITY_RUS15[_low97];
          else if (typeof _M97c.latToRus15 === 'function') _rus97 = _M97c.latToRus15(_g97c.city);
        }
        if (_rus97 && String(p.city || '').trim() !== String(_rus97).trim()) { p.city = _rus97; try { save(curKey(), p); } catch (eSv97c) {} }
      }
    } catch (eGc97) {}
    var _full95 = '';
    if (p.name) _full95 = String(p.name) + (p.patronym ? ' ' + String(p.patronym) : '');
    if (_full95) window.ZAHAR_USER_NAME = _full95;
    if (p.age) window.ZAHAR_USER_AGE = p.age;
    if (p.gender) window.ZAHAR_USER_GENDER = p.gender;
    /* №98 3.3: полъ по имени — сразу въ карточку (чтобы въ тетради не «не записалъ») */
    try {
      if (!p.gender && p.name) {
        var _nm98g = String(p.name).toLowerCase().replace(/ё/g, 'е').replace(/ъ/g, '');
        var _M98g = ['максим', 'иван', 'сергей', 'дмитрий', 'александр', 'николай', 'петр', 'михаил', 'владимир', 'андрей', 'алексей', 'илья', 'василий', 'григорий', 'константин', 'тихон', 'борис', 'евгений', 'георгий', 'юрий', 'павел', 'роман', 'федор', 'олег', 'виталий', 'валентин', 'валерий', 'степан', 'марк', 'анатолий', 'лев', 'захар'];
        var _F98g = ['анна', 'мария', 'ольга', 'екатерина', 'ирина', 'елена', 'татьяна', 'людмила', 'наталья', 'вера', 'надежда', 'любовь', 'софия', 'аксинья', 'дарья', 'марья', 'александра', 'варвара', 'клавдия'];
        if (_M98g.indexOf(_nm98g) >= 0) { p.gender = 'm'; save(curKey(), p); }
        else if (_F98g.indexOf(_nm98g) >= 0) { p.gender = 'f'; save(curKey(), p); }
      }
    } catch (eGnd98) {}
    if (p.station) window.ZAHAR_USER_STATION = p.station;
    var _sig95 = _full95 + '|' + (p.age || 0) + '|' + (p.gender || '') + '|' + (p.station || '');
    if (window.__syncSig95 === _sig95) return;
    window.__syncSig95 = _sig95;
    try {
      if (typeof window.zaharMemory === 'function') {
        var _mem95 = window.zaharMemory();
        if (_mem95 && _mem95.notebook) {
          if (_full95) _mem95.notebook.name = _full95;
          if (p.age) _mem95.notebook.age = p.age;
          if (p.gender) _mem95.notebook.gender = p.gender;
          if (p.station) _mem95.notebook.station = p.station;
          if (typeof window.zaharSaveNotebook === 'function') window.zaharSaveNotebook();
        }
      }
    } catch (eSg2) {}
  } catch (eSg1) {}
}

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
    psyche: { tempo: 0, focus: 0, temper: 0, kinship: 0, lastTone: 'neutral' },
    /* эт.13 №81: якоря мостиковъ и слотъ добивокъ */
    anchors: [], mood: '', decoHistory: [], poolCooldowns: {}, tail13: { type: '', lastTurn: -999, lastTurnD: -999, count: 0, dcount: 0, visitId: -1 },
    /* №98 Часть3: полки «Ультимативной Тетради» v1 */
    schemaVersion: 2, bio: [], interests: [], foodLikes: [], dislikes: [],
    people: [], plans: [], due: [], speech: { words: {} }, events: []
  };
}

/* №95 эт.2: словарь подтемъ вынесенъ на уровень IIFE — виден load(k) и noteTheme(q) */
var _SUB_NOM93 = { 'щук': 'щука', 'налим': 'налимъ', 'сорог': 'сорога', 'плотв': 'плотва', 'чебак': 'чебакъ', 'карас': 'карась', 'лещ': 'лещъ', 'яз': 'язь', 'елец': 'елецъ', 'судак': 'судакъ', 'окун': 'окунь', 'ерш': 'ершъ', 'сазан': 'сазанъ', 'пеляд': 'пелядь', 'стерля': 'стерлядь', 'осетр': 'осетръ', 'нельм': 'нельма', 'муксун': 'муксунъ', 'хариус': 'хариусъ', 'таймен': 'таймень', 'уклейк': 'уклейка', 'густер': 'густера', 'ружь': 'ружье', 'бердан': 'берданка', 'давлен': 'давленіе', 'влажн': 'влажность', 'мороз': 'морозъ', 'ветер': 'вѣтеръ', 'вѣтер': 'вѣтеръ', 'снег': 'снѣгъ', 'метель': 'метель', 'градус': 'градусы', 'осадк': 'осадки' };

function load(k) {
  try {
    var s = localStorage.getItem(k); if (!s) return null;
    var p = JSON.parse(s);
    if (!p || typeof p !== 'object') return null;
    if (p.name && typeof capName15 === 'function') { try { p.name = capName15(p.name); } catch (eL15c) {} } /* №87: регистръ имени при инициализации */
    if (!p.topics || typeof p.topics !== 'object') p.topics = {};
    if (!p.manner || typeof p.manner !== 'object') p.manner = empty().manner;
    if (typeof p.visits !== 'number') p.visits = 0;
    /* №124: пересевъ словъ — флагъ на карточкѣ, при загрузкѣ обнуляется (было на окнѣ — гасло разъ на сессію для всѣхъ карточекъ) */
    try { delete p.__wordsSeeded124; } catch (eWs124a) {}
    if (!p.visitsLog || !p.visitsLog.push) p.visitsLog = [];
    if (p.mood !== 'tired' && p.mood !== 'happy' && p.mood !== 'sad') p.mood = ''; /* №96 */
    if (!p.decoHistory || !p.decoHistory.push) p.decoHistory = []; /* №96 */
    if (!p.poolCooldowns || typeof p.poolCooldowns !== 'object') p.poolCooldowns = {}; /* №96 */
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
    /* эт.14 №82: имя безъ хвостовъ отечества (дубль «Максимъ Юрьевичъ Юрьевичъ» въ старыхъ тетрадяхъ) */
    if (p.name && p.patronym && typeof patClean === 'function') { var _pc14 = patClean(String(p.name)); if (_pc14 !== p.name) p.name = _pc14; }
    /* эт.14 №82: городъ изъ станціи — графа жительства безъ пустоты (станція не техническая) */
    if (!p.city && p.station && !/^(?:Комп(?:ью|ю|ь)тер[ъь]?|Телефон[ъь]?|Интернет[ъь]?|Смартфон[ъь]?|Планшет[ъь]?)$/i.test(String(p.station).trim())) { p.city = String(p.station).trim(); p.__cityAuto14 = true; }
    /* №95 эт.2: миграція обрезанныхъ подтемъ — корень изъ словаря въ полное слово, счетчики слаживаются */
    try {
      if (p.subtopics && typeof p.subtopics === 'object') {
        var _mig95 = {}, _moved95 = false;
        for (var _sk95 in p.subtopics) {
          if (!Object.prototype.hasOwnProperty.call(p.subtopics, _sk95)) continue;
          var _cnt95 = Number(p.subtopics[_sk95]) || 0;
          var _ci95 = _sk95.indexOf(': ');
          var _pre95 = _ci95 >= 0 ? _sk95.slice(0, _ci95 + 2) : '';
          var _root95 = _ci95 >= 0 ? _sk95.slice(_ci95 + 2) : _sk95;
          var _full95 = _root95;
          if (_SUB_NOM93[_root95]) _full95 = _SUB_NOM93[_root95];
          else {
            for (var _rk95 in _SUB_NOM93) {
              if (Object.prototype.hasOwnProperty.call(_SUB_NOM93, _rk95) && _root95.indexOf(_rk95) === 0) { _full95 = _SUB_NOM93[_rk95]; break; }
            }
          }
          if (_full95 !== _root95) _moved95 = true;
          var _nk95 = _pre95 + _full95;
          _mig95[_nk95] = (_mig95[_nk95] || 0) + _cnt95;
        }
        if (_moved95) p.subtopics = _mig95;
      }
    } catch (eMig95) {}
    /* №98 Часть3: мягкая миграція карточекъ — полки «Ультимативной Тетради» безъ потери данныхъ */
    try {
      if (typeof p.schemaVersion !== 'number') p.schemaVersion = 1;
      if (!p.bio || !p.bio.push) p.bio = [];
      if (!p.interests || !p.interests.push) p.interests = [];
      if (!p.foodLikes || !p.foodLikes.push) p.foodLikes = [];
      if (!p.dislikes || !p.dislikes.push) p.dislikes = [];
      if (!p.people || !p.people.push) p.people = [];
      if (!p.plans || !p.plans.push) p.plans = [];
      if (!p.due || !p.due.push) p.due = [];
      try { /* №140: чистка мусорныхъ плановъ при загрузкѣ */
        if (p.plans && p.plans.push) {
          var _lp140 = [];
          for (var _li140 = 0; _li140 < p.plans.length; _li140++) {
            var _raw140l = String((p.plans[_li140] && p.plans[_li140].val) || p.plans[_li140] || '');
            if (/(?:^|[^а-я])рожь(?:[^а-я]|$)/i.test(_raw140l)) continue; /* №140.1: мусоръ прошлаго бага «рожь» — мимо */
            var _lv140 = zaharPlanClean140(_raw140l);
            if (_lv140) _lp140.push((p.plans[_li140] && typeof p.plans[_li140] === 'object') ? Object.assign({}, p.plans[_li140], { val: _lv140 }) : _lv140);
          }
          p.plans = _lp140;
        }
      } catch (eLp140) {}
      try { /* №146: ежели ружье ужѣ въ тетради — планы покупки прочь */
        if (p.plans && p.plans.push && zaharGunRecorded146(p)) {
          var _pl146l = p.plans.filter(function (f) { var v = String((f && f.val) || f || ''); return !/(?:рьж|ржь|ружь|бердан|тулк)/i.test(v); });
          if (_pl146l.length !== p.plans.length) { p.plans = _pl146l; try { save(k, p); } catch (eSv146a) {} }
        }
      } catch (eGp146) {}
      /* №103 п.4: починка старыхъ записей дня рожденія — «сентябра» → «сентября», дублей въ полкѣ не остаётся */
      try {
        if (p.due.length) {
          for (var _i103d = p.due.length - 1; _i103d >= 0; _i103d--) {
            var _e103d = p.due[_i103d];
            var _val103d = (_e103d && typeof _e103d === 'object') ? String(_e103d.val || '') : String(_e103d || '');
            if (_val103d.indexOf('сентябр') >= 0) {
              var _nv103d = _val103d.replace(/сентябр(?:а|я{2,})(?=$|[^а-яё])/g, 'сентября'); /* №104 п.4: «сентябра» исправляемъ и «сентябряяя…» сворачиваемъ въ «сентября», нормальное «сентября» не трогаемъ */
              if (_e103d && typeof _e103d === 'object') _e103d.val = _nv103d; else p.due[_i103d] = _nv103d;
            }
            var _ev103d = (p.due[_i103d] && typeof p.due[_i103d] === 'object') ? String(p.due[_i103d].val || '') : String(p.due[_i103d] || '');
            for (var _j103d = 0; _j103d < _i103d; _j103d++) {
              var _ev2 = (p.due[_j103d] && typeof p.due[_j103d] === 'object') ? String(p.due[_j103d].val || '') : String(p.due[_j103d] || '');
              if (_ev2 && _ev2 === _ev103d) { p.due.splice(_i103d, 1); break; }
            }
          }
        }
      } catch (eDd103) {}
      if (!p.speech || typeof p.speech !== 'object' || !p.speech.words) p.speech = { words: {} };
      if (!p.events || !p.events.push) p.events = [];
      if (p.schemaVersion < 2) p.schemaVersion = 2;
      if (p.schemaVersion < 3) { /* №99: миграція — интересы изъ полки вкуса на свою полку */
        try {
          var _mv99 = (p.foodLikes || []).filter(function (x) { return ult98classify98(x && typeof x === 'object' ? x.val : x) === 'interest'; });
          if (_mv99.length) {
            p.foodLikes = (p.foodLikes || []).filter(function (x) { return ult98classify98(x && typeof x === 'object' ? x.val : x) !== 'interest'; });
            _mv99.forEach(function (x) { var v = (x && typeof x === 'object' ? x.val : x); if (v && !(p.interests || []).some(function (y) { return String(y && typeof y === 'object' ? y.val : y).toLowerCase() === String(v).toLowerCase(); })) p.interests.push({ val: String(v), t: Date.now(), use: 0 }); });
          }
        } catch (eMv99) {}
        p.schemaVersion = 3;
      }
    } catch (eMig98) {}
    return p;
  } catch (e) { return null; }
}
function save(k, p) {
  try {
    p.v = VERSION; p.lastSeen = Date.now();
    try { /* №123: чистка плановъ — «РЬЖЬЁ» и дубли мимо */
      if (p && p.plans && p.plans.push) {
        var _seen123p = {}, _keep123p = [], _gunKept123 = false;
        for (var _pi123 = 0; _pi123 < p.plans.length; _pi123++) {
          var _pl123 = String((p.plans[_pi123] && p.plans[_pi123].val) || p.plans[_pi123] || '').trim();
          if (/(?:^|[^а-я])рожь(?:[^а-я]|$)/i.test(_pl123)) continue; /* №140.1: мусоръ прошлаго бага «рожь» — мимо */
          var _norm123p = _pl123.toLowerCase().replace(/ё/g, 'е').replace(/[ъь]/g, '').replace(/\s+/g, ' ');
          var _plClean140 = zaharPlanClean140(_pl123);
          if (!_plClean140) continue; /* №140: мусоръ мимо */
          if (_plClean140 !== _pl123) {
            _pl123 = _plClean140;
            _norm123p = _pl123.toLowerCase().replace(/ё/g, 'е').replace(/[ъь]/g, '').replace(/\s+/g, ' ');
          }
          if (!_norm123p) continue;
          if (_norm123p === 'ружье' || _norm123p === 'ружья' || _norm123p === 'ружя' || _norm123p === 'рже' || _norm123p === 'рьжье') {
            /* №124: первую ружейную запись оставляемъ съ исправленной опечаткой («рьжье/рже», «ружья»/«ружя» после снятя еровъ → «ружье»), дубли — мимо */
            if (!_gunKept123) {
              _gunKept123 = true; _seen123p['ружье'] = true;
              var _src123g = p.plans[_pi123];
              _keep123p.push((_src123g && typeof _src123g === 'object') ? Object.assign({}, _src123g, { val: 'ружье' }) : 'ружье');
            }
            continue;
          }
          if (_seen123p[_norm123p]) continue;
          _seen123p[_norm123p] = true; _keep123p.push(p.plans[_pi123]);
        }
        p.plans = _keep123p;
      }
    } catch (ePC123) {}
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
  /* №89: городъ при старте — подхватъ изъ GeoIP-сценарія, разъ въ тетради пусто */
  try {
    if (!p.city && window.__zaharGeo15 && window.__zaharGeo15.ok && window.ZAHAR_MEMORY15 && typeof window.ZAHAR_MEMORY15.geoScenario15 === 'function') {
      var _sc89g = window.ZAHAR_MEMORY15.geoScenario15(window.__zaharGeo15);
      if (_sc89g && _sc89g.city) { p.city = String(_sc89g.city); save(k, p); }
    }
  } catch (eCity89) {}
  /* эт.14 №82: городъ изъ станціи — сохраненіе въ тетради (разъ при въходѣ) */
  try { if (p.__cityAuto14) { delete p.__cityAuto14; save(k, p); } } catch (eCA14) {}
  try { if (p.name) syncGuest95(p); } catch (eSync95) {}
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
  'погода': /погод|градус|мороз|тепло|холод|ветер|давлен|температур|снег|дожд|метель|влажн|гроз/i, /* №93: влажность и гроза въ погоду */
  'город': /город|строят|построили|лесопилк|пристан|базар|улиц|барнаул/i,
  'чай': /чай|самовар|сорт/i,
  'служба': /служб|жалован|контора|шеф|работ|телеграф/i,
  'лексикон': /словечк|лексикон|что значит/i,
  /* №130-3 (Багъ 3): тема «театръ» — прежде выпавшая; имя свободно, столкновеній нѣтъ */
  'театръ': /театр/i,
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
/* №130-3 (Багъ 4): приглаживаніе опечатокъ въ депешѣ передъ распознаваньемъ темы.
   Оригиналъ словъ гостя (speech.words) не трогается — глажится только копія для темы. */
function fuzzyNormalize98(s) {
  var x = String(s || '');
  try {
    x = x.replace(/(^|[^а-яёіѣА-ЯЁІѢ])(?:рьж|ржь)(?=[а-яёіѣ])/g, '$1ружь'); /* рьжьё/ржьё → ружьё */
    x = x.replace(/(^|[^а-яёіѣА-ЯЁІѢ])завтроа(?=$|[^а-яёіѣА-ЯЁІѢ])/g, '$1завтра');
    x = x.replace(/(^|[^а-яёіѣА-ЯЁІѢ])завтро(?=$|[^а-яёіѣА-ЯЁІѢ])/g, '$1завтра');
  } catch (eF98) {}
  return x;
}
function noteTheme(q) {
  try {
    var s = String(q || ''); if (!s.trim()) return '';
    try { s = fuzzyNormalize98(s); } catch (eF98b) {} /* №130-3: вызовъ въ началѣ тѣла */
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
            /* №93: корень подтемы — въ полное слово именительнаго падежа */
            /* №95 эт.2: словарь подтемъ вынесенъ на уровень IIFE — виден load(k) и noteTheme(q) */
            var _root93 = m2[0].toLowerCase();
            var _full93 = _root93;
            for (var _sk93 in _SUB_NOM93) if (_root93.indexOf(_sk93) === 0) { _full93 = _SUB_NOM93[_sk93]; break; }
            var sk2 = hit + ': ' + _full93;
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
    p.mood = ''; /* №96: настроеніе сбрасывается съ новымъ визитомъ */
    p.visitsLog.push({ t: now, h: new Date(now).getHours() });
    if (p.visitsLog.length > 60) p.visitsLog = p.visitsLog.slice(-60);
    var who = curName() ? curName() : 'безыменный гость';
    console.info(TAG + ' визитъ: ' + who + ' (' + p.visits + '-й) — тетрадь открыта');
    try { ['bio','interests','foodLikes','dislikes','people','plans','due','events'].forEach(function (k99v) { (p[k99v] || []).forEach(function (f) { if (f && f.use) f.use = 0; }); }); } catch (eUse99) {} /* №99: полки гасятся */
    save(curKey(), p);
  } catch (e) {}
}

// Дѣла: уловъ и факты
function noteCatch(fish, kg) {
  try {
    var p = get(); var _kg14 = Math.round((Number(kg) || 0) * 100) / 100; /* эт.14 №82: вѣсъ — два знака */
    p.catches.push({ fish: String(fish || ''), kg: _kg14, t: Date.now() });
    if (p.catches.length > 30) p.catches = p.catches.slice(-30);
    save(curKey(), p);
    console.info(TAG + ' уловъ записанъ: ' + (fish || '') + (_kg14 ? ', ' + String(_kg14).replace('.', ',') + ' кг.' : '') + ' (всего: ' + p.catches.length + ')');
  } catch (e) {}
}
/* эт.12д: городъ гостя — отдельное поле, въ тетради */
/* эт.15 №87: нормализация регистра имени — первая буква заглавная, остальные строчные, ъ на согласномъ концѣ */
function capName15(s) {
  try {
    var _s15 = String(s || '').trim();
    if (!_s15) return _s15;
    _s15 = _s15.charAt(0).toUpperCase() + _s15.slice(1).toLowerCase();
    if (/[бвгджзйклмнпрстфхцчшщ]$/i.test(_s15)) _s15 += 'ъ';
    return _s15;
  } catch (e15c) { return String(s || ''); }
}

/* ============================================================
   №99: единый классификаторъ вкусовъ и увлеченій + стражъ имени
   ============================================================ */
var ULT99_INT_X_RE = /(?:^|[^а-яеіѣ])(?:бан[июя])(?:[^а-яеіѣ]|$)/i;
var ULT99_FOOD_X_RE = /(?:^|[^а-яеіѣ])(?:ча[йюя]|картошк|картофел|пенк|молочн|карас|икр|сушк|ватрушк|пив)(?:[ауыеойиюя])?(?:[^а-яеіѣ]|$)/i; /* №100: основа «молочн» — «молочную пенку» въ полкѣ целикомъ */
function ult99mt(R, t) {
  try { R.lastIndex = 0; var m = R.exec(t); if (!m) return false;
    var rest = t.slice(m.index + m[0].length);
    return !rest || /[ауыеоиияю]/.test(rest.charAt(0));
  } catch (eM99) { return false; }
}
function ult98classify98(s) {
  try {
    var w = String(s || '').toLowerCase().replace(/ё/g, 'е').replace(/ѣ/g, 'е').replace(/[ъь]+$/, '');
    if (!w) return null;
    if (/(?:который|которая|которое|которую|такое|такой|такая|вообще|значит)/.test(w)) return null;
    var toks = w.split(/[^а-яеіѣ]+/).filter(Boolean);
    for (var i = 0; i < toks.length; i++) {
      var t = toks[i];
      var stem = t.replace(/(?:а|я|у|ю|ы|и|е|ой|ей|ий|ом|ем|ых|их|ам|ям|ою|ею)$/, '');
      if (stem.length < 3) stem = t;
      var cands = [t, stem, stem + 'а'];
      for (var j = 0; j < cands.length; j++) {
        if (ult99mt(ULT98_INTEREST_RE, cands[j]) || ult99mt(ULT99_INT_X_RE, cands[j])) return 'interest';
        if (ult99mt(ULT98_FOOD_RE, cands[j]) || ult99mt(ULT99_FOOD_X_RE, cands[j])) return 'food';
      }
    }
    return null;
  } catch (eCl99) { return null; }
}
/* №99: стражъ имени — въ тетрадь идутъ только имена */
var NAME_OK99 = /(?:^|[^а-яеіѣ])(?:павел|кирилл|михаил|даниил|гавриил|самуил|максим|яким|серафим|иоаким|артем|игнат|никита|данила|мила|вася|савва|лев)[ъь]?$/i;
var NAME_BAD99 = /(?:^|[^а-яеіѣ])(?:привет|здравствуй|здравія|спасибо|пожалуйста|покорно|извольте|позвольте|свиданія|пока|доброе|добрый|добры|хорошо|ладно|ага|да|нет|сейчас|сегодня|вчера|завтра|скоро|быстро|немедленно|погод|мороз|ветер|ветр|дожд|снег|морз|депеш|телеграф|аппарат|ключ|бланк|лент|самовар|трактир|купец|сударь|сударын|барышн|мужчин|женщин|парен|девушк|казенн|станц|заболел|который|которая|которое|которую|такое|такой|такая|вообще|значит|дальше|проголод|заместител|устал|занят|болен|рад|готов|согласен|свободен|уверен|спеш|стуч|принос|пробега|проходит|проходят|сердц|голов|медвед|налив|барнаул|демидов)(?:[ауыеойиюя])?(?:[^а-яеіѣ]|$)/i;
function zaharNameGuard98(n) {
  try {
    var s = String(n || '').trim();
    if (!s || s.length < 2 || s.length > 24 || /[?!]/.test(s)) return false;
    var q = s.toLowerCase().replace(/ё/g, 'е').replace(/ѣ/g, 'е');
    if (/^(?:а\s+)?(?:ты|вы)(?:\s|$)/.test(q)) return false;
    if (/^(?:где|куда|когда|почему|зачем|откуда|отчего|как|кто|что|сколько|какой|какая|какое|какие)(?:\s|$)/.test(q)) return false;
    if (NAME_OK99.test(q)) return true;
    if (NAME_BAD99.test(q)) return false;
    var q2 = q.replace(/[ъь]/g, ''); /* №117-4c: глаголы 3-го лица — не имена */
    if (/^(?:прода[её]тъ?|торгуетъ?|говоритъ?|пишетъ?|ходитъ?|сидитъ?|стоитъ?|идетъ?|идётъ?|пошелъ?|пошёлъ?|живетъ?|живётъ?|работаетъ?|служитъ?|ловитъ?|клю[её]тъ?|беретъ?|берётъ?|делаетъ?|знаетъ?|можетъ?|хочетъ?|любитъ?|спитъ?|естъ?|пьетъ?|пьётъ?)$/i.test(q)) return false;
    if (/(?:у|ю|ем|им|ете|ите|ут|ют|ат|ят|л|ла|ли|лся|лась|ль|те|ешь|ишь|ает|ует|ит)$/.test(q2)) return false; /* №99: глагольные хвосты */
    return true;
  } catch (eNg99) { return false; }
}
function noteCity(c) {
  try { var p = get(); p.city = String(c || ''); save(curKey(), p); } catch (e) {}
}
function rekeyFrom(prevName) {
  try {
    var pk = prevName ? base(prevName) : null; if (!pk || pk === 'zahar_guest_') return;
    var old = load(pk); if (!old) return;
    var cur = get();
    ['patronym','age','ageTxt','gender','station','city','topics','subtopics','manner','catches','facts','visits','visitsLog','lastVisit','lastSeen','trust','timing','telegraph','eraPlay','psyche','anchors','tail13','bio','interests','foodLikes','dislikes','people','plans','due','speech','events'].forEach(function (kk) { if (old[kk] !== undefined) cur[kk] = old[kk]; });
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
      if (zaharNameGuard98(name)) { name = (typeof capName15 === 'function') ? capName15(name) : String(name); p.name = String(name); ch = true; } /* №99: стражъ имени */
      else { console.info(TAG + ' №99: имя отклонено — ' + String(name)); }
    }
    if (patronym) {
      /* №87: регистръ отчества — первая буква заглавная */
      try { patronym = String(patronym).trim(); if (patronym) patronym = patronym.charAt(0).toUpperCase() + patronym.slice(1).toLowerCase(); } catch (eCapP15) {}
      /* эт.15 №86: каноническую форму съ ятомъ не перезаписываемъ современной */
      var _pNew86 = String(patronym);
      var _pOld86 = String(p.patronym || '');
      if (_pOld86 && /[ѣі]/.test(_pOld86) && _pOld86.replace(/ѣ/g, 'е').replace(/і/g, 'и') === _pNew86.replace(/ѣ/g, 'е').replace(/і/g, 'и')) { /* канонъ держимъ */ }
      else { p.patronym = _pNew86; ch = true; }
    }
    if (age) { p.age = Number(age) || 0; p.ageTxt = String(age); ch = true; }
    if (gender) { p.gender = String(gender); ch = true; }
    if (station) {
      p.station = String(station); ch = true;
      /* эт.14 №82: городъ изъ станціи — графа жительства безъ пустоты */
      if (!p.city && !/^(?:Комп(?:ью|ю|ь)тер[ъь]?|Телефон[ъь]?|Интернет[ъь]?|Смартфон[ъь]?|Планшет[ъь]?)$/i.test(String(station).trim())) p.city = String(station).trim();
    }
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
      if (zaharNameGuard98(name)) p.name = String(name); /* №99: отказное имя не затираетъ старое */
      save(k, p); /* №130-3 (Багъ 1): накопленное безымянной тетради въписывается въ личную */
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
    'Тетрадь: ' + (p.name || 'Незнакомецъ'),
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
      /* №96: слотъ украшеній сбрасывается на новомъ ходѣ; mood по явнымъ триггерамъ */
      try { if (window.__zaharDecoStage96 && !window.__zaharTail11) window.__zaharDecoStage96 = null; } catch (e96slot) {}
      try {
        var _mq96 = String(s || '').toLowerCase();
        var _b96 = '(?:^|[^а-яёіѣ])';
        if (new RegExp(_b96 + '(устал|устала|вымотался|вымоталась)(?=$|[^а-яёіѣ])').test(_mq96)) p.mood = 'tired';
        else if (new RegExp(_b96 + '(грустно|тоскливо|тяжело|печально)(?=$|[^а-яёіѣ])').test(_mq96)) p.mood = 'sad';
        else if (new RegExp(_b96 + '(рад|рада|счастлив|счастлива|повезло)(?=$|[^а-яёіѣ])').test(_mq96)) p.mood = 'happy';
      } catch (e96mood) {}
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
      /* №98 Часть3: машина №1 — полки фактовъ */
      try { if (typeof ultimativeNote98 === 'function') ultimativeNote98(s); } catch (eUlt98c) {}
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

  /* ===== №96 Часть1: единый контракт украшений — стейджинг → валидация въ attach43 → коммитъ ===== */
  /* Одинъ ответъ = максимум одно украшеніе: слотъ черезъ window.__zaharDecoStage96 + window.__zaharTail11 */
  /* №122в-1: фасадъ надъ единым реестромъ — реальный реестръ въ window.ZAHAR_REFUSAL_RE (embed); фолбэкъ — старый базовый регексъ */
  var REJ_RE96 = {
    test: function (s) {
      try { if (window.ZAHAR_REFUSAL_RE && typeof window.ZAHAR_REFUSAL_RE.test === 'function') return window.ZAHAR_REFUSAL_RE.test(s); } catch (eR96w) {}
      return /Ключъ слабо стучитъ|внѣ моей компетенціи|не встрѣчалось|не освѣдомленъ|не свѣдомъ|не проходило|не в моей части|не слыхивали/i.test(s);
    }
  };
  function decoSlotFree96() { return !(window.__zaharTail11 || window.__zaharDecoStage96); }
  function decoMoodBad96() { try { var p = get(); return !!(p && (p.mood === 'tired' || p.mood === 'sad')); } catch (e) { return false; } }
  function decoTpl96(x, p) {
    var t = String(x || '');
    try {
      if (p && p.name) {
        if (p.patronym) { var full = p.name + ' ' + p.patronym; if (t.indexOf(full) >= 0) t = t.split(full).join('{N}'); }
        if (t.indexOf(p.name) >= 0) t = t.split(p.name).join('{N}');
      } else {
        t = t.replace(/сударын[яю]|судар[ьяю]/g, '{N}');
      }
    } catch (e) {}
    return t;
  }
  function decoStage96(kind, frag, meta) {
    try {
      if (!frag) return false;
      if (!decoSlotFree96()) return false;
      window.__zaharDecoStage96 = { kind: kind, frag: frag, meta: meta || {} };
      return true;
    } catch (e) { return false; }
  }
  function decoStageGet96() { return window.__zaharDecoStage96 || null; }
  function decoFree96() { window.__zaharDecoStage96 = null; }
  function decoValid96(q, out) {
    try {
      var st = window.__zaharDecoStage96;
      if (!st) return false;
      if (st.meta && st.meta.spec) return true; /* спец-событіе проходитъ всегда */
      var base = decoStrip96(String(out || '')).trim();
      if (base.length < 40) return false;
      if (window.ZAHAR_REFUSAL_RE && window.ZAHAR_REFUSAL_RE.test(base)) return false; /* №122б-3h: единый реестръ отказниковъ */
      if (window.__zaharDictAns96) return false;
      return true;
    } catch (e) { return false; }
  }
  function decoStrip96(out) {
    try {
      var st = window.__zaharDecoStage96;
      out = String(out || '');
      if (!st || !st.frag) return out;
      if (st.kind === 'pre') {
        if (out.indexOf(st.frag) === 0) return out.slice(st.frag.length).replace(/^\s+/, '');
      } else {
        if (out.slice(-st.frag.length) === st.frag) return out.slice(0, out.length - st.frag.length).replace(/\s+$/, '');
      }
      return out;
    } catch (e) { return String(out || ''); }
  }
  function decoCommit96(ok) {
    try {
      var st = window.__zaharDecoStage96;
      window.__zaharDecoStage96 = null;
      if (!ok || !st) return;
      var p = get();
      if (p) {
        p.decoHistory = p.decoHistory || [];
        if (st.meta && st.meta.tpl) {
          p.decoHistory.push(st.meta.tpl);
          if (p.decoHistory.length > 30) p.decoHistory = p.decoHistory.slice(-30);
        }
        try { save(curKey(), p); } catch (eS96) {}
      }
      if (st.frag && st.frag.indexOf('?') >= 0) {
        window.__zaharPendingTailCtx = { topic: (st.meta && st.meta.topic) || '', ts: Date.now() };
      }
      window.__zaharTail11 = true;
    } catch (e) { window.__zaharDecoStage96 = null; }
  }
  function decoFrozen96(ev) { try { return !!(window.__zaharFrozenEvents && window.__zaharFrozenEvents[ev]); } catch (e) { return false; } }
  function decoFreeze96(ev) { try { window.__zaharFrozenEvents = window.__zaharFrozenEvents || {}; window.__zaharFrozenEvents[ev] = true; } catch (e) {} }
  function decoEvent96() {
    try {
      var e = window.__zaharEvent96;
      if (e && e.key) e = e.key;
      if (!e) { var M = window.ZAHAR_MEMORY15; if (M && M.__climEvent96) e = M.__climEvent96; }
      return e ? String(e) : null;
    } catch (e2) { return null; }
  }
  function decoSpecialReady96(ev) { return !!(ev && !decoFrozen96(ev)); }
  function decoSpecialPick96(ev) {
    try {
      var M = window.ZAHAR_MEMORY15;
      var pool = null, nm = '';
      if (ev === 'jump:warm') { pool = M && M.CLIMATE_JUMP_WARM_190; nm = 'CLIMATE_JUMP_WARM_190'; }
      else if (ev === 'jump:cold') { pool = M && M.CLIMATE_JUMP_COLD_190; nm = 'CLIMATE_JUMP_COLD_190'; }
      if (!pool || !pool.length) return null; /* пулъ не утвержденъ — спец-событіе честно пропускается */
      var i = Math.floor(Math.random() * pool.length);
      return { text: fillN43(pool[i]), meta: { spec: true, ev: ev, pool: nm, idx: i, tpl: pool[i] } };
    } catch (e) { return null; }
  }
  /* анти-повторъ: 30 украшеній въ карточкѣ гостя + кулдаунъ пула 30 минутъ (кромѣ спец-событій) */
  function decoPick96(pool, name) {
    try {
      if (!pool || !pool.length) return rotPick(pool, name);
      var p = get();
      var hist = (p && p.decoHistory) || [];
      var t = Date.now();
      if (p && p.poolCooldowns && p.poolCooldowns[name]) {
        if (t - p.poolCooldowns[name] < 30 * 60 * 1000) { decoPick96._last = null; return null; }
        p.decoHistory = hist.filter(function (h) { return pool.indexOf(h) < 0; });
        hist = p.decoHistory;
        delete p.poolCooldowns[name];
      }
      var free = [];
      for (var i = 0; i < pool.length; i++) if (hist.indexOf(pool[i]) < 0) free.push(i);
      if (!free.length) {
        if (p) { p.poolCooldowns = p.poolCooldowns || {}; p.poolCooldowns[name] = t; }
        decoPick96._last = null;
        return null;
      }
      var i2 = free[Math.floor(Math.random() * free.length)];
      decoPick96._last = { pool: name || '', idx: i2, tpl: pool[i2] };
      return pool[i2];
    } catch (e) { try { return rotPick(pool, name); } catch (e2) { return null; } }
  }
  function decoThemeOk96(p, thematic) {
    try {
      if (!thematic) return true;
      if (!p || !p.name) return false;
      var t3 = tops(p, 3) || [];
      return t3.length > 0;
    } catch (e) { return false; }
  }
  /* №96 1.6: раскладка ZAHAR_USER_NAME изъ двухъ словъ въ имя + отчество */
  function splitPatron96(p) {
    try {
      if (!p || typeof p !== 'object') return;
      var raw = String(window.ZAHAR_USER_NAME || '').trim();
      var w = raw.split(/\s+/);
      if (w.length >= 2 && (!p.patronym || !String(p.patronym).trim())) {
        if (!p.name) p.name = w[0].charAt(0).toUpperCase() + w[0].slice(1);
        p.patronym = w[1].charAt(0).toUpperCase() + w[1].slice(1);
      }
    } catch (e) {}
  }
  /* обертка вступленій: спец-событіе первымъ, mood-гейтъ, стейджингъ */
  function buildPrefix(q) {
    try {
      decoPick96._last = null;
      var _ev = decoEvent96();
      if (_ev && decoSpecialReady96(_ev)) {
        var _sp = decoSpecialPick96(_ev);
        if (_sp && decoStage96('pre', _sp.text, _sp.meta)) { decoFreeze96(_ev); return _sp.text; }
      }
      if (decoMoodBad96()) return '';
      var r = buildPrefixOrig96(q);
      if (!r || window.__zaharTail11 || window.__zaharDecoStage96) return r || '';
      decoStage96('pre', r, { tpl: (decoPick96._last && decoPick96._last.tpl) || decoTpl96(r, get()) });
      return r;
    } catch (e) { try { return buildPrefixOrig96(q); } catch (e2) { return ''; } }
  }
  function buildPrefixOrig96(q) {
    try {
      var s = String(q || ''); if (!s.trim()) return '';
      if (window.__zaharPrefix43) return '';  /* дисциплина: уже есть */
      var p = get(), now = Date.now(), tm = p.timing || {}, ps = p.psyche || {}, tg = p.telegraph || {};
      var hour = new Date().getHours(), season = seasonNow();
      var tone = ps.lastTone;
      /* 1-й приоритетъ: эмоція */
      /* №44: камертонъ ведёт — регуляркѣ веримъ въ усилениѣ; одна похвала не тянется на два хода */
      if (tone === 'praise') { ps.lastTone = 'neutral'; save(curKey(), p); return fillN43(decoPick96(PRE_PRAISE, 'praise')); }
      if (tone === 'mock') { ps.lastTone = 'neutral'; save(curKey(), p); return fillN43(decoPick96(PRE_MOCK, 'mock')); }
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
      if (ln > 40 && !CMD43.test(s) && !(DATED43.test(s) && WX43.test(s))) return fillN43(decoPick96(PRE_LONG, 'long'));
      /* короткая отбивка: торопливый гость */
      if (ln < 15 && ps.tempo <= -4 && !TECHQ_RE.test(s.trim())) return fillN43(decoPick96(PRE_SHORT, 'short'));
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
        /* №95 эт.2: полное «Имяъ Отчество» при отчествѣ въ тетради */
        try {
          if (nm43.indexOf(' ') < 0) {
            var _pp43 = get();
            if (_pp43 && _pp43.patronym) nm43 = nm43 + ' ' + String(_pp43.patronym).trim();
          }
        } catch (ePN43) {}
        nm43 = nm43.replace(/\S+/g, function (w) { return w.charAt(0).toUpperCase() + w.slice(1); });
      }
      return String(t || '').replace(/\{N\}/g, nm43).replace(/\{A\}/g, nm43);
    } catch (eFN43) { return String(t || ''); }
  }

  /* ---------- конструкторъ ДОБИВОКЪ (зовется изъ post103) ---------- */

/* эт.13 №81: узелъ 1 — ассоціативные мостики (тексты утверждены дословно) */
var BRIDGES190 = [
  'Къ слову, {N}, вспомнилось, какъ вы давеча о «{ANCHOR}» толковали — одно къ одному сходится.',
  'Вотъ и въ тетрадкѣ моей, {N}, рядомъ съ давешней пометкой про «{ANCHOR}» новая мысль легла.',
  'Помилуйте, {N}, давеча у васъ речь про «{ANCHOR}» шла, а нынче вонъ какой поворотъ!',
  'Недаромъ вы въ прошлый разъ про «{ANCHOR}» поминать изволили, {N} — примѣта вѣрная.',
  'Сдается мнѣ, {N}, тутъ прямая связь съ тѣмъ, какъ мы давеча о «{ANCHOR}» разсуждали.',
  'Въ точности какъ въ давешней бесѣдѣ про «{ANCHOR}», {N}: безъ сноровки нигдѣ не обойтись.',
  'Слышу въ словахъ вашихъ, {N}, отголосокъ нашего разговора про «{ANCHOR}» — занятно!',
  'Вотъ и сменщикъ Черныхъ такъ же судитъ, {N}, какъ вы давеча про «{ANCHOR}» говорили.',
  'Какъ въ „Ясной Стезѣ“ пишутъ, {N}, одна умная мысль другую тянетъ — вспомнился вашъ сказъ про «{ANCHOR}».',
  'Удивительно, {N}, какъ все сплетается: только давеча «{ANCHOR}» поминали, а нынче оно вонъ какъ отозвалось.',
  'По-разному жизнь поворачиваетъ, {N}: то о «{ANCHOR}» печалимся, то вотъ объ этомъ судимъ.',
  'Казенная тетрадка у меня памѣтливая, {N} — сразу вспомнилъ вашъ давешній интересъ къ «{ANCHOR}».'
];
/* эт.13 №81: узелъ 2 — барабаны (тексты утверждены дословно) */
var DRUM1_REALITY = [
  { tag: 'frost', t: 'За окномъ морозъ крѣпчаетъ, провода искрятся —' },
  { tag: 'tea', t: 'Печь въ углу потрѣскиваетъ, самоваръ поетъ —' },
  { tag: 'frost', t: 'Чернила у окна густѣютъ отъ стужи —' },
  { tag: 'night', t: 'Керосинъ въ лампѣ горитъ ровно, полночь —' },
  { tag: 'night', t: 'На всей станціи только сверчокъ не спитъ —' },
  { tag: 'morning', t: 'Утренній самоваръ поспѣлъ, солнце встаетъ —' },
  { tag: 'day', t: 'Между депешами выдалась тихая минута —' },
  { tag: 'wind', t: 'Вѣтеръ съ Оби въ ставни стучитъ —' },
  { tag: 'press', t: 'Барометръ на стѣнѣ стрѣлку клонитъ —' },
  { tag: 'spring', t: 'Свѣжій вѣтерокъ съ Оби въ форточку тянетъ —' },
  { tag: 'summer', t: 'Летній зной спадаетъ, заря догораетъ —' },
  { tag: 'autumn', t: 'Дождь по крышѣ стучитъ, какъ ключъ —' }
];
var DRUM2_OBS = [
  'и думается: провода черезъ всю Сибирь тянемъ, а люди все равно спѣшатъ.',
  'и размышляю: аппаратъ Юза скоръ, но безъ живой руки это лишь груда латуни.',
  'и вспоминается „Ясная Стезя“: электричество міръ покроетъ, а душа все одно участія проситъ.',
  'и приходитъ на умъ: депеша летитъ быстрее вѣтра, но сказанное слово назадъ не воротишь.',
  'и дивлюсь: скоро знаки безъ проводовъ полетятъ, а понять другъ друга людямъ не легче.',
  'и вспоминается Жюль Вернъ: до луны долететь мечтаемъ, а родной тайги не извѣдали.',
  'и думается: въ школѣ учатъ цифрамъ, а настоящая наука начинается въ житейскомъ дѣлѣ.',
  'и примѣчаю по депешамъ: заботы у всѣхъ разные, а счастье въ простомъ ладу.',
  'и разсуждаю: жизнь какъ телеграфная лента — цѣну каждой строчкѣ узнаешь, когда оборвется.',
  'и вспоминаются слова батюшки: всякое большое дѣло съ малаго начинается, какъ Обь съ ручьевъ.',
  'и глядится мнѣ: звѣзды надъ Барнауломъ тѣ же, что сто лѣтъ назадъ, а люди суетятся.',
  'и примѣчаю: въ природѣ всякому часу свой чинъ — потому и унывать не годится.',
  /* эт.14 №82: добивка — 5 реплик дословно (утв. Max) */
  'и думается: въ конторѣ мы только точки да тире видимъ, а за каждой депешей — чья-то судьба.',
  'и размышляю: книги господина Верна зовутъ за океаны, а мудрость и у родного порога сыщется.',
  'и примѣчаю: старики въ Барнаулѣ не спешатъ, зато всякое дѣло делаютъ на совесть.',
  'и приходитъ на умъ: время какъ Обь въ половодье — ни плотиной, ни указомъ его не удержишь.',
  'и дивлюсь: сколько машинъ умныхъ ни выдумаютъ, а человѣческую смекалку ничемъ не замѣнишь.'
];
var DRUM3_OUTRO = [
  { tag: 'fish', t: 'А я такъ сужу, {N}: на зорькѣ у омута правды больше, чѣмъ въ газетахъ.' },
  { tag: 'fish', t: 'Посему, {N}, уху изъ свѣжаго налима ни по какому проводу не передашь!' },
  { tag: 'hunt', t: 'Вотъ и дядя Тихонъ говоритъ, {N}: въ тайгѣ пороша честнѣе книгъ расскажетъ.' },
  { tag: 'hunt', t: 'Стало быть, {N}, спокойная рука и вѣрный глазъ въ любомъ дѣлѣ первѣе всего.' },
  { tag: 'city', t: 'А намъ съ вами, {N}, въ родномъ Барнаулѣ и свой просторъ милъ.' },
  { tag: 'biz', t: 'Посему правило простое, {N}: меньше лишнихъ словъ — больше толку въ дѣлѣ.' },
  { tag: 'biz', t: 'Выводъ короткій, {N}: дѣлай дѣло на совѣсть, и суета не собьетъ.' },
  { tag: 'soul', t: 'Полагаю, {N}: нѣтъ ничего дороже неспѣшной, душевной бесѣды за чаемъ.' },
  { tag: 'soul', t: 'Оттого я и радъ, {N}, когда на проводе человѣкъ вдумчивый.' },
  { tag: 'skeptic', t: 'Впрочемъ, {N}, всякую мысль надобно на опытъ провѣрять, а не на слово.' },
  { tag: 'uni', t: 'А покуда самоваръ горячъ, {N}, — жить нужно съ ясной головой!' },
  { tag: 'uni', t: 'Такія вотъ думы на вахтѣ приходятъ, {N} — хоть въ тетрадку заноси.' },
  /* эт.14 №82: добивка — 5 реплик дословно (утв. Max) */
  { tag: 'uni', t: 'Вотъ такъ на дежурствѣ и постигаешь жизнь, {N} — по строчкѣ, по крупицѣ.' },
  { tag: 'uni', t: 'А по мнѣ, {N}, главное — держать слово и не терять яснаго взгляда на вещи.' },
  { tag: 'fish', t: 'Посему, {N}, иной разъ лучшій отвѣтъ на всѣ вопросы даетъ тихая заря надъ Обью.' },
  { tag: 'biz', t: 'Стало быть, {N}, всякій свой постъ держитъ — въ томъ и порядокъ держится.' },
  { tag: 'soul', t: 'Оттого, {N}, добрый собесѣдникъ на проводе дороже всякой столичной новости.' }
];
/* эт.13 №81: стоп-слова для якорей (служебные и общие) */
var STOP13 = ['это','этого','этому','этот','эта','эти','этим','этими','тоже','также','только','очень','почти','весьма','такой','такая','такие','который','которая','которые','которых','которым','потом','теперь','затем','сегодня','завтра','вчера','послезавтра','всегда','никогда','почему','потому','отчего','зачем','сколько','весь','вся','всех','всё','все','мой','моя','моего','моей','мое','мои','твой','твоя','твое','твои','его','наш','наша','наше','наши','ваш','ваша','ваше','ваши','тебе','себе','себя','нам','вам','вами','ними','она','они','оно','чем','чтобы','если','хотя','правда','может','можно','нужно','надо','надобно','говорить','говорю','говорит','говорил','сказал','сказала','сказать','спросил','спросить','спрашиваю','спрашивает','спасибо','пожалуйста','извините','простите','прощай','привет','здравствуйте','пока','давно','даже','уже','еще','тут','там','здесь','кстати','между','сразу','тогда','сейчас','нынче','давеча','опосля','опять','снова','поймал','поймать','поймаю','ловил','ловлю','ловить','рыбачил','рыбачу','рыбачить','думаю','думал','думать','делаю','делать','сделал','сделала','быть','будет','буду','будешь','будут','было','была','были','есть','стал','стало','стала','стать','знаю','знаешь','знает','хочу','хотите','хотели','спрашиваешь','нравится','нравиться','захар','максим','кирилл','аннушка','больше','меньше','лучше','хуже','видимо','кажется','наверное','конечно','разумеется','пожалуй','обязательно','непременно','действительно','точно','вправду','честно','серьезно','шутя','весело','грустно','приятно','неприятно','спокойно','здравствуйте','извини','прости','сударь','сударыня','депеша','депеши','депешу','тетрадь','тетрадку','тетрадкѣ','вопрос','вопросы','вопросом','слово','слова','слово','записал','записала','записать','запишу','спасибо','очень','вот','вотъ','таким','такимъ','образом','впрочем','впрочемъ','стало','стало','значит','значитъ','конечно','конечно','наверное','наверняка','примерно','приблизительно','близко','далеко','вместе','вдруг','легко','трудно','сложно','просто','возможно','вероятно','наверняка','обязательно','непременно','точно','вправду','честно','серьезно','шутя','весело','грустно','приятно','спокойно','спокойный','хорошо','хорошо','плохо','плохой','плохая','плохие','прекрасно','отлично','замечательно','прекрасный','отличный','замечательный','также','тоже','только','очень','весьма','весь','вся','всех','всё','все','этого','этому','этот','эта','эти','этим','этими','того','тому','тем','того','таким','такимъ','образом','впрочем','впрочемъ','стало','значит','значитъ','конечно','наверное','наверняка','примерно','приблизительно','близко','далеко','вместе','вдруг','легко','трудно','сложно','просто','возможно','вероятно','обязательно','непременно','точно','вправду','честно','серьезно','шутя','весело','грустно','приятно','спокойно'];
function ZaharStem13(w) {
  var x = String(w || '').toLowerCase().replace(/ё/g, 'е');
  if (x.length >= 4) x = x.replace(/[аеиоуыэюя]$/, '');
  return x;
}
function ZaharStems13(s) {
  var out = [];
  var toks = String(s || '').replace(/[^а-яё\s]/g, ' ').split(/\s+/).filter(Boolean);
  for (var i = 0; i < toks.length; i++) {
    var w = toks[i];
    if (w.length < 4) continue;
    if (STOP13.indexOf(w) >= 0) continue;
    out.push(ZaharStem13(w));
  }
  return out;
}
function ZaharTheme13(s) {
  try {
    var t = String(s || '');
    for (var k in THEMES) if (THEMES[k].test(t)) return k;
  } catch (eTh13) {}
  return '';
}
function ZaharBridgeScore13(q, w) {
  try {
    var wLow = String(w || '').toLowerCase().replace(/ё/g, 'е');
    var qLow = String(q || '').toLowerCase().replace(/ё/g, 'е');
    var stem = ZaharStem13(wLow);
    if (stem) {
      var wordRe = new RegExp('(?:^|[^а-я])' + stem + '[а-яё]*', 'i');
      if (wordRe.test(qLow)) return 0.85;
    }
    var themeA = ZaharTheme13(wLow), themeQ = ZaharTheme13(qLow);
    if (themeA && themeA === themeQ) return 0.62;
    /* эт.14 №82: смежные темы — коридорный баллъ (погода↔рыбалка/охота, служба↔чай/город) */
    try {
      var _adj14 = { 'погода': ['рыбалка','охота'], 'рыбалка': ['погода'], 'охота': ['погода'], 'служба': ['чай','город'], 'чай': ['служба','город'], 'город': ['служба','чай'] };
      if (themeA && themeQ && _adj14[themeA] && _adj14[themeA].indexOf(themeQ) >= 0) return 0.62;
    } catch (eAdj14) {}
    /* эт.14 №82: embed-сходство 0.50..0.72 — по кэшу послѣдняго ранжированія (контрактно) */
    try {
      var _ec14 = window.__zaharEmbedCache13;
      if (_ec14) {
        var _ek14 = String(qLow) + '|' + String(wLow);
        var _ev14 = (Object.prototype.hasOwnProperty.call(_ec14, _ek14) && typeof _ec14[_ek14] === 'number') ? _ec14[_ek14] : null;
        if (_ev14 !== null && _ev14 >= 0.50 && _ev14 <= 0.72) return 0.62;
      }
    } catch (eEmb14) {}
    var ws = ZaharStems13(wLow), qs = ZaharStems13(qLow);
    var cnt = 0;
    for (var i = 0; i < ws.length; i++) if (qs.indexOf(ws[i]) >= 0) cnt++;
    if (cnt > 0) return 0.65;
  } catch (eBs13) {}
  return 0.30;
}
function ZaharDrumNext13(pool, key) {
  try {
    var W = window;
    W.__zaharDrumIdx13 = W.__zaharDrumIdx13 || {};
    var i = (W.__zaharDrumIdx13[key] || 0) % pool.length;
    W.__zaharDrumIdx13[key] = i + 1;
    return pool[i];
  } catch (eDn13) { return Array.isArray(pool) && pool.length ? pool[0] : ''; }
}
function ZaharDrum1Pick13(low) {
  try {
    var h = (new Date()).getHours(), mo = (new Date()).getMonth() + 1;
    var tags = [];
    if (/мороз|стуж|зам[её]рз/i.test(low)) tags.push('frost');
    if (/вет[её]р|ветр/i.test(low)) tags.push('wind');
    if (/барометр|давлен|ртутн/i.test(low)) tags.push('press');
    if (mo === 12 || mo <= 2) {
      tags = tags.concat(['frost', 'tea', 'wind', 'press']);
      /* №102 п.5: при t > -10 морозные добивки не выводятся (разве что гость самъ про мороз) */
      try {
        var _t102d = (typeof window.zaharRealTemp === 'function') ? window.zaharRealTemp() : null;
        if (_t102d !== null && _t102d > -10 && !/мороз|стуж|зам[её]рз/i.test(low)) {
          var _tags102d = [];
          for (var _ti102d = 0; _ti102d < tags.length; _ti102d++) if (tags[_ti102d] !== 'frost') _tags102d.push(tags[_ti102d]);
          tags = _tags102d;
        }
      } catch (eD102) {}
    }
    else if (mo >= 3 && mo <= 5) tags.push('spring');
    else if (mo >= 6 && mo <= 8) tags.push('summer');
    else tags.push('autumn');
    if (h >= 22 || h < 5) tags.push('night');
    else if (h >= 5 && h < 12) tags.push('morning');
    else tags.push('day');
    var cands = [];
    for (var i = 0; i < DRUM1_REALITY.length; i++) if (tags.indexOf(DRUM1_REALITY[i].tag) >= 0) cands.push(DRUM1_REALITY[i]);
    if (!cands.length) cands = DRUM1_REALITY;
    return ZaharDrumNext13(cands, 'd1');
  } catch (eD1) { return DRUM1_REALITY[0]; }
}
function ZaharDrum2Pick13(q, pool, caps) {
  try {
    var P = pool || DRUM2_OBS;
    var ws = ZaharStems13(String(q || ''));
    var scores = [];
    for (var i = 0; i < P.length; i++) {
      var rs = ZaharStems13(String(P[i]));
      var cnt = 0;
      for (var k = 0; k < ws.length; k++) if (rs.indexOf(ws[k]) >= 0) cnt++;
      scores.push(cnt);
    }
    var bestScore = 0;
    for (var i2 = 0; i2 < scores.length; i2++) if (scores[i2] > bestScore) bestScore = scores[i2];
    var cands = [];
    for (var i3 = 0; i3 < P.length; i3++) if (scores[i3] === bestScore) cands.push(P[i3]);
    /* эт.14 №82: анти-повторъ — послѣднія 4 фразы не повторяются */
    var _u2 = []; try { _u2 = (window.__zaharUsedD2 = window.__zaharUsedD2 || []).slice(); } catch (eU2) {}
    var _c2f = cands.filter(function (c) { return _u2.indexOf(String(c)) < 0; });
    if (!_c2f.length) _c2f = cands;
    var rep = ZaharDrumNext13(_c2f.length ? _c2f : P, 'd2');
    rep = String(rep);
    try { var _u2b = (window.__zaharUsedD2 = window.__zaharUsedD2 || []); if (_u2b.indexOf(rep) < 0) _u2b.push(rep); if (_u2b.length > 4) window.__zaharUsedD2 = _u2b.slice(-4); } catch (eU2b) {}
    if (caps) {
      rep = rep.replace(/^\s*и\s+/, '');
      rep = rep.charAt(0).toUpperCase() + rep.slice(1);
    }
    return rep;
  } catch (eD2) { return String(DRUM2_OBS[0]); }
}
function ZaharDrum3Pick13(psy, p) {
  try {
    var tag = 'uni';
    if (psy && (psy.tempo <= -4 || psy.focus <= -4)) tag = 'biz';
    else if (psy && psy.temper <= -4) tag = 'skeptic';
    else if (psy && (psy.temper >= 4 || psy.focus >= 4)) tag = 'soul';
    else {
      try {
        var tops13 = (window.ZAHAR_PROFILE && window.ZAHAR_PROFILE.tops) ? window.ZAHAR_PROFILE.tops(1) : [];
        var t1 = (tops13 && tops13[0]) ? String(tops13[0]) : '';
        /* эт.14 №82: нейтральный психотип — 70% барабанъ по топ-теме тетради */
        var _tp14 = null;
        if (/рыбалк|кл[её]в|улов|щук|налим/.test(t1)) _tp14 = 'fish';
        else if (/охот|ружь|дроб|тайг/.test(t1)) _tp14 = 'hunt';
        else if (/город|барнаул/.test(t1)) _tp14 = 'city';
        if (_tp14 && Math.random() < 0.7) tag = _tp14;
      } catch (eTp13) {}
    }
    var cands = [];
    for (var i = 0; i < DRUM3_OUTRO.length; i++) if (DRUM3_OUTRO[i].tag === tag) cands.push(DRUM3_OUTRO[i]);
    if (!cands.length) cands = DRUM3_OUTRO;
    /* эт.14 №82: анти-повторъ — послѣднія 4 реплики не повторяются */
    var _u3 = []; try { _u3 = (window.__zaharUsedD3 = window.__zaharUsedD3 || []).slice(); } catch (eU3) {}
    var _c3f = cands.filter(function (c) { return c && _u3.indexOf(String(c.t)) < 0; });
    if (!_c3f.length) _c3f = cands;
    var _r3 = ZaharDrumNext13(_c3f, 'd3');
    var _t3 = (_r3 && _r3.t) ? _r3.t : String(_r3);
    try { var _u3b = (window.__zaharUsedD3 = window.__zaharUsedD3 || []); if (_u3b.indexOf(_t3) < 0) _u3b.push(_t3); if (_u3b.length > 4) window.__zaharUsedD3 = _u3b.slice(-4); } catch (eU3b) {}
    return _t3;
  } catch (eD3) { return String(DRUM3_OUTRO[0] && DRUM3_OUTRO[0].t || ''); }
}
function seedAnchors13(p) {
  try {
    if (p.anchors && p.anchors.length) return false;
    var out = [];
    var now = Date.now();
    var arrT = [];
    if (p.topics) for (var t in p.topics) { var ob = p.topics[t]; arrT.push([t, (ob && typeof ob === 'object') ? (ob.n || 0) : (ob || 0)]); }
    arrT.sort(function (a, b) { return b[1] - a[1]; });
    for (var i = 0; i < arrT.length && out.length < 10; i++) out.push({ w: String(arrT[i][0]), ts: now, turn: -999, usedAt: 0 });
    if (p.subtopics) for (var st in p.subtopics) { if (out.length >= 16) break; var sw = String(st).split(': ').pop(); if (sw && STOP13.indexOf(sw) < 0) out.push({ w: sw, ts: now, turn: -999, usedAt: 0 }); }
    if (p.catches && p.catches.length) for (var c = p.catches.length - 1; c >= 0 && out.length < 20; c--) { var fw = String(p.catches[c].fish || ''); if (fw) out.push({ w: fw, ts: now, turn: -999, usedAt: 0 }); }
    if (!out.length) return false;
    p.anchors = out.slice(0, 20);
    save(curKey(), p);
    try { console.info(TAG + ' эт.13: якоря въ тетрадь заложены изъ старыхъ записей: ' + p.anchors.length); } catch (eSe13) {}
    return true;
  } catch (eSe2) { try { console.warn(TAG + ' эт.13: якоря не заложились: ' + eSe2.message); } catch (eSe3) {} return false; }
}
function ZaharAnchors13(q) {
  try {
    var s = String(q || '').trim();
    if (s.length < 12) return false;
    if (/^\s*(?:научи|забудь|забыть|проверка|тетрадь|да|нет|ок|ясно|ладно|понятно|спасибо)(?=[\s,.!?;:]|$)/i.test(s)) return false;
    if (/^(?:не|нѣтъ|нет|отстан|замолч|молчи|не надо|не нужно)/i.test(s)) return false;
    var p = get();
    p.anchors = p.anchors || [];
    if (!p.anchors.length) seedAnchors13(p);
    var turn = Number(window.__zaharTurn59e) || 0;
    var now = Date.now();
    var toks = s.toLowerCase().replace(/[,.!?;:«»„"()\-—]/g, ' ').replace(/ё/g, 'е').split(/\s+/).filter(Boolean);
    var cands = [];
    for (var i = 0; i < toks.length; i++) {
      var w = toks[i].replace(/[^а-яё]/g, '');
      if (w.length < 4) continue;
      if (STOP13.indexOf(w) >= 0) continue;
      cands.push(w);
    }
    cands.sort(function (a, b) { return (ZaharTheme13(b) ? 1 : 0) - (ZaharTheme13(a) ? 1 : 0) || b.length - a.length; });
    var added = 0;
    for (var j = 0; j < cands.length && added < 2; j++) {
      var w2 = cands[j];
      var stem2 = ZaharStem13(w2);
      var dup = false;
      for (var k = 0; k < p.anchors.length; k++) {
        if (ZaharStem13(p.anchors[k].w) === stem2) { p.anchors[k].ts = now; p.anchors[k].turn = turn; dup = true; break; }
      }
      if (!dup) { p.anchors.push({ w: w2, ts: now, turn: turn, usedAt: 0 }); added++; }
    }
    if (p.anchors.length > 20) p.anchors = p.anchors.slice(-20);
    if (added || p.anchors.length) save(curKey(), p);
    try { console.info(TAG + ' эт.13: якоря къ депешѣ: «' + cands.slice(0, 2).join('», «') + '» (записано: ' + added + ')'); } catch (eAn13b) {}
    try {
      if (added && typeof window.zaharEmbedRank === 'function') {
        setTimeout(function () {
          try {
            var p2 = get();
            var scan = ZaharBridgeScan13(s, p2.anchors || [], Date.now(), p2);
            if (scan) window.__zaharBridgeReady = { w: scan.w, score: scan.score, ts: Date.now() };
          } catch (eBg13) {}
        }, 100);
      }
    } catch (eBg2) {}
    return added > 0;
  } catch (eAn13) { try { console.warn(TAG + ' эт.13: якоря не записались: ' + eAn13.message); } catch (eAn13c) {} return false; }
}
function ZaharBridgeScan13(q, anchors, now, p) {
  try {
    var best = null, bestScore = -1;
    var turn = Number(window.__zaharTurn59e) || 0;
    for (var i = 0; i < (anchors || []).length; i++) {
      var a = anchors[i];
      if (!a || !a.w) continue;
      if (a.usedAt && now - a.usedAt < 14 * 864e5) continue;
      var turnOk = (turn - (Number(a.turn) || 0) >= 5) || (a.ts && p && p.lastVisit && a.ts < p.lastVisit);
      if (!turnOk) continue;
      var sc = ZaharBridgeScore13(q, a.w);
      if (sc >= 0.55 && sc <= 0.70) {
        var pri = sc - (i * 0.001);
        if (!best || pri > bestScore) { best = a; bestScore = pri; }
      }
    }
    return best ? { w: best.w, score: ZaharBridgeScore13(q, best.w) } : null;
  } catch (eBsc13) { return null; }
}
function ZaharOrthAnchor13(w) {
  var x = String(w || '');
  try { if (typeof window.zaharOrth189 === 'function') return String(window.zaharOrth189(x)); } catch (eOa13) {}
  try { return x.replace(/([бвгджзклмнпрстфхцчшщ])(?=$|[\s.,!?;:»”)\]-])/g, '$1ъ'); } catch (eOa13b) { return x; }
}
/* №128/№129 (18.12.2026): врата добивокъ — дѣловой или собранный гость, дурное настроеніе и прогретая
   дорожка не получаютъ украшеній; врата ставятся по готовому тексту, ДО списанія кулдауна пула */
function ZaharWarmGate128(txt128, p128) {
  try {
    var psy128 = (p128 && p128.psyche) || {};
    if (typeof psy128.tempo === 'number' && psy128.tempo <= -4) return false;
    if (typeof psy128.focus === 'number' && psy128.focus <= -4) return false;
    try { if (decoMoodBad96()) return false; } catch (eWG128m) {}
    try {
      var _warm128 = window.__zaharWarm120;
      if (_warm128 && typeof _warm128.ts === 'number' && (Date.now() - _warm128.ts) < 30000) return false;
    } catch (eWG128w) {}
    return true;
  } catch (eWG128) { return true; }
}
function ZaharBridgeTry13(s, out, p, now) {
  try {
    if (decoMoodBad96() || !decoThemeOk96(p, true)) return null; /* №96: настроеніе + тематики гейтъ */
    var t = String(s || '').trim(); var o = String(out || '');
    if (!t || !o.trim()) return null;
    if (/^\s*(научи|забудь|забыть|проверка|тетрадь|да|нет|ок|ясно|ладно|понятно|спасибо)(?=[\s,.!?;:]|$)/i.test(t)) return null;
    if (window.ZAHAR_REFUSAL_RE && window.ZAHAR_REFUSAL_RE.test(o)) return null; /* №122б-3i: единый реестръ отказниковъ (№92) */
    var ot = o.trim();
    if (ot.length < 25 || ot.length > 340) return null;
    var _t13 = p.tail13 = p.tail13 || { type: '', lastTurn: -999, lastTurnD: -999, count: 0, dcount: 0, visitId: -1 };
    if (_t13.visitId !== (p.visits || 0)) { _t13.visitId = (p.visits || 0); _t13.count = 0; _t13.dcount = 0; }
    var turn = Number(window.__zaharTurn59e) || 0;
    var psy = p.psyche || {};
    var busy13 = (psy.tempo <= -4 || psy.focus <= -4);
    if (_t13.type === 'bridge') return null;
    if (turn - (_t13.lastTurn === undefined ? -999 : _t13.lastTurn) < (busy13 ? 12 : 6)) return null;
    if ((_t13.count || 0) >= 2) return null;
    var now2 = now || Date.now();
    var cand = null, sc13 = 0;
    try {
      var bg13 = window.zaharBridgeGate118(window.__zaharBridgeReady);
      if (bg13 && bg13.w && bg13.ts && now2 - bg13.ts < 30000 && bg13.score >= 0.55 && bg13.score <= 0.70) { cand = bg13; sc13 = bg13.score; }
      window.__zaharBridgeReady = null;
    } catch (eBg13b) {}
    if (!cand) {
      var scan13 = ZaharBridgeScan13(t, p.anchors || [], now2, p);
      if (!scan13) return null;
      cand = scan13; sc13 = scan13.score;
    }
    var rep13 = window.zaharBridgeGate118(ZaharDrumNext13(BRIDGES190, 'bridge'));
    rep13 = String(rep13).replace(/\{ANCHOR\}/g, ZaharOrthAnchor13(cand.w));
    for (var i13 = 0; i13 < (p.anchors || []).length; i13++) if (p.anchors[i13].w === cand.w) p.anchors[i13].usedAt = now2;
    if (!ZaharWarmGate128(rep13, p)) return null; /* №128: врата — кулдаунъ не списывается */
    _t13.type = 'bridge'; _t13.lastTurn = turn; _t13.count = (_t13.count || 0) + 1;
    save(curKey(), p);
    var _fr96b = ' ' + fillN43(rep13);
    if (decoStage96('post', _fr96b, { pool: 'bridge', tpl: decoTpl96(rep13, p) })) return ot + _fr96b;
    return ot;
  } catch (eBt13) { try { console.warn(TAG + ' эт.13: мостика не вышло: ' + eBt13.message); } catch (eBt13b) {} return null; }
}
function ZaharDrumTry13(s, out, p, now) {
  try {
    if (decoMoodBad96()) return null; /* №96: настроеніе */
    var o = String(out || '').trim();
    if (!o) return null;
    if (window.ZAHAR_REFUSAL_RE && window.ZAHAR_REFUSAL_RE.test(o)) return null; /* №122б-3i: единый реестръ отказниковъ (№92) */
    var _t13 = p.tail13 = p.tail13 || { type: '', lastTurn: -999, lastTurnD: -999, count: 0, dcount: 0, visitId: -1 };
    if (_t13.visitId !== (p.visits || 0)) { _t13.visitId = (p.visits || 0); _t13.count = 0; _t13.dcount = 0; }
    var turn = Number(window.__zaharTurn59e) || 0;
    if (_t13.type === 'drum') return null;
    if (turn - (_t13.lastTurnD === undefined ? -999 : _t13.lastTurnD) < 7) return null;
    if ((_t13.dcount || 0) >= 2) return null;
    if (!/(?:погод|температур|градус|мороз|тепл|холод|вет[её]р|давлен|влажн|служб|жалован|контор|шеф|телеграф|чай|самовар|сорт|город|барнаул|строят|улиц)/i.test(o)) return null;
    var psy = p.psyche || {};
    var d313 = ZaharDrum3Pick13(psy, p);
    var d213 = null;
    if (Math.random() < 0.5) d213 = ZaharDrum2Pick13(s, null, true);
    var rep13 = (d213 ? d213 + ' ' : '') + d313;
    if (!ZaharWarmGate128(rep13, p)) return null; /* №128: врата — кулдаунъ не списывается */
    _t13.type = 'drum'; _t13.lastTurnD = turn; _t13.dcount = (_t13.dcount || 0) + 1;
    save(curKey(), p);
    var _fr96d = ' ' + fillN43(rep13);
    if (decoStage96('post', _fr96d, { pool: 'drum', tpl: decoTpl96(rep13, p) })) return o + _fr96d;
    return o;
  } catch (eDt13) { try { console.warn(TAG + ' эт.13: барабаны не вышли: ' + eDt13.message); } catch (eDt13b) {} return null; }
}
/* эт.14 №82: анкетная лесенка — ТОЛЬКО первая недостающая графа, разъ за 3 хода */
var ASK_CITY190 = [
  'А по какому городѣ живете, {N}? Въ тетрадку по чину запишу.',
  'А городъ какой, {N}, по прописи? Въ тетрадку поставлю.',
  'Не соблаговолите ли, {N}, сказать, где живете? Въ тетрадку запишу.',
  'А городъ вашій, {N}, каковой? Въ тетрадку по чину.',
  'Где вы, {N}, городомъ значитесь? Въ тетрадку запишу.'
];
function ZaharLadder14(q, out, p, now, nameOnly) { /* №89 */
  try {
    if (decoMoodBad96()) return null; /* №96: настроеніе — анкетная лесенка молчитъ */
    var o = String(out || '').trim();
    if (window.ZAHAR_REFUSAL_RE && window.ZAHAR_REFUSAL_RE.test(o)) return null; /* №122б-3j: единый реестръ отказниковъ (№92) */
    if (o.indexOf('?') >= 0) return null;
    if (!nameOnly && o.length < 10) return null; /* №89 */
    if (nameOnly) { if (p.name) return null; if (o.length < 4) return null; }
    var turn = Number(window.__zaharTurn59e || 0);
    p.tail13 = p.tail13 || { bridge: 0, drum: 0, asked: 0, askTurn: -999 };
    if ((turn - (p.tail13.askTurn || -999)) < 3) return null;
    var t14 = null;
    /* №140: станція уже известна (тетрадь али глобал ZAHAR_USER_STATION) — въ карточку и безъ переспроса */
    if (!(p.station && String(p.station).trim()) && window.ZAHAR_USER_STATION && String(window.ZAHAR_USER_STATION).trim()) {
      p.station = String(window.ZAHAR_USER_STATION).trim(); try { save(curKey(), p); } catch (eSt140) {}
    }
    if (!p.name) t14 = 'А какъ васъ звать-величать, {N}? Въ тетрадку поставлю.';
    else if (!p.station) t14 = 'Для депеши нужна станція, {N} — съ какой вы пишете? Въ тетрадку запишу.';
    else if (!p.age) t14 = 'А позволите ли узнать, {N}: что за лѣта вашія? Въ тетрадку запишу.';
    else if (p.age > 30 && !p.patronym) t14 = 'А по отчеству, {N}, какъ васъ величать? Въ тетрадку по чину запишу.';
    else if (!p.city) t14 = decoPick96(ASK_CITY190, 'city'); /* эт.15 №86: pick въ profile нѣтъ — лесенка молчала */
    else return null;
    if (!p.name) { try { window.__zaharExpectName103 = true; } catch (eN93) {} } /* №93: имя ожидаемо — перехватчикъ въ chat запишетъ одиночное слово */
    p.tail13.askTurn = turn; save(curKey(), p);
    try { console.info(TAG + ' эт.14: анкетная лесенка — графа запрошена'); } catch (eL14) {}
    return o + ' ' + fillN43(t14);
  } catch (eL14b) { return null; }
}

  function buildSuffix(q, out) {
    try {
      out = String(out || '');
      /* №119 Блокъ 4: добивки после вопроса (?) запрещены — железный замокъ */
      try { if (window.__zaharTail11 || /\?\s*$/.test(out)) return out; } catch (eBs119) {}
      /* №98 1c: словарнымъ статьямъ — добивки не приклеиваются (у Брокгауза своя рамка) */
      try {
        if (window.__zaharDictAns96 || window.__zaharTail11 || window.__zaharDecoStage96) return out;
      } catch (eDict98a) {}

      var s = String(q || '');
      var p = get(), ep = p.eraPlay || {}, ps = p.psyche || {}, tm = p.timing || {};
      var now = Date.now();
      var _short14 = String(q || '').trim().length < 15; /* эт.14 №82: короткая депеша — добивки молчатъ */
      /* №96: спец-событіе — приоритетъ надъ всѣмъ (не глушится настроеніемъ) */
      try {
        decoPick96._last = null;
        var _ev96 = decoEvent96();
        if (_ev96 && decoSpecialReady96(_ev96)) {
          var _sp96 = decoSpecialPick96(_ev96);
          if (_sp96 && decoStage96('post', ' ' + _sp96.text, _sp96.meta)) { decoFreeze96(_ev96); return out + ' ' + _sp96.text; }
        }
      } catch (e96spev) {}
      var flags = ep.flags || {};
      var vf = (window.__zaharVisitFlags43 = window.__zaharVisitFlags43 || {});
      var hasOrth = ORTH_RE.test(s), hasVocab = VOCAB_RE.test(s);
      var mTw = TELE_RE.exec(s);
      var hour = new Date().getHours(), dow = new Date().getDay();
      var season = seasonNow();
      var post = '', mark = '';
      /* №102 п.5: климатическая сверка зимних добивок — норма Барнаула (zahar_memory.climateNote15) */
      try {
        if (season === 'winter' && window.ZAHAR_MEMORY15 && typeof window.ZAHAR_MEMORY15.climateNote15 === 'function') {
          var _t102p = (typeof window.zaharRealTemp === 'function') ? window.zaharRealTemp() : null;
          var _ty102p = null;
          try {
            var _th102 = JSON.parse(localStorage.getItem('zahar_t_hist') || 'null');
            if (_th102 && typeof _th102.v === 'number' && _th102.ts && (Date.now() - _th102.ts) < 21600000) _ty102p = _th102.v;
          } catch (eTh102p) {}
          var _cn102p = window.ZAHAR_MEMORY15.climateNote15(_t102p, _ty102p, (new Date()).getMonth() + 1);
          var _cd119p = false;
            try { _cd119p = ((window.__zaharTurn59e || 0) - Number(window.__zaharWxDecoTurn118 || -999)) < 5; } catch (eCd119p) { _cd119p = true; }
            if (_cn102p && _t102p !== null && !_cd119p && ZaharWarmGate128(_cn102p, p)) { /* №128: врата — заметка не ставится дѣловому гостю */
            _cn102p = String(_cn102p).replace('{T}', (_t102p > 0 ? '+' : '') + Math.round(_t102p) + ' °C');
            post = _cn102p; mark = 'climate';
          }
        }
      } catch (eCl102p) {}
      /* 2-й приоритетъ: подыгрываніе эпохѣ (одноразовые пасхалки) */
      if (!post && hasOrth && !flags.orthSaid) { post = decoPick96(POST_ERA_ORTH, 'orth'); mark = 'orthSaid'; }
      else if (flags.matrixDrop && !flags.dropSaid) { post = decoPick96(POST_ERA_DROP, 'drop'); mark = 'dropSaid'; }
      else if (hasVocab && !flags.vocabSaid) { post = decoPick96(POST_ERA_VOCAB, 'vocab'); mark = 'vocabSaid'; }
      else if (mTw && !flags.teleSaid) { post = decoPick96(POST_ERA_TELE, 'tele'); mark = 'teleSaid'; }
      /* 3-й: заморския словеса (интернетъ, ботъ, телефонъ...) — первый разъ непременно, далее 35% */
      else if (MODERN_RE.test(s) && (!flags.modernSaid || Math.random() < 0.35)) {
        post = decoPick96(POST_MODERN, 'modern'); mark = 'modernSaid';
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
        else if (isNight && dayW > nightW * 2) post = decoPick96(POST_ANOMALY.dayNight, 'dn');
        else if (isMorning && nightW > dayW * 2) post = POST_ANOMALY.nightMorning;
        else if (dow === 0 || dow === 6) {
          var bW = 0, wW = 0;
          for (var d2 = 0; d2 < 7; d2++) { var c2 = (tm.dowHist && tm.dowHist[d2]) || 0; if (d2 === 0 || d2 === 6) wW += c2; else bW += c2; }
          if (bW > wW * 2) post = POST_ANOMALY.weekdayHoliday;
        }
        if (post) { mark = 'anomaly'; vf.anomaly = now; }
      }
      if (window.__zaharTail11 || _short14) post = '';
      if (/^\s*(научи|забудь|забыть|проверка|тетрадь|да|нет|ок|ясно|ладно|понятно|спасибо)(?=[\s,.!?;:]|$)/i.test(s.trim())) post = '';
      if (post) {
        var _fr96p = ' ' + fillN43(post);
        var _meta96p = (decoPick96._last && decoPick96._last.pool) ? { pool: decoPick96._last.pool, tpl: decoPick96._last.tpl } : { pool: 'suffix', tpl: post };
        if (mark && ep.flags) { ep.flags[mark] = now; p.eraPlay = ep; save(curKey(), p); }
        var _ok119p = decoStage96('post', _fr96p, _meta96p);
        if (_ok119p && mark === 'climate') { try { window.__zaharWxDecoTurn118 = window.__zaharTurn59e || 0; } catch (eMr119p) {} }
        if (_ok119p) return out + _fr96p;
        return out;
      }
      /* эт.13 №81: узелъ 1 — ассоціативная мостика */
      try {
        if (!window.__zaharTail11 && !_short14) {
          var _br13 = ZaharBridgeTry13(s, out, p, now);
          if (_br13) return _br13;
        }
      } catch (eBr13) {}
      /* эт.13 №81: узелъ 2 РЕЖИМ Б — комбайн-добивка изъ барабановъ */
      try {
        if (!window.__zaharTail11 && !_short14) {
          var _dr13 = ZaharDrumTry13(s, out, p, now);
          if (_dr13) return _dr13;
        }
      } catch (eDr13) {}
      /* эт.14 №82: узелъ 3 — анкетная лесенка */
      try {
        /* №89: имя спрашиваемъ и на короткой депешѣ (отъ 4 символовъ) */
        if (!window.__zaharTail11 && (!_short14 || (!p.name && String(s || '').trim().length >= 4))) {
          var _ad14 = ZaharLadder14(s, out, p, now, !!_short14);
          if (_ad14) return _ad14;
        }
      } catch (eAd14) {}
      /* №98 Часть3: полки «Ультимативной Тетради» въ подробной росписи */
      /* №99: полки перенесены въ renderNotebook */
      /* №98 Часть3: вплетение факта въ реплику — разъ за визитъ, не раньше 3-го хода, 20% */
      try {
        var _fw98 = factWeave98(out, s, p, !!_short14);
        if (_fw98) { var _fr99 = fillN43(_fw98); if (decoStage96('post', _fr99, { pool: 'weave98', tpl: _fw98 })) return out + ' ' + _fr99; } /* №99 */
      } catch (eFw98b) {}
      /* токены {RHYTHM}/{PACE}/{PORTRAIT} — если встрѣчаются въ ответѣ */
      if (out.indexOf('{RHYTHM}') >= 0 || out.indexOf('{PACE}') >= 0 || out.indexOf('{PORTRAIT}') >= 0) {
        var tm2 = p.timing || {}, tg2 = p.telegraph || {};
        var hh = tm2.hoursHist || [], sumH = 0; for (var i = 0; i < 24; i++) sumH += hh[i] || 0;
        var nh = 0; for (var j = 0; j < 24; j++) { if (j >= 22 || j <= 4) nh += hh[j] || 0; }
        var _hh15 = new Date().getHours();
    var rhythm = (tm2.streakDays >= 3 ? 'ходите исправно, который день кряду' : (nh * 2 > sumH ? 'на линію выходите чаще въ ночную смѣну' : ((_hh15 >= 0 && _hh15 < 6) ? 'нынчѣ у васъ ночная пора — и въ ночи на линію выходите: сіи депеши я помѣчаю' : ((p.visits || 0) < 3 ? 'на линію выходите какъ выйдетъ — статистики покуда мало, сужу берегусь' : nh > 0 && sumH - nh > 0 ? 'держите связь и днемъ, и въ ночную смѣну' : 'держите связь въ дневную пору'))));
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

/* эт.15 №87: отклик на вкус гостя — «я люблю <еда>» съ белымъ спискомъ съедобного */
function tasteReply15(q) {
  try {
    var _n15 = String(q || '').toLowerCase().replace(/ё/g, 'е').replace(/ѣ/g, 'е').replace(/[ъь]/g, '');
    /* №97 2.3: явный глаголъ вкуса/любви безъ отрицанія — «я на рыбалку не ходил» не попадаетъ въ вкусъ вашъ */
    var _lv97 = /(?:^|[^а-яёіѣ])(?:люблю|обожаю|нравится|нравиться)(?=$|[^а-яёіѣ])/.test(_n15);
    var _neg97 = /(?:^|[^а-яёіѣ])не(?:\s+[а-яёіѣ]+){0,2}\s+(?:люблю|обожаю|нравится|нравиться)(?=$|[^а-яёіѣ])/.test(_n15);
    if (!_lv97 || _neg97) return null;
    var _EATS = ['кофей','кофе','чай','портер','портвейн','сбитень','кисель','мед','сахар','пирог','калач','оладьи','баранки','ватрушк','пряник','щи','каша','гречк','пшено','сало','рыба','икра','огурц','репа','капуст','картофель','квас','морс','молок','сливк','сыр','колбас','ветчин','гриб','яблок','груш','слив','малини','клубни','брусник','клюкв','орех','виноград','арбуз','дын','лимон','варень','конфит','сушк','изюм','хлеб','булк','батон','крендель','пельмен','борщ','окрошк','макарон','крупчатк'];
    var _found15 = [];
    var _w15 = _n15.split(/[^а-я]+/).filter(Boolean);
    for (var i = 0; i < _w15.length; i++) {
      var _wi = _w15[i];
      /* №99: классификаторъ прежде подстроки — «рыбалку» не съѣдаетъ «рыба» */
      var _c99 = ult98classify98(_wi);
      if (_c99 === 'food') { _found15.push(_wi); }
      else if (_c99 === null) {
        for (var j = 0; j < _EATS.length; j++) if (_wi.indexOf(_EATS[j]) === 0 && _wi.length - _EATS[j].length <= 2) { _found15.push(_wi); break; }
      }
    }
    if (!_found15.length) return null;
    var _food15 = _found15.slice(0, 3).join(', ');
    try { /* №99: запись вкуса — въ тетрадь, не въ легаси-ключъ */
      var _p15r = load(curKey());
      (_found15.slice(0, 3)).forEach(function (x) { if (ult98classify98(x) !== 'interest') ult98push(_p15r.foodLikes, x, 8); });
      save(curKey(), _p15r);
    } catch (ePp15) {}
    var _p15 = window.ZAHAR_MEMORY15;
    var _pick15 = (_p15 && typeof _p15.tasteReply15 === 'function') ? _p15.tasteReply15(_food15) : null;
    return _pick15 ? String(_pick15).replace(/\{FOOD\}/g, _food15) : null;
  } catch (eT15) { return null; }
}

/* эт.12д: единый рендеръ тетради — прехватъ въ pre103, заглушекъ болѣе нѣтъ */
function renderNotebook(isFull) {
  try {
    var p = get();
    if (!p.visits) { try { noteVisitIfNeeded(); p = get(); } catch (eV89) {} } /* №89: первый визитъ — честная единица */
    var _nm14 = (typeof patClean === 'function' && p.name) ? patClean(String(p.name)) : String(p.name || '');
    var full = p.name ? (_nm14 + (p.patronym ? ' ' + p.patronym : '')) : (String(window.ZAHAR_USER_NAME || '') || 'Незнакомецъ');
    var age = p.ageTxt || (p.age ? p.age : '');
    var pol = p.gender === 'f' ? 'женского пола' : (p.gender === 'm' ? 'мужского пола' : 'не записалъ');
    var st = p.station || 'не указана'; /* №89: до указания станции не подставляем Барнаулъ */
    var city = p.city || '';
    var vis = String(p.visits || 0);
    /* №93: имя объявляем до росписи — въ подробной не undefined */
    var _nm14b = (typeof patClean === 'function' && p.name) ? patClean(String(p.name)) : String(p.name || '');
    if (!isFull) {
      var tops3 = ['—', '—', '—'];
      var arrN = [];
      if (p.topics) for (var tk in p.topics) { var ob = p.topics[tk]; arrN.push([tk, (ob && typeof ob === 'object') ? (ob.n || 0) : (ob || 0)]); }
      arrN.sort(function (a, b) { return b[1] - a[1]; });
      for (var ti = 0; ti < 3; ti++) if (arrN[ti]) tops3[ti] = arrN[ti][0] + ' (' + arrN[ti][1] + ')';
      var cat = 'покуда пусто';
      if (p.catches && p.catches.length) { var _k14a = Math.round((Number(p.catches[p.catches.length - 1].kg) || 0) * 100) / 100; cat = p.catches[p.catches.length - 1].fish + (_k14a ? ' — ' + String(_k14a).replace('.', ',') + ' кг.' : ''); } /* эт.14 №82: вѣсъ — два знака, запятая */
      /* эт.12з: полное имя съ отчествомъ, городъ — графа, уловъ безъ двойной точки (№93: объявленіе вынесено до росписи) */
      full = (p.name ? (_nm14b + (p.patronym ? ' ' + p.patronym : '')) : ((String(window.ZAHAR_USER_NAME || '') || 'Незнакомецъ')));
      return 'Роспись по тетради, {N}: имя ваше — ' + (p.name ? _nm14b : 'Незнакомецъ') + (p.patronym ? ', отчество — ' + p.patronym : '') + (age ? ', возрастъ — ' + age : '') + ', полъ — ' + pol + ', станція — ' + st + ', городъ проживания — ' + (city || 'не указанъ') + ', визитовъ — ' + vis + '. Записалъ: ' + tops3[0] + ', ' + tops3[1] + ', ' + tops3[2] + '. Уловъ послѣдній: ' + (String(cat).replace(/\.$/, '')) + '. Что невѣрно — изволите поправить: перезапишу по чину. Ежели желаете полную выписку — спросите «тетрадь подробную».';
    }
    var L2 = [];
    L2.push('Подробная роспись тетради, {N}:');
    L2.push('— имя ваше: ' + ((p.name ? _nm14b : (String(window.ZAHAR_USER_NAME || '') || 'Незнакомецъ'))) + '; отчество — ' + (p.patronym || 'не докладывали') + (age ? '; возрастъ — ' + age : '; возрастъ покуда не докладывали') + '; полъ — ' + pol + ';');
    L2.push('— станція — ' + st + '; городъ проживания — ' + (city || 'не указанъ') + '; визитовъ по счету — ' + vis + ';');
    var arrN2 = [];
    if (p.topics) for (var tk2 in p.topics) { var ob2 = p.topics[tk2]; arrN2.push([tk2, (ob2 && typeof ob2 === 'object') ? (ob2.n || 0) : (ob2 || 0)]); }
    arrN2.sort(function (a, b) { return b[1] - a[1]; });
    L2.push('— Всѣ темы: ' + (arrN2.length ? arrN2.map(function (x) { return x[0] + ' (' + x[1] + ')'; }).join(', ') : 'покуда ни одной') + ';');
    if (p.subtopics && typeof p.subtopics === 'object') {
      var subs = Object.keys(p.subtopics).sort(function (a, b) { return (p.subtopics[b] || 0) - (p.subtopics[a] || 0); }).slice(0, 5);
      if (subs.length) L2.push('— подтемы: ' + subs.map(function (sk) { var _cntRz = Number(p.subtopics[sk]) || 0; var _rzWord = (_cntRz % 10 >= 2 && _cntRz % 10 <= 4 && (_cntRz % 100 < 10 || _cntRz % 100 >= 20)) ? 'раза' : 'разъ'; return sk + ' — ' + _cntRz + ' ' + _rzWord; }).join('; ') + ';');
    }
    if (p.catches && p.catches.length) {
      L2.push('— уловы (' + p.catches.length + '): ' + p.catches.slice(-6).reverse().map(function (c) { var _k14 = Math.round((Number(c.kg) || 0) * 100) / 100; var _dt98 = (function (t) { var d = new Date(t); return ('0' + d.getDate()).slice(-2) + '.' + ('0' + (d.getMonth() + 1)).slice(-2) + '.' + String(d.getFullYear()).slice(-2) + 'г.'; })(c.t); return c.fish + (_k14 ? ' — ' + String(_k14).replace('.', ',') + ' кг.' : '') + (c.gear ? ' (на ' + c.gear + ')' : '') + ' (' + _dt98 + ')'; }).join('; ') + ';'); /* №98: дата улова по чину (10.12.26г.) */
    } else L2.push('— улововъ покуда не записалъ;');
    var taught = 0;
    try { ['zahar_learned_v1'].forEach(function (kk) { /* №87: только слова гостя */ var tp = JSON.parse(localStorage.getItem(kk) || 'null'); if (Array.isArray(tp)) taught += tp.length; else if (tp) for (var kk2 in tp) if (tp[kk2]) taught++; }); } catch (eTnb) {}
    L2.push('— словъ въ лексиконѣ станціи: 8590; выучено отъ васъ: ' + (taught || 0) + ';');
    /* №99: легаси-чтеніе вкуса снято — графа въ тетради изъ p.foodLikes */
    var tm2 = p.timing || {}, tg2 = p.telegraph || {}, ps2 = p.psyche || {};
    var hh = tm2.hoursHist || [], sumH = 0; for (var i = 0; i < 24; i++) sumH += hh[i] || 0;
    var nh = 0; for (var j = 0; j < 24; j++) { if (j >= 22 || j <= 4) nh += hh[j] || 0; }
    var _hh15 = new Date().getHours();
    var rhythm = (tm2.streakDays >= 3 ? 'ходите исправно, который день кряду' : (nh * 2 > sumH ? 'на линію выходите чаще въ ночную смѣну' : ((_hh15 >= 0 && _hh15 < 6) ? 'нынчѣ у васъ ночная пора — и въ ночи на линію выходите: сіи депеши я помѣчаю' : ((p.visits || 0) < 3 ? 'на линію выходите какъ выйдетъ — статистики покуда мало, сужу берегусь' : nh > 0 && sumH - nh > 0 ? 'держите связь и днемъ, и въ ночную смѣну' : 'держите связь въ дневную пору'))));
    var avg2 = 0; if (tg2.charLens && tg2.charLens.length) { for (var a2 = 0; a2 < tg2.charLens.length; a2++) avg2 += tg2.charLens[a2]; avg2 = Math.round(avg2 / tg2.charLens.length); }
    var pace = (avg2 && avg2 < 20 ? 'пишете сжато, бережете казенный тарифъ' : (avg2 > 45 ? 'въ депешахъ не суетитесь, словомъ владеете обстоятельно' : 'пишете въ мѣру, ровно'));
    var portrait = 'человѣкъ ' +
      (ps2.tempo <= -4 ? 'скорой руки, въ депешахъ не мешкаете' : (ps2.tempo >= 4 ? 'степенный да обстоятельный' : 'въ рѣчи ровный, безъ суеты')) + ', ' +
      (ps2.focus <= -4 ? 'строгаго дѣла — лишнихъ словъ на вѣтеръ не бросаете' : (ps2.focus >= 4 ? 'собесѣдникъ душевный, къ доброй бесѣдѣ расположенный' : 'и къ дѣлу годный, и потолковать не прочь')) + ', ' +
      (ps2.temper <= -4 ? 'нраву строгаго да пытливаго, всякій фактъ на зубъ пробуете' : (ps2.temper >= 4 ? 'живой да горячій, съ искрой въ глазѣ' : 'уравновѣшеннаго нрава')) +
      (p.eraPlay && p.eraPlay.orthHits > 0 ? '; а еще слогомъ владеете по-старинному, съ ятемъ да еромъ — любо-дорого на лентѣ глядѣть' : '');
try {
        /* №100 (12.12.2026): полки подробной тетради — всѣ всегда на виду, пустыя съ помѣткой «покуда пусто», каждая въ своей обверткѣ */
        try { L2.push('— дѣла и личность: ' + ((p.bio && p.bio.length) ? p.bio.map(function (f) { return f.val; }).join(', ') : 'покуда пусто') + ';'); } catch (eP100a) {}
        try { var _int100 = ((p.interests || []).map(function (f) { return f.val; })).concat((p.foodLikes || []).filter(function (f) { return ult98classify98(f.val) === 'interest'; }).map(function (f) { return f.val; })); L2.push('— увлеченія: ' + (_int100.length ? _int100.join(', ') : 'покуда пусто') + ';'); } catch (eP100b) {}
        try { var _fl100 = (p.foodLikes || []).filter(function (f) { return ult98classify98(f.val) !== 'interest'; }).map(function (f) { return f.val; }); L2.push('— вкусъ вашъ: ' + (_fl100.length ? _fl100.join(', ') : 'покуда пусто') + ';'); } catch (eP100c) {}
        try { L2.push('— не вкушаетъ: ' + ((p.dislikes && p.dislikes.length) ? p.dislikes.map(function (f) { return f.val; }).join(', ') : 'покуда пусто') + ';'); } catch (eP100d) {}
        try { L2.push('— окруженіе: ' + ((p.people && p.people.length) ? p.people.map(function (f) { return f.val; }).join(', ') : 'покуда пусто') + ';'); } catch (eP100e) {}
        try { if (zaharGunRecorded146(p) && p.plans && p.plans.length) { var _pl146n = p.plans.filter(function (f) { var v = String((f && f.val) || f || ''); return !/(?:рьж|ржь|ружь|бердан|тулк)/i.test(v); }); if (_pl146n.length !== p.plans.length) p.plans = _pl146n; } /* №146: ружье ужѣ въ тетради — планы покупки мимо */
        var _pl122 = ((p.plans && p.plans.length) ? p.plans.map(function (f) { return String((f && f.val) || f || ''); }).filter(function (v) { return v.indexOf('?') < 0 && v.indexOf('.') < 0; }) : []); /* №122в-5d: битые старыя записи съ «?» и «.» — мимо */ L2.push('— планы и намѣренія: ' + (_pl122.length ? _pl122.join(', ') : 'покуда пусто') + ';'); } catch (eP100f) {}
        try { L2.push('— посѣщенія: ' + ((p.events && p.events.length) ? p.events.map(function (f) { return f.val; }).join(', ') : 'покуда пусто') + ';'); } catch (eP100g) {}
        try { var _gun140 = (p.facts && p.facts.gun) ? String(p.facts.gun).trim() : (p.gun ? String(p.gun).trim() : ''); /* №140: графа ружья въ подробной росписи */
          if (!_gun140) { /* №140.1: фолбэкъ — послѣдняя ружейная запись тетради чата (zahar_gun_139) */
            try {
              var _g139b = JSON.parse(localStorage.getItem('zahar_gun_139') || '[]');
              if (Array.isArray(_g139b) && _g139b.length) {
                var _gq140 = String((_g139b[_g139b.length - 1] && _g139b[_g139b.length - 1].q) || '').trim();
                _gq140 = _gq140.replace(/^(?:я\s+)?(?:купилъ?|куплю|приобрелъ?|взялъ?)\s+(?:себ[ея]\s+)?/i, '').replace(/[\s]+$/g, '').trim();
                if (_gq140) _gun140 = /^(?:ружь[ея]|ружье)$/i.test(_gq140) ? 'записано — марка не названа' : _gq140;
              }
            } catch (eGun139b) {}
          }
          L2.push('— ружье: ' + (_gun140 ? _gun140 : 'покуда не записалъ') + ';');
        } catch (eGun140) {}
        try { /* №140: памятные сроки — тетрадь p.due + записей слой P139 (zahar_events_139) */
          var _MON140 = ['января','февраля','марта','апрѣля','мая','іюня','іюля','августа','сентября','октября','ноября','декабря'];
          var _due140 = [];
          if (p.due && p.due.length) p.due.forEach(function (f) { var _v = String((f && f.val) || f || '').trim(); if (_v) _due140.push(_v); });
          var _hasBd140 = _due140.some(function (v) { return /(?:^|[^а-я])день\s+рожден[іиья]я(?:[^а-я]|$)/i.test(String(v).toLowerCase()); }); /* №140.1: день рожденія уже въ тетради? */
          var _nmStop140 = {}; /* №140.1: имена собственные съ заглавной — служебные слова въ стопѣ */
          'жена жены женой муж мужа мужем мужу сын сына сыну дочь дочери дочк брат брата сестра сестры мать матери отец отца батюшк матушк бабушк дедушк дядя тетя тётя годовщина годовщины свадьба свадьбы день рождения рожденья у и на до при после объ об мой моя моей моего наш наша именины именин ангела памяти по для'.split(' ').forEach(function (w) { _nmStop140[String(w).toLowerCase().replace(/ё/g, 'е').replace(/ѣ/g, 'е').replace(/і/g, 'и').replace(/[ъь]/g, '')] = 1; });
          _MON140.forEach(function (w) { _nmStop140[String(w).toLowerCase().replace(/ё/g, 'е').replace(/ѣ/g, 'е').replace(/і/g, 'и').replace(/[ъь]/g, '')] = 1; });
          var _capName140 = function (w) {
            var _core = String(w || '').replace(/[^а-яеіѣёъь]/gi, '');
            var _low = _core.toLowerCase().replace(/ё/g, 'е').replace(/ѣ/g, 'е').replace(/і/g, 'и').replace(/[ъь]/g, '');
            if (!_low || _low.length < 3 || _nmStop140[_low] || /^\d/.test(w)) return w;
            return String(w).replace(/^([а-яеіѣё])/, function (ch) { return ch.toUpperCase(); });
          };
          try {
            var _ev140 = JSON.parse(localStorage.getItem('zahar_events_139') || '[]');
            if (Array.isArray(_ev140)) _ev140.forEach(function (ev) {
              if (!ev) return;
              var _t = String(ev.t || ev.n || '').trim(); if (!_t) return;
              if (_hasBd140 && /(?:^|[^а-я])день\s+рожден[іиья]я(?:[^а-я]|$)/i.test(_t.toLowerCase())) return; /* №140.1: дубль дня рожденія мимо */
              var _d = Number(ev.d) || 0, _m = Number(ev.m) || 0;
              var _tc140 = _t.split(/\s+/).map(_capName140).join(' ');
              _due140.push(_tc140 + (_d && _m >= 1 && _m <= 12 ? ' — ' + _d + '-го ' + _MON140[_m - 1] : ''));
            });
          } catch (eEv140) {}
          L2.push('— памятные сроки: ' + (_due140.length ? _due140.join(', ') : 'покуда пусто') + ';');
        } catch (eDue140) {}
        try {
          /* №122в-5b: честный топъ-5 — сортировка по n по убыванію, только n≥2, безъ имёнъ и служебныхъ */
          var _NOBLE122 = { 'максим': 1, 'макси': 1, 'юрьевич': 1, 'юрьев': 1, 'захар': 1, 'кирилл': 1, 'кирил': 1 }; try { var _gn98 = String(window.ZAHAR_USER_NAME || '').trim().split(/\s+/)[0] || ''; _gn98 = _gn98.toLowerCase().replace(/ё/g, 'е'); if (_gn98.length >= 4) _NOBLE122[_gn98] = 1; if (_gn98.length >= 5) _NOBLE122[_gn98.slice(0, 5)] = 1; } catch (eN123) {} /* №123: динамичный гейт имени гостя в топе слов */
          var _cand98 = [];
          if (p.speech && p.speech.words) {
            var _ks98w = Object.keys(p.speech.words);
            for (var _ki98 = 0; _ki98 < _ks98w.length; _ki98++) {
              var _w98v = _ks98w[_ki98];
              if (_NOBLE122[_w98v] || ULT98_STOP[_w98v]) continue;
              var _n98v = Number(p.speech.words[_w98v]) || 0;
              if (_n98v < 2) continue;
              _cand98.push([_w98v, _n98v]);
            }
            _cand98.sort(function (a, b) { return b[1] - a[1]; });
          }
          var _sw98 = _cand98.slice(0, 5).map(function (x) { return x[0] + ' (' + x[1] + ')'; });
          L2.push('— любимые слова гостя: ' + (_sw98.length ? _sw98.join(', ') : 'покуда пусто') + ';');
        } catch (eP100i) {}
      } catch (eSh99b) {} /* №99: полки перенесены изъ buildSuffix */
        L2.push('— характеръ записалъ: ' + rhythm + '; ' + pace + '; ' + portrait + '.');
    return L2.join(' ');
  } catch (eRN) { return 'Веду я тетрадь, {N}: полка моя отставала — покуда по памяти. Извольте спрашивать дѣлом.';
  }
}
  /* ================================================================
     №98 Часть3: машина №1 «Ультимативная Тетрадь» v1 — полки фактовъ
     ================================================================ */
  var ULT98_STOP = {};
  (function () {
    /* №124: стоп-листъ по перечню ТЗ — предлоги/местоимения + имена;
       вопросительныя слова гостя («какой/как/где/кто/еще/расскажи…») болѣе не глохнутъ — идутъ въ счётъ.
       «хочу» и «купить» — служебные глаголы (по смоку — изъ счёта изъяты). */
    ['это','мне','меня','себе','себя','мой','моя','твой','ваш','что','так','уже','тут','там','нет','да','или','для','без','при','про','хочу','купить','максим','юрьевич','захар','кирилл'].forEach(function (w) { ULT98_STOP[w] = 1; });
  })();
  var ULT98_FOOD_RE = /(?:^|[^а-яеіѣ])(?:чай|кофей|коф[ей]|уха|пирог|мед|баранк|варенье|квас|портер|сбитень|калач|ватрушк|пряник|щи|борщ|окрошка|стерляд|судак|нельма|сиг|хариус|щук|окун|налим|карась|лещ|сорог|грог|пунш|коньяк|шампан|икра|сыр|колбас|ветчин|масло|молок|сливк|сметан|творог|яичн|яйц|хлеб|булк|блин|куриц|гус|утк|свин|говядин|баранин|сало|морс|кисель|оладь|каша|гречк|пшено|мясо|рыба|жарен|солен|копч|печен|вобла)/i;
  var ULT98_INTEREST_RE = /(?:^|[^а-яеіѣ])(?:рыбалк|охот[аеы]|книг|книжк|музыка|гармон|лес|тайга|собак|кот|кошк|лошад|сад|огород|церков|театр|шахмат|лодк|охотничь|шить|рукодел|пчел|улей|урожай|грибы|гриб|ягод|черемух|стрельб|ружь|лыж|коньк|трактир|телеграф)/i;
  var ULT98_JOBS = 'инженер|врач|учитель|купец|служилый|рабочий|телеграфист|плотник|столяр|кузнец|машинист|кондуктор|бурлак|матрос|солдат|швея|портной|продавец|приказчик|конторщик|бухгалтер|фельдшер|акушер|рыбак|охотник|леснич|егерь|пастух|молочниц|горничн|учительниц|доктор';
  var ULT98_FAMILY_RE = /(?:жена|муж|сын|дочь|дочк|брат|сестра|мать|отец|батюшк|бабушк|дедушк|дядя|тётя|тетя|друг|товарищ|кум|сват|свояк|зять|невестк|племянник|племянниц)/;
  var ULT98_PET_RE = /(?:собака|кот|кошк|лошад|корова|бык|куры|куриц|гуси|гусь|утка|свин|овца|козл|кролик)/;
  var ULT98_MONTH_NUM = { 'январ': 1, 'феврал': 2, 'март': 3, 'апрел': 4, 'ма': 5, 'июн': 6, 'июл': 7, 'август': 8, 'сентябр': 9, 'октябр': 10, 'ноябр': 11, 'декабр': 12 };
  function ult98cap(a, limit) { try { if (a.length > limit) a.splice(0, a.length - limit); } catch (e) {} }
  function ult98push(arr, val, limit) {
    try {
      val = String(val).replace(/\s+/g, ' ').trim();
      if (!val) return false;
      for (var i = 0; i < arr.length; i++) {
        if (String(arr[i].val || '').toLowerCase() === val.toLowerCase()) { arr[i].ts = Date.now(); ult98cap(arr, limit); return false; }
      }
      arr.push({ val: val, src: 'guest', conf: 1, ts: Date.now(), use: 0 });
      ult98cap(arr, limit);
      return true;
    } catch (e) { return false; }
  }
  function ult98firstPerson(cl) {
    try {
      return /(?:^|[^а-яеіѣ])(?:я|мне|меня|мной|мой|моя|моё|мои|моих|мы|нам|нас|у\s+меня|у\s+нас)(?=$|[^а-яеіѣ])/i.test(cl);
    } catch (e) { return false; }
  }
  function ultimativeNote98(q) {
    try {
      if (window.__inNote98) return; /* №98 фикс: жёсткій предохранитель отъ рекурсии */
      window.__inNote98 = true;
      try {
        var s = String(q || '').trim();
        if (!s || s.length < 4) return;
        var p = get(); if (!p) return;
        var now = Date.now();
        var changed = false;
        /* Любимые слова гостя (топ-15) — на каждой депеше */
        try {
          if (!p.speech || !p.speech.words) p.speech = { words: {} };
          var low98 = s.toLowerCase().replace(/ё/g, 'е');
          var ws98 = low98.match(/[а-яеѣёі]{3,}/g) || [];
          for (var wi = 0; wi < ws98.length; wi++) {
            var w98 = ws98[wi];
            if (!ULT98_STOP[w98]) {
              /* №122в-5a: склейка формъ по основѣ (первые 5 буквъ) — счётчикъ n въ ключѣ-основѣ */
              var _st98 = (w98.length >= 5) ? w98.slice(0, 5) : w98;
              p.speech.words[_st98] = (p.speech.words[_st98] || 0) + 1;
            }
          }
          var ks98 = Object.keys(p.speech.words);
          if (ks98.length > 60) {
            ks98.sort(function (a, b) { return p.speech.words[b] - p.speech.words[a]; });
            var _keep98 = Math.min(60, ks98.length);
            var _nw98 = {}; for (var wi2 = 0; wi2 < _keep98; wi2++) _nw98[ks98[wi2]] = p.speech.words[ks98[wi2]];
            p.speech.words = _nw98;
          }
        } catch (eSp98) {}
        var clauses98 = s.split(/[.!?;\n]+/);
        for (var ci = 0; ci < clauses98.length; ci++) {
          var cl = clauses98[ci];
          if (!cl || !cl.trim()) continue;
          if (!ult98firstPerson(cl)) continue; /* только 1-е лицо */
          var clLow = cl.toLowerCase().replace(/ё/g, 'е').replace(/ѣ/g, 'е');
          /* Отрицание существования — удалять из people/bio */
          try {
            var _negObj98 = clLow.match(/нет\s+(?:у\s+меня\s+)?(?:ни\s+)?([а-яе]+)/i);
            if (_negObj98) {
              for (var pi = p.people.length - 1; pi >= 0; pi--) {
                if (String(p.people[pi].val || '').toLowerCase().indexOf(_negObj98[1]) >= 0) { p.people.splice(pi, 1); changed = true; }
              }
            }
            if (/я\s+не\s+женат/i.test(clLow)) {
              for (var pj = p.people.length - 1; pj >= 0; pj--) { if (/жена/.test(String(p.people[pj].val || ''))) { p.people.splice(pj, 1); changed = true; } }
            }
          } catch (eEx98) {}
          /* Отрицание вкуса — в dislikes */
          try {
            /* №100: отвращеніе — «терпеть не могу / не переношу / ненавижу», объектъ до и после глагола */
            var _tv98 = '';
            var _negA98 = clLow.match(/(?:^|[^а-яеіѣ])(?:терпеть\s+не\s+могу|не\s+могу\s+терпеть|не\s+переношу|ненавижу)(?:ъ|[^а-яеіѣ])?[^а-яеіѣ]{0,12}((?:[а-яе]+\s+){0,2}[а-яе]+)/i);
            var _negB98 = clLow.match(/((?:[а-яе]+\s+){0,2}[а-яе]+)\s+(?:терпеть\s+не\s+могу|не\s+могу\s+терпеть|не\s+переношу|ненавижу)/i);
            if (_negA98) _tv98 = _negA98[1]; else if (_negB98) _tv98 = _negB98[1];
            _tv98 = (_tv98 || '').replace(/^(?:а\s+)?(?:вот|но|да|и|же|я)\s+/i, '').replace(/(?:\s+(?:и|да))$/i, '').trim();
            if (!_tv98) {
              var _negC98 = clLow.match(/(?:^|[^а-яеіѣ])не\s+(?:люблю|ем|пью|нравится)\s+([а-яе]+)/i);
              if (_negC98) _tv98 = _negC98[1];
            }
            if (_tv98 && (ult98classify98(_tv98) || ult98classify98(clLow))) {
              var _tv98w = _tv98.split(/\s+/)[0];
              for (var fl = (p.foodLikes || []).length - 1; fl >= 0; fl--) { if (String(p.foodLikes[fl].val || '').toLowerCase().indexOf(_tv98w) >= 0) { p.foodLikes.splice(fl, 1); changed = true; } }
              changed = ult98push(p.dislikes, _tv98, 8) || changed;
            }
          } catch (eTn98) {}
          /* Отрицание действия — не в вкусы/увлечения */
          try {
            if (/(?:^|[^а-яеіѣ])(?:я|мы)\s+(?:на\s+рыбалку\s+|за\s+рыбой\s+)?не\s+(?:ходил|ездил|собирал|ловил|выбирал)/i.test(clLow)) continue;
          } catch (eDa98) {}
          /* Профессия */
          try {
            var _job98r = cl.match(new RegExp('(?:^|[^а-яеіѣ])(?:я|мы)\\s+(?:[-—]\\s*)?(?:[а-яеіѣ]+\\s+){0,2}(' + ULT98_JOBS + ')', 'i')); /* №100: экранирование выправлено — одиночный \s въ строкѣ съѣдался JS-эскейпом до буквы s */
            if (_job98r) changed = ult98push(p.bio, 'служба — ' + _job98r[1].toLowerCase().replace(/ё/g, 'е').replace(/ѣ/g, 'е'), 6) || changed;
            if (/на\s+пенсии/i.test(clLow)) changed = ult98push(p.bio, 'на пенсии', 6) || changed;
          } catch (eJ98) {}
          /* День рождения — в due */
          try {
            var _b98m = clLow.match(/(?:родился|родилась|день\s+рождения)\s+(\d{1,2})\s+(январ|феврал|март|апрел|ма[йя]|июн|июл|август|сентябр|октябр|ноябр|декабр)/i);
            if (_b98m) {
              var _bm98n = ULT98_MONTH_NUM[_b98m[2].replace(/[йя]$/, '')];
              if (_bm98n) {
                /* №102 п.5: месяц дня рождения — из массива родительного падежа (2 сентября, а не «сентябра») */
                var _MGN102 = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
                changed = ult98push(p.due, 'день рожденія — ' + parseInt(_b98m[1], 10) + ' ' + (_MGN102[_bm98n - 1] || (_b98m[2].replace(/[йя]$/, '') + 'а')), 12) || changed;
                if (p.due.length) p.due[p.due.length - 1].m = _bm98n;
              }
            }
          } catch (eB98) {}
          /* Окружение и питомцы — в people */
          try {
            var _people98m = cl.match(new RegExp('(?:жена|муж|сын|дочь|дочк|брат|сестра|мать|отец|батюшк|бабушк|дедушк|дядя|тётя|тетя|друг|товарищ|кум|сват|свояк|зять|невестк|племянник|племянниц|собака|кот|кошк|лошад|корова|куры|куриц|гуси|гусь|утка|свин|овца|козл|кролик)\s+([А-ЯЁ][а-яе]+(?:\s+[А-ЯЁ][а-яе]+)?)', 'g'));
            if (_people98m) {
              for (var pk = 0; pk < Math.min(_people98m.length, 3); pk++) {
                var _pv98 = _people98m[pk].replace(/^\s+/, '');
                if (ULT98_FAMILY_RE.test(_pv98) || ULT98_PET_RE.test(_pv98)) changed = ult98push(p.people, _pv98, 10) || changed;
              }
            }
          } catch (eP98) {}
          /* Планы и намерения — в plans */
          try {
            var _plan98a = /(?:^|[^а-яеіѣ])(?:в\s+субботу|в\s+воскресенье|завтра|на\s+выходн[ыхое]+|скоро|на\s+рождество|на\s+масленицу|к\s+празднику)\s+(?:пойду|съезжу|поеду|схожу|встречу|запишусь)/i.test(clLow);
            var _plan98b = clLow.match(/(?:^|[^а-яеіѣ])(?:я|мы)\s+(?:собираюсь|хочу|думаю|буду|планирую|пойду|схожу)\s+([а-яе]+[^.,!?;]{0,30})/i); /* №122в-5e: триггеры изъ ТЗ — буду/планирую/пойду/схожу */
            if (_plan98a || _plan98b) {
              /* №122в-5c: намереніе — строго до перваго знака препинанія, безъ «?», не длиннѣе 32 символовъ */
              var _pv122 = String(_plan98b ? _plan98b[1] : cl.trim()).split(/[.,!?;]/)[0].trim();
              if (_pv122 && _pv122.indexOf('?') < 0 && _pv122.length >= 4) changed = ult98push(p.plans, _pv122.slice(0, 32), 8) || changed;
            }
          } catch (ePl98) {}
          /* Маршруты и события — в events */
          try {
            var _ev98m = clLow.match(/(?:^|[^а-яеіѣ])(?:ездил|ездила|сходил|сходила|ходил|ходила|был|была|были)\s+в?\s+[а-яе]+/i);
            if (_ev98m) changed = ult98push(p.events, cl.trim().slice(0, 80), 12) || changed;
          } catch (eEv98) {}
          /* Вкусы и интересы */
          try {
            /* №99: гейтъ — вопросы и 2-е лицо вкуса не записываютъ */
            var _gate99q = String(window.__zaharLastQuery98 || '');
            var _gate99ok = !/\?/.test(_gate99q) && !/^(?:а\s+)?(?:ты|вы)\s/.test(clLow);
            /* №100: многотоковый разборъ вкуса — до трехъ словъ и перечисленія черезъ «и/да» */
            /* №100 эт.2: проглядъ на союзы въ каждомъ словѣ — «жареную картошку и» не съѣдаетъ «чай» (JS-\b кириллицу не ловитъ) */
            var _like98m = _gate99ok ? clLow.match(/(?:^|[^а-яеіѣ])(?:люблю|нравится|обожаю|ем|пью|заядлый|увлекаюсь)\s+((?:(?:(?!и(?![а-яе])|да(?![а-яе]))[а-яе]+)(?:\s+(?:(?!и(?![а-яе])|да(?![а-яе]))[а-яе]+)){0,2})(?:(?:\s+(?:и|да)\s+(?:(?:(?!и(?![а-яе])|да(?![а-яе]))[а-яе]+)(?:\s+(?:(?!и(?![а-яе])|да(?![а-яе]))[а-яе]+)){0,2}))+)*)/i) : null;
            if (_like98m) {
              var _lv98str = _like98m[1].replace(/(?:^|\s)(?:и|да)\s*$/i, '');
              var _chunks98 = _lv98str.split(/(?:\s+(?:и|да)\s+)/).filter(Boolean);
              for (var _ci98 = 0; _ci98 < _chunks98.length; _ci98++) {
                var _cv98 = _chunks98[_ci98].trim();
                if (!_cv98) continue;
                var _cls98v = ult98classify98(_cv98) || ult98classify98(clLow);
                if (_cls98v === 'food') { changed = ult98push(p.foodLikes, _cv98, 8) || changed; }
                else if (_cls98v === 'interest') { changed = ult98push(p.interests, _cv98, 8) || changed; }
              }
            }
          } catch (eL98) {}
        }
        if (changed) { try { save(curKey(), p); } catch (eS98) {} }
      } finally { window.__inNote98 = false; }
    } catch (eUlt98) {}
  }
  /* Вплетение факта в реплику (Часть 3.3) */
  function factWeave98(out, q, p, short14) {
    try {
      if (window.__inNote98) return null; /* №98 фикс: предохранитель отъ рекурсии */
      if (window.__zaharTail11 || short14) return null;
      var vf = window.__zaharVisitFlags43;
      if (vf && vf.said98) return null;
      var turn98 = (window.__zaharTurn59e || 0);
      if (turn98 < 3) return null;
      if (Math.random() >= 0.2) return null;
      try { /* №146: ежели ружье ужѣ въ тетради — планы покупки не переспрашиваются */
        if (zaharGunRecorded146(p) && p.plans && p.plans.length) {
          var _pl146f = p.plans.filter(function (f) { var v = String((f && f.val) || f || ''); return !/(?:рьж|ржь|ружь|бердан|тулк)/i.test(v); });
          if (_pl146f.length !== p.plans.length) { p.plans = _pl146f; try { save(curKey(), p); } catch (eSv146b) {} }
        }
      } catch (eFw146) {}
      var shelves98 = [];
      ['bio', 'interests', 'foodLikes', 'people', 'plans', 'events'].forEach(function (k) {
        (p[k] || []).forEach(function (f) { if (f && !f.use) shelves98.push({ k: k, f: f }); });
      });
      if (!shelves98.length) return null;
      var pick98 = shelves98[Math.floor(Math.random() * shelves98.length)];
      pick98.f.use = 1;
      try { save(curKey(), p); } catch (eSv99f) {} /* №99 */
      if (vf) vf.said98 = true;
      var _tpl98 = ({
        bio: 'Записано у меня въ тетради, {N}: вы упоминали «{VAL}».',
        interests: 'Кажется, вы упоминали увлеченіе ваше — «{VAL}». Отчего бы не спросить: какъ оно, сходится?',
        foodLikes: 'Помнится, вы къ «{VAL}» охотници были — а нынчѣ какъ, вкушаете?',
        people: 'Кланяйтесь «{VAL}» за меня, {N} — записалъ у себя въ тетради.',
        plans: 'Ну какъ, «{VAL}» — сходили, какъ собирались?',
        events: 'Говорили вы про «{VAL}» — какъ оно сошлось?'
      })[pick98.k] || '';
      if (!_tpl98) return null;
      /* №138: планъ съ глаголомъ покупки (купить/приобрести/заказать) — вопросъ «купили ли, какъ собирались?», а не «сходили» */
      try {
        if (pick98.k === 'plans' && /(?:^|[^а-яеіѣ])(?:купить|куплю|купимъ?|куплен|покупить|приобр|заказать|закажу)/i.test(String(pick98.f.val || ''))) {
          _tpl98 = 'Ну какъ, «{VAL}» — купили ли, какъ собирались?';
          try { window.__zaharBuyRemindCtx140 = { turn: window.__zaharTurn59e || 0, item: pick98.f.val, ts: Date.now() }; } catch (eRem140) {} /* №140: крючокъ одноходоваго слушателя напоминанья о покупке */
        }
      } catch (eP138) {}
      return String(_tpl98).replace('{VAL}', pick98.f.val || '');
    } catch (eFw98) { return null; }
  }
  /* Записать снасть к последнему улову (Часть 4) */
  function noteCatchGear98(gear) {
    try {
      var p = get();
      if (!p || !p.catches || !p.catches.length) return false;
      p.catches[p.catches.length - 1].gear = String(gear || '').slice(0, 60);
      save(curKey(), p);
      return true;
    } catch (e) { return false; }
  }
  /* Машина №2: одноходовый слушатель — ответ на вопрос предыдущего хода (Часть 4) */
  function pendingAnswer98(q, pq) {
    try {
      var s = String(q || '').trim();
      if (!s || s.length > 80) return null;
      var low = s.toLowerCase().replace(/ё/g, 'е').replace(/ѣ/g, 'е').replace(/ъ/g, '');
      var qt = pq && pq.qType ? String(pq.qType) : 'generic';
      if (/^(?:да|ага|конечно|будем|записали|так\s+точно|сударь|давайте|ладно|хорошо|правильно)(?=$|[\s,.!?])/i.test(low)) { /* №99 */
        if (qt === 'invite') { try { if (window.ZAHAR87 && typeof window.ZAHAR87.saveTrip === 'function') window.ZAHAR87.saveTrip('воскресенье'); } catch (eTr99) {} } /* №99фикс: сговоръ до возврата */
        if (qt === 'invite') return 'Прекрасно, {N}! Встрѣчаемся — снасть наготовѣ, вѣдерко возьмите да тѣплую рубаху.';
        if (qt === 'gear' || qt === 'catch_gear') return 'Такъ и запишу, {N}: со снастью договорились — какъ дастъ, такъ и къ дѣлу!';
        if (qt === 'bio') return 'Записалъ у меня въ тетради, {N}. Приятно имѣть дѣло.';
        return 'Понялъ васъ, {N}. Ключу вашъ вѣрный сигнал — продолжаемъ.';
      }
      if (/^(?:нет|не\s+буду|ни\s+за\s+что|не\s+хочу|не\s+надобно|не\s+стоит)(?=$|[\s,.!?])/i.test(low)) { /* №99 */
        if (qt === 'invite') return 'Какъ угодно, {N} — не въ обиду: пригласите, какъ время выйдетъ!';
        if (qt === 'gear' || qt === 'catch_gear') return 'Тоже вѣрно, {N} — не записалъ: снасти у всякаго свои.';
        if (qt === 'bio') return 'Не въ настойчивость, {N} — тетрадь открыта, какъ вспомните — скажете.';
        return 'Понялъ васъ, {N} — оставляю какъ было.';
      }
      var _g98m = low.match(/(?:^|[^а-яе])на\s+(живца|червя|мормышку|воблу|перловку|хлеб|кашу|опарыша|мотыля)/i);
      if (_g98m && (qt === 'gear' || qt === 'catch_gear')) { /* №99фикс: скобки приоритета */
        noteCatchGear98(_g98m[1]);
        return 'Записалъ, {N}: на ' + _g98m[1] + ' — въ тетрадку, къ послѣднему улову.';
      }
      if (/(?:не\s+знаю|не\s+ходил|не\s+ездил)/i.test(low) && (qt === 'gear' || qt === 'catch_gear')) return 'Что жъ, {N}, впредь запишемъ — тетрадь всегда подъ рукой.';
      /* №114-2: ответ гостя на вопрос «Какъ погода у васъ нынчѣ?» — температура или качественная оценка */
      if (qt === 'guest_wx') {
        if (/\?/.test(s)) return null; /* встрѣчный вопросъ — тѣхій сбросъ */
        var _lowWx114 = low.replace(/[ъь]/g, '');
        var _badDate114 = /(?:январ|феврал|март|апрел|июн|июл|август|сентябр|октябр|ноябр|декабр|\d{1,2}\s*[-/]\s*\d{1,4})/i.test(_lowWx114);
        var _t114 = null;
        var _mD114 = _lowWx114.match(/(?:^|[^0-9])([-−]\s*\d{1,2})(?!\d)/);
        var _mP114 = _lowWx114.match(/(?:^|[^0-9])(\+\s*\d{1,2})(?!\d)/);
        if (_mD114) _t114 = -parseInt(_mD114[1].replace(/[^\d]/g, ''), 10);
        else if (_mP114) _t114 = parseInt(_mP114[1].replace(/[^\d]/g, ''), 10);
        else {
          /* числа прописью: формы БЕЗ ь (слѣд въ низъ: ь снятъ), от длинных къ короткимъ */
          var _u114 = [
            ['сорок пят', 45], ['сорок четыре', 44], ['сорок три', 43], ['сорок два', 42], ['сорок один', 41],
            ['тридцат девят', 39], ['тридцат восем', 38], ['тридцат сем', 37], ['тридцат шест', 36], ['тридцат пят', 35],
            ['тридцат четыре', 34], ['тридцат три', 33], ['тридцат два', 32], ['тридцат один', 31],
            ['двадцат девят', 29], ['двадцат восем', 28], ['двадцат сем', 27], ['двадцат шест', 26], ['двадцат пят', 25],
            ['двадцат четыре', 24], ['двадцат три', 23], ['двадцат два', 22], ['двадцат один', 21],
            ['одиннадцат', 11], ['двенадцат', 12], ['тринадцат', 13], ['четырнадцат', 14], ['пятнадцат', 15],
            ['шестнадцат', 16], ['семнадцат', 17], ['восемнадцат', 18], ['девятнадцат', 19],
            ['двадцат', 20], ['тридцат', 30], ['сорок', 40],
            ['четырех', 4], ['десят', 10], ['восьми', 8], ['восем', 8],
            ['девяти', 9], ['девят', 9], ['шести', 6], ['шест', 6], ['семи', 7], ['сем', 7],
            ['пяти', 5], ['пят', 5], ['двух', 2], ['два', 2], ['трех', 3], ['три', 3],
            ['четыре', 4], ['одного', 1], ['один', 1], ['нул', 0], ['нол', 0]
          ];
          for (var _ux114 = 0; _ux114 < _u114.length; _ux114++) {
            var _mU114 = _lowWx114.match(new RegExp('(?:^|[^а-я])' + _u114[_ux114][0].replace(/ /g, '\\s+') + '(?![а-я])', 'i'));
            if (_mU114) { _t114 = _u114[_ux114][1]; break; }
          }
          if (_t114 != null) {
            var _nP114 = _lowWx114.match(/(?:минус|мороз[а-я]*|ниже\s+нуля|стуж)/);
            var _pP114 = _lowWx114.match(/(?:плюс|тепл[а-я]*|жарк)/);
            if (_nP114 || _pP114) {
              var _numPos114 = 0;
              try { var _mUL = _lowWx114.match(new RegExp('(?:^|[^а-я])(' + _u114.map(function (z114) { return z114[0].replace(/ /g, '\\s+'); }).join('|') + ')(?![а-я])', 'i')); if (_mUL) _numPos114 = _mUL.index; } catch (eUp114) {}
              var _dN114 = _nP114 ? Math.abs(_nP114.index - _numPos114) : 9999;
              var _dP114 = _pP114 ? Math.abs(_pP114.index - _numPos114) : 9999;
              if (_dN114 <= _dP114) _t114 = -_t114;
            } else {
              _t114 = null; /* безъ знака и слова — не температура (защита отъ датъ) */
            }
          }
        }
        if (_t114 != null && !_badDate114 && Math.abs(_t114) <= 45) {
          try { window.__zaharGuestTemp114 = _t114; } catch (eT114p) {}
          return 'Записалъ въ тетрадку, {N}: у васъ нынчѣ ' + (_t114 > 0 ? '+' : '') + _t114 + '°С. Буду знать, какова погода въ вашихъ краяхъ!';
        }
        if (/(?:нормальн|сносн|хорош|терпим|неплох|отличн|тепл|жарк|свеж|прохладн|холодн|мороз|стуж|снег|дожд|ветер|ветр|пасмурн|ясн|тихо|сыро)/i.test(low)) {
          try { window.__zaharGuestWxDone114 = true; } catch (eWx114d) {}
          var _gwq114 = (window.ZAHAR_PHRASES && typeof window.ZAHAR_PHRASES.zaharGuestWxQual15 === 'function') ? window.ZAHAR_PHRASES.zaharGuestWxQual15() : null;
          if (_gwq114) return _gwq114;
        }
        return null; /* не похоже на погоду — тѣхій сбросъ, какъ по контракту */
      }
      return null;
    } catch (e) { return null; }
  }
window.ZAHAR_PROFILE = {
  version: VERSION,
  nameGate98: zaharNameGuard98, rejRe96: REJ_RE96, /* №99 */
  renderNotebook: renderNotebook,
  capName15: capName15, tasteReply15: tasteReply15, /* эт.15 №87 */
    modernReply: function () { try { return fillN43(decoPick96(POST_MODERN, 'modern')); } catch (eMR189) { return ''; } },
  setTrust: setTrust,
  get: get, noteTheme: noteTheme, noteManner: noteManner, noteVisitIfNeeded: noteVisitIfNeeded,
  noteCatch: noteCatch, noteFact: noteFact, notePerson: notePerson, merge: merge, noteCity: noteCity, rekeyFrom: rekeyFrom,
  /* №98 Часть3/4: машины тетради и слушателя */
  noteUltimate98: ultimativeNote98, factWeave98: factWeave98, noteCatchGear98: noteCatchGear98, pendingAnswer98: pendingAnswer98,
  tops: function (n) { return tops(get(), n || 3); },
  dump: dump, erase: erase, card: card,
  /* №96 Часть1: контрактъ украшеній */
  decoValid96: decoValid96, decoCommit96: decoCommit96, decoStrip96: decoStrip96,
  decoFrozen96: decoFrozen96, decoFreeze96: decoFreeze96, decoStageGet96: decoStageGet96,
  decoFree96: decoFree96, decoPick96: decoPick96, decoEvent96: decoEvent96,
  decoMoodBad96: decoMoodBad96, decoThemeOk96: decoThemeOk96, splitPatron96: splitPatron96
};
/* №43: Единый пульт настроения — публичное API для всѣх слоевъ */
window.ZAHAR_PROFILE.noteMsg = noteMsg;
window.ZAHAR_PROFILE.mood = mood;
window.ZAHAR_PROFILE.buildPrefix = buildPrefix;
window.ZAHAR_PROFILE.buildSuffix = buildSuffix;
window.ZAHAR_PROFILE.ladder14 = ZaharLadder14; /* эт.14 №82 */
window.ZAHAR_PROFILE.setPsy13 = function (o) { try { var p = get(); for (var k in o) p.psyche[k] = o[k]; save(curKey(), p); } catch (eSp13) {} };
window.ZAHAR_PROFILE.anchors13 = ZaharAnchors13;
window.ZAHAR_PROFILE.drums13 = { d1: DRUM1_REALITY, d2: DRUM2_OBS, d3: DRUM3_OUTRO, pick1: ZaharDrum1Pick13, pick2: ZaharDrum2Pick13, pick3: ZaharDrum3Pick13 };
window.ZAHAR_PROFILE.bridges13 = BRIDGES190;

// Обёртка надъ ZAHAR_ASK: тему, манеру и визитъ пишемъ на каждый ходъ (гость -> Захаръ)
function hookAsk() {
  if (window.__zhpHook) return true;
  if (typeof window.ZAHAR_ASK !== 'function') return false;
  window.__zhpHook = true;
  var orig = window.ZAHAR_ASK;
  window.ZAHAR_ASK = function (q) {
    try { window.__zaharLastQuery98 = q; } catch (eQ99) {} /* №99: депеша для стражей */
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
    try { ZaharAnchors13(String(q || '')); } catch (eAnc13) {}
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
  var wrapped = function (n) { /* №99: стражъ имени въ обертке — сомнительное имя не доходитъ до тетради */ if (!zaharNameGuard98(String(n || ''))) { console.info(TAG + ' №99: имя отклонено оберткой'); return undefined; } var r = f.apply(this, arguments); try { merge(String(n || '')); } catch (e) {} return r; };
  wrapped.__zhp = true;
  window.zaharSetName = wrapped;
  console.info(TAG + ' ловецъ имени при тетради: представился — тетрадь слита');
  return true;
}
var tries = 0;
(function wait() {
  var a = hookAsk(), b = hookName();
  if ((!a || !b) && ++tries < 40) setTimeout(wait, 500);
/* №95 эт.2: при загрузкѣ страницы — тетрадь возвращаетъ имя/возрастъ/полъ/станцію */
try {
  (function bootSync95() {
    var _nb95 = null;
    try {
      if (typeof window.zaharMemory === 'function' && window.zaharMemory() && window.zaharMemory().notebook) _nb95 = window.zaharMemory().notebook;
    } catch (eBt1) {}
    if (!_nb95) {
      try {
        var _raw95 = localStorage.getItem('zahar_memory_v1');
        if (_raw95) { var _j95 = JSON.parse(_raw95); if (_j95 && _j95.notebook) _nb95 = _j95.notebook; }
      } catch (eBt2) {}
    }
    if (_nb95 && _nb95.name && !window.ZAHAR_USER_NAME) {
      window.ZAHAR_USER_NAME = String(_nb95.name);
      try { var _pg96 = load(curKey()); if (_pg96) { splitPatron96(_pg96); save(curKey(), _pg96); } } catch (e96bs) {} /* №96 1.6 */
      if (_nb95.age) window.ZAHAR_USER_AGE = _nb95.age;
      if (_nb95.gender) window.ZAHAR_USER_GENDER = _nb95.gender;
      if (_nb95.station) window.ZAHAR_USER_STATION = _nb95.station;
    }
  })();
} catch (eBoot95) {}
})();
  /* №118 Блок4.3: мостикъ — не раньше 30 минутъ съ записъ темы въ тетрадь; слово въ предложномъ падежѣ */
  window.zaharBridgeGate118 = function (cand) {
    try {
      if (!cand) return null;
      var _ts = Number(cand.ts || cand.usedAt || 0);
      if (_ts && Date.now() - _ts < 1800000) return null;
      var _m118 = { 'лося': 'лосѣ', 'барсука': 'барсукѣ', 'рыбалку': 'рыбалкѣ', 'ружье': 'ружьѣ' };
      var _w = String(cand.w || '');
      if (_m118[_w]) { var _c = Object.assign({}, cand); _c.w = _m118[_w]; return _c; }
      return cand;
    } catch (eBG118) { return cand; }
  };
  /* №124: пересевъ словъ изъ двухъ лентъ — флагъ на карточкѣ (по гостю), порогъ «3+ разъ»;
     источники: zahar_log_v4 (гость) и zahar_memory_v1.tape (собеседникъ, поле text) */
  try {
    var _pSeed = get();
    if (_pSeed && !_pSeed.__wordsSeeded124) {
      var _tapes123 = [];
      try { var _l4 = JSON.parse(localStorage.getItem('zahar_log_v4') || 'null'); if (Array.isArray(_l4)) _tapes123.push({ arr: _l4, who: 'guest' }); } catch (eS123a) {}
      try {
        var _mem123 = null;
        try { if (typeof window.zaharMemory === 'function' && window.zaharMemory()) _mem123 = window.zaharMemory(); } catch (eM123a) {}
        if (!_mem123 || !Array.isArray(_mem123.tape)) {
          try { var _mr123 = JSON.parse(localStorage.getItem('zahar_memory_v1') || 'null'); if (_mr123 && Array.isArray(_mr123.tape)) _mem123 = _mr123; } catch (eM123b) {}
        }
        if (_mem123 && Array.isArray(_mem123.tape)) _tapes123.push({ arr: _mem123.tape, who: 'собеседник' });
      } catch (eS123c) {}
      var _cnt123 = {}, _gnw123 = String(window.ZAHAR_USER_NAME || '').trim().split(/\s+/)[0] || '';
      _gnw123 = _gnw123.toLowerCase().replace(/ё/g, 'е').slice(0, 5);
      for (var _ti123 = 0; _ti123 < _tapes123.length; _ti123++) {
        for (var _ej123 = 0; _ej123 < _tapes123[_ti123].arr.length; _ej123++) {
          var _en123 = _tapes123[_ti123].arr[_ej123];
          if (!_en123 || _en123.who !== _tapes123[_ti123].who) continue; /* №124: только своя лента */
          var _tx123 = String(_en123.text || '').toLowerCase().replace(/ё/g, 'е');
          var _tw123 = _tx123.match(/[а-яеѣёі]{3,}/g) || [];
          for (var _wk123 = 0; _wk123 < _tw123.length; _wk123++) {
            var _wq123 = _tw123[_wk123];
            if (ULT98_STOP[_wq123]) continue;
            if (_gnw123 && _wq123.slice(0, 5) === _gnw123) continue;
            var _sk123 = (_wq123.length >= 5) ? _wq123.slice(0, 5) : _wq123;
            _cnt123[_sk123] = (_cnt123[_sk123] || 0) + 1;
          }
        }
      }
      if (_pSeed) {
        if (!_pSeed.speech || !_pSeed.speech.words) _pSeed.speech = { words: {} };
        /* №124: старые слова очищаются — пересчёт по живым источникам */
        _pSeed.speech.words = {};
        var _seeded123 = false;
        for (var _sk2 in _cnt123) {
          if (_cnt123[_sk2] >= 3) { _pSeed.speech.words[_sk2] = Math.min(_cnt123[_sk2], 12); _seeded123 = true; }
        }
        if (_seeded123) {
          var _ks123 = Object.keys(_pSeed.speech.words);
          if (_ks123.length > 60) {
            _ks123.sort(function (a, b) { return _pSeed.speech.words[b] - _pSeed.speech.words[a]; });
            var _nw123 = {}; for (var _wi3 = 0; _wi3 < 60; _wi3++) _nw123[_ks123[_wi3]] = _pSeed.speech.words[_ks123[_wi3]];
            _pSeed.speech.words = _nw123;
          }
        }
        try { _pSeed.__wordsSeeded124 = true; save(curKey(), _pSeed); } catch (eSv123) {} /* №124: флагъ на карточкѣ */
      }
    }
  } catch (eSeed123) {}
})();

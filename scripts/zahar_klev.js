/* scripts/zahar_klev.js — сводка клева Оби у Барнаула на 7 дней.
   Версія 9 №134 (5.12.2026): честность по льду — коли мѣру льда не выкладываемъ,
   сводка прямо говоритъ: «льда не сосчиталъ — данныхъ для просчета не достаточно».
   Влажность въ счете (съ zahar_forecast v6): сырость въ воздухѣ съ морозомъ
   (90% и болѣе при −5° и ниже) — туманъ да изморозь, клѣвъ вялый (−2 всѣмъ);
   поле hum — въ каждомъ дне.
   Версія 8 №118 (3.12.2026): водяная память — сводка ведетъ data/ob_state.json
   (уровень да ходъ по днямъ) и смотритъ, что было тремя днями раньше:
   три дня прибыли — вода мутится (−2 всѣмъ), три дня спада — хищникъ на ямахъ
   (+2 хищнику), а коли вода устоялась после пика — рыба мѣста приглядѣла
   (+3 всѣмъ). Версія 7 №117 (3.12.2026): лёдъ по стефановой мѣрѣ — сумма градусо-дней
   мороза ведется въ data/ice_state.json (каждый запуск помнитъ свой день;
   толщина h = 1,7·√AFDD, бѣльше 75 смъ не растетъ, на Оби такое мѣсто),
   кислородный гнѣтъ подъ толстымъ снѣжнымъ льдомъ (мирной рыбѣ тяжче всѣхъ,
   налимъ не вянетъ), барическая волна внутри дня по почасовымъ (размахъ
   давленія 5 гПа и болѣе — рыба ко дну). Прямыхъ мѣровъ льда и кислорода
   въ открытыхъ данныхъ нѣтъ — потому мѣра модельная; счетъ ведется съ
   перваго запуска версии 7, прежней зимы онъ не помнитъ. История версій:
   Версія 6 №116 (2.12.2026): зорьки — ночь/утро/день/вѣчеръ по почасовымъ,
   поля dayparts да bestpart, флагъ zorya.
   Версія 5 №115 (2.12.2026): мѣсяцъ по дню, плавающий порогъ давленія,
   лёдъ въ трехъ стадіяхъ, посленерестовое безклѣвье, 21 рыба.
   Версія 4 №114 (2.12.2026): 19 рыбъ въ сводкѣ каждый деньъ — добавлены
   стерлядь, осетръ, нельма, муксунъ, хариусъ, таймень.
   Версія 3 №111 (2.12.2026): поле all — всѣ рыбы каждый деньъ.
   Основа: направленіе вѣтра (запад/юго-западъ — въ руку, северъ/востокъ/
   юго-востокъ — глушитъ), сдвигъ тепла ко вчерашнему дню, осадки въ
   миллиметрахъ, луна по чину чата (новолуніе 6.1.2000 18:14 UTC, мѣсяцъ
   29.530588853). Пишетъ data/klev.json; молчаніе источниковъ не роняетъ
   запускъ. */
const fs = require('fs');
const path = require('path');

const SYN = 29.530588853;
const REF = Date.UTC(2000, 0, 6, 18, 14); /* новолуние — как въ zahar_chat */

const MOON_NAMES = {
  new: 'новолуніе — не видна',
  waxC: 'молодой серпъ, растетъ',
  firstQ: 'первая четверть',
  wax: 'наливная луна (прибывающая)',
  full: 'полная луна',
  wane: 'ущербная луна',
  lastQ: 'послѣдняя четверть',
  oldC: 'старый серпъ',
};

function moonOf(dateStr) {
  const noon = Date.UTC(+dateStr.slice(0, 4), +dateStr.slice(5, 7) - 1, +dateStr.slice(8, 10), 12);
  let frac = ((noon - REF) / 86400000 / SYN) % 1;
  if (frac < 0) frac += 1;
  if (frac < 0.03 || frac > 0.97) return { key: 'new', name: MOON_NAMES.new };
  if (frac < 0.21) return { key: 'waxC', name: MOON_NAMES.waxC };
  if (frac < 0.29) return { key: 'firstQ', name: MOON_NAMES.firstQ };
  if (frac < 0.46) return { key: 'wax', name: MOON_NAMES.wax };
  if (frac < 0.54) return { key: 'full', name: MOON_NAMES.full };
  if (frac < 0.71) return { key: 'wane', name: MOON_NAMES.wane };
  if (frac < 0.79) return { key: 'lastQ', name: MOON_NAMES.lastQ };
  return { key: 'oldC', name: MOON_NAMES.oldC };
}

/* направление: 210–330° (юго-запад…северо-запад) — добрый;
   330–120° (север…юго-восток через восток) — худой; прочее — серединка */
function dirClass(deg) {
  if (deg == null) return null;
  const a = ((deg % 360) + 360) % 360;
  if (a >= 210 && a <= 330) return 'good';
  if (a > 330 || a <= 120) return 'bad';
  return 'mid';
}

/* рыбы Оби у Барнаула: нерест (месяцы 1..12), преднерестовый жор,
   зимняя спячка, реакция на давление/ветер/погоду/воду/луну.
   wT — таблица [порог температуры воды, прибавка]. */
const FISHES = [
  { name: 'налимъ', pred: 1, spawnM: [12, 1, 2], spawnSoft: 1, preM: [11],
    wT: [[2, 15], [6, 10], [8, 0], [99, -15]], pdF: 6, pdR: -4,
    windS: 2, windM: 2, windB: -4, wW: 3, wE: -3, highP: -4, clear: 4, snow: 2, thaw: 0,
    fullMoon: 8, newMoon: 3,
    gear: 'ночами на живца — ершика или пескаря; закидка у ямъ да корягъ, до утра оставляйте' },
  { name: 'щука', pred: 1, spawnM: [4, 5], preM: [3],
    wT: [[4, 6], [8, 2], [12, 0], [99, -2]], pdF: 12, pdR: -6,
    windS: 0, windM: 5, windB: -6, wW: 4, wE: -4, highP: -2, clear: -2, thaw: 4,
    fullMoon: 0, newMoon: 4,
    gear: 'жерлицы у края травы да у омутовъ, на живца; по перволедью — самая пора' },
  { name: 'судакъ', pred: 1, spawnM: [5, 6], preM: [4],
    wT: [[4, 6], [8, 2], [12, 0], [99, -2]], pdF: 8, pdR: -4,
    windS: 2, windM: 2, windB: -8, wW: 2, wE: -4, highP: -4, clear: 0, thaw: 2,
    fullMoon: 0, newMoon: 3,
    gear: 'живецъ — ершикъ или пескарь; жерлица да дорожка съ бѣлесой блесной, у омутовъ' },
  { name: 'окунь', pred: 1, spawnM: [5, 6], preM: [4],
    wT: [[4, 4], [8, 2], [12, 0], [99, -2]], pdF: 8, pdR: -2,
    windS: -2, windM: 6, windB: -6, wW: 3, wE: -3, highP: -2, clear: 2, thaw: 2,
    fullMoon: 0, newMoon: 2,
    gear: 'червякъ да малекъ мелкою удочкой у затоновъ; со льда — зимняя удочка' },
  { name: 'ершъ', pred: 1, spawnM: [4, 5], preM: [3],
    wT: [[4, 5], [8, 2], [12, 0], [99, -2]], pdF: 2, pdR: 0,
    windS: 2, windM: 0, windB: -4, wW: 1, wE: -2, highP: -2, clear: 2, thaw: 0,
    fullMoon: 0, newMoon: 0,
    gear: 'червякъ гдѣ глубже да тишѣ; уха изъ него навариста' },
  { name: 'лещъ', pred: 0, spawnM: [5, 6], preM: [4],
    wT: [[4, -10], [8, -6], [12, -2], [99, 0]], pdF: -8, pdR: 0,
    windS: 4, windM: 0, windB: -8, wW: 2, wE: -4, highP: -6, clear: -2, thaw: 4,
    fullMoon: -3, newMoon: 0,
    gear: 'закидка съ грузиломъ на червя, на мѣстѣ прикормленномъ; къ ямамъ отходитъ' },
  { name: 'сорога', pred: 0, spawnM: [4, 5], preM: [3],
    wT: [[4, -4], [8, -4], [12, -2], [99, 0]], pdF: -6, pdR: 0,
    windS: 4, windM: 2, windB: -8, wW: 2, wE: -3, highP: -4, clear: -2, thaw: 6, snow: 6,
    fullMoon: -2, newMoon: 0,
    gear: 'опарышъ да мякишъ мелкою удочкой у тростника; со льда — на мормышку' },
  { name: 'елецъ', pred: 0, spawnM: [3, 4], preM: [2],
    wT: [[4, -4], [8, -4], [12, -2], [99, 0]], pdF: -4, pdR: 0,
    windS: 2, windM: 0, windB: -6, wW: 0, wE: -4, highP: -4, clear: -4, thaw: 8, snow: 8,
    fullMoon: -2, newMoon: 0,
    gear: 'мушка да червякъ поплавочной на перекатахъ; въ оттепели съ метелью — самый часъ' },
  { name: 'язь', pred: 0, spawnM: [5, 6], preM: [4],
    wT: [[4, -8], [8, -6], [12, -2], [99, 0]], pdF: -6, pdR: 0,
    windS: 2, windM: 0, windB: -8, wW: 2, wE: -4, highP: -4, clear: -2, thaw: 2,
    fullMoon: -2, newMoon: 0,
    gear: 'червякъ да хлѣбъ у ямъ; подъходитъ тихонько — рыба пугливая' },
  { name: 'пескарь', pred: 0, spawnM: [5, 6, 7, 8], preM: [4],
    wT: [[4, -8], [8, -4], [12, -2], [99, 0]], pdF: -4, pdR: 0,
    windS: 3, windM: 0, windB: -6, wW: 2, wE: -3, highP: -2, clear: -2, thaw: 2,
    fullMoon: 0, newMoon: 0,
    gear: 'червякъ у песчаной мели; а самъ — славный живецъ для налима да судака' },
  { name: 'пелядь', pred: 0, spawnM: [9, 10], preM: [],
    wT: [[4, -4], [8, -2], [12, 0], [99, 0]], pdF: -4, pdR: 0,
    windS: 2, windM: 0, windB: -6, wW: 2, wE: -3, highP: -2, clear: 0, thaw: 2,
    fullMoon: 0, newMoon: 0,
    gear: 'опарышъ поплавочной у заводей; по перволедью со льда на мормышку' },
  { name: 'уклейка', pred: 0, spawnM: [5, 6], preM: [4],
    wT: [[4, -10], [8, -4], [12, 0], [99, 2]], pdF: -4, pdR: 0,
    windS: 3, windM: 2, windB: -4, wW: 1, wE: -3, highP: -2, clear: 0, thaw: 4, snow: 4,
    fullMoon: -2, newMoon: 0,
    gear: 'опарышъ да мякишъ у верховъ, гдѣ тишь да рябь легкая; со льда — изредка на мормышку' },
  { name: 'густера', pred: 0, spawnM: [5, 6], preM: [4],
    wT: [[4, -8], [8, -4], [12, -2], [99, 0]], pdF: -6, pdR: 0,
    windS: 4, windM: 0, windB: -6, wW: 2, wE: -3, highP: -4, clear: -2, thaw: 4, snow: 4,
    fullMoon: -2, newMoon: 0,
    gear: 'червь да опарышъ со дна, гдѣ ямы да илъ; со льда — на прикормленномъ мѣстѣ, мотыль' },
  { name: 'карась', pred: 0, sleepM: [11, 12, 1, 2, 3], spawnM: [5, 6], preM: [4],
    wT: [[4, -12], [8, -8], [12, -4], [99, 0]], pdF: -4, pdR: 0,
    windS: 2, windM: 0, windB: -6, wW: 1, wE: -3, highP: -4, clear: -4, thaw: 2,
    fullMoon: 0, newMoon: 0,
    gear: 'червь да мякишъ у берега, гдѣ трава да илъ — но то весеннее дѣло' },
  { name: 'сазанъ', pred: 0, sleepM: [11, 12, 1, 2, 3, 4], spawnM: [5, 6], preM: [4],
    wT: [[8, -12], [12, -6], [16, 0], [99, 0]], pdF: -4, pdR: 0,
    windS: 0, windM: 0, windB: -6, wW: 1, wE: -2, highP: -4, clear: -2, thaw: 0,
    fullMoon: 0, newMoon: 0,
    gear: 'пареный горохъ да жмыхи, снасть крепкая — но то лѣтнее дѣло' },
  { name: 'стерлядь', pred: 0, spawnM: [5, 6], preM: [4],
    wT: [[4, -8], [8, -4], [12, 0], [99, 0]], pdF: -4, pdR: 0,
    windS: 2, windM: 0, windB: -6, wW: 2, wE: -3, highP: -4, clear: -2, thaw: 2,
    fullMoon: -2, newMoon: 0,
    gear: 'закидка на червя у ямъ да яровъ; со льда — изъ прорубей у ямъ, добыча редкая да знатная' },
  { name: 'осетръ', pred: 0, sleepM: [12, 1, 2, 3], spawnM: [5, 6], preM: [4],
    wT: [[4, -10], [8, -6], [12, 0], [99, 0]], pdF: -6, pdR: 0,
    windS: 2, windM: 0, windB: -6, wW: 2, wE: -3, highP: -4, clear: -2, thaw: 0,
    fullMoon: -2, newMoon: 0,
    gear: 'донная перемычка на червя да выползка у яровъ — но то лѣтнее дѣло' },
  { name: 'нельма', pred: 1, spawnM: [9, 10], preM: [8],
    wT: [[2, 8], [6, 4], [8, 0], [99, -4]], pdF: 6, pdR: -3,
    windS: 2, windM: 2, windB: -6, wW: 3, wE: -4, highP: -4, clear: 2, thaw: 2,
    fullMoon: 0, newMoon: 2,
    gear: 'дорожка съ блесной у глубокихъ ямъ; со льда — отвесная блесна у ямъ' },
  { name: 'муксунъ', pred: 0, spawnM: [9, 10], preM: [8],
    wT: [[2, 6], [6, 4], [8, 0], [99, -4]], pdF: -4, pdR: 0,
    windS: 2, windM: 0, windB: -6, wW: 2, wE: -3, highP: -2, clear: 0, thaw: 2,
    fullMoon: -2, newMoon: 0,
    gear: 'мормышка съ мотылемъ да сальцемъ со льда у ямъ; по открытой — поплавочная у заводей' },
  { name: 'хариусъ', pred: 0, spawnM: [4, 5], preM: [3],
    wT: [[2, 10], [6, 6], [8, 0], [99, -6]], pdF: 4, pdR: -2,
    windS: 2, windM: 2, windB: -6, wW: 3, wE: -4, highP: -2, clear: 2, thaw: 2,
    fullMoon: 0, newMoon: 1,
    gear: 'мушка да червякъ у быстрины и камней; со льда — мормышка съ личинкой' },
  { name: 'таймень', pred: 1, spawnM: [4, 5], preM: [3],
    wT: [[2, 8], [6, 4], [8, 0], [99, -4]], pdF: 6, pdR: -3,
    windS: 2, windM: 2, windB: -8, wW: 3, wE: -4, highP: -4, clear: 0, thaw: 2,
    fullMoon: 0, newMoon: 2,
    gear: 'дорожка у омутовъ съ блесной; со льда — отвесная блесна у ямъ, ночью клюнетъ' },
];

const SLEEP_WORD = { 'карась': 'въ иле зимовать легъ', 'сазанъ': 'въ ямахъ залегъ до весны', 'осетръ': 'въ ямахъ зимовать легъ до весны' };

const VERDICTS = {
  great: [
    'Клѣвъ нынчѣ добръ, {N}: день въ руки просится — снасть наводите да идите.',
    'Рыба бодра, {N}: клѣвъ изрядный — по всей вѣроятности, уловъ будетъ.',
    'Разъ такой выпалъ, {N}, что грехъ дома сидѣть: клѣвъ добрый.',
  ],
  good: [
    'Клѣвъ серединный, {N}: брать будетъ, да безъ азарта — на зарѣ пробуйте.',
    'Не раздолье, да и не глухарь, {N}: клѣвъ вѣрный, терпѣніе надобно.',
    'Клѣвъ таковъ, {N}: половить можно, только снасть тонкая да тишь.',
  ],
  weak: [
    'Клѣвъ вялый, {N}: рыба лѣнива — беретъ неохотно, на зорѣ и то.',
    'День серенькій, {N}: клѣвъ слабъ — лучше на прикормленномъ мѣстѣ сидѣть.',
    'Не нынчѣ день, {N}: клѣвъ вялый; ежели пойдете — терпѣнія запасите.',
  ],
  bad: [
    'Клѣвъ дуренъ, {N}: рыба залегла — не мучай ее, лучше по дѣламъ сходить.',
    'Нынчѣ не часъ, {N}: клѣвъ слабъ — отложите до перемѣны погоды.',
    'Обь нынчѣ молчитъ, {N}: клѣвъ дуренъ — посидѣте у самовара лучше.',
  ],
};

function verdictFor(s) {
  return s >= 70 ? VERDICTS.great : s >= 55 ? VERDICTS.good : s >= 40 ? VERDICTS.weak : VERDICTS.bad;
}

/* вѣрдиктъ дѣтерминированъ: хэшъ даты, а не жребій — два запуска въ одинъ
   день даютъ одну фразу */
function dayHash(dateStr) {
  let h = 0;
  for (let i = 0; i < dateStr.length; i++) h = (h * 31 + dateStr.charCodeAt(i)) >>> 0;
  return h % 3;
}

/* осадки средней мѣры (2–10 мм): плавный переходъ отъ подъема хищнику
   къ глушенію, безъ пустой зоны */
function precipAdj(f, p) {
  if (p <= 2) return f.pred ? 3 : 0;
  if (p > 10) return -6;
  return f.pred ? Math.round(3 - (p - 2) * 1.125) : -Math.round((p - 2) * 0.75);
}

/* вѣтръ безъ пустой зоны: межу 12 и 20 — середина мѣжъ тихой и буйною */
function windAdj(f, w) {
  if (w < 3) return f.windS;
  if (w <= 12) return f.windM;
  if (w <= 20) return Math.round(((f.windM || 0) + (f.windB || 0)) / 2);
  return f.windB;
}

/* стадія льда: по водѣ да по числу морозныхъ днейъ вперёдъ отъ дня.
   Вода у нуля — лёдъ уже стоитъ; морозы дальше — толщѣетъ.
   approach — Обь скоро схватитъ; first — перволёдье, хищнику пора;
   settled — глухолѣдье */
function iceStageOf(temp, fwd) {
  if (temp == null) return null;
  if (temp <= 0.5) {
    if (fwd >= 4) return 'settled';
    if (fwd >= 1) return 'first';
    return null;
  }
  if (temp <= 1.5 && fwd >= 2) return 'approach';
  return null;
}

/* посленерестовое безклѣвье: только у рыбъ съ весеннимъ икрометомъ
   (у зимняго налима — иная стезя, у осеннихъ — нетъ болѣзни после нереста) */
function postSpawn(f, mDay) {
  if (f.spawnSoft) return false;
  if (!f.spawnM || f.spawnM.some((m) => m > 7)) return false;
  return f.spawnM.some((m) => ((m % 12) + 1) === mDay);
}

function fishScore(f, d, ctx, mo, iceStage, pHigh, ice) {
  if (f.sleepM && f.sleepM.indexOf(mo) >= 0) return { s: 5, sleep: true };
  let s = 50;
  if (f.spawnM.indexOf(mo) >= 0) s += f.spawnSoft ? -5 : -25;
  else if (f.preM && f.preM.indexOf(mo) >= 0) s += 8;
  else if (postSpawn(f, mo)) s -= 12;

  /* если скачка давленія нетъ, а трендъ есть — беремъ отъ тренда */
  let pd = d.pdelta;
  if (pd == null && typeof d.ptrend === 'string') {
    if (d.ptrend.indexOf('падает') >= 0) pd = -2;
    else if (d.ptrend.indexOf('раст') >= 0) pd = 2;
  }
  if (pd != null) {
    if (pd <= -3) s += f.pdF;
    else if (pd >= 3) s += f.pdR;
    else s += f.pred ? 2 : 5;
  }
  if (d.pressure != null && d.pressure > pHigh) s += f.highP;

  const w = d.wind;
  if (w != null) s += windAdj(f, w);
  const dc = dirClass(d.wdir);
  if (dc === 'good') s += (f.wW || 0);
  else if (dc === 'bad') s += (f.wE || 0);
  else if (dc === 'mid') s += Math.round(((f.wW || 0) + (f.wE || 0)) / 2);

  /* сдвиг тепла: похолодание — хищнику на руку, потепление — наоборот */
  if (d.tshift != null) {
    if (d.tshift <= -3) s += f.pred ? 3 : -2;
    else if (d.tshift >= 3) s += f.pred ? -2 : 1;
  }

  /* осадки количеством: легкій снѣгъ подкармливаетъ, ливень глушитъ */
  if (d.precip != null && d.precip > 0) s += precipAdj(f, d.precip);

  if (d.wcode != null) {
    if (d.wcode >= 51 && d.wcode <= 67) s += f.pred ? 4 : -2;
    if (d.wcode >= 71 && d.wcode <= 77) s += (f.snow || 0);
    if (d.wcode >= 80) s -= 6;
  }
  if (d.wcode === 0) s += (f.clear || 0);

  const wt = ctx.temp;
  if (wt != null && f.wT) {
    let dv = f.wT[f.wT.length - 1][1];
    for (let i = 0; i < f.wT.length; i++) { if (wt <= f.wT[i][0]) { dv = f.wT[i][1]; break; } }
    s += dv;
  }

  if (d.moonKey === 'full') s += (f.fullMoon || 0);
  else if (d.moonKey === 'new') s += (f.newMoon || 0);
  else if (d.moonKey === 'waxC' || d.moonKey === 'wax' || d.moonKey === 'firstQ') s += f.pred ? 1 : 0;
  else if (d.moonKey === 'wane' || d.moonKey === 'lastQ' || d.moonKey === 'oldC') s -= 2;

  if (ctx.delta != null) {
    if (ctx.delta < 0) s += f.pred ? 4 : -4;
    else if (ctx.delta > 0) s += f.pred ? -2 : -6;
    if (ctx.delta <= -12) s += f.pred ? 2 : -2; /* спадъ крутякъ */
    else if (ctx.delta >= 12) s -= 4; /* паводокъ — вода несетъ муть */
  }

  /* лёдъ стадіями: перволёдье — хищнику пора, глухолѣдье — рыба вялая,
     налимъ въ зимѣ хозяинъ и не вянетъ */
  if (iceStage === 'first') { s += f.pred ? 4 : -2; }
  else if (iceStage === 'approach') { if (f.pred) s -= 4; }
  else if (iceStage === 'settled') {
    if (f.pred && f.name !== 'налимъ') s -= 5;
    else if (!f.pred) s -= 3;
  }
  /* кислородный гнѣтъ: подъ толстымъ снѣжнымъ льдомъ воздуху вполовину;
     налимъ подо льдомъ хозяинъ — его не давитъ */
  if (ice) {
    if (ice.o2 === 'poor') { if (f.name !== 'налимъ') s -= f.pred ? 3 : 5; }
    else if (ice.o2 === 'weak') { if (f.name !== 'налимъ') s -= f.pred ? 1 : 3; }
  }

  /* сырость съ морозомъ (№134): туманъ да изморозь — рыба прижалась, клѣвъ вялый */
  if (d.hum != null && d.hum >= 90 && d.tmean != null && d.tmean <= -5) s -= 2;

  /* водяная память: три дня прибыли мутятъ воду, спадъ ставитъ хищника на ямы,
     устоявшаяся вода успокаиваетъ рыбу (сильный паводокъ уже штрафованъ выше) */
  const wl = d.wlevel;
  if (wl) {
    if (wl.stableAfter) s += 3;
    else if (wl.slope >= 6 && !(d.pdelta != null && d.pdelta >= 12)) s -= 2;
    else if (wl.slope <= -5 && f.pred) s += 2;
  }

  /* барическая волна внутри дня: скачетъ давленіе — рыба ко дну */
  if (d.pwave != null && d.pwave >= 5) s -= 2;

  if (!f.pred && mo >= 9 && mo <= 11) s -= 2; /* осень — мирной рыбѣ труднее */

  /* лишняя стужа да жара гасятъ всѣхъ */
  if (d.tmax != null) {
    if (d.tmax <= -20) s -= 4;
    else if (d.tmax <= -15) s -= 2;
    else if (d.tmax >= 30) s -= 4;
  }

  if (s < 5) s = 5;
  if (s > 95) s = 95;
  return { s: Math.round(s) };
}

function dayWhy(d, ctx, iceStage, pHigh, ice) {
  const out = [];
  if (d.pdelta != null) {
    if (d.pdelta <= -3) out.push('давленіе падаетъ — хищникъ оживетъ, а мирная рыба приумолкнетъ');
    else if (d.pdelta >= 3) out.push('давленіе подымается — рыба ко дну прижалась');
    else if (d.pressure != null && d.pressure <= pHigh) out.push('давленіе ровное — рыба привольна');
  }
  if (d.pressure != null && d.pressure > pHigh) out.push('давленіе высоко для здѣшней мѣры — рыба въ ямахъ отсиживаетъ');
  if (ctx.temp != null) {
    if (ctx.temp <= 2) out.push('вода въ Оби ' + String(ctx.temp).replace('.', ',') + '° — налимовъ часъ');
    else if (ctx.temp > 8) out.push('вода тѣпла — налимовъ жоръ миновалъ');
  }
  if (d.wlevel) {
    if (d.wlevel.stableAfter) out.push('вода устоялась — рыба мѣста приглядѣла, беретъ смѣлѣе');
    else if (d.wlevel.slope >= 6) out.push('Обь который день идѣтъ въ гору — вода мутится, клѣвъ хромаетъ');
    else if (d.wlevel.slope <= -5) out.push('Обь который день спадаетъ — хищникъ держится на ямахъ');
  }
  if (d.tshift != null) {
    if (d.tshift <= -3) out.push('тепло ко дню миновало — передъ похолоданіемъ хищникъ бълуетъ');
    else if (d.tshift >= 3) out.push('потеплѣніе пришло — хищникъ приумолкнетъ');
  }
  if (ice) {
    out.push('лёдъ по стефановой мѣрѣ — ' + String(ice.h) + ' смъ');
    if (ice.o2 === 'poor') out.push('кислородъ подъ льдомъ скудѣетъ — рыба вялая, тънко беретъ');
    else if (ice.o2 === 'weak') out.push('подъ льдомъ воздуха вполовину — рыба беретъ неохотно');
  } else if (ice == null && (iceStage == null || iceStage === 'approach')) {
    var _moDy = +String(d.date).slice(5, 7);
    if (_moDy === 12 || _moDy <= 2) out.push('льда не сосчиталъ — данныхъ для просчета не достаточно');
  }
  if (d.hum != null && d.tmean != null && d.tmean <= -5 && d.hum >= 90) out.push('воздухъ сырой съ морозомъ — туманъ да изморозь, клѣвъ вялый');
  if (d.pwave != null && d.pwave >= 5) out.push('давленіе скачетъ въ днѣ — рыба ко дну прижалась');
  const dc = dirClass(d.wdir);
  if (dc === 'good') out.push('вѣтръ ' + d.wdirName + ' — въ руку рыбаку');
  else if (dc === 'bad') out.push('вѣтръ ' + d.wdirName + ' — клѣвъ глушитъ');
  if (d.wind != null && d.wind > 20) out.push('вѣтръ крепкій — рыба забилась въ ямы');
  if (d.precip != null && d.precip > 10) out.push('ливень — клѣвъ сгинетъ');
  if (d.thaw) out.push('оттепель — сорога да елецъ оживаютъ');
  if (d.wcode != null && d.wcode >= 71 && d.wcode <= 77) out.push('снѣгъ нежный — сорога къ клѣву охоча');
  if (d.moonKey === 'full') out.push('луна полная — свѣтлыя ночи налиму на руку');
  else if (d.moonKey === 'new') out.push('луна млада — тѣмныя ночи, хищникъ смѣлѣе');
  else if (d.moonKey === 'waxC' || d.moonKey === 'wax' || d.moonKey === 'firstQ') out.push('луна прибываетъ — хищникъ смѣлѣе беретъ');
  else if (d.moonKey === 'wane' || d.moonKey === 'lastQ' || d.moonKey === 'oldC') out.push('луна на убыли — клѣвъ к вечеру приумолкнетъ');
  if (iceStage === 'first') out.push('перволёдье — пора жерлицъ да мормышекъ, хищникъ ходитъ');
  else if (iceStage === 'settled') out.push('лёдъ въсталъ — глухолѣдье, рыба вялая');
  else if (iceStage === 'approach') out.push('Обь подъ берегомъ скоро схватитъ — рыбалка переменится');
  if (ctx.delta != null) {
    if (ctx.delta <= -12) out.push('спадъ крутякъ — рыба мѣста смѣнила, хищнику сподручно');
    else if (ctx.delta >= 12) out.push('паводокъ — вода несетъ муть, клѣвъ молчитъ');
    else if (ctx.delta < 0) out.push('Обь на спадѣ — рыба на ямахъ, хищнику сподручно');
    else if (ctx.delta > 0) out.push('Обь на прибытіи — вода мутится, рыба растерялась');
  }
  if (d.tmax != null && d.tmax <= -15) out.push('стужа въстала — рыба стоитъ въ ямахъ');
  return out.slice(0, 5);
}

/* — зорьки — */

/* среднее направленіе въ кругѣ: черезъ синусы, а не арифметику */
function dirMean(arr) {
  let sx = 0, sy = 0, n = 0;
  for (const x of arr) {
    if (x == null) continue;
    sx += Math.cos(x * Math.PI / 180);
    sy += Math.sin(x * Math.PI / 180);
    n++;
  }
  if (!n) return null;
  return Math.round(((Math.atan2(sy, sx) * 180 / Math.PI) % 360 + 360) % 360);
}

function modeOf(arr) {
  const c = {};
  let best = null, bn = 0;
  for (const x of arr) {
    if (x == null) continue;
    c[x] = (c[x] || 0) + 1;
    if (c[x] > bn) { best = x; bn = c[x]; }
  }
  return best;
}

function meanOf(arr) {
  const v = arr.filter((x) => x != null);
  return v.length ? Math.round(v.reduce((a, b) => a + b, 0) / v.length * 10) / 10 : null;
}

function ptrendOf(delta) {
  if (delta == null) return 'н/д';
  if (delta <= -3) return 'падает';
  if (delta >= 3) return 'растёт';
  return 'ровно';
}

const PART_DEFS = [
  { key: 'night', name: 'ночь', from: 0, to: 5 },
  { key: 'morning', name: 'утро', from: 6, to: 11 },
  { key: 'day', name: 'день', from: 12, to: 17 },
  { key: 'evening', name: 'вѣчеръ', from: 18, to: 23 },
];

/* пора дня по породѣ: налиму — ночь на руку, хищнику — заря да сумѣрки,
   мирной рыбѣ — утро; день всѣмъ потише */
function partBias(f, key) {
  if (f.name === 'налимъ') return { night: 6, evening: 2, morning: -2, day: -6 }[key];
  if (f.name === 'судакъ') return { morning: 3, evening: 3, night: 0, day: -4 }[key];
  if (f.pred) return { morning: 4, evening: 3, night: -2, day: -4 }[key];
  return { morning: 2, day: 1, evening: 0, night: -4 }[key];
}

function clampScore(s) {
  if (s < 5) s = 5;
  if (s > 95) s = 95;
  return Math.round(s);
}

/* сводка одной поры дня по почасовымъ */
function partScore(fishes, hours, part, dd, ctx, mo, iceStage, pHigh, ice) {
  const arr = hours.filter((x) => x.h >= part.from && x.h <= part.to);
  if (arr.length < 3) return null;
  const t0 = arr[0].t, t1 = arr[arr.length - 1].t;
  const p0 = arr[0].pressure, p1 = arr[arr.length - 1].pressure;
  const pd = (p0 != null && p1 != null) ? Math.round((p1 - p0) * 10) / 10 : null;
  const ts = (t0 != null && t1 != null) ? Math.round((t1 - t0) * 10) / 10 : null;
  const dd2 = Object.assign({}, dd, {
    wind: meanOf(arr.map((x) => x.wind)),
    wdir: dirMean(arr.map((x) => x.wdir)),
    precip: Math.round(arr.reduce((a, x) => a + (x.precip || 0), 0) * 10) / 10,
    pressure: meanOf(arr.map((x) => x.pressure)),
    pdelta: pd,
    ptrend: ptrendOf(pd),
    tshift: ts,
    wcode: modeOf(arr.map((x) => x.wcode)),
    tmax: arr.reduce((m, x) => (x.t != null && (m == null || x.t > m)) ? x.t : m, null),
  });
  const scored = fishes.map((f) => ({ f, r: { s: clampScore(fishScore(f, dd2, ctx, mo, iceStage, pHigh, ice).s + partBias(f, part.key)) } }));
  const alive = scored.filter((x) => !x.r.sleep).sort((a, b) => b.r.s - a.r.s);
  if (!alive.length) return null;
  const top = alive.slice(0, 3).map((x) => ({ n: x.f.name, s: x.r.s }));
  const s = Math.round(top[0].s * 0.6 + (top[1] || top[0]).s * 0.25 + (top[2] || top[1] || top[0]).s * 0.15);
  return { p: part.key, name: part.name, s,
    word: s >= 70 ? 'добрый' : s >= 55 ? 'серединный' : s >= 40 ? 'вялый' : 'дуренъ',
    top };
}

function readJson(p) {
  try {
    return JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', p), 'utf8'));
  } catch (e) { return null; }
}

(async () => {
  const fc = readJson('forecast.json');
  if (!fc || !Array.isArray(fc.days) || !fc.days.length) {
    console.error('forecast.json не найден или пуст — клѣвъ не сведенъ');
    process.exit(0);
  }
  const ob = readJson('ob-level.json');
  const ctx = {
    temp: (ob && typeof ob.temp === 'number') ? ob.temp : null,
    delta: (ob && typeof ob.delta === 'number') ? ob.delta : null,
    level: (ob && typeof ob.level === 'number') ? ob.level : null,
  };
  /* почасовка необязательна: нетъ — сводка работаетъ по днямъ, какъ прежде */
  const hrsRaw = readJson('hours.json');
  const HOURS = (hrsRaw && hrsRaw.hours && typeof hrsRaw.hours === 'object') ? hrsRaw.hours : null;

  /* — память зимы: каждый запуск заноситъ свою среднюю температуру да осадки — */
  const iceState = readJson('ice_state.json');
  const records = (iceState && iceState.records && typeof iceState.records === 'object') ? iceState.records : {};
  const todayStr = new Date(Date.now() + 7 * 3600000).toISOString().slice(0, 10);
  let newRec = 0;
  for (const d of fc.days) {
    if (d.date <= todayStr && records[d.date] == null) {
      const tm = (d.tmean != null) ? d.tmean : (d.tmax != null && d.tmin != null ? (d.tmax + d.tmin) / 2 : null);
      if (tm != null) {
        records[d.date] = { t: tm, snow: tm <= 0.5 ? Math.round((d.precip || 0) * 0.7 * 10) / 10 : 0 };
        newRec++;
      }
    }
  }
  fs.writeFileSync(path.join(__dirname, '..', 'data', 'ice_state.json'),
    JSON.stringify({ ts: Date.now(), records }, null, 2), 'utf8');

  /* — водяная память: уровень да ходъ за прошедшіе дни — */
  const obState = readJson('ob_state.json');
  const obRecs = (obState && obState.records && typeof obState.records === 'object') ? obState.records : {};
  if (ob && ob.date) {
    const p = String(ob.date).split('.');
    if (p.length === 3) {
      const obDate = p[2] + '-' + p[1] + '-' + p[0];
      if (obDate <= todayStr && obRecs[obDate] == null && typeof ob.level === 'number') {
        obRecs[obDate] = { level: ob.level, delta: (typeof ob.delta === 'number') ? ob.delta : 0,
          temp: (typeof ob.temp === 'number') ? ob.temp : null };
      }
    }
  }
  fs.writeFileSync(path.join(__dirname, '..', 'data', 'ob_state.json'),
    JSON.stringify({ ts: Date.now(), records: obRecs }, null, 2), 'utf8');

  /* тренд воды за последние три замѣра: средний ходъ въ сутки да устоялась ли вода;
     устоялась — коли средній ходъ малъ, а въ пятеркѣ до того былъ сильный сдвигъ */
  function waterTrend() {
    const daysArr = Object.keys(obRecs).sort();
    if (daysArr.length < 3) return null;
    const last5 = daysArr.slice(-7);
    const last3 = daysArr.slice(-3);
    const deltas = last3.map((k) => obRecs[k].delta || 0);
    const slope = Math.round((deltas.reduce((a, b) => a + b, 0) / deltas.length) * 10) / 10;
    const hadPeak = last5.some((k) => Math.abs(obRecs[k].delta || 0) >= 15);
    return { slope, stableAfter: Math.abs(slope) <= 2 && hadPeak };
  }
  const WL = waterTrend();

  /* начало зимы: с 1 ноября (весна–осень — льда нѣтъ) */
  function seasonStart(dateStr) {
    const mo = +dateStr.slice(5, 7);
    const yr = +dateStr.slice(0, 4);
    return (mo >= 6 && mo <= 10) ? null : (mo >= 11 ? yr + '-11-01' : (yr - 1) + '-11-01');
  }
  /* мѣра льда для дня: градусо-дни мороза изъ памяти + будущихъ дней прогноза;
     стефаново нарастание h = 1,7·√AFDD (Обь — рѣка большая), потолокъ 75 смъ;
     кислородный гнѣтъ — по толщинѣ льда да снѣжному грузу */
  function iceInfoFor(dateStr, dSelf) {
    const start = seasonStart(dateStr);
    if (!start) return null;
    let afdd = 0, snow = 0, first = null;
    for (const dt in records) {
      if (dt >= start && dt <= dateStr) {
        const r = records[dt];
        if (r.t < 0) afdd += -r.t;
        snow += r.snow || 0;
        if (!first || dt < first) first = dt;
      }
    }
    for (const fd of fc.days) {
      if (fd.date > todayStr && fd.date <= dateStr) {
        const tm = (fd.tmean != null) ? fd.tmean : (fd.tmax != null && fd.tmin != null ? (fd.tmax + fd.tmin) / 2 : null);
        if (tm != null && tm < 0) afdd += -tm;
        if (tm != null && tm <= 0.5) snow += (fd.precip || 0) * 0.7;
      }
    }
    const h = Math.min(75, Math.round(1.7 * Math.sqrt(afdd)));
    const nRec = Object.keys(records).filter((k) => k >= start).length;
    if (nRec < 7 || h < 5) return null; /* счетъ коротокъ или льда мало — мѣру не выкладываемъ */
    const snowEst = Math.min(40, Math.round(snow));
    const o2 = (h >= 35 && snowEst >= 15) ? 'poor' : (h >= 20 && snowEst >= 8) ? 'weak' : 'ok';
    return { h, afdd: Math.round(afdd), snow: snowEst, o2, since: first || start };
  }
  /* порогъ давленія плаваетъ: средняя мѣра недели + 5, безъ средней — 1020 */
  const pAll = fc.days.map((d) => d.pressure).filter((x) => x != null);
  const pAvg = pAll.length ? pAll.reduce((a, b) => a + b, 0) / pAll.length : 1020;
  const pHigh = Math.round(pAvg + 5);

  /* сколько морозныхъ днейъ подрядъ вперёдъ отъ каждого дня — стадія льда */
  const frostFwd = fc.days.map((d, i) => {
    let n = 0;
    for (let j = i; j < fc.days.length; j++) {
      const t = fc.days[j].tmax;
      if (t != null && t <= -4) n++;
      else break;
    }
    return n;
  });

  const days = fc.days.map((d, i) => {
    const m = moonOf(d.date);
    const mo = +d.date.slice(5, 7); /* мѣсяцъ именно этого дня */
    const iceStage = iceStageOf(ctx.temp, frostFwd[i]);
    const dd = Object.assign({}, d, { moonKey: m.key, moonName: m.name, thaw: (d.tmax != null && d.tmax >= 0),
      wlevel: WL });
    /* барическая волна дня: размахъ почасовыхъ давленій */
    if (HOURS && Array.isArray(HOURS[d.date])) {
      const ps = HOURS[d.date].map((x) => x.pressure).filter((x) => x != null);
      if (ps.length >= 4) dd.pwave = Math.round((Math.max.apply(null, ps) - Math.min.apply(null, ps)) * 10) / 10;
    }
    /* влажность дня: средняя по почасовымъ (№134) */
    if (HOURS && Array.isArray(HOURS[d.date])) {
      const rhs = HOURS[d.date].map((x) => x.rh).filter((x) => x != null);
      if (rhs.length >= 4) dd.hum = Math.round(rhs.reduce((a, b) => a + b, 0) / rhs.length);
    }
    const ice = iceInfoFor(d.date, d);
    const scored = FISHES.map((f) => ({ f, r: fishScore(f, dd, ctx, mo, iceStage, pHigh, ice) }));
    const alive = scored.filter((x) => !x.r.sleep).sort((a, b) => b.r.s - a.r.s);
    const sleepers = scored.filter((x) => x.r.sleep);
    const top = alive.slice(0, 3).map((x) => ({ n: x.f.name, s: x.r.s, g: x.f.gear }));
    const day = Math.round(top[0].s * 0.6 + (top[1] || top[0]).s * 0.25 + (top[2] || top[1] || top[0]).s * 0.15);

    /* зорьки по почасовымъ, если они есть */
    let dayparts = null, bestpart = null;
    if (HOURS && Array.isArray(HOURS[d.date]) && HOURS[d.date].length >= 6) {
      dayparts = PART_DEFS
        .map((p) => partScore(FISHES, HOURS[d.date], p, dd, ctx, mo, iceStage, pHigh, ice))
        .filter((x) => x != null);
      if (dayparts.length) {
        const bp = dayparts.slice().sort((a, b) => b.s - a.s)[0];
        bestpart = { p: bp.p, name: bp.name, s: bp.s, word: bp.word };
      } else dayparts = null;
    }
    const word = day >= 70 ? 'добрый' : day >= 55 ? 'серединный' : day >= 40 ? 'вялый' : 'дуренъ';
    return {
      date: d.date, dow: d.dow, moon: m.name, iceStage: iceStage || null, ice: ice || null,
      wtext: d.wtext || 'н/д', wdirName: d.wdirName || 'н/д',
      wind: d.wind, precip: d.precip, pressure: d.pressure, pdelta: d.pdelta, ptrend: d.ptrend,
      hum: dd.hum ?? null,
      tmax: d.tmax, tmin: d.tmin, tshift: d.tshift,
      score: day, word,
      verdict: verdictFor(day)[dayHash(d.date)],
      dayparts, bestpart,
      top,
      all: alive.map((x) => ({ n: x.f.name, s: x.r.s, g: x.f.gear }))
        .concat(sleepers.map((x) => ({ n: x.f.name, why: SLEEP_WORD[x.f.name] || 'не до насадокъ' }))),
      avoid: sleepers.map((x) => ({ n: x.f.name, why: SLEEP_WORD[x.f.name] || 'не до насадокъ' }))
        .concat(alive.slice(3).filter((x) => x.r.s < 30).map((x) => ({ n: x.f.name, why: 'клѣвъ вялый' }))),
      why: dayWhy(dd, ctx, iceStage, pHigh, ice),
    };
  });

  fs.writeFileSync(path.join(__dirname, '..', 'data', 'klev.json'),
    JSON.stringify({ ts: Date.now(), date: days[0].date, ice: days[0].iceStage != null,
      iceStage: days[0].iceStage || null, zorya: !!(days[0].dayparts && days[0].dayparts.length),
      iceInfo: days[0].ice || null, waterMemory: WL, level: ctx, source: fc.source, days }, null, 2), 'utf8');
  const t0 = days[0];
  console.log('OK: клѣвъ на', days.length, 'дней | сегодня', t0.score + '/100 — ' + t0.word,
    '| топъ:', t0.top.map((x) => x.n).join(', '),
    t0.bestpart ? '| лучшая пора: ' + t0.bestpart.name + ' (' + t0.bestpart.s + ')' : '',
    '| луна:', t0.moon,
    '| погода:', t0.wtext + ', вѣтръ ' + (t0.wdirName || 'н/д') + ' до ' + (t0.wind != null ? t0.wind : '?') + ' км/ч',
    '| вода:', ctx.temp === null ? 'н/д' : ctx.temp + '°',
    (days[0].ice ? '| лёдъ: ' + days[0].ice.h + ' смъ' : '') +
    (WL ? (WL.stableAfter ? '| вода устоялась' : '| вода идѣтъ: ' + (WL.slope > 0 ? '+' : '') + WL.slope + ' смъ/день' +
      (WL.slope >= 6 ? ' (мутитъ)' : WL.slope <= -5 ? ' (на ямахъ хищникъ)' : '')) : '| вода: память коротка') +
    (days[0].iceStage === 'first' ? '| перволёдье' : days[0].iceStage === 'settled' ? '| глухолѣдье' : days[0].iceStage ? '| Обь скоро встанетъ' : ''));
  process.exit(0);
})();

/* scripts/zahar_klev.js — сводка клева Оби у Барнаула на 7 дней.
   Версія 10.7 №139в (8.12.2026): дожимъ аудита до 100% — пересчётъ nSeason послѣ добора
   истории, waterTempOk въ meta, «луна въ кульминаціи» творительнымъ падежомъ (ночью,
   утромъ, днемъ, вечеромъ); съ дожимомъ v10.6: контрактъ дня (cloudDay/cloudNight/
   prevPdelta/kp съ ?? null), кульминація въ верхнемъ ярусь dayWhy да срезъ до 7, kp
   объектомъ { ok, current, max, storm } въ корнѣ да въ дняхъ, meta { omOk, kpOk, nSeason }.
   Версія 10.5 №139а (8.12.2026): дожимъ по спекѣ v10.1–v10.5 — солунаръ по точнымъ формуламъ
   кульминацій (24/SYN, солнечный полдень 13,415 ч., окна въ минутахъ, полуоткрытыя поры),
   одинъ запросъ къ Open-Meteo съ динамичнымъ past_days (доборъ зимы + облачность 08–17 и
   00–07/18–23 съ порогомъ 7/10 отсчѣтовъ), Kp универсально (noaa-planetary-k-index.json),
   pred безъ хариуса и ерша, pHigh = fc.pHigh || 1020, полная матрица seasonW на 21 рыбу,
   ледяной бонусъ wT капнутъ до +5, frostFwd по tmean ≤ 0,5°, стадія льда по мѣрѣ h,
   снѣгъ въ сантиметрахъ, ice_state атомарно съ backfillAt (TTL 6 ч.) да чисткой старше 180 днейъ;
   schemaVersion 10, scriptVersion 10.5.
   Версія 10 №139 (8.12.2026) «Ультимативная машина клёва»: сезонная биотопная
   матрица Оби у Барнаула (seasonW по мѣсяцамъ), геомагнитный индексъ Kp съ
   NOAA SWPC (без ключа, таймаутъ 4 с., при сбое — null без паденія), облачность
   въ связкѣ съ фазой луны (изъ почасовыхъ, а коли полѣ нетъ — подтягиваемъ
   cloud_cover съ Open-Meteo, при сбое — грубая оцѣнка по wcode), солунарные
   часы Major/Minor для 53,35° с.ш. да 83,78° в.д. (UTC+7), барическая память
   (48–72 ч) да фильтръ противорѣчій въ почему-строкахъ; автозаполненіе зимней
   истории съ 1 ноября (past_days=35) да порогъ льда сниженъ до nRec<3.
   Молчаніе источниковъ не роняетъ запускъ (прежняя версия 9 №134):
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
    seasonW: [8, 6, 4, -4, -12, -18, -18, -12, 2, 8, 12, 12], /* №139а v10.1: полная матрица Оби у Барнаула */
    wT: [[2, 6], [6, 4], [8, 0], [99, -8]] /* №139а v10.1: мягкій бонусъ */, pdF: 6, pdR: -4,
    windS: 2, windM: 2, windB: -4, wW: 3, wE: -3, highP: -4, clear: 4, snow: 2, thaw: 0,
    fullMoon: 8, newMoon: 3,
    gear: 'ночами на живца — ершика или пескаря; закидка у ямъ да корягъ, до утра оставляйте' },
  { name: 'щука', pred: 1, spawnM: [4, 5], preM: [3],
    seasonW: [-2, -3, 6, -4, -2, 2, 0, 4, 8, 8, 4, 6], /* №139а v10.1: полная матрица Оби у Барнаула */
    wT: [[4, 6], [8, 2], [12, 0], [99, -2]], pdF: 12, pdR: -6,
    windS: 0, windM: 5, windB: -6, wW: 4, wE: -4, highP: -2, clear: -2, thaw: 4,
    fullMoon: 0, newMoon: 4,
    gear: 'жерлицы у края травы да у омутовъ, на живца; по перволедью — самая пора' },
  { name: 'судакъ', pred: 1, spawnM: [5, 6], preM: [4],
    seasonW: [-5, -6, 2, 6, -4, 4, 2, 4, 6, 5, 2, 3], /* №139а v10.1: полная матрица Оби у Барнаула */
    wT: [[4, 6], [8, 2], [12, 0], [99, -2]], pdF: 8, pdR: -4,
    windS: 2, windM: 2, windB: -8, wW: 2, wE: -4, highP: -4, clear: 0, thaw: 2,
    fullMoon: 0, newMoon: 3,
    gear: 'живецъ — ершикъ или пескарь; жерлица да дорожка съ бѣлесой блесной, у омутовъ' },
  { name: 'окунь', pred: 1, spawnM: [5, 6], preM: [4],
    seasonW: [2, 0, 6, 4, -2, 4, 4, 6, 6, 4, 4, 6], /* №139а v10.1: полная матрица Оби у Барнаула */
    wT: [[4, 4], [8, 2], [12, 0], [99, -2]], pdF: 8, pdR: -2,
    windS: -2, windM: 6, windB: -6, wW: 3, wE: -3, highP: -2, clear: 2, thaw: 2,
    fullMoon: 0, newMoon: 2,
    gear: 'червякъ да малекъ мелкою удочкой у затоновъ; со льда — зимняя удочка' },
  { name: 'ершъ', pred: 0, /* №139а v10.3: ершъ не хищникъ */ spawnM: [4, 5], preM: [3],
    seasonW: [4, 4, 6, 2, 2, 2, 2, 2, 2, 2, 4, 5], /* №139а v10.1: полная матрица Оби у Барнаула */
    wT: [[4, 5], [8, 2], [12, 0], [99, -2]], pdF: 2, pdR: 0,
    windS: 2, windM: 0, windB: -4, wW: 1, wE: -2, highP: -2, clear: 2, thaw: 0,
    fullMoon: 0, newMoon: 0,
    gear: 'червякъ гдѣ глубже да тишѣ; уха изъ него навариста' },
  { name: 'лещъ', pred: 0, spawnM: [5, 6], preM: [4],
    seasonW: [-8, -8, 2, 6, -4, 6, 6, 6, 2, -4, -6, -6], /* №139а v10.1: полная матрица Оби у Барнаула */
    wT: [[4, -10], [8, -6], [12, -2], [99, 0]], pdF: -8, pdR: 0,
    windS: 4, windM: 0, windB: -8, wW: 2, wE: -4, highP: -6, clear: -2, thaw: 4,
    fullMoon: -3, newMoon: 0,
    gear: 'закидка съ грузиломъ на червя, на мѣстѣ прикормленномъ; къ ямамъ отходитъ' },
  { name: 'сорога', pred: 0, spawnM: [4, 5], preM: [3],
    seasonW: [2, 2, 6, 4, 2, 4, 4, 4, 2, 0, 2, 4], /* №139а v10.1: полная матрица Оби у Барнаула */
    wT: [[4, -4], [8, -4], [12, -2], [99, 0]], pdF: -6, pdR: 0,
    windS: 4, windM: 2, windB: -8, wW: 2, wE: -3, highP: -4, clear: -2, thaw: 6, snow: 6,
    fullMoon: -2, newMoon: 0,
    gear: 'опарышъ да мякишъ мелкою удочкой у тростника; со льда — на мормышку' },
  { name: 'елецъ', pred: 0, spawnM: [3, 4], preM: [2],
    seasonW: [0, 2, 6, 4, 2, 4, 4, 4, 2, 0, 0, 2], /* №139а v10.1: полная матрица Оби у Барнаула */
    wT: [[4, -4], [8, -4], [12, -2], [99, 0]], pdF: -4, pdR: 0,
    windS: 2, windM: 0, windB: -6, wW: 0, wE: -4, highP: -4, clear: -4, thaw: 8, snow: 8,
    fullMoon: -2, newMoon: 0,
    gear: 'мушка да червякъ поплавочной на перекатахъ; въ оттепели съ метелью — самый часъ' },
  { name: 'язь', pred: 0, spawnM: [5, 6], preM: [4],
    seasonW: [-10, -10, 0, 4, -4, 6, 6, 6, 2, -4, -8, -8], /* №139а v10.1: полная матрица Оби у Барнаула */
    wT: [[4, -8], [8, -6], [12, -2], [99, 0]], pdF: -6, pdR: 0,
    windS: 2, windM: 0, windB: -8, wW: 2, wE: -4, highP: -4, clear: -2, thaw: 2,
    fullMoon: -2, newMoon: 0,
    gear: 'червякъ да хлѣбъ у ямъ; подъходитъ тихонько — рыба пугливая' },
  { name: 'пескарь', pred: 0, spawnM: [5, 6, 7, 8], preM: [4],
    seasonW: [-4, -4, 2, 4, 2, 4, 4, 4, 2, -2, -4, -4], /* №139а v10.1: полная матрица Оби у Барнаула */
    wT: [[4, -8], [8, -4], [12, -2], [99, 0]], pdF: -4, pdR: 0,
    windS: 3, windM: 0, windB: -6, wW: 2, wE: -3, highP: -2, clear: -2, thaw: 2,
    fullMoon: 0, newMoon: 0,
    gear: 'червякъ у песчаной мели; а самъ — славный живецъ для налима да судака' },
  { name: 'пелядь', pred: 0, spawnM: [9, 10], preM: [],
    seasonW: [-12, -12, -6, 0, 2, 4, 4, 2, -2, -2, -6, -10], /* №139а v10.1: полная матрица Оби у Барнаула */
    wT: [[4, -4], [8, -2], [12, 0], [99, 0]], pdF: -4, pdR: 0,
    windS: 2, windM: 0, windB: -6, wW: 2, wE: -3, highP: -2, clear: 0, thaw: 2,
    fullMoon: 0, newMoon: 0,
    gear: 'опарышъ поплавочной у заводей; по перволедью со льда на мормышку' },
  { name: 'уклейка', pred: 0, spawnM: [5, 6], preM: [4],
    seasonW: [-6, -6, 2, 4, 2, 6, 6, 4, 0, -4, -6, -6], /* №139а v10.1: полная матрица Оби у Барнаула */
    wT: [[4, -10], [8, -4], [12, 0], [99, 2]], pdF: -4, pdR: 0,
    windS: 3, windM: 2, windB: -4, wW: 1, wE: -3, highP: -2, clear: 0, thaw: 4, snow: 4,
    fullMoon: -2, newMoon: 0,
    gear: 'опарышъ да мякишъ у верховъ, гдѣ тишь да рябь легкая; со льда — изредка на мормышку' },
  { name: 'густера', pred: 0, spawnM: [5, 6], preM: [4],
    seasonW: [-4, -4, 2, 4, -2, 4, 4, 4, 2, -2, -4, -4], /* №139а v10.1: полная матрица Оби у Барнаула */
    wT: [[4, -8], [8, -4], [12, -2], [99, 0]], pdF: -6, pdR: 0,
    windS: 4, windM: 0, windB: -6, wW: 2, wE: -3, highP: -4, clear: -2, thaw: 4, snow: 4,
    fullMoon: -2, newMoon: 0,
    gear: 'червь да опарышъ со дна, гдѣ ямы да илъ; со льда — на прикормленномъ мѣстѣ, мотыль' },
  { name: 'карась', pred: 0, sleepM: [11, 12, 1, 2, 3], spawnM: [5, 6], preM: [4],
    seasonW: [0, 0, 0, 2, 4, 6, 6, 4, 2, -4, 0, 0], /* №139а v10.1: полная матрица Оби у Барнаула */
    wT: [[4, -12], [8, -8], [12, -4], [99, 0]], pdF: -4, pdR: 0,
    windS: 2, windM: 0, windB: -6, wW: 1, wE: -3, highP: -4, clear: -4, thaw: 2,
    fullMoon: 0, newMoon: 0,
    gear: 'червь да мякишъ у берега, гдѣ трава да илъ — но то весеннее дѣло' },
  { name: 'сазанъ', pred: 0, sleepM: [11, 12, 1, 2, 3, 4], spawnM: [5, 6], preM: [4],
    seasonW: [0, 0, 0, 2, 4, 6, 6, 4, 2, -4, 0, 0], /* №139а v10.1: полная матрица Оби у Барнаула */
    wT: [[8, -12], [12, -6], [16, 0], [99, 0]], pdF: -4, pdR: 0,
    windS: 0, windM: 0, windB: -6, wW: 1, wE: -2, highP: -4, clear: -2, thaw: 0,
    fullMoon: 0, newMoon: 0,
    gear: 'пареный горохъ да жмыхи, снасть крепкая — но то лѣтнее дѣло' },
  { name: 'стерлядь', pred: 0, spawnM: [5, 6], preM: [4],
    seasonW: [-14, -14, -6, 2, -4, 4, 4, 4, 2, -6, -12, -14], /* №139а v10.1: полная матрица Оби у Барнаула */
    wT: [[4, -8], [8, -4], [12, 0], [99, 0]], pdF: -4, pdR: 0,
    windS: 2, windM: 0, windB: -6, wW: 2, wE: -3, highP: -4, clear: -2, thaw: 2,
    fullMoon: -2, newMoon: 0,
    gear: 'закидка на червя у ямъ да яровъ; со льда — изъ прорубей у ямъ, добыча редкая да знатная' },
  { name: 'осетръ', pred: 0, sleepM: [12, 1, 2, 3], spawnM: [5, 6], preM: [4],
    seasonW: [0, 0, 0, 2, 4, 6, 6, 4, 2, -4, 0, 0], /* №139а v10.1: полная матрица Оби у Барнаула */
    wT: [[4, -10], [8, -6], [12, 0], [99, 0]], pdF: -6, pdR: 0,
    windS: 2, windM: 0, windB: -6, wW: 2, wE: -3, highP: -4, clear: -2, thaw: 0,
    fullMoon: -2, newMoon: 0,
    gear: 'донная перемычка на червя да выползка у яровъ — но то лѣтнее дѣло' },
  { name: 'нельма', pred: 1, spawnM: [9, 10], preM: [8],
    seasonW: [-18, -18, -12, -4, 2, 4, 2, 4, 6, 4, -10, -16], /* №139а v10.1: полная матрица Оби у Барнаула */
    wT: [[2, 8], [6, 4], [8, 0], [99, -4]], pdF: 6, pdR: -3,
    windS: 2, windM: 2, windB: -6, wW: 3, wE: -4, highP: -4, clear: 2, thaw: 2,
    fullMoon: 0, newMoon: 2,
    gear: 'дорожка съ блесной у глубокихъ ямъ; со льда — отвесная блесна у ямъ' },
  { name: 'муксунъ', pred: 0, spawnM: [9, 10], preM: [8],
    seasonW: [-18, -18, -14, -6, 0, 2, 2, 4, 4, 2, -12, -16], /* №139а v10.1: полная матрица Оби у Барнаула */
    wT: [[2, 6], [6, 4], [8, 0], [99, -4]], pdF: -4, pdR: 0,
    windS: 2, windM: 0, windB: -6, wW: 2, wE: -3, highP: -2, clear: 0, thaw: 2,
    fullMoon: -2, newMoon: 0,
    gear: 'мормышка съ мотылемъ да сальцемъ со льда у ямъ; по открытой — поплавочная у заводей' },
  { name: 'хариусъ', pred: 0, spawnM: [4, 5], preM: [3],
    seasonW: [-30, -30, -24, -8, 6, 8, 4, 4, 8, 4, -22, -28], /* №139а v10.1: полная матрица Оби у Барнаула */
    wT: [[2, 10], [6, 6], [8, 0], [99, -6]], pdF: 4, pdR: -2,
    windS: 2, windM: 2, windB: -6, wW: 3, wE: -4, highP: -2, clear: 2, thaw: 2,
    fullMoon: 0, newMoon: 1,
    gear: 'мушка да червякъ у быстрины и камней; со льда — мормышка съ личинкой' },
  { name: 'таймень', pred: 1, spawnM: [4, 5], preM: [3],
    seasonW: [-30, -30, -24, -8, 6, 6, 2, 4, 8, 4, -22, -28], /* №139а v10.1: полная матрица Оби у Барнаула */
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
  /* №139а v10.2: сезонная биотопная матрица — шагъ 3 пайплайна */
  if (f.seasonW) s += (f.seasonW[mo - 1] || 0);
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
  /* №139 v10: барическая память — послѣ резкаго слома ровь вода рыбу приваживаетъ */
  if (d.prevPdelta != null && Math.abs(d.prevPdelta) >= 6 && pd != null && Math.abs(pd) <= 2) s += 4;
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
    /* №139а v10.2: ледяной бонусъ капнутъ до +5 — не дублируемъ seasonW */
    if (dv > 5 && ['налимъ', 'нельма', 'таймень', 'хариусъ', 'муксунъ'].indexOf(f.name) >= 0) dv = 5;
    s += dv;
  }

  if (d.moonKey === 'full') s += (f.fullMoon || 0);
  else if (d.moonKey === 'new') s += (f.newMoon || 0);
  else if (d.moonKey === 'waxC' || d.moonKey === 'wax' || d.moonKey === 'firstQ') s += f.pred ? 1 : 0;
  else if (d.moonKey === 'wane' || d.moonKey === 'lastQ' || d.moonKey === 'oldC') s -= 2;


  /* №139 v10: геомагнитъ — тихое поле рыбе въ радость, буря ставитъ въ ямы */
  const kpM = (d.kp && d.kp.max != null) ? d.kp.max : null;
  if (kpM != null) {
    if (kpM <= 2) s += 2;
    else if (kpM >= 5) s += (f.name === 'налимъ') ? -3 : -6;
    else if (kpM >= 4) { if (f.pred) s -= 3; }
  }

  /* №139 v10: луна да облачность въ связкѣ — свѣтлая ночь гонитъ судака да щуку,
     сплошная туча надъ полнолуніемъ налиму въ руку; ясный зимній день свѣтитъ со льда */
  /* №139а v10.2: луна да облачность — по спекѣ, одинъ разъ (partScore не дублируетъ) */
  if (d.moonKey === 'full') {
    if (d.cloudNight != null && d.cloudNight < 30 && f.pred) s -= 4;
    if (d.cloudNight != null && d.cloudNight >= 80 && (f.name === 'налимъ' || f.name === 'судакъ')) s += 5;
  }
  if (iceStage != null && d.cloudDay != null && d.cloudDay < 25 && (f.name === 'окунь' || f.name === 'сорога')) s += 3;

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
  /* №139а v10.2: магнитная буря — въ верхнемъ ярусь, гаситъ «давленіе ровное» */
  const _stormNow = !!(d.kpNow && d.kpNow.max >= 5);
  if (_stormNow) out.push('магнитная буря на линіи (Kp ' + (Math.round(d.kpNow.max * 10) / 10) + ') — рыба въ ямахъ затаилась');
  if (d.bestMajor) { /* №139б v10.6: выше штрафовъ да среза */
    const _bmWord = { 'ночь': 'ночью', 'утро': 'утромъ', 'день': 'днемъ', 'вѣчеръ': 'вечеромъ' }[d.bestMajor] || d.bestMajor; /* №139в v10.7 */
    out.push('луна въ кульминаціи ' + _bmWord + ' — верный выходъ рыбы');
  }
  if (d.pdelta != null) {
    if (d.pdelta <= -3) out.push('давленіе падаетъ — хищникъ оживетъ, а мирная рыба приумолкнетъ');
    else if (d.pdelta >= 3) out.push('давленіе подымается — рыба ко дну прижалась');
    else if (!_stormNow && d.pressure != null && d.pressure <= pHigh && !(d.pwave != null && d.pwave >= 5)) out.push('давленіе ровное — рыба привольна'); /* №139а v10.2 */ /* №139 v10: не рядомъ со «скачетъ въ днѣ» */
  }
  if (d.pressure != null && d.pressure > pHigh) out.push('давленіе высоко для здѣшней мѣры — рыба въ ямахъ отсиживаетъ');
  if (ctx.temp != null) {
    if (ctx.temp <= 2) out.push('вода въ Оби ' + String(ctx.temp).replace('.', ',') + '° — налимовъ часъ');
    else if (ctx.temp > 8) out.push('вода тѣпла — налимовъ жоръ миновалъ');
  }
  if (d.wlevel) {
    if (d.wlevel.stableAfter && !(ctx.delta != null && ctx.delta >= 6)) out.push('вода устоялась — рыба мѣста приглядѣла, беретъ смѣлѣе'); /* №139 v10: вода не устоялась, коли прибыла */
    else if (d.wlevel.slope >= 6) out.push('Обь который день идѣтъ въ гору — вода мутится, клѣвъ хромаетъ');
    else if (d.wlevel.slope <= -5) out.push('Обь который день спадаетъ — хищникъ держится на ямахъ');
  }
  if (d.tshift != null) {
    if (d.tshift <= -3) out.push('тепло ко дню миновало — передъ похолоданіемъ хищникъ бълуетъ');
    else if (d.tshift >= 3) {
      if (d.tmax != null && d.tmax <= -15) out.push('морозъ малость отпустилъ, но стужа держится'); /* №139 v10 */
      else out.push('потеплѣніе пришло — хищникъ приумолкнетъ');
    }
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
  /* №139 v10: барическая память въ словахъ */
  if (d.prevPdelta != null && Math.abs(d.prevPdelta) >= 6 && d.pdelta != null && Math.abs(d.pdelta) <= 2) out.push('давленіе послѣ слома устоялось — рыба кормится смелѣе');

  const dc = dirClass(d.wdir);
  if (dc === 'good') out.push('вѣтръ ' + d.wdirName + ' — въ руку рыбаку');
  else if (dc === 'bad') out.push('вѣтръ ' + d.wdirName + ' — клѣвъ глушитъ');
  if (d.wind != null && d.wind > 20) out.push('вѣтръ крепкій — рыба забилась въ ямы');
  if (d.precip != null && d.precip > 10) out.push('ливень — клѣвъ сгинетъ');
  if (d.thaw) out.push('оттепель — сорога да елецъ оживаютъ');
  if (d.wcode != null && d.wcode >= 71 && d.wcode <= 77) out.push('снѣгъ нежный — сорога къ клѣву охоча');
  if (d.moonKey === 'full') {
    /* №139а v10.2: полная луна въ связкѣ съ ночной облачностью */
    if (d.cloudNight != null && d.cloudNight >= 80) out.push('луна полная за тучами спряталась — налиму да судаку самое раздолье');
    else if (d.cloudNight != null && d.cloudNight < 30) out.push('ночь ясная при полной лунѣ — хищникъ осторожничаетъ');
    else out.push('луна полная — свѣтлыя ночи налиму на руку');
  }
  else if (d.moonKey === 'new') out.push('луна млада — тѣмныя ночи, хищникъ смѣлѣе');
  else if (d.moonKey === 'waxC' || d.moonKey === 'wax' || d.moonKey === 'firstQ') out.push('луна прибываетъ — хищникъ смѣлѣе беретъ');
  else if (d.moonKey === 'wane' || d.moonKey === 'lastQ' || d.moonKey === 'oldC') out.push('луна на убыли — клѣвъ к вечеру приумолкнетъ');
  if (iceStage === 'first') out.push('перволёдье — пора жерлицъ да мормышекъ, хищникъ ходитъ');
  else if (iceStage === 'settled') out.push('лёдъ въсталъ — глухолѣдье, рыба вялая');
  else if (iceStage === 'approach') out.push('Обь подъ берегомъ скоро схватитъ — рыбалка переменится');
  /* №139а v10.2: зимнее солнце да солунаръ на лучшей порѣ */
  if (iceStage != null && d.cloudDay != null && d.cloudDay < 25) out.push('солнце сквозь лёдъ пробиваетъ — окунь да сорога на отмеляхъ ожили');
  if (ctx.delta != null) {
    if (ctx.delta <= -12) out.push('спадъ крутякъ — рыба мѣста смѣнила, хищнику сподручно');
    else if (ctx.delta >= 12) out.push('паводокъ — вода несетъ муть, клѣвъ молчитъ');
    else if (ctx.delta < 0) out.push('Обь на спадѣ — рыба на ямахъ, хищнику сподручно');
    else if (ctx.delta > 0) out.push('Обь на прибытіи — вода мутится, рыба растерялась');
  }
  if (d.tmax != null && d.tmax <= -15) out.push('стужа въстала — рыба стоитъ въ ямахъ');
  return out.slice(0, 7); /* №139б v10.6 */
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
  /* №139 v10: солунарные часы — Major-окно въ порѣ даетъ +4, Minor-окно +2 */
  let solB = 0;
  if (dd2.solunarW) {
    const p0m = part.from * 60, p1m = part.to * 60 + 59;
    if (dd2.solunarW.major.some((w) => winHit(w, p0m, p1m))) solB += 4; /* №139а v10.3: минуты, полуоткрытыя поры */
    else if (dd2.solunarW.minor.some((w) => winHit(w, p0m, p1m))) solB += 2;
  }
  const scored = fishes.map((f) => {
    let ps = fishScore(f, dd2, ctx, mo, iceStage, pHigh, ice).s + partBias(f, part.key) + solB;
    return { f, r: { s: clampScore(ps) } };
  });
  const alive = scored.filter((x) => !x.r.sleep).sort((a, b) => b.r.s - a.r.s);
  if (!alive.length) return null;
  const top = alive.slice(0, 3).map((x) => ({ n: x.f.name, s: x.r.s }));
  const s = Math.round(top[0].s * 0.6 + (top[1] || top[0]).s * 0.25 + (top[2] || top[1] || top[0]).s * 0.15);
  return { p: part.key, name: part.name, s,
    word: s >= 70 ? 'добрый' : s >= 55 ? 'серединный' : s >= 40 ? 'вялый' : 'дуренъ',
    top };
}

/* — №139 v10: солунаръ да помощникиFetching — */

/* часы «ЧЧ:ММ» изъ десятичныхъ */
function fmtHM(h) {
  let m = Math.round(h * 60);
  if (m >= 1440) m -= 1440;
  return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
}

/* №139 v10: солунарные часы Барнаула (53,35° с.ш., 83,78° в.д., поясъ UTC+7):
   Major — верхняя и нижняя кульминаціи луны (по 2 часа),
   Minor — восхо да заходъ луны (по часу). По возрасту луны:
   кульминація запаздываетъ отъ солнечного полудня на 0,8128 ч за сутки. */
function solunarOf(dateStr) {
  /* №139а v10.2: точные формулы солунара Барнаула (53,35° с.ш., 83,78° в.д., поясъ UTC+7 = 105° в.д.) */
  const noonUTC = Date.UTC(+dateStr.slice(0, 4), +dateStr.slice(5, 7) - 1, +dateStr.slice(8, 10), 12);
  const moonAgeDays = (((noonUTC - REF) / 86400000) % SYN + SYN) % SYN;
  const SOLAR_NOON_H = 12 + (105 - 83.78) / 15; /* солнечный полдень Барнаула по долготѣ */
  const transitMin = Math.round(((SOLAR_NOON_H + moonAgeDays * (24 / SYN)) % 24) * 60);
  const norm = (m) => ((m % 1440) + 1440) % 1440;
  const mk = (c, half) => ({ s: norm(c - half), e: norm(c + half) });
  const w = {
    major: [mk(transitMin, 60), mk(norm(transitMin + 720), 60)],
    minor: [mk(norm(transitMin + 360), 30), mk(norm(transitMin + 1080), 30)],
  };
  return { out: { major: w.major.map(fmtWm), minor: w.minor.map(fmtWm) }, w };
}

/* №139а: минуты «ЧЧ:ММ» да окно «ЧЧ:ММ–ЧЧ:ММ» */
function fmtMin(m) {
  const q = ((m % 1440) + 1440) % 1440;
  return String(Math.floor(q / 60)).padStart(2, '0') + ':' + String(q % 60).padStart(2, '0');
}
function fmtWm(w) { return fmtMin(w.s) + '–' + fmtMin(w.e); }

/* №139а v10.3: пересѣченіе окна съ порой сутокъ въ минутахъ; окно черезъ полночь
   (mStart > mEnd) — какъ объединеніе двухъ отрѣзковъ [mStart, 1439] да [0, mEnd] */
function winHit(w, from, to) {
  if (!w) return false;
  const hit1 = (a, b) => (a <= to && b >= from);
  if (w.s <= w.e) return hit1(w.s, w.e);
  return hit1(w.s, 1439) || hit1(0, w.e);
}

/* №139 v10: fetch c таймаутомъ — молчаніе источника не роняетъ запускъ */
async function fetchJsonUrl(url, ms) {
  try {
    const ac = new AbortController();
    const tid = setTimeout(() => ac.abort(), ms);
    const res = await fetch(url, { signal: ac.signal });
    clearTimeout(tid);
    if (!res.ok) return null;
    return await res.json();
  } catch (e) { return null; }
}

/* №139а v10.4/v10.5: Kp — NOAA SWPC, универсальный разборъ (массивъ массивовъ иль объекты) */
async function fetchKp() {
  const kpUrls = [
    'https://services.swpc.noaa.gov/products/noaa-planetary-k-index.json',
    'https://services.swpc.noaa.gov/products/planetary-k-index.json',
  ];
  for (const u of kpUrls) {
    try {
      const arr = await fetchJsonUrl(u, 4000);
      if (!arr || !Array.isArray(arr) || !arr.length) continue;
      const kpVal = (row) => Number(Array.isArray(row) ? row[1] : (row && row.Kp != null ? row.Kp : NaN));
      const vals = [];
      for (let i = arr.length - 1; i >= 0; i--) {
        const v = kpVal(arr[i]);
        if (!isFinite(v)) continue; /* заголовокъ иль мусоръ */
        vals.push(v);
        if (vals.length >= 8) break; /* послѣдніе 8 отсчѣтовъ = 24 часа */
      }
      if (!vals.length) continue;
      let mx = vals[0];
      for (const v of vals) if (v > mx) mx = v;
      return { current: vals[0], max: mx, storm: mx >= 5 };
    } catch (e) { continue; }
  }
  return null;
}

/* №139а v10.4: одинъ запросъ къ Open-Meteo — доборъ зимы да облачность на 7 дней */
async function fetchOm() {
  const now = new Date(), _mo = now.getMonth(), _yr = now.getFullYear();
  const nov1 = Date.UTC(_mo >= 10 ? _yr : _yr - 1, 10, 1);
  const pastDays = Math.min(92, Math.max(35, Math.ceil((Date.now() - nov1) / 86400000) + 5));
  const omUrl = 'https://api.open-meteo.com/v1/forecast' +
    '?latitude=53.35&longitude=83.78&past_days=' + pastDays +
    '&forecast_days=7&daily=temperature_2m_mean,precipitation_sum&hourly=cloud_cover&timezone=Asia%2FBarnaul';
  return await fetchJsonUrl(omUrl, 5000);
}

/* №139а v10.3: атомарная запись json — черезъ .tmp да rename */
function writeJsonAtomic(p, obj) {
  const fp = path.join(__dirname, '..', 'data', p);
  const tmp = fp + '.tmp';
  try {
    fs.writeFileSync(tmp, JSON.stringify(obj, null, 2), 'utf8');
    fs.renameSync(tmp, fp);
  } catch (e) {
    try { fs.writeFileSync(fp, JSON.stringify(obj, null, 2), 'utf8'); } catch (e2) {}
  }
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
  /* №139а v10.3: ice_state съ миграціей — битый файлъ не роняетъ запускъ */
  let iceState = null;
  const _icePath = path.join(__dirname, '..', 'data', 'ice_state.json');
  try { iceState = JSON.parse(fs.readFileSync(_icePath, 'utf8')); }
  catch (eIceR) {
    if (fs.existsSync(_icePath)) console.warn('warn: ice_state.json поврежденъ — начинаю съ чистого');
    iceState = { ts: Date.now(), backfillAt: 0, records: {} };
  }
  if (!iceState || typeof iceState !== 'object' || !iceState.records || typeof iceState.records !== 'object') iceState = { ts: Date.now(), backfillAt: 0, records: {} };
  if (iceState.backfillAt == null) iceState.backfillAt = 0; /* миграція */
  const records = iceState.records;
  /* №139а v10.3: мѣры старше 180 днейъ — прочь */
  try {
    const _cut180 = new Date(Date.now() - 180 * 86400000).toISOString().slice(0, 10);
    for (const k in records) if (String(k) < _cut180) delete records[k];
  } catch (ePrn) {}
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
  writeJsonAtomic('ice_state.json', { ts: Date.now(), backfillAt: iceState.backfillAt || 0, records });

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
  writeJsonAtomic('ob_state.json', { ts: Date.now(), records: obRecs });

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
    if (nRec < 3 || h < 5) return null; /* №139 v10: порогъ сниженъ — мѣра льда честная уже съ первыхъ недель зимы */
    const snowEst = Math.min(40, Math.round(snow / 10)); /* №139а v10.3: ммъ → сантиметры */
    const o2 = (h >= 35 && snowEst >= 15) ? 'poor' : ((h >= 20 && snowEst >= 8) || h >= 50) ? 'weak' : 'ok'; /* №139а v10.2 */
    return { h, afdd: Math.round(afdd), snow: snowEst, o2, since: first || start };
  }
  /* №139а v10.3: порогъ высокого давленія — изъ forecast.json (fc.pHigh || 1020) */
  const pHigh = (typeof fc.pHigh === 'number') ? fc.pHigh : 1020;

  /* №139а v10.4–v10.5: одинъ запросъ къ Open-Meteo — доборъ зимней истории да облачность */
  const OM = await fetchOm();
  let CLOUD = null;
  if (OM && OM.hourly && Array.isArray(OM.hourly.time) && Array.isArray(OM.hourly.cloud_cover)) {
    const byDate = {};
    for (let i2 = 0; i2 < OM.hourly.time.length; i2++) {
      const c = OM.hourly.cloud_cover[i2];
      if (c == null) continue;
      const dt = String(OM.hourly.time[i2]).slice(0, 10);
      const hr = +String(OM.hourly.time[i2]).slice(11, 13);
      const mm = (byDate[dt] = byDate[dt] || { day: [], night: [] });
      if (hr >= 8 && hr <= 17) mm.day.push(c); /* день 08..17 — 10 часовъ */
      if (hr <= 7 || hr >= 18) mm.night.push(c); /* ночь 00..07 да 18..23 — 14 часовъ */
    }
    CLOUD = {};
    for (const dt in byDate) {
      CLOUD[dt] = {
        day: byDate[dt].day.length >= 7 ? Math.round(byDate[dt].day.reduce((a, b) => a + b, 0) / byDate[dt].day.length) : null,
        night: byDate[dt].night.length >= 10 ? Math.round(byDate[dt].night.reduce((a, b) => a + b, 0) / byDate[dt].night.length) : null,
      };
    }
  } else {
    console.warn('warn: Open-Meteo не отвѣтилъ — облачность null, лёдъ по накопленнымъ мѣрамъ');
  }
  let _nSeason = 999; /* №139б v10.6: наружу — для meta */
  try {
    const _start = (typeof seasonStart === 'function') ? seasonStart(todayStr) : null;
    _nSeason = _start ? Object.keys(records).filter((k) => k >= _start && k <= todayStr).length : 999;
    if (OM && OM.daily && Array.isArray(OM.daily.time) && _nSeason < 14 && Date.now() - (iceState.backfillAt || 0) > 6 * 3600000) {
      for (let i2 = 0; i2 < OM.daily.time.length; i2++) {
        const dt = OM.daily.time[i2];
        if (dt > todayStr || records[dt] != null) continue;
        const t = (OM.daily.temperature_2m_mean && OM.daily.temperature_2m_mean[i2] != null) ? Math.round(OM.daily.temperature_2m_mean[i2] * 10) / 10 : null;
        if (t == null) continue;
        const pp = (OM.daily.precipitation_sum && OM.daily.precipitation_sum[i2] != null) ? OM.daily.precipitation_sum[i2] : 0;
        records[dt] = { t, snow: (t <= 0.5) ? Math.round(pp * 0.7 * 10) / 10 : 0 };
      }
      _nSeason = _start ? Object.keys(records).filter((k) => k >= _start && k <= todayStr).length : 999; /* №139в v10.7: пересчётъ послѣ добора */
      iceState.backfillAt = Date.now(); /* №139а v10.3: при сбое не трогаемъ */
    }
  } catch (eBf89a) {}
  writeJsonAtomic('ice_state.json', { ts: Date.now(), backfillAt: iceState.backfillAt || 0, records });

  /* №139 v10: геомагнитъ — молчаніе источника не роняетъ запускъ */
  const KP = await fetchKp();
  /* №139б v10.6: статусъ kp объектомъ — честно о молчаніи NOAA */
  const kpObj = (KP && KP.current != null) ? { ok: true, current: KP.current, max: KP.max, storm: KP.storm } : { ok: false, current: null, max: null, storm: false };

  /* сколько морозныхъ днейъ подрядъ вперёдъ отъ каждого дня — стадія льда */
  const frostFwd = fc.days.map((d, i) => {
    let n = 0;
    for (let j = i; j < fc.days.length; j++) {
      const ddj = fc.days[j];
      const tmj = (ddj.tmean != null) ? ddj.tmean : (ddj.tmax != null && ddj.tmin != null ? (ddj.tmax + ddj.tmin) / 2 : null);
      if (tmj != null && tmj <= 0.5) n++; /* №139а v10.2: по tmean, не по tmax */
      else break;
    }
    return n;
  });

  const days = fc.days.map((d, i) => {
    const m = moonOf(d.date);
    const mo = +d.date.slice(5, 7); /* мѣсяцъ именно этого дня */
    let iceStage = iceStageOf(ctx.temp, frostFwd[i]);
    const iceEarly = iceInfoFor(d.date, d);
    /* №139а v10.2: мѣра льда правитъ стадію — 5–15 смъ перволёдье, болѣше — ледоставъ */
    if (iceEarly && iceEarly.h > 15) iceStage = 'settled';
    else if (iceEarly && iceEarly.h >= 5) iceStage = 'first';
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
    /* №139 v10: магнитное поле, барическая память, солунаръ да облачность — въ день */
    dd.kp = (i <= 1) ? kpObj : null; /* №139б v10.6: объектъ { ok, … } въ дняхъ */
    dd.kpNow = (dd.kp && d.date === todayStr) ? dd.kp : null;
    const pdPrev = (i > 0 && fc.days[i - 1].pdelta != null) ? fc.days[i - 1].pdelta : null;
    if (pdPrev != null) dd.prevPdelta = pdPrev;
    const SL = solunarOf(d.date);
    dd.solunar = SL.out; dd.solunarW = SL.w;
    dd.bestMajor = null; /* №139а v10.2 */
    let cd = null, cn = null;
    if (HOURS && Array.isArray(HOURS[d.date])) {
      const cds = HOURS[d.date].map((x) => ((x.h >= 8 && x.h <= 17) && x.cloud != null) ? x.cloud : null).filter((x) => x != null);
      const cns = HOURS[d.date].map((x) => (((x.h <= 7 || x.h >= 18)) && x.cloud != null) ? x.cloud : null).filter((x) => x != null);
      if (cds.length >= 7) cd = Math.round(cds.reduce((a, b) => a + b, 0) / cds.length); /* №139а v10.3: порогъ 7 */
      if (cns.length >= 10) cn = Math.round(cns.reduce((a, b) => a + b, 0) / cns.length); /* №139а v10.3: порогъ 10 */
    }
    if (cd == null && CLOUD && CLOUD[d.date]) cd = CLOUD[d.date].day;
    if (cn == null && CLOUD && CLOUD[d.date]) cn = CLOUD[d.date].night;
    dd.cloudDay = cd; dd.cloudNight = cn;
    const ice = iceEarly; /* №139а: одна мѣра на день */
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
        /* №139а v10.2: Major-окно накрыло лучшую пору? */
        const _pdB = PART_DEFS.find((x) => x.key === bp.p);
        if (_pdB && dd.solunarW && dd.solunarW.major.some((w) => winHit(w, _pdB.from * 60, _pdB.to * 60 + 59))) dd.bestMajor = _pdB.name;
      } else dayparts = null;
    }
    const word = day >= 70 ? 'добрый' : day >= 55 ? 'серединный' : day >= 40 ? 'вялый' : 'дуренъ';
    return {
      date: d.date, dow: d.dow, moon: m.name, iceStage: iceStage || null, ice: ice || null,
      wtext: d.wtext || 'н/д', wdirName: d.wdirName || 'н/д',
      wind: d.wind, precip: d.precip, pressure: d.pressure, pdelta: d.pdelta, ptrend: d.ptrend,
      hum: dd.hum ?? null,
      cloudDay: dd.cloudDay ?? null, cloudNight: dd.cloudNight ?? null, prevPdelta: dd.prevPdelta ?? null, /* №139б v10.6 */
      kp: dd.kp ?? null, /* №139б v10.6: статусъ kp доходитъ до чат-слоя */
      tmax: d.tmax, tmin: d.tmin, tshift: d.tshift,
      score: day, word,
      verdict: verdictFor(day)[dayHash(d.date)],
      dayparts, bestpart,
      solunar: dd.solunar,
      top,
      all: alive.map((x) => ({ n: x.f.name, s: x.r.s, g: x.f.gear }))
        .concat(sleepers.map((x) => ({ n: x.f.name, why: SLEEP_WORD[x.f.name] || 'не до насадокъ' }))),
      avoid: sleepers.map((x) => ({ n: x.f.name, why: SLEEP_WORD[x.f.name] || 'не до насадокъ' }))
        .concat(alive.slice(3).filter((x) => x.r.s < 30).map((x) => ({ n: x.f.name, why: 'клѣвъ вялый' }))),
      why: dayWhy(dd, ctx, iceStage, pHigh, ice),
    };
  });

  fs.writeFileSync(path.join(__dirname, '..', 'data', 'klev.json'),
    JSON.stringify({ schemaVersion: 10, scriptVersion: '10.7', ts: Date.now(), date: days[0].date, ice: days[0].iceStage != null,
      iceStage: days[0].iceStage || null, zorya: !!(days[0].dayparts && days[0].dayparts.length),
      iceInfo: days[0].ice || null, waterMemory: WL, level: ctx, source: fc.source, kp: kpObj,
      meta: { omOk: !!OM, kpOk: !!(KP && KP.current != null), nSeason: _nSeason, waterTempOk: ctx.temp != null }, /* №139б v10.6–v10.7 */
      days }, null, 2), 'utf8');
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

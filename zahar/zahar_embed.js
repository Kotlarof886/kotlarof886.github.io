/* №101 эт.4 (30.11.2026): добивка с именем; вызов ловца изъ pre87 (chat перезаписываетъ ZAHAR_ASK); ловецъ предпочтеній съ журналомъ; команды zaharGuestCard/zaharGuestErase. */
/* №90 (29.11.2026): пулъ money — «тридцать — тридцать пять» смѣнено: окладъ двадцать пять, съ ночными около двадцати восьми (лоръ); добавлены реплики. Черви и трактиръ не тронуты. */
/* ============================================================
   №61 (21.11.2026): имя съ пробеломъ и отчествомъ («Максимъ Юрьевичъ»);
   на „л“ — не имя («заболел» отсечено, «Павелъ» принятъ; списокъ — отъ чата);
   стоп-слова: кто/такой/какой/когда/сколько/тихонъ/семенъ/захаръ/кажется.
   ============================================================
   zahar_embed.js — правка №37: «ответ возвращается обещаніемъ»
   Дата сборки: 12.11.2026
   Внутри: №21 будильник/автопробуждение · №26 ять и і · №27 семантика
   на каждый вопрос · №28 зазор 0.015 · №30 память (лента + тетрадка) ·
   №31 загрузчик библиотеки через динамический import() ·
   №32 модель грузится с локальных файлов, без huggingface.co ·
   №33 имя модели USER2-small-ONNX · №34 путь ../models/ от корня сайта ·
   №35 библиотека ветки 3 (ModernBERT), dtype q8 ·
   №36 секундомер и прогрев · №37 хук отдает ответ обещаніемъ
   (контракт слоя: ZAHAR_ASK возвращает строку или Promise)
   №59.9о (17.11.2026): саніція тетрадки (сомнительное имя стирается при загрузкѣ);
        стопъ-листъ ловца имени расширенъ (словарь, словца, бытъ); словца «сіе/ибо» —
        по всему слову; ранжировщикъ zaharEmbedRank для конструктора (модель лишь
        подбираетъ изъ готовыхъ кандидатовъ, ничего не сочиняетъ).
   №59.7в (15.11.2026): zaharSetName держитъ страничную переменную въ согласии съ тетрадкой.
   №59.7 (имя и забвенье 15.11.2026): имя ловится и в хвосте депеши («привет я Анна»),
        явное представленье перезаписывает старое имя; добавлены zaharForgetName
        (тетрадку и ленту стирает) и zaharSaveNotebook (полку тем сохраняет).
   №59.5 (слои по чину 15.11.2026): слой болтовни и мозгъ отвечают раньше семантики —
        роутер добирает только если слой промолчал (раньше семантика перехватывала депеши
        врасплох: нельма на «ты рыбачишь», приветствие на «спасибо и до свидания»);
        у интента fish четыре ответа (нельма, муксун, хариус, таймень) — одна заготовка не долбит.
   №89 (24.11.2026): имена ловятся со ятемъ, і, ѳ, ѵ и еромъ; стоп-листы проверяются
        и въ явномъ представленіи; еръ на концѣ словъ стирается въ нормализаціи;
        «не/все» и прочіе стоп-глаголы — по границамъ слова. Временный щупъ №89b изъятъ —
        погода снова отдается слою (живые данные).
   ============================================================ */
(function () {
'use strict';

const VERSION = 'правка №91 (стражъ имени: биографія не отдается за отвѣт о гостѣ; «как меня зовут» — изъ тетрадки; люби-лексика гаситъ name-интентъ)';
const TAG = '[zahar_embed]';
  /* №82: щупъ семантики — zaharEmbedProbe('депеша') → топ-3 интента с баллами */
  window.zaharEmbedProbe = function (q82) {
    try {
      var qq = String(q82 || '');
      return embed(qq).then(function (vec) { state.lastVec = vec; return match(qq); })
        .then(function (hit) { return { top: (window.__zaharEmbedLastProbe || []).slice(), hit: hit ? hit.name : null }; })
        .catch(function (e) { return { error: String(e && e.message || e) }; });
    } catch (e) { return Promise.resolve({ error: String(e && e.message || e) }); }
  };


const CFG = {
  wakeDelay: 0,              // №59.9я: модель грузится сразу, безъ будильника
  threshold: 0.72,           // порог уверенности
  margin: 0.015,             // зазор до второго интента
  libraryUrl: 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.3.1',
  libraryUrlFallback: 'https://unpkg.com/@huggingface/transformers@3.3.1/dist/transformers.min.js',
  modelDir: '../models/USER2-small-ONNX/',
  modelName: 'USER2-small-ONNX',
  topK: 3,
  quantized: true
};

const state = { lib: null, pipe: null, ready: false, waking: false, index: [] };

/* ---------- память (правка №30) ---------- */
const MEM_KEY = 'zahar_memory_v1';
const TAPE_MAX = 6;

const mem = { tape: [], notebook: {} };
try { Object.assign(mem, JSON.parse(localStorage.getItem(MEM_KEY) || '{}')); } catch (e) {}
mem.tape = Array.isArray(mem.tape) ? mem.tape.slice(-TAPE_MAX) : [];
mem.notebook = mem.notebook || {};
/* №100: книга гостейъ — карточки переживаютъ сѣссіи */
mem.book = mem.book || {};
/* №59.9о: саніція тетрадки — сомнительное имя стирается при загрузкѣ
   (статьи и словца именемъ не мнятся: «Толкование», «Априори» и проч.) */
try {
  if (mem.notebook.name && /(толкован|лексикон|словар|аппарат|трактир|самовар|карас|налив|налим|шуба|пальто|тулуп|валенк|примет|морз|депеш|априори|констатирован|ламентац|осведоми|неужто|погод|барнаул|демидов|гост|судар|мужчин|женщин|парен|девушк|барышн|знае|расскаж|скажи|зват|работ|(?:^|[^а-яё])как(?:ъ|[^а-яё]|$))/i.test(String(mem.notebook.name))) {
    console.log(TAG, 'саніція: сомнительное имя въ тетрадкѣ стерто —', mem.notebook.name);
    delete mem.notebook.name;
    saveMem();
  }
} catch (eSani) {}

function saveMem() {
  try { localStorage.setItem(MEM_KEY, JSON.stringify(mem)); } catch (e) {}
}

window.zaharMemory = function () { return mem; };

window.zaharSetName = function (name) {
  if (!name) return;
  name = String(name).trim().replace(/[^А-ЯЁа-яёіѣѳѵє -]/g, '').replace(/\s+/g, ' ');
  if (!name) return;
  /* №100: капсъ «ПАВЕЛ» → «Павелъ»; ключъ книги — первое слово */
  var _w100 = name.split(' ')[0] || name;
  /* №104: капитулируем по-словесно — «Максим юрьевичъ» → «Максимъ Юрьевичъ» */
  name = name.split(' ').map(function (w) { return w ? w.charAt(0).toUpperCase() + w.slice(1) : w; }).join(' ');
  mem.notebook.name = name;
  /* №59.7в: чат читает страничную переменную — держим въ согласии */
  window.ZAHAR_USER_NAME = name;
  /* №100: книга гостейъ — карточка по первому слову, нонейм-свѣдѣнія переѣзжаютъ */
  try {
    var _key100 = zaharNameKey(name);
    var _card100 = zaharCard(_key100);
    var _none100 = (mem.book && mem.book.none) || {};
    for (var _f100 in _none100) if (_card100[_f100] === undefined) _card100[_f100] = _none100[_f100];
    if (mem.book) delete mem.book.none;
    var _part100 = name.split(' ')[1];
    if (_part100 && /(?:ич|на|вна|чна)$/.test(_part100.toLowerCase())) _card100.patronymic = _part100;
    if (_card100.gender) window.ZAHAR_USER_GENDER = _card100.gender;
    mem.notebook.__key = _key100;
    saveMem();
    console.log(TAG, 'книга гостейъ: карточка «' + _key100 + '» на посту');
  } catch (eB100) {}
  console.log(TAG, 'тетрадка: имя записано —', name);
};

const STOP = /(белк|чай|обь|нельм|купец|сударь|сударын|депеш|медвед|телеграф|толкован|лексикон|словар|аппарат|трактир|самовар|карас|налив|налим|шуба|пальто|тулуп|валенк|примет|морз|априори|констатирован|ламентац|осведоми|неужто|мужчин|женщин|парен|девушк|барышн|ежели|позвольте|извольте|погод|барнаул|демидов|гост|знае|расскаж|скажи|зват|работ|(?:^|[^а-яё])как(?:ъ|[^а-яё]|$)|(?:^|[^а-яё])(?:кто|такой|какой|какие|каких|где|когда|сколько|тихон|семен|семен|захар|кажется|заболел)(?:ъ|[^а-яё]|$))/i;
/* №59.9о: словца-не-имена («сіе», «ибо», «ажъ») — по всему слову, не по подстроке,
   чтобы «Алексей» не задеть */
const STOP2 = /(?:^|[^а-яё])(сей|сія|сиѣ|сие|ибо|аж|ажно|аки|яко|как)(?:ъ|[^а-яё]|$)/i;
/* №59.7: стоп-глаголы — «я хочу/устал/занят» имя не мнят */
const STOPVERB = /(устал|занят|болен|рад|согласен|свободен|уверен|готов|хочу|думаю|знаю|вижу|слышу|читаю|люблю|работаю|хожу|служу|пишу|рыбачу|живу|живут|жить|пью|пойду|буду|(?:^|[^а-яё])(?:не|все|все|тут|там|здесь|дома)(?:ъ|[^а-яё]|$)|устала|занята|больна|согласна|свободна|знае|расскаж|скажи|зват|(?:^|[^а-яё])как(?:ъ|[^а-яё]|$)|(?:^|[^а-яё])(?:кто|такой|какой|какие|каких|где|когда|сколько|тихон|семен|семен|захар|кажется|заболел)(?:ъ|[^а-яё]|$))/i;

/* №61: правило «на „л“ — не имя» („заболел“ — глаголъ, „Павелъ“ — имя).
   Списокъ именъ даетъ чатъ (window.ZAHAR_NAME_LIST_SET), запасъ — свой. */
const L_NAMES = { 'павел':1,'кирилл':1,'данил':1,'даниил':1,'данила':1,'гавриил':1,'гаврила':1,'михаил':1,'ангел':1,'самуил':1 };
function nameOk(w) {
  if (!w) return false;
  const low = String(w).trim().toLowerCase().replace(/\s+/g,' ').replace(/ъ(?=\s|$)/g, '');
  if (/(?:^|[^а-яё])(?:кто|такой|какой|какие|каких|где|когда|сколько|тихон|семен|семен|захар|кажется|заболел)(?:[^а-яё]|$)/.test(low)) return false;
  if (/л$/.test(low.split(' ')[0])) {
    if (L_NAMES[low.split(' ')[0]]) return true;
    const set = window.ZAHAR_NAME_LIST_SET;
    if (set && typeof set.has === 'function') return set.has(low.split(' ')[0]);
    return false;
  }
  return true;
}

function grabNameFromUser(text) {
  const t = String(text || '');
  /* №99: вопросительныя депеши имя не даютъ (гдѣ я живу / куда едем) */
  if (/\?/.test(t) || /^(?:гдѣ|где|куда|когда|почему|зачем|откуда|как)\b/i.test(t.trim())) return;
  const g99 = function (raw) { /* №99: стражъ имени изъ тетради (zaharNameGuard98) */
    try { if (window.ZAHAR_PROFILE && typeof window.ZAHAR_PROFILE.nameGate98 === 'function') return window.ZAHAR_PROFILE.nameGate98(raw, t); } catch (eG99) {}
    return raw;
  };
  /* явное представленье — перезаписывает старое имя (на общем компьютере представятся заново) */
  const m = t.match(/(?:меня зовутъ?|мо[ёe] имя|имя мо[ёe]|меня [а-яёіѣѳѵ]+ звать)\s+([А-ЯЁІѢѲѴЄ][а-яёіѣѳѵє]{1,20}(?:\s+[А-ЯЁІѢѲѴЄ][а-яёіѣѳѵє]{2,8}(?:ич|на|чна|вна)ъ?)?)/i);
  if (m && m[1] && !STOP.test(m[1]) && !STOP2.test(m[1].toLowerCase()) && !STOPVERB.test(m[1].toLowerCase()) && nameOk(m[1])) { const _nm99a = g99(m[1]); if (_nm99a) { zaharSetName(_nm99a); return; } }
  /* «привет я Анна», «это Анна» — имя в хвосте депеши */
  const m2 = t.match(/(?:^|[^а-яё])(?:я|это|а\s+я)\s+([А-ЯЁІѢѲѴЄ][а-яёіѣѳѵє]{1,20}(?:\s+[А-ЯЁІѢѲѴЄ][а-яёіѣѳѵє]{2,8}(?:ич|на|чна|вна)ъ?)?)\s*[.,!?]*$/i);
  if (m2 && !STOP.test(m2[1]) && !STOP2.test(m2[1].toLowerCase()) && !STOPVERB.test(m2[1].toLowerCase()) && nameOk(m2[1])) { const _nm99b = g99(m2[1]); if (_nm99b) zaharSetName(_nm99b); }
}

window.zaharSetStation = function (st) {
  if (!st) return;
  /* №103 эт.8: канонъ — любая форма пишется какъ «Барнаулъ» */
  if (/барнаул/i.test(st)) st = 'Барнаулъ';
  mem.notebook.station = String(st).trim().slice(0, 40);
  saveMem();
  console.log(TAG, 'тетрадка: станция записана —', mem.notebook.station);
};

/* №59.7: полное забвенье — тетрадку и ленту стираем (мозгъ свой выученный стереть умеетъ самъ) */
window.zaharForgetName = function () {
  try {
    var _kf100 = mem.notebook && mem.notebook.__key;
    if (_kf100 && mem.book && mem.book[_kf100]) { delete mem.book[_kf100]; console.log(TAG, 'книга гостейъ: карточка «' + _kf100 + '» стерта'); }
    if (mem.book && mem.book.none) delete mem.book.none;
  } catch (eF100) {}
  mem.notebook = {};
  mem.tape = [];
  saveMem();
  console.log(TAG, 'забвенье: тетрадка и лента стерты');
};

/* №59.7: полка тем счетчиковъ переживает перезагрузку */
window.zaharSaveNotebook = function () {
  try { saveMem(); } catch (e) {}
};

window.zaharNoteUser = function (text) {
  grabNameFromUser(text);
  /* №100: книга гостейъ — ловцы на каждую депешу */
  try {
    var _lm100 = String(text || '').toLowerCase();
    var _key100 = (mem.notebook && mem.notebook.__key) || 'none';
    var _card100 = zaharCard(_key100);
    var _ma100 = _lm100.match(/мне\s+(?:уж[её]\s+)?(\d{1,3})\s*(?:год|лет)/);
    if (_ma100) _card100.age = parseInt(_ma100[1], 10);
    if (/(?:^|[^а-яё])(?:я\s+)?(?:женщин[аы]|девушк[ауе]|замуж)/.test(_lm100)) _card100.gender = 'f';
    if (/(?:^|[^а-яё])(?:я\s+)?(?:парен|мужчин[аы]|женат)/.test(_lm100)) _card100.gender = 'm';
    if (/(бол[её]ю|простуд|простыл|хвор[аа]|нездоров|кашля|температур)/.test(_lm100)) _card100.ail = 1;
    var _INT100 = [['погод',1],['звёзд',1],['звезд',1],['рыбалк',2],['рыбач',2],['охот',2],['книг',1],['чита',1],['чай',1],['пельмен',1],['варени',1]];
    var _wgt100 = /люблю|увлекаюсь|хожу|интерес/.test(_lm100) ? 2 : 1;
    for (var _i100 = 0; _i100 < _INT100.length; _i100++) {
      if (_lm100.indexOf(_INT100[_i100][0]) !== -1) {
        mem.interests = mem.interests || {};
        mem.interests[_INT100[_i100][0]] = (mem.interests[_INT100[_i100][0]] || 0) + _INT100[_i100][1] * _wgt100;
      }
    }
    if (_card100.gender) window.ZAHAR_USER_GENDER = _card100.gender;
    mem.turns = (mem.turns || 0) + 1;
  } catch (eN100) {}
  mem.tape.push({ who: 'собеседник', text: String(text || '').slice(0, 120) });
  mem.tape = mem.tape.slice(-TAPE_MAX);
  saveMem();
};

window.zaharNoteZahar = function (text) {
  mem.tape.push({ who: 'захар', text: String(text || '').slice(0, 120) });
  mem.tape = mem.tape.slice(-TAPE_MAX);
  saveMem();
};

let lastConfident = null;
window.zaharNoteTopic = function (topic) { if (topic) lastConfident = topic; };

window.zaharEnrichQuery = function (text) {
  if (!lastConfident) return text;
  const short = String(text).trim().split(/\s+/).length <= 4;
  return short ? lastConfident + ' ' + text : text;
};

/* ---------- нормализация (правка №26: ять и і ДО очистки) ---------- */
function normalize(text) {
  let s = String(text || '').toLowerCase();
  s = s.replace(/ѣ/g, 'е').replace(/і/g, 'и').replace(/ѳ/g, 'ф').replace(/ѵ/g, 'и').replace(/ъ(?![а-яё])/g, '');
  s = s.replace(/[^a-zа-яё0-9\s]/g, ' ');
  s = s.replace(/\s+/g, ' ').trim();
  return s;
}

/* ---------- 18 интентов ---------- */
const INTENTS = [
  { name: 'fish', examples: ['как ловится нельма', 'нельма клюет', 'рыбалка на оби', 'поймал тайменя', 'где ловить рыбу'],
    responses: ['Нельма — лучшая рыба в Оби, серебром отливающая. Ловится на перемет и на спиннинг, {N}. Самое то — утренние зори.',
                'На муксуна подъ лѣдомъ хожу, {N}: сигъ жирный, «белой осетріной» званный — осенью неводами берутъ.',
                'Хариусъ въ быстринахъ Обскихъ притоковъ водится — плавникъ пестрый, какъ у петуха. Къ столу въ малосолѣ хорошъ.',
                'На тайменя охота — царь таежныхъ рекъ, до пуда вѣсомъ. Поймать тайменя — не рыбу поймать, событие поймать.'] },
  { name: 'hunt', examples: ['белку видел в тайге', 'охота на соболя', 'ружье купил', 'капканы ставить', 'белка промыслом идет'],
    responses: ['Белка нынче ходит промыслом — шкурка дороже меди. Соболиный след видели у Каргополовых угодьев.'] },
  { name: 'tea', examples: ['налей чаю', 'попить чаю', 'чай с сахаром', 'самовар кипит', 'чай вприкуску'],
    responses: ['Самовар в искре, чай вприкуску — вот и весь вечерний устав, {N}.',
                'Чаю? Извольте: кипяток свежий, с сахаром — но я бы вприкуску, честнее вкус.'] },
  { name: 'sad', examples: ['душа не на месте сегодня', 'тоскливо мне сегодня', 'соскучился по дому', 'на душе муторно', 'грусть накатила'],
    responses: ['Тоска, говорите? Три лекарства здешние знаю: горячий чай, дело, да Обь на закате. Помогает — проверено на себе.',
                'Понимаю, {N}. Тоска в телеграфной будке — гость частый. Лечится делом и дорожкой вдоль Оби.'] },
  { name: 'wire', examples: ['депеша пришла', 'телеграмма ушла', 'морзянка по ночам', 'аппарат стучит', 'точка тире'],
    responses: ['Депеши идут, точка-тире не подводят. Аппарат Юза — говорун, люблю его.'] },
  { name: 'money', examples: ['сколько жалованье', 'зарплата телеграфиста', 'рубль копейка', 'сколько стоит пуд муки'],
    responses: ['Жалованье невелико, {A}: окладъ двадцать пять рублей по шестому разряду, а съ ночными — около двадцати восьми на кругъ. На ружье коплю — Тихон Дмитриевич весной обещал взять на глухариный ток.',
      'Двадцать пять окладомъ, {A}; ночные смѣны подбавляютъ — около двадцати восьми набѣгаетъ на кругъ.',
      'Казенное жалованіе, милостивый государь: окладъ — двадцать пять, съ надбавками за ночные дежурства — около двадцати восьми. Пятакъ къ пятаку коплю.',
      'На аппаратѣ не разбогатѣешь, {A}: двадцать пять по разряду, съ ночными — двадцать восемь на кругъ.',
      'Окладъ двадцать пять серебромъ, {A}; надбавки дотягиваютъ до двадцати восьми. На пельмени хватаетъ, на ружье — пятакъ къ пятаку.'] },
  { name: 'weather', examples: ['какая погода', 'мороз крепчает', 'метель пошла', 'дождь зарядил'],
    responses: ['Погоду сказывает барометр: стрелка к «ясно» поднимается — к холоду.'] },
  { name: 'river', examples: ['обь река', 'ледоход когда', 'пароход идет', 'выйти на берег'],
    responses: ['Обь — матушка-река. Ледоход в конце апреля, пароходы — с мая.'] },
  { name: 'city', examples: ['барнаул какой', 'город ночью', 'ярмарка когда', 'где погулять'],
    responses: ['Барнаул стоит на Оби. Завод наш сереброплавильный с 1893 года закрыт — домны остыли, а город жив.'] },
  { name: 'samovar', examples: ['самовар меди', 'чайник поставить', 'кипяток свежий'],
    responses: ['Самовар углей просит, а не керосину. Медный — от деда, звон держит.'] },
  { name: 'birds', examples: ['каких птиц встречал', 'глухарь поет', 'снегирь прилетел', 'тетерев токует'],
    responses: ['Глухарь на токовищах, тетерев по березам, снегирь к кормушке прилетает.'] },
  { name: 'train', examples: ['поезд когда', 'железная дорога', 'станция поезда', 'гудок слышал'],
    responses: ['Рельсы пока до Кривощёкова дошли. К нам дорога ещё не пришла.'] },
  { name: 'market', examples: ['рынок по средам', 'торговые ряды', 'купец скупает', 'лавка открыта'],
    responses: ['Торговые ряды по средам, купец Первухин пшеницу скупает.'] },
  { name: 'night', examples: ['ночь глубокая', 'не спится', 'поздно уже', 'бессонница'],
    responses: ['Ночь для телеграфиста — время рабочее. Депеши не спят, и я не спю.'] },
  { name: 'letters', examples: ['письмо отправить', 'почта когда', 'открытка стоит', 'конверт купить'],
    responses: ['Почта ходит через Томск дважды в неделю. Письмо — три копейки, открыточка — две.'] },
  { name: 'news', examples: ['что пишут в газетах', 'новости есть', 'слухи по городу', 'газета свежая'],
    responses: ['Газеты приходят недельной давности, зато слухи — свежее утреннего хлеба.'] },
  { name: 'greeting', examples: ['здравствуйте захар', 'привет тебе', 'добрый день', 'доброй ночи'],
    responses: ['Здравия желаю и вам, {A}! Телеграф Барнаул готов к приему сообщения. С какой станции депеша?'] },
  { name: 'name', examples: ['как вас зовут', 'кто вы такой', 'как тебя зовут', 'представьтесь'],
    responses: ['Захар Давыдович Кузнецов, девятнадцати лет. Младший телеграфист Барнаульской станции — служу неполный год, при аппарате Юза.'] }
];

/* №91: стражъ имени — переспросы, когда непонятно: о госте или о Захаре */
const _ASKGUEST91 = [
  'Виноватъ, {N}: не разобралъ, депеша о васъ или обо мнѣ. Поясните яснѣе — и отвѣчу по чину.',
  'Покорнейше переспрошу, {N}: о комъ идетъ речь — о васъ или о моей особѣ? Уточните, запишу въ тетрадь.',
  'Сіе записано неясно, {N}: речь о васъ или обо мнѣ? Повторите депешу яснѣе.'
];

function fillRep(rep) {
  let out = rep.replace(/\{N\}/g, mem.notebook.name || 'сударь')
            .replace(/\{A\}/g, 'сударь');
  try {
    if (window.ZAHAR_USER_GENDER === 'f') {
      const map = [['сударём','сударынёй'],['сударем','сударынёй'],['сударя','сударыню'],['сударю','сударыне'],['сударей','сударыней'],['сударь','сударыня']];
      for (const p of map) out = out.split(p[0]).join(p[1]);
    }
  } catch (e) {}
  return out;
}

const lastUsed = {};
function pick(intent) {
  const rs = intent.responses;
  const i = (lastUsed[intent.name] || 0) % rs.length;
  lastUsed[intent.name] = i + 1;
  return rs[i];
}

function nowMs() {
  return (window.performance && performance.now) ? performance.now() : Date.now();
}

/* ---------- загрузчик библиотеки (правка №31) ---------- */
async function loadLibrary() {
  if (state.lib) return state.lib;
  const urls = [CFG.libraryUrl, CFG.libraryUrlFallback];
  let lastErr = null;
  for (const u of urls) {
    try {
      console.log(TAG, 'грузим библиотеку через import():', u);
      const mod = await import(u);
      state.lib = mod.default || mod;
      window.transformers = state.lib;
      return state.lib;
    } catch (e) {
      lastErr = e;
      console.warn(TAG, 'этот адрес не отработал:', u, e && e.message);
    }
  }
  throw lastErr || new Error('библиотека не загрузилась');
}

/* ---------- эмбеддинги ---------- */
async function embed(text) {
  const out = await state.pipe(text, { pooling: 'mean', normalize: true });
  return Array.from(out.data);
}

function cosine(a, b) {
  let s = 0, la = 0, lb = 0;
  for (let i = 0; i < a.length; i++) { s += a[i] * b[i]; la += a[i] * a[i]; lb += b[i] * b[i]; }
  return s / (Math.sqrt(la) * Math.sqrt(lb) || 1);
}

async function buildIndex() {
  state.index = [];
  for (const it of INTENTS) {
    const vecs = [];
    const seen = new Set();
    for (const ex of it.examples) {
      const n = normalize(ex);
      if (seen.has(n)) continue;
      seen.add(n);
      vecs.push(await embed(n));
    }
    state.index.push({ name: it.name, intent: it, vecs });
  }
  console.log(TAG, 'индексъ готовъ: ' + INTENTS.length + ' интентовъ');
}

function match(text) {
  const scored = [];
  for (const item of state.index) {
    let best = -1;
    for (const v of item.vecs) {
      const s = cosine(state.lastVec, v);
      if (s > best) best = s;
    }
    scored.push({ name: item.name, intent: item.intent, score: best });
  }
  scored.sort((a, b) => b.score - a.score);
  try { window.__zaharEmbedLastProbe = scored.slice(0, 3).map(function (t) { return t.name + ' ' + t.score.toFixed(3); }); } catch (ePr) {}
  const top = scored.slice(0, CFG.topK);
  console.log(TAG, 'top-3: ' + top.map(t => t.name + ' ' + t.score.toFixed(3)).join(' · '));
  const w = scored[0], r = scored[1];
  if (w.score >= CFG.threshold && w.score - r.score >= CFG.margin) return w;
  if (w.score >= CFG.threshold) console.log(TAG, 'мимо зазора: ' + w.name + ' ' + w.score.toFixed(3) + ' против ' + r.name + ' ' + r.score.toFixed(3));
  return null;
}

/* ---------- пробуждение ---------- */
const scriptBase = (document.currentScript && document.currentScript.src) || location.href;

async function wake() {
  if (state.ready || state.waking) return;
  state.waking = true;
  console.log(TAG, 'Захаръ просыпается… (модель грузится)');
  try {
    const T = await loadLibrary();
    const env = T.env || (T.default && T.default.env) || null;
    if (env) {
      env.allowLocalModels = true;
      env.allowRemoteModels = false;   // на huggingface.co не ходим — модель у нас
      env.localModelPath = new URL('../models/', scriptBase).href;
      console.log(TAG, 'локальные модели по адресу:', env.localModelPath);
    } else {
      console.warn(TAG, 'env недоступен — возможно, модель не найдется локально');
    }
    state.pipe = await T.pipeline('feature-extraction', CFG.modelName, { dtype: 'q8' });
    await buildIndex();
    state.ready = true;
    console.log(TAG, 'Захаръ проснулсяъ: семантическій роутеръ на мѣстѣ');
    /* прогрев (правка №36): первый счет не должен платить за инициализацию */
    try {
      const t1 = nowMs();
      embed(normalize('прогревъ аппарата')).then(function () {
        console.log(TAG, 'прогревъ: первый счет за ' + Math.round(nowMs() - t1) + ' мс');
      }).catch(function () {});
    } catch (e) {}
  } catch (e) {
    console.error(TAG, 'пробуждение не удалось:', e && e.message ? e.message : e);
  } finally {
    state.waking = false;
  }
}
window.zaharWake = wake;
window.ZAHAR_EMBED_WAKE = wake;  // будильник zahar_boot.js идет через ту же охраняемую wake

/* №59.9о: ранжировщикъ для казеннаго конструктора — модель лишь ПОДБИРАЕТЪ изъ
   готовыхъ кандидатовъ (ничего не сочиняетъ). Обещаніе возвращаетъ порядокъ
   индексовъ кандидатовъ по близости къ депешѣ. Не успѣла — конструктор жребіємъ. */
window.zaharEmbedRank = function (q, candidates) {
  return new Promise(function (resolve, reject) {
    try {
      const cands = (candidates || []).filter(function (c) { return c && String(c).trim(); });
      if (!state.ready || !state.pipe || cands.length < 2) {
        reject(new Error('модель не готова'));
        return;
      }
      embed(normalize(String(q || ''))).then(function (qv) {
        const scored = [];
        let k = 0;
        const next = function () {
          if (k >= cands.length) {
            scored.sort(function (a, b) { return b.s - a.s; });
            resolve(scored.map(function (x) { return x.i; }));
            return;
          }
          embed(normalize(cands[k])).then(function (cv) {
            scored.push({ i: k, s: cosine(qv, cv) });
            k++;
            next();
          }).catch(reject);
        };
        next();
      }).catch(reject);
    } catch (eRk) { reject(eRk); }
  });
};

/* ---------- контроль ---------- */
window.zaharEmbedStatus = function () {
  return {
    version: VERSION,
    библиотека: state.lib ? 'загружена (import())' : 'не загружена',
    модель: state.ready ? 'на мѣстѣ' : 'не проснулась',
    интентовъ: INTENTS.length,
    лента: mem.tape.length,
    тетрадка: (mem.notebook.name || 'имя еще не записано') + ' / станция: ' + (mem.notebook.station || 'не записана')
  };
};

/* ---------- хук на ZAHAR_ASK (правки №21 → №36 → №37) ----------
   Контракт слоя (zahar_chat.js, install()): ZAHAR_ASK обязана
   ВЕРНУТЬ строку или Promise. Раньше уверенная ветка лишь звала
   cb(rep) и возвращала undefined — страница получала пустоту,
   морзянка стучала вечно. Теперь ответ уходит обещанием наружу,
   а cb остается как дополнительный канал (если слой его дал). */
/* ============================================================
   №100: добивка — флагъ ZAHAR_EPILOG, выключенъ по умолчанію.
   Пять погодныхъ пуловъ по живому градусу (ZAHAR_SKY_INFO),
   звезды при облачности ниже 60; не чаще раза въ 4 хода.
   ============================================================ */
window.ZAHAR_EPILOG = window.ZAHAR_EPILOG || false;
var _EP100 = {
  stuzha: ['Стужа нынчѣ знатная, {N} — печку бы затопить да самовару покричать.', 'Помилуйте, какой морозъ, {N}! Керосинъ въ ламплѣ густѣетъ.'],
  moroz: ['Морозецъ, {N} — тулупъ да валенки на посту не лишніе.', 'На двѣрѣ морозъ, {N}, а въ аппаратной и печка не всѣхъ греетъ.'],
  prohl: ['Прохладно нынчѣ, {N} — пальто застегните поплотнѣе.', 'Прохладца, {N}: до вѣсны еще далеко, а морозы уже шуршатъ.'],
  teplo: ['Тепло нынчѣ, {N} — самое время прогуляться до Оби.', 'Тепло, {N}: аппаратная дышитъ вольготнѣе.'],
  znoy: ['Знойно, {N}: ламповый накалъ и тотъ жарится.', 'Жарко, {N} — въ тени рѣки бы посидѣть.'],
  stars: ['Небо чисто, {N} — звезды сыплются, какъ серебро на черное сукно.', 'Ясно, {N}: смотрите на звезды? Сіяютъ надъ Обью славно.']
};
function zaharEpilog() {
  if (!window.ZAHAR_EPILOG) return '';
  try {
    if ((mem.turns || 0) - (mem.epilAt || 0) < 10) return '';
    var sky = null;
    try { sky = (typeof window.ZAHAR_SKY_INFO === 'function') ? window.ZAHAR_SKY_INFO() : null; } catch (eSky) {}
    if (!sky || typeof sky.temp !== 'number') return '';
    var tp = sky.temp, pool = null;
    if (tp <= -20) pool = _EP100.stuzha;
    else if (tp <= -14) pool = _EP100.moroz; /* №100: порогъ мороза для Барнаула −14 — при −9 тулупъ не нуженъ */
    else if (tp <= 5) pool = _EP100.prohl;
    else if (tp <= 18) pool = _EP100.teplo;
    else pool = _EP100.znoy;
    if (typeof sky.cloud === 'number' && sky.cloud < 60 && Math.random() < 0.4 && sky.night === true && !((new Date().getHours() >= 8) && (new Date().getHours() < 18))) pool = _EP100.stars; /* №100: звѣзды только ночью — sky.night строго true и вне дневныхъ часовъ 8–18 */
    mem.epilAt = mem.turns || 0;
    saveMem();
    return pool[(Math.random() * pool.length) | 0];
  } catch (eEp) { return ''; }
}
/* №103 эт.7: вопросъ объ имени — после самопредставленія Захара,
   покуда имя не записано; не чаще раза въ 12 ходовъ. */
function zaharNameAsk(r) {
  try {
    if (typeof r !== 'string' || r.indexOf('Кузнецов') < 0) return r;
    if (mem.notebook && mem.notebook.name) return r;
    if ((mem.turns || 0) - (mem.askedAt || 0) < 12) return r;
    mem.askedAt = mem.turns || 0;
    try { saveMem(); } catch (eSM) {}
    var _adNA = (window.ZAHAR_USER_GENDER === 'f') ? 'сударыня' : 'сударь';
    return r + ' А какъ ваше имя, ' + _adNA + '? Въ тетрадку поставлю.';
  } catch (eNA) { return r; }
}
/* №103 эт.7: ловецъ пустого ответа — наружу пустота не уходитъ никогда
   (морзянка безъ конца на старой сборкѣ шла именно отсюда). */
function zaharNoVoid(r) {
  try {
    if (r !== null && r !== undefined && r !== '') return r;
    var _adNV = (window.ZAHAR_USER_GENDER === 'f') ? 'сударыня' : 'сударь';
    return 'Внѣ моей компетенціи, ' + _adNV + ': провода къ метеостаніи молчатъ — извольте повторить депешу позже.';
  } catch (eNV) { return 'Внѣ моей компетенціи, сударь. Повторите депешу позже.'; }
}
function withEpilog(r) {
  /* №99: замок хвостов — поверхъ украшеній чата/тетради эпилогъ не клеится (дубль снимается) */
  try { if (window.__zaharTail11 || window.__zaharDecoStage96) return r; } catch (eLock99) {}
  r = zaharNoVoid(r);
  r = zaharNameAsk(r);
  var ep = zaharEpilog();
  try {
    if (typeof ep === 'string') {
      var _nmE = (window.ZAHAR_USER_NAME || (mem && mem.notebook && mem.notebook.name) || '').trim();
      var _adE = (window.ZAHAR_USER_GENDER === 'f') ? 'сударыня' : 'сударь';
      ep = String(ep).replace(/\{N\}/g, _nmE || _adE).replace(/\{A\}/g, _adE);
    }
  } catch (eNE101) {}
  if (!ep) return r;
  try { window.__zaharTail11 = true; } catch (eTail99) {}
  if (r && typeof r.then === 'function') return r.then(function (v) { return (typeof v === 'string' && v) ? v + ' ' + ep : v; });
  if (typeof r === 'string' && r) return r + ' ' + ep;
  return r;
}
/* №100: имя-ключъ и карточка книги */
function zaharNameKey(nm) {
  return String(nm || '').toLowerCase().split(/\s+/)[0].replace(/ъ/g, '').replace(/ѣ/g, 'е').replace(/і/g, 'и') || '';
}
function zaharCard(key) {
  mem.book = mem.book || {};
  if (!mem.book[key]) mem.book[key] = {};
  return mem.book[key];
}
window.zaharBookEntry = function (name) { try { return (mem.book || {})[zaharNameKey(name)] || null; } catch (e) { return null; } };

function tryHook() {
  if (typeof window.ZAHAR_ASK === 'function' && !window.ZAHAR_ASK.__zahar_patched) {
    const orig = window.ZAHAR_ASK;
    const wrapped = function (text, cb) {
      const t = String(text || '');
      zaharNoteUser(t);
      if (!state.ready) return orig.call(this, text);
      /* правка №80: семантика работаетъ всегда (вариантъ Б) — страж рамки снятъ.
         Если станція не записана — къ репликамъ семантики добавляется нейтральный хвостъ. */
      var __noStation = !(mem.notebook && mem.notebook.station);
      if (__noStation) console.log(TAG, 'станція не записана — семантика отвечает нейтрально (хвостъ-подсказка)');
      /* №59.5: слои старше семантики — сначала слой болтовни и мозгъ,
         семантический роутер добирает только если слой промолчал (null/пусто) */
      const q = normalize(zaharEnrichQuery(t));
      const t0 = nowMs();
      const semanticAnswer = function () {
        return embed(q).then(vec => {
          console.log(TAG, 'эмбеддингъ за ' + Math.round(nowMs() - t0) + ' мс');
          state.lastVec = vec;
          let hit = match(q);
          /* №91: стражъ имени — по чину №124: не увѣренъ — переспрашиваетъ */
          if (hit && hit.name === 'name') {
            var _m91 = q || '';
            var _zNameQ91 = /как вас зовут|как тебя зовут|кто вы такой|кто ты такой|представьтесь|какое твое имя|как твое имя|какое твое отчество|сколько тебе лет/i.test(_m91);
            var _zMyName91 = /как меня зовут|как меня звать|как я зовусь|какое у меня имя|как меня/i.test(_m91);
            var _zGuest91 = /(\bу меня|\bмне\b|\bмой\b|\bмоем|\bмоей|\bменя\b)/i.test(_m91);
            var _zReq91 = /(скажи|передай|ответь|расскажи|покажи|дай)/i.test(_m91);
            var _zLike91 = /(любишь|любиш|любите|нравится|нравятся)/i.test(_m91);
            if (_zNameQ91) {
              /* честный вопрос о Захаре — биография как было */
            } else if (_zMyName91) {
              var _nm91 = '';
              try { _nm91 = (window.ZAHAR_USER_NAME || (mem.notebook && mem.notebook.name) || '').trim(); } catch (eN91) {}
              hit = _nm91
                ? { name: 'askMyName', intent: { name: 'askMyName', responses: ['Звать васъ ' + _nm91 + ', сударь — такъ въ тетрадкѣ записано.'] }, __z91: true }
                : { name: 'askGuest', intent: { name: 'askGuest', responses: _ASKGUEST91 }, __z91: true };
            } else if (_zGuest91 && !_zReq91) {
              hit = { name: 'askGuest', intent: { name: 'askGuest', responses: _ASKGUEST91 }, __z91: true };
            } else if (_zLike91) {
              hit = null; /* честный отказъ ниже */
            }
          }
          if (!hit) {
            console.log(TAG, 'семантика пропустила — финальный отказъ (за ' + Math.round(nowMs() - t0) + ' мс)');
            var _nf82 = null;
            try { var P82 = (window.ZAHAR_PHRASES || {}).notFound; if (P82 && P82.length) _nf82 = P82[(Math.random() * P82.length) | 0]; } catch (eP82) {}
            return _nf82 || 'Сіе внѣ моей компетенціи, сударь. Помехи на линіи — васъ сквозь трескъ слышу. Извольте спросить о другомъ словѣ.';
          }
          if (hit.name === 'weather') {
            console.log(TAG, 'погода — отдает слою (живые данные)');
            return null;
          }
          if (!(hit && hit.__z91)) zaharNoteTopic(hit.name);
          let rep = fillRep(pick(hit.intent));
          if (__noStation && typeof rep === 'string') {
            /* №80: нейтральный хвостъ — станцію не выдаемъ за знаніе */
            const _tail80 = fillRep('А какова ваша станція, {N} — не записалъ еще: изволите сказать «я съ N-ской станціи», и депеши пойдутъ по чину.');
            rep = rep.replace(/[.!?]+\s*$/, '') + '. ' + _tail80;
          }
          console.log(TAG, 'семантика отработала за ' + Math.round(nowMs() - t0) + ' мс');
          console.log(TAG, 'семантика отвечает:', rep);
          zaharNoteZahar(rep);
          if (typeof cb === 'function') {
            try { cb(rep); } catch (e) { console.warn(TAG, 'cb отверг ответ:', e && e.message); }
          }
          return rep;
        }).catch(function (e) {
          console.warn(TAG, 'семантика споткнулась:', e && e.message ? e.message : e);
          return null;
        });
      };
      const layered = orig.call(this, text);
      if (layered && typeof layered.then === 'function') {
        return layered.then(function (r) {
          if (r !== null && r !== undefined && r !== '') return withEpilog(r);
          console.log(TAG, 'слой промолчал — семантика добирает');
          return semanticAnswer().then(function (x) { return withEpilog(x); });
        }).catch(function (e) {
          console.warn(TAG, 'слой споткнулся — семантика добирает:', e && e.message ? e.message : e);
          return semanticAnswer().then(function (x) { return withEpilog(x); });
        });
      }
      if (layered !== null && layered !== undefined && layered !== '') {
        console.log(TAG, 'слой ответил сам — семантика молчит');
        return withEpilog(layered);
      }
      console.log(TAG, 'слой промолчал — семантика добирает');
      return semanticAnswer().then(function (x) { return withEpilog(x); });
    };
    wrapped.__zahar_patched = true;
    window.ZAHAR_ASK = wrapped;
    console.log(TAG, 'хук на ZAHAR_ASK всталъ (контракт №37: ответ — обещаніемъ)');
    return true;
  }
  return false;
}

let hookTries = 0;
const hookTimer = setInterval(function () {
  if (tryHook() || ++hookTries > 40) clearInterval(hookTimer);
}, 500);

/* ---------- будильник (правка №21 / №59.9я): изъятъ — грузимся сразу ---------- */
console.log(TAG, 'будильникъ ' + VERSION + ': грузимся сразу');
wake();

console.log(TAG, VERSION + ' загружена: память готова — лента ' + mem.tape.length +
  ', в тетрадке: ' + (mem.notebook.name || 'имя еще не записано'));

  /* №101 эт.3: ловецъ предпочтеній — въ хранилище, съ журналомъ въ консоли */
  var PREF_KEY = 'zahar_prefs101';
  function prefCatch(raw) {
    try {
      var s = String(raw || '').toLowerCase();
      var s2 = s.replace(/ъ/g, ''); /* №101 эт.3: еры стерты для узоровъ */
      if (/не\s+(люблю|любю|охочус|промышляю)/.test(s2)) return;
      var p = s2.match(/лов(?:лю|ит|ить)\s+на\s+([а-яё]{3,})/) ||
              s2.match(/охочус(?:ь|ью)?\s+на\s+([а-яё]{3,})/) ||
              s2.match(/(?:люблю|любю|увлекаюсь)\s+(?:читать|читаю)\s+(?:про\s+|о\s+)?([а-яё]{4,})/) ||
              s2.match(/(?:люблю|любю|увлекаюсь)\s+([а-яё]{5,})/);
      if (!p) return;
      var box = {};
      try { box = JSON.parse(localStorage.getItem(PREF_KEY) || '{}'); } catch (eP1) {}
      var _worig = (s.match(new RegExp('[а-яёъь]*' + p[1] + '[а-яёъь]*')) || [])[0] || p[1];
      box.pref = _worig; box.when = new Date().toISOString();
      localStorage.setItem(PREF_KEY, JSON.stringify(box));
      console.log(TAG, 'предпочтеніе записано: «' + p[1] + '» — проверить: zaharGuestCard()');
    } catch (eP2) {}
  }
  window.zaharGuestCard = function () {
    try {
      var box = {};
      try { box = JSON.parse(localStorage.getItem(PREF_KEY) || '{}'); } catch (eG1) {}
      var out = { pref: box.pref || null, when: box.when || null,
                  имя: (window.ZAHAR_USER_NAME || (mem && mem.notebook && mem.notebook.name) || null) };
      console.log(TAG, 'карточка гостя:', JSON.stringify(out));
      return out;
    } catch (eG2) { return null; }
  };
  window.zaharGuestErase = function (what) {
    try {
      if (what === 'pref' || !what) { localStorage.removeItem(PREF_KEY); console.log(TAG, 'предпочтеніе стерто'); }
      else console.log(TAG, 'поле «' + what + '» в этом слое не хранится — хранится только pref');
      return true;
    } catch (eG3) { return false; }
  };
  /* крючокъ на депешу: ловецъ смотритъ каждый входъ */
  (function () {
    var _askP = window.ZAHAR_ASK;
    if (typeof _askP !== 'function' || _askP.__pref101) return;
    try { window.__zaharPrefCatch = prefCatch; } catch (ePCX) {}
    var w = function (t) { try { prefCatch(t); } catch (eH) {} return _askP.apply(this, arguments); };
    w.__pref101 = true;
    window.ZAHAR_ASK = w;
  })();
})();

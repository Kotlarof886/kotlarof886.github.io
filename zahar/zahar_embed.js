/* === Сборка №147 (21.12.2026): якоря Спасовъ и святцевъ (enc — живые даты въ чате; ограда отъ «спасибо») и быта
   (жалован|оклад|выходн|любим — chat) въ обеихъ дверяхъ. Якоря №146 не тронуты. === */
/* === Сборка №146 (21.12.2026): якоря времени погоды (вчера/завтра/позавчера/послезавтра, заструга) и быта (начальникъ/шефъ/Аркадій/любишь/работа/нравится/повтори) въ обеихъ дверяхъ — чтобъ не было «ОБРЫВ_НИТИ» и «маршрутъ: неизвѣстно». === */
/* === Сборка №145 (21.12.2026): якорь льда къ клѣву; «осадк» въ погодномъ якорѣ и байпасѣ;
   праздникi (пасха, Купала, Крещеніе, Рождество, Масленица) — къ словарю въ обеихъ дверяхъ;
   голое «когда» (безъ «ты/тебя/захар») — только после дня рожденія, маршрутъ enc;
   «бур[яию]» къ магнитной бурѣ въ якорѣ и байпасѣ; лейблъ темы «бытъ и вѣра»; «На двѣрѣ» → «На дворѣ». === */
/* === Сборка №129 (18.12.2026): слушатель _lis126 принимается только при живом маршруте, не «неизвѣстно» —
   оба выхода печати «прогрета ШИНА» (1226, 1230) закрыты; в парѣ съ chat-правкой пина на «неизвѣстно». === */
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
/* №127 (18.12.2026): блокъ 1 — слушатель давалъ дорожку только при сработавшей ножкѣ 2–9;
   стартёрные вопросы («что такое/кто такой/какой») дорожку не будятъ; кэшъ ранжировщика
   не того вопроса стирается на входе конвейера; прямой трактъ — только при живомъ слушателѣ. */
/* №125 (17.12.2026): блокъ 2 — WarmTrack119 на ходахъ (вилка turn-first съ мс-фолбэкомъ; слушатель первенствуетъ надъ контекстомъ; звериная нить <= 1); прямой трактъ въ Process119: уточненіе на прогретой дорожкѣ возвращаетъ отвѣтъ мимо повторного конвейера (РЕЛЕ → ЛАМПА-2 съ обходнымъ проводомъ, безъ строки аудита), перезарядка на текущій ходъ. */
(function () {
'use strict';

/* №198 (16.12.2026): блокъ 1 — ножки реле по реестру (zaharPinsForRelay119), полъ аудита снятъ (честная вилка 30–56), щупъ дорожки — только при дежуркѣ наверху и безъ штампа, порогъ словъ 4, якорь «расскажи про X» изъятъ, emitъ: покрытие/входъ */
const VERSION = 'правка №91 (стражъ имени: биографія не отдается за отвѣт о гостѣ; «как меня зовут» — изъ тетрадки; люби-лексика гаситъ name-интентъ)';
const TAG = '[zahar_embed]';
  /* №82: щупъ семантики — zaharEmbedProbe('депеша') → топ-3 интента с баллами */
  window.zaharEmbedProbeBase118 = function (q82) {
    try {
      var qq = String(q82 || '');
      return embed(qq).then(function (vec) { state.lastVec = vec; return match(qq); })
        .then(function (hit) { return { top: (window.__zaharEmbedLastProbe || []).slice(), hit: hit ? hit.name : null }; })
        .catch(function (e) { return { error: String(e && e.message || e) }; });
    } catch (e) { return Promise.resolve({ error: String(e && e.message || e) }); }
  };
  /* №119.1: нечёткое приветствие — Левенштейн ≤ 1 по шести словамъ, съ охранами (≤ 2 словъ, ≤ 24 знаковъ, безъ вопроса, слово ≥ 5 буквъ; голое «добро» не трогается) */
  function zaharLev119(a, b) {
    if (a === b) return 0;
    var m = a.length, n = b.length;
    if (!m) return n;
    if (!n) return m;
    var prev = [], cur = [], i, j;
    for (j = 0; j <= n; j++) prev[j] = j;
    for (i = 1; i <= m; i++) {
      cur[0] = i;
      for (j = 1; j <= n; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1));
      }
      var _tmp119 = prev; prev = cur; cur = _tmp119;
    }
    return prev[n];
  }
  function zaharFuzzyGreet119(s) {
    try {
      var t = String(s || '').toLowerCase().replace(/ё/g, 'е').trim();
      if (!t || /[?]/.test(t)) return false;
      var _w119 = t.split(/\s+/);
      if (_w119.length > 2 || t.length > 24) return false;
      var _base119 = ['привет', 'здравствуй', 'здравствуйте', 'добрый', 'доброе', 'доброй'];
      for (var i = 0; i < _w119.length; i++) {
        var w = _w119[i].replace(/[^а-яё]/g, '');
        if (w.length < 5) continue;
        for (var j = 0; j < _base119.length; j++) {
          if (zaharLev119(w, _base119[j]) <= 1) return true;
        }
      }
      return false;
    } catch (eG119) { return false; }
  }
  /* №118 Блок 1: 14 якорныхъ интентовъ — дореформенные опечатки ловятся мгновенно */
  window.zaharEmbedAnchors118 = function (qq) {
    try {
      var s = String(qq || '').toLowerCase();
      var W = function (w) { return '(?:^|[^а-яёіѣ])' + w; };
      if (/р[уь]ж(?:ь)?[еёюя]/.test(s)) return { intent: 'gun_buy', route: 'gun', conf: 95 }; /* №119.1: все формы слова ружьё */
      if (/улец/.test(s) && /(?:хорош|добр|тепл|мороз)/.test(s)) return { intent: 'weather_eval', route: 'weather_eval', conf: 92 };
      if (/(?:пошли|пойдем(?:ъ)?|сходимъ?)(?:[^а-яёіѣ]|$)/.test(s) && /(?:рыбалк|оби|удоч)/.test(s)) return { intent: 'fishing_invite', route: 'fishing_invite', conf: 90 };
      if (/(?:^|[^а-яёіѣ])не\s+(?:ходил|ходитъ?|хожу|сходил)/.test(s)) return { intent: 'fishing_denial', route: 'klev', conf: 88 };
      if (/кл[еѣё]в/.test(s)) return { intent: 'klev_ask', route: 'klev', conf: 85 };
      if (/л[еѣё]д|льд/.test(s)) return { intent: 'klev_ice_145', route: 'klev', conf: 84 }; /* №145: лѣдъ — къ клѣву (живая цифра льда) */
      if (/(?:влажн|давлен|температур)/.test(s) && /(?:вчера|сегодня|нынче)/.test(s)) return { intent: 'weather_archive', route: 'weather', conf: 82 };
      if (/(?:влажн|давлен|температур|погод|мороз|осадк)/.test(s)) return { intent: 'weather_ask', route: 'weather', conf: 80 }; /* №145: осадки */
      if ((new RegExp(W('тихон'))).test(s)) return { intent: 'tikhon_call', route: 'tikhon', conf: 85 };
      if (/трактиръ?/.test(s)) return { intent: 'traktir', route: 'traktir', conf: 85 };
      if (/новост/.test(s)) return { intent: 'news', route: 'news', conf: 80 };
      if (/(?:^|[^а-яёіѣ])(?:что такое|что за|растолкуй|объясни)/.test(s)) return { intent: 'enc_ask', route: 'enc', conf: 80 };
      /* №145: праздники — къ словарю (святцы съ живыми датами въ чате) */
      if (/(?:пасх|купал|крещен|рождеств|маслениц|святц|праздник|радониц|вознесен|троиц|пятидесятн|вербн|прощен|сретен|благовещ|преображ|успен|воздвиж|введен|казанск|николин|яблочн|медов|орехов|покров|ильин)/.test(s) && !/прощай/.test(s)) return { intent: 'holiday_enc_145', route: 'enc', conf: 78 }; /* №148: святцы и переходящие праздники */
      if (/(?:^|[^а-яёіѣ])(?:как думаешь|по-твоему|мнѣ кажется)/.test(s)) return { intent: 'opinion', route: 'opinion', conf: 75 };
      /* №139А п.2: расширенный рядъ маршрутовъ (conf 78): sky/profile/chat */
      if (/(?:зв[еѣ]зд|звезд|неб[еоа]|созв[еѣ]зд|лун|м[еѣ]сяц)/.test(s)) return { intent: 'sky_ask', route: 'sky', conf: 78 };
      /* №148: пикъ луны — къ небесному тракту (пикникъ не задѣвается двойною охраной) */
      if (/(?:пик[а-яёіѣ]*\s+луны|луны\s+пик[а-яёіѣ]*|(?:^|[^а-яёіѣ])пик[а-яёіѣ]*(?![а-яёіѣ]))/.test(s) && !/пикник/.test(s)) return { intent: 'sky_ask', route: 'sky', conf: 78 };
      /* №149: кульминація луны — къ тому же небесному тракту */
      if (/(?:кульминац|въ зенит|в зенит)/.test(s)) return { intent: 'sky_ask', route: 'sky', conf: 78 };
      /* №149: клѣвъ маловатъ — къ болтовнѣ (клѣвные маршруты выше не задѣваются) */
      if (/(?:не\s+густ|маловат)/.test(s)) return { intent: 'byti_vera_146', route: 'chat', conf: 78 };
      if (/(?:как\s+д[её]ла|как\s+жизнь|о\s+себ[еѣ]|расскажи\s+о\s+себ[еѣ]|кто\s+ты\s+так[оа]й)/.test(s)) return { intent: 'profile_ask', route: 'profile', conf: 78 };
      if (/(?:привет|здравствуй|здравствуйте|добрый день|доброе утро)/.test(s)) return { intent: 'greeting', route: 'chat', conf: 78 };
      if (zaharFuzzyGreet119(s)) return { intent: 'greeting', route: 'greeting', conf: 70 }; /* №119.1: опечатки приветствий */
      /* №142: темы №140 — Лампа-1 направляетъ на шины 4, 5, 8, 9 (пулы фразъ, полки, болтовня, клѣвъ) */
      if (/морожен|библи|священн[а-я]*\s+писан|евангел|псалтир|проруб|іордан|иордан|учит[ьъ]?ся|продолжить\s+учеб|высш[а-я]*\s+образован|гриб|профес|ремесл/.test(s)) return { intent: 'topic140', route: 'topic140', conf: 78 };
      if (/магнитн|геомагнит|бур[яию](?![а-яёіѣ])/.test(s)) return { intent: 'mag_storm_140', route: 'topic140', conf: 80 }; /* №145: «буря/бури» тоже къ буре */
      if (/(?:дн[яе]\s+рожден|годовщин)/.test(s)) return { intent: 'memo_date_140', route: 'topic140', conf: 78 };
      /* №147: Спасъ и святцы — къ словарю/датнику (живые даты въ чате); ограда отъ «спасибо» */
      if (/(?:^|[^а-яёіѣ])спас(?![а-яёіѣ])|медов|яблочн|орехов|ильин|покров|сколько до него/.test(s) && !/спасиб/.test(s)) return { intent: 'holiday_147', route: 'enc', conf: 82 };
      if (/(?:шампанск|коньяк|домохозяйк|елку|ёлку|театр|понравил|школ)/.test(s)) return { intent: 'annushka_chat_152', route: 'chat', conf: 82 }; /* №152: логъ Аннушки и театръ къ чату */
      /* №147: бытъ — жалованье, выходной, любимое блюдо */
      if (/жалован|оклад|выходн|любим|музык|блюд|ещ[её]/.test(s)) return { intent: 'daily_147', route: 'chat', conf: 78 }; /* №148: музыка, любимое блюдо, трактирныя вѣсти */
      /* №146: время погоды (вчера/завтра/позавчера/послезавтра, заструга) — къ погодѣ; день рожденья и праздники не задѣваются */
      if (/(?:вчера|завтра|позавчера|послезавтра|застра|заструг)/.test(s) && !/(?:дн[яе]\s+рожден|годовщин|пасх|купал|крещен|рождеств|маслениц|святц|праздник|радониц|вознесен|троиц|пятидесятн|вербн|прощен|сретен|благовещ|преображ|успен|воздвиж|введен|казанск|николин|яблочн|медов|орехов|покров|ильин)/.test(s) /* №148 */) return { intent: 'weather_time_146', route: 'weather', conf: 76 };
      /* №146: бытъ и вѣра (начальникъ, шефъ, Аркадій Спиридоновичъ, работа, вкусъ, повторъ) — къ болтовнѣ */
      if (/(?:начальник|шеф|аркад|спиридонович|любишь|работа|нравится|повтори)/.test(s)) return { intent: 'byti_vera_146', route: 'chat', conf: 78 };
      /* №145: голое «когда» — только после дня рожденія; «ты/тебя/захар» не задѣваются; маршрутъ enc (святцы, праздники, события) */
      if (/(?:^|[^а-яёіѣ])когда(?=[^а-яёіѣ]|$)/.test(s) && !/(?:^|[^а-яёіѣ])(?:ты|тебя|тебе|захар)/.test(s)) return { intent: 'when_enc_145', route: 'enc', conf: 76 };
      return null;
    } catch (eA118) { return null; }
  };
  window.zaharIntentToRoute118 = { fish: 'klev', river: 'klev', hunt: 'gun', weather: 'weather', news: 'news', city: 'news', wire: 'enc', letters: 'enc' };
  window.zaharBypassRoute118 = function (qq) {
    try {
      var s = String(qq || '').toLowerCase();
      if (/р[уь]ж(?:ь)?[еёюя]/.test(s)) return 'gun'; /* №119.1: все формы */
      if (/кл[еѣё]в|рыб/.test(s)) return 'klev';
      if (/(?:влажн|давлен|температур|погод|мороз|осадк)/.test(s)) return 'weather'; /* №145: осадки */
      if (/новост/.test(s)) return 'news';
      if (/(?:^|[^а-яёіѣ])тихон/.test(s)) return 'tikhon';
      if (/трактиръ?/.test(s)) return 'traktir';
      if (/(?:что такое|растолкуй|что за)/.test(s)) return 'enc';
      if (/(?:пасх|купал|крещен|рождеств|маслениц|святц|праздник|радониц|вознесен|троиц|пятидесятн|вербн|прощен|сретен|благовещ|преображ|успен|воздвиж|введен|казанск|николин|яблочн|медов|орехов|покров|ильин)/.test(s) && !/прощай/.test(s)) return 'enc'; /* №148: святцы и переходящие праздники */
      /* №139А п.2: sky/profile/chat въ байпасе (conf 78 по узорамъ) */
      if (/(?:зв[еѣ]зд|звезд|неб[еоа]|созв[еѣ]зд)/.test(s)) return 'sky';
      if (/(?:пик[а-яёіѣ]*\s+луны|луны\s+пик[а-яёіѣ]*|(?:^|[^а-яёіѣ])пик[а-яёіѣ]*(?![а-яёіѣ]))/.test(s) && !/пикник/.test(s)) return 'sky'; /* №148: пикъ луны */
      /* №149: кульминація луны въ байпасѣ */
      if (/(?:кульминац|въ зенит|в зенит)/.test(s)) return 'sky';
      /* №149: клѣвъ маловатъ въ байпасѣ */
      if (/(?:не\s+густ|маловат)/.test(s)) return 'chat';
      if (/(?:как\s+д[её]ла|как\s+жизнь|о\s+себ[еѣ]|расскажи\s+о\s+себ[еѣ])/.test(s)) return 'profile';
      if (/(?:привет|здравствуй|здравствуйте|добрый)/.test(s)) return 'chat';
      if (/улец/.test(s)) return 'weather_eval';
      if (/(?:пошли|пойдем|сходим)/.test(s)) return 'fishing_invite';
      /* №142: темы №140 → шины 4, 5, 8, 9 */
      if (/морожен|библи|проруб|іордан|иордан|учит[ьъ]?ся|продолжить\s+учеб|высш[а-я]*\s+образован|гриб|профес|ремесл/.test(s)) return 'topic140';
      if (/магнитн|геомагнит|бур[яию](?![а-яёіѣ])/.test(s)) return 'topic140'; /* №145: «буря/бури» тоже къ буре */
      if (/(?:дн[яе]\s+рожден|годовщин)/.test(s)) return 'topic140';
      /* №146: время погоды въ байпасѣ */
      if (/(?:вчера|завтра|позавчера|послезавтра|застра|заструг)/.test(s) && !/(?:дн[яе]\s+рожден|годовщин|пасх|купал|крещен|рождеств|маслениц|святц|праздник|радониц|вознесен|троиц|пятидесятн|вербн|прощен|сретен|благовещ|преображ|успен|воздвиж|введен|казанск|николин|яблочн|медов|орехов|покров|ильин)/.test(s) /* №148 */) return 'weather';
      /* №146: бытъ и вѣра въ байпасѣ */
      if (/(?:начальник|шеф|аркад|спиридонович|любишь|работа|нравится|повтори)/.test(s)) return 'chat';
      /* №147: Спасъ и бытъ — къ байпасу */
      if (/(?:^|[^а-яёіѣ])спас(?![а-яёіѣ])|медов|яблочн|орехов|ильин|покров|сколько до него/.test(s) && !/спасиб/.test(s)) return 'enc';
      if (/(?:шампанск|коньяк|домохозяйк|елку|ёлку|театр|понравил|школ)/.test(s)) return 'chat'; /* №152: байпасъ */
      if (/жалован|оклад|выходн|любим|музык|блюд|ещ[её]/.test(s)) return 'chat'; /* №148 */
      return 'неизвѣстно';
    } catch (eB118) { return 'неизвѣстно'; }
  };
  window.zaharEmbedProbe = function (q82) {
    var qq = String(q82 || '');
    var _a = window.zaharEmbedAnchors118(qq);
    if (_a) {
      var _p1 = { route: _a.route, confidence: _a.conf, top3: [_a.route], intent: _a.intent, hit: _a.intent, top: (window.__zaharEmbedLastProbe || []).slice(), bypass: !window.__zaharEmbedReady118 };
      window.__zaharLamp1Probe118 = _p1;
      return Promise.resolve(_p1);
    }
    if (!window.__zaharEmbedReady118) {
      /* №118: мгновенный аварийный байпас — безъ ожиданія модели */
      var _r = window.zaharBypassRoute118(qq);
      var _p2 = { route: _r, confidence: 35, top3: [_r], intent: null, hit: null, top: [], bypass: true };
      window.__zaharLamp1Probe118 = _p2;
      return Promise.resolve(_p2);
    }
    return window.zaharEmbedProbeBase118(qq).then(function (res) {
      if (res && res.error) {
        var _pe = { route: window.zaharBypassRoute118(qq), confidence: 30, top3: [], intent: null, hit: null, top: [], bypass: true };
        window.__zaharLamp1Probe118 = _pe; return _pe;
      }
      var _name = res && res.hit;
      var _top = (res && res.top) || [];
      var _conf = (_top[0] && typeof _top[0].score === 'number') ? Math.round(_top[0].score * 100) : (_name ? 60 : 20);
      var _p3 = { route: window.zaharIntentToRoute118[_name] || 'неизвѣстно', confidence: _conf,
        top3: _top.slice(0, 3).map(function (t) { return window.zaharIntentToRoute118[t.name] || 'неизвѣстно'; }),
        intent: _name, hit: _name, top: _top, bypass: false };
      window.__zaharLamp1Probe118 = _p3;
      return _p3;
    }).catch(function () {
      var _pc = { route: window.zaharBypassRoute118(qq), confidence: 30, top3: [], intent: null, hit: null, top: [], bypass: true };
      window.__zaharLamp1Probe118 = _pc; return _pc;
    });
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
window.__zaharEmbedReady118 = false; /* №118 Блок 1: страж готовности — пока модель не встала, Лампа-1 работаетъ на байпасе */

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
const STOPVERB = /(устал|занят|болен|рад|согласен|свободен|уверен|готов|хочу|думаю|знаю|вижу|слышу|читаю|люблю|работаю|хожу|служу|пишу|рыбачу|(?:^|[^а-яё])(?:не|все|все|тут|там|здесь|дома)(?:ъ|[^а-яё]|$)|устала|занята|больна|согласна|свободна|знае|расскаж|скажи|зват|прода[её]тъ?|торгуетъ?|говоритъ?|пишетъ?|ходитъ?|сидитъ?|стоитъ?|идетъ?|идётъ?|пошелъ?|пошёлъ?|живетъ?|живётъ?|работаетъ?|служитъ?|ловитъ?|клю[её]тъ?|беретъ?|берётъ?|делаетъ?|знаетъ?|можетъ?|хочетъ?|любитъ?|спитъ?|естъ?|пьетъ?|пьётъ?|(?:^|[^а-яё])как(?:ъ|[^а-яё]|$)|(?:^|[^а-яё])(?:кто|такой|какой|какие|каких|где|когда|сколько|тихон|семен|семен|захар|кажется|заболел)(?:ъ|[^а-яё]|$))/i; /* №117-4d: глаголы 3-го лица в имён не мним */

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
  /* явное представленье — перезаписывает старое имя (на общем компьютере представятся заново) */
  const m = t.match(/(?:меня зовутъ?|мо[ёe] имя|имя мо[ёe]|меня [а-яёіѣѳѵ]+ звать)\s+([А-ЯЁІѢѲѴЄ][а-яёіѣѳѵє]{1,20}(?:\s+[А-ЯЁІѢѲѴЄ][а-яёіѣѳѵє]{2,8}(?:ич|на|чна|вна)ъ?)?)/i);
  if (m && m[1] && !STOP.test(m[1]) && !STOP2.test(m[1].toLowerCase()) && !STOPVERB.test(m[1].toLowerCase()) && nameOk(m[1])) { zaharSetName(m[1]); return; }
  /* «привет я Анна», «это Анна» — имя в хвосте депеши */
  const m2 = t.match(/(?:^|[^а-яё])(?:я|это|а\s+я)\s+([А-ЯЁІѢѲѴЄ][а-яёіѣѳѵє]{1,20}(?:\s+[А-ЯЁІѢѲѴЄ][а-яёіѣѳѵє]{2,8}(?:ич|на|чна|вна)ъ?)?)\s*[.,!?]*$/i);
  if (m2 && !STOP.test(m2[1]) && !STOP2.test(m2[1].toLowerCase()) && !STOPVERB.test(m2[1].toLowerCase()) && nameOk(m2[1])) zaharSetName(m2[1]);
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
    state.ready = true; window.__zaharEmbedReady118 = true;
    /* №139А п.2: сверка записи самообученія ЛАМПА-1 с обвязкой — распознанную снимаемъ */
    try {
      var _lamp139 = JSON.parse(localStorage.getItem('zahar_lamp1_learned') || 'null');
      if (_lamp139 && _lamp139.q) {
        var _a139 = (typeof window.zaharEmbedAnchors118 === 'function') ? window.zaharEmbedAnchors118(_lamp139.q) : null;
        var _r139 = (!_a139 && typeof window.zaharBypassRoute118 === 'function') ? window.zaharBypassRoute118(_lamp139.q) : null;
        if (_a139 || (_r139 && _r139 !== 'неизвѣстно')) {
          console.log(TAG, 'запись самообученія распознана обвязкой — снимаю:', _lamp139.q);
          localStorage.removeItem('zahar_lamp1_learned');
        }
      }
    } catch (eLamp139) {}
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
            var _ord120 = scored.map(function (x) { return x.i; });
            /* №120: живые кандидаты (не отказники) — на окно для Варианта Б */
            try {
              /* №142: камертонъ TONE_REFS на окно не выходитъ — Вариантъ Б (обходной проводъ Лампы-2)
                 никогда не подставитъ тренировочныя фразы оценки тона въ отвѣтъ Захара */
              var _toneRef142 = /скажите\s+немедленно|скучно\s+и\s+грустно|ну\s+и\s+чушь|быстрее\s+скажите\s+погоду|как\s+устал\s+я\s+нынче|какой\s+ты\s+умный\s+и\s+толковый|не\s+верю\s+ни\s+слову|спасибо\s+большое.{0,15}очень\s+помогли/i;
              var _live120 = _ord120.filter(function (_i120) {
                var _c120t = cands[_i120];
                if (_toneRef142.test(String(_c120t || ''))) return false; /* №142: утечка камертона — отсечь */
                return !(typeof window.zaharLampFail119 === 'function' && window.zaharLampFail119(_c120t) === true);
              });
              window.__zaharCandidates119 = { q: String(q || ''), live: _live120.map(function (_i120) { return cands[_i120]; }), ts: Date.now() };
            } catch (eCand120) {}
            resolve(_ord120);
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
  stuzha: ['Стужа нынчѣ знатная, {N} — печку бы затопить да самовару покричать.', 'Помилуйте, какой морозъ, {N}! Керосинъ въ лампѣ густѣетъ.'],
  moroz: ['Морозецъ, {N} — тулупъ да валенки на посту не лишніе.', 'На дворѣ морозъ, {N}, а въ аппаратной и печка не всѣхъ греетъ.'],
  prohl: ['Прохладно нынчѣ, {N} — пальто застегните поплотнѣе.', 'Прохладца, {N}: до вѣсны еще далеко, а морозы уже шуршатъ.'],
  teplo: ['Тепло нынчѣ, {N} — самое время прогуляться до Оби.', 'Тепло, {N}: аппаратная дышитъ вольготнѣе.'],
  znoy: ['Знойно, {N}: ламповый накалъ и тотъ жарится.', 'Жарко, {N} — въ тени рѣки бы посидѣть.'],
  stars: ['Небо чисто, {N} — звезды сыплются, какъ серебро на черное сукно.', 'Ясно, {N}: смотрите на звезды? Сіяютъ надъ Обью славно.']
};
function zaharEpilog() {
  if (!window.ZAHAR_EPILOG) return '';
  try { if (((window.__zaharTurn59e || 0) - Number(window.__zaharWxDecoTurn118 || -999)) < 5) return ''; } catch (eEp119) { return ''; }
  try {
    if ((mem.turns || 0) - (mem.epilAt || 0) < 10) return '';
    var sky = null;
    try { sky = (typeof window.ZAHAR_SKY_INFO === 'function') ? window.ZAHAR_SKY_INFO() : null; } catch (eSky) {}
    if (!sky || typeof sky.temp !== 'number') return '';
    var tp = sky.temp, pool = null;
    if (tp <= -20) pool = _EP100.stuzha;
    else if (tp <= -5) pool = _EP100.moroz;
    else if (tp <= 5) pool = _EP100.prohl;
    else if (tp <= 18) pool = _EP100.teplo;
    else pool = _EP100.znoy;
    if (typeof sky.cloud === 'number' && sky.cloud < 60 && Math.random() < 0.4) pool = _EP100.stars;
    mem.epilAt = mem.turns || 0;
    saveMem();
    try { window.__zaharWxDecoTurn118 = window.__zaharTurn59e || 0; } catch (eEp119m) {}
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
  try { if (window.__zaharTail11) return r; if (typeof r === 'string' && /\?\s*$/.test(r)) return r; } catch (eL119a) {}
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

/* ============ №118 Блок 1: надстройки Диспетчера (аварійный байпас по правилу №3 — тело не тронуто) ============ */
window.zaharDryCut118 = function (q, candidates, indices) {
  try {
    var _dry = /внѣ моей компетенціи|сіе слово не встрѣчалось/i;
    var _live = (indices || []).filter(function (i) { return !_dry.test(String(candidates[i] || '')); });
    if (_live.length) return _live;
    var _rej = (candidates || []).map(function (c, i) { return /NOT_FOUND_PERSONA_190/.test(String(c)) ? i : -1; }).filter(function (i) { return i >= 0; });
    return _rej.slice(0, 1);
  } catch (eD118) { return indices || []; }
};
(function () {
  try {
    if (typeof window.zaharEmbedRank === 'function' && !window.zaharEmbedRank.__zaharRank118) {
      var _baseRank = window.zaharEmbedRank;
      var _wrapped = function (q, candidates, probe) {
        return Promise.resolve(_baseRank.call(this, q, candidates)).then(function (idx) {
          return window.zaharDryCut118(q, candidates, idx);
        });
      };
      try { Object.defineProperty(_wrapped, '__zaharRank118', { value: true }); } catch (eR2) { _wrapped.__zaharRank118 = true; }
      window.zaharEmbedRank = _wrapped;
    }
  } catch (eR118) {}
})();
/* === №119 Ходъ 2 Блокъ 1: конвейеръ Лампъ — 8 линій (ножки 2–9), 17 реле-файловъ,
   аудитъ въ Лампѣ-1, лесенка отбраковки (Вариантъ Б: запасные реле; Вариантъ А: честный отказъ).
   Форматъ консоли:
   [ЛАМПА-1: маршруты съ %] → [РЕЛЕ: имена файловъ] → [ЛАМПА-2: оценка % | обходной проводъ=да/нѣтъ] →
   [АУДИТ ЛАМПЫ-1: победительъ (conf%)] → [ЛАМПА-2: победительъ |неладъ|] → на ленту >: === */
/* === №119 Ходъ 2 Блокъ 1: конвейеръ Лампъ — 8 линій (ножки 2–9), 17 реле-файловъ,
   аудитъ въ Лампѣ-1, лесенка отбраковки (Вариантъ Б: повторный обходъ запасныхъ реле; Вариантъ А: честный отказъ).
   Форматъ консоли:
   [ЛАМПА-1: маршруты съ %] → [РЕЛЕ: имена файловъ] → [ЛАМПА-2: оценка % | обходной проводъ=да/нѣтъ] →
   [АУДИТ ЛАМПЫ-1: победительъ (conf%)] → [ЛАМПА-2: победительъ |неладъ|] → на ленту >: === */
/* №126 Блокъ 2: канонъ платы — ШИНА 1 и ШИНА 10 — обводки аудита/выпуска, въ карте ихъ нѣтъ (никакой шины 0) */
window.ZAHAR_BUSMAP126 = {
  2: ['stars','words','fem','tail','tape','audit','note','orth','tales'],
  3: ['dict','brain'],
  4: ['profile','phrases'],
  5: ['shelves','custom'],
  6: ['sky','lex'],
  7: ['river','memory'],
  8: ['chat','conflicts'],
  9: ['fix','klev']
};
/* №126 Блокъ 2: привязка маршрутовъ к шинамъ платы */
window.ZAHAR_RPIN119 = {
  weather: [2, 8, 9], weather_eval: [2, 6, 8, 9],
  klev: [2, 8, 9], fishing_invite: [2, 8, 9],
  sky: [2, 6], stars: [2, 6], river: [2, 7],
  enc: [2, 3, 5, 6], profile: [2, 4],
  custom: [2, 5, 7, 8], traktir: [2, 5, 7, 8], gun: [2, 5, 7, 8], tikhon: [2, 5, 7, 8],
  name: [2, 4, 8], greeting: [2, 4, 8], chat: [2, 4, 8], news: [2, 4, 8], diag: [2, 4, 8], tea: [2, 4, 8],
  opinion: [2, 4, 8], refusal: [2, 4, 8],
  topic140: [2, 4, 5, 8, 9], /* №142: темы №140 — шины 4, 5, 8, 9 съ дежурной 2 */
  'неизвѣстно': [2, 3, 4, 5, 6, 7, 8, 9] /* №126: вееръ по всѣмъ рабочимъ шинамъ */
};
window.zaharRoutePins119 = function (route) {
  try {
    var r = (window.ZAHAR_RPIN119 || {})[String(route || '')];
    if (r && r.length) return r.slice();
    return (window.ZAHAR_RPIN119 || {})['неизвѣстно'].slice();
  } catch (eR119) { return [2, 3, 4, 5, 6, 7, 8, 9]; }
};
window.zaharPinsRelays119 = function (pins) {
  try {
    var _out119 = [], _m119 = {}, _bm126p = window.ZAHAR_BUSMAP126 || {};
    var _list119 = (pins || []);
    for (var _i119 = 0; _i119 < _list119.length; _i119++) {
      var _arr119 = _bm126p[_list119[_i119]] || [];
      for (var _j119 = 0; _j119 < _arr119.length; _j119++) {
        if (!_m119[_arr119[_j119]]) { _m119[_arr119[_j119]] = true; _out119.push(_arr119[_j119]); }
      }
    }
    return _out119;
  } catch (ePr119) { return []; }
};
/* №198-блок1: ножки реле по реестру — имя файла → ножки (штампъ больше не кладетъ себя въ ножки) */
window.zaharPinsForRelay119 = function (relay) { /* №126 Блокъ 2: имя файла → шины платы */
  try {
    var _r119f = String(relay || ''); if (!_r119f) return [];
    var _bm126f = window.ZAHAR_BUSMAP126 || {}, _out119f = [];
    for (var _bn126f in _bm126f) {
      if (!Object.prototype.hasOwnProperty.call(_bm126f, _bn126f)) continue;
      if (_bm126f[_bn126f].indexOf(_r119f) >= 0) { var _nb126f = parseInt(_bn126f, 10); if (_out119f.indexOf(_nb126f) < 0) _out119f.push(_nb126f); }
    }
    return _out119f;
  } catch (ePf119) { return []; }
};
/* лексическій щупъ маршрута: сколько ключевыхъ словъ депеши ведутъ къ реле */
window.zaharLampLexConf119 = function (s, route) {
  try {
    var _KEY119 = {
      weather: ['погод','мороз','тепл','холод','ветер','дожд','снег','температур','давлен','влажн','улец','осадк','облач','туч','гололед','метел','пург'],
      weather_eval: ['улец'],
      klev: ['клев','клюет','рыбач','удоч','рыбалк','оби','чебак','сорога','щук','налим','окун','карас','лещ','судак','ерш','пескар','нельм','хариус','таймен','стерляд','осетр'],
      fishing_invite: ['пошли','пойдем','сходим','рыбалк','оби','удоч'],
      gun: ['ружь','рьж','охот','дробь','двустволк'],
      diag: ['проверка'], /* №122в-3: якорь діагностики */
      tea: ['чай','самовар'], /* №122в-3: чай — своя нить, не трактиръ */
      tikhon: ['тихон','семен'],
      traktir: ['трактир','пельмен'],
      enc: ['что такое','что за','растолкуй','объясни','словарь','недел','числ','дат','врем','час','лун','звезд','праздник','календар'],
      news: ['новост','вест','слышно'],
      opinion: ['как думаешь','по-твоему','мне кажется'],
      profile: ['как меня зовут','мое имя','тетрадь','приходил','родител','отец','батюшк','мать','матушк','возраст','лет','живу'],
      refusal: []
    };
    var _kl119 = _KEY119[route] || [];
    var _c119 = 0, _bonus119 = 0;
    for (var _k119 = 0; _k119 < _kl119.length; _k119++) {
      if (s.indexOf(_kl119[_k119]) >= 0) { _c119++; _bonus119 += 2 + Math.min(5, Math.floor(_kl119[_k119].length / 2)); }
    }
    return Math.min(80, 30 + _c119 * 10 + _bonus119); /* №119.2: +3..+7 за длину — живые цифры */
  } catch (eLc119) { return 0; }
};
/* №119.2: дежурная увѣренность «неизвѣстно» — плавная: длина депеши, знак вопроса, живая нить темы */
window.zaharUnknownConf119 = function (q) {
  try {
    var s = String(q || '');
    var base = 16 + Math.min(17, Math.floor(s.length / 6));
    if (/[?]/.test(s)) base += 2;
    if (window.__zaharTopicCtx102 && window.__zaharTopicCtx102.topic) base += 2;
    return Math.min(37, Math.max(16, base));
  } catch (eU119) { return 20; }
};
/* №119.2: живой аудитъ Лампы-1 — реальный балл качества ответа (30–56%): полнота + перекрытіе словъ */
window.zaharAuditConf119 = function (q, out) {
  try {
    var s = String(out || '');
    var len = s.length;
    var full = (len <= 40) ? 4 : (len >= 160 ? 16 : 4 + Math.round(12 * (len - 40) / 120));
    var wq = {}, _hit119 = 0;
    String(q || '').toLowerCase().replace(/ё/g, 'е').replace(/[ъь]/g, '').split(/[^а-яёa-z]+/).forEach(function (w) {
      if (w.length >= 4) wq[w] = 1;
    });
    s.toLowerCase().replace(/ё/g, 'е').replace(/[ъь]/g, '').split(/[^а-яёa-z]+/).forEach(function (w) {
      if (w.length >= 4 && wq[w]) _hit119++;
    });
    /* №198-блок1: полъ снятъ — слабый ответъ показываетъ слабый баллъ (честная вилка 30–56) */
    return Math.min(56, Math.max(30, 30 + full + Math.min(16, _hit119 * 3)));
  } catch (eAu119) { return 40; }
};
/* синхронный щупъ Лампы-1: якорные интенты №118 прежде запасныхъ линій, топ-3 съ процентами */
window.zaharLampSyncProbe119 = function (q) {
  try {
    var _s119 = String(q || '').toLowerCase().replace(/ё/g, 'е').replace(/[ъь]/g, '');
    var _top119 = [];
    if (typeof window.zaharEmbedAnchors118 === 'function') {
      try {
        var _a119 = window.zaharEmbedAnchors118(_s119);
        if (_a119 && _a119.route) _top119.push({ route: _a119.route, conf: _a119.conf || 70 });
      } catch (eA119) {}
    }
    try {
      var _hits119 = [];
      var _routes119 = Object.keys(window.ZAHAR_RPIN119 || {});
      for (var _s2 = 0; _s2 < _routes119.length; _s2++) {
        var _c119 = window.zaharLampLexConf119(_s119, _routes119[_s2]);
        if (_c119 > 30) _hits119.push({ route: _routes119[_s2], conf: _c119 });
      }
      _hits119.sort(function (x, y) { return y.conf - x.conf; });
      for (var _h2 = 0; _h2 < _hits119.length && _top119.length < 3; _h2++) {
        if (_top119[0] && _top119[0].route === _hits119[_h2].route) continue;
        _top119.push(_hits119[_h2]);
      }
    } catch (eS119) {}
    if (_top119.length < 3 && !(_top119[0] && _top119[0].conf >= 80)) _top119.push({ route: 'неизвѣстно', conf: window.zaharUnknownConf119(q) }); /* №119.2: дежурка не дописывается при увѣренности ≥ 80 */
    /* №120.1: прогретая дорожка въ щупѣ */
    var _warm120p = null;
    try {
      _warm120p = window.zaharWarmTrack119(q);
      if (_warm120p) {
        window.__zaharWarm120 = _warm120p;
        if (_top119[0] && typeof _top119[0].conf === 'number' && (_top119[0].route === 'неизвѣстно' || _top119[0].conf < 45) && !(typeof window.__zaharStamp121 === 'string' && window.__zaharStamp121)) { /* №198-блок1: подъемъ только при дежуркѣ наверху или низкомъ баллѣ и безъ сработавшего штампа */
          var _widx120 = -1;
          for (var _wi120 = 0; _wi120 < _top119.length; _wi120++) { if (_top119[_wi120].route === _warm120p.route) { _widx120 = _wi120; break; } }
          if (_widx120 > 0) { var _wrow120 = _top119[_widx120]; _top119.splice(_widx120, 1); _top119.unshift(_wrow120); }
          else if (_widx120 < 0) { _top119.unshift({ route: _warm120p.route, conf: (typeof window.zaharUnknownConf119 === 'function' ? window.zaharUnknownConf119(q) : 25) + 5, warm: true }); } /* дорожка поверхъ дежурки */
        }
      }
    } catch (eWTp120) { _warm120p = null; }
    return { top: _top119, warm: _warm120p };
  } catch (eSp119) { return { top: [{ route: 'неизвѣстно', conf: window.zaharUnknownConf119(q) }] }; }
};
/* провалъ Лампы-2: пустота, отказная плашка или неизвѣстно съ низкимъ довѣріемъ */
/* №120: единый реестръ отказниковъ — одинъ цензоръ на весь конвейеръ */
window.ZAHAR_REFUSAL_RE = new RegExp('внѣ моей компетенціи|сіе слово не встрѣчалось|аппаратъ молчитъ|провода къ метеостаніи молчатъ|ключъ слабо стучитъ|помехи на линіи|просадка на линіи|не въ моей части сіе дѣло|не проходило черезъ нашъ телеграфъ|впервые слышу на нашей линіи|о томъ не свѣдомъ|тутъ я не советчикъ|половину слова съѣлъ|не разслышалъ слова|о семъ не освѣдомленъ|не для праздныхъ бесѣдъ|лексиконъ не попало|не значится|не встрѣчалось', 'i');
/* №122б-3: динамическій генераторъ реестра отказниковъ — базовый регексъ + автодостройка головами репликъ пуловъ отказа */
window.zaharRefusalRebuild122b = function () {
  try {
    var _seeds122 = (window.ZAHAR_REFUSAL_RE && window.ZAHAR_REFUSAL_RE.source) ? window.ZAHAR_REFUSAL_RE.source.split('|') : [];
    var _P122 = window.ZAHAR_PHRASES || {};
    var _pools122 = [_P122.notFound, _P122.notFoundGarble, _P122.notFoundLex, _P122.notFoundIdle, _P122.NOT_FOUND_PERSONA_190];
    for (var _pi122 = 0; _pi122 < _pools122.length; _pi122++) {
      var _arr122 = _pools122[_pi122];
      if (!Array.isArray(_arr122)) continue;
      for (var _aj122 = 0; _aj122 < _arr122.length; _aj122++) {
        var _rep122 = String(_arr122[_aj122] || '').replace(/\{[^}]*\}/g, ' ').replace(/\s+/g, ' ').trim();
        if (_rep122.length < 22) continue;
        var _head122 = _rep122.slice(0, 22);
        var _cut122 = _head122.lastIndexOf(' ');
        if (_cut122 >= 12) _head122 = _head122.slice(0, _cut122).trim(); /* обрывъ по границѣ слова */
        if (_head122.length < 12) continue;
        var _esc122 = _head122.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        var _dup122 = false;
        for (var _sj122 = 0; _sj122 < _seeds122.length; _sj122++) { if (_seeds122[_sj122].toLowerCase() === _esc122.toLowerCase()) { _dup122 = true; break; } }
        if (!_dup122) _seeds122.push(_esc122);
      }
    }
    if (_seeds122.length) window.ZAHAR_REFUSAL_RE = new RegExp(_seeds122.join('|'), 'i');
  } catch (eRFB122) {}
};
window.zaharRefusalRebuild122b(); /* №122б-3: первая пересборка при инициализации */
window.ZAHAR_TOKEN_RE = /\{(?:N|A|T|KP|RHYTHM|PACE|PORTRAIT)\}/;
window.zaharLampFail119 = function (out) {
  try {
    var _o119 = String(out == null ? '' : out);
    if (!_o119.trim()) return true;
    if (/въ\s+святцахъ|праздника\s+въ\s+календарѣ/i.test(_o119)) return false; /* №123: святцы и честный календарь браковке не подлежат */
    if (window.ZAHAR_TOKEN_RE && window.ZAHAR_TOKEN_RE.test(_o119)) return true; /* №120: нераскрытые шаблонные токены */
    if (_o119.length < 8 && _o119.indexOf('?') < 0) return true; /* №120: короткій обрубокъ безъ вопроса */
    if (window.ZAHAR_REFUSAL_RE && window.ZAHAR_REFUSAL_RE.test(_o119)) return true;
    return false;
  } catch (eF119) { return true; }
};
/* феминизация {N}/{A} — безъ чужого fill: отъ собственного имени не зависимъ */
window.zaharFemFill119 = function (t) {
  try {
    var _nm119 = (window.ZAHAR_USER_NAME || '').trim();
    var _ad119 = (window.ZAHAR_USER_GENDER === 'f') ? 'сударыня' : 'сударь';
    return String(t || '').replace(/\{N\}/g, _nm119 || _ad119).replace(/\{A\}/g, _ad119);
  } catch (eFf119) { return String(t || ''); }
};
/* Вариантъ А: честный отказъ въ образѣ — NOT_FOUND_PERSONA_190 → zaharMissRep132 → текстъ-стражъ */
window.zaharHonestRefusal119 = function (q) {
  try {
    var _P119 = window.ZAHAR_PHRASES;
    if (_P119 && _P119.NOT_FOUND_PERSONA_190 && _P119.NOT_FOUND_PERSONA_190.length) {
      var _pool119 = _P119.NOT_FOUND_PERSONA_190;
      /* №122б-3: единый указатель ротации отказов — __zaharNfpIdx (вмѣсто раздельныхъ 96/119) */
      var _ix119 = (typeof window.__zaharNfpIdx === 'number') ? window.__zaharNfpIdx : -1;
      window.__zaharNfpIdx = (_ix119 + 1) % _pool119.length;
      return window.zaharFemFill119(_pool119[window.__zaharNfpIdx]);
    }
    if (typeof window.zaharMissRep132 === 'function') {
      try {
        var _m119 = window.zaharMissRep132('lex');
        if (_m119) return window.zaharFemFill119(_m119);
      } catch (eM119) {}
    }
    return window.zaharFemFill119('Внѣ моей компетенціи, {A}: сіе слово до меня не доходило — извольте переспросить инымъ словомъ.');
  } catch (eH119) { return 'Внѣ моей компетенціи, сударь. Повторите депешу позже.'; }
};
/* №121: русскія названия маршрутовъ для ленточныхъ шапокъ */
window.Z121_ROUTE_NAMES121 = {
  klev: 'клѣвъ', river: 'рѣчная нить', weather: 'погода', weather_eval: 'приговоръ о погодѣ',
  weather_archive: 'погодный архивъ', gun: 'ружьё', news: 'новости', enc: 'словарь',
  tikhon: 'тихонъ', traktir: 'трактиръ', fishing_invite: 'вылазка на Обь',
  fishing_denial: 'отрицаніе рыбалки', klev_ask: 'справка о клѣвѣ', opinion: 'личное мнѣніе',
  greeting: 'приветствіе', city: 'городъ', wire: 'проводка', letters: 'письма', name: 'имя', /* №126: имя */
  brain: 'мозгъ', sky: 'высь', stars: 'звёзды', profile: 'тетрадь', memory: 'память',
  phrases: 'фразы', tales: 'байки', custom: 'особая статья', chat: 'болтовня',
  topic140: 'бытъ и вѣра', /* №145: лейблъ темы по чину */
  klev_ice_145: 'лѣдъ и клѣвъ', holiday_enc_145: 'праздники въ святцахъ', when_enc_145: '«когда» къ словарю', /* №145 */
  fix: 'приборы', lex: 'лексиконъ', words: 'словарь', garble: 'помехи', idle: 'тишина', diag: 'діагностика', tea: 'чай', 'неизвѣстно': 'неизвѣстно' /* №122-2: words — казенный словарь тоже */
};
window.zaharRouteName121 = function (r) {
  try { var k = String(r || ''); return window.Z121_ROUTE_NAMES121[k] || k; } catch (eRN121) { return String(r || ''); }
};
/* выводъ полной цѣпочки Лампъ + событие zahar:lamp съ pins/relays/audit/nelad для пасхалки */
/* №120.1: имя сработавшаго реле по маркерамъ ответа */
window.zaharRelayGuess119 = function (ans, relays) {
  try {
    var s = String(ans || '').toLowerCase().replace(/ѣ/g, 'е').replace(/ё/g, 'е');
    var list = relays || [];
    var _st121 = (typeof window.__zaharStamp121 === 'string' && window.__zaharStamp121) ? window.__zaharStamp121 : null;
    var _FILES122v = ['fix','chat','sky','klev','river','words','dict','shelves','conflicts','profile','memory','custom','phrases','stars','tales','brain','lex'];
    if (_st121 && _FILES122v.indexOf(_st121) >= 0) return _st121; /* №122в-3: штампъ — только реальные имена файловъ (маршруты enc/weather мимо) */
    var pick = function (prefs) { for (var i = 0; i < prefs.length; i++) { if (list.indexOf(prefs[i]) >= 0) return prefs[i]; } return prefs[0]; };
    if (/(?:погод|градус|давлен|влажн|мороз|улец)/.test(s)) return pick(['chat', 'fix']);
    if (/(?:рыб|клев|улов|оби|удоч)/.test(s)) return pick(['klev', 'river']);
    if (/(?:звезд|лун|созвезд|комет)/.test(s)) return pick(['sky', 'stars']);
    if (/(?:тетрад|журнал|запис)/.test(s)) return pick(['profile', 'memory']);
    return pick(['chat', 'brain']);
  } catch (eRG120) { return 'chat'; }
};
/* №120.1: прогретая дорожка одноходовика — активный контекстъ прошлого хода */
window.zaharWarmTrack119 = function (q) {
  try {
    var t = String(q || '').trim();
    var words = t.split(/\s+/).filter(Boolean);
    if (!t || words.length > 4) return null; /* №198-блок1: порогъ словъ — 4 */
    var s = t.toLowerCase().replace(/ѣ/g, 'е').replace(/ё/g, 'е');
    /* №123: хвосты — даты времени и рыбные приметы, «еще»-нити */
    /* №198-блок1: \b после кириллицы изъятъ — уточненія ловятся честно; «расскажи про X» дорожку не будитъ */
    var clar = /(?:^|[^а-яёіѣ])(?:а\s+)?(?:вчера|позавчера|сегодня|нынче|завтра|послезавтра)(?![а-яёіѣ])/.test(s) || /(?:рыбалк|оби|не\s+ходил|не\s+был)/.test(s) || /(?:^|\s)ещ[её]/i.test(s) || /^(?:а\s+)?(?:подробнее|еще\s+какие|а\s+какие|как\s+на\s+нег[оо]|как\s+на\s+не[её])(?![а-яёіѣ])/i.test(s) || (/(?:^|\s)(?:а\s+)?расскажи(?![а-яёіѣ])(?!\s+про(?:[^а-яёіѣ]|$))/i.test(s) && words.length <= 4);
    /* №123: согласие — дорожка только при живом вопросе Захара */
    var agree = /^(?:добро|давай|хорошо|ладно|согласен|будет|а\s+давай|а\s+добро|да|желаю)(?![а-яёіѣ])/i.test(s);
    var _turn125 = (window.__zaharTurn59e || 0);
    /* №125-блок2: вилка turn-first съ мс-фолбэкомъ — писатели безъ turn живутъ по мс */
    function _fresh125(obj, ms) {
      try {
        if (obj && obj.turn != null) return (_turn125 - Number(obj.turn)) <= 1;
        return !!(obj && obj.ts && (Date.now() - Number(obj.ts)) < ms);
      } catch (eF125) { return false; }
    }
    var pin = null, route = null, _pinFromCtx = false;
    /* №126: уточненіе имени по прогретой шинѣ — «а меня Максимъ» держитъ слушателя */
    var _ref126 = /^\s*(?:а\s+)?(?:меня(?:\s+зовут)?|имя)(?![а-яёіѣ])/i.test(s);
    /* №125-блок2: слушатель первенствует надъ контекстомъ — уточненіе держитъ нить прошлого хода */
    var _lis125 = window.__zaharListener125;
    /* №127 Блокъ 1: ножка слушателя — строго числовая 2–9, шина не «неизвѣстно»,
       стартёрные вопросы («что такое…», «кто такой…», «какой…») дорожку не будятъ */
    var _lisOK127 = _lis125 && typeof _lis125.pin === 'number' && _lis125.pin >= 2 && _lis125.pin <= 9 &&
      _lis125.route && String(_lis125.route) !== 'неизвѣстно' && (_turn125 - (Number(_lis125.turn) || 0)) <= 1 &&
      (clar || agree || words.length <= 2 || _ref126);
    var _badW127 = /что\s+так(?:ое|ова|имъ)?|что\s+это|кто\s+так(?:ой|ова|имъ)?|что\s+за|(?:^|[^а-я])как(?:ой|ая|ое|их|им)(?![а-я])/i.test(s);
    if (_lisOK127 && !_badW127) {
      return { pin: Number(_lis125.pin) || 0, route: String(_lis125.route) };
    }
    var ctx = window.__zaharTopicCtx102;
    if (ctx && _fresh125(ctx, 180000)) {
      if (ctx.topic === 'weather' || ctx.topic === 'hum' || ctx.topic === 'temp' || ctx.topic === 'pr') { pin = 2; route = 'weather'; }
      else if (ctx.topic === 'klev') { pin = 3; route = 'klev'; }
      else if (ctx.topic === 'news') { pin = 2; route = 'news'; }
      /* №123: охотничья ветка — ШИНА 9 («gun») */
      else if (ctx.topic === 'gun' || (window.__zaharLastAnimal59 && ((window.__zaharTurn59e || 0) - (window.__zaharLastAnimalTick59 || -999)) <= 1)) { pin = 9; route = 'gun'; }
      _pinFromCtx = true;
    }
    /* №198-блок1 эт.2: clar — живой гейт: нить прошлого хода дорожат только уточненія
       по бѣлому списку и короткіе (до двухъ словъ) реплики; отвѣтъ на живой вопросъ Захара
       и согласіе дорожку не теряютъ («Расскажи про росомаху» нить не будитъ) */
    if (pin && _pinFromCtx && !(clar || words.length <= 2 || agree)) {
      var _pqGate = window.__zaharPendingQ98;
      var _pqAliveGate = _pqGate && _fresh125(_pqGate, 300000) && _pqGate.qType;
      if (!_pqAliveGate) { pin = null; route = null; } /* нить мертва — реплика идетъ по-свежему */
    }
    if (!pin) {
      var pq = window.__zaharPendingQ98;
      if (pq && _fresh125(pq, 300000) && pq.qType) {
        if (/(?:wx|weather|погод)/.test(String(pq.qType))) { pin = 2; route = 'weather'; }
        else if (/(?:klev|рыб|gear)/.test(String(pq.qType))) { pin = 3; route = 'klev'; }
        else if (/(?:gun|охот|звер)/.test(String(pq.qType))) { pin = 9; route = 'gun'; }
      }
    }
    /* №123: согласие безъ живого вопроса — дорожки нетъ */
    if (!pin && agree) {
      var pq2 = window.__zaharPendingQ98;
      if (pq2 && _fresh125(pq2, 300000) && pq2.qType) {
        if (/(?:wx|weather|погод)/.test(String(pq2.qType))) { pin = 2; route = 'weather'; }
        else if (/(?:klev|рыб|gear)/.test(String(pq2.qType))) { pin = 3; route = 'klev'; }
        else if (/(?:gun|охот|звер)/.test(String(pq2.qType))) { pin = 9; route = 'gun'; }
      }
      if (!pin) return null;
    }
    if (!pin) return null;
    return { pin: pin, route: route };
  } catch (eWT120) { return null; }
};
window.zaharLampEmit118 = function (o) {
  try {
    o = o || {};
    var _top119 = (o.top || []).slice();
    var _aud119 = o.audit || {}; /* №120.1: аудитъ читается первымъ — честные проценты */
    var _q120 = (typeof _aud119.quality === 'number') ? _aud119.quality : (typeof o.lamp2 === 'number' ? o.lamp2 : 0);
    var _relName120 = window.zaharRelayGuess119(o.answer, o.relays); /* №120.1: имя сработавшаго реле — файлъ */
    var _warm120 = o.warm || null; /* №120.1: прогретая дорожка */
    var _route119 = _aud119.winner || (_top119[0] && _top119[0].route) || 'неизвѣстно';
    var _conf119 = (typeof _aud119.conf === 'number') ? _aud119.conf : ((_top119[0] && _top119[0].conf) || 0);
    var _pins126 = (o.pins && o.pins.length) ? o.pins.slice() : window.zaharRoutePins119(_route119); /* №126: открытые шины */
    var _audFile119 = (function () { try { var _rf119 = window.zaharPinsRelays119(window.zaharRoutePins119(_aud119.winner || '')); return _rf119[0] || String(_aud119.winner || '—'); } catch (eAf119) { return String(_aud119.winner || '—'); } })(); /* №198-блок1: имя файла, не русское название маршрута */
    var _outFile126 = _relName120 || _audFile119 || '—'; /* №126: файлъ, выдавшій ответъ */
    var _bus126 = null; /* №126: шина файла-реле */
    try {
      var _bm126 = window.ZAHAR_BUSMAP126 || {};
      if (_outFile126 && _outFile126 !== '—') { for (var _bk126 in _bm126) { if (Object.prototype.hasOwnProperty.call(_bm126, _bk126) && _bm126[_bk126].indexOf(_outFile126) >= 0) { _bus126 = parseInt(_bk126, 10); break; } } }
      if (_bus126 === null && _pins126.length) _bus126 = _pins126[0];
    } catch (eB126) {}
    /* №126 Блокъ 1: узлы Шины 2 — лента, хвостъ, аудитъ */
    try {
      if (typeof window.__zaharBus2Mark126 === 'function') {
        window.__zaharBus2Mark126('tape');
        if (window.__zaharTail11 === true) window.__zaharBus2Mark126('tail');
        if (!o.bypass) window.__zaharBus2Mark126('audit');
      }
    } catch (eM126) {}
    var _nodes126 = ((window.__zaharBus2Nodes126 || []).slice()).join(', ') || 'нѣтъ';
    /* №126: Одноходовый Слушатель — взведёнъ на этомъ ходѣ? */
    var _lis126 = null;
    try {
      var _lt126 = window.__zaharListener125;
      if (_lt126 && typeof _lt126.pin === 'number' && _lt126.pin >= 2 && _lt126.pin <= 9 && _lt126.turn126 != null && Number(_lt126.turn126) === Number(window.__zaharTurn103Count || -1) && _lt126.route && _lt126.route !== 'неизвѣстно') _lis126 = _lt126; /* №129: маршрут живой и опрѣдѣленный — утечка «прогрета ШИНА» на «неизвѣстно» закрыта */
    } catch (eL126) {}
    var _warmPin126 = (_warm120 && _warm120.pin) ? _warm120.pin : (_lis126 ? _lis126.pin : null);
    var _outStr119 = String(o.answer || '');
    var _busTxt126 = (_bus126 != null ? String(_bus126) : '—');
    var _s126 = '';
    if (o.nelad) {
      /* №126 Блокъ 2: честный отказъ */
      _s126 = '[ЛАМПА-1: ' + window.zaharRouteName121(_route119) + ' (' + Math.round(_conf119) + '%)] → [ШИНЫ: ' + (_pins126.join(', ') || '—') + '] → [ЛАМПА-2: отказъ от ' + _outFile126 + ' (ШИНА ' + _busTxt126 + ') + узлы ШИНЫ 2 (' + _nodes126 + ') | обходной проводъ=нѣтъ] → [АУДИТ (ШИНА 10→1): вход ' + Math.round(_conf119) + '% → реле ' + _outFile126 + ' (покрытие 0%) |неладъ|] → [ВЫПУСК (ШИНА 10→1): ' + window.zaharRouteName121(_route119) + ' |неладъ|] → на ленту >:';
    } else if (o.bypass) {
      /* №126 Блокъ 2: прямой проходъ по прогретой шинѣ */
      var _l1b126 = window.zaharRouteName121(_route119) + ' (' + Math.round(_conf119) + '%)';
      if (_warmPin126 != null) _l1b126 += ' | прогрета ШИНА ' + _warmPin126;
      _s126 = '[ЛАМПА-1: ' + _l1b126 + '] → [ШИНЫ: ' + (_pins126.join(', ') || '—') + '] → [ЛАМПА-2: ответ от ' + _outFile126 + ' (ШИНА ' + _busTxt126 + ') + узлы ШИНЫ 2 (' + _nodes126 + ') | обходной проводъ=да (ШИНА 10→1): ' + window.zaharRouteName121(_route119) + '] → на ленту >:';
    } else {
      /* №126 Блокъ 2: штатный ходъ */
      var _warmPart126 = _lis126 ? (' | прогрета ШИНА ' + _lis126.pin + ' (' + window.zaharRouteName121(_lis126.route || '—') + ')') : '';
      _s126 = '[ЛАМПА-1: ' + window.zaharRouteName121(_route119) + ' (' + Math.round(_conf119) + '%)] → [ШИНЫ: ' + (_pins126.join(', ') || '—') + '] → [ЛАМПА-2: ответ от ' + _outFile126 + ' (ШИНА ' + _busTxt126 + ') + узлы ШИНЫ 2 (' + _nodes126 + ')' + _warmPart126 + ' | обходной проводъ=нѣтъ] → [АУДИТ (ШИНА 10→1): вход ' + Math.round(_conf119) + '% → реле ' + _outFile126 + ' (покрытие ' + Math.round(_q120) + '%)] → [ВЫПУСК (ШИНА 10→1): ' + window.zaharRouteName121(_route119) + '] → на ленту >:';
    }
    console.info(_s126);
    window.dispatchEvent(new CustomEvent('zahar:lamp', {
      detail: {
        inputText: String(o.q || ''),
        lamp1: { top: _top119, route: _route119, conf: _conf119 },
        openedPins: _pins126.slice(),
        winnerRelay: { name: _relName120 || null, pin: _bus126 },
        bus2Nodes: (window.__zaharBus2Nodes126 || []).slice(),
        warmPin: _warmPin126,
        bypass: !!o.bypass,
        audit: { inputConf: _conf119, coverage: (o.nelad ? 0 : Math.round(_q120)), nelad: !!o.nelad },
        outputText: _outStr119.slice(0, 200),
        ts: Date.now()
      }
    }));
  } catch (eE118) {}
};
/* конвейеръ Лампъ на ходѣ: ЛАМПА-1 → РЕЛЕ → ЛАМПА-2 → АУДИТ → отборъ/подмена */
window.zaharLampProcess119 = function (q, ans) {
  try {
    var _out119 = (typeof ans === 'string') ? ans : (ans && ans.text ? ans.text : '');
    /* №127 Блокъ 1: кэшъ ранжировщика не того вопроса — въ отбой
       (старый отвѣтъ, напримѣръ про куреніе, не подставится въ слѣдующій ходъ) */
    try {
      var _cc127 = window.__zaharCandidates119;
      if (_cc127 && String(_cc127.q || '') !== String(q || '')) { try { delete window.__zaharCandidates119; } catch (eCC1) { window.__zaharCandidates119 = null; } }
    } catch (eCC2) {}
    /* №125-блок2: прямой трактъ — уточненіе на прогретой дорожкѣ возвращаетъ отвѣтъ мимо повторного конвейера */
    try {
      var _wPT125 = window.zaharWarmTrack119(q);
      var _sPT125 = String(q || '').toLowerCase().replace(/ѣ/g, 'е').replace(/ё/g, 'е').replace(/[ъь]/g, '');
      var _clarPT125 = /(?:^|[^а-яеіѣ])(?:а\s+)?(?:вчера|позавчера|сегодня|нынче|завтра|послезавтра)(?![а-яеіѣ])/.test(_sPT125) ||
        /(?:^|\s)(?:через\s+\S+\s+дн|какая\s+дата|какое\s+число)/.test(_sPT125) ||
        /^(?:а\s+)?(?:подробнее|ещ[её]|а\s+какие|как\s+на\s+нег[оо]|как\s+на\s+не[её])(?![а-яеіѣ])/.test(_sPT125) ||
        /^(?:да|добро|давай|хорошо|ладно|буде)(?![а-яеіѣ])/.test(_sPT125) ||
        /^\s*(?:а\s+)?(?:меня(?:\s+зовут)?|имя)(?![а-яеіѣ])/.test(_sPT125); /* №126: уточненіе имени по прогретой шинѣ */
      /* №127 Блокъ 1: прямой трактъ — только при сработавшемъ слушателѣ (ножка 2–9, не «неизвѣстно») */
      var _lisPT127 = false;
      try {
        var _lPT127 = window.__zaharListener125;
        if (_lPT127 && typeof _lPT127.pin === 'number' && _lPT127.pin >= 2 && _lPT127.pin <= 9 &&
            _lPT127.route && String(_lPT127.route) !== 'неизвѣстно' &&
            ((window.__zaharTurn59e || 0) - (Number(_lPT127.turn) || 0)) <= 1) _lisPT127 = true;
      } catch (eLPT127) {}
      var _badPT127 = /что\s+так(?:ое|ова|имъ)?|что\s+это|кто\s+так(?:ой|ова|имъ)?|что\s+за|(?:^|[^а-я])как(?:ой|ая|ое|их|им)(?![а-я])/i.test(_sPT125);
      if (_wPT125 && _lisPT127 && _clarPT125 && !_badPT127 && _out119 && !window.zaharLampFail119(_out119)) {
        var _pinsPT125 = window.zaharRoutePins119(_wPT125.route);
        var _relPTList125 = window.zaharPinsRelays119(_pinsPT125) || [];
        var _relPT125 = _relPTList125.join(', ') || '—';
        var _qPT125 = Math.round(window.zaharAuditConf119(q, _out119));
        /* №126 Блокъ 2: прямой проходъ по прогретой шинѣ — канонъ консоли */
        var _outPT126 = zaharRelayGuess119(_out119, _relPTList125) || _relPTList125[0] || '—';
        var _busPT126 = null;
        try {
          var _bmPT126 = window.ZAHAR_BUSMAP126 || {};
          if (_outPT126 && _outPT126 !== '—') { for (var _bkPT126 in _bmPT126) { if (Object.prototype.hasOwnProperty.call(_bmPT126, _bkPT126) && _bmPT126[_bkPT126].indexOf(_outPT126) >= 0) { _busPT126 = parseInt(_bkPT126, 10); break; } } }
          if (_busPT126 === null && _pinsPT125.length) _busPT126 = _pinsPT125[0];
        } catch (eBPT126) {}
        try { if (typeof window.__zaharBus2Mark126 === 'function') { window.__zaharBus2Mark126('tape'); if (window.__zaharTail11 === true) window.__zaharBus2Mark126('tail'); } } catch (eMPT126) {} /* №126: узлы Шины 2 */
        var _nodesPT126 = ((window.__zaharBus2Nodes126 || []).slice()).join(', ') || 'нѣтъ';
        console.info('[ЛАМПА-1: ' + window.zaharRouteName121(_wPT125.route) + ' (' + _qPT125 + '%) | прогрета ШИНА ' + (_wPT125.pin || 0) + '] → [ШИНЫ: ' + (_pinsPT125.join(', ') || '—') + '] → [ЛАМПА-2: ответ от ' + _outPT126 + ' (ШИНА ' + (_busPT126 != null ? _busPT126 : '—') + ') + узлы ШИНЫ 2 (' + _nodesPT126 + ') | обходной проводъ=да (ШИНА 10→1): ' + window.zaharRouteName121(_wPT125.route) + '] → на ленту >:');
        try { window.__zaharWarm120 = _wPT125; } catch (eWPT125) {}
        try { if (window.__zaharListener125) window.__zaharListener125.turn = (window.__zaharTurn59e || 0); } catch (eLPT125) {} /* №125-блок2: перезарядка на текущій ходъ */
        return ans; /* №125-блок2: отвѣтъ мимо повторного конвейера */
      }
    } catch (ePT125) {}
    var _pr119 = window.zaharLampSyncProbe119(q) || { top: [{ route: 'неизвѣстно', conf: window.zaharUnknownConf119(q) }] };
    var _warm120 = (_pr119 && _pr119.warm) || null; /* №120.1: дорожка изъ щупа */
    var _win119 = _pr119.top[0] || { route: 'неизвѣстно', conf: window.zaharUnknownConf119(q) };
    var _pins119 = window.zaharRoutePins119(_win119.route);
    var _rel119 = window.zaharPinsRelays119(_pins119);
    var _fail119 = window.zaharLampFail119(_out119); /* №119.1: браковка по входной оценкѣ изъята — конвейеръ судитъ только финальный ответъ */
    if (!_fail119) {
      /* №122-2c: честный победитель — штампъ реле или прогретая дорожка прежде дежурки «неизвѣстно» */
      var _st122 = (typeof window.__zaharStamp121 === 'string' && window.__zaharStamp121) ? window.__zaharStamp121 : null;
      var _winner119 = _win119.route, _wconf119 = _win119.conf || 0;
      if (_win119.route === 'неизвѣстно' && (_st122 || _warm120)) {
        if (_st122) { _winner119 = _st122; _pins119 = window.zaharPinsForRelay119(_st122); _rel119 = window.zaharPinsRelays119(_pins119); if (_rel119.indexOf(_st122) < 0) _rel119.push(_st122); } /* сработало реле — ножки по реестру */
        else { _winner119 = _warm120.route; _pins119 = window.zaharRoutePins119(_warm120.route); _rel119 = window.zaharPinsRelays119(_pins119); } /* сигналъ только по дорожке */
        _wconf119 = Math.max(_win119.conf || 0, window.zaharAuditConf119(q, _out119));
      }
      try { window.__zaharLastLampCtx123 = { q: String(q || ''), out: _out119, route: _winner119, ts: Date.now(), kind: 'success' }; } catch (eLc123) {} /* №123: контекстъ Лампы */
      window.zaharLampEmit118({
        top: _pr119.top, relays: _rel119, pins: _pins119,
        lamp2: _win119.conf || 0, bypass: false,
        audit: { winner: _winner119, conf: _wconf119, quality: Math.max(_wconf119, window.zaharAuditConf119(q, _out119)), forced: false }, /* №122-2c: реальный маршрут на аудите */
        answer: _out119, warm: _warm120, nelad: false, q: q
      });
      return ans; /* успешный ответъ — накопитель молчитъ при неизвѣстно-успѣхѣ */
    }
    /* Вариантъ Б: повторный обходъ запасныхъ реле — всѣ 12 маршрутовъ, conf ≥ 45 */
    var _s119b = String(q || '').toLowerCase().replace(/ё/g, 'е').replace(/[ъь]/g, '');
    var _spares119 = [];
    try {
      var _keys119 = Object.keys(window.ZAHAR_RPIN119 || {});
      for (var _s2 = 0; _s2 < _keys119.length; _s2++) {
        var _rt119 = _keys119[_s2];
        if (_rt119 === _win119.route) continue;
        var _c119 = window.zaharLampLexConf119(_s119b, _rt119);
        if (_c119 >= 45) _spares119.push({ route: _rt119, conf: _c119 });
      }
      _spares119.sort(function (x, y) { return y.conf - x.conf; });
    } catch (eB119) {}
    /* №120: живой кандидатъ изъ ранжировщика (моложе 5 сек., тот же вопросъ) */
    var _candSub120 = null;
    try {
      var _cstore119 = window.__zaharCandidates119;
      if (_cstore119 && _cstore119.live && _cstore119.live.length &&
          String(_cstore119.q || '') === String(q || '') && (Date.now() - Number(_cstore119.ts || 0)) < 5000) {
        _candSub120 = String(_cstore119.live[0] || '');
      }
    } catch (eCs120) {}
    if (_candSub120) { /* №122в-3: живой кандидатъ от ранга — подмена и при молчуне щупа (оба условія не требуются) */
      var _sp119 = (_spares119.length ? _spares119[0] : null);
      if (_sp119) {
        _pins119 = window.zaharRoutePins119(_sp119.route);
        _rel119 = window.zaharPinsRelays119(_pins119);
        /* №122-2d: запасные дорожки открывались — честно перечислить все опрошенные реле */
        var _relAll122 = {}, _relList122 = _rel119.slice();
        for (var _ri122 = 0; _ri122 < _rel119.length; _ri122++) _relAll122[_rel119[_ri122]] = true; /* №122б-1h: реле побѣдителя въ реестре — дублей нѣтъ */
        for (var _sp2 = 0; _sp2 < _spares119.length; _sp2++) {
          var _relx122 = window.zaharPinsRelays119(window.zaharRoutePins119(_spares119[_sp2].route));
          for (var _sp3 = 0; _sp3 < _relx122.length; _sp3++) { if (!_relAll122[_relx122[_sp3]]) { _relAll122[_relx122[_sp3]] = true; _relList122.push(_relx122[_sp3]); } }
        }
        _rel119 = _relList122;
      } else {
        _pins119 = []; _rel119 = []; /* №122в-3: щупъ молчалъ — реле по кандидату не перечисляемъ */
      }
      _out119 = window.zaharFemFill119(_candSub120); /* №122б-3d: подмена — феминизированная */
      try { window.__zaharBypass122 = { q: String(q || ''), ts: Date.now(), route: _sp119 ? _sp119.route : 'неизвѣстно', out: _out119 }; } catch (eBp122) {} /* №122б-3d: маркеръ байпаса для накопителя */
      try { window.__zaharLastLampCtx123 = { q: String(q || ''), out: _out119, route: (_sp119 ? _sp119.route : 'неизвѣстно'), ts: Date.now(), kind: 'bypass' }; } catch (eLc123b) {} /* №123: контекстъ Лампы */
      window.zaharLampEmit118({
        top: _pr119.top, relays: _rel119, pins: _pins119,
        lamp2: _sp119 ? (_sp119.conf || 0) : window.zaharAuditConf119(q, _out119), bypass: true,
        audit: { winner: _sp119 ? _sp119.route : 'неизвѣстно', conf: _sp119 ? (_sp119.conf || 0) : window.zaharAuditConf119(q, _out119), forced: false, quality: Math.max(_sp119 ? (_sp119.conf || 0) : 0, window.zaharAuditConf119(q, _out119)) },
        answer: _out119, warm: _warm120, nelad: false, q: q
      });
      return _out119; /* живой кандидатъ выданъ — накопитель молчитъ */
    }
    /* Вариантъ А: всѣ отбракованы — честный отказъ съ |неладъ| */
    var _rep119 = window.zaharHonestRefusal119(q);
    try { window.__zaharLastLampCtx123 = { q: String(q || ''), out: _rep119, route: _win119.route, ts: Date.now(), kind: 'nelad' }; } catch (eLc123c) {} /* №123: контекстъ Лампы */
    window.zaharLampEmit118({
      top: _pr119.top, relays: _rel119, pins: _pins119,
      lamp2: 0, bypass: false,
      audit: { winner: _win119.route, conf: _win119.conf || 0, forced: _spares119.length > 0, quality: undefined }, /* №120: принуждено — реле обходили, живого кандидата нѣтъ */
      answer: _rep119, warm: _warm120, nelad: true, q: q
    });
    return _rep119; /* №120: пушъ изъятъ — накопитель зоветъ Turn._done119 по сырому ответу, дубля нѣтъ */
  } catch (ePr119x) { try { return window.zaharHonestRefusal119(q); } catch (ePr122x) { return String(ans || ''); } } /* №122б-3c: събой конвейера — честный отказъ */
};
window.zaharDigestKind118 = function (q, out, probe) {
  try {
    var _q = String(q || ''), _o = String(out || '');
    var _p = probe || window.__zaharLamp1Probe118 || {};
    var _route = _p.route || 'неизвѣстно';
    var _conf = typeof _p.confidence === 'number' ? _p.confidence : 0;
    var _words = _q.trim().split(/\s+/).length;
    var _ctx = !!(window.__zaharTopicCtx102 && window.__zaharTopicCtx102.topic);
    if (_route !== 'неизвѣстно' && /на эту рыбу|половину слова|сведеній за/.test(_o)) return 'ЗНАЛ_НО_СПОТКНУЛСЯ'; /* №119.1: прежде отказа, чтобы не глотался */
    var _dry = (typeof window.zaharLampFail119 === 'function')
      ? (window.zaharLampFail119(_o) === true)
      : /внѣ моей компетенціи|сіе слово не встрѣчалось/i.test(_o);
    if (_dry) return 'НЕПОНЯТО'; /* №119.1: НЕПОНЯТО — только на реальный провалъ финального ответа */
    if (_words <= 4 && _route === 'неизвѣстно' && _ctx) return 'ОБРЫВ_НИТИ';
    return null;
  } catch (eK118) { return null; }
};
/* №119 стыковка: zaharLampTurn118 — единый ходъ Лампы и накопителя, зовется изъ zahar_log.js;
   при провалѣ возвращаетъ подмену (честный отказъ) — она доходитъ до ленты и гостя */
window.zaharLampTurn118 = function (q, r) {
  try {
    var _done119 = function (ans) {
      try { try { if (window.zaharRefusalRebuild122b) window.zaharRefusalRebuild122b(); } catch (eRFB2b) {} /* №122б-3g: реестръ отказниковъ — свежая пересборка (одинъ вызовъ) */
      /* №122в-1: пулъ refusal («Дѣло ваше, сударь…») осознанно исключенъ изъ реестра сбоевъ — это характерный отпоръ на невежливость, а не отказъ по сбою конвейера */
        var _out119 = (typeof ans === 'string') ? ans : (ans && ans.text ? ans.text : '');
        if (typeof window.zaharEmbedProbe === 'function') {
          Promise.resolve(window.zaharEmbedProbe(q)).then(function (pr) {
            try {
              var _kind = window.zaharDigestKind118(q, _out119, pr);
              /* №122б-3f: сработалъ Вариантъ Б — въ накопителѣ отдельный видъ «СПАСЕНО_ОБХОДОМ» */
              var _bp122 = window.__zaharBypass122;
              if (_bp122 && String(_bp122.q || '') === String(q || '') && (Date.now() - Number(_bp122.ts || 0)) < 5000) {
                _kind = 'СПАСЕНО_ОБХОДОМ';
                _out119 = String(_bp122.out || _out119);
              }
              if (_kind && typeof window.zaharDigestPush118 === 'function') window.zaharDigestPush118(q, _out119, _kind, _bp122 ? String(_bp122.route || '—') : ((pr && pr.route) || 'неизвѣстно'));
            } catch (eD119i) {}
          }).catch(function () {});
        } else {
          var _kind119 = window.zaharDigestKind118(q, _out119, null);
          var _bpB122 = window.__zaharBypass122; /* №122б-3f: сработалъ Вариантъ Б — «СПАСЕНО_ОБХОДОМ» */
          if (_bpB122 && String(_bpB122.q || '') === String(q || '') && (Date.now() - Number(_bpB122.ts || 0)) < 5000) {
            _kind119 = 'СПАСЕНО_ОБХОДОМ';
            _out119 = String(_bpB122.out || _out119);
          }
          if (_kind119 && typeof window.zaharDigestPush118 === 'function') window.zaharDigestPush118(q, _out119, _kind119, _bpB122 ? String(_bpB122.route || '—') : 'неизвѣстно');
        }
      } catch (eD119) {}
      return window.zaharLampProcess119(q, ans);
    };
    if (r && typeof r.then === 'function') return r.then(_done119, function () { return null; });
    return _done119(r);
  } catch (eT118) { return null; }
};

})();

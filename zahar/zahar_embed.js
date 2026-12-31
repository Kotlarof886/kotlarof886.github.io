/* === Сборка №213Б (31.12.2026) — Сводка «Сегодня» после погоды, отсечка 1500 мс на file://, неприязнь в погоде и 6 стыков ОТК === */
/* === Сборка №211А (31.12.2026) — Канон v1.2: горизонтальный контракт погоды, фазы луны, даты друзей и профиль === */
/* (преждняя шапка) === Сборка №210А (31.12.2026) — Канон v1.2: чистые подтемы погоды без залипания, контракт Брокгауза на входе, тетрадь вкуса/неприязни и ротация клёва === */
/* === Сборка №204А (30.12.2026) — Починка погоды, защита парсера вкусов от 2-го лица, исключения словаря и прямой вызов трактира из Лампы-1 === */
/* === Сборка №203А (30.12.2026) — Температура воды на Шине 7, погода без NaN и 5 пулов Блоков 25–27 === */
/* === Сборка №198Б (30.12.2026) — Канон v1.1: удаление шимов астрономии + закрытие 7 пунктов отчёта Наблюдателя === */
/* === Сборка №197 (29.12.2026) — Канон v1.1 (реестр zahar_relays_registry.json + контракт сигнала + packet_prep) + закрытие отчёта Наблюдателя (v8.4) === */
/* === История: №171 (26.12.2026) — семантика восстановлена, Шина 5 охоты, сеттер TopicCtx в chat === */
/* === История: №163 (25.12.2026) — Закрытие находок большого прогона + вынос теста + авто-газета в Telegram === */
/* === История: №162 — Контракт владения sub (zaharListener) + чистка «ё» + газета «ЯСНАЯ СТЕЗЯ» === */
/* === Сборка №161 (25.12.2026) — Снятие гонки слоёв g98/embed + защита sub + ходовый TTL === */
/* === Сборка №160 (24.12.2026) — Прямой верхний шлюз Одноходового слушателя + фиксы прогона === */
/* === Сборка №159 (24.12.2026) — Фиксы темы погоды, церкви, ружья, кашля и Promise === */
/* === Сборка №157 (24.12.2026) — Приоритет слушателя + снятие перехватов прогона === */
/* === Сборка №156 (24.12.2026) — Этап 2: Сквозной слушатель + Shuffle-Deck в чате + фиксы прогона ===
/* === Сборка №154 (23.12.2026): входной диспетчер Лампы-1 въ wrapped (слушатель + решение до orig),
   сквозной взвод Одноходового Слушателя въ zaharLampProcess119 на всех ответах,
   дисциплина шин на обратном аудите, якоря чая и ёлки на ШИНУ 8. === */
/* === Сборка №154, этапъ 2 (23.12.2026): MoE-классификаторъ на эмбеддере USER2-small-ONNX — 14 категорій, cosine top-3, валидація противоречій, журналъ 100 записей, золотой тестъ 25 вопросовъ === */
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
const VERSION = 'Сборка №213Б (Канонъ v1.2: сводка «Сегодня», отсечка 1500 мс на file://, барометр и счётчик рожденья)'; /* №204А: номеръ поднятъ по ТЗ №204А */ /* №198А: номеръ поднятъ по ТЗ №198А */ /* №191: номеръ поднятъ по ТЗ №191 */
const TAG = '[zahar_embed]';
  /* №82: щупъ семантики — zaharEmbedProbe('депеша') → топ-3 интента с баллами */
  window.zaharEmbedProbeBase118 = function (q82) {
    try {
      var qq = normalize(String(q82 || '')); /* №171: нормализація щупа */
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
  /* №189: реестръ саморегистраціи якорей реле (Канонъ v1.1, раздѣлъ V.2) —
     реле приносятъ якоря въ Лампу-1 сами, въ любомъ порядкѣ загрузки скриптовъ */
  window.__zaharPendingRelays = window.__zaharPendingRelays || [];
  window.ZaharRelayRegistry = {
    list: [],
    register: function (passport) {
      try {
        if (!passport || !passport.id) return false;
        for (var _rr189 = 0; _rr189 < this.list.length; _rr189++) {
          if (this.list[_rr189].id === passport.id) return false; /* дубль не заводится */
        }
        this.list.push(passport);
        return true;
      } catch (eRegB189) {}
      return false;
    },
    byId: function (id) {
      try {
        for (var _rb189 = 0; _rb189 < this.list.length; _rb189++) {
          if (this.list[_rb189].id === id) return this.list[_rb189];
        }
      } catch (eRegB189b) {}
      return null;
    }
  };
  /* №197: загрузка реестра реле изъ JSON (zahar_relays_registry.json) — паспорта черезъ register (дедуп по id) */
  ZaharRelayRegistry.loadRegistry197 = function (url) {
    try {
      var _xhr197 = new XMLHttpRequest();
      _xhr197.open('GET', url || 'zahar_relays_registry.json', false);
      _xhr197.timeout = 4000;
      _xhr197.send();
      if (_xhr197.status === 200 && _xhr197.responseText) {
        var _parsed197 = JSON.parse(_xhr197.responseText);
        if (Array.isArray(_parsed197)) {
          for (var _pi197 = 0; _pi197 < _parsed197.length; _pi197++) {
            var _pp197 = _parsed197[_pi197];
            if (_pp197 && Array.isArray(_pp197.anchors)) {
              var _anch197 = [];
              for (var _ai197 = 0; _ai197 < _pp197.anchors.length; _ai197++) {
                var _a197s = _pp197.anchors[_ai197];
                try { _anch197.push(typeof _a197s === 'string' ? { re: new RegExp(_a197s, 'i') } : _a197s); } catch (eAn197r) {}
              }
              _pp197.anchors = _anch197;
            }
            this.register(_pp197);
          }
        }
      }
    } catch (eLoad197) {}
    try { window.__zaharRelaysRegistry197 = true; } catch (eReg197f) {}
  };
  try { ZaharRelayRegistry.loadRegistry197(); } catch (eLoad197b) {}
  /* №197: контрактный пакетъ и вызовъ профильного реле */
  window.ZAHAR_RELAY_PACKET_197 = function (relayId, pin, rawReply, conf) {
    return { relayId: String(relayId || ''), pin: Number(pin) || 0, rawReply: String(rawReply || ''), localConfidence: (typeof conf === 'number') ? conf : null, requestListener: true, ts: Date.now() };
  };
  window.zaharRelayContractCall197 = function (relayId, pin, q, fn) {
    try {
      var _pin197 = Number(pin) || 0;
      var _fn197 = (typeof fn === 'function') ? fn : (_pin197 === 7 ? window.ZAHAR_RIVER_ASK : (_pin197 === 9 ? window.zaharKlevReply : null));
      if (typeof _fn197 !== 'function') return Promise.resolve(null);
      var _pk197 = window.ZAHAR_RELAY_PACKET_197(relayId, _pin197, q);
      try { window.__zaharLastRelayPacket197 = _pk197; } catch (ePk197) {}
      var _out197 = _fn197(_pk197.rawReply);
      return Promise.resolve(_out197).then(function (r197) { return (r197 == null) ? null : String(r197); }, function () { return null; });
    } catch (eCC197) { return Promise.resolve(null); }
  };
  /* №189: очередь разбирается передъ каждымъ проходомъ обеихъ дверей */
  window.__zaharRelaysDrain190 = function () {
    try {
      if (!window.__zaharPendingRelays || !window.__zaharPendingRelays.length) return;
      var _dr190 = window.__zaharPendingRelays.slice();
      window.__zaharPendingRelays.length = 0;
      for (var _di190 = 0; _di190 < _dr190.length; _di190++) {
        try { window.ZaharRelayRegistry.register(_dr190[_di190]); } catch (eDr190i) {}
      }
    } catch (eDrain190) {}
  };

  /* №118 Блок 1: 14 якорныхъ интентовъ — дореформенные опечатки ловятся мгновенно */
  window.zaharEmbedAnchors118 = function (qq) {
    try {
      var _qq118 = String(qq || ''); /* №171: якоря ловятъ дореформенные опечатки */
      try { if (window.ZaharCanonState && typeof window.ZaharCanonState.normalizeInput === 'function') _qq118 = String(window.ZaharCanonState.normalizeInput(_qq118)); } catch (eN118) {}
      var s = _qq118.toLowerCase();
      /* №189/№190: якоря реле изъ реестра — первымъ шагомъ (Канонъ V.2) */
      try {
        window.__zaharRelaysDrain190();
        var _regL190 = (window.ZaharRelayRegistry && window.ZaharRelayRegistry.list) || [];
        for (var _ri190 = 0; _ri190 < _regL190.length; _ri190++) {
          var _p190a = _regL190[_ri190];
          if (_p190a && _p190a.anchors) {
            for (var _rj190 = 0; _rj190 < _p190a.anchors.length; _rj190++) {
              var _a190r = _p190a.anchors[_rj190];
              if (_a190r && _a190r.re && _a190r.re.test(s)) return { intent: _a190r.intent, route: _p190a.route, conf: _a190r.conf };
            }
          }
        }
      } catch (eRegDoor190) {}
      /* №191: якорь весточки гостя о потепленіи/похолоданіи со градусомъ — къ погодѣ, безъ обязательныхъ «у насъ» */
      if (/(?:^|[^а-яёіѣ])(?:на\s+)?(?:потеплен|похолодан)[а-яёіѣ]*\s+(?:пошло|пошел|идет).*[-−+]\s*\d{1,2}/i.test(s)) return { intent: 'guest_wx_report', route: 'weather', conf: 88 };
      var W = function (w) { return '(?:^|[^а-яёіѣ])' + w; };
      /* №180: весточка гостя о погодѣ — прямой маршрутъ, цензоръ не бракуетъ */
      if (/(?:^|[^а-яёіѣ])(?:у\s+нас|у\s+меня).{0,24}(?:[-−+]\s*\d{1,2}|мороз|тепл|холод|потепл|похолод|снег|снѣг|дожд|метел)/i.test(s)) return { intent: 'guest_wx_report', route: 'weather', conf: 88 };
      if (/р[уь]ж(?:ь)?[еёюя]/.test(s)) return { intent: 'gun_buy', route: 'gun', conf: 95 }; /* №119.1: все формы слова ружьё */
      if (/улец/.test(s) && /(?:хорош|добр|тепл|мороз)/.test(s)) return { intent: 'weather_eval', route: 'weather_eval', conf: 92 };
      if (/(?:пошли|пойдем(?:ъ)?|сходимъ?)(?:[^а-яёіѣ]|$)/.test(s) && /(?:рыбалк|оби|удоч)/.test(s)) return { intent: 'fishing_invite', route: 'fishing_invite', conf: 90 };
      if (/(?:^|[^а-яёіѣ])не\s+(?:ходил|ходитъ?|хожу|сходил)/.test(s)) return { intent: 'fishing_denial', route: 'klev', conf: 88 };
      /* №190: прямой якорь рѣки Оби — прежде клѣвныхъ, чтобъ «ледъ на Оби» не уходилъ къ клѣву */
      if (/(?:^|[^а-яёіѣ])(?:уровен[а-я]*\s+(?:об|вод|рек|рѣк)|об[ьи]\s+уровен|вода\s+в\s+об|лед\s+на\s+об|ледостав|ледоход|водом[еѣ]рн[а-я]*\s+пост|температур[аыуе]?\s+вод|градус\s+вод)/i.test(s)) return { intent: 'river_ask', route: 'river', conf: 90 }; /* №203А: температура воды — къ рекѣ (выше weather) */
      if (/кл[еѣё]в/.test(s)) return { intent: 'klev_ask', route: 'klev', conf: 85 };
      if (/л[еѣё]д|льд/.test(s)) return { intent: 'klev_ice_145', route: 'klev', conf: 84 }; /* №145: лѣдъ — къ клѣву (живая цифра льда) */
      if (/(?:влажн|давлен|температур)/.test(s) && /(?:вчера|сегодня|нынче)/.test(s)) return { intent: 'weather_archive', route: 'weather', conf: 82 };
      if (/(?:влажн|давлен|температур|погод|мороз|осадк)/.test(s)) return { intent: 'weather_ask', route: 'weather', conf: 80 }; /* №145: осадки */
      if ((new RegExp(W('тихон'))).test(s)) return { intent: 'tikhon_call', route: 'tikhon', conf: 85 };
      if (/трактиръ?/.test(s)) return { intent: 'traktir', route: 'traktir', conf: 85 };
      if (/новост/.test(s)) return { intent: 'news', route: 'news', conf: 80 };
      if (/(?:^|[^а-яёіѣ])(?:что\s+значит|что\s+означает|значеніе\s+слова|толкованіе\s+слова)/i.test(s)) return { intent: 'dict_ask_154', route: 'enc', conf: 85 }; /* №154.2: словарные вопросы прежде enc_ask */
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
      /* №183: «как нужно / как надо / как правильно здороваться» — прямой маршрутъ къ чату */
      if (/^как\s+(?:нужно|надо|правильно|положено)/i.test(s)) return { intent: 'polite_how', route: 'chat', conf: 85 };
      if (/(?:привет|здравствуй|здравствуйте|добрый день|доброе утро)/.test(s)) return { intent: 'greeting', route: 'chat', conf: 78 };
      if (zaharFuzzyGreet119(s)) return { intent: 'greeting', route: 'greeting', conf: 70 }; /* №119.1: опечатки приветствий */
      /* №142: темы №140 — Лампа-1 направляетъ на шины 4, 5, 8, 9 (пулы фразъ, полки, болтовня, клѣвъ) */
      if (/морожен|библи|священн[а-я]*\s+писан|евангел|псалтир|проруб|іордан|иордан|учит[ьъ]?ся|продолжить\s+учеб|высш[а-я]*\s+образован|гриб|профес|ремесл/.test(s)) return { intent: 'topic140', route: 'topic140', conf: 78 };
      /* №157: магнитная буря — прямое погодное маршрутъ (прежде шины topic140) */
      if (/(?:м[ае]гнитн[а-яёіѣ]*\s+бур|бур[яиюе]\s+м[ае]гнитн)/i.test(s)) return { intent: 'mag_storm_ask', route: 'weather', conf: 88 };
      if (/магнитн|геомагнит|бур[яию](?![а-яёіѣ])/.test(s)) return { intent: 'mag_storm_140', route: 'topic140', conf: 80 }; /* №145: «буря/бури» тоже къ буре */
      if (/(?:дн[яе]\s+рожден|годовщин)/.test(s)) return { intent: 'memo_date_140', route: 'topic140', conf: 78 };
      /* №147: Спасъ и святцы — къ словарю/датнику (живые даты въ чате); ограда отъ «спасибо» */
      if (/(?:^|[^а-яёіѣ])спас(?![а-яёіѣ])|медов|яблочн|орехов|ильин|покров|сколько до него/.test(s) && !/спасиб/.test(s)) return { intent: 'holiday_147', route: 'enc', conf: 82 };
      /* №154: выбор чая и ёлка — ШИНА 8, мимо ШИНЫ 5 custom */
      if (/чай/i.test(s) && /(?:зелен|черн|предпочита|какой\s+чай)/.test(s)) return { intent: 'tea_choice_152', route: 'chat', conf: 88 };
      if (/(?:^|[^а-яёіѣ])(?:елк|ёлк)/i.test(s)) return { intent: 'elka_152', route: 'chat', conf: 88 };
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
  window.zaharIntentToRoute118 = { fish: 'klev', river: 'river', hunt: 'gun', weather: 'weather', news: 'news', city: 'news', wire: 'enc', letters: 'enc' };
  window.zaharBypassRoute118 = function (qq) {
    try {
      var s = String(qq || '').toLowerCase();
      /* №189/№190: якоря реле изъ реестра — первымъ шагомъ; байпасъ отступаетъ */
      try {
        window.__zaharRelaysDrain190();
        var _regL190b = (window.ZaharRelayRegistry && window.ZaharRelayRegistry.list) || [];
        for (var _ri190b = 0; _ri190b < _regL190b.length; _ri190b++) {
          var _p190b = _regL190b[_ri190b];
          if (_p190b && _p190b.anchors) {
            for (var _rj190b = 0; _rj190b < _p190b.anchors.length; _rj190b++) {
              var _a190b = _p190b.anchors[_rj190b];
              if (_a190b && _a190b.re && _a190b.re.test(s)) return null; /* байпасъ отступаетъ, якорная дверь ведетъ */
            }
          }
        }
      } catch (eRegByp190) {}
      /* №191: весточка о потепленіи — байпасъ отступаетъ, дорога къ погодѣ */
      if (/(?:^|[^а-яёіѣ])(?:на\s+)?(?:потеплен|похолодан)[а-яёіѣ]*\s+(?:пошло|пошел|идет).*[-−+]\s*\d{1,2}/i.test(s)) return 'weather';
      /* №190: прямой якорь рѣки Оби — прежде клѣва */
      if (/(?:^|[^а-яёіѣ])(?:уровен[а-я]*\s+(?:об|вод|рек|рѣк)|об[ьи]\s+уровен|вода\s+в\s+об|лед\s+на\s+об|ледостав|ледоход|водом[еѣ]рн[а-я]*\s+пост|температур[аыуе]?\s+вод|градус\s+вод)/i.test(s)) return 'river'; /* №203А: температура воды — къ рекѣ (выше weather) */
      /* №180: весточка гостя о погодѣ — прямой маршрутъ */
      if (/(?:^|[^а-яёіѣ])(?:у\s+нас|у\s+меня).{0,24}(?:[-−+]\s*\d{1,2}|мороз|тепл|холод|потепл|похолод|снег|снѣг|дожд|метел)/i.test(s)) return 'weather';
      if (/р[уь]ж(?:ь)?[еёюя]/.test(s)) return 'gun'; /* №119.1: все формы */
      if (/кл[еѣё]в|рыб/.test(s)) return 'klev';
      if (/(?:влажн|давлен|температур|погод|мороз|осадк)/.test(s)) return 'weather'; /* №145: осадки */
      if (/новост/.test(s)) return 'news';
      if (/(?:^|[^а-яёіѣ])тихон/.test(s)) return 'tikhon';
      if (/трактиръ?/.test(s)) return 'traktir';
      if (/(?:^|[^а-яёіѣ])(?:что\s+значит|что\s+означает|значеніе\s+слова|толкованіе\s+слова)/i.test(s)) return 'enc'; /* №154.2 */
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
      /* №183: «как нужно / как надо / как правильно» — къ чату */
      if (/^как\s+(?:нужно|надо|правильно|положено)/i.test(s)) return 'chat';
      if (/(?:привет|здравствуй|здравствуйте|добрый)/.test(s)) return 'chat';
      if (/улец/.test(s)) return 'weather_eval';
      if (/(?:пошли|пойдем|сходим)/.test(s)) return 'fishing_invite';
      /* №142: темы №140 → шины 4, 5, 8, 9 */
      if (/морожен|библи|проруб|іордан|иордан|учит[ьъ]?ся|продолжить\s+учеб|высш[а-я]*\s+образован|гриб|профес|ремесл/.test(s)) return 'topic140';
      /* №157: магнитная буря — прямое погодное маршрутъ (прежде шины topic140) */
      if (/(?:м[ае]гнитн[а-яёіѣ]*\s+бур|бур[яиюе]\s+м[ае]гнитн)/i.test(s)) return 'weather';
      if (/магнитн|геомагнит|бур[яию](?![а-яёіѣ])/.test(s)) return 'topic140'; /* №145: «буря/бури» тоже къ буре */
      if (/(?:дн[яе]\s+рожден|годовщин)/.test(s)) return 'topic140';
      /* №146: время погоды въ байпасѣ */
      if (/(?:вчера|завтра|позавчера|послезавтра|застра|заструг)/.test(s) && !/(?:дн[яе]\s+рожден|годовщин|пасх|купал|крещен|рождеств|маслениц|святц|праздник|радониц|вознесен|троиц|пятидесятн|вербн|прощен|сретен|благовещ|преображ|успен|воздвиж|введен|казанск|николин|яблочн|медов|орехов|покров|ильин)/.test(s) /* №148 */) return 'weather';
      /* №146: бытъ и вѣра въ байпасѣ */
      if (/(?:начальник|шеф|аркад|спиридонович|любишь|работа|нравится|повтори)/.test(s)) return 'chat';
      /* №147: Спасъ и бытъ — къ байпасу */
      if (/(?:^|[^а-яёіѣ])спас(?![а-яёіѣ])|медов|яблочн|орехов|ильин|покров|сколько до него/.test(s) && !/спасиб/.test(s)) return 'enc';
      /* №154: выбор чая и ёлка — ШИНА 8 въ байпасѣ */
      if (/чай/i.test(s) && /(?:зелен|черн|предпочита|какой\s+чай)/.test(s)) return 'chat';
      if (/(?:^|[^а-яёіѣ])(?:елк|ёлк)/i.test(s)) return 'chat';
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

const state = { lib: null, pipe: null, ready: false, waking: false, index: [], indexing: false };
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
  name = String(name).trim().replace(/[^А-ЯЁа-яёІѢѲѴЄіѣѳѵєъь -]/g, '').replace(/\s+/g, ' ');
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
const STOPVERB = /(живу|живешь|живет|проживаю|проживаешь|проживает|устал|занят|болен|рад|согласен|свободен|уверен|готов|хочу|думаю|знаю|вижу|слышу|читаю|люблю|работаю|хожу|служу|пишу|рыбачу|(?:^|[^а-яё])(?:не|все|все|тут|там|здесь|дома)(?:ъ|[^а-яё]|$)|устала|занята|больна|согласна|свободна|знае|расскаж|скажи|зват|прода[её]тъ?|торгуетъ?|говоритъ?|пишетъ?|ходитъ?|сидитъ?|стоитъ?|идетъ?|идётъ?|пошелъ?|пошёлъ?|живетъ?|живётъ?|работаетъ?|служитъ?|ловитъ?|клю[её]тъ?|беретъ?|берётъ?|делаетъ?|знаетъ?|можетъ?|хочетъ?|любитъ?|спитъ?|естъ?|пьетъ?|пьётъ?|(?:^|[^а-яё])как(?:ъ|[^а-яё]|$)|(?:^|[^а-яё])(?:кто|такой|какой|какие|каких|где|когда|сколько|тихон|семен|семен|захар|кажется|заболел)(?:ъ|[^а-яё]|$))/i; /* №117-4d: глаголы 3-го лица в имён не мним */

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
  const m2 = t.match(/(?:^|[^а-яё])(?:я|это|а\s+я)\s+([А-ЯЁІѢѲѴЄ][а-яёіѣѳѵє]{1,20}(?:\s+[А-ЯЁІѢѲѴЄ][а-яёіѣѳѵє]{2,8}(?:ич|на|чна|вна)ъ?)?)\s*[.,!?]*$/);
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
  /* №208А (шаг 226): отсечка 1500 мс на file:// — редкие слова не держат депешу 4001 мс */
  if (state.ready !== true) {
    if (!(state.pipe && state.indexing)) return null;
  }
  if (!state.pipe) return null;
  var _p208 = state.pipe(text, { pooling: 'mean', normalize: true });
  var _isFile208 = false;
  try { _isFile208 = (typeof location !== 'undefined' && location.protocol === 'file:'); } catch (eF208) {}
  if (_isFile208) {
    var _toDone208 = false;
    var _r208 = await Promise.race([
      Promise.resolve(_p208).then(function (_x208) { _toDone208 = true; return _x208; }),
      new Promise(function (_res208) { setTimeout(function () { _res208(null); }, 1500); })
    ]);
    if (!_toDone208) { console.warn('[zahar_embed]', '№208А: file:// — эмбеддинг не ответил за 1500 мс — null, депеша уходит ниже'); return null; }
    return Array.from(_r208.data);
  }
  const out = await _p208;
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

/* ---------- №154 этапъ 2: MoE-классификаторъ на эмбеддере USER2-small-ONNX ---------- */
/* №154.1: 16 категорій: гость, биографія Захара, имя, словарь, фактъ, погода, рыба, небо, река, праздникъ, трактиръ, болтовня, настроеніе, команда, уточненіе, бессмыслица */
const MOE_CLASSES_154 = {
  guest_intro: ['меня зовутъ иванъ петровичъ', 'я максимъ', 'зовутъ меня анна', 'мое имя павелъ', 'представлюсь я сергѣй', 'я съ томской станціи'], /* №154.1 */
  zahar_bio: ['расскажи о себѣ', 'кто ты таковой', 'ты живой человѣкъ или машина', 'опиши себя', 'гдѣ ты живешь', 'твоя служба какая', 'сколько тебѣ лѣтъ'], /* №154.1 */
  name_question: ['какъ тебя зовутъ', 'какъ твое имя', 'какъ ваше имя', 'какъ звать тебя', 'какая у тебя фамилія', 'твое имя мне скажи', 'какъ звать по батюшке'],
  dict: ['что значитъ слово', 'значеніе слова', 'что означаетъ это слово', 'въ лексиконѣ есть', 'объясни словечко', 'толкъ слова дай', 'чтово значитъ это рѣчь', 'что значитъ слово барометръ', 'что значитъ слово налимъ', 'что значитъ слово телеграфъ', 'что означаетъ слово морозъ', 'что значитъ слово судакъ'], /* №154.2: 5 прототиповъ словаря */
  fact: ['что такое телеграфъ', 'что за аппарат юза', 'почему молнія бьетъ', 'откуда сѣверное сіяніе', 'когда изобрели телеграфъ', 'расскажи про морзянку', 'какъ электрический токъ работаетъ', 'откуда берется громъ'],
  weather: ['какая нынче погода', 'сколько градусовъ', 'силно ли морозно', 'что барометръ показываетъ', 'какой вѣтръ нынче', 'влажность какая', 'снѣгъ идетъ ли', 'какая температура за окномъ', 'дождикъ будетъ ли', 'давленіе атмосферное какое'],
  fish: ['клюетъ ли судакъ', 'на что налима ловить', 'какой клѣвъ на оби', 'щука клюетъ ли', 'что ловится нынче', 'гдѣ рыбачить на оби', 'какъ клевъ завтра', 'на нельму сходить можно', 'окунь беретъ ли'],
  sky: ['когда кульминація луны', 'какія звѣзды видны', 'что на небѣ нынче', 'луна восходить когда', 'полярное сіяніе видать', 'какая звѣзда свѣтитъ', 'комета видать ли'],
  river: ['каковъ уровень воды въ оби', 'высока ли река', 'водомѣрный постъ что показываетъ', 'какъ обь прибываетъ', 'ледъ всталъ на оби', 'вода упала ли'],
  enc: ['когда спасъ', 'какой праздникъ выпалъ', 'сколько днъ до пасхи', 'когда троица', 'какой дѣнь на 12 іюля', 'годовщина выпадаетъ когда', 'когда рождество', 'что за праздникъ завтра'],
  traktir: ['что новенькаго въ трактирѣ', 'что игнатъ готовитъ', 'портеръ свежій есть', 'шулюмъ хвалятъ ли', 'трактиръ новости какие', 'что въ заповѣдномъ готовятъ'],
  emotion: ['усталъ я нынче', 'скучно мнѣ', 'тоска на душѣ', 'грустно сегодня', 'радостно на сердцѣ', 'душа не на мѣстѣ', 'тяжело на душѣ', 'весело мнѣ'], /* №154.1 */
  chat_general: ['здравствуй захаръ', 'добрый дѣнь', 'спасибо тебѣ', 'до свиданья', 'какъ дѣла', 'простите за беспокойство', 'ты меня слышишь', 'любишь ли ты чай', 'я радъ васъ видѣть', 'какъ поживаешь', 'добрыя новости есть'], /* №154.1: «скучно нынче» ушло въ emotion */
  command: ['открой тетрадь', 'покажи досье', 'запиши это', 'сотри запись', 'прочти тетрадь', 'замолчи', 'отвѣчай коротко'],
  clarification: ['что ты хочешь этимъ сказать', 'объясни понятнѣе', 'я не понялъ тебя', 'повтори еще разъ', 'какъ такъ', 'то есть какъ', 'чтово говоришь'],
  nonsense: ['брбрблбр', 'аыаоыа', 'ghbdtn', 'цйукен', 'ъъъъъ', 'ыыыы', 'фываолдж']
};
const MOE_ROUTES_154 = {
  guest_intro: [4], zahar_bio: [4, 8], name_question: [2, 4, 8], dict: [3, 6], fact: [3, 6, 8], weather: [9], fish: [9], /* №154.1, №154.2: маршруты сверены */
  sky: [6], river: [7], enc: [2, 3, 5, 6, 8], traktir: [5, 8], chat_general: [2, 4, 8], emotion: [2, 8], command: [4], /* №154.1: command → ШИНА 4 */
  clarification: [2], nonsense: [2, 8, 9]
};

/* №154 этапъ 2: асинхронная классификація — cosine противъ прототиповъ, top-3, валидація противоречій */
window.zaharMoeClassify154 = async function (q) {
  try {
    var _mq154 = String(q || '');
    if (!state.ready || !state.pipe) return { cls: null, note: 'эмбеддеръ не готовъ' };
    if (!state.moeVecs154) {
      state.moeVecs154 = [];
      var _cnt154 = 0;
      for (var _cKey154 in MOE_CLASSES_154) {
        _cnt154++;
        var _pv154 = [];
        var _seen154 = {};
        for (var _i154 = 0; _i154 < MOE_CLASSES_154[_cKey154].length; _i154++) {
          var _nn154 = normalize(MOE_CLASSES_154[_cKey154][_i154]);
          if (_seen154[_nn154]) continue;
          _seen154[_nn154] = 1;
          _pv154.push(await embed(_nn154));
        }
        state.moeVecs154.push({ cls: _cKey154, vecs: _pv154 });
      }
      console.log(TAG, 'MoE: прототипы векторизованы (' + _cnt154 + ' классовъ)');
    }
    var _qv154 = await embed(normalize(_mq154));
    var _srt154 = [];
    for (var _j154 = 0; _j154 < state.moeVecs154.length; _j154++) {
      var _bs154 = -1;
      for (var _k154 = 0; _k154 < state.moeVecs154[_j154].vecs.length; _k154++) {
        var _cs154 = cosine(_qv154, state.moeVecs154[_j154].vecs[_k154]);
        if (_cs154 > _bs154) _bs154 = _cs154;
      }
      _srt154.push({ cls: state.moeVecs154[_j154].cls, score: _bs154 });
    }
    _srt154.sort(function (a, c) { return c.score - a.score; });
    var _top3_154 = _srt154.slice(0, 3);
    var _cls154 = _top3_154[0] ? _top3_154[0].cls : null;
    var _conf154 = _top3_154[0] ? _top3_154[0].score : 0;
    /* №154.1 валидація противоречій: только нормализованные формы вопросительныхъ словъ; беремъ топъ-2 */
    var _isQ154 = /\?/.test(_mq154) || /(?:^|\s)(?:кто|что|как|где|когда|почему|зачем|сколько|какой|какая|какие|ли)(?:\s|$)/.test(normalize(_mq154));
    var _isNameQ154 = /теб[яе]\s+зовут|как\s+зовут|какое\s+имя/.test(normalize(_mq154));
    if (_isQ154 && (_cls154 === 'guest_intro' || (_cls154 === 'zahar_bio' && _isNameQ154))) {
      _cls154 = _top3_154[1] ? _top3_154[1].cls : null;
      _conf154 = _top3_154[1] ? _top3_154[1].score : 0;
    }
    /* №179 (1.1): _pins154 объявлена строго ДО margin_band — прежнее объявление стояло ниже (hoisting давалъ undefined и TypeError на пограничныхъ 38–74%) */
    var _pins154 = (_cls154 && MOE_ROUTES_154[_cls154]) ? MOE_ROUTES_154[_cls154].slice() : [2, 3, 4, 5, 6, 7, 8, 9]; /* №154.1: широкий вееръ */
    /* №171 margin_band: зона 38–74% — при малом зазорѣ объедѣняемъ шины топ-2 безъ дублей */
    if (_top3_154[0] && _top3_154[1]) {
      var _c1_171 = _top3_154[0].score, _c2_171 = _top3_154[1].score;
      if (_c1_171 >= 0.38 && _c1_171 <= 0.74 && (_c1_171 - _c2_171) <= 0.06) {
        var _pin2_171 = (_top3_154[1].cls && MOE_ROUTES_154[_top3_154[1].cls]) || [];
        var _seen171 = {};
        _pins154.forEach(function (p171) { _seen171[p171] = true; });
        _pin2_171.forEach(function (p171) { if (!_seen171[p171]) { _pins154.push(p171); _seen171[p171] = true; } });
      }
    }
    var _route154 = MOE_CLASS_TO_ROUTE_154[_cls154] || 'неизвѣстно'; /* №196: канонический маршрут */
    var _dec154 = { q: _mq154, cls: _cls154, conf: Math.round(_conf154 * 1000) / 1000,
      top3: _top3_154.map(function (t) { return { cls: t.cls, score: Math.round(t.score * 1000) / 1000 }; }),
      route: _route154, pins: _pins154, ts: Date.now() };
    window.__zaharMoeDecision154 = _dec154;
    try {
      var _lg154 = [];
      try { _lg154 = JSON.parse(localStorage.getItem('zahar_moe_log') || '[]') || []; } catch (eL154) { _lg154 = []; }
      _lg154.push({ q: _mq154, cls: _cls154, top3: _dec154.top3, route: _route154, pins: _pins154, ts: _dec154.ts });
      if (_lg154.length > 100) _lg154 = _lg154.slice(-100);
      localStorage.setItem('zahar_moe_log', JSON.stringify(_lg154));
    } catch (eM154l) {}
    return _dec154;
  } catch (eM154) { return { cls: null, note: 'MoE ошибка: ' + (eM154 && eM154.message) }; }
};

/* №154.1: золотой тестъ — 27 контрольныхъ вопросовъ (гость, биографія, настроеніе, команда → ШИНА 4) */
window.zaharGoldenTest154 = async function () {
  var _gt154 = [
    ['Меня зовутъ Иванъ Петровичъ', 'guest_intro', [4]], /* №154.1 */
    ['Какъ тебя зовутъ?', 'name_question', [2, 4, 8]], /* №154.3 */
    ['Что значитъ слово «барометръ»?', 'dict', [3, 6]], /* №154.3 */
    ['Что такое телеграфъ?', 'fact', [3, 6, 8]], /* №154.3 */
    ['Какая нынче погода?', 'weather', [9]],
    ['Клюетъ ли судакъ завтра?', 'fish', [9]],
    ['Когда кульминація луны?', 'sky', [6]],
    ['Каковъ уровень воды въ Оби?', 'river', [7]],
    ['Какой праздникъ выпалъ на 12 іюля?', 'enc', [8]],
    ['Что новенькаго въ трактирѣ?', 'traktir', [5, 8]], /* №154.3 */
    ['Здравствуй, Захаръ!', 'chat_general', [8]],
    ['Спасибо тебѣ, Захаръ.', 'chat_general', [8]],
    ['До свиданья, Захаръ.', 'chat_general', [8]],
    ['Ты живой человѣкъ или машина', 'zahar_bio', [4, 8]], /* №154.1 */
    ['Открой тетрадь', 'command', [4]], /* №154.1: ШИНА 4 */
    ['Покажи досье', 'command', [4]], /* №154.1: ШИНА 4 */
    ['Что ты хочешь этимъ сказать?', 'clarification', [2]],
    ['Объясни понятнѣе', 'clarification', [2]],
    ['брбрблбр', 'nonsense', [2, 8, 9]],
    ['Какая погода будетъ завтра?', 'weather', [9]],
    ['Налимъ хорошо клюетъ?', 'fish', [9]],
    ['Что на небѣ нынче?', 'sky', [6]],
    ['Высока ли река?', 'river', [7]],
    ['Сколько днъ осталось до Пасхи?', 'enc', [8]],
    ['Любишь ли ты чай?', 'chat_general', [8]],
    ['Усталъ я нынче, Захаръ.', 'emotion', [2, 8]], /* №154.1 */
    ['Тоска на душѣ у меня.', 'emotion', [2, 8]] /* №154.1 */
  ];
  var _ok154 = 0, _res154 = [];
  for (var _g154 = 0; _g154 < _gt154.length; _g154++) {
    var _d = await window.zaharMoeClassify154(_gt154[_g154][0]);
    var _pinsOk = _d && _d.pins && _d.pins.length === _gt154[_g154][2].length && _d.pins.every(function (v, k) { return v === _gt154[_g154][2][k]; });
    var _good = _d && _d.cls === _gt154[_g154][1] && _pinsOk;
    if (_good) _ok154++;
    _res154.push({ q: _gt154[_g154][0], want: _gt154[_g154][1], got: _d && _d.cls, pinsOk: _pinsOk });
    console.log(TAG, 'ТЕСТЪ ' + (_g154 + 1) + '/27 ' + (_good ? 'сходитсяъ' : 'мимо') + ': ждємо «' + _gt154[_g154][1] + '», получено «' + (_d && _d.cls) + '» ' + (_d && _d.top3 ? _d.top3.map(function (t) { return t.cls + ' ' + t.score.toFixed(3); }).join(' · ') : ''));
  }
  console.log(TAG, 'Золотой тестъ MoE: ' + _ok154 + '/27');
  return { ok: _ok154, total: 27, detail: _res154 };
};
try { if (typeof window.zaharGoldenTest !== 'function') window.zaharGoldenTest = window.zaharGoldenTest154; } catch (eGT154) {} /* алиасъ по ТЗ */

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
    state.indexing = true; try { await buildIndex(); } finally { state.indexing = false; }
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
    build: '№196',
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


/* === №166: Канонъ v1.1 (Раздел IV.1–IV.2) — единый диспетчерскій реестръ владенія состояниемъ === */
window.ZaharCanonState = (function () {
  var _pairs166 = [
    [/(^|[^а-яеіѣ])закот/gi, '$1закат'],
    [/(^|[^а-яеіѣ])вколько/gi, '$1сколько'],
    [/(^|[^а-яеіѣ])актовност/gi, '$1активност'],
    [/(^|[^а-яеіѣ])уле(ц[а-яеіѣ]*)/gi, '$1ули$2'],
    [/(^|[^а-яеіѣ])шампенск/gi, '$1шампанск'],
    [/(^|[^а-яеіѣ])раскожи/gi, '$1расскажи'],
    [/(^|[^а-яеіѣ])аскажи/gi, '$1расскажи'],
    [/(^|[^а-яеіѣ])мегнитн/gi, '$1магнитн'],
    /* №182: опечатка «чде» -> «где» на самом входе */
    [/(^|[^а-яеіѣ])чде(?=$|[^а-яеіѣ])/gi, '$1где'],
    [/(^|[^а-яеіѣ])зевтра(?=$|[^а-яеіѣ])/gi, '$1завтра'] /* №190: опечатка зевтра */
  ];
  function normalizeInput(raw) {
    var s = String(raw == null ? '' : raw);
    if (!s) return s;
    for (var _i166 = 0; _i166 < _pairs166.length; _i166++) {
      try { s = s.replace(_pairs166[_i166][0], _pairs166[_i166][1]); } catch (eN166) {}
    }
    return s;
  }
  var _pending166 = null;
  function setPending(kind, data, meta) {
    if (!meta || meta.ownerId !== 'state-machine') return false; /* запись только отъ state-machine */
    _pending166 = { kind: String(kind || ''), data: data || null, turn: (window.__zaharTurn59e || 0) };
    return true;
  }
  function getPending() {
    if (_pending166 && (window.__zaharTurn59e || 0) - _pending166.turn > 1) _pending166 = null; /* истечение по ходам — безъ wall-clock таймеровъ */
    return _pending166;
  }
  function clearPending() { _pending166 = null; }
  /* единый каноническій словарь стоп-имён — мерджъ: дополненія чата не перезаписываются */
  window.ZAHAR_NAME_STOP = window.ZAHAR_NAME_STOP || {};
  var _baseNames166 = ['мой','моя','моё','мое','мои','сам','сама','тут','здесь','дома','меня','зовут','как','что','какое','какой','какая','имя','знаешь','знаете','тебя','вас','тебе','вам','скажи','скажите','мама','отец','помнишь','помню','помните','когда','сколько','где','почему','зачем','да','нет','сегодня','завтра','вчера','сейчас','привет','здравствуй','здравствуйте','спасибо','прощай'];
  for (var _bn166 = 0; _bn166 < _baseNames166.length; _bn166++) window.ZAHAR_NAME_STOP[_baseNames166[_bn166]] = 1;
  return { normalizeInput: normalizeInput, setPending: setPending, getPending: getPending, clearPending: clearPending, nameStop: window.ZAHAR_NAME_STOP };
})();
/* === №154 финал (23.12.2026): вынесенный входной диспетчер Лампы-1 — идемпотентный, с единым счетчиком ходов === */
window.zaharLamp1Entry154 = async function (text) { /* №154.2 Stage 3: async диспетчеръ — кэшъ промиса на 150 мс */
  try {
    var _tIn154 = String(text || '');
    try { if (window.ZaharCanonState && window.ZaharCanonState.normalizeInput) _tIn154 = window.ZaharCanonState.normalizeInput(_tIn154); } catch (eNz166) {} /* №166: единый входъ */
    var _now154 = Date.now();
    if (window.__zaharL1InFlight154 && window.__zaharL1LastQ154 === _tIn154 && window.__zaharL1LastPromise154) return window.__zaharL1LastPromise154; /* №154.3: холодный стартъ — векторизація MoE длится дольше 150 мс, промисъ въ полетѣ */
    if (window.__zaharLamp1Decision154 && window.__zaharLamp1Decision154.q === _tIn154 && (_now154 - (window.__zaharL1DoneTs154 || 0)) < 2000) return Promise.resolve(window.__zaharLamp1Decision154); /* №154.3: депеша уже обработана — возвращаю решение безъ повторного инкремента и дубля въ журнале */
    if (window.__zaharL1LastQ154 === _tIn154 && (_now154 - (window.__zaharL1LastTs154 || 0)) < 150) return window.__zaharL1LastPromise154; /* №154.2: тот же текстъ въ тике — отдаю готовый промисъ, ходъ не дублируется */
    window.__zaharL1LastQ154 = _tIn154;
      window.__zaharChatHandled155 = false; /* №155.2: сброс флага на подлинно новом ходе */
    window.__zaharL1LastTs154 = _now154;
    window.__zaharL1InFlight154 = true; /* №154.3: промисъ въ полетѣ — повторный вызовъ того же текста вернетъ кэшъ */
    var _entryMain154 = (async function () {
    try {
    window.__zaharTurn59e = (window.__zaharTurn59e || 0) + 1; /* №154 финал: единый счетчик ходов */
    try { window.__zaharTurn103Count = window.__zaharTurn59e; } catch (eT154c) {} /* синхронизация */
    var _curTurn154 = (window.__zaharTurn59e || 0);
    /* №160 Блокъ 2: железный сбросъ всехъ старыхъ контекстовъ при новомъ полномъ вопросѣ —
       ни одинъ старый замокъ (вроде pr отъ прошлаго «вчера») не перехватываетъ новый вопросъ */
    try {
      var _nq160 = _tIn154.toLowerCase().replace(/ё/g, 'е').replace(/ѣ/g, 'е');
      if (/(?:^|[^а-яеіѣ])(?:температур|градус|давлен|барометр|влажн|гигрометр|осадк|снег|дожд|ветер|погод|магнитн|бур|лун|рассвет|закат|долгот|клев|рыб|улов|уровень|праздник|трактир|чай|елк|церков|ружь)/.test(_nq160)) {
        window.__zaharListener125 = null;
        window.__zaharActiveThread154 = null;
        window.__zaharWxTopic = null;
        window.__zaharTopicCtx102 = null;
        window.__zaharForceListener157 = false;
        if (window.zaharListener) { try { window.zaharListener.clear(); } catch (eClrL162) {} } /* №162: контрактъ сброшенъ при новомъ полномъ вопросѣ */
        console.info('[zahar_embed] №160: полный вопросъ по темѣ — все старые контексты сброшены');
      }
    } catch (eNQ160) {}
    var _lis154 = window.__zaharListener125;
    if (_lis154 && typeof _lis154.pin === 'number' && _lis154.pin >= 2 && _lis154.pin <= 9 && (_curTurn154 - (Number(_lis154.turn) || 0)) <= 1) {
      var _sL154 = _tIn154.toLowerCase().replace(/ё/g, 'е').trim();
      var _wL154 = _sL154.split(/\s+/);
      var _follow154 = /(?:^|[^а-яёіѣ])(?:сегодня|нынче|сейчас|вчера|чера|позавчера|завтра|послезавтра|еще|подробнее)(?![а-яёіѣ])/.test(_sL154) ||
        /^(?:а\s+)?(?:да|нет|не\s+пойду|а\s+налим|а\s+судак|сколько\s+до\s+него|как\s+он\s+клюет)(?=[\s,.!?;:]|$)/.test(_sL154) ||
        /^(?:а\s+)?(?:где\s+она|как(?:ая)?\s+(?:она\s+)?называется|договорились|еще\s+что|что\s+еще)(?=[\s,.!?;:]|$)/.test(_sL154) || /* №156: уточненія на прогрѣтой шинѣ */
        ((_lis154.hasQuestion === true || (window.__zaharActiveThread154 && window.__zaharActiveThread154.hasQuestion === true)) && _wL154.length <= 6 && !/что\s+так(?:ое|имъ)?|что\s+это|кто\s+так(?:ой|имъ)?|что\s+за/i.test(_sL154)); /* №154: прямой ответ на встречный вопросъ; №156: и по вопросу слушателя */
      /* №178: весточка о собственной погоде гостя гаситъ слушателя — «-8», «У НАС -8» не зацикливаютъ */
      if (_follow154 && (/потепл|похолод|теплее|холоднее/.test(_sL154) || /(?:^|[^а-я])(?:у\s+нас|у\s+меня|минус|плюс)?\s*[-−+]?\d{1,2}\s*°?/.test(_sL154))) {
        _follow154 = false;
      }
      if (_follow154) {
        window.__zaharActiveThread154 = Object.assign({}, _lis154, { bypass: true, turn: _curTurn154 }); /* обходной проводъ = да */
        window.__zaharForceListener157 = true; /* №157: прогретая шина — приоритет слушателя въ чатѣ */
        try {
          if (_lis154.sub) window.__zaharTopicCtx102 = Object.assign({}, window.__zaharTopicCtx102 || {}, { sub: _lis154.sub, ts: Date.now(), turn: _curTurn154 }); /* №154: проброс sub */
        } catch (eST154) {}
      } else {
        window.__zaharListener125 = null;
        window.__zaharActiveThread154 = null; /* обходной проводъ = нет — новая депеша гасит нить */
        window.__zaharForceListener157 = false; /* №157 */
      }
    } else if (_lis154) {
      window.__zaharListener125 = null;
      window.__zaharActiveThread154 = null;
      window.__zaharForceListener157 = false; /* №157 */
    } else {
      window.__zaharForceListener157 = false; /* №157: слушателя нетъ — флагъ снятъ */
    }
    var _d154 = window.zaharLampSyncProbe119(_tIn154);
    var _conf154 = (_d154 && _d154.top && _d154.top[0] && _d154.top[0].conf) || 0;
    var _route154 = (_d154 && _d154.top && _d154.top[0] && _d154.top[0].route) || 'неизвѣстно';
    var _pins154 = window.zaharRoutePins119(_route154);
    if (_conf154 < 38) _pins154 = [2, 3, 4, 5, 6, 7, 8, 9]; /* №155 Блокъ 2: широкий веер — только при затрудненіи < 38% */
    window.__zaharLamp1Decision154 = { q: _tIn154, route: _route154, conf: _conf154, pins: _pins154, warm: window.__zaharActiveThread154, turn: _curTurn154 };
    /* №154.2 Stage 3: Гибридъ C — MoE имеетъ право голоса при уверенности ≥ 0.80 */
    try {
      if (state.ready === true && typeof window.zaharMoeClassify154 === 'function') {
        var _moe154 = await window.zaharMoeClassify154(_tIn154);
        if (_moe154 && _moe154.cls && (_moe154.conf || 0) >= 0.80) {
          var _moePins154 = Array.isArray(_moe154.pins) ? _moe154.pins : [];
          var _moeConf154 = Math.round((_moe154.conf || 0) * 100);
          if (_conf154 < 75) {
            var _profPins155 = window.zaharRoutePins119(_route154); /* №155 Блокъ 2: профильные шины якоря — до замены маршрута */
            _route154 = MOE_CLASS_TO_ROUTE_154[_moe154.cls] || 'неизвѣстно'; /* №196 */
            _conf154 = _moeConf154;
            if (_conf154 < 38) {
              _pins154 = _moePins154.slice(); /* №155 Блокъ 2: затрудненіе — MoE сужаетъ вееръ */
            } else {
              var _uPins155 = _profPins155.slice(); /* №155 Блокъ 2: 38–74 — профильные шины + union съ шинами MoE */
              for (var _mp155 = 0; _mp155 < _moePins154.length; _mp155++) { if (_uPins155.indexOf(_moePins154[_mp155]) < 0) _uPins155.push(_moePins154[_mp155]); }
              _pins154 = _uPins155;
            }
            console.log('[zahar_embed] Stage 3: MoE взял маршрут: ' + _route154 + ' (' + _conf154 + '%) → шины [' + _pins154.join(', ') + ']');
          } else {
            var _moeX154 = false;
            for (var _mp154 = 0; _mp154 < _moePins154.length; _mp154++) { if (_pins154.indexOf(_moePins154[_mp154]) >= 0) { _moeX154 = true; break; } }
            if (!_moeX154) {
              console.warn('[zahar_embed] Stage 3: конфликтъ шинъ — MoE «' + _moe154.cls + '» [' + _moePins154.join(', ') + '] противъ якорей «' + _route154 + '» [' + _pins154.join(', ') + '] — консервативно оставляю якоря');
              try {
                var _cfl154 = JSON.parse(localStorage.getItem('zahar_moe_conflicts') || '[]') || [];
                if (!Array.isArray(_cfl154)) _cfl154 = [];
                _cfl154.push({ q: _tIn154, moeCls: _moe154.cls, moePins: _moePins154, anchorRoute: _route154, anchorPins: _pins154, ts: Date.now() });
                while (_cfl154.length > 50) _cfl154.shift();
                localStorage.setItem('zahar_moe_conflicts', JSON.stringify(_cfl154));
              } catch (eMc154) {}
            }
          }
          window.__zaharLamp1Decision154 = { q: _tIn154, route: _route154, conf: _conf154, pins: _pins154, warm: window.__zaharActiveThread154, turn: _curTurn154 }; /* №154.2: решение обновлено после гибрида */
        }
      }
    } catch (eH154) {}
    } catch (eD154) {} finally { window.__zaharL1InFlight154 = false; window.__zaharL1DoneTs154 = Date.now(); } /* №154.3: сбросъ въ finally */
    })();
    window.__zaharL1LastPromise154 = _entryMain154; /* №154.2: кэшъ промиса */
    return _entryMain154;
  } catch (eE154o) {}
};

/* №160: прямой верхній шлюзъ Одноходового слушателя — уточненіе идетъ въ слушателя мимо всѣхъ перехватчиковъ чата */
window.zaharIsTimeRef160 = function (t) {
  try {
    var _s160 = String(t || '').toLowerCase().replace(/ё/g, 'е').replace(/ѣ/g, 'е');
    if (/(?:^|[^а-яеіѣ])(?:позавчера|вчера|чера|сегодня|нынче|сейчас|завтра|послезавтра)/.test(_s160)) {
      /* №163: уточнение до 4 словъ съ временнымъ словомъ — и безъ существительнаго иной темы */
      var _w163 = _s160.replace(/[?!,.:;]+/g, ' ').trim().split(/\s+/);
      var _stop163 = /(?:погод|температур|давлен|влажн|осадк|дожд|снег|снѣг|ветер|ветръ?|вѣтер|кл[её]в|клю[её]т|новост|трактир|морз|праз|праздн|музы|книг|философ|шах|собак|лошад|гриб|погреб|лодк|рыб)/;
      if (_w163.length <= 4 && !_stop163.test(_s160)) return true;
    }
    if (/(?:^|[^а-яеіѣ])через\s+(?:\S+\s+)?дн/.test(_s160)) return true; /* черезъ N дней */
    if (/(?:^|[^а-яеіѣ])через\s+(?:неделю|недѣлю)/.test(_s160)) return true; /* черезъ неделю */
    if (/(?:^|[^а-яеіѣ])в\s+(?:понедельник|вторник|среду|четверг|пятницу|субботу|воскресенье)/.test(_s160)) return true;
    if (/(?:^|[^а-яеіѣ])\d{1,2}\s*(?:январ|феврал|март|апрел|ма[йя]|июн|июл|август|сентябр|октябр|ноябр|декабр)/.test(_s160)) return true;
    return false;
  } catch (eITR160) { return false; }
};
window.zaharFinishListener160 = function (q, lis, _sub160, _ans160) {
  try {
    var _sF160 = String(_ans160 == null ? '' : _ans160);
    if (!_sF160) return null;
    var _lkF162 = null;
    try {
      var _zlF162 = window.zaharListener;
      if (_zlF162 && _zlF162.state && _zlF162.state.lockedSub) {
        var _lkFT162 = (window.__zaharTurn59e || 0) - (Number(_zlF162.state.turn_last) || 0);
        if (_lkFT162 >= 0 && _lkFT162 <= 2) _lkF162 = _zlF162.state.lockedSub;
      }
      if (_lkF162 && _zlF162) _zlF162.touch();
      /* №200Б: сырой фолбэк lockedSub — подтема не затирается пустымъ null у ответовъ чата (окно не подливается) */
      if (!_lkF162 && _zlF162 && _zlF162.state && _zlF162.state.lockedSub) _lkF162 = _zlF162.state.lockedSub;
    } catch (eLKF162) {}
    try { window.__zaharLastLayer = 'listener-gateway'; } catch (eLG161) {} /* №161 */
    if (typeof window.zaharOut11 === 'function') { try { _sF160 = String(window.zaharOut11(_sF160)); } catch (eO160) {} }
    console.log('[zahar_embed]', 'обходной проводъ=да (ШИНА 10)');
    try {
      window.__zaharListener125 = {
        turn: (window.__zaharTurn59e || 0), turn126: (window.__zaharTurn103Count || 0),
        pin: (lis && typeof lis.pin === 'number') ? lis.pin : 8, route: lis.route, sub: (_lkF162 || _sub160),
        entity: (lis && lis.entity) || null, date: (lis && lis.date) || null,
        hasQuestion: /\?\s*$/.test(_sF160.trim()), lastQ: String(q || ''), lastA: _sF160, ts: Date.now()
      };
    } catch (eLis160) {}
    try { /* №161: подтема слушателя удержана и в TopicCtx — цепочка уточнений не съезжаетъ */
      window.__zaharTopicCtx102 = { topic: (lis && lis.route) || 'weather', sub: (_lkF162 || _sub160), ts: Date.now(), turn: (window.__zaharTurn59e || 0) };
    } catch (eTC161f) {}
    return _sF160;
  } catch (eFin160) { return null; }
};
window.zaharExecuteListener160 = function (q, lis) {
  try {
    if (!lis || !lis.route) return null;
    var _sub160 = lis.sub || null;
    var _route160 = String(lis.route || '');
    var _lkE162 = null;
    try {
      var _zlE162 = window.zaharListener;
      if (_zlE162 && _zlE162.state && _zlE162.state.lockedSub) {
        var _lkET162 = (window.__zaharTurn59e || 0) - (Number(_zlE162.state.turn_last) || 0);
        if (_lkET162 >= 0 && _lkET162 <= 2) _lkE162 = _zlE162.state.lockedSub;
      }
      if (_lkE162) { _sub160 = _lkE162; if (_zlE162) _zlE162.touch(); }
      /* №200Б: сырой фолбэк — при пустых _lkE162 и lis.sub подтема берется изъ lockedSub безъ окна */
      if (!_sub160 && _zlE162 && _zlE162.state && _zlE162.state.lockedSub) _sub160 = _zlE162.state.lockedSub;
    } catch (eLKE162) {}
    var _ans160 = null;
    if (_route160 === 'weather' || _route160 === 'sky') {
      try { window.__zaharTopicCtx102 = { topic: lis.route, sub: _sub160, ts: Date.now(), turn: (window.__zaharTurn59e || 0) }; } catch (eCtx160) {}
      try { /* №211А: железный контекст погоды — ZaharCanonState и слушатель */ if (lis.route === 'weather') { if (window.ZaharCanonState) window.ZaharCanonState.topicCtx = { topic: 'weather', sub: _sub160, turn: (window.__zaharTurn59e || 0) }; if (window.zaharListener && typeof window.zaharListener.setSub === 'function' && _sub160) window.zaharListener.setSub(_sub160, { ownerId: 'state-machine' }); } } catch (eCtx211b) {}
      _ans160 = (typeof window.zaharTimeFollow102 === 'function') ? window.zaharTimeFollow102(q) : null;
    } else if (_route160 === 'klev') {
      try { window.__zaharTopicCtx102 = { topic: 'klev', sub: _sub160, ts: Date.now(), turn: (window.__zaharTurn59e || 0) }; } catch (eCtx160b) {}
      if (typeof window.zaharBusOpen === 'function' && window.zaharBusOpen(9) && typeof window.zaharRelayContractCall197 === 'function') {
        try { _ans160 = window.zaharRelayContractCall197('klev', 9, q); } catch (eKlev197c) { _ans160 = null; } /* №197 контракт */
      }
      if (!_ans160 && typeof window.zaharKlevReply === 'function') { try { _ans160 = window.zaharKlevReply(q); } catch (eK160) { _ans160 = null; } }
      if (!_ans160 && typeof window.zaharFishReply === 'function') { try { _ans160 = window.zaharFishReply(q); } catch (eF160) { _ans160 = null; } }
    } else if (_route160 === 'river') {
      try { window.__zaharTopicCtx102 = { topic: 'river', sub: _sub160, ts: Date.now(), turn: (window.__zaharTurn59e || 0) }; } catch (eCtx160r) {} /* №197 */
      if (typeof window.zaharBusOpen === 'function' && window.zaharBusOpen(7) && typeof window.zaharRelayContractCall197 === 'function') {
        try { _ans160 = window.zaharRelayContractCall197('river', 7, q); } catch (eRiv197c) { _ans160 = null; } /* №197 контракт */
      }
      if (!_ans160 && typeof window.ZAHAR_RIVER_ASK === 'function') { try { _ans160 = window.ZAHAR_RIVER_ASK(q); } catch (eRiv160) { _ans160 = null; } }
    } else {
      return null; /* прочіе маршруты — штатный конвейеръ */
    }
    if (_ans160 && typeof _ans160.then === 'function') {
      return _ans160.then(function (r160) { return window.zaharFinishListener160(q, lis, _sub160, r160); }, function () { return null; });
    }
    return window.zaharFinishListener160(q, lis, _sub160, _ans160);
  } catch (eEL160) { return null; }
};

/* ===== №162 Блокъ 4: встроенный регресс-тестъ цепочки уточненій ===== */
window.zaharGoldenTestListener = function () {
  var _steps162 = ['какая температура', 'завтра', 'вчера', 'сегодня'];
  var _log162 = [];
  var _idx162 = 0;
  var _violBase166 = 0;
  try {
    var _lv166 = null;
    try { _lv166 = JSON.parse(localStorage.getItem('zahar_sub_violations') || 'null'); } catch (eLv166) { _lv166 = null; }
    if (!Array.isArray(_lv166) && Array.isArray(window.zahar_sub_violations)) _lv166 = window.zahar_sub_violations;
    _violBase166 = Array.isArray(_lv166) ? _lv166.length : 0;
  } catch (eGv166) { _violBase166 = 0; } /* №166: база нарушенийъ до теста */
  function _gSub162() {
    return (window.__zaharListener125 && window.__zaharListener125.sub) ||
      (window.zaharListener && window.zaharListener.state && window.zaharListener.state.lockedSub) || null;
  }
  function _step162() {
    if (_idx162 >= _steps162.length) {
      var _violNow166 = _violBase166;
      try {
        var _lv166b = null;
        try { _lv166b = JSON.parse(localStorage.getItem('zahar_sub_violations') || 'null'); } catch (eLv166b) { _lv166b = null; }
        if (!Array.isArray(_lv166b) && Array.isArray(window.zahar_sub_violations)) _lv166b = window.zahar_sub_violations;
        _violNow166 = Array.isArray(_lv166b) ? _lv166b.length : 0;
      } catch (eGv166b) { _violNow166 = _violBase166; }
      var _ok162 = (_log162.length === 4) && _log162.every(function (x) { return x.sub === 'temp'; }) && _violNow166 <= _violBase166; /* №166: канонъ v1.1 — строго temp на каждомъ шагѣ и безъ новыхъ нарушеній */
      console.log('[zahar_embed] №162 Гольд-тестъ: ' + (_ok162
        ? 'ПРОЙДЕНЪ — четыре шага, sub=temp, нарушеній не прибавилось (' + _violNow166 + '/' + _violBase166 + '): ' + _log162.map(function (x) { return x.step + '=' + x.sub; }).join(', ')
        : 'НЕ ПРОЙДЕНЪ: ' + JSON.stringify(_log162)));
      try { if (window.zaharListener) window.zaharListener.clear(); } catch (eGT162) {}
      return _ok162;
    }
    var _q162 = _steps162[_idx162++];
    try {
      var _r162 = window.ZAHAR_ASK(_q162, function () {});
      if (_r162 && typeof _r162.then === 'function') {
        _r162.then(function () {
          _log162.push({ step: _q162, sub: _gSub162() });
          console.log('[zahar_embed] №162 Гольд-тестъ: шагъ «' + _q162 + '» → sub=' + _gSub162());
          setTimeout(_step162, 250);
        }, function () { setTimeout(_step162, 250); });
        return;
      }
      _log162.push({ step: _q162, sub: _gSub162() });
      console.log('[zahar_embed] №162 Гольд-тестъ: шагъ «' + _q162 + '» → sub=' + _gSub162());
      setTimeout(_step162, 250);
    } catch (eGT162b) { setTimeout(_step162, 250); }
  }
  console.log('[zahar_embed] №162: запускъ Гольд-теста цепочки ЗАВТРА→ВЧЕРА→СЕГОДНЯ (четыре шага, одинъ sub)...');
  _step162();
  return 'Гольд-тестъ запущенъ — итогъ въ консоли.';
};


var _callDepth172 = 0; /* №172: глубина рекурсіи ZAHAR_ASK (модульный счётчикъ) */
function tryHook() {
  if (typeof window.ZAHAR_ASK === 'function' && !window.ZAHAR_ASK.__zahar_patched) {
    const orig = window.ZAHAR_ASK;
    if (orig.__zaharEmbedWrapped172) return false; /* №172: не оборачиваемъ самъ себя */
    const wrapped = async function (text, cb) { /* №171: async — ранній return изъятъ, семантика всегда достижима */
      /* №172: предохранитель безконечной рекурсіи (Render process gone) */
      ++_callDepth172;
      if (_callDepth172 > 6) { /* №184: порогъ поднятъ съ 2 до 6 — внутренніе рекурсивныя вызовы zaharTimeFollow102 не ложно срабатываютъ */
        console.warn(TAG, '№172: глубина рекурсіи — линія перегружена, безопасный ответъ');
        var _safe172 = 'Простите, линія перегружена — повторите депешу черезъ минуту.';
        try { if (typeof cb === 'function') cb(_safe172); } catch (e172) {}
        return _safe172;
      }
      try { /* №172: всё тело — подъ стражемъ глубины */
      const t = String(window.ZaharCanonState ? window.ZaharCanonState.normalizeInput(String(text || '')) : (text || '')); /* №166: единый входъ */
      try { window.__zaharLastLayer = 'lamp1-layered'; } catch (eLL161) {} /* №161: дефолт хода — слоеный конвейер */
      var _emitGW160 = function (r) { /* №160: выпускъ обходного отвѣта наружу */
        if (!r) return null;
        if (typeof cb === 'function') { try { cb(r); } catch (eEmit160) {} }
        return r;
      };
      var _self154 = this;      /* №210А: прямой контрактъ Брокгауза на самом входѣ обёртки — прежде Лампы-1, лексики и звериного отбойника (шаг 228) */
      try {
        if (/(?:^|[^а-яёіѣ])брокгауз/i.test(t) && window.ZAHAR_PHRASES && Array.isArray(window.ZAHAR_PHRASES.BROCKHAUS_1896_206) && window.ZAHAR_PHRASES.BROCKHAUS_1896_206.length) {
          window.__zaharBrkTick208 = ((window.__zaharBrkTick208 || 0) + 1);
          var _brk210 = window.ZAHAR_PHRASES.BROCKHAUS_1896_206[(window.__zaharBrkTick208 - 1) % window.ZAHAR_PHRASES.BROCKHAUS_1896_206.length];
          var _ff210 = function (_s) { return (typeof zaharFemFill119 === 'function') ? zaharFemFill119(_s) : _s; };
          var _we210 = function (_s) { return (typeof withEpilog === 'function') ? withEpilog(_s) : _s; };
          var _bo210 = _we210(_ff210(String(_brk210 || '')));
          if (_bo210 && String(_bo210).trim() && String(_bo210).trim().toLowerCase() !== 'null') {
            try { window.__zaharLastLayer = 'lamp1-brockhaus210'; } catch (eBk210) {}
            return _emitGW160(_bo210);
          }
        }
      } catch (eBrkIn210) {}
      /* №211А: новолуніе/полнолуніе — Шина 6 на входѣ диспетчера, ДО MoE и словаря */
      try {
        if (/(?:^|[^а-яёіѣ])(?:новолун|полнолун)/i.test(t) && typeof window.zaharMoonDates211 === 'function') {
          try { if (typeof window.zaharBusOpen === 'function') window.zaharBusOpen(6); } catch (eBus6211) {}
          try { window.__zaharLastLayer = 'lamp1-moondates211'; } catch (eMdL211) {}
          try {
            window.__zaharTopicCtx102 = { topic: 'sky', sub: 'moon_dates', ts: Date.now(), turn: (window.__zaharTurn59e || 0) };
          } catch (eMdC211) {}
          var _md211 = window.zaharMoonDates211(t);
          if (_md211 && typeof _md211.then === 'function') { _md211 = await _md211.then(function (rM211) { return rM211; }, function () { return null; }); }
          var _mdS211 = (_md211 && typeof _md211 === 'object') ? (_md211.text || _md211.reply || _md211.message || '') : String(_md211 || '');
          if (String(_mdS211).trim()) {
            var _mdF211 = (typeof zaharFemFill119 === 'function') ? zaharFemFill119(_mdS211) : _mdS211;
            var _mdW211 = (typeof withEpilog === 'function') ? withEpilog(_mdF211) : _mdF211;
            return _emitGW160(_mdW211);
          }
        }
      } catch (eMd211) {}
      /* №211А: мечта Захара — прямой контракт до custom (шаг 196) */
      try {
        if (/(?:о\s+ч[её]м\s+(?:ты\s+)?мечта|какая\s+у\s+(?:тебя|вас)\s+мечта|твоя\s+мечта)/i.test(t)) {
          var _drP211 = null;
          try {
            if (window.ZAHAR_PHRASES) {
              if (Array.isArray(window.ZAHAR_PHRASES.DREAM) && window.ZAHAR_PHRASES.DREAM.length) _drP211 = window.ZAHAR_PHRASES.DREAM;
              else if (Array.isArray(window.ZAHAR_PHRASES.DREAMS) && window.ZAHAR_PHRASES.DREAMS.length) _drP211 = window.ZAHAR_PHRASES.DREAMS;
              else if (Array.isArray(window.ZAHAR_PHRASES.ZAHAR_DREAM) && window.ZAHAR_PHRASES.ZAHAR_DREAM.length) _drP211 = window.ZAHAR_PHRASES.ZAHAR_DREAM;
              else if (typeof window.ZAHAR_PHRASES.DREAM === 'string' && window.ZAHAR_PHRASES.DREAM.trim()) _drP211 = [window.ZAHAR_PHRASES.DREAM];
            }
          } catch (eDrP211) {}
          if (_drP211 && _drP211.length) {
            window.__zaharDrTick211 = ((window.__zaharDrTick211 || 0) + 1);
            var _drS211 = String(_drP211[(window.__zaharDrTick211 - 1) % _drP211.length] || '');
            if (_drS211.trim()) {
              var _drF211 = (typeof zaharFemFill119 === 'function') ? zaharFemFill119(_drS211) : _drS211;
              var _drW211 = (typeof withEpilog === 'function') ? withEpilog(_drF211) : _drF211;
              try { window.__zaharLastLayer = 'lamp1-dream211'; } catch (eDrL211) {}
              return _emitGW160(_drW211);
            }
          }
          /* пул мечты не найденъ — честный провалъ внизъ, Законъ №0 не нарушенъ */
        }
      } catch (eDr211) {}
      /* №212Б: прямые контракты Лампы-1 — даты друзей, рожденья, барометръ, трактиръ, рыба, «как дела», «на мороз потянуло» (до orig/custom/tales/lex) */
      var _put212 = function (ans) {
        var _f212 = (typeof zaharFemFill119 === 'function') ? zaharFemFill119(ans) : ans;
        var _w212 = (typeof withEpilog === 'function') ? withEpilog(_f212) : _f212;
        try { window.__zaharLastLayer = 'lamp1-direct212'; } catch (ePut212) {}
        return _emitGW160(_w212);
      };
      /* шаг 264: запись и вывод дат друзей и родных — выше tales и святцев */
      try {
        var _qFd212 = String(t || '');
        var _fd212 = '';
        if (typeof window.zaharFriendsDates212 === 'function') {
          try { _fd212 = window.zaharFriendsDates212(_qFd212) || ''; } catch (eFd212) { _fd212 = ''; }
        }
        if (String(_fd212).trim()) { return _put212(_fd212); }
      } catch (eDirect212a) {}
      /* шаг 262: разговорное «рожденья»/«др» — счётчик дней, не байка про печёные яблоки */
      try {
        var _qBd212 = String(t || '');
        var _bdRe212 = /рожден[иіьяею]|(?:^|[^а-яёіѣ])др(?=$|[^а-яёіѣ])/i;
        var _bdRe213 = /(?:сколько\s+(?:осталось\s+)?дней\s+до.*рожден[иьяею]|когда\s+(?:мой\s+)?день\s+рожден[иьяею])/i;
        if ((_bdRe212.test(_qBd212) && /сколько|остал|до\s+моего|до\s+моей/i.test(_qBd212)) || _bdRe213.test(_qBd212)) {
          var _bd212 = '';
          if (typeof window.zaharHolidayCount192 === 'function') {
            try { _bd212 = window.zaharHolidayCount192(_qBd212) || ''; } catch (eHc212) { _bd212 = ''; }
            if (_bd212 && typeof _bd212.then === 'function') { _bd212 = await _bd212.then(function (rH212) { return rH212; }, function () { return ''; }); }
          }
          if (String(_bd212).trim()) { return _put212(_bd212); }
          try { window.__zaharLamp1Decision154 = { q: _qBd212, route: 'enc', conf: 100, pins: [8], warm: window.__zaharActiveThread154, turn: (window.__zaharTurn59e || 0) }; } catch (eEnc212) {}
        }
      } catch (eDirect212b) {}
      /* шаг 79: барометръ/гигрометръ/термометръ/флюгеръ — словарь, не погода */
      try {
        var _qBar212 = String(t || '');
        if (/^(?:что\s+такое|что\s+за|что\s+значит|как\s+устроен)\s+барометр(?![а-яёіѣ])/i.test(_qBar212)) {
          var _bar212 = '';
          if (typeof window.dictAnswer88 === 'function') {
            try {
              _bar212 = window.dictAnswer88('что такое барометр');
              if (_bar212 && typeof _bar212.then === 'function') { _bar212 = await _bar212.then(function (rB212) { return rB212; }, function () { return ''; }); }
            } catch (eBar88212) { _bar212 = ''; }
          }
          if (!String(_bar212 || '').trim() && typeof window.zaharDictArticle126 === 'function') {
            try {
              _bar212 = window.zaharDictArticle126('барометр');
              if (_bar212 && typeof _bar212.then === 'function') { _bar212 = await _bar212.then(function (rB212) { return rB212; }, function () { return ''; }); }
            } catch (eBar212) { _bar212 = ''; }
          }
          if (_bar212 && typeof _bar212 === 'object') { _bar212 = _bar212.text || _bar212.reply || _bar212.message || ''; }
          if (String(_bar212 || '').trim()) { return _put212(_bar212); }
          try { window.__zaharLamp1Decision154 = { q: _qBar212, route: 'enc', conf: 100, pins: [8], warm: window.__zaharActiveThread154, turn: (window.__zaharTurn59e || 0) }; } catch (eBarEnc212) {}
        }
      } catch (eDirect212c) {}
      /* шаги 50 и 96: новости трактира — прямой пул, не приглашение на воскресенье */
      try {
        var _qTr212 = String(t || '');
        if (/новост[а-яёіѣ]+\s+в\s+трактир|что\s+нового\s+в\s+трактир/i.test(_qTr212)) {
          var _pool212 = null;
          try { if (typeof window.zaharTraktirPool149 === 'function') { _pool212 = window.zaharTraktirPool149(); } } catch (eTrP212) { _pool212 = null; }
          if (_pool212 == null) {
            try { _pool212 = window.TRAKTIR_NEWS190 || (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.TRAKTIR_NEWS190) || null; } catch (eTrP212b) { _pool212 = null; }
          }
          if (_pool212 && _pool212.length) {
            var _tPrev212 = window.__zaharTraktirCtx148 || null;
            var _idx212 = (_tPrev212 && typeof _tPrev212.idx === 'number' && ((window.__zaharTurn59e || 0) - (_tPrev212.turn || 0)) <= 1) ? ((_tPrev212.idx + 1) % _pool212.length) : 0;
            var _rep212 = String(_pool212[_idx212] || '');
            if (_rep212.trim()) {
              try { window.__zaharTraktirCtx148 = { turn: (window.__zaharTurn59e || 0), ts: Date.now(), idx: _idx212 }; } catch (eTrCtx212) {}
              return _put212(_rep212);
            }
          }
        }
      } catch (eDirect212d) {}
      /* шаг 97: «ещё» — следующая реплика трактирных новостей по свежему следу */
      try {
        var _qMore212 = String(t || '').trim();
        if (/^ещ[её]\s*[?!.]*$/i.test(_qMore212)) {
          var _tCtxM212 = window.__zaharTraktirCtx148;
          if (_tCtxM212 && ((window.__zaharTurn59e || 0) - (_tCtxM212.turn || 0)) <= 1) {
            var _poolM212 = null;
            try { if (typeof window.zaharTraktirPool149 === 'function') { _poolM212 = window.zaharTraktirPool149(); } } catch (eTrPm212) { _poolM212 = null; }
            if (_poolM212 == null) {
              try { _poolM212 = window.TRAKTIR_NEWS190 || (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.TRAKTIR_NEWS190) || null; } catch (eTrPm212b) { _poolM212 = null; }
            }
            if (_poolM212 && _poolM212.length) {
              var _iM212 = (_tCtxM212.idx + 1) % _poolM212.length;
              var _rM212 = String(_poolM212[_iM212] || '');
              if (_rM212.trim()) {
                try { window.__zaharTraktirCtx148 = { turn: (window.__zaharTurn59e || 0), ts: Date.now(), idx: _iM212 }; } catch (eTrCtxM212) {}
                return _put212(_rM212);
              }
            }
          }
        }
      } catch (eDirect212e) {}
      /* шаг 99: «а у судака/щуки/…» — рыбная цепочка, словарная статья о рыбе исключена */
      try {
        var _qFish212 = String(t || '').trim();
        if (/^а\s+у\s+(?:судак|щук|налим|окун|лещ|сорог|карас|ерш|нельм|хариус|таймен|стерляд|пеляд|яз|елц)/i.test(_qFish212) && typeof window.zaharFishReply === 'function') {
          try {
            var _fr212 = window.zaharFishReply('клёв ' + _qFish212);
            if (_fr212 && typeof _fr212.then === 'function') { _fr212 = await _fr212.then(function (rF212) { return rF212; }, function () { return null; }); }
            var _fs212 = (_fr212 && typeof _fr212 === 'object') ? (_fr212.text || _fr212.reply || _fr212.message || '') : String(_fr212 || '');
            if (String(_fs212).trim()) { return _put212(_fs212); }
          } catch (eFish212) {}
        }
      } catch (eDirect212f) {}
      /* шаг 207: «стоит ли сегодня идти с удочкой» — сводка клёва, не похвала снасти */
      try {
        var _qRod212 = String(t || '');
        if (/стоит\s+ли\s+(?:сегодня\s+)?идти\s+с\s+удочк/i.test(_qRod212) && typeof window.zaharKlevReply === 'function') {
          try {
            var _kr212 = window.zaharKlevReply('какой сегодня клёв');
            if (_kr212 && typeof _kr212.then === 'function') { _kr212 = await _kr212.then(function (rK212) { return rK212; }, function () { return null; }); }
            var _ks212 = (_kr212 && typeof _kr212 === 'object') ? (_kr212.text || _kr212.reply || _kr212.message || '') : String(_kr212 || '');
            if (String(_ks212).trim()) { return _put212(_ks212); }
          } catch (eRod212) {}
        }
      } catch (eDirect212g) {}
      /* шаг 155: «как дела» — пул HOW_ARE до custom (не механика аппарата Юза) */
      try {
        var _qHow212 = String(t || '').trim();
        if (/^(?:как\s+дела|как\s+жизнь|как\s+служба|как\s+поживаешь)[?!.]*$/i.test(_qHow212)) {
          var _howP212 = null;
          try { _howP212 = (window.ZAHAR_PHRASES && (window.ZAHAR_PHRASES.HOW_ARE || window.ZAHAR_PHRASES.HOW_ARE_YOU)) || null; } catch (eHow212) { _howP212 = null; }
          if (_howP212 && _howP212.length) {
            try { window.__zaharHowTick212 = ((window.__zaharHowTick212 || 0) + 1); } catch (eHowT212) {}
            var _howS212 = String(_howP212[(window.__zaharHowTick212 - 1) % _howP212.length] || '');
            if (_howS212.trim()) { return _put212(_howS212); }
          }
        }
      } catch (eDirect212h) {}
      /* шаг 265: «на мороз потянуло» — фронт погоды по приборам станции */
      try {
        var _qMor212 = String(t || '');
        if (/(?:на\s+мороз\s+потянул|морозом\s+потянул|морозец\s+прижал|стужей\s+потянул|холодом\s+потянул|подмораживает)/i.test(_qMor212) && window.zaharWeatherFront && typeof window.zaharWeatherFront.handle === 'function') {
          try {
            var _mor212 = window.zaharWeatherFront.handle(_qMor212);
            if (_mor212 && typeof _mor212.then === 'function') { _mor212 = await _mor212.then(function (rM212) { return rM212; }, function () { return null; }); }
            var _morS212 = (_mor212 && typeof _mor212 === 'object') ? (_mor212.text || _mor212.reply || _mor212.message || '') : String(_mor212 || '');
            if (String(_morS212).trim()) { return _put212(_morS212); }
          } catch (eMor212) {}
        }
      } catch (eDirect212i) {}

      /* №210А: односложные «Вчера / Сегодня / Завтра» — всегда сперва zaharTimeFollow102, не пуская въ общий orig */
      try {
        var _tT210 = String(t || '').trim();
        if (_tT210.length <= 22 && /^(?:а\s+)?(?:вчера|сегодня|нынч[еѣ]|завтра|послезавтра)\s*[?!.]*$/i.test(_tT210) && typeof window.zaharTimeFollow102 === 'function') {
          /* №213Б, шаг 25: «Сегодня/Нынче» после погоды — живая сводка со станціи, не отбойник */
          try {
            if (/^(?:а\s+)?(?:сегодня|нынч[еѣ])\s*[?!.]*$/i.test(_tT210)) {
              var _wxOff213 = null;
              try { _wxOff213 = window.__zaharTopicCtx102 || null; } catch (eTC213a) { _wxOff213 = null; }
              if (!_wxOff213 && window.ZaharCanonState && window.ZaharCanonState.topicCtx) { try { _wxOff213 = window.ZaharCanonState.topicCtx; } catch (eTC213b) { _wxOff213 = null; } }
              if (_wxOff213 && String(_wxOff213.topic || '') === 'weather' && (!String(_wxOff213.sub || '') || String(_wxOff213.sub) === 'general') && window.zaharWeatherFront && typeof window.zaharWeatherFront.answerWeather === 'function') {
                var _aw213 = window.zaharWeatherFront.answerWeather();
                var _awR213 = await Promise.resolve(_aw213).then(function (rA213) { return rA213; }, function () { return null; });
                var _awS213 = (_awR213 && typeof _awR213 === 'object') ? (_awR213.text || _awR213.reply || _awR213.message || '') : String(_awR213 || '');
                if (String(_awS213).trim()) {
                  var _awF213 = (typeof zaharFemFill119 === 'function') ? zaharFemFill119(_awS213) : _awS213;
                  try { window.__zaharLastLayer = 'lamp1-weather-today213'; } catch (eAw213) {}
                  return _emitGW160(_awF213);
                }
              }
            }
          } catch (eAwOuter213) {}
          var _tf210 = window.zaharTimeFollow102(t);
          if (_tf210 && typeof _tf210.then === 'function') { _tf210 = await _tf210.then(function (rT210) { return rT210; }, function () { return null; }); }
          var _tfS210 = (_tf210 && typeof _tf210 === 'object') ? (_tf210.text || _tf210.reply || _tf210.message || '') : String(_tf210 || '');
          if (String(_tfS210).trim()) {
            var _tfF210 = (typeof zaharFemFill119 === 'function') ? zaharFemFill119(_tfS210) : _tfS210;
            try { window.__zaharLastLayer = 'lamp1-timefollow210'; } catch (eTf210) {}
            return _emitGW160(_tfF210);
          }
        }
      } catch (eTw210) {}

      /* №171: входъ Лампы-1 — ждемъ решенія и слушателя прежде orig */
      var _entryP154 = (typeof window.zaharLamp1Entry154 === 'function') ? window.zaharLamp1Entry154(t) : null;
      try { if (_entryP154 && typeof _entryP154.then === 'function') { await _entryP154; } } catch (eEntry171) {}
      /* №160: прямой шлюзъ — единая проверка прежде orig */
      try {
        var _lisGW160 = window.__zaharActiveThread154;
        if (_lisGW160 && _lisGW160.bypass === true &&
            typeof window.zaharExecuteListener160 === 'function' &&
            typeof window.zaharIsTimeRef160 === 'function' &&
            ((window.__zaharTurn59e || 0) - (Number(_lisGW160.turn) || 0)) <= 1 &&
            window.zaharIsTimeRef160(t)) {
          var _direct160 = window.zaharExecuteListener160(t, _lisGW160);
          if (_direct160 && typeof _direct160.then === 'function') {
            _direct160 = await _direct160.then(function (rG160) { return rG160; }, function () { return null; });
          }
          var _outGW160 = _emitGW160(_direct160);
          if (_outGW160) return _outGW160;
        }
      } catch (eGW160) {}
      /* №198А: прямой контрактный вызов профильных шин изъ Лампы-1 — прежде проваливанія в общий разговорный чатъ (orig):
         Шина 7 (route === 'river') → window.ZAHAR_RIVER_ASK; Шина 6 (route === 'sky' + слово /кульминац/i) → window.zaharCulmReply136 */
      try {
        var _D198A = window.__zaharLamp1Decision154;
        if (_D198A && _D198A.route && String(_D198A.route) !== 'неизвѣстно' && String(_D198A.q) === String(t)) {
          var _rt198A = String(_D198A.route);
          var _busOk198A = function (p) { try { return (typeof window.zaharBusOpen !== 'function') || window.zaharBusOpen(p); } catch (eBus198A) { return true; } };
          /* №208А: прямой контрактъ пуловъ №206 — метель и Брокгаузъ, прежде профильных шин (до orig) */
          try {
            var _qz208 = String(t || '');
            var _ff208 = function (_s) { return (typeof zaharFemFill119 === 'function') ? zaharFemFill119(_s) : _s; };
            var _we208 = function (_s) { return (typeof withEpilog === 'function') ? withEpilog(_s) : _s; };
            if (/(?:метел|вьюг|буран|пург)/i.test(_qz208) && window.ZAHAR_PHRASES && Array.isArray(window.ZAHAR_PHRASES.BLIZZARD_FORECAST_206) && window.ZAHAR_PHRASES.BLIZZARD_FORECAST_206.length) {
              window.__zaharBlzTick208 = ((window.__zaharBlzTick208 || 0) + 1);
              var _blz208 = window.ZAHAR_PHRASES.BLIZZARD_FORECAST_206[(window.__zaharBlzTick208 - 1) % window.ZAHAR_PHRASES.BLIZZARD_FORECAST_206.length];
              var _bo208 = _we208(_ff208(String(_blz208 || '')));
              if (_bo208 && String(_bo208).trim() && String(_bo208).trim().toLowerCase() !== 'null') return _bo208;
            }

          } catch (ePl206_208) {}
          if (_rt198A === 'river' && _busOk198A(7) && typeof window.ZAHAR_RIVER_ASK === 'function') {
            var _riv198A = null;
            try { _riv198A = window.ZAHAR_RIVER_ASK(t); } catch (eRiv198A) { _riv198A = null; }
            if (_riv198A && typeof _riv198A.then === 'function') { _riv198A = await _riv198A.then(function (r198A) { return r198A; }, function () { return null; }); }
            if (_riv198A && typeof _riv198A === 'string' && _riv198A.trim()) {
              console.info(TAG, '№198А: прямой контрактный вызов Шины 7 (river) — ZAHAR_RIVER_ASK ответил, к общему чату не проваливаемся');
              try { window.__zaharLastLayer = 'river-direct-198A'; } catch (eLL198A) {}
              return withEpilog(typeof window.zaharFemFill119 === 'function' ? window.zaharFemFill119(_riv198A) : _riv198A); /* №203А: фем-заполнение речного ответа */
            }
          }
          /* №204А (П.5, шаги 93 и 222): прямой контракт трактира из Лампы-1 — прежде общихъ темъ */
          if ((_rt198A === 'traktir' || /(?:пошли|пойдем|сходим|заглянем|ид[её]м)\s+в\s+трактир/i.test(t)) && _busOk198A(8) && typeof window.zaharTavernReply112 === 'function') {
            try { window.__zaharTopicCtx102 = null; } catch (eTav204a) {}
            try { window.ZAHAR_LASTREPL69 = 'трактиръ'; } catch (eTav204b) {}
            try { window.__zaharTavernTick194 = (window.__zaharTurn59e || 0); } catch (eTav204c) {}
            var _tav204 = null;
            try { _tav204 = window.zaharTavernReply112(); } catch (eTav204d) { _tav204 = null; }
            if (_tav204 && typeof _tav204.then === 'function') { _tav204 = await _tav204.then(function (r204t) { return r204t; }, function () { return null; }); }
            if (_tav204 && typeof _tav204 === 'string' && _tav204.trim()) {
              console.info(TAG, '№204А: прямой контракт трактира из Лампы-1 — zaharTavernReply112 ответил, к общему чату не проваливаемся');
              try { window.__zaharLastLayer = 'tavern-direct-204'; } catch (eLL204t) {}
              return withEpilog(typeof window.zaharFemFill119 === 'function' ? window.zaharFemFill119(_tav204) : _tav204);
            }
          }
          if (_rt198A === 'sky' && /кульминац/i.test(t) && _busOk198A(6) && typeof window.zaharCulmReply136 === 'function') {
            var _culm198A = null;
            try { _culm198A = window.zaharCulmReply136(t); } catch (eCulm198A) { _culm198A = null; }
            if (_culm198A && typeof _culm198A.then === 'function') { _culm198A = await _culm198A.then(function (r198Ab) { return r198Ab; }, function () { return null; }); }
            if (_culm198A && typeof _culm198A === 'string' && _culm198A.trim()) {
              console.info(TAG, '№198А: прямой контрактный вызов Шины 6 (sky/кульминац) — zaharCulmReply136 ответил, к общему чату не проваливаемся');
              try { window.__zaharLastLayer = 'sky-direct-198A'; } catch (eLL198Ab) {}
              return withEpilog(typeof window.zaharFemFill119 === 'function' ? window.zaharFemFill119(_culm198A) : _culm198A);
            }
          }
          /* №205А (шаг 108): прямой контракт Шины 6 (sky) — общий вопрос «какие звёзды видны» */
          if (_rt198A === 'sky' && _busOk198A(6) && typeof window.zaharSkyGuard77 === 'function') {
            var _sky205A = null;
            try { _sky205A = window.zaharSkyGuard77(t); } catch (eSky205A) { _sky205A = null; }
            if (_sky205A && typeof _sky205A.then === 'function') { _sky205A = await _sky205A.then(function (r205A) { return r205A; }, function () { return null; }); }
            if (_sky205A && typeof _sky205A === 'string' && _sky205A.trim()) {
              console.info(TAG, '№205А: прямой контрактный вызов Шины 6 (sky) — zaharSkyGuard77 ответил, к общему чату не проваливаемся');
              try { window.__zaharLastLayer = 'sky-direct-205A'; } catch (eLL205A) {}
              return withEpilog(typeof window.zaharFemFill119 === 'function' ? window.zaharFemFill119(_sky205A) : _sky205A);
            }
          }
          if (_rt198A === 'enc' && /примет[аы]/i.test(t) && !/(?:\d)|(?:январ)|(?:феврал)|(?:март)|(?:апрел)|(?:и[ю]н)|(?:и[ю]л)|(?:август)|(?:сентябр)|(?:октябр)|(?:ноябр)|(?:декабр)/i.test(t) && typeof window.zaharOmenToday199 === 'function') {
            var _om200 = null;
            try { _om200 = window.zaharOmenToday199(t); } catch (eOm200) { _om200 = null; }
            if (_om200 && typeof _om200.then === 'function') { _om200 = _om200.then(function (rOm200) { return rOm200; }, function () { return null; }); }
            if (_om200 && typeof _om200 === 'string' && _om200.trim()) {
              console.info(TAG, '№200Б: прямой омен-маршрутъ (enc/приметы) — zaharOmenToday199 ответил, к общему чату не проваливаемся');
              try { window.__zaharLastLayer = 'omen-direct-200'; } catch (eLL200) {}
              return withEpilog(typeof window.zaharFemFill119 === 'function' ? window.zaharFemFill119(_om200) : _om200);
            }
          }
          /* №201Б П.3/П.5г: «что это за праздник» по свежему следу Пасхи — прямой вызов статьи, не лексический отказъ */
          if (_rt198A === 'enc' && /(?:что\s+это\s+за\s+праздник|что\s+за\s+праздник|расскажи\s+про\s+него|что\s+это\s+такое)/i.test(t) && window.__zaharHolMem200 && window.__zaharHolMem200.name && ((window.__zaharTurn59e || 0) - (window.__zaharHolMem200.turn || 0)) <= 2 && typeof window.zaharTopicAnswer200 === 'function') {
            var _holR201 = null;
            try { _holR201 = window.zaharTopicAnswer200(window.__zaharHolMem200.name); } catch (eHol201) { _holR201 = null; }
            if (_holR201 && typeof _holR201 === 'string' && _holR201.trim()) {
              console.info(TAG, '№201Б: прямой праздник-маршрутъ (enc) — zaharTopicAnswer200 ответил, к общему чату не проваливаемся');
              try { window.__zaharLastLayer = 'holiday-direct-201'; } catch (eLL201) {}
              return withEpilog(typeof window.zaharFemFill119 === 'function' ? window.zaharFemFill119(_holR201) : _holR201);
            }
          }
        }
      } catch (eDir198A) {}
      /* №171: orig — дожидаемся слоя (Promise или сразу) */
      /* №172: orig не есть наша же обёртка */
      var layered = (orig !== wrapped && orig !== window.ZAHAR_ASK) ? orig.call(_self154, text) : null;
      /* №213Б, шаг 226: отсечка 1500 мс на file:// — редкие слова вроде «глуздъ» не висят 4017 мс */
      if (typeof location !== 'undefined' && location.protocol === 'file:' && layered && typeof layered.then === 'function') {
        var _race213 = null;
        try {
          _race213 = await Promise.race([
            layered.then(function (r226) { return r226; }, function (e226) { console.warn(TAG, 'слой споткнулся:', e226 && e226.message ? e226.message : e226); return null; }),
            new Promise(function (res226) { setTimeout(function () { res226('__zaharTimeout213__'); }, 1500); })
          ]);
        } catch (eR226) { _race213 = null; }
        if (_race213 === '__zaharTimeout213__') {
          var _hr226 = (typeof window.zaharHonestRefusal119 === 'function') ? window.zaharHonestRefusal119(text) : '';
          if (_hr226 && typeof _hr226.then === 'function') { _hr226 = await _hr226.then(function (r226b) { return r226b; }, function () { return ''; }); }
          var _hrS226 = (_hr226 && typeof _hr226 === 'object') ? (_hr226.text || _hr226.reply || _hr226.message || '') : String(_hr226 || '');
          return withEpilog((typeof zaharFemFill119 === 'function') ? zaharFemFill119(_hrS226) : _hrS226);
        }
        layered = _race213;
      } else if (layered && typeof layered.then === 'function') {
        layered = await layered.then(function (rL171) { return rL171; }, function (eL171) {
          console.warn(TAG, 'слой споткнулся:', eL171 && eL171.message ? eL171.message : eL171);
          return null;
        });
      }
      /* правка №80: семантика работаетъ всегда (вариантъ Б) — страж рамки снятъ.
         Если станція не записана — къ репликамъ семантики добавляется нейтральный хвостъ. */
      var __noStation = !(mem.notebook && mem.notebook.station);
      if (__noStation) console.log(TAG, 'станція не записана — семантика отвечает нейтрально (хвостъ-подсказка)');
      /* №171: слой ответил самъ — семантика молчитъ */
      if (layered !== null && layered !== undefined && layered !== '') {
        console.log(TAG, 'слой ответил сам — семантика молчит');
        return withEpilog(layered);
      }
      /* №59.5/№171: слой промолчалъ — семантический роутер добираетъ (путь восстановленъ) */
      console.log(TAG, 'слой промолчал — семантика добирает');
      const q = normalize(zaharEnrichQuery(t));
      const t0 = nowMs();
            const semanticAnswer = function () {
        if (state.ready !== true) { console.warn(TAG, '№208А: семантика ещё не встала — честный отказ'); return Promise.resolve((typeof window.zaharHonestRefusal119 === 'function') ? window.zaharHonestRefusal119(q) : null); }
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
      /* №205А: предохранитель таймаута 1500 мс на file:// — семантика и эмбеддингъ embed(q) въ одномъ заборѣ (шаги 226 и 229) */
      if (location.protocol === 'file:') {
        var _toDone205 = false;
        var _sem205A = null;
        try { _sem205A = (typeof semanticAnswer === 'function') ? semanticAnswer() : Promise.resolve(null); } catch (eSem205) { _sem205A = Promise.resolve(null); }
        if (_sem205A && typeof _sem205A.then !== 'function') _sem205A = Promise.resolve(_sem205A);
        var _race205A = Promise.race([
          _sem205A.then(function (_x205) { _toDone205 = true; return _x205; }),
          new Promise(function (_res205) { setTimeout(function () { _res205(null); }, 1500); })
        ]).then(function (_x205) {
          if (_toDone205) return _x205;
          console.warn(TAG, '№205А: file:// — семантика/эмбеддингъ не ответили за 1500 мс — честный отказъ');
          return (typeof window.zaharHonestRefusal119 === 'function') ? window.zaharHonestRefusal119(t) : null;
        }, function () { return null; });
        return _race205A.then(function (x) { try { if (x) window.__zaharLastLayer = 'semantic'; } catch (eLS161) {} return withEpilog(x); });
      }
      return semanticAnswer().then(function (x) { try { if (x) window.__zaharLastLayer = 'semantic'; } catch (eLS161) {} return withEpilog(x); });
      } finally { --_callDepth172; } /* №172: декрементъ на любомъ выходѣ */
    };
    wrapped.__zahar_patched = true;
    wrapped.__zaharEmbedWrapped172 = true; /* №172: маркер обёртки — embed не оборачиваетъ самъ себя */
    window.ZAHAR_ASK = wrapped;
    console.log(TAG, 'хук на ZAHAR_ASK всталъ (контракт №37: ответ — обещаніемъ)');
    return true;
  }
  return false;
}

const hookTimer = setInterval(function () {
  if (tryHook()) clearInterval(hookTimer); /* №184: хукъ всталъ — таймеръ гасимъ, консоль не спамимъ */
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
  2: ['stars','words','fem','tail','tape','packet_prep','note','orth','tales'],
  3: ['dict','brain'],
  4: ['profile','phrases'],
  5: ['shelves','custom','hunt'],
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
  name: [2, 4, 8], greeting: [2, 4, 8], chat: [2, 4, 8], news: [2, 4, 5, 8], diag: [2, 4, 8], tea: [2, 4, 8],
  opinion: [2, 4, 8], refusal: [2, 4, 8],
  topic140: [2, 4, 5, 6, 8, 9], /* №142: темы №140 — шины 4, 5, 8, 9 съ дежурной 2 */
  'неизвѣстно': [2, 3, 4, 5, 6, 7, 8, 9] /* №126: вееръ по всѣмъ рабочимъ шинамъ */
};
window.zaharRoutePins119 = function (route) {
  try {
    var r = (window.ZAHAR_RPIN119 || {})[String(route || '')];
    if (r && r.length) return r.slice();
    return (window.ZAHAR_RPIN119 || {})['неизвѣстно'].slice();
  } catch (eR119) { return [2, 3, 4, 5, 6, 7, 8, 9]; }
};
/* №196/№198А: единственный канонъ релейного ключа — безусловное присвоеніе, канон проверен по ТЗ №198А (алиас-заглушки прочихъ слоевъ изъяты) */
window.zaharBusOpen = function (pin) {
  try {
    var _d196 = window.__zaharLamp1Decision154;
    var _turn196 = window.__zaharTurn59e || 0;
    if (!_d196 || Number(_d196.turn) !== _turn196) return true; /* решенья нѣтъ или устарѣло — шины открыты */
    if (String(_d196.route || '') === 'неизвѣстно') return true; /* вееръ */
    var _pins196 = (_d196.pins && _d196.pins.indexOf) ? _d196.pins : window.zaharRoutePins119(_d196.route);
    var _p196 = Number(pin) || 0;
    if (_p196 === 8 && (_pins196.indexOf(3) >= 0 || _pins196.indexOf(4) >= 0 || _pins196.indexOf(5) >= 0 || _pins196.indexOf(6) >= 0)) return true; /* №196: делегаты 3/4/5/6 открываютъ Шину 8 */
    if (_p196 === 7) return _pins196.indexOf(7) >= 0; /* №197: речное реле — шина 7 по паспортным ножкамъ */
    return _pins196.indexOf(_p196) >= 0;
  } catch (eBusOpen196) { return true; }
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
    var _frag156 = _o119.match(/^\s*«[^»]+»\s*[—–-]\s*(.*)$/); /* №156: недостроенный словарный обрывокъ */
    if (_frag156) { var _fr156 = String(_frag156[1] || '').replace(/[^а-яёіѣ]/gi, ''); if (_fr156.length < 10) return true; }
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
    var _stGu154 = (typeof window.__zaharStamp121 === 'string') ? window.__zaharStamp121 : null; /* №155.2: неканоническіе штампы не падаютъ въ brain */
    if (window.__zaharChatHandled155 === true || (_stGu154 && ['chat', 'follow', 'enc', 'profile', 'shelves', 'repeat'].indexOf(_stGu154) >= 0)) { /* №155 Блокъ 4 + №155.2: отвѣтъ выдалъ zahar_chat.js — ШИНА 8, brain не подменяетъ */
      if (_stGu154 === 'enc') return 'enc'; /* №155.2: датникъ со штампомъ enc — честно enc */
      var _dPins155 = (window.__zaharLamp1Decision154 && Array.isArray(window.__zaharLamp1Decision154.pins)) ? window.__zaharLamp1Decision154.pins : [];
      if (/(?:рыб|клев|улов|оби|удоч)/.test(s) && _dPins155.indexOf(9) >= 0) return 'klev';
      return 'chat';
    }
    var pick = function (prefs) { for (var i = 0; i < prefs.length; i++) { if (list.indexOf(prefs[i]) >= 0) return prefs[i]; } return prefs[0]; };
    if (/(?:погод|градус|давлен|влажн|мороз|улец|гектопаскал|ртутнаго|процент|%)/.test(s)) return 'chat'; /* №154.4: барометрическія маркеры — детерминированно chat, безъ случайнаго выбора */
    if (/(?:рыб|клев|улов|оби|удоч)/.test(s)) return pick(['klev', 'river']);
    if (/(?:звезд|лун|созвезд|комет)/.test(s)) return pick(['sky', 'stars']);
    if (/(?:тетрад|журнал|запис)/.test(s)) return pick(['profile', 'memory']);
    /* №154.2 доб.: честный бракъ — brain не подменяет открытую ШИНУ 8 (когда ШИНА 3 закрыта) */
    var _dPins154r = (window.__zaharLamp1Decision154 && Array.isArray(window.__zaharLamp1Decision154.pins)) ? window.__zaharLamp1Decision154.pins : [];
    if (_dPins154r.indexOf(8) >= 0 && _dPins154r.indexOf(3) < 0) return 'chat';
    /* №154.4: детерминированный выборъ по открытымъ шинамъ Лампы-1 — brain только при открытой ШИНѣ 3 */
    return _dPins154r.indexOf(3) >= 0 ? 'brain' : 'chat';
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
      if (ctx.topic === 'weather' || ctx.topic === 'hum' || ctx.topic === 'temp' || ctx.topic === 'pr') { pin = 8; route = 'weather'; }
      else if (ctx.topic === 'klev') { pin = 9; route = 'klev'; }
      else if (ctx.topic === 'news') { pin = 2; route = 'news'; }
      /* №123: охотничья ветка — ШИНА 5 («gun») */
      else if (ctx.topic === 'gun' || (window.__zaharLastAnimal59 && ((window.__zaharTurn59e || 0) - (window.__zaharLastAnimalTick59 || -999)) <= 1)) { pin = 5; route = 'gun'; }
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
        if (/(?:wx|weather|погод)/.test(String(pq.qType))) { pin = 8; route = 'weather'; }
        else if (/(?:klev|рыб|gear)/.test(String(pq.qType))) { pin = 9; route = 'klev'; }
        else if (/(?:gun|охот|звер)/.test(String(pq.qType))) { pin = 5; route = 'gun'; }
      }
    }
    /* №123: согласие безъ живого вопроса — дорожки нетъ */
    if (!pin && agree) {
      var pq2 = window.__zaharPendingQ98;
      if (pq2 && _fresh125(pq2, 300000) && pq2.qType) {
        if (/(?:wx|weather|погод)/.test(String(pq2.qType))) { pin = 8; route = 'weather'; }
        else if (/(?:klev|рыб|gear)/.test(String(pq2.qType))) { pin = 9; route = 'klev'; }
        else if (/(?:gun|охот|звер)/.test(String(pq2.qType))) { pin = 5; route = 'gun'; }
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
        if (!o.bypass) window.__zaharBus2Mark126('packet_prep');
      }
    } catch (eM126) {}
    var _nodes126 = ((window.__zaharBus2Nodes126 || []).slice()).join(', ') || 'нѣтъ';
    /* №126: Одноходовый Слушатель — взведёнъ на этомъ ходѣ? */
    var _lis126 = null;
    try {
      var _lt126 = window.__zaharListener125;
      if (_lt126 && typeof _lt126.pin === 'number' && _lt126.pin >= 2 && _lt126.pin <= 9 && _lt126.turn126 != null && Number(_lt126.turn) === Number(window.__zaharTurn59e || -1) && _lt126.route && _lt126.route !== 'неизвѣстно') _lis126 = _lt126; /* №129: маршрут живой и опрѣдѣленный — утечка «прогрета ШИНА» на «неизвѣстно» закрыта */
    } catch (eL126) {}
    var _warmPin126 = (_warm120 && _warm120.pin) ? _warm120.pin : (_lis126 ? _lis126.pin : null);
    var _outStr119 = String(o.answer || '');
    var _busTxt126 = (_bus126 != null ? String(_bus126) : '—');
    var _s126 = '';
    if (o.nelad) {
      /* №126 Блокъ 2: честный отказъ */
      _s126 = '[ЛАМПА-1: ' + window.zaharRouteName121(_route119) + ' (' + Math.round(_conf119) + '%)] → [ШИНЫ: ' + (_pins126.join(', ') || '—') + '] → [ЛАМПА-2: отказъ от ' + _outFile126 + ' (ШИНА ' + _busTxt126 + ') + узлы ШИНЫ 2 (' + _nodes126 + ') | обходной проводъ=нѣтъ] → [АУДИТ (ШИНА 1): вход ' + Math.round(_conf119) + '% → реле ' + _outFile126 + ' (покрытие 0%) |неладъ|] → [ВЫПУСК (ШИНА 10): ' + window.zaharRouteName121(_route119) + ' |неладъ|] → на ленту >:';
    } else if (o.bypass) {
      /* №126 Блокъ 2: прямой проходъ по прогретой шинѣ */
      var _l1b126 = window.zaharRouteName121(_route119) + ' (' + Math.round(_conf119) + '%)';
      if (_warmPin126 != null) _l1b126 += ' | прогрета ШИНА ' + _warmPin126;
      _s126 = '[ЛАМПА-1: ' + _l1b126 + '] → [ШИНЫ: ' + (_pins126.join(', ') || '—') + '] → [ЛАМПА-2: ответ от ' + _outFile126 + ' (ШИНА ' + _busTxt126 + ') + узлы ШИНЫ 2 (' + _nodes126 + ') | обходной проводъ=да (ШИНА 10): ' + window.zaharRouteName121(_route119) + '] → на ленту >:';
    } else {
      /* №126 Блокъ 2: штатный ходъ */
      var _warmPart126 = _lis126 ? (' | прогрета ШИНА ' + _lis126.pin + ' (' + window.zaharRouteName121(_lis126.route || '—') + ')') : '';
      _s126 = '[ЛАМПА-1: ' + window.zaharRouteName121(_route119) + ' (' + Math.round(_conf119) + '%)] → [ШИНЫ: ' + (_pins126.join(', ') || '—') + '] → [ЛАМПА-2: ответ от ' + _outFile126 + ' (ШИНА ' + _busTxt126 + ') + узлы ШИНЫ 2 (' + _nodes126 + ')' + _warmPart126 + ' | обходной проводъ=нѣтъ] → [АУДИТ (ШИНА 1): вход ' + Math.round(_conf119) + '% → реле ' + _outFile126 + ' (покрытие ' + Math.round(_q120) + '%)] → [ВЫПУСК (ШИНА 10): ' + window.zaharRouteName121(_route119) + '] → на ленту >:';
    }
    /* №154.4: дедупликация печати — одна строка [ЛАМПА-1: ...] на ходъ и вопросъ */
    var _emitKey155 = (window.__zaharTurn59e || 0) + '|' + String(o.q || '') + '|' + String(o.answer || '').slice(0, 40); /* №155 Блокъ 5: ключъ ходъ|вопросъ|зачатокъ ответа */
    if (window.__zaharLastEmitKey155 !== _emitKey155) {
      console.info(_s126);
      window.__zaharLastEmitKey155 = _emitKey155;
    }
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
/* ===== №162 Блокъ 1: единый контрактъ владенія sub (window.zaharListener) ===== */
window.zaharListener = (function () {
  var _st162 = { topic: null, sub: null, route: null, pin: null, turn_created: null, turn_last: null, lockedSub: null };
  function _viol162(msg) {
    try {
      var _a162 = JSON.parse(localStorage.getItem('zahar_sub_violations') || '[]') || [];
      if (!Array.isArray(_a162)) _a162 = [];
      _a162.push({ msg: String(msg), ts: Date.now() });
      while (_a162.length > 50) _a162.shift();
      localStorage.setItem('zahar_sub_violations', JSON.stringify(_a162));
    } catch (eV162) {}
    try { console.warn('[zahar_embed] №162:', msg); } catch (eC162) {}
  }
  return {
    state: _st162,
    get: function () {
      return { topic: _st162.topic, sub: _st162.sub, route: _st162.route, pin: _st162.pin,
        turn_created: _st162.turn_created, turn_last: _st162.turn_last, lockedSub: _st162.lockedSub };
    },
    setSub: function (sub, meta) {
      try {
        if (!meta || meta.ownerId !== 'state-machine') {
          _viol162('попытка перезаписи sub извнѣ: ownerId=' + ((meta && meta.ownerId) || 'отсутствуетъ') + ', sub=' + String(sub) + ' — отклонено');
          return false;
        }
        _st162.sub = sub || null;
        _st162.lockedSub = sub || null;
        _st162.turn_last = (window.__zaharTurn59e || 0);
        return true;
      } catch (eS162) { return false; }
    },
    touch: function () { try { _st162.turn_last = (window.__zaharTurn59e || 0); } catch (eT162) {} },
    clear: function () {
      try {
        _st162.topic = null; _st162.sub = null; _st162.route = null; _st162.pin = null;
        _st162.turn_created = null; _st162.turn_last = null; _st162.lockedSub = null;
      } catch (eClr162) {}
    }
  };
})();
/* конвейеръ Лампъ на ходѣ: ЛАМПА-1 → РЕЛЕ → ЛАМПА-2 → АУДИТ → отборъ/подмена */
window.zaharLampProcess119 = function (q, ans) {
  /* №212Б, шаг 79: барометръ — словарный поиск прежде конвейера Лампъ */
  try {
    var _qBarL212 = String(q || '');
    if (/^(?:что\s+такое|что\s+за|что\s+значит|как\s+устроен)\s+барометр(?![а-яёіѣ])/i.test(_qBarL212) && typeof window.zaharDictArticle126 === 'function') {
      var _barL212 = '';
      try { if (typeof window.dictAnswer88 === 'function') _barL212 = window.dictAnswer88('что такое барометр'); } catch (eBarL88212) { _barL212 = ''; }
      if (_barL212 && typeof _barL212.then === 'function') { _barL212 = ''; }
      if (!String(_barL212 || '').trim()) {
        try { _barL212 = window.zaharDictArticle126('барометр'); } catch (eBarL212) { _barL212 = ''; }
        if (_barL212 && typeof _barL212.then === 'function') { _barL212 = ''; }
      }
      if (_barL212 && typeof _barL212 === 'object') { _barL212 = _barL212.text || _barL212.reply || _barL212.message || ''; }
      if (String(_barL212 || '').trim()) {
        return (typeof window.zaharFemFill119 === 'function') ? window.zaharFemFill119(_barL212) : _barL212;
      }
      try { window.__zaharLamp1Decision154 = { q: _qBarL212, route: 'enc', conf: 100, pins: [8], warm: window.__zaharActiveThread154, turn: (window.__zaharTurn59e || 0) }; } catch (eBarLEnc212) {}
    }
  } catch (eBarGate212) {}

  /* №157: приоритет прогретой шины — депеша «(а) завтра» при живом слушателе
     (mag_storm/moon_culm) или при флаге — идет через TimeFollow102 (MAG/кульминация)
     прежде раннего мозга, что глотает «а завтра?» репликой прощания */
  try {
    var _q157f = String(q || '').toLowerCase().replace(/ё/g, 'е').replace(/ѣ/g, 'е').replace(/[ъь]/g, '');
    var _l157e = window.__zaharListener125;
    var _force157e = (window.__zaharForceListener157 === true) ||
      (_l157e && _l157e.sub && (String(_l157e.sub) === 'mag_storm' || String(_l157e.sub) === 'moon_culm'));
    if (_force157e && /(?:^|[^а-яе])(?:а\s+)?завтра(?:\s*[?!.,]*)?$/.test(_q157f) && typeof window.zaharTimeFollow102 === 'function') {
      var _tf157e = window.zaharTimeFollow102(q);
      var _tfUse157 = function (r) {
        var _s157e = String(r == null ? '' : r);
        if (_s157e) {
          console.info('[zahar_embed] приоритет прогретой шины (№157): слушатель держит депешу «завтра» — TimeFollow102 дал ответ прежде раннего мозга');
          try { window.__zaharListener125 = null; } catch (eG157a) {}
          try { window.__zaharActiveThread154 = null; } catch (eG157b) {}
          return _s157e;
        }
        return null;
      };
      if (_tf157e && typeof _tf157e.then === 'function') {
        return _tf157e.then(_tfUse157, function () { return ans; });
      }
      var _used157 = _tfUse157(_tf157e);
      if (_used157 != null) return _used157;
    }
  } catch (eF157e) {}
  try {
    var _out119 = (typeof ans === 'string') ? ans : (ans && ans.text ? ans.text : '');
    /* №127 Блокъ 1: кэшъ ранжировщика не того вопроса — въ отбой
       (старый отвѣтъ, напримѣръ про куреніе, не подставится въ слѣдующій ходъ) */
    try {
      var _cc127 = window.__zaharCandidates119;
      if (_cc127 && String(_cc127.q || '') !== String(q || '')) { try { delete window.__zaharCandidates119; } catch (eCC1) { window.__zaharCandidates119 = null; } }
    } catch (eCC2) {}
    /* №154 эт.1: сквозной взвод Одноходового Слушателя — на всех ответах безъ исключенія */
    try {
      if (_out119 && !window.zaharLampFail119(_out119)) {
        var _os154 = String(_out119).toLowerCase();
        var _qp154 = String(q || '').toLowerCase();
        var _subPair154 = _qp154 + ' ' + _os154; /* №156: подтема погоды — по парѣ (вопросъ + отвѣтъ), безъ наследованія */
        var _tempWin160 = (/(?:^|[^а-яеіѣ])(?:температур|градус)/.test(_qp154)) ||
          (window.__zaharListener125 && String(window.__zaharListener125.sub) === 'temp'); /* №160: подтема temp не перетирается давленіемъ въ прогнозѣ */
        var _pin154 = 2, _route154 = 'chat', _sub154 = null, _ent154 = null, _dt154 = null;
        if (/(?:гигрометр|влажност)/.test(_subPair154)) { _pin154 = 8; _route154 = 'weather'; _sub154 = 'hum'; }
        else if (/(?:осадк|снѣг|снег|дожд|измороз)/.test(_subPair154)) { _pin154 = 8; _route154 = 'weather'; _sub154 = 'prc'; } /* №177: единый ключъ осадковъ 'prc' */
        else if (/(?:давлен|барометр|гектопаскал|ртутнаго)/.test(_subPair154) && !_tempWin160) { _pin154 = 8; _route154 = 'weather'; _sub154 = 'pr'; }
        else if (/(?:температур|градус|мороз|°с)/.test(_subPair154)) { _pin154 = 8; _route154 = 'weather'; _sub154 = 'temp'; }
        else if (/(?:вѣтер|ветер|метровъ въ секунду)/.test(_os154)) { _pin154 = 8; _route154 = 'weather'; _sub154 = 'wind'; }
        else if (/(?:погод|прохладно|тепло|стуж)/.test(_subPair154)) { _pin154 = 8; _route154 = 'weather'; _sub154 = 'general'; }
        else if (/(?:клѣв|клев|клюет|судак|налим|щук|окун|чебак|лещ|стерляд|нельм|рыб)/.test(_os154)) {
          _pin154 = 9; _route154 = 'klev';
          var _fmMap154 = { 'судак': 'судак', 'налим': 'налим', 'щук': 'щука', 'окун': 'окунь', 'чебак': 'сорога', 'лещ': 'лещ', 'стерляд': 'стерлядь', 'нельм': 'нельма' };
          for (var _fk154 in _fmMap154) { if (Object.prototype.hasOwnProperty.call(_fmMap154, _fk154) && _os154.indexOf(_fk154) >= 0) { _ent154 = _fmMap154[_fk154]; break; } }
        }
        else if (/(?:лун|кульминац|звѣзд|созвѣзд|звезд|созвезд)/.test(_os154)) { _pin154 = 6; _route154 = 'sky'; }
        else if (/(?:обь|водомѣрный|водомерный|уровень)/.test(_os154)) { _pin154 = 7; _route154 = 'river'; }
        else if (/(?:спас|троиц|пасх|купал|рожден|годовщин|осталось.{0,12}дн|выпадает на)/.test(_os154)) { _pin154 = 8; _route154 = 'enc';
          var _dm154 = _os154.match(/(?:\d{1,2})\s*(?:январ|феврал|март|апрел|ма[йя]|июн|июл|август|сентябр|октябр|ноябр|декабр)[а-яѣё]*/i);
          if (_dm154) _dt154 = _dm154[0];
        }
        else if (/(?:трактир|игнат|шулюм|портер)/.test(_os154)) { _pin154 = 8; _route154 = 'traktir'; }
        else if (/(?:уха|пельмен|карась|блюд|трапез)/.test(_os154)) { _pin154 = 8; _route154 = 'chat'; _sub154 = 'food'; }
        else if (/(?:руж|дроб|патрон|охот)/.test(_os154)) { _pin154 = 8; _route154 = 'gun'; } /* №155 Блокъ 1: охота — ШИНА 8 по Канону */
        else if (/(?:зовут|фамилія|фамилия|тетрад|визитов)/.test(_os154)) { _pin154 = 4; _route154 = 'profile'; }
        else if (/(?:въ лексиконѣ|в лексиконе|значеніе слова|значение слова|означает)/.test(_os154)) { _pin154 = 3; _route154 = 'dict'; }
        /* №156: спец-случаи по отвѣту — поверхъ узнанной подтемы */
        if (/магнитн|геомагнит|магнитограф|индексъ\s+\d|амперметр|гальванометр/i.test(_subPair154)) { _pin154 = 8; _route154 = 'weather'; _sub154 = 'mag_storm'; } /* №159: магнитографъ въ отвѣтѣ «вчерашнихъ записей не храним» — тоже mag_storm, ШИНА 8 */
        else if (/сибирск[іи]й\s+взвар|мало-тобольск|чайн[а-яёіѣ]{2,3}/i.test(_os154)) { _pin154 = 8; _route154 = 'chat'; _sub154 = 'chaynaya'; }
        else if (/кульминац[іи]я\s+луны/i.test(_os154)) { _pin154 = 6; _route154 = 'sky'; _sub154 = 'moon_culm'; }
        /* №162 Блокъ 2: явная подтема вопроса — вѣрховое право (контрактъ zaharListener) */
        var _qN162 = _qp154.replace(/ё/g, 'е').replace(/ѣ/g, 'е');
        var _qSub162 = null;
        if (/(?:^|[^а-яеіѣ])(?:температур|градус)/.test(_qN162)) _qSub162 = 'temp';
        else if (/(?:^|[^а-яеіѣ])(?:давлен|барометр|ртутн)/.test(_qN162)) _qSub162 = 'pr';
        else if (/(?:^|[^а-яеіѣ])(?:влажн|гигрометр)/.test(_qN162)) _qSub162 = 'hum';
        else if (/(?:^|[^а-яеіѣ])(?:осадк|снег|дожд)/.test(_qN162)) _qSub162 = 'prc'; /* №177: единый ключъ осадковъ 'prc' */
        else if (/(?:^|[^а-яеіѣ])в[еѣ]т[её]?р/.test(_qN162)) _qSub162 = 'wind';
        else if (/(?:^|[^а-яеіѣ])погод/.test(_qN162)) _qSub162 = 'general'; /* №163: полная погодная сводка */
        else if (/(?:^|[^а-яеіѣ])(?:магнитн)/.test(_qN162)) _qSub162 = 'mag_storm';
        else if (/(?:^|[^а-яеіѣ])(?:кульминац)[а-яеіѣ]*\s+лун/.test(_qN162)) _qSub162 = 'moon_culm';
        /* №210А: полный вопросъ съ общимъ «погода» безъ уточненія — принудительно general (мимо односложных) */
        try {
          var _qFull210 = String(_qp154 || '').trim();
          var _oneF210 = /^(?:а\s+)?(?:вчера|сегодня|нынч[еѣ]|завтра|послезавтра)\s*[?!.]*$/i.test(_qFull210);
          if (!_oneF210 && _qFull210.length > 22 && /(?:^|[^а-яеіѣ])погод/.test(_qN162) && !/(?:^|[^а-яеіѣ])(?:температур|градус|давлен|барометр|ртутн|влажн|гигрометр|осадк|снег|дожд|в[еѣ]т[её]?р|дует|флюгер|магнитн)/.test(_qN162)) _qSub162 = 'general';
        } catch (eGF210) {}
        if (_qSub162) {
          try {
            if (window.zaharListener) {
              window.zaharListener.state.topic = (_qSub162 === 'moon_culm') ? 'sky' : 'weather';
              window.zaharListener.state.route = (_qSub162 === 'moon_culm') ? 'sky' : 'weather';
              window.zaharListener.state.pin = (_qSub162 === 'moon_culm') ? 6 : 8;
              if (_qSub162 === 'general') { /* №210А: перезатираемъ старый lockedSub ('pr') — общая погода не залипаетъ */
                try { window.zaharListener.state.lockedSub = 'general'; } catch (eLK210a) {}
                try { window.zaharListener.state.turn_last = (window.__zaharTurn59e || 0); } catch (eLK210b) {}
              }
              window.zaharListener.state.turn_created = (window.__zaharTurn59e || 0);
              window.zaharListener.setSub(_qSub162, { ownerId: 'state-machine' }); /* №162: правомъ владѣльца */
            }
          } catch (eSL162) {}
        }
        /* №162 Блокъ 3: замокъ подтемы — при живой нитѣ (≤2 ходовъ) слова отвѣта (снѣгъ, давленіе, влажность) не переопределяютъ sub */
        var _lk162 = null;
        try {
          var _zl162 = window.zaharListener;
          if (_zl162 && _zl162.state && _zl162.state.lockedSub) {
            var _lkTurn162 = (window.__zaharTurn59e || 0) - (Number(_zl162.state.turn_last) || 0);
            if (_lkTurn162 >= 0 && _lkTurn162 <= 2) _lk162 = _zl162.state.lockedSub;
          }
        } catch (eLK162) {}
        if (_lk162) {
          _sub154 = _lk162;
          _route154 = (_lk162 === 'moon_culm') ? 'sky' : 'weather'; /* №163: магнитная буря держитъ weather */
          _pin154 = (_lk162 === 'moon_culm') ? 6 : 8;
          _ent154 = null; _dt154 = null;
        }
        window.__zaharListener125 = {
          turn: (window.__zaharTurn59e || 0),
          turn126: (window.__zaharTurn103Count || 0),
          pin: _pin154, route: _route154, sub: _sub154, entity: _ent154, date: _dt154,
          hasQuestion: /\?\s*$/.test(String(_out119).trim()),
          lastQ: String(q || ''), /* №156: сквозной слушатель — слѣпокъ вопроса */
          lastA: String(_out119 || ''), /* №156: сквозной слушатель — слѣпокъ отвѣта */
          ts: Date.now()
        };
        try { /* №162: TopicCtx получаетъ строгій sub — замокъ, а иначе выведенную подтему */
          window.__zaharTopicCtx102 = { topic: _route154, sub: (_lk162 || _sub154), ts: Date.now(), turn: (window.__zaharTurn59e || 0) };
        } catch (eTC162) {}
        try { /* №211А: железный контекст погоды — ZaharCanonState и слушатель */ if (_route154 === 'weather') { if (window.ZaharCanonState) window.ZaharCanonState.topicCtx = { topic: 'weather', sub: (_lk162 || _sub154), turn: (window.__zaharTurn59e || 0) }; if (window.zaharListener && typeof window.zaharListener.setSub === 'function' && (_lk162 || _sub154)) window.zaharListener.setSub((_lk162 || _sub154), { ownerId: 'state-machine' }); } } catch (eCtx211a) {}
      }
    } catch (eLS154) {}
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
      try {
        var _D154p = window.__zaharLamp1Decision154;
        if (_D154p && Array.isArray(_D154p.pins) && _D154p.pins.length && _D154p.pins.indexOf(_wPT125.pin) < 0) {
          console.warn('[zahar_embed] НАРУШЕНИЕ ШИНЫ (прямой тракт): прогрета шина ' + _wPT125.pin + ', открытые Лампой-1: [' + _D154p.pins.join(', ') + '] — пропускаем прямой тракт');
          _lisPT127 = false;
        }
      } catch (eD154p) {} /* №154.2: открытые шины проверяются и въ прямомъ тракте */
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
        console.info('[ЛАМПА-1: ' + window.zaharRouteName121(_wPT125.route) + ' (' + _qPT125 + '%) | прогрета ШИНА ' + (_wPT125.pin || 0) + '] → [ШИНЫ: ' + (_pinsPT125.join(', ') || '—') + '] → [ЛАМПА-2: ответ от ' + _outPT126 + ' (ШИНА ' + (_busPT126 != null ? _busPT126 : '—') + ') + узлы ШИНЫ 2 (' + _nodesPT126 + ') | обходной проводъ=да (ШИНА 10): ' + window.zaharRouteName121(_wPT125.route) + '] → на ленту >:');
        try { window.__zaharWarm120 = _wPT125; } catch (eWPT125) {}
        try { if (window.__zaharListener125) window.__zaharListener125.turn = (window.__zaharTurn59e || 0); } catch (eLPT125) {} /* №125-блок2: перезарядка на текущій ходъ */
        try {
          if (window.__zaharActiveThread154 && window.__zaharActiveThread154.bypass) console.info('[zahar_embed] ЛАМПА-2: прогрета ШИНА, обходной проводъ=да (ШИНА 10) — нижняя петля аудита пропущена'); /* №154 */
        } catch (ePB154) {}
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
      /* №154: дисциплина шин — реле-победитель обязанъ сработать въ открытой Лампой-1 шинѣ */
      try {
        var _D154 = window.__zaharLamp1Decision154;
        if (_D154 && Array.isArray(_D154.pins) && _D154.pins.length) {
          var _rn154 = (window.zaharRelayGuess119(_out119, _rel119) || null);
          var _bm154 = window.ZAHAR_BUSMAP126 || {}, _bus154 = null;
          if (_rn154) { for (var _bk154 in _bm154) { if (Object.prototype.hasOwnProperty.call(_bm154, _bk154) && _bm154[_bk154].indexOf(_rn154) >= 0) { _bus154 = parseInt(_bk154, 10); break; } } }
          if (_bus154 != null && _D154.pins.indexOf(_bus154) < 0) { /* №155.4: окончательное снятие браковки chat-ответов */
          try { if (window.__zaharChatHandled155 === true && window.zaharLampFail119(_out119) === false) { /* №155.4: ответъ выдал zahar_chat.js, не заглушка */
            /* реле считается сработавшим: chat (ШИНА 8) или klev (ШИНА 9 при рыбной темѣ); блок НАРУШЕНИЕ ШИНЫ полностью пропущенъ */
            var _rl154b = 'chat';
            try { if (_D154.pins.indexOf(9) >= 0 && /(?:кл[еѣё]в|рыб|улов|чекас)/i.test(String(q || '') + ' ' + String(_out119 || ''))) _rl154b = 'klev'; } catch (eRl154b) {}
            _rn154 = _rl154b; _bus154 = (_rl154b === 'klev' ? 9 : 8);
          } else {
          console.warn('[zahar_embed] НАРУШЕНИЕ ШИНЫ: реле ' + _rn154 + ' сработало на шинѣ ' + _bus154 + ', открытые шины Лампы-1: [' + _D154.pins.join(', ') + '] — ответъ бракуется'); /* №154 */
            var _repV154 = window.zaharHonestRefusal119(q);
            try { window.__zaharListener125 = null; window.__zaharActiveThread154 = null; } catch (eNr154) {} /* №154 финал: нелад гасит слушатель и нить */
            try { window.__zaharLastLampCtx123 = { q: String(q || ''), out: _repV154, route: _win119.route, ts: Date.now(), kind: 'nelad' }; } catch (eLc154) {}
            window.zaharLampEmit118({
              top: _pr119.top, relays: _rel119, pins: _pins119,
              lamp2: 0, bypass: false,
              audit: { winner: _win119.route, conf: _win119.conf || 0, forced: true, quality: undefined },
              answer: _repV154, warm: _warm120, nelad: true, q: q
            });
            return _repV154; /* №154: самовольное реле — бракъ на честный отказъ */
          } } catch (eBus155) {}
          }
        }
      } catch (eBv154) {}
      window.zaharLampEmit118({
        top: _pr119.top, relays: _rel119, pins: _pins119,
        lamp2: _win119.conf || 0, bypass: false,
        audit: { winner: _winner119, conf: (_win119.conf || 0), quality: /* №154 финал: вход — реальная уверенность Лампы-1, без подмены */ Math.max(_wconf119, window.zaharAuditConf119(q, _out119)), forced: false }, /* №122-2c: реальный маршрут на аудите */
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
      /* №154: дисциплина шин — живой кандидатъ тоже проходитъ открытые шины */
      try {
        var _D154c = window.__zaharLamp1Decision154;
        if (_D154c && Array.isArray(_D154c.pins) && _D154c.pins.length && _sp119) {
          var _rn154c = window.zaharRelayGuess119(_out119, _rel119) || null;
          var _bm154c = window.ZAHAR_BUSMAP126 || {}, _bus154c = null;
          if (_rn154c) { for (var _bk154c in _bm154c) { if (Object.prototype.hasOwnProperty.call(_bm154c, _bk154c) && _bm154c[_bk154c].indexOf(_rn154c) >= 0) { _bus154c = parseInt(_bk154c, 10); break; } } }
          if (_bus154c != null && _D154c.pins.indexOf(_bus154c) < 0) {
            console.warn('[zahar_embed] НАРУШЕНИЕ ШИНЫ (живой кандидатъ): реле ' + _rn154c + ' на шинѣ ' + _bus154c + ', открытые шины: [' + _D154c.pins.join(', ') + '] — ответъ бракуется'); /* №154 */
            _out119 = window.zaharHonestRefusal119(q);
          }
        }
      } catch (eBv154c) {}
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
    try { window.__zaharListener125 = null; window.__zaharActiveThread154 = null; } catch (eNr154) {} /* №154 финал: нелад гасит слушатель и нить */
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


  /* №199Б П.8б + №200Б: сбросъ оперативной памяти для приемочного стенда */
  window.__zaharResetInMemory = function () {
    window.__zaharTurn59e = 0;
    window.__zaharListener125 = null;
    window.__zaharActiveThread154 = null;
    window.__zaharLamp1Decision154 = null;
    window.__zaharWxTopic = null;
    window.__zaharTopicCtx102 = null;
    window.__zaharOffer148 = null;
    window.__zaharHolMem200 = null;
    window.__zaharLastFishOut200 = null;
    if (window.zaharListener && typeof window.zaharListener.clear === 'function') window.zaharListener.clear();
  };
})();
try { window.ZAHAR_BUILD = '№197'; } catch (eB196) {}
try { window.ZAHAR_BUILD = '№198'; } catch (eB198) {}
try { window.ZAHAR_BUILD = '№204'; window.ZAHAR_VERSION = '№204'; window.ZAHAR_EMBED_VERSION = '№204'; } catch (eB204) {} /* №204А */
try { window.ZAHAR_BUILD = '№205'; window.ZAHAR_VERSION = '№205'; window.ZAHAR_EMBED_VERSION = '№205'; } catch (eB205) {}
try { window.ZAHAR_BUILD = '№208'; window.ZAHAR_VERSION = '№208'; window.ZAHAR_EMBED_VERSION = '№208'; } catch (eB208) {}

try { window.ZAHAR_BUILD = '№210'; window.ZAHAR_VERSION = '№210'; window.ZAHAR_EMBED_VERSION = '№210'; } catch (eB210) {}
try { window.ZAHAR_BUILD = '№211'; window.ZAHAR_VERSION = '№211'; window.ZAHAR_EMBED_VERSION = '№211'; } catch (eB211) {}

try { window.ZAHAR_BUILD = '№212'; window.ZAHAR_VERSION = '№212'; window.ZAHAR_EMBED_VERSION = '№212'; } catch (eB212) {}

try { window.ZAHAR_BUILD = '№213'; window.ZAHAR_VERSION = '№213'; window.ZAHAR_EMBED_VERSION = '№213'; } catch (eB213) {}

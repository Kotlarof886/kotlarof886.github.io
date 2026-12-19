/* ============================================================
   zahar_lex.js — словотолковательный слой. №182 (5.12.2026). v4.
   Читает регистр конфликтов window.ZAHAR_CONFLICTS (пишет сканер
   tools/zahar_conflict_scan.js №174 эт.5: тетрадные развилки —
   только главный токен заголовка пары и тема topic).

   Дѣло называетъ СОДЕРЖАНИЕ, а не имя слоя (канонъ 5.12, эталонъ
   Максима: «Медвѣдь, Максимъ? У насъ ихъ двѣ статьи: медвѣдь —
   хозяинъ тайги, звѣрь могучій, да Медвѣдица — созвездіе, что
   Возомъ зовутъ. Про какое дѣло?»).

   Дѣла строятся только изъ утвержденныхъ текстовъ:
   — словарь: ZAHAR_DICT_FILE {w, b} → ярлыкъ «w — начало b»;
   — казенныя: ENTRIES {w, b} → ярлыкъ «w — начало b»;
   — тетрадь: пары ZAHAR_CUSTOM_DATA (q/topic матчит слово) →
     ярлыкъ — начало готового ответа vars[0].t (иначе q).
   Генерические дѣла («я самъ говаривалъ», «трактирные сказы»)
   въ переспрос не идутъ: ежели у слова нѣтъ двухъ содержательныхъ
   дѣлъ — переспроса нѣтъ.

   Молчаливый маршрут (безъ вилки):
   — депеша уже говоритъ «о звѣрѣ» → токенъ матчит ярлыкъ дѣла →
     Захар молча отвечает выбранной статьей («w — b»);
   — ровно одно содержательное дѣло у слова → молча въ него;
   — неясно на длинной депеше → обычный ходъ.

   Переспросъ — только короткая депеша (конфликтное слово + служебные)
   и ≥2 содержательныхъ дѣла. Ответъ: числа (первое/1), живые слова
   (словарь/тетрадь/моё/самъ/сказы/казенные) или слова ярлыковъ
   («про звѣря» → статья о звѣрѣ).

   Память о переспросе 2 мин. Слой не падаетъ: try/catch всюду.

   №182: ежели ответъ на переспросъ не распознанъ — переспросъ
   снимается, но НИЖНИМ дѣламъ идетъ ОБЪЕДИНЕННАЯ депеша: исходный
   вопросъ + ответъ гостя. «Книги» → «какие любишь» → нижнимъ
   «книги какие любишь» — тетрадь и чатъ сами находятъ тему.
   А ежели въ ответе новыя содержательная тема (конфликт, не
   служебный корень, не тотъ что переспрашивали) — переспросъ
   снимается и тема обрабатывается заново, безъ слиянія: «трактиръ»
   → «книги» — вилка книгъ, а не «трактиръ про книги».
   Подключать ПОСЛЕ звёзд и регистра:
     <script src="zahar/zahar_conflicts.js?v=181"></script>
     <script src="zahar/zahar_lex.js?v=181"></script>
   №182 эт.2: гейт «праздника» — «Какой вчера был праздник» не глотается
   вилкой «былъ/быль» (жёсткий пропуск по слову «праздник»).
   Кастому нужен патч №180 (флаг __zaharLexSkipCustom, тег ?v=48).
   ============================================================ */
(function () {
  var TAG = '[словотолкователь] ';
  var PENDING_MS = 2 * 60 * 1000;
  var tries = 0;

  /* ---------- нормализация (как въ ядрѣ) ---------- */
  function norm(s) {
    return String(s || '').toLowerCase()
      .replace(/ё/g, 'е').replace(/ѣ/g, 'е').replace(/[ъь]/g, '')
      .replace(/і/g, 'и').replace(/ѳ/g, 'ф');
  }
  function toks(s) {
    var ns = norm(s).replace(/[^а-я0-9\s]/g, ' ');
    var out = [], m, re = /[а-я0-9]{3,}/g;
    while ((m = re.exec(ns)) !== null) out.push(m[0]);
    return out;
  }
  function toksWide(s) {
    var ns = norm(s).replace(/[^а-я0-9\s]/g, ' ');
    var out = [], m, re = /[а-я0-9]{1,}/g;
    while ((m = re.exec(ns)) !== null) out.push(m[0]);
    return out;
  }
  function stem(w) {
    if (w.length >= 5 && /[аяыиоеуюйвшь]$/.test(w)) return w.slice(0, -1);
    return w;
  }
  function prettyToken(t) {
    var s = String(t || '');
    if (!s) return 'Слово';
    return s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();
  }

  var SMALL = {};
  'про о об а но и что за э ну да ли же бы не ни'.split(' ').forEach(function (w) { SMALL[w] = 1; });

  /* живые ключи выбора для ответа на переспросъ (нормализованы) */
    /* живые переспросы (канонъ Максима: живая речь, безъ перечисленій статей).
     Ключъ — основа регистра. {N} — имя собеседника. */
  var CLARIFIES = {
    'трактир': 'Что вы, {N}, про трактиръ хотите услышать — можно поконкретнѣе вопросъ?',
    'охот': 'Охота — занятіе благородное, {N}, но что вы въ виду имѣете — извольте уточнить.',
    'работ': 'Что вамъ, {N}, про это рассказать?',
    'рыбалк': 'Рыбалка моя страсть, {N}, но что вы о ней хотите знать?',
    'книг': 'О книгахъ, {N}? Извольте уточнить — о которыхъ речь.',
    'новост': 'Новостей у меня вдоволь, {N}, но о которыхъ хотите услышать?',
    'чай': 'Чай? Извольте, {N}, но что васъ именно интересуетъ?',
    'денис': 'Денисъ? Онъ намъ знакомъ, {N}, — что вы о немъ хотите узнать?',
    'водк': 'Водка, {N}? Не понялъ: про что именно спрашиваете?',
    'городской': 'О городѣ, {N}? Онъ великъ — говорите поконкретнѣе, о чемъ именно.'
  };
  /* служебные корни — вопросными словами спрашиваютъ, а не темами: вилку не ставятъ */
  var SKIP_CONFLICT = { 'ест': 1, 'нас': 1, 'чем': 1, 'како': 1, 'каку': 1, 'могу': 1, 'может': 1, 'любл': 1 };

  var KW = {
    custom: /^(мо[еию]|моих|моим|тетрад|сказыва|писан|писали)/,
    dict: /^(словар|статья|статьи|статью|значится|энциклоп|словарн)/,
    words: /^(казенн|справк|газет|ведомост)/,
    chatbrain: /^(говарив|говорил|сам)$/,
    tales: /^(трактир|сказы|кушань|кухня|еда)/
  };

  /* ---------- регистръ ---------- */
  function reg() {
    try {
      var c = window.ZAHAR_CONFLICTS;
      if (c && typeof c === 'object') return c;
    } catch (e) {}
    return null;
  }

  /* ---------- источники утвержденныхъ текстовъ ---------- */
  function dictEntries() {
    try { var f = window.ZAHAR_DICT_FILE; if (f && f.length) return f; } catch (e) {}
    try { f = ZAHAR_DICT_FILE; if (f && f.length) return f; } catch (e2) {} /* const словаря не в window, но въ общемъ лексическомъ полѣ */
    return [];
  }
  function wordsEntries() {
    try { var e = window.ENTRIES; if (e && e.length) return e; } catch (e2) {}
    return [];
  }
  function customPairs() {
    try {
      var d = window.ZAHAR_CUSTOM_DATA;
      if (d && d.pairs && d.pairs.length) return d.pairs;
    } catch (e) {}
    return [];
  }
  function tokHit(k, s) {
    var ts = toks(s || '');
    for (var i = 0; i < ts.length; i++) {
      if (ts[i] === k || (ts[i].length >= 3 && ts[i].indexOf(k) === 0)) return true;
    }
    return false;
  }
  /* мягкая нормализация для сопоставления вводного повтора: ь и ъ не съедаем */
  function softNorm(s) {
    return String(s || '').toLowerCase()
      .replace(/ё/g, 'е').replace(/ѣ/g, 'е').replace(/і/g, 'и').replace(/ѳ/g, 'ф');
  }
  /* ярлык статьи: снимаем вводный повтор слова и режем первое предложеніє */
  function articleLabel(w, b) {
    var s = String(b || '').trim();
    if (!s) return '';
    var nw = softNorm(w);
    var ns = softNorm(s);
    if (ns.slice(0, nw.length) === nw) {
      s = s.slice(nw.length).trim();
      s = s.replace(/^[—–-]+\s*/, '').replace(/^,\s*/, '').trim();
    }
    var cut = -1;
    for (var i = 0; i < s.length; i++) {
      if ('.!?;'.indexOf(s[i]) >= 0) { cut = i; break; }
    }
    if (cut > 0 && cut <= 110) s = s.slice(0, cut);
    if (s.length > 110) s = s.slice(0, 107).trim() + '…';
    return s.trim();
  }
  /* ярлык тетрадной пары — изъ готового ответа Захара */
  function pairLabel(p) {
    var v = (p && p.vars && p.vars[0] && p.vars[0].t) ? String(p.vars[0].t) : String((p && p.q) || '');
    return articleLabel('x', v) || String((p && p.q) || '').trim();
  }

  function findConflict(tokens) {
    var r = reg();
    if (!r) return null;
    var conf = null, confKey = null, confMatch = null;
    for (var i = 0; i < tokens.length; i++) {
      var t = tokens[i];
      for (var k in r) {
        var kk = String(k);
        if (kk.length < 3) continue;
        var hit = (t === kk) || (t.length >= kk.length && t.indexOf(kk) === 0);
        if (hit) {
          var rs = r[k] && r[k].readers;
          if (!rs || rs.length < 2) continue;
          conf = r[k]; confKey = kk; confMatch = t; break;
        }
      }
      if (conf) break;
    }
    return conf ? { key: confKey, readers: conf.readers, match: confMatch } : null;
  }

  /* ---------- дѣла изъ утвержденныхъ текстовъ ---------- */
  function buildForks(k, readers) {
    var forks = [], seenLabel = {}, seenWord = {};
    function push(kind, w, label, body) {
      label = String(label || '').trim();
      if (!label) return;
      var n = norm(label);
      if (seenLabel[n]) return;
      /* статьи: одна тема — одно дѣло (диктъ и казенныя о том же слове не дублируются) */
      if ((kind === 'dict' || kind === 'words') && w) {
        var wk = 'art:' + norm(w);
        if (seenWord[wk]) return;
        seenWord[wk] = 1;
      }
      seenLabel[n] = 1;
      forks.push({ kind: kind, w: w, label: label, body: body || label, tokens: toks(label).filter(function (t) { return !SMALL[t]; }).map(stem) });
    }
    dictEntries().forEach(function (e) {
      if (!e || !e.w || !e.b) return;
      var w = norm(e.w);
      if (w === k || (w.length >= k.length && w.indexOf(k) === 0)) {
        push('dict', e.w, e.w + ' — ' + articleLabel(e.w, e.b), e.w + ' — ' + String(e.b).trim());
      }
    });
    wordsEntries().forEach(function (e) {
      if (!e || !e.w || !e.b) return;
      var w = norm(e.w);
      if (w === k || (w.length >= k.length && w.indexOf(k) === 0)) {
        push('words', e.w, e.w + ' — ' + articleLabel(e.w, e.b), e.w + ' — ' + String(e.b).trim());
      }
    });
    customPairs().forEach(function (p) {
      if (!p) return;
      var hitq = p.q ? tokHit(k, p.q) : false;
      var hitt = p.topic ? tokHit(k, p.topic) : false;
      if (!hitq && !hitt) return;
      push('custom', p.q || '', pairLabel(p), null);
    });
    return forks;
  }

  /* ---------- распознавание дѣла по содержанию депеши ---------- */
  /* прибивка: 2 — точное совпаденіе основъ, 1 — только начало слова; точное веситъ больше */
  function tokenScore(a, b) {
    if (a.length < 3 || b.length < 3) return 0;
    var sa = stem(a), sb = stem(b);
    if (sa === sb) return 2;
    if (sa.indexOf(sb) === 0 || sb.indexOf(sa) === 0) return 1;
    return 0;
  }
  function forkScore(fork, tokens) {
    var best = 0, j, x, sc;
    for (j = 0; j < tokens.length; j++) {
      for (x = 0; x < fork.tokens.length; x++) {
        sc = tokenScore(tokens[j], fork.tokens[x]);
        if (sc > best) best = sc;
      }
    }
    return best;
  }
  /* одинъ дѣлъ с высшимъ балломъ; при равныхъ — первый по списку (словарь выше казенных) */
  function singleBest(forks, tokens) {
    var i, best = 0, bestIdx = -1;
    for (i = 0; i < forks.length; i++) {
      var sc = forkScore(forks[i], tokens);
      if (sc > best) { best = sc; bestIdx = i; }
    }
    return best > 0 ? bestIdx : -1;
  }
  /* токены депеши, пригодные к прибивке дѣла: безъ служебныхъ и безъ самого конфликтнаго слова */
  function contentTokens(tokens, confKey) {
    var out = [];
    for (var i = 0; i < tokens.length; i++) {
      var t = tokens[i];
      if (SMALL[t]) continue;
      if (t === confKey) continue;
      if (t.length >= confKey.length && t.indexOf(confKey) === 0) continue;
      out.push(t);
    }
    return out;
  }
  function isShortDepesh(tokens, confKey) {
    return contentTokens(tokens, confKey).length === 0;
  }

  /* ---------- установка поверху двери ---------- */
  function install() {
    if (window.__zaharLexWrapDone) return true;
    var a = window.ZAHAR_ASK;
    if (typeof a !== 'function') return false;
    if (!window.__zaharCustomWrapDone && tries < 200) return false;
    /* эт.12б: звёздное ожиданіе снято — порядокъ даетъ lex раньше звёздъ */
    window.__zaharLexWrapDone = true;
    var _ask = a;
    var pending = null;

    function nameNow() {
      var N = 'сударь';
      try { if (window.ZAHAR_USER_NAME) N = String(window.ZAHAR_USER_NAME); } catch (e) {}
      try { if (window.ZAHAR_PROFILE && window.ZAHAR_PROFILE.name) N = String(window.ZAHAR_PROFILE.name); } catch (e2) {}
      return N;
    }
    var NUMW = { 2: 'двѣ', 3: 'три', 4: 'четыре', 5: 'пять', 6: 'шесть', 7: 'семь', 8: 'восемь', 9: 'девять', 10: 'десять' };
    function numForm(n) {
      var word = NUMW[n] || String(n);
      var form = (n >= 2 && n <= 4) ? 'статьи' : 'статей';
      return word + ' ' + form;
    }

    function clarify(conf, forks) {
      var N = nameNow();
      var rep = CLARIFIES[conf.key];
      if (!rep) rep = 'Что вы, {N}, о нём хотите услышать — можно поконкретнѣе вопросъ?';
      var txt = rep.replace(/\{N\}/g, N);
      pending = { word: conf.key, forks: forks, t: Date.now(), orig: conf.orig || '' };
      console.info(TAG + 'развилка "' + conf.key + '" — переспросъ (' + forks.length + ' дѣла' + (rep ? ', живой переспросъ' : ', общая формула') + ')');
      return txt;
    }

    /* выбор дѣла по ответу: числа, живые слова, слова ярлыковъ */
    function resolvePick(tokens) {
      var j, t;
      for (j = 0; j < tokens.length; j++) {
        t = tokens[j];
        if (/^(перв|1|одно|первый)/.test(t)) return 0;
        if (/^(втор|2|второй)/.test(t)) return 1;
        if (/^(трет|3|третий)/.test(t)) return 2;
      }
      var i, f;
      for (i = 0; i < pending.forks.length; i++) {
        f = pending.forks[i];
        if (f.kind === 'custom' && KW.custom) {
          for (j = 0; j < tokens.length; j++) if (KW.custom.test(tokens[j])) return i;
        }
        if (f.kind === 'dict' && KW.dict) {
          for (j = 0; j < tokens.length; j++) if (KW.dict.test(tokens[j])) return i;
        }
        if (f.kind === 'words' && KW.words) {
          for (j = 0; j < tokens.length; j++) if (KW.words.test(tokens[j])) return i;
        }
        if (f.kind === 'chatbrain' && KW.chatbrain) {
          for (j = 0; j < tokens.length; j++) if (KW.chatbrain.test(tokens[j])) return i;
        }
        if (f.kind === 'tales' && KW.tales) {
          for (j = 0; j < tokens.length; j++) if (KW.tales.test(tokens[j])) return i;
        }
      }
            /* слова ярлыковъ: «про звѣря» → дѣло о звѣрѣ; точное совпаденіе сильнѣе */
            var bestIdx = singleBest(pending.forks, tokens);
            if (bestIdx >= 0) return bestIdx;
      for (j = 0; j < tokens.length; j++) {
        if (/^(отстан|отстав|забудь|не надо|ничего|мимо)/.test(tokens[j])) return -2;
      }
      return null;
    }

    function route(fork, orig) {
      if (fork.kind === 'dict' || fork.kind === 'words') {
        /* статья — утвержденный текстъ: «w — b» (какъ словарь отвечаетъ на сайте) */
        console.info(TAG + 'дѣло выбрано молча: статья "' + fork.w + '"');
        return fork.body;
      }
      if (fork.kind === 'custom') {
        console.info(TAG + 'дѣло выбрано молча: тетрадная запись');
        return _ask.call(this, orig);
      }
      window.__zaharLexSkipCustom = 1;
      console.info(TAG + 'дѣло выбрано молча: ' + fork.label);
      return _ask.call(this, orig);
    }

    function wrapped(q) {
      try {
        var tokens = toks(q);
        try { if (/сколько мне лет|сколько мне годов|какой мой возраст|\d+\s*(?:год|года|годов|лет)/i.test(String(q || '').toLowerCase())) window.__zaharAgeAsked = true; } catch (eFlagAge) {}
        if (pending) {
          if (Date.now() - pending.t > PENDING_MS) {
            console.info(TAG + 'переспросъ про "' + pending.word + '" остылъ (2 мин.)');
            pending = null;
          } else {
            var wide = toksWide(q);
            var pick = resolvePick(wide);
            var saved0 = pending;
            if (pick === null || pick === -2) {
              pending = null;
              /* №182: въ ответе на переспросъ можетъ прийти НОВАЯ содержательная
                 тема (конфликт, не служебный корень, не то что переспрашивали) —
                 тогда тема обрабатывается заново, безъ слиянія. Иначе — слияніе:
                 тема переспроса + ответъ гостя идутъ нижнимъ дѣламъ. */
              var conf2 = findConflict(wide);
              if (conf2 && conf2.key !== saved0.word && !SKIP_CONFLICT[conf2.key]) {
                console.info(TAG + 'на ответе переспроса — новая тема «' + conf2.key + '» — переспросъ снятъ, тему обрабатываю заново');
                return wrapped.call(this, q);
              }
              var merged = String(saved0.orig || '') + ' ' + String(q || '');
              merged = merged.replace(/\s+/g, ' ').trim();
              console.info(TAG + (pick === -2 ? 'переспросъ снятъ по просьбе' : 'ответъ не распознанъ — переспросъ снятъ') + ', тема сохранена: «' + merged + '»');
              var rest = Array.prototype.slice.call(arguments, 1);
              return _ask.call(this, merged, rest[0], rest[1], rest[2], rest[3], rest[4]);
            }
            var saved = pending;
            pending = null;
            var fork = saved.forks[pick] || saved.forks[0];
            return route(fork, saved.orig || q);
          }
        }
        try { /* эт.12б: звёздная вилка — «что видно» и т.д. — звёздамъ */
          if (/^что\s+видно|^что\s+на\s+небе|^как(?:ие)?\s+(?:зв[еѣ]зд|созв[еѣ]зд)|^каков[аы]?\s+(?:зв[еѣ]зд|небо)|солнцестоян|солнцеворот|равноденств/.test(String(q || '').toLowerCase()) && typeof window.zaharStarsReply === 'function') return window.zaharStarsReply(q);
        } catch (eZ21) {}
        /* эт.12б: возрастные и отчество-депеши — сквозь вилку прямо вниз (№128 ниже) */
        try {
          var _qg11c = String(q || '').toLowerCase().replace(/ё/g, 'е');
          if (/^\d{1,3}(?:\s+(?:года|годов|лет))?(?![а-яё])/.test(_qg11c)) { window.__zLexSkip71 = 1; conf = null; }
          if (/^(?:мо[её]|мое)\s+отчество/.test(_qg11c)) { window.__zLexSkip71 = 1; conf = null; }
          if (/живц|давлен|барометр/.test(_qg11c)) { window.__zLexSkip71 = 1; conf = null; }
          if (/(?:^|[^а-я])коф[её](?:[^а-я]|$)/.test(_qg11c) && /пью|пил|попил|попивал|люблю|нрав|отведал/.test(_qg11c)) conf = null;
        } catch (eQ11c) {}
        var conf = findConflict(tokens);
        try { /* эт.12б: стоп-гейты — вилка не глотаетъ приветствія, отбивки, словарь, чай, имя, возрастъ */
          var _qg71b = String(q || '').toLowerCase().replace(/ё/g, 'е').replace(/ѣ/g, 'е').replace(/[ъь]/g, '');
          if (/^(?:привет|здравств|добр[оыыйй]|доброе утро|добрый день|добрый вечер|здорово|салам|приветик|бай|пока|до свидан|проща|сударь|мой дорог|господин|поехали|ладно|ок|окей|хорошо|да|нет|ясно|понятно|спасибо|благодарствую|отбой|вот и всё|список|тетрадь|проверка)/.test(_qg71b)) conf = null;
          if (/праздник/.test(_qg71b)) conf = null;
          if (/^что\s+такое|^кто\s+такой|^что\s+за\s/.test(_qg71b)) conf = null;
          if (/(?:^|[^а-я])чай(?:[^а-я]|$)/.test(_qg71b) && /пью|пил|попил|попивал|люблю|нрав|отведал/.test(_qg71b)) conf = null;
          if (/(?:^|[^а-я])коф[её](?:[^а-я]|$)/.test(_qg71b) && /пью|пю|пил|попил|попивал|люблю|нрав|отведал/.test(_qg71b)) conf = null;
          if (/(?:^|[^а-я])я\s+из\s+[а-я]{3,20}/.test(_qg71b)) conf = null;
          if (/^\d{1,3}(?:\s+(?:года|годов|лет))?(?![а-яё])/.test(_qg71b)) conf = null;
          if (/^\d{1,3}$/.test(_qg71b.trim()) && window.__zaharAgeAsked) {
            var _ageLx = parseInt(_qg71b.trim(), 10);
            if (_ageLx >= 5 && _ageLx <= 99) {
              window.ZAHAR_USER_AGE = _ageLx;
              try { if (window.ZAHAR_PROFILE && typeof window.ZAHAR_PROFILE.notePerson === 'function') window.ZAHAR_PROFILE.notePerson('', '', _ageLx, '', ''); } catch (eAgeLx) {}
              window.__zaharAgeAsked = false;
              var _ywLx = (_ageLx % 10 === 1 && _ageLx % 100 !== 11) ? 'годъ' : ((_ageLx % 10 >= 2 && _ageLx % 10 <= 4 && (_ageLx % 100 < 10 || _ageLx % 100 >= 20)) ? 'года' : 'лет');
              return 'Въ тетрадку записалъ: вамъ ' + _ageLx + ' ' + _ywLx + (typeof window.ZAHAR_USER_NAME === 'string' && window.ZAHAR_USER_NAME ? ', ' + window.ZAHAR_USER_NAME : '') + '. Такъ и значится.';
            }
          }
          if (/(?:^|[^а-я])совет(?:[^а-я]|$)/.test(_qg71b) && /(?:^|[^а-я])(рыбачит|рыбалк|удочк|кл[еѣ]в|клев)/.test(_qg71b)) conf = null;
          if (/^(?:мо[её]|мое)\s+отчество/.test(_qg71b)) conf = null;
          if (/^дальше|^еще/.test(_qg71b)) conf = null;
          /* №114-4г: лор-имена и мѣста — переспрос не глотаемъ */
          if (/(?:игнат|тихон|черных|аркад|демидов|заповедн|иркутск|морозов)/.test(_qg71b)) conf = null;
        } catch (eGates71) {}
        if (conf) {
          if (SKIP_CONFLICT[conf.key]) { /* служебный корень — вилку не ставимъ */ }
          else {
          conf.orig = q;
          var forks = buildForks(conf.key, conf.readers);
          if (forks.length === 0) { /* нѣтъ содержательныхъ дѣлъ — нижніе сами */ }
          else {
            var ct = contentTokens(tokens, conf.key);
            if (ct.length) {
              var pick = singleBest(forks, ct);
              if (pick >= 0) return route(forks[pick], q);
              /* неясно: короткая депеша → переспросъ, длинная — обычный ходъ */
              if (isShortDepesh(tokens, conf.key)) return clarify(conf, forks);
            } else {
              if (forks.length === 1) return route(forks[0], q);
              if (forks.length >= 2) return clarify(conf, forks);
            }
          }
        }
        }
      } catch (e) {
        console.warn(TAG + 'сбой слоя — депеша обычнымъ ходомъ (' + (e && e.message || e) + ')');
      }
      return _ask.apply(this, arguments);
    }

    window.ZAHAR_ASK = wrapped;
    window.zaharLexStatus = function () {
      var r = reg();
      var n = r ? Object.keys(r).length : 0;
      console.info(TAG + 'регистръ — ' + (r ? n + ' конфликтовъ' : 'НЕ ДОШЕЛЪ (файлъ zahar_conflicts.js)') +
        '; переспросъ въ памяти — ' + (pending ? '"' + pending.word + '"' : 'нетъ') +
        '; слой — ' + (window.__zaharLexWrapDone ? 'всталъ поверху двери' : 'еще не всталъ'));
      return { registered: n, pending: pending ? pending.word : null };
    };
    console.info(TAG + 'словотолкователь №182 всталъ поверху двери: регистръ ' + (reg() ? Object.keys(reg()).length + ' конфликтовъ' : 'не дошелъ'));
    return true;
  }

  var timer = setInterval(function () {
    tries++;
    var a = null;
    try { a = window.ZAHAR_ASK; } catch (e) { a = null; }
    if (typeof a !== 'function') { if (tries > 400) clearInterval(timer); return; }
    if (window.__zaharCustomWrapDone) { /* эт.12б: звёздное ожиданіе снято */
      clearInterval(timer);
      install();
    } else if (tries > 400) {
      clearInterval(timer);
    }
  }, 100);
})();

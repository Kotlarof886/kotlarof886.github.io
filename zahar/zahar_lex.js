/* ============================================================
   zahar_lex.js — словотолковательный слой. №175 (5.12.2026). v1.
   Читает регистр конфликтов window.ZAHAR_CONFLICTS — его пишет
   авто-сканер tools/zahar_conflict_scan.js при каждом push (№174).
   Максим ничего не делает: заливка любаго файла обновляет регистр.

   Что делает слой:
   — депеша с конфликтным словом (у слова ≥2 читателей, среди них
     тетрадь-кастомъ) и короткая депеша → переспрос:
     «{Слово}, {N}? Двоякое дѣло: первое — {A}, второе — {B}. Про какое?»
   — память о переспросе 2 минуты;
   — ответ «первое/второе/1/2» или словом-меткой («тетрадь», «словарь»,
     «мозгъ», «сказы», «казенныя») → Захар ведёт депешу к выбранному дѣлу;
   — выбор нижнего слоя (не тетрадь) → флаг __zaharLexSkipCustom:
     кастом v47 молчит, депеша идёт ниже (чат/мозгъ/словарь);
   — выбор тетради → переспрос снят, депеша идёт вниз, кастом самъ ответит;
   — нераспознанный ответ → переспрос снят, депеша обычным ходом.

   Не переспрашивает:
   — конфликты без тетради (читатели ниже разрулятся сами по цепи);
   — конфликты съ звёздным слоем (онъ самъ переспрашиваетъ — №136);
   — длинные депеши (где есть другіе содержательные слова):
     «сколько времени» проходитъ мимо, «ПРО ТРАКТИРЪ» — переспрос.

   Подключать в index.html ПОСЛЕ звёздного тега и тега регистра:
     <script src="zahar/zahar_conflicts.js?v=175"></script>
     <script src="zahar/zahar_lex.js?v=175"></script>
   Кастому нужен патч v47 (флаг __zaharLexSkipCustom).
   ============================================================ */
(function () {
  var TAG = '[словотолкователь] ';
  var PENDING_MS = 2 * 60 * 1000; /* память о переспросе: 2 минуты */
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
  /* для разбора ОТВЕТА на переспросъ: цифры и короткие слова тоже учитываемъ */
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

  /* служебные слова, при которых депеша ещё считается «короткой» */
  var SMALL = {};
  'про о об а но и что за э ну да'.split(' ').forEach(function (w) { SMALL[w] = 1; });

  /* слова-метки читателей: ими тоже можно отвечать */
  var MARK = {
    custom: 'тетрад|тетради|твои записки',
    dict: 'словар|словотолков|статья',
    brain: 'мозг|мозговой',
    tales: 'сказ|кушань|еда|кухня',
    words: 'казен|энциклопед'
  };

  /* ---------- регистръ ---------- */
  function reg() {
    try {
      var c = window.ZAHAR_CONFLICTS;
      if (c && typeof c === 'object') return c;
    } catch (e) {}
    return null;
  }

  /* найти конфликтное слово для токенов депеши */
  function findConflict(tokens) {
    var r = reg();
    if (!r) return null;
    var conf = null, confKey = null;
    for (var i = 0; i < tokens.length; i++) {
      var t = tokens[i];
      for (var k in r) {
        var kk = String(k);
        if (kk.length < 3) continue;
        var hit = (t === kk) || (t.length >= kk.length && t.indexOf(kk) === 0);
        if (hit) {
          var rs = r[k] && r[k].readers;
          if (!rs || rs.length < 2) continue;
          var hasCustom = false, hasStars = false;
          rs.forEach(function (x) { if (x.f === 'custom') hasCustom = true; if (x.f === 'stars') hasStars = true; });
          if (hasStars) continue; /* звёздный слой самъ разруливаетъ */
          if (!hasCustom) continue; /* нижние слои разрулятся по цепи */
          conf = r[k]; confKey = kk; break;
        }
      }
      if (conf) break;
    }
    return conf ? { key: confKey, readers: conf.readers } : null;
  }

  /* «короткая» депеша: все значимые токены — конфликтное слово али служебные */
  function isShortDepesh(tokens, confKey) {
    for (var i = 0; i < tokens.length; i++) {
      var t = tokens[i];
      if (SMALL[t]) continue;
      if (t === confKey) continue;
      if (t.length >= confKey.length && t.indexOf(confKey) === 0) continue;
      return false;
    }
    return true;
  }

  /* ---------- установка поверху двери ---------- */
  function install() {
    if (window.__zaharLexWrapDone) return true;
    var a = window.ZAHAR_ASK;
    if (typeof a !== 'function') return false;
    if (!window.__zaharCustomWrapDone && tries < 200) return false; /* дожидаемся кастома */
    if (!window.__zaharStarsWrapDone && tries < 40) return false;   /* дожидаемся звёздъ (до 4 сек.) */
    window.__zaharLexWrapDone = true;
    var _ask = a;

    /* ---------- память о переспросе ---------- */
    var pending = null; /* {word, readers, t, options} */

    function buildOptions(readers) {
      /* тетрадь — всегда первый выбор; нижние — дальше */
      var lower = readers.filter(function (x) { return x.f !== 'custom'; });
      return [{ f: 'custom', label: 'изъ тетради' }].concat(lower);
    }

    function clarify(q, conf) {
      var N = 'сударь';
      try { if (window.ZAHAR_USER_NAME) N = String(window.ZAHAR_USER_NAME); } catch (e) {}
      try { if (window.ZAHAR_PROFILE && window.ZAHAR_PROFILE.name) N = String(window.ZAHAR_PROFILE.name); } catch (e2) {}
      var opts = buildOptions(conf.readers);
      var word = String(q || '').trim();
      var txt;
      if (opts.length === 2) {
        txt = word + ', ' + N + '? Двоякое дѣло: первое — ' + opts[0].label + ', али второе — ' + opts[1].label + '? Про какое?';
      } else {
        var parts = [];
        for (var i = 0; i < opts.length; i++) parts.push((i + 1) + ') ' + opts[i].label);
        txt = word + ', ' + N + '? Несколько дѣлъ: ' + parts.join('; ') + '. Про какое?';
      }
      pending = { word: conf.key, readers: conf.readers, t: Date.now(), options: opts, orig: q };
      console.info(TAG + 'двоякое слово "' + conf.key + '" — переспросъ поставленъ (читатели: ' +
        conf.readers.map(function (r) { return r.label; }).join(' + ') + ')');
      return txt;
    }

    /* разборъ ответа на переспрос */
    function resolvePick(tokens) {
      var j, t;
      for (j = 0; j < tokens.length; j++) {
        t = tokens[j];
        if (/^(перв|1|одно|первый)/.test(t)) return 0;
        if (/^(втор|2|второй)/.test(t)) return 1;
        if (/^(трет|3|третий)/.test(t)) return 2;
      }
      var picks = [pending.options[0].f, pending.options[1] ? pending.options[1].f : null, pending.options[2] ? pending.options[2].f : null];
      for (j = 0; j < tokens.length; j++) {
        t = tokens[j];
        if (MARK.custom && new RegExp(MARK.custom).test(t)) return idxOf('custom');
        if (MARK.dict && new RegExp(MARK.dict).test(t)) return idxOf('dict');
        if (MARK.brain && new RegExp(MARK.brain).test(t)) return idxOf('brain');
        if (MARK.tales && new RegExp(MARK.tales).test(t)) return idxOf('tales');
        if (MARK.words && new RegExp(MARK.words).test(t)) return idxOf('words');
      }
      /* «отстань/не надо» — снять переспросъ */
      for (j = 0; j < tokens.length; j++) {
        if (/^(отстан|отстав|забудь|не надо|ничего|мимо)/.test(tokens[j])) return -2;
      }
      return null;
      function idxOf(f) {
        for (var i = 0; i < pending.options.length; i++) if (pending.options[i].f === f) return i;
        return null;
      }
    }

    function wrapped(q) {
      try {
        var tokens = toks(q);
        /* 1) живой переспросъ — разбираем ответъ */
        if (pending) {
          if (Date.now() - pending.t > PENDING_MS) {
            console.info(TAG + 'переспросъ про "' + pending.word + '" остылъ (2 мин.)');
            pending = null;
          } else {
            var pick = resolvePick(toksWide(q));
            var saved = pending;
            pending = null;
            if (pick === null || pick === -2) {
              console.info(TAG + 'ответъ не распознанъ — переспросъ снятъ, депеша обычнымъ ходомъ');
              return _ask.apply(this, arguments);
            }
            var chosen = saved.options[pick] || saved.options[0];
            console.info(TAG + 'дѣло выбрано: ' + chosen.label);
            if (chosen.f !== 'custom') {
              window.__zaharLexSkipCustom = 1; /* кастомъ v47 пропуститъ и сниметъ флагъ */
            }
            return _ask.call(this, saved.orig);
          }
        }
        /* 2) новое конфликтное слово — переспросъ */
        var conf = findConflict(tokens);
        if (conf && isShortDepesh(tokens, conf.key)) {
          return clarify(q, conf);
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
    console.info(TAG + 'словотолкователь №175 всталъ поверху двери: регистръ ' + (reg() ? Object.keys(reg()).length + ' конфликтовъ' : 'не дошелъ'));
    return true;
  }

  /* ожидание: кастомъ обязателенъ, звёзды — до 4 секундъ */
  var timer = setInterval(function () {
    tries++;
    var a = null;
    try { a = window.ZAHAR_ASK; } catch (e) { a = null; }
    if (typeof a !== 'function') { if (tries > 400) clearInterval(timer); return; }
    var starsSettled = window.__zaharStarsWrapDone || tries > 40;
    if (window.__zaharCustomWrapDone && starsSettled) {
      clearInterval(timer);
      install();
    } else if (tries > 400) {
      clearInterval(timer);
    }
  }, 100);
})();

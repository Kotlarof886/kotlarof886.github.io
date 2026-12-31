/* === Сборка №213А (31.12.2026) — Тетрадь имени и неприязни, анти-повтор клёва щуки, экспорт словаря и защита от баек === */
/* === Сборка №211Б (31.12.2026) — Закрытіе короткой ветки клѣва щуки: контроль по полному итоговому тексту === */
/* === Сборка №202А (30.12.2026) — Утверждённые пулы Блоков 25–27, починка погоды на file://, тетрадь, Покров и ротация клёва === */
/* === Сборка №200А (30.12.2026) — Починка погоды и ветра, перенос тетради при смене имени, Пасха/приметы и анти-повтор клёва === */
/* === Сборка №197 (29.12.2026) — Канон v1.1 (реестр zahar_relays_registry.json + контракт сигнала + packet_prep) + закрытие отчёта Наблюдателя (v8.4) === */
/* === Сборка №175 (27.12.2026) — Полка клёва + самообеспечение по барометру + запрет хвоста на отбойнике === */
/* === Сборка №172 (27.12.2026) — Анти-рекурсия (Render process gone) + Модули zahar_klev и zahar_stars с релейными замками === */

/* №172: реле клёва (Шина 9 — KLEV). Вынесено изъ zahar_chat_171.js: Z74_KLEVW, z74kshort,
   zaharKlevReply, zaharFishReply, zaharBiteReply. Релейный замок Канона VI на входѣ публичныхъ.
   Загрузка: послѣ (или до) zahar_chat_172.js — мѣсты K74/W75/WXN общія черезъ окно. */

(function () {

  /* мостъ общего клёвого стана: одинъ объектъ для chat и реле при любомъ порядкѣ загрузки */
  var K74 = window.ZAHAR_K74 = (window.ZAHAR_K74 || { data: null, ts: 0, lastAsk: 0, promise: null });
  if (typeof K74.promise === 'undefined') K74.promise = null; /* №175: кэшъ обещанія полки */
  var W75 = window.ZAHAR_W75 = (window.ZAHAR_W75 || { data: null, ts: 0 });
  var WXN = window.ZAHAR_WXN = (window.ZAHAR_WXN || { data: null, ts: 0 });

  /* лѣнивые мѣсты къ хелперамъ чата (экспортируются изъ zahar_chat_172.js) */
  function fill() { var f = window.zaharFill172; return f ? f.apply(null, arguments) : ''; }
  function femizeOut() { var f = window.zaharFemizeOut172; return f ? f.apply(null, arguments) : ''; }
  function pick() { var f = window.zaharPick172; return f ? f.apply(null, arguments) : ''; }
  function prePick11() { var f = window.zaharPrePick11; return f ? f.apply(null, arguments) : ''; }
  function fillN11() { var f = window.zaharFillN11; return f ? f.apply(null, arguments) : ''; }
  function __zDeck156() {
    var f = window.zaharDeck156w;
    if (typeof f === 'function') return f.apply(null, arguments);
    /* №176: фолбэкъ на каноничную колоду window.zaharDeckPick (мостъ №156, какъ въ zahar_chat.js) —
       иначе всѣ колодные реплики клѣва пустуютъ (window.zaharDeck156w въ пакете никемъ не ставится) */
    try {
      var a = arguments;
      if (window.zaharDeckPick && a && a.length && a[0] && a[0].length) {
        var _k176 = (a.length > 1 && a[1] != null) ? a[1] : null;
        var _v176 = _k176 ? window.zaharDeckPick(a[0], _k176) : window.zaharDeckPick(a[0]);
        if (_v176 !== null && _v176 !== undefined) return _v176;
      }
    } catch (eDeck176) {}
    return '';
  }
  function __zDeckIdx156() { var f = window.zaharDeckIdx156w; if (typeof f === 'function') return f.apply(null, arguments); /* №173: фолбэк — случайный индексъ */ var _p173 = arguments[0]; return _p173 && _p173.length ? Math.floor(Math.random() * _p173.length) : 0; }
  function z74canon() { var f = window.z74canon172; return f ? f.apply(null, arguments) : ''; }
  function zaharFishOf() { var f = window.zaharFishOf172; return f ? f.apply(null, arguments) : null; }
  function zaharCulmClock136() { var f = window.zaharCulmClock136; return f ? f.apply(null, arguments) : null; }
  function zaharCulmWord136() { var f = window.zaharCulmWord136; return f ? f.apply(null, arguments) : null; }
  function zaharCulmTail136() { var f = window.zaharCulmTail136; return f ? f.apply(null, arguments) : null; }
  function zaharMoonFrac136() { var f = window.zaharMoonFrac136; return f ? f.apply(null, arguments) : null; }
  function moonPhase77() { var f = window.moonPhase77; return f ? f.apply(null, arguments) : null; }
  function zaharObFresh129() { var f = window.zaharObFresh129; return f ? f.apply(null, arguments) : null; }
  function zaharWater110() { var f = window.zaharWater110; return f ? f.apply(null, arguments) : null; }
  function zaharStamp121() { var f = window.zaharStamp121; return f ? f.apply(null, arguments) : ''; }
  var Z74_ACC_DOW = { 'воскресенье': 'воскресенье', 'понедельник': 'понедѣльникъ', 'вторник': 'вторникъ', 'среда': 'среду', 'четверг': 'четвергъ', 'пятница': 'пятницу', 'суббота': 'субботу' };

  /* z74names и zaharKlevDayIndex — перенесены изъ zahar_chat_171.js (10240–10244, 10330–10342) */
  function z74names(arr) {
    if (!arr || !arr.length) return '';
    if (arr.length === 1) return arr[0];
    return arr.slice(0, -1).join(', ') + ' и ' + arr[arr.length - 1];
  }

  function zaharKlevDayIndex(s) {
    var d = K74.data;
    if (!d || !d.days || !d.days.length) return 0;
    if (/послезавтра/.test(s)) return Math.min(2, d.days.length - 1); /* №105 п.1: days[off], а не отказывающийся ноль — по разницѣ часовыхъ поясовъ days[0].date можетъ быть уже завтра */
    if (/(?:(?:^|[^а-я])завтра)/.test(s)) return Math.min(1, d.days.length - 1);
    var pats = [['воскресен', 'воскресенье'], ['понедельн', 'понедельник'], ['вторник', 'вторник'], ['сред[ауы]', 'среда'], ['четверг', 'четверг'], ['пятниц', 'пятница'], ['суббот', 'суббота']];
    for (var i = 0; i < pats.length; i++) {
      if (new RegExp(pats[i][0]).test(s)) {
        for (var j = 0; j < d.days.length; j++) if (d.days[j].dow === pats[i][1]) return j;
      }
    }
    return 0;
  }


var Z74_KLEVW = (function () { try { return (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.Z74_KLEVW) || {}; } catch (eP168) { return {}; } })();
  var Z74_KLABEL = { 1: 'нѣтъ вовсе', 2: 'почти нѣтъ', 3: 'жидкій', 4: 'вялый', 5: 'половинчатый', 6: 'серединный', 7: 'серединный съ добромъ', 8: 'добрый', 9: 'добрый превыше хвалы', 10: 'сильный, яръ' };
  var Z74_KSHORT = { 1: 'нѣтъ', 2: 'нѣтъ', 3: 'жидкій', 4: 'вялый', 5: 'половинчатый', 6: 'серединный', 7: 'серединный', 8: 'добрый', 9: 'добрый', 10: 'сильный' };
  var Z74_KRING = {};
  function z74kphrase(sc) {
    sc = Math.min(10, Math.max(1, sc));
    var pool = Z74_KLEVW[sc];
    if (!pool || !pool.length) return Z74_KSHORT[sc]; /* №173: пустой пул — короткая форма вместо паденья */
    var i, tries = 0;
    do { i = __zDeckIdx156(pool); tries++; }
    while (pool.length > 1 && Z74_KRING[sc] === i && tries < 8);
    Z74_KRING[sc] = i;
    return pool[i];
  }
  function z74kshort(sc) {
    sc = Math.min(10, Math.max(1, sc));
    return Z74_KSHORT[sc];
  }
try { window.z74kshort74 = z74kshort; } catch (eExpK152) {} /* №152 */
  function z74tail(sc) {
    var ph = z74kphrase(sc);
    var t = ph.replace(/^Кле[ва]а?[^:]*:\s*/, '').replace(/^—\s*/, '');
    if (t !== ph) return t.charAt(0).toUpperCase() + t.slice(1);
    return ph;
  }

  /* №114-3.7б: пулы Z74_PRES_FLAT/FALL/RISE сняты (мёртвые, ссылокъ нѣтъ) */

  /* №173: живой прогнозъ клѣва — по погодѣ (zaharWxDays75) и фазѣ луны (moonCat78), пока полка не встала */
  /* №175: единый загрузчикъ полки клѣва — два пути (/data/klev.json и data/klev.json), кэшъ обещанія K74.promise */
  function _klevToday129(d) {
    if (!d || !d.days || !d.days.length) return false;
    var n = new Date();
    var _mk129 = function (dt) { return dt.getFullYear() + '-' + String(dt.getMonth() + 1).padStart(2, '0') + '-' + String(dt.getDate()).padStart(2, '0'); };
    var _t129a = _mk129(n), _t129b = _mk129(new Date(Date.now() + 864e5));
    for (var i = 0; i < d.days.length; i++) if (d.days[i].date === _t129a || d.days[i].date === _t129b) return true;
    return false;
  } /* №175: сводка годна съ сегодняшней ИЛИ завтрашней датой */
  function zaharKlevLoad175() {
    if (K74.data && _klevToday129(K74.data)) return Promise.resolve(K74.data);
    if (K74.promise) return K74.promise;
    K74.promise = fetch('/data/klev.json?v=' + Date.now())
      .then(function (r) { return r.ok ? r.json() : null; })
      .catch(function () { return null; }) /* №175: абсолютный путь не взялъ — второй путь */
      .then(function (j) {
        if (j && j.days && j.days.length) return j;
        return fetch('data/klev.json?v=' + Date.now()).then(function (r2) { return r2.ok ? r2.json() : null; }).catch(function () { return null; });
      })
      .then(function (j) {
        K74.promise = null;
        if (j && j.days && j.days.length) { K74.data = j; K74.ts = Date.now(); try { console.log('[zahar_klev] №175: полка клѣва встала: ' + (j.days || []).length + ' дней'); } catch (eLB3) {} return j; }
        return null;
      });
    return K74.promise;
  }
  function zaharKlevDataGrab103() { return zaharKlevLoad175(); } /* №175: мостъ старыхъ именъ на единый загрузчикъ */
  function zaharKlevPrefetch() { return zaharKlevLoad175(); }
  try { zaharKlevLoad175(); } catch (eLB5) {} /* №175: стартъ подкачки немедленно при загрузкѣ файла */

  function zaharKlevLive175(s) {
    var wx = null, mc = null;
    try { if (typeof window.zaharWxDays75 === 'function') wx = window.zaharWxDays75(); } catch (eW75) {}
    try { if (typeof window.moonCat78 === 'function') mc = window.moonCat78(); } catch (eM78) {}
    var sc = 5; /* №175: отбойника болѣе нѣтъ — живой баллъ всегда */
    var _pr175 = 0;
    if (wx == null && mc == null) {
      /* №175: ни погоды, ни луны — сезонный баллъ по мѣсяцу + давленіе изъ ZAHAR_WXN → ZAHAR_W75 → zahar_wx_v2 */
      var _m175 = new Date().getMonth() + 1;
      sc = (_m175 === 12 || _m175 <= 2) ? 4 : ((_m175 === 6 || _m175 === 7) ? 6 : 5);
      try { if (window.ZAHAR_WXN && window.ZAHAR_WXN.data) { var _nd175 = window.ZAHAR_WXN.data; _pr175 = Number((_nd175.pressure || (_nd175.current && _nd175.current.pressure)) || 0); } } catch (eWN175) {}
      if (!_pr175) { try { if (window.ZAHAR_W75 && window.ZAHAR_W75.data) { var _d75l = window.ZAHAR_W75.data; _pr175 = Number((_d75l.pressure || (_d75l.days && _d75l.days[0] && _d75l.days[0].pressure) || (Array.isArray(_d75l) && _d75l[0] && _d75l[0].pressure)) || 0); } } catch (eW75q) {} }
      if (!_pr175) { try { var _v2l = JSON.parse(window.localStorage.getItem('zahar_wx_v2') || 'null') || {}; _pr175 = Number((_v2l.pressure || (_v2l.current && _v2l.current.pressure) || (_v2l.days && _v2l.days[0] && _v2l.days[0].pressure)) || 0); } catch (eV2x) {} }
      if (_pr175 && Math.abs(_pr175 - 750) > 12) sc -= 1;
      sc = Math.min(10, Math.max(1, sc));
      var _pl = [];
      _pl.push(femizeOut(fill('Полка съ гидропостомъ еще съ колесъ не встала, {N}, но клѣвъ я считаю живымъ счетомъ: по мѣсяцу и по барометру нынѣ «' + Z74_KSHORT[sc] + '»: ' + z74tail(sc))));
      try { window.__zaharLastTopic97 = 'klev'; } catch (eT97lv) {}
      return _pl.join(' ');
    }
    var mcName = String((mc && (mc.name || mc.cat)) || mc || '');
    if (/новолун|нова/.test(mcName)) sc = 3; else if (/полнолун|полн/.test(mcName)) sc = 4; else if (/растущ|молод|прибыв/.test(mcName)) sc = 6;
    try {
      if (wx && wx.length) {
        var w0 = wx[0] || {};
        var cond = String(w0.condition || w0.descr || '').toLowerCase();
        if (/дожд|снег|гроз|лив/.test(cond)) sc -= 2;
        else if (/ясн|чист/.test(cond)) sc += 1;
        _pr175 = Number(w0.pressure || 0);
        if (_pr175 && Math.abs(_pr175 - 750) > 12) sc -= 1;
      }
    } catch (eW75b) {}
    sc = Math.min(10, Math.max(1, sc));
    var p = [];
    p.push(femizeOut(fill('Полка съ гидропостомъ еще съ колесъ не встала, {N}, но клѣвъ я считаю живымъ счетомъ: по погодѣ и по мѣсяцу нынѣ «' + Z74_KSHORT[sc] + '»: ' + z74tail(sc))));
    try { window.__zaharLastTopic97 = 'klev'; } catch (eT97lv2) {}
    return p.join(' ');
  }

  /* №175: диспетчеръ — полка стоитъ → строимъ сразу; полки нетъ → дожидаемся самоподкачки (отбойника нѣтъ) */
  function zaharKlevReply(s) {
    if (window.zaharBusOpen && !window.zaharBusOpen(9) && !window.__zaharForceListener157) { /* №173: устарѣвшее рѣшеніе прошлого хода не рѣжетъ */ var _dec175 = window.__zaharLamp1Decision154; if (_dec175 && _dec175.turn === window.__zaharTurn59e) return null; } /* Канонъ VI: релейный замок Шины 9 (KLEV) */
    /* №200А П.6д: анафора улова — местоименіе + свежій уловъ → сразу пер-рыбный клѣвъ, безъ переспроса */
    try {
      var _an200 = String(s || '');
      if (/(?:у\s+(?:него|ней)|о\s+н[её]м|о\s+ней|по\s+нему)/i.test(_an200) && /кл[её]в/i.test(_an200)) {
        var _lc200 = window.__zaharLastCatch103;
        if (_lc200 && (Date.now() - (_lc200.ts || 0)) < 600000) {
          var _fc200 = (_lc200.w || _lc200.fish || '');
          if (_fc200) { return zaharFishReply('клёв у ' + _fc200); }
        }
      }
    } catch (eAn200) {}
    var _d175 = K74.data;
    if (_d175 && _d175.days && _d175.days.length) return zaharKlevBuild175(s, _d175);
    return zaharKlevLoad175().then(function (d2) {
      if (d2 && d2.days && d2.days.length) { K74.data = d2; K74.ts = Date.now(); return zaharKlevBuild175(s, d2); } /* №175: безъ рекурсіи и безъ повторной проверки — прямо къ сборкѣ */
      return zaharKlevLive175(s);
    }).catch(function () { return zaharKlevLive175(s); });
  }
  function zaharKlevBuild175(s, d) {
    /* №112 п.1: fillN — местная тень (fillN живёт въ другомъ IIFE, здесь объявлена только fill) */
    var fillN = fill;
    try { window.__zaharLastTopic97 = 'klev'; } catch (eT97k) {}
    var di = zaharKlevDayIndex(s);
    /* №137: общий вопросъ о клеве (безъ дня и «завтра») — до 13:00 сводка на нынѣ, опосля — на завтра */
    if (di === 0 && d.days.length > 1 && new Date().getHours() >= 13 &&
        !/(?:(?:^|[^а-я])завтра)|послезавтра|воскресен|понедельн|вторник|сред[ауы]|четверг|пятниц|суббот/i.test(String(s || ''))) di = 1;
    var day = d.days[Math.min(di, d.days.length - 1)] || d.days[0]; /* №105 п.1: точный день не найденъ — берёмъ days[off], сводка строится всегда */
    var near = (di <= 1);
    var isToday = (day.date === d.date);
    var sc = Math.min(10, Math.max(1, Math.round((day.score || 0) / 10)));
    var dayAcc = isToday ? 'нынчѣ' : (Z74_ACC_DOW[day.dow] || (di === 1 ? 'завтра' : (di === 2 ? 'послезавтра' : (day.dow || 'ближайшій день'))));
    var _kbMN = ['января','февраля','марта','апреля','мая','іюня','іюля','августа','сентября','октября','ноября','декабря'];
    var _kbD = null;
    if (!isToday && day.date) {
      var _kbdd = String(day.date).split(/[-.]/);
      if (_kbdd.length >= 3 && +_kbdd[2] >= 1 && +_kbdd[2] <= 31 && +_kbdd[1] >= 1 && +_kbdd[1] <= 12) _kbD = { d: +_kbdd[2], m: +_kbdd[1] };
      else if (_kbdd.length === 2 && +_kbdd[1] >= 1 && +_kbdd[1] <= 12) _kbD = { d: +_kbdd[0], m: +_kbdd[1] };
    }
    var _kbPrep = (dayAcc === 'вторникъ') ? 'во вторникъ' : ((dayAcc === 'завтра' || dayAcc === 'послезавтра') ? dayAcc : 'въ ' + dayAcc);
    var _kbDateStr = (_kbD ? _kbD.d + ' ' + _kbMN[_kbD.m - 1] : (day.dow || 'ближайшій день'));
    var _kbTodayStr = (function () { var _kbT = new Date(); return _kbT.getDate() + ' ' + _kbMN[_kbT.getMonth()]; })();
    var _kbTmrStr = (function () { var _kbT = new Date(Date.now() + 864e5); return _kbT.getDate() + ' ' + _kbMN[_kbT.getMonth()]; })();
    var _kbWhen97 = isToday ? 'нынѣ' : (_kbPrep + (_kbD ? ', ' + _kbD.d + ' ' + _kbMN[_kbD.m - 1] : ''));
    var p = [];
    /* №113 ч.1: зачинъ — съ обязательной датой, безъ «на въ» и безъ канцелярита */
    var _kbL;
    if (isToday) _kbL = 'Гляжу въ рыбную вѣдомость на нынѣшній день, ' + _kbTodayStr + ', {N}: общій клѣвъ ожидается ' + z74kshort(sc) + ': ' + z74tail(sc);
    else if (di === 1) _kbL = 'Гляжу въ рыбную вѣдомость на завтра, ' + _kbTmrStr + ', {N}: общій клѣвъ ожидается ' + z74kshort(sc) + ': ' + z74tail(sc);
    else _kbL = 'Гляжу въ рыбную вѣдомость ' + _kbPrep + ', ' + _kbDateStr + ', {N}: общій клѣвъ ожидается ' + z74kshort(sc) + ': ' + z74tail(sc);
    p.push(femizeOut(fillN(_kbL)));
    /* №97: блокъ 2 — «Лучше всего беретъ»: группировка по высшему баллу */
    if (day.top && day.top.length) {
      var _tRing97 = {}, _tOrd97 = [];
      for (var _t97i = 0; _t97i < day.top.length; _t97i++) {
        var _t97e = day.top[_t97i];
        var _t97n = String(_t97e.n || _t97e.name || '').trim();
        if (!_t97n) continue;
        var _t97lab = z74kshort(Math.round((_t97e.s || 0) / 10));
        if (!_tRing97[_t97lab]) { _tRing97[_t97lab] = []; _tOrd97.push({ lab: _t97lab, s: _t97e.s || 0 }); }
        _tRing97[_t97lab].push(_t97n.charAt(0).toUpperCase() + _t97n.slice(1));
      }
      _tOrd97.sort(function (a97, b97) { return (b97.s - a97.s); });
      if (_tOrd97.length) {
        var _tCh97 = [];
        /* №113 ч.1: налимъ — ночной, отдельно отъ дневныхъ рыбъ */
        var _nAm113 = [], _day113 = [], _nAmS113 = null;
        for (var _t97g = 0; _t97g < Math.min(3, _tOrd97.length); _t97g++) {
          var _t97lab2 = _tOrd97[_t97g].lab, _t97names = _tRing97[_t97lab2];
          var _nA113 = [], _dA113 = [];
          for (var _t97k = 0; _t97k < _t97names.length; _t97k++) {
            if (/налим/i.test(_t97names[_t97k])) _nA113.push(_t97names[_t97k]); else _dA113.push(_t97names[_t97k]);
          }
          if (_nA113.length) { _nAm113.push(_nA113.join(', ')); _nAmS113 = _t97lab2; }
          if (_dA113.length) {
            var _xJoin113 = (_dA113.length > 1) ? (_dA113.slice(0, -1).join(', ') + ' и ' + _dA113[_dA113.length - 1]) : _dA113[0];
            _day113.push(_xJoin113 + ' — клѣвъ ' + _t97lab2); /* №98 2.4: форматъ по чину */
          }
        }
        var _bp98w = ''; /* №98 2.4: лучшее время сутокъ въ первую группу */
        try {
          if (day.bestpart && day.bestpart.name) {
            var _bpMap98 = { 'ночь': 'особливо ночью', 'утро': 'особливо на утренней зорѣ', 'день': 'особливо въ бѣлый день', 'вечер': 'особливо на вечерной зорѣ' };
            _bp98w = _bpMap98[String(day.bestpart.name)] || '';
          }
        } catch (e98bp) {}
        var _bpN113 = String(day.bestpart && day.bestpart.name || '');
        var _dayTag113 = (_bpN113 === 'день') ? ' (по бѣлому дню)' : ((_bpN113 === 'утро') ? ' (на утренней зорѣ)' : ''); /* №113 ч.1: дневнымъ — дневная пометка, «ночью» — только налиму */
        if (_nAm113.length) {
          if (_day113.length) _tCh97.push(_day113.join('; ') + _dayTag113);
          _tCh97.push(_nAm113.join(', ') + ' — клѣвъ ' + (_nAmS113 || 'серединный') + ' (особливо ночью)');
        } else if (_day113.length) {
          _tCh97.push(_day113.join('; ') + _dayTag113);
        }
        var _tWh113 = isToday ? 'нынчѣ' : ((di === 1 || di === 2) ? (di === 1 ? 'завтра' : 'послезавтра') : _kbPrep); /* №113 ч.1: время согласовано съ зачиномъ */
        if (_tCh97.length) p.push(femizeOut(fillN('Лучше всего беретъ ' + _tWh113 + ': ' + _tCh97.join('; ') + '.')));
      }
    }
    /* №97: блокъ 3 — «Изъ прочихъ»: avoid съ зимовкой въ конецъ, карась/сазанъ первыми; фолбэкъ на day.all */
    var _oth97 = [];
    /* №113 ч.1: зимній составъ — харіюсъ/таймень/стерлядь прочь; карась да сазанъ — строкой въ конецъ */
    var _mz113 = new Date().getMonth() + 1;
    var _isWin113 = (_mz113 === 12 || _mz113 <= 3);
    if (day.avoid && day.avoid.length) {
      var _oSeen97 = {}, _oOrd97 = [];
      var _hasKar113 = false;
      for (var _o97i = 0; _o97i < day.avoid.length; _o97i++) {
        var _o97e = day.avoid[_o97i];
        var _o97n = String(_o97e.n || _o97e.name || '').trim();
        if (!_o97n) continue;
        if (_isWin113 && /хариус|таймен|стерляд/i.test(_o97n)) continue;
        if (/карас|сазан/i.test(_o97n)) { _hasKar113 = true; continue; }
        var _o97w = String(_o97e.why || '').trim();
        var _o97wint = /зимоват|залегъ|спячк|въ иле/.test(z74canon(_o97w));
        if (!_oSeen97[_o97w]) { _oSeen97[_o97w] = { why: _o97w, wint: _o97wint, names: [] }; _oOrd97.push(_o97w); }
        _oSeen97[_o97w].names.push(_o97n.charAt(0).toUpperCase() + _o97n.slice(1));
      }
      var _oPr97 = [], _oWi97 = [], _oOt97 = [];
      for (var _o97g = 0; _o97g < _oOrd97.length; _o97g++) {
        var _o97grp = _oSeen97[_oOrd97[_o97g]], _o97nm = _o97grp.names.join(' ');
        if (_o97grp.wint) _oWi97.push(_oOrd97[_o97g]);
        else if (/карас|сазан/i.test(_o97nm)) _oPr97.push(_oOrd97[_o97g]);
        else _oOt97.push(_oOrd97[_o97g]);
      }
      _oOrd97 = _oPr97.concat(_oOt97).concat(_oWi97).slice(0, 3);
      for (var _o97f = 0; _o97f < _oOrd97.length; _o97f++) {
        var _o97g2 = _oSeen97[_oOrd97[_o97f]], _o97ns = _o97g2.names;
        var _o97join = (_o97ns.length > 1) ? (_o97ns.slice(0, -1).join(', ') + ' и ' + _o97ns[_o97ns.length - 1]) : _o97ns[0];
        if (_o97g2.wint) _oth97.push(_o97join + ' — въ ямахъ на зимовкѣ, клева не жди');
        else { var _ow197c = z74whyClean197(_o97g2.why); if (_ow197c) _oth97.push(_o97join + ' — ' + _ow197c); } /* №197 */
      }
      if (_hasKar113) _oth97.push('Карась да Сазанъ — въ ямахъ на зимовкѣ, клева не жди');
    } /* №113 ч.1: карась да сазанъ — одной строкой въ конце */
    if (!_oth97.length && day.all) {
      var _a97seen = {}, _a97arr = [];
      if (day.top && day.top.length) for (var _a97i = 0; _a97i < day.top.length; _a97i++) _a97seen[String(day.top[_a97i].n || day.top[_a97i].name || '').toLowerCase()] = 1;
      for (var _a97k in day.all) {
        if (_a97seen[String(_a97k).toLowerCase()]) continue;
        _a97arr.push({ n: String(_a97k), s: Number(day.all[_a97k]) || 0 });
      }
      _a97arr.sort(function (a97, b97) { return (a97.s - b97.s); });
      for (var _a97j = 0; _a97j < Math.min(3, _a97arr.length); _a97j++) {
        var _a97e = _a97arr[_a97j];
        _oth97.push(_a97e.n.charAt(0).toUpperCase() + _a97e.n.slice(1) + ' — клѣвъ ' + (z74kshort(Math.round(_a97e.s / 10)) || 'вялый'));
      }
    }
    if (_oth97.length) p.push(femizeOut(fillN('Изъ прочихъ: ' + _oth97.join('; ') + '.')));
    /* №97: блокъ 4 — «На Оби»: лёдъ, вода, уровень, давленіе; луна — изъ day.why съ заглавной и точкой */
    var _wtmp74 = null, _moon97 = [];
    if (near && day.why && day.why.length) {
      for (var _w97i = 0; _w97i < day.why.length; _w97i++) {
        var _c97 = z74canon(day.why[_w97i]);
        if (_c97.indexOf('давлени') === 0) continue;
        if (/^(оттепель|потепл|похолодан|вѣтр|ветр)/.test(_c97)) continue;
        if (/л[её]дъ|льд|стефано/.test(_c97)) continue; /* №113 ч.1: лёдъ — въ приборной строкѣ, изъ why прочь */
        if (/глухолѣд/.test(_c97)) { var _mn113w = new Date().getMonth() + 1, _dd113w = new Date().getDate(); if ((_mn113w === 12) || (_mn113w === 1 && _dd113w <= 15)) continue; }
        var _wm97 = String(day.why[_w97i]).match(/Оби\s*([\d,.]+)\s*°/);
        if (_wm97) { _wtmp74 = _wm97[1]; continue; }
        { var _mw197 = z74whyClean197(day.why[_w97i]); if (_mw197) _moon97.push(_mw197); } /* №197 */
      }
    }
    if (_wtmp74 === null && d.days[0] && d.days[0].why && d.days[0].why.length) {
      for (var _w97j = 0; _w97j < d.days[0].why.length && _wtmp74 === null; _w97j++) {
        var _wm97b = String(d.days[0].why[_w97j]).match(/Оби\s*([\d,.]+)\s*°/);
        if (_wm97b) _wtmp74 = _wm97b[1];
      }
    }
    try { var _wt110 = zaharWater110(); if (_wt110 != null) _wtmp74 = String(_wt110).replace('.', ','); } catch (eW97) {}
    var w = d.level || {};
    var _obi97 = []; /* №136: объявленіе прежде льда, воды и уровня — ReferenceError снятъ */
    try { var _obL136 = JSON.parse(localStorage.getItem('barnaul-ob-level') || 'null'); if (_obL136 && zaharObFresh129(_obL136) && typeof _obL136.level === 'number') { w.level = _obL136.level; if (typeof _obL136.delta === 'number') w.delta = _obL136.delta; } } catch (eObL136) {} /* №136: живой столбъ прежде полочной записи */
    if (isToday && d.ice && d.iceInfo && typeof d.iceInfo.h === 'number') _obi97.push('ледъ ' + Math.round(d.iceInfo.h) + ' смъ' /* №176: ледъ */ + (d.iceInfo.snow != null ? ', снѣга ' + Math.round(d.iceInfo.snow) + ' смъ' : ''));
    else if (isToday && d.ice) _obi97.push('Обь подъ берегомъ скоро схватитъ — снасти берите зимніе');
    if (_wtmp74) _obi97.push('вода ' + _wtmp74 + '°С');
    if (typeof w.level === 'number') {
      _obi97.push('уровень ' + w.level + ' смъ' +
        (typeof w.delta === 'number' ? (w.delta === 0 ? ' (стоитъ ровно)' : (w.delta < 0 ? ', идетъ на спадъ (' + Math.abs(w.delta) + ' смъ за сутки)' : ', идетъ на подъемъ (+' + w.delta + ' смъ за сутки)')) : '')); /* №113 ч.1: дельта ноль — стоитъ ровно */
    }
    var pres = (W75.data && W75.data.days && W75.data.days[0]) ? W75.data.days[0] : null;
    try { if (day && day.baro && typeof day.baro === 'object' && typeof day.baro.pressure === 'number') pres = day.baro; } catch (eB97) {}
    /* №129 (18.12.2026): живой столбъ станціи прежде дневной сводки — гектопаскали, какъ и дневная запись; свежесть 30 минутъ */
    try {
      var _wxn129b = (typeof WXN !== 'undefined' && WXN && WXN.data && typeof WXN.data.p === 'number') ? WXN : null;
      if (_wxn129b && typeof _wxn129b.ts === 'number' && (Date.now() - _wxn129b.ts) <= 30 * 60 * 1000) {
        pres = { pressure: _wxn129b.data.p, ptrend: String((pres && pres.ptrend) || 'ровно') };
      }
    } catch (eWxn129) {}
    var _pt97 = null;
    if (pres && typeof pres.pressure === 'number') {
      var _Pmm97 = Math.round(pres.pressure * 0.750062);
      var _tr97 = String(pres.ptrend || 'ровно');
      _pt97 = (_tr97 === 'падает' ? 'давленіе падаетъ' : (_tr97 === 'растет' ? 'давленіе растетъ' : 'давленіе стоитъ ровно')) + ' — ' + _Pmm97 + ' ммъ';
    }
    if (_obi97.length || _pt97) {
      var _obAll = _obi97.slice();
      if (_pt97) _obAll.push(_pt97);
      p.push(femizeOut(fillN('На Оби: ' + _obAll.join(', ') + '.')));
    }
    if (_moon97.length) {
      var _mo97s = [];
      /* №129 (18.12.2026): живая луна по формуле фазъ — прежде строк дневной записи (те остаются запасомъ) */
      var _mlive129 = '';
      try { if (typeof moonPhase77 === 'function') _mlive129 = String(moonPhase77() || ''); } catch (eML129) { _mlive129 = ''; }
      if (!_mlive129) {
        try {
          var _SYN129 = 29.530588853;
          var _ref129 = Date.UTC(2000, 0, 6, 18, 14);
          var _days129 = (Date.now() - _ref129) / 86400000;
          var _frac129 = _days129 / _SYN129 - Math.floor(_days129 / _SYN129);
          if (_frac129 < 0.03 || _frac129 >= 0.97) _mlive129 = 'новолуніе — мѣсяца не видать';
          else if (_frac129 < 0.22) _mlive129 = 'молодой серпъ — мѣсяцъ сталью блеститъ';
          else if (_frac129 < 0.28) _mlive129 = 'первая четверть — мѣсяцъ наполовину налитъ';
          else if (_frac129 < 0.47) _mlive129 = 'луна прибываетъ, идетъ къ полнолунію';
          else if (_frac129 < 0.53) _mlive129 = 'полнолуніе — светлая ночь';
          else if (_frac129 < 0.72) _mlive129 = 'луна на убыли, послѣ полнолунія';
          else if (_frac129 < 0.78) _mlive129 = 'послѣдняя четверть — мѣсяцъ наполовину отбылъ';
          else _mlive129 = 'старый серпъ — луна къ новолунію клонится';
        } catch (eML129b) { _mlive129 = ''; }
      }
      if (_mlive129) _mo97s.push(_mlive129.charAt(0).toUpperCase() + _mlive129.slice(1) + (/[.!?]$/.test(_mlive129) ? '' : '.'));
      try { var _cf136 = (typeof zaharMoonFrac136 === 'function') ? zaharMoonFrac136() : null; if (_cf136 != null && _mo97s.length && _mo97s.join(' ').toLowerCase().indexOf('кульминац') < 0) _mo97s.push('Кульминація луны — ' + zaharCulmWord136(_cf136) + ', въ ' + zaharCulmClock136(_cf136) + '.'); } catch (eCL136) {} /* №136: безъ дублей */
      for (var _m97i = 0; _m97i < _moon97.length; _m97i++) {
        var _m97f = String(_moon97[_m97i]);
        if (_m97f) _mo97s.push(_m97f.charAt(0).toUpperCase() + _m97f.slice(1) + (/[.!?]$/.test(_m97f) ? '' : '.'));
      }
      if (_mo97s.length) p.push(_mo97s.join(' '));
    }
    try { window.__zaharTail11 = true; } catch (eT98p) {} /* №98: сводка клёва — безъ добивокъ */
    return p.join(' ');
  }
  try { window.zaharKlevReply = zaharKlevReply; } catch (eK95x) {} /* №95-1: выносъ на окно */

  var Z74_FISH = [
    { re: /налим/, s: 'налимъ' },
    { re: /щук/, s: 'щука' },
    { re: /судак/, s: 'судакъ' },
    { re: /окун/, s: 'окунь' },
    { re: /карас/, s: 'карась' },
    { re: /сазан/, s: 'сазанъ' },
    { re: /лещ|леш/, s: 'лещъ' },
    { re: /сорог|плотв/, s: 'сорога' },
    { re: /елец/, s: 'елецъ' },
    { re: /писк[ао]р|пескар/, s: 'пескарь' },
    { re: /язь|язов/, s: 'язь' },
    { re: /нельм/, s: 'нельма' },
    { re: /хар[ию]з/, s: 'хариусъ' },
    { re: /таймен/, s: 'таймень' },
    { re: /стерляд|осетр/, s: 'стерлядь' },
    { re: /ерш/, s: 'ершъ' },
    { re: /пеляд/, s: 'пелядь' },
    { re: /уклейк|уклей/, s: 'уклейка' },
    { re: /густер/, s: 'густера' },
    { re: /чебак|чабак/, s: 'сорога' }
  ];
  /* №176: карта основ для канонического поиска рыбы (падежи гостя: налима, щуки, окуня, язя, ельца...) —
     стемы по духу FISH_K2W59 (zahar_chat.js №60.0а), значеніе — каноническое имя изъ Z74_FISH */
  var Z74_FSTEM176 = {
    'карас': 'карась', 'налим': 'налимъ', 'судак': 'судакъ', 'щук': 'щука', 'окун': 'окунь',
    'ерш': 'ершъ', 'лещ': 'лещъ', 'яз': 'язь', 'хариус': 'хариусъ', 'таймен': 'таймень',
    'стерля': 'стерлядь', 'осетр': 'стерлядь', 'пескар': 'пескарь', 'плотв': 'сорога',
    'сорог': 'сорога', 'чебак': 'сорога', 'чабак': 'сорога', 'сазан': 'сазанъ', 'карп': 'сазанъ',
    'елец': 'елецъ', 'ельц': 'елецъ', 'нельм': 'нельма', 'пеляд': 'пелядь',
    'уклейк': 'уклейка', 'уклей': 'уклейка', 'густер': 'густера'
  };
  var Z74_FSTEM176_ORDER = Object.keys(Z74_FSTEM176).sort(function (a, b) { return b.length - a.length; });
  var Z74_FGIRL = ['щука', 'сорога', 'плотва', 'уклейка', 'густера', 'нельма', 'стерляд', 'пелядь'];
  var Z74_FACC = {
    'налим': 'на налима', 'щука': 'на щуку', 'судак': 'на судака', 'окун': 'на окуня',
    'карас': 'на карася', 'сазан': 'на сазана', 'лещ': 'на леща', 'сорога': 'на сорогу',
    'елец': 'на ельца', 'пескарь': 'на пескаря', 'яз': 'на язя', 'нельма': 'на нельму',
    'хариус': 'на хариуса', 'таймен': 'на тайменя', 'стерляд': 'на стерлядь'
  , 'ерш': 'на ерша', 'пелядь': 'на пелядь', 'уклейка': 'на уклейку', 'густера': 'на густеру' };
  function z74genderOf(name) {
    var c = z74canon(name);
    for (var i = 0; i < Z74_FGIRL.length; i++) if (c.indexOf(Z74_FGIRL[i]) === 0) return 'f';
    return 'm';
  }
  function z74accOf(name) {
    var c = z74canon(name);
    for (var k in Z74_FACC) if (c.indexOf(k) === 0) return Z74_FACC[k];
    return 'на ' + name;
  }
  function z74fishOf(day, stem) {
    var arrs = [day.fish, day.list, day.all, day.fishes, day.top, day.avoid];
    for (var L = 0; L < arrs.length; L++) {
      var arr = arrs[L];
      if (!Array.isArray(arr)) continue;
      for (var i = 0; i < arr.length; i++) {
        var e = arr[i];
        if (!e) continue;
        if (z74canon(e.n || e.name || '').indexOf(z74canon(stem)) === 0) return e;
      }
    }
    return null;
  }
  /* №176: avoid-поиск по канонической основѣ — какъ zaharFishOf, только по полкамъ дня (avoid первѣе) */
  function z74avoidOf(day, stem) {
    var st = z74canon(stem);
    if (!st) return null;
    var arrs = [day.avoid, day.fish, day.list, day.all, day.fishes];
    for (var L = 0; L < arrs.length; L++) {
      var arr = arrs[L];
      if (!Array.isArray(arr)) continue;
      for (var i = 0; i < arr.length; i++) {
        var e = arr[i];
        var _n176 = String((e && (e.n || e.name)) || e || '');
        if (!_n176) continue;
        if (z74canon(_n176).indexOf(st) === 0) return e;
      }
    }
    return null;
  }
  var Z74_DAY_REASONS_190 = [
    'давленіе ровное — на утренней зорѣ выходъ вѣрный',
    'барометръ стоитъ ровно — дневная рыба въ зорѣ бодра',
    'погода устойчива — вѣрный выходъ на утренней зорѣ'
  ];
  function _dayReason107() { return __zDeck156(Z74_DAY_REASONS_190); }
  /* №197: чистка причины — пустота и «— null.» не выходятъ на ленту */
  function z74whyClean197(x) {
    try {
      var s = String(x == null ? '' : x).trim();
      if (!s || s.toLowerCase() === 'null' || /^—\s*null\.?$/.test(s) || /^null\b/i.test(s)) return '';
      return s;
    } catch (eW197) { return ''; }
  }
  function z74reasonOf(day, stem) {
    var e = z74fishOf(day, stem);
    if (e && e.why) { var _w197a = z74whyClean197((typeof zaharCulmTail136 === 'function') ? zaharCulmTail136(e.why) : e.why); if (_w197a) return _w197a; } /* №136 + №197 */
    /* №107 п.2: дневнымъ рыбамъ ночные причины луны не идутъ */
    var _dayFish107 = /(?:окун|щук|сорог|плотв|елец|хари|яз|карас|сазан|уклейк|густер|пеляд)/i.test(String(stem || ''));
    if (day.why && day.why.length) {
      if (_dayFish107) {
        for (var i = 0; i < day.why.length; i++) {
          var _w107 = String(day.why[i] || '');
          if (z74canon(_w107).indexOf('вода') !== 0 && !/ночью|ночн/i.test(_w107) && z74whyClean197(_w107)) return z74whyClean197(_w107); /* №197 */
        }
        return _dayReason107();
      }
      for (var i2 = 0; i2 < day.why.length; i2++) if (z74canon(day.why[i2]).indexOf('вода') !== 0) { var _w197b = z74whyClean197((typeof zaharCulmTail136 === 'function') ? zaharCulmTail136(day.why[i2]) : day.why[i2]); if (_w197b) return _w197b; } /* №136 + №197 */
    }
    if (_dayFish107) return _dayReason107();
    return 'причину станція не донесла';
  }
  function z74runs(states) {
    var whens = ['нынчѣ', 'завтра', 'послезавтра'];
    var segs = [], cur = null;
    for (var r = 0; r < states.length; r++) {
      if (cur && cur.good === states[r].good && cur.sc === states[r].sc10) cur.wh.push(whens[r]);
      else { cur = { good: states[r].good, sc: states[r].sc10, wh: [whens[r]] }; segs.push(cur); }
    }
    return segs.map(function (sg) {
      var w = (sg.wh.length === 1) ? sg.wh[0] : z74names(sg.wh);
      return w + ' — ' + (sg.good ? 'клѣвъ ' + z74kshort(sg.sc) : 'не беретъ');
    }).join('; ');
  }

  function _zaharFishReplyCore207(s, _fidx189) {
    if (window.zaharBusOpen && !window.zaharBusOpen(9) && !window.__zaharForceListener157) { /* №173: устарѣвшее рѣшеніе прошлого хода не рѣжетъ */ var _dec173 = window.__zaharLamp1Decision154; if (_dec173 && _dec173.turn === window.__zaharTurn59e) return null; } /* Канонъ VI: релейный замок Шины 9 (KLEV) */
    try { window.zaharFishReply = zaharFishReply; } catch (eExp190) {} /* №190 эт.7: выносъ на окно — ворота №101 зовутъ съ чужой зоны */
    /* №190 эт.7: согласіе со сговоромъ — прежде всѣхъ дверей свода, по живой рыбьей нитѣ */
    try {
      var _agS190 = String(s || '');
      if ((Date.now() - (window.__zaharFishTheme59 || 0)) < 180000 &&
          /(?:^|[^а-я])давай\s+в[ъ]?\s+воскресен/.test(_agS190) &&
          !/кл[её]в|рыб|щук|сорог|уклейк|густер|чебак|чабак|погод|давлен|влажн|осадк/.test(_agS190)) {
        try { if (window.ZAHAR87 && window.ZAHAR87.saveTrip) window.ZAHAR87.saveTrip('воскресенье'); } catch (eAgTr190) {}
        var _agR190 = ['Сговорились, {N}: на воскресенье — на Обь къ рассвету, снасть наведите съ вечера. Жду!',
                       'Записано, {N}: воскресенье — нашъ день. Къ зорѣ на Оби, живца наканунѣ припасите.',
                       'Согласіе принято, {N}: въ воскресенье, какъ солнце встанетъ, стою у омута съ котелкомъ.'];
        return femizeOut(fill(__zDeck156(_agR190)));
      }
    } catch (eAg190) {}
    /* №109 п.1: при пустой полке — живое ожиданіе депеши, а не сезонная статья */
    if (!K74.data) { try { zaharKlevDataGrab103(); } catch (eGF109) {} }
    var d = K74.data;
    if (!d || !d.days || !d.days.length) {
      try { zaharKlevPrefetch(); } catch (eKP109) {}
      var _pf109 = (K74.promise && typeof K74.promise.then === 'function') ? K74.promise : null;
      if (!_pf109) return null;
      return _pf109.then(function (d2) {
        try {
          if (d2 && d2.days && d2.days.length) {
            K74.data = d2; K74.ts = Date.now();
            var _fr109 = zaharFishReply(s, _fidx189, true);
            if (_fr109) return _fr109;
          }
        } catch (eFR109) {}
        return null;
      });
    }
    var fi = null;
    if (typeof _fidx189 === 'number') fi = Z74_FISH[_fidx189] || null;
    else {
      var _mids189 = [];
      for (var i = 0; i < Z74_FISH.length; i++) { if (Z74_FISH[i].re.test(s)) { _mids189.push(i); } }
      /* №176: косвенные падежи и телеграфный регистръ — каноническая основа рыбы по tok.indexOf(stem) === 0, какъ въ zaharFishOf;
         депеша гостя про КЛѢВЪ НАЛИМА не падаетъ въ null и не уводитъ къ общей сводке на 12 рыбъ */
      if (!_mids189.length) {
        var _qN176 = z74canon(s);
        var _toks176 = _qN176.split(/[^а-я]+/);
        var _order176 = Z74_FSTEM176_ORDER;
        for (var _t176 = 0; _t176 < _toks176.length; _t176++) {
          var _tok176 = _toks176[_t176];
          if (!_tok176 || _tok176.length < 3) continue;
          for (var _so176 = 0; _so176 < _order176.length; _so176++) {
            var _stm176 = _order176[_so176];
            var _fw176 = Z74_FSTEM176[_stm176];
            if (!_fw176) continue;
            if (_tok176.indexOf(z74canon(_stm176)) !== 0) continue; /* №176: основа тоже каноническая (ельц → елц) */
            for (var _fi176 = 0; _fi176 < Z74_FISH.length; _fi176++) {
              if (z74canon(Z74_FISH[_fi176].s) === z74canon(_fw176) && _mids189.indexOf(_fi176) < 0) { _mids189.push(_fi176); break; }
            }
            break; /* одна основа на токен — длиннѣйшая */
          }
        }
      }
      if (_mids189.length > 1) {
        var _of189 = [];
        for (var _o189 = 0; _o189 < _mids189.length; _o189++) {
          var _po189 = zaharFishReply(s, _mids189[_o189], true);
          if (_po189) _of189.push(_po189);
        }
        /* №190 эт.7: выпавшая рыба — честная строка, а не пропускъ */
        if (_of189.length < _mids189.length) {
          for (var _m190 = 0; _m190 < _mids189.length; _m190++) {
            var _fn190 = null; try { _fn190 = Z74_FISH[_mids189[_m190]].s; } catch (eFn190) { _fn190 = null; }
            if (!_fn190) continue;
            var _got190 = false;
            for (var _g190 = 0; _g190 < _of189.length; _g190++) { if (_of189[_g190].indexOf(_fn190) >= 0) { _got190 = true; break; } }
            if (!_got190) _of189.push('А по ' + _fn190 + ' въ перечнѣ свѣдки нѣтъ.');
          }
        }
        try { window.__zaharFishTheme59 = Date.now(); } catch (eFth190m) {} /* №190 эт.8: нить и при многорыбном возврате */
        if (_of189.length >= 1) { try { window.__zaharTail11 = true; } catch (eT98o) {} return femizeOut(_of189.join(' ')); }
      }
      fi = _mids189.length ? Z74_FISH[_mids189[0]] : null;
    }
    if (!fi) return null;
    try { window.__zaharFishTheme59 = Date.now(); } catch (eFth59r) {} /* №190 эт.2: рыбья нить отъ всякой сводки */
    try { window.__zaharFishTalk114 = { fish: fi.s, ts: Date.now(), turn: (window.__zaharTurn59e || 0)}; } catch (eMark114) {} /* №114: последняя обсужденная рыба */
    try { window.__zaharFishCtx151 = { fish: fi.s, idx: (typeof _fidx189 === 'number') ? _fidx189 : (function () { for (var q151 = 0; q151 < Z74_FISH.length; q151++) { if (Z74_FISH[q151].s === fi.s) return q151; } return -1; })(), ts: Date.now(), turn: (window.__zaharTurn59e || 0) }; } catch (eCtx151) {} /* №151: слушатель рыбьей нити — «а какъ онъ беретъ?» */
    var days3 = d.days.slice(0, Math.min(3, d.days.length));
    var states = [], gear = null, j, e;
    for (j = 0; j < days3.length; j++) {
      e = z74fishOf(days3[j], fi.s);
      if (!gear && e && e.g) gear = e.g;
      var v = e ? ((typeof e.s === 'number') ? e.s : ((typeof e.score === 'number') ? e.score : null)) : null;
      var sc10 = (v !== null) ? Math.min(10, Math.max(1, Math.round(v / 10))) : null;
      states.push({ good: (sc10 !== null && sc10 >= 4), sc10: sc10 });
    }
    while (states.length < 3) states.push(states[states.length - 1] || { good: false, sc10: null });
    var name = fi.s.charAt(0).toUpperCase() + fi.s.slice(1);
         var nameAcc = z74accOf(fi.s).replace(/^на\s+/, '');
    nameAcc = nameAcc.charAt(0).toUpperCase() + nameAcc.slice(1);
    var girl = (z74genderOf(fi.s) === 'f');
    var reason = z74reasonOf(days3[0], fi.s);
    var _r197 = z74whyClean197(reason); /* №197 */
    var G = gear ? ' (' + gear + ')' : '';
    var allBad = !states[0].good && !states[1].good && !states[2].good;
    var allSame = (states[0].good === states[1].good) && (states[1].good === states[2].good);
    var U = (states[0].sc10 !== null) ? z74kshort(states[0].sc10) : null;
    if (states[0].sc10 === null && states[1].sc10 === null && states[2].sc10 === null) {
      var _seas95 = {
        'хариусъ': 'зимуетъ онъ въ ямахахъ съ быстрой водой — снасть къ нему наведете по открытой водѣ; брался на червя да мушку',
        'таймень': 'въ такую стужу онъ въ ямахахъ зимовать легъ — снасть къ нему наведете по открытой водѣ; брался на живца да блесну',
        'нельма': 'на дорожку да на живца она беретъ въ светлую пору, а въ ноябрѣ въ ямахъ зимовать отходитъ',
        'стерлядь': 'въ такую стужу она на ямахъ зимовать легла — снасть къ ней наведете по открытой водѣ; а бралась на червя у ямъ съ прикормкой'
      };
      var _seasTxt95 = _seas95[fi.s] || 'примѣты клѣва по ней нынчѣ не доноситъ';
      try {
        /* №176: avoid-сопоставление черезъ z74avoidOf(day, fishStem) — каноническая основа, не slice(0,4) */
        var _avE7868 = z74avoidOf((window.ZAHAR_K74.data && window.ZAHAR_K74.data.days[0]) || d.days[0], fi.s);
        if (_avE7868) return femizeOut(fill('Про ' + nameAcc + ', {N}: по сводкѣ не беретъ — въ непоклѣвныхъ значится. Не донимайте его до лучшаго часа: въ другой разъ сверю.'));
      } catch (eAv7868) {}
      if (_seasTxt95 === 'примѣты клѣва по ней нынчѣ не доноситъ') return femizeOut(fill('Про ' + nameAcc + ', {N}: по приметамъ сужу: вода нынчѣ студеная, рыба съмирно сидитъ — на мякишъ у берега развѣ что попробуйте, да и то тихонько. Какъ ловить — спросите, растолкую.'));
      return femizeOut(fill('Про ' + nameAcc + ', {N}: по приметамъ сужу: вода нынчѣ студеная, рыба съмирно сидитъ — на мякишъ у берега развѣ что попробуйте, да и то тихонько. Какъ ловить — спросите, растолкую.'));
    }
    
var _tmr74 = /(?:^|[^а-я])послезавтра/.test(s) ? 2 : (/(?:^|[^а-я])завтра/.test(s) ? 1 : 0);
    if (_tmr74) {
      var _stt74 = states[_tmr74];
      var _kw74 = (_tmr74 === 1) ? 'на завтра' : 'на послезавтра';
      if (!_stt74 || _stt74.sc10 === null) {
        return femizeOut(fill(_kw74 + ' въ перечнѣ ' + nameAcc + ' свѣдки нѣтъ; а нынчѣ клѣвъ ' + (U || 'средній') + G + (_r197 ? ' — ' + _r197 + '.' : '.')));
      }
      return femizeOut(fill(_kw74 + ', {N}, клѣвъ ' + (girl ? 'у ней' : 'у него') + ' — ' + z74kshort(_stt74.sc10) + (_r197 ? ': ' + _r197 + G + '.' : '.')));
    }
    var body;
    if (!allBad && allSame) {
      body = [
        name + ', {N}: нынчѣ клѣвъ ' + U + ', и въ ближніе два-три дня не изменится' + (_r197 ? ' — ' + _r197 + G + '.' : '.'),
        'Про ' + nameAcc + ' скажу, {N}: клѣвъ ' + U + ' и въ ближніе дни держится' + G + (_r197 ? ' — ' + _r197 + '.' : '.'),
        name + ', {N}: два-три дня клѣвъ будетъ ' + U + ' — безъ перемѣнъ' + (_r197 ? ', потому что ' + _r197 + G + '.' : '.')
      ];
    } else if (allBad) {
      body = (girl ? [
        name + ', {N}: въ ближніе два-три дня клева не предвидится' + (_r197 ? ' — ' + _r197 + '.' : '.'),
        name + ' нынчѣ не смотритъ, и завтра съ послезавтра тоже' + (_r197 ? ' — ' + _r197 + '.' : '.'),
        'Про ' + nameAcc + ' скажу прямо, {N}: два-три дня съ снастью на нее сидѣть зря' + (_r197 ? ' — ' + _r197 + '.' : '.')
      ] : [
        name + ', {N}: въ ближніе два-три дня клева не предвидится' + (_r197 ? ' — ' + _r197 + '.' : '.'),
        name + ' нынчѣ не смотритъ, и завтра съ послезавтра тоже' + (_r197 ? ' — ' + _r197 + '.' : '.'),
        'Про ' + nameAcc + ' скажу прямо, {N}: два-три дня съ снастью на него сидѣть зря' + (_r197 ? ' — ' + _r197 + '.' : '.')
      ]);
    } else {
      body = [
        name + ', {N}: ' + z74runs(states) + '.',
        'Про ' + nameAcc + ' по днямъ, {N}: ' + z74runs(states) + '.',
        name + ' держится такъ, {N}: ' + z74runs(states) + '.'
      ];
    }
    var out = femizeOut(fill(__zDeck156(body)));
    /* №200А П.5а: анти-повторъ — два одинаковыхъ вопроса о той же рыбѣ подрядъ не даютъ дословный дубль */
    try {
      var _ri200 = -1;
      for (var _bi200 = 0; _bi200 < body.length; _bi200++) { if (femizeOut(fill(body[_bi200])) === out) { _ri200 = _bi200; break; } }
      var _lf200 = window.__zaharLastFishOut200;
      if (_lf200 && _lf200.fish === fi.s && _lf200.text === out && _ri200 >= 0) {
        if (body.length > 1) {
          out = femizeOut(fill(body[(_ri200 + 1) % body.length]));
        } else {
          /* №201А: одинъ шаблонъ — ротация зачина обращеніемъ по имени (существующее мѣсто {N}) */
          window.__zaharFishAlt201 = !window.__zaharFishAlt201;
          if (window.__zaharFishAlt201 && String(body[0]).indexOf('{N}') === -1) out = femizeOut(fill('{N}, ' + body[0]));
        }
      }
      window.__zaharLastFishOut200 = { fish: fi.s, text: out };
    } catch (eAF200) {}
    var _preTailLen211 = out.length; /* №211Б (шаг 225): граница хвоста-совета для контроля по полному итогу */
    if (allBad && d.days[0].top && d.days[0].top.length) {
      var best = d.days[0].top[0];
      var bn = best.n || best.name || '';
      var _bcanon = z74canon(bn);
      var _fcanon = z74canon(fi.s);
      if (!(_bcanon.indexOf(_fcanon) === 0 || _fcanon.indexOf(_bcanon) === 0)) {
        var bsc = (typeof best.s === 'number') ? Math.min(10, Math.max(1, Math.round(best.s / 10))) : null;
        var bshort = (bsc !== null) ? z74kshort(bsc) : null;
        if (bshort && bsc >= 4) {
          var acc = z74accOf(bn);
          var bg = (z74genderOf(bn) === 'f');
          var adv = bg ? [
            ' Перекиньте снасть ' + acc + ': клѣвъ у ней нынчѣ ' + bshort + ' — попытать удачу стоитъ.',
            ' А ' + bn + ' беретъ нынчѣ бойче прочихъ: клѣвъ у ней ' + bshort + ' — ставьте ' + acc + '.',
            ' Изъ всѣхъ нынчѣ ' + bn + ' первѣе: клѣвъ у ней ' + bshort + ' — снасть ' + acc + ', {N}.'
          ] : [
            ' Перекиньте снасть ' + acc + ': клѣвъ у него нынчѣ ' + bshort + ' — попытать удачу стоитъ.',
            ' А ' + bn + ' беретъ нынчѣ бойче прочихъ: клѣвъ у него ' + bshort + ' — ставьте ' + acc + '.',
            ' Изъ всѣхъ нынчѣ ' + bn + ' первѣе: клѣвъ у него ' + bshort + ' — снасть ' + acc + ', {N}.'
          ];
          out += femizeOut(fill(__zDeck156(adv)));
        } else {
          out += femizeOut(fill(' Клѣвъ скромный у всѣхъ, {N} — стало быть, рыбалка нынчѣ для души.'));
        }
      }
    }
    /* №211Б (шаг 225): контроль по полному итоговому тексту (включая хвост-совет) —
       два вопроса о той же рыбѣ подрядъ никогда не даютъ идентичную строку */
    try {
      var _tail211 = out.slice(_preTailLen211 || 0);
      var _lf211 = (window.__zaharLastFishOut211 && typeof window.__zaharLastFishOut211 === 'object') ? window.__zaharLastFishOut211 : null;
      if (_lf211 && String(_lf211.fish) === fi.s && _lf211.text === out) {
        if (_ri200 >= 0 && body.length > 1) {
          var _out211 = femizeOut(fill(body[(_ri200 + 1) % body.length]));
          if (_out211 && _out211 !== out) out = _out211 + _tail211; /* перестройка зачина, хвостъ съхранёнъ */
        }
      }
      window.__zaharLastFishOut211 = { fish: fi.s, text: out };
    } catch (eAF211) {}
    return out;
  }

  /* №207А (шаг 225): страж анти-повтора на самом выходе zaharFishReply — передъ каждымъ return,
     включая короткія ветки и обещанія полки; повторъ той же рыбы перестраивается (чередование зачина {N}, какъ №201А) */
  function _zaharFishGuard207(s, _res207) {
    try {
      if (_res207 == null) return _res207;
      if (_res207 && typeof _res207.then === 'function') return _res207;
      var _t207 = String(_res207);
      var _tr207 = _t207.trim();
      if (!_tr207 || _tr207.toLowerCase() === 'null') return _res207;
      var _fi207 = null;
      try { for (var _g207 = 0; _g207 < Z74_FISH.length; _g207++) { if (Z74_FISH[_g207].re.test(_tr207)) { _fi207 = Z74_FISH[_g207].s; break; } } } catch (eG207a) {}
      if (_fi207 == null) { try { _fi207 = (window.__zaharFishTalk114 && window.__zaharFishTalk114.fish) || null; } catch (eG207b) {} }
      /* №210А: анти-повтор по ключу рыбы fi.s — чередование зачина {N}, без общаго флага */
      var _fk210 = (_fi207 != null) ? String(_fi207) : null;
      var _lf210 = (window.__zaharLastFishOut210 && typeof window.__zaharLastFishOut210 === 'object') ? window.__zaharLastFishOut210 : null;
      var _raw210 = _t207;
      if (_lf210 && _fk210 != null && String(_lf210.fish) === _fk210 && (String(_lf210.raw || '') === _t207 || String(_lf210.text || '') === _t207)) { /* №211Б: и по полному итогу */
        var _map210 = (window.__zaharFishAlt210 && typeof window.__zaharFishAlt210 === 'object') ? window.__zaharFishAlt210 : {};
        var _alt210 = _map210[_fk210] ? 1 : 0;
        if (_alt210 === 0) { var _pr210 = fill('{N}, ' + _t207); if (_pr210 && String(_pr210) !== _t207) { _t207 = _pr210; _map210[_fk210] = 1; } else { /* №213А (шаг 225): фолбэк — обороты ТЗ, посимвольнаго совпаденія двухъ сосѣднихъ репликъ нѣтъ */ var _rx213 = (window.__zaharFishRot213 || 0) + 1; window.__zaharFishRot213 = _rx213; var _pa213 = 'По сводкѣ на Оби скажу: ', _pb213 = 'По вѣдомости станціи: '; var _px213 = (_rx213 % 2 === 1) ? _pa213 : _pb213; var _tx213 = _px213 + _t207; if (String(_tx213) === String(_lf210.text || '')) { _px213 = (_px213 === _pa213) ? _pb213 : _pa213; _tx213 = _px213 + _t207; } _t207 = _tx213; _map210[_fk210] = 0; } } /* №211Б: флагъ двигается лишь при дѣйствительной сменѣ */
        else { _map210[_fk210] = 0; }
        window.__zaharFishAlt210 = _map210;
      }
      window.__zaharLastFishOut210 = { fish: _fi207, text: _t207, raw: _raw210 };
      return _t207;
    } catch (eG207c) { return _res207; }
  }
  function zaharFishReply(s, _fidx189, _inner207) {
    var _r207 = _zaharFishReplyCore207(s, _fidx189);
    if (_inner207) return _r207;
    try {
      if (_r207 && typeof _r207.then === 'function') return _r207.then(function (_rs207) { return _zaharFishGuard207(s, _rs207); });
    } catch (eP207) {}
    return _zaharFishGuard207(s, _r207);
  }
  function zaharBiteReply(n) {
    if (window.zaharBusOpen && !window.zaharBusOpen(9) && !window.__zaharForceListener157) { /* №173: устарѣвшее рѣшеніе прошлого хода не рѣжетъ */ var _dec173 = window.__zaharLamp1Decision154; if (_dec173 && _dec173.turn === window.__zaharTurn59e) return null; } /* Канонъ VI: релейный замок Шины 9 (KLEV) */
    var mo = new Date().getMonth();
    var MN = ['январе','феврале','марте','апреле','мае','іюне','іюле','августе','сентябре','октябре','ноябре','декабре'];
    var t = null;
    try { t = siteTemp(); } catch (eBt) {}
    if (t === null) t = (mo >= 9 || mo <= 2) ? -3 : 12;
    var f = null;
    try { f = zaharFishOf(n); } catch (eF2) {}
    /* №175: костыль обнуленія сущности изъятъ — общій вопросъ и такъ идетъ къ сводкѣ */
    /* №151: местоименный вопросъ о клѣвѣ — рыба изъ слушателя нити */
    try {
      if (!f) {
        var _fcx151 = window.__zaharFishCtx151 || null;
        var _nlow151 = String(n || '').toLowerCase();
        if (_fcx151 && _fcx151.fish && (Date.now() - (_fcx151.ts || 0)) < 180000 && ((window.__zaharTurn59e || 0) - (_fcx151.turn || 0)) <= 1
            && /(?:^|[^а-я])(?:он|она|оно|они|той|та|тотъ)/.test(_nlow151) && /кл[еёѣ]в|клю|бер[её]т/.test(_nlow151)) {
          try { f = zaharFishOf(_fcx151.fish); } catch (eFo151) { f = null; }
          if (f && typeof zaharFishReply === 'function' && _fcx151.idx >= 0) {
            var _fr151 = zaharFishReply(n, _fcx151.idx);
            if (_fr151) { window.zaharStamp121('klev'); return _fr151; }
          }
        }
      }
    } catch (eCtx151b) {}
    var _cs59 = (mo >= 8 || mo <= 3); /* №59.9и: октябрь–апрель — всегда холодная вода; градусъ въ запасныхъ текстахъ */
       var txt;
    /* №110: живая сводка по рыбе прежде статичной статьи */
    try {
      if (f && typeof zaharFishReply === 'function' && /кл[еёѣ]в|клюет|клюёт|(?:(?:^|[^а-я])берет)|ловит/i.test(n)) {
        var _fr110 = zaharFishReply(n);
        if (_fr110) { window.zaharStamp121('klev'); return _fr110; }
      }
    } catch (eF110) {}
    if (f) { txt = _cs59 ? f.cold : f.warm; }
    else {
      /* №132: живая сводка №74 прежде статики — съ давленіемъ и уровнемъ Оби; статикъ — запасъ */
      var _k74z = null; try { _k74z = (typeof window.zaharKlevReply === 'function') ? window.zaharKlevReply(n) : null; } catch (eK74z) { _k74z = null; } /* №110 п.1: reply черезъ окно */
      if (_k74z) { window.zaharStamp121('klev'); return _k74z; }
      /* №175: блокъ K74.promise изъятъ — Reply самъ грузитъ полку; реле молчитъ → живой счетъ, отбойника нѣтъ */
      return zaharKlevLive175(n);
    }


    return txt.replace('{M}', MN[mo]);
  }

  /* №175: классификація рыбныхъ вопросовъ — 'klev' / 'entity' (нормализація ё/ѣ въ е въ начале) */
  function zaharFishIntent174(s) {
    var q = String(s || '').toLowerCase().replace(/\u0451/g, 'е').replace(/\u0463/g, 'е');
    /* №192 П.9: маркеры улова — «поймал щуку» не сводка клёва */
    if (/(?:поймал|уловил|вытащил|клюнул|клюнуло)/i.test(q) && /(?:щук|судак|окун|карас|сазан|лещ|налим|ерш|пеляд|яз|хариус|таймен|стерляд|сорог|чебак|уклейк|густер|пескар|килог|кг|фунт|пуд)/i.test(q)) return null;
    if (/(?:^|[^а-я])(?:клев|клюет|берет|рыбалк|улов)/.test(q)) return 'klev';
    if (/(?:^|[^а-я])(?:кто\s+такой|что\s+за|что\s+такое|расскажи\s+про|опиши|чем\s+питается|где\s+водится)/.test(q)) return 'entity';
    if (/^а?\s*(налим|щук|судак|окун|карас|сазан|лещ|сорог|елец|пескар|яз|нельм|хариус|таймен|стерляд|ерш|пеляд|уклейк|густер|чебак)/.test(q)) return 'entity';
    return null;
  }
  /* №172: экспорты реле на окно (перезаписываютъ шимы чата настоящими движками) */
  try { window.zaharKlevReply = zaharKlevReply; } catch (eExp172k) {}
  try { window.zaharFishReply = zaharFishReply; } catch (eExp172f) {}
  try { window.zaharBiteReply = zaharBiteReply; } catch (eExp172b) {}
  try { window.z74kshort = z74kshort; } catch (eExp172ks) {}
  try { window.z74accOf = z74accOf; } catch (eExp172a) {}
  try { window.z74genderOf = z74genderOf; } catch (eExp172g) {}
  try { window.z74fishOf = z74fishOf; } catch (eExp172fi) {}
  try { window.z74avoidOf = z74avoidOf; } catch (eExp176av) {} /* №176: выносъ avoid-поиска на окно */
  try { if (!window.Z74_FISH) window.Z74_FISH = Z74_FISH; } catch (eExp172z) {}
  try { window.ZAHAR_KLEV_172 = true; } catch (eExp172f2) {} /* маркеръ реле */
  try { window.zaharFishIntent174 = zaharFishIntent174; } catch (eExp175i) {} /* №175: выносъ интента на окно */
  try {
    window.ZaharKlevData = {
      load: zaharKlevLoad175,
      isToday: _klevToday129,
      get data() { return K74.data; }
    }; /* №175: контрактъ полки */
  } catch (eExp175d) {}
})();
try { window.ZAHAR_BUILD = '№197'; } catch (eB196) {}
try { window.ZAHAR_BUILD = '№200'; window.ZAHAR_VERSION = '№200'; } catch (eB200) {}
try { window.ZAHAR_BUILD = '№202'; window.ZAHAR_VERSION = '№202'; } catch (eB202) {} /* №202А */
try { window.ZAHAR_BUILD = '№207'; window.ZAHAR_VERSION = '№207'; window.ZAHAR_EMBED_VERSION = '№207'; } catch (eB207) {}
try { window.ZAHAR_BUILD = '№208'; window.ZAHAR_VERSION = '№208'; window.ZAHAR_EMBED_VERSION = '№208'; } catch (eB208) {}

try { window.ZAHAR_BUILD = '№210'; window.ZAHAR_VERSION = '№210'; window.ZAHAR_EMBED_VERSION = '№210'; } catch (eB210) {}
try { window.ZAHAR_BUILD = '№211'; window.ZAHAR_VERSION = '№211'; window.ZAHAR_EMBED_VERSION = '№211'; } catch (eB211) {}
try { window.ZAHAR_BUILD = '№213'; window.ZAHAR_VERSION = '№213'; window.ZAHAR_EMBED_VERSION = '№213'; } catch (eB213) {}

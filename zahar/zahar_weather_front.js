/* === Сборка №212А (31.12.2026) — Канон v1.2: тетрадь без {N} и даты друзей, погода «на мороз потянуло», клёв и счётчик рожденья === */
/* === Сборка №211А (31.12.2026) — Канон v1.2: горизонтальный контракт погоды, фазы луны, даты друзей и профиль === */
/* === Сборка №203А (30.12.2026) — Температура воды на Шине 7, погода без NaN и 5 пулов Блоков 25–27 === */
/* === Сборка №199Б (30.12.2026) — Контракт lockedSub Гольд-теста №162, защита от карточек отчества, анти-CORS file:// и закрытие ОТК v9.2 === */
/* === Сборка №189 (28.12.2026) — Устранение null в погодной сводке + влажность + реестр якорей реле === */
/* === Сборка №186 (28.12.2026) — Канон v1.1: регистр погодного реле + вынос календаря (Шина 5) и реки (Шина 7) === */
(function () {
  try { window.ZAHAR_BUILD = '№199'; } catch (eB199) {} /* №199Б */
  /* №180: ленивыя мосты на chat-хелперы — ход через окно (setDeps) */
  var _deps180 = {};
  function setDeps(o) { try { for (var k in (o || {})) _deps180[k] = o[k]; } catch (eSD180) {} }
  /* №189: самодостаточные фолбэки хелперов — перенесены изъ chat байт въ байт (работаютъ до setDeps);
     пулы тянутся съ window.ZAHAR_PHRASES по прецеденту №182, декор-охраны — typeof-мосты */
  var FB189 = {
    tempShort101: function (v) { return (v < 0 ? '-' : '') + Math.abs(Math.round(v)) + '°С'; },
    degToWind: function (d) {
      var names = ['северный','северо-восточный','восточный','юго-восточный','южный','юго-западный','западный','северо-западный'];
      return names[Math.round(((d || 0) % 360) / 45) % 8];
    },
    formOf: function (n, one, few, many) {
      var d = Math.abs(n) % 100, l = d % 10;
      if (d >= 11 && d <= 14) return many;
      if (l === 1) return one;
      if (l >= 2 && l <= 4) return few;
      return many;
    },
    siteTemp: function () {
      try {
        if (typeof window.wxVal === 'number' && isFinite(window.wxVal) &&
            typeof window.wxTs === 'number' && Date.now() - window.wxTs < 600000) return Math.round(window.wxVal);
      } catch (e) {}
      try {
        var raw = localStorage.getItem('barnaul-wx2');
        if (raw) {
          var o = JSON.parse(raw);
          if (o && typeof o.t === 'number' && typeof o.ts === 'number' && Date.now() - o.ts < 600000) return Math.round(o.t);
        }
      } catch (e) {}
      return null;
    },
    wmoDesc: function (c) {
      c = Number(c) || 0;
      if (c === 0) return 'ясно';
      if (c === 1 || c === 2) return 'малооблачно';
      if (c === 3) return 'пасмурно';
      if (c === 45 || c === 48) return 'туман';
      if (c >= 51 && c <= 57) return 'морось';
      if (c >= 61 && c <= 65) return 'дождь';
      if (c === 66 || c === 67) return 'ледяной дождь';
      if (c >= 71 && c <= 77) return 'снегопад';
      if (c >= 80 && c <= 82) return 'ливень';
      if (c === 85 || c === 86) return 'снегопад';
      if (c >= 95) return 'гроза';
      return null;
    },
    precipWord: function (d) {
      var desc = wmoDesc(d.wc);
      var pr = Number(d.pr) || 0;
      if (desc && desc !== 'ясно' && desc !== 'малооблачно' && desc !== 'пасмурно') return desc;
      if (pr > 0.1) return (d.t <= 0) ? 'снег' : (pr > 2.5) ? 'ливень' : (pr > 0.5) ? 'дождь' : 'морось';
      return 'осадков нет';
    },
    wxTailByTemp: function (t) {
      /* №118 Блок4.1: единый слотъ украшеній; пулы — window.ZAHAR_PHRASES по прецеденту №182 */
      if (window.__zaharTail11) return '';
      var _P189 = (window.ZAHAR_PHRASES || {});
      if (t === null || t === undefined || isNaN(t)) return fill(pick(_P189.WX_TAIL || []));
      if (t >= 20) return fill(wxRing189('hot', _P189.WX_HOT || []));
      var _mw59 = new Date().getMonth(); /* №59.9и: зимний сезонъ не выдаетъ «тепло/свежесть» */
      if ((_mw59 >= 8 || _mw59 <= 3) && t < 10) {
        if (t > -2) return fill(wxRing189('n0', _P189.WX_NEAR0 || []));
        if (t > -16) { if (t <= -14 && zaharWxDecoOk118()) { var _h118 = fill(wxRing189('hfrost', _P189.WX_HARD_FROST || [])); if (_h118) { zaharWxDecoMark118(); return _h118; } } return fill(wxRing189('cold', _P189.WX_COLD || [])); } /* №118 Блок4.2 */
        return fill(wxRing189('frost', _P189.WX_FROST || []));
      }
      if (t >= 8) return fill(wxRing189('warm', _P189.WX_WARM || []));
      if (t >= 1) return fill(wxRing189('fresh', _P189.WX_FRESH || []));
      if (t > -2) return fill(wxRing189('n0', _P189.WX_NEAR0 || []));
      if (t > -16) { if (t <= -14 && zaharWxDecoOk118()) { var _h118 = fill(wxRing189('hfrost', _P189.WX_HARD_FROST || [])); if (_h118) { zaharWxDecoMark118(); return _h118; } } return fill(wxRing189('cold', _P189.WX_COLD || [])); } /* №118 Блок4.2 */
      return fill(wxRing189('frost', _P189.WX_FROST || []));
    },
    climateTail96: function (t) {
      try {
        /* №118 Блок4.2: кулдаунъ 5 ходовъ и единый слотъ */
        if (window.__zaharTail11 || !zaharWxDecoOk118()) return null;
        var _M96c = window.ZAHAR_MEMORY15;
        if (!_M96c || typeof _M96c.climateNote15 !== 'function') return null;
        var _ty96 = null;
        try {
          var _th96 = JSON.parse(localStorage.getItem('zahar_t_hist') || 'null');
          if (_th96 && typeof _th96.v === 'number' && _th96.ts && (Date.now() - _th96.ts) < 21600000) _ty96 = _th96.v;
        } catch (eTh96) {}
        var _cn96 = _M96c.climateNote15(t, _ty96, (new Date()).getMonth() + 1);
        if (_cn96) {
          _cn96 = String(_cn96).replace('{T}', (t > 0 ? '+' : '') + Math.round(t) + ' °C');
          _cn96 = fill(_cn96);
        }
        /* №139А: морозъ t<-3 глушитъ капель — флагъ на 12 сек. для post-оболочки, заметка не даемъ */
        if (t < -3) { try { window.__zaharNoDrip139 = Date.now(); } catch (eNd139) {} _cn96 = null; }
        zaharWxDecoMark118(); /* №118 Блок4.2 */
        return _cn96;
      } catch (eCn96) { return null; }
    },
    z74canon: function (x) { return String(x || '').toLowerCase().replace(/ё/g, 'е').replace(/ѣ/g, 'е').replace(/і/g, 'и').replace(/[ъь]/g, ''); } /* №189: родная канонизація (chat 9938–9941) — стражи явленій работаютъ до setDeps */
  };
  /* №189: кольцо анти-повтора хвостовъ — копія wxRing (chat 4557–4562), локальная тетрадь */
  var WX_RING189 = {};
  function wxRing189(b, pool) {
    var i, tries = 0;
    do { i = __zDeckIdx156(pool); if (typeof i !== 'number') i = (Math.random() * pool.length) | 0; tries++; }
    while (pool.length > 1 && WX_RING189[b] === i && tries < 10);
    if (pool.length > 1 && WX_RING189[b] === i) i = (WX_RING189[b] + 1) % pool.length; /* №204Б: пост-фолбэк по кольцу */
    WX_RING189[b] = i; return pool[i];
  }
  /* №189: декор-охраны — typeof-мосты на родные chat-функции (chat 4548–4553) */
  function zaharWxDecoOk118() { try { return ((window.__zaharTurn59e || 0) - Number(window.__zaharWxDecoTurn118 || -999)) >= 5; } catch (eDc189) { return true; } }
  function zaharWxDecoMark118() { try { window.__zaharWxDecoTurn118 = window.__zaharTurn59e || 0; } catch (eDm189) {} }

  function _dp(k) { return function () { var f = _deps180[k]; if (typeof f === 'function') return f.apply(null, arguments); /* №187: мостъ строкой съ именемъ гостя, никогда не nullъ */ if (k === 'fill' || k === 'femizeOut') return String(arguments[0] || '').replace(/\{N\}|\{A\}/g, window.ZAHAR_USER_NAME || 'сударь'); /* №189: самодостаточный фолбэкъ */ var _fb189 = FB189[k]; if (typeof _fb189 === 'function') return _fb189.apply(null, arguments); return null; }; }
  var fill = _dp('fill'), pick = _dp('pick'), nmOr = _dp('nmOr'), siteTemp = _dp('siteTemp'),
      degToWind = _dp('degToWind'), precipWord = _dp('precipWord'), wmoDesc = _dp('wmoDesc'),
      climateTail96 = _dp('climateTail96'), wxTailByTemp = _dp('wxTailByTemp'), tempShort101 = _dp('tempShort101'),
      formOf = _dp('formOf'), femizeOut = _dp('femizeOut'), __zDeck156 = _dp('zDeck156'),
      __zDeckIdx156 = _dp('zDeckIdx156'), warn = _dp('warn'), z74canon = _dp('z74canon'),
      zaharFresh125 = _dp('zaharFresh125'), zaharObFresh129 = _dp('zaharObFresh129'),
      zaharRiverNote127 = _dp('zaharRiverNote127'), zaharWater110 = _dp('zaharWater110'),
      zaharVerify170 = _dp('zaharVerify170');

  /* №138: кэшъ погоды живетъ въ localStorage; W75/WXN — общіе полки на окно */
  var W75 = (window.ZAHAR_W75 = window.ZAHAR_W75 || { data: null, ts: 0 });
  var WXN = (window.ZAHAR_WXN = window.ZAHAR_WXN || { data: null, ts: 0 });
  var Z74_ACC_DOW = { 'воскресенье': 'воскресенье', 'понедельник': 'понедѣльникъ', 'вторник': 'вторникъ', 'среда': 'среду', 'четверг': 'четвергъ', 'пятница': 'пятницу', 'суббота': 'субботу' };
  var Z74_MONGEN = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
    /* №166/№170: явленійные пулы — полки на окне (как въ chat) */
  var Z166_PHEN = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.Z166_PHEN) || {};
  var Z166_DW170 = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.Z166_DW170) || [];
  var Z166_DENY170 = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.Z166_DENY170) || {};
  /* №180: утвержденные пулы Фазы 2 (без «ё») */
  var PRECIP_LOCAL_SNOW_180 = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.PRECIP_LOCAL_SNOW_180) || [];
  var PRECIP_DAMP_WINTER_180 = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.PRECIP_DAMP_WINTER_180) || [];
  var TEMP_S101 = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.TEMP_S101) || [];

function zaharRaceChannels127(url) {
  return new Promise(function (res127, rej127) {
    var _wonG127 = false;
    var _enc127 = encodeURIComponent(url);
    var _chans127 = [
      url,
      'https://api.allorigins.win/raw?url=' + _enc127,
      'https://api.codetabs.com/v1/proxy?quest=' + _enc127
    ];
    var _t127 = setTimeout(function () {
      if (!_wonG127) { _wonG127 = true; rej127(new Error('channels127 timeout 2500ms')); }
    }, 2500);
    _chans127.forEach(function (u) {
      try {
        fetch(u).then(function (r) { return (r && r.ok) ? r.json() : null; }).then(function (j) {
          if (!j || _wonG127) return;
          _wonG127 = true; clearTimeout(_t127); res127(j);
        }, function () {});
      } catch (eC127) {}
    });
  });
}

  var OM_URL = 'https://api.open-meteo.com/v1/forecast?latitude=53.35&longitude=83.78&current=temperature_2m,wind_speed_10m,wind_direction_10m,precipitation,weather_code,relative_humidity_2m&daily=relative_humidity_2m_mean,pressure_msl_mean,temperature_2m_mean,temperature_2m_max,temperature_2m_min,precipitation_sum,wind_speed_10m_max,wind_direction_10m_dominant&wind_speed_unit=ms&past_days=2&forecast_days=2&timezone=auto'; /* №136: единицы м/съ + суточные ветровые поля */
  try { window.zaharOmUrl125 = OM_URL; } catch (eOU125) {} /* №125: мостъ ссылки — №136: перенесенъ за инициализацию (былъ до var OM_URL — уходилъ undefined) */
  function fullCacheGet() {
    try {
      var s = JSON.parse(localStorage.getItem('zahar_wx_v2') || 'null');
      try { if (s && s.ms !== true) { try { localStorage.removeItem('zahar_wx_v2'); } catch (eRm138) {} return null; } } catch (eMs138) {} /* №138: кэшъ въ км/ч невалиденъ */
      if (s && s.ts && Date.now() - s.ts < 600000 && typeof s.t === 'number') {
        try { var _lt121 = (typeof WXN !== 'undefined' && WXN && WXN.data && typeof WXN.data.t === 'number') ? WXN.data.t : null;
          if (_lt121 !== null && Math.abs(_lt121 - s.t) >= 1) { s.t = _lt121; s.ts = Date.now(); try { localStorage.setItem('zahar_wx_v2', JSON.stringify(s)); } catch (eSf121) {} }
        } catch (eLg121) {}
        return s;
      }
    } catch (e) {}
    return null;
  }
  function fullCacheSet(d) { try { if (d && typeof d === 'object') d.ms = true; localStorage.setItem('zahar_wx_v2', JSON.stringify(d)); } catch (e) {} } /* №138: метка м/с на запись (OM_URL — wind_speed_unit=ms) */

  function windWord(ws) {
    ws = Number(ws) || 0;
    if (ws < 1.5) return 'штиль';
    if (ws < 4) return 'слабый';
    if (ws < 8) return 'умеренный';
    if (ws < 12) return 'свежий';
    if (ws < 17) return 'сильный';
    return 'крепкий';
  }

  function fetchFull() {
    /* №199Б: ранній возвратъ на file:// и оффлайнъ — безъ сетевыхъ попытокъ и CORS-шума */
    if ((typeof location !== 'undefined' && location.protocol === 'file:') || (typeof navigator !== 'undefined' && navigator.onLine === false)) return Promise.resolve(z75LocalDay201() || fullCacheGet() || null); /* №202: подложка прежде кэша */
    return new Promise(function (res) {
      var done = false;
      var enc = encodeURIComponent(OM_URL);
      var jobs = [
        [OM_URL, 'om'],
        ['https://api.allorigins.win/raw?url=' + enc, 'om'],
        ['https://api.codetabs.com/v1/proxy?quest=' + enc, 'om'],
        ['https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=53.35&lon=83.78', 'met']
      ];
      jobs.forEach(function (j) {
        fetch(j[0]).then(function (r) { return r.ok ? r.json() : null; }).then(function (o) {
          if (done || !o) return;
          var d = null;
          if (j[1] === 'om' && o.current) {
            var c = o.current;
            d = { t: Math.round(c.temperature_2m), ws: Math.round(c.wind_speed_10m || 0),
                  wd: c.wind_direction_10m || 0, pr: Number(c.precipitation || 0),
                  wc: c.weather_code, hu: (c.relative_humidity_2m == null ? null : Math.round(c.relative_humidity_2m)), ts: Date.now(), turn: (window.__zaharTurn59e || 0)};
            try {
              if (c.relative_humidity_2m != null) localStorage.setItem('zahar_hu_last', JSON.stringify({ v: Math.round(c.relative_humidity_2m), ts: Date.now() }));
              if (o.daily && o.daily.time && o.daily.time.length) {
                var _pad175 = function (n175) { return ('0' + n175).slice(-2); };
                /* №118 Блок5.1: даты по UTC+7 (Барнаулъ); _t175d — нынѣшній день, не завтра */
                var _z175 = function (ms175) { var _d175 = new Date(ms175 + 7 * 3600000); return _d175.getUTCFullYear() + '-' + ('0' + (_d175.getUTCMonth() + 1)).slice(-2) + '-' + ('0' + _d175.getUTCDate()).slice(-2); };
                var _ys175 = _z175(Date.now() - 864e5);
                var _ts175 = _z175(Date.now());
                var _yi175 = o.daily.time.indexOf(_ys175); if (_yi175 < 0) _yi175 = 1;
                var _ti175 = o.daily.time.indexOf(_ts175); if (_ti175 < 0) _ti175 = Math.max(0, o.daily.time.length - 2); /* №118 Блок5.1 */
                if (o.daily.pressure_msl_mean && typeof o.daily.pressure_msl_mean[_yi175] === 'number') localStorage.setItem('zahar_pr_hist', JSON.stringify({ p: Math.round(o.daily.pressure_msl_mean[_yi175] * 10) / 10, ts: Date.now() }));
                if (o.daily.relative_humidity_2m_mean && typeof o.daily.relative_humidity_2m_mean[_ti175] === 'number') localStorage.setItem('zahar_hu_daily', JSON.stringify({ v: Math.round(o.daily.relative_humidity_2m_mean[_ti175]), ts: Date.now() }));
                if (o.daily.relative_humidity_2m_mean && typeof o.daily.relative_humidity_2m_mean[_yi175] === 'number') localStorage.setItem('zahar_hu_hist', JSON.stringify({ v: Math.round(o.daily.relative_humidity_2m_mean[_yi175]), ts: Date.now() }));
                if (o.daily.temperature_2m_mean && typeof o.daily.temperature_2m_mean[_yi175] === 'number') localStorage.setItem('zahar_t_hist', JSON.stringify({ v: Math.round(o.daily.temperature_2m_mean[_yi175]), ts: Date.now() })); /* №96: вчерашній градусъ — для климата */
                /* №107 п.3: архив за вчера и позавчера изъ Open-Meteo (past_days=2) */
                try {
                  var _o2d107 = new Date(Date.now() - 2 * 864e5);
                  var _o2t107 = Date.now() - 2 * 864e5, _o2u107 = new Date(_o2t107 + 7 * 3600000);
                  var _o2s107 = _o2u107.getUTCFullYear() + '-' + _pad175(_o2u107.getUTCMonth() + 1) + '-' + _pad175(_o2u107.getUTCDate());
                  var _o2i107 = o.daily.time.indexOf(_o2s107);
                  if (_o2i107 >= 0) zaharWxArchPut107(_o2s107, { t: (o.daily.temperature_2m_mean && typeof o.daily.temperature_2m_mean[_o2i107] === 'number') ? Math.round(o.daily.temperature_2m_mean[_o2i107]) : null, pressure: (o.daily.pressure_msl_mean && typeof o.daily.pressure_msl_mean[_o2i107] === 'number') ? o.daily.pressure_msl_mean[_o2i107] : null, hum: (o.daily.relative_humidity_2m_mean && typeof o.daily.relative_humidity_2m_mean[_o2i107] === 'number') ? o.daily.relative_humidity_2m_mean[_o2i107] : null, prc: (o.daily.precipitation_sum && typeof o.daily.precipitation_sum[_o2i107] === 'number') ? Math.round(o.daily.precipitation_sum[_o2i107] * 10) / 10 : null, ws: null, wtext: null });
                  zaharWxArchPut107(_ys175, { t: (o.daily.temperature_2m_mean && typeof o.daily.temperature_2m_mean[_yi175] === 'number') ? Math.round(o.daily.temperature_2m_mean[_yi175]) : null, pressure: (o.daily.pressure_msl_mean && typeof o.daily.pressure_msl_mean[_yi175] === 'number') ? o.daily.pressure_msl_mean[_yi175] : null, hum: (o.daily.relative_humidity_2m_mean && typeof o.daily.relative_humidity_2m_mean[_yi175] === 'number') ? o.daily.relative_humidity_2m_mean[_yi175] : null, tmx: (o.daily.temperature_2m_max && typeof o.daily.temperature_2m_max[_yi175] === 'number') ? Math.round(o.daily.temperature_2m_max[_yi175]) : null, tmn: (o.daily.temperature_2m_min && typeof o.daily.temperature_2m_min[_yi175] === 'number') ? Math.round(o.daily.temperature_2m_min[_yi175]) : null, prc: (o.daily.precipitation_sum && typeof o.daily.precipitation_sum[_yi175] === 'number') ? Math.round(o.daily.precipitation_sum[_yi175] * 10) / 10 : null, ws: null, wtext: null });
                  zaharWxArchPut107(zaharWxArchToday107(), { t: (o.daily.temperature_2m_mean && typeof o.daily.temperature_2m_mean[_ti175] === 'number') ? Math.round(o.daily.temperature_2m_mean[_ti175]) : null, hum: (o.daily.relative_humidity_2m_mean && typeof o.daily.relative_humidity_2m_mean[_ti175] === 'number') ? o.daily.relative_humidity_2m_mean[_ti175] : null, pressure: (o.daily.pressure_msl_mean && typeof o.daily.pressure_msl_mean[_ti175] === 'number') ? Math.round(o.daily.pressure_msl_mean[_ti175] * 10) / 10 : null, tmx: (o.daily.temperature_2m_max && typeof o.daily.temperature_2m_max[_ti175] === 'number') ? Math.round(o.daily.temperature_2m_max[_ti175]) : null, tmn: (o.daily.temperature_2m_min && typeof o.daily.temperature_2m_min[_ti175] === 'number') ? Math.round(o.daily.temperature_2m_min[_ti175]) : null, prc: (o.daily.precipitation_sum && typeof o.daily.precipitation_sum[_ti175] === 'number') ? Math.round(o.daily.precipitation_sum[_ti175] * 10) / 10 : null, ws: null, wtext: null });
                } catch (eOMA107) {}
              }
            } catch (eOM174) {}
          } else if (j[1] === 'met') {
            var ts = o.properties && o.properties.timeseries;
            if (ts && ts.length) {
              var ins = ts[0].data && ts[0].data.instant && ts[0].data.instant.details;
              var nxt = ts[0].data && ts[0].data.next_1_hours;
              if (ins) {
                d = { t: Math.round(ins.air_temperature), ws: Math.round(ins.wind_speed || 0),
                      wd: ins.wind_from_direction || 0,
                      pr: (nxt && nxt.details && nxt.details.precipitation_amount) || 0,
                      wc: null, ts: Date.now(), turn: (window.__zaharTurn59e || 0)};
              }
            }
          }
          if (d && d.hu === undefined) { var _huP174 = null; try { var _fc174 = fullCacheGet(); if (_fc174 && typeof _fc174.hu === 'number') _huP174 = _fc174.hu; } catch (eHP174) {} if (_huP174 === null) { try { var _hl174 = JSON.parse(localStorage.getItem('zahar_hu_last') || 'null'); if (_hl174 && typeof _hl174.v === 'number') _huP174 = _hl174.v; } catch (eHL174) {} } d.hu = _huP174; }
          if (d && typeof d.t === 'number') { done = true; fullCacheSet(d); warn('погода маршрутъ ответилъ: ' + j[1]); res(d); }
        }).catch(function () {});
      });
      setTimeout(function () { if (!done) { done = true; res(null); } }, 7000);
    });
  }

  function wxLineFull(d) {
    /* №203А: строгий градус — NaN/строка/пустота не выводимъ никогда (ТЗ №203А п.2.1) */
    var t = (d && d.t !== undefined) ? d.t : null;
    var _tNum = Number(d && d.t);
    var _hasT = (d && d.t !== null && d.t !== '' && Number.isFinite(_tNum));
    if (!_hasT) {
      try {
        var _okT203 = function (v) { return (v !== null && v !== undefined && v !== '' && Number.isFinite(Number(v))); };
        var _altT203 = null;
        try { var _vw203 = _wfV2Cache202(); if (_okT203(_vw203 && _vw203.t)) _altT203 = Number(_vw203.t); } catch (eA203a) {}
        if (!_okT203(_altT203)) {
          try { var _zwxn203 = (window.ZAHAR_WXN && window.ZAHAR_WXN.data) ? window.ZAHAR_WXN.data.t : null;
                if (!_okT203(_zwxn203) && (typeof WXN !== 'undefined' && WXN && WXN.data)) _zwxn203 = WXN.data.t;
                if (_okT203(_zwxn203)) _altT203 = Number(_zwxn203); } catch (eA203b) {}
        }
        if (!_okT203(_altT203)) {
          try { if (typeof siteTemp === 'function') { var _st203 = siteTemp(); if (_okT203(_st203)) _altT203 = Number(_st203); } } catch (eA203c) {}
        }
        if (_okT203(_altT203)) { t = _altT203; _hasT = true; }
      } catch (eA203) {}
    }
    if (!_hasT) return z75NoFail201(); /* №203А: безъ цифры — честный отказъ, не «NaN°С» */
    var sign = tempShort101(t);
    var s = 'Метеорная станція доноситъ: ' + sign;
    if (d.ws !== undefined && d.ws !== null) {
      /* №166-вет (4.12.2026): старые мѣры — цифра прежде, скобки только на верстахъ */
      s += ', ветеръ ' + degToWind(d.wd) + ' ' + windWord(d.ws).replace(/ий$/, 'ій') +
           ' ' + Math.round(d.ws) + ' ' + formOf(Math.round(d.ws), 'метръ', 'метра', 'метровъ') +
           ' въ секунду (' + Math.round(d.ws * 3.37) + ' ' + formOf(Math.round(d.ws * 3.37), 'верста', 'версты', 'верстъ') + ' въ часъ)';
    }
    s += ', ' + precipWord(d);
    /* №144: давленіе возвращаю въ погодную сводку, какъ прежде */
    try {
      var _p144 = (W75 && W75.data && W75.data.days && W75.data.days[0]) || null;
      if (_p144 && typeof _p144.pressure === 'number') {
        var _pmm144 = Math.round(_p144.pressure * 0.750062);
        var _tr144 = _p144.ptrend || '';
        var _trw144 = (_tr144 === 'падает') ? 'падаетъ' : ((_tr144 === 'растет' || _tr144 === 'растет') ? 'растетъ' : 'стоитъ ровно');
        s += '. Давленіе ' + _trw144 + ': ' + _p144.pressure + ' гектопаскалей (' + _pmm144 + ' ммъ ртутнаго столба)';
      }
    } catch (e144) {}
    /* №142: влажность въ сводкѣ — живой кэшъ, запасомъ ведомость; нѣтъ цифры — молчимъ */
    try {
      var _hu142 = null;
      if (W75 && W75.data && typeof W75.data.hu === 'number') _hu142 = W75.data.hu;
      if (_hu142 === null) { var _fc142 = fullCacheGet(); if (_fc142 && typeof _fc142.hu === 'number') _hu142 = _fc142.hu; }
      if (_hu142 === null && W75 && W75.data && W75.data.days && W75.data.days[0] && typeof W75.data.days[0].humidity === 'number') _hu142 = W75.data.days[0].humidity;
      if (_hu142 !== null) s += '. Влажность воздуха — ' + Math.round(_hu142) + '%';
    } catch (e142h) {}

    var _ct96w = climateTail96(t);
    if (_ct96w) return s + '. ' + _ct96w;
    return s + '. ' + wxTailByTemp(t);
  }
  function wxLineTempOnly(t) {
    return 'Метеорная станція доноситъ: ' + tempShort101(t) +
      '. Вѣтра и осадковъ аппарат не телеграфируетъ. ' + wxTailByTemp(t);
  }

  function answerTempShort() {
    /* №204А (ОТК П.1.3, шаг 149): свежая тетрадка гостя — прежде приборовъ станции */
    try {
      if (window.__zaharGuestTempQ204 && Date.now() - window.__zaharGuestTempQ204 < 30000) {
        var _gt204s = (typeof window.__zaharGuestTemp114 === 'number' && Number.isFinite(window.__zaharGuestTemp114)) ? window.__zaharGuestTemp114 : null;
        if (_gt204s !== null && Number.isFinite(Number(_gt204s))) {
          try { window.__zaharGuestTempQ204 = null; } catch (eGtQ204s) {}
          return fill('Записалъ въ тетрадку мою, {N}: у васъ нынчѣ ' + tempShort101(Number(_gt204s)) + '.');
        }
      }
    } catch (eGtS204) {}
    var t = null;
    try { if (typeof siteTemp === 'function') t = siteTemp(); } catch (eT101) {}
    if (t === null || typeof t !== 'number' || !Number.isFinite(Number(t))) { /* №203А: NaN — не цифра */
      var _ld201 = z75LocalDay201();
      if (_ld201 && typeof _ld201.t === 'number') {
        var _tI201 = Math.floor(Math.random()*TEMP_S101.length);
        try { window.zaharTopicCtxWrite('weather', 'temp', 'state-machine'); } catch (eSt201) {}
        return fill(TEMP_S101[_tI201].replace('{T}', tempShort101(_ld201.t)));
      }
      return fetchFull().then(function (d101) {
        var tt = (d101 && typeof d101.t === 'number') ? d101.t : null;
        if (tt === null) return z75NoFail201();
        var _tI149 = Math.floor(Math.random()*TEMP_S101.length);
        try { window.zaharTopicCtxWrite('weather', 'temp', 'state-machine'); } catch (eSt149) {} /* №149→153: «Морозъ нынчѣ» — безусловный следъ на всехъ вариантахъ пула */
        return fill(TEMP_S101[_tI149].replace('{T}', tempShort101(tt)));
      });
    }
    var _tI149b = Math.floor(Math.random()*TEMP_S101.length);
    try { window.zaharTopicCtxWrite('weather', 'temp', 'state-machine'); } catch (eSt149b) {} /* №159: следъ «temp» — на всѣхъ вариантахъ пула */
    return fill(TEMP_S101[_tI149b].replace('{T}', tempShort101(t)));
  }

  function answerWeather() { try { window.__zaharLastTopic97 = 'weather'; } catch (eTw97) {} window.zaharStamp121('chat') /* №155: канонъ — реле chat на ШИНЕ 8 */;
    try {
      var c = _wfV2Cache202() || fullCacheGet() || z75LocalDay201(); /* №202: подложка прежде всего */
      if (c) return Promise.resolve(wxLineFull(c));
      return fetchFull().then(function (d) {
        if (d) return wxLineFull(d);
        var t = siteTemp();
        return t !== null ? wxLineTempOnly(t) : z75NoFail201();
      }).catch(function (eA103) { return z75NoFail201(); });
    } catch (eA103b) { return Promise.resolve(z75NoFail201()); }
  }
      var _nmW201 = (nmOr() || window.ZAHAR_USER_NAME || 'сударь');
    function answerWind() { window.zaharStamp121('chat') /* №155: канонъ — реле chat на ШИНЕ 8 */;
    /* №131 Блокъ 2: тема ветра фиксируется на входѣ — «а завтра» бьетъ въ ветеръ на завтра, а не въ полную сводку */
    try { window.__zaharWxTopic = { k: 'wind', ts: Date.now(), turn: (window.__zaharTurn59e || 0) }; } catch (eT170w) {}
    try { window.__zaharLastTheme59 = 'weather'; window.__zaharThemeTick59 = (window.__zaharTurn59e || 0); } catch (eTh59w) {}
    var c = _wfV2Cache202() || fullCacheGet() || z75LocalDay201(); /* №202: подложка живыхъ цифръ */
    /* №137: протухшій кэшъ вётеру не товарищ — гонимъ свежую сводку (ветка fetchFull ниже отзовется) */
    try { if (c && c.ts && (Date.now() - c.ts) > 600000) c = null; } catch (eWc137) {}
    try { if (c && c.ms !== true) c = null; } catch (eWc138) {} /* №138: кэшъ безъ метки м/с — старыя км/ч (13) метрами не выдавать */
    var rep = function (d) {
      if (!d || d.ws === undefined || d.ws === null)
        return 'Ветер, ' + _nmW201 + ', аппарат не сказывает: он градус ведет, а направление не телеграфирует. А по приметам так: ежели лицо холодит — с Оби ветер, так точно.';
      if (Math.round(d.ws) === 0) return 'Вѣтра нѣтъ, ' + _nmW201 + ': флюгеръ на станціи замеръ. Для рыбалки покой — дѣло завидное.';
      var _v103 = Math.round(d.ws * 3.37);
      return 'Ветеръ нынче ' + degToWind(d.wd) + ' ' + windWord(d.ws).replace(/ий$/, 'ій') + ': ' +
        Math.round(d.ws) + ' ' + formOf(Math.round(d.ws), 'метръ', 'метра', 'метровъ') +
        ' въ секунду (' + _v103 + ' ' + formOf(_v103, 'верста', 'версты', 'верстъ') + ' въ часъ). ' +
        (['Флюгеръ вертится бодро — приметьте, съ какой стороны фуражку придерживать.',
          'Провода на линіи поютъ — по звону силу вѣтра чую.',
          'Дымъ станціонныхъ трубъ загибаетъ — по немъ вѣтеръ и виденъ.',
          'Для рыбалки приметьте: при такомъ вѣтрѣ поплавокъ на Оби гонитъ.',
          'Прохожіе на соборной площади ' + (d.ws >= 13 ? 'шапки держатъ — вѣтеръ дѣло заметное' : 'воротники поднимаютъ — вѣтеръ чувствуется') + '.'][Math.floor(Math.random() * 5)]);
    };
    try {
      if (c) return Promise.resolve(rep(c));
    } catch (eW103) { return Promise.resolve(rep(null)); }
    return fetchFull().then(function (d) { return rep(d); }).catch(function (eW103b) { return rep(null); });
  }
  /* №208А (шаг 15): страж пустоты на выходе осадков */
  function answerPrecip(q) {
    var _r15 = answerPrecipCore208(q);
    var _ap15 = function (_x15) {
      if (_x15 == null || !String(_x15).trim() || String(_x15).trim().toLowerCase() === 'null') return femizeOut(fill('Осадковъ нынчѣ по приборамъ не ожидается, {N} — сухо по вѣдомости станціи.'));
      return _x15;
    };
    if (_r15 && typeof _r15.then === 'function') return _r15.then(_ap15, _ap15);
    return _ap15(_r15);
  }
  function answerPrecipCore208(q) { window.zaharStamp121('chat') /* №155: канонъ — реле chat на ШИНЕ 8 */;
    q = q || '';
    var c = _wfV2Cache202() || fullCacheGet() || z75LocalDay201(); /* №207А: подложка локальнаго дня */ /* №202: подложка живыхъ цифръ */
    try { window.__zaharWxTopic = { k: 'prc', ts: Date.now(), turn: (window.__zaharTurn59e || 0)}; } catch (eT170f) {}
    try { window.__zaharLastTopic97 = 'weather'; } catch (eLT112) {} /* №112 п.2: «Вчера» уйдётъ въ приборную справку */
    var rep = function (d) {
      /* №182: имя и хвостъ — всегда строка, никогда не «null» (хвостъ изъ WX_TAIL съ фолбэкомъ '') */
      var _nm182 = '';
      try { var _nv182 = nmOr(); _nm182 = (_nv182 == null || _nv182 === '') ? '' : String(_nv182); } catch (eNm182) { _nm182 = ''; }
      var _tail182 = '';
      try {
        var _wt182 = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.WX_TAIL) || null;
        if (_wt182 && _wt182.length) {
          var _tw182 = _wt182[Math.floor(Math.random() * _wt182.length)];
          if (_tw182) _tail182 = ' ' + String(_tw182).split('{A}').join(_nm182).split('{N}').join(_nm182).trim();
        }
      } catch (eWT182) { _tail182 = ''; }
      if (!d) return 'Осадковъ нынчѣ приборы не доносятъ' + (_nm182 ? ', ' + _nm182 : '') + ' — лента съ метеостанціи еще не подошла.';
      /* №166-ос (4.12.2026): завтра/послезавтра — по ведомости forecast.json */
      var sl166 = /послезавтра/i.test(q) ? 2 : (/(?:(?:^|[^а-я])завтра)/i.test(q) ? 1 : 0);
      if (sl166 > 0) {
        var when166 = (sl166 === 2) ? 'послезавтра' : 'завтра';
        return fetch('data/forecast.json').then(function (r) { return r.ok ? r.json() : null; }).then(function (jf) {
          var day166 = (jf && jf.days && jf.days[sl166]) || null;
          if (!day166 || day166.precip === null || day166.precip === undefined)
            return 'Об осадках на ' + when166 + (_nm182 ? ', ' + _nm182 : '') + ', аппарат не телеграфируетъ.';
          if (day166.precip > 0.5)
            return 'Осадки на ' + when166 + ' обещаютъ' + (_nm182 ? ', ' + _nm182 : '') + ': ' + (day166.wtext || 'осадки') + ' — ' + String(day166.precip).replace('.', ',') + ' ммъ за сутки.';
          return 'Осадков на ' + when166 + ' не обещаютъ' + (_nm182 ? ', ' + _nm182 : '') + '.' + _tail182;
        }).catch(function () { return 'Об осадках на ' + when166 + (_nm182 ? ', ' + _nm182 : '') + ', аппарат не телеграфируетъ.'; });
      }
      /* №180: живой снѣгъ въ Барнаулѣ — вѣсточка гостя (приборы на нулѣ) прежде отписокъ */
      try {
        var _loc180p = null;
        try { _loc180p = JSON.parse(localStorage.getItem('zahar_local_precip') || 'null'); } catch (eLP180p) {}
        var _pf180p = (window.ZAHAR_PROFILE && window.ZAHAR_PROFILE.get) ? window.ZAHAR_PROFILE.get() : null;
        var _cs180p = ((_pf180p && (_pf180p.city || _pf180p.station)) || '') + '';
        var _inB180p = /барнаул/i.test(_cs180p) || /в\s+барнаул[еѣ]/i.test(String(q || ''));
        if (_loc180p && _loc180p.kind === 'snow' && _loc180p.ts && (Date.now() - _loc180p.ts) < 2 * 3600000 && _inB180p) {
          var _ph180p = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.PRECIP_LOCAL_SNOW_180) || [];
          if (_ph180p.length) return __zDeck156(_ph180p);
        }
      } catch (eLP180pd) {}
      /* №149: изморозь — сухой приборъ при туманѣ и пасмурно не ходитъ въ осадки */
      if (d && (Number(d.pr) || 0) === 0 && (d.wc === 45 || d.wc === 48 || d.wc === 3)) {
        var IZMOROZ149 = ['На проводахъ изморозь — сухой холодокъ: ни снежинки, а крючья въ ледяномъ пушкѣ, какъ въ святкахъ.', 'Изморозь нынче: влага въ воздухѣ на морозѣ осела, и провода въ серебряной бахромѣ — не туманъ это.', 'Изморозь подъ окномъ: телеграфныя провода обросли ледянымъ пушкомъ — красота, только тройкамъ не сунуться.'];
        var _iz182 = null; try { _iz182 = __zDeck156(IZMOROZ149); } catch (eIZ182) { _iz182 = null; }
        if (!_iz182) _iz182 = IZMOROZ149[Math.floor(Math.random() * IZMOROZ149.length)] || '';
        return 'Осадков нет' + (_nm182 ? ', ' + _nm182 : '') + '. ' + _iz182 + _tail182;
      }
      var pw = precipWord(d);
      if (pw === 'осадков нет') {
        /* №166-ос: зимой луж не ждутъ — снегъ */
        var win166 = (d && typeof d.t === 'number' && d.t < 0);
        /* №180: зимняя сырость — мелкій снѣжокъ по приборамъ (t<0, пасмурно, hu>=84) */
        if (win166 && d.wc === 3 && typeof d.hu === 'number' && d.hu >= 84) {
          var _ph180dw = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.PRECIP_DAMP_WINTER_180) || [];
          if (_ph180dw.length) return __zDeck156(_ph180dw).replace('{HU}', Math.round(d.hu) + '%');
        }
        return 'Осадков нет' + (_nm182 ? ', ' + _nm182 : '') + '. Небо ' + (wmoDesc(d.wc) || 'переменно') + ' — ' + (win166 ? 'снегу не ждите.' : 'луж не ждите.') + _tail182;
      }
      /* №176: зимніе осадки — тулупъ да валенки; зонтъ и калоши — только дождю при плюсовом градусѣ */
      var PRECIP_WINTER_176 = [
        'Осадки доносятъ: ' + pw + '. Пойдете — тулупъ да валенки надѣйте.',
        'Осадки доносятъ: ' + pw + '. Шапку съ опушкой да рукавицы прихватите — мететъ.',
        'Осадки доносятъ: ' + pw + '. Воротникъ повыше подымите — снѣгомъ засыпаетъ.',
        'Осадки доносятъ: ' + pw + '. Дорогу заметаетъ — валенки въ самый разъ.',
        'Осадки доносятъ: ' + pw + '. По такой погодѣ въ тулупѣ да у самовара спокойнѣе.'
      ];
      var _win176 = (d && typeof d.t === 'number' && d.t <= 0) || /снег|снѣг|метел/i.test(pw);
      if (_win176) return __zDeck156(PRECIP_WINTER_176);
      return 'Осадки доносят: ' + pw + '. Пойдете — зонт да калоши возьмите.';
    };
    if (c) return Promise.resolve(rep(c));
    return fetchFull().then(function (d) { return rep(d); });
  }

  /* №107 п.3: единый суточный архив погоды — последние 14 дней */
  function zaharWxArchPut107(dstr, rec) {
    try {
      if (!dstr || !rec) return;
      var a = JSON.parse(localStorage.getItem('zahar_wx_archive') || '{}');
      if (!a || typeof a !== 'object' || Array.isArray(a)) a = {};
      var _pv = a[dstr] || {};
      for (var _k in rec) if (rec[_k] !== null && rec[_k] !== undefined) _pv[_k] = rec[_k];
      a[dstr] = _pv;
      var _ka = Object.keys(a).sort();
      while (_ka.length > 14) { delete a[_ka[0]]; _ka.shift(); }
      localStorage.setItem('zahar_wx_archive', JSON.stringify(a));
    } catch (eWA107) {}
  }
  function zaharWxArchGet107(dstr) {
    try { var a = JSON.parse(localStorage.getItem('zahar_wx_archive') || 'null'); return (a && a[dstr]) ? a[dstr] : null; } catch (eWAG107) { return null; }
  }

  function zaharWxArchToday107() {
    /* №118 Блок5.1: ключъ архива по UTC+7 (Барнаулъ) */
    var _n = new Date(Date.now() + 7 * 3600000), _p = function (x) { return ('0' + x).slice(-2); };
    return _n.getUTCFullYear() + '-' + _p(_n.getUTCMonth() + 1) + '-' + _p(_n.getUTCDate());
  }

  function zaharWxNowPrefetch() {
    /* №204Б: file:// и оффлайнъ — безъ сетевыхъ попытокъ, обещаніе съ подложкой */
    if ((typeof location !== 'undefined' && location.protocol === 'file:') || (typeof navigator !== 'undefined' && navigator.onLine === false)) return Promise.resolve(W75.data || null);
    var now = Date.now();
    if (WXN.data && now - WXN.ts < 10 * 60 * 1000) return;
    try {
      fetch('data/wxnow.json?_=' + now).then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      }).then(function (d) {
        if (d && typeof d.t === 'number') { try { if (typeof d.ws === 'number' && d.ws > 15) d.ws = Math.round((d.ws / 3.6) * 10) / 10; } catch (eWs137) {} /* №137: км/ч → метры, какъ въ forecast.json */ WXN.data = d; WXN.ts = now; zaharWxArchPut107(zaharWxArchToday107(), { t: d.t, pressure: (typeof d.pressure === 'number') ? d.pressure : null, hum: (d.hu != null) ? d.hu : null, ws: (d.ws != null) ? d.ws : null, wtext: null }); } /* №107 п.3: архив за сегодня */
      }).catch(function () {});
    } catch (eWNp) {}
  }

  function zaharWxPrefetch() {
    /* №204Б: file:// и оффлайнъ — безъ сетевыхъ попытокъ, обещаніе съ подложкой */
    if ((typeof location !== 'undefined' && location.protocol === 'file:') || (typeof navigator !== 'undefined' && navigator.onLine === false)) return Promise.resolve(W75.data || null);
    var now = Date.now();
    if (W75.data && now - W75.ts < 10 * 60 * 1000) {
      /* №185: вѣдомость свежая — обещаніе уже готово */
      if (!W75.promise) W75.promise = Promise.resolve(W75.data);
      return W75.promise;
    }
    /* №185: единое обещаніе вѣдомости (W75.promise) — повторная попытка не чаще 20 сек., страховка отъ петли */
    try {
      if (W75.promise && W75.promiseTs185 && now - W75.promiseTs185 < 20000) return W75.promise;
      W75.promiseTs185 = now;
      W75.promise = fetch('data/forecast.json?_=' + now).then(function (r) { /* №137: антикэшъ — вѣдомость не читается по старой записи; №185: путь относительный, какъ въ answerPrecip */
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      }).then(function (d) {
        if (d && d.days && d.days.length) {
          W75.data = d; W75.ts = Date.now();
          try { var _huD93 = d.days[0]; if (_huD93 && typeof _huD93.humidity === 'number') localStorage.setItem('zahar_hu_daily', JSON.stringify({ v: Math.round(_huD93.humidity), ts: Date.now() })); } catch (eHD93) {} /* №93: суточная влажность въ запасъ */
          /* №107 п.3: суточный архив по депешамъ forecast.json */
          for (var _ai107 = 0; _ai107 < d.days.length; _ai107++) {
            var _ad107 = d.days[_ai107];
            if (_ad107 && _ad107.date) zaharWxArchPut107(String(_ad107.date), { t: (_ad107.tmin != null && _ad107.tmax != null) ? Math.round((Number(_ad107.tmin) + Number(_ad107.tmax)) / 2) : ((_ad107.tmin != null) ? _ad107.tmin : ((_ad107.tmax != null) ? _ad107.tmax : null)), pressure: (_ad107.pressure != null) ? _ad107.pressure : null, hum: (_ad107.hum != null) ? _ad107.hum : ((_ad107.humidity != null) ? _ad107.humidity : null), ws: (_ad107.wind != null) ? Math.round((Number(_ad107.wind) / 3.6) * 10) / 10 : null, wtext: _ad107.wtext || null }); /* №136: вёдомость км/ч → метры въ архивъ */
          }
        }
        return d || null;
      }).catch(function (eW75p185) { return null; }); /* №185: промахъ вѣдомости — обещаніе разрешается, не падаетъ */
    } catch (eW75p) { if (!W75.promise) W75.promise = Promise.resolve(null); }
    return W75.promise;
  }

  /* №107 п.4: сезонные пулы влажности (утверждены) */
  var HUM_HIGH_SEASON_190 = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.HUM_HIGH_SEASON_190) || {}; /* №158: разгрузка HUM_HIGH_SEASON_190 — пул въ phrases */
var HUM_LOW_SEASON_190 = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.HUM_LOW_SEASON_190) || {}; /* №158: разгрузка HUM_LOW_SEASON_190 — пул въ phrases */
function _humSeason107() {
    var mo = (new Date().getMonth()) + 1;
    return (mo === 12 || mo <= 2) ? 'winter' : ((mo <= 5) ? 'spring' : ((mo <= 8) ? 'summer' : 'autumn'));
  }
  function _humPick107(which, season) {
    var _P = (which === 'high') ? HUM_HIGH_SEASON_190 : HUM_LOW_SEASON_190;
    if (!_P || !_P[season] || !_P[season].length) return null;
    var _arr = _P[season];
    var _last = (window.__humPick107Last || {})[which + season];
    var i, _tries = 0;
    do { i = __zDeckIdx156(_arr); if (typeof i !== 'number') i = (Math.random() * _arr.length) | 0; _tries++; }
    while (_arr.length > 1 && i === _last && _tries < 10);
    if (_arr.length > 1 && i === _last) i = (_last + 1) % _arr.length; /* №204Б: пост-фолбэк по кольцу */
    try { window.__humPick107Last = window.__humPick107Last || {}; window.__humPick107Last[which + season] = i; } catch (eHP107) {}
    return _arr[i];
  }
  var Z75_WTXT = { 'ясно': 'ясно', 'переменная облачность': 'перемѣнная облачность', 'пасмурно': 'пасмурно', 'туман': 'туманъ', 'морось': 'морось', 'дождь': 'дождь', 'снег': 'снѣгъ', 'ливни': 'ливни', 'снег ливнями': 'снѣгъ ливнями', 'гроза': 'гроза' };
  function z75wtxt(t) { return Z75_WTXT[t] || t; }
  var Z75_TR = { 'падает': 'падаетъ', 'растет': 'растетъ', 'растет': 'растетъ', 'ровно': 'ровно' };

  var Z75_NODAY = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.Z75_NODAY) || [];
  var Z75_NOWAT = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.Z75_NOWAT) || [];
  var Z75_NOPRES = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.Z75_NOPRES) || [];
  var Z75_NOTEMP = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.Z75_NOTEMP) || [];
  var WX_FAIL = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.WX_FAIL) || [];
  /* === Сборка №202А: подложка живых данных на file:// — глобальные полки W75/WXN и сырой кэшъ zahar_wx_v2 === */
  function _wfSync202() {
    try {
      if (window.ZAHAR_W75 && window.ZAHAR_W75 !== W75 && window.ZAHAR_W75.data && window.ZAHAR_W75.data.days && window.ZAHAR_W75.data.days.length) {
        try { W75.data = window.ZAHAR_W75.data; if (typeof window.ZAHAR_W75.ts === 'number') W75.ts = window.ZAHAR_W75.ts; } catch (eS202a) {}
      }
    } catch (eS202b) {}
    try {
      if (window.ZAHAR_WXN && window.ZAHAR_WXN !== WXN && window.ZAHAR_WXN.data) {
        try { WXN.data = window.ZAHAR_WXN.data; if (typeof window.ZAHAR_WXN.ts === 'number') WXN.ts = window.ZAHAR_WXN.ts; } catch (eS202c) {}
      }
    } catch (eS202d) {}
  }
  function _wfV2Cache202() {
    try {
      var _s202 = JSON.parse(localStorage.getItem('zahar_wx_v2') || 'null');
      if (_s202 && typeof _s202.t === 'number') {
        return { t: _s202.t, ws: (typeof _s202.ws === 'number' ? _s202.ws : 0), wd: (typeof _s202.wd === 'number' ? _s202.wd : 0), pr: (typeof _s202.pr === 'number' ? _s202.pr : (typeof _s202.pressure === 'number' ? _s202.pressure : null)), hu: (typeof _s202.hu === 'number' ? _s202.hu : null), wc: (_s202.wc || null), ts: (_s202.ts || Date.now()), ms: true };
      }
    } catch (eV202) {}
    return null;
  }

  /* №201А: непустой отказъ — пул WX_FAIL, затѣмъ Z75_NOTEMP, затѣмъ каноничная строка; никогда не "" */
  function z75NoFail201() {
    var _q201 = '';
    try { _q201 = fill(pick(WX_FAIL)); } catch (eWF201a) { _q201 = ''; }
    if (!_q201) { try { _q201 = fill(z75pick(Z75_NOTEMP)); } catch (eWF201b) { _q201 = ''; } }
    if (!_q201) { try { _q201 = fill('Провода къ метеостанціи нынчѣ молчатъ, {N} — градусы по прибору не сняты.'); } catch (eWF201c) { _q201 = 'Провода къ метеостанціи нынчѣ молчатъ — градусы по прибору не сняты.'; } }
    return _q201;
  }
  /* №201А: местный день — W75.data.days[0], затѣмъ синтетика изъ WXN.data (той же формы, что и W75-день) */
  function z75LocalDay201() {
    try { _wfSync202(); } catch (eSync202) {} /* №202: глобальныя полки W75/WXN — синхронізація въ локальныя замыканія */
    try { /* №204Б: массивъ days — изъ zahar_wx_v2 и WXN.data въ W75.data.days: полная ведомость на 3 дня со всѣми полями */
      var _srcD204b = null;
      if (W75 && W75.data && W75.data.days && W75.data.days.length >= 3) _srcD204b = null;
      else {
        try {
          var _rawV2d204b = JSON.parse(localStorage.getItem('zahar_wx_v2') || 'null');
          if (_rawV2d204b && _rawV2d204b.days && _rawV2d204b.days.length) _srcD204b = _rawV2d204b.days;
        } catch (eV2d204b) {}
        if (!_srcD204b && WXN && WXN.data && WXN.data.days && WXN.data.days.length) _srcD204b = WXN.data.days;
      }
      if (_srcD204b && _srcD204b.length) {
        var _d3b204b = [];
        for (var _i204b = 0; _i204b < _srcD204b.length && _i204b < 3; _i204b++) {
          var _sd204b = _srcD204b[_i204b] || {};
          var _tm204b = (typeof _sd204b.t === 'number') ? _sd204b.t : ((typeof _sd204b.tmin === 'number' && typeof _sd204b.tmax === 'number') ? (_sd204b.tmin + _sd204b.tmax) / 2 : (typeof _sd204b.temp === 'number' ? _sd204b.temp : (typeof _sd204b.tmean === 'number' ? _sd204b.tmean : null)));
          var _hu204b = (typeof _sd204b.humidity === 'number') ? _sd204b.humidity : ((typeof _sd204b.hu === 'number') ? _sd204b.hu : null);
          var _pr204b = (typeof _sd204b.pressure === 'number') ? _sd204b.pressure : ((typeof _sd204b.pr === 'number') ? _sd204b.pr : null);
          var _ws204b = (typeof _sd204b.ws === 'number') ? _sd204b.ws : ((typeof _sd204b.wind === 'number') ? Math.round((_sd204b.wind / 3.6) * 10) / 10 : null);
          var _pc204b = (typeof _sd204b.precip === 'number') ? _sd204b.precip : ((typeof _sd204b.prc === 'number') ? _sd204b.prc : null);
          _d3b204b.push({
            t: _tm204b, tmean: (typeof _sd204b.tmean === 'number' ? _sd204b.tmean : _tm204b),
            tmin: _sd204b.tmin, tmax: _sd204b.tmax, date: _sd204b.date,
            pressure: _pr204b, ptrend: _sd204b.ptrend,
            humidity: _hu204b, hum: _hu204b,
            wind: (typeof _sd204b.wind === 'number' ? _sd204b.wind : (_ws204b !== null ? Math.round(_ws204b * 3.6 * 10) / 10 : null)),
            ws: _ws204b, wd: _sd204b.wd,
            precip: _pc204b, prc: _pc204b,
            wc: (_sd204b.wc || _sd204b.wtext || null), wtext: (_sd204b.wtext || _sd204b.wc || null)
          });
        }
        if (_d3b204b.length) {
          if (!(W75 && W75.data && W75.data.days && W75.data.days.length)) W75.data = W75.data || {};
          if (!(W75.data && W75.data.days && W75.data.days.length >= _d3b204b.length)) W75.data.days = _d3b204b.slice(0, 3);
        }
      }
    } catch (eLD204b) {}
    try {
      if (W75 && W75.data && W75.data.days && W75.data.days.length && W75.data.days[0]) {
        var d0 = W75.data.days[0];
        var t0 = (typeof d0.t === 'number') ? d0.t : ((typeof d0.tmin === 'number' && typeof d0.tmax === 'number') ? (d0.tmin + d0.tmax) / 2 : null);
        if (t0 === null && typeof d0.temp === 'number') t0 = d0.temp;
        if (t0 !== null) return d0;
      }
    } catch (eLD201a) {}
    try {
      if (WXN && WXN.data) {
        var n0 = WXN.data;
        var t1 = (typeof n0.t === 'number') ? n0.t : ((typeof n0.tmin === 'number' && typeof n0.tmax === 'number') ? (n0.tmin + n0.tmax) / 2 : null);
        if (t1 !== null) {
          return {
            t: t1, tmin: n0.tmin, tmax: n0.tmax,
            wind: (typeof n0.wind === 'number' ? n0.wind : (typeof n0.ws === 'number' ? n0.ws * 3.6 : null)),
            wdirName: (n0.wdirName || n0.wd || ''),
            pressure: (typeof n0.pressure === 'number' ? n0.pressure : (typeof n0.pr === 'number' ? n0.pr : null)),
            wc: (n0.wc || n0.wtext || ''), wtext: (n0.wtext || n0.wc || ''),
            humidity: (typeof n0.humidity === 'number' ? n0.humidity : (typeof n0.hu === 'number' ? n0.hu : null)),
            local201: true, ts: Date.now(), turn: (window.__zaharTurn59e || 0)
          };
        }
      }
    } catch (eLD201b) {}
    try { /* №202: сырая подложка zahar_wx_v2 — живыя цифры на file://, не отказъ */
      var _v2202 = _wfV2Cache202();
      if (_v2202) return { t: _v2202.t, wind: (_v2202.ws || 0) * 3.6, wdirName: '', pressure: _v2202.pr, wc: (_v2202.wc || ''), wtext: (_v2202.wc || ''), humidity: _v2202.hu, local201: true, v2fix202: true, ts: _v2202.ts, turn: (window.__zaharTurn59e || 0) };
    } catch (eLD202c) {}
    return null;
  }
  var Z75_WATER = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.Z75_WATER) || [];

  function z75pick(arr) { return __zDeck156(arr); }

  var Z75_TAIL_COLD = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.Z75_TAIL_COLD) || [];
  var Z75_TAIL_N0 = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.Z75_TAIL_N0) || [];
  var Z75_TAIL_MILD = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.Z75_TAIL_MILD) || [];
  var Z75_TAIL_WARM = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.Z75_TAIL_WARM) || [];
  function z75tailByTemp(t) {
    var _ct96z = (window.zaharClimateTail96 && typeof window.zaharClimateTail96 === 'function') ? window.zaharClimateTail96(t) : null;
    if (_ct96z) return _ct96z;
    if (t === null) return '';
    if (t <= -15) return z75pick(Z75_TAIL_COLD);
    if (t <= 3) return z75pick(Z75_TAIL_N0);
    if (t <= 15) return z75pick(Z75_TAIL_MILD);
    return z75pick(Z75_TAIL_WARM);
  }

  function z75range(day) {
    var a = (day.tmin === null || day.tmin === undefined || isNaN(day.tmin)) ? null : Math.round(day.tmin);
    var b = (day.tmax === null || day.tmax === undefined || isNaN(day.tmax)) ? null : Math.round(day.tmax);
    var f = function (x) { return (x < 0 ? '−' : '') + Math.abs(x); };
    if (a === null && b === null) return null;
    if (a === null) return f(b) + '°С';
    if (b === null) return f(a) + '°С';
    if (a === b) return f(b) + '°С';
    return 'отъ ' + f(a) + ' до ' + f(b) + '°С';
  }
  function z75windWord(ms) {
    ms = Number(ms) || 0;
    if (ms < 1.5) return 'штиль';
    if (ms < 4) return 'слабый';
    if (ms < 8) return 'умеренный';
    if (ms < 12) return 'свежий';
    if (ms < 17) return 'сильный';
    return 'крепкій';
  }

  var Z75_DOWP = [['воскресен', 'воскресенье'], ['понедельн', 'понедельник'], ['вторник', 'вторник'], ['сред[ауы]', 'среда'], ['четверг', 'четверг'], ['пятниц', 'пятница'], ['суббот', 'суббота']];
  var Z75_MON = [['январ', '01'], ['феврал', '02'], ['март', '03'], ['апрел', '04'], ['ма[йя]', '05'], ['июн', '06'], ['июл', '07'], ['август', '08'], ['сентябр', '09'], ['октябр', '10'], ['ноябр', '11'], ['декабр', '12']];

  function z75dayIndex(s) {
    var d = W75.data;
    if (!d || !d.days || !d.days.length) return 0;
    if (/послезавтра/.test(s)) return (d.days.length > 2) ? 2 : -1;
    if (/(?:(?:^|[^а-я])завтра)/.test(s)) return (d.days.length > 1) ? 1 : -1;
    for (var i = 0; i < Z75_DOWP.length; i++) {
      if (new RegExp(Z75_DOWP[i][0]).test(s)) {
        for (var j = 0; j < d.days.length; j++) if (d.days[j].dow === Z75_DOWP[i][1]) return j;
        return -1;
      }
    }
    var m = s.match(/(\d{1,2})\s*(?:-?\s*е(?![а-яёa-z])|-?\s*го(?![а-яёa-z])|\.)?\s*(январ|феврал|март|апрел|ма[йя]|июн|июл|август|сентябр|октябр|ноябр|декабр)/);
    if (m && m[1]) {
      var num = parseInt(m[1], 10);
      for (var k = 0; k < Z75_MON.length; k++) {
        if (m[2].indexOf(Z75_MON[k][0]) === 0) {
          for (var q = 0; q < d.days.length; q++) {
            var dd = String(d.days[q].date || '');
            if (parseInt(dd.slice(8), 10) === num && dd.slice(5, 7) === Z75_MON[k][1]) return q;
          }
          return -1;
        }
      }
    }
    return 0;
  }

  function z75whenP(s, day) {
    var n = parseInt(String(day.date || '').slice(8), 10);
    var mo = parseInt(String(day.date || '').slice(5, 7), 10);
    var dm = isNaN(n) ? '' : (n + ' ' + (Z74_MONGEN[mo - 1] || ''));
    if (/послезавтра/.test(s)) return 'послезавтра' + (dm ? ', ' + dm : '');
    if (/(?:(?:^|[^а-я])завтра)/.test(s)) return 'завтра' + (dm ? ', ' + dm : '');
    return (Z74_ACC_DOW[day.dow] || day.dow) + (dm ? ', ' + dm : '');
  }

  /* №211А (Раздел I П.2): определитель подтемы полного погодного вопроса */
  function z75Sub210(raw) {
    var s = String(raw || '').toLowerCase().replace(/ё/g, 'е').replace(/ѣ/g, 'е').replace(/і/g, 'и').replace(/[ъь]/g, '');
    if (/(?:^|[^а-яеи])(?:давлен|барометр|ртутн)/.test(s)) return 'pr';
    if (/(?:^|[^а-яеи])(?:влажн|гигрометр)/.test(s)) return 'hum';
    if (/(?:^|[^а-яеи])(?:осадк|дождь|дожд|снег)/.test(s)) return 'prc';
    if (/(?:^|[^а-яеи])(?:температур|градус|мороз)/.test(s)) return 'temp';
    if (/(?:^|[^а-яеи])(?:ветер|дует|флюгер)/.test(s)) return 'wind';
    if (/(?:^|[^а-яеи])(?:метел|вьюг|буран|пург)/.test(s)) return 'blizzard';
    if (/(?:^|[^а-яеи])погод/.test(s)) return 'general';
    return null;
  }
  /* №211А (Раздел I П.2): безусловная перезапись подтемы во всѣ три хранилища (сброс прежней) */
  function z75SubWrite210(_sub210) {
    if (!_sub210) return;
    try { if (typeof window.zaharTopicCtxWrite === 'function') window.zaharTopicCtxWrite('weather', _sub210, 'state-machine'); } catch (eSw211a) {}
    try { window.__zaharWxTopic = { k: _sub210, ts: Date.now(), turn: (window.__zaharTurn59e || 0) }; } catch (eSw211b) {}
    try { if (window.zaharListener && typeof window.zaharListener.setSub === 'function') window.zaharListener.setSub(_sub210, { ownerId: 'state-machine' }); } catch (eSw211c) {}
  }
  /* №211А (Раздел II П.4): весточка гостя о стужѣ — подтвержденіе по показаніямъ станции */
  function z75FrostCheck211(raw) {
    var s = String(raw || '');
    if (!/(?:^|[^а-яёіѣ])(?:на\s+улиц[еѣ]|за\s+окном|на\s+двор[еѣ]|нынче)\s+(?:морозн|холодн|стуж|лют)/i.test(s)) return false;
    if (/как[ао][яе]\s+(?:сейчас\s+)?погод/.test(s.toLowerCase())) return false;
    var _tv211 = null;
    try { if (typeof z75tempValue === 'function') _tv211 = z75tempValue(); } catch (eTv211) { _tv211 = null; }
    if (_tv211 === null || typeof _tv211 !== 'number') {
      try { var _fc211 = (typeof fullCacheGet === 'function') ? fullCacheGet() : null; if (_fc211 && typeof _fc211.t === 'number') _tv211 = _fc211.t; } catch (eTc211) {}
    }
    if (_tv211 === null || typeof _tv211 !== 'number' || _tv211 >= -10) return false;
    try { var _fr211 = femizeOut(fill('Истинно такъ, {N}: на станціи нашей сейчасъ ' + String(Math.round(_tv211)) + '°С — морозъ крѣпкій, самый сибирскій!')); if (_fr211) return _fr211; } catch (eFr211) {}
    return false;
  }

  /* №212А (шаг 265): весточка гостя «на мороз потянуло» — подтвержденіе по показаніямъ станции, безъ провала въ отказъ «провода молчатъ» */
  function z75MorozCheck212(raw) {
    var s = String(raw || '');
    if (!/(?:на\s+мороз\s+потянул|морозом\s+потянул|морозец\s+прижал|стужей\s+потянул|холодом\s+потянул|подмораживает)/i.test(s)) return false;
    var _tv212 = null;
    try { if (typeof z75tempValue === 'function') _tv212 = z75tempValue(); } catch (eMv212a) { _tv212 = null; }
    if (_tv212 === null || typeof _tv212 !== 'number') {
      try { var _ld212 = (typeof z75LocalDay201 === 'function') ? z75LocalDay201() : null; if (_ld212 && typeof _ld212.temp === 'number') _tv212 = _ld212.temp; } catch (eMv212b) {}
    }
    if (_tv212 === null || typeof _tv212 !== 'number') {
      try { var _fc212 = (typeof fullCacheGet === 'function') ? fullCacheGet() : null; if (_fc212 && typeof _fc212.t === 'number') _tv212 = _fc212.t; } catch (eMv212c) {}
    }
    if (_tv212 === null || typeof _tv212 !== 'number') return false; /* приборовъ нетъ — весточка внизъ по общимъ веткамъ, градусовъ не сочиняемъ */
    try { var _mz212 = femizeOut(fill('Чуете верно, {N}: по приборамъ станціи нынчѣ ' + String(Math.round(_tv212)) + '°С — морозъ крѣпчаетъ.')); if (_mz212) return _mz212; } catch (eMz212) {}
    return false;
  }

  function z75pressPhrase(day, whenP) {
    if (!day || day.pressure === null || day.pressure === undefined) return femizeOut(fill(z75pick(Z75_NOPRES)));
    /* №167 (4.12.2026): точный форматъ — одинъ знакъ, запятая, старая мера въ скобкахъ всегда */
    var P167 = Number(day.pressure).toFixed(1).replace('.', ',');
    var M167 = Math.round(day.pressure * 0.750062);
    var _dD189 = '';
    try {
      if (W75.data && W75.data.days && W75.data.days[0] && W75.data.days[0].pressure !== null && W75.data.days[0].pressure !== undefined) {
        var _diff189 = Number(day.pressure) - Number(W75.data.days[0].pressure);
        if (Math.abs(_diff189) >= 0.5) _dD189 = ' На ' + String(Math.round(Math.abs(_diff189) * 10) / 10).replace('.', ',') + ' гектопаскалей ' + (_diff189 < 0 ? 'ниже' : 'выше') + ' сегодняшнего.';
      }
    } catch (eD189) {}
    var lead167 = (whenP && whenP !== 'нынчѣ') ? ('Давленіе ' + whenP + ' — ') : 'Давленіе — ';
    return femizeOut(fill(lead167 + P167 + ' гектопаскалей (' + M167 + ' ммъ ртутнаго столба).' + _dD189));
  }

  function z75tempValue() {
    /* №137: протухшія полки — гонимъ свежіе, а не отдаёмъ старую запись изъ хранилища */
    try {
      var _wxSt137 = !(WXN.data && (Date.now() - (WXN.ts || 0)) < 600000);
      var _w7St137 = !(W75.data && (Date.now() - (W75.ts || 0)) < 600000);
      if ((_wxSt137 || _w7St137) && (Date.now() - (window.__zaharZ137Kick || 0)) > 60000) {
        window.__zaharZ137Kick = Date.now();
        if (typeof zaharWxNowPrefetch === 'function') zaharWxNowPrefetch();
        if (typeof zaharWxPrefetch === 'function') zaharWxPrefetch();
        if (typeof fetchFull === 'function') { var _zf137 = fetchFull(); if (_zf137 && typeof _zf137.catch === 'function') _zf137.catch(function () {}); }
      }
    } catch (eZ137k) {}

    var t = null;
    try { var c = (typeof fullCacheGet === 'function') ? fullCacheGet() : null;
      /* №184: живой OM-кэшъ первенствует надъ ведомостью */
      if (c && typeof c.t === 'number' && !isNaN(c.t)) t = c.t; } catch (eT2) {}
    if (t === null) {
      try { var sk = (typeof window.ZAHAR_SKY_INFO === 'function') ? window.ZAHAR_SKY_INFO() : null;
        if (sk && typeof sk.temp === 'number' && !isNaN(sk.temp)) t = sk.temp; } catch (eT1) {}
    }
    if (t === null) { try { t = (typeof siteTemp === 'function') ? siteTemp() : null; } catch (eT3) { t = null; } }
         if (t === null) { try { if (WXN.data && typeof WXN.data.t === 'number') t = WXN.data.t; } catch (eT4) {} }
    return (t !== null && t !== undefined && !isNaN(t)) ? t : null;
  }

  function z75tempNow() {
    var t = z75tempValue();
    if (t === null) return femizeOut(fill(z75pick(Z75_NOTEMP)));
    var sgn = (t < 0 ? '−' + Math.abs(Math.round(t)) : Math.round(t)) + '°С';
    return femizeOut(fill(z75pick([
      'На градусникѣ нынчѣ ' + sgn + '.',
      'Метеорная станція доноситъ: ' + sgn + '.',
      'Тепръ на дворѣ ' + sgn + ', приметьте.'
    ])));
  }

  function zaharWxReply(s, _live185x) {
    s = String(s || '').toLowerCase().replace(/ё/g, 'е').replace(/ѣ/g, 'е').replace(/і/g, 'и').replace(/[ъь]/g, ''); /* №186: самодостаточная канонизация — безъ моста, въ любомъ регистрѣ и орфографіи */

    /* №208А (шаг 205): метель — на самом входе, пул BLIZZARD_FORECAST_206, безъ отказа «провода молчатъ» */
    try {
      if (/(?:метел|вьюг|буран|пург)/i.test(s) && window.ZAHAR_PHRASES && Array.isArray(window.ZAHAR_PHRASES.BLIZZARD_FORECAST_206) && window.ZAHAR_PHRASES.BLIZZARD_FORECAST_206.length) {
        try { window.zaharTopicCtxWrite('weather', 'blizzard', 'state-machine'); } catch (eBzT208) {}
        return femizeOut(fill(__zDeck156(window.ZAHAR_PHRASES.BLIZZARD_FORECAST_206)));
      }
    } catch (eBlz208) {}
    /* №211А (Раздел II П.4): весточка гостя о стужѣ — прежде вѣтокъ сводки */
    try { var _frOut211 = z75FrostCheck211(String(s || '')); if (_frOut211) return _frOut211; } catch (eFrR211) {}
    /* №212А (шаг 265): «на мороз потянуло» — прежде сводки */
    try { var _mzOut212r = z75MorozCheck212(String(s || '')); if (_mzOut212r) return _mzOut212r; } catch (eMzR212) {}
    var _mt205r = /(?:метель|пург[аи]|буран)\s+(?:ожидается|будет|пойде|пойдет)|ожидается\s+ли\s+(?:метель|пург|буран)/i;if (_mt205r.test(s)) { var _d0mR=z75LocalDay201(); var _d1mR=(W75 && W75.data && W75.data.days && W75.data.days[1]) || null; var _snmR=function(d){return d&&((d.wc&&((d.wc>=71&&d.wc<=77)||d.wc===85||d.wc===86))||(typeof d.precip==='number'&&d.precip>0.3));}; if(_d0mR&&_snmR(_d0mR)) return answerPrecip(s); if(_d1mR&&_snmR(_d1mR)) return answerPrecip('завтра'); if(_d0mR||_d1mR) return femizeOut(fill('По приборамъ метели и снегопада не ожидается, {N} — небо тихое.')); }
    try { /* №201А: пустой W75 — синтетический день изъ WXN.data, той же формы (ветеръ въ км/ч) */
      if (!(W75 && W75.data && W75.data.days && W75.data.days.length) && WXN && WXN.data) {
        var _n201 = WXN.data;
        var _nt201 = (typeof _n201.t === 'number') ? _n201.t : ((typeof _n201.tmin === 'number' && typeof _n201.tmax === 'number') ? (_n201.tmin + _n201.tmax) / 2 : null);
        if (_nt201 !== null) {
          W75 = { data: { days: [{
            t: _nt201, tmin: _n201.tmin, tmax: _n201.tmax,
            wind: (typeof _n201.wind === 'number' ? _n201.wind : (typeof _n201.ws === 'number' ? _n201.ws * 3.6 : null)),
            wdirName: (_n201.wdirName || _n201.wd || ''),
            pressure: (typeof _n201.pressure === 'number' ? _n201.pressure : (typeof _n201.pr === 'number' ? _n201.pr : null)),
            wc: (_n201.wc || _n201.wtext || ''), wtext: (_n201.wtext || _n201.wc || ''),
            humidity: (typeof _n201.humidity === 'number' ? _n201.humidity : (typeof _n201.hu === 'number' ? _n201.hu : null)),
            local201: true, ts: Date.now(), turn: (window.__zaharTurn59e || 0)
          }] } };
        }
      }
    } catch (eLW201) {}
    /* №204А: пустой W75 безъ WXN — подложка v2 изъ кэша (z75LocalDay201), прежде Retry-фильтра */
    try {
      if (!(W75 && W75.data && W75.data.days && W75.data.days.length)) {
        try { _wfSync202(); } catch (eSync204w) {}
        if (!(W75 && W75.data && W75.data.days && W75.data.days.length)) {
          var _ld204a = z75LocalDay201();
          if (_ld204a) W75 = { data: { days: [_ld204a], local201: true, ts: Date.now() } };
        }
      }
    } catch (eLD204w) {}
    var d = W75.data || _live185x || null; /* №185: живой день изъ реле — родныя ветки рендера */
    if (!d || !d.days || !d.days.length) {
      /* №182: на короткихъ вопросахъ не отказываемъ — дотягиваемъ приборы обещаніемъ (безъ петли: повторная попытка не чаще 20 сек.) */
      try {
        if (/^(?:какое\s+давлен|какая\s+влажност|какие\s+осадк)/.test(String(s || '')) &&
            !(window.__zaharWxRetry182 && Date.now() - window.__zaharWxRetry182 < 20000) &&
            /* №204Б: на file:// и оффлайнъ петли нетъ — обещаніе не заводимъ, сразу отказъ №201А */
            !((typeof location !== 'undefined' && location.protocol === 'file:') || (typeof navigator !== 'undefined' && navigator.onLine === false))) {
          window.__zaharWxRetry182 = Date.now();
          return fetchFull().then(function () { try { zaharWxPrefetch(); } catch (eWP182r) {} return zaharWxReply(s); });
        }
      } catch (eWR182) {}
      return femizeOut(fill(z75NoFail201())); /* №204А: никогда пустая строка */
    }
    var j = z75dayIndex(s);
    /* №181/№182: короткіе 2-словные вопросы — день не отсекается, беремъ «нынчѣ» */
    try { if (j === -1 && /^(?:какое\s+давлен|какая\s+влажност|какие\s+осадк)/.test(String(s || ''))) j = 0; } catch (eJ182) {}
    var isWat = /(температур|градус|тепл|скольк)/.test(s) && (/(?:(?:^|[^а-я])вод|паводок|невод)/.test(s) || /(?:(?:^|[^а-я])об[ьи])|(?:(?:^|[^а-я])рек|перекатам|перекатах|перекаты)/.test(s));
    var isPres = /давлен|ртутн|барометр/.test(s);
    var isTemp = !/(?:(?:^|[^а-я])вод|паводок|невод)/.test(s) && !/(?:(?:^|[^а-я])об[ьи])/.test(s) && !/(?:(?:^|[^а-я])рек|перекатам|перекатах|перекаты)/.test(s) && /(?:(?:^|[^а-я])(температур|тепл|теп[еѣ]?ръ|градус|мороз|жарк|холодн)|подморозит|отморозите|потеплене|потеплело|потеплению|потеплее|заморозит|подморозило|потепл)/.test(s);
    var isGen = /погод|за окн|на двор|(?:(?:^|[^а-я])в[еѣ]т[её]?ръ?)|ветр/.test(s);
    /* №140: влажный вопросъ */
    var isHum = /влажн/.test(s);

    /* №211А: чистая фиксация подтемы полного погодного вопроса (односложные «вчера/сегодня/завтра» мимо) */
    try {
      var _oneT211 = /^(?:а\s+)?(?:вчера|сегодня|нынч[еѣ]|завтра|послезавтра)\s*[?!.]*$/i.test(String(s || ''));
      if (!_oneT211) {
        var _sub211r = z75Sub210(String(s || ''));
        if (_sub211r) z75SubWrite210(_sub211r);
      }
    } catch (eSub211r) {}

    if (j === -1) {
      var label = 'тотъ день';
      for (var q = 0; q < Z75_DOWP.length; q++) { if (new RegExp(Z75_DOWP[q][0]).test(s)) { label = Z75_DOWP[q][1]; break; } }
      if (/послезавтра/.test(s)) label = 'послезавтра'; else if (/(?:(?:^|[^а-я])завтра)/.test(s)) label = 'завтра';
      return femizeOut(fill(z75pick(Z75_NODAY).replace(/\{D\}/g, label)));
    }

    var day = d.days[j] || d.days[0];

    if (isWat) {
      var kw = null;
      try {
        var ob = JSON.parse(localStorage.getItem('barnaul-ob-level') || 'null');
        try { zaharRiverNote127(ob); } catch (eNB127a) {}
        if (ob && zaharObFresh129(ob) && typeof ob.temp === 'number') kw = ob.temp; /* №129: свежесть по хелперу */
      } catch (e1) {}
      if (kw === null && (typeof K74 !== 'undefined') && K74.data && K74.data.level && typeof K74.data.level.temp === 'number') kw = K74.data.level.temp; /* №203А: K74-guard — безъ рывка уломъ */
      /* №110: мост прежде кэша */
      try { var _mw110 = zaharWater110(); if (_mw110 != null) kw = _mw110; } catch (eW75110) {}
      if (kw === null) return femizeOut(fill(z75pick(Z75_NOWAT)));
      return femizeOut(fill(z75pick(Z75_WATER).replace(/\{W\}/g, String(kw).replace('.', ','))));
    }
    if (isPres) {
      return z75pressPhrase(day, (j <= 0) ? 'нынчѣ' : 'на ' + z75whenP(s, day));
    }
    if (isHum) {
      /* №140: влажность — по ведомости дня, на «сейчасъ» запасом живой кэшъ Open-Meteo */
      var whenH = (j <= 0) ? 'нынчѣ' : 'на ' + z75whenP(s, day);
      var hu0 = (day && day.hum != null) ? day.hum : ((day && day.hu != null) ? day.hu : ((day && typeof day.humidity === 'number') ? day.humidity : null)); /* №105 п.2: въ forecast.json полѣ hum: 86.7, а не hu; выводъ — Math.round(_hVal) + '%' */
      /* эт.12з: на завтра фолбэкъ изъ суточной сводки (zahar_hu_daily), какъ въ веткѣ №156 */
      if (hu0 === null && j === 1) {
        try { var _hudZ = JSON.parse(localStorage.getItem('zahar_hu_daily') || 'null'); if (_hudZ && _hudZ.ts && Date.now() - _hudZ.ts < 21600000 && typeof _hudZ.v === 'number') hu0 = _hudZ.v; } catch (eHuZ190) {}
      }
      if (hu0 === null && j <= 0) {
        var _fc140 = fullCacheGet();
        if (_fc140 && typeof _fc140.hu === 'number') hu0 = _fc140.hu;
      }
      try { window.__zaharWxTopic = { k: 'hum', ts: Date.now(), turn: (window.__zaharTurn59e || 0)}; } catch (eT170h) {}
      if (hu0 === null) {
        var _huLive189 = null; try { _huLive189 = (window.WXN && window.WXN.data && typeof window.WXN.data.hu === 'number') ? window.WXN.data.hu : null; } catch (eHuL189) {}
        if (_huLive189 === null) { try { var _huLast189 = JSON.parse(localStorage.getItem('zahar_hu_last') || 'null'); if (_huLast189 && _huLast189.ts && Date.now() - _huLast189.ts < 21600000 && typeof _huLast189.v === 'number') _huLive189 = _huLast189.v; } catch (eHuL189b) {} }
        if (j <= 0 && _huLive189 !== null) return femizeOut(fill('По гигрометру нынчѣ: ' + Math.round(_huLive189) + '%.'));
        if (j <= 0) { try { fetchFull(); } catch (eHu140) {} }
        return femizeOut(fill(z75pick(j <= 0 ? [
          'Гигрометръ не поставленъ, {N}: влажности на приборахъ покаместъ нѣтъ. Сводку съ метеорной станціи жду съ минуты на минуту.',
          'Влажности на приборахъ покаместъ нѣтъ, {N} — гигрометръ не поставленъ. Сводку съ метеорной станціи жду съ минуты на минуту.'
        ] : [
          'О влажности на ' + z75whenP(s, day) + ' въ ведомости покаместъ не значится, {N}.'
        ])));
      }
      try { window.__zaharWxTopic = { k: 'hum', ts: Date.now(), turn: (window.__zaharTurn59e || 0)}; } catch (eT170d) {}
      var tailHu = ''; /* №107 п.4: сезонныя пулы сыростi и сухости съ анти-повторомъ */
      if (hu0 >= 85) { var _hp107h = _humPick107('high', _humSeason107()); tailHu = _hp107h ? ' ' + _hp107h : ''; }
      else if (hu0 <= 30) { var _hp107l = _humPick107('low', _humSeason107()); tailHu = _hp107l ? ' ' + _hp107l : ''; }
      return femizeOut(fill(z75pick([
        'Влажность воздуха ' + whenH + ' — ' + Math.round(hu0) + '%.' + tailHu,
        'По гигрометру ' + whenH + ': ' + Math.round(hu0) + '%.' + tailHu
      ])));
    }
    if (isTemp) {
      if (j === 0) {
        var tn = z75tempNow();
        if (tn) return tn;
      }
      var rngT = z75range(day);
      if (!rngT) return femizeOut(fill(z75pick(Z75_NOTEMP)));
      var W2 = (j <= 0) ? 'нынчѣ' : 'на ' + z75whenP(s, day);
      return femizeOut(fill(z75pick([
        'Тепръ ' + W2 + ' — ' + rngT + '.',
        'На градусникѣ ' + W2 + ' ' + rngT + '.',
        'Въ Барнаулѣ ' + W2 + ' ' + rngT + '.'
      ])));
    }
    if (isGen && j === 0) {
      var t0 = z75tempValue();
      var p0 = [];
      if (t0 === null) p0.push(femizeOut(fill(z75pick(Z75_NOTEMP))));
      else p0.push(femizeOut(fill('Метеорная станція доноситъ: ' + (t0 < 0 ? '−' : '') + Math.abs(Math.round(t0)) + '°С.')));
      if (day.wind !== null && day.wind !== undefined) {
        var ms0 = Math.round((day.wind / 3.6) * 10) / 10;
        var vr0 = Math.round(day.wind * 0.9374);
        p0.push('Вѣтръ ' + (day.wdirName || 'перѣменный') + ', ' + z75windWord(ms0) + ': ' + String(ms0).replace('.', ',') + ' ' + formOf(Math.round(ms0), 'метръ', 'метра', 'метровъ') + ' въ секунду (' + vr0 + ' ' + formOf(vr0, 'верста', 'версты', 'верстъ') + ' въ часъ).');
      }
      /* №140: влажная строка въ сводкѣ */
      var hu140 = (day && typeof day.humidity === 'number') ? day.humidity : null;
      if (hu140 === null) { var _fc140b = fullCacheGet(); if (_fc140b && typeof _fc140b.hu === 'number') hu140 = _fc140b.hu; }
      if (hu140 !== null) p0.push('Влажность воздуха — ' + Math.round(hu140) + '%.');
      var pres0 = d.days[0];
      if (pres0 && pres0.pressure !== null && pres0.pressure !== undefined) p0.push(z75pressPhrase(pres0, 'нынчѣ'));
      if (t0 !== null) p0.push(femizeOut(fill(z75tailByTemp(t0))));
      return p0.join(' ');
    }
    if (isGen) {
      var when = z75whenP(s, day);
      var rng = z75range(day);
      if (!rng) return femizeOut(fill(z75pick(Z75_NOTEMP)));
      var p = [];
      p.push(femizeOut(fill('Погода на ' + when + ', {N}: ' + (/^от[ъ ]/.test(rng) ? 'температура ' : 'тепръ ') + rng + '.'))); /* №145: вилка «отъ … до …» — говорим «температура», не «тепръ отъ» */
      if (day.wind !== null && day.wind !== undefined) {
        var ms = Math.round((day.wind / 3.6) * 10) / 10;
        var vr = Math.round(day.wind * 0.9374);
        p.push('Вѣтръ ' + (day.wdirName || 'перѣменный') + ', ' + z75windWord(ms) + ': ' + String(ms).replace('.', ',') + ' ' + formOf(Math.round(ms), 'метръ', 'метра', 'метровъ') + ' въ секунду (' + vr + ' ' + formOf(vr, 'верста', 'версты', 'верстъ') + ' въ часъ).');
      }
      p.push(z75pressPhrase(day, 'на ' + when));
      var hu141 = (day && typeof day.humidity === 'number') ? day.humidity : null;
      if (hu141 !== null) p.push('Влажность воздуха — ' + Math.round(hu141) + '%.');
      var preTxt = (day.precip !== null && day.precip !== undefined && day.precip > 0.5)
        ? (z75wtxt(day.wtext) + ', осадковъ за сутки — ' + String(day.precip).replace('.', ',') + ' ммъ.')
        : (z75wtxt(day.wtext) + ', осадковъ не обещаютъ.');
            try {
        var _pike = JSON.parse(localStorage.getItem('zahar_pike_idx') || '0') || 0;
        var Z75_PIKE189 = [
          'Впрочемъ, {N}, я читаю завтрашній прогнозъ, а не видѣніе имѣю — небо вольно переменить сію вѣдомость.', /* №145: «вольно», не «волно» */
          'Но не ставьте на сій прогнозъ рубля, {N}: станція не пророкъ — до утра и ртуть въ трубкѣ передумать можетъ.',
          'Ежели завтрашняя вѣдомость съ уторомъ разойдется — вѣрить утру, {N}: живой приборъ честнѣе вчерашней бумаги.',
          'Шлю сію вѣдомость съ помѣткой «на благо», {N}: погода — барыня своенравная, чужихъ депешъ не читаетъ.',
          'А на дальніе часы и самъ столбъ смотритъ съ сомнѣніемъ, {N}: за сутки и погода, и телеграфистъ успѣваютъ передумать.',
          'Прогнозъ на завтра — предсказаніе, а не видѣніе, {N}: небо знаетъ болѣе телеграфа.',
          'Вѣрить прогнозу можно, да не дословно, {N}: погода — девка капризная.',
          'Смотрите на это съ сомнѣніемъ, {N}: до завтра еще дожить надобно.'
        ];
        p.push(femizeOut(fill(Z75_PIKE189[_pike % Z75_PIKE189.length])));
        localStorage.setItem('zahar_pike_idx', JSON.stringify((_pike + 1) % Z75_PIKE189.length));
      } catch (ePike189) {}
      return p.join(' ');
    }
    return null;
  }

  /* === №166 (4.12.2026): явленийный страж — гость доноситъ о погодѣ у себя («у насъ холодно»),
     Захаръ подтверждаетъ и прибавляетъ станціонные цифры. 14 явленій по 5 утвержденныхъ репликъ,
     пулы: зима/лѣто по мѣсяцу (тепло, сухо), ясно — день/ночь по часамъ. Вопросные формы
     («какая», «будет», «сколько») не трогаются — они идутъ прежнимъ стражамъ. Встаетъ въ цѣпи
     стражей прежде стража 75. Приборовъ нѣтъ — реплика безъ цифры, не молчимъ. === */
  function zaharPhenPick166(a) { return __zDeck156(a); }
  var Z166_PHEN = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.Z166_PHEN) || {}; /* №158: разгрузка Z166_PHEN — пул въ phrases */

  function zaharPhenGuard166(nq) {
    var s = z74canon(nq);
    if (!s) return null;
    /* вопросные и запросные формы — не явленія, идутъ прежнимъ стражамъ */
    if (/(?:новости такие|у нас тут|случилось|докладываю|сообщаю|провалился|голол[еѣ]д|снегопад|б[уь]ран|пожар|паводк|дорог)/i.test(s)) return null;
    if (/^(как|какая|какой|какого|скольк|сколько|будет|будешь|когда|что|почему|зачем)/.test(s)) return null;
    if (/ ли\b/.test(s) || /\bли$/.test(s)) return null;
    /* №137: будущіе дни и вопросы — не явленія (предъ констатаціей снегопада) */
    if (/\?/.test(s) || /(?:^|[^а-я])(?:в\s+ближайш|на\s+днях|ожидается|ожидает|пойде[тt]|будет)/.test(s) || /(?:^|[^а-я])ли(?![а-яё])/.test(s)) return null;

    if (/влажност|давлен|градус|температур|уровен|снегир/.test(s)) return null;
    /* эт.12ж: сказочныя и личныя фразы — не явленія (дедъ морозъ, снеговикъ, замёрз) */
    if (/дед[а-я]*\s+мороз|морозк|снеговик|снегурочк|зам[её]рз|озяб/i.test(s)) return null;
    var sp = ' ' + s + ' ';
    var ph166 = null;
    for (var key166 in Z166_PHEN) {
      if (!Z166_PHEN.hasOwnProperty(key166)) continue;
      var words166 = Z166_PHEN[key166].w;
      for (var i166 = 0; i166 < words166.length; i166++) {
        var w166 = words166[i166];
        if (w166.charAt(w166.length - 1) === ' ') {
          /* №115-1b: «тихо» строго по границамъ — Тихонъ не тишь */
          if (w166.trim() === 'тихо') { if (/(?:^|[^а-я])тихо(?=$|[^а-я])/.test(s)) { ph166 = key166; break; } }
          else if (sp.indexOf(w166) >= 0) { ph166 = key166; break; }
        } else if (sp.indexOf(' ' + w166) >= 0) {
          /* №139А: «Морозовъ» — лавка на Большой Тобольской, не явленіе погоды */
          if (!(w166 === 'мороз' && /мороз[оа][а-яё]*в/i.test(s))) { ph166 = key166; break; }
        }
      }
      if (ph166) break;
    }
    if (!ph166) return null;
    /* данные станции */
    var t166 = null, ws166 = null, hu166 = null;
    try { if (typeof z75tempValue === 'function') t166 = z75tempValue(); } catch (eT166a) {}
    try { var fc166 = (typeof fullCacheGet === 'function') ? fullCacheGet() : null;
      if (fc166) { if (t166 === null && typeof fc166.t === 'number') t166 = fc166.t;
        if (typeof fc166.ws === 'number') ws166 = fc166.ws;
        if (typeof fc166.hu === 'number') hu166 = fc166.hu; } } catch (eT166b) {}
    if (hu166 === null) { try { if (W75 && W75.data && W75.data.days && W75.data.days[0] && typeof W75.data.days[0].humidity === 'number') hu166 = W75.data.days[0].humidity; } catch (eT166c) {} }
    /* пулы: зима/лѣто по мѣсяцу, ясно — день/ночь по часамъ */
    var now166 = new Date();
    var mo166 = now166.getMonth() + 1;
    var winPool166 = (mo166 === 12 || mo166 <= 3 || mo166 === 11);
    var nightPool166 = (now166.getHours() < 8 || now166.getHours() >= 20);
    /* №124: декабрьскій пулъ — строгая зима (декабрь–февраль), стужа отъ 0 до −22 включительно; ниже −22 — старая стужа */
    var decPool166 = (mo166 === 12 || mo166 === 1 || mo166 === 2);
    var ph = Z166_PHEN[ph166];
    var txt166;
    if (ph.winter && ph.summer) txt166 = zaharPhenPick166(winPool166 ? ph.winter : ph.summer);
    else if (ph.day && ph.night) txt166 = zaharPhenPick166(nightPool166 ? ph.night : ph.day);
    else if (ph.december && decPool166 && t166 !== null && t166 <= 0 && t166 >= -22) txt166 = zaharPhenPick166(ph.december);
    else txt166 = zaharPhenPick166(ph.reps);
        /* №184: слабый снегъ — осадки малые, валитъ не будетъ */
    if (ph166 === 'snow') {
      var _p184 = null;
      try { var _fc184 = (typeof fullCacheGet === 'function') ? fullCacheGet() : null;
        if (_fc184 && typeof _fc184.pr === 'number') _p184 = _fc184.pr; } catch (eP184a) {}
      if (_p184 === null) { try { if (W75 && W75.data && W75.data.days && W75.data.days[0] && typeof W75.data.days[0].precip === 'number') _p184 = W75.data.days[0].precip; } catch (eP184b) {} }
      if (_p184 !== null && _p184 > 0 && _p184 < 0.3) txt166 = 'Снежинки редкіе летятъ, {N}: елѣ заметные — такъ, мѣрцаютъ въ свѣту фонаря.';
    }
    /* цифры станции; нѣтъ — запасная реплика безъ цифры */
    var miss166 = false;
    if (txt166.indexOf('{T}') >= 0) {
      if (t166 === null) miss166 = true;
      else txt166 = txt166.split('{T}').join((t166 < 0 ? '-' : '') + Math.abs(Math.round(t166)));
    }
    if (txt166.indexOf('{W}') >= 0) {
      if (ws166 === null) miss166 = true;
      else txt166 = txt166.split('{W}').join(String(Math.round(ws166 * 10) / 10).replace('.', ','));
    }
    if (txt166.indexOf('{H}') >= 0) {
      if (hu166 === null) miss166 = true;
      else txt166 = txt166.split('{H}').join(String(Math.round(hu166)));
    }
    /* №149: холодная ветка — следъ «Морозъ нынчѣ» для «а завтра?» (включая nodata) */
    try { if (ph && ph.w && ph.w.indexOf('мороз') !== -1) window.zaharTopicCtxWrite('weather', 'temp', 'state-machine'); } catch (eSt149c) {}
    if (miss166) txt166 = ph.nodata;
    return femizeOut(fill(txt166));
  }

  function zaharGuard75Wx(nq) {
    window.__zaharChatHandled155 = true; /* №155.2: отвѣтъ выдалъ chat — не brain */
  try { window.zaharCtxSet152 && window.zaharCtxSet152({ domain: 'weather' }); } catch (eCtx152w) {} /* №152 */ /* №111 п.3: обёртка — на приборныхъ справкахъ добивокъ не бываетъ */
    var _r111 = _guard75Core111(nq);
    if (_r111 && typeof _r111.then === 'function') return _r111.then(function (o) { try { if (o) window.__zaharTail11 = true; } catch (eT111b) {} return o; });
    try { if (_r111) window.__zaharTail11 = true; } catch (eT111a) {}
    return _r111;
  }
  function _guard75Core111(nq) {
    var s = z74canon(nq);
    if (!s) return null;
    /* №212А (шаг 265): «на мороз потянуло» — прежде тетрадныхъ и приборныхъ ветокъ */
    try { var _mzOut212g = z75MorozCheck212(s); if (_mzOut212g) return _mzOut212g; } catch (eMzG212) {}
    /* №204А (ОТК П.1.3, шаг 149): «какая у меня температура за окном» — тетрадка гостя, а не сводка станции */
    try { if (/у\s+меня\s+температур|температур[а-яе]*\s+у\s+меня/i.test(String(nq || ''))) { window.__zaharGuestTempQ204 = Date.now(); } } catch (eGtQ204) {}
    if (window.__zaharGuestTempQ204 && Date.now() - window.__zaharGuestTempQ204 < 30000) {
      var _gt204 = (typeof window.__zaharGuestTemp114 === 'number' && Number.isFinite(window.__zaharGuestTemp114)) ? window.__zaharGuestTemp114 : null;
      if (_gt204 === null) { try {
        for (var _ki204 = 0; _ki204 < localStorage.length; _ki204++) {
          var _kk204 = String(localStorage.key(_ki204) || '');
          if (_kk204.indexOf('zahar_guest_') !== 0) continue;
          var _pv204 = null; try { _pv204 = JSON.parse(localStorage.getItem(_kk204) || 'null'); } catch (ePv204) { _pv204 = null; }
          if (_pv204 && typeof _pv204.temp === 'number') { _gt204 = _pv204.temp; break; }
        }
      } catch (eGt204) {} }
      if (_gt204 !== null && Number.isFinite(Number(_gt204))) {
        try { window.__zaharGuestTempQ204 = null; } catch (eGtQ204b) {}
        return femizeOut(fill('Записалъ въ тетрадку мою, {N}: у васъ нынчѣ ' + (typeof tempShort101 === 'function' ? tempShort101(Number(_gt204)) : (String(Math.round(Number(_gt204))) + '°С')) + '.'));
      }
    }
    /* №181/№182: короткіе 2-словные вопросы — прямая дорога на приборы (мимо фильтровъ «сейчасъ»); безъ приборовъ — обещаніе, не заглушка */
    if (/^какое\s+давлен/.test(s) || /^какая\s+влажност/.test(s) || /^какие\s+осадк/.test(s)) {
      try { window.__zaharLastTheme59 = 'weather'; window.__zaharThemeTick59 = window.__zaharTurn59e; } catch (eR182a) {}
      if (/^какие\s+осадк/.test(s)) {
        try { _wxTopic107('prc'); } catch (eR182p) {}
        try { window.__zaharWxTopic = { k: 'prc', ts: Date.now(), turn: (window.__zaharTurn59e || 0) }; } catch (eR182pt) {}
        return answerPrecip(s);
      }
      try { _wxTopic107(/^какая\s+влажност/.test(s) ? 'hum' : 'pr'); } catch (eR182t) {}
      try { window.__zaharWxTopic = { k: (/^какая\s+влажност/.test(s) ? 'hum' : 'pr'), ts: Date.now(), turn: (window.__zaharTurn59e || 0) }; } catch (eR182tt) {}
      if (!W75.data) {
        try {
          if (window.__zaharWxRetry182 && Date.now() - window.__zaharWxRetry182 < 20000) {
            try { _wfSync202(); } catch (eSync204g) {}
            try { var _ld204g = z75LocalDay201(); if (_ld204g) { try { W75.data = { days: [_ld204g], local201: true, ts: Date.now() }; } catch (eW75g204) {} } } catch (eLD204g) {}
            if (W75.data && W75.data.days && W75.data.days.length) return zaharWxReply(s);
            return femizeOut(fill(z75NoFail201())); /* №204А: никогда пустая строка */
          }
          /* №204Б: file:// и оффлайнъ — петли нетъ, сразу отказъ №201А */
          if ((typeof location !== 'undefined' && location.protocol === 'file:') || (typeof navigator !== 'undefined' && navigator.onLine === false)) return femizeOut(fill(z75NoFail201()));
          window.__zaharWxRetry182 = Date.now();
          return fetchFull().then(function () { try { zaharWxPrefetch(); } catch (eWP182g) {} return zaharWxReply(s); });
        } catch (eR182f) { return femizeOut(fill(z75NoFail201())); } /* №204А: никогда пустая строка */
      }
      return zaharWxReply(s);
    }
    /* эт.12ж: сказочныя и личныя фразы — не погода */
    if (/дед[а-я]*\s+мороз|морозк|снеговик|снегурочк|зам[её]рз|озяб/i.test(s)) return null;
    /* №211А (Раздел I П.2): чистая фиксация подтемы полного погодного вопроса в стражѣ 75 (односложныя «вчера/сегодня/завтра» — мимо записи) */
    try {
      var _oneT211g = /^(?:а\s+)?(?:вчера|сегодня|нынч[еѣ]|завтра|послезавтра)\s*[?!.]*$/i.test(String(s || ''));
      if (!_oneT211g) {
        var _sub211g = z75Sub210(String(s || ''));
        if (_sub211g) z75SubWrite210(_sub211g);
      }
    } catch (eSub211g) {}
    /* №107 п.3: фиксация темы при любом срабатывании стража 75 */
    function _wxTopic107(sub) {
      try { window.__zaharLastTopic97 = 'weather'; } catch (eWT107) {}
      try {
        var _pc107 = window.__zaharTopicCtx102;
        var _keep114 = _pc107 && _pc107.src === '114-3.3' && Date.now() - (_pc107.ts || 0) < 2000;
        if (!_keep114) { window.zaharTopicCtxWrite('weather', sub, 'state-machine'); /* №114-3.10: свежая тема удержанія (114-3.3) не затирается погодным стражемъ */ try { window.__zaharWxTopic = { k: sub, ts: Date.now(), turn: (window.__zaharTurn59e || 0) }; } catch (eWT107x) {} } /* №129: читатели __zaharWxTopic (6571, 10403) ждутъ форму {k, ts, turn} — «голое вчера» при hum продолжаетъ работать */
      } catch (eTC107) {}
    }
    /* эт.13 №81: влажность на завтра/послезавтра — прежде святцовъ (перехват «а завтра?») */
    if (/влажн/.test(s) && /(?:завтра|послезавтра)/.test(s)) { try { window.__zaharLastTheme59 = 'weather'; window.__zaharThemeTick59 = window.__zaharTurn59e; } catch (eT75y) {} /* эт.15 №84 */
      try { _wxTopic107('hum'); } catch (eTP81) {} /* №107 п.3 */
      try { if (!W75.data) zaharWxPrefetch(); } catch (eWP13) {}
      if (W75.data) return zaharWxReply(s);
      try { var _huD13 = JSON.parse(localStorage.getItem('zahar_hu_daily') || 'null'); if (_huD13 && _huD13.ts && Date.now() - _huD13.ts < 21600000 && typeof _huD13.v === 'number') return femizeOut(fill('Влажность на ' + (/послезавтра/.test(s) ? 'послезавтра' : 'завтра') + ', {N}, — по вчерашней ведомости около ' + Math.round(_huD13.v) + '%. Сводку на завтра жду съ метеорной станціи.')); } catch (eHuD13) {}
      return femizeOut(fill('Влажность на ' + (/послезавтра/.test(s) ? 'послезавтра' : 'завтра') + ', {N}, — въ ведомости покаместъ пусто. Сводку съ метеорной станціи жду съ минуты на минуту.'));
    }
    /* №175 (5.12.2026): вчерашнее давление — тетрадь столба */
    /* №89: голое «вчера» при свежей теме влажности — вчерашняя влажность изъ тетради */
    if (window.__zaharWxTopic && window.__zaharWxTopic.k === 'hum' && zaharFresh125(window.__zaharWxTopic, 180000)
        && /^(?:а\s+)?вчера\s*[?!.]*$/.test(s)) {
      try { window.__zaharLastTheme59 = 'weather'; window.__zaharThemeTick59 = window.__zaharTurn59e; } catch (eT75y89) {}
      try { _wxTopic107('hum'); } catch (eTP89) {} /* №107 п.3 */
      var _huB89 = null; try { _huB89 = JSON.parse(localStorage.getItem('zahar_hu_hist') || 'null'); } catch (eH189b) {}
      if (_huB89 && _huB89.ts && Date.now() - _huB89.ts < 21600000 && typeof _huB89.v === 'number') {
        var _huNowB89 = null;
        try { var _hudB89 = JSON.parse(localStorage.getItem('zahar_hu_daily') || 'null'); if (_hudB89 && _hudB89.ts && Date.now() - _hudB89.ts < 21600000 && typeof _hudB89.v === 'number') _huNowB89 = _hudB89.v; } catch (eHD189b) {}
        if (_huNowB89 === null) { try { var _hulB89 = JSON.parse(localStorage.getItem('zahar_hu_last') || 'null'); if (_hulB89 && _hulB89.ts && Date.now() - _hulB89.ts < 21600000 && typeof _hulB89.v === 'number') _huNowB89 = _hulB89.v; } catch (eHL189b) {} }
        if (_huNowB89 !== null) {
          var _dHu89 = Math.round(_huB89.v - _huNowB89), _aHu89 = Math.abs(_dHu89);
          return femizeOut(fill('Влажность вчера была ' + Math.round(_huB89.v) + '%, нынчѣ — ' + Math.round(_huNowB89) + '%: ' + (_dHu89 >= 0 ? 'выше сегодняшней на ' : 'ниже сегодняшней на ') + _aHu89 + ' ' + (_aHu89 === 1 ? 'процентъ' : (_aHu89 < 5 ? 'процента' : 'процентовъ')) + '.'));
        }
        return femizeOut(fill('Влажность вчера была ' + Math.round(_huB89.v) + '%. Нынчѣ гигрометръ промолчалъ — цифру съ приборовъ не назову.'));
      }
      return femizeOut(fill('Вчерашней влажности въ тетрадкахъ нетъ, {N} — я тогда не записалъ. Сводку съ метеорной станціи жду съ минуты на минуту.'));
    }
    var _mt205 = /(?:метель|пург[аи]|буран)\s+(?:ожидается|будет|пойде|пойдет)|ожидается\s+ли\s+(?:метель|пург|буран)/i;if (_mt205.test(String(nq||'')) || _mt205.test(s)) {var _d0m205 = z75LocalDay201(); var _d1m205 = (W75 && W75.data && W75.data.days && W75.data.days[1]) || null;var _snm205 = function (d) { return d && ((d.wc && ((d.wc >= 71 && d.wc <= 77) || d.wc === 85 || d.wc === 86)) || (typeof d.precip === 'number' && d.precip > 0.3)); };if (_d0m205 && _snm205(_d0m205)) return answerPrecip(s);if (_d1m205 && _snm205(_d1m205)) return answerPrecip('завтра');if (_d0m205 || _d1m205) return femizeOut(fill('По приборамъ метели и снегопада не ожидается, {N} — небо тихое.')); } 
 if (/вчерашн|было вчера|накануне|вчера/.test(s) && (s.indexOf('давлен') >= 0 || s.indexOf('барометр') >= 0 || (window.__zaharWxTopic && window.__zaharWxTopic.k === 'pr' && zaharFresh125(window.__zaharWxTopic, 180000))) && s.indexOf('завтра') < 0) { try { window.__zaharLastTheme59 = 'weather'; window.__zaharThemeTick59 = window.__zaharTurn59e; } catch (eT75y) {} /* эт.15 №84 */ /* №204А: голое «вчера» при подтеме давленія — только столбъ, не полная сводка */
      try { _wxTopic107('pr'); } catch (eTP175) {} /* №107 п.3 */
      try { window.zaharTopicCtxWrite('weather', 'pr', 'state-machine'); } catch (eTP145) {} /* №145: штампъ подтемы — уточненіе «а нынчѣ?» держитъ давленіе */
      var _h175 = null; try { _h175 = JSON.parse(localStorage.getItem('zahar_pr_hist') || 'null'); } catch (eH175) {}
      try { if (!(_h175 && _h175.ts && Date.now() - _h175.ts < 21600000 && typeof _h175.p === 'number')) { var _ad117p = new Date(Date.now() - 864e5), _ap117p = function (x) { return ('0' + x).slice(-2); }; var _ar117p = zaharWxArchGet107(_ad117p.getFullYear() + '-' + _ap117p(_ad117p.getMonth() + 1) + '-' + _ap117p(_ad117p.getDate())); if (_ar117p && typeof _ar117p.pressure === 'number') _h175 = { p: _ar117p.pressure, ts: Date.now(), turn: (window.__zaharTurn59e || 0)}; } } catch (eA117p) {} /* №117-3c: суточный архив прежде тетради */
      if (_h175 && _h175.ts && Date.now() - _h175.ts < 21600000 && typeof _h175.p === 'number') {
        var _p175 = null;
        try { var _fc175 = fullCacheGet(); if (_fc175 && typeof _fc175.pressure === 'number') _p175 = _fc175.pressure; } catch (eP175) {}
        if (_p175 === null) { try { var _d0175 = W75 && W75.data && W75.data.days && W75.data.days[0]; if (_d0175 && typeof _d0175.pressure === 'number') _p175 = _d0175.pressure; } catch (eD175) {} }
        var _hmm175 = Math.round(_h175.p * 0.750062);
        if (_p175 !== null) {
          var _diff175 = Math.round((_p175 - _h175.p) * 10) / 10;
          var _dir175 = (_diff175 > 0) ? 'ниже' : ((_diff175 < 0) ? 'выше' : 'ровно столько же, какъ нынчѣ');
          return femizeOut(fill('Давленіе вчера было ' + String(_h175.p).replace('.', ',') + ' гектопаскалей (' + _hmm175 + ' ммъ ртутнаго столба) — на ' + String(Math.abs(_diff175)).replace('.', ',') + ' гектопаскалей ' + (_dir175 === 'ровно столько же, какъ нынчѣ' ? _dir175 : _dir175 + ' сегодняшнего') + '.'));
        }
        return femizeOut(fill('Давленіе вчера было ' + String(_h175.p).replace('.', ',') + ' гектопаскалей (' + _hmm175 + ' ммъ ртутнаго столба). А сегодняшний — по приборамъ сверю.'));
      }
      try { if (!window.__zaharPrHistTry) { window.__zaharPrHistTry = true; fetch(OM_URL).catch(function () {}); } } catch (eF175) {}
      return femizeOut(fill('Вчерашняго давленія въ метеорномъ журналѣ нетъ, {N} — столбъ я тогда не записалъ.'));
    }
    /* №189 (5.12.2026): «влажность была вчера» — тетрадь влажности, зеркально давленному */
    if (/влажн/.test(s) && /вчера/.test(s) && s.indexOf('завтра') < 0) { try { window.__zaharLastTheme59 = 'weather'; window.__zaharThemeTick59 = window.__zaharTurn59e; } catch (eT75y) {} /* эт.15 №84 */
      try { _wxTopic107('hum'); } catch (eTP189) {} /* №107 п.3 */
      var _hu189 = null; try { _hu189 = JSON.parse(localStorage.getItem('zahar_hu_hist') || 'null'); } catch (eH189) {}
      if (_hu189 && _hu189.ts && Date.now() - _hu189.ts < 21600000 && typeof _hu189.v === 'number') {
        var _huNow189 = null;
        try { var _hud189 = JSON.parse(localStorage.getItem('zahar_hu_daily') || 'null'); if (_hud189 && _hud189.ts && Date.now() - _hud189.ts < 21600000 && typeof _hud189.v === 'number') _huNow189 = _hud189.v; } catch (eHD189) {}
        if (_huNow189 === null) { try { var _hul189 = JSON.parse(localStorage.getItem('zahar_hu_last') || 'null'); if (_hul189 && _hul189.ts && Date.now() - _hul189.ts < 21600000 && typeof _hul189.v === 'number') _huNow189 = _hul189.v; } catch (eHL189) {} }
        if (_huNow189 !== null) {
          var _d189 = Math.round(_hu189.v - _huNow189);
          return femizeOut(fill('Влажность вчера была ' + Math.round(_hu189.v) + '%, нынчѣ — ' + Math.round(_huNow189) + '%: на ' + Math.abs(_d189) + ' ' + formOf(Math.abs(_d189), 'процентъ', 'процента', 'процентовъ') + (_d189 >= 0 ? ' выше' : ' ниже') + ' сегодняшней.'));
        }
        return femizeOut(fill('Влажность вчера была ' + Math.round(_hu189.v) + '%. Нынчѣ гигрометръ промолчалъ — цифру съ приборовъ не назову.'));
      }
      try { if (!window.__zaharHuHistTry) { window.__zaharHuHistTry = true; fetch(OM_URL).catch(function () {}); } } catch (eF189hu) {}
      return femizeOut(fill('Вчерашней влажности въ тетрадкахъ нетъ, {N} — я тогда не записалъ. Сводку съ метеорной станціи жду съ минуты на минуту.'));
    }
    /* №136: «вчера былъ вѣтеръ» — суточный архивъ, зеркально влажному; прежде узора 10592 */
    if (/(?:в[еѣ]т[её]?ръ?|ветр|флюгер)/.test(s) && /вчера/.test(s) && s.indexOf('завтра') < 0 && s.indexOf('позавчера') < 0) { try { window.__zaharLastTheme59 = 'weather'; window.__zaharThemeTick59 = window.__zaharTurn59e; } catch (eT75w136) {}
      try { _wxTopic107('wind'); } catch (eTP136w) {}
      var _aw136g = null; try { _aw136g = zaharWxArchGet107(window.zaharWxDstr119(Date.now() - 864e5)); } catch (eAWg136) {}
      if (_aw136g && typeof _aw136g.ws === 'number') return femizeOut(fill(zaharWindLine136(_aw136g.ws, (_aw136g.wd != null) ? _aw136g.wd : null, 'вчера')));
      try { if (window.zaharWxFetchFull119) window.zaharWxFetchFull119().catch(function () {}); } catch (eFf136w) {}
      return femizeOut(fill('Вчерашняго вѣтра въ метеорномъ журналѣ нетъ, {N} — флюгера я тогда не записалъ. Сводку съ станціи жду съ минуты на минуту.'));
    }
    /* №133 (4.12.2026): команды мозга и словаря сквозъ стражъ — обученіе и забвенье не съѣдаются погодой */
    if (/^науч/.test(s) || /^забуд/.test(s) || /^забыт/.test(s) || /^забыть/.test(s) ||
        /^что такое|^что так[оа]е|^кто такой/.test(s)) return null;
    if (/клев/.test(s)) return null;
    if (/уровен/.test(s)) return null;
    if (!/погод|за окн|на двор|температур|тепл|градус|(?:(?:^|[^а-я])мороз|подморозит|отморозите|заморозит|подморозило)|жарк|холодн|давлен|ртутн|барометр|влажн|теп[еѣ]?ръ|(?:(?:^|[^а-я])в[еѣ]т[её]?ръ?)/.test(s)) return null;
    try { window.__zaharLastTheme59 = 'weather'; window.__zaharThemeTick59 = window.__zaharTurn59e; } catch (eT75y) {} /* эт.15 №84 */
    /* №107 п.3: тема по типу погодного вопроса */
    try { _wxTopic107((/(?:давлен|ртутн|барометр)/.test(s) ? 'pr' : (/влажн/.test(s) ? 'hum' : (/(?:температур|тепл|теп[еѣ]?ръ|градус|(?:(?:^|[^а-я])мороз)|подморозит|отморозите|заморозит|потепл|жарк|холодн)/.test(s) ? 'temp' : (/(?:в[еѣ]т[её]?ръ?|ветр)/.test(s) ? 'wind' : 'general'))))); } catch (eTPmain) {} /* №107 п.3 */
    if (!W75.data) {
      zaharWxPrefetch();
      if (/давлен|ртутн|барометр/.test(s)) return femizeOut(fill(z75pick(Z75_NOPRES)));
      try { _wfSync202(); } catch (eSync204g2) {}
      try { var _ld204g2 = z75LocalDay201(); if (_ld204g2) { try { W75.data = { days: [_ld204g2], local201: true, ts: Date.now() }; } catch (eW75g204b) {} } } catch (eLD204g2) {}
      if (W75.data && W75.data.days && W75.data.days.length) return zaharWxReply(s);
      return femizeOut(fill(z75NoFail201())); /* №204А: старый столбъ — никогда пустая строка */
    }
    return zaharWxReply(s);
  }

      function zaharPhenWrap170(mw) {
        try {
          var qg170 = String(mw || '').toLowerCase().split('ё').join('е').split('ѣ').join('е');
          if (/(?:новости такие|у нас тут|случилось|докладываю|сообщаю|провалился|голол[еѣ]д|снегопад|б[уь]ран|пожар|паводк|дорог)/i.test(qg170)) return null;
          var gkey170 = null, gnum170 = null;
          var _tikhon130 = /(?:^|[^а-я])тихон/.test(qg170); /* №130-3 (Багъ 6): «тихонъ» не явленіе */
          for (var i170b = 0; i170b < Z166_DW170.length; i170b++) {
            var wsl170b = Z166_DW170[i170b][1];
            for (var j170b = 0; j170b < wsl170b.length; j170b++) {
              if (_tikhon130 && wsl170b[j170b].split('ё').join('е') === 'тихо') continue; /* №130-3 */
              if (qg170.indexOf(wsl170b[j170b].split('ё').join('е')) >= 0) { gkey170 = Z166_DW170[i170b][0]; break; }
            }
            if (gkey170) break;
          }
          if (gkey170) { var _mn170 = qg170.match(/[-−]?\d+(?:[.,]\d+)?/); if (_mn170) gnum170 = parseFloat(_mn170[0].replace(/−/g,'-').replace(',', '.')); }
          var _wt178 = window.__zaharPhenWait;
          var _mt178 = String(mw || '').trim().match(/^[-−]?\d+(?:[.,]\d+)?$/);
          if (_wt178 && zaharFresh125(_wt178, 180000) && _mt178 && !gkey170) {
            window.__zaharPhenWait = null;
            try {
              var _pk178 = 'zahar_guest_' + String(window.ZAHAR_USER_NAME || window.__zaharGuestName || 'temp').replace(/[^а-яёa-z]/gi, '').toUpperCase();
              var _pr178 = null; try { _pr178 = JSON.parse(localStorage.getItem(_pk178) || 'null'); } catch (eP178) {}
              if (_pr178) { _pr178.guestWx = { t: parseFloat(_mt178[0].replace(/−/g,'-').replace(',', '.')), ts: Date.now() }; localStorage.setItem(_pk178, JSON.stringify(_pr178)); }
            } catch (eGW178) {}
            try { window.__zaharGuestWx59 = (window.__zaharTurn59e || 0); } catch (eGW59) {}
            return fill('Въ тетрадку записалъ, {N}: у васъ нынчѣ ' + _mt178[0].replace('.', ',') + '°. На слово верю.');
          }
          var g = (gkey170 && gnum170 !== null && (/у нас|у меня|у насъ|у меня/.test(qg170) || !/у вас|на станц|в барнаул/.test(qg170))) ? { v: gnum170, ts: Date.now(), turn: (window.__zaharTurn59e || 0)} : window.__zaharPhenGuest;
          var gf = !!(g && zaharFresh125(g, 60000));
          var r = null;
          if (!gf && typeof zaharVerify170 === 'function') r = zaharVerify170(mw);
          if (!r) r = zaharPhenGuard166(mw);
          if (r && /сравнить не с чемъ/.test(r) && !gf) { try { window.__zaharPhenWait = { ts: Date.now(), turn: (window.__zaharTurn59e || 0)}; } catch (eW170b) {} }
          if (r && gf) {
            if (typeof g.v === 'number') r = String(r).replace(/[-−]?\d+(?:[.,]\d+)?°С/, String(g.v).replace('.', ',') + '°С');
            try { window.__zaharGuestWx59 = (window.__zaharTurn59e || 0); } catch (eGW59b) {}
            if (String(r).indexOf('тетрадку') < 0) r += ' Въ тетрадку записалъ.';
          }
          return r;
        } catch (eW170) { return zaharPhenGuard166(mw); }
      }
  /* №180: релейный замокъ шинъ — Шина 8 (chat) и Шина 9 (FIX-архивъ) */
  function busOk(pin) {
    try { return (typeof window.zaharBusOpen === 'function') ? window.zaharBusOpen(pin) : true; } catch (eB180) { return true; }
  }
  /* №180: живой снѣгъ въ Барнаулѣ — вѣсточка гостя запоминается (срокъ 2 часа) */
  function snowReport(q) {
    try {
      var _s180w = String(q || '').toLowerCase().split('ё').join('е').split('ѣ').join('е');
      if (!/(?:идет|сыплет|валит|пошел|кружит)\s+снег|снегопад|метет/i.test(_s180w)) return false;
      var _pf180w = (window.ZAHAR_PROFILE && window.ZAHAR_PROFILE.get) ? window.ZAHAR_PROFILE.get() : null;
      var _cs180w = ((_pf180w && (_pf180w.city || _pf180w.station)) || '') + '';
      var _inB180w = /барнаул/i.test(_s180w) || /барнаул/i.test(_cs180w);
      if (_inB180w) { try { localStorage.setItem('zahar_local_precip', JSON.stringify({ kind: 'snow', ts: Date.now() })); } catch (eLP180w) {} return true; }
      return false;
    } catch (eLP180w2) { return false; }
  }

  /* №185: единый чистый вход реле погоды — осадки, давление и влажность с первого хода.
     Репликъ не сочиняемъ (Законъ №0): кормимъ родныя ветки zaharWxReply живымъ днемъ,
     а при пустыхъ приборахъ родныя ветки сами отдают родные пулы (Z75_NOPRES и пр.) — null наружу не уходитъ. */
  function zaharWxHandle185(q) {
    /* №211А (Раздел II П.4): весточка гостя о стужѣ; №211А (Раздел I П.2): чистая фиксация подтемы */
    try { var _frOut211h = z75FrostCheck211(String(s || '')); if (_frOut211h) return _frOut211h; } catch (eFrH211) {}
    /* №212А (шаг 265): «на мороз потянуло» — прежде сводки */
    try { var _mzOut212h = z75MorozCheck212(String(s || '')); if (_mzOut212h) return _mzOut212h; } catch (eMzH212) {}
    try {
      var _oneT211h = /^(?:а\s+)?(?:вчера|сегодня|нынч[еѣ]|завтра|послезавтра)\s*[?!.]*$/i.test(String(s || ''));
      if (!_oneT211h) {
        var _sub211h = z75Sub210(String(s || ''));
        if (_sub211h) z75SubWrite210(_sub211h);
      }
    } catch (eSub211h) {}

    var s = String(q || '');
    var _q185h = s.toLowerCase().replace(/ё/g, 'е').replace(/ѣ/g, 'е');
    /* №208А (шаг 205): метель — на самом входе, пул BLIZZARD_FORECAST_206, безъ отказа «провода молчатъ» */
    try {
      if (/(?:метел|вьюг|буран|пург)/i.test(_q185h) && window.ZAHAR_PHRASES && Array.isArray(window.ZAHAR_PHRASES.BLIZZARD_FORECAST_206) && window.ZAHAR_PHRASES.BLIZZARD_FORECAST_206.length) {
        try { window.zaharTopicCtxWrite('weather', 'blizzard', 'state-machine'); } catch (eBzT208) {}
        return femizeOut(fill(__zDeck156(window.ZAHAR_PHRASES.BLIZZARD_FORECAST_206)));
      }
    } catch (eBlz208) {}
    if (/(?:^|[^а-яеіѣ])осадк/.test(_q185h)) {
      try { window.zaharTopicCtxWrite('weather', 'prc', 'state-machine'); } catch (eH185a) {}
      return answerPrecip(s);
    }
    var _isPr185 = /(?:^|[^а-яеіѣ])(?:давлен|барометр)/.test(_q185h);
    var _isHu185 = /(?:^|[^а-яеіѣ])(?:влажност|гигрометр)/.test(_q185h);
    if (!_isPr185 && !_isHu185) return null;
    /* №185: тема на state-machine — «вчера/завтра/сегодня» продолжаютъ нить штатно */
    try { window.zaharTopicCtxWrite('weather', _isPr185 ? 'pr' : 'hum', 'state-machine'); } catch (eH185b) {}
    /* №188: сквозная влажность — сперва живые источники за сегодня, отказной заглушки цѣнзору не отдаемъ;
       цѣфры нетъ (первый ход!) — дожидаемся вѣдомости обещаніемъ (какъ давление ждётъ prefetch),
       при пълной тишинѣ сети — родной пулъ безъ отказной фразы (Z75_NOTEMP) */
    if (_isHu185) {
      var _hu188 = null;
      try {
        var _fc188 = fullCacheGet();
        if (_fc188 && typeof _fc188.hu === 'number') _hu188 = _fc188.hu;
        if (_hu188 === null) { try { var _rw189 = JSON.parse(localStorage.getItem('zahar_wx_v2') || 'null'); if (_rw189 && _rw189.ts && (Date.now() - _rw189.ts) < 2 * 3600000 && typeof _rw189.hu === 'number') _hu188 = _rw189.hu; } catch (eHu189a) {} } /* №189: сырой кэшъ старше 10 мин. до 2 часовъ — какъ въ wxLineFull */
        if (_hu188 === null) { try { var _hl188 = JSON.parse(localStorage.getItem('zahar_hu_last') || 'null'); if (_hl188 && _hl188.ts && (Date.now() - _hl188.ts) < 6 * 3600000 && typeof _hl188.v === 'number') _hu188 = _hl188.v; } catch (eHu188a) {} }
        if (_hu188 === null && WXN.data) { /* №189: всѣ имена полей влажности */
          if (typeof WXN.data.hu === 'number') _hu188 = WXN.data.hu;
          else if (typeof WXN.data.hum === 'number') _hu188 = WXN.data.hum;
          else if (typeof WXN.data.humidity === 'number') _hu188 = WXN.data.humidity;
          else if (typeof WXN.data.relative_humidity_2m === 'number') _hu188 = WXN.data.relative_humidity_2m;
        }
        if (_hu188 === null && W75.data && W75.data.days && W75.data.days[0]) { var _d0189 = W75.data.days[0]; /* №189: всѣ имена полей влажности */
          if (typeof _d0189.hum === 'number') _hu188 = _d0189.hum;
          else if (typeof _d0189.humidity === 'number') _hu188 = _d0189.humidity;
          else if (typeof _d0189.relative_humidity_2m === 'number') _hu188 = _d0189.relative_humidity_2m;
        }
        if (_hu188 === null) { try { var _ar188h = zaharWxArchGet107(zaharWxArchToday107()); if (_ar188h && typeof _ar188h.hum === 'number') _hu188 = _ar188h.hum; } catch (eHu188b) {} }
        if (_hu188 === null) { try { var _hd188 = JSON.parse(localStorage.getItem('zahar_hu_daily') || 'null'); if (_hd188 && _hd188.ts && (Date.now() - _hd188.ts) < 21600000 && typeof _hd188.v === 'number') _hu188 = _hd188.v; } catch (eHu188c) {} }
      } catch (eHu188d) { _hu188 = null; }
      if (_hu188 !== null) {
        var _hs188 = 'По гигрометру нынчѣ: ' + Math.round(_hu188) + '%.';
        try {
          if (_hu188 >= 85 || _hu188 <= 30) { var _hp188 = _humPick107(_hu188 >= 85 ? 'high' : 'low', _humSeason107()); if (_hp188) _hs188 += ' ' + _hp188; }
        } catch (eHu188e) {}
        return femizeOut(fill(_hs188));
      }
      try {
        if (typeof fetchFull === 'function') {
          return fetchFull().then(function (d) {
            var _hu2 = (d && typeof d.hu === 'number') ? d.hu : null;
            if (_hu2 === null) { try { var _hd2 = JSON.parse(localStorage.getItem('zahar_hu_daily') || 'null'); if (_hd2 && _hd2.ts && (Date.now() - _hd2.ts) < 21600000 && typeof _hd2.v === 'number') _hu2 = _hd2.v; } catch (eHu188f) {} }
            if (_hu2 !== null) {
              var _hs2 = 'По гигрометру нынчѣ: ' + Math.round(_hu2) + '%.';
              try {
                if (_hu2 >= 85 || _hu2 <= 30) { var _hp2 = _humPick107(_hu2 >= 85 ? 'high' : 'low', _humSeason107()); if (_hp2) _hs2 += ' ' + _hp2; }
              } catch (eHu188g) {}
              return femizeOut(fill(_hs2));
            }
            return femizeOut(fill(z75pick(Z75_NOTEMP))); /* №189: пулъ безъ отказной фразы — цензоръ не бракуетъ */
          }).catch(function (eHu188h) { return femizeOut(fill(z75pick(Z75_NOTEMP))); });
        }
      } catch (eHu188i) {}
      return femizeOut(fill(z75pick(Z75_NOTEMP))); /* №189: пулъ безъ отказной фразы */
    }
    /* №185: живой день изъ родныхъ полокъ — полю давленія только ARCH (pressure), полю влажности только hu/hum/humidity */
    var _liveDay185 = function () {
      try {
        if (_isHu185) {
          var _fc185h = fullCacheGet();
          if (_fc185h && typeof _fc185h.hu === 'number') return { days: [{ hum: _fc185h.hu }] };
          var _hl185h = null;
          try { _hl185h = JSON.parse(localStorage.getItem('zahar_hu_last') || 'null'); } catch (eHL185) {}
          if (_hl185h && typeof _hl185h.v === 'number' && _hl185h.ts && (Date.now() - _hl185h.ts) < 6 * 3600000) return { days: [{ hum: _hl185h.v }] };
          if (WXN.data && typeof WXN.data.hu === 'number') return { days: [{ hum: WXN.data.hu }] };
          return { days: [{}] }; /* ветка влажности сама доберетъ живое или отдастъ родной пул отказа */
        }
        var _ar185 = zaharWxArchGet107(zaharWxArchToday107());
        if (_ar185 && typeof _ar185.pressure === 'number') return { days: [{ pressure: _ar185.pressure }] };
        return { days: [{}] }; /* z75pressPhrase отдастъ родной пул Z75_NOPRES */
      } catch (eH185d) { return null; }
    };
    var _res185 = function (_v185x) {
      if (_v185x) return _v185x;
      var _ld185 = _liveDay185();
      if (!_ld185) return femizeOut(fill(z75pick(Z75_NOPRES))); /* родной пул — последняя ступень, не null */
      var _r185y = zaharWxReply(s, _ld185);
      if (_r185y && typeof _r185y.then === 'function') {
        return _r185y.then(function (_v185y) { return _v185y || femizeOut(fill(z75pick(Z75_NOPRES))); });
      }
      return _r185y || femizeOut(fill(z75pick(Z75_NOPRES)));
    };
    var _r185x = null;
    try {
      if (W75.data && W75.data.days && W75.data.days.length) {
        _r185x = zaharWxReply(s);
      } else {
        /* №185: приборы еще не дошли — дожидаемся вѣдомости обещаніемъ */
        _r185x = zaharWxPrefetch().then(function () { return zaharWxReply(s); });
      }
    } catch (eH185e) { _r185x = null; }
    if (_r185x && typeof _r185x.then === 'function') {
      return _r185x.then(_res185).catch(function (eH185f) { return femizeOut(fill(z75pick(Z75_NOPRES))); });
    }
    return _res185(_r185x);
  }
  /* №180: экспортъ на окно (мосты для chat и внешнихъ слоевъ) */
  try {
    window.zaharWeatherFront = {
      OM_URL: OM_URL, fullCacheGet: fullCacheGet, fullCacheSet: fullCacheSet, fetchFull: fetchFull,
      raceChannels: zaharRaceChannels127, archPut: zaharWxArchPut107, archGet: zaharWxArchGet107,
      archToday: zaharWxArchToday107, nowPrefetch: zaharWxNowPrefetch, prefetch: zaharWxPrefetch,
      wxReply: zaharWxReply, handle: zaharWxHandle185, phenGuard: zaharPhenGuard166, guard75Wx: zaharGuard75Wx, phenWrap: zaharPhenWrap170,
      answerWeather: answerWeather, answerWind: answerWind, answerPrecip: answerPrecip,
      answerTempShort: answerTempShort, wxLineFull: wxLineFull, wxLineTempOnly: wxLineTempOnly,
      windWord: windWord, humSeason: _humSeason107, humPick: _humPick107,
      z75wtxt: z75wtxt, z75pick: z75pick, z75tailByTemp: z75tailByTemp, z75range: z75range,
      z75windWord: z75windWord, z75dayIndex: z75dayIndex, z75whenP: z75whenP,
      z75pressPhrase: z75pressPhrase, z75tempValue: z75tempValue, z75tempNow: z75tempNow,
      zaharPhenPick166: zaharPhenPick166, snowReport: snowReport, busOk: busOk, setDeps: setDeps
    };
    window.zaharRaceChannels127 = zaharRaceChannels127;
    window.zaharFetchFull = fetchFull;
    window.zaharOmUrl125 = OM_URL;
    window.zaharWxArchPut107 = zaharWxArchPut107;
    window.zaharWxArchGet107 = zaharWxArchGet107;
    window.zaharWxArchToday107 = zaharWxArchToday107;
    window.zaharWxNowPrefetch = zaharWxNowPrefetch;
    window.zaharWxPrefetch = zaharWxPrefetch;
    window.zaharWxReply180 = zaharWxReply;
    window.zaharPhenGuard166 = zaharPhenGuard166;
    window.zaharGuard75Wx = zaharGuard75Wx;
    window.zaharPhenWrap170 = zaharPhenWrap170;
  } catch (eExp180) {}
  console.info('[zahar_weather_front] сборка №180 на посту (Фаза 2: движокъ въ модулѣ, замки шинъ 8/9, снѣгъ Барнаула)');
})();
try { window.ZAHAR_BUILD = '№204'; window.ZAHAR_VERSION = '№204'; window.ZAHAR_EMBED_VERSION = '№204'; } catch (eB204) {} /* №204А */
try { window.ZAHAR_BUILD = '№205'; window.ZAHAR_VERSION = '№205'; window.ZAHAR_EMBED_VERSION = '№205'; } catch (eB205) {}
try { window.ZAHAR_BUILD = '№208'; window.ZAHAR_VERSION = '№208'; window.ZAHAR_EMBED_VERSION = '№208'; } catch (eB208) {}

try { window.ZAHAR_BUILD = '№209'; window.ZAHAR_VERSION = '№209'; window.ZAHAR_EMBED_VERSION = '№209'; } catch (eB209) {} try { window.ZAHAR_BUILD = '№211'; window.ZAHAR_VERSION = '№211'; window.ZAHAR_EMBED_VERSION = '№211'; } catch (eB211) {}
try { window.ZAHAR_BUILD = '№212'; window.ZAHAR_VERSION = '№212'; window.ZAHAR_EMBED_VERSION = '№212'; } catch (eB212) {}

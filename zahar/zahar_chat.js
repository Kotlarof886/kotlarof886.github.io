/* === Сборка №179 (27.12.2026) — Закрытие дефектов Фазы 1 (margin_band _pins154, VERSION, turn, Promise-lock) === */
function __zDeck156(a, deckKey) {
  try {
    if (window.zaharDeckPick && a && a.length) {
      var _k156 = deckKey;
      if (!_k156 && a[0] && typeof a[0] === 'object') {
        try { _k156 = 'obj156:' + a.length + ':' + JSON.stringify(a[0]).slice(0, 32); } catch (eK156) { _k156 = 'obj156:' + a.length; }
      }
      var _v156 = _k156 ? window.zaharDeckPick(a, _k156) : window.zaharDeckPick(a);
      if (_v156 !== null && _v156 !== undefined) return _v156;
    }
  } catch (eDeck156) {}
  return a[(Math.random() * a.length) | 0];
}
function __zDeckIdx156(a) {
  try {
    if (window.zaharDeckPick && a && a.length) {
      var _v2 = window.zaharDeckPick(a);
      if (_v2 !== null && _v2 !== undefined) {
        for (var _ki = 0; _ki < a.length; _ki++) { if (a[_ki] === _v2) return _ki; }
        return __zDeckIdx156(a);
      }
    }
  } catch (eDeckIdx156) {}
  return (Math.random() * a.length) | 0;
}
/* №151: резервные копии пулов рыбалки/ухи (живутъ и въ zahar_phrases_151) */
try { window.ZAHAR_WFISH_BAK151 = { ice: (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.WENT_FISHING_ICE_151) || null, open: (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.WENT_FISHING_OPEN_151) || null, ukha: (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.LOVE_UKHA_151) || null };
; } catch (eBak151) {}
/* === №152: резервъ пуловъ ZAHAR_G152_BAK (дословно изъ ТЗ) === */
try { window.ZAHAR_G152_BAK = (window.ZAHAR_PHRASES || {});
; } catch (eBak152) {}
window.zaharCtxSet152 = function (o152) { try { var c = window.__zaharTurnCtx || {}; c.turn = (window.__zaharTurn59e || 0); c.ts = Date.now(); if (o152) { for (var k152 in o152) { if (o152[k152] !== null && o152[k152] !== undefined) c[k152] = o152[k152]; } } window.__zaharTurnCtx = c; } catch (eCtxS152) {} };
window.zaharTopicCtxWrite = function (topic, sub, ownerId, extra) {
  try {
    if (topic == null) { window.__zaharTopicCtx102 = null; return; } /* №171: гашеніе — безъ замка */
    var _lst171 = window.zaharListener;
    var _st171 = _lst171 && _lst171.state;
    if (_st171 && _st171.lockedSub && ownerId !== 'state-machine' &&
        String(sub || 'general') !== String(_st171.lockedSub) &&
        ((window.__zaharTurn59e || 0) - (Number(_st171.turn_last) || 0)) <= 2) {
      try {
        var _vl171 = [];
        try { _vl171 = JSON.parse(window.localStorage.getItem('zahar_sub_violations') || '[]') || []; } catch (eVlR171) {}
        _vl171.push({ ts: Date.now(), turn: (window.__zaharTurn59e || 0), lockedSub: String(_st171.lockedSub), sub: String(sub || 'general'), topic: String(topic), owner: ownerId || 'chat' });
        if (_vl171.length > 50) _vl171 = _vl171.slice(_vl171.length - 50);
        window.localStorage.setItem('zahar_sub_violations', JSON.stringify(_vl171));
      } catch (eVlW171) {}
      return; /* №171: подмену sub не пишемъ — lockedSub держится */
    }
    window.__zaharTopicCtx102 = Object.assign({ topic: topic, sub: sub || 'general', ts: Date.now(), turn: (window.__zaharTurn59e || 0) }, extra || {});
  } catch (eTCW171) {}
};







/* === №97 (10.12.2026): единый стражъ украшеній въ post103 (Tail11/deco/dict) + стейджингъ трёхъ узловъ черезъ decoStage96; морозный санитайзеръ молчитъ при мягкой климатической заметкѣ; стражъ отрицанія въ вкусовомъ хукѣ + откликъ «я на рыбалку не ходилъ»; флагъ словарной темы съ гашеніемъ тизера въ maybeCounter; стражъ «праздникъ» на солнечномъ входѣ; ставки темы __zaharLastTopic97 (weather/klev/sun/holiday); юморъ дальнихъ датъ farDateHumor15; похвала брифова (похвальн/любо/толков/честь и хвала); «расскажи про/растолкуй» безъ вопроса — въ отказъ; TIRED11/TIRED103 — новый пулъ изъ пяти репликъ; сводка клёва №74 — четыре блока (зачинъ/Лучше всего беретъ/Изъ прочихъ/На Оби) съ Promise-ожиданіемъ klev.json. === */
/* === №190 (6.12.2026): «Живая тетрадь эт.12а» — Единый пульт настроения на страже №103: телеметрия noteMsg + вступление buildPrefix ДО всех перехватов, добивка buildSuffix на трёх точках возврата (перехват стража, Promise.then, синхронный выход); гейт звёздной вводки __zaharStarsIntro (окно 2 сек.); в pick(arr) — отбор по настроению гостя (tempo<=-4/деловой → краткие реплики, tempo>=4/душевный → развёрнутые); встречные вопросы maybeCounter до 5% при деловом/торопливом госте. Пары: profile №44 (эт.12а), tales №190, stars №191. === */
/* === №190 эт.10-2 (6.12.2026): минусъ U+2212 въ цифрѣ гостя — parseFloat понимаетъ только ASCII-дефисъ; оба разбора приведены къ честному знаку. === */
/* === №190 эт.10 (6.12.2026): №138а зоветъ рыбій сводъ (window.zaharFishReply) прежде общей; запись послѣдней рыбы въ словарномъ и короткомъ рыбьемъ путѣ (анагора по свежему улову); диагностическіе строки №99 сняты. === */
/* === №190 эт.7 (6.12.2026): выносъ zaharFishReply на окно — делегатъ воротъ №101 зоветъ черезъ окно (ReferenceError погашенъ);
   многорыбный фолбэкъ — выпавшая рыба честною строкою; врата _shShort пускаютъ чай/приветствія/цифры/погоду мимо;
   погодная нить не глотаетъ рыбьи вопросы, рыбья нить — погодныя «завтра»; согласіе со сговоромъ въ шапкѣ свода;
   приветственный хвостъ клеится только къ ответу того же хода (штампъ). === */
/* === №190 эт.2 (6.12.2026): рыбы въ депешѣ считаются всѣ (двухрыбный вопросъ не глотается воротами №101);
   рыбья нить ставится всякой сводкой (zaharFishReply, ворота №100/№101) — согласіе со сговоромъ работаетъ послѣ любой сводки клёва. === */
/* === №190 (5.12.2026): завтра-погодные депеши идутъ къ завтра-сводкѣ (пропускъ въ стражѣ 74);
   чай въ дедупѣ стража 103 (очередь по кругу); рыбья тема отъ стража 74 — согласіе со сговоромъ
   («давай въ воскресенье» при живой нитѣ записываетъ поездку; голое «добро» нитѣ не подымаетъ). === */
/* === №189 (5.12.2026): вторая партия — влажное вчера (тетрадь zahar_hu_hist, зеркально №175),
   живая влажность прежде отписки, давленіе на завтра съ припиской «на X выше/ниже», полная завтра-сводка
   (завтра-ветка зоветъ стража 75), восемь утвержденныхъ приписокъ о прогнозѣ (только на будущіе дни),
   приветственный узоръ ловитъ «доброе» и «ден», самозапросъ ставитъ ожиданіе цифры (__zaharPhenWait),
   чайная очередь по кругу (дедупъ пропускаетъ чай), сговоръ №162 — только со свежей записью сговора,
   узоръ воскресенья ловитъ сжатую форму, двухрыбная сводка — две строчки подрядъ. === */
/* === №188 (5.12.2026): рыбья нить — клѣвъ по конкретной рыбѣ: чебакъ (алиасъ сороги), уклейка и густера въ словарѣ Z74_FISH, въ узорахъ стража 74 и въ картахъ памяти №59/№101; завтра/послезавтра въ рыбьей сводкѣ (день-гейт въ zaharFishReply), слои №100/№101 пропускаютъ завтра-вопросы къ стражу; пустой баллъ съ причиною — честное «клѣва не жди»; взглядъ №101 на завтра прежде «изъ перечня выпала»; запасъ дня недели противъ «въ undefined». === */
/* === №180–№185 (5.12.2026): OM daily съ агрегатами _mean + timezone=auto (400 чиненъ); вчера-гейт ловитъ голое «вчера»; тема hum до отписки; {GG}/{TAUGHT}/{LIKE} въ fill; OM-кэшъ первенствуетъ; слабый снегъ; вѣтра нѣтъ; {VW} словомъ. === */




/* === №142 (4.12.2026): парный движок понимаетъ pwx:ok/pwx:no (неразрѣшенная вариація съъедается —
   голыхъ скобокъ болѣе не будетъ); приборные токены {TW},{WW},{PR},{PW},{HG} въ fill (ZAHAR_WX_TOKENS);
   сводка «какая погода» — влажная строка «влажность воздуха — N%»; проценты цѣлымъ со знакомъ %
   во всѣхъ влажныхъ репликахъ; нить «завтра» — если въ депешѣ «влажн», отдаетъ влажность завтра
   изъ ведомости, нѣтъ цифры — честная отписка. === */
/* === №140 (4.12.2026): влажность воздуха — въ OM_URL relative_humidity_2m, разборъ hu,
   сводка «влажность воздуха — N процентовъ», прямой вопросъ «какая влажность» съ примѣтой
   (85+ — сырость, 30 и ниже — сухо); каналъ: humidity изъ forecast.json, живой кэшъ
   Open-Meteo на «сейчасъ»; влажности нетъ — честная отписка и подкачка. === */
/* === №136 (4.12.2026): весточка гостя о погодѣ («у насъ −22») и вспоминанье — запись въ тетрадь гостя,
   сравненіе со станціей; разборъ по сырой строкѣ, знакъ не теряется. === */
/* === №135 (4.12.2026): дубль отказныхъ репликъ погашенъ — имя при рожденiи въ zaharMissRep132,
   детерминизмъ 30 сек. (дедупъ ленты), миръ оболочки съ лентой (__zaharLogHook). === */
/* === №133 (4.12.2026): стражъ 75 пропускаетъ команды мозга (научи/забудь/что такое) — обученіе прежде сводки. === */
/* === №132 (4.12.2026): заглушки маршрутизированы на три ветки (zaharMissRep132: garble/lex/idle) — три точки _g55;
   мозгъ въ followUp отдаетъ notFoundGarble. Стыкъ съ phrases v40. === */
/* === №130 (4.12.2026): звѣздный стражъ день/ночь съ примѣтой по мѣсяцу; родство самозапроса (RELEV130, погода — whitelist);
   единый страж добавки въ counterText (разъ на три хода); согласіе сговора — «давай в воскресенье»; E7 — «давай в воскресень»;
   ружейный узоръ — «куплю/купимъ»; стражъ 3:1 въ zaharOut11 («сударь» не докучаетъ). === */
/* === №101 эт.4 (30.11.2026): страж приветствий — флаг /i, часы 0–3 ночь, «На аппаратѣ — 2:23»;
   сговор — дата + запись (ZAHAR87.saveTrip, ZAHAR_TRIP_DAY); E7 — «схожу/пойду/приду» + запись даты;
   pre87 — вспоминанье сговора и копилка прежде слоевъ; краткий градус; вода — фолбэк на мостъ;
   станція Барнаулъ записывается; Масленица — счет от канона Пасхи (8–14 марта, Прощеное 14-го). === */
/* === №103 эт.6 (1.12.2026): погода и ветеръ цифрами («доноситъ: -8°С, ветеръ юго-западный свежій (11 метровъ въ секунду, 37 вёрстъ въ часъ)»);
   стражи №103 прежде слоевъ: уловъ (похвала+статья+нерѣстъ), анафора «а какой у него клѣвъ» по свежему улову,
   «когда пойдем» безъ дѣла — уточненіе, похвала знанію рыбалки, «я работаю», ѣлка по чину 1896, голое «добро/ладно/буде»;
   сговоръ: приглашенье безъ записи, согласіе — съ числомъ и записью; E7-узоры расширены (идем, договорились);
   «понятно» короткое; TEA — пять «И я попивалъ»; хвостъ спиннинга снятъ; typeof-страж на klevPrefix101;
   полъ — страж _fz103 на выходахъ внешней двери (сударыня для Анны въ любой репликѣ). === */
/* ===
   №119 (3.12.2026): в списки рыб въписаны уклейка да густера — новыя статьи
        сводки клёва (zahar_klev №115+): FISH_BITE — клёв по рыбѣ (холодъ/тепло),
        FISH_HOW59 — способы ловли, FISH_P101 — падежи. Сводка читается ридером
        по полю all по-прежнему, новыхъ рыбъ онъ видитъ самъ.
   === */
/* ===
   №120 (3.12.2026): зорьки въ репликахъ — по сводкѣ (day.bestpart отъ zahar_klev
        №116+) къ свѣтской части клѣвъ-ответа приписывается лучшая пора: «заря
        утренняя», «заря вѣчерняя», «глухая ночь», «полуденное время». Нетъ полей —
        молчимъ (старая сводка не роняетъ).
   === */
console.info('[zahar_chat] сборка №130 эт.3 на посту (ильичъ въ приѣмникѣ отечества) (смиреніе рыбьей нити: приглашенье и снасти — только по явной рыбѣ, «пойдемъ ловить» безъ имени — переспросъ, нить гаснетъ за одинъ ходъ, память рыбы — три минуты). Чинъ №124/126/127: ежели Захаръ не увѣренъ — переспрашиваетъ, а не угадываетъ; словотолкованіе прежде рыбьей двери, точное совпаденіе прежде корня («боръ» не боровикъ), растолкуй/что такое — съ личнымъ словаремъ.');
/* === №103 эт.7: краткій градусъ, клѣвъ-префиксъ и рыбьи падежи — глобально: раньше
   объявленіе жило въ глубокомъ ярусе, wxLineFull (ярусъ 9) ихъ не видѣлъ → слой
   погоды падалъ (tempShort101 is not defined) → морзянка безъ концаъ. === */
var FISH_P101 = (window.ZAHAR_SHELVES && window.ZAHAR_SHELVES.FISH_P101) || {};
function tempShort101(v){return (v<0?'-':'')+Math.abs(Math.round(v))+'°С';}
/* №121: штампъ сработавшаго реле — чатъ печатаетъ, лампа читаетъ */
window.zaharStamp121 = function (tag121) {
  try { window.__zaharStamp121 = String(tag121 || ''); } catch (eST121) {}
};

/* №125 (17.12.2026): свежесть гнёздъ по ходамъ — turn-first, честный мс-фолбэкъ */
window.zaharFresh125 = function (o125, ms125) {
  try {
    if (!o125 || typeof o125 !== 'object') return false;
    var _t125 = (typeof window.__zaharTurn59e === 'number') ? window.__zaharTurn59e : 0;
    if (_t125 && typeof o125.turn === 'number') return (_t125 - o125.turn) <= 1;
    if (typeof o125.ts === 'number' && ms125) return (Date.now() - o125.ts) < ms125;
    return false;
  } catch (eF125) { return false; }
};
/* №125 Блокъ 3: вызовъ Лампы изъ чата — разъ на ходъ (дедупъ __zaharLampDid125) */
/* №128: числительные для возрастной реплики (дореволюционное письмо) */
var _W128 = ['ноль','одинъ','два','три','четыре','пять','шесть','семь','восемь','девять','десять','одиннадцать','двенадцать','тринадцать','четырнадцать','пятнадцать','шестнадцать','семнадцать','восемнадцать','девятнадцать'];
var _T128 = ['','','двадцать','тридцать','сорокъ','пятьдесятъ','шестьдесятъ','семьдесятъ','восемьдесятъ','девяносто'];
function numWords128(n){ n = Math.round(n); if (n < 20) return _W128[n] || String(n); var d = Math.floor(n / 10), o = n % 10; return (_T128[d] || '') + (o ? ' ' + _W128[o] : ''); }
function yearWord128(n){ if (n % 10 === 1 && n % 100 !== 11) return 'годъ'; if (n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14)) return 'года'; return 'лѣт'; }
/* №146: капитализация именъ въ датникѣ — «у анны» → «у Анны»; стоп-словарь отъ приподъятия обычныхъ словъ */
var _CAP146_STOP = /(?:^(?:день|рожден[а-яёіѣ]*|годовщин[а-яёіѣ]*|январ|феврал|март|апрел|ма[йея]|июн|июл|август|сентябр|октябр|ноябр|декабр|жена|жены|жене|муж|мужа|сын|сына|доч|дочери|дочки|брат|брата|сестр|сестры|моей|моего|мою|моим|моем|твоей|твоего|гостя|тетрад|меня|тебя|нас)$)/i;
function zaharCapName146(s146) {
  try {
    s146 = String(s146 || '');
    return s146.replace(/(?:^|[^а-яёіѣ])(?:у|жены|жена|муж|мужа|сына|сын|дочери|дочки|брата|брат|сестры|сестр|рожден[а-яёіѣ]*|годовщины)\s+([а-яёіѣ][а-яёіѣ-]{2,})/gi, function (m146, w146) {
      if (_CAP146_STOP.test(w146)) return m146;
      return m146.slice(0, m146.length - w146.length) + w146.charAt(0).toUpperCase() + w146.slice(1);
    });
  } catch (eCN146) { return s146; }
}
/* №127 Блокъ 4: даты тетради по UTC+7 */
function _rDstr127(ms) {
  try {
    var d = new Date(ms + 7 * 3600000);
    var _m127 = d.getUTCMonth() + 1, _day127 = d.getUTCDate();
    return d.getUTCFullYear() + '-' + (_m127 < 10 ? '0' + _m127 : _m127) + '-' + (_day127 < 10 ? '0' + _day127 : _day127);
  } catch (eD127) { return String(new Date(ms).toISOString()).slice(0, 10); }
}
/* №127 Блокъ 4: запись замера въ тетрадь; ob == null — читать свежій изъ хранилища; дедуп 10 минутъ */
function zaharRiverNote127(ob) {
  try {
    if (!ob || typeof ob !== 'object') {
      try { ob = JSON.parse(localStorage.getItem('barnaul-ob-level') || 'null'); } catch (eNR127a) { ob = null; }
      if (!ob || typeof ob !== 'object') return;
    }
    var ts = (typeof ob.ts === 'number') ? ob.ts : Date.now();
    var hist = null;
    try { hist = JSON.parse(localStorage.getItem('zahar_river_hist') || '[]'); } catch (eRN127a) { hist = null; }
    if (!hist || !hist.length) hist = [];
    for (var i127 = 0; i127 < hist.length; i127++) { if (String(hist[i127].ts) === String(ts)) return; }
    for (var j127 = 0; j127 < hist.length; j127++) { if (Math.abs(ts - hist[j127].ts) < 10 * 60000) return; }
    hist.push({ d: _rDstr127(ts), ts: ts, temp: (typeof ob.temp === 'number') ? ob.temp : null, level: (ob.level != null) ? ob.level : null });
    var _cut127 = Date.now() - 14 * 86400000;
    hist = hist.filter(function (h) { return h.ts >= _cut127; });
    try { localStorage.setItem('zahar_river_hist', JSON.stringify(hist)); } catch (eRN127b) {}
  } catch (eRN127c) {}
}
/* №127 Блокъ 4: замеръ тетради за сегодня+off; за день — последний за дату */
function zaharRiverHistGet127(off) {
  try {
    off = (typeof off === 'number') ? off : 0;
    var _want127 = _rDstr127(Date.now() + off * 86400000);
    var hist = JSON.parse(localStorage.getItem('zahar_river_hist') || '[]');
    if (!hist || !hist.length) return null;
    var _best127 = null;
    for (var k127 = 0; k127 < hist.length; k127++) {
      if (hist[k127].d === _want127 && (!_best127 || hist[k127].ts > _best127.ts)) _best127 = hist[k127];
    }
    return _best127;
  } catch (eRG127) { return null; }
}
/* №127 Блокъ 4: падежъ «сантиметръ/сантиметра/сантиметровъ» */
function zaharCmWord127(n) {
  n = Math.round(Math.abs(+n || 0)) % 100;
  var d = n % 10;
  if (n >= 11 && n <= 14) return 'сантиметровъ';
  if (d === 1) return 'сантиметръ';
  if (d >= 2 && d <= 4) return 'сантиметра';
  return 'сантиметровъ';
}
/* №127 Блокъ 3: гонка трехъ каналовъ (прямой OM, allorigins, codetabs), _wonG127 — побѣждаетъ первый, таймаутъ 2500 мс */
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
/* №110: единый источник градуса воды — мост прежде кэша */
function zaharWater110(){
  try {
    /* №111: замер гидропоста первым — какъ естьъ, безъ формулы (свѣжій не старше 48 часовъ) */
    try {
      var _ob110 = JSON.parse(localStorage.getItem('barnaul-ob-level') || 'null');
      try { zaharRiverNote127(_ob110); } catch (eNB127h) {}
      if (_ob110 && typeof _ob110.temp === 'number' && typeof _ob110.ts === 'number' && Date.now() - _ob110.ts < 48 * 3600000) {
        /* №113: свежесть — по датѣ замера изъ json, не по моменту штампа */
        var _md113 = String(_ob110.date || '').match(/(\d{1,2})\.(\d{1,2})\.(\d{4})/);
        if (_md113 && Date.now() - new Date(+_md113[3], +_md113[2] - 1, +_md113[1], 23, 59, 59).getTime() > 48 * 3600000) return null;
        var _mm110 = new Date().getMonth() + 1;
        if (!(( _mm110 === 11 || _mm110 === 12 || _mm110 <= 3 ) && ( _ob110.temp > 3 || _ob110.temp < -0.5 ))) {
          return Math.round(_ob110.temp * 10) / 10;
        }
      }
    } catch (eW110b) {}
    /* №112: только замеръ гидропоста — формулы и мостъ неба изъяты */
    return null;
  } catch (eW110c) { return null; }
}

/* №129 (18.12.2026): свежесть тетради гидропоста — штампъ не старше 6 часовъ, дата замера не старше 48 часовъ;
   тихое паденіе на старую вёдомость (пусто — считаемъ устарѣвшей) */
function zaharObFresh129(ob129) {
  try {
    if (!ob129 || typeof ob129 !== 'object') return false;
    if (typeof ob129.ts !== 'number' || (Date.now() - ob129.ts) > 6 * 3600 * 1000) return false;
    var _md129o = String(ob129.date || '').match(/(\d{1,2})\.(\d{1,2})\.(\d{4})/);
    if (_md129o && Date.now() - new Date(+_md129o[3], +_md129o[2] - 1, +_md129o[1], 23, 59, 59).getTime() > 48 * 3600000) return false;
    return true;
  } catch (eOF129) { return false; }
}
/* === №136: Блокъ 1 — хелперы вѣтра и луны (верхній ярусъ, видны всѣмъ ярусамъ) === */
function zaharDegToWind136(deg){
  if (deg == null || isNaN(deg)) return '';
  var _dirs136 = ['северный','северо-восточный','восточный','юго-восточный','южный','юго-западный','западный','северо-западный'];
  return _dirs136[Math.round((((deg % 360) + 360) % 360) / 45) % 8];
}
function zaharWindWord136(ms){
  if (ms == null || isNaN(ms)) return '';
  if (ms < 1.5) return 'штиль';
  if (ms < 4) return 'слабый';
  if (ms < 8) return 'умеренный';
  if (ms < 12) return 'свежій';
  if (ms < 17) return 'сильный';
  return 'крепкій';
}
function zaharPlural136(n, one, few, many){
  var a = Math.abs(Math.round(n)) % 100, b = a % 10;
  if (a >= 11 && a <= 14) return many;
  if (b === 1) return one;
  if (b >= 2 && b <= 4) return few;
  return many;
}
function zaharMetrov136(v){
  var a = Math.abs(v);
  if (Math.round(a * 10) !== Math.round(a) * 10) return 'метра';
  var r = Math.round(a);
  var _b136m = r % 100;
  if (_b136m >= 11 && _b136m <= 14) return 'метровъ';
  var _d136m = r % 10;
  return _d136m === 1 ? 'метръ' : (_d136m >= 2 && _d136m <= 4 ? 'метра' : 'метровъ');
}
function zaharVersts136(ms){ return Math.max(1, Math.round((Number(ms) || 0) * 3.37)); }
function zaharWindPart136(ms, wd){
  try {
    if (ms == null || isNaN(ms)) return '';
    var _d136 = (wd != null && !isNaN(wd)) ? zaharDegToWind136(wd) : '';
    var _m136 = String(Math.round(ms * 10) / 10).replace('.', ',');
    var _vs136 = zaharVersts136(ms);
    return 'вѣтръ былъ ' + (_d136 ? _d136 + ', ' : '') + zaharWindWord136(ms) + ': ' + _m136 + ' ' + zaharMetrov136(ms) + ' въ секунду (' + _vs136 + ' ' + zaharPlural136(_vs136, 'верста', 'версты', 'верстъ') + ' въ часъ)';
  } catch (eWP136) { return ''; }
}
function zaharWindLine136(ms, wd, when){
  try {
    if (ms == null || isNaN(ms)) return '';
    if (ms < 1.5) return (when ? ('Вѣтръ ' + when + ' — флюгеръ не дрогнулъ, {N}.') : ('Вѣтръ — флюгеръ не дрогнулъ, {N}.'));
    var _d136b = (wd != null && !isNaN(wd)) ? zaharDegToWind136(wd) : 'перѣменный';
    var _m136b = String(Math.round(ms * 10) / 10).replace('.', ',');
    var _vs136b = zaharVersts136(ms);
    return (when ? ('Вѣтръ ' + when + ' былъ ') : 'Вѣтръ ') + _d136b + ', ' + zaharWindWord136(ms) + ': ' + _m136b + ' ' + zaharMetrov136(ms) + ' въ секунду (' + _vs136b + ' ' + zaharPlural136(_vs136b, 'верста', 'версты', 'верстъ') + ' въ часъ).';
  } catch (eWL136) { return ''; }
}
function zaharCulmReply136(){ /* шимъ №172: движокъ вынесенъ въ модуль */
  try {
    if (typeof window.zaharCulmReply136 === 'function') return window.zaharCulmReply136.apply(null, arguments);
  } catch (eSh172) {}
  return null; }
function zaharCulmTail136(){ /* шимъ №172: движокъ вынесенъ въ модуль */
  try {
    if (typeof window.zaharCulmTail136 === 'function') return window.zaharCulmTail136.apply(null, arguments);
  } catch (eSh172) {}
  return null; }
/* №112: вспоминанье сговора о трактирѣ — прежде заготовки */
function zaharTavernReply112() { var _fillT112 = (typeof fill === 'function') ? fill : function (s) { return String(s).replace(/\{N\}/g, String(window.ZAHAR_USER_NAME || 'сударь')); };
  var _day112 = null;
  try { if (window.ZAHAR87 && window.ZAHAR87.tripDay) _day112 = window.ZAHAR87.tripDay; } catch (eT112a) {}
  try {
    if (_day112 == null) {
      var _raw112 = localStorage.getItem('ZAHAR_TRIP_DAY');
      if (_raw112) {
        var _v112 = _raw112;
        try { var _j112 = JSON.parse(_raw112); if (_j112 && (_j112.day || _j112.date || _j112.t || _j112.ts)) _v112 = _j112.day || _j112.date || _j112.t || _j112.ts; } catch (eT112b) {}
        if (/^\d{13}$/.test(String(_v112))) _day112 = +_v112;
        else if (/^\d{10}$/.test(String(_v112))) _day112 = +_v112 * 1000;
        else { var _p112 = Date.parse(_v112); if (!isNaN(_p112)) _day112 = _p112; }
      }
    }
  } catch (eT112c) {}
  if (_day112) {
    try {
      var _d112 = new Date(+_day112);
      if (!isNaN(_d112.getTime())) {
        var _DW112 = ['воскресенье','понедельникъ','вторникъ','среда','четвергъ','пятница','суббота'];
        var _MNF112 = ['января','февраля','марта','апреля','мая','іюня','іюля','августа','сентября','октября','ноября','декабря'];
        return _fillT112('Въ ' + _DW112[_d112.getDay()] + ', ' + _d112.getDate() + '-е ' + _MNF112[_d112.getMonth()] + ', {N}, — какъ договаривались: шулюмъ наваристый да портеръ «Братьевъ Ворсиныхъ».');
      }
    } catch (eT112d) {}
  }
  return _fillT112('На службѣ я, {N}: смена до вечера, шефъ не отпуститъ. А въ воскресенье, какъ смѣну сдамъ, — извольте: шулюмъ наваристый да портеръ «Братьевъ Ворсиныхъ»!');
}
/* №103 эт.8: пулы краткихъ репликъ — глобально (секція №102 ихъ прятала въ закрытіи) */
var TEMP_S101 = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.TEMP_S101) || [];
var NIGHT101 = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.NIGHT101) || [];
/* === №103 эт.11: внешняя оболочка слоя (zaharOuterInstall11) — ставится поверхъ слоя въ boot:
   всѣ депеши проходятъ pre (тетрадь, имя, довѣріе, усталый, повторъ, станція, анафора, уловъ)
   и post (узнаваніе, самозапросъ темы, выправка записки второй). === */
function zaharOut11(x) {
  try {
    /* №141: выходной заслонъ — утечки камертона TONE_REFS не выходятъ ни въ какомъ слое */
    var _banOut141 = /скажите\s+немедленно.{0,15}мало\s+времени|скучно\s+и\s+грустно.{0,15}тоска|ну\s+и\s+чушь\s+ты\s+говоришь|быстрее\s+скажите\s+погоду|как\s+устал\s+я\s+нынче|какой\s+ты\s+умный\s+и\s+толковый|не\s+верю\s+ни\s+слову|спасибо\s+большое.{0,15}очень\s+помогли/i;
    if (_banOut141.test(String(x || ''))) {
      x = 'О томъ не свѣдомъ, {N}: я младшій телеграфистъ при аппаратѣ Юза, а не петербургскій академикъ — въ моихъ журналахъ сего нѣтъ.';
    }
    var nm11 = '';
    var g11 = window.ZAHAR_PROFILE && window.ZAHAR_PROFILE.get ? window.ZAHAR_PROFILE.get() : null;
    if (g11 && g11.name) nm11 = (g11.patronym ? g11.name + ' ' + (g11.patronym.charAt(0).toUpperCase() + g11.patronym.slice(1)) : g11.name); /* №95-5, №96-4 */
    if (!nm11 && window.__zaharGuestName) nm11 = String(window.__zaharGuestName);
    x = String(x).replace(/\{N\}/g, nm11 || 'сударь').replace(/\{A\}/g, nm11 || 'сударь');
    if (g11 && (g11.gender || '').toLowerCase().charAt(0) === 'ж') {
      x = x.replace(/сударь/g, 'сударыня').replace(/Сударь/g, 'Сударыня');
    }
    /* №130: стражъ 3:1 — «сударь/сударыня» не докучаетъ: трижды по имени, четвертое какъ есть */
    try {
      var _c130 = 0;
      x = String(x).replace(/[Сс]удар(?:ыня|ь)(?![а-яёА-ЯЁ])/g, function (m130) {
        _c130++;
        return (nm11 && _c130 % 4 !== 0) ? nm11 : m130;
      });
    } catch (e130b) {}
    /* №139А п.4: вырезка капельныхъ предложений при свежемъ морозномъ флагѣ (t<-3, 12 сек.) */
    try {
      var _dripTs139 = window.__zaharNoDrip139 || 0;
      var _dripT139 = null;
      try { if (typeof window.zaharRealTemp === 'function') { var _rt139 = window.zaharRealTemp(); if (typeof _rt139 === 'number') _dripT139 = _rt139; } } catch (eDt139) {}
      var _dripOn139 = (_dripTs139 && (Date.now() - _dripTs139) < 12000) || (_dripT139 !== null && _dripT139 < -3);
      if (_dripOn139 && /кап[еѣ]л[иь]/i.test(x)) {
        var _parts139 = String(x).split(/(?<=[.!?]\s+)/);
        var _kept139 = [];
        for (var _pi139 = 0; _pi139 < _parts139.length; _pi139++) if (!/кап[еѣ]л[иь]/i.test(_parts139[_pi139])) _kept139.push(_parts139[_pi139]);
        var _out139 = _kept139.join('');
        if (_out139.trim()) x = _out139;
      }
    } catch (eDr139) {}
    /* №116-3b: имя строго одинъ разъ за ответъ */
    x = (typeof window.__zaharDedupeName116 === 'function' ? window.__zaharDedupeName116 : function (sX116) { return sX116; })(x);
    /* №103 эт.11-фикс: дедуп узнаваній — ежели въ выходѣ болѣе одной реплики
       узнаванія (стражъ + слой въ суммѣ), оставляемъ только первую */
    var outD11 = String(x);
    if (/(возвращені|не хворат|Добраго)/.test(outD11)) {
      var sentsD11 = [], bufD11 = '', iD11 = 0, chD11 = '';
      for (iD11 = 0; iD11 < outD11.length; iD11++) {
        chD11 = outD11.charAt(iD11); bufD11 += chD11;
        if ((chD11 === '.' || chD11 === '!' || chD11 === '?') && (iD11 + 1 >= outD11.length || outD11.charAt(iD11 + 1) === ' ')) { sentsD11.push(bufD11); bufD11 = ''; }
      }
      if (bufD11.trim()) sentsD11.push(bufD11);
      var seenD11 = false, keptD11 = [];
      for (var jD11 = 0; jD11 < sentsD11.length; jD11++) {
        if (/(возвращені|не хворат|Добраго)/.test(sentsD11[jD11])) {
          if (seenD11) continue; seenD11 = true;
        }
        keptD11.push(sentsD11[jD11]);
      }
      x = keptD11.join(' ').replace(/\s{2,}/g, ' ').trim();
    }
    /* №107: слой спросил имя — пост-вопросъ «величать, кстати» лишній */
    if (/представьтесь|звать-величать/i.test(x)) { x = x.replace(/\s*Как вас величать, кстати\?/g, ''); }
    /* эт.12в №189в: ядро ответа для «повтори» + контекстъ родни + флагъ чистой линіи */
    try {
      var _lowX = String(x).toLowerCase();
      if (!/(не\s+припомню|не\s+расслышалъ|не\s+разобралъ|не\s+понялъ|повторите|переспросите|повторяйте|поправьте|отбейте|уже\s+разсказывалъ)/.test(_lowX) && String(x).length > 15) {
        window.__zaharLastCore11 = String(x);
        window.__zaharLastGoodOut151 = String(x); /* №151 */
      }
      /* №151: добротный выходъ для «повтори» — фильтръ заглушекъ + запасной страж «уже разсказывалъ» */
      if (String(x).length > 15 && !/не\s+припомню|не\s+расслышалъ|не\s+разобралъ|не\s+понялъ|повторите|переспросите|повторяйте|поправьте|отбейте/.test(_lowX) && String(x).toLowerCase().indexOf('уже разсказывал') < 0) {
        window.__zaharLastGoodOut151 = String(x);
      }
      if (/давыдъ венедиктовичъ/.test(_lowX)) window.__zaharFamCtx = { k: 'father', t: Date.now() };
      if (/елена игнатовна/.test(_lowX)) window.__zaharFamCtx = { k: 'mother', t: Date.now() };
      if (/помехи не грызут линию/i.test(_lowX)) window.__zaharLinkT189 = (window.__zaharTurn59e || 0);
      /* эт.12з: нить вѣры/Деда Мороза — «значитъ не вѣришь» идётъ по ней, не въ словарь */
      try { if (/(богомолец|Дедушка Морозъ|Морозко|заутренѣ|Творца почитаю|сказочнаго дѣда)/.test(_lowX)) window.__zaharBeliefCtx = (window.__zaharTurn59e || 0); } catch (eBel189) {}
    } catch (eCore189) {}
      /* №95-4: мягкій зимній санитайзер — при слабомъ морозѣ не пугаемъ лютой стужей */
    try {
      var _t95o = (typeof window.zaharRealTemp === 'function') ? window.zaharRealTemp() : null;
      if (_t95o !== null && !isNaN(_t95o) && _t95o > -16 && !/Теплѣе обычнаго|Мягкій нынчѣ денёкъ|мѣсяца въ Барнаулѣ благодать/.test(x)) {
        x = String(x)
          .replace(/На двор[ѣе] морозъ/g, 'На дворѣ снѣжокъ похрустываетъ, зимній свѣжій денекъ')
          .replace(/на двор[ѣе] морозъ/g, 'на дворѣ снѣжокъ похрустываетъ, зимній свѣжій денекъ')
          .replace(/[Мм]орозъ трескуч[а-яёіѣ]*/g, function (mm) { return mm.charAt(0) === 'М' ? 'Морозецъ' : 'морозецъ'; })
          .replace(/[Сс]тужа злод[еѣ]йка/g, function (mm) { return mm.charAt(0) === 'С' ? 'Морозецъ' : 'морозецъ'; })
          .replace(/[Лл]ютый мороз/g, function (mm) { return mm.charAt(0) === 'Л' ? 'Морозецъ' : 'морозецъ'; }).replace(/Стужа\s+нынче/g, 'Морозецъ нынче').replace(/стужа\s+нынче/g, 'морозецъ нынче') /* №138 */
          .replace(/([Чч])ернила[^.,;!?]{0,40}(?:замерзаютъ|густѣютъ)/g, function (mm, cc) { return cc === 'Ч' ? 'Чернила не густѣютъ' : 'чернила не густѣютъ'; });
      }
    } catch (eSan95) {}
    /* №98 1d: климат-заметка въ ответѣ — морозные хвосты вырезаются */
    try {
      if (/Теплѣе обычнаго|Мягкій нынчѣ денёкъ|Небывалая мягкость|въ Барнаулѣ благодать/.test(x)) {
        var _parts98 = String(x).split(/([.!?]\s*)/);
        var _out98s = [];
        for (var _pi98 = 0; _pi98 < _parts98.length; _pi98 += 2) {
          var _sent98 = _parts98[_pi98] || '', _sep98 = _parts98[_pi98 + 1] || '';
          if (_pi98 > 0 && _sent98.length < 120 && _sent98.indexOf('°С') < 0 && /(?:[Мм]ороз|стуж[ау]|Стужа)/.test(_sent98)) continue;
          _out98s.push(_sent98 + _sep98);
        }
        x = _out98s.join('').replace(/\s{2,}/g, ' ');
      }
    } catch (eSan98) {}
    /* №118 Блок5.5/5.3: пост-фильтры (зачинъ новостей и дубль заглавія) */
    try {
      x = String(x).replace(/^Говорить(\s*[—-])/i, 'Говорятъ$1');
      x = String(x).replace(/^([^\n]{1,24}?)\s*[—-]\s*(.+)$/, function (m118d, w1, rest) {
        function _kf118(w) { var g = String(w).toLowerCase().match(/[а-яёіѣ]+/); return g ? g[0].replace(/ё/g,'е').replace(/і/g,'и').replace(/[ъь]/g,'') : ''; }
        var _k1 = _kf118(w1), _k2 = _kf118(String(rest).split(/\s+/)[0]);
        return (_k1 && _k1 === _k2) ? String(rest) : m118d;
      });
    } catch (ePF118) {}
  } catch (eO11) {}
  return x;
}
var NUMW11 = { 'один': 1, 'одна': 1, 'два': 2, 'две': 2, 'три': 3, 'четыре': 4, 'пять': 5, 'шесть': 6, 'семь': 7, 'восемь': 8, 'девять': 9, 'десять': 10, 'полтора': 1.5 };
var FISHSET11 = [['налим','налим'],['налив','налим'],['щук','щука'],['судак','судак'],['окун','окунь'],['лещ','лещ'],['сорог','сорога'],['чебак','сорога'],['плотв','плотва'],['елец','елец'],['язь','язь'],['язя','язь'],['карас','карась'],['пеляд','пелядь'],['стерляд','стерлядь'],['осетр','осетр'],['нельм','нельма'],['муксун','муксун'],['хариус','хариус'],['таймен','таймень'],['сазан','сазан'],['ерш','ерш']];
var NEREST11 = (window.ZAHAR_SHELVES && window.ZAHAR_SHELVES.NEREST11) || {};
var MON11 = ['январь','февраль','мартъ','апрель','май','іюнь','іюль','августъ','сентябрь','октябрь','ноябрь','декабрь'];
var SELFQ11 = { 'рыбалка': 'Какъ тамъ клѣвъ-то, {N}? Вы къ Оби ходите — изложите, я въ тетрадку запишу.', 'охота': 'На охоту сходитѣ ли, {N}? Ружье ваше — какъ оно, собралось?', 'погода': 'Какъ погода у васъ нынчѣ, {N}? На станціи у насъ приборы — сравнить не с чемъ.', 'чай': 'Къ «Сибирскому взвару» заглядывали, {N}? Мне бы вѣсточку оттудя.', 'служба': 'Какъ служба ваша, {N}? Нѣтъ ли новостей съ мѣста.', 'город': 'Что въ городѣ нынчѣ слыхали, {N}? Пристань да лесопилка — какъ тамъ дѣло?', 'природа': 'Луну да погоду наблюдали, {N}? У аппарата вѣсточки не было.' };
/* №130: родство депеши — самозапрос молчит, когда гость самъ заговорилъ о темы; погода — whitelist */
/* === №132 (4.12.2026): заглушка по веткамъ (пулы phrases v40): garble — рваная депеша (послѣ чистки токеновъ нѣтъ);
   lex — внятная съ вопросомъ; idle — внятная безъ вопроса, внѣ темъ. Пуловъ нѣтъ — прежній notFound, того нѣтъ — текстъ-страж. === */
function zaharMissRep132(q) {
  try {
    var P = window.ZAHAR_PHRASES || {};
    var s = String(q || '').toLowerCase().replace(/[ёѣ]/g, 'е').replace(/[^а-яa-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
    /* №135: детерминизмъ на 30 сек — повторный проходъ по той же депеше возвращаетъ ту же реплику (дедупъ ленты гаситъ вторую запись) */
    try {
      if (window.__zaharMissCache135 && window.__zaharMissCache135.k === s &&
          Date.now() - window.__zaharMissCache135.t < 30000) return window.__zaharMissCache135.r;
    } catch (eC135) {}
    var toks = s.split(' ').filter(function (t) { return t.length >= 3 && /[аеиоуыэюя]/.test(t); }); /* №132: безъ гласной — не слово (мусоръ на линіи) */
    var pool = 'notFoundIdle';
    if (!toks.length) pool = 'notFoundGarble';
    else if (/[?]\s*$/.test(String(q || '').trim()) || /(?:^|\s)(?:что|как|какой|какая|какое|где|когда|почему|зачем|сколько|кто|который|можно ли|есть ли)(?![а-яa-z])/.test(s) || (!/[?]/.test(s) && /(?:^|[^а-я])(?:расскажи\s+про|растолкуй|что\s+знаешь\s+про|кто\s+такой|что\s+такое)(?:\s|$)/i.test(s))) pool = 'notFoundLex';
        /* №96-3а: единый индексъ знаній — прежде отказной вѣтки (однозначные запросы не отвергаются) */
    try {
      var _M96i = window.ZAHAR_MEMORY15;
      if (_M96i && typeof _M96i.indexAsk96 === 'function') {
        var _ix96 = _M96i.indexAsk96(q);
        if (_ix96) {
          var _ixr96 = fillN11(String(_ix96));
          if (window.ZAHAR_USER_GENDER === 'f') _ixr96 = femizeOut(_ixr96);
          try { window.__zaharMissCache135 = { k: s, t: Date.now(), r: _ixr96 }; } catch (eIx96b) {}
          try { window.__zaharDictAns96 = true; } catch (eD97a) {}
          return _ixr96;
        }
      }
    } catch (eIx96) {}
    /* №99: пустой отказъ безъ вопроса — отдаёмъ семантическому роутеру (модель USER2-small-ONNX):
       бесвопросные реплики вроде «На душе муторно» уходятъ въ эмоциональные темы,
       вопросы «кто такой / что такое» остаются въ живыхъ отказахъ NOT_FOUND_PERSONA_190 */
    if (pool === 'notFoundIdle' && typeof window.zaharEmbedRank === 'function') return null;
    /* №96-3б: живой отказъ въ образѣ — notFoundLex прежде общего пула */
    if (pool === 'notFoundLex') {
      try {
        var _P96n = window.ZAHAR_PHRASES;
        if (_P96n && _P96n.NOT_FOUND_PERSONA_190 && _P96n.NOT_FOUND_PERSONA_190.length) {
          var _nfp96 = _P96n.NOT_FOUND_PERSONA_190;
          var _ni96 = (typeof window.__zaharNfpIdx96 === 'number') ? window.__zaharNfpIdx96 : -1;
          var _r96p = _nfp96[(_ni96 + 1) % _nfp96.length];
          window.__zaharNfpIdx96 = (_ni96 + 1) % _nfp96.length;
          _r96p = fillN11(_r96p);
          if (window.ZAHAR_USER_GENDER === 'f') _r96p = femizeOut(_r96p);
          try { window.__zaharMissCache135 = { k: s, t: Date.now(), r: _r96p }; } catch (eNfp96b) {}
          window.zaharStamp121('lex'); return _r96p;
        }
      } catch (eNfp96) {}
    }
    var src = (P[pool] && P[pool].length) ? P[pool] : (P.notFound && P.notFound.length ? P.notFound : null);
    if (src) {
      /* №135: имя при рожденiи — текстъ одинаковъ на всехъ ступеняхъ цепи, дедупу нечемъ размѣняться */
      var r135 = src[(Math.random() * src.length) | 0];
      try {
        r135 = fillN11(r135);
        if (window.ZAHAR_USER_GENDER === 'f') r135 = femizeOut(r135);
        else if (window.ZAHAR_USER_NAME && /(?:(?:^|[^а-я])судар)/.test(r135)) r135 = r135.replace(/судар[яюёемй]+|сударь/g, String(window.ZAHAR_USER_NAME));
      } catch (eN135) {}
      try { window.__zaharMissCache135 = { k: s, t: Date.now(), r: r135 }; } catch (eC135b) {}
      return r135;
    }
  } catch (eM132) {}
  return 'Сіе внѣ моей компетенціи, сударь. Извольте спросить о другомъ словѣ.';
}
var RELEV130 = { 'рыбалка': /рыбал|кл[еѣ]в|улов|удоч|затон|оби|щук|налим|окун/i, 'охота': /охот|ружь|бердан|гильз|дроб|промысл|тайг/i, 'чай': /чай|самовар|взвар/i, 'служба': /служб|жалован|контор|шеф|смен|аппарат/i, 'город': /город|лесопилк|пристан|базар|ярмарк|улиц/i, 'природа': /лун|зв[её]зд|тайг|белк|птиц/i };
function zaharRelev130(topic, s) { try { if (!topic || topic === 'погода' || !RELEV130[topic]) return false; return RELEV130[topic].test(String(s || '')); } catch (eR130) { return false; } }
var __turn11 = 0, __lastQ11 = '', __lastQT11 = 0, __greet11 = false, __recog11 = false, __selfq11 = false;

function zaharDictFish103(w) {
  try {
    if (typeof ZAHAR_DICT_FILE !== 'undefined' && ZAHAR_DICT_FILE) {
      for (var i = 0; i < ZAHAR_DICT_FILE.length; i++) if (ZAHAR_DICT_FILE[i].w === w) return ZAHAR_DICT_FILE[i].d || '';
    }
  } catch (eDF11) {}
  return '';
}
function pf189(kg) { /* №99: фунты цифрой съ запятой */ var f = Math.round((kg / 0.409512) * 10) / 10; return String(f).replace('.', ','); }
function zaharWeight11(low) {
  if (/(\d+)\s*[а-яёa-z]\s*(\d+)\s*(?:к(?:и|о)л+о?г?рам+[а-яё]*|кило(?![а-яё])|кг\.?|фунт[а-яё]*|пуд[а-яё]*|грам+[а-яё]*|гр\.?)/i.test(String(low || ''))) return { ask: true };
  var m = low.match(/(\d+(?:[.,]\d+)?|один|одна|два|две|три|четыре|пять|шесть|семь|восемь|девять|десять|полтора)\s*(к(?:и|о)л+о?г?рам+[а-яё]*|кило|кг\.?|фунт[а-яё]*|пуд[а-яё]*|грам+[а-яё]*|гр\.?)/);
  if (!m) return /(?:^|[^а-яё])на\s+фунт[а-яё]*/i.test(low) ? { kg: 0.409512, txt: 'фунтъ (около 0,4 кг.)' } : null;
  var n = parseFloat(m[1].replace(',', '.')) || NUMW11[m[1]] || 0;
  if (!n) return null;
  var u = m[2], kg = 0, txt = '';
  if (/^(?:кил|кг|кол|коло)/.test(u)) { kg = n; txt = m[1] + ' кг. (около ' + pf189(kg) + ' фунтовъ)'; }
  else if (u.indexOf('фунт') >= 0) { kg = n * 0.409512; txt = m[1] + ' фунтовъ (около ' + (Math.round(kg * 10) / 10) + ' кг.)'; }
  else if (u.indexOf('пуд') >= 0) { kg = n * 16.3805; txt = m[1] + ' пудовъ (около ' + Math.round(kg) + ' кг.)'; }
  else if (u.indexOf('грамм') >= 0) { kg = n / 1000; txt = m[1] + ' граммовъ'; }
  else { kg = n; txt = m[1] + ' кг.'; }
  return { kg: kg, txt: txt };
}
function zaharStationKnown11() {
  try { if (window.__zaharStationSaid103) return true; } catch (eS11a) {}
  try {
    var nm11 = String(window.__zaharGuestName || window.__zaharName || '').trim();
    var k11 = nm11 ? ('zahar_guest_' + nm11.replace(/[^а-яёa-z]/gi, '').toUpperCase()) : 'zahar_guest__temp';
    var raw11 = localStorage.getItem(k11);
    if (raw11) { var p11 = JSON.parse(raw11); if (p11 && p11.station) return true; }
  } catch (eS11b) {}
  return false;
}
function prePick103(pool) { try { return prePick11(pool); } catch (ePP11) { return Array.isArray(pool) ? pool[0] : ''; } }
/* === №103 эт.11-фикс: помощники оболочки — свои, чтобъ закрытые скоупы не мѣшали === */
var PRIV11 = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.PRIV11) || [];
var TIRED11 = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.TIRED11) || [];
var RECOG11 = { v2: 'Съ возвращеніемъ, {N}. Аппаратъ безъ дѣла не стоялъ — а я въ тетрадку заглянулъ: вы уже бывали.', v3: 'Въ третий разъ, {N} — радъ слышать. Телеграфная нить межъ нами, вижу, надолго.', v5: 'Вашихъ депешъ ждали, {N}: аппаратъ безъ васъ скучаетъ.', long: 'Долго васъ не было въ проводѣ, {N}. Провода цѣлы, и я тоже — извольте.' };
/* === №121 (3.12.2026): правило тишины — покуда собеседника не было полдня и боле, за аппаратомъ сидѣлъ сменщикъ Черныхъ, а Захаръ почивалъ; легитимно — казённой комнатой черезъ стенку. === */
var SIL121_S = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.SIL121_S) || []; /* №158: разгрузка SIL121_S — пул въ phrases */
var SIL121_M = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.SIL121_M) || []; /* №158: разгрузка SIL121_M — пул въ phrases */
var SIL121_L = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.SIL121_L) || []; /* №158: разгрузка SIL121_L — пул въ phrases */
function zaharSilence121(g) {
  try {
    if (!g || !g.visitsLog || !g.visitsLog.length) return null;
    var prev = g.visitsLog[g.visitsLog.length - 2];
    if (!prev || !prev.t) return null;
    var h = (Date.now() - prev.t) / 36e5;
    if (h < 6) return null;
    var pool = (h < 24) ? SIL121_S : (h < 96) ? SIL121_M : SIL121_L;
    var s = __zDeck156(pool);
    s = s.replace(/\{N\}/g, window.ZAHAR_USER_NAME || 'сударь');
    try { console.info('№121: тишина ' + Math.round(h) + ' ч. — Захар отдыхалъ, сменщикъ Черныхъ при аппаратѣ'); } catch (eL121) {}
    return s;
  } catch (e121) { return null; }
}
var ID11 = ['Захаръ Давыдовичъ Кузнецовъ, девятнадцати лѣтъ отъ роду, младшій телеграфистъ барнаульской станціи. Служу неполный годъ; очки ношу, усы отращиваю съ подкрутомъ — покуда безуспѣшно. Извольте спрашивать, {N}. А васъ какъ звать-величать?','Я — Захаръ Кузнецовъ. Служу на телеграфѣ неполный годъ, толкую слова, читаю фантастиковъ и мечтаю объ автоматическомъ аппаратѣ безъ проводовъ. Чемъ могу услужить, {N}? А васъ какъ звать-величать?','Кузнецовъ Захаръ Давыдовичъ, къ вашимъ услугамъ, {N}. Телеграфъ — мое дѣло, рыбалка — отдохновеніе, книги господина Верна — пища для головы. А васъ какъ звать-величать?'];
/* №107: сезонность статей — щукѣ въ перволѣдье своя пора */
function zaharSeason103(_fishS, _artS) {
  try {
    var _moS = new Date().getMonth() + 1;
    if ((/щук/.test(_fishS) || /щук/.test(String(_fishS))) && (_moS === 12 || _moS === 1 || _moS === 2) && /по осени/.test(_artS)) {
      var _seS = { 12: 'Перволѣдье — самая пора.', 1: 'Зимой на живца — самый жоръ.', 2: 'Послѣдній месяцъ перволѣдья — бери покуда.' }[_moS];
      return _artS.replace(/по осени[^.]*\./, _seS);
    }
  } catch (eSS) {}
  return _artS;
}
function fillN11(x) {
  try {
    if (Array.isArray(x)) x = __zDeck156(x);
    var nm11 = '';
    if (window.ZAHAR_PROFILE && window.ZAHAR_PROFILE.get) { var p11 = window.ZAHAR_PROFILE.get(); if (p11 && p11.name) nm11 = (p11.patronym ? p11.name + ' ' + (p11.patronym.charAt(0).toUpperCase() + p11.patronym.slice(1)) : p11.name); /* №95-5, №96-4 */ }
    if (!nm11 && window.__zaharGuestName) nm11 = String(window.__zaharGuestName);
    return String(x).replace(/\{N\}/g, nm11 || 'сударь').replace(/\{A\}/g, nm11 || 'сударь');
  } catch (eFN11) { return String(x); }
}
function prePick11(pool) { try { return Array.isArray(pool) ? __zDeck156(pool) : ''; } catch (ePP12) { return ''; } }
/* №139А: ротаторъ пуловъ съ анти-повторомъ (_l139) */
function rot139(pool, fb) {
  var _p = (Array.isArray(pool) && pool.length) ? pool : fb;
  if (!Array.isArray(_p) || !_p.length) return '';
  try {
    var _last = (typeof _p._l139 === 'number') ? _p._l139 : -1;
    var _i = __zDeckIdx156(_p);
    if (_i === _last) _i = (_i + 1) % _p.length;
    _p._l139 = _i;
    return _p[_i];
  } catch (eR139) { return _p[0]; }
}

function zaharDayIso11(v) {
  var m = String(v || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return v;
  var mo = ['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
  return (+m[3]) + '-е ' + mo[(+m[2]) - 1];
}
function zaharOuterInstall11() {
  if (window.__zaharOuter11) return true;
  if (typeof window.ZAHAR_ASK !== 'function') return false;
  window.__zaharOuter11 = true;
  var _inner11 = window.ZAHAR_ASK;
  var wr11 = function (q11) {
    /* эт.11-фикс: повторный вход оболочки (двойная обертка) — сразу внизъ, pre/post не задваиваются */
    if (window.__zaharInOuter11) return _inner11(q11);
    window.__zaharInOuter11 = true;
    var pre11 = null;
    try { pre11 = zaharOuterPre103(q11); } catch (eP11) { console.warn('[zahar_chat] pre103 сбой: ' + eP11.message); }
    if (pre11) {
      if (typeof pre11.then === 'function') { /* №174: обещаніе изъ pre103 — дожидаемся честно, не въ строку */
        return pre11.then(function (p11v) {
          if (p11v) {
            try {
              var o11c = zaharOuterPost103(q11, p11v);
              var o11f = (o11c !== undefined && o11c !== null) ? o11c : p11v;
              try { if (typeof window.zaharLampProcess119 === 'function') window.zaharLampProcess119(q11, o11f); } catch (eL174p) {}
              window.__zaharInOuter11 = false;
              return o11f;
            } catch (eQ174p) { window.__zaharInOuter11 = false; return p11v; }
          }
          var r174p = null;
          try { r174p = _inner11(q11); } catch (eX174p) { window.__zaharInOuter11 = false; throw eX174p; }
          if (r174p && typeof r174p.then === 'function') {
            /* №179 (1.6): Promise-lock въ вложенной ветке — флагъ до завершения промиса */
            return r174p.then(function (x174p) { window.__zaharInOuter11 = false; try { var o174p = zaharOuterPost103(q11, x174p); return (o174p !== undefined && o174p !== null) ? o174p : x174p; } catch (eQ174pp) { return x174p; } })
              .catch(function (e174p) { window.__zaharInOuter11 = false; throw e174p; });
          }
          window.__zaharInOuter11 = false;
          try { var o174pb = zaharOuterPost103(q11, r174p); return (o174pb !== undefined && o174pb !== null) ? o174pb : r174p; } catch (eQ174p2) { return r174p; }
        });
      }
      window.__zaharInOuter11 = false; try { var o11c = zaharOuterPost103(q11, pre11); var o11f = (o11c !== undefined && o11c !== null) ? o11c : pre11; try { if (typeof window.zaharLampProcess119 === 'function') window.zaharLampProcess119(q11, o11f); } catch (eL144) {} return o11f; } catch (eQ13) { return pre11; } }
    var r11;
    try { r11 = _inner11(q11); } catch (eX11) { window.__zaharInOuter11 = false; throw eX11; }
    if (r11 && typeof r11.then === 'function') {
      /* №179 (1.6): Promise-lock — флагъ держится до завершения промиса (параллельный вызов не входитъ повторно) */
      return r11.then(function (x11) { window.__zaharInOuter11 = false; try { var o11 = zaharOuterPost103(q11, x11); return (o11 !== undefined && o11 !== null) ? o11 : x11; } catch (eQ11) { return x11; } })
        .catch(function (e11) { window.__zaharInOuter11 = false; throw e11; });
    }
    window.__zaharInOuter11 = false;
    try { var o11b = zaharOuterPost103(q11, r11); return (o11b !== undefined && o11b !== null) ? o11b : r11; } catch (eQ12) { return r11; }
  };
  wr11.__zaharOuter11Fn = true;
  window.ZAHAR_ASK = wr11;
  console.info('[zahar_chat] внешняя оболочка эт.11-фикс надъ слоемъ: тетрадь видитъ всѣ депеши');
  return true;
}
window.ZAHAR_FBK_142 = {
  ICE_CREAM_WINTER_140: (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.ICE_CREAM_WINTER_140) || null,
  ICE_CREAM_WARM_140: (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.ICE_CREAM_WARM_140) || null, /* №169: текстъ въ zahar_phrases.js */
  BIBLE_140: (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.BIBLE_140) || null,
  ICE_HOLE_140: (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.ICE_HOLE_140) || null,
  STUDY_FURTHER_140: (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.STUDY_FURTHER_140) || null,
  MUSHROOMS_LIST_140: (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.MUSHROOMS_LIST_140) || null,
  PROFESSIONS_LIST_140: (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.PROFESSIONS_LIST_140) || null,
  MAG_STORM_SOON_140: (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.MAG_STORM_SOON_140) || null,
  ALCOHOL_142: (window.ZAHAR_SHELVES && window.ZAHAR_SHELVES.ALCOHOL_142) || null /* №169: текстъ на полке (Морзе целъ) */
};
try { if (window.ZAHAR_PHRASES && window.ZAHAR_SHELVES && window.ZAHAR_SHELVES.ALCOHOL_142) window.ZAHAR_PHRASES.ALCOHOL_142 = window.ZAHAR_SHELVES.ALCOHOL_142; } catch (eCan169) {} /* №169: алкоголь на полке */
;
/* эт.11-фикс: оболочка всегда поверхъ стража и слоя — при любомъ порядке загрузки */
window.zaharOuterEnsure11 = function () {
  try {
    if (window.ZAHAR_ASK && window.ZAHAR_ASK.__zaharOuter11Fn) return true;
    /* №142: блокировка №135 снята — wr11 ставится ПОВЕРХЪ всѣхъ слоевъ (zahar_log.js, zahar_custom.js,
       zahar_conflicts.js, zahar_lex.js, zahar_embed.js) при любомъ порядкѣ загрузки въ index.html.
       Обертка честно оборачиваетъ текущую ZAHAR_ASK — депеши проходятъ сквозь каждій слой. */
    if (typeof window.ZAHAR_ASK !== 'function') return false;
    window.__zaharOuter11 = false;
    try { window.__zaharOuter11Ever = true; } catch (eE11c) {}
    return zaharOuterInstall11();
  } catch (eE11) { return false; }
};
/* эт.12в №29: пулы откликовъ после новостей и чистой линіи (утв. Max) */
var NEWS_REACT189 = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.NEWS_REACT189) || [];
var LINK_T5_189 = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.LINK_T5_189) || [];

/* эт.12д.1 — пулы утвержд. Max, вшито дословно */
var NB_PU_OUT189 = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.NB_PU_OUT189) || []; /* №158: разгрузка NB_PU_OUT189 — пул въ phrases */
var NB_PU_WD189 = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.NB_PU_WD189) || []; /* №158: разгрузка NB_PU_WD189 — пул въ phrases */
var NB_PU_GUN189 = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.NB_PU_GUN189) || []; /* №158: разгрузка NB_PU_GUN189 — пул въ phrases */
/* №160: каноническій пулъ Захара о собственномъ ружьѣ — безъ советовъ покупателю (те идутъ въ отдельномъ пулѣ) */
var _zaharNoGun160 = [
  'Ружья покаместъ нѣтъ, {N} — коплю съ жалованія, въ кисетѣ пятаки отсиживаются. Къ Пасхѣ, дастъ Богъ, на тульскую двустволку али берданку наберу!',
  'Гдѣ тамъ, {N} — съ моимъ жалованіемъ въ двадцать пять рублей ружье еще не нажилъ: пятакъ къ пятаку въ копилку складываю, покуда безъ ружья хожу.',
  'Не купилъ еще, {N}: все пятаки на ружье откладываю, да покаместъ маловато будетъ — мечтаю о тульской двустволкѣ шестнадцатаго калибра!'
];

var NB_GUN_BOUGHT138 = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.NB_GUN_BOUGHT138) || []; /* №158: разгрузка NB_GUN_BOUGHT138 — пул въ phrases */
var NB_PU_BAIT189 = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.NB_PU_BAIT189) || []; /* №158: разгрузка NB_PU_BAIT189 — пул въ phrases */
var NB_PU_TACKLE189 = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.NB_PU_TACKLE189) || []; /* №158: разгрузка NB_PU_TACKLE189 — пул въ phrases */
var BH_PRE189 = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.BH_PRE189) || []; /* №158: разгрузка BH_PRE189 — пул въ phrases */
var BH_POST189 = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.BH_POST189) || []; /* №158: разгрузка BH_POST189 — пул въ phrases */
function orth189(t) {
  try {
    var x = String(t || '');
    /* эт.12з №80: ять по 18 словамъ — къ границамъ слова, с сохранениемъ регистра */
    var _yatPairs = [['где','гдѣ'],['нет','нѣтъ'],['свет','свѣтъ'],['время','врѣмя'],['дело','дѣло'],['лето','лѣто'],['лес','лѣсъ'],['снег','снѣгъ'],['ветер','вѣтеръ'],['звезда','звѣзда'],['место','мѣсто'],['человек','человѣкъ'],['ответ','отвѣтъ'],['привет','привѣтъ'],['здесь','здѣсь'],['след','слѣдъ'],['хлеб','хлѣбъ'],['река','рѣка']];
    for (var _yp = 0; _yp < _yatPairs.length; _yp++) {
      var _yw = _yatPairs[_yp][0], _yr = _yatPairs[_yp][1];
      x = x.replace(new RegExp('(^|[^а-яёіѣА-ЯЁІѢ])' + _yw + '(?=$|[^а-яёіѣА-ЯЁІѢ])', 'g'), function (_mAll, _pre) {
        var _word = _mAll.slice(_pre.length);
        var _cap = _word.charAt(0) === _word.charAt(0).toUpperCase();
        return _pre + (_cap ? _yr.charAt(0).toUpperCase() + _yr.slice(1) : _yr);
      });
    }
    x = x.replace(/ё/g, 'е').replace(/Ё/g, 'Е');
    /* №98 2.2: новые ять-пары — дореформенная орфография */
    var _yat98b = [['неделя', 'недѣля'], ['белый', 'бѣлый'], ['север', 'сѣвер'], ['целый', 'цѣлый'], ['мера', 'мѣра'], ['вера', 'вѣра'], ['речь', 'рѣчь'], ['цвет', 'цвѣт'], ['тело', 'тѣло']];
    for (var _yp98 = 0; _yp98 < _yat98b.length; _yp98++) {
      var _yw98 = _yat98b[_yp98][0], _yr98 = _yat98b[_yp98][1];
      x = x.replace(new RegExp('(^|[^а-яёіѣА-ЯЁІѢ])' + _yw98 + '(?=$|[^а-яёіѣА-ЯЁІѢ])', 'g'), function (_mAll98, _pre98) {
        var _word98 = _mAll98.slice(_pre98.length);
        var _cap98 = _word98.charAt(0) === _word98.charAt(0).toUpperCase();
        return _pre98 + (_cap98 ? _yr98.charAt(0).toUpperCase() + _yr98.slice(1) : _yr98);
      });
    }
    x = x.replace(/равновес/g, 'равновѣс'); /* №98 2.2: равновесной -> равновѣсной */
    /* №98 2.2: -ого -> -аго, -его -> -яго (местоименные — не менять) */
    x = x.replace(new RegExp('(^|[^а-яёіѣА-ЯЁІѢ])([а-яёіѣ]+)(ого|его)(?=$|[^а-яёіѣА-ЯЁІѢ])', 'g'), function (m98o, pre98o, w98o, s98o) {
      var _w98o = (w98o + s98o).toLowerCase();
      if (/^(его|него|всего|этого|того|моего|своего|кого|чего|ничего|вашего|нашего|твоего)$/.test(_w98o)) return m98o;
      return pre98o + w98o + (s98o === 'ого' ? 'аго' : 'яго');
    });
    /* №98 2.2: -ые/-ие -> -ыя/-ія после суффиксовъ нн|ческ|ическ|ющ|ащ */
    x = x.replace(new RegExp('(^|[^а-яёіѣА-ЯЁІѢ])([а-яёіѣ]+(?:нн|ческ|ическ|ющ|ащ))(ые|ие)(?=$|[^а-яёіѣА-ЯЁІѢ])', 'g'), function (m98y, pre98y, w98y, s98y) {
      return pre98y + w98y + (s98y === 'ые' ? 'ыя' : 'ія');
    });
    x = x.replace(/([Ии])([аеоуюѣй])/g, function (m0, g1, g2) { return (g1 === 'И' ? 'І' : 'і') + g2; });
    x = x.replace(/([бвгджзклмнпрстфхцчшщ])(?=$|[\s.,!?;:»”)\]-])/g, '$1ъ');
    try { if (x !== String(t || '') && typeof window.__zaharBus2Mark126 === 'function') window.__zaharBus2Mark126('orth'); } catch (eO126) {} /* №126: узелъ Шины 2 */
    return x;
  } catch (eO189) { return String(t || ''); }
}
try { window.zaharOrth189 = orth189; } catch (eOx13) {}
/* №126 Блокъ 1: реестръ узловъ Шины 2 текущего хода — безъ дублей */
try {
  if (typeof window.__zaharBus2Mark126 !== 'function') {
    window.__zaharBus2Mark126 = function (node) {
      try {
        var a = window.__zaharBus2Nodes126 || (window.__zaharBus2Nodes126 = []);
        if (a.indexOf(node) < 0) a.push(node);
      } catch (eM126) {}
    };
  }
} catch (eM126i) {}
/* эт.12з №190: смена отчества — одиночным словом или инверсией; реплики утверждены */
var PAT_CHANGE190 = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.PAT_CHANGE190) || []; /* №158: разгрузка PAT_CHANGE190 — пул въ phrases */
/* эт.12з №190: вѣра — одна ветка (тексты brain.faith, утверждены) */
var FAITH190 = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.FAITH190) || [];
/* эт.13 №81: медицина — страховка (тексты утверждены) */
var APTEKA190 = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.APTEKA190) || []; /* №158: разгрузка APTEKA190 — пул въ phrases */
window.FAR_DATE_KLEV_190 = [
  'Экая затѣя, {N}: клѣвъ на такой отдаленный день не гадается — барометръ и тотъ лжетъ на три дня впередъ. Спросите наканунѣ, отмерю по чину.',
  'Далеко замахнулись, {N}: сводка клѣва живетъ суточно, а до того дня еще далеко — какъ вода встанетъ, такъ и ведомость переменится.',
  'На такой срокъ, {N}, и старожилы не гадаютъ: станетъ льдина или сойдетъ — кого знать. Пишите ближе къ дню, все разложу по полочкамъ.',
  'Ох, {N}, не угадать заранее, какая погода будетъ черезъ недѣлю — клѣвъ от нея весь и зависитъ. Спросите тогда.',
  'Такой дальній день, {N}, и алманахъ не предскажетъ — барометръ скромнѣе. Зайдите наканунѣ, сведу по чину.'
];
function zaharOffDays101(s) { /* №101 п.3: отстояніе даты въ депешѣ отъ сегодня (дней) */
  try {
    var m = String(s || '').match(/(?:^|[^а-я])(\d{1,2})\s+(?:числа\s+)?([а-яё]{3,})/);
    if (!m) return -1;
    var MON101 = { 'янв':0,'фев':1,'феб':1,'мар':2,'апр':3,'мае':4,'мая':4,'июн':5,'июл':6,'авг':7,'сен':8,'окт':9,'ноя':10,'дек':11 };
    var mi = -1, w = m[2].toLowerCase();
    for (var k in MON101) if (w.indexOf(k) === 0) { mi = MON101[k]; break; }
    if (mi < 0) return -1;
    var d = parseInt(m[1], 10); if (d < 1 || d > 31) return -1;
    var now = new Date(), t = new Date(now.getFullYear(), mi, d);
    if (t - now < -15 * 864e5) t = new Date(now.getFullYear() + 1, mi, d);
    return Math.round((t - now) / 864e5);
  } catch (eOd101) { return -1; }
}
  /* №102 п.1: Единый Диспетчер временных уточнений — уточнение у свежей темы не меняетъ темы */
  /* №137: подтема погодного вопроса — по тексту самой депеши (ветеръ/влажность/давленіе/осадки/градусы) */
  function _subFromQ137(q) {
    var s = String(q || '').toLowerCase().replace(/ё/g, 'е').replace(/ѣ/g, 'е').replace(/[ъь]/g, '');
    if (/(?:^|[^а-я])(?:в[еѣ]т[её]?ръ?|ветр|флюгер)/.test(s)) return 'wind';
    if (/(?:^|[^а-я])(?:влажн|гигрометр)/.test(s)) return 'hum'; /* №145: гигрометръ — къ влажности */
    if (/(?:^|[^а-я])(?:давлен|барометр|ртутн)/.test(s)) return 'pr';
    if (/(?:^|[^а-я])(?:осадк|сн[еѣ]г|дожд)/.test(s)) return 'prc';
    if (/(?:^|[^а-я])(?:градус|температур|тепло|холод|мороз)/.test(s)) return 'temp';
    return null;
  }

  /* №179 (1.5): флагъ __zaharChatHandled155 ставится только при непустомъ отвѣтѣ — пустыя и длинныя депеши не помечаются */
  function zaharTimeFollow102(q) {
    var _rTF179 = zaharTimeFollow102Body(q);
    if (_rTF179 && typeof _rTF179.then === 'function') {
      return _rTF179.then(function (_xTF179) { try { if (_xTF179 != null && String(_xTF179).length) window.__zaharChatHandled155 = true; } catch (eTF179) {} return _xTF179; });
    }
    try { if (_rTF179 != null && String(_rTF179).length) window.__zaharChatHandled155 = true; } catch (eTF179s) {}
    return _rTF179;
  }
  function zaharTimeFollow102Body(q) {
    try {
      var s = String(q || '').trim();
      if (!s || s.length > 60) return null;
      /* №110 п.2: локальные fill и holidayOnDate57 — въ этомъ IIFE ихъ нетъ (fill живётъ въ вложенномъ IIFE) */
      var fill = (typeof fillN11 === 'function') ? fillN11 : function (x) { return String(x || '').replace(/\{N\}/g, String(window.ZAHAR_USER_NAME || 'сударь')); };
      /* №157: локальный дублер фемизации — въ этомъ IIFE femizeOut не объявленъ (безъ него MAG-ветка молчитъ въ catch) */
      var femizeOut = (typeof femizeOut === 'function') ? femizeOut : function (s) {
        if (s === null || s === undefined) return s;
        if (window.ZAHAR_USER_GENDER !== 'f') return s;
        var out = String(s == null ? '' : s);
        var map = [['сударём','сударынёй'],['сударем','сударынёй'],['сударя','сударыню'],['сударю','сударыне'],['сударей','сударыней'],['сударь','сударыня']];
        for (var _iFz = 0; _iFz < map.length; _iFz++) out = out.split(map[_iFz][0]).join(map[_iFz][1]);
        return out.replace(/ {2,}/g, ' ');
      };
      var holidayOnDate57 = window.holidayOnDate57 || function (q) { return null; };
      var low = s.toLowerCase().replace(/ё/g, 'е').replace(/ѣ/g, 'е').replace(/[ъь]/g, '');
      /* №160: явная подтема въ вопросѣ перезаписываетъ старый замокъ __zaharWxTopic */
      try {
        var _wxk160t = null;
        if (/(?:^|[^а-я])(?:температур|градус)/.test(low)) _wxk160t = 'temp';
        else if (/(?:^|[^а-я])(?:влажн|гигрометр)/.test(low)) _wxk160t = 'hum';
        else if (/(?:^|[^а-я])(?:давлен|барометр)/.test(low)) _wxk160t = 'pr';
        else if (/(?:^|[^а-я])(?:осадк|снег|дожд)/.test(low)) _wxk160t = 'prc';
        else if (/(?:^|[^а-я])в[е]т[е]?р/.test(low)) _wxk160t = 'wind';
        if (_wxk160t) window.__zaharWxTopic = { k: _wxk160t, ts: Date.now(), turn: (window.__zaharTurn59e || 0) };
      } catch (eWx160t) {}
      /* №176: разбор новой подтемы вопроса — прежде проверки m: явное существительное подтемы (влажн|гигрометр|давлен|барометр|температур|градус|осадк|снег|дожд|ветер) не перебивается старым контекстомъ и словомъ «сейчас» */
      /* №127 Блокъ 3: полный вопросъ самъ ставитъ тему — слѣдующее «а вчера?» ведетъ къ дѣлу */
      try {
        var _w127 = low.match(/[а-яе]+/g) || [];
        var _tp127 = null;
        if (/(?:^|[^а-я])празник|(?:^|[^а-я])праздник/.test(low)) _tp127 = 'holiday';
        else if (_w127.indexOf('уровен') >= 0 || _w127.indexOf('оби') >= 0 || _w127.indexOf('река') >= 0 || _w127.indexOf('реки') >= 0 || _w127.indexOf('реке') >= 0 || _w127.indexOf('рекой') >= 0) _tp127 = 'river';
        else if (/(?:погод|пагод|градус|температур|осадк|давлен|влажн|в[еѣ]т[её]?ръ?|ветр)/.test(low)) _tp127 = 'weather'; /* №136: вѣтръ въ узорѣ */
        else if (/солнц|закат|восход/.test(low)) _tp127 = 'sun';
        else if (/лун/.test(low)) _tp127 = 'moon';
        else if (/(?:^|[^а-я])(?:какое число|какой день|дата)/.test(low)) _tp127 = 'date';
        if (_tp127) {
          var _old127 = window.__zaharTopicCtx102;
          var _sub127 = _subFromQ137(low) || ((_old127 && _old127.topic === _tp127 && (Date.now() - (_old127.ts || 0) < 180000)) ? (_old127.sub || 'general') : 'general'); /* №137: подтема — по тексту вопроса, не по наследству */
          window.zaharTopicCtxWrite(_tp127, _sub127, 'state-machine');
          /* №151: влажностная депеша — подтема всегда hum (прямая фиксация) */
          if (_tp127 === 'weather' && /(?:влажн|гигрометр)/.test(low)) window.__zaharTopicCtx102.sub = 'hum';
          if (/(?:давлен|ртутн|барометр)/.test(low)) window.__zaharTopicCtx102.sub = 'pr'; /* №152 */
          /* №176: депеша сама называетъ подтему — одноходовый слушатель и форс-флаг расходятся, старый контекстъ не скажется */
          if (_subFromQ137(low)) { window.__zaharListener125 = null; window.__zaharForceListener157 = false; }
        }
      } catch (eHook127) {}
      var m = low.match(/^(?:а\s+)?(?:на\s+|в\s+|во\s+)?(?:в?чера|позавчера|сегодня|нынче|завтра|послезавтра|ныне|с[еиію]\s+минуту|сейчас|теперь|сей\s+час|данный\s+момент|этот\s+день|сегодняшний\s+день|текущ[еи]й\s+день|на\s+следующей\s+недел[еи]|через\s+\d+\s+дн[яей]|в\s+(?:понедельник|вторник|среду|четверг|пятницу|субботу|воскресенье)|\d{1,2}\s+[а-яё]{3,12})(?:\s+(?:какой|какая|какое|был[аои]?|будет|ожидается|показывал|держал|стоял)){0,3}\s*[?!.,]*$/);
      /* №129 (18.12.2026): полный погодный вопросъ о вчера/завтра — подтема честно, далее рекурсія въ краткую нить;
         рѣчнάя, праздничная, лунная и солнечная темы задѣваются отступленіемъ; для завтра краткая нить промолчитъ — и страж 75 отзоветъ по чину */
      try {
        if (_tp127 === 'weather' && !m) {
          var _su129b = /давлен|ртутн|барометр/.test(low) ? 'pr' : (/(?:влажн|гигрометр)/.test(low) ? 'hum' : (/(?:осадк|дожд|сн[еѣ]г)/.test(low) ? 'prc' : (/(?:температур|градус|тепл|холод|мороз|жарк|подморозит|потепл)/.test(low) ? 'temp' : (/(?:в[еѣ]т[её]?ръ?|ветр|вѣтер)/.test(low) ? 'wind' : 'general'))));
          var _sd129 = /(?:^|[^а-я])позавчера/.test(low) ? -2 : (/(?:^|[^а-я])послезавтра/.test(low) ? 2 : (/(?:^|[^а-я])вчера/.test(low) ? -1 : (/(?:^|[^а-я])завтра/.test(low) ? 1 : ((/(?:ныне|с[еиію]\s+минуту|сейчас|теперь|сей\s+час|данный\s+момент|этот\s+день|сегодняшний\s+день|текущ[еи]й\s+день)/.test(low) && _su129b !== 'general') ? 0 : null))));
          if (_sd129 !== null) {
            var _su129 = /давлен|ртутн|барометр/.test(low) ? 'pr' : (/(?:влажн|гигрометр)/.test(low) ? 'hum' : (/(?:осадк|дожд|сн[еѣ]г)/.test(low) ? 'prc' : (/(?:температур|градус|тепл|холод|мороз|жарк|подморозит|потепл)/.test(low) ? 'temp' : (/(?:в[еѣ]т[её]?ръ?|ветр|вѣтер)/.test(low) ? 'wind' : 'general'))));
            window.zaharTopicCtxWrite('weather', _su129, 'state-machine');
            var _rSyn129 = zaharTimeFollow102((_sd129 === -1) ? 'а вчера?' : ((_sd129 === -2) ? 'а позавчера?' : ((_sd129 === 1) ? 'а завтра?' : ((_sd129 === 0) ? 'а сегодня?' : 'а послезавтра?')))); /* №176: «сейчас» — рекурсія въ «а сегодня?» */
            if (_rSyn129 != null) return _rSyn129;
          }
        }
      } catch (eSyn129) {}
      if (!m) return null;
      var ctx = window.__zaharTopicCtx102;
      /* №157: приоритет одноходового слушателя — прогретая шина жива всегда */
      try {
        var _fo157 = (window.__zaharForceListener157 === true);
        var _ls157f = window.__zaharListener125 || null;
        var _subL157f = (_ls157f && _ls157f.sub) ? String(_ls157f.sub) : null;
        var _exSub176 = _subFromQ137(low); /* №176: явная подтема депеши — сильнѣе слушателя и старого контекста */
        if (!_fo157 && _subL157f && (_subL157f === 'mag_storm' || _subL157f === 'moon_culm' || _subL157f === 'hum' || _subL157f === 'prec' || _subL157f === 'pr') && !_exSub176) _fo157 = true;
        if (_fo157 && _exSub176) { window.__zaharListener125 = null; window.__zaharForceListener157 = false; } /* №176: депеша сама называетъ подтему — слушатель расходится, контекстъ по депешѣ */
        else if (_fo157) {
          window.__zaharForceListener157 = false; /* №157: одноразовый — слушатель говоритъ на одном ходѣ */
          ctx = { topic: (_subL157f === 'moon_culm' ? 'moon' : 'weather'), sub: (_subL157f || 'general'), ts: Date.now(), turn: (window.__zaharTurn59e || 0) }; /* №158: слушатель кульминації — тема луны, не погода */
          window.zaharTopicCtxWrite(ctx && ctx.topic, ctx && ctx.sub, 'state-machine', ctx);
        }
      } catch (eFo157) {}
      if (!ctx || !ctx.topic) return null;
      /* №161: ходовый TTL — нить жива два хода; прежній временной рубежъ — запасной при отсутствіи хода */
      var _ttl161 = (window.__zaharTurn59e || 0) - (ctx.turn || 0);
      if (!(ctx.turn != null && _ttl161 >= 0 && _ttl161 <= 2) && !(ctx.turn == null && Date.now() - (ctx.ts || 0) < 180000)) return null;
      var off = null;
      if (/послезавтра/.test(low)) off = 2;
      else if (/завтра/.test(low)) off = 1;
      else if (/позавчера/.test(low)) off = -2;
      else if (/в?чера/.test(low)) off = -1;
      else if (/сегодня/.test(low)) off = 0;
      else if (/нынче/.test(low)) off = 0; /* №118 Блок3.2 */
      else if (/(?:ныне|с[еиію]\s+минуту|сейчас|теперь|сей\s+час|данный\s+момент|этот\s+день|сегодняшний\s+день|текущ[еи]й\s+день)/.test(low)) off = 0; /* №151: синонимы «сегодня» */
      else if (/на\s+следующей\s+недел/.test(low)) off = 8;
      else if (/через\s+(\d+)\s+дн/.test(low)) off = parseInt(low.match(/через\s+(\d+)\s+дн/)[1], 10);
      else if (/(?:^|[^а-я])в\s+(?:понедельник|вторник|среду|четверг|пятницу|субботу|воскресенье)/.test(low)) {
        var _wd102 = { 'понедельник': 1, 'вторник': 2, 'среду': 3, 'четверг': 4, 'пятницу': 5, 'субботу': 6, 'воскресенье': 0 };
        var _w102 = low.match(/(?:понедельник|вторник|среду|четверг|пятницу|субботу|воскресенье)/)[0];
        off = (_wd102[_w102] - (new Date()).getDay() + 7) % 7;
      } else {
        var _dm102 = low.match(/(\d{1,2})\s+([а-яё]{3,12})/);
        if (!_dm102) return null;
        var _dn102 = parseInt(_dm102[1], 10), _mn102 = -1;
        var _GEN102 = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
        var _xs102 = _dm102[2].replace(/[йя]$/, '');
        for (var _gi102 = 0; _gi102 < _GEN102.length; _gi102++) {
          if (_xs102 === _GEN102[_gi102].replace(/[я]$/, '') || (typeof zaharLev99 === 'function' && zaharLev99(_xs102, _GEN102[_gi102].replace(/[я]$/, '')) <= 1)) { _mn102 = _gi102; break; }
        }
        if (_mn102 < 0) return null;
        if (_dn102 < 1 || _dn102 > 31) return null;
        var _now102 = new Date(), _tgt102 = new Date(_now102.getFullYear(), _mn102, _dn102);
        off = Math.round((_tgt102.getTime() - new Date(_now102.getFullYear(), _now102.getMonth(), _now102.getDate()).getTime()) / 864e5);
        if (off < 0) { _tgt102.setFullYear(_tgt102.getFullYear() + 1); off = Math.round((_tgt102.getTime() - new Date(_now102.getFullYear(), _now102.getMonth(), _now102.getDate()).getTime()) / 864e5); }
      }
      if (off === null) return null;
      var far = off > 7, back = off < 0;
      var topic = ctx.topic, sub = ctx.sub || 'general';
      if (sub === 'prec') sub = 'prc'; /* №177: единый ключъ осадковъ — слушатели старыхъ сборокъ зовутъ осадки 'prec' */
      /* №154: сквозная стыковка — подтема погоды от слушателя Лампы-2 и активной нити (не сбрасывать въ общую сводку) */
      try {
        var _ls154 = window.__zaharListener125;
        var _ath154 = window.__zaharActiveThread154;
        var _lisSub154 = null;
        if (_ls154 && _ls154.route === 'weather' && _ls154.sub) _lisSub154 = String(_ls154.sub);
        if (!_lisSub154 && _ath154 && _ath154.route === 'weather' && _ath154.sub) _lisSub154 = String(_ath154.sub);
        if (_lisSub154 && (off === 0 || off === -1 || off === 1) && !/(?:давлен|барометр|ртутн|гигрометр|влажн|градус|температур|мороз|вѣтер|ветер|осадк|снѣг|дожд|измороз)/.test(low)) {
          var _canSub154 = String(_lisSub154);
          if (_canSub154 === 'prec') _canSub154 = 'prc'; /* №154: слушатель зоветъ осадки 'prec', чатъ — 'prc' */
          if (_canSub154 === 'pr' || _canSub154 === 'temp' || _canSub154 === 'hum' || _canSub154 === 'wind' || _canSub154 === 'prc' || _canSub154 === 'mag_storm' || _canSub154 === 'magnit' || _canSub154 === 'moon_culm' || _canSub154 === 'general') sub = _canSub154;
        }
      } catch (eDock154) {}
      /* №158: кульминація луны на завтра — по слушателю (moon_culm) — кульминация прежде магнитной бури и погоды */
      if ((topic === 'moon' || topic === 'weather') && sub === 'moon_culm' && /завтра/.test(low)) {
        try {
          try { window.__zaharLockSub146 = null; window.__zaharWxTopic = null; } catch (eCk158) {} /* №158: старый замок давления — в отбой */
          var _cr157 = null;
          try { _cr157 = zaharCulmReply136('кульминація луны завтра'); } catch (eCR157a) { _cr157 = null; }
          if (_cr157) {
            window.__zaharTail11 = false;
            try { if (window.zaharStamp121) window.zaharStamp121('chat'); } catch (eS157c) {}
            window.__zaharListener125 = null; window.zaharTopicCtxWrite(null, null, 'state-machine'); /* №158: одноходовый слушатель — гашение */
            return fill(_cr157);
          }
          window.__zaharListener125 = null; window.zaharTopicCtxWrite(null, null, 'state-machine'); /* №158: одноходовый слушатель — гашение */
          return fill('Кульминацію луны на завтра въ ведомостяхъ не насчиталъ, {N} — какъ таблицы при станціи обновятся, по полкамъ отыщу.');
        } catch (eMoon157) {}
      }
            if (topic === 'weather' && (sub === 'mag_storm' || sub === 'magnit') && /завтра/.test(low)) {
        try {
          var _mgq156 = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.MAG_FORECAST_QUIET_146 && window.ZAHAR_PHRASES.MAG_FORECAST_QUIET_146.length) ? window.ZAHAR_PHRASES.MAG_FORECAST_QUIET_146 : null;
          if (_mgq156) {
            window.__zaharTail11 = true;
            try { if (window.zaharStamp121) window.zaharStamp121('chat'); } catch (eMag156s) {}
            return fill(femizeOut(__zDeck156(_mgq156, 'MG156')));
          }
        } catch (eMag156) {}
      }
      /* №127 Блокъ 3: речная ветка — тетрадь прежде мостовъ; пустой деньъ — отводъ къ живой сводкѣ */
      if (topic === 'river' || /уровен|р[еи]к|оби/.test(low)) {
        var _rh127 = null;
        try { _rh127 = zaharRiverHistGet127(off); } catch (eRH127) {}
        if (_rh127) {
          var _wa127 = (off === -1) ? 'вчера' : ((off === -2) ? 'позавчера' : ((off === 0) ? 'нынчѣ' : ((off === 1) ? 'завтра' : ((off === 2) ? 'послезавтра' : (off < 0 ? 'в тотъ день' : 'на тотъ день')))));
          var _body127 = null;
          if (_rh127.level != null) _body127 = 'Обь въ Барнаулѣ ' + ((off === 0) ? 'держитъ' : 'держала') + ' ' + _rh127.level + ' ' + zaharCmWord127(_rh127.level);
          else if (_rh127.temp != null) _body127 = 'вода въ Оби ' + ((off === 0) ? 'держитъ' : 'держала') + ' ' + String(_rh127.temp).replace('.', ',') + '°С';
          if (_body127) {
            try { _tKeep102('river'); } catch (eTKR127) {}
            return fill(_wa127.charAt(0).toUpperCase() + _wa127.slice(1) + ', {N}: ' + _body127 + ' — изъ метеорной тетради.');
          }
        }
        if (topic === 'river') return null; /* мостовъ призовутъ — живая сводка отвѣтитъ */
      }
      function _tKeep102(tp, sb) { try { window.__zaharLastTopic97 = tp; window.zaharTopicCtxWrite(tp, sb || sub, 'state-machine'); } catch (eTK102) {} }
      function _noArch102(_subOv130) { /* №130-3: надстройка — общая сводка (sub='general') не приписывается термометру; штампъ реле въ начале тѣла */
        try { window.zaharStamp121('chat'); } catch (eS130a) {}
        var _sub130 = _subOv130 || sub;
        var _tn = (typeof window.zaharRealTemp === 'function') ? window.zaharRealTemp() : null;
        /* №130-3: общая ветка — «какая вчера была погода» безъ архива */
        if (_sub130 === 'general') {
          _tKeep102('weather', 'general');
          return fill('Полную сводку за вчера не занесъ, {N}: общія записи въ метеорный журналъ не хранятся. Разборъ по барометру, гигрометру да осадкамъ — спросите о нихъ опосля, по полкамъ отыщу.');
        }
        /* №111 п.2: осадки — безъ прибора, дословно ТЗ */
        if (_sub130 === 'prc') {
          /* №119 Блок3: сперва архивъ по UTC+7, при пустотѣ — фоновой fetchFull, заглушка послѣднимъ рубежомъ */
          var _wa119 = (off === -1) ? 'вчера' : ((off === -2) ? 'позавчера' : 'нынче');
          try {
            var _ar119 = zaharWxArchGet107(window.zaharWxDstr119(Date.now() + (off || 0) * 864e5));
            if (_ar119 && _ar119.prc != null) return fill(window.zaharPrcReply119(_ar119.prc, _wa119));
          } catch (ePrc119) {}
          try { if (typeof window.zaharWxFetchFull119 === 'function') window.zaharWxFetchFull119().catch(function () {}); } catch (eFf119) {} /* №136 */
          return fill(_wa119.charAt(0).toUpperCase() + _wa119.slice(1) + ' запись объ осадкахъ въ метеорный журналъ не занесъ, {N} — сводку за прошлыя сутки не хранимъ.');
        }
        var _who105 = (_sub130 === 'pr') ? 'барометра' : ((_sub130 === 'hum') ? 'гигрометра' : ((_sub130 === 'wind') ? 'флюгера' : 'термометра')); /* №130-3, №136: флюгеръ */
        var _r = (off === -1 ? 'Вчерашнюю запись ' + _who105 + ' въ метеорный журналъ не занесъ, {N}' : (off === -2 ? 'Позавчерашнюю запись ' + _who105 + ' въ метеорный журналъ не занесъ, {N}' : 'Запись за тотъ день въ метеорный журналъ не занесъ, {N}'));
        if (_sub130 === 'pr') { /* №130-3 */
          var _pc = null;
          try { var _fcp = JSON.parse(localStorage.getItem('zahar_wx_v2') || 'null'); if (_fcp && _fcp.ts && (Date.now() - _fcp.ts) < 600000 && typeof _fcp.pressure === 'number') _pc = _fcp.pressure; } catch (eNAP105) {}
          _r += (_pc !== null) ? ', а нынчѣ на приборѣ ' + String(_pc).replace('.', ',') + ' гектопаскалей (' + Math.round(_pc * 0.750062) + ' ммъ ртутнаго столба).' : ' — барометръ нынчѣ молчитъ, заглянете опосля — покажу.';
        } else if (_sub130 === 'hum') { /* №130-3 */
          var _hc = null;
          try { var _fch = JSON.parse(localStorage.getItem('zahar_wx_v2') || 'null'); if (_fch && _fch.ts && (Date.now() - _fch.ts) < 600000 && typeof _fch.hu === 'number') _hc = Math.round(_fch.hu); } catch (eNAH105) {}
          _r += (_hc !== null) ? ', а нынчѣ на приборѣ ' + _hc + '%' : ' — гигрометръ нынчѣ молчитъ, заглянете опосля — покажу.';
        } else if (_sub130 === 'wind') { /* №136: флюгеръ — суточный архивъ прежде отписки */
          var _aw136 = null;
          try { _aw136 = zaharWxArchGet107(window.zaharWxDstr119(Date.now() + (off || 0) * 864e5)); } catch (eAW136) {}
          if (_aw136 && typeof _aw136.ws === 'number') {
            _tKeep102('weather', 'wind');
            return fill(zaharWindLine136(_aw136.ws, (_aw136.wd != null) ? _aw136.wd : null, (off === -1) ? 'вчера' : ((off === -2) ? 'позавчера' : 'тотъ день')));
          }
        } else {
          _r += (_tn !== null) ? ', а нынчѣ на приборѣ ' + ((_tn > 0 ? '+' : '') + Math.round(_tn) + ' °C') + '.' : ' — термометръ нынчѣ молчитъ, заглянете опосля — покажу.';
        }
        _tKeep102('weather');
        return fill(_r);
      }
      if (topic === 'weather') {
      /* №159: «сегодня/нынче» после магнитной бури — живая сводка, а не отказъ */
      if (off === 0 && (sub === 'mag_storm' || sub === 'magnit')) {
        try {
          var _m159 = (window.ZAHAR_PHRASES && typeof window.ZAHAR_PHRASES.magStormAsk17 === 'function') ? window.ZAHAR_PHRASES.magStormAsk17() : null;
          if (_m159) {
            window.__zaharTail11 = true;
            try { if (window.zaharStamp121) window.zaharStamp121('chat'); } catch (eM159s) {}
            return femizeOut(fill(_m159));
          }
        } catch (eM159x) {}
      }
      /* №153: «сегодня» после общей сводки — свежая сводка, а не молчаніе (эт.2 п.4) */
      if (off === 0 && sub === 'general') {
        try { var _aw153 = (typeof answerWeather === 'function') ? answerWeather : window.__zaharAW153; if (_aw153) return _aw153(); } catch (eAw153) {}
      }
      /* №151: «сегодня» по подтемам — сырое чтеніе приборовъ; прежде off=0 падалъ въ молчаніе */
      if (off === 0 && sub !== 'general') {
        try {
          var _fc151 = null;
          try { _fc151 = JSON.parse(localStorage.getItem('zahar_wx_v2') || 'null'); } catch (eFC151) {}
          var _fcFresh161 = (_fc151 && _fc151.ts && (Date.now() - _fc151.ts) < 600000) || (_fc151 && _fc151.turn != null && ((window.__zaharTurn59e || 0) - _fc151.turn) <= 2);
          if (_fcFresh161) {
            var _r151 = null;
            if (sub === 'pr' && typeof _fc151.pressure === 'number') {
              _r151 = 'Барометръ нынчѣ на приборѣ, {N}: ' + String(_fc151.pressure).replace('.', ',') + ' гектопаскалей (' + Math.round(_fc151.pressure * 0.750062) + ' ммъ ртутнаго столба).';
            } else if (sub === 'hum' && typeof _fc151.hu === 'number') {
              _r151 = 'Влажность нынчѣ, {N}: около ' + Math.round(_fc151.hu) + '%.';
            } else if (sub === 'wind' && typeof _fc151.ws === 'number') {
              _tKeep102('weather', 'wind');
              return fill(zaharWindLine136(_fc151.ws, (_fc151.wd != null) ? _fc151.wd : null, 'нынчѣ'));
            } else if (sub === 'temp') {
              var _t151 = (typeof window.zaharRealTemp === 'function') ? window.zaharRealTemp() : null;
              if (_t151 !== null) _r151 = 'Термометръ нынчѣ, {N}: ' + ((_t151 > 0 ? '+' : '') + Math.round(_t151) + ' °C.');
            } else if (sub === 'prc') {
              var _wc151 = _fc151.wc, _pr151 = (_fc151.pr != null) ? _fc151.pr : null;
              if (_pr151 != null && typeof window.zaharPrcReply119 === 'function') {
                _tKeep102('weather', 'prc');
                return fill(window.zaharPrcReply119(_pr151, 'нынчѣ'));
              }
              if (_wc151 === 0) _r151 = 'Небо нынчѣ чистое, {N}: осадковъ покаместъ нѣтъ.';
              else if (_wc151 === 1 || _wc151 === 2) _r151 = 'Облачно нынчѣ, {N}: осадковъ покаместъ нѣтъ.';
              else if (_wc151 === 3) _r151 = 'Пасмурно нынчѣ, {N}: осадковъ покаместъ нѣтъ.';
              else if (_wc151 != null) _r151 = 'Небо нынчѣ переменчиво, {N} — накидку прихватите.';
            }
            if (_r151) {
              _tKeep102('weather', sub);
              return fill(_r151);
            }
          }
        } catch (eF0151) {}
      }
      /* №161: «сегодня» по подтемамъ не молчитъ — фолбэки по приборамъ */
      if (off === 0 && sub !== 'general') {
        try {
          if (sub === 'temp') {
            var _t161f = (typeof window.zaharRealTemp === 'function') ? window.zaharRealTemp() : null;
            if (_t161f !== null) { _tKeep102('weather', 'temp'); return fill('Термометръ нынчѣ, {N}: ' + ((_t161f > 0 ? '+' : '') + Math.round(_t161f) + ' °C.')); }
          } else if (sub === 'pr') {
            var _p161f = (typeof WXN !== 'undefined' && WXN && WXN.data && typeof WXN.data.p === 'number') ? WXN.data.p : null;
            if (_p161f == null) { try { var _w0161 = (window.zaharWxDays75 && window.zaharWxDays75()) || null; _p161f = (_w0161 && _w0161.days && _w0161.days[0] && typeof _w0161.days[0].pressure === 'number') ? _w0161.days[0].pressure : null; } catch (eW0161) {} }
            if (_p161f != null) { _tKeep102('weather', 'pr'); return fill('Барометръ нынчѣ на приборѣ, {N}: ' + String(_p161f).replace('.', ',') + ' гектопаскалей (' + Math.round(_p161f * 0.750062) + ' ммъ ртутнаго столба).'); }
          } else if (sub === 'hum') {
            var _h161f = (typeof WXN !== 'undefined' && WXN && WXN.data && typeof WXN.data.hu === 'number') ? WXN.data.hu : ((typeof WXN !== 'undefined' && WXN && WXN.data && typeof WXN.data.hum === 'number') ? WXN.data.hum : null);
            if (_h161f == null) { try { var _w0161h = (window.zaharWxDays75 && window.zaharWxDays75()) || null; _h161f = (_w0161h && _w0161h.days && _w0161h.days[0] && typeof _w0161h.days[0].hum === 'number') ? _w0161h.days[0].hum : null; } catch (eW0161h) {} }
            if (_h161f != null) { _tKeep102('weather', 'hum'); return fill('Влажность нынчѣ, {N}: около ' + Math.round(_h161f) + '%.'); }
          } else if (sub === 'prc') {
            /* №177: ежели кэшъ _fc151 устарѣлъ (> 10 минутъ) — текущіе осадки изъ станціи:
               цепочка осадки→вчера→сейчас держится на осадкахъ и не проваливается во влажность */
            var _pr177 = (typeof WXN !== 'undefined' && WXN && WXN.data && WXN.data.pr != null) ? WXN.data.pr : null;
            if (_pr177 == null) { try { var _w0177 = (window.zaharWxDays75 && window.zaharWxDays75()) || null; _pr177 = (_w0177 && _w0177.days && _w0177.days[0] && _w0177.days[0].precip != null) ? _w0177.days[0].precip : null; } catch (eW0177) {} }
            if (_pr177 != null && typeof window.zaharPrcReply119 === 'function') {
              _tKeep102('weather', 'prc');
              return fill(window.zaharPrcReply119(_pr177, 'нынчѣ'));
            }
          }
          return _noArch102(); /* №161: отписка вместо отказа */
        } catch (eFB161) {}
      }
      /* №123: общая сводка за вчера/позавчера — прежде if(back), работает и без словца «вчера» */
          if (sub === 'general' && (off === -1 || off === -2)) { /* №122-4: общая сводка за вчера/позавчера изъ суточного архива */
            var _waG122 = (off === -1) ? 'вчера' : 'позавчера';
            var _arG122 = null;
            try { _arG122 = zaharWxArchGet107(window.zaharWxDstr119(Date.now() + off * 864e5)); } catch (eAG122) {}
            var _parts122 = [];
            if (_arG122) {
              if (_arG122.t != null) _parts122.push('термометръ показывалъ ' + ((_arG122.t > 0 ? '+' : '') + Math.round(_arG122.t) + ' °C'));
              if (_arG122.pressure != null) _parts122.push('барометръ держалъ ' + String(Number(_arG122.pressure)).replace('.', ',') + ' гектопаскалей (' + Math.round(Number(_arG122.pressure) * 0.750062) + ' ммъ ртутнаго столба)');
              var _humG122 = (typeof _arG122.rh === 'number') ? _arG122.rh : _arG122.hum;
              if (_humG122 != null) _parts122.push('влажность была ' + Math.round(_humG122) + '%');
              if (_arG122.ws != null) _parts122.push(zaharWindPart136(_arG122.ws, _arG122.wd)); /* №136: вѣтръ былъ */
            }
            var _outG122 = null;
            if (_parts122.length) {
              _outG122 = 'Сводка съ метеорной станціи, {N}: ' + _waG122 + ' — ' + _parts122.join('; ') + '.';
              if (_arG122 && _arG122.prc != null && typeof window.zaharPrcReply119 === 'function') { try { _outG122 += ' ' + window.zaharPrcReply119(_arG122.prc, _waG122); } catch (ePG122) {} }
            }
            if (_outG122) { try { _tKeep102('weather', 'general'); } catch (eTKG122f) {} return fill(_outG122); }
            /* №125 Блокъ 3: архивъ за вчера пустъ — прямой OM-запросъ мимо прокси; суточный архивъ пишетъ zaharWxArchPut107 */
            var _adstrG122 = window.zaharWxDstr119(Date.now() + off * 864e5);
            var _om125 = (typeof OM_URL === 'string') ? OM_URL : (typeof window.zaharOmUrl125 === 'string' ? window.zaharOmUrl125 : null);
            if (!_om125) return _noArch102('general'); /* №130-3 */
            return new Promise(function (resG122) {
              try {
                zaharRaceChannels127(_om125).then(function (_jOM125) {
                  try {
                    var _dOM125 = (_jOM125 && _jOM125.daily) || null;
                    var _ttOM125 = (_dOM125 && _dOM125.time) ? _dOM125.time : [];
                    var _keyOM125 = String(_adstrG122 || '');
                    var _iOM125 = -1;
                    for (var _kOM125 = 0; _kOM125 < _ttOM125.length; _kOM125++) { if (String(_ttOM125[_kOM125]).indexOf(_keyOM125) === 0) { _iOM125 = _kOM125; break; } }
                    if (_iOM125 < 0) _iOM125 = _ttOM125.length - 1 + off; /* past_days=2: запасной расчетъ по офсету */
                    if (_iOM125 >= 0) {
                      var _tOM125 = (_dOM125.temperature_2m_mean && _dOM125.temperature_2m_mean[_iOM125] != null) ? _dOM125.temperature_2m_mean[_iOM125] : null;
                      var _pOM125 = (_dOM125.pressure_msl_mean && _dOM125.pressure_msl_mean[_iOM125] != null) ? _dOM125.pressure_msl_mean[_iOM125] : null;
                      var _hOM125 = (_dOM125.relative_humidity_2m_mean && _dOM125.relative_humidity_2m_mean[_iOM125] != null) ? _dOM125.relative_humidity_2m_mean[_iOM125] : null;
                      var _cOM125 = (_dOM125.precipitation_sum && _dOM125.precipitation_sum[_iOM125] != null) ? _dOM125.precipitation_sum[_iOM125] : null;
                      var _wOM125 = (_dOM125.wind_speed_10m_max && typeof _dOM125.wind_speed_10m_max[_iOM125] === 'number') ? Math.round(_dOM125.wind_speed_10m_max[_iOM125] * 10) / 10 : null; /* №136: вѣтръ въ архивъ */
                      var _wdOM125 = (_dOM125.wind_direction_10m_dominant && typeof _dOM125.wind_direction_10m_dominant[_iOM125] === 'number') ? _dOM125.wind_direction_10m_dominant[_iOM125] : null; /* №136 */
                      if (typeof _tOM125 === 'number' || typeof _pOM125 === 'number' || typeof _hOM125 === 'number' || typeof _wOM125 === 'number') { /* №136 */
                        try { zaharWxArchPut107(_adstrG122, { t: _tOM125, pressure: _pOM125, hum: _hOM125, prc: _cOM125, ws: _wOM125, wd: _wdOM125 }); } catch (eOM125a) {}
                      }
                    }
                  } catch (eOM125b) {}
                  try { _tKeep102('weather', 'general'); } catch (eTKG122b) {}
                  try {
                    var _arG2 = zaharWxArchGet107(_adstrG122);
                    var _partsG2 = [];
                    if (_arG2) {
                      if (_arG2.t != null) _partsG2.push('термометръ показывалъ ' + ((_arG2.t > 0 ? '+' : '') + Math.round(_arG2.t) + ' °C'));
                      if (_arG2.pressure != null) _partsG2.push('барометръ держалъ ' + String(Number(_arG2.pressure)).replace('.', ',') + ' гектопаскалей (' + Math.round(Number(_arG2.pressure) * 0.750062) + ' ммъ ртутнаго столба)');
                      var _humG2b = (typeof _arG2.rh === 'number') ? _arG2.rh : _arG2.hum;
                      if (_humG2b != null) _partsG2.push('влажность была ' + Math.round(_humG2b) + '%');
                      if (_arG2.ws != null) _partsG2.push(zaharWindPart136(_arG2.ws, _arG2.wd)); /* №136: вѣтръ былъ */
                    }
                    if (_partsG2.length) {
                      var _outG2 = 'Сводка съ метеорной станціи, {N}: ' + _waG122 + ' — ' + _partsG2.join('; ') + '.';
                      if (_arG2 && _arG2.prc != null && typeof window.zaharPrcReply119 === 'function') { try { _outG2 += ' ' + window.zaharPrcReply119(_arG2.prc, _waG122); } catch (ePG2b) {} }
                      resG122(fill(_outG2)); return;
                    }
                    resG122(fill(_noArch102('general')));
                  } catch (eAG2b) { resG122(fill(_noArch102('general'))); } /* №130-3 */
                }, function () { resG122(fill(_noArch102('general'))); });
              } catch (eGF122) { resG122(fill(_noArch102('general'))); }
            });
          }
        /* №161: завтра/послезавтра по подтемамъ temp/pr — перенесено изъ мертвого блока if(back) */
        if ((off === 1 || off === 2) && (sub === 'temp' || sub === 'pr')) {
          try {
            var _wxD161 = (window.zaharWxDays75 && window.zaharWxDays75()) || null;
            var _wd161 = (_wxD161 && _wxD161.days && _wxD161.days[off]) || null;
            if (sub === 'pr') {
              var _wp161 = (_wd161 && typeof _wd161.pressure === 'number') ? _wd161.pressure : null;
              _tKeep102('weather', 'pr');
              try { window.zaharCtxSet152 && window.zaharCtxSet152({ domain: 'weather', sub: 'pr' }); } catch (eCtx161p) {}
              if (_wp161 !== null) return fill('Давленіе ' + ((off === 1) ? 'на завтра' : 'на послезавтра') + ' по вѣдомости станціи, {N}: ' + String(_wp161).split('.').join(',') + ' гектопаскалей — это ' + String(Math.round(_wp161 * 0.750062)) + ' ммъ ртутнаго столба.');
              return fill('Давленіе ' + ((off === 1) ? 'на завтра' : 'на послезавтра') + ' приборы въ точную цифру не скажутъ, {N}: вѣдомость обещаетъ обнову къ утру — а шкала барометра нынчѣ стоитъ ровная.');
            }
            var _wt161 = _wd161 ? ((typeof _wd161.tmean === 'number') ? _wd161.tmean : ((typeof _wd161.temp === 'number') ? _wd161.temp : null)) : null;
            if (_wt161 !== null) {
              var _wtx161 = String(_wd161.wtext || '');
              var _r161 = 'Термометръ ' + ((off === 1) ? 'завтра' : 'послезавтра') + ', {N}, покажетъ около ' + ((_wt161 > 0 ? '+' : '') + String(Math.round(_wt161 * 10) / 10).replace('.', ',')) + ' °C';
              if (_wtx161) _r161 += ' — станція обещаетъ ' + _wtx161.charAt(0).toLowerCase() + _wtx161.slice(1) + '.';
              else _r161 += ' — вѣдомость станціи прочтена.';
              _tKeep102('weather', 'temp');
              return fill(_r161);
            }
            return _noArch102();
          } catch (eTF161) {}
        }
        if (back) {
          /* №107 п.3: суточный архив погоды — первымъ дѣломъ */
          try {
            if (off === -1 || off === -2) {
              var _ar107 = null;
              try {
                var _ad107 = new Date(Date.now() + off * 864e5), _ap107 = function (x) { return ('0' + x).slice(-2); };
                _ar107 = zaharWxArchGet107(window.zaharWxDstr119(Date.now() + off * 864e5));
              } catch (eAD107) {}
              if (_ar107) {
                var _wa107 = (off === -1) ? 'вчера' : 'позавчера';
                if (sub === 'prc' && _ar107.prc != null) { _tKeep102('weather', 'prc'); return fill(window.zaharPrcReply119(_ar107.prc, _wa107)); }
                if (sub === 'pr' && _ar107.pressure != null) { _tKeep102('weather', 'pr'); return fill('Давленіе ' + _wa107 + ' было ' + String(Number(_ar107.pressure)).replace('.', ',') + ' гектопаскалей (' + Math.round(Number(_ar107.pressure) * 0.750062) + ' ммъ ртутнаго столба).'); }
                if (sub === 'hum') { var _h120 = (typeof _ar107.rh === 'number') ? _ar107.rh : _ar107.hum; /* №120.1: суточная влажность въ rh (fetchFull) */ if (_h120 != null) { _tKeep102('weather', 'hum'); return fill('Влажность ' + _wa107 + ' была ' + Math.round(_h120) + '%.'); } }
                if (sub === 'wind' && _ar107.ws != null) { _tKeep102('weather', 'wind'); return fill(zaharWindLine136(_ar107.ws, (_ar107.wd != null) ? _ar107.wd : null, _wa107)); } /* №136 */
                if (sub === 'temp' && _ar107.t != null) { _tKeep102('weather', 'temp'); return fill('Термометръ ' + _wa107 + ' показывалъ ' + ((_ar107.t > 0 ? '+' : '') + Math.round(_ar107.t) + ' °C') + ', {N} — запись въ журналѣ есть.'); }
              } else if (typeof window.zaharWxFetchFull119 === 'function') { /* №136 */
                /* №116-5a: архивъ еще не подсыпанъ — фоновый fetchFull и ответъ изъ свежаго архива */
                var _ad116s = new Date(Date.now() + off * 864e5), _ap116s = function (x) { return ('0' + x).slice(-2); };
                var _adstr116 = window.zaharWxDstr119(Date.now() + off * 864e5);
                var _wa116 = (off === -1) ? 'вчера' : 'позавчера';
                return new Promise(function (res116) {
                  try {
                    window.zaharWxFetchFull119().then(function () { /* №136 */
                      try { _tKeep102('weather', sub); } catch (eTK117) {} /* №117-3b: тема weather удержана при асинхронном подтягивании архива */
                      try {
                        var _ar2 = zaharWxArchGet107(_adstr116);
                        if (!_ar2) { res116(fill(_noArch102())); return; }
                        if (sub === 'prc' && _ar2.prc != null) { res116(fill(window.zaharPrcReply119(_ar2.prc, _wa116))); return; }
                        if (sub === 'pr' && _ar2.pressure != null) { res116(fill('Давленіе ' + _wa116 + ' было ' + String(Number(_ar2.pressure)).replace('.', ',') + ' гектопаскалей (' + Math.round(Number(_ar2.pressure) * 0.750062) + ' ммъ ртутнаго столба).')); return; }
                        if (sub === 'hum' && (_ar2.rh != null || _ar2.hum != null)) { var _rh136 = (typeof _ar2.rh === 'number') ? _ar2.rh : _ar2.hum; res116(fill('Влажность ' + _wa116 + ' была ' + Math.round(_rh136) + '%.')); return; } /* №136: rh прежде hum */
                        if (sub === 'wind' && _ar2.ws != null) { res116(fill(zaharWindLine136(_ar2.ws, (_ar2.wd != null) ? _ar2.wd : null, _wa116))); return; } /* №136 */
                        if (sub === 'temp' && _ar2.t != null) { res116(fill('Термометръ ' + _wa116 + ' показывалъ ' + ((_ar2.t > 0 ? '+' : '') + Math.round(_ar2.t) + ' °C') + ', {N} — запись въ журналѣ есть.')); return; }
                        res116(fill(_noArch102()));
                      } catch (eAR2) { res116(fill(_noArch102())); }
                    }, function () { res116(fill(_noArch102())); });
                  } catch (eAR116) { res116(fill(_noArch102())); }
                });
              }
            }
          } catch (eAB107) {}
          if (sub === 'pr') { /* №103 п.3: вчерашнее давленіе изъ тетради столба */
            if (off === -1) {
              var _pH = null;
              try { var _ph102h = JSON.parse(localStorage.getItem('zahar_pr_hist') || 'null'); if (_ph102h && typeof _ph102h.p === 'number' && _ph102h.ts && (Date.now() - _ph102h.ts) < 21600000) _pH = _ph102h.p; } catch (ePh102h) {}
              if (_pH !== null) {
                var _pNow = null;
                try { var _fcx103 = JSON.parse(localStorage.getItem('zahar_wx_v2') || 'null'); if (_fcx103 && _fcx103.ts && (Date.now() - _fcx103.ts) < 600000 && typeof _fcx103.pressure === 'number') _pNow = _fcx103.pressure; } catch (ePf102) {}
                var _hmY103 = Math.round(_pH * 0.750062);
                var _rPr = 'Давленіе вчера было ' + String(_pH).replace('.', ',') + ' гектопаскалей (' + _hmY103 + ' ммъ ртутнаго столба)';
                if (_pNow !== null) {
                  var _dif103 = Math.round((_pNow - _pH) * 10) / 10;
                  _rPr += (_dif103 === 0) ? '.' : (' — на ' + String(Math.abs(_dif103)).replace('.', ',') + ' гектопаскалей ' + ((_dif103 > 0) ? 'ниже' : 'выше') + ' сегодняшнего.');
                } else _rPr += '.';
                _tKeep102('weather', 'pr');
                return fill(_rPr);
              }
              return _noArch102();
            }
            return _noArch102();
          }
          if (sub === 'hum') { /* №103 п.3: вчерашняя влажность изъ тетради */
            if (off === -1) {
              var _huH = null;
              try { var _hh102 = JSON.parse(localStorage.getItem('zahar_hu_hist') || 'null'); if (_hh102 && typeof _hh102.v === 'number' && _hh102.ts && (Date.now() - _hh102.ts) < 21600000) _huH = _hh102.v; } catch (eHh102) {}
              if (_huH !== null) {
                var _huNow = null;
                try { var _fcy103 = JSON.parse(localStorage.getItem('zahar_wx_v2') || 'null'); if (_fcy103 && _fcy103.ts && (Date.now() - _fcy103.ts) < 600000 && typeof _fcy103.hu === 'number') _huNow = Math.round(_fcy103.hu); } catch (eHf102) {}
                var _rHu = 'Влажность вчера была ' + Math.round(_huH) + '%';
                if (_huNow !== null) {
                  var _dh103 = _huNow - Math.round(_huH);
                  var _aw103 = Math.abs(_dh103);
                  var _pw103 = (_aw103 % 10 === 1 && _aw103 % 100 !== 11) ? 'процентъ' : ((_aw103 % 10 >= 2 && _aw103 % 10 <= 4 && (_aw103 % 100 < 11 || _aw103 % 100 > 14)) ? 'процента' : 'процентовъ');
                  _rHu += ', нынчѣ — ' + _huNow + '%: на ' + _aw103 + ' ' + _pw103 + (_dh103 >= 0 ? ' выше' : ' ниже') + ' вчерашней.';
                } else _rHu += '. Нынчѣ гигрометръ промолчалъ — цифру съ приборовъ не назову.';
                _tKeep102('weather', 'hum');
                return fill(_rHu);
              }
              return _noArch102();
            }
            return _noArch102();
          }
          if (sub === 'temp') {
            /* №148: завтрашній градусъ — изъ вёдомости станціи (W75 days[1]), не отписка */
            if (off === -1) {
              var _tH = null;
              try { var _th = JSON.parse(localStorage.getItem('zahar_t_hist') || 'null'); if (_th && typeof _th.v === 'number' && _th.ts && (Date.now() - _th.ts) < 21600000) _tH = _th.v; } catch (eTh102) {}
              if (_tH !== null) {
                var _tnow = (typeof window.zaharRealTemp === 'function') ? window.zaharRealTemp() : null;
                var _r2 = 'Термометръ вчера показывалъ ' + String(_tH).replace('.', ',') + ' °C, {N} — запись въ журналѣ есть.';
                if (_tnow !== null) {
                  var _dif102 = Math.round((_tnow - _tH) * 10) / 10;
                  if (_dif102 !== 0) _r2 += ' Нынчѣ — ' + ((_tnow > 0 ? '+' : '') + String(_tnow).replace('.', ',')) + ' °C: ' + (_dif102 > 0 ? 'теплѣе' : 'холоднѣе') + ' на ' + String(Math.abs(_dif102)).replace('.', ',') + ' градуса.';
                  else _r2 += ' Нынчѣ — столько же.';
                }
                _tKeep102('weather', 'temp');
                return fill(_r2);
              }
              return _noArch102();
            }
            return _noArch102();
          }
          return _noArch102();
        }
        if (far && !/рассвет|восход|закат|долгот|сколько свету/i.test(low)) { /* №163: астрономія — не дальняя погода */
          _tKeep102('weather');
          return fillN11((window.ZAHAR_PHRASES && typeof window.ZAHAR_PHRASES.farDateHumor15 === 'function') ? window.ZAHAR_PHRASES.farDateHumor15() : '');
        }
        return null;
      }
      if (topic === 'klev') {
        if (far) {
          _tKeep102('klev');
          return fillN11((window.FAR_DATE_KLEV_190 && window.FAR_DATE_KLEV_190.length) ? prePick11(window.FAR_DATE_KLEV_190) : '');
        }
        return null; /* до 7 дней — живая сводка штатными ветками guard74 */
      }
      if (topic === 'sun') {
        var _st102 = (typeof window.zaharSunTimes72 === 'function') ? window.zaharSunTimes72(off) : null;
        if (!_st102) return null;
        var _rM102 = parseInt(_st102.rise.slice(0, 2), 10) * 60 + parseInt(_st102.rise.slice(3), 10);
        var _sM102 = parseInt(_st102.set.slice(0, 2), 10) * 60 + parseInt(_st102.set.slice(3), 10);
        var _whn102 = (off === 0) ? 'нынчѣ' : ((off === 1) ? 'на завтра' : ((off === 2) ? 'на послезавтра' : ((off === -1) ? 'на вчера' : ((off === -2) ? 'на позавчера' : 'на ' + _st102.date))));
        var _mode102 = (sub === 'rise') ? 'rise' : ((sub === 'set') ? 'set' : 'daylen');
        var _rep102;
        if (_mode102 === 'daylen') {
          var _dl102 = Math.max(0, _sM102 - _rM102);
          _rep102 = 'Долгота дня ' + _whn102 + ' (' + _st102.date + '), {N}, — ' + Math.floor(_dl102 / 60) + ' часовъ ' + (_dl102 % 60) + ' минутъ: солнце встанетъ въ ' + _st102.rise + ', а зайдетъ въ ' + _st102.set + ' — по счету Барнаульской долготы.';
        } else if (_mode102 === 'rise') {
          _rep102 = 'Солнце ' + _whn102 + ' (' + _st102.date + ') встанетъ въ ' + _st102.rise + ' — по счету Барнаульской долготы.';
        } else {
          _rep102 = 'Солнце ' + _whn102 + ' (' + _st102.date + ') зайдетъ въ ' + _st102.set + ' — по счету Барнаульской долготы.';
        }
        try { window.__zaharSunCtx72 = { off: off, ts: Date.now(), turn: (window.__zaharTurn59e || 0), mode: _mode102 }; } catch (eSC102) {}
        _tKeep102('sun', _mode102);
        return fill(_rep102);
      }
      if (topic === 'moon') {
        var SYN102 = 29.530588853, _ref102 = Date.UTC(2000, 0, 6, 18, 14);
        var _ms102 = (Date.now() + off * 864e5 - _ref102) / 86400000;
        var _frac102 = _ms102 / SYN102 - Math.floor(_ms102 / SYN102);
        var _ph102;
        if (_frac102 < 0.03 || _frac102 >= 0.97) _ph102 = 'новолуніе — мѣсяца не видать';
        else if (_frac102 < 0.22) _ph102 = 'молодой серпъ — мѣсяцъ сталью блеститъ';
        else if (_frac102 < 0.28) _ph102 = 'первая четверть — мѣсяцъ наполовину налитъ';
        else if (_frac102 < 0.47) _ph102 = 'луна прибываетъ, идетъ къ полнолунію';
        else if (_frac102 < 0.53) _ph102 = 'полнолуніе — светлая ночь';
        else if (_frac102 < 0.72) _ph102 = 'луна на убыли, послѣ полнолунія';
        else if (_frac102 < 0.78) _ph102 = 'послѣдняя четверть — мѣсяцъ наполовину отбылъ';
        else _ph102 = 'старый серпъ — луна къ новолунію клонится';
        var _MG102 = ['января', 'февраля', 'марта', 'апреля', 'мая', 'іюня', 'іюля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
        var _dm = new Date(); _dm.setDate(_dm.getDate() + off);
        var _lead102 = (off === 0) ? 'Нынчѣ' : ((off === 1) ? 'Завтра' : ((off === -1) ? 'Вчера' : ((off === 2) ? 'Послезавтра' : 'На ' + _dm.getDate() + '-е')));
        var _repM = _lead102 + ', {N}: ' + _ph102 + '. ' + ((off === 0) ? '' : ('На ' + _dm.getDate() + ' ' + _MG102[_dm.getMonth()] + ' — по счету Барнаульской долготы.'));
        _tKeep102('moon');
        return fill(_repM);
      }
      if (topic === 'holiday') {
        var _dh = new Date(); _dh.setDate(_dh.getDate() + off);
        var _MGH102 = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
        var _rH102 = holidayOnDate57(_dh.getDate() + ' ' + _MGH102[_dh.getMonth()]);
        if (_rH102) {
          try { window.__zaharHolCtx99 = { ts: Date.now(), turn: (window.__zaharTurn59e || 0)}; } catch (eHC102) {}
          _tKeep102('holiday');
          return fill(_rH102);
        }
        return null;
      }
      if (topic === 'date') {
        if (far) return null;
        var _dd = new Date(); _dd.setDate(_dd.getDate() + off);
        var _ORD102 = ['первое', 'второе', 'третье', 'четвертое', 'пятое', 'шестое', 'седьмое', 'восьмое', 'девятое', 'десятое', 'одиннадцатое', 'двенадцатое', 'тринадцатое', 'четырнадцатое', 'пятнадцатое', 'шестнадцатое', 'семнадцатое', 'восемнадцатое', 'девятнадцатое', 'двадцатое', 'двадцать первое', 'двадцать второе', 'двадцать третье', 'двадцать четвертое', 'двадцать пятое', 'двадцать шестое', 'двадцать седьмое', 'двадцать восьмое', 'двадцать девятое', 'тридцатое', 'тридцать первое'];
        var _MGD102 = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
        var _WD102 = ['воскресенье', 'понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота'];
        var _lead102d = (off === 0) ? 'Нынчѣ' : ((off === 1) ? 'Завтра' : ((off === -1) ? 'Вчера' : ((off === 2) ? 'Послезавтра' : ((off === -2) ? 'Позавчера' : (off > 0 ? 'Тогда' : 'Тогда')))));
        var _repD = _lead102d + ', {N}: ' + _WD102[_dd.getDay()] + ', ' + _ORD102[_dd.getDate() - 1] + ' ' + _MGD102[_dd.getMonth()] + ' (по-нынешнему — ' + _dd.getDate() + '-е ' + _MGD102[_dd.getMonth()] + ').';
        _tKeep102('date');
        return fill(_repD);
      }
      return null;
    } catch (eTF102) { return null; }
  }
/* №127 Блокъ 3: экспортъ Диспетчера въ окно — снаружи зовут по имени */
try { window.zaharTimeFollow102 = zaharTimeFollow102; } catch (eEx127) {}
/* №120.1: запа́сная статья барсука для ранняго гейта (BEAST_WHO70 живеть въ внутреннемъ слоѣ) */
var Z120_BEAST_MINI120 = {
  'барсук': 'Барсукъ, {N}, — зверь хозяйственный: нора глубокая, съ ходами да отнорками; къ зимѣ въ ней легъ и спитъ до самой весны — въ ноябрѣ его и не сыщешь.'
};

/* №147: резервъ пула жалованья (еслиъ zahar_phrases.js не подвезенъ) */
var SALARY_MODEST_147_FB = [ /* №169: резервъ очищенъ — живой текстъ въ zahar_phrases.js (SALARY_MODEST_147) */
  '[Резервъ пула — см. zahar_phrases.js]'
];
function zaharOuterPre103(q) {
  window.__zaharChatHandled155 = true; /* №155.2: отвѣтъ выдалъ chat — не brain */
  try { if (window.ZaharCanonState && window.ZaharCanonState.normalizeInput) q = window.ZaharCanonState.normalizeInput(q); } catch (eNz166b) {} /* №166: единый входъ */
  /* №139А femOut139 (№157: перенесенъ въ самое начало pre103 — землякъ, №156 и позднѣйшія ветки видятъ дублеръ) */
  var femizeOut = (typeof femizeOut === 'function') ? femizeOut : function (s) {
    if (s === null || s === undefined) return s;
    if (window.ZAHAR_USER_GENDER !== 'f') return s;
    var out = String(s == null ? '' : s);
    var map = [['сударём','сударынёй'],['сударем','сударынёй'],['сударя','сударыню'],['сударю','сударыне'],['сударей','сударыней'],['сударь','сударыня']];
    for (var _iFz = 0; _iFz < map.length; _iFz++) out = out.split(map[_iFz][0]).join(map[_iFz][1]);
    return out.replace(/ {2,}/g, ' ');
  };
  /* №174: intent-first для рыбных вопросов — клёвъ прежде статьи */
  /* №175: хвостъ и штампъ въ гѣтѣ — къ сводкѣ клѣва ничего лишняго не клеится */
  try {
    if (typeof window.zaharFishIntent174 === 'function') {
      var _fi174 = window.zaharFishIntent174(q);
      if (_fi174 === 'klev' && !/(?:^|[^а-яёіѣ])(?:не\s+(?:ходил|ездил|ловил)|поймал|наловил|улов\s+(?:был|экий)|пойд|сход|ид[её]м|поедем|давай|сговор)/i.test(q)) {
        var _f174a = null;
        try {
          /* №176: косвенные падежи и канонические основы — какъ въ K74-картѣ основъ (налима, щуки, окуня, язя, ельца...) */
          if (/(?:нал[иёе]?м|судак|щук|окун|карас|сазан|карп|лещ|сорог|плотв|елец|ельц|пескар|яз|нельм|хариус|таймен|стерля|осетр|ерш|пеляд|уклейк|уклей|густер|чебак|чабак)/i.test(q) && typeof window.zaharFishReply === 'function') _f174a = window.zaharFishReply(q);
        } catch (eFI174a) {}
        var _k174take = function (vk) {
          if (vk) {
            try { window.__zaharTail11 = true; } catch (eT175k) {}
            try { window.zaharStamp121('klev'); } catch (eS175k) {}
            try { if (typeof window.zaharTopicCtxWrite === 'function') window.zaharTopicCtxWrite('klev', 'klev', 'pre103-174'); } catch (eTC174) {}
            return vk;
          }
          return null;
        };
        var _k174go = function (vk) {
          if (vk && typeof vk.then === 'function') {
            return vk.then(function (vk1) {
              if (vk1 && typeof vk1.then === 'function') return vk1.then(_k174take);
              return _k174take(vk1);
            });
          }
          return _k174take(vk);
        };
        var _f174wrap = function (vf) {
          if (vf && typeof vf.then === 'function') {
            return vf.then(function (vf1) {
              var _nf174g = function () { return _k174go((typeof window.zaharKlevReply === 'function') ? window.zaharKlevReply(q) : null); };
              if (vf1 && typeof vf1.then === 'function') return vf1.then(function (vf2) { return vf2 || _nf174g(); });
              return vf1 || _nf174g();
            });
          }
          if (vf) return _k174take(vf);
          return _k174go((typeof window.zaharKlevReply === 'function') ? window.zaharKlevReply(q) : null);
        };
        var _f174out = _f174wrap(_f174a);
        if (_f174out) return _f174out;
      }
    }
  } catch (eFI174) {}
  /* №170: личный день рождения — на самомъ верху pre103, выше всѣхъ блоковъ */
  try {
    if (/(?:когда|какого\s+числа|помниш[ьъ]?\s+ли)\s+(?:у\s+меня|мой)\s+д(?:ень|ня)\s+рожден/i.test(q) && !/жены?|муж|сын|доч|брат|сестр|анн|андре|виктор|мари|петр|олег|ирин|ельен/i.test(q)) {
      var _bday170 = null;
      try {
        if (window.ZAHAR_PROFILE && window.ZAHAR_PROFILE.get) {
          var _p170 = window.ZAHAR_PROFILE.get();
          var _bs170 = _p170 ? String(_p170.birthday || _p170.bday || ((_p170.facts && _p170.facts.birthday) || '')) : '';
          if (_bs170) { var _bm170 = _bs170.match(/(\d{1,2})\s*[.-]\s*(\d{1,2})/); if (_bm170) _bday170 = { d: parseInt(_bm170[1], 10), m: parseInt(_bm170[2], 10) }; }
        }
      } catch (eP170) {}
      if (!_bday170) {
        try {
          var _ev170 = (window.P139 && typeof window.P139.getEvents === 'function') ? window.P139.getEvents() : [];
          for (var _ei170 = _ev170.length - 1; _ei170 >= 0; _ei170--) {
            var _et170 = _ev170[_ei170] ? String(_ev170[_ei170].t || '') : '';
            if (_et170 && /^день\s+рожден[а-яёіѣ]*$/i.test(_et170) && !/жены?|муж|сын|доч|брат|сестр/i.test(_et170)) { _bday170 = { d: Number(_ev170[_ei170].d), m: Number(_ev170[_ei170].m) }; break; }
          }
        } catch (eE170) {}
      }
      window.__zaharChatHandled155 = true;
      if (_bday170 && _bday170.d >= 1 && _bday170.d <= 31 && _bday170.m >= 1 && _bday170.m <= 12) {
        var _MB170 = ['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
        window.__zaharTail11 = true; try { window.zaharStamp121('chat'); } catch (eS170a) {}
        return femizeOut(fillN11('День вашего рожденія записанъ у меня въ тетрадкѣ, {N}: ' + _bday170.d + '-го ' + (_MB170[_bday170.m - 1] || '') + '!'));
      }
      window.__zaharTail11 = true; try { window.zaharStamp121('chat'); } catch (eS170b) {}
      return femizeOut(fillN11('Въ тетрадкѣ о днѣ вашего рожденія покаместъ пусто, {N}. Назовите число и мѣсяцъ — впишу по чину!'));
    }
  } catch (eB170) {}
  /* №170: «есть праздник в этот день» — одноходовый контекстъ отъ «что за дата» */
  try {
    if (/есть\s+(?:ли\s+)?праздник\s+в\s+этот\s+день|праздник\s+в\s+этот\s+день/i.test(q)) {
      var _hc170 = window.__zaharHolPlainCtx132;
      if (_hc170 && ((window.__zaharTurn59e || 0) - (_hc170.turn || 0) <= 1) && _hc170.d >= 1 && _hc170.d <= 31 && _hc170.m >= 1 && _hc170.m <= 12) {
        var _MH170 = ['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
        var _hd170 = null;
        try { if (typeof window.holidayOnDate57 === 'function') _hd170 = window.holidayOnDate57(_hc170.d + ' ' + (_MH170[_hc170.m - 1] || '')); } catch (eH170) {}
        var _hol170 = (typeof _hd170 === 'string' && _hd170.indexOf('праздникъ:') >= 0) ? _hd170.split('праздникъ:')[1].split(',')[0].trim() : null;
        window.__zaharChatHandled155 = true; window.__zaharTail11 = true; try { window.zaharStamp121('chat'); } catch (eS170c) {}
        if (_hol170) return femizeOut(fillN11(_hc170.d + '-е ' + (_MH170[_hc170.m - 1] || '') + '? По святцамъ въ сей день — ' + _hol170 + ', {N}.'));
        return femizeOut(fillN11('По святцамъ въ сей день пусто, {N}: праздника не значится.'));
      }
    }
  } catch (eHC170) {}
  /* №165: «что за дата» — 2 сентября что за дата: тетрадь, профиль, святцы */
  try {
    if (/(?:что\s+з[а]\s+(?:дат|дн|числ|праз)|(?:дат|числ)\s+что\s+за)/i.test(q) && !/долгот|рассвет|восход|закат|сколько свету/i.test(q)) { /* №166: любой порядокъ словъ */
      var _mzD165 = q.match(/(\d{1,2})\s*(?:-?\s*(?:го|е|ое))?\s*[\s.]*(?:январ|феврал|март|апрел|ма[йея]|июн|июл|август|сентябр|октябр|ноябр|декабр)/i);
      if (_mzD165) {
        var _zd165 = parseInt(_mzD165[1], 10);
        var _zmStem165 = ((_mzD165[0].match(/(?:январ|феврал|март|апрел|ма[йея]|июн|июл|август|сентябр|октябр|ноябр|декабр)/i)) || [''])[0].toLowerCase();
        var _zM165 = { 'январ': 1, 'феврал': 2, 'март': 3, 'апрел': 4, 'ма': 5, 'июн': 6, 'июл': 7, 'август': 8, 'сентябр': 9, 'октябр': 10, 'ноябр': 11, 'декабр': 12 };
        var _zm165 = 0; for (var _zk165 in _zM165) if (_zk165.indexOf('[') < 0 && _zmStem165.indexOf(_zk165) === 0) { _zm165 = _zM165[_zk165]; break; }
        if (_zd165 >= 1 && _zd165 <= 31 && _zm165 >= 1) {
          var _MN165 = ['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
          var _zDate165 = _zd165 + '-е ' + (_MN165[_zm165 - 1] || '');
          var _zFound165 = null;
          try {
            if (window.ZAHAR_PROFILE && window.ZAHAR_PROFILE.get) {
              var _pz165 = window.ZAHAR_PROFILE.get();
              var _pb165 = _pz165 ? String(_pz165.birthday || _pz165.bday || ((_pz165.facts && _pz165.facts.birthday) || '')) : '';
              if (_pb165) { var _pbm165 = _pb165.match(/(\d{1,2})\s*[.-]\s*(\d{1,2})/); if (_pbm165 && parseInt(_pbm165[1], 10) === _zd165 && parseInt(_pbm165[2], 10) === _zm165) _zFound165 = 'день вашего рожденія'; }
            }
          } catch (eZP165) {}
          if (!_zFound165) {
            try {
              var _ze165 = (window.P139 && typeof window.P139.getEvents === 'function') ? window.P139.getEvents() : [];
              for (var _zi165 = _ze165.length - 1; _zi165 >= 0; _zi165--) {
                if (_ze165[_zi165] && Number(_ze165[_zi165].d) === _zd165 && Number(_ze165[_zi165].m) === _zm165 && _ze165[_zi165].t) { _zFound165 = String(_ze165[_zi165].t); break; }
              }
            } catch (eZE165) {}
          }
          var _zhRaw165 = null;
          try { if (typeof window.holidayOnDate57 === 'function') _zhRaw165 = window.holidayOnDate57(_zd165 + ' ' + (_MN165[_zm165 - 1] || '')); } catch (eZH165) { _zhRaw165 = null; }
          var _zh165 = (typeof _zhRaw165 === 'string' && _zhRaw165.indexOf('праздникъ:') >= 0) ? _zhRaw165.split('праздникъ:')[1].split(',')[0].trim() : null;
          try { window.__zaharHolPlainCtx132 = { d: _zd165, mn: _zm165, turn: (window.__zaharTurn59e || 0), ts: Date.now() }; } catch (eHC170b) {} /* №170: одноходовый контекстъ даты */
          if (_zFound165 && _zh165) { window.__zaharTail11 = true; try { window.zaharStamp121('chat'); } catch (eZS170a) {} return femizeOut(fillN11(_zDate165 + ', {N}? — въ тетради моей это значится: ' + _zFound165 + ', а по святцамъ въ сей день еще и ' + _zh165 + ' стоитъ!')); } /* №170: оба факта въ одной репликѣ */
          if (_zFound165) { window.__zaharTail11 = true; try { window.zaharStamp121('chat'); } catch (eZS165a) {} return femizeOut(fillN11(_zDate165 + ', {N}? — въ тетради моей это значится: ' + _zFound165 + '.')); }
          if (_zh165) { window.__zaharTail11 = true; return femizeOut(fillN11(_zDate165 + ' — по святцамъ это ' + _zh165 + ', {N}.')); }
          window.__zaharTail11 = true; try { window.zaharStamp121('chat'); } catch (eZS165) {}
          return femizeOut(fillN11(_zDate165 + ' — въ тетради моей о семъ пусто и въ святцахъ не значится, {N}. Дата какъ дата.'));
        }
      }
    }
  } catch (eQD165) {}
  /* №138 Блокъ 1: ружье — нормализация опечатокъ въ самомъ верху (прежде звѣринаго гейта; склейка гласной черезъ $2 — безъ «ружьёё») */
  try { q = String(q).replace(/(^|[^а-яёіѣ])р[уьъ]ж[ьъ]?([еёюя])/gi, '$1ружь$2').replace(/(^|[^а-яёіѣ])рж[ьъ]?([еёюя])/gi, '$1ружь$2'); } catch (eGun138n) {}
  /* №140: слитное «какойлёд» — разделяемъ прежде всѣхъ гейтовъ (далѣе «л[еѣ]д» ловитъ обычный страж) */
  try { q = String(q).replace(/(^|[^а-яёіѣ])какойл[еёѣ]д/gi, '$1какой лёд'); } catch (eKld140) {}
  /* №145: опечатка «гда» → «когда» — прежде слитной разрезки (гдѣ со ятемъ не задѣвается) */
  try { q = String(q).replace(/(^|[^а-яёіѣ])гда(?=[а-яёіѣ]|$)/gi, '$1когда'); } catch (eKog145) {}
  /* №140 эт.2: слитное «когда+слово» — разделяемъ (граница хранитъ «некогда/тогда» цѣлыми) */
  try { q = String(q).replace(/(^|[^а-яёіѣ])когда([а-яёіѣ]+)/gi, '$1когда $2'); } catch (eKog140) {}
  /* №163: «еще какие грибы знаешь» — полный перечень, мимо еды */
  try {
    if (/ещ[её]\s+какие\s+гриб|какие\s+гриб[а-я]*\s+знаеш/i.test(q) && !/подбер[её]зов|подберѣзов|грузд|рыжик|волнуш/.test(q)) {
      var _MP163 = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.MUSHROOMS_LIST_140 && window.ZAHAR_PHRASES.MUSHROOMS_LIST_140.length) ? window.ZAHAR_PHRASES.MUSHROOMS_LIST_140 : ((window.ZAHAR_FBK_142 && window.ZAHAR_FBK_142.MUSHROOMS_LIST_140 && window.ZAHAR_FBK_142.MUSHROOMS_LIST_140.length) ? window.ZAHAR_FBK_142.MUSHROOMS_LIST_140 : null);
      if (_MP163) {
        try { window.__zaharDictListCtx144 = { turn: (window.__zaharTurn59e || 0), ts: Date.now(), topic: 'mushrooms' }; } catch (eDC163p) {}
        var _mi163 = Number(window.__zaharMush163 || 0) % _MP163.length;
        window.__zaharMush163 = _mi163 + 1;
        window.__zaharTail11 = true;
        try { window.zaharStamp121('chat'); } catch (eS163m) {}
        return femizeOut(fillN11(String(_MP163[_mi163])));
      }
    }
  } catch (eMush163) {}
  /* №163: нормализация опечатокъ на входѣ (большой прогонъ) */
  try {
    q = String(q).replace(/(^|[^а-яеіѣ])вколько/gi, '$1сколько');
    q = q.replace(/(^|[^а-яеіѣ])актовност/gi, '$1активност');
    q = q.replace(/(^|[^а-яеіѣ])уле(ц[а-яеіѣ]*)/gi, '$1улиц$2');
    q = q.replace(/(^|[^а-яеіѣ])шампенск/gi, '$1шампанск');
    q = q.replace(/(^|[^а-яеіѣ])раскожи/gi, '$1расскажи');
  } catch (eTypo163) {}

  /* №160: явная подтема въ вопросѣ перезаписываетъ старый замокъ __zaharWxTopic */
  try {
    var _qwx160 = String(q).toLowerCase().replace(/ё/g, 'е').replace(/ѣ/g, 'е').replace(/[ъь]/g, '');
    var _wxk160 = null;
    if (/(?:^|[^а-я])(?:температур|градус)/.test(_qwx160)) _wxk160 = 'temp';
    else if (/(?:^|[^а-я])(?:влажн|гигрометр)/.test(_qwx160)) _wxk160 = 'hum';
    else if (/(?:^|[^а-я])(?:давлен|барометр)/.test(_qwx160)) _wxk160 = 'pr';
    else if (/(?:^|[^а-я])(?:осадк|снег|дожд)/.test(_qwx160)) _wxk160 = 'prc';
    else if (/(?:^|[^а-я])в[е]т[е]?р/.test(_qwx160)) _wxk160 = 'wind';
    if (_wxk160) window.__zaharWxTopic = { k: _wxk160, ts: Date.now(), turn: (window.__zaharTurn59e || 0) };
  } catch (eWx160p) {}

  /* №157: борода и усы — прямой пулъ BEARD_MUSTACHE_138 прежде всякой словарной статьи */
  try {
    var _bPool157 = (window.BEARD_MUSTACHE_138 && window.BEARD_MUSTACHE_138.length) ? window.BEARD_MUSTACHE_138 : ((window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.BEARD_MUSTACHE_138 && window.ZAHAR_PHRASES.BEARD_MUSTACHE_138.length) ? window.ZAHAR_PHRASES.BEARD_MUSTACHE_138 : null);
    if (_bPool157 && /(?:^|[^а-яёіѣ])бород[ауыеѣ]/i.test(q) && /(?:у\s+тебя|тво[яюей]|есть|раст|отраст|бри|нош)/i.test(q)) {
      window.__zaharTail11 = true;
      try { if (window.zaharStamp121) window.zaharStamp121('chat'); } catch (eSt157b) {}
      try { if (window.zaharCtxSet152) window.zaharCtxSet152({ domain: 'chat', sub: 'beard' }); } catch (eCtx157b) {}
      return femizeOut(fillN11(__zDeck156(_bPool157, 'BR138')));
    }
  } catch (eB157) {}
  /* №157/№158: вера — строго церковный пул CHURCH_FAITH_158 прежде словарной статьи; Библія — въ родной вѣткѣ */
  try {
    if (/(?:веришь\s+в\s+бог|в\s+бога\s+веришь|ходи[шл][аи]?\s+в\s+церков|в\s+церков[ьи]\s+(?:ты\s+)?ходи[шл][аи]?|быва[ешл][аи]?\s+в\s+церков|в\s+церков[ьи]\s+(?:ты\s+)?быва[ешл][аи]?|православн|молишься)/i.test(q)) {
      var _fa157 = (window.ZAHAR_CHAT_POOLS && Array.isArray(window.ZAHAR_CHAT_POOLS.FAITH190) && window.ZAHAR_CHAT_POOLS.FAITH190.length) ? window.ZAHAR_CHAT_POOLS.FAITH190 : null;
      var _faArr157 = (_fa157 ? _fa157.slice() : ['Верую, сударь, но не богомолецъ: безъ длинныхъ проповѣдей обхожусь, а Творца почитаю — особенно когда линія безъ помѣхъ идетъ.', 'Ходить къ заутренѣ не всегда успеваю — смены мешаютъ. Но безъ веры никакому аппарату лучше не станетъ, это точно.']);
      var _cf158 = (window.ZAHAR_PHRASES && Array.isArray(window.ZAHAR_PHRASES.CHURCH_FAITH_158) && window.ZAHAR_PHRASES.CHURCH_FAITH_158.length) ? window.ZAHAR_PHRASES.CHURCH_FAITH_158 : null; /* №158: строго церковный пул — отдельно от Библии */
      if (_cf158) _faArr157 = _cf158.slice(); /* №158: церковь/вера — только CHURCH_FAITH_158 */
      window.__zaharTail11 = true;
      try { if (window.zaharStamp121) window.zaharStamp121('chat'); } catch (eSt157f) {}
      try { if (window.zaharCtxSet152) window.zaharCtxSet152({ domain: 'chat', sub: 'faith' }); } catch (eCtx157f) {}
      return femizeOut(fillN11(__zDeck156(_faArr157, 'FT157')));
    }
  } catch (eFa157) {}

/* №154.4: землякъ — «я живу въ Барнаулѣ» — живой отклик и запись города въ профиль */
try {
  var _low154z = String(q).toLowerCase();
  if (/жив[уею]\s+въ?\s*барнаул/i.test(_low154z)) {
    try { if (window.ZAHAR_PROFILE && typeof window.ZAHAR_PROFILE.noteUltimate98 === 'function') window.ZAHAR_PROFILE.noteUltimate98('гость живетъ въ Барнаулѣ — землякъ'); } catch (eNZ154z) {}
    try { if (typeof window.zaharStamp121 === 'function') window.zaharStamp121('chat'); } catch (eSt154z) {}
    if (window.zaharCtxSet152) window.zaharCtxSet152({ domain: 'chat', sub: 'zemlak' });
    window.__zaharTail11 = true;
    if (!window.zaharZemlak155) window.zaharZemlak155 = [
      'Въ Барнаулѣ живете, {N}? Такъ мы съ вами земляки! Стало быть, и Иркутскую улицу, и Демидовскій столпъ, и нашу Обь-матушку знаете не понаслышкѣ. Примѣтилъ въ тетрадкѣ!',
      'Землякъ, {N}! Гость съ Барнаула — это мне по сердцу. И Лесной шинокъ, и гимназіи помню все.',
      'Такъ вы барнаульский, {N}? Тогда разговоръ мѣстный: Обь нынчѣ полая — осенью промывало прилично.',
      'Съ Барнаула пишете, {N}? Рѣдко здѣсь земляка встрѣтишь — депеши ходятъ по всей губерніи.',
      'Барнаульский гость, {N}? Значитъ, и со станичной линией знакомы: моихъ вестей читали наверняка.'
    ];
    return femizeOut(fillN11(__zDeck156((window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.ZEMLAK_155 && window.ZAHAR_PHRASES.ZEMLAK_155.length) ? window.ZAHAR_PHRASES.ZEMLAK_155 : window.zaharZemlak155, 'ZM156')));
  }
} catch (eZem154z) {}
try { q = String(q).replace(/(?:^|[^а-яё])([аa][сз]скажи)(?![а-яё])/gi, '$1расскажи'); } catch (eNorm156) {}
  try { q = String(q).replace(/(^|[^а-яёіѣ])м[еи]гнитн/gi, '$1магнитн'); } catch (eNorm158a) {} /* №158: опечатка магнитной бури — «мегнитная/мигнитная» к магнитной */
try {
  var _preLow156 = String(q).toLowerCase();
  var _sgP156 = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.SIGNAL_GOOD_156 && window.ZAHAR_PHRASES.SIGNAL_GOOD_156.length) ? window.ZAHAR_PHRASES.SIGNAL_GOOD_156 : null;
  if (_sgP156 && /(?:связь|слышно|слышимость)\s+(?:сейчас\s+|сегодня\s+|нынче\s+)?(?:очень\s+)?(?:хорош|отличн|чисто|чудесно)/i.test(_preLow156)) {
    window.__zaharTail11 = true;
    try { if (window.zaharStamp121) window.zaharStamp121('chat'); } catch (eSg156s) {}
    try { if (window.zaharCtxSet152) window.zaharCtxSet152({ domain: 'chat', sub: 'signal' }); } catch (eSg156c) {}
    return femizeOut(fillN11(__zDeck156(_sgP156, 'SG156')));
  }
  var _nyP156 = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.NEW_YEAR_WORK_190 && window.ZAHAR_PHRASES.NEW_YEAR_WORK_190.length) ? window.ZAHAR_PHRASES.NEW_YEAR_WORK_190 : null;
  if (_nyP156 && /нов(?:ый|ого|ому|ым|ом|ы[йе])?\s*год/.test(_preLow156) && /(?:ты|один|одна|с\s+кем|съ\s+кем|у\s+меня|мо[йяею]\w*|мне|отмеча|встреч|праздн|будеш)/.test(_preLow156)) {
    window.__zaharTail11 = true;
    try { if (window.zaharStamp121) window.zaharStamp121('chat'); } catch (eNy156s) {}
    try { if (window.zaharCtxSet152) window.zaharCtxSet152({ domain: 'chat', sub: 'newyear' }); } catch (eNy156c) {}
    return femizeOut(fillN11(__zDeck156(_nyP156, 'NY156')));
  }
  var _cmP156 = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.CHAYNAYA_MORE_156 && window.ZAHAR_PHRASES.CHAYNAYA_MORE_156.length) ? window.ZAHAR_PHRASES.CHAYNAYA_MORE_156 : null;
  if (_cmP156 && (/(?:взвар|тобольск)/i.test(_preLow156) || (/(?:чайн[а-я]*)/i.test(_preLow156) && /(?:где|называ|стоит|находится)/i.test(_preLow156) && !/(?:купить|приобре|почем|цен)/i.test(_preLow156)))) {
    window.__zaharTail11 = true;
    try { if (window.zaharStamp121) window.zaharStamp121('chat'); } catch (eCm156s) {}
    try { if (window.zaharCtxSet152) window.zaharCtxSet152({ domain: 'chat', sub: 'chaynaya' }); } catch (eCm156c) {}
    return femizeOut(fillN11(__zDeck156(_cmP156, 'CM156')));
  }
  var _fc156 = window.__zaharFoodCtx153;
  var _tn156 = (typeof window.__zaharTurn59e === 'number') ? window.__zaharTurn59e : 0;
  if (_fc156 && _tn156 - (_fc156.turn || 0) === 1 && (/(?:^|[^а-я])(?:что|а)\s+ещ[её]|ещ[её]\s+что/.test(_preLow156) || /^\s*а?\s*ещ[её]\s*$/i.test(_preLow156))) {
    var _fp156 = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.FOOD_MORE_153 && window.ZAHAR_PHRASES.FOOD_MORE_153.length) ? window.ZAHAR_PHRASES.FOOD_MORE_153 : null;
    if (_fp156) {
      var _fi156 = (_fc156.i == null) ? 0 : (_fc156.i + 1);
      if (_fi156 >= _fp156.length) _fi156 = _fi156 % _fp156.length;
      _fc156.i = _fi156;
      _fc156.turn = _tn156;
      window.__zaharTail11 = true;
      try { if (window.zaharStamp121) window.zaharStamp121('chat'); } catch (eFm156s) {}
      return femizeOut(fillN11(String(_fp156[_fi156])));
    }
  }
} catch (ePre156) {}
/* №152: разрезка слитныхъ местоимений */
try { q = String(q).replace(/(него|нее|неё|нея)(осталось|дней)/gi, '$1 $2'); } catch (eNego152) {}
/* №152: восстановленіе погодной подтемы после ПОВТОРИ */
try {
  if (/(?:^|[^а-я])(?:сегодня|нынче|сейчас|вчера|позавчера|завтра|послезавтра)(?:[^а-я]|$)/.test(String(q).toLowerCase()) && window.__zaharTopicCtx152Keep && window.__zaharTopicCtx152Keep.topic) {
    if (!window.__zaharTopicCtx102 || (Date.now() - (window.__zaharTopicCtx102.ts || 0)) >= 180000) {
      window.zaharTopicCtxWrite(window.__zaharTopicCtx152Keep.topic, window.__zaharTopicCtx152Keep.sub, 'chat');
    }
    try { delete window.__zaharTopicCtx152Keep; } catch (eDel152) {}
  }
} catch (eRepR152) {}
/* №152: гостевыя двери — рыба по нитѣ, чай, домохозяйка, ѣлка, магнитка, спиртное, разсказъ */
try {
  var _l152 = String(q).toLowerCase().split('\u0451').join('е').split('\u044a').join('').split('\u0463').join('е');
  var _P152 = (window.ZAHAR_PHRASES || {}), _B152 = (window.ZAHAR_G152_BAK || {});
  /* №154.4: резервы пуловъ чая и ѣлки — на случай, если ZAHAR_PHRASES еще не инициализированъ */
  if (!window.zaharReserve154) window.zaharReserve154 = { /* №169: резервъ очищенъ — живой текстъ въ zahar_phrases.js */
    TEA_CHOICE_152: [],
    ELKA_152: []
  };
  /* №154.4: приоритет — прямой ZAHAR_PHRASES, затем снимок _B152, затем вшитый резерв */
  var _pk152 = function (nm152) {
    var _a152 = ((_P152[nm152] && _P152[nm152].length) ? _P152[nm152] : ((_B152[nm152] && _B152[nm152].length) ? _B152[nm152] : null));
    if (!_a152 && window.zaharReserve154 && window.zaharReserve154[nm152] && window.zaharReserve154[nm152].length) _a152 = window.zaharReserve154[nm152];
    return _a152 ? __zDeck156(_a152) : null;
  };
  if (window.zaharCtxSet152) window.zaharCtxSet152({ text: _l152 });
  /* рыба по живой нитѣ */
  var _fctx152 = window.__zaharFishCtx151;
  if (_fctx152 && _fctx152.idx != null && ((window.__zaharTurn59e || 0) - (_fctx152.turn || 0)) <= 2 && !/кто\s+так|что\s+за\s+рыб|нерест|рецепт|вкус/.test(_l152)) {
    var _fr152 = null;
    if (_l152.length <= 30 && /(?:^|[^а-я])(?:а\s+)?(?:щук|нал[иі]м|нал[е]з|окун|судак|ерш|карас|язь|лещ|сорог|чебак|чабак|густер|уклейк|пескар|елец|таймен|хариус|нельм|стерляд|муксун|пеляд|ленок|плотв)/.test(_l152)) {
      _fr152 = (typeof window.zaharFishReply === 'function') ? window.zaharFishReply(String(q), _fctx152.idx) : null;
    }
    if (!_fr152 && /кл[е]в|клю|бер[е]т/.test(_l152) && /(?:него|нее|неё)/.test(_l152)) {
      _fr152 = (typeof window.zaharFishReply === 'function') ? window.zaharFishReply(String(q), _fctx152.idx) : null;
    }
    if (_fr152) {
      try { window.zaharStamp121('klev') /* №155: канонъ — реле klev на ШИНЕ 9 */; } catch (eSt152f) {}
      if (window.zaharCtxSet152) window.zaharCtxSet152({ domain: 'fish', entity: 'fish' });
      window.__zaharTail11 = true; window.__zaharLastGoodOut151 = String(_fr152);
      return femizeOut(fillN11(String(_fr152)));
    }
  }
  /* чай */
  if (/чай/.test(_l152) && /(?:зелен|черн|предпочита|какой\s+чай)/.test(_l152)) {
    var _tea152 = _pk152('TEA_CHOICE_152');
    if (_tea152) { try { window.zaharStamp121('chat'); } catch (eSt152a) {} if (window.zaharCtxSet152) window.zaharCtxSet152({ domain: 'chat', sub: 'tea' }); window.__zaharTail11 = true; window.__zaharLastGoodOut151 = String(_tea152); return femizeOut(fillN11(_tea152)); }
  }
  /* домохозяйка и дѣти */
  if (String(q).indexOf('?') < 0 && /домохозяйк|домом\s+занимаюсь|веду\s+хозяйство|(?:сына|дочь|дочку|детей|ребенка)\s+в\s+школу\s+вожу/.test(_l152)) {
    try {
      if (typeof window.noteUltimate98 === 'function') {
        if (/домохозяйк/.test(_l152)) window.noteUltimate98('bio', 'домохозяйка');
        else if (/домом\s+занимаюсь|веду\s+хозяйство/.test(_l152)) window.noteUltimate98('bio', 'ведетъ хозяйство');
        if (/сын/.test(_l152)) window.noteUltimate98('people', 'сынъ');
        else if (/доч/.test(_l152)) window.noteUltimate98('people', 'дочь');
        else if (/дет|ребен|дѣт/.test(_l152)) window.noteUltimate98('people', 'дѣти');
      }
    } catch (eNu152) {}
    var _cd152 = 'близкимъ вашимъ', _ca152 = 'домашнія заботы';
    if (/сын/.test(_l152)) { _cd152 = 'сыну вашему'; _ca152 = 'сына-школьника'; }
    else if (/доч/.test(_l152)) { _cd152 = 'дочери вашей'; _ca152 = 'дочь-школьницу'; }
    else if (/дет|ребен|дѣт|ребят/.test(_l152)) { _cd152 = 'дѣтямъ вашимъ'; _ca152 = 'дѣтей-школьниковъ'; }
    var _ghf152 = _pk152('GUEST_HOME_FAMILY_152');
    if (_ghf152) { var _gho152 = String(_ghf152).split('{CHILD_D}').join(_cd152).split('{CHILD_A}').join(_ca152); try { window.zaharStamp121('chat'); } catch (eSt152b) {} if (window.zaharCtxSet152) window.zaharCtxSet152({ domain: 'chat', sub: 'family' }); window.__zaharTail11 = true; window.__zaharLastGoodOut151 = String(_gho152); return femizeOut(fillN11(_gho152)); }
  }
  /* ѣлка — прежде каникулъ */
  if (/(?:^|[^а-я])(?:[её]лк)/.test(_l152)) {
    var _elk152 = _pk152('ELKA_152');
    if (_elk152) { try { window.zaharStamp121('chat'); } catch (eSt152e) {} if (window.zaharCtxSet152) window.zaharCtxSet152({ domain: 'chat', sub: 'elka' }); window.__zaharTail11 = true; window.__zaharLastGoodOut151 = String(_elk152); return femizeOut(fillN11(_elk152)); }
  }
  /* магнитная буря: вчера / завтра */
  if (/магнит/.test(_l152) || /(?:^|[^а-я])бур/.test(_l152)) {
    if (/вчера|позавчера/.test(_l152)) {
      try { window.zaharStamp121('chat') /* №155: канонъ — реле chat на ШИНЕ 8 */; } catch (eSt152m1) {}
      if (window.zaharCtxSet152) window.zaharCtxSet152({ domain: 'weather', sub: 'magnit' });
      try { window.zaharTopicCtxWrite('weather', 'mag_storm', 'state-machine'); } catch (eM159c) {} /* №159: «сегодня» после вчерашней бури — сводка, а не отказъ */
      window.__zaharTail11 = true;
      return femizeOut(fillN11('Вчерашнихъ записей магнитографа въ журнале не храним, {N}: лента отхожая, приборы пишутъ лишь нынешній часъ. На сіе — стрелка стоитъ ровно.'));
    }
    if (/завтра/.test(_l152)) {
      var _kd152 = (window.__zaharKp140 && window.__zaharKp140.data) || null;
      var _mx152 = 0;
      if (_kd152 && _kd152.length) {
        try {
          var _now152 = Date.now();
          for (var _ki152 = 0; _ki152 < _kd152.length; _ki152++) {
            var _kv152 = _kd152[_ki152];
            var _ktt152 = (typeof _kv152[0] === 'string') ? Date.parse(_kv152[0]) : NaN;
            if (isNaN(_ktt152) || (_ktt152 - _now152) < 24 * 3600000 || (_ktt152 - _now152) > 48 * 3600000) continue;
            var _kv152n = parseFloat(_kv152[1]);
            if (!isNaN(_kv152n) && _kv152n > _mx152) _mx152 = _kv152n;
          }
        } catch (eKp152) {}
      }
      try { window.zaharStamp121('chat') /* №155: канонъ — реле chat на ШИНЕ 8 */; } catch (eSt152m2) {}
      if (window.zaharCtxSet152) window.zaharCtxSet152({ domain: 'weather', sub: 'magnit' });
      try { window.zaharTopicCtxWrite('weather', 'mag_storm', 'state-machine'); } catch (eM159d) {} /* №159: «сегодня» после завтрашней сводки — живая сводка */
      window.__zaharTail11 = true;
      if (_mx152 >= 4.5) return femizeOut(fillN11('По вѣдомости станціи, {N}, магнитная буря на завтра обещаетъ до ' + String(_mx152).split('.').join(',') + ' — заиграютъ компасы и телеграфъ.'));
      return femizeOut(fillN11('Магнитныхъ записей на завтра приборы не обещаютъ, {N}: ленту закажу — покажу завтра же.'));
    }
  }
  /* спиртное */
  if (/алкогол|спиртн|водк|вино|портер|пив|шампанск|коньяк|настойк|наливк|лик[е]р/.test(_l152) && /любиш|пьеш|нравит|употребля|отнош/.test(_l152)) {
    var _alc152 = _pk152('ALCOHOL_142');
    if (_alc152) { try { window.zaharStamp121('chat'); } catch (eSt152d) {} if (window.zaharCtxSet152) window.zaharCtxSet152({ domain: 'chat', sub: 'alco' }); window.__zaharTail11 = true; window.__zaharLastGoodOut151 = String(_alc152); return femizeOut(fillN11(_alc152)); }
  }
  /* разсказъ о прошедшемъ безъ вопроса */
  if (String(q).indexOf('?') < 0 && !/рыбалк|охот|погод|трактир|кл[е]в|рыб|магнит|бур|чай|школ|елк/.test(_l152) && !/(?:^|[^а-я])ли(?:[^а-я]|$)/.test(_l152) && !/(?:^|[^а-я])(?:ты|вы|тебя|вас)(?:$|[^а-я])/.test(_l152) /* №159: «ты/вы» — вопросъ къ Захару, не разсказъ гостя */ && /(?:^|[^а-я])(?:я\s+)?(?:ходил[аи]?|ездил[аи]?|побывал[аи]?|видел[аи]?|понравил[аоись]*|посещал[аи]?)/.test(_l152)) {
    var _gs152 = _pk152('GUEST_STORY_152');
    if (_gs152) { try { window.zaharStamp121('chat'); } catch (eSt152c) {} if (window.zaharCtxSet152) window.zaharCtxSet152({ domain: 'chat', sub: 'story' }); window.__zaharTail11 = true; window.__zaharLastGoodOut151 = String(_gs152); return femizeOut(fillN11(_gs152)); }
  }
} catch (eDoors152) {}

  var s = String(q || ''); if (!s.trim()) return null;
  var low = s.toLowerCase().replace(/ъ/g, '').replace(/ё/g, 'е');
  /* №143: прямой вызовъ ведомости льда — «какой лѣдъ / сколько льда» отвѣчаетъ живой цифрою на верхнемъ ярусе, прежде всѣхъ гейтовъ */
  try {
    if (/(?:^|[^а-я])л[еёѣ]д|льд/i.test(low) && /(?:какой|сколько|толщин|мер)/i.test(low) && typeof window.zaharService122 === 'function') {
      var _ice143 = window.zaharService122(s);
      if (_ice143) { window.__zaharTail11 = true; try { window.zaharStamp121('klev'); } catch (eS144a) {} return _ice143; }
    }
  } catch (eIce143) {}

  /* №150: «Уровень Оби» — прямой перехватъ водомерного поста на верхнемъ ярусе, прежде статей и мостовъ */
  try {
    if (/(?:уровень|воды|сколько\s+воды).{0,15}(?:р[еѣ]к|оби|обь|вод)/i.test(low)
      && !/(?:температур|градус|тепло|льд|клев|клю|снаст|водятся|водится|водя|знаешь|знает)/.test(low)
      && !/как[иеы]+х?\s+рыб|какая\s+рыба|что\s+за\s+рыб|каких\s+рыб/.test(low)
      && typeof window.ZAHAR_RIVER_ASK === 'function') {
      try { zaharRiverNote127(null); } catch (eNB127r150) {}
      try { window.zaharStamp121('river'); } catch (eSt150r) {}
      return window.ZAHAR_RIVER_ASK();
    }
  } catch (eRiv150) {}

    try {
    window.P139 = window.P139 || {};
    if (typeof window.P139.noteGun !== 'function') window.P139.noteGun = function (s) {
      try {
        var _g = JSON.parse(localStorage.getItem('zahar_gun_139') || '[]');
        if (!Array.isArray(_g)) _g = [];
        _g.push({ q: String(s || '').slice(0, 160), ts: Date.now() });
        while (_g.length > 20) _g.shift();
        localStorage.setItem('zahar_gun_139', JSON.stringify(_g));
        try { if (window.ZAHAR_PROFILE && typeof window.ZAHAR_PROFILE.noteUltimate98 === 'function') window.ZAHAR_PROFILE.noteUltimate98(s); } catch (eNG139b) {}
      } catch (eNG139) {}
    };
    if (typeof window.P139.noteEvent !== 'function') window.P139.noteEvent = function (ev) {
      try {
        ev = ev || {};
        if (!ev.n) return false;
        var _e = JSON.parse(localStorage.getItem('zahar_events_139') || '[]');
        if (!Array.isArray(_e)) _e = [];
        for (var _i139 = 0; _i139 < _e.length; _i139++) if (String(_e[_i139].n) === String(ev.n)) return false;
        ev.ts = Date.now();
        _e.push(ev);
        while (_e.length > 50) _e.shift();
        localStorage.setItem('zahar_events_139', JSON.stringify(_e));
        try { if (window.ZAHAR_PROFILE && typeof window.ZAHAR_PROFILE.noteUltimate98 === 'function') window.ZAHAR_PROFILE.noteUltimate98('записано: ' + (ev.t ? ev.t + ' — ' : '') + ev.n + (ev.d ? ' (' + ev.d + ')' : '')); } catch (eNE139b) {}
        return true;
      } catch (eNE139) { return false; }
    };
    if (typeof window.P139.getEvents !== 'function') window.P139.getEvents = function () {
      try {
        var _raw139g = localStorage.getItem('zahar_events_139');
        if (_raw139g) {
          var _arr139g = JSON.parse(_raw139g);
          if (Array.isArray(_arr139g)) {
            var _cln139g = _arr139g.filter(function (ev) {
              var _evT139g = String((ev && ev.t) || '');
              return !/(?:долгот|рассвет|закат|погод|температур|сколько|какая|какой)/i.test(_evT139g);
            });
            if (_cln139g.length !== _arr139g.length) localStorage.setItem('zahar_events_139', JSON.stringify(_cln139g));
          }
        }
      } catch (eCG164) {}
      /* №164: чистка due — мусорныя записи-вопросы не должны числиться сроками */
      try {
        if (window.ZAHAR_PROFILE && Array.isArray(window.ZAHAR_PROFILE.due)) {
          var _dl139g = window.ZAHAR_PROFILE.due.filter(function (dv) {
            var _dvT164 = (typeof dv === 'string') ? dv : String((dv && dv.val) || '');
            return !/(?:долгот|рассвет|закат|погод|температур|сколько|какая|какой)/i.test(_dvT164);
          });
          if (_dl139g.length !== window.ZAHAR_PROFILE.due.length) {
            window.ZAHAR_PROFILE.due = _dl139g;
            if (typeof window.ZAHAR_PROFILE.save === 'function') { try { window.ZAHAR_PROFILE.save(); } catch (eSV164) {} }
          }
        }
      } catch (eCG164b) {}
      try { var _e2 = JSON.parse(localStorage.getItem('zahar_events_139') || '[]'); return Array.isArray(_e2) ? _e2 : []; } catch (eGE139) { return []; }
    };
    try { window.P139.getEvents(); } catch (eCG164z) {}
  } catch (eP139) {}

    /* №139А femOut139: дублер перенесенъ въ самое начало pre103 (№157) */
  /* №145: прямой словарный трактъ — статья изъ ZAHAR_DICT_FILE прежде звѣринаго гейта
     (звѣри — барсукъ, лось и пр. — не задѣваются, ихъ статья какъ была, такъ и осталась у гейта);
     рендеръ по чину dictAnswer88: ««Слово» — толкованіе», штампъ enc */
  /* №147: слушатель жалованья — «недостатокъ/маловато/хватает?» по свежему следу payReply (SALARY_MODEST_147) */
  try {
    var _sc147 = window.__zaharSalaryCtx147;
    if (_sc147) {
      var _sf147 = false;
      var _tNow147 = (typeof window.__zaharTurn59e === 'number') ? window.__zaharTurn59e : 0;
      if (_tNow147 && typeof _sc147.turn === 'number') _sf147 = (_tNow147 - _sc147.turn) <= 1;
      if (!_sf147 && typeof _sc147.ts === 'number') _sf147 = (Date.now() - _sc147.ts) < 180000;
      if (_sf147 && /(?:не\s+густ|маловат|скромн|не\s+разгуля|немного|маловато|хватает)/i.test(low)
          && !/густер|рыб|кл[еёѣ]в|вод|погод|температур|градус/i.test(low)) {
        var _payPool147 = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.SALARY_MODEST_147 && window.ZAHAR_PHRASES.SALARY_MODEST_147.length) ? window.ZAHAR_PHRASES.SALARY_MODEST_147 : SALARY_MODEST_147_FB;
        var _payI147 = __zDeckIdx156(_payPool147);
        window.__zaharPik146 = window.__zaharPik146 || {};
        if (window.__zaharPik146.PAY === _payI147) _payI147 = (_payI147 + 1) % _payPool147.length;
        window.__zaharPik146.PAY = _payI147;
        window.__zaharTail11 = true;
        try { window.zaharStamp121('chat'); } catch (eS147b) {}
        return femizeOut(fillN11(String(_payPool147[_payI147])));
      }
    }
  } catch (eSal147) {}

  /* №148: слушатель трактирныхъ вестей — «еще/дальше/ну» по свежему следу, словарный трактъ не задѣвается */
  try {
    var _tnCtx148 = window.__zaharTraktirCtx148 || null;
    if (_tnCtx148) {
      var _tnFresh148 = false;
      var _tNow148 = (typeof window.__zaharTurn59e === 'number') ? window.__zaharTurn59e : 0;
      if (_tNow148 && typeof _tnCtx148.turn === 'number') _tnFresh148 = (_tNow148 - _tnCtx148.turn) <= 1;
      if (!_tnFresh148 && typeof _tnCtx148.ts === 'number') _tnFresh148 = (Date.now() - _tnCtx148.ts) < 180000;
      if (_tnFresh148 && /^\s*(?:а?\s*ещ[её]|дальше|ну)\s*[!.?]*$/i.test(low)) {
        var _tnPool148 = (window.__zaharTraktirNews190 && window.__zaharTraktirNews190.length) ? window.__zaharTraktirNews190 : null;
        if (_tnPool148) {
          var _tnIdx148 = (typeof _tnCtx148.idx === 'number' && _tnCtx148.idx >= 0) ? (_tnCtx148.idx + 1) % _tnPool148.length : __zDeckIdx156(_tnPool148);
          window.__zaharTraktirCtx148 = { turn: _tNow148, ts: Date.now(), idx: _tnIdx148 };
          window.__zaharTail11 = true;
          try { window.zaharStamp121('chat'); } catch (eSt148t) {}
          return femizeOut(fillN11(_tnPool148[_tnIdx148]));
        }
      }
    }
  } catch (eTn148) {}
  /* №148: живое приглашеніе на рыбалку — по свежему рыбьему следу Захаръ самъ зоветъ на Обь къ зорѣ */
  try {
    var _inv148 = window.__zaharInvite59 || null;
    if (_inv148 && _inv148.t === 'fish') {
      var _tNow148f = (typeof window.__zaharTurn59e === 'number') ? window.__zaharTurn59e : 0;
      if (_tNow148f && typeof _inv148.tick === 'number' && (_tNow148f - _inv148.tick) <= 1
          && /(?:^|[^а-я])(?:пойд[её]ш|пойд[её]м(?:те)?|поедем(?:те)?|съ?\s?тобой|вм[еѣ]ст[еѣ]|когда[^а-я]{0,6}(?:рыб|кл[еѣ]в|об[ьи]))/i.test(low)
          && !/не\s+пой|отказ|не\s+хоч|не\s+мог|растолк|что\s+такое|кто\s+такой/.test(low)) {
        var _invPool148 = [
          'Само собою, {N}: на Обь къ зорѣ — туманъ надъ водой, чебакъ стаями ходитъ. Воскресенье запишу въ тетрадь, снасть наведите съ вечера.',
          'Извольте, {N}: Обь къ зорѣ — уха въ котелкѣ, гусиные перья на поплавки. Воскресенье запишу въ тетрадь, места скажу у мостковъ.'
        ];
        window.__zaharTail11 = true;
        try { window.zaharStamp121('klev'); } catch (eSt148i) {}
        return femizeOut(fillN11(__zDeck156(_invPool148)));
      }
    }
  } catch (eInv148) {}
  try {
    if (!/(?:^|[^а-я])(?:барсук|ло[сь]|зайц|медвед|медвѣд|волк|лис|собол|рыс|б[ѣе]лк|глухар|тетерев|кабан|косул)/.test(low) && !/кл[еёѣ]в|клю|бер[её]т/.test(low) && !(typeof window.zaharFishIntent174 === 'function' && window.zaharFishIntent174(q) === 'klev')) { /* №175: «КЛЁВЪ НАЛИМА» мимо словарной статьи — интентъ прежде словаря */
      var _dA145 = (typeof window.zaharDictArticle126 === 'function') ? window.zaharDictArticle126(low) : null;
      if (_dA145 && _dA145.w && _dA145.d) {
        var _dD145 = String(_dA145.d).trim();
        var _dB145 = String(_dA145.b || '').trim();
        try { window.__zaharDictAns96 = true; } catch (eDA96145) {} /* №96: словарь — безъ обычныхъ добивокъ */
        try { window.zaharStamp121('enc'); } catch (eS145a) {}
        return femizeOut(fillN11('«' + _dA145.w + '» — ' + (_dB145 ? _dB145 + (_dD145 ? ' ' + _dD145 : '') : _dD145)));
      }
    }
  } catch (eDA145) {}
  /* №120.1: ранній звѣрій гейтъ въ pre103 — статья прежде словарныхъ поисковъ (барсукъ и пр.) */
  try {
    var _nq120p = low.replace(/ѣ/g, 'е');
    if (/(?:^|[^а-я])(?:что\s+за|кто\s+так[а-я]+|что\s+такое|звѣръ\s+такой|зверь\s+такой)/.test(_nq120p)) {
      var _bwPats120 = [[/(?:^|[^а-я])барсук/, 'барсук'], [/(?:^|[^а-я])ло[сь]/, 'лось'], [/(?:^|[^а-я])зайц/, 'заяц'], [/(?:^|[^а-я])(?:медвед|медвѣд)/, 'медвѣдь'], [/(?:^|[^а-я])волк/, 'волк'], [/(?:^|[^а-я])лис/, 'лиса'], [/(?:^|[^а-я])собол/, 'соболь'], [/(?:^|[^а-я])рыс/, 'рысь'], [/(?:^|[^а-я])б[ѣе]лк/, 'белка'], [/(?:^|[^а-я])глухар/, 'глухарь'], [/(?:^|[^а-я])тетерев/, 'тетерев'], [/(?:^|[^а-я])кабан/, 'кабан'], [/(?:^|[^а-я])косул/, 'косуля']];
      var _bw120p = null;
      for (var _bi120 = 0; _bi120 < _bwPats120.length; _bi120++) { if (_bwPats120[_bi120][0].test(_nq120p)) { _bw120p = _bwPats120[_bi120][1]; break; } }
      if (_bw120p) {
        var _art120 = (window.ZAHAR_BEAST_WHO70 && window.ZAHAR_BEAST_WHO70[_bw120p]) || (Z120_BEAST_MINI120[_bw120p] || null);
        if (_art120) { window.__zaharTail11 = true; return fillN11(_art120); }
      }
    }
  } catch (eBP120) {}
  /* №114-3.4: уточненія по удержанию перенесены на вершину стража (№114-3.9, прежде chat() и словарныхъ поисковъ) */
  /* №114-3.6: анти-дребезгъ — идентичная депеша въ тѣченіе 1500 мс возвращаетъ прежній отвѣтъ */
  try {
    var _dq114 = window.__zaharPreQ114;
    if (_dq114 && _dq114.q === s && Date.now() - (_dq114.ts || 0) < 1500 && window.__zaharLastOut11) return String(window.__zaharLastOut11);
    window.__zaharPreQ114 = { q: s, ts: Date.now(), turn: (window.__zaharTurn59e || 0)};
  /* №138 Блокъ 1: ружье — два сценарія (свершившаяся покупка и намѣреніе), выше кастома и рыбалки */
  try {
    /* №140: напоминанье о покупке изъ тетради — гость отозвался «купилъ/взялъ/да» (безъ отрицанія) */
    try {
      var _rc140 = window.__zaharBuyRemindCtx140;
      var _turnR140 = (_rc140 && typeof window.__zaharTurn59e === 'number') ? (window.__zaharTurn59e - (_rc140.turn || 0)) : 999;
      var _lastOutR140 = String(window.__zaharLastOut11 || '');
      if (_rc140 && _turnR140 <= 1 && /купили ли/i.test(_lastOutR140) &&
          /(?:^|[^а-я])(?:да|купил[аи]?|взял[аи]?|приобрел[аи]?)(?:[^а-я]|$)/i.test(low) &&
          !/не\s+(?:купил|взял|брал|покупал)/i.test(low)) {
        try { if (window.P139 && typeof window.P139.noteGun === 'function') window.P139.noteGun(String(_rc140.item || 'ружье')); } catch (eNG140b) {}
        try { window.__zaharBuyRemindCtx140 = null; } catch (eRc140b) {}
        var _outR140 = femizeOut(fillN11(rot139(window.GUN_BOUGHT_138, NB_GUN_BOUGHT138)));
        if (_outR140) { window.__zaharTail11 = true; return _outR140; }
      }
    } catch (eRem140) {}
    /* №140: слушатель активенъ? — любое уточненіе марки/калибра идетъ въ него, а не въ новую покупку */
    var _actGpre140 = false;
    try {
      var _cg140 = window.__zaharGunBuyCtx138;
      _actGpre140 = !!(_cg140 && typeof window.__zaharTurn59e === 'number' && ((window.__zaharTurn59e - (_cg140.turn || 0)) <= 1));
    } catch (eActG140) {}
    var _gunBought138 = !_actGpre140 && /(?:купил[аи]?|приобрел[аи]?|взял[аи]?)\s+(?:себ[еѣ]\s+)?(?:ружь|берданк[а-яё]*|тулк[а-яё]*|ствол[а-яё]*|винтовк[а-яё]*)|ружь[а-яё]*\s+(?:уже\s+)?(?:купил[аи]?|приобрел[аи]?|взял[аи]?)/i.test(s); /* №139Б gunBuyW139: бердан/тулк/ствол/винтовка — тоже покупка; №140: гейтъ слушателя */
    var _gunToZahar159 = /(?:^|[^а-я])(?:ты|вы|у\s+тебя|у\s+вас)(?:$|[^а-я])/i.test(s); /* №159: обращеніе къ Захару въ фразѣ о ружьѣ */
    if (_gunBought138 && _gunToZahar159) { /* №159: «ТЫ купил ружье» — канонъ копилки, безъ записи покупкіи и безъ слушателя */
      window.__zaharTail11 = true;
      try { window.zaharStamp121('chat'); } catch (eS159g) {}
      return femizeOut(fillN11(rot139(_zaharNoGun160, _zaharNoGun160)));
    }
    if (_gunBought138) {
      try { if (window.P139 && typeof window.P139.noteGun === 'function') window.P139.noteGun(s); } catch (eNG139a) {}
      try { window.__zaharGunBuyCtx138 = { turn: (window.__zaharTurn59e || 0), ts: Date.now() }; } catch (eGc139) {}
      /* №140: марка названа въ первой фразѣ — варианты съ вопросами мимо (калибръ, Морозовъ) исключены */
      var _gPool140 = (window.GUN_BOUGHT_138 && window.GUN_BOUGHT_138.length) ? window.GUN_BOUGHT_138 : NB_GUN_BOUGHT138;
      if (/бердан|одноствол|тулк[аи]|морозов|16\s*к/i.test(s)) {
        var _gFlt140 = _gPool140.filter(function (x) {
          var t = String(x);
          if (/какой\s+калибръ\s+взяли/i.test(t)) return false;
          if (/морозов/i.test(s) && /морозова/i.test(t)) return false;
          return true;
        });
        if (_gFlt140.length) _gPool140 = _gFlt140;
      }
      var _outBuy139 = femizeOut(fillN11(rot139(_gPool140, NB_GUN_BOUGHT138)));
      if (_outBuy139) { window.__zaharTail11 = true; try { window.zaharStamp121('chat'); } catch (eS144b) {} return _outBuy139; }
    }
    if (/ружь/.test(low) && /(?:купить|приобрести|выбрать|посов[еѣ]т[а-яё]*|хочу\s+ружь|надобно\s+ружь)/i.test(low) && !/(?:купил|приобрел|взял)/i.test(low)) {
      window.__zaharTail11 = true;
      try { window.zaharStamp121('chat'); } catch (eS144c) {}
      return femizeOut(fillN11(NB_PU_GUN189));
    }
  } catch (eGun138) {}
  /* №139А/Б: слушатель марок ружья — одноходовый: активен только при свежем контексте покупки __zaharGunBuyCtx138 */
  try {
    var _lg139 = String(low || '');
    var _ctxG139 = null;
    try { _ctxG139 = window.__zaharGunBuyCtx138 || null; } catch (eCtxG139) {}
    var _turnDiff139 = (_ctxG139 && typeof window.__zaharTurn59e === 'number' && typeof _ctxG139.turn === 'number') ? (window.__zaharTurn59e - _ctxG139.turn) : 999;
    var _activeG139 = !!(_ctxG139 && _turnDiff139 <= 1);
    if (_activeG139 && _lg139.indexOf('?') >= 0 && /погод|кл[еѣ]в|праздник|дожд|мороз|тепло|ветер|температур/i.test(_lg139)) _activeG139 = false;
    if (_activeG139 && /библи|священн[а-я]*\s+писан|евангел|псалтир/i.test(_lg139)) { _activeG139 = false; try { window.__zaharGunBuyCtx138 = null; } catch (eBib158b) {} } /* №158: Библія въ gun-слушателе не перехватывается */
    if (_activeG139 && /(?:^|[^а-я])(?:купил|приобрел|взял)(?:$|[^а-я])/i.test(_lg139)) { try { window.__zaharGunBuyCtx138 = null; } catch (eGv159) {} _activeG139 = false; } /* №159: повторъ глагола покупки — не марка ружья */
    if (_activeG139) {
      try { if (window.P139 && typeof window.P139.noteGun === 'function') window.P139.noteGun(s); } catch (eNG139c) {}
      try { window.__zaharGunBuyCtx138 = null; } catch (eGc139c) {}
      var _outBrand139 = null;
      if (/тул[кч]|двуствол|одноствол|бердан|морозов|16|шестнадцат|12|двенадцат|20|двадцат|централк|курков|шомпол/i.test(_lg139)) {
        _outBrand139 = femizeOut(fillN11(rot139(window.GUN_KNOWN_138, ['Отличный выборъ, {N}! Промысловики такое ружье хвалятъ. Записалъ въ тетрадку.'])));
      } else {
        _outBrand139 = femizeOut(fillN11(rot139(window.GUN_UNKNOWN_138, ['Экое мудреное названіе, {N} — впервые о такомъ слышу! Но въ тетрадку примѣчу.'])));
      }
      if (_outBrand139) { window.__zaharTail11 = true; try { window.zaharStamp121('chat'); } catch (eS144d) {} return _outBrand139; }
    }
  } catch (eGU139) {}
  /* №138 Блокъ 4: день рожденія гостя — чтеніе записи и контекстъ «какого числа» (выше хуковъ Захара о его собственномъ) */
  try {
    var _bdayRead138 = function () {
      var d138 = '';
      try {
        if (window.ZAHAR_PROFILE && window.ZAHAR_PROFILE.get) {
          var p138 = window.ZAHAR_PROFILE.get();
          if (p138) {
            if (p138.birthday) d138 = String(p138.birthday);
            else if (p138.bday) d138 = String(p138.bday);
            else if (p138.facts && p138.facts.birthday) d138 = String(p138.facts.birthday);
            if (!d138 && p138.due && p138.due.length) {
              for (var _d138 = p138.due.length - 1; _d138 >= 0; _d138--) {
                var _ev138 = (p138.due[_d138] && typeof p138.due[_d138] === 'object') ? String(p138.due[_d138].val || '') : String(p138.due[_d138] || '');
                if (/^(?:день\s+)?рожден/i.test(_ev138) && !/(?:жены?|муж|сын|доч|брат|сестр|анн|андре|виктор|мари|петр|олег|ирин|ельен)/i.test(_ev138)) { /* №168: родня и чужіе имена изъяты */ d138 = _ev138.replace(/(?:день\s+)?рожден[а-яёіѣ]*[ъь]?\s*[—:-]?\s*/i, '').trim(); break; }
              }
            }
          }
        }
        if (!d138 && typeof window.zaharMemory === 'function') {
          var _nb138 = window.zaharMemory();
          if (_nb138 && _nb138.notebook) {
            if (_nb138.notebook.birthday) d138 = String(_nb138.notebook.birthday);
            else if (_nb138.notebook.facts && _nb138.notebook.facts.birthday) d138 = String(_nb138.notebook.facts.birthday);
          }
        }
        if (!d138) {
          try {
            var _evs156 = (window.P139 && typeof window.P139.getEvents === 'function') ? window.P139.getEvents() : (JSON.parse(localStorage.getItem('zahar_events_139') || '[]') || []);
            if (Array.isArray(_evs156)) {
              for (var _ei156 = _evs156.length - 1; _ei156 >= 0; _ei156--) {
                var _e156 = _evs156[_ei156];
                if (_e156 && /^(?:день|дня)\s+рожден[а-яёіѣ]*$/i.test(String(_e156.n || '').trim()) && _e156.d) { /* №165: только чистая статья — родня изъята */
                  var _mn156 = _e156.m;
                  if (typeof _mn156 === 'number') { var _MM156 = ['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря']; _mn156 = (_mn156 >= 1 && _mn156 <= 12) ? _MM156[_mn156 - 1] : ''; }
                  d138 = _e156.d + (_mn156 ? ' ' + _mn156 : '');
                  break;
                }
              }
            }
          } catch (eBE156) {}
        }
      } catch (eBR138) {}
      return d138;
    };
    var _bq138 = /(?:когда|какого\s+числа|помниш[ьъ]?\s+ли)\s+(?:у\s+меня\s+|мой\s+)?день\s+рожден[иіяе]/i.test(low);
    var _bctx138 = window.__zaharTopicCtx102;
    var _bNum138 = !!(_bctx138 && _bctx138.topic === 'birthday' && ((window.__zaharTurn59e || 0) - (_bctx138.turn || 0)) <= 1 && /(?:^|[^а-я])какого\s+числа/i.test(low));
    var _kinB165 = /(?:жены?|муж|сын|доч|брат|сестр)/.test(low) || /(?:^|[^а-яёіѣ])(?:анн|андре|виктор|мари|петр|олег|ирин|ельен)/i.test(low); /* №165: имя/родня — не личный день рождения */
    if ((_bq138 || _bNum138) && !_kinB165) { /* №165: чужой день рождения не читается изъ профиля */
      var _bd138 = _bdayRead138();
      window.zaharTopicCtxWrite('birthday', null, 'chat');
      if (_bd138) {
        window.__zaharTail11 = true;
        return femizeOut(fillN11('День вашего рожденія записанъ у меня въ тетрадкѣ, {N}: ' + (/^\d+/.test(String(_bd138).trim()) ? String(_bd138).trim().replace(/(\d+)\s+/, '$1-го ') : _bd138) + '!'));
      }
      if (!_bNum138) {
        window.__zaharTail11 = true;
        return femizeOut(fillN11('Въ тетрадкѣ о днѣ вашего рожденія покаместъ пусто, {N}. Назовите число и мѣсяцъ — впишу по чину!'));
      }
    }
  } catch (eBD138q) {}

  } catch (eDq114) {}

    try {
    var _lowD = String(low || '').trim();
      /* №154: имена собственные (съ заглавной) и родня вопроса — для строгой сверки тетради */
      var _kinQ154 = (String(_lowD).match(/(?:жены?|муж|сын|доч|брат|сестр)/) || [])[0] || null;
      var _qNames154 = [];
      try {
        var _qw154 = String(q || '').split(/[\s,.!?;:«»()]+/);
        for (var _wi154 = 0; _wi154 < _qw154.length; _wi154++) {
          var _w154 = String(_qw154[_wi154]);
          if (_w154.length >= 3 && /^[А-ЯЁІѢ]/.test(_w154) && !/^(?:Когда|Через|Сколько|Какого|Какой|Какая|Будет|Нынче|Сегодня|Скажите|Подскажите|Уважаемый|Здравствуйте|Дорогой|Милостивый)$/.test(_w154)) {
            _qNames154.push(_w154.toLowerCase().replace(/ё/g, 'е').replace(/ѣ/g, 'е').replace(/[ъь]/g, ''));
          }
        }
      } catch (eQn154) {}
      var _MON139 = [
        ['январ', 1], ['феврал', 2], ['март', 3], ['апрел', 4], ['ма[йя]', 5], ['июн', 6],
        ['июл', 7], ['август', 8], ['сентябр', 9], ['октябр', 10], ['ноябр', 11], ['декабр', 12]
      ];
      var _monOf139 = function (str) {
        for (var _mi139 = 0; _mi139 < _MON139.length; _mi139++) {
          var _reM = new RegExp(_MON139[_mi139][0], 'i');
          if (_reM.test(str)) return _MON139[_mi139][1];
        }
        return 0;
      };
      var _dword139 = function (n) {
        if (n % 10 === 1 && n % 100 !== 11) return n + ' день';
        if (n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20)) return n + ' дня';
        return n + ' дней';
      };
      var _dateStr139 = function (d, m, gen) {
        var _mo = ['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'][m - 1] || '';
        return d + '-' + (gen ? 'го' : 'е') + ' ' + _mo;
      };
      var _daysTo139 = function (d, m) {
        try {
          var _now = new Date();
          var _nowD = new Date(_now.getFullYear(), _now.getMonth(), _now.getDate(), 12, 0, 0);
          var _t1 = new Date(_now.getFullYear(), m - 1, d, 12, 0, 0);
          if (_t1 < _nowD) _t1 = new Date(_now.getFullYear() + 1, m - 1, d, 12, 0, 0);
          return Math.round((_t1 - _nowD) / 86400000);
        } catch (eDT139x) { return -1; }
      };
      var _pascha139 = function (y) {
        try {
          var a = y % 19, b = y % 4, cc = y % 7;
          var d = (19 * a + 15) % 30;
          var e = (2 * b + 4 * cc + 6 * d + 6) % 7;
          var _julD = (d + e <= 9) ? (22 + d + e) : (d + e - 9);
          var _julM = (d + e <= 9) ? 3 : 4;
          var _g = new Date(Date.UTC(y, _julM - 1, _julD, 12));
          _g.setUTCDate(_g.getUTCDate() + 13);
          return { d: _g.getUTCDate(), m: _g.getUTCMonth() + 1 };
        } catch (eP139x) { return null; }
      };
      /* №148: универсальный резолверъ праздниковъ — переходящіе по Пасхѣ и неподвижные святцы */
      var _holMap148 = function (q) {
        try {
          var s = String(q || '').toLowerCase().replace(/ё/g, 'е').replace(/ѣ/g, 'е').replace(/[ъь]/g, '');
          var _y148 = (new Date()).getFullYear();
          var _fx148 = function (dd, mm, k, g, sT) { return { k: k, d: { d: dd, m: mm }, g: g, s: sT }; };
          var _rl148 = function (dd, k, g, sT) {
            var _pa148 = _pascha139(_y148);
            if (!_pa148) return null;
            var _dd148 = new Date(_y148, _pa148.m - 1, _pa148.d + dd);
            if (_dd148.getFullYear() !== _y148) { var _pb148 = _pascha139(_y148 + 1); if (!_pb148) return null; _dd148 = new Date(_y148 + 1, _pb148.m - 1, _pb148.d + dd); }
            return { k: k, d: { d: _dd148.getDate(), m: _dd148.getMonth() + 1 }, g: g, s: sT };
          };
          var _sp148 = null;
          if (/медов[а-я]*\s+спас/.test(s)) _sp148 = _fx148(14, 8, 'medspas', 'Медоваго Спаса', 'Медовый Спасъ стоитъ {DT}, {N}: соты выламываютъ, медъ въ церкви освящаютъ — первый изъ трехъ Спасовъ.');
          else if (/яблочн[а-я]*\s+спас/.test(s)) _sp148 = _fx148(19, 8, 'yabspas', 'Яблочнаго Спаса', 'Яблочный Спасъ стоитъ {DT}, {N}: яблоки до этого дня не едятъ, а тутъ освящаютъ и угощаютъ.');
          else if (/орехов[а-я]*\s+спас/.test(s)) _sp148 = _fx148(29, 8, 'orehspas', 'Ореховаго Спаса', 'Ореховый Спасъ стоитъ {DT}, {N}: орехи дозреваютъ, холсты полощутъ — хлебный Спасъ лѣто кончаетъ.');
          else if (/(?:^|[^а-я])спас(?:$|[^а-я])/.test(s) && !/спасиб|спасат|спаса[йе]|спасен/.test(s)) _sp148 = _fx148(14, 8, 'spas', 'Спасовъ', 'Спасовъ три, {N}: медовый — {DT}, яблочный — 19-го августа, ореховый — 29-го. Медоваго перваго ждутъ: соты выламываютъ, медъ освящаютъ.');
          if (_sp148) return _sp148;
          if (/радониц/.test(s)) return _rl148(9, 'radonica', 'Радоницы', 'Радоница выпадаетъ на {DT}, {N} — девятый день по Пасхѣ: поминаютъ усопшихъ, на кладбище съ яйцами и кутьей ходятъ.');
          if (/вознесен/.test(s)) return _rl148(39, 'voznesenie', 'Вознесенія', 'Вознесеніе Господне выпадаетъ на {DT}, {N} — сороковой день по Пасхѣ: Господь возносится на небо, до Троицы поминаютъ.');
          if (/троиц/.test(s)) return _rl148(49, 'troica', 'Троицы', 'Троица выпадаетъ на {DT}, {N} — пятидесятый день по Пасхѣ: березки въ домѣ ставятъ, зеленью убираются, венки вьютъ.');
          if (/духов\s+ден/.test(s)) return _rl148(50, 'duhovden', 'Духова дня', 'Духовъ день выпадаетъ на {DT}, {N} — слѣдъ за Троицей: землю березовыми ветками устилаютъ, домы зеленью кропятъ.');
          if (/вербн/.test(s)) return _rl148(-7, 'verbnoe', 'Вербнаго воскресенья', 'Вербное воскресенье выпадаетъ на {DT}, {N} — недѣля предъ Пасхой: вербѣ освящаютъ и ею стѣны хлещутъ — къ здоровью.');
          if (/прощен/.test(s)) return _rl148(-48, 'proshenoe', 'Прощенаго воскресенья', 'Прощеное воскресенье выпадаетъ на {DT}, {N} — предъ самымъ Постомъ: другъ друга прощаютъ, постъ наступаетъ.');
          if (/красн[а-я]*\s+горк|горк[а-я]*\s+красн/.test(s)) return _rl148(8, 'krasnagorka', 'Красной горки', 'Красная горка выпадаетъ на {DT}, {N} — первое воскресенье по Пасхѣ: свадьбы играютъ, горы солнцемъ красятся.');
          if (/ср[еѣ]тен/.test(s)) return _fx148(15, 2, 'sretenie', 'Срѣтенія Господня', 'Срѣтеніе Господне въ святцахъ стоитъ {DT}, {N}: свечи въ церкви освящаютъ, зиму съ лѣтомъ встрѣчаютъ.');
          if (/благов[еѣ]щен/.test(s)) return _fx148(7, 4, 'blagoveshenie', 'Благовѣщенія', 'Благовѣщеніе въ святцахъ стоитъ {DT}, {N} — «птица гнезда не вьетъ, девица косы не плететъ»: всякое дѣло откладываютъ.');
          if (/успен/.test(s)) return _fx148(28, 8, 'uspenie', 'Успенія Богородицы', 'Успеніе Богородицы въ святцахъ стоитъ {DT}, {N}: жатва поджата, гостинцы святятъ — Успенскій постъ.');
          if (/воздвиж/.test(s)) return _fx148(27, 9, 'vozdvizhenie', 'Воздвиженія креста', 'Воздвиженіе креста Господня въ святцахъ стоитъ {DT}, {N} — змѣи въ норы прячутся, въ лѣсъ не ходятъ.');
          if (/введен/.test(s)) return _fx148(4, 12, 'vedenie', 'Введенія', 'Введеніе въ святцахъ стоитъ {DT}, {N} — Богородицу въ храмъ вводятъ: съ этого дня зима въ полную силу входитъ.');
          if (/ильин/.test(s)) return _fx148(2, 8, 'ilinden', 'Ильина дня', 'Ильинъ день въ святцахъ стоитъ {DT}, {N} — Илья-пророкъ громъ держитъ: съ этого дня дождь студенѣетъ.');
          if (/никол/.test(s)) return _fx148(22, 5, 'nikolin', 'Николина дня', 'Николинъ день вешній въ святцахъ стоитъ {DT}, {N} — Николу угодника поминаютъ, дороги въ поезды благословляютъ.');
          if (/казанск/.test(s)) return _fx148(4, 11, 'kazanskaya', 'Казанской иконы', 'Казанская въ святцахъ стоитъ {DT}, {N} — иконы Казанской Божьей Матери день: съ него зима заводится.');
          if (/юрьев[а-яёіѣ]*\s+д[еѣ]?н/.test(s)) return _fx148(9, 12, 'yurievden', 'Юръева дня', 'Юръевъ день въ святцахъ стоитъ {DT}, {N} — осенній Юръевъ день: въ новый домъ въ призывъ въходятъ.'); /* №163 */
          return null;
        } catch (eHM148) { return null; }
      };
      /* №140 эт.2: слушатель праздниковъ — «сколько до него дней» по свежему следу святцевъ */
      try {
        var _hctx140 = window.__zaharHolidayCtx140 || null;
        if (_hctx140 && _hctx140.t) {
          var _fresh140 = false;
          var _tNow140 = (typeof window.__zaharTurn59e === 'number') ? window.__zaharTurn59e : 0;
          if (_tNow140 && typeof _hctx140.turn === 'number') _fresh140 = (_tNow140 - _hctx140.turn) <= 1;
          if (!_fresh140 && typeof _hctx140.ts === 'number') _fresh140 = (Date.now() - _hctx140.ts) < 180000;
          if (_fresh140) {
            var _pro140 = /(?:^|[^а-яёіѣ])(?:него|неё|нея|она|он|этого)(?:$|[^а-яёіѣ])/i.test(_lowD);
            var _cnt140 = /сколько/i.test(_lowD) || /через\s+сколько/i.test(_lowD);
            var _named140 = /пасх|крещен|купал|рождеств|маслениц/i.test(_lowD);
            var _bareCnt141 = /^(?:а\s+)?(?:через\s+сколько\s+(?:дней|суток)|сколько\s+(?:дней|суток)\s+осталось|сколько\s+(?:дней\s+)?до\s+(?:него|нее|неё|нея|этого)\s+(?:дней\s+)?осталось)[?!.]*$/i.test(_lowD); /* №141: короткій счетный вопросъ безъ местоименія — «через сколько дней» по следу святцевъ */
            if (_cnt140 && !_named140 && (_pro140 || _bareCnt141) && (/(?:^|[^а-яёіѣ])до(?:$|[^а-яёіѣ])/i.test(_lowD) || /через\s+сколько/i.test(_lowD) || _bareCnt141)) {
              var _hd140 = _daysTo139(_hctx140.d, _hctx140.m);
              if (_hd140 >= 0) {
                var _pickT140 = function (arr, dflt) {
                  if (typeof rot139 === 'function') { try { return rot139(arr, [dflt]); } catch (eR140x) {} }
                  return dflt;
                };
                var _hrep140 = null;
                if (_hd140 === 0) _hrep140 = _pickT140(window.DAYS_TODAY_139, 'Сегодня какъ разъ {TARGET}, {N}! Календарь на стѣнѣ это число кажетъ — не прозевайте.');
                else if (_hd140 === 1) _hrep140 = _pickT140(window.DAYS_TOMORROW_139, 'Всего одинъ денекъ остался, {N} — уже завтра {TARGET}!');
                else _hrep140 = _pickT140(window.DAYS_UNTIL_139, 'По моему счету, {N}, до {TARGET} ({DATE_STR}) осталось {DAYS_WORD}. Календарь на стѣнѣ не совретъ!');
                var _hout140 = femizeOut(fillN11(_hrep140)
                  .replace(/\{TARGET\}/g, _hctx140.t)
                  .replace(/\{DATE_STR\}/g, _dateStr139(_hctx140.d, _hctx140.m, false))
                  .replace(/\{DAYS_WORD\}/g, _dword139(_hd140)));
                if (_hout140) { window.__zaharTail11 = true; try { window.zaharStamp121('enc'); } catch (eS144e) {} return _hout140; }
              }
            }
          }
        }
      } catch (eHC140) {}
      var _hit139 = null;
      /* №140: развилка «КОГДА / СКОЛЬКО ДНЕЙ» — счетъ только при «сколько дней/суток/времени/через сколько»;
         «когда Пасха/Крещеніе/Купала/Рождество/Масленица» — къ святцамъ: дата и обрядъ, безъ сухого «осталось N дней» */
      var _cntQ140 = /сколько\s+(?:дн|сут|врем)|через\s+сколько\s+дн/i.test(_lowD);
      var _whenQ140 = /(?:^|[^а-я])когда(?:[^а-я]|$)/i.test(_lowD);
      if (!_cntQ140 && _whenQ140) {
        var _svWhen140 = '';
        if (/д(?:ень|ня)\s+рожден/i.test(_lowD)) _svWhen140 = '';
        else if (/пасх/i.test(_lowD)) _svWhen140 = 'пасха';
        else if (/крещен/i.test(_lowD)) _svWhen140 = 'крещен';
        else if (/купал/i.test(_lowD)) _svWhen140 = 'купала';
        else if (/маслениц/i.test(_lowD)) _svWhen140 = 'масленица';
        else if (/рождеств/i.test(_lowD)) _svWhen140 = 'рожд';
        else { var _hpk148 = _holMap148(_lowD); if (_hpk148) _svWhen140 = _hpk148.k; }
        if (_svWhen140) {
          var _sdt140 = null, _swd140 = '';
          if (_hpk148) { _sdt140 = _hpk148.d; _swd140 = _hpk148.s; }
          else if (_svWhen140 === 'пасха') {
            try {
              var _pc140 = _pascha139((new Date()).getFullYear());
              var _pc2b140 = _pascha139((new Date()).getFullYear() + 1);
              var _today140 = new Date();
              var _pn140 = _pc140 ? new Date(_today140.getFullYear(), _pc140.m - 1, _pc140.d) : null;
              _sdt140 = (_pn140 && _pn140 >= new Date(_today140.getFullYear(), _today140.getMonth(), _today140.getDate())) ? _pc140 : _pc2b140;
            } catch (ePas140) { _sdt140 = null; }
            _swd140 = 'Пасха нынче выпадаетъ на {DT}, {N} — свѣтлый праздникъ: къ нему красятъ яйца, пекутъ куличи, съ заутрени христосуются и такъ до Вознесенія.';
          } else if (_svWhen140 === 'крещен') {
            _sdt140 = { d: 19, m: 1 };
            _swd140 = 'Крещеніе Господне въ святцахъ стоитъ 19-го января, {N}. На Оби вырубаютъ іордань — прорубь крестомъ, вода освящается, и смѣльчаки окунаются. По старинѣ въ эту ночь вся вода цѣлитъ.';
          } else if (_svWhen140 === 'купала') {
            _sdt140 = { d: 7, m: 7 };
            _swd140 = 'Иванъ Купала по новому счѣту — 7-го іюля, {N}. Ночь сама волшебная: костры на берегахъ жгутъ, въ воду венки бросаютъ, къ солнцу на зарѣ росой умываются. Обь въ эту ночь шумитъ особливо.';
          } else if (_svWhen140 === 'рожд') {
            _sdt140 = { d: 7, m: 1 };
            _swd140 = 'Рождество Христово въ святцахъ — 7-го января, {N}. Накануне Сочельникъ, со звезды разговляются: кутья на столѣ, свечи, а ночами колядовщики по домамъ ходятъ.';
          } else if (_svWhen140 === 'масленица') {
            try {
              var _pc140m = _pascha139((new Date()).getFullYear());
              if (_pc140m) { var _dm140 = new Date((new Date()).getFullYear(), _pc140m.m - 1, _pc140m.d - 56); _sdt140 = { d: _dm140.getDate(), m: _dm140.getMonth() + 1 }; }
            } catch (eMsl140) { _sdt140 = null; }
            _swd140 = 'Масленіца начнется {DT}, {N} — недѣля предъ Постомъ. Блины всю недѣлю пекутъ, съ горъ катаются, на объеденіе чучело зимы сжигаютъ — проводы зимы идутъ.';
          }
          if (_sdt140 && _swd140) {
            try { window.__zaharHolidayCtx140 = { t: (_hpk148 ? _hpk148.g : ({ 'пасха': 'Пасхи', 'крещен': 'Крещенія', 'купала': 'Ивана Купалы', 'масленица': 'Масленицы', 'рожд': 'Рождества' }[_svWhen140] || _svWhen140)), d: _sdt140.d, m: _sdt140.m, turn: (window.__zaharTurn59e || 0), ts: Date.now() }; } catch (eHw140) {}
            window.__zaharTail11 = true;
            try { window.zaharStamp121('enc'); } catch (eS144f) {}
            return femizeOut(fillN11(_swd140.replace('{DT}', _dateStr139(_sdt140.d, _sdt140.m, true))));
          }
        }
        /* №145: тетрадь событийъ — «когда X» по записямъ гостя (zahar_events_139: {n, t, d, m});
           день рожденія гостя — врата ниже, потому ограда на «рожден/годовщин» */
        try {
          if ((/(?:когда|какого\s+числа)/.test(_lowD) && (!/(?:рожден|годовщин)/.test(_lowD) || /(?:жены?|муж|сын|доч|брат|сестр)/.test(_lowD) || _qNames154.length > 0)) || /(?:через\s+)?сколько\s+дн/.test(_lowD) || /(?:^|[^а-яёіѣ])до\s+дн[яе]\s+рожден/i.test(_lowD)) { /* №154+№163: счётные вопросы доходятъ до тетради */
            var _evs145 = (window.P139 && typeof window.P139.getEvents === 'function') ? window.P139.getEvents() : [];
            var _evq145 = String(_lowD || '').replace(/ё/g, 'е').replace(/ѣ/g, 'е').replace(/[ъь]/g, '');
            var _evHit145 = null, _evLen145 = 0;
            for (var _ei145 = 0; _ei145 < _evs145.length; _ei145++) {
              var _evO145 = _evs145[_ei145];
              if (!_evO145 || !_evO145.n || typeof _evO145.d !== 'number' || typeof _evO145.m !== 'number') continue;
              var _evn145 = String(_evO145.n).toLowerCase().replace(/ё/g, 'е').replace(/ѣ/g, 'е').replace(/[ъь]/g, '').trim();
              /* №154: строгая сверка родни и имён — дата жены не встанетъ на вопросъ о братѣ */
              var _evOk154 = true;
              var _kinE154 = (_evn145.match(/(?:жены?|муж|сын|доч|брат|сестр)/) || [])[0] || null;
              if (_kinQ154 && _kinE154 && _kinQ154.slice(0, 3) !== _kinE154.slice(0, 3)) _evOk154 = false;
              if (_kinQ154 && !_kinE154 && _qNames154.length) {
                _evOk154 = false;
                for (var _zi154 = 0; _zi154 < _qNames154.length; _zi154++) {
                  var _qn154 = _qNames154[_zi154];
                  if (_qn154.length >= 3 && (_evn145.indexOf(_qn154.slice(0, 3)) === 0 || _qn154.indexOf(_evn145.slice(0, 3)) === 0)) { _evOk154 = true; break; }
                }
              }
              if (!_kinQ154 && _qNames154.length && /(?:рожден|годовщин)/.test(_lowD)) {
                var _evNameOk154 = false;
                for (var _zi2 = 0; _zi2 < _qNames154.length; _zi2++) {
                  var _qn2 = _qNames154[_zi2];
                  if (_qn2.length >= 3 && (_evn145.indexOf(_qn2.slice(0, 3)) >= 0 || _qn2.indexOf(_evn145.slice(0, 3)) === 0)) { _evNameOk154 = true; break; }
                }
                _evOk154 = _evNameOk154;
              }
              if (!_evOk154) continue;
              if (_evn145 && _evq145.indexOf(_evn145) >= 0 && _evn145.length > _evLen145) { _evHit145 = _evO145; _evLen145 = _evn145.length; }
              /* №146: корневая нормализация — «съ женой», «жены Анны»; общий пристав не короче 3 буквъ, ѣ и еръ сняты,
                 служебные слова (когда/день/рожденья) къ сличенью не идутъ */
              var _rootStop146 = /(?:^(?:когда|какого|числа|день|рождения|рожденье|рожденья|годовщин|какой|какая|что|это|моей|моего|мою|моим|меня|тебя|нас|мой|моя)$)/;
              var _evWords146 = _evn145.split(/\s+/);
              var _evQWords146 = _evq145.split(/\s+/);
              var _rootHit146 = false;
              for (var _qi146 = 0; _qi146 < _evQWords146.length && !_rootHit146; _qi146++) {
                if (_evQWords146[_qi146].length < 3 || _rootStop146.test(_evQWords146[_qi146])) continue;
                for (var _wi146 = 0; _wi146 < _evWords146.length && !_rootHit146; _wi146++) {
                  if (_evWords146[_wi146].length < 3 || _rootStop146.test(_evWords146[_wi146])) continue;
                  if (_evQWords146[_qi146].indexOf(_evWords146[_wi146]) === 0 || _evWords146[_wi146].indexOf(_evQWords146[_qi146]) === 0) _rootHit146 = true;
                }
              }
              if (_rootHit146 && _evn145.length > _evLen145) { _evHit145 = _evO145; _evLen145 = _evn145.length; }
            }
            if (_evHit145) {
              var _evNow145 = new Date();
              var _evY145 = _evNow145.getFullYear();
              var _evD145 = new Date(_evY145, _evHit145.m - 1, _evHit145.d);
              var _evIn145 = Math.round((_evD145 - new Date(_evY145, _evNow145.getMonth(), _evNow145.getDate())) / 864e5);
              if (_evIn145 < 0) { _evD145 = new Date(_evY145 + 1, _evHit145.m - 1, _evHit145.d); _evIn145 = Math.round((_evD145 - new Date(_evY145, _evNow145.getMonth(), _evNow145.getDate())) / 864e5); }
              var _evTxt145 = (typeof _dateStr139 === 'function') ? _dateStr139(_evHit145.d, _evHit145.m, true) : (_evHit145.d + '.' + _evHit145.m);
              var _evDays145 = (_evIn145 === 0) ? 'нынчѣ какъ разъ' : ((_evIn145 === 1) ? 'завтра' : ('Черезъ ' + _evIn145 + ' ' + ((_evIn145 % 10 === 1 && _evIn145 % 100 !== 11) ? 'день' : ((Math.floor(_evIn145 / 10) % 10 !== 1 && _evIn145 % 10 >= 2 && _evIn145 % 10 <= 4) ? 'дня' : 'дней'))));
              window.__zaharTail11 = true;
              return femizeOut(fillN11(zaharCapName146('Въ тетради событийъ значится, {N}: «' + _evHit145.n + '» — ' + _evTxt145 + '. ' + _evDays145 + '.')));
            }
          }
        } catch (eEv145) {}
        /* не святцевый вопросъ и не счетный — датникъ молчитъ, дѣло пойдетъ дальшѣ */
        /* №146: фолбэкъ о близкихъ — въ тетради покаместъ пусто, родня въ запросѣ (штампъ enc) */
        try {
          if (((/(?:когда|какого\s+числа)/.test(_lowD) || /(?:через\s+)?сколько\s+дн/.test(_lowD)) && /(?:рожден|годовщин)/.test(_lowD) && /(?:жены?|муж|сын|доч|брат|сестр)/.test(_lowD)) || (/(?:рожден|годовщин)/.test(_lowD) && _qNames154.length && _qNames154.length < 3)) { /* №154: счётные и именные вопросы о роднѣ — честный ответъ */
            window.__zaharTail11 = true;
            try { window.zaharStamp121('enc'); } catch (eS146a) {}
            return fillN11(zaharCapName146('Въ тетради событийъ о семъ покаместъ не записано, {N}. Проговорите имя и число — впишу и не забуду.'));
          }
        } catch (eEv146b) {}
        return null;
      }
      /* №140 эт.2: запись памятной даты перенесена выше подсчета — повествовательная запись прежде вратъ дня рожденія */
      /* 5) запись памятной даты: команда + распознанная дата */
      var _mSave139 = _lowD.match(/^(?:запиши|впиши|пометь|отмет|запишите|впишите)[\s.,;:!?]+(.+)$/i);
      if (_mSave139) {
        var _body139 = String(_mSave139[1] || '').trim().replace(/[.!?]+$/, '');
        if (!/^(?:сколько|какой|какая|когда|через|что|кто)\b/i.test(_body139) && _body139.length >= 5) {
          var _dY139 = _body139.match(/(\d{1,2})[\s-]*(?:го|е|ого|ое|я)?[\s-]+([а-яё]+)/i) || _body139.match(/([а-яё]+)\s+(\d{1,2})/i);
          var _sDay139 = 0, _sMon139 = 0, _dateTxt139 = '';
          if (_dY139) {
            _sDay139 = Number(_dY139[1]);
            _sMon139 = _monOf139(String(_dY139[2]));
            _dateTxt139 = _sDay139 + '-го ' + String(_dY139[2]).charAt(0).toLowerCase() + String(_dY139[2]).slice(1);
          }
          if (_sDay139 && _sMon139) {
            var _title139 = _body139.replace(_dY139[0], ' ').replace(/[\s,.;:!?]+/g, ' ').trim();
            _title139 = _title139.replace(/^(?:у\s+меня|у\s+нас|мой|моя|моего|моей)\s+/i, '').trim();
            if (!_title139 || _title139.length > 48) _title139 = 'важная дата';
            var _saved139 = (window.P139 && typeof window.P139.noteEvent === 'function') ? window.P139.noteEvent({ t: _title139, n: _title139, d: _sDay139, m: _sMon139 }) : false;
            if (_saved139) {
              window.__zaharTail11 = true;
              var _evRep139 = String(window.EVENT_DATE_SAVED_139 || '');
              if (Array.isArray(window.EVENT_DATE_SAVED_139)) _evRep139 = rot139(window.EVENT_DATE_SAVED_139);
              var _outSave139 = femizeOut(fillN11(_evRep139).replace(/\{EVENT\}/g, zaharCapName146(_title139)).replace(/\{DATE_STR\}/g, _dateTxt139));
              if (_outSave139) { try { window.zaharStamp121('enc'); } catch (eS144g) {} return _outSave139; }
            }
          }
        }
      }
      /* №139Б: повествовательная запись памятной даты — без команды, по маркеру события и даты */
      if (!_mSave139 && _lowD.indexOf('?') < 0 && !/(?:сколько|какой|какая|какое|когда|через\s+сколько|что\s+за|кто)\b/i.test(_lowD) && !/долгот|рассвет|восход|закат/i.test(_lowD) && /(?:день\s+рожден|годовщин|свадьб|юбиле|именин|отъезд|долг|у\s+нас|у\s+моей|у\s+моего|жены|мужа|сына|дочери|брата|сестры|поездк|встреч)/i.test(_lowD)) {
        var _dP139 = _lowD.match(/(\d{1,2})\s*(?:го|е|ого|ое|я)?\s*([а-яё]+)/i);
        if (_dP139) {
          var _pDay139 = Number(_dP139[1]);
          var _pMon139 = _monOf139(String(_dP139[2]));
          if (_pDay139 >= 1 && _pDay139 <= 31 && _pMon139) {
            var _pDateTxt139 = _pDay139 + '-го ' + String(_dP139[2]).charAt(0).toLowerCase() + String(_dP139[2]).slice(1);
            var _pTitle139 = String(_lowD).replace(_dP139[0], ' ').replace(/[\s,.;:!?]+/g, ' ').replace(/^\s+/g, '').replace(/^(?:запиши|впиши|пометь|отмет|запишите|впишите)\s+/i, '').replace(/^(?:у\s+меня|у\s+нас|у\s+моей|у\s+моего|мой|моя|моего|моей)\s+/i, '').replace(/\s+(?:у\s+меня|у\s+нас|мой|моя)$/i, '').trim();
            if (!_pTitle139 || _pTitle139.length > 48) _pTitle139 = 'важная дата';
            var _pSaved139 = (window.P139 && typeof window.P139.noteEvent === 'function') ? window.P139.noteEvent({ t: _pTitle139, n: _pTitle139, d: _pDay139, m: _pMon139 }) : false;
            if (_pSaved139) {
              window.__zaharTail11 = true;
              var _pEvRep139 = String(window.EVENT_DATE_SAVED_139 || '');
              if (Array.isArray(window.EVENT_DATE_SAVED_139)) _pEvRep139 = rot139(window.EVENT_DATE_SAVED_139);
              var _pOutSave139 = femizeOut(fillN11(_pEvRep139).replace(/\{EVENT\}/g, zaharCapName146(_pTitle139)).replace(/\{DATE_STR\}/g, _pDateTxt139));
              if (_pOutSave139) { try { window.zaharStamp121('enc'); } catch (eS144h) {} return _pOutSave139; }
            } else {
              /* №143: дубль въ тетрадкѣ — событие съ такимъ названіемъ уже вписано; подтверждаемъ по чину, въ подсчетъ дня рожденія гостя не проваливаемся */
              var _dupE143 = null;
              try {
                if (window.P139 && typeof window.P139.getEvents === 'function') {
                  var _evs143 = window.P139.getEvents() || [];
                  for (var _evi143 = 0; _evi143 < _evs143.length; _evi143++) {
                    if (String(_evs143[_evi143].n) === _pTitle139) { _dupE143 = _evs143[_evi143]; break; }
                  }
                }
              } catch (eDup143) {}
              if (_dupE143) {
                window.__zaharTail11 = true;
                try { window.zaharStamp121('enc'); } catch (eS144i) {}
                return femizeOut(fillN11(zaharCapName146('Эта дата уже вписана въ мою тетрадку, {N}: ' + _pTitle139 + ' — ' + _pDateTxt139 + '. Помню по чину!')));
              }
            }
          }
        }
      }
      /* 1) праздники и Пасха */
      var _hol139 = null;
      if (/пасх/i.test(_lowD)) {
        var _yP139 = (new Date()).getFullYear();
        var _pk1 = _pascha139(_yP139), _pk2 = _pascha139(_yP139 + 1);
        var _pkNow = _pk1 ? new Date(_yP139, _pk1.m - 1, _pk1.d, 12) : null;
        var _pkToday = new Date(_yP139, (new Date()).getMonth(), (new Date()).getDate(), 12);
        _hol139 = (_pkNow && _pkNow >= _pkToday) ? { t: 'Пасхи', d: _pk1.d, m: _pk1.m } : (_pk2 ? { t: 'Пасхи', d: _pk2.d, m: _pk2.m } : null);
      }
      else if (/стар[оа][йи]?\s+нов/i.test(_lowD) || /старый\s+нов/i.test(_lowD)) _hol139 = { t: 'Старого Нового года', d: 14, m: 1 };
      else if (/рожд/i.test(_lowD) && !/д(?:ень|ня)\s+рожден/.test(_lowD)) _hol139 = { t: 'Рождества', d: 7, m: 1 };
      else if (_cntQ140 && /(?:нов(?:ого|ому|ый|ым|ой|ая|ые)\s+год[а-я]*)/i.test(_lowD)) _hol139 = { t: 'Нового года', d: 1, m: 1 }; /* №155.2: счетъ только при счетныхъ словахъ — «с кемъ отмечать» идетъ въ newYearWork15 */
      else if (/крещен/i.test(_lowD)) _hol139 = { t: 'Крещенія', d: 19, m: 1 }; /* №140 эт.2: дореволюционное «і» въ рѣчи Захара */
      else if (/купал/i.test(_lowD)) _hol139 = { t: 'Купалы', d: 7, m: 7 };
      else if (/покров/i.test(_lowD)) _hol139 = { t: 'Покрова', d: 14, m: 10 };
      else { var _hpc148 = _holMap148(_lowD); if (_hpc148) _hol139 = { t: _hpc148.g, d: _hpc148.d.d, m: _hpc148.d.m }; }
      /* 2) день рождения — изъ тетради памятныхъ и профиля */
      var _bd139 = null;
      if ((_cntQ140 || /(?:когда|какого\s+числа)\s+(?:у\s+меня|мой)\s+день\s+рожден/i.test(_lowD)) && /д(?:ень|ня)\s+рожден/i.test(_lowD)) { /* №165: личный день рожденія — и безъ счетныхъ словъ */
        try {
          var _kinQ152 = /(?:жены?|муж|сын|доч|брат|сестр)/.test(_lowD); /* №152 */
          var _ownQ155 = /(?:мой|моего|моему|у\s+меня)/.test(_lowD); /* №155, №165: «моего/моему» — чужие записи изъяты */
          var _nameQ163 = /(?:^|[^а-яёіѣ])(?:анн|андре|виктор|мари|петр|олег|ирин|ельен)/i.test(_lowD); /* №163: имя гостя — личный день рождения не подставляется */
      var _evs139 = (window.P139 && typeof window.P139.getEvents === 'function') ? window.P139.getEvents() : [];
          var _ownPure165 = (_ownQ155 && !_kinQ152 && !_nameQ163); /* №165: личный запросъ — безъ родни и именъ */
          for (var _ei139 = _evs139.length - 1; _ei139 >= 0; _ei139--) {
            var _evN = String((_evs139[_ei139] && _evs139[_ei139].t) || '');
            if (/рожден/i.test(_evN) && ((_ownPure165 && /^(?:день|дня)\s+рожден[а-яёіѣ]*$/i.test(_evN.trim())) || (!_ownQ155 && ((!_kinQ152 && !_nameQ163) || /(?:жены?|муж|сын|доч|брат|сестр)/.test(_evN) || (_nameQ163 && _qNames154 && _qNames154.some(function (_nm164) { return _evN.toLowerCase().indexOf(String(_nm164).toLowerCase().slice(0, 3)) >= 0; }))))) && (_evs139[_ei139].m > 0) && (_evs139[_ei139].d > 0)) { _bd139 = { t: _evN, d: Number(_evs139[_ei139].d), m: Number(_evs139[_ei139].m) }; break; } /* №155: чужие записи при «моего» не бракуются; №165: при «мой» — только чистая статья безъ родни */
          }
        } catch (eGE139b) {}
        if (!_bd139 && (_kinQ152 || _nameQ163)) return femizeOut(fill('Въ тетради событийъ о семъ покаместъ не записано, {N}.')); /* №164: имя или родня безъ записи — никогда не подставляемъ 2-е сентября */
        if (!_bd139 && !_kinQ152 && !_nameQ163) {
          var _bdStr139 = '';
          try {
            if (window.ZAHAR_PROFILE && window.ZAHAR_PROFILE.get) {
              var _p139b = window.ZAHAR_PROFILE.get();
              if (_p139b) { _bdStr139 = String(_p139b.birthday || _p139b.bday || ((_p139b.facts && _p139b.facts.birthday) || '')); }
            }
          } catch (eBD139b) {}
          if (_bdStr139) {
            var _bdNum139 = _bdStr139.match(/(\d{1,2})\s*[.-]\s*(\d{1,2})/);
            var _bdM2 = null;
            if (_bdNum139) _bdM2 = [_bdStr139, _bdNum139[1], null];
            else { var _mm139b = _monOf139(_bdStr139); if (_mm139b) { var _dd139b = _bdStr139.match(/(\d{1,2})/); if (_dd139b) _bdM2 = [_bdStr139, _dd139b[1], _bdStr139]; } }
            if (_bdM2) {
              var _d2b = Number(_bdM2[1]), _m2b = _bdM2[2] ? _monOf139(String(_bdM2[2])) : Number(_bdNum139[2]);
              if (_d2b && _m2b) _bd139 = { t: 'день рождения гостя', d: _d2b, m: _m2b };
            }
          }
        }
        if (!_bd139 && _ownPure165) { window.__zaharTail11 = true; return femizeOut(fill('Въ тетрадкѣ о днѣ вашего рожденія покаместъ пусто, {N}. Назовите число и мѣсяцъ — впишу по чину!')); } /* №165: никогда не подставляемъ чужой день рождения */
      }
      /* 3) прочія памятныя даты изъ тетради */
      var _ev139 = null;
      if (!_hol139 && !_bd139 && !_ownQ155 && _cntQ140) { /* №155: при «моего» — прочія памятные не глотаютъ */
        try {
          var _evs139b = (window.P139 && typeof window.P139.getEvents === 'function') ? window.P139.getEvents() : [];
          for (var _ei139b = _evs139b.length - 1; _ei139b >= 0; _ei139b--) {
            var _evN2 = String((_evs139b[_ei139b] && _evs139b[_ei139b].t) || '');
            if (!_evN2) continue;
            var _core139 = '';
            var _words139 = _evN2.split(/[^а-яё]+/);
            for (var _wi139 = 0; _wi139 < _words139.length; _wi139++) {
              if (/(?:какая|какой|какое|какие|когда|сколько|день|дня|рождения|рожденья|года|месяца|долгота)/i.test(_words139[_wi139])) continue; /* №164: служебныя слова къ сличенью не идутъ */
              if (_words139[_wi139].length >= 4 && _lowD.indexOf(_words139[_wi139].toLowerCase().replace(/[ъь]/g, '').slice(0, 5)) >= 0) { _core139 = _words139[_wi139]; break; }
            }
            if (_core139 && (_evs139b[_ei139b].m > 0)) {
              _ev139 = { t: _evN2, d: Number(_evs139b[_ei139b].d), m: Number(_evs139b[_ei139b].m) }; break;
            }
          }
        } catch (eGE139c) {}
      }
      /* 4) явная дата въ вопросѣ: «до 6-го апреля», «до 31 декабря» */
      var _plain139 = null;
      if (!_hol139 && !_bd139 && !_ev139) {
        /* №140 эт.2: «через сколько дней 12 апреля» — по первой веткѣ наравне съ «до» */
        var _mDr139 = _lowD.match(/(?:до|через\s+сколько\s+(?:дней|суток|времени))\s+([а-яё\s]*?)(\d{1,2})[\s-]*(?:го|е|ого|ое|я)?\s*([а-яё]+)/i) || _lowD.match(/(?:до|через\s+сколько\s+(?:дней|суток|времени))\s+([а-яё]+)\s+(\d{1,2})/i);
        if (_mDr139) {
          var _mm139 = _monOf139(_mDr139[3] || _mDr139[1] || '');
          var _dd139 = Number(_mDr139[2]);
          if (_mm139 && _dd139 >= 1 && _dd139 <= 31) {
            var _genM = _mDr139[3] || _mDr139[1] || '';
            _plain139 = { t: _dd139 + '-го ' + _genM, d: _dd139, m: _mm139 }; /* №140: безъ заглавной — «до 6-го апреля» */
          }
        }
      }
      _hit139 = _hol139 || _bd139 || _ev139 || _plain139;
      /* 6) ответъ по найденному сроку */
      if (_hit139) {
        try {
          if (_hol139 && _hit139 === _hol139) window.__zaharHolidayCtx140 = { t: (_hol139.t === 'Купалы' ? 'Ивана Купалы' : _hol139.t), d: _hol139.d, m: _hol139.m, turn: (window.__zaharTurn59e || 0), ts: Date.now() };
        } catch (eHw140b) {}
        try { /* №152: любая памятная дата — въ HolidayCtx140 и въ контекстъ хода */
          var _t152d = (_hit139 && _hit139.t) ? _hit139.t : null;
          if (_t152d) { window.__zaharHolidayCtx140 = { t: _t152d, d: _hit139.d, m: _hit139.m, turn: (window.__zaharTurn59e || 0), ts: Date.now() }; if (window.zaharCtxSet152) window.zaharCtxSet152({ domain: 'calendar', entity: _t152d, date: { d: _hit139.d, m: _hit139.m, t: _t152d } }); }
        } catch (eCtx152d) {}
        var _dday139 = _daysTo139(_hit139.d, _hit139.m);
        if (_dday139 < 0) return null;
        var _rep139 = null;
        if (_dday139 === 0) _rep139 = rot139(window.DAYS_TODAY_139, ['Сегодня какъ разъ {TARGET}, {N}! Календарь на стѣнѣ это число кажетъ — не прозевайте.']);
        else if (_dday139 === 1) _rep139 = rot139(window.DAYS_TOMORROW_139, ['Всего одинъ денекъ остался, {N} — уже завтра {TARGET}!']);
        else _rep139 = rot139(window.DAYS_UNTIL_139, ['По моему счету, {N}, до {TARGET} ({DATE_STR}) осталось {DAYS_WORD}. Календарь на стѣнѣ не совретъ!']);
        /* №140: генитивъ — «до дня рожденія», имена съ заглавной; дубль даты для явныхъ датъ сънятъ */
        var _genT140 = function (t) {
          var x = String(t || '').trim();
          x = x.replace(/день\s+рожден[а-яёіѣ]*/i, 'дня рожденія');
          x = x.replace(/рожден[а-яёіѣ]*/i, 'рожденія');
          x = x.replace(/годовщин[ауы]/i, 'годовщины');
          x = x.replace(/свадьб[ауы]/i, 'свадьбы');
          var _IRG140 = { 'анна': 'Анны', 'марія': 'Маріи', 'мария': 'Маріи', 'ольга': 'Ольги', 'ірина': 'Ирины', 'ирина': 'Ирины', 'екатерина': 'Екатерины', 'татьяна': 'Татьяны', 'наталья': 'Натальи', 'надежда': 'Надежды', 'вѣра': 'Вѣры', 'вера': 'Вѣры', 'любовь': 'Любови', 'софія': 'Софіи', 'софия': 'Софіи' };
          var _STOPw140 = ['день', 'дня', 'рожденія', 'жены', 'мужа', 'сына', 'дочери', 'брата', 'сестры', 'гостя', 'у', 'моей', 'моего', 'меня', 'нас', 'мамы', 'батюшки', 'матушки'];
          /* №153: естественный порядокъ словъ — «до дня рожденія вашей жены Анны» */
          try { var _ord153 = x.match(/^(жены|мужа|сына|дочери|брата|сестры|гостя)\s+(.+?)\s+дня\s+рожденія$/i); if (_ord153) x = 'дня рожденія ' + (/(?:жены|дочери|сестры)/.test(_ord153[1]) ? 'вашей ' : 'вашего ') + _ord153[1] + ' ' + _ord153[2]; /* №155: родъ съ родственнымъ словомъ */ } catch (eOrd153) {}
          return x.replace(/[а-яёіѣ]+/gi, function (w) {
            var _lw140 = String(w).toLowerCase().replace(/ё/g, 'е').replace(/ѣ/g, 'е').replace(/і/g, 'и');
            if (_IRG140[_lw140]) return _IRG140[_lw140];
            if (_STOPw140.indexOf(_lw140) >= 0 || w.length <= 2) return w;
            return w.charAt(0).toUpperCase() + w.slice(1);
          });
        };
        var _isPlain140 = !!(_plain139 && _hit139 === _plain139);
        var _targ140 = _isPlain140 ? String(_hit139.t).toLowerCase() : _genT140(_hit139.t);
        if (_dday139 >= 2 && _isPlain140) _rep139 = rot139(window.DAYS_UNTIL_139, ['По моему счету, {N}, до {TARGET} осталось {DAYS_WORD}. Календарь на стѣнѣ не совретъ!']);
        var _outDays139 = femizeOut(fillN11(_rep139)
          .replace(/\{TARGET\}/g, _targ140)
          .replace(/\{DATE_STR\}/g, _dateStr139(_hit139.d, _hit139.m, false))
          .replace(/\{DAYS_WORD\}/g, _dword139(_dday139)));
        if (_outDays139) { window.__zaharTail11 = true; try { window.zaharStamp121('enc'); } catch (eS144j) {} return _outDays139; }
      }
  } catch (eD139) {}
      try {
    if (/шампанск/i.test(low)) {
      var _chP153 = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.CHAMPAGNE_153 && window.ZAHAR_PHRASES.CHAMPAGNE_153.length) ? window.ZAHAR_PHRASES.CHAMPAGNE_153 : null;
      if (_chP153) {
        var _ci153 = __zDeckIdx156(_chP153);
        window.__zaharPik140 = window.__zaharPik140 || {};
        if (window.__zaharPik140.CH153 === _ci153) _ci153 = (_ci153 + 1) % _chP153.length;
        window.__zaharPik140.CH153 = _ci153;
        window.__zaharTail11 = true;
        try { window.zaharStamp121('chat'); } catch (eS153c) {}
        return femizeOut(fillN11(String(_chP153[_ci153])));
      }
    }
  } catch (eCha153) {}
  try {
    if (/(?:алкогол|спиртн|водк|вино|портер|пив(?:о|а|у|е|ом)|шампанск|коньяк|настойк|наливк|лик[е]р)/i.test(low) && /(?:любиш|пьеш|нравит|употребля|отнош)/i.test(low)) {
      var _alcP142 = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.ALCOHOL_142 && window.ZAHAR_PHRASES.ALCOHOL_142.length) ? window.ZAHAR_PHRASES.ALCOHOL_142 : null;
      if (!_alcP142 && window.ZAHAR_FBK_142 && window.ZAHAR_FBK_142.ALCOHOL_142 && window.ZAHAR_FBK_142.ALCOHOL_142.length) _alcP142 = window.ZAHAR_FBK_142.ALCOHOL_142;
      if (_alcP142) {
        var _ai142 = __zDeckIdx156(_alcP142);
        window.__zaharPik140 = window.__zaharPik140 || {};
        if (window.__zaharPik140.ALC === _ai142) _ai142 = (_ai142 + 1) % _alcP142.length;
        window.__zaharPik140.ALC = _ai142;
        window.__zaharTail11 = true;
        try { window.zaharStamp121('chat'); } catch (eS144k) {}
        return femizeOut(fillN11(String(_alcP142[_ai142])));
      }
    }
  } catch (eAlc142) {}
    try {
    /* №142: пулы №140 держатся и на резервѣ ZAHAR_FBK_142 — работа не рвется при отстающей выгрузкѣ zahar_phrases.js */
    var _P140 = window.ZAHAR_PHRASES || window.ZAHAR_FBK_142 || {};
    if (_P140) {
      var _FBK142 = window.ZAHAR_FBK_142 || {};
      var _pik140 = function (arr, tag, key) {
        if ((!arr || !arr.length) && key && _FBK142[key] && _FBK142[key].length) arr = _FBK142[key];
        if (!arr || !arr.length) return null;
        var i = __zDeckIdx156(arr);
        window.__zaharPik140 = window.__zaharPik140 || {};
        if (window.__zaharPik140[tag] === i) i = (i + 1) % arr.length;
        window.__zaharPik140[tag] = i;
        return arr[i];
      };
      var _rt140 = null;
      /* 1) мороженое — зима (декабрь-февраль) или градусъ ниже пяти; «любишь морожен» остается хуку №114-3.5 */
      if (/морожен/i.test(low)) {
        var _tm140 = (typeof window.zaharRealTemp === 'function') ? window.zaharRealTemp() : null;
        var _mo140 = (new Date()).getMonth();
        var _win140 = (_mo140 === 11 || _mo140 === 0 || _mo140 === 1);
        var _iceKey142 = (_win140 || (_tm140 !== null && _tm140 < 5)) ? 'ICE_CREAM_WINTER_140' : 'ICE_CREAM_WARM_140';
        _rt140 = _pik140(_P140[_iceKey142], 'ICE', _iceKey142);
      }
      /* 2) Библія и Священное Писаніе — со слушателем веры (нить 3 минуты) */
      else if (/библи|священн[а-я]*\s+писан|евангел|псалтир/i.test(low)) {
        try { window.__zaharGunBuyCtx138 = null; } catch (eBib158) {} /* №158: изоляция — «Библия» не лежит въ gun-нити */
        _rt140 = _pik140(_P140.BIBLE_140, 'BIBLE', 'BIBLE_140');
        try { window.__zaharFaithCtx140 = { turn: (window.__zaharTurn59e || 0), ts: Date.now() }; } catch (eFa140) {}
      }
      /* 3) прорубь и крещеніе — «ныряеш» ловится только при живой верѣ */
      else if (/проруб|іордан|иордан|окунат[ьъ]?\s+на\s+крещен/i.test(low) ||
               (/ныряеш/i.test(low) && window.__zaharFaithCtx140 && ((Date.now() - window.__zaharFaithCtx140.ts) < 180000))) {
        _rt140 = _pik140(_P140.ICE_HOLE_140, 'HOLE', 'ICE_HOLE_140');
      }
      /* 4) учеба дальше */
      else if (/(?:пойти\s+|дальше\s+)?учит[ьъ]?ся|продолжить\s+учеб|высш[а-я]*\s+образован/i.test(low)) {
        _rt140 = _pik140(_P140.STUDY_FURTHER_140, 'STUDY', 'STUDY_FURTHER_140');
      }
      /* 5) грибы */
      else if (/какие.{0,20}гриб|гриб[а-я]*\s+знаеш/i.test(low)) {
        _rt140 = _pik140(_P140.MUSHROOMS_LIST_140, 'MUSH', 'MUSHROOMS_LIST_140');
        if (_rt140) { try { window.__zaharDictListCtx144 = { turn: (window.__zaharTurn59e || 0), ts: Date.now(), topic: 'mushrooms' }; } catch (eDC144a) {} }
      }
      /* 6) профессіи и ремесла */
      else if (/какие.{0,15}(?:профес|ремесл)|(?:профес|ремесл)[а-я]*\s+знаеш/i.test(low)) {
        _rt140 = _pik140(_P140.PROFESSIONS_LIST_140, 'PROF', 'PROFESSIONS_LIST_140');
        if (_rt140) { try { window.__zaharDictListCtx144 = { turn: (window.__zaharTurn59e || 0), ts: Date.now(), topic: 'professions' }; } catch (eDC144b) {} }
      }
      if (_rt140) { window.__zaharTail11 = true; try { window.zaharStamp121('chat'); } catch (eS144l) {} return femizeOut(fillN11(_rt140)); }
    }
  } catch (eThemes140) {}
  /* №114-3.5: хуки журнала — день рожденія и любимая еда Захара */
  try {
    if (/(?:когда|какого\s+числа)\s+(?:у\s+тебя\s+|твой\s+)?день\s+рожден|когда\s+ты\s+родился/i.test(low)) {
      var _bd114 = (window.ZAHAR_PHRASES && typeof window.ZAHAR_PHRASES.zaharBirthday15 === 'function') ? window.ZAHAR_PHRASES.zaharBirthday15() : '';
      if (_bd114) { window.__zaharTail11 = true; return fillN11(_bd114); }
    }
    if (/(?:какой\s+твой\s+любимый\s+(?:овощ|фрукт|блюдо)|какую\s+еду\s+ты\s+любишь|(?:ты\s+)?любиш[ь]?\s+(?:банан|дыни|арбуз|мед|пельмен|овощ|конфет|мармелад|морожен))/i.test(low)) {
      var _fa114 = (window.ZAHAR_PHRASES && typeof window.ZAHAR_PHRASES.zaharFoodAsk15 === 'function') ? window.ZAHAR_PHRASES.zaharFoodAsk15() : '';
      if (_fa114) { window.__zaharTail11 = true; return fillN11(_fa114); }
    }
  } catch (eHk114) {}
  __turn11++; window.__zaharTail11 = false;
  /* №107 п.1: данные клёва подтягиваются до всякихъ проверокъ */
  try { if (window.zaharKlevDataGrab103) window.zaharKlevDataGrab103(); } catch (ePre107) {} /* №110 п.1: строго черезъ окно */
  /* №108 п.1: общий ход клёвого ответа — сводка по депеше, PENDING при недоступной */
  function _klevAns108(qs) {
    /* №110 п.1: K74/grab/prefetch/reply — строго черезъ окно; fill въ этомъ IIFE невидимъ — fillN11 */
    try { if (window.zaharKlevDataGrab103) window.zaharKlevDataGrab103(); } catch (eGA110) {}
    var _K = window.ZAHAR_K74 || null;
    var _kr = (typeof window.zaharKlevReply === 'function') ? window.zaharKlevReply : null;
    /* №175: крайній отбойникъ — всегда со штампомъ klev и безъ приветственного хвоста (П.2 Наблюдателя) */
    var _fall175 = function () {
      try { window.__zaharTail11 = true; window.zaharStamp121('klev'); } catch (eF175a) {}
      return fillN11((window.KLEV_PENDING_190 && window.KLEV_PENDING_190.length) ? prePick11(window.KLEV_PENDING_190) : '');
    };
    /* №175: принятие ответа реле — готовая строка, обещаніе или вложенное обещаніе */
    var _take175 = function (v175) {
      try {
        if (typeof v175 === 'string' && v175.trim()) { window.__zaharTail11 = true; window.zaharStamp121('klev'); return fillN11(v175); } /* №175: готовая строка — сразу */
        if (v175 && typeof v175.then === 'function') return v175.then(_take175); /* №175: обещаніе дожидается, въ строку не сбрасывается */
      } catch (eT175) {}
      return _fall175();
    };
    var _r = null; try { _r = _kr ? _kr(qs) : null; } catch (eRA110) { _r = null; }
    if (_r) return _take175(_r); /* №175: строка и Promise — оба пути честные */
    try { if (window.zaharKlevPrefetch) window.zaharKlevPrefetch(); } catch (ePA110) {}
    var _p = (_K && _K.promise && typeof _K.promise.then === 'function') ? _K.promise : ((_K && _K.data) ? Promise.resolve(_K.data) : Promise.resolve(null));
    return _p.then(function (d) {
      try {
        if (d && d.days && d.days.length) {
          if (_K) { _K.data = d; _K.ts = Date.now(); }
          try { window.__zaharLastTopic97 = 'klev'; } catch (eTA110) {}
          var _rK175 = null; try { _rK175 = _kr ? _kr(qs) : null; } catch (eK175r) { _rK175 = null; }
          if (_rK175) return _take175(_rK175);
        }
      } catch (eTC110) {}
      return _fall175();
    });
  }

  /* №102 п.1: уточнение времени/даты при свежей теме — Диспетчер маршрутизирует въ ту же тему */
  try {
    /* №125 Блокъ 3: прямой трактъ Лампы на уточненіи времени (вчера/завтра/дата) */
    if (_tf102r) {

      return fillN11(_tf102r);
    }
    if (_tf102r) return fillN11(_tf102r);
  } catch (eTF102c) {}

  /* №101 п.4: тетрадь — прежде всѣх перехватов (имя уже загружено syncGuest95) */
  try {
    if (window.ZAHAR_PROFILE && typeof window.ZAHAR_PROFILE.noteUltimate98 === 'function' && window.ZAHAR_USER_NAME) {
      window.ZAHAR_PROFILE.noteUltimate98(s);
    }
  } catch (eN101) {}

  /* №101 п.3: дальніе даты клѣва — юмор прежде всѣх перехватов */
  try {
    if (/кл[еѣ]в/.test(low) && zaharOffDays101(s) > 7) {
      try { window.__zaharLastTopic97 = 'klev'; } catch (eT101) {}
      return fillN11(prePick11(window.FAR_DATE_KLEV_190) || (typeof farDateKlev15 === 'function' ? farDateKlev15() : ''));
    }
  } catch (eF101) {}
  /* ===== №98 Часть4: одноходовый слушатель — обнуленіе/обработка прежде всѣхъ перехватовъ ===== */
  try {
    var _pq98 = window.__zaharPendingQ98;
    if (_pq98) {
      window.__zaharPendingQ98 = null; /* сразу обнулить — никогда не всплывает через 2-3 реплики */
      var _q98s = String(s || '').trim();
      var _low98q = String(low || '');
      var _fresh98 = (_pq98.turn === (__turn11 - 1)) && (Date.now() - (_pq98.ts || 0) < 180000);
      if (_fresh98 && _q98s && _q98s.length <= 80) {
        /* №118 Блок3.3: отрицаніе — не прощаніе, рыбій откликъ */

        try {

          var _pq118 = _pq98;

          var _q118k = String(_q98s || '').toLowerCase().replace(/ё/g, 'е').replace(/ѣ/g, 'е').replace(/[ъь]/g, '');

          if (_pq118 && (_pq118.qType === 'klev_report' || _pq118.type === 'klev_report') && Date.now() - (_pq118.ts || 0) < 180000 &&

              /(?:^|[^а-я])(?:ещ[е]\s+)?не\s+(?:ходил|ходит|ходите|хожу|сходил)/.test(_q118k)) {

            try { window.__zaharPendingQ98 = null; } catch (e98kn118) {}

            return fillN11('Понялъ, {N}, не ходили — ну ничего, еще выберетесь на Обь, какъ время выйдетъ!');

          }

        } catch (e98k118) {}

        var _hij98 = _q98s.indexOf('?') >= 0 || /(?:какая\s+погода|кто\s+такой|когда\s+рассвет|сколько\s+время)/i.test(_low98q);
        if (_hij98) {
          /* hijacked: тихій сбросъ — депеша идѣтъ въ штатную маршрутизацию */
        } else {
          var _pr98a = window.ZAHAR_PROFILE;
          if (_pr98a && typeof _pr98a.pendingAnswer98 === 'function') {
            var _pa98 = _pr98a.pendingAnswer98(_q98s, _pq98);
            if (_pa98) { window.__zaharTail11 = true; return fillN11(_pa98); }
          }
        }
      }
    }
  } catch (e98p) {}
  /* ===== №107 п.1: голый общий вопросъ о клѣвѣ — уточненіе немедленно (прежде сводки) ===== */
  try {
    if (/^а?\s*(?:какой|каков|что\s+(?:по|с|со)|как(?:\s+там)?)\s+кл[еёѣ]в[ау]?[ъ]?\s*[?!.]*$/i.test(low)
        && !/(?:сегодня|нынче|сейчас|завтра|послезавтра|воскресен|понедельн|вторник|сред[ауы]|четверг|пятниц|суббот|налим|щук|судак|окун|карас|сазан|лещ|сорог|плотв|елец|яз|нельм|хари|таймен|стерляд|пескар|пеляд|ерш|уклейк|густер|чебак|рыб)/i.test(low)) {
      try { window.__zaharLastTopic97 = 'klev'; } catch (e107kq) {}
      var _kq107 = (window.KLEV_CLARIFY_190 && window.KLEV_CLARIFY_190.length) ? fillN11(prePick11(window.KLEV_CLARIFY_190)) : null;
      if (_kq107) { window.__zaharTail11 = true; return fillN11(_kq107); }
    }
  } catch (e107kq2) {}
  /* ===== №109 п.1: «по всемъ рыбамъ / про всѣхъ рыбъ / все рыбы / общая / сводку» — всегда 4-блочная сводка, безъ оглядки на предыдущую тему ===== */
  try {
    if (/(?:по\s+вс[её]мъ?\s+рыб|про\s+вс[её]хъ?\s+рыб|(?:все|вс[её])\s+рыб[иыау])/i.test(low) || /^сводк[уаѣ]?\s*[?!.]*$/i.test(low) || /^общ(?:ая|ий|ую|ее|ие)\s*[?!.]*$/i.test(low)) {
      return _klevAns108(s);
    }
  } catch (eKA109) {}
  /* ===== №100 блокъ 4: общая сводка клёва — прежде рыбьей двери (выше согласія на рыбалку) ===== */
  try {
    /* №108 п.1: расширенный перехват — «общую сводку» съ якоремъ */
    if (/общ[а-яё]*\s+сводк|сводк[а-яё]*\s+(?:на\s+день|кл[еёѣ]в)|^общую\s+сводку\s*[?!.]*$/i.test(low)) {
      return _klevAns108(s);
    }
  } catch (eK100b) {}
  /* ===== №108 п.1: короткий ответъ «общий»/«сводка» послѣ вопроса о клѣвѣ ===== */
  try {
    if ((/^общ(?:ий|ую|ее|ие)\s*[?!.]*$/i.test(low) || /^сводк[а-яё]*\s*[?!.]*$/i.test(low)) && window.__zaharLastTopic97 === 'klev') {
      return _klevAns108(s);
    }
  } catch (eKO108c) {}
  /* ===== №108 п.1: клёв со временемъ сутокъ — безъ уточненія, прямо въ сводку ===== */
  try {
    if (/(?:какой|каков|что\s+(?:по|с|со)|как)\s+(?:сейчас|нынче|нынчѣ|сегодня|завтра|послезавтра)\s+кл[еёѣ]в/i.test(low) || /кл[еёѣ]в\s+(?:сейчас|нынче|нынчѣ|сегодня|завтра|послезавтра)/i.test(low)) {
      return _klevAns108(s);
    }
  } catch (eKT108c) {}
  /* ===== №98 2.5: похвала и критика — на самом верху (утвержденный регекс) ===== */
  try {
    var _pp98b = window.ZAHAR_PHRASES || {};
    var _s98b = String(s || '').trim();
    if (/^(отличн|прекрасн|молодец|умница|здорово|славн|браво|восхит|похвальн|любо|толков|честь и хвала|красав|брав|замечательн|великолепн|супер|класс)/i.test(_s98b)) {
      var _pb98b = (typeof _pp98b.praiseExtra15 === 'function') ? _pp98b.praiseExtra15() : null;
      if (_pb98b) { window.__zaharTail11 = true; return fillN11(_pb98b); }
    }
    if (/(?:^|[^а-яёіѣ])(?:плохо|ерунд|глупост|неправильн|неверн|не так|ошибся|ошибаеш|вр[её]ш|соврал|брехн|бред|чуш[ь]?|ахине|чепух|фигн|херн|хрен|тупиш|тормозиш|скучн|зануд|бестолков|непонятлив|дурн|не годится|никуда не годится|что ты несеш|что за чушь|неправда|выдумываеш|сочиняеш)/i.test(_low98q)) {
      var _cb98b = (typeof _pp98b.criticExtra15 === 'function') ? _pp98b.criticExtra15() : null;
      if (_cb98b) { window.__zaharTail11 = true; return fillN11(_cb98b); }
    }
  } catch (e98pc) {}
  /* ===== №98 2.1: отрицаніе дѣйствія о рыбалкѣ отъ 1-го лица — не путать съ речью Захара ===== */
  try {
    if (/(?:^|[^а-яёіѣ])(?:я|мы)\s+(?:на\s+рыбалку\s+|за\s+рыбой\s+)?не\s+(?:ходил[аи]?|ездил[аи]?|выбирал[аи]?с[ья]|ловил[аи]?|собирал[аи]?с[ья])/i.test(String(q || ''))) {
      awaitingJob = false;
      window.__zaharTail11 = true;
      return fillN11('Понялъ, {N}, не ходили — ну ничего, еще выберетесь на Обь, какъ время выйдетъ!');
    }
  } catch (e98nh) {}
  /* №95-1: короткое «беретъ?/клюетъ?» — прежде словотолкователя */
  {
    var _q95 = String(q || '').trim().replace(/ъ/g, '').replace(/ё/g, 'е').toLowerCase();
    if (/^а?\s*(?:берет|клюет)\s*[?!.]*$/.test(_q95)) {
      var _kl95 = (typeof window.zaharKlevReply === 'function') ? window.zaharKlevReply('какой сегодня клев') : null;
      if (_kl95 && typeof _kl95.then === 'function') return _kl95.then(function (vKl95) { if (vKl95) {
        window.zaharStamp121('klev'); return fillN11(vKl95); }
        return null; }); /* №174: обещаніе не въ строку */
      if (_kl95) { window.zaharStamp121('klev'); return fillN11(_kl95); }
    }
  }
  /* №95-2: «кто твой отецъ» — прежде перехвата родни (тамъ «ой» ловитъ «твой») */
  if (/(?:кто\s+(?:твой|ваш)\s+отец|как\s+(?:зовут|величают)\s+(?:твоего|вашего)\s+отца|про\s+(?:твоего|вашего)\s+отца)/i.test(low)) {
    window.__zaharTail11 = true;
    var _F95 = (window.ZAHAR_CHAT_POOLS && window.ZAHAR_CHAT_POOLS.FATHER) || (window.ZAHAR_POOLS && window.ZAHAR_POOLS.FATHER) || null;
    if (!_F95) _F95 = [
      'Отецъ мой, Давыдъ Венедиктовичъ: въ мануфактурной конторѣ снабженіемъ правитъ, по долгу службы весь край объѣздилъ и видалъ немало.',
      'Давыдъ Венедиктовичъ — батюшка мой. Въ мануфактурѣ служитъ, ездитъ по ярмаркамъ; въ письмахъ скупъ, зато въ дѣлахъ надеженъ.',
      'Батюшка, Давыдъ Венедиктовичъ Кузнецовъ, — въ мануфактурной конторѣ всю жизнь. Меня съ малыхъ лѣтъ приучилъ: дѣло дѣломъ, а служба службой.',
      'Отецъ у меня, сударь, Давыдъ Венедиктовичъ: человѣкъ дѣловой, строгій, но справедливый. Я въ него носъ уткнулъ — тѣмъ же и служить учусь.',
      'Давыдъ Венедиктовичъ мой батюшка: контору ведетъ, счеты любитъ, а меня въ телеграфисты пустилъ — и не ошибся, какъ самъ говариваетъ.'
    ];
    var _f95 = __zDeck156(_F95);
    return fillN11(String(_f95).replace(/\{A\}/g, '{N}'));
  }
  var pr = window.ZAHAR_PROFILE;
  /* №96-3: слой мнѣній — явные маркеры отношенія, прежде перехватовъ фактовъ */
  try {
    var _M96o = window.ZAHAR_MEMORY15;
    if (_M96o && typeof _M96o.opinionAsk96 === 'function') {
      var _op96 = _M96o.opinionAsk96(q);
      if (_op96) { try { window.zaharStamp121('opinion'); } catch (eS146o) {} return fillN11(String(_op96)); }
    }
  } catch (eOp96) {}
  /* №96-4: астро по датѣ при живомъ солнечномъ контекстѣ — до стража отказовъ и календаря;
     строгіе паттерны: депеша целикомъ «а 29 декабря» / «а на 15 января» / «а завтра» / «а через 5 дней» */
  try {
    var _sc96 = window.__zaharSunCtx72;
    if (_sc96 && _sc96.mode && (Date.now() - (_sc96.ts || 0) < 180000)) {
      var _q96n = String(q || '').trim().toLowerCase().replace(/ё/g, 'е').replace(/ѣ/g, 'е');
      if (!/праздн|светк|свѣтк|именин/.test(_q96n)) {
  var _src101 = (typeof q !== 'undefined' ? q : (typeof s !== 'undefined' ? s : ''));
  var _monW101 = (String(_src101 || '').match(/(?:^|[^а-я])\d{1,2}\s+(?:числа\s+)?([а-яё]{3,12})/) || [])[1] || '';
        var _dm96 = _q96n.match(/(?:^|[^а-я])\d{1,2}\s+(?:числа\s+)?[а-яё]{3,12}|как(?:ой|ая)\s+(?:(?:сегодня|сейчас|нынч[еѣ])\s+)?праздник|ближайш[а-я]*\s+праздник/) ||
                    (/^а\s+завтра[!.?]*$/.test(_q96n) ? true : null) ||
                    _q96n.match(/^а\s+через\s+\d+\s+дн[ейя][!.?]*$/);
        if (_dm96) {
          var _ag96 = null;
          try { if (typeof zaharGuard71Answer === 'function') _ag96 = zaharGuard71Answer(q); } catch (eAg96a) { _ag96 = null; }
          if (!_ag96 && typeof window.zaharGuard71Answer === 'function') { try { _ag96 = window.zaharGuard71Answer(q); } catch (eAg96b) { _ag96 = null; } }
          if (_ag96) return _ag96;
        }
      }
    }
  } catch (eAst96) {}
  /* №99: короткій запросъ «А 8 марта?» при свежей памяти мѣсяца — прежде юмора дальнихъ датъ */
  try {
    var _holCtx99 = window.__zaharHolCtx99;
    if (_holCtx99 && Date.now() - (_holCtx99.ts || 0) < 180000 && typeof holidayOnDate57 === 'function') {
      var _holQ99 = String(q || '').trim().toLowerCase();
      if (/^(а\s+)?(на\s+)?\d{1,2}\s+[а-яёъ]+[?!.,\s]*$/.test(_holQ99)) {
        var _holR99 = holidayOnDate57(q);
        if (_holR99) {
  if (_monW101 && zaharMonGuess101(_monW101)) { try { window.__zaharLastTopic97 = 'holiday'; } catch (eH101) {} }
          return femizeOut(fill(_holR99));
        }
      }
    }
  } catch (eHL99b) {}
  /* №97: юморъ на дальнія даты — въ погодной/рыбьей темѣ, болѣе 7 дней */
  try {
    var _fd97q = String(q || '').toLowerCase();
    var _fd97m = _fd97q.match(/^(?:а\s+)?(?:на\s+)?(\d{1,2})\s+(январ|феврал|март|апрел|ма[йя]|июн|июл|август|сентябр|октябр|ноябр|декабр)/) || _fd97q.match(/^а\s+через\s+(\d+)\s+дн[ейя]/);
    if (_fd97m && window.__zaharLastTopic97 && (window.__zaharLastTopic97 === 'weather' || window.__zaharLastTopic97 === 'klev') &&
        window.ZAHAR_PHRASES && typeof window.ZAHAR_PHRASES.farDateHumor15 === 'function' &&
        !/рассвет|восход|закат|долгот|сколько свету/i.test(_fd97q)) {
      var _off97 = null;
      if (/через\s+(\d+)\s+дн/.test(_fd97q)) _off97 = parseInt(_fd97q.match(/через\s+(\d+)\s+дн/)[1], 10);
      else {
        var _fm97 = { 'январ': 0, 'феврал': 1, 'март': 2, 'апрел': 3, 'ма': 4, 'июн': 5, 'июл': 6, 'август': 7, 'сентябр': 8, 'октябр': 9, 'ноябр': 10, 'декабр': 11 };
        var _fstem97 = _fd97m[2].replace(/[йя]$/, '');
        var _fmn97 = _fm97[_fstem97];
        if (_fmn97 !== undefined) {
          var _tgt97 = new Date(new Date().getFullYear(), _fmn97, parseInt(_fd97m[1], 10));
          if (isNaN(_tgt97.getTime())) _off97 = null;
          else {
            _off97 = Math.round((_tgt97.getTime() - new Date().setHours(0, 0, 0, 0)) / 864e5);
            if (_off97 < 0) { _tgt97.setFullYear(_tgt97.getFullYear() + 1); _off97 = Math.round((_tgt97.getTime() - new Date().setHours(0, 0, 0, 0)) / 864e5); }
          }
        }
      }
      if (_off97 !== null && _off97 > 7) { /* №98 2.4: клѣвъ — свой юморъ, погода — свой */ return fillN11((/кл[её]в|клю/.test(_fd97q) && typeof window.ZAHAR_PHRASES.farDateKlev15 === 'function') ? window.ZAHAR_PHRASES.farDateKlev15() : window.ZAHAR_PHRASES.farDateHumor15()); }
    }
  } catch (eFd97) {}

  /* №163: «любишь свою работу» — прежде пары про еду и кастома */
  try {
    if (/люб[иш][а-я]*\s+(?:свою\s+|твою\s+)?работ/i.test(low)) {
      var _WL163 = (typeof WORK_LIKE !== 'undefined' && WORK_LIKE && WORK_LIKE.length) ? WORK_LIKE : ((window.ZAHAR_WORK_LIKE_163 && window.ZAHAR_WORK_LIKE_163.length) ? window.ZAHAR_WORK_LIKE_163 : null);
      if (_WL163) { window.__zaharTail11 = true; try { window.zaharStamp121('chat'); } catch (eW163s) {} return femizeOut(fillN11(rot139(_WL163, _WL163))); }
    }
  } catch (eW163) {}
  /* №163: короткое «начальник» — безъ вопросительнаго слова */
  try {
    if (/^(?:а\s+)?(?:как\s+зовут\s+|кто\s+)?начальник[а-я]*\s*[?!.]*$/i.test(low)) {
      var _BW163 = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.BOSS_WHO_146 && window.ZAHAR_PHRASES.BOSS_WHO_146.length) ? window.ZAHAR_PHRASES.BOSS_WHO_146 : null;
      if (_BW163) { window.__zaharTail11 = true; try { window.zaharStamp121('chat'); } catch (eB163s) {} return femizeOut(fillN11(rot139(_BW163, _BW163))); }
    }
  } catch (eB163) {}
  /* №164: команда удаления записи изъ тетради событийъ */
  try {
    var _dm164 = low.match(/^(?:удали|сотри|убери|забудь)\s+(?:из\s+тетради\s+)?(?:дату\s+|срок\s+|запись\s+)?(.+)$/i);
    if (_dm164) {
      var _del164 = String(_dm164[1] || '').trim().toLowerCase().replace(/[ъь]/g, '');
      var _cnt164 = 0, _kept164 = [];
      try { var _evs164 = JSON.parse(localStorage.getItem('zahar_events_139') || '[]'); if (Array.isArray(_evs164)) { _kept164 = _evs164.filter(function (ev) { var _evT164 = String((ev && ev.t) || '').toLowerCase().replace(/[ъь]/g, ''); if (_evT164 && _del164 && (_evT164.indexOf(_del164.slice(0, 5)) >= 0 || _del164.indexOf(_evT164.slice(0, 5)) >= 0)) { _cnt164++; return false; } return true; }); if (_cnt164) localStorage.setItem('zahar_events_139', JSON.stringify(_kept164)); } } catch (eGE164d) {}
      try {
        if (_cnt164 && window.ZAHAR_PROFILE && Array.isArray(window.ZAHAR_PROFILE.due)) {
          window.ZAHAR_PROFILE.due = window.ZAHAR_PROFILE.due.filter(function (dv) {
            var _dvT164 = ((typeof dv === 'string') ? dv : String((dv && dv.val) || '')).toLowerCase().replace(/[ъь]/g, '');
            return !(_dvT164 && _del164 && (_dvT164.indexOf(_del164.slice(0, 5)) >= 0 || _del164.indexOf(_dvT164.slice(0, 5)) >= 0));
          });
          if (typeof window.ZAHAR_PROFILE.save === 'function') { try { window.ZAHAR_PROFILE.save(); } catch (eD164p) {} }
        }
      } catch (eD164q) {}
      if (_cnt164) { window.__zaharTail11 = true; try { window.zaharStamp121('chat'); } catch (eD164s) {} return femizeOut(fill('Удалилъ изъ тетрадки, {N} — болѣе эта запись не числится.')); }
      return femizeOut(fill('Въ тетрадке такой записи не нашлось, {N}. Покажите депешу — поищу точнее.'));
    }
  } catch (eDel164) {}
  /* №163: трактирныя новости — прежде лора и словаря */
  try {
    if (/(?:^|[^а-яеіѣ])трактир/.test(low) && /новост|овост|слышн/.test(low)) {
      var _PT163 = (window.zaharTraktirPool149 || zaharTraktirPool149)();
      if (_PT163 && _PT163.length) { window.__zaharTail11 = true; try { window.zaharStamp121('chat'); } catch (eT163s) {} return femizeOut(fillN11(rot139(_PT163, _PT163))); }
    }
  } catch (eT163) {}
  /* №163: профессіи — «чем занимается кондуктор» и «про кондуктора спрашиваю» — въ словарь */
  try {
    var _prof163 = (low.match(/(?:кондуктор|фельдшер|кузнец|столяр|приказчик|извозчик|лоцман|землемер|швея|шве[яю]|егер[яю]?)/) || null);
    if (_prof163 && (/(?:занима|делаешь|делает)/.test(low) || /про\s+[а-яё]+\s+спрашива/.test(low) || /кто\s+такой|что\s+такой|что\s+за/.test(low))) {
      var _dw163 = String(_prof163[0]).replace(/[ъь]$/, '');
      var _ans163 = (window.dictAnswer88 || dictAnswer88)(_dw163);
      if (_ans163) return _ans163;
      return femizeOut(fill('Въ моемъ словарѣ о семъ покаместъ пусто, {N}: статейку запишу опосля, а покаместъ сведеній о «' + _dw163 + '» не занесено.'));
    }
  } catch (eP163) {}
  /* №146: начальникъ — «кто такой вашъ начальникъ», «любитъ ли работу» и проч. — прежде магнитки (BOSS_WHO_146) */
  try {
    if (/(?:^|[^а-я])(?:начальник|шеф|аркад|спиридонович)/i.test(low) && /(?:кто|какой|какая|каково|расскажи|расскажите|опиши|опишите|люб|нрав|строг|добр|где\s+служит|что\s+за|как\s+зовут)/i.test(low)) {
      var _bossPool146 = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.BOSS_WHO_146 && window.ZAHAR_PHRASES.BOSS_WHO_146.length) ? window.ZAHAR_PHRASES.BOSS_WHO_146 : ['Начальникъ станціи, {N}: Аркадій Спиридоновичъ. Строгъ, но справедливъ — болѣе того не скажу.', 'Аркадій Спиридоновичъ, {N}: начальникъ мой прямой. Службу любитъ, порядокъ держитъ.', 'Шефъ, {N}, — Аркадій Спиридоновичъ. Слово держитъ, въ карманы не кладетъ.', 'Начальникъ мой, {N}, строгъ въ службѣ, да за то и линія чистая стоитъ.'];
      var _bi146 = __zDeckIdx156(_bossPool146);
      window.__zaharPik146 = window.__zaharPik146 || {};
      if (window.__zaharPik146.BOSS === _bi146) _bi146 = (_bi146 + 1) % _bossPool146.length;
      window.__zaharPik146.BOSS = _bi146;
      window.__zaharTail11 = true;
      try { window.zaharStamp121('chat'); } catch (eS146b) {}
      return fillN11(String(_bossPool146[_bi146]));
    }
  } catch (eBoss146) {}

  /* №141 эт.17.1 (9.12.2026): прямой вопросъ о магнитной бурѣ — прежде стража отказовъ (notFound);
     пулъ и разборъ въ zahar_phrases.js (MAG_STORM_ASK_190 + magStormAsk17) — единая строка вызова */
  try {
    /* №142: магнитная буря держится и на резервѣ ZAHAR_FBK_142 — ветка работаетъ и безъ zahar_phrases.js */
    var _magAsk142 = window.ZAHAR_PHRASES && typeof window.ZAHAR_PHRASES.magStormAsk17 === 'function';
    var _magFb142 = window.ZAHAR_FBK_142 && window.ZAHAR_FBK_142.MAG_STORM_SOON_140 && window.ZAHAR_FBK_142.MAG_STORM_SOON_140.length;
    /* №145: прямой Кп-прогнозъ — «какой кп / геомагнитная обстановка» — живой индексъ съ NOAA
       (кэшъ на пуске и разъ въ часъ, zaharKpFetch140); «буря» не задѣвается — та ветка ниже держитъ свои пулы */
    if (!/(?:бур[яию])/.test(low) &&
        ((/(?:^|[^а-яёіѣ])(?:kp|кп)(?=[^а-яёіѣ]|$)/.test(low)) ||
         (/(?:индекс|обстановк|активност)/.test(low) && /(?:геомагнитн|магнитн)/.test(low)))) {
      var _kpS145 = (typeof window.zaharKpSoon140 === 'function') ? window.zaharKpSoon140() : null;
      if (_kpS145 && typeof _kpS145.kp === 'number') {
        var _kpV145 = _kpS145.kp;
        var _kpW145 = (_kpV145 < 2) ? 'тихо — провода спокойны' : ((_kpV145 < 4) ? 'заметно колышется' : ((_kpV145 < 5.5) ? 'шумитъ порядочно' : 'гремитъ въ полную силу'));
        var _kpLine145 = 'Геомагнитный индексъ Кп нынчѣ ' + String(_kpV145).replace('.', ',') + ' изъ девяти, {N}: по нашимъ мѣркамъ ' + _kpW145 + '. Лента при такой возмущенности капризная — чужую депешу затираетъ.';
        if (typeof _kpS145.soon === 'number' && _kpS145.soon >= 4) {
          _kpLine145 += ' А по вѣдомости въ ближніе сутки обещаютъ до ' + String(_kpS145.soon).replace('.', ',') + ' — держи ухо востро.';
        }
        try { window.zaharStamp121('enc'); } catch (eS145k) {}
        return fillN11(_kpLine145);
      } else {
        try { window.zaharKpFetch140(); } catch (eKpF145) {} /* данныхъ пока нетъ — заказываемъ вѣдомость, дѣло пойдетъ дальшѣ */
      }
    }
    /* №146: тихая ветка магнитной бури — «когда будетъ буря» безъ подступа: сканеръ вёдомости NOAA за 72 часа,
       слотовъ Кп >= 4,5 нѣтъ — пулъ MAG_FORECAST_QUIET_146; естьъ слоты — дѣло пойдетъ въ ветку бурь ниже */
    if (/бур|магнитн/i.test(low) && /(?:когда|будет|будут|ожидается|прогноз|скоро|послезавтра|через)/i.test(low) && !/(?:сейчас|нынчѣ)/i.test(low)) {
      var _kpSlot146 = null;
      try {
        var _kd146 = (window.__zaharKp140 && window.__zaharKp140.data) || null;
        if (_kd146 && _kd146.length) {
          for (var _ki146a = 0; _ki146a < _kd146.length && _ki146a < 80; _ki146a++) {
            var _kr146 = _kd146[_ki146a];
            if (!_kr146 || _kr146.length < 2) continue;
            var _kv146a = parseFloat(String(_kr146[1]).replace(',', '.'));
            if (!isNaN(_kv146a) && _kv146a >= 4.5) { _kpSlot146 = _kv146a; break; }
          }
        }
      } catch (eKd146) {}
      if (_kpSlot146 == null) {
        var _magQ146 = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.MAG_FORECAST_QUIET_146 && window.ZAHAR_PHRASES.MAG_FORECAST_QUIET_146.length) ? window.ZAHAR_PHRASES.MAG_FORECAST_QUIET_146 : ['Къ бурѣ покаместъ поводовъ не примечаю, {N}: стрелка аппарата стоитъ ровно.', 'Бурь не предвижу, {N}: полѣ покойно, депеши идутъ безъ помѣхъ.', 'Нынчѣ тихо, {N}: возмущеній въ полѣ не значится.', 'Полѣ спокойное, {N}: о бурѣ въ вѣдомости ничего не сказано.'];
        var _mi146 = __zDeckIdx156(_magQ146);
        window.__zaharPik146 = window.__zaharPik146 || {};
        if (window.__zaharPik146.MAGQ === _mi146) _mi146 = (_mi146 + 1) % _magQ146.length;
        window.__zaharPik146.MAGQ = _mi146;
        window.__zaharTail11 = true;
        try { window.zaharStamp121('chat') /* №155: канонъ — реле chat на ШИНЕ 8 */; } catch (eS146m) {}
        return fillN11(String(_magQ146[_mi146]));
      }
    }
    if (/магнитн.{0,18}(?:бур|возмущ|пол[ея]|активн|обстанов|шторм)|геомагнит|возмущен[а-яё]*\s+магнит|шторм[а-яё]*\s+магнит|бур[яы][а-яё]*\s+магнит|ес[тт]?ь?\s*ли.{0,14}бур/i.test(low) &&
        (_magAsk142 || _magFb142)) {
      /* №140: буря въ подступѣ — нынешній Kp тихъ, а въ 12–24 часа NOAA обещаетъ 4.5 и выше */
      var _P140m = window.ZAHAR_PHRASES || {};
      var _mags142 = (_P140m.MAG_STORM_SOON_140 && _P140m.MAG_STORM_SOON_140.length) ? _P140m.MAG_STORM_SOON_140 : (_magFb142 ? window.ZAHAR_FBK_142.MAG_STORM_SOON_140 : null);
      var _kpS140 = (typeof window.zaharKpSoon140 === 'function') ? window.zaharKpSoon140() : null;
      if (_kpS140 && typeof _kpS140.kp === 'number' && _kpS140.kp < 4 &&
          typeof _kpS140.soon === 'number' && _kpS140.soon >= 4.5 &&
          _mags142 && _mags142.length) {
        var _ki140 = __zDeckIdx156(_mags142);
        window.__zaharPik140 = window.__zaharPik140 || {};
        if (window.__zaharPik140.MAGS === _ki140) _ki140 = (_ki140 + 1) % _mags142.length;
        window.__zaharPik140.MAGS = _ki140;
        var _kpTxt140 = String(_kpS140.kp).replace('.', ',');
        window.__zaharTail11 = true;
        try { window.zaharStamp121('chat') /* №155: канонъ — реле chat на ШИНЕ 8 */; } catch (eS144m) {}
        return fillN11(String(_mags142[_ki140]).replace(/\{KP\}/g, _kpTxt140));
      }
      if (_magAsk142) {
        var _m17 = window.ZAHAR_PHRASES.magStormAsk17();
        if (_m17) { try { window.zaharStamp121('chat') /* №155: канонъ — реле chat на ШИНЕ 8 */; } catch (eS144n) {} return fillN11(_m17); } /* №93: femizeOut въ этомъ слоѣ недоступна */
      }
    }
  } catch (eMag17) {}
  /* №93: «КОГДА СОЛНЦЕСТОЯНИЕ» и «КОГДА РАВНОДЕНСТВИЕ» — прежде стража отказовъ */
  try {
    if (/солнцестоян|равноденств/i.test(low)) {
      var _now93s = new Date(), _yr93s = _now93s.getFullYear();
      var _mkd93s = function (mm, dd) { var t = new Date(_yr93s, mm - 1, dd); if (t - _now93s < -864e5) t = new Date(_yr93s + 1, mm - 1, dd); return t; };
      var _arr93s, _lab93s;
      if (/солнцестоян/i.test(low)) { _arr93s = [['зимнее', 12, 22], ['летнее', 6, 21]]; _lab93s = 'солнцестояніе'; }
      else { _arr93s = [['весеннее', 3, 20], ['осеннее', 9, 23]]; _lab93s = 'равноденствіе'; }
      _arr93s = _arr93s.map(function (a93) { a93.push(_mkd93s(a93[1], a93[2])); return a93; });
      _arr93s.sort(function (x, y) { return x[3] - y[3]; });
      var _MO93s = ['января', 'февраля', 'марта', 'апреля', 'мая', 'іюня', 'іюля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
      var _dw93s = function (k) { return k + ' ' + ((k % 100 === 11 || k % 10 === 0 || k % 10 >= 5) ? 'дней' : (k % 10 === 1 ? 'день' : 'дня')); };
      var _f93s = function (a93) { return a93[0] + ' — ' + a93[2] + '-го ' + (_MO93s[a93[1] - 1] || '') + ', ' + _dw93s(Math.max(1, Math.round((a93[3] - _now93s) / 864e5) + 1)) + ' отсюда'; }; /* №93: месяцы локально — MONTH_GEN72 въ этомъ слоѣ нетъ */
      return fillN11('Ближайшее ' + _lab93s + ', {N}: ' + _f93s(_arr93s[0]) + '. А затемъ — ' + _f93s(_arr93s[1]) + '. — по счету Барнаульской долготы.');
    }
  } catch (eSol93) {}
  /* эт.12з №80: страж абракадабры — до всѣхъ перехватовъ (buildPrefix и tales его не клѣятъ) */
  try {
    if (String(s || '').length > 15) {
      var _abrkWords = String(low || '').split(/\s+/).filter(Boolean);
      var _abrkOk = 0;
      for (var _aw = 0; _aw < _abrkWords.length; _aw++) if (/[аеиоуыэюяё]/.test(_abrkWords[_aw]) && _abrkWords[_aw].length >= 2) _abrkOk++;
      if ((_abrkWords.length && _abrkOk / _abrkWords.length < 0.3) || /[бвгджзклмнпрстфхцчшщ]{5,}/i.test(String(low || ''))) {
        window.__zaharTail11 = true;
        return zaharMissRep132(low);
      }
    }
  } catch (eAbr190) {}
  /* эт.12з №80: вера — «ты в бога веришь / веруешь» къ общей веткѣ, не къ отпискѣ */
  try {
    if (/(?:^|[^а-я])(?:в\s+бога\s+(?:веришь|веруешь)|веруешь|верующ[а-яё]*|в\s+церк[овв]|церк[овв]ь\s+(?:ходишь|бег[а-яё]*))/i.test(low)) {
      awaitingJob = false;
      window.__zaharTail11 = true;
      try { window.__zaharBeliefCtx = (window.__zaharTurn59e || 0); } catch (eBctx13a) {}
      return fillN11(String(__zDeck156(FAITH190)));
    }
    /* «значитъ не вѣришь» по нити Деда Мороза/вѣры — не словарь по «значит» */
    if (window.__zaharBeliefCtx && ((window.__zaharTurn59e || 0) - window.__zaharBeliefCtx) <= 1 && /(?:^|[^а-я])значит[а-яё]*\s+не\s+веришь/i.test(low)) {
      awaitingJob = false;
      window.__zaharTail11 = true;
      return fillN11('Въ сказочнаго дѣда — нѣтъ, {N}, выросъ уже; а въ доброе чудо подъ Рождество — отчего же не повѣрить?');
    }
  } catch (eFaith190) {}
  /* эт.13 №81: узелъ 2 РЕЖИМ А — философская депеша — самостоятельный ответъ изъ барабановъ (100% при совпадении) */
  try {
    if (/(?:^|[^а-я])(?:(?:а|ну|и|так)\s+)?(?:о\s+чем\s+(?:ты\s+)?(?:дума[а-яё]*|размышляешь)|в\s+чем\s+смысл|что\s+скажешь\s+о\s+(?:жизни|времени|людях|прогрессе)|куда\s+мир\s+катится|что\s+главное\s+в\s+жизни)/i.test(low)) {
      /* №116-4: живой пул прежде барабановъ — философію отвечаемъ словами изъ ZAHAR_MEANING_190 */
      var _m116p = (window.ZAHAR_PHRASES && typeof window.ZAHAR_PHRASES.zaharMeaning15 === 'function') ? window.ZAHAR_PHRASES.zaharMeaning15() : '';
      if (_m116p) { awaitingJob = false; window.__zaharTail11 = true; return fillN11(_m116p); }
      var _d13p = window.ZAHAR_PROFILE && window.ZAHAR_PROFILE.drums13 ? window.ZAHAR_PROFILE.drums13 : null;
      if (_d13p) {
        awaitingJob = false;
        var _psy13 = null; try { _psy13 = window.ZAHAR_PROFILE.get().psyche || {}; } catch (ePs13) {}
        var _fast13 = !!(_psy13 && _psy13.tempo <= -4);
        var _d113 = _fast13 ? null : _d13p.pick1(low);
        var _d213 = _d13p.pick2(low, null, !_d113);
        var _d313 = _d13p.pick3(_psy13);
        var _out13 = (_d113 ? _d113.t + ' ' : '') + _d213 + ' ' + _d313;
        window.__zaharTail11 = true;
        if (typeof window.zaharEmbedRank === 'function' && !_fast13) {
          try {
            return new Promise(function (res13) {
              try {
                window.zaharEmbedRank(String(low), _d13p.d2).then(function (ord13) {
                  var _d2r13 = (ord13 && ord13.length && _d13p.d2[ord13[0]]) ? _d13p.d2[ord13[0]] : _d213;
                  try { var _u13b = (window.__zaharUsedD2 = window.__zaharUsedD2 || []); if (_u13b.indexOf(_d2r13) >= 0) { for (var _oi13 = 0; _oi13 < ord13.length; _oi13++) { var _cand13b = _d13p.d2[ord13[_oi13]]; if (_cand13b && _u13b.indexOf(_cand13b) < 0) { _d2r13 = _cand13b; break; } } } if (_d2r13) { _u13b.push(_d2r13); if (_u13b.length > 4) window.__zaharUsedD2 = _u13b.slice(-4); } } catch (eU13b) {}
                  try { res13(fillN11(_out13.replace(_d213, _d2r13))); } catch (eR13) { res13(fillN11(_out13)); }
                }, function () { try { res13(fillN11(_out13)); } catch (eR13b) {} });
              } catch (eE13) { try { res13(fillN11(_out13)); } catch (eR13c) {} }
            });
          } catch (eE13x) { return fillN11(_out13); }
        }
        return fillN11(_out13);
      }
    }
  } catch (ePhil13) {}
  /* эт.12е: femizeOut на верхнемъ уровнѣ не видна (определена въ стражѣ №44) — локальная тѣнь съ той же логикой */
  var femizeOut = (typeof femizeOut === 'function') ? femizeOut : function (s) {
    if (s === null || s === undefined) return s;
    if (window.ZAHAR_USER_GENDER !== 'f') return s;
    var out = String(s == null ? '' : s);
    var map = [['сударём','сударынёй'],['сударем','сударынёй'],['сударя','сударыню'],['сударю','сударыне'],['сударей','сударыней'],['сударь','сударыня']];
    for (var _iFz = 0; _iFz < map.length; _iFz++) out = out.split(map[_iFz][0]).join(map[_iFz][1]);
    return out.replace(/ {2,}/g, ' ');
  };
  /* эт.12д: тетрадь (краткая и подробная) — единый рендеръ прежде всѣхъ слоевъ */
  try {
    if (/^\s*(?:покажи\s+)?(?:подробн[а-яё]*\s+тетрад[а-яё]*|тетрад[а-яё]*(?:\s+подробн[а-яё]*)?|досье)(?=$|[\s,.!?;:])|^\s*(?:что\s+обо\s+мн[еѣ]\s+записано|что\s+ты\s+обо\s+мн[еѣ]\s+знаешь|что\s+въ?\s+тетрадк[еѣ]\s+обо\s+мн[еѣ])\s*[?!]?$/i.test(low)) {
      var _fullNb = /подробн/.test(low);
      if (pr && typeof pr.renderNotebook === 'function') { window.__zaharTail11 = true; window.zaharStamp121('profile'); return femizeOut(pr.renderNotebook(_fullNb)); }
    }
  } catch (eNb189) {}
  try {
    if (/сколько мне лет|сколько мне годов|какой мой возраст|\d+\s*(?:год|года|годов|лет)/i.test(low)) {
      window.__zaharAgeAsked = true;
      /* эт.12д: цифры 1-3 при живомъ спискѣ звёздъ — выборъ, а не возрастъ (bug #14) */
      if (/^\s*[123]\s*[.!]?\s*$/.test(String(low || '').trim()) && window.__zaharStarsSurveyList && Date.now() - (window.__zaharStarsSurveyList.ts || 0) < 180000) return null;
      if (!/\d/.test(low)) {
        var _ageTb189p = 0;
        try { if (pr && typeof pr.get === 'function') _ageTb189p = Number(pr.get().age) || 0; } catch (eTb189p) {}
        if (_ageTb189p >= 5 && _ageTb189p <= 99) {
          var _ywTb189p = (_ageTb189p % 10 === 1 && _ageTb189p % 100 !== 11) ? 'годъ' : ((_ageTb189p % 10 >= 2 && _ageTb189p % 10 <= 4 && (_ageTb189p % 100 < 10 || _ageTb189p % 100 >= 20)) ? 'года' : 'годовъ');
          return femizeOut(fillN11('Въ тетрадкѣ значится, {N}: вамъ ' + _ageTb189p + ' ' + _ywTb189p + '. Поправите — перезапишу по чину.'));
        }
        return fillN11(['Виноватъ, {N}: въ тетрадкѣ о вашемъ возрастѣ пусто. Доложите — запишу.','Не докладывали, {N}: сколькихъ годовъ вы? Въ тетрадку запишу.','Въ тетрадкѣ о вашемъ возрастѣ пусто, {N}. Извольте доложить — запишу.']);
      }
    }
  } catch (eAq189) {}
  try {
    /* эт.12з: безусловный приём отчества — прямая, инверсионная и одиночная форма (приказ №80) */
    var _mPatSet189 = String(low || '').match(/(?:отчеств[оау]?\s+(?:мо[её]\s+|у\s+меня\s+)?|мо[её]\s+отчеств[оау]?\s+)([а-яё]+(?:ович|евич|ична|инична|евна|овна|вна|вич|ич)[ъь]?)(?=$|[\s,.!?;:])/i) || String(low || '').match(/^\s*([а-яё]{4,22}(?:ович|евич|ична|инична|евна|овна|вна|вич|ич)[ъь]?)\s*[.!?]*\s*$/i);
    if (_mPatSet189) {
      var _pat189n = _mPatSet189[1].charAt(0).toUpperCase() + _mPatSet189[1].slice(1).toLowerCase();
      /* эт.12е: дореформенное ъ на согласномъ концѣ отчества (юрьевичъ), если гость его не поставилъ */
      if (/[^аеиоуыэюяёъь]$/i.test(_pat189n)) _pat189n += 'ъ';
      try { if (pr && typeof pr.notePerson === 'function') pr.notePerson('', _pat189n, null, null, null); } catch (ePatSet189) {}
      var _baseNm189 = (pr && pr.patClean) ? pr.patClean(String(window.ZAHAR_USER_NAME || '')) : String(window.ZAHAR_USER_NAME || '').trim().replace(/(?:\s+[а-яё]+(?:вич|ович|евич|ична|инична|евна|овна|вна|ич)[ъь]?)+\s*$/i, '');
      var _full189n = (_baseNm189 ? (_baseNm189.charAt(0).toUpperCase() + _baseNm189.slice(1) + ' ') : '') + _pat189n;
      if (!_baseNm189) {
        /* эт.15 №84: отчество без имени — не пишем отчество вместо имени, только temp-профиль и уточнение */
        try { window.__zaharPatTemp15 = _pat189n; } catch (ePt15) {}
        return femizeOut(fillN11('Отчество ваше, {N}, — ' + _pat189n + ' — въ тетрадку вписалъ. А имя какъ васъ величать? Въ тетрадку по чину запишу.'));
      }
      window.ZAHAR_USER_NAME = _full189n;
      try {
        if (window.zaharMemory && typeof window.zaharMemory === 'function' && window.zaharMemory() && window.zaharMemory().notebook) { window.zaharMemory().notebook.name = _full189n; if (typeof window.zaharSaveNotebook === 'function') window.zaharSaveNotebook(); }
      } catch (ePNb190) {}
      var _patC190 = PAT_CHANGE190 ? __zDeck156(PAT_CHANGE190) : '{PAT} — въ тетрадку по чину вписалъ, {N}.';
      _patC190 = String(_patC190).replace(/\{PAT\}/g, _pat189n).replace(/\{FULL\}/g, _full189n);
      return femizeOut(fillN11(_patC190));
    }
    if (/^(?:а\s+)?(?:мо[её]\s+)?отчество\s*\??$/.test(low) || /^(?:а\s+)?отчество/.test(low)) {
      var _patAns189 = pr && pr.get ? pr.get().patronym : '';
      return femizeOut(fillN11(_patAns189 ? 'Отчество ваше — ' + _patAns189 + ', {N}: въ тетрадкѣ такъ и значится.' : 'Покуда не докладывали, {N}: по отчеству какъ величать? Въ тетрадку запишу.'));
    }
  } catch (ePat189) { try { console.warn("[pre103 отчество-сбой] " + ePat189.message); } catch (ePat189x) {} }
  if (/как[іие]\s+новост|что\s+нового|как[іие]\s+в[еѣ]ст|слышно\s+ли/i.test(low)) { try { window.__zaharNewsT71 = (window.__zaharTurn59e || 0); } catch (eNt189) {} }
  try {
    if (/^\s*\d{1,3}\s*$/.test(String(low || '').trim()) && window.__zaharAgeAsked) {
      var _age189p = parseInt(String(low || '').trim(), 10);
      if (_age189p >= 5 && _age189p <= 99) {
        window.ZAHAR_USER_AGE = _age189p;
        try { if (window.ZAHAR_PROFILE && typeof window.ZAHAR_PROFILE.notePerson === 'function') window.ZAHAR_PROFILE.notePerson('', '', _age189p, '', ''); } catch (eA189p) {}
        var _yw189p = (_age189p % 10 === 1 && _age189p % 100 !== 11) ? 'годъ' : ((_age189p % 10 >= 2 && _age189p % 10 <= 4 && (_age189p % 100 < 10 || _age189p % 100 >= 20)) ? 'года' : 'годовъ');
        if (_age189p >= 31) { window.__zaharAgeAsked = false; return fillN11('Въ тетрадку записалъ: вамъ ' + _age189p + ' ' + _yw189p + ', {N}. А по отчеству какъ васъ величать? Въ тетрадку по чину запишу.'); }
        window.__zaharAgeAsked = false;
        return fillN11('Въ тетрадку записалъ: вамъ ' + _age189p + ' ' + _yw189p + ', {N}. Такъ и значится.');
      }
    }
  } catch (eAge189p) {}
  try {
    if (/(?:мой|моя|моего|моей|мо[её]|(?:^|[^а-яёіѣ])ой|у\s+меня)\s*(?:отец|отца|отче(?!ств)|батюшк|матушк|мать|мам|папа?|родител)/i.test(low)) {
      var _FP12p = { 'иван': ['Ивановичъ', 'Ивановна'], 'юрий': ['Юрьевичъ', 'Юрьевна'], 'петр': ['Петровичъ', 'Петровна'], 'павел': ['Павловичъ', 'Павловна'], 'михаил': ['Михайловичъ', 'Михайловна'], 'николай': ['Николаевичъ', 'Николаевна'], 'алексей': ['Алексеевичъ', 'Алексеевна'], 'алексеи': ['Алексѣевичъ', 'Алексѣевна'], 'сергеи': ['Сергѣевичъ', 'Сергѣевна'], 'георгий': ['Георгиевичъ', 'Георгиевна'], 'василии': ['Васильевичъ', 'Васильевна'], 'федор': ['Федоровичъ', 'Федоровна'] };
      var _mDad189p = String(low || '').match(/(?:мой|моя|моего|моей|мо[её]|(?:^|[^а-яёіѣ])ой|у\s+меня)\s+(?:отец|отца|отче(?!ств)|батюшк[а-я]*|пап[ау])[а-я]*\s+(?:зовут|зовутъ|имя|назыв)\w*\s+([а-яёіѣ]{3,12})/i) || String(low || '').match(/(?:мой|мая|моего|моей|мо[её]|у\s+меня)\s+(?:отец|отца|отче(?!ств)|батюшк[а-я]*|пап[ау])[а-я]*\s+([а-яёіѣ]{3,12})/i);
      if (_mDad189p && window.FATHER_PAT12[_mDad189p[1]]) {
        var _pat189p = window.FATHER_PAT12[_mDad189p[1]][0];
        var _nm189p = String(window.ZAHAR_USER_NAME || '').trim();
        var _capNm189p = (_nm189p || '').trim().replace(/(?:\s+[а-яё]+(?:вич|ович|евич|ична|инична|евна|овна|вна|ич)[ъь]?)+\s*$/i, '');
        var _capFull189 = (_capNm189p ? _capNm189p.charAt(0).toUpperCase() + _capNm189p.slice(1) + ' ' : '') + _pat189p;
        var _prevPat189p = (pr && pr.get && pr.get().patronym) || '';
        var _samePat189p = _prevPat189p && _prevPat189p.toLowerCase() === String(_pat189p).toLowerCase();
        window.ZAHAR_USER_NAME = _capFull189;
        try { if (window.__zaharPatTemp15 && String(window.ZAHAR_USER_NAME || '').indexOf(String(window.__zaharPatTemp15)) < 0) window.ZAHAR_USER_NAME = String(window.ZAHAR_USER_NAME || '').trim() + ' ' + String(window.__zaharPatTemp15); } catch (ePt15k) {} /* эт.15 №86 */
        try { if (window.__zaharPatTemp15 && String(window.ZAHAR_USER_NAME || '').indexOf(String(window.__zaharPatTemp15)) < 0) window.ZAHAR_USER_NAME = String(window.ZAHAR_USER_NAME || '').trim() + ' ' + String(window.__zaharPatTemp15); } catch (ePt15k) {} /* эт.15 №86 */
        try { if (pr && typeof pr.notePerson === 'function') pr.notePerson(_capNm189p || '', _pat189p, null, null, null); } catch (eNp189p) {}
        var _dadKey189p = _mDad189p[1].toLowerCase();
        var _dadDisp189p = (typeof window.FATHER_NOM189 !== 'undefined' && window.FATHER_NOM189[_dadKey189p]) ? window.FATHER_NOM189[_dadKey189p] : (_mDad189p[1].charAt(0).toUpperCase() + _mDad189p[1].slice(1));
        if (_samePat189p) return femizeOut(fillN11(_capFull189 + ' — такъ и значится, {N}: батюшку вашего ' + _dadDisp189p + ' величать, по депеше въ тетрадь вписалъ. Вежливѣе и не скажешь.'));
        return femizeOut(fillN11(_capFull189 + ' — такъ и запомню, {N}: батюшку вашего ' + _dadDisp189p + ' величать, по депеше въ тетрадь вписалъ. Вежливѣе и не скажешь.'));
      }
      /* №121: мать — прежде общей отписки: ежели гость спрашивалъ о матушкѣ, батюшкову отписку не даёмъ */
      if (/(?:мой|моя|моего|моей|мо[её]|(?:^|[^а-яёіѣ])ой|у\s+меня)\s*(?:матушк|мать|мам)/i.test(low)) {
        window.__z128patT = Date.now();
        return femizeOut(fillN11('Матушка моя, Елена Игнатовна, {N}, въ конторѣ нотаріуса служитъ — бумаги да крѣпостныя акты ея ремесло. Каждое воскресенье на обѣдъ къ ней заглядываю.'));
      }
      window.__z128patT = Date.now();
      return fillN11(window.PARENT_ASK189P[Math.floor(Math.random() * window.PARENT_ASK189P.length)]);
    }
  } catch (eDad189p) {}

  /* эт.12в №189е: отклик на «жуть/ого» после новостей + на «нет» после чистой линіи */
  try {
    if (window.__zaharNewsT71 && ((window.__zaharTurn59e || 0) - window.__zaharNewsT71) <= 1 && /^(?:жут|ого[.!]|ужас|вот это да|ничего себе)/i.test(low.trim())) {
      /* эт.12д: «жуть» нить не рвётъ — «еще» потомъ листаетъ очередь */
      return fillN11(__zDeck156(NEWS_REACT189));
    }
    if (/^(?:нет|не слышно|чисто|не грызут|все в порядке)$/i.test(low.trim()) && window.__zaharLinkT189 && ((window.__zaharTurn59e || 0) - window.__zaharLinkT189) <= 1) {
      window.__zaharLinkT189 = 0;
      return fillN11(__zDeck156(LINK_T5_189));
    }
  } catch (eReact189) {}
  /* эт.12в №189д: город гостя — «ГДЕ Я ЖИВУ» — поле city, отдельно от станціи */
  /* эт.12д: нити контекста — весъ, снасть, приманка, выходной, будний день, ружье, отчество */
  try {
    var _wq189 = window.__zaharWeightAskCtx;
    if (_wq189 && (Date.now() - (_wq189.ts || 0)) < 180000) {
      var _mw189 = (typeof zaharWeight11 === 'function') ? zaharWeight11(low) : null;
      /* эт.12з: переспрос веса — голое число («3,4») принимается как килограммы */
      if (!_mw189 && /^\s*\d+(?:[.,]\d+)?\s*[.!]?\s*$/.test(String(low || '').trim())) {
        var _nv189 = parseFloat(String(low || '').trim().replace(',', '.')) || 0;
        if (_nv189 > 0 && _nv189 < 500) _mw189 = { kg: _nv189, txt: String(_nv189).replace('.', ',') + ' кг. (около ' + pf189(_nv189) + ' фунтовъ)' };
      }
      if (_mw189 && !_mw189.ask && _mw189.txt) {
        window.__zaharWeightAskCtx = null;
        return femizeOut(fillN11('Вѣсъ въ тетрадку дописалъ, {N}: ' + (_wq189.fish || 'рыба') + ' — ' + _mw189.txt + '.'));
      }
      if (Date.now() - (_wq189.ts || 0) >= 180000) window.__zaharWeightAskCtx = null;
    }
  } catch (eWQ189) {}
  try {
    var _bq189 = window.__zaharCatchAskCtx;
    if (_bq189 && (Date.now() - (_bq189.ts || 0)) < 240000) {
      var _baitRe189 = /мотыл|чер[вь]|опарыш|жив[её]ц|пескар|хл[еѣ]б|мякиш|т[еѣ]ст|каш|горох|кузнечик|мушк|наживк/i;
      var _tackleRe189 = /спиннинг|джиг|воблер|силикон|фидер|удочк|поплавок|донк|закидк|жерлиц|мормышк|дорожк|блесн|катушк/i;
      if (_baitRe189.test(low)) { window.__zaharCatchAskCtx = null; return femizeOut(fillN11(NB_PU_BAIT189)); }
      if (_tackleRe189.test(low)) { window.__zaharCatchAskCtx = null; return femizeOut(fillN11(NB_PU_TACKLE189)); }
      if (Date.now() - (_bq189.ts || 0) >= 240000) window.__zaharCatchAskCtx = null;
    }
  } catch (eBQ189) {}
  try {
    /* №147: выходной — «ты/тебя/воскресенье/отдых», запретъ «не выходн», штампъ chat */
    if (/выходн/.test(low) && !/не\s+выходн/.test(low) && /(?:у тебя|у вас|когда|какой|твой|ваш|тебя|воскресенье|отдых)/.test(low)) { try { window.zaharStamp121('chat'); } catch (eS147o) {} return femizeOut(fillN11(NB_PU_OUT189)); }
    var _dow189 = /(понедельник|вторник|сред[уа]|четверг|пятниц[уа]|суббот[уа])/.test(low);
    if (_dow189 && /(давай|пойдем|пойдѣм|сходим|пошли|идем|идѣм)/.test(low)) return femizeOut(fillN11(NB_PU_WD189));
    if (/ружь/.test(low) && (/посов[еѣ]т/.test(low) || /(?:^|[^а-я])(?:как[оа][ей]\s+ружь|выбрать[^а-я]{0,6}ружь|купить[^а-я]{0,6}ружь|(?:гд[еѣ])[^а-я]{0,12}(?:купить|приобрест))/.test(low))) return femizeOut(fillN11(NB_PU_GUN189)); /* №113 ч.2-4 */
    /* №131 Блокъ 1: оба порядка словъ — «купить ружье» и «ружье купить» (включая «я хочу себе ружье купить») — советъ гостю, а не мечта Захара */
    if (/ружь[а-яё]*[\s\S]{0,16}(?:купить|приобрест|выбрать|посов[еѣ]т)|(?:купить|приобрест|выбрать|посов[еѣ]т)[\s\S]{0,16}ружь[а-яё]*/i.test(low)) return femizeOut(fillN11(NB_PU_GUN189)); /* №131 Блокъ 1 */
    /* №100: склоненіе города для «въ ...» — по чину (Барнаулъ → въ Барнаулѣ) */
    function zaharCityPre100(c) {
      try {
        var s = String(c || "").replace(/[^а-яёА-ЯЁіѣѳѵ -]/g, "").trim();
        if (!s) return String(c || "");
        s = s.replace(/ё/g, "е");
        var _lc100 = s.charAt(s.length - 1);
        if (_lc100 === "ъ") return s.slice(0, -1) + "ѣ";
        if (_lc100 === "ь") return s.slice(0, -1) + "и";
        if (_lc100 === "я") return s.slice(0, -1) + "е";
        if (_lc100 === "а" || _lc100 === "о" || _lc100 === "е") return s.slice(0, -1) + "ѣ";
        return s + "ѣ";
      } catch (eCp100) { return String(c || ""); }
    }
    /* обработка города: ответ на «Изъ какого города будете?» — до всякой вики */
    if (window.__z128cityT && Date.now() - window.__z128cityT < 180000 && !/погод|который час|зовут|тетрадь|отчеств/.test(low) && !/[?]/.test(low) && !/(?:^|[^а-яё])(?:какой|какая|какие|какое|как|где|что|кто|когда|почему|зачем|сколько)(?:ъ|[^а-яё]|$)/.test(low)) {
      var _cw189 = String(low || '').trim().split(/\s+/);
      if (_cw189.length <= 2 && _cw189[0] && _cw189[0].replace(/[^а-яё]/g, '').length >= 4) {
        var _cc189 = _cw189[0].replace(/[^а-яё]/g, '');
        _cc189 = _cc189.charAt(0).toUpperCase() + _cc189.slice(1);
        try { if (pr && typeof pr.noteCity === 'function') pr.noteCity(_cc189); } catch (eCc189) {}
        window.__z128cityT = 0;
        return fillN11(_cc189.toLowerCase() === 'барнаул' ? 'Въ тетрадку вписалъ: городъ вашъ — Барнаулъ, {N}. Землякъ мой!' : 'Въ тетрадку вписалъ: городъ вашъ — ' + _cc189 + ', {N}. Такъ и значится.');
      }
    }
  } catch (eCtx189) {}
  try {
    if (/гд[еѣ][^.!?]{0,16}(?:я\s+)?живу|живу[^.!?]{0,14}гд[еѣ]/.test(low) && window.__zaharGeo15 && window.__zaharGeo15.ok && window.ZAHAR_MEMORY15 && typeof window.ZAHAR_MEMORY15.geoReply15 === 'function') {
      try { var _gr15 = window.ZAHAR_MEMORY15.geoReply15(); if (_gr15) { return fillN11(_gr15); } } catch (eGeoQ15) {}
    }
    if (/гд[еѣ][^.!?]{0,16}(?:я\s+)?живу|живу[^.!?]{0,14}гд[еѣ]/.test(low)) {
      var _gcity189 = pr && pr.get ? pr.get() : null;
      if (_gcity189 && _gcity189.city) { return fillN11('Живете въ ' + zaharCityPre100(_gcity189.city) + ', {N} — въ тетрадкѣ такъ и значится.'); }
      window.__z128cityT = Date.now();
      return fillN11('Изъ какого города будете, {N}? Запишу въ тетрадку по чину.');
    }
  } catch (eCity189) {}
  /* тетрадь: тема и манера — прежде слоевъ (оболочка видитъ всѣ депеши) */
  try {
    if (pr) {
      if (typeof pr.noteTheme === 'function') pr.noteTheme(s);
      if (typeof pr.noteManner === 'function') pr.noteManner(s);
      /* эт.13 №81: якоря мостиковъ — при каждомъ содержательномъ депешѣ */
      if (typeof pr.anchors13 === 'function') pr.anchors13(s);
    }
  } catch (eN11) {}
  /* грубость при высоком довѣріи — сбросъ */
  try {
    if (/(?:(?:^|[^а-я])(дурак|глупец|болван|олух|невежа|идиот))/.test(low) && pr && pr.get && pr.setTrust) {
      var gR11 = pr.get();
      if (gR11 && gR11.trust > 0) { pr.setTrust(0); return zaharOut11('Со мною вежливѣше будьте, {N}.'); }
    }
  } catch (eR11) {}
  /* приёмъ имени после вопроса */
  try {
    if (window.__zaharExpectName103) {
      var mN11 = s.trim().match(/^([а-яёА-ЯЁ]{3,15})$/);
      if (mN11 && !/^(захар|так|да|нет|спасибо|понятно|добро|ладно|хорошо|буду|хочу|привет|пока|здравствуйте|сударь|сударыня|казак|барнаул)$/i.test(mN11[1])) {
        window.__zaharExpectName103 = false;
        var nmC11 = mN11[1].charAt(0).toUpperCase() + mN11[1].slice(1).toLowerCase();
        try { if (window.ZAHAR_PROFILE && typeof window.ZAHAR_PROFILE.capName15 === 'function') nmC11 = window.ZAHAR_PROFILE.capName15(nmC11); } catch (eCN89) {} /* №89: регистръ по чину */
        /* станцію читаемъ изъ безымянной тетради ДО слиянія (merge ея не переноситъ) */
        var stTmp11 = '';
        try {
          var tp11 = null;
          try { tp11 = JSON.parse(localStorage.getItem('zahar_guest__temp') || 'null'); } catch (eTP11) {}
          if (tp11 && tp11.station) stTmp11 = String(tp11.station);
        } catch (eTP12) {}
        try { window.__zaharGuestName = nmC11; window.__zaharName = nmC11; } catch (eSN12) {}
        try { if (typeof window.zaharSetName === 'function') window.zaharSetName(nmC11); } catch (eSN11) {}
        try { if (window.ZAHAR_PROFILE && window.ZAHAR_PROFILE.merge) window.ZAHAR_PROFILE.merge(nmC11); } catch (eSN11b) {}
        /* №89: отчество изъ temp приклеиваемъ къ одиночному имени */
        try {
          var _patGlue89 = String(window.__zaharPatTemp15 || '').trim();
          if (_patGlue89) {
            try { if (window.ZAHAR_PROFILE && typeof window.ZAHAR_PROFILE.capName15 === 'function') _patGlue89 = window.ZAHAR_PROFILE.capName15(_patGlue89); } catch (ePG89a) {}
            var _fullGlue89 = nmC11 + ' ' + _patGlue89;
            try { if (window.ZAHAR_PROFILE && typeof window.ZAHAR_PROFILE.notePerson === 'function') window.ZAHAR_PROFILE.notePerson(nmC11, _patGlue89); } catch (ePG89b) {}
            try { window.__zaharGuestName = _fullGlue89; window.__zaharName = _fullGlue89; } catch (ePG89c) {}
            try { if (typeof window.zaharSetName === 'function') window.zaharSetName(_fullGlue89); } catch (ePG89d) {}
            try { window.__zaharPatTemp15 = ''; } catch (ePG89e) {}
          }
        } catch (ePG89) {}
        /* станцію дописываемъ прямо въ именованную тетрадь */
        if (stTmp11) {
          try {
            var stKey11 = 'zahar_guest_' + nmC11.toUpperCase();
            var stP11 = null;
            try { stP11 = JSON.parse(localStorage.getItem(stKey11) || 'null'); } catch (eSP11) {}
            if (stP11) { if (!stP11.station) stP11.station = stTmp11; localStorage.setItem(stKey11, JSON.stringify(stP11)); console.info('[zahar_chat] станція перенесена при представленіи: ' + stTmp11); }
          } catch (eSP12) {}
        }
        return zaharOut11('Вашь покорный, {N}: въ тетрадку записалъ. Слушаю депешу.');
      }
      if (__turn11 > 2) window.__zaharExpectName103 = false;
    }
  } catch (eNI11) {}
  /* въпросъ об имени при известной станціи — байпасъ deny */
  try {
    if (/как\s+(вас|тебя)\s+зов[уё]т|как вас величать|ваше имя|какое имя/.test(low) && zaharStationKnown11()) {
      if (window.ZAHAR_USER_NAME) return zaharOut11(['Захаръ Давыдовичъ Кузнецовъ, девятнадцати лѣтъ отъ роду, младшій телеграфистъ барнаульской станціи, {N}. Служу неполный годъ; очки ношу, усы отращиваю съ подкрутомъ — покуда безуспѣшно.','Я — Захаръ Кузнецовъ, {N}. Служу на телеграфѣ неполный годъ, толкую слова, читаю фантастиковъ и мечтаю объ автоматическомъ аппаратѣ безъ проводовъ.','Кузнецовъ Захаръ Давыдовичъ, къ вашимъ услугамъ, {N}. Телеграфъ — мое дѣло, рыбалка — отдохновеніе, книги господина Верна — пища для головы.'][Math.floor(Math.random() * 3)]);
      window.__zaharExpectName103 = true;
      return zaharOut11(prePick11(ID11));
    }
  } catch (eID11) {}
  /* земляки — прежде словаря */
  try {
    if (/земляк/.test(low)) {
      return zaharOut11(fillN11(prePick11([
        'Земляки, {N} — доброе дѣло! Депеши отъ своихъ читаются охотнѣе.',
        'Стало быть, земляки, {N}. На Оби рыбача вмѣсте — тутъ и знакомиться проще.',
        'Землякъ въ проводѣ — радъ вдвойне, {N}: Барнаулъ нашъ городъ славный.'
      ])));
    }
  } catch (eL11) {}
  /* приветъ по довѣрію (довѣріе >= 4, визитов >= 2, грубости ноль) */
  try {
    if (/^прив[её]т[аы]?$/.test(low.trim()) && pr && pr.get) {
      var gP11 = pr.get();
      if (gP11 && gP11.trust >= 4 && gP11.visits >= 2 && gP11.manner && gP11.manner.rude === 0) {
        return zaharOut11(fillN11(prePick103(PRIV11)));
      }
    }
  } catch (ePV11) {}
  /* усталый гость */
  try {
    if (/(^|[^а-яё])устал(а)?([^а-яё]|$)|н[её]тъ? сил|вымотал/.test(low)) {
      return zaharOut11(fillN11(prePick103(TIRED11)));
    }
  } catch (eT11) {}
  /* повторный вопрос (та же депеша въ 60 сек) */
  try {
    var nw11 = Date.now();
    if (__lastQ11 && low === __lastQ11 && nw11 - __lastQT11 < 60000 && low.split(/\s+/).length > 3 &&
        !/погод|градус|(?:(?:^|[^а-я])лун|полнолуние|полнолуния|полуночи|новолуний|полнолун|новолуние|полунощницы|новолуния|полнолуний|полнолунную)|(?:(?:^|[^а-я])врем)|прив[её]т|пока|до свидан|(?:(?:^|[^а-я])чай)/.test(low) && !/^(?:а\s+)?(?:сегодня|нынче|сейчас|вчера|позавчера|завтра|послезавтра)[?!.,]*$/i.test(low)) {
      if (window.__zaharLastWasRefusal11) {
          var _rf122 = ['И теперь депеша та же, {N}: въ записяхъ моихъ сіе не встрѣчалось.', 'Повторно молчу, {N}: въ лексиконѣ сего не найдено.', 'И теперь говорю то же, {N}: въ тетрадкахъ моихъ сіе не значится.', 'Опять о семъ, {N}? Въ лексиконѣ не найдено — научите, и запишу.', 'Второй разъ спрашиваете — ответъ тотъ же, {N}: лексиконъ молчитъ. Научите — запомню.'];
          return zaharOut11(fillN11(__zDeck156(_rf122)));
        }
        /* №157: повторный вопрос — конвейер не глотается: колода выдастъ новую реплику */
    }
    __lastQ11 = low; __lastQT11 = nw11;
  } catch (eR11b) {}
  /* станція Барнаулъ — повторъ безъ лекціи */
  try {
    var stAsk11 = (/из барнаул|в барнаул|барнаулск|родом из барнаул/.test(low) && !/новост|в[еѣ]ст|слышно|погод|зим[ауи]|градус|тепл|холод|мороз|снег[ау]|оттеп/.test(low)) || low.trim().replace(/[ъ!.,?]/g, '') === 'барнаул';
    if (stAsk11 && zaharStationKnown11()) {
      /* №110: голый «барнаулъ» — землякъ, прочіе — журналъ */
      if (low.trim().replace(/[ъ!.,?]/g, '') === 'барнаул') {
        try { window.ZAHAR_FRAME.done = true; window.ZAHAR_FRAME.station = true; } catch (eZ111a) {}
        var _zl110 = ['Станція Барнаулъ, {N}? Такъ мы земляки: я въ сорокъ седьмомъ домѣ по Иркутской стою. Слушаю депешу.','Станція Барнаулъ, {N}? Такъ мы земляки, {N} — доброе дѣло! Какъ тамъ нынчѣ на пристани?','Станція Барнаулъ, {N}? Такъ мы земляки — и пруда съ карасями у ямской слободы помню. Извольте спрашивать.'];
        var _zm111 = __zDeck156(_zl110);
        var _nm111 = '';
        try { _nm111 = String(window.__zaharGuestName || window.__zaharName || '').trim(); } catch (eZ111b) {}
        if (!_nm111) _zm111 += ' А какъ васъ звать-величать, {A}? Въ тетрадку поставлю.';
        return zaharOut11(_zm111);
      }
      return zaharOut11('Станція Барнаулъ въ журнале, {N} — помню. Слушаю дальше.');
    }
  } catch (eST11) {}
  /* №107: анафора клѣва — при живой сводкѣ пропускаемъ къ клѣвъ-воротамъ (балльная система) */
  try {
    if (/кл[её]в/.test(low) && /(у него|про него|о нем|о нём)/.test(low) &&
        window.ZAHAR_K74 && window.ZAHAR_K74.data && window.ZAHAR_K74.data.days && window.ZAHAR_K74.data.days.length) {
      return null;
    }
  } catch (eK7411) {}
  /* анафора клѣва по свежему улову */
  try {
    if (/кл[её]в/.test(low) && /(у него|про него|о нем|о нём)/.test(low) && window.__zaharLastCatch103 &&
        (Date.now() - window.__zaharLastCatch103.ts) < 600000) {
      var w11 = window.__zaharLastCatch103.w;
      var wt11 = window.__zaharLastCatch103.wt || '';
      var d11 = zaharDictFish103(w11);
      if (d11) return zaharOut11('Изъ тетради так, {N}: послѣдній уловъ вашъ — ' + w11 + (wt11 ? ' (' + wt11.replace(/\s*\((.*?)\)\s*$/, ' — $1') + ')' : '') + '. А словарь мой гласитъ: ' + d11);
      return zaharOut11('Изъ тетради так, {N}: послѣдній уловъ вашъ — ' + w11 + (wt11 ? ' (' + wt11.replace(/\s*\((.*?)\)\s*$/, ' — $1') + ')' : '') + '. А клѣвъ сей часъ не сверялъ.');
    }
  } catch (eK11) {}
  /* №107: голое «а ещё» — переспросъ, не эхо словаря */
  try {
    if (/^\s*а?\s*ещ[её]\s*$/i.test(low) && !(window.__zaharNewsT71 && ((window.__zaharTurn59e || 0) - window.__zaharNewsT71) <= 1) && !(window.__zaharFoodCtx153 && ((window.__zaharTurn59e || 0) - (window.__zaharFoodCtx153.turn || 0)) <= 1)) {
      var poolM11 = ['Что именно ещё, {N}? Депеша обрывиста — изложите полнѣе.','А ещё — что растолковать, {N}? Слова мало.','Назовите, что именно, {N} — въ тетради очередь запишу.'];
      var pickM11 = __zDeck156(poolM11);
      var lastM11 = window.__zaharOnceMore11 || '';
      if (pickM11 === lastM11) pickM11 = poolM11[(poolM11.indexOf(pickM11) + 1) % poolM11.length];
      window.__zaharOnceMore11 = pickM11;
      return zaharOut11(pickM11);
    }
  } catch (eM11) {}
  /* №107: где чайная — лоръ «Сибирскій взваръ» (пулъ памяти перекрытъ TEA-слоемъ) */
  try {
    if (/(?:(?:^|[^а-я])чайн)/.test(low) && /(?:(?:^|[^а-я])(гд[её]|находится|какой улиц|как попасть))/.test(low)) {
      return zaharOut11('Въ чайной «Сибирскій взваръ», {N}: на Мало-Тобольской, у самого края Базарной площади — сахаръ въприкуску, кипятокъ безъ счету.');
    }
  } catch (eT11) {}
  /* №107: кофе — пулъ кастома съ ротацией (кофей Захаромъ не пробованъ) */
  try {
    if (/коф[её]/.test(low) && window.ZAHAR_CUSTOM_DATA && window.ZAHAR_CUSTOM_DATA.pairs) {
      var _cp11 = null;
      for (var _ci11 = 0; _ci11 < window.ZAHAR_CUSTOM_DATA.pairs.length; _ci11++) {
        var _pq11 = window.ZAHAR_CUSTOM_DATA.pairs[_ci11];
        if (_pq11.qs && _pq11.qs.join(' ').indexOf('коф') >= 0) { _cp11 = _pq11; break; }
      }
      if (_cp11 && _cp11.vars && _cp11.vars.length) {
        /* эт.12е: «я кофе пью» — утвержденная реплика про кофейню, не случайная выборка */
        if (/(?:^|[^а-я])(?:я\s+кофе\s+пью|пью\s+кофе|кофе\s+я\s+пью)/.test(low)) {
          return zaharOut11('А я кофейню на Иркутской поглядѣваю только мимоходомъ, {N}: за чашку тамъ полдня заработка. Портеръ „Братьевъ Ворсиныхъ“ — вотъ къ чему душа лежитъ.');
        }
        var _lastC11 = window.__zaharLastCoffee11 || '';
        var _cands11 = _cp11.vars.filter(function (v) { return v.t !== _lastC11; });
        if (!_cands11.length) _cands11 = _cp11.vars;
        var _cv11 = __zDeck156(_cands11);
        window.__zaharLastCoffee11 = _cv11.t;
        return zaharOut11(_cv11.t);
      }
    }
  } catch (eC11) {}
  /* уловъ — любое положеніе словъ, вѣсъ кг/фунты/пуды/граммы */
  try {
    var _verb112 = /(?:(?:^|[^а-я])(поймал|поймала|наловил|выловил|взял|брал|достал|вытащил[аи]?|выудил[аи]?))/.test(low);
    var _mw112 = (!_verb112) ? zaharWeight11(low) : null;
    if ((_verb112 || _mw112) && !/(?:(?:^|[^а-я])(не\s+(?:поймал|взял|брал|достал)|хочу|пойду|пойд[её]м|собираюсь|буду|когда)|забуду|добуду|забудут)/.test(low)) {
      var can11 = '';
      var keys11 = FISHSET11.slice().sort(function (a, b) { return b[0].length - a[0].length; });
      for (var ki = 0; ki < keys11.length; ki++) if (low.indexOf(keys11[ki][0]) >= 0) { can11 = keys11[ki][1]; break; }
      if (can11) {
        var wt11b = zaharWeight11(low);
        if (wt11b && wt11b.ask) { try { window.__zaharWeightAskCtx = { ts: Date.now(), turn: (window.__zaharTurn59e || 0), fish: can11 }; } catch (eWQ112b) {} return fillN11(['Помилуйте, {N}, въ депешѣ литеру вмѣсто запятой отбили — сколько въ точности вѣсу было: три съ лишнимъ килограмма или четыре? Уточните — запишу въ тетрадь.','Вѣсъ на лентѣ не разобралъ, {N} — цифры съ буквой смѣшались. Сколько тамъ килограммовъ вышло? Поправьте, запишу по чину.','Сбился ключъ на вѣсѣ улова, {N} — запятую не пропечаталъ. Сколько вѣсила добыча въ точности?'][Math.floor(Math.random() * 3)]); }
        window.__zaharLastCatch103 = { w: can11, kg: wt11b ? wt11b.kg : 0, wt: wt11b ? wt11b.txt : '', ts: Date.now(), turn: (window.__zaharTurn59e || 0)};
        window.__zaharCatchN112 = (window.__zaharCatchN112 || 0) + 1;
        try { if (pr && typeof pr.noteCatch === 'function') pr.noteCatch(can11, wt11b ? wt11b.kg : 0); } catch (eC11) {}
        var pg11 = fillN11(prePick11([
          'Поздравляю, {N}: рыба въ рукѣ — дѣло очевидно!',
          'Славно, {N}! Съ уловомъ и рука тверѣе.',
          'Хвалю, {N}: не въ вранье, а въ дѣлѣ — уловъ засчитанъ.',
          'И славно, {N}! Аппаратъ поздравляетъ — записываю въ тетрадку.',
          'Отлично, {N}! Рыба не промахнулась — значитъ, снасть вѣрная.'
        , 'Диво, {N}: и вправду въ руки взялъ!','Вотъ это промыселъ, {N}.','Не всякій такой трофей достанетъ, {N}.','Экій уловъ, {N}! Снасть твоя дѣло знаетъ.','Славная добыча, {N}. Хвастаться не грешно.','Ну и рука у васъ, {N}, вѣрная.' , 'Диво, {N}: и вправду въ руки взялъ!','Вотъ это промыселъ, {N}.','Не всякій такой трофей достанетъ, {N}.','Экій уловъ, {N}! Снасть твоя дѣло знаетъ.','Славная добыча, {N}. Хвастаться не грешно.','Ну и рука у васъ, {N}, вѣрная.' ]));
        if (!_verb112) {
          if (wt11b && String(wt11b.txt).indexOf('фунт') >= 0) pg11 = fillN11('Фунтъ, {N}, — граммовъ четыреста съ горкой: въ тетрадку записалъ — ' + can11 + ', ' + wt11b.txt + '.');
          else pg11 += ' Въ тетрадку записалъ' + (wt11b ? ': ' + wt11b.txt : '') + '.';
        } else if (wt11b) pg11 += ' Вѣсъ записалъ: ' + wt11b.txt + (/\.$/.test(wt11b.txt) ? '' : '.');
        var _snAsk189 = wt11b ? fillN11(['А на что взяли добычу, {N} — на живца али на блесну? Любопытно въ тетрадь примѣтить.','На какую снасть подцѣпили, {N}? У омута брала али у берега?','Чѣмъ приманили трофей, {N}? Для нашей станціонной науки весьма занятно!'][Math.floor(Math.random() * 3)]) : '';
        if (!_verb112 && (window.__zaharCatchN112 || 0) >= 2) pg11 += ((window.__zaharCatchN112 || 0) === 2 ? ' Два трофея за день' : ' Трофеи за день') + ' — рука у васъ вѣрная, не скрою!';
        /* №99: инструкция ловли изъята — только похвала, вѣсъ и нерѣстъ */
        var ne11 = '';
        if (NEREST11[can11]) {
          var mo11 = new Date().getMonth() + 1, sp11 = NEREST11[can11], hit11 = false;
          for (var si = 0; si < sp11.length; si++) if (sp11[si] === mo11) hit11 = true;
          if (hit11) ne11 = (can11 === 'налим')
            ? ' А въ примету, {N}: нерѣстъ у него декабрь — февраль — въ пору нерѣста рыбу берегите.'
            : ' А въ примету, {N}: нерѣстъ у него ' + MON11[sp11[0] - 1] + ' — ' + MON11[sp11[sp11.length - 1] - 1] + ' — въ пору нерѣста рыбу берегите.';
        }
        try { if (_snAsk189) { window.__zaharCatchAskCtx = { ts: Date.now(), fish: can11 }; window.__zaharPendingQ98 = { qType: 'gear', fish: can11, turn: (typeof __turn11 !== 'undefined' ? __turn11 : 0), ts: Date.now() }; } } catch (eSnQ189) {}
        return zaharOut11(pg11 + ' ' + ne11 + (_snAsk189 ? ' ' + _snAsk189 : ''));
      }
    }
  } catch (eU11) {}
  /* приветствіе — флаг для пост-обработки (узнаваніе) */
  try {
    if (/здравств|добрый день|доброе утро|добрый вечер|добряк|здорово/.test(low)) __greet11 = true;
  } catch (eG11) {}
  return null;
}
function zaharOuterPost103(q, r) {
  if (r === undefined || r === null || typeof r !== 'string') return r;
  var out = r;
  /* №116-1b: сканеръ последняго объекта лора (резолверу на одинъ ходъ) */
  try { if (typeof window.__zaharEntScan116 === 'function') window.__zaharEntScan116(q, out); } catch (eEntS103) {}
  /* №102 п.1: фиксация темы последнего ответа — для Диспетчера временных уточнений */
  try {
    var _t97x = String(window.__zaharLastTopic97 || '');
    var _outX = String(out || '');
    var _qxX = String(q || '');
    var _subX = 'general';
    if (!_t97x) {
      if (/(?:^|[^а-я])(?:луна|мѣсяцъ|полнолун|новолун)/i.test(_outX)) _t97x = 'moon';
      else if (/(?:как[аое][еоіи]\s+число|какой\s+(?:сегодня\s+)?ден|как[ао][йіи]\s+(?:сегодня\s+)?ден|ден\s+недел)/i.test(_qxX)) _t97x = 'date';
    }
    if (_t97x === 'weather') {
      /* №124: шапка общей сводки — подтема general безусловно; «Давленіе» внутри сводки болѣе не перезаписываетъ */
      if (/^Метеорная станція доноситъ:/i.test(_outX)) _subX = 'general';
      else if (/(?:давлен|ртутн|барометр)/i.test(_outX)) _subX = 'pr';
      else if (/влажн/i.test(_outX)) _subX = 'hum';
      else if (/(?:градус|термометр|тепл|теп[еѣ]?ръ|холод|мороз|жарк)/i.test(_outX)) _subX = 'temp';
      else if (/(?:^|[^а-я])(?:в[еѣ]т[её]?ръ?|ветр)/i.test(_outX)) _subX = 'wind';
      else if (/(?:осадк|дожд|сн[еѣ]г|сн[еѣ]ж|морось|гроза)/i.test(_outX)) _subX = 'prc';
    } else if (_t97x === 'klev') {
      var _fishX = (typeof zaharFishOf === 'function') ? zaharFishOf(_qxX) : null;
      _subX = _fishX ? ('fish:' + _fishX) : 'general';
    } else if (_t97x === 'sun') {
      var _scX = window.__zaharSunCtx72;
      _subX = (_scX && _scX.mode) ? _scX.mode : 'daylen';
    }
    if (_t97x) {
      var _pc103 = window.__zaharTopicCtx102;
      var _keep114 = _pc103 && _pc103.src === '114-3.3' && Date.now() - (_pc103.ts || 0) < 2000;
      if (!_keep114) window.zaharTopicCtxWrite(_t97x, _subX, 'chat'); /* №108 п.2: пустую тему не затирать — attach43 уже поставилъ weather */
    } /* №114-3.11: свежая тема удержанія (114-3.3) не затирается постобработкой */
    /* №115-3b: удержаніе вежливости — greet_scold по репликѣ Захара (постъ-оболочка) */
    try { if (/(?:извольте\s+«здравствуйте»|такъ?\s+не\s+приветствуют|Здоровайтесь\s+по-челов[еѣ]чески|вежлив[еѣ]ше\s+будьте)/i /* №155.3: узоръ расширенъ */.test(String(out || ''))) window.zaharTopicCtxWrite('greet_scold', null, 'chat', { src: '114-3.3' }); } catch (eGS115x) {}
  } catch (eTC102x) {}
  /* эт.14 №82: короткая депеша (менее 15 знаковъ) — никаки́хъ добивокъ */
  var _sQ14 = String(q == null ? '' : String(q)).trim().length < 15;
  /* эт.12д: вики-пасхалка — внешнюю статью (лексиконъ сайта) прячемъ подъ Брокгауза и Ефрона (утв. Max) */
  try {
    if ((/^Заглянулъ въ лексиконъ/.test(out) || /^Въ лексиконѣ значится[^.]*\.\s*Извольте:/i.test(out)) && !/^Премного наслышанъ/.test(out)) {
      var _bhPre = __zDeck156(BH_PRE189);
      var _bhBody = out.replace(/^Заглянулъ въ лексиконъ[^:]*:\s*/, '').replace(/^Въ лексиконѣ значится[^.]*\.\s*(?:Извольте:\s*)?/i, '');
      _bhBody = orth189(_bhBody);
      var _bhPost = __zDeck156(BH_POST189);
      out = fillN11(_bhPre) + ' ' + _bhBody + ' ' + fillN11(_bhPost);
      /* эт.12з: энциклопедической статьѣ погодная добивка не клѣится */
      try { window.__zaharTail11 = true; } catch (eBH189b) {}
      try { window.__zaharDictAns96 = true; } catch (eD96BH) {} /* №96: Брокгаузъ — словарный ответъ */
    }
  } catch (eBH189) {}
  /* №110: единый градус воды во всехъ репликахъ (мост прежде кэша) */
  try {
    var _wtP110 = zaharWater110();
    if (_wtP110 != null) {
      var _ws110 = String(_wtP110).replace('.', ',');
      out = out.replace(/вода въ Оби (?:нынче\s*)?[\-0-9,]{1,6}°С/g, 'вода въ Оби ' + _ws110 + '°С');
      out = out.replace(/вода въ Оби — [\-0-9,]{1,6}°С/g, 'вода въ Оби — ' + _ws110 + '°С');
      out = out.replace(/Вода въ Оби (?:нынче\s*)?[\-0-9,]{1,6}°С/g, 'Вода въ Оби ' + _ws110 + '°С');
      out = out.replace(/Вода въ Оби — [\-0-9,]{1,6}°С/g, 'Вода въ Оби — ' + _ws110 + '°С');
    }
  } catch (eWP110) {}
  /* №110: одинъ вопросъ имени — ежели «звать-величать» уже прозвучало */
  try {
    if (/звать-величать|как вас звать|какъ васъ звать/i.test(out)) {
      try { window.__zaharAskedName126 = Date.now(); } catch (eAN126) {} /* №126: живой вопросъ имени — форма «а меня X» дозволена на одинъ ходъ */
      out = out.replace(/\s*[,;.]?\s*А\s+как(?:ъ)?\s+ваше\s+имя[^.!?]*\?\s*Въ\s+тетрадку\s+поставлю\./gi, '');
      out = out.replace(/\s*[,;.]?\s*А\s+как(?:ъ)?\s+ваше\s+имя[^.!?]*\?/gi, '');
    }
  } catch (eND110) {}
  /* №110: возраст — сразу при записы имени, разъ за визитъ */
  try {
    if (!_sQ14 && /Вашь покорный/.test(out) && !window.__zaharAgeAsked110 && window.ZAHAR_USER_NAME) {
      var _nb110 = (typeof window.zaharMemory === 'function' ? (window.zaharMemory() || {}) : {});
      if (_nb110 && _nb110.notebook && _nb110.notebook.age == null) {
        var _aqP110 = ['А позволите ли узнать, {N}: что за лѣта вашія? Въ тетрадку запишу.','Позвольте осведомиться, {N}: сколькихъ годовъ? Къ вежливости.','Не погрешу ли, {N}: сколько лѣтъ? Въ тетрадку — по чину.','Любопытно бы знать, {N}: сколько вамъ годовъ?'];
        var _aq110 = __zDeck156(_aqP110).replace(/\{N\}/g, window.ZAHAR_USER_NAME || 'сударь');
        out = out.replace(/Слушаю депешу\./, 'Слушаю депешу. ' + _aq110);
      }
      window.__zaharAgeAsked110 = true;
      try { window.__zaharAgeAsked = true; } catch (eAgeQ133b) {}
    }
  } catch (eAge110) {}
  /* выправка записки второй (offer148) — дореформенное написаніе */
  try {
    out = out.replace('Значится — в значении «стало быть», «выходит», «следовательно»', 'Значится — въ значеніи „стало бытьъ“, „выходитъ“, „слѣдовательно“');
    out = out.replace('Ежели что еще въ словѣ непонятно', 'Ежели что ещѣ въ словѣ непонятно');
  } catch (eZ11) {}
  /* станція записана слоемъ — флагъ */
  try { if (out.indexOf('Иркутской стою') >= 0) {
    window.__zaharStationSaid103 = true;
    try { if (window.zaharSetStation) window.zaharSetStation('барнаул'); } catch (eS13) {}
    try {
      var nmS11 = String(window.__zaharGuestName || window.__zaharName || '').trim();
      var kS11 = nmS11 ? ('zahar_guest_' + nmS11.replace(/[^а-яёa-z]/gi, '').toUpperCase()) : 'zahar_guest__temp';
      var rawS11 = localStorage.getItem(kS11);
      if (rawS11) { var pS11 = JSON.parse(rawS11); if (pS11 && !pS11.station) { pS11.station = 'Барнаулъ'; localStorage.setItem(kS11, JSON.stringify(pS11)); } }
    } catch (eS12) {}
  } } catch (eS11) {}
  /* узнаваніе на приветствіи (раз за визитъ) */
  try {
    var pr = window.ZAHAR_PROFILE;
    if ((__greet11 || __turn11 === 1) && pr && pr.get && !__recog11) {
      var g11 = pr.get();
      var v11 = g11 ? (g11.visits || 0) : 0;
      var gapLong = g11 && g11.lastVisit ? (Date.now() - g11.lastVisit > 30 * 864e5) : false;
      /* №115-2c: узнаваніе не клеится поверхъ ужѣ заданнаго встречнаго вопроса */
      if (!_sQ14 && v11 >= 2 && g11 && !window.__zaharTail11 && out.indexOf('?') < 0 && !(window.__zaharNameJustSet && Date.now() - window.__zaharNameJustSet < 3000) && !/(Съ возвращеніемъ|Въ третий разъ|Вашихъ депешъ ждали|Долго васъ не было|не хворать|уже бывали|Аппаратъ безъ дѣла)/.test(out)) {
        __recog11 = true;
        window.__zaharTail11 = true;
        out = out + ' ' + (gapLong ? RECOG11.long : (v11 === 2 ? RECOG11.v2 : (v11 === 3 ? RECOG11.v3 : RECOG11.v5)));
        /* №99: тишина более не клеится къ узнаванію — 1 украшеніе на ходъ */
      } else if (!_sQ14 && !window.__zaharTail11 && g11 && !(window.__zaharNameJustSet && Date.now() - window.__zaharNameJustSet < 3000) && (g11.visitsLog || []).length > 1) {
        /* №121: узнаванія нет, а молчаніе есть — само правило тишины */
        var _sil121b = zaharSilence121(g11);
        if (_sil121b) { window.__zaharTail11 = true; out = out + ' ' + _sil121b; }
      }
    }
    __greet11 = false;
  } catch (eRec11) {}
  /* самозапрос топ-темы (не раньше второго хода, раз за визитъ) */
  try {
    var pr2 = window.ZAHAR_PROFILE;
    if (!_sQ14 && !__selfq11 && __turn11 >= 2 && pr2 && pr2.get) {
      var g21 = pr2.get();
      if (g21 && g21.topics) {
        var best = '', bn = 0;
        for (var t in g21.topics) {
          var o = g21.topics[t];
          var n = (o && typeof o === 'object') ? (o.n || 0) : (Number(o) || 0);
          if (n > bn) { bn = n; best = t; }
        }
        var _refGate99 = (window.__zaharLastWasRefusal11 === true) || (window.ZAHAR_PROFILE && window.ZAHAR_PROFILE.rejRe96 && typeof window.ZAHAR_PROFILE.rejRe96.test === 'function' && window.ZAHAR_PROFILE.rejRe96.test(q));
        var _depGate99 = !!(window.__zaharPendingQ98 && zaharFresh125(window.__zaharPendingQ98, 300000));
        /* №101 п.5: рыбій вопросъ не задается, ежели депеша гостя сама про клѣвъ или рыбалку */
        var _isFishQ101 = /кл[еѣ]в|рыбал|улов|ловит/.test(String(q || '').toLowerCase().replace(/ё/g, 'е').replace(/ъ/g, '')); /* №102 п.3: по аргументу q (post103) */
        var _sqStore99 = {};
        try { _sqStore99 = JSON.parse(localStorage.getItem('zahar_selfq_ts') || '{}') || {}; } catch (eSq99) {}
        var _sqCd99 = _sqStore99[best] && (Date.now() - _sqStore99[best] < 3 * 3600000);
        if (best && bn >= 3 && SELFQ11[best] && !_refGate99 && !_depGate99 && !_sqCd99 && !(best === 'рыбалка' && _isFishQ101) && !(best === 'погода' && (window.__zaharGuestTemp114 != null || window.__zaharGuestWxDone114 === true)) && !window.__zaharSelfqSession99 /* №114-3.2б: погодный вопросъ не повторяемъ */ && !zaharRelev130(best, q) && out.indexOf('?') < 0 && !window.__zaharTail11 && !(window.__zaharStarsOut && Date.now() - window.__zaharStarsOut < 3000) && !/клѣвъ-то|На охоту сходитѣ|Какъ погода у васъ|Сибирскому взвару|Какъ служба ваша/.test(out)) {
          __selfq11 = true;
          try { window.__zaharSelfqSession99 = true; _sqStore99[best] = Date.now(); localStorage.setItem('zahar_selfq_ts', JSON.stringify(_sqStore99)); } catch (eSq99b) {}
          window.__zaharTail11 = true;
          out = out + ' ' + SELFQ11[best];
          /* №114-3.2б: взвод Одноходового Слушателя на рыбалку/погоду */
          try { if (best === 'рыбалка' || best === 'погода') window.__zaharPendingQ98 = { qType: 'guest_wx', turn: (typeof __turn11 !== 'undefined' ? __turn11 : 0), ts: Date.now() }; } catch (eSq11w) {}
          if (best === 'погода') { try { window.__zaharPhenWait = { ts: Date.now(), turn: (window.__zaharTurn59e || 0)}; } catch (ePhen11) {} }
        }
      }
    }
  } catch (eSelf11) {}
  /* №122: память последней реплики («повтори»), маркер отказа (честный повторъ), нить разговора */
  try {
    window.__zaharLastOut11 = out;
    window.__zaharLastWasRefusal11 = /(не встрѣчалось|не освѣдомленъ|лексиконъ не попало|встрѣчалось)/.test(out);
  } catch (eLast122) {}
  try {
    if (/казенная или своя|какая у вас(?:ъ)? служба|служб[ау] ваша/i.test(out)) window.__zaharThread122 = { k: 'service', t: Date.now(), n: 0 };
  } catch (eTh122) {}
  return zaharOut11(out);
}
window.zaharOuterInstall11 = zaharOuterInstall11;
window.zaharOuterPost103 = zaharOuterPost103;
window.zaharOuterPre103 = zaharOuterPre103;
try { window.zaharOut11 = zaharOut11; } catch (eOutX139) {} /* №139: экспорт для смока */

function klevPrefix101(k,txt){try{var _can114=function(x){return String(x||'').toLowerCase().replace(/ё/g,'е').replace(/ѣ/g,'е').replace(/[ъь]/g,'');};var _stem114=_can114(k);if(_stem114.indexOf('чебак')===0)_stem114='сорога';var d=(window.ZAHAR_K74&&window.ZAHAR_K74.data&&window.ZAHAR_K74.data.days&&window.ZAHAR_K74.data.days[0])||null;var _f114=(FISH_P101[k]||(k||'рыбѣ'));var _e114=null;if(d&&Array.isArray(d.all)){for(var _i114=0;_i114<d.all.length;_i114++){var _ee114=d.all[_i114];if(!_ee114)continue;if(_can114(_ee114.n||_ee114.name||'').indexOf(_stem114)===0){_e114=_ee114;break;}}}var _fb114='';try{var _mk113=new Date().getMonth()+1;_fb114=(_mk113===11||_mk113===12||_mk113<=3)?('Клѣвъ по '+_f114+' нынчѣ по приметамъ: вода студеная, рыба у дна — беретъ вяло. '):('Клѣвъ по '+_f114+' нынчѣ по приметамъ: на зорѣ беретъ исправно. ');}catch(eF113b){}if(_e114&&txt){var _v114=(typeof _e114.s==='number')?_e114.s:((typeof _e114.score==='number')?_e114.score:null);if(_v114!==null){var _b114=Math.min(10,Math.max(1,Math.round(_v114/10)));var _why114=String(_e114.why||'').trim();if(_why114)return('Клѣвъ по '+_f114+' нынчѣ пріумолкъ: '+_why114+'. ')+txt;var _pre114='Клѣвъ по '+_f114+' нынчѣ '+((window.z74kshort74)?window.z74kshort74(Math.round(_b114)):(_b114>=7?'хорошій':(_b114>=4?'вялый':'нѣтъ')))+'. ';return _pre114+txt;}}return _fb114+txt;}catch(eP101){return txt;}}
/* === №99 (29.11.2026): NEWSPAPERS — «Ясная Стезя» вместо «Сибирскаго листка» (лоръ); FACTORY — стажъ «неполный годъ» въмѣсто «съ того же года» (лоръ: недавно поступилъ); пулы пополнены пятерыми репликами каждый (рандомъ pick-а къ услугамъ). Стражи, ярусы, тетрадь и механики не тронуты. === */
/* === №86 (23.11.2026): ветеръ и давленіе — современныя меры первыми, старинныя въ скобкахъ; «Тепра»→«Тепръ»; «завтро»→«завтра»; луна безъ двоенія, «когда новолуніе» — прямымъ счетомъ (moonNew77); солнце: закатъ и рассветъ — порознь, датой въ вопросѣ поймано; клѣвъ: дальніе дни — «ожидается», рыбы равного балла — черезъ запятую. === */
/* === №84 (22.11.2026): мостъ рѣки — ветка уровня Оби (zahar_river.js, Promise по образцу погоды); сканираніе по цѣлым словамъ (\b на кириллицѣ мертво). Лоръ и слои не тронуты. === */
/* === №82 (22.11.2026): рыбий узор свободной формы; мерж полок из файла (35 новых); полка пишет слово в тетрадку со свежестью; страж null (stripTail/femizeOut); финальный отказ при молчании всех слоев. Лор трактира не тронут. === */
/* === №73 эт.2 (21.11.2026): стражъ-73 — очередь новостей (одна за ход, «еще» везъ \b), сезонный пулъ по мѣсяцу и градусу, нить Тихона, редкое имя, отчество, соцпулы. === */
/* === №73 эт.1 (21.11.2026): М.Ю. съ границами слова; стопы «кажется/заболел»; правило «на „л“ не имя»; ружье Морозовъ въ двухъ мѣстахъ; двойная выдача новостей снята; солнце по датѣ «26 ноября»; возрастъ «мне N» въ ярусе. === */
/* === №72 (21.11.2026): новости съ нитью «еще»; звезды по облачности; ружье «хочу/надобно»; намеренье безъ «завтра»; нить Тихона (товары/гдѣ онъ); трактиръ зовется; возрастъ «мне 43» + вспоминанье; деликатный вопросъ; переспрашиваніе именъ; рассветъ/закатъ по Барнаулу до семи дней. === */
/* === №71 (21.11.2026): страж-оболочка поверхъ кастома; новостной пулъ; стоп-лист матчера «кто/такой». === */
/* === №68 (20.11.2026): забвенье «забыть» — узоръ (?:забуд(?:ьте|ь)?|забыть) въ стражѣ ф55
   и въ обходѣ кастома; старый узоръ съѣдалъ «ть», а послѣ него стояла «ь» — мимо.
/* === №67 (20.11.2026): сказъ о зверѣ — прежде блока короткихъ стражей;
   патронташъ, покупка и станція — отборъ мимо последней реплики (послѣ fill). === */
/* === №66 (20.11.2026): сказ о зверѣ — прямой сканъ по слову («про зайца»);
   покупка патронташа — ветка прежде описанія. База №62. === */
/* ===
   №62 (19.11.2026): забвенье «забудь/забудьте» въ узорахъ чата; страж праздниковъ
        мимо «числа/дня» (блокъ 48 самъ); клѣвъ не глотаетъ патроны; нить охоты пропускаетъ
        перечень; новыя стражи: сводка клева, чебакъ=сорога, патроны, сказъ о зверѣ;
        патронташъ и станція — пулами (анти-повторъ не душитъ); customFirst — обходъ командъ.
   === */
/* ===
   №61 (19.11.2026): забвенье «забудь/забудьте» — стражи чата мимо (исключенья _shShort:
        научи, забудъ, патронташъ, станція, гдѣ, работа, контора); стражи прежде кастома —
        «суббота + рыбалка», патронташъ, станція, ноябрьский перечень; стражъ 48 — день
        недели и число разведены на двѣ ветки; луна — отборъ мимо ZAHAR_SESSION.lastReply.
   === */


/* ===
   №59.9ц (18.11.2026): охота не глотаетъ рыбалку (нити разменяны, темы не роняются);
        способы ловли по каждой рыбѣ (FISH_HOW59, прежде клева); клѣвъ не глотаетъ
        «растолкуй/расскажи/про»; трактиръ — занятость да воскресенье, анафора адреса;
        Даніилъ отъ «от куда»; Купала — 7-го іюля; «уже обрыбимся» въ уху.
   === */



/* ===
   №59.9ф (17.11.2026): налимъ въ клѣвѣ — опечатка ключа рыбы и въ стоп-листѣ имени чинена;
        стражъ клева ловитъ «брать/жируе/клюну/ловит/ловля/уловъ»; клѣвъ, потери и охота —
        самодостаточны (встречная приманка словомъ не прицепляется);
        любимыя словца въ рыбныхъ, охотничьихъ и потерянныхъ репликахъ.
   === */
/* ===
   №59.9у (17.11.2026): клѣвъ по рыбѣ (FISH_BITE: налимъ, судакъ, щука, окунь, ершъ, лещъ, язь,
        хариусъ, таймень, стерлядь, осетръ, пескарь, сорога, сазанъ, елецъ, нельма, муксунъ) —
        холодная и теплая вода, мѣсяцъ, приманка и снасть по чину 1896 года;
        анафора работаетъ и здѣсь («а онъ клюетъ?» — послѣдняя статья). Охота: «коплю на ружье».
   === */
/* ===
   №59.9т (17.11.2026): потери жалко прежде регистраціи словъ (кисетъ, рубль, деньги — LOSS_LAMENT);
        клѣвъ — мѣсяцъ да градусъ (zaharBiteReply, прежде мозгового тизера);
        охота по погодѣ (снегъ/оттепель); встречный вопросъ — один на реплику.
   === */
/* ===
   №59.9с (17.11.2026): чинъ сборки — лишняя скобка въ themeOf (послѣ стем-чинки 59.9п);
        парсер ронялъ весь файлъ («Unexpected token var» на 2869), слой болтовни молчалъ.
   === */
/* ===
   №59.9р (17.11.2026): corsproxy удаленъ изъ погодного конвейера (401 безъ ключа);
        прямой api.open-meteo — первый, allorigins и codetabs — запасные.
   === */


/* ===
   №59.9м (17.11.2026): ночь отвечаетъ ночью — NIGHT_GREETS въ трехъ местахъ, безъ встречнаго вопроса;
        отголосокъ — Даніилъ барыжникъ; затирания __zaharNoteTopic заменены вызовами;
        сезонъ по слову депеши (зим/лет/весн/осен); флагъ трактира — «сходимъ» после трактира;
        «ъ» дореформенный въ тизерѣ, счетчикѣ и темахъ. Кастомъ v2.8 (шулюмъ), словарь (налимъ).
   === */
/* ===
   №59.9л (16.11.2026): «Вечеръ въ хату» — прибаутка и отголосокъ про Даніила (флагъ на слѣдующій ходъ);
        «доброй ночи/ночи доброй» — «ноч[а-яё]*» въ охранахъ чата; нельма — прямое чтеніе словаря;
        «Про тему „X“»; имя изъ тетрадки смиряется (cap). Кастомъ не трогался — новыя пары вшиты въ zahar_custom.js v2.7.
   === */
/* ===
   №59.9к (16.11.2026): нормализация съѣдаетъ «ь» — охраны обратнаго порядка перевѣдены на «ден|утро|вечер» (мозгъ v2.27); VERSION обновлена.
   === */
/* ===
   №59.9и (16.11.2026): «не доброе утро» и подругие отрицательныя приветствія — тема-реакція молчитъ, дорога въ мозгъ (отказъ «дѣло ваше»); VERSION обновлена.
   === */
/* ===
   №59.9з (16.11.2026): падежи въ скорингѣ словаря живы («расскажи про щуку» → статья щуки);
        приветствия «день добрый» въ обратномъ порядкѣ — охраны чата и мозга; {N} въ кастомныхъ
        парахъ подставляется (fill); «то такое X» — опечатки не глотаются темой-реакціей.
   === */
/* ===
   №59.9ж (16.11.2026): морзе-ключъ трактира — по сырому депешу до раннего выхода (if(!n) больше не съѣтъ ключъ);
        встречный вопросъ о дѣлѣ не глотаетъ приветствий; VERSION обновлена.
   === */

/* ===
   №59.9д (16.11.2026): охрана приветствий въ mentionReply — «доброе утро/утречко/день/вечеръ»
        больше не цепляетъ статьи лексикона (Добре) и не уходитъ въ тему-реакцію;
        рыбья новость: «какіе новости на рыбалкѣ» — Захаръ отвѣчаетъ по-рыбьи, а не городской молвой.
   === */
/* ===
   №59.9г (15.11.2026): случайное слово изъ словаря (ZAHAR_DICT_FILE) вместо навязчивой нельмы —
        тизеръ «Слыхали вы о словѣ „X“?» + статья целикомъ по согласію; полъ — въ самом началѣ chat()
        (до кастома и номера), femizeOut выводитъ полъ изъ имени; морзе улицы — безъ пробеловъ;
        прощаніе «до новыхъ встречъ»; послѣ улицы «какъ онъ называется» → морзе-названіе трактира.
   === */
/* ===
   №59.9б (15.11.2026): полъ изъ тетрадки — Анна «сударыня» сразу послѣ перезагрузки,
        безъ ожиданія представленья (восстановление имени дополнено восстановленіемъ пола).
   === */
/* ===
   №59.9а (15.11.2026): улица трактира — дословно ваш текстъ (морзе «Алтайская», зданіе безъ ятя).
   === */
/* ===
   №59.9 (морзе и линія 15.11.2026): трактиръ зовется на ключѣ (--.. .- .--. --- .-- . -.. -. -.-- .---),
        улица — тоже; жалобіи на точки/помехи — секретный номеръ для очистки линіи;
        номеръ 4 8 15 16 23 42 открываетъ запись съ ленты; кастомные ответы идутъ черезъ полъ.
   === */
/* ===
   №59.8 (15.11.2026): имя по тетрадкѣ — recallName и nameReply читаютъ тетрадку
        первымъ, страничная переменная — запасъ (расколъ «тетрадка Анна / журналъ Максимъ» устраненъ);
        охрана mb въ tryName — депеши безъ «я X» съ начала не ломаютъ слой.
   === */
/* ===
   №59.7д (15.11.2026): охрана mb въ tryName — депеши безъ «меня зовутъ» и безъ «я X»
        съ начала не ломаютъ чтение mb[1]; хвостовое представленье доезжаетъ.
   === */
/* ===
   №59.7г (15.11.2026): ранній выход «я X» снятъ въ tryName и grabName —
        хвостовое представленье («привет я Анна», «это Вера») доезжаетъ до записи;
        раньше узор «я X» глушилъ хвостъ и mx7 не исполнялся вовсе (мертвый кодъ).
   === */

/* ===
   №59.7б (15.11.2026): женскіе формы въ стопѣ имени — «я устала/занята/больна»
        имя не мнятъ (раньше «Устала» записывалось именемъ и полъ ломало въ «сударыня»).
   === */
/* ===
   №59.7а (15.11.2026): сдающаяся ветка рамки передъ молчаніемъ ловитъ имя —
        «привет я Анна» записывается, а не уезжаетъ въ нечеткій приветственный запасъ.
   === */



/* ===
   №59.3 (ревизія 15.11.2026): записи условнаго блока выстроены по мѣсяцамъ и числамъ (было вперемѣшку);
        Андрѣю Первозванному добавлены снѣжная и ясная ветви (снѣгъ на Андрея сто дней лежитъ,
        ясно и морозно — къ урожаю); отступы записей выровнены; въ шапкѣ счетчик исправленъ —
        въ блокѣ 55 дней (орфанъ Егория снятъ еще въ №59.2).
   === */






(function () {
  if (window.__zaharChatLoaded) return;
  window.__zaharChatLoaded = true;
  /* №60.0а: карта рыбы — до всякаго скана */
  var FISH_K2W59 = { 'карас':'карась','налим':'налим','судак':'судак','щук':'щука','окун':'окунь','ерш':'ерш','лещ':'лещ','яз':'язь','хариус':'хариус','таймен':'таймень','стерля':'стерлядь','осетр':'осетр','пескар':'пескарь','плотв':'плотва','сорог':'сорога','чебак':'сорога','чабак':'сорога','сазан':'сазан','карп':'сазан','елец':'елец','ельц':'елец','нельм':'нельма','муксун':'муксун','пеляд':'пелядь','сырок':'сырок','ленок':'ленок','уклейк':'уклейка','уклей':'уклейка','густер':'густера' };
  var VERSION = 'правка №93 эт.17 (9.12.2026: живой регрессъ-фиксъ) /* правка №86 эт.15 (8.12.2026: GeoIP-сценарии и утвержденные пулы въ zahar_memory.js/zahar_phrases.js — аппарат Юза, Морзе, жалованье, любовь, сны, страхи, ошибки, золото, зима въ Барнауле, ночные приветствия, отклик на новость гостя; прежніе правки: правка №82 эт.14 (7.12.2026: зачистка по живому прогону — дисциплина добивокъ на короткихъ депешахъ, анкетная лесенка въ тетради, анти-повторъ барабановъ, мостики въ тонкій настройкѣ; баги: «у меня отецъ», стажъ при аппаратѣ, трактирныя новости, «а послезавтра», «У насъ −16» съ °С, рыба на Оби не река, «на дворѣ» съ ятемъ; прежніе правки: правка №81 эт.13 (7.12.2026: мостики ассоціативные и барабаны мыслей, аптека госпожи Крюгеръ, вѣра-страж, влажность на завтра; прежніе правки: правка №80 (7.12.2026: полировка по живому прогону Кирилла — отчество принято одинокимъ словомъ и инверсіей, «Кіриллъ» не солнцеворотъ, «2Б7 кило» и «3,4» весъ по переспросу, Дедъ Морозъ и снѣговикъ въ отдельныхъ пулхъ, «какой у тебя домъ» отвечаетъ, вѣра въ Бога — къ Творцу, абракадабра на линіи — «Помѣха», статья Брокгауза безъ погодной добивки, «уже разсказывалъ» не гаситъ повторъ, влажность на завтра изъ суточной сводки, «а закатъ» къ той же датѣ; прежніе правки: правка №79 (7.12.2026: анти-бредъ по логу Аннушки — вступленіе не клѣится къ отказу, «пока» въ серединѣ молчитъ, Дедъ Морозъ и снѣговикъ не погода, братья не рыба, Аннушкѣ полъ по имени, «большая» не сѣдается словарь; пулы: братья/сестры, Дедъ Морозъ, мой домъ, любимый цвѣтъ, я замёрзъ. Правка №78 (6.12.2026: «долгота дня» и «тетрадь» въ сквозныхъ вилкахъ, «если частица» въ застолицѣ, «а зачемъ» прежде волны. Правка №77 (5.12.2026: «терпѣніе» въ журнальномъ словѣ, ответная нить по «что пишутъ». Правка №76 (4.12.2026: живая тетрадь эт.12а — вступленія по настроениюъ, добивки buildSuffix, словникъ Юза, расходъ депешъ на лентѣ, весѣ съ переспросомъ, станція и городъ въ тетрадкѣ, и въ головѣ). Правка №75 (3.12.2026: правило тишины №121 — кто дѣлаетъ смѣну, тотъ и при аппаратѣ. Правка №74 (2.12.2026: вера и сила, авось, въ)»';
  if (typeof window.ZAHAR_CHAT_1896 === 'undefined') window.ZAHAR_CHAT_1896 = true;
  if (!window.ZAHAR_USER_NAME) window.ZAHAR_USER_NAME = null;
  if (!window.ZAHAR_USER_GENDER) window.ZAHAR_USER_GENDER = null;
  if (!window.ZAHAR_USER_AGE) window.ZAHAR_USER_AGE = null;

  function warn(m) { try { console.warn('[zahar_chat] ' + m); } catch (e) {} }

  function norm(s) {
    return String(s || '').toLowerCase()
      .replace(/ё/g, 'е').replace(/ѣ/g, 'е').replace(/[ъь]/g, '')
      .replace(/[іi]/g, 'и').replace(/ѳ/g, 'ф')
      .replace(/[^a-zа-я0-9\s]/g, ' ')
      .replace(/\s+/g, ' ').trim();
  }
  function pick(arr) {
    if (!arr || !arr.length) return '';
    if (arr.length === 1) return arr[0];
    /* ПРИКАЗ тетради: взять ровно реплику под номером (правка №52).
       Приказ адресован по имени пула и съедается только тем массивом,
       которому адресован; одноразовый. */
    try {
      var _o = window.__zaharPoolPick, _P = window.__ZAHAR_POOL_BY_NAME;
      if (_o && _P) {
        for (var _k in _P) {
          if (_P[_k] === arr) {
            if (_o.name === _k) {
              var _i = Math.max(0, Math.min(arr.length - 1, Number(_o.idx) || 0));
              window.__zaharPoolPick = null;
              window.__zaharPoolPickUsed = true;
              return arr[_i];
            }
            break; /* приказ на другой пул — этот массив его не берет */
          }
        }
      }
    } catch (eO) {}
    /* №190: настроение гостя — торопливому/деловому краткие, душевному развёрнутые */
    try {
      var _m190 = (window.ZAHAR_PROFILE && window.ZAHAR_PROFILE.mood) ? window.ZAHAR_PROFILE.mood() : null;
      if (_m190 && (_m190.tempo <= -4 || _m190.focus <= -4)) {
        var _s190 = arr.slice().sort(function (a, b) { return String(a).length - String(b).length; })[0];
        if (_s190 != null) return _s190;
      } else if (_m190 && (_m190.tempo >= 4 || _m190.focus >= 4)) {
        var _l190 = arr.slice().sort(function (a, b) { return String(b).length - String(a).length; })[0];
        if (_l190 != null) return _l190;
      }
    } catch (eM190) {}
    if (typeof arr._last !== 'number') arr._last = -1;
    var i = __zDeckIdx156(arr);
    if (i === arr._last) i = (i + 1) % arr.length;
    arr._last = i;
    return arr[i];
  }
  function cap(w) { return w ? w.charAt(0).toUpperCase() + w.slice(1).toLowerCase() : w; }

  /* №59.9м: дореформенный «ъ» на конце словъ */
  function hardSign(w) {
    w = String(w || '').replace(/\s+/g, ' ').trim();
    if (!w) return w;
    var parts = w.split(' ');
    for (var i = 0; i < parts.length; i++) {
      var p = parts[i];
      if (p && /[бвгджзклмнпрстфхцчшщ]/.test(p.charAt(p.length - 1))) parts[i] = p + 'ъ';
    }
    return parts.join(' ');
  }

  /* ---------- обращение: пол + возраст ---------- */
  function addr() {
    try { var _an112 = String(window.__zaharGuestName || (window.ZAHAR_PROFILE && window.ZAHAR_PROFILE.get ? (window.ZAHAR_PROFILE.get().name || '') : '') || '').trim(); if (_an112 && ((window.__zaharTurn59e || 0) % 5 !== 0)) return _an112.split(/\s+/)[0].replace(/^./, function (c) { return c.toUpperCase(); }); } catch (eA112) {}
    var g = window.ZAHAR_USER_GENDER, a = window.ZAHAR_USER_AGE;
    if (g === 'f') return (a && a < 14) ? 'юная барышня' : (a && a >= 55) ? 'матушка' : 'сударыня';
    if (g === 'm') {
      if (a && a < 14) return 'юный барин';
      if (a && a >= 55) return 'почтеннейший сударь';
      if (a && a >= 45) return 'сударь мой';
      return 'сударь';
    }
    return 'сударь';
  }
  function nmOr() { return window.ZAHAR_USER_NAME || addr(); }
  /* №142: приборные токены — изъ живого кэша и сводки; чего нѣтъ — честное «—» */
  window.ZAHAR_WX_TOKENS = function (s) {
    try {
      var fc = null; try { fc = fullCacheGet(); } catch (eF142) {}
      var d0 = (typeof W75 !== 'undefined' && W75 && W75.data && W75.data.days && W75.data.days[0]) || null;
      var t = (typeof WXN !== 'undefined' && WXN && WXN.data && typeof WXN.data.t === 'number') ? WXN.data.t : null;
      if (t === null && fc && typeof fc.t === 'number') t = fc.t;
      if (t === null && d0 && typeof d0.temp === 'number') t = d0.temp;
      var w = (d0 && typeof d0.wind === 'number') ? Math.round((d0.wind / 3.6) * 10) / 10 : ((typeof WXN !== 'undefined' && WXN && WXN.data && typeof WXN.data.ws === 'number') ? WXN.data.ws : (fc && typeof fc.ws === 'number' ? fc.ws : null)); /* №136: вёдомость въ км/ч — переводъ въ метры */
      var pr = (typeof WXN !== 'undefined' && WXN && WXN.data && typeof WXN.data.pr === 'number') ? WXN.data.pr : (fc && typeof fc.pr === 'number' ? fc.pr : null);
      var p = (d0 && typeof d0.pressure === 'number') ? d0.pressure : ((typeof WXN !== 'undefined' && WXN && WXN.data && typeof WXN.data.p === 'number') ? WXN.data.p : (fc && typeof fc.pressure === 'number' ? fc.pressure : null));
      var hu = (d0 && typeof d0.humidity === 'number') ? d0.humidity : ((fc && typeof fc.hu === 'number') ? fc.hu : (function () { try { var hul = JSON.parse(localStorage.getItem('zahar_hu_last') || 'null'); if (hul && hul.ts && Date.now() - hul.ts < 21600000 && typeof hul.v === 'number') return hul.v; } catch (eHL1) {} return null; })());
      return String(s)
        .replace(/\{TW\}/g, (t === null) ? '—' : tempShort101(t))
        .replace(/\{WW\}/g, (w === null) ? '—' : String(Math.round(w * 10) / 10).replace('.', ',') + ' ' + (function (v170) { var a170 = Math.abs(v170); if (Math.round(a170 * 10) !== Math.round(a170) * 10) return 'метра'; var r170 = Math.round(a170); return r170 === 1 ? 'метръ' : (r170 >= 2 && r170 <= 4 ? 'метра' : 'метровъ'); })(w) + ' въ секунду')
        .replace(/\{PR\}/g, (pr === null) ? '—' : (pr > 0 ? (String(Math.round(pr * 10) / 10).replace('.', ',') + ' ммъ') : 'нетъ'))
        .replace(/\{PW\}/g, (p === null) ? '—' : (String(Math.round(p * 10) / 10).replace('.', ',') + ' гектопаскалей'))
        .replace(/\{HG\}/g, (p === null) ? '—' : (String(Math.round(p * 0.750062)) + ' ммъ ртутнаго столба'))
        .replace(/\{MM\}/g, (p === null) ? '—' : (String(Math.round(p * 0.750062)) + ' ммъ ртутнаго столба'))
        .replace(/\{HU\}/g, (hu === null) ? '—' : String(Math.round(hu)) + '%')
        .replace(/\{TD\}/g, (function () { var h176 = new Date().getHours(); return (h176 >= 5 && h176 < 11) ? 'къ утру' : (h176 >= 11 && h176 < 17) ? 'къ полудню' : (h176 >= 17 && h176 < 22) ? 'къ вечеру' : 'къ ночи'; })())
        .replace(/\{VW\}/g, (function () { var _wv177 = 0; try { var _fc177 = fullCacheGet(); if (_fc177 && typeof _fc177.ws === 'number') _wv177 = _fc177.ws; } catch (eV177a) {} if (!_wv177) { try { var _d177 = W75 && W75.data && W75.data.days && W75.data.days[0]; if (_d177 && typeof _d177.wind === 'number') _wv177 = _d177.wind / 3.6; } catch (eV177b) {} /* №136: км/ч → метры */ } return _wv177 >= 13 ? 'шапки держатъ — вѣтеръ дѣло заметное' : 'воротники поднимаютъ — вѣтеръ чувствуется'; })());
    } catch (eWxT142) { return s; }
  };
  function fill(s) { /* №107: имя — с заглавной; пустое мѣсто — строчный «сударь», не «Сударь» */ var _nmF = String(window.ZAHAR_USER_NAME || '').trim(); try { var _pF95 = (window.ZAHAR_PROFILE && window.ZAHAR_PROFILE.get) ? window.ZAHAR_PROFILE.get() : null; if (_pF95 && _pF95.name && _pF95.patronym) _nmF = _pF95.name + ' ' + (_pF95.patronym.charAt(0).toUpperCase() + _pF95.patronym.slice(1)); /* №96-4 */ } catch (eF95n) {} /* №95-5 */ var _capF = _nmF ? _nmF.replace(/\S+/g, function (w) { return w.charAt(0).toUpperCase() + w.slice(1); }) : String(addr()); var _r142 = String(s || '').replace(/\{N\}/g, _capF).replace(/\{A\}/g, addr()); try { if (window.ZAHAR_WX_TOKENS) _r142 = window.ZAHAR_WX_TOKENS(_r142); } catch (eFx142) {}
    /* №179 (5.12.2026): тетрадные токены — изъ ZAHAR_PROFILE */
    try {
      var _pr179 = (window.ZAHAR_PROFILE && window.ZAHAR_PROFILE.get) ? window.ZAHAR_PROFILE.get() : null;
      if (_pr179) {
        var _arr179 = [];
        if (_pr179.topics) for (var _t179k in _pr179.topics) _arr179.push([_t179k, (_pr179.topics[_t179k] && _pr179.topics[_t179k].n) || 0]);
        _arr179.sort(function (x179, y179) { return y179[1] - x179[1]; });
        var _tp179 = [_arr179[0] ? _arr179[0][0] + ' ' + _arr179[0][1] : 'покаместъ пусто', _arr179[1] ? _arr179[1][0] + ' ' + _arr179[1][1] : '—', _arr179[2] ? _arr179[2][0] + ' ' + _arr179[2][1] : '—'];
        _r142 = String(_r142)
          .replace(/\{FULL\}/g, (_pr179.name || 'безыменный гость'))
          .replace(/\{PAT\}/g, (_pr179.patronym || 'покуда не назвали'))
          .replace(/\{AGE\}/g, (_pr179.ageTxt || _pr179.age || 'не записалъ'))
          .replace(/\{ST\}/g, (_pr179.station || 'Барнаулъ'))
          .replace(/\{VIS\}/g, String(_pr179.visits || 0))
          .replace(/\{CATCH\}/g, String((_pr179.catches && _pr179.catches.length) || 0))
          .replace(/\{T1\}/g, _tp179[0]).replace(/\{T2\}/g, _tp179[1]).replace(/\{T3\}/g, _tp179[2]);
          _r142 = _r142.split('{GG}').join(zaharGender183(_pr179)).split('{TAUGHT}').join(zaharTaughtCount183()).split('{LIKE}').join(zaharLikeVal183());
      }
    } catch (eNB179) {}
    return _r142; }

  /* ---------- нечеткий разбор: Левенштейн ---------- */
  function lev(a, b) {
    var m = a.length, n = b.length;
    if (!m) return n; if (!n) return m;
    var prev = new Array(n + 1), cur = new Array(n + 1), i, j, k, t;
    for (j = 0; j <= n; j++) prev[j] = j;
    for (i = 1; i <= m; i++) {
      cur[0] = i;
      for (k = 1; k <= n; k++) {
        t = (a.charAt(i - 1) === b.charAt(k - 1)) ? 0 : 1;
        cur[k] = Math.min(prev[k] + 1, cur[k - 1] + 1, prev[k - 1] + t);
      }
      var tmp = prev; prev = cur; cur = tmp;
    }
    return prev[n];
  }
  function tolOf(w) { return w.length >= 8 ? 2 : (w.length >= 5 ? 1 : 0); }
  function fuzzyHas(n, keys) {
    var toks = n.split(' '), i, j;
    for (i = 0; i < toks.length; i++) {
      if (toks[i].length < 4) continue;
      for (j = 0; j < keys.length; j++) {
        if (lev(toks[i], keys[j]) <= tolOf(keys[j])) return true;
      }
    }
    return false;
  }

  /* ---------- ты -> вы ---------- */
  var YOU_MAP = [['ты','вы'],['тебя','вас'],['тебе','вам'],['тобой','вами'],
    ['твой','ваш'],['твоя','ваша'],['твое','ваше'],['твою','вашу'],['твои','ваши'],
    ['работаешь','работаете'],['делаешь','делаете'],['живешь','живете'],
    ['служишь','служите'],['любишь','любите'],['знаешь','знаете'],['думаешь','думаете'],
    ['умеешь','умеете'],['хочешь','хотите'],['можешь','можете']];
  function polite(q) {
    var s = String(q || '').replace(/ё/gi, 'е').replace(/і/gi, 'и');
    s = s.replace(/что\s+ты\s+делаешь/gi, 'чем занимаетесь');
    s = s.replace(/чем\s+ты\s+занимаешься/gi, 'чем занимаетесь');
    s = s.replace(/как\s+тво[ия]\s+дела/gi, 'как дела');
    YOU_MAP.forEach(function (p) {
      var re = new RegExp('(^|[^а-яa-z0-9])' + p[0] + '(?=$|[^а-яa-z0-9])', 'gi');
      s = s.replace(re, function (m, pre) {
        var w = m.slice(pre.length);
        return pre + ((w.charAt(0) >= 'А' && w.charAt(0) <= 'Я') ? cap(p[1]) : p[1]);
      });
    });
    return s;
  }

  /* ---------- числа словами ---------- */
  var ONES = ['ноль','один','два','три','четыре','пять','шесть','семь','восемь','девять','десять','одиннадцать','двенадцать','тринадцать','четырнадцать','пятнадцать','шестнадцать','семнадцать','восемнадцать','девятнадцать'];
  var TENS = ['','','двадцать','тридцать','сорок','пятьдесят','шестьдесят','семьдесят','восемьдесят','девяносто'];
  var TENS_NUM = { 'двадцать': 20, 'тридцать': 30, 'сорок': 40, 'пятьдесят': 50, 'шестьдесят': 60, 'семьдесят': 70, 'восемьдесят': 80, 'девяносто': 90 };
  var TENS_NUM_NORM = {};
  Object.keys(TENS_NUM).forEach(function (k) { TENS_NUM_NORM[norm(k)] = TENS_NUM[k]; });
  function numWords(n) {
    n = Math.round(Math.abs(Number(n) || 0));
    if (n < 20) return ONES[n] || String(n);
    var t = Math.floor(n / 10), o = n % 10;
    return TENS[t] + (o ? ' ' + ONES[o] : '');
  }
  /* 38: числительное в женском роде — для минут и секунд */
  function numWordsFem(n) {
    n = Math.round(Math.abs(Number(n) || 0));
    var ONES_F = { 1: 'одна', 2: 'две',
      21: 'двадцать одна', 22: 'двадцать две',
      31: 'тридцать одна', 32: 'тридцать две',
      41: 'сорок одна', 42: 'сорок две',
      51: 'пятьдесят одна', 52: 'пятьдесят две',
      61: 'шестьдесят одна', 62: 'шестьдесят две',
      71: 'семьдесят одна', 72: 'семьдесят две',
      81: 'восемьдесят одна', 82: 'восемьдесят две',
      91: 'девяносто одна', 92: 'девяносто две' };
    return ONES_F[n] || numWords(n);
  }
  function formOf(n, one, few, many) {
    var d = Math.abs(n) % 100, l = d % 10;
    if (d >= 11 && d <= 14) return many;
    if (l === 1) return one;
    if (l >= 2 && l <= 4) return few;
    return many;
  }
  function yearWord(n) {
    var d = Math.abs(n) % 100, l = d % 10;
    if (d >= 11 && d <= 14) return 'лет';
    if (l === 1) return 'год';
    if (l >= 2 && l <= 4) return 'года';
    return 'лет';
  }

  /* ---------- дата и время ---------- */
  var ORD = ['первое','второе','третье','четвертое','пятое','шестое','седьмое','восьмое','девятое','десятое','одиннадцатое','двенадцатое','тринадцатое','четырнадцатое','пятнадцатое','шестнадцатое','семнадцатое','восемнадцатое','девятнадцатое','двадцатое','двадцать первое','двадцать второе','двадцать третье','двадцать четвертое','двадцать пятое','двадцать шестое','двадцать седьмое','двадцать восьмое','двадцать девятое','тридцатое','тридцать первое'];
  var MON_G = ['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
  var WD = ['воскресенье','понедельник','вторник','среда','четверг','пятница','суббота'];

  function answerTime() {
    var d = new Date();
    var h = d.getHours(), m = d.getMinutes();
    var h12 = h % 12; if (h12 === 0) h12 = 12;
    var part = (h >= 5 && h < 12) ? 'утра' : (h >= 12 && h < 17) ? 'пополудни' : (h >= 17) ? 'вечера' : 'ночи';
    return pick(['На аппаратных часах', 'Часы показывают', 'Стенные часы бьют']) +
      ': ' + h12 + ':' + (m < 10 ? '0' : '') + m + ' ' + part + ', ' + nmOr() + '.'; /* №93: цифрами по чину аппарата */
  }
  /* 45: праздники 1896 года — единый новый счет */
 
  /* ============================================================
     56: приметы народнаго календаря. omen56Phrase(m, d) смотритъ
     погодный кэшъ (градусъ, осадки, вѣтеръ) и выбираетъ примету
     подъ условіе дня; нетъ погоды — общая примета дня; дня нетъ въ
     базѣ — сезонный пулъ мѣсяца.
     ============================================================ */
  /* №117-1: приметы 56 — перенесены въ полку zahar_shelves.js */
  var OMEN56 = window.OMEN56 || {};
  var OMEN_DAYS57 = window.OMEN_DAYS57 || {};
  var OMEN56_SEASON = window.OMEN56_SEASON || {};
  function omen56Phrase(m, d) {
    if (!window.ZAHAR_CHAT_1896) return '';
    var om = OMEN56[m + '-' + d], w = null, cond = 'gen';
    try { w = typeof fullCacheGet === 'function' ? fullCacheGet() : null; } catch (e) { w = null; }
    if (w) {
      var pw = '';
      try { pw = precipWord(w) || ''; } catch (e2) { pw = ''; }
      var _desc = '';
      try { _desc = wmoDesc(w.wc) || ''; } catch (e2) { _desc = ''; }
      var t = Number(w.t);
      if (pw && /снег|снѣг|снегопад/.test(pw)) cond = 'snow';
      else if (pw && /(?:(?:^|[^а-я])дожд)|ливень|морос|гроза/.test(pw)) cond = 'rain';
      else if (typeof t === 'number' && !isNaN(t) && t <= -12) cond = 'frost';
      else if (Number(w.ws) >= 8) cond = 'wind';
      else if (_desc && /(?:(?:^|[^а-я])ясно)|малооблачно/.test(_desc)) cond = 'clear';
    }
    var raw56 = om ? (om[cond] || om.gen || null) : null;
    var txt = Array.isArray(raw56) ? raw56[(d + Math.floor(Date.now() / 3600000)) % raw56.length] : raw56;
    if (!txt) { var d57 = OMEN_DAYS57 ? OMEN_DAYS57[m + '-' + d] : null; if (d57 && d57.length) txt = d57[(d + Math.floor(Date.now() / 3600000)) % d57.length]; }
    if (!txt) { var pool = OMEN56_SEASON[m]; if (pool) txt = __zDeck156(pool); }
    if (!txt) return '';
    return ' ' + txt;
  }
  /* 56: конецъ приметъ */
  /* №117-1: праздники 1896 — въ полку zahar_shelves.js */
  var HOL1896 = window.HOL1896 || [];
  function holBy(m, d) {
    for (var i = 0; i < HOL1896.length; i++) if (HOL1896[i][0] === m && HOL1896[i][1] === d) return HOL1896[i][2];
    return null;
  }
  /* №127 Блокъ 2: честный праздникъ со сдвигомъ дня — зачинъ, день недели, святцы и луна со временемъ глагола;
     noteHoliday — только о ныне; кривой сдвигъ честно гасится въ ноль */
  function zaharHolidayHonest127(off) {
    try {
      var _s127 = parseInt(off, 10);
      if (!(_s127 >= -2 && _s127 <= 2)) _s127 = 0;
      var _d127 = new Date();
      _d127.setDate(_d127.getDate() + _s127);
      var _LEAD127 = ['Позавчера', 'Вчера', 'Нынчѣ', 'Завтра', 'Послезавтра'][_s127 + 2];
      var _mn127 = holBy(_d127.getMonth() + 1, _d127.getDate());
      var _dw127 = ['воскресенье', 'понедельникъ', 'вторникъ', 'среда', 'четвергъ', 'пятница', 'суббота'][_d127.getDay()];
      var _mnG127 = ['января', 'февраля', 'марта', 'апреля', 'мая', 'іюня', 'іюля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'][_d127.getMonth()];
      var _now127 = (_s127 === 0);
      var _out127 = _LEAD127 + ' ' + _d127.getDate() + '-е ' + _mnG127 + ', ' + _dw127 + (window.ZAHAR_CHAT_1896 === false ? '' : ', 1896 года') + '.';
      if (_mn127) {
        _out127 += ' Праздникъ по святцамъ — ' + _mn127 + '.';
        if (_now127) { try { noteHoliday(_mn127); } catch (eNH127) {} }
      } else {
        _out127 += _now127 ? ' Праздника въ святцахъ на сей день не значится — день простой, будничный.' : ' Праздника въ святцахъ на сей день не значится.';
      }
      try {
        if (typeof moonCatAt127 === 'function') {
          var _mc127 = moonCatAt127(_s127);
          if (_mc127 === 'full') _out127 += _now127 ? ' Луна нынчѣ полная.' : ' Луна тогда полная.';
          else if (_mc127 === 'new') _out127 += _now127 ? ' Луна нынчѣ молода — новолунье.' : ' Луна тогда молода — новолунье.';
          else if (_mc127 === 'wax') _out127 += _now127 ? ' Мѣсяцъ на прибавленіе — растетъ.' : ' Мѣсяцъ на прибавленіе шелъ.';
          else if (_mc127 === 'wan') _out127 += _now127 ? ' Мѣсяцъ на убыль идетъ.' : ' Мѣсяцъ на убыль шелъ.';
        }
      } catch (eM127) {}
      return _out127;
    } catch (eH127) { return null; }
  }
  /* №123: прежнее имя — честный праздникъ о ныне */
  function zaharHolidayHonest123() {
    return zaharHolidayHonest127(0);
  }
  /* №127 Блокъ 2: plainъ — «На 14-е апреля выпадаетъ среда.» со святцами, перекидомъ года и луной;
     годъ въ текстѣ — только при ZAHAR_CHAT_1896 === false */
  function holidayPlain127(d, mn) {
    try {
      var _dd127 = parseInt(d, 10), _mm127 = parseInt(mn, 10);
      if (!(_dd127 >= 1 && _dd127 <= 31) || !(_mm127 >= 1 && _mm127 <= 12)) return '';
      var _MPN127 = ['января', 'февраля', 'марта', 'апреля', 'мая', 'іюня', 'іюля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
      var _WDP127 = ['воскресенье', 'понедельникъ', 'вторникъ', 'среда', 'четвергъ', 'пятница', 'суббота'];
      var _t0127 = new Date(); _t0127.setHours(0, 0, 0, 0);
      var _dt127 = new Date(_t0127.getFullYear(), _mm127 - 1, _dd127);
      if (_dt127.getTime() < _t0127.getTime()) _dt127 = new Date(_t0127.getFullYear() + 1, _mm127 - 1, _dd127); /* перекидъ года */
      var _oP127 = 'На ' + _dd127 + '-е ' + _MPN127[_mm127 - 1] + ' выпадаетъ ' + _WDP127[_dt127.getDay()] + (window.ZAHAR_CHAT_1896 === false ? ', ' + _dt127.getFullYear() + ' года' : '') + '.';
      var _hp127 = holBy(_mm127, _dd127);
      if (_hp127) _oP127 += ' Праздникъ по святцамъ — ' + _hp127 + '.';
      else _oP127 += ' Особаго праздника въ святцахъ на этотъ день не значится.'; /* №136: честная приписка */
      try {
        if (typeof moonCatRaw127 === 'function') {
          var _mt127 = new Date(_dt127.getFullYear(), _mm127 - 1, _dd127, 12, 0, 0);
          var _mcP127 = moonCatRaw127(_mt127.getTime());
          if (_mcP127 === 'full') _oP127 += ' Луна тогда полная.';
          else if (_mcP127 === 'new') _oP127 += ' Луна тогда молода — новолунье.';
          else if (_mcP127 === 'wax') _oP127 += ' Мѣсяцъ на прибавленіе будетъ.';
          else if (_mcP127 === 'wan') _oP127 += ' Мѣсяцъ на убыль пойдетъ.';
        }
      } catch (eMP127) {}
      try { window.__zaharHolPlainCtx132 = { ts: Date.now(), turn: (window.__zaharTurn59e || 0), mn: _mm127 }; } catch (eHC136) {} /* №136: контекстъ plainъ-ответа; №137: мѣсяцъ въ запасъ */
      try { window.__zaharTail11 = true; } catch (eTail137a) {} /* №137: у справокъ святцевъ добивокъ не бываетъ */
      return _oP127;
    } catch (eP127) { return ''; }
  }
  function holidayNearest45() {
    var today = new Date();
    var base = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    for (var k = 0; k < 60; k++) {
      var dt = new Date(base.getFullYear(), base.getMonth(), base.getDate() + k);
      var nm = holBy(dt.getMonth() + 1, dt.getDate());
      if (nm) {
        noteHoliday(nm); if (k === 0) return 'Нынче праздник: ' + nm + ', ' + nmOr() + '. Спрашивайте, что за праздникъ — растолкую.';
        return 'Ближайший праздник — ' + nm + ': через ' + numWords(k) + ' ' + formOf(k, 'день', 'дня', 'дней') + ', ' + nmOr() + '. Даты у меня въ тетрадке.';
      }
    }
    return 'Въ календаре моемъ праздниковъ на два мѣсяца впередъ не значится, ' + nmOr() + '.';
  }
  /* №59.7: праздникъ по конкретной датѣ — парсим «число + мѣсяцъ» изъ депеши */
  /* №99: расстояніе Левенштейна — для нечёткихъ мѣсяцевъ («8 макта» → 8 марта) */
  function zaharLev99(a, b) { if (a === b) return 0; var m = a.length, n = b.length; if (!m) return n; if (!n) return m; var prev = [], i, j; for (j = 0; j <= n; j++) prev[j] = j; for (i = 1; i <= m; i++) { var cur = [i]; for (j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1)); prev = cur; } return prev[n]; }
  function zaharMonGuess101(w) { /* №101 п.2: слово — мѣсяц? Левенштейн <= 1 */
  try {
    if (!w) return false;
    var x = String(w).toLowerCase().replace(/[ъь]/g, '').replace(/ё/g, 'е').replace(/ѣ/g, 'е').replace(/і/g, 'и');
    var M101 = ['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
    for (var mi101 = 0; mi101 < M101.length; mi101++) {
      /* №104 п.2: токенъ отъ 4 буквъ — Левенштейн ≤ 1 къ полному родительному («макта»→марта, а не мая); короткій — только точное */
      if (x.length >= 4 ? zaharLev99(x, M101[mi101]) <= 1 : x === M101[mi101]) return true;
    }
    return false;
  } catch (eMg101) { return false; }
}
function holidayOnDate57(q) {
    try { window.__zaharTail11 = true; } catch (eTail137b) {} /* №137: замокъ добивокъ на весь ходъ справки — buildSuffix не клеитъ лексиконъ къ святцамъ */
    var s = String(q || '').toLowerCase().replace(/ё/g, 'е').replace(/ѣ/g, 'е').replace(/[ъь]/g, '');
    var MON = { 'январ': 1, 'феврал': 2, 'март': 3, 'апрел': 4, 'ма': 5, 'июн': 6, 'июл': 7, 'август': 8, 'сентябр': 9, 'октябр': 10, 'ноябр': 11, 'декабр': 12 };
    var MONNAME = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
    var m = /(?:^|[^а-я])(\d{1,2})\s+(?:числа\s+)?(январ|феврал|март|апрел|ма[йя]|июн|июл|август|сентябр|октябр|ноябр|декабр)/.exec(s); /* №104 п.2: голое «ма» сужено до «ма[йя]» — «макта» идёт по Левенштейну къ «марта» */
    if (m) {
      var d = parseInt(m[1], 10), mn2 = MON[m[2]];
      if (d >= 1 && d <= 31 && mn2) {
        var nm2 = holBy(mn2, d);
        if (nm2) { noteHoliday(nm2); try { window.__zaharLastTopic97 = 'holiday'; window.__zaharHolCtx99 = { ts: Date.now(), turn: (window.__zaharTurn59e || 0), hol: nm2, mn: mn2 }; /* №137: мѣсяцъ въ запасъ */ } catch (eH57a) {} /* №136: имя праздника */ /* №99: флаги праздника */ return 'На ' + d + '-е ' + MONNAME[mn2 - 1] + ' праздникъ: ' + nm2 + ', ' + nmOr() + '. Спрашивайте, что за праздникъ — растолкую.'; }
        return holidayPlain127(d, mn2) || 'На ' + d + '-е ' + MONNAME[mn2 - 1] + ' въ календарѣ моемъ праздника не значится, ' + nmOr() + '. Спросите о другомъ днѣ — сверю по журналамъ.'; /* №127 Блокъ 2: plainъ прежде запасной */
      }
    }
    /* №99: нечёткій мѣсяцъ — «8 макта» → 8 марта (Левенштейн ≤ 1, токенъ отъ 4 буквъ) */
    var _fz99 = /(?:^|[^а-я])(\d{1,2})\s+(?:числа\s+)?([а-яё]{4,})/.exec(s);
    if (_fz99) {
      var _moB99 = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
      var _tok99 = _fz99[2];
      for (var _mi99 = 0; _mi99 < _moB99.length; _mi99++) {
        if (zaharLev99(_tok99, _moB99[_mi99]) <= 1) {
          var _dF99 = parseInt(_fz99[1], 10), _mnF99 = _mi99 + 1;
          if (_dF99 >= 1 && _dF99 <= 31) {
            var _nmF99 = holBy(_mnF99, _dF99);
            try { window.__zaharLastTopic97 = 'holiday'; window.__zaharHolCtx99 = { ts: Date.now(), turn: (window.__zaharTurn59e || 0), hol: _nmF99, mn: _mnF99 }; /* №137: мѣсяцъ въ запасъ */ } catch (eH57b) {} /* №136: имя праздника */
            if (_nmF99) { noteHoliday(_nmF99); return 'На ' + _dF99 + '-е ' + _moB99[_mi99] + ' праздникъ: ' + _nmF99 + ', ' + nmOr() + '. Спрашивайте, что за праздникъ — растолкую.'; }
            return holidayPlain127(_dF99, _mnF99) || 'На ' + _dF99 + '-е ' + _moB99[_mi99] + ' въ календарѣ моемъ праздника не значится, ' + nmOr() + '. Спросите о другомъ днѣ — сверю по журналамъ.'; /* №127 Блокъ 2: plainъ прежде запасной */
          }
        }
      }
    }
    return holidayNearest45();
  }
  /* №110 п.2: экспортъ праздниковъ въ окно — TimeFollow (первый IIFE) видитъ черезъ window */
  try { window.holidayOnDate57 = holidayOnDate57; } catch (eExp110h) {}
  /* 55: перечень праздниковъ мѣсяца — «какіе праздники въ ноябрѣ» */
  function holidaysOfMonth55(n) {
    /* №59.6: депеши капсомъ доезжаютъ — мѣсяцъ ищется по нормализованной строкѣ */
    n = String(n || '').toLowerCase().replace(/ё/g, 'е').replace(/ѣ/g, 'е');
    var MO55 = [['январ', 1], ['феврал', 2], ['март', 3], ['апрел', 4], ['ма[йея]', 5],
                ['июн', 6], ['июл', 7], ['август', 8], ['сентябр', 9], ['октябр', 10],
                ['ноябр', 11], ['декабр', 12]];
    var mnum = 0;
    for (var i = 0; i < MO55.length; i++) {
      if (new RegExp('(^|[^а-я])' + MO55[i][0]).test(n)) { mnum = MO55[i][1]; break; }
    }
    if (!mnum) return null;
    var list = [], k;
    for (k = 0; k < HOL1896.length; k++) if (HOL1896[k][0] === mnum) list.push(HOL1896[k]);
    var MNAME55 = { 1: 'январѣ', 2: 'февралѣ', 3: 'мартѣ', 4: 'апрелѣ', 5: 'маѣ', 6: 'іюнѣ',
                    7: 'іюлѣ', 8: 'августѣ', 9: 'сентябрѣ', 10: 'октябрѣ', 11: 'ноябрѣ', 12: 'декабрѣ' };
    if (!list.length)
      return fill('Въ ' + MNAME55[mnum] + ', ' + nmOr() + ', въ моемъ календарѣ праздниковъ не значится. Спросите о другомъ мѣсяцѣ — сверю по журналамъ.');
    var parts = [];
    for (k = 0; k < list.length; k++) parts.push(list[k][1] + '-го — ' + list[k][2]);
    try { window.ZAHAR_SESSION = window.ZAHAR_SESSION || { lastWord: null, lastField: null }; window.ZAHAR_SESSION.lastHolMonth = mnum; } catch (e56) {}
    var lead = (list.length === 1) ? 'значится праздникъ' : 'значатся праздники';
    return fill('Въ ' + MNAME55[mnum] + ', ' + nmOr() + ', у меня въ календарѣ ' + lead + ': ' + parts.join('; ') + '. О любомъ растолкую — назовите.');
  }
  
  var TOPIC_MEM = { key: null, name: '', variants: [], seen: -1, tick: 0 };
  function noteTopic(name, variants, shown, keep) {
    try {
      if (!name) return;
      var k = norm(String(name));
      if (!k) return;
      var vs = [];
      var arr = variants || [];
      for (var i = 0; i < arr.length; i++) {
        var t = String(arr[i] || '').trim();
        if (t && vs.indexOf(t) < 0) vs.push(t);
      }
      if (TOPIC_MEM.key === k) {
        for (var j = 0; j < vs.length; j++) if (TOPIC_MEM.variants.indexOf(vs[j]) < 0) TOPIC_MEM.variants.push(vs[j]);
        if (keep && shown >= 0) TOPIC_MEM.seen = Math.min(Math.max(shown, 0), Math.max(TOPIC_MEM.variants.length - 1, 0));
        else if (shown === 0) TOPIC_MEM.seen = -1;
        return;
      }
      TOPIC_MEM = { key: k, name: String(name), variants: vs, seen: (keep && shown >= 0) ? Math.min(Math.max(shown, 0), Math.max(vs.length - 1, 0)) : (shown === 0 ? -1 : Math.min(Math.max(shown || 0, 1), Math.max(vs.length - 1, 0))), tick: (window.__zaharTurn59e || 0) };
    } catch (eNT) { warn('noteTopic: ' + eNT); }
  }
  window.__zaharNoteTopic = noteTopic;

  var zaharEasterTxt59 = window.zaharEasterTxt59 || function () { return ''; }; /* №117-1b: Пасха по алгоритму — въ полке */
  /* праздники: разсказы (два на праздникъ) и прозвища */
  var HOL_TOLD = window.HOL_TOLD || [];
  var HOL_INDEX = {};
  (function () {
    for (var i = 0; i < HOL_TOLD.length; i++) {
      var e = HOL_TOLD[i];
      HOL_INDEX[norm(e.n)] = e;
      for (var k = 0; k < e.a.length; k++) {
        var ak = norm(e.a[k]);
        if (!HOL_INDEX[ak]) HOL_INDEX[ak] = e;
      }
    }
    /* и по полнымъ именамъ изъ календаря: «Кузьминки (Косьма и Даміанъ)» */
    for (var m = 0; m < HOL1896.length; m++) {
      var nk = norm(HOL1896[m][2]);
      if (!HOL_INDEX[nk]) {
        for (var q = 0; q < HOL_TOLD.length; q++) {
          if (norm(HOL_TOLD[q].n) === nk) { HOL_INDEX[nk] = HOL_TOLD[q]; break; }
        }
      }
    }
  })();
  function noteHoliday(nm) {
    if (!nm) return;
    var e = HOL_INDEX[norm(nm)];
    if (e) noteTopic(e.n, e.t, 0);
  }
  var TOPIC_QWORDS = { 'что': 1, 'это': 1, 'за': 1, 'такое': 1, 'а': 1, 'про': 1, 'него': 1, 'нее': 1, 'ним': 1, 'ней': 1, 'о': 1, 'об': 1, 'он': 1, 'она': 1, 'оно': 1, 'они': 1, 'этом': 1, 'этот': 1, 'эта': 1, 'праздник': 1, 'празднике': 1, 'штука': 1, 'расскажи': 1, 'расскажите': 1, 'растолкуй': 1, 'разскажи': 1 };
  function topicAnswer(n) {
    try {
      if (!n || /(погод|сколк[а-я]* градус|температур|который час|сколк[а-я]* времени|сколк[а-я]* на часах|ден недел|проверк|метель|осадк|в[еѣ]т[её]?ръ?|ветръ?)/.test(n)) return null;
      var ws = n.split(' ');
      /* «еще / подробнее / дальше» — докладъ о послѣдней тѣмѣ */
      if (TOPIC_MEM.key && ws.length <= 4 &&
          /(^|[^а-я])(еще|еще|подробнее|подробней|дальше|продолжай|растолкуй|разскаж|давай|давайте)([^а-я]|$)/.test(n) &&
          !/(?:(?:^|[^а-я])(кто|какой|какая|зачем|почему|где|когда)|рефрактор)/.test(n) &&
          !/(?:(?:^|[^а-я])(налив|налив|ерш|щук|окун|карас|судак|пеляд|чебак|чабак|сазан|нельм|муксун|стерля|осетр|таймен|хариус|рыб)|обрыбимся)/.test(n) &&
          (!/(?:(?:^|[^а-я])что)/.test(n) || /что\s*(еще|еще)/.test(n)) && (!TOPIC_MEM.tick || (window.__zaharTurn59e||0) - TOPIC_MEM.tick <= 2)) {
        if (TOPIC_MEM.seen + 1 < TOPIC_MEM.variants.length) {
          TOPIC_MEM.seen++;
          return fill(TOPIC_MEM.variants[TOPIC_MEM.seen]);
        }
        return fill('Про тему „' + hardSign(TOPIC_MEM.name) + '“ я вамъ уже все разсказалъ, {N}. О другомъ спросите — или научите новому, запомню.');
      }
      /* «что это / это что / про него» — вопросъ о послѣдней тѣмѣ:
         складываемъ вопросъ изъ служебныхъ словъ; остатокъ пустой — значитъ, о ней */
      if (TOPIC_MEM.key && ws.length <= 6 && (!TOPIC_MEM.tick || (window.__zaharTurn59e || 0) - TOPIC_MEM.tick <= 3)) {
        var rest = [];
        for (var w = 0; w < ws.length; w++) if (!TOPIC_QWORDS[ws[w]]) rest.push(ws[w]);
        if (!rest.length && TOPIC_MEM.variants.length) {
          if (TOPIC_MEM.seen === -1 && TOPIC_MEM.variants.length) {
            TOPIC_MEM.seen = 0;
            return fill(TOPIC_MEM.variants[0]);
          }
          if (TOPIC_MEM.seen + 1 < TOPIC_MEM.variants.length) {
            TOPIC_MEM.seen++;
            return fill(TOPIC_MEM.variants[TOPIC_MEM.seen]);
          }
          return fill('Уже докладывалъ о «' + hardSign(TOPIC_MEM.name) + '», {N}. Спросите иначе — или о другомъ, слушаю.');
        }
      }
      /* прямой вопросъ по имени праздника — безъ оглядки на память */
      var best = null;
      for (var hk in HOL_INDEX) {
        if (hk.length < 4) continue;
        var reH = new RegExp('(^|[^а-я])' + hk + '([^а-я]|$)');
        if (reH.test(n) && ws.length <= 7) { best = HOL_INDEX[hk]; break; }
        if (reH.test(n) && /(?:(?:^|[^а-я])(что|это|такое|расскажи|расскаж|кто|какой)|рефрактор)/.test(n)) { best = HOL_INDEX[hk]; break; }
      }
      if (best) {
        noteTopic(best.n, best.t, 0);
        TOPIC_MEM.seen = 0;
        /* №147: живая дата Спасов и святцев — взводъ контекста слушателя «сколько до него дней осталось» */
        try {
          var _hn147 = norm(String(best.n || ''));
          if (_hn147) {
            var _H147 = null; var _hw147 = _hn147.split(' ')[0];
            for (var _hi147 = 0; _hi147 < HOL1896.length; _hi147++) {
              var _hk147 = norm(HOL1896[_hi147][2]);
              if (_hk147 === _hn147 || (_hw147 && _hw147.length >= 4 && _hk147.indexOf(_hw147) >= 0)) { _H147 = HOL1896[_hi147]; break; }
            }
            if (_H147) {
              var _SG147 = { 'медовый': 'Медоваго Спаса', 'яблочный': 'Яблочнаго Спаса', 'ореховый': 'Ореховаго Спаса', 'покров': 'Покрова' };
              window.__zaharHolidayCtx140 = { t: (_SG147[_hw147] || String(best.n || '')), d: _H147[1], m: _H147[0], turn: (window.__zaharTurn59e || 0), ts: Date.now() };
              try { window.zaharStamp121('chat'); } catch (eS147h) {}
            }
          }
        } catch (eHc147) {}
        return fill(best.t[0]);
      }
      return null;
    } catch (eTA) { warn('topicAnswer: ' + eTA); return null; }
  }
  function answerDate() {
    var now = new Date();
    var y = now.getFullYear();
    var d = now.getDate(), mo = now.getMonth();
    var wd = WD[new Date(y, mo, d).getDay()];
    var tail = pick(['Число казенное, не с меня спрос.', 'Календарь на стене не врет.', 'Депешируйте смело — число верное.']);
    var holTxt = '';
    if (window.ZAHAR_CHAT_1896) {
      var hd45 = holBy(mo + 1, d);
      var dt45 = new Date(y, mo, d + 1);
      var ht45 = holBy(dt45.getMonth() + 1, dt45.getDate());
      if (hd45) holTxt = ' И нынче праздник: ' + hd45 + '.';
      else if (ht45) holTxt = ' А завтра — ' + ht45 + '.';
      if (hd45) noteHoliday(hd45); else if (ht45) noteHoliday(ht45);
    }
    return 'Сегодня ' + wd + ', ' + ORD[d - 1] + ' ' + MON_G[mo] + ', ' + nmOr() + '.' + holTxt + (function(){ try { return (typeof omen56Phrase === 'function' && typeof window.zaharOmenDot56 === 'function') ? window.zaharOmenDot56(omen56Phrase(mo + 1, d)) : ''; } catch (eO56w) { return ''; } })() + ' ' + tail;
  }

      /* ---------- погода: полный пакет (градус, ветер, осадки) ---------- */
    var WX_TAIL = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.WX_TAIL) || [];

  /* 59.9ч: погодные полосы — по репликамъ, анти-повторъ въ кольцѣ */
  var WX_HOT = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.WX_HOT) || [];
  var WX_WARM = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.WX_WARM) || [];
  var WX_FRESH = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.WX_FRESH) || [];
  var WX_NEAR0 = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.WX_NEAR0) || [];
  /* №118 Блок4.2: строгій морозъ (t <= -14) — отдельный пулъ; кулдаунъ добивокъ 5 ходовъ */
  var WX_HARD_FROST = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.WX_HARD_FROST) || [];
  var WX_DECO_COOLDOWN = 5;
  function zaharWxDecoOk118() {
    try { return ((window.__zaharTurn59e || 0) - Number(window.__zaharWxDecoTurn118 || -999)) >= WX_DECO_COOLDOWN; } catch (eDc118) { return true; }
  }
  function zaharWxDecoMark118() {
    try { window.__zaharWxDecoTurn118 = window.__zaharTurn59e || 0; window.__zaharTail11 = true; } catch (eDm118) {}
  }
  var WX_COLD = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.WX_COLD) || [];
  var WX_FROST = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.WX_FROST) || [];
  var WX_RING = {};
  function wxRing(b, pool) {
    var i, tries = 0;
    do { i = __zDeckIdx156(pool); tries++; }
    while (pool.length > 1 && WX_RING[b] === i && tries < 8);
    WX_RING[b] = i; return pool[i];
  }
  function wxTailByTemp(t) {
    /* №118 Блок4.1: единый слотъ украшеній */
    if (window.__zaharTail11) return '';
    if (t === null || t === undefined || isNaN(t)) return fill(pick(WX_TAIL));
    if (t >= 20) return fill(wxRing('hot', WX_HOT));
    var _mw59 = new Date().getMonth(); /* №59.9и: зимний сезонъ не выдаетъ «тепло/свежесть» */
    if ((_mw59 >= 8 || _mw59 <= 3) && t < 10) {
      if (t > -2) return fill(wxRing('n0', WX_NEAR0));
      if (t > -16) { if (t <= -14 && zaharWxDecoOk118()) { var _h118 = fill(wxRing('hfrost', WX_HARD_FROST)); if (_h118) { zaharWxDecoMark118(); return _h118; } } return fill(wxRing('cold', WX_COLD)); } /* №118 Блок4.2 */
      return fill(wxRing('frost', WX_FROST));
    }
    if (t >= 8) return fill(wxRing('warm', WX_WARM));
    if (t >= 1) return fill(wxRing('fresh', WX_FRESH));
    if (t > -2) return fill(wxRing('n0', WX_NEAR0));
    if (t > -16) { if (t <= -14 && zaharWxDecoOk118()) { var _h118 = fill(wxRing('hfrost', WX_HARD_FROST)); if (_h118) { zaharWxDecoMark118(); return _h118; } } return fill(wxRing('cold', WX_COLD)); } /* №118 Блок4.2 */
    return fill(wxRing('frost', WX_FROST));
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
  /* №95-4: реальная температура для гейтовъ (WXN.data.t -> кэшъ -> W75.data.days[0].temp) */
  window.zaharRealTemp = function () {
    try { if (typeof WXN !== 'undefined' && WXN && WXN.data && typeof WXN.data.t === 'number') return WXN.data.t; } catch (eRT1) {}
    try { var _rtC = fullCacheGet(); if (_rtC && typeof _rtC.t === 'number') return _rtC.t; } catch (eRT2) {}
    try { if (typeof W75 !== 'undefined' && W75 && W75.data && W75.data.days && W75.data.days[0] && typeof W75.data.days[0].temp === 'number') return W75.data.days[0].temp; } catch (eRT3) {}
    return null;
  };
  function siteTemp() {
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
  }
  function degToWind(d) {
    var names = ['северный','северо-восточный','восточный','юго-восточный','южный','юго-западный','западный','северо-западный'];
    return names[Math.round(((d || 0) % 360) / 45) % 8];
  }
  function windWord(ws) {
    ws = Number(ws) || 0;
    if (ws < 1.5) return 'штиль';
    if (ws < 4) return 'слабый';
    if (ws < 8) return 'умеренный';
    if (ws < 12) return 'свежий';
    if (ws < 17) return 'сильный';
    return 'крепкий';
  }
  function wmoDesc(c) {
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
  }
  function precipWord(d) {
    var desc = wmoDesc(d.wc);
    var pr = Number(d.pr) || 0;
    if (desc && desc !== 'ясно' && desc !== 'малооблачно' && desc !== 'пасмурно') return desc;
    if (pr > 0.1) return (d.t <= 0) ? 'снег' : (pr > 2.5) ? 'ливень' : (pr > 0.5) ? 'дождь' : 'морось';
    return 'осадков нет';
  }
  function fetchFull() {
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
    /* №119 Блок3: экспозиція оригинала суточнаго архива + хелперы UTC+7 / осадковъ / звѣря */
    try { window.zaharWxFetchFull119 = fetchFull; } catch (eExp119) {}
    try {
      window.zaharWxDstr119 = function (tms) {
        var _u119 = new Date((tms || Date.now()) + 7 * 3600000);
        return _u119.getUTCFullYear() + '-' + ('0' + (_u119.getUTCMonth() + 1)).slice(-2) + '-' + ('0' + _u119.getUTCDate()).slice(-2);
      };
    } catch (eDstr119) {}
    try {
      window.zaharPrcReply119 = function (prc, when) {
        var _p = (typeof prc === 'number') ? prc : null;
        if (_p == null) return null;
        var _w = (when || 'вчера'); _w = _w.charAt(0).toUpperCase() + _w.slice(1);
        if (_p <= 0.1) return _w + ' осадковъ не было, {N}.';
        var _s = (Math.round(_p * 10) / 10).toFixed(1).replace('.', ',');
        return _w + ' были осадки — ' + _s + ' ммъ, {N}.';
      };
    } catch (ePrcR119) {}
    try {
      window.zaharBeastMemo119 = function (w) {
        var ACC119 = { 'лось': 'лося', 'заяц': 'зайца', 'медвѣдь': 'медвѣдя', 'волк': 'волка', 'лиса': 'лису', 'соболь': 'соболя', 'рысь': 'рысь', 'белка': 'белку', 'глухарь': 'глухаря', 'тетерев': 'тетерева', 'кабан': 'кабана', 'барсук': 'барсука', 'косуля': 'косуля' };
        try {
          window.__zaharLastAnimal59 = w;
          window.__zaharLastAnimalTick59 = (window.__zaharTurn59e || 0);
          try { window.__zaharLastEntity116 = { name: w, acc: ACC119[w] || w, canon: w }; } catch (eLE119) {}
        } catch (eBM2) {}
        return { name: w, acc: ACC119[w] || w };
      };
    } catch (eBM119) {}
    /* №96-2: климатъ Барнаула по мѣсяцамъ и перепадамъ — живой хвостъ прежде дежурныхъ фразъ */
  function climateTail96(t) {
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
  }
  try { window.zaharClimateTail96 = climateTail96; } catch (eCt96e) {}
  function wxLineFull(d) {
    var t = d.t;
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
/* №101 эт.3: краткий градус — на прямой вопросъ отдаю только температуру */
  function _grad101(n) {
    n = Math.abs(Math.round(n));
    var d10 = n % 10, d100 = n % 100;
    if (d100 >= 11 && d100 <= 14) return 'градусов';
    if (d10 === 1) return 'градус';
    if (d10 >= 2 && d10 <= 4) return 'градуса';
    return 'градусов';
  }
  function answerTempShort() {
    var t = null;
    try { if (typeof siteTemp === 'function') t = siteTemp(); } catch (eT101) {}
    if (t === null || typeof t !== 'number') {
      return fetchFull().then(function (d101) {
        var tt = (d101 && typeof d101.t === 'number') ? d101.t : null;
        if (tt === null) return fill(pick(WX_FAIL));
        var _tI149 = Math.floor(Math.random()*TEMP_S101.length);
        try { window.zaharTopicCtxWrite('weather', 'temp', 'state-machine'); } catch (eSt149) {} /* №149→153: «Морозъ нынчѣ» — безусловный следъ на всехъ вариантахъ пула */
        return fill(TEMP_S101[_tI149].replace('{T}', tempShort101(tt)));
      });
    }
    var _tI149b = Math.floor(Math.random()*TEMP_S101.length);
    try { window.zaharTopicCtxWrite('weather', 'temp', 'state-machine'); } catch (eSt149b) {} /* №159: следъ «temp» — на всѣхъ вариантахъ пула */
    return fill(TEMP_S101[_tI149b].replace('{T}', tempShort101(t)));
  }
    var WX_FAIL = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.WX_FAIL) || [];
  try { window.__zaharAW153 = answerWeather; } catch (eAW153) {} /* №153: мостикъ для timeFollow */
  function answerWeather() { try { window.__zaharLastTopic97 = 'weather'; } catch (eTw97) {} window.zaharStamp121('chat') /* №155: канонъ — реле chat на ШИНЕ 8 */;
    try {
      var c = fullCacheGet();
      if (c) return Promise.resolve(wxLineFull(c));
      return fetchFull().then(function (d) {
        if (d) return wxLineFull(d);
        var t = siteTemp();
        return t !== null ? wxLineTempOnly(t) : fill(pick(WX_FAIL));
      }).catch(function (eA103) { return fill(pick(WX_FAIL)); });
    } catch (eA103b) { return Promise.resolve(fill(pick(WX_FAIL))); }
  }
  function answerWind() { window.zaharStamp121('chat') /* №155: канонъ — реле chat на ШИНЕ 8 */;
    /* №131 Блокъ 2: тема ветра фиксируется на входѣ — «а завтра» бьетъ въ ветеръ на завтра, а не въ полную сводку */
    try { window.__zaharWxTopic = { k: 'wind', ts: Date.now(), turn: (window.__zaharTurn59e || 0) }; } catch (eT170w) {}
    try { window.__zaharLastTheme59 = 'weather'; window.__zaharThemeTick59 = (window.__zaharTurn59e || 0); } catch (eTh59w) {}
    var c = fullCacheGet();
    /* №137: протухшій кэшъ вётеру не товарищ — гонимъ свежую сводку (ветка fetchFull ниже отзовется) */
    try { if (c && c.ts && (Date.now() - c.ts) > 600000) c = null; } catch (eWc137) {}
    try { if (c && c.ms !== true) c = null; } catch (eWc138) {} /* №138: кэшъ безъ метки м/с — старыя км/ч (13) метрами не выдавать */
    var rep = function (d) {
      if (!d || d.ws === undefined || d.ws === null)
        return 'Ветер, ' + nmOr() + ', аппарат не сказывает: он градус ведет, а направление не телеграфирует. А по приметам так: ежели лицо холодит — с Оби ветер, так точно.';
      if (Math.round(d.ws) === 0) return 'Вѣтра нѣтъ, ' + nmOr() + ': флюгеръ на станціи замеръ. Для рыбалки покой — дѣло завидное.';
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
  function answerPrecip(q) { window.zaharStamp121('chat') /* №155: канонъ — реле chat на ШИНЕ 8 */;
    q = q || '';
    var c = fullCacheGet();
    try { window.__zaharWxTopic = { k: 'prc', ts: Date.now(), turn: (window.__zaharTurn59e || 0)}; } catch (eT170f) {}
    try { window.__zaharLastTopic97 = 'weather'; } catch (eLT112) {} /* №112 п.2: «Вчера» уйдётъ въ приборную справку */
    var rep = function (d) {
      if (!d) return 'Об осадках, ' + nmOr() + ', приборы не доносят: без сети лента только градус ведет.';
      /* №166-ос (4.12.2026): завтра/послезавтра — по ведомости forecast.json */
      var sl166 = /послезавтра/i.test(q) ? 2 : (/(?:(?:^|[^а-я])завтра)/i.test(q) ? 1 : 0);
      if (sl166 > 0) {
        var when166 = (sl166 === 2) ? 'послезавтра' : 'завтра';
        return fetch('/data/forecast.json').then(function (r) { return r.ok ? r.json() : null; }).then(function (jf) {
          var day166 = (jf && jf.days && jf.days[sl166]) || null;
          if (!day166 || day166.precip === null || day166.precip === undefined)
            return 'Об осадках на ' + when166 + ', ' + nmOr() + ', аппарат не телеграфируетъ.';
          if (day166.precip > 0.5)
            return 'Осадки на ' + when166 + ' обещаютъ, ' + nmOr() + ': ' + (day166.wtext || 'осадки') + ' — ' + String(day166.precip).replace('.', ',') + ' ммъ за сутки.';
          return 'Осадков на ' + when166 + ' не обещаютъ, ' + nmOr() + '.';
        }).catch(function () { return 'Об осадках на ' + when166 + ', ' + nmOr() + ', аппарат не телеграфируетъ.'; });
      }
      /* №149: изморозь — сухой приборъ при туманѣ и пасмурно не ходитъ въ осадки */
      if (d && (Number(d.pr) || 0) === 0 && (d.wc === 45 || d.wc === 48 || d.wc === 3)) {
        var IZMOROZ149 = ['На проводахъ изморозь — сухой холодокъ: ни снежинки, а крючья въ ледяномъ пушкѣ, какъ въ святкахъ.', 'Изморозь нынче: влага въ воздухѣ на морозѣ осела, и провода въ серебряной бахромѣ — не туманъ это.', 'Изморозь подъ окномъ: телеграфныя провода обросли ледянымъ пушкомъ — красота, только тройкамъ не сунуться.'];
        return 'Осадков нет, ' + nmOr() + '. ' + __zDeck156(IZMOROZ149);
      }
      var pw = precipWord(d);
      if (pw === 'осадков нет') {
        /* №166-ос: зимой луж не ждутъ — снегъ */
        var win166 = (d && typeof d.t === 'number' && d.t < 0);
        return 'Осадков нет, ' + nmOr() + '. Небо ' + (wmoDesc(d.wc) || 'переменно') + ' — ' + (win166 ? 'снегу не ждите.' : 'луж не ждите.');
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
  function answerWeatherDiag() {
    return fetchFull().then(function (d) {
      if (d) {
        warn('погодная проверка: ' + JSON.stringify(d));
        return 'Погодная проверка, ' + nmOr() + ': полный пакет получен — градус ' + d.t +
          ', ветер ' + numWords(d.ws) + ' м/с (' + degToWind(d.wd) + '), осадки ' + (d.pr || 0) + ' мм.';
      }
      var t = siteTemp();
      return 'Погодная проверка, ' + nmOr() + ': полная гонка молчит' +
        (t !== null ? ', но градус от блока сайта живой (' + t + '°)' : ', и градус от сайта недоступен') + '. Подробности в консоли (F12).';
    });
  }

  /* ---------- единая биография ---------- */
var IDENTITY = (function () { try { return (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.IDENTITY) || []; } catch (eP168) { return []; } })();

  /* ---------- имя и пол собеседника ---------- */
  /* 39: стоп-лист — как в тетрадке эмбеддинга: не звать пользователя «Нельмой» */
  var NAME_STOP = { мужчина: 1, женщина: 1, парень: 1, девушка: 1, барышня: 1, белка: 1, чай: 1, обь: 1, нельма: 1, купец: 1, сударь: 1, сударыня: 1,
    депеша: 1, медведь: 1, телеграф: 1, соболь: 1, тайга: 1, барнаул: 1, волк: 1,
    лисица: 1, щука: 1, окунь: 1, карась: 1, ерш: 1, муксун: 1, пелядь: 1, налим: 1,
    хариус: 1, таймень: 1, ленок: 1, язь: 1, елец: 1, пескарь: 1, росомаха: 1,
    помнишь: 1, помню: 1, помните: 1, меня: 1, зовут: 1, как: 1, что: 1, какое: 1, какой: 1,
    какая: 1, имя: 1, знаешь: 1, знаете: 1, тебя: 1, вас: 1, тебе: 1, вам: 1, скажи: 1, скажите: 1, домохозяйка: 1, домохозяйки: 1, хозяин: 1, хозяйка: 1, инженер: 1, учитель: 1, учительница: 1, врач: 1, доктор: 1, студент: 1, студентка: 1, рабочий: 1, служащий: 1, пенсионер: 1, пенсионерка: 1, мама: 1, отец: 1, мой: 1, моя: 1, моё: 1, мое: 1, мои: 1, сам: 1, сама: 1, тут: 1, здесь: 1, дома: 1 }; /* №165: «Я МОЙ» — не имя */
  'не,хочу,живу,работаю,думаю,устал,занят,болен,рад,согласен,устала,занята,больна,согласна,свободна,рада,уверена,готова,против,спросить,люблю,нравится,тут,здесь,сегодня,бот,робот,машина,человек,телеграфист,сударь,сударыня,простой,известно,доволен,готов,молод,стар,должен,свободен,секрет,русский,немец,англичанин,барин,купец,нельма,карась,карп,потом,весело,грустно,плохо,так,знаю,слышал,видел,читал,учусь,один,дома,честный,молчу,год,года,лет,торговле,лавке,конторе,барнаула,городе,барнаул,проездом,проезд,станции,вчера,нынче,теперь,давно,только,утром,вечером,ночью,днем,тебя,тебе,вам,вас,такое,всякое,купно,кто,такой,какой,какие,сколько,где,когда,почему,зачем,тихон,семен,захар,этот,чего,кажется,заболел,какая,какие,какой,заболею,заболеваю,заболела,заболели,болею,болела,болеет,болит,болели,ломит,кашля,кашляю,кашель,простыл,простудился,простудилась,озноб,знобит,температурит,зиболел,завайболаю,сударем,дама,господин,судар,похвально,отлично,хорошо,прекрасно,понятно,ясно,славно,ладно,согласен,справедливо,давно,нынче,неужто,бывает,наверное,продает,продаёт,торгует,говорит,пишет,ходит,сидит,стоит,идет,идёт,пошел,пошёл,живет,живёт,работает,служит,ловит,клюет,клюёт,берет,берёт,делает,знает,может,хочет,любит,спит,ест,пьет,пьёт'.split(',').forEach(function (w) { if (w) NAME_STOP[norm(w)] = 1; });
  try { /* №166: единый словарь стоп-имён — экспортъ полноты чата на window */
    window.ZAHAR_NAME_STOP = window.ZAHAR_NAME_STOP || {};
    for (var _kNS166 in NAME_STOP) if (Object.prototype.hasOwnProperty.call(NAME_STOP, _kNS166)) window.ZAHAR_NAME_STOP[_kNS166] = 1;
  } catch (eNS166) {}
  
  /* ===== №44: телеграфная рамка — станция как имя ===== */
  var FRAME = window.ZAHAR_FRAME = window.ZAHAR_FRAME || { station: null, barn: 0, deny: 0, greeted: false, done: false, lands: false };
  var STATION_ROOTS = (window.ZAHAR_SHELVES && window.ZAHAR_SHELVES.STATION_ROOTS) || [];
  var STATION_NAME = (window.ZAHAR_SHELVES && window.ZAHAR_SHELVES.STATION_NAME) || {};
  'томск:Томск,бийск:Бийск,кузнецк:Кузнецк,новониколаевск:Новониколаевск,камень:Камень-на-Оби,омск:Омск,тара:Тара,тюмень:Тюмень,тобольск:Тобольск,курган:Курган,ялуторовск:Ялуторовск,красноярск:Красноярск,иркутск:Иркутск,петербург:Петербург,петроград:Петроград,москва:Москва,киев:Киев,харьков:Харьков,одесса:Одесса,варшава:Варшава,рига:Рига,казань:Казань,екатеринбург:Екатеринбург,перм:Пермь,оренбург:Оренбург,астрахань:Астрахань'.split(',').forEach(function (p) { var kv = p.split(':'); STATION_NAME[kv[0]] = kv[1]; });
  var NAME_LIST_SET = (window.ZAHAR_SHELVES && window.ZAHAR_SHELVES.NAME_LIST_SET) || {};
  'александр,алексей,анатолий,андрей,анисим,арсений,артем,борис,валериан,валерий,василий,виктор,виталий,владимир,владислав,всеволод,вячеслав,гаврила,геннадий,георгий,григорий,даниил,данила,дмитрий,евгений,егор,ефим,захар,иван,игнат,игорь,иларион,иннокентий,иосиф,ипполит,кирилл,константин,кузьма,леонид,максим,матвей,михаил,никита,николай,осип,павел,петр,ростислав,семен,сергей,степан,тихон,федор,филипп,юрий,яков,тимофей,прохор,богдан,савелий,лука,ефрем,демид,наум,мирон,трофим,глеб,саша,сашенька,миша,мишенька,ваня,ванечка,петя,петенька,коля,коленька,сережа,сереженька,андрюша,дима,димочка,вова,вовочка,леша,алеша,паша,пашенька,гриша,федя,степа,тиша'.split(',').forEach(function (w) { NAME_LIST_SET[w] = 'm'; });
  'агата,агафья,алевтина,александра,анна,анфиса,анастасия,вера,вероника,виктория,галина,дарья,екатерина,елизавета,елена,зинаида,инна,ирина,клавдия,ксения,лариса,любовь,людмила,марина,мария,марья,матрена,надежда,наталья,нина,ольга,полина,прасковья,раиса,софья,таисия,тамара,татьяна,ульяна,фаина,юлия,аннушка,анютка,анечка,настенька,настюша,настя,машенька,маша,дашенька,даша,катенька,катюша,катя,олечка,оля,танечка,таня,ирочка,ира,леночка,лена,светочка,света,юлечка,юля,верочка,лиза,лизонька,сонечка,соня'.split(',').forEach(function (w) { NAME_LIST_SET[w] = 'f'; });
  /* №81: сходство имени — «Макимъ» узнается какъ «Максимъ» (расстояніе ≤ 2) */
  function _zaharLev81(a, b) {
    var m = a.length, n2 = b.length;
    if (!m) return n2; if (!n2) return m;
    var prev = [], cur = [];
    for (var j = 0; j <= n2; j++) prev[j] = j;
    for (var i = 1; i <= m; i++) {
      cur[0] = i;
      for (var j2 = 1; j2 <= n2; j2++) {
        var c = a.charAt(i - 1) === b.charAt(j2 - 1) ? 0 : 1;
        cur[j2] = Math.min(prev[j2] + 1, cur[j2 - 1] + 1, prev[j2 - 1] + c);
      }
      var t = prev; prev = cur; cur = t;
    }
    return prev[n2];
  }
  function zaharNameNear81(w) {
    try {
      var s = norm(String(w || ''));
      if (s.length < 3) return null;
      var best = null, bd = 99;
      for (var k81 in NAME_LIST_SET) {
        if (Math.abs(k81.length - s.length) > 2) continue;
        var d81 = _zaharLev81(s, k81);
        if (d81 < bd) { bd = d81; best = k81; }
      }
      return (best && bd <= 2) ? best : null;
    } catch (e81n) { return null; }
  }
  window.zaharNameNear81 = zaharNameNear81;
  /* №75: полъ по имени — единый помощникъ (списки имен и стражъ-73); прежній полъ не переживаетъ смену имени */
  function zaharSetGender74(w) {
    if (!w) return;
    var nw = norm(String(w).split(/\s+/)[0]);
    var gu = nw.toUpperCase();
    var g = NAME_LIST_SET[nw];
    if (g !== 'f' && g !== 'm' && typeof Z73_COMMON !== 'undefined' && Z73_COMMON.indexOf(gu) >= 0) g = 'm';
    if (g !== 'f' && g !== 'm' && typeof Z73_F !== 'undefined' && Z73_F.indexOf(gu) >= 0) g = 'f';
    if (g) {
      window.ZAHAR_USER_GENDER = g;
      try { if (window.ZAHAR_PROFILE && window.ZAHAR_PROFILE.notePerson) window.ZAHAR_PROFILE.notePerson('', '', 0, g, ''); } catch (eNP46) {}
    }
  }
  var GENDER_F46 = [
    'Понялъ, {N}: вы девушка. Отнынѣ по всемъ правиламъ — сударыня.',
    'Записалъ въ тетрадку, {N}: барышня. Буду звать васъ сударыней.',
    'Такъ и запишу, {N}: вы девушка. Къ вашимъ услугамъ, сударыня.'
  ];
  var GENDER_M46 = [
    'Понялъ, {N}: вы мужчина. Обращаюсь, какъ положено, — сударь.',
    'Записалъ въ тетрадку, {N}: сударь мужеска полу. Къ услугамъ.',
    'Такъ и запишу, {N}: вы мужчина. Слушаю депешу, сударь.'
  ];
  /* 46: пол утвержденіем — «я девушка», «я парень» */
  function genderStep46(n) {
    var g = null;
    if (/(^| )я (прост[оо] )?(девушк|женщин|барышн|дама|девочк)/.test(n)) g = 'f';
    else if (/(^| )я (прост[оо] )?(парен|мужчин|мужик|юнош|парнишк)/.test(n)) g = 'm';
    if (!g) return null;
    var prev = window.ZAHAR_USER_GENDER;
    window.ZAHAR_USER_GENDER = g;
    try { if (window.ZAHAR_PROFILE && window.ZAHAR_PROFILE.notePerson) window.ZAHAR_PROFILE.notePerson('', '', 0, g, ''); } catch (eNP46b) {}
    if (prev === g) return fill('Помню, {N}: вы ' + (g === 'f' ? 'девушка' : 'мужчина') + ' — обращаюсь по-прежнему.');
    return fill(pick(g === 'f' ? GENDER_F46 : GENDER_M46));
  }

  function findStation(n) {
    var toks = String(n || '').split(' '), i, j, t, r;
    for (i = 0; i < toks.length; i++) {
      t = toks[i];
      for (j = 0; j < STATION_ROOTS.length; j++) {
        r = STATION_ROOTS[j];
        if (t === r || (r.length >= 5 && t.indexOf(r) === 0) || (r.length < 5 && (t === r || t === r + 'а' || t === r + 'ы' || t === r + 'е' || t === r + 'и'))) return r;
      }
    }
    return null;
  }
  function grabName(q) {
    var m = q.match(/меня\s+зовут\s+([А-ЯЁ][а-яё]+)/i) || q.match(/мо[её]\s+имя\s*[—–-]*\s*([А-ЯЁ][а-яё]+)/i) ||
            q.match(/имя\s+мо[её]\s*[—–-]?\s*([А-ЯЁ][а-яё]+)/i) || q.match(/меня\s+([А-ЯЁ][а-яё]+)\s+(?:зовут|звать)/i);
    if (m) return m[1];
    var mb = String(q || '').trim().match(/^я\s+([а-яё]+)[.!]?$/i);
    /* №59.7г: хвостовое представленье доезжаетъ — «привет я Анна» въ рамкѣ записывается */
    if (!mb) {
      var _mx7g = q.match(/(?:^|[^а-яё])(?:я|это|а\s+я)\s+([А-ЯЁ][а-яё]+)[\s.!]*$/i);
      if (!_mx7g) return null;
      var _g7w = norm(_mx7g[1].toLowerCase());
      if (/^(?:тетрад|сводк|роспис|дось)/.test(_g7w)) return null; /* эт.12б: служебные не имена */
      if (/^(?:жив|работаю|пью|пойду|хочу|служу|сто[яю]|сижу|еду|могу|умею|знаю|жду|сплю|вижу|слышу|держу|пишу|читаю|беру|даю|кушаю|спешу|собираюсь|люблю|надобно|скоро)/.test(_g7w)) return null;
      if (/(?:^|\s)гд[еѣ][^.!?]{0,20}|(?:^|\s)куда\b|(?:^|\s)когда\b|(?:^|\s)почему\b|(?:^|\s)зачем\b/.test(q)) return null;
      if (_g7w.length < 3 || NAME_STOP[_g7w]) return null;
      return _mx7g[1];
    }
    var _mx50g = norm(mb[1]);
    if (/^(?:тетрад|сводк|роспис|дось)/.test(_mx50g)) return null; /* эт.12б: служебные слова не имена */
    if (NAME_LIST_SET[_mx50g] || (mb[1].charAt(0) === mb[1].charAt(0).toUpperCase() && _mx50g.length >= 3 && !NAME_STOP[_mx50g])) return mb[1];
    return null;
  }
    /* №81: стражъ станціи вынесенъ въ общую функцию — зовется и изъ introStep,
     и прежде стража «станці» въ chat() (стражъ 62 отвечаетъ, но не записываетъ).
     Узоръ №79б: городъ передъ «станціей», городъ послѣ нея и голый городъ
     (съ/со/изъ + названіе) — всѣ съ сверкой по картѣ станцій. */
  function zaharStationStep79(n) {
    try {
      var _m1 = n.match(/(?:^|[^а-яё])(?:с|съ|со|от|отъ|из|изъ)\s+([а-яё]+)\s+станц[а-яё]*/);
      var _m2 = n.match(/станц[а-яё]*\s+([а-яё]+)/);
      var _m3 = n.match(/(?:^|[^а-яё])(?:с|съ|со|из|изъ)\s+(?!морзе|юза|дела|скуки|души)([а-яё]+)(?=\s|$)/); /* №89: голый «отъ» снятъ — «Юзъ отъ Морзе» не читается какъ станція */
      var _cand = _m1 ? _m1[1] : (_m2 ? _m2[1] : (_m3 ? _m3[1] : null));
      if (!_cand) return null;
      /* №93-1: голый _m3 (с/изъ без слова «станция») — только на настоящіе станции или Барнаулъ, либо пока станція ожидается */
      if (_m3 && !_m1 && !_m2) {
        var _stR93 = null;
        for (var _sr93 = 0; _sr93 < STATION_ROOTS.length; _sr93++) {
          var _srw93 = STATION_ROOTS[_sr93];
          if (_cand.indexOf(_srw93) === 0 && (_srw93.length >= 5 || _cand === _srw93 || _cand === _srw93 + 'а' || _cand === _srw93 + 'ы' || _cand === _srw93 + 'е' || _cand === _srw93 + 'и')) { _stR93 = _srw93; break; }
        }
        if (!_stR93 && !/барнаул/i.test(_cand) && !(FRAME.greeted && !FRAME.done)) return null;
      }
      /* эт.15 №87: техническая станція — выше переспроса и выше списка */
      if (/^(?:комп(?:ью|ю|ь)тер|телефон|интернет|смартфон|планшет)/.test(_cand)) {
        var _dispT15 = _cand.charAt(0).toUpperCase() + _cand.slice(1) + ((/[бвгджзйклмнпрстфхцчшщ]$/i.test(_cand)) ? 'ъ' : '');
        try { if (/комп(?:ью|ю|ь)тер/i.test(_cand)) _dispT15 = 'Компьютеръ'; } catch (eDispT89) {} /* №89: каноническая форма съ мягкимъ знакомъ */
        if (String(FRAME.station || '') !== _dispT15.toLowerCase()) {
          FRAME.station = _dispT15.toLowerCase();
          if (typeof window.zaharSetStation === 'function') window.zaharSetStation(_dispT15);
          try { if (window.ZAHAR_PROFILE && typeof window.ZAHAR_PROFILE.notePerson === 'function') window.ZAHAR_PROFILE.notePerson('', '', null, null, _dispT15); } catch (eTps15) {}
          return fill('Станція ' + _dispT15 + ', {N}? Диковинное названіе — въ казенныхъ спискахъ не слыхалъ, но въ журналъ записалъ. Депеши съ вашей линіи теперь слышны. Слушаю.');
        }
        return fill('Станція ' + _dispT15 + ' въ журнале, {N} — помню. Слушаю депешу.');
      }
      var _root = null;
      for (var _i81 = 0; _i81 < STATION_ROOTS.length; _i81++) {
        if (_cand.indexOf(STATION_ROOTS[_i81]) === 0) { _root = STATION_ROOTS[_i81]; break; }
      }
      if (!_root && /барнаул/.test(_cand)) { _root = 'барнаул'; _disp = 'Барнаулъ'; }
      /* эт.15 №87: неизвестная станція — переспрос съ предохранителем от зацикливанія */
      if (!_root) {
        var _pst15 = window.__zaharPendingSt15;
        if (_pst15 && (window.__zaharTurn59e || 0) - (_pst15.turn || 0) <= 2) {
          var _qa15 = String(n || '').trim();
          if (/^(?:да|ага|верно|точно|именно|так точно)[!.]?$/.test(_qa15)) {
            var _stOk15 = _pst15.st.charAt(0).toUpperCase() + _pst15.st.slice(1) + ((/[бвгджзйклмнпрстфхцчшщ]$/i.test(_pst15.st)) ? 'ъ' : '');
            try { if (window.ZAHAR_PROFILE && typeof window.ZAHAR_PROFILE.notePerson === 'function') window.ZAHAR_PROFILE.notePerson('', '', null, null, _stOk15); } catch (eOk15) {}
            try { if (typeof window.zaharSetStation === 'function') window.zaharSetStation(_stOk15); } catch (eOk15b) {}
            FRAME.station = String(_stOk15).toLowerCase();
            window.__zaharPendingSt15 = null;
            return fill('Принято, {N}: станція ' + _stOk15 + ' — вписалъ въ журналъ. Слушаю депешу!');
          }
          if (/^(?:нет|не так|ошибка|не верно|неверно)[!.]?$/.test(_qa15)) {
            window.__zaharPendingSt15 = null;
            return fill('Понялъ, {N}, не записываю — слушаю депешу.');
          }
          window.__zaharPendingSt15 = null; /* смена темы — тихій сбросъ */
        }
        try { window.__zaharPendingSt15 = { st: _cand, turn: (window.__zaharTurn59e || 0) }; } catch (ePs15) {}
        try { if (window.ZAHAR_MEMORY15 && window.ZAHAR_MEMORY15.STATION_PENDING15) return fill(String(window.ZAHAR_MEMORY15.STATION_PENDING15.ask).replace(/\{ST_RAW\}/g, _cand.charAt(0).toUpperCase() + _cand.slice(1))); } catch (ePa15) {}
        return null;
      }
      var _disp = STATION_NAME[_root] || _cand;
      var _fresh = (FRAME.station !== _root);
      if (_fresh) {
        FRAME.station = _root;
        if (typeof window.zaharSetStation === 'function') window.zaharSetStation(_disp);
        if (_root === 'барнаул') return fill('Станція Барнаулъ, {N}? Такъ мы земляки: я въ сорокъ седьмомъ домѣ по Иркутской стою при аппаратѣ. Въ журналъ записалъ — депеши съ вашей линіи теперь слышны. Слушаю.');
        return fill('Станція ' + _disp + ', {N} — въ журналъ записалъ. Депеши съ вашей линіи теперь слышны. Слушаю.');
      }
      return fill('Станція ' + _disp + ' въ журнале, {N} — помню. Слушаю депешу.');
    } catch (e79) { return null; }
  }
  function introStep(n, q) {
    /* 45: узнавание после перезагрузки — сверяемся с тетрадкой */
    /* №79 (21.11.2026): стражъ станціи — работаетъ всегда, прежде сдачи рамки.
       Ловитъ «я съ Томской станціи», «станція томская» и записываетъ станцію гостя;
       Барнаулъ не задѣеваетъ (его ветки идутъ дальше по своимъ стражамъ). */
    try {
      var _m79c = n.match(/(?:^|[^а-я])(?:с|от|из)\s+([а-яё]+)\s+станц[а-яё]*/) || n.match(/станц[а-яё]*\s+([а-яё]+)/);
      if (_m79c) {
        var _st79 = String(_m79c[1] || '');
        var _root79 = null;
        for (var _j79 = 0; _j79 < STATION_ROOTS.length; _j79++) {
          if (_st79.indexOf(STATION_ROOTS[_j79]) === 0) { _root79 = STATION_ROOTS[_j79]; break; }
        }
        if (_root79) {
          var _disp79 = STATION_NAME[_root79] || _st79;
          if (FRAME.station !== _root79) {
            FRAME.station = _root79;
            if (typeof window.zaharSetStation === 'function') window.zaharSetStation(_disp79);
            if (!FRAME.done) { FRAME.done = true; return fill('Съ станции ' + _disp79 + ', изволите? Записалъ въ журналъ. С кемъ веду депешу — какъ изволите называться?'); }
            return fill('Станція ' + _disp79 + ', {N} — въ журналъ записалъ. Депеши съ вашей линіи теперь слышны. Слушаю.');
          }
          return null; /* станція уже въ журнале — депеша идетъ дальше */
        }
      }
    } catch (e79) {}
    /* №81: подтвержденіе редкого имени — прежде рамочныхъ вопросовъ (буферъ №74):
       «не Максимъ ли васъ звать?» + «да» — записываемъ подсказанное ходовое имя. */
    try {
      var _G81c = window.__zahar73;
      if (_G81c && _G81c.mode === 'rare' && _G81c.pending) {
        if (((window.__zaharTurn59e || 0) - (_G81c.pendTick || 0)) > 2) {
          _G81c.mode = null; _G81c.pending = null; /* №62: буферъ живетъ два хода */
        } else if (/^(да|верно|так точно|именно|ага|записывай|точно)$/.test(n)) {
          window.ZAHAR_USER_NAME = _G81c.pending;
          try { if (window.__zaharPatTemp15 && String(window.ZAHAR_USER_NAME || '').indexOf(String(window.__zaharPatTemp15)) < 0) window.ZAHAR_USER_NAME = String(window.ZAHAR_USER_NAME || '').trim() + ' ' + String(window.__zaharPatTemp15); } catch (ePt15k) {} /* эт.15 №86 */
          if (typeof zaharSetGender74 === 'function') zaharSetGender74(_G81c.pending);
          var _nm81c = _G81c.pending; _G81c.mode = null; _G81c.pending = null;
          return fill(_nm81c + ' — записано въ тетрадку, {A}. Теперь депеши пойду по имени.');
        }
      }
    } catch (e81c) {}
    if (!FRAME.done) {
      var rn45 = window.ZAHAR_USER_NAME || null;
      var rs45 = null;
      try { var _nb45 = (typeof window.zaharMemory === 'function' ? (window.zaharMemory() || {}) : {}); rn45 = rn45 || ((_nb45.notebook && _nb45.notebook.name) || null); rs45 = (_nb45.notebook && _nb45.notebook.station) || null; } catch (e45) {}
      if (!rs45 && FRAME.station) rs45 = FRAME.station;
      var lands45 = /(^|[^а-я])(из|от|с)\s+барнаул/.test(n);
      var hitN = !!rn45 && n.indexOf(String(rn45).toLowerCase().replace(/ё/g,'е').replace(/[ъь]/g,'')) >= 0;
      var hitS = !!rs45 && n.indexOf(String(rs45).toLowerCase().replace(/ё/g,'е').replace(/[ъь]/g,'')) >= 0;
      /* №59.7: имя уже въ тетрадке — рамка сдана безъ допроса (раньше после перезагрузки
         страничное имя умирало и рамка выспрашивала станцію у знакомыхъ) */
      if (!hitN && !hitS && rn45) {
        /* №59.7а: сдача ловитъ имя — «ПРИВЕТ Я АННА» не уезжаетъ въ приветственный запасъ */
        var _an57 = (typeof tryName === 'function') ? tryName(q) : null;
        if (_an57) return nameReply(_an57);
        FRAME.done = true;
        if (!FRAME.station && rs45) FRAME.station = rs45;
        return null;
      }
      if (hitN || (hitS && !lands45)) {
        FRAME.done = true;
        if (!FRAME.station && rs45) FRAME.station = rs45;
        /* №59.9б: пол изъ тетрадки при узнавании — безъ ожиданія представленья */
        if (rn45) {
          try {
            var _gn45 = NAME_LIST_SET[norm(String(rn45))];
            if (_gn45 === 'f') window.ZAHAR_USER_GENDER = 'f';
            else if (_gn45 === 'm') window.ZAHAR_USER_GENDER = 'm';
          } catch (e45g) {}
        }
        var lead45 = pick(['Ага — вижу въ журнале: ', 'Записка въ тетрадке цѣла: ', 'Кажись, мы уже знались — ']);
        var mid45 = (hitN && hitS) ? (rn45 + ', станція ' + rs45) : (hitN ? rn45 : ('станція ' + rs45));
        return fill(lead45 + mid45 + '. Радъ слышать! Чемъ могу служить?');
      }
    }
    /* 46: пол утвержденіем — записываем и отвечаем даже в рамке */
    var _g46 = genderStep46(n);
    if (_g46) { if (!FRAME.done) { FRAME.greeted = true; return _g46 + ' С какой станции депеша?'; } return _g46; }
    /* 46: компютерные станціи — решительно: записали и слушаем */
    if (!FRAME.done && /(телефон|компютер|интернет|смартфон|планшет)/.test(n)) {
      FRAME.done = true;
      FRAME.station = 'компютеръ';
      if (typeof window.zaharSetStation === 'function') window.zaharSetStation('Компьютеръ');
      return fill('Станцію «Компьютеръ» въ спискахъ не сыщете, {A}, — но въ журналъ записалъ. Слушаю депешу.');
    }
    if (n === 'проверка' || n.indexOf('проверка') === 0) return null;
    if (!FRAME.station && typeof window.zaharMemory === 'function') {
      try { var _nb = (window.zaharMemory() || {}).notebook || {}; if (_nb.station) FRAME.station = _nb.station; } catch (e) {}
    }
    var st = findStation(n);
    if (st) {
      if (FRAME.station !== st) {
        FRAME.station = st;
        if (typeof window.zaharSetStation === 'function') window.zaharSetStation(STATION_NAME[st] || st);
      }
      if (!FRAME.done) { FRAME.done = true; return fill('Съ станции ' + (STATION_NAME[st] || st) + ', изволите? Записалъ въ журналъ. С кемъ веду депешу — какъ изволите называться?'); }
      return null;
    }
    var _mst = n.match(/(?:с|от|из)\s+(?!как[а-я]*)([а-я]+)\s+станци[а-я]*/);
    if (_mst) {
      FRAME.station = _mst[1]; FRAME.done = true;
      if (typeof window.zaharSetStation === 'function') window.zaharSetStation(cap(_mst[1]));
      return fill('Станції такой въ спискахъ нашихъ нѣтъ, {A} — но въ журналъ записалъ: станція ' + cap(_mst[1]) + '. Слушаю депешу.');
    }
    if (/станци[яи]\s+барнаул/.test(n)) {
      FRAME.station = 'барнаул'; FRAME.done = true;
      if (typeof window.zaharSetStation === 'function') window.zaharSetStation('Барнаул');
      try { if (pr && typeof pr.noteCity === 'function') pr.noteCity('Барнаулъ'); } catch (eCty12) {}
      return fill('Такъ и запишу: станція Барнаулъ. Слушаю депешу.');
    }
    if (/не\s+от|(^|[^а-я])(нет|нѣт)([^а-я]|$)/.test(n) && /сухов|контор/.test(n)) return fill('Понимаю, {A}: не отъ конторы. От кого же депеша — подпишитесь, изволите? Безъ подписи станцію не запишу.');
    if (/^(даа?|ага|конечно|именно|верно|так точно|ну да)[^а-я]*$/.test(n) && FRAME.barn >= 1 && !FRAME.done) {
      FRAME.done = true;
      return fill('Понялъ, {A}: депеши ваши подписи не имѣютъ, а станція здѣсь одна — стало быть, пишетъ кто-то отъ конторы Сухова. Такъ и запишу. Ну, извольте — слушаю.');
    }
    if (!FRAME.done) {
      if (/барнаул/.test(n)) {
        if (/(как дела|что слышно|как жизнь|погод|новости|расскажи|как город)/.test(n) || n.split(' ').length > 7) { FRAME.done = true; return null; }
        FRAME.barn++;
        if (FRAME.barn >= 2) { FRAME.done = true; return fill('Отъ конторы Сухова, значитъ? Такъ и запишу. Ну, извольте — слушаю.'); }
        return fill('Изъ Барнаула?! Странно, {A}: станція здѣсь одна — и я при ней стою. Вы изволите изъ Барнаула?');
      }
      if (/(телефон|компютер|интернет|смартфон|планшет)/.test(n)) { FRAME.done = true; return fill('Станций съ такимъ названіемъ въ спискахъ нашихъ нѣтъ, {A}. Но въ журналъ запишу. С какой станции депеша?'); }
      if (/сухов/.test(n)) { FRAME.done = true; return fill('Отъ конторы Сухова, значитъ? Понялъ: подписи на депешахъ вашихъ нѣтъ, а станція здѣсь одна — стало быть, пишетъ контора Сухова. Такъ и запишу. Ну, извольте — слушаю.'); }
      var nm = grabName(q);
      if (nm) {
        var prev45 = window.ZAHAR_USER_NAME;
        var same45 = prev45 && norm(prev45) === norm(nm);
        if (!same45 && !NAME_LIST_SET[norm(nm)]) {
          /* №81: имя съ опечаткой — переспросъ съ подсказкой ходового (буферъ №74 пойметъ «да») */
          var _nearI = zaharNameNear81(nm);
          if (_nearI) {
            var _nearCapI = _nearI.charAt(0).toUpperCase() + _nearI.slice(1);
            try {
              window.__zahar73 = window.__zahar73 || { thread: null, left: 0, alt: 0, used: [], tikhN: 0, pending: null, mode: null, age: null, pendPat: null, pendTick: 0 };
              window.__zahar73.pending = _nearCapI; window.__zahar73.mode = 'rare';
              window.__zahar73.pendTick = (window.__zaharTurn59e || 0);
            } catch (e81n2) {}
            return fill('Имени «' + nm + '» въ спискахъ нашихъ нѣтъ — не «' + _nearCapI + '» ли васъ звать, сударь? Подтвердите — запишу.');
          }
        }
        if (!same45) {
          try { if (window.ZAHAR_PROFILE && typeof window.ZAHAR_PROFILE.rekeyFrom === 'function') window.ZAHAR_PROFILE.rekeyFrom(prev45); } catch (eRkF189) {}
          try { if (window.ZAHAR_PROFILE && typeof window.ZAHAR_PROFILE.capName15 === 'function') nm = window.ZAHAR_PROFILE.capName15(nm); } catch (eCn15a) {}
          window.ZAHAR_USER_NAME = nm;
          try { if (window.__zaharPatTemp15 && String(window.ZAHAR_USER_NAME || '').indexOf(String(window.__zaharPatTemp15)) < 0) window.ZAHAR_USER_NAME = String(window.ZAHAR_USER_NAME || '').trim() + ' ' + String(window.__zaharPatTemp15); } catch (ePt15k) {} /* эт.15 №86 */
          try { if (window.__zaharPatTemp15 && String(window.ZAHAR_USER_NAME || '').indexOf(String(window.__zaharPatTemp15)) < 0) window.ZAHAR_USER_NAME = String(window.ZAHAR_USER_NAME || '').trim() + ' ' + String(window.__zaharPatTemp15); } catch (ePt15c) {} /* эт.15 №84 */
          if (typeof window.zaharSetName === 'function') window.zaharSetName(nm);
          lastCounter = true;
          return fill('Записалъ, ' + nm + ': буду звать васъ ' + nm + (prev45 ? ', а прежнее имя (' + prev45 + ') изъ тетрадки выпишу' : '') + '. ' + (FRAME.station ? 'Ну, извольте — слушаю.' : 'Съ какой станции пишете?'));
        }
        zaharSetGender74(nm); /* №75: имя изъ журнала — полъ ставится по списку */
        if (typeof window.zaharSetName === 'function') { try { window.zaharSetName(nm); } catch (eSJ114) {} } /* №114: тетрадь слить */
        var _ageQ114 = '';
        try { if (window.ZAHAR87 && window.ZAHAR87.age == null) window.__zaharAgeAsked = true; } catch (eAgeQ114) {} /* эт.15 №84 */
        try { if (window.ZAHAR87 && window.ZAHAR87.age == null) _ageQ114 = ' А позволите ли узнать, {N}: сколькихъ годовъ вы? Въ тетрадку запишу — по годамъ и вежливость моя выправится.'; } catch (eAQ114) {}
        if (!FRAME.station) return fill('Помню: имя въ журнале съ прошлой бесѣды, ' + nm + '. Съ какой станции пишете?' + _ageQ114);
        lastCounter = true;
        return fill('Помню: имя въ журнале съ прошлой бесѣды, ' + nm + '. Ну, извольте — слушаю.' + _ageQ114);
      }
      /* №155: «какъ нужно/правильно/принято» по свежему следу отповеди — вежливость вместо повтора */
    try {
      var _phCtx155 = window.__zaharTopicCtx102;
      if (_phCtx155 && (_phCtx155.topic === 'politeHow' || _phCtx155.topic === 'greet_scold') && ((window.__zaharTurn59e || 0) - (_phCtx155.turn || 0)) <= 1 &&
          /как[ао]?\s+(?:нужно|правильно|принято|надо|здороваться)/i.test(n)) { /* №155.1: единый ключ темы (politeHow = greet_scold) */
        if (!window.zaharReserveHow155) window.zaharReserveHow155 = [
          'Въ казенной линии здравствуют, {N}: «здравствуйте» или «мое почтение». Тоньше — «нижайше кланяюсь».',
          'При аппарате говорятъ: «добрый деньъ» съ указаниемъ станціи. «Приветъ» — для знакомыхъ, не для службы.',
          'У насъ пишутъ «почтеннѣйше кланяюсь», {N}, а къ дамамъ — «съ почтеніемъ».',
          'Къ старшимъ по званію — «смиренно прошу выслушать». Ко всемъ прочимъ — «будьте любезны».',
          'Начало депеши — «Здравствуйте, господа!», а конецъ — «съ совершеннымъ почтеніемъ».'
        ];
        var _phP155 = null;
        try { if (window.ZAHAR_PHRASES && Array.isArray(window.ZAHAR_PHRASES.ZAHAR_POLITE_HOW_190) && window.ZAHAR_PHRASES.ZAHAR_POLITE_HOW_190.length) _phP155 = window.ZAHAR_PHRASES.ZAHAR_POLITE_HOW_190; } catch (ePhP155) {} /* №155.1: канонический пул вежливости прежде резерва */
        return femizeOut(fillN11(pick(_phP155 || window.zaharReserveHow155)));
      }
    } catch (ePh155) {}
    var _f048 = n.split(' ')[0];
      if (/^(здравству|здравия|добрый|доброе|доброй|привет|приветствую|мо[еи] почтен)/.test(n) || (_f048 && _f048.length >= 4 && (lev(_f048, 'привет') <= 1 || lev(_f048, 'приветствую') <= 2 || lev(_f048, 'здравствуйте') <= 2 || lev(_f048, 'здравия') <= 1))) {
        var _tn7 = (typeof tryName === 'function') ? tryName(q) : null;
        if (_tn7) {
          /* №59.7: «привет я Анна» — имя ловится и записывается до приветственного ответа */
          FRAME.greeted = true;
          FRAME.done = true;
          return nameReply(_tn7);
        }
        if (/^привет/.test(n)) { FRAME.greeted = true; /* №113 ч.2-6: по довѣрію — приветъ по-приятельски, не строгая отповедь */
          var _pG113 = null; try { if (window.ZAHAR_PROFILE && window.ZAHAR_PROFILE.get) _pG113 = window.ZAHAR_PROFILE.get(); } catch (eP113a) { _pG113 = null; }
          if (_pG113 && _pG113.trust >= 4 && _pG113.visits >= 2 && (!_pG113.manner || _pG113.manner.rude === 0)) return fill(prePick103(PRIV11));
          window.zaharTopicCtxWrite('politeHow', null, 'chat'); /* №155: следъ отповеди — «какъ нужно» на слѣдующемъ ходѣ */
          return fill('Приветствую, {A}. При казенной линии так не приветствуют — извольте «здравствуйте». С какой станции депеша?'); }
        if (FRAME.greeted) return fill('Ваши приветствия слышу, {A}. С какой станции депеша пишете?');
        FRAME.greeted = true;
        return fill('Здравия желаю и вам, {A}! Телеграф Барнаул готов к приему сообщения. С какой станции депеша?');
      }
      /* 48: станция по имени — принимается любая */
      var _stm48 = n.match(/(?:со|с|из|от)?\s*станци[ияи]\s+([а-яё\-]{3,})/);
      if (!_stm48) _stm48 = n.match(/^(?:с|со|из|от)\s+([а-яё\-]{3,})$/);
      if (_stm48) {
        FRAME.done = true; FRAME.station = true;
        if (typeof window.zaharSetStation === 'function') window.zaharSetStation(_stm48[1]);
        return fill('Принято, {A}: станція ' + _stm48[1] + '. Депеши с нея теперь проходятъ. Ну, извольте — слушаю.');
      }
      /* №88: словарная депеша рамку минует — на честный разборъ ниже */
      var _dictPass88 = false;
      try {
        var _n88 = String(n);
        if (!/станц|(^|\s)(я|мы)\s+(из|от|со|с)\s+/.test(_n88)) {
          var _w88 = _n88.toLowerCase().replace(/[^а-яёa-z0-9\s-]/g, ' ').split(/\s+/).filter(function (x) { return x.length >= 4; });
          if (/^(что\s+такое|что\s+это|кто\s+такой|растолкуй|объясни|расскажи\s+(?:про|о))/.test(_n88) && _w88.length) _dictPass88 = true;
          if (!_dictPass88 && _w88.length && _w88.length <= 4) {
            var _E88 = (typeof ENTRIES !== 'undefined' && ENTRIES) ? ENTRIES : null;
            if (_E88) {
              if (!window.ZAHAR_DICT_SET88) {
                window.ZAHAR_DICT_SET88 = {};
                for (var _i88 = 0; _i88 < _E88.length; _i88++) {
                  var _hw88 = String(_E88[_i88].w || '').toLowerCase().split(/[\s,;/]+/)[0].replace(/[^а-яёa-z0-9]/g, '');
                  if (_hw88.length >= 4) { window.ZAHAR_DICT_SET88[_hw88] = 1; window.ZAHAR_DICT_SET88[_hw88.replace(/[ъь]$/, '')] = 1; }
                }
              }
              for (var _j88 = 0; _j88 < _w88.length; _j88++) {
                var _q88 = _w88[_j88];
                if (window.ZAHAR_DICT_SET88[_q88] || (_q88.length > 4 && window.ZAHAR_DICT_SET88[_q88.slice(0, -1)]) || (_q88.length > 5 && window.ZAHAR_DICT_SET88[_q88.slice(0, -2)]) || /^тихон[ауеыъ]?$/.test(_q88) || /^игнат[ауеыъ]?$/.test(_q88)) { _dictPass88 = true; break; } /* №116-2b: Тихонъ/Игнатъ со падежами — рамку минуютъ */
              }
            }
          }
        }
      } catch (e88) {}
      if (_dictPass88) { FRAME.done = true; FRAME.station = true; try { if (typeof window.zaharSetStation === 'function') window.zaharSetStation('Барнаулъ'); } catch (e88b) {} return null; }
      /* №107: имя-байпас — вопросъ о названии не депеша, рамка не дѣлаетъ deny */
      if (/как(?:ого)?\s+(?:зовут|звать)|звать-величать|кто\s+вы/i.test(n)) { return null; }
      /* №111: станція въ тетради — рамка сдана безъ допроса */
      try { if (typeof zaharStationKnown11 === 'function' && zaharStationKnown11()) { FRAME.done = true; return null; } } catch (eG111) {}
      FRAME.deny++;
      if (FRAME.deny === 1) return fill('А как же вы мне сейчас телеграфируете, {A}? Для депеши нужна станция — с какой пишете?');
      if (FRAME.deny === 2) return fill('Шутить изволите? Депеши безъ подписи станции не проходят. Буду звать васъ незнакомцемъ, покуда не изволите назваться и станцію назвать.');
      FRAME.done = true;
      return null;
    }
    if (/я\s+из\s+барнаул/.test(n) && !FRAME.lands) {
      FRAME.lands = true;
      return fill('Странно, {A}: станція здѣсь одна, я при ней стою — стало быть, вы либо при линіи, либо отъ конторы Сухова. Такъ и запишу. Ну, извольте — слушаю.');
    }
    return null;
  }
  /* ===== №44: «сударыня» послойно — одна точка на выходе ===== */
  function femizeOut(s) { if (s === null || s === undefined) return s;
    if (window.ZAHAR_USER_GENDER !== 'f') {
      /* №59.9г: полъ не ведомъ — выводимъ изъ имени (страничная переменная embed'а или тетрадка) */
      var _nmF = window.ZAHAR_USER_NAME;
      if (_nmF && NAME_LIST_SET[norm(_nmF)] === 'f') window.ZAHAR_USER_GENDER = 'f';
      else return s;
    }
    var out = String(s == null ? '' : s);
    var map = [['сударём','сударынёй'],['сударем','сударынёй'],['сударя','сударыню'],['сударю','сударыне'],['сударей','сударыней'],['сударь','сударыня']];
    for (var i = 0; i < map.length; i++) out = out.split(map[i][0]).join(map[i][1]);
    try { if (out !== String(s == null ? '' : s) && typeof window.__zaharBus2Mark126 === 'function') window.__zaharBus2Mark126('fem'); } catch (eF126) {} /* №126: узелъ Шины 2 */
    return out.replace(/ {2,}/g, ' ');
  }
  /* №103 эт.6: полъ — страж на выходахъ внешней двери; строки только, обещанія мимо */
  function _fz103(v) { try { return (typeof v === 'string') ? femizeOut(v) : v; } catch (eF103) { return v; } }
  /* ===== №44: пулы лора ===== */
  var LORE = {
    tihon: ['Тихонъ Дмитріевичъ? Охотникъ-промысловикъ, летъ пятидесяти: баекъ не перечесть, каждую зорю встрѣчаетъ въ тайгѣ. Весной обещалъ взять меня на глухариный токъ — ружья у меня покуда нѣтъ, коплю. А въ спорахъ мы живемъ: я по физикѣ, онъ по былямъ.'],
    traktir: ['Трактиръ --.. .- .--. --- .-- . -.. -. -.-- .--- тамъ рога марала надъ буфетомъ, каминъ изъ дикого камня, шулюмъ наваристый на огнѣ. Охотники тамъ собираются, половой Игнатъ — дело знаетъ.'],
    myu: ['М.Ю. — авторъ «Славнаго прошлого въ дымѣ папиросъ» — инкогнито: никто и никогда его не виделъ. Охотой я увлекся по прочтеніи ево книжки: захаживаю къ промысловикамъ въ трактиръ, байки слушаю. Однажды пришла телеграмма на имя М.Ю. — забралъ какой-то незнакомецъ, лица я и не разсмотрѣлъ.'],
    lines: ['Линии наши знатные: Томскъ, Бійскъ, Кузнецкъ, Новониколаевскъ, Камень-на-Оби, Омскъ, Тара, Тюмень, Тобольскъ, Курганъ, Ялуторовскъ, Красноярскъ, Иркутскъ. А дальше — Имперія: Петербургъ, Москва, Кіевъ, Харьковъ, Одесса, Варшава, Рига, Казань, Екатеринбургъ, Пермь, Оренбургъ, Астрахань.'],
    interests: ['Аппаратъ Юза — моя гордость: сорокъ знаковъ въ минуту принимаю. А ежели отвлечься — фантастику читаю: Вернъ, Уэллсъ. Мечтаю объ утиной охотѣ, какъ въ разсказахъ М.Ю., а покуда — удочка, грибы да ягоды съ родителями.']
  };
  function loreReply(n) {
    /* №59.9и: приглашенье къ трактиру сквозь лоръ не проходитъ — стражъ вверху */
    if (/трактир|трактиръ/.test(n) && /(пойдем|пошли|сходим|идем|передумал|не\s+пойдем)/.test(n) && !/иркутской|называ|улиц/.test(n)) return null;
    if (/(?:(?:^|[^а-я])тихон)/.test(n)) {
      /* №114-3.1а: товары/мѣсто Тихона — не общая визитка; къ guard71 (дары тайги, Старый базаръ) */
      try {
        if (/(?:продает|продаёт|торгует|снабжает|(?:^|[^а-я])товар)/i.test(n)) {
          var _gt114 = (typeof zaharGuard71Answer === 'function') ? zaharGuard71Answer(n) : null;
          if (_gt114) return _gt114;
        }
        if (/(?:гд[еѣ]|найти|искать|базар|рынок|ряды)/i.test(n)) return null;
      } catch (eT114a) {}
      return fill(pick(LORE.tihon));
    }
    /* №59.9г: послѣ улицы «какъ онъ называется» — морзе-названіе трактира */
    if (loreReply._street && /называ|назван/.test(n)) { loreReply._street = false; return fill(pick(LORE.traktir)); }
    if (/улиц|адрес/.test(n) && /трактир|шулюм|(?:(?:^|[^а-я])дианы)/.test(n)) { loreReply._street = true; return 'На улицѣ .-.-..-.--...-.-.-.---, {N}, тамъ отдѣльное зданіе, мимо не пройдете.'; }
    /* №59.9я: разсказъ/утро о трактире — дорога къ раннему стражу, не въ лоръ */
    if (/трактир|шулюм/.test(n) && /(?:(?:^|[^а-я])(расскаж|разскаж|раскаж|рассаж|описан|что за трактир|какой трактир|утро|утречк|поутру))/.test(n)) return null;
    if (/трактир|шулюм|(?:(?:^|[^а-я])дианы)/.test(n)) return fill(pick(LORE.traktir));
    if (/(?:^|[^а-яё])м\.?\s*ю(?:[^а-яё]|$)|инкогнито/.test(n)) return fill(pick(LORE.myu));
    if (/какие станци|станци.*(знаешь|список)/.test(n)) return fill(pick(LORE.lines));
    if (/интерес|увлек|любимое дело/.test(n)) return fill(pick(LORE.interests));
    return null;
  }

function tryName(raw) {
    var s = String(raw || '').replace(/[.,!?;:«»"]+$/, '').trim();
    var m = s.match(/^меня\s+(.+?)\s+(?:звать|зовут)(?![а-яё])/i) ||
            s.match(/^а?\s*(?:меня\s+зовут|мо[еиё]\s+имя\s*[—–-]*|моя\s+фамилия|(?:звать|зовут)\s+меня)\s+(.+)$/i) ||
            /* 41: обратный порядок — «имя мое Максим», в том числе с тире */
            s.match(/^имя\s+мо[еиё]\s*[—–-]?\s*(.+)$/i);
        /* №59.7в: «меня зовут X» въ серединѣ депеши — «здравствуй меня зовут Анна» */
    if (!m) {
      var mz8 = s.match(/(?:^|[^а-яё])меня\s+(?:зовут|звать)\s+(.+?)[\s.!]*$/i) ||
                s.match(/(?:^|[^а-яё])(?:зовут|звать)\s+меня\s+(.+?)[\s.!]*$/i) ||
                /* №126: «а меня Максимъ» — уточненіе имени по прогретой шинѣ (живой вопросъ имени на предыдущемъ ходѣ) */
                (window.__zaharAskedName126 && (Date.now() - window.__zaharAskedName126) < 120000 ? s.match(/(?:^|[^а-яё])(?:а\s+)?меня\s+([а-яёіѣ]{2,12})\s*[.!]*$/i) : null);
      if (mz8) {
        var _w8 = norm(mz8[1].split(/\s+/)[0]);
        if (_w8.length >= 3 && !NAME_STOP[_w8]) m = mz8;
      }
    }
/* 44: голое «я X» — только если X из списка имен; иначе имени нет */
    if (!m) {
      var mb = s.match(/^я\s+([а-яё]+)[.!]?$/i);
      /* №59.7г: ранній выход снятъ — хвостовое представленье «привет я Анна» доезжаетъ */
      /* №59.8: охрана mb — безъ «я X» съ начала mb пустъ, mb[1] не читать, хвостъ живетъ */
      if (mb) {
        var _mx50 = norm(mb[1]);
        if (NAME_LIST_SET[_mx50] || (mb[1].charAt(0) === mb[1].charAt(0).toUpperCase() && _mx50.length >= 3 && !NAME_STOP[_mx50])) m = mb;
      }
    }
    /* №59.7: представление не с начала депеши — «привет я Анна», «это Максим» */
    if (!m) {
      var mx7 = s.match(/(?:^|[^а-яё])(?:я|это|а\s+я)\s+([а-яё]+)[\s.!]*$/i);
      if (mx7) {
        var _vg7 = ' хочу буду был была есть живу служу думаю знаю вижу слышу читаю люблю рыбачу работаю хожу спрашиваю пишу согласен готов устала занята больна согласна свободна рада уверена готова так тут здесь там все все не ну из с на за к в у про и а заболеваю заболел болею болит ломит';
        var _mx7w = norm(mx7[1]);
        var _ok7 = NAME_LIST_SET[_mx7w] || (_mx7w.length >= 3 && !NAME_STOP[_mx7w] && (' ' + _vg7 + ' ').indexOf(' ' + _mx7w + ' ') < 0);
        if (_ok7) m = mx7;
      }
    }
    if (!m) return null;
    var words = m[1].replace(/[.,!?;:«»"]+$/g, '').split(/\s+/).filter(Boolean);
    /* 41: тире — не имя */
    words = words.filter(function (w) { return !/^[—–-]+$/.test(w); });
    /* эт.12з: хвостовое приветствие срезаемъ до проверки имени — «меня зовутъ Кирилл привет» */
    words = words.filter(function (w) { return !/^(?:привет|приветствую|здравству[а-яё]*|здравия|добры[йяе]\s*(?:ден|день|утро|вечер|ноч[а-яё]*)|доброе\s+утро|доброй\s+ноч[а-яё]*|hello|hi)$/i.test(String(w || '').trim()); });
    if (!words.length) return null;
    if (!words.length) return null;
    /* 19: «меня Максимом звать» — творительный падеж сводим к именительному */
    if (/звать/i.test(s)) {
      words = words.map(function (w) {
        var lw = w.toLowerCase();
        var nw = lw.replace(/(ом|ем|ым|им)$/, '');
        if (nw !== lw) return nw.length >= 3 ? nw : lw;
        nw = lw.replace(/(ою|ею|ой|ей)$/, '');
        if (nw !== lw && nw.length >= 3) {
          return /[аяоие]$/.test(nw) ? nw + 'я' : nw + 'а';
        }
        return lw;
      });
    }
    var first = norm(words[0]);
    if (first.length < 3 || NAME_STOP[first]) return null;
    if (/^(как|что|кто|где|когда|почему|зачем|сколько|какой|какая|какие|такой|тихон|семен|захар|кажется|заболел)$/.test(first)) return null;
    if (/л$/.test(first) && !NAME_LIST_SET[first] && !/^(павел|кирил|кирилл|михаил|даниил|гавриил|ангел|самуил)$/.test(first)) return null;
    var _g44 = NAME_LIST_SET[first]; /* №75: пол ставится по списку всегда, прежній не переживаетъ смену имени */
    if (_g44) window.ZAHAR_USER_GENDER = _g44;
    var out = [];
    for (var i = 0; i < words.length && i < 2; i++) {
      var w = words[i].replace(/[.,!?;:«»"]+$/g, '');
      if (i === 1) {
        var w2 = norm(w);
        if (w2.length < 4 || NAME_STOP[w2] || /^(работаю|учусь|жив|родил|в|из|лет|года|год)$/.test(w2)) break;
      }
      out.push(w);
    }
    if (!out.length) return null;
    var nice = out.map(cap).join(' ');
    if (!window.ZAHAR_USER_GENDER) {
      var f1 = norm(out[0]), f2 = out[1] ? norm(out[1]) : '';
      if (/вна$|чна$|ична$/.test(f2) || (/ая?$/.test(f1) && !/лья$/.test(f1))) window.ZAHAR_USER_GENDER = 'f';
      else window.ZAHAR_USER_GENDER = 'm';
    }
    return nice;
  }
  function recallName() {
    /* №59.8: тетрадка — первый доводъ, журналъ — запасъ (послѣ перезагрузки имя честно) */
    try {
      var _nbR = (window.zaharMemory && window.zaharMemory().notebook.name) || '';
      /* №59.9о: тетрадка канонична, но сомнительное имя лечится страничнымъ */
      /* №62: тетрадка канонична — страничная память тетрадку не перебиваетъ */
      if (_nbR && !COMP_BADNAME.test(norm(_nbR))) {
        if (!window.ZAHAR_USER_NAME || norm(window.ZAHAR_USER_NAME) !== norm(_nbR)) window.ZAHAR_USER_NAME = cap(_nbR);
      } else if (window.ZAHAR_USER_NAME && _nbR && COMP_BADNAME.test(norm(_nbR))) {
        try {
          if (window.zaharMemory && window.zaharMemory() && window.zaharMemory().notebook) {
            window.zaharMemory().notebook.name = window.ZAHAR_USER_NAME;
            if (typeof window.zaharSaveNotebook === 'function') window.zaharSaveNotebook();
          }
        } catch (eN59) {}
      }
    } catch (eR8) {}
    if (window.ZAHAR_USER_NAME)
      return 'Вы изволили представиться: ' + String(window.ZAHAR_USER_NAME).replace(/\S+/g, function (w) { return cap(w); }) + '. Память у меня казенная — ничего не теряется.'; /* №107 п.5: отчество съ заглавной */
    return 'Имени вашего я не слыхал, ' + addr() + '. Представьтесь — и буду звать по имени.';
  }
  function nameReply(name) {
    /* эт.12б: служебные слова не имена — «ТЕТРАДЬ» не записывается гостем */
    if (/^(?:тетрад|сводк|роспис|дось|столб|кл[еѣ]в|совет|погод)/.test(String(name || '').toLowerCase())) return null;
    /* эт.12д: конструкция «меня зовутъ X» / «моё имя X» — имя после конструкции */
    var _nmEx189 = String(name || '').trim();
    var _mmName189 = _nmEx189.match(/(?:меня\s+зовут|зовут\s+меня|мо[её]\s+имя|я\s+—|я\s+есть)\s+([а-яёіѣ]+(?:\s+[а-яёіѣ]+(?:вич|евич|ична|инична|евна|овна|вна))?)\s*$/i);
    if (_mmName189) _nmEx189 = _mmName189[1];
    /* №72: экзотическое имя переспрашиваю — не оговорка ли; повторенное имя принимаю */
    var _fN72 = norm(String(_nmEx189).split(/\s+/)[0]);
    /* №113: вопросныя слова не имя — «как меня зовут помнишь» не записывается */
    if (/^(помнишь|помните|знаешь|знаете|как|что|меня|зовут|тебе|тебя|имя|какое)$/.test(_fN72)) {
      if (window.ZAHAR_USER_NAME) return 'Вы изволили представиться: ' + String(window.ZAHAR_USER_NAME).replace(/\S+/g, function (w) { return cap(w); }) + '. Память у меня казенная — ничего не теряется.'; /* №130-3: отчество съ заглавной */
      return 'Имени вашего я не слыхал, ' + addr() + '. Представьтесь — и буду звать по имени.';
    }
    /* эт.12в №189а: «Максимъ» при записанном «Максимъ Юръевичъ» — подтверждение, не перезапись */
    try {
      var _prevN189 = window.ZAHAR_USER_NAME;
      if (_prevN189) {
        var _nN189 = norm(String(name).split(/\s+/)[0]);
        var _nP189 = norm(_prevN189);
        if (_nP189 !== _nN189 && _nP189.indexOf(_nN189 + ' ') === 0) {
          return 'Такъ въ тетрадкѣ и значится: ' + _prevN189 + '. Память казенная — ничего не теряется.';
        }
      }
    } catch (eN189) {}
    /* эт.12в №189а: служебныя глаголы не имена */
    if (/(?:^|\s)(живу|живец|работаю|пью|буду|хочу|пойду|иду|сплю|хожу|сижу|стою)(?:\s|$)/i.test(String(name || '').toLowerCase())) return null;
    var _seen72 = window.__zaharNamePrev72 === norm(name);
    window.__zaharNamePrev72 = norm(name);
    if (!NAME_LIST_SET[_fN72] && !_seen72) {
      /* эт.12д: fuzzy-имя — «кирил» → «кириллъ»: принимаетъ безъ переспроса, если рядомъ ходовое */
      var _near189 = (typeof zaharNameNear81 === 'function') ? zaharNameNear81(_fN72) : null;
      if (_near189) {
        name = _near189.charAt(0).toUpperCase() + _near189.slice(1);
        _fN72 = norm(name);
      } else {
      /* №74 (П5г): переспросъ ставитъ буферъ — «ДА» на следующий ходъ записываетъ имя */
      try {
        var _Gn74 = window.__zahar73 || (window.__zahar73 = { thread: null, left: 0, alt: 0, used: [], tikhN: 0, pending: null, mode: null, age: null });
        _Gn74.pending = String(_nmEx189).split(/\s+/)[0].charAt(0).toUpperCase() + String(_nmEx189).split(/\s+/)[0].slice(1);
        _Gn74.mode = 'rare'; _Gn74.pendTick = (window.__zaharTurn59e || 0);
      } catch (eNP74) {}
      }
      return fill(pick(['Васъ зовутъ {X}? Позвольте переспросить: имя редкое — не оговорка ли?', 'Не слыхалъ такого имени, {N}... васъ зовутъ {X}? Повторите — и запишу.', 'Переспрошу на всякій случай: {X} — такъ и записать?'])).replace(/\{X\}/g, name);
    }
    /* №59.8: прежнее имя — тетрадка первымъ, журналъ запасомъ */
    var prev45 = window.ZAHAR_USER_NAME;
    try {
      var _nbP = (window.zaharMemory && window.zaharMemory().notebook.name) || '';
      if (!prev45 && _nbP && !COMP_BADNAME.test(norm(_nbP))) prev45 = _nbP;
    } catch (eP8) {}
    var same45 = prev45 && norm(prev45) === norm(name);
    var _capName189 = String(name || '').trim().split(/\s+/).map(function (w) { return w.charAt(0).toUpperCase() + w.slice(1); }).join(' ');
    if (typeof rekeyFrom === 'function') { try { window.ZAHAR_PROFILE.rekeyFrom(prev45); } catch (eRk189) {} }
    window.ZAHAR_USER_NAME = _capName189;
    /* №59.7в + №75: при перезаписи имени пол пересобирается помощникомъ — «сударыня» отъ Анны въ Максима не переживаетъ */
    zaharSetGender74(_capName189);
    /* 39: имя и в общую тетрадку — переживет перезагрузку */
    if (typeof window.zaharSetName === 'function') { try { window.zaharSetName(_capName189); } catch (e) {} }
    try { window.__zaharNameJustSet = Date.now(); } catch (eNmJust189) {}
    lastCounter = true;
    if (same45) return 'Помню: имя въ журнале съ прошлой бесѣды, ' + _capName189 + '! ' + counterText();
    return prev45
      ? 'Записалъ, ' + _capName189 + ': буду звать васъ ' + _capName189 + ', а прежнее имя (' + prev45 + ') изъ тетрадки выпишу. ' + counterText()
      : 'Приятно познакомиться, ' + _capName189 + '! Записал в тетрадку — память депешная, цепкая. ' + counterText();
  }
  function detectGender(q) {
    if (window.ZAHAR_USER_GENDER) return;
    var low = String(q || '').toLowerCase();
    if (/слыхала|видела|работала|(?:(?:^|[^а-я])жила)|родилась|проживала|продавала|(?:(?:^|[^а-я])думала)|мечтала|писала|(?:(?:^|[^а-я])говорила)|считала|была(?![а-я])/.test(low))
      window.ZAHAR_USER_GENDER = 'f';
    else if (/(?:(?:^|[^а-я])слыхал(?![а-я]))|(?:(?:^|[^а-я])видел(?![а-я]))|работал(?![а-я])|(?:(?:^|[^а-я])жил(?![а-я]))|родился|(?:(?:^|[^а-я])был(?![а-я]))/.test(low))
      window.ZAHAR_USER_GENDER = 'm';
  }

  /* ---------- встречные вопросы с запоминанием темы ---------- */
  var COUNTERS = [
    { q: 'А вы кроме депеш чем занимаетесь, {N}?', topic: 'job' },
    { q: 'Как вам Барнаул наш, {N} — по нраву?', topic: 'barnaul' },
    { q: 'Слыхали вы о нельме, {N}? Лучшая рыба в Оби, серебром отливающая.', topic: 'dictword', dyn: true },
    { q: 'Как слышно у вас, {N}? Помехи не грызут линию?', topic: 'kray' },
    { q: 'А вы чай горячий нынче отведали, {N}? Самовар у меня не зря топится.', topic: 'tea' }
  ];
  var lastCounter = false, counterTopic = null, askNameDone = false, askAgeDone = false, lastTopic = null, awaitingJob = false, counterCd45 = 0;
  window.zaharJobOff172 = function(){ try { awaitingJob = false; } catch (eJO172) {} };
  var noCounterOnce = false;
  var lastTopic59 = null; /* 59.9ч: нить разговора */
  var lastFish59 = null; /* №59.9х: послѣдняя рыба — для «онъ клюетъ?» */
  var lastTopicTick59 = 0; /* №59.9и: свежесть темы — три хода */
  /* №59.9г: случайное слово изъ словаря — вместо навязчивой нельмы */
  function pickDictWord() {
    try {
      var _D = (typeof ZAHAR_DICT_FILE !== 'undefined' && ZAHAR_DICT_FILE && ZAHAR_DICT_FILE.length) ? ZAHAR_DICT_FILE : (window.ZAHAR_DICT_FILE || null); /* №59.9л: словарь объявлен константой — на window не вешается */
      if (!_D || !_D.length) return null;
      var _last = counterText._word || null;
      var _cands = [];
      for (var _di = 0; _di < _D.length; _di++) {
        var _e = _D[_di];
        if (!_e || !_e.w) continue;
        if (_last && String(_last.w).toLowerCase() === String(_e.w).toLowerCase()) continue;
        _cands.push(_e);
      }
      if (!_cands.length) return null;
      return __zDeck156(_cands);
    } catch (eD) { return null; }
  }
  function counterText() {
    /* №130: единый страж добавки — встречный вопросъ не чаще одного на три хода */
    try { counterText._cnt = (counterText._cnt || 0) + 1; if (counterText._lt != null && counterText._cnt - counterText._lt < 3) return ''; counterText._lt = counterText._cnt; } catch (eCT130) {}
    var c;
    /* №107: возраст — прежде темъ, разъ за визитъ (механика №87, канон AGEQX101) */
    try {
      if (window.ZAHAR_USER_NAME && !askAgeDone && !window.__zaharAgeAsked110) {
        var _nbA = (typeof window.zaharMemory === 'function' ? (window.zaharMemory() || {}) : {});
        if (_nbA && _nbA.notebook && _nbA.notebook.age == null) {
          askAgeDone = true; lastCounter = true; try { window.__zaharAgeAsked110 = true; } catch (eA110c) {}
          try { window.__zaharAgeAsked = true; } catch (eAgeQ133) {}
          var AQ11 = ['А позволите ли узнать, {N}: что за лѣта вашія? Въ тетрадку запишу.','Позвольте осведомиться, {N}: сколькихъ годовъ? Къ вежливости.','Не погрешу ли, {N}: сколько лѣтъ? Въ тетрадку — по чину.','Любопытно бы знать, {N}: сколько вамъ годовъ?'];
          return fill(__zDeck156(AQ11));
        }
      }
    } catch (eAge11) {}
    if (!window.ZAHAR_USER_NAME && !askNameDone) { askNameDone = true; counterTopic = null; lastCounter = true; return 'Как вас величать, кстати?'; }
    /* №59.7: полка использованных тем въ тетрадке — нельма не возвращается каждый ход */
    try {
      var _nbC = (typeof window.zaharMemory === 'function' ? (window.zaharMemory() || {}) : {});
      if (_nbC.notebook) {
        var _used = Array.isArray(_nbC.notebook.counters) ? _nbC.notebook.counters.slice() : [];
        var _free = [];
        for (var _i = 0; _i < COUNTERS.length; _i++) if (_used.indexOf(COUNTERS[_i].topic) < 0) _free.push(_i);
        if (!_free.length) { _nbC.notebook.counters = []; _free = COUNTERS.map(function (_, j) { return j; }); }
        var _ci = __zDeck156(_free);
        counterText._last = _ci;
        c = COUNTERS[_ci];
        if (c && c.dyn) {
          var _dwC = pickDictWord();
          if (_dwC) { counterText._word = _dwC; c = { q: 'Слыхали вы о словѣ «' + hardSign(_dwC.w) + '», {N}? Ежели слыхали — темъ лучше, растолкую по новой.', topic: 'dictword' }; }
        }
        if (_used.indexOf(c.topic) < 0) _used.push(c.topic);
        _nbC.notebook.counters = _used;
        if (typeof window.zaharSaveNotebook === 'function') { try { window.zaharSaveNotebook(); } catch (eC2) {} }
        counterTopic = c.topic;
        lastCounter = true;
        return fill(c.q);
      }
    } catch (eC0) { warn('полка тем недоступна: ' + eC0); }
    var _ci2 = __zDeckIdx156(COUNTERS);
    if (COUNTERS.length > 1 && _ci2 === counterText._last) _ci2 = (_ci2 + 1) % COUNTERS.length;
    counterText._last = _ci2;
    c = COUNTERS[_ci2];
    if (c && c.dyn) {
      var _dwC2 = pickDictWord();
      if (_dwC2) { counterText._word = _dwC2; c = { q: 'Слыхали вы о словѣ «' + hardSign(_dwC2.w) + '», {N}? Ежели слыхали — темъ лучше, растолкую по новой.', topic: 'dictword' }; }
    }
    counterTopic = c.topic;
    lastCounter = true;
    return fill(c.q);
  }
  function maybeCounter(s) {
    try { if (window.__zaharDictAns96) { window.__zaharDictAns96 = false; return s; } } catch (eMc97) {}
    if (lastCounter) { lastCounter = false; return s; }
    if (noCounterOnce) { noCounterOnce = false; return s; }
    if (counterCd45 > 0) { counterCd45--; return s; }
    if (/\?/.test(s)) return s; /* №59.9т: вопрос уже есть — второго не надобно */
    /* №190: деловому/торопливому гостю — встречный вопрос лишь один из двадцати */
    try {
      var _mc190 = (window.ZAHAR_PROFILE && window.ZAHAR_PROFILE.mood) ? window.ZAHAR_PROFILE.mood() : null;
      if (_mc190 && (_mc190.tempo <= -4 || _mc190.focus <= -4)) {
        if (Math.random() < 0.05) { counterCd45 = 3; try { window.__zaharTail11 = true; } catch (eMc115) {} /* №115-2a: замок хвоста при приклейкѣ встречнаго */ return s + ' ' + counterText(); }
        return s;
      }
    } catch (eC190) {}
    if (Math.random() < 0.4) { counterCd45 = 3; try { window.__zaharTail11 = true; } catch (eMc115b) {} /* №115-2b: замок хвоста при приклейкѣ встречнаго */ return s + ' ' + counterText(); }
    return s;
  }
  var NELMA_TELL = 'А зря не слыхали, {A}! Нельма — благородный сиг, лучшая рыба великой Оби: серебром в льду отливает, до солидного веса дорастает. Старожилы помнят, как нельма неводами целыми ходила; ныне ее пореже, и цена ей дороже. Уха из нее — навариста и духонна.';
  /* 40: дисциплина счетчика — узнает только ясное да/нет (границы по буквам,
     а не подстрокой: в «свиданье» больше нет «да»). Не узнал — тема ждет,
     реплика идет дальше по слою. */
  function counterReply(n) {
    if (!counterTopic) return null;
    var t = counterTopic;
    function done() { noCounterOnce = true; counterTopic = null; lastCounter = false; }
    function no() {
      return /(^|[^а-я])(нет|ни за что|не очен|так себе|мрачн|неслыхал|не слыхал|не знаю|не слышал|впервые|толко приехал|проездом|не пил|не отведал|не был|недавно)([^а-я]|$)/.test(n);
    }
    function yes(extra) {
      var re = new RegExp('(^|[^а-я])(да|ага|конечно|точно|верно|именно|растолкуй|расскажи|объясни|давай|ладно' + (extra ? '|' + extra : '') + ')([^а-я]|$)');
      return re.test(n);
    }
    if (t === 'dictword') {
      var _wdC = (counterText && counterText._word) || null;
      if (no()) { done(); counterText._word = null; return fill('Экое же слово «' + (_wdC ? String(hardSign(_wdC.w)) : 'нельма') + '» у васъ не въ ходу, {N}. На Обь выйдете — гляди, не упустите.'); }
      if (yes()) {
        done();
        if (_wdC) {
          counterText._word = null;
          try { if (typeof window.__zaharNoteTopic === 'function') window.__zaharNoteTopic(String(_wdC.w || ''), [String(_wdC.b || ''), String(_wdC.d || '')].filter(Boolean), 0, true); } catch (eT) {} /* №59.9м */
          return fill('Записывайте, {A}: ' + String(_wdC.b || '') + ' ' + String(_wdC.d || ''));
        }
        return fill(pick(NELMA_TELL));
      }
      return null;
    }
    if (t === 'nelma') {
      if (no()) { done(); return fill('Потому и толкую, {N}: на Обь выйдете — гляди, не упустите.'); }
      if (yes('слыхал|слышал|знаю|читал')) { done(); return fill(pick(NELMA_TELL)); }
      return null;
    }
    if (t === 'barnaul') {
      if (no()) { done(); return fill('Э-э, {A}, не судите строго: город на Оби, ярмарки да пристань. Глядишь, по нраву придется.'); }
      if (yes('нрав|хорош|славн')) { done(); return fill('Рад слышать, {A}! Город наш и впрямь хорош: пристань, ярмарка, Обь.'); }
      return null;
    }
    if (t === 'kray') {
      if (no()) { done(); return fill('Что ж, добро пожаловать, {N}: край у нас широкий — обживется.'); }
      if (/аппарат|телеграф|станц|служиш/i.test(n)) return null; /* эт.14 №82: стажъ — не «край» */
      if (yes('давно|долго|родил|живу|всегда|коренной')) { done(); return fill('Значит, своих же кругов человек, {A} — славно!'); }
      return null;
    }
    if (t === 'tea') {
      if (no()) { done(); return fill('Ну это поправимо, {A}: самовар не остыл. Захотите — стакан вмиг.'); }
      if (yes('отведал|пивал|попил') /* №155: «уже» изъято — «ты ѣлку уже нарядилъ» не чай */) { done(); return fill((function () { var _pT101 = ['То-то же, {A}! Без чаю и депеша не пишется.','Заварки на сегодня у меня вдоволь, {A} — заходите еще.','И славно, {A}: по горячему стакану и депеша складнее.','Чай не кофе, {A}, а полезенъ не меньше: депеши после него ровнее идутъ.','Въ самый разъ, {A}. Самоваръ у меня гораздъ накормить.']; return _pT101[Math.floor(Math.random()*_pT101.length)]; })()); }
      return null;
    }
    if (t === 'job') { done(); /* №59.9ж: приветствие — не ответ на вопрос о дѣлѣ */ if (!/(привет|здравств|(добр[а-яё]*\s+(утр|ден|вечер|ноч)|(утр|ден|вечер|ноч)[а-яё]*\s*добр[а-яё]*))/.test(n)) awaitingJob = true; return null; }
    return null;
  }

  /* ---------- пулы ---------- */
var NIGHT_GREETS = (function () { try { return (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.NIGHT_GREETS) || []; } catch (eP168) { return []; } })();
var GREETS = (function () { try { return (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.GREETS) || []; } catch (eP168) { return []; } })();
var FAREWELL = (function () { try { return (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.FAREWELL) || []; } catch (eP168) { return []; } })();
var HOW_ARE = (function () { try { return (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.HOW_ARE) || []; } catch (eP168) { return []; } })();
var HEALTH = (function () { try { return (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.HEALTH) || []; } catch (eP168) { return []; } })();
var NEWS = (function () { try { return (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.NEWS) || []; } catch (eP168) { return []; } })();
  /* №71 (21.11.2026): новостной пулъ — историческія и житейскія дѣла Барнаула.
     №75: государственныя новости (коронованіе, Ходынка) вычеркнуты — остались мирныя; анти-повторъ по кольцу (3). */
  var NEWS_71 = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.NEWS_71) || []; /* №158: разгрузка NEWS_71 — пул въ phrases */
  var NEWS_RECENT71 = [];
  /* эт.12б: сезонныя новости (черновики — на утвержденіе Максима), по 5 на пору */
  var NEWS_SEASON71 = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.NEWS_SEASON71) || {}; /* №158: разгрузка NEWS_SEASON71 — пул въ phrases */
  function newsPool71() {
    var _now71 = new Date();
    var _mo71 = _now71.getMonth() + 1;
    var _sk71 = (_mo71 === 12 || _mo71 <= 2) ? 'winter' : (_mo71 <= 5) ? 'spring' : (_mo71 <= 8) ? 'summer' : 'autumn';
    var _pool71 = NEWS_SEASON71[_sk71] || NEWS_SEASON71.winter;
    var _nq71 = String((typeof arguments[0] !== 'undefined' && arguments[0]) || '').toLowerCase();
    if (/^(?:а\s+)?(?:ещ[её]|дальше|другие)(?:\s+(?:какие|новости|вест[иѣ]|есть))?[?!.]*$/.test(String(_nq71 || '').replace(/ё/g, 'е')) && window.__zaharNewsQ71 && window.__zaharNewsQ71.length && (window.__zaharNewsT71 && ((window.__zaharTurn59e || 0) - window.__zaharNewsT71) <= 1)) {
      var _nxt71 = window.__zaharNewsQ71.shift();
      NEWS_RECENT71.push(_nxt71);
      while (NEWS_RECENT71.length > 3) NEWS_RECENT71.shift();
      window.__zaharNewsT71 = (window.__zaharTurn59e || 0);
      try { window.zaharTopicCtxWrite('news', 'news', 'chat'); } catch (eNC122v) {} /* №122в-3: дорожка новостей для «еще» */
      return _nxt71;
    }
    /* №122б-1: историческія листки NEWS_71 въ общемъ кругѣ со сезонными — чередуемъ безъ повторовъ */
    var _mix71 = _pool71.slice();
    try { NEWS_71.forEach(function (x71) { if (x71 && x71.t) _mix71.push(x71.t); }); } catch (eMix71) {}
    var _free71 = [];
    for (var _i71 = 0; _i71 < _mix71.length; _i71++) if (NEWS_RECENT71.indexOf(_mix71[_i71]) < 0) _free71.push(_mix71[_i71]);
    if (!_free71.length) { NEWS_RECENT71 = []; _free71 = _mix71.slice(); }
    var _s71 = __zDeck156(_free71);
    NEWS_RECENT71.push(_s71);
    while (NEWS_RECENT71.length > 3) NEWS_RECENT71.shift();
    try { window.__zaharNewsQ71 = _free71.filter(function (x) { return x !== _s71; }).slice(0, 4); } catch (eNQ71b) {}
    window.__zaharNewsT71 = (window.__zaharTurn59e || 0);
    try { window.__zaharExpectNews = (window.__zaharTurn59e || 0); } catch (eEN93) {} /* №93: новость от гостя — реакція на следующий ходъ */
    try { window.zaharTopicCtxWrite('news', 'news', 'chat'); } catch (eNC122v2) {} /* №122в-3: дорожка новостей — «ЕЩЕ» свѣтитъ пинъ 2 */
    return _s71;
  }

  /* 59.9д: рыбья новость — отдѣльный пулъ */
  var FISH_NEWS = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.FISH_NEWS) || []; /* №158: разгрузка FISH_NEWS — пул въ phrases */
  /* 55: договаривания без повтора + согласіе/жаль на приглашеніе */
  var EXTEND_DONE = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.EXTEND_DONE) || []; /* №158: разгрузка EXTEND_DONE — пул въ phrases */
  var REGRET55 = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.REGRET55) || []; /* №158: разгрузка REGRET55 — пул въ phrases */

  var INVITE55 = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.INVITE55) || []; /* №158: разгрузка INVITE55 — пул въ phrases */
var MOOD = (function () { try { return (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.MOOD) || []; } catch (eP168) { return []; } })();
var BORED = (function () { try { return (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.BORED) || []; } catch (eP168) { return []; } })();
var TIRED = (function () { try { return (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.TIRED) || []; } catch (eP168) { return []; } })();
var MEALS = (function () { try { return (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.MEALS) || []; } catch (eP168) { return []; } })();
  var HUNT_CARE = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.HUNT_CARE) || [];

  var HUNT_CARE_THAW = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.HUNT_CARE_THAW) || [];

  /* 59.9ч: намеренья пользователя — онъ идетъ, Захаръ желаетъ дѣлу удачи */
  var FISH_PLAN = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.FISH_PLAN) || []; /* №158: разгрузка FISH_PLAN — пул въ phrases */
  var HUNT_PLAN = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.HUNT_PLAN) || []; /* №158: разгрузка HUNT_PLAN — пул въ phrases */
  var HUNT_PLAN_THAW = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.HUNT_PLAN_THAW) || []; /* №158: разгрузка HUNT_PLAN_THAW — пул въ phrases */
    /* №148: справки о зверяхъ — «расскажи про X» сказъ даетъ, промыселъ по согласію */
    var HUNT_INFO59 = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.HUNT_INFO59) || {}; /* №158: разгрузка HUNT_INFO59 — пул въ phrases */

  /* №59.9ш: пулы по зверямъ — снасть и дробь по чину */
  var HUNT_POOLS59 = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.HUNT_POOLS59) || {}; /* №158: разгрузка HUNT_POOLS59 — пул въ phrases */
  /* №59.9ш: детектор зверя — послѣдняя «на …» безъ «не» побѣждаетъ */
  function zaharHuntAnimal59(raw) {
    var s = String(raw || '').toLowerCase().replace(/ё/g, 'е');
    var RE = [['зайц[а-я]*','заяц'],['лос[а-я]*','лось'],['медвед[а-я]*','медвѣдь'],['медвѣд[а-я]*','медвѣдь'],
      ['утк[а-я]*','утка'],['глухар[а-я]*','глухарь'],['глухор[а-я]*','глухарь'],
['тетерев[а-я]*','тетерев'],['рябчик[а-я]*','рябчик'],
      ['белк[а-я]*','белка'],['косул[а-я]*','косуля'],['кабарг[а-я]*','кабарга'],['кабан[а-я]*','кабан'],
      ['лис[уаы]','лиса'],['рыс[ьи]','рысь'],['волк[а-я]*','волк'],['собол[а-я]*','соболь'],['барсук[а-я]*','барсук'],
      ['росомах[а-я]*','росомаха'],['марал[а-я]*','марал'],['бурундук[а-я]*','бурундук'],['выдр[а-я]*','выдра'],['колонк[а-я]*','колонок']]; /* №122в-4: новыя звѣри въ детекторѣ */
    var hits = [], re = /(^|[^а-я])на\s+([а-яѣ]+)/g, m;
    while ((m = re.exec(s))) {
      var w = m[2];
      for (var k = 0; k < RE.length; k++) {
        if (new RegExp('^(' + RE[k][0] + ')$').test(w)) {
          hits.push({ a: RE[k][1], neg: /не\s+(на\s+)?$/.test(s.slice(0, m.index)) || /не\s+$/.test(s.slice(Math.max(0, m.index - 12), m.index)) });
          break;
        }
      }
    }
    if (!hits.length) return null;
    var good = [];
    for (var g = 0; g < hits.length; g++) if (!hits[g].neg) good.push(hits[g]);
    var chosen = good.length ? good[good.length - 1] : hits[hits.length - 1];
    return chosen.a;
  }
  /* №123: детектор зверя на окно — эмбед зовет через окно */
  try { window.zaharHuntAnimal59 = zaharHuntAnimal59; } catch (eHA123) {}

  var KISSET_LAMENT = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.KISSET_LAMENT) || [];

  var LOSS_LAMENT = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.LOSS_LAMENT) || [];

var MORSE = (function () { try { return (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.MORSE) || []; } catch (eP168) { return []; } })();
var WIRES = (function () { try { return (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.WIRES) || []; } catch (eP168) { return []; } })();
var NEWSPAPERS = (function () { try { return (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.NEWSPAPERS) || []; } catch (eP168) { return []; } })();
var FAIR = (function () { try { return (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.FAIR) || []; } catch (eP168) { return []; } })();
var SEASON = (function () { try { return (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.SEASON) || []; } catch (eP168) { return []; } })();
var FRIENDS = (function () { try { return (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.FRIENDS) || []; } catch (eP168) { return []; } })();
  /* 42: новые пулы - грибы, одежда, зверь, учение */
var MUSHROOMS = (function () { try { return (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.MUSHROOMS) || []; } catch (eP168) { return []; } })();
var COAT_ADVICE = (function () { try { return (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.COAT_ADVICE) || []; } catch (eP168) { return []; } })();
var COAT_MILD = (function () { try { return (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.COAT_MILD) || []; } catch (eP168) { return []; } })();

var STUDY_SELF = (function () { try { return (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.STUDY_SELF) || []; } catch (eP168) { return []; } })();
var BEAST_SELF = (function () { try { return (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.BEAST_SELF) || []; } catch (eP168) { return []; } })();
  /* 43: лор — завод закрыт в 1893-м, газета «Ясная Стезя», фантастика, науки, баранки */
var FACTORY = (function () { try { return (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.FACTORY) || []; } catch (eP168) { return []; } })();
var STEZA = (function () { try { return (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.STEZA) || []; } catch (eP168) { return []; } })();
var SCIFI = (function () { try { return (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.SCIFI) || []; } catch (eP168) { return []; } })();
var SCIENCE = (function () { try { return (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.SCIENCE) || []; } catch (eP168) { return []; } })();
var BAGEL = (function () { try { return (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.BAGEL) || []; } catch (eP168) { return []; } })();
var LEARNED = (function () { try { return (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.LEARNED) || []; } catch (eP168) { return []; } })();
var WHY_TG = (function () { try { return (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.WHY_TG) || []; } catch (eP168) { return []; } })();
var WHERE_LIVE = (function () { try { return (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.WHERE_LIVE) || []; } catch (eP168) { return []; } })();
var WHERE_FROM = (function () { try { return (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.WHERE_FROM) || []; } catch (eP168) { return []; } })();
var CITY_WHICH = (function () { try { return (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.CITY_WHICH) || []; } catch (eP168) { return []; } })();
var LANDSMAN = (function () { try { return (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.LANDSMAN) || []; } catch (eP168) { return []; } })();
var TRANSIT = (function () { try { return (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.TRANSIT) || []; } catch (eP168) { return []; } })();
var WORK_WHERE = (function () { try { return (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.WORK_WHERE) || []; } catch (eP168) { return []; } })();
var BARN_CONFIRM = (function () { try { return (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.BARN_CONFIRM) || []; } catch (eP168) { return []; } })();
var CAN_DO = (function () { try { return (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.CAN_DO) || []; } catch (eP168) { return []; } })();
var FOOD = (function () { try { return (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.FOOD) || []; } catch (eP168) { return []; } })();
var SWEET = (function () { try { return (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.SWEET) || []; } catch (eP168) { return []; } })();
var BOOKS = (function () { try { return (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.BOOKS) || []; } catch (eP168) { return []; } })();
var WRITER = (function () { try { return (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.WRITER) || []; } catch (eP168) { return []; } })();
var WORK_LIKE = (function () { try { return (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.WORK_LIKE) || []; } catch (eP168) { return []; } })();
  window.ZAHAR_WORK_LIKE_163 = WORK_LIKE; /* №163: мостъ для pre103 */
var DEEDS = (function () { try { return (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.DEEDS) || []; } catch (eP168) { return []; } })();
var ABOUT_USER = (function () { try { return (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.ABOUT_USER) || []; } catch (eP168) { return []; } })();
var JOB_TRADE = (function () { try { return (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.JOB_TRADE) || []; } catch (eP168) { return []; } })();
var JOB_RAIL = (function () { try { return (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.JOB_RAIL) || []; } catch (eP168) { return []; } })();
var JOB_FOLLOW = (function () { try { return (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.JOB_FOLLOW) || []; } catch (eP168) { return []; } })();
var AGE_REACT = (function () { try { return (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.AGE_REACT) || []; } catch (eP168) { return []; } })();
var AGE_SELF46 = (function () { try { return (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.AGE_SELF46) || []; } catch (eP168) { return []; } })();
var AGE_KID = (function () { try { return (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.AGE_KID) || []; } catch (eP168) { return []; } })();
var OLDER_YOUNGER = (function () { try { return (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.OLDER_YOUNGER) || []; } catch (eP168) { return []; } })();
var SYMPATHY = (function () { try { return (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.SYMPATHY) || []; } catch (eP168) { return []; } })();
var TEA = (function () { try { return (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.TEA) || []; } catch (eP168) { return []; } })();
  /* №189: чайная очередь — реплики по кругу, не вперемешку */
  var _teaIdx189 = -1;
  function zaharTeaPick189() {
    _teaIdx189 = (_teaIdx189 + 1) % TEA.length;
    return TEA[_teaIdx189];
  }
var APPEAR = (function () { try { return (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.APPEAR) || []; } catch (eP168) { return []; } })();
var HOBBY = (function () { try { return (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.HOBBY) || []; } catch (eP168) { return []; } })();
  /* 50: родители — живой ответ, не отписка */
  /* эт.12б: пулъ о матерѣ (утверждён Max'омъ) */
  var MOTHER = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.MOTHER) || []; /* №158: разгрузка MOTHER — пул въ phrases */
  /* эт.12б: пулъ о батюшкѣ (утверждён Max'омъ — 6 реплик прислано, вставлены все) */
  var FATHER = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.FATHER) || []; /* №158: разгрузка FATHER — пул въ phrases */
  var PARENTS = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.PARENTS) || []; /* №158: разгрузка PARENTS — пул въ phrases */

var FAMILY = (function () { try { return (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.FAMILY) || []; } catch (eP168) { return []; } })();

  /* ===== эт.12ж: пятьъ бытовыхъ пуловъ (утверждено Max'омъ дословно, 7.12.2026) ===== */
  var SIBLINGS190 = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.SIBLINGS190) || []; /* №158: разгрузка SIBLINGS190 — пул въ phrases */
  var DED_MOROZ190 = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.DED_MOROZ190) || []; /* №158: разгрузка DED_MOROZ190 — пул въ phrases */
  var SNOWMAN190 = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.SNOWMAN190) || []; /* №158: разгрузка SNOWMAN190 — пул въ phrases */
  /* эт.12з: вера — объединённая ветка (тексты brain.faith, утверждены) */
  var FAITH190 = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.FAITH190) || [];
  var MY_HOME190 = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.MY_HOME190) || []; /* №158: разгрузка MY_HOME190 — пул въ phrases */
  var FAV_COLOR190 = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.FAV_COLOR190) || []; /* №158: разгрузка FAV_COLOR190 — пул въ phrases */
  var FREEZE_CARE190 = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.FREEZE_CARE190) || []; /* №158: разгрузка FREEZE_CARE190 — пул въ phrases */
  var SHORTS = [
    [/^(да|ага|конечно|точно|верно|именно)$/, ['Так и запишем, {N}.', 'Рад слышать, {N}.', 'Так тому и быть, {N}.']],
    [/^(нет|ни за что|ни зачто)$/, ['Что ж, воля ваша, {N}.', 'И без того обойдемся, {N}.']],
    [/^(хорошо|нормально|нормал|норм|ничего|порядок|отлично|неплохо)$/, ['Славно! Депеши ваши радуют.', 'Дай Бог, чтобы и завтра так же было, {N}.', 'Ну и хвалебно. Аппарат доволен.']],
    [/^(понятно|ясно|ок|окей|понял)$/, ['Понялъ, {N}.', 'Записано, {N}.', 'Ясно, {N}.']]
  ];

  function diagReply() {
    var st = window.__zaharChatInstalled ? 'Слой болтовни встал на место' : 'Слой болтовни НЕ встал (мозг не найден)';
    var g = window.ZAHAR_USER_GENDER === 'f' ? 'сударыня' : window.ZAHAR_USER_GENDER === 'm' ? 'сударь' : 'пол еще не определил';
    return 'Связь исправна, ' + nmOr() + '! ' + VERSION + '; ' + st + '. Опечатки правлю, пол различаю, по возрасту вежливость меняю, быт знаю. ' +
      (window.ZAHAR_USER_NAME ? 'Имя ваше записано: ' + window.ZAHAR_USER_NAME + '.' : 'Имени вашего еще не слыхал — представьтесь.');
  }
  /* 43: возраст утверждением — «мне двадцать пять лет», словами и цифрами */
  function ageSet(q, n) { n = String(n || '').toLowerCase().replace(/ё/g, 'е').replace(/[ъ]/g, '');
    var m = n.match(/(?:^|[^а-я])мне\s+([а-я0-9\s]+?)\s+(?:лет|год)/);
    if (!m) return null;
    var toks = m[1].split(' ').filter(Boolean);
    var T_N = { 'двадцат': 20, 'тридцат': 30, 'сорок': 40, 'пятдесят': 50, 'шестдесят': 60, 'семдесят': 70, 'восемдесят': 80, 'девяност': 90 };
    var O_N = { 'один': 1, 'одна': 1, 'одну': 1, 'два': 2, 'две': 2, 'три': 3, 'четыре': 4, 'пят': 5, 'пять': 5, 'шест': 6, 'шесть': 6, 'сем': 7, 'семь': 7, 'восем': 8, 'восемь': 8, 'девят': 9, 'девять': 9, 'одиннадцат': 11, 'двенадцат': 12, 'тринадцат': 13, 'четырнадцат': 14, 'пятнадцат': 15, 'шестнадцат': 16, 'семнадцат': 17, 'восемнадцат': 18, 'девятнадцат': 19 };
    var total = null, ones = null;
    for (var i = 0; i < toks.length; i++) {
      var w = toks[i];
      if (/^\d+$/.test(w)) { total = parseInt(w, 10); continue; }
      if (T_N[w] != null) total = T_N[w];
      else if (O_N[w] != null) ones = O_N[w];
    }
    if (total == null) return null;
    if (ones != null && total % 10 === 0) total += ones;
    if (total < 5 || total > 120) return null;
    window.ZAHAR_USER_AGE = total;try{var _nb87=(typeof zaharMemory==='function')?zaharMemory():null;if(_nb87&&_nb87.notebook){_nb87.notebook.age=total;if(typeof zaharSaveNotebook==='function')zaharSaveNotebook();}}catch(_e87){}
    return 'Записал в тетрадку, ' + nmOr() + ': вам ' + total + '. Теперь и вежливость моя по возрасту выправится.';
  }
  function ageRun(q, n) {
    try { window.__zaharAgeAsked = true; } catch (eAgeQ189) {}
    /* №72: «сколько мне летъ» — вспоминаю тетрадку; голыя цифры («мне 43») — записываю */
    if (/(скол|какого|какой|каких).{0,16}(мне|у меня)/.test(n) && !/\d/.test(n) && !/тебе|тебя|у тебя|(?:(?:^|[^а-я])тво[йяеимх])|(?:(?:^|[^а-я])вам)|(?:(?:^|[^а-я])ваш)|захар/.test(n)) {
      var _myA72 = window.ZAHAR_USER_AGE || ((window.ZAHAR_PROFILE && typeof window.ZAHAR_PROFILE.get === 'function') ? (Number(window.ZAHAR_PROFILE.get().age) || 0) : 0);
      if (_myA72) return fill(pick(['Въ тетрадке у меня записано: вамъ {AGE}, {N}. Такъ вы о себѣ докладывали.', 'Помню, {N}: {AGE} вамъ. Тетрадка не врѣтъ.'])).replace(/\{AGE\}/g, numWords(_myA72) + ' ' + yearWord(_myA72));
      window.__zaharAgeAsked = true;
      return fill(pick(['Не припомню, {N}, чтобы вы о томъ докладывали. Извольте доложить — запишу въ тетрадку.', 'Въ тетрадке о вашемъ возрастѣ пусто, {N}. Извольте доложить — запишу.']));
    }
    var m = n.match(/(\d+)\s*(лет|год|года|годов)/);
    var ageNum = null, age;
    if (m) { ageNum = +m[1]; }
    else {
      var wm = n.match(/(двадцат|тридцат|сорок|пятдесят|шестидесят|семидесят|восемьдесят|девяност)/);
      if (wm && TENS_NUM_NORM[wm[1]]) ageNum = TENS_NUM_NORM[wm[1]];
      if (ageNum === null) { var _md72 = n.match(/(?:мне|возраст|уже)?\s*(\d{1,2})\s*$/); if (_md72) { var _an72 = +_md72[1]; if (_an72 >= 5 && _an72 <= 99) ageNum = _an72; } }
    }
    if (ageNum !== null) {
      window.ZAHAR_USER_AGE = ageNum;
      try { window.__zaharAgeAsked = true; } catch (eAgeF189) {}
      try { if (window.ZAHAR_PROFILE && typeof window.ZAHAR_PROFILE.notePerson === 'function') window.ZAHAR_PROFILE.notePerson('', '', ageNum, '', ''); } catch (eNB112) {}
      age = numWords(ageNum) + ' ' + yearWord(ageNum);
      if (ageNum <= 14) return fill(pick(AGE_KID)).replace(/\{AGE\}/g, age);
      var _r112 = fill(pick(AGE_REACT)).replace(/\{AGE\}/g, age);
      if (ageNum >= 31) _r112 += ' А какъ по отчеству васъ величать? Въ тетрадку запишу.';
      var _self112 = false; try { _self112 = /тебе|тебя|у тебя|(?:(?:^|[^а-я])тво[йяеимх])/.test(n); } catch (eS112) {}
      if (_self112) _r112 += ' ' + fill(pick(AGE_SELF46));
      return _r112;
    }
    if (/тебе|тебя|у тебя|(?:(?:^|[^а-я])тво[йяеимх])|(?:(?:^|[^а-я])вам)|(?:(?:^|[^а-я])ваш)|захар/.test(n)) return fill(pick(AGE_SELF46));
    /* №125: фолбэк не переспрашиваетъ записанное — тетрадка первенствуетъ */
    var _myA125 = window.ZAHAR_USER_AGE || st.age || ((window.ZAHAR_PROFILE && typeof window.ZAHAR_PROFILE.get === 'function') ? (Number(window.ZAHAR_PROFILE.get().age) || 0) : 0) || null;
    if (typeof _myA125 === 'number' && _myA125 > 0) return fill(pick(['Въ тетрадке у меня записано: вамъ {AGE}, {N}. Такъ вы о себѣ докладывали.', /* №170: строку «не записалъ» не читаемъ */ 'Помню, {N}: {AGE} вамъ. Тетрадка не врѣтъ.'])).replace(/\{AGE\}/g, numWords(_myA125) + ' ' + yearWord(_myA125));
    try { window.__zaharAgeAsked = true; } catch (eAgeQ15) {} /* эт.15 №84 */
    return fill(pick(['Коль дѣло о вашемъ возрастѣ, {N}, — доложите: сколько годовъ? Въ тетрадку запишу.', 'О возрастѣ вашемъ въ тетрадкѣ пусто, {N}. Доложите — запишу и вежливость по нему выправлю.']));
  }
  function ageCompare(n) {
    var a = window.ZAHAR_USER_AGE;
    if (/старше/.test(n)) {
      if (a && a > 19) return fill(pick(OLDER_YOUNGER).split('|')[0]);
      if (a && a < 19) return 'Старше меня? При девятнадцати годах, {A}, я себя старшим не назначаю — но с вами поспорю не против.';
      return 'Кто старше — по годам судят, {A}, а я по опыту: аппарату моему два года, и он старше меня нравом.';
    }
    if (/младше/.test(n)) {
      if (a && a < 19) return fill('Младше меня, значит, {A}? Тогда слушайтесь старшего: чай пейте горячий, а морзянку — по вечерам!');
      return 'Младше меня? Ну, {A}, лет мне девятнадцать — беру на себя старшинство, но без чванства.';
    }
    return fill(pick(OLDER_YOUNGER));
  }

  /* 39: личные ответы про тайгу */
  var TAIGA_SELF = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.TAIGA_SELF) || [];

  /* ---------- разбор депеши слоем ---------- */
  /* №88: словарь сайта — прямой разборъ депеши */
  function dictAnswer88(nn) {
    try {
      if (awaitingJob) return null;
      var _E88 = (typeof ENTRIES !== 'undefined' && ENTRIES) ? ENTRIES : null;
      if (!_E88 || !_E88.length) return null;
      if (!window.ZAHAR_DICT_SET88) {
        window.ZAHAR_DICT_SET88 = {};
        for (var _i88 = 0; _i88 < _E88.length; _i88++) {
          var _hw88 = String(_E88[_i88].w || '').toLowerCase().split(/[\s,;/]+/)[0].replace(/[^а-яёa-z0-9]/g, '');
          if (_hw88.length >= 3) { window.ZAHAR_DICT_SET88[_hw88] = _i88; if (_hw88.replace(/[ъь]$/, '') !== _hw88) window.ZAHAR_DICT_SET88[_hw88.replace(/[ъь]$/, '')] = _i88; }
        }
      }
      var _raw88 = String(nn || '').trim();
      var _m88 = _raw88.match(/(?:что\s+такое|кто\s+такой|что\s+это(?:\s+такое)?|что\s+за|растолкуй|объясни)\s+(?:слово\s+)?(.+)$/); /* №122в-4: «что за X» — тоже словарный запросъ */
      var _word88 = _m88 ? _m88[1] : (/^[а-яё-]{3,}$/.test(_raw88) ? _raw88 : '');
      /* №122в-4: «что за X» — приоритетъ послѣднему слову (грибъ груздь → груздъ) */
      if (_m88 && /\s/.test(String(_m88[1] || '')) && /что\s+за/.test(_raw88)) { var _toks88v = String(_m88[1]).trim().split(/\s+/); var _last88v = _toks88v[_toks88v.length - 1] || ''; if (_last88v.length >= 3) _word88 = _last88v; }
      _word88 = String(_word88 || '').replace(/[^а-яёa-z0-9-]/g, '');
      /* №144: дореформенные родительныя — «горнаго» → «горного», «синяго» → «синего» */
      _word88 = _word88.replace(/аго$/, 'ого').replace(/яго$/, 'его');
      /* №144: еръ и ять — «егерь», «конъ» ищутся по чистой основѣ */
      _word88 = _word88.replace(/[ъь]/g, '');
      /* №145: «опята» — къ статьѣ гриба (въ словарѣ запись въ единственномъ числѣ; «опять»-нарѣчіе не задѣвается) */
      if (/^опят[аыуе]?$/.test(_word88)) _word88 = 'опенок';
            if (_word88 === 'егер') return '«Егерь» — лѣсной сторожъ и охотничій надзиратель: ходитъ по угодьямъ, дѣлаетъ оклады, смотритъ за дичью и за отстрѣломъ по путевкамъ.';
      if (_word88.length < 3) return null;
      /* №127 Блокъ 2: стоп-словарь — «был/была/было/были» въ словарь не идутъ */
      if (/^(?:был|была|было|были|сколько|сколко|сколь)$/.test(_word88)) return null; /* №147: «сколько» въ словарь не идетъ */
      var _eIdx88 = null;
      for (var _k88 = 0; _k88 < 3; _k88++) {
        var _c88 = _word88.length > (4 + _k88) ? _word88.slice(0, -1 - _k88) : (_k88 === 0 ? _word88 : '');
        /* №147: короткій корень «густ» статью густеры не будитъ */
        if (_c88 && /^густ/.test(_c88) && _c88.length < 6) continue;
        if (_k88 > 0 && _c88 === 'бор') continue; /* №157: усеченіе до корня «боръ» — статью не будитъ (борода не «Ленточный боръ») */
        if (_c88 && window.ZAHAR_DICT_SET88[_c88] != null) { _eIdx88 = window.ZAHAR_DICT_SET88[_c88]; break; }
      }
      /* №127: личный словарь Захара — второй источник; точное прежде корня */
      if (_eIdx88 == null) {
        try {
          var _D88 = (typeof ZAHAR_DICT_FILE !== 'undefined' && ZAHAR_DICT_FILE && ZAHAR_DICT_FILE.length) ? ZAHAR_DICT_FILE : (window.ZAHAR_DICT_FILE || null);
          if (_D88) {
            var _pe88 = null; var _E88p = [];
            for (var _i88p = 0; _i88p < _D88.length; _i88p++) {
              var _ep88 = _D88[_i88p];
              if (_ep88 && _ep88.w) {
                var _dw88 = String(_ep88.w).toLowerCase().replace(/ё/g, 'е').replace(/[ъь]/g, '');
                if (_dw88 === _word88) { _pe88 = _ep88; break; }
                _E88p.push([_ep88, _dw88]);
              }
            }
            if (!_pe88) {
              for (var _k88p = 0; _k88p < _E88p.length; _k88p++) {
                /* №147: короткій корень «густ» статью густеры не будитъ */
                if (_E88p[_k88p][1].indexOf('густ') === 0 && _E88p[_k88p][1].length < 6) continue;
                if (_E88p[_k88p][1] === 'бор' && _word88.length > 4) continue; /* №157: корень «боръ» — «бороду» не подменяет */
                if (_word88.indexOf(_E88p[_k88p][1]) === 0 && /(ы|и|а|я|у|е|ю|ой|ом|ем|ах|ами|ями|ов|ев|ая|ий|ые|ие)$/.test(_word88.slice(_E88p[_k88p][1].length))) { _pe88 = _E88p[_k88p][0]; break; }
              }
            }
            if (_pe88) {
              var _ww88p = String(_pe88.w || '');
              var _dd88p = String(_pe88.d || '').trim();
              var _bb88p = String(_pe88.b || '').trim();
              var _out88p = '«' + hardSign(cap(_ww88p)) + '» — ' + (_bb88p ? _bb88p + (_dd88p ? ' ' + _dd88p : '') : _dd88p);
              try {
                counterTopic = 'dictword';
                window.ZAHAR_SESSION = window.ZAHAR_SESSION || { lastWord: null, lastField: null };
                counterText = counterText || {};
                counterText._word = { w: _ww88p, d: _dd88p, b: _bb88p };
              } catch (eC88p) {}
              try { window.__zaharDictAns96 = true; } catch (eD88p) {} /* №96: словарь — безъ обычныхъ добивокъ */
      try { window.zaharStamp121('dict'); } catch (eSt122d) {} /* №122в-3: ZAHAR_DICT_FILE — реле dict */ return fill(_out88p);
            }
          }
        } catch (eP88) {}
        return null;
      }
      var _e88 = _E88[_eIdx88];
      var _ww88 = String(_e88.w || '');
      var _dd88 = String(_e88.d || '').trim();
      var _out88 = '«' + hardSign(cap(_ww88)) + '» — ' + _dd88;
      try {
        counterTopic = 'dictword';
        window.ZAHAR_SESSION = window.ZAHAR_SESSION || { lastWord: null, lastField: null };
        counterText = counterText || {};
        counterText._word = { w: _ww88, d: _dd88, b: String(_e88.b || '') };
      } catch (eC88) {}
      try { window.__zaharDictAns96 = true; } catch (eD88) {} /* №96: словарь — безъ обычныхъ добивокъ */
      try { window.zaharStamp121('words'); } catch (eSt122w) {} /* №122в-3: ENTRIES — реле words */ return fill(_out88);
    } catch (eD88) { return null; }
  }
  window.PARENT_ASK189P = ['Почтенно, {N}: кланяйтесь батюшкѣ вашему! А какъ по батюшкѣ васъ величать — запишу въ тетрадку по чину.','Семья — первое дѣло, {N}. Ежели батюшку назовете по имени — и отчество ваше въ тетрадку впишу, какъ положено.','Радъ слышать о роднѣ вашей, {N}: у насъ въ Барнаулѣ семейный ладъ почитаютъ.'];
  var PARENT_ASK189 = window.PARENT_ASK189P;
  /* эт.14 №82: стажъ при аппаратѣ — пулъ (утв. Max) */
var STAZH190 = (function () { try { return (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.STAZH190) || []; } catch (eP168) { return []; } })();
  /* №113 ч.2-2б: пулъ про полового Игната — канонъ (утв. Max, дословно) */
var IGNAT_REP113 = (function () { try { return (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.IGNAT_REP113) || []; } catch (eP168) { return []; } })();
  /* эт.14 №82: трактирныя новости — пулъ (утв. Max) */
var TRAKTIR_NEWS190 = (function () { try { return (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.TRAKTIR_NEWS190) || []; } catch (eP168) { return []; } })();
  /* №149: сборщикъ трактирныхъ вестей — зимній пулъ декабремъ и въ живой морозъ, всесезонный въ прочее время */
  function zaharTraktirPool149() {
    try {
      if (window.ZAHAR_MEMORY15 && typeof window.ZAHAR_MEMORY15.TRAKTIR_NEWS190 === 'function') {
        var _p149 = window.ZAHAR_MEMORY15.TRAKTIR_NEWS190();
        if (Array.isArray(_p149) && _p149.length) return _p149;
      }
    } catch (eTp149) {}
    return TRAKTIR_NEWS190;
  }
  try { window.__zaharTraktirNews190 = zaharTraktirPool149(); } catch (eTn148x) {}
/* №164: экспорт словарной двери и колоды трактира на окно — pre103 зовет черезъ window */
try { window.dictAnswer88 = dictAnswer88; window.zaharTraktirPool149 = zaharTraktirPool149; } catch (eExp164) {} /* №149: пулъ по сезону на окно — для слушателя «еще» въ pre103 */
  var HANDLERS = [
    /* №117-5: метеозависимость гостя — прежде погодного и медицинского перехватчиковъ */
    { re: /(?:^|[^а-яёіѣ])(?:метеозависим[а-яёіѣ]*|реагиру[юе][а-яёіѣ]*\s+на\s+погод|чувствител[а-яёіѣ]*\s+к\s+(?:погод|давлен|перемен[а-яёіѣ]*\s+погод)|голова\s+(?:болит|гудит|трещит)\s+(?:на|от|к)\s+(?:погод|давлен|перемен))/i,
      run: function () { awaitingJob = false; window.__zaharTail11 = true; var _mdPool = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.METEO_DEP_190) || window.METEO_DEP_190 || []; if (_mdPool.length) return femizeOut(fillN11(__zDeck156(_mdPool))); return null; } },
    /* эт.14 №82: трактирныя новости — прежде всѣхъ handler'овъ */
    { re: /(?:трактир[а-я]*\s+(?:новост|нов[а-я]*|слышн)|(?=.*трактир)(?=.*(?:новост|слышн)))/i, run: function () { var _tnPool149 = zaharTraktirPool149(); var _tns148 = pick(_tnPool149); try { window.__zaharTraktirCtx148 = { turn: (window.__zaharTurn59e || 0), ts: Date.now(), idx: _tnPool149.indexOf(_tns148) }; } catch (eTn148h) {} /* №148: следъ вестей; №149: пулъ по сезону */ return fill(_tns148); } },
    /* эт.14 №82: стажъ при аппаратѣ — прежде словаря №88 */
    { re: /(?:давно\s+ли|сколько\s+времени|который\s+год).{0,22}(?:при\s+аппарат|на\s+телеграф|на\s+станц|служиш|работаеш)/i, run: function () { return fill(pick(STAZH190)); } },
    /* №154.4: ѣлка — прежде каникулъ гимназистовъ (без встречного вопроса) */
    { re: /(?:^|[^а-яёіѣ])(?:елк|ёлк)/i, run: function (qq, nn) { var _elk154h = ((window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.ELKA_152 && window.ZAHAR_PHRASES.ELKA_152.length) ? window.ZAHAR_PHRASES.ELKA_152 : (window.zaharReserve154 && window.zaharReserve154.ELKA_152) || null); var _elk154p = _elk154h ? __zDeck156(_elk154h) : null; if (_elk154p) { try { window.zaharStamp121('chat'); } catch (eSt154h) {} if (window.zaharCtxSet152) window.zaharCtxSet152({ domain: 'chat', sub: 'elka' }); window.__zaharTail11 = true; window.__zaharLastGoodOut151 = String(_elk154p); return femizeOut(fillN11(_elk154p)); } return null; } },
    /* №99: хуки до словаря — новогодніе канікулы/зимній отпускъ */
    { re: /(?:новогодн[а-яё]*|нов(?:ый|ого)\s+годъ?)/i, run: function (qq, nn) { try { if (/(?:сколько\s+(?:дней|дн)|через\s+сколько|когда\s+наступит|сколько\s+осталось)/i.test(String(qq || ''))) { return null; } /* №155: счетные слова — къ счетчику, не къ дежурству */ window.__zaharTail11 = true; return (window.ZAHAR_PHRASES && typeof window.ZAHAR_PHRASES.newYearWork15 === 'function') ? femizeOut(fillN11(window.ZAHAR_PHRASES.newYearWork15())) : null; } catch (eNW99) { return null; } } },
    { re: /(?:кан[іи]кул|каникул|отпуск)[\s\S]{0,24}зим|(?:зим[а-яё]*[\s\S]{0,24})(?:кан[іи]кул|каникул|отпуск)/i, run: function (qq, nn) { try { if (/(?:сколько\s+(?:дней|дн)|через\s+сколько|когда\s+наступит|сколько\s+осталось)/i.test(String(qq || ''))) { return null; } /* №155: счетные слова — къ счетчику, не къ дежурству */ window.__zaharTail11 = true; return (window.ZAHAR_PHRASES && typeof window.ZAHAR_PHRASES.newYearWork15 === 'function') ? femizeOut(fillN11(window.ZAHAR_PHRASES.newYearWork15())) : null; } catch (eNW99b) { return null; } } },
    /* №99: хуки до словаря — коньки/лыжи */
    { re: /(?:^|[^а-яё])(?:коньк|лыж|каток)/i, run: function (qq, nn) { try { return (window.ZAHAR_PHRASES && typeof window.ZAHAR_PHRASES.winterSport15 === 'function') ? femizeOut(fillN11(window.ZAHAR_PHRASES.winterSport15())) : null; } catch (eWS99) { return null; } } },
    /* №99: разводка отдыха — «когда ты отдыхаешь» → воскресенье; «я усталъ» → усталь (pre-слой не поймалъ) */
    { re: /(?:когда\s+(?:ты|вы)\s*(?:обычно\s*)?(?:отдыха|отдохн)|как(?:ой|ая)\s+(?:у\s+(?:тебя|вас)\s+)?(?:отдых|выходн))/i, run: function (qq, nn) { try { return femizeOut(fillN11(NB_PU_OUT189)); } catch (eR99) { return null; } } },
    { re: /(?:^|[^а-яё])(?:я\s+)?(?:устал[а-яё]*|вымотал[а-яё]*|н[её]тъ?\s+сил)(?=[^а-яё]|$)/i, run: function (qq, nn) { try { return femizeOut(fillN11(TIRED11)); } catch (eT99) { return null; } } },
    /* №88: словарь сайта — прежде всѣхъ */
    { re: /^(?:что\s+такое|кто\s+такой|что\s+это(?:\s+такое)?|что\s+за|растолкуй|объясни)\s+/, run: function (qq, nn) { var r = dictAnswer88(nn); return r || null; } },
    { re: /^(проверка|проверка связи)$/, run: diagReply }, /* №122б-1c: діагностика прежде однословного словаря */
    { re: /^[а-яё-]{3,}$/, run: function (qq, nn) { var r = dictAnswer88(nn); return r || null; } },
    /* №122в-4: грибы — ниже словарного поиска: «что за грибъ груздь» къ словарю, «ходил за грибами» — пулъ */
    { re: /(^|[^а-я])(гриб[а-я]*|грузд|рыжик|волнуш)/, run: function () { try { window.__zaharDictListCtx144 = { turn: (window.__zaharTurn59e || 0), ts: Date.now(), topic: 'mushrooms' }; } catch (eDC163m) {} return fill(pick(MUSHROOMS)); } },
    /* №88: уточняющие ветки поверху — до общихъ темъ */
    { re: /(?:я\s+же\s+(?:уже\s+)?говорил|я\s+уже\s+говорил|уже\s+говорил|повторял\s+уже|я\s+называл\s+уже)/, run: function () { return fill('Именемъ {N} я васъ и звалъ, {A}: въ тетрадкѣ записано — память казенная, ничего не теряется.'); } },
    { re: /что\s+это\s+за\s+(?:книга|книжк)|о\s+чем\s+(?:эта\s+)?(?:книга|книжк)|про\s+что\s+(?:эта\s+)?(?:книга|книжк)/, run: function () { var b = null; try { b = window.ZAHAR_LAST_BOOK; } catch (eK88) {} return fill(b || 'Помню пока смутно, {A}: Вернъ — о машинахъ, что летаютъ да плаваютъ; Уэллсъ — «Машина времени» о пути въ грядущее. Спрошите о книгахъ — разложу по полкамъ.'); } },
    /* эт.12в №189б: батюшка гостя — не семья Захара; имя отца — отчество по словарю */
    { re: /(?:мой|моя|моего|моей|мо[её]|(?:^|[^а-яёіѣ])ой|у\s+меня)\s*(?:отец|отца|отче(?!ств)|батюшк|матушк|мать|мам|папа?|родител)/i, run: function (qq, nn) {
        var _mDad189 = String(nn || '').toLowerCase().match(/(?:мой|моя|моего|моей|мо[её]|(?:^|[^а-яёіѣ])ой|у\s+меня)\s+(?:отец|отца|отче(?!ств)|батюшк[а-я]*|пап[ау])[а-я]*\s+(?:зовут|зовутъ|имя|назыв)\w*\s+([а-яёіѣ]{3,12})/i);
        if (_mDad189 && window.FATHER_PAT12[_mDad189[1]]) {
          var _pe189 = window.FATHER_PAT12[_mDad189[1]];
          var _pat189 = _pe189[0];
          var _nm189 = String(window.ZAHAR_USER_NAME || '').trim().replace(/(?:\s+[а-яё]+(?:вич|ович|евич|ична|инична|евна|овна|вна|ич)[ъь]?)+\s*$/i, '');
          var _capFull189 = (_nm189 ? _nm189.charAt(0).toUpperCase() + _nm189.slice(1) + ' ' : '') + _pat189;
          window.ZAHAR_USER_NAME = _capFull189;
          try { if (window.__zaharPatTemp15 && String(window.ZAHAR_USER_NAME || '').indexOf(String(window.__zaharPatTemp15)) < 0) window.ZAHAR_USER_NAME = String(window.ZAHAR_USER_NAME || '').trim() + ' ' + String(window.__zaharPatTemp15); } catch (ePt15k) {} /* эт.15 №86 */
          try { if (window.ZAHAR_PROFILE && typeof window.ZAHAR_PROFILE.notePerson === 'function') window.ZAHAR_PROFILE.notePerson(_nm189 || '', _pat189, null, null, null); } catch (eNp189) {}
          var _dadKey189 = _mDad189[1].toLowerCase();
          var _dadDisp189 = (typeof window.FATHER_NOM189 !== 'undefined' && window.FATHER_NOM189[_dadKey189]) ? window.FATHER_NOM189[_dadKey189] : (_mDad189[1].charAt(0).toUpperCase() + _mDad189[1].slice(1));
          return femizeOut(fillN11(_capFull189 + ' — такъ и запомню, {N}: батюшку вашего ' + _dadDisp189 + ' величать, по депеше въ тетрадь вписалъ. Вежливѣе и не скажешь.'));
        }
        window.__z128patT = Date.now();
        return fill(__zDeck156(PARENT_ASK189));
      } },
    { re: /как\s+(?:ихъ?|родител[яей]+)\s+(?:зовут|зовутъ|величают|зовете)|имена\s+родител|как\s+зовут\s+(?:отца?|батюшк[ауи]+).{0,10}$|имя\s+отц/, run: function () { return fill(pick(FATHER)); } },
    { re: /(?:^|[^а-яѣ])(?:а\s+)?отец(?:ъ)?(?:[^а-яѣ]|$)/i, run: function () {
 return fill(pick(FATHER)); } },
    { re: /(?:кто\s+(?:твоя|ваша)|кто\s+такая)\s+(?:мать|матушка)|как\s+(?:зовут|величают)\s+(?:твою|вашу)\s+(?:мать|матушку)|(?:у\s+(?:тебя|вас))\s+(?:есть\s+)?(?:мать|матушка)|про\s+(?:мать|матушк)|тво[яю]\s+(?:мать|матушк|мам)|(?:^|[^а-я])(?:а\s+)?(?:матушк[ауи]*|мать|мама)(?:[^а-я]|$)/, run: function () { lastCounter = true; return fill(pick(MOTHER)); } }, /* №122б-1f: матушка — единая вѣтка (бывшая #16+#70) */
    { re: /сирот/, run: function () { return fill('Что вы, {A}! Въ живыхъ, слава Богу: и отецъ — Давыдъ Венедиктовичъ, и матушка — Елена Игнатовна, оба въ Барнаулѣ. Наведываюсь к нимъ по выходнымъ.'); } },
    { re: /(?:зим[а-я]*.{0,24}пароход|пароход.{0,24}зим[а-я]*|навигац)/, run: function () { return fill('Навигация по Оби к ноябрю закрылась, {A}: пароходы встали до весны. Зимою по льду — санный путь, ежели окрепнетъ. А весной, по вскрытіи Оби, пароходы вновь споро пойдутъ.'); } },
    { re: /вс[её]\s+(?:будет|будетъ)\s+(?:хорошо|хорош)|не\s+унывай|не\s+робей/, run: function () { return fill('Успокойтесь, {A}: всѣ устроится. Депеши поправляются, вѣтеръ уляжется — а ежели тоскливо, такъ выйдете на Обь съ удочкой: вода душу на мѣсто ставитъ.'); } },
    { re: /(?:^|[^а-яё])мне\s+\d{1,2}|сколько\s+мне/, run: function (n) { return ageRun(n, n); } },
    { re: /(?:сколк[а-яё]*|какой|какая)(?:\s+(?:сейчас|сегодня|щас))?[^а-яё]{0,3}градус[а-яё]*(?:\s*(?:на\s+улице|сейчас|сегодня|щас|за\s+окном))*[^а-яё]*$/, run: answerTempShort },
    { re: /^(погода проверка|проверка погоды)$/, run: answerWeatherDiag },
    /* 39: вопрос о себе — не сообщение о звере */
        /* 42: зверь в тайге — личный ответ, оба порядка */
    { re: /(?:звер[а-я]+|волк|медвед).{0,25}(?:в\s+)?тайг|(?:в\s+)?тайг.{0,25}(?:звер[а-я]+|волк|медвед)/, run: function () { return fill(pick(BEAST_SELF)); } },
    /* 43: лор — «Ясная Стезя», фантастика, науки, баранки */
    /* эт.12д: пиво-исключение — «пиво предпочитаешь» не попадаетъ въ книжную пару */
    { re: /(?:пиво|портеръ?|напиток)/, run: function () { return fill(pick(['Портеръ „Братьевъ Ворсиныхъ“ — вотъ къ чему душа лежитъ, {N}: за кружку тамъ полдня заработка, а за чашку кофея на Иркутской я поглядѣваю только мимоходомъ.'])); } },
    { re: /(стез|газет|журнал)/, run: function () { return fill(pick(STEZA)); } },
    { re: /(фантаст|жюль|(?:^|[^а-я])верн(?:[^а-я]|$)|уэлс|машин[а-я]* времени|роман|(?:^|[^а-я])читаеш|читает)/, run: function () { try { window.ZAHAR_LAST_BOOK = 'Вернъ — «Пять недель на воздушномъ шарѣ»: пятеро смѣлыхъ летятъ на шарѣ черезъ Африку; а Уэллсъ — «Машина времени»: машина несетъ въ грядущее.'; } catch (eB88) {} return fill(pick(SCIFI)); } },
    { re: /(наук|изобрет|циолков|(?:^|[^а-я])попов(?:[^а-я]|$)|электрич|воздухоплав)/, run: function () { return fill(pick(SCIENCE)); } },
    { re: /(^|[^а-я])баранк/, run: function () { return fill(pick(BAGEL)); } },
    /* 42: «я учусь» — отклик, а не статья */
    { re: /(^|[^а-я])учус([^а-я]|$)/, run: function () { return fill(pick(STUDY_SELF)); } },
{ re: /(ты|вы)\s+(в\s+)?тайге\s+(б(ыл|ывал|ывали)|ходил(и|а)?)/, run: function () { return fill(pick(TAIGA_SELF)); } },
    /* 41: «нравится тебе в лесу» — личный вкус Захара, а не статья */
    { re: /(нрав|любиш|по нраву|по душе).{0,40}(лес|тайг)|(лес|тайг).{0,40}(нрав|любиш|по нраву|по душе)/, run: function () { return fill(pick(TAIGA_SELF)); } },
    /* эт.13 №81: медицина — страховка, аптека госпожи Крюгеръ (выше бытовыхъ нитей) */
    { re: /(?:^|[^а-я])(?:как\s+леч[а-яё]*|чем\s+леч[а-яё]*|болит|болят|бол[её]в|заболел|болезн|недуг|гемор|ангин|простуд|кашл|насморк|вылеч|лечен|лекарств|таблет|маз[а-яё]*\s+от|порошк[а-яё]*\s+от|леч[а-яё]*\s+(?:спин|горл|голов|живот|зуб|гемор|ангин|простуд|кашл|хвор|бол[её]зн))/i, run: function () { awaitingJob = false; return fill(pick(APTEKA190)); } },
    /* эт.12ж: пятьъ бытовыхъ нитей — прежде погоды, рыбы и словаря */
    { re: /(?:^|[^а-я])брат(?!ь)|сестр|один[а-яё]*\s+(?:в|у)\s+сем[ьѣ]/, run: function () { awaitingJob = false; return fill(pick(SIBLINGS190)); } },
    { re: /д[еа]д[а-яё]*\s+мороз|морозк/, run: function () { awaitingJob = false; try { window.__zaharBeliefCtx = (window.__zaharTurn59e || 0); } catch (eBct13a) {} return fill(pick(DED_MOROZ190)); } },
    { re: /снеговик|снегурочк|снежн[а-яё]*\s+баб/, run: function () { awaitingJob = false; try { window.__zaharBeliefCtx = (window.__zaharTurn59e || 0); } catch (eBct13b) {} return fill(pick(SNOWMAN190)); } },
    { re: /(?:(?:опиши|какой|расскажи\s+про|что\s+за)\s+(?:(?:у\s+(?:тебя|вас))|(?:тво[йяе]|сво[йяе]|ваш[ае]?))?\s*(?:дом|жиль[её]|комнат|квартир)|(?:тво[йяе]|сво[йяе]|ваш[ае]?)\s+(?:дом|жиль[её]|комнат|квартир)|гд[еѣ]\s+(?:ты\s+)?жив[её]ш)/i, run: function () { awaitingJob = false; return fill(pick(MY_HOME190)); } },
    { re: /любим[а-яё]*\s+цвет|цвет[а-яё]*\s+нравится|какой\s+цвет|какого\s+цвет/, run: function () { awaitingJob = false; return fill(pick(FAV_COLOR190)); } },
    /* эт.12з: вера — одна ветка на «веруешь/в бога/верующий/церковь» */
    { re: /(?:^|[^а-я])(?:веруешь|верующ[а-яё]*|в\s+бога\s+(?:веришь|веруешь)|в\s+церк[овв]|церк[овв]ь\s+(?:ходишь|бег[а-яё]*))/i, run: function () { awaitingJob = false; try { window.__zaharBeliefCtx = (window.__zaharTurn59e || 0); } catch (eBct13c) {} return fill(pick(FAITH190)); } },
    { re: /(?:^|[^а-я])(?:зам[её]рз|озяб)/, run: function () { awaitingJob = false; return fill(pick(FREEZE_CARE190)); } },
    /* 42: пальто или шуба — до погоды */
    { re: /(пальто|шуб[а-я]*)/, run: function () { var t = null; try { t = siteTemp(); } catch (eCt) {} return fill(pick((t !== null && t > -5) ? COAT_MILD : COAT_ADVICE)); } },
    { re: /(погод|пагод|температур|сколк[а-я]* градус|как холодно|как тепло|на улице|на дворе|метель)/, run: answerWeather },
    { re: /(в[еѣ]т[её]?ръ?|ветр|флюгер)/, run: answerWind },
    { re: /(осадк|дожд|ливн|морос|снегопад|гроз)/, run: answerPrecip },
    { re: /(который час|сколк[а-я]* времени|сколк[а-я]* время|сколк[а-я]* часов|сколк[а-я]* на часах|сколк[а-я]* сейчас(?!\s*(?:градус|температур|тепло|холодн|жарко|мороз))|какое время(?! года))/, run: answerTime },
    { re: (function () {
        /* №119.1: нечеткій разборъ приветствий — Левенштейнъ ≤ 1 (ПРТВЕТ, ЗДРАСТВУЙТЕ) */
        var _GL119 = ['привет', 'здравствуй', 'здравствуйте', 'добрый', 'доброе', 'доброй'];
        var _reOld119 = /^(приве[а-я]*|преве[а-я]*|прив|здравству[а-я]*|салют|хай|здорово|здоро|мои почтени[а-я]*|почтен[а-я]*|(добры[йе]|доброй|доброе)\s+(ден|день|утро|вечер|ноч[а-яё]*))$/;
        var _lev119 = function (x, y) {
          var mx = x.length, my = y.length;
          if (Math.abs(mx - my) > 1) return 2;
          var d = 0, L = Math.max(mx, my);
          for (var k = 0; k < L; k++) if ((x[k] || '') !== (y[k] || '')) d++;
          return d;
        };
        return {
          test: function (nn) {
            var s = String(nn || '').toLowerCase().trim();
            if (_reOld119.test(s)) return true;
            if (s.indexOf('?') >= 0 || s.length > 24) return false;
            var ws = s.replace(/[^а-яё]+/g, ' ').trim().split(/\s+/);
            if (ws.length > 2 || !ws[0]) return false;
            for (var i = 0; i < ws.length; i++) {
              var w = ws[i];
              if (w.length < 5) continue; /* голое «добро» не трогается */
              for (var j = 0; j < _GL119.length; j++) if (_lev119(w, _GL119[j]) <= 1) return true;
            }
            return false;
          }
        };
      })(),
      run: function (qq, nn) {
        /* №100 эт.2: приветствие поправкой — часовой разнобой, иначе страж молчитъ */
        var _gX100 = (function () {
          var hG = 12, mG = 0;
          try { var _dG = new Date(); hG = _dG.getHours(); mG = _dG.getMinutes(); } catch (eG) { return null; }
          var sG = String(nn || ''), saidG = null;
          if (/добр[оы][мйг]?[а-яё]*\s*утр/i.test(sG)) saidG = 'утро';
          else if (/добр[оы][мйг]?[а-яё]*\s*(ден|день)/i.test(sG)) saidG = 'день';
          else if (/добр[оы][мйг]?[а-яё]*\s*вечер/i.test(sG)) saidG = 'вечер';
          else if (/добр[оы][мйг]?[а-яё]*\s*ноч/i.test(sG)) saidG = 'ночь';
          if (!saidG) return null;
          var nowG = (hG >= 6 && hG < 12) ? 'утро' : (hG >= 12 && hG < 17) ? 'день' : (hG >= 17 && hG < 22) ? 'вечер' : 'ночь';
          if (saidG === nowG) return null;
          var mirG = saidG === 'утро' ? 'Съ добрымъ утромъ' : saidG === 'день' ? 'Добрый день' : saidG === 'вечер' ? 'Добрый вечеръ' : 'Доброй ночи';
          var CHG = String(hG), MNG = (mG < 10 ? '0' : '') + mG;
          var sunUpG = (hG >= 9 && hG < 17); /* Барнаулъ, темная половина года */
          try {
            var skyG = (typeof window.ZAHAR_SKY_INFO === 'function') ? window.ZAHAR_SKY_INFO() : null;
            var riG = skyG && (skyG.sunrise || skyG.rise), seG = skyG && (skyG.sunset || skyG.set);
            if (riG && seG && /^\d{1,2}:\d{2}/.test(riG) && /^\d{1,2}:\d{2}/.test(seG)) {
              var mvG = hG * 60 + mG;
              sunUpG = (mvG >= (+(riG.split(':'))[0]) * 60 + (+(riG.split(':'))[1])) && (mvG <= (+(seG.split(':'))[0]) * 60 + (+(seG.split(':'))[1]));
            }
          } catch (eSu) {}
          var _ph15 = window.ZAHAR_PHRASES;
          var _hX89 = (function () { try { return new Date().getHours(); } catch (eH89x) { return 12; } })(); /* №89 */
          if (_hX89 >= 23 || _hX89 < 6) {
            if (_ph15 && typeof _ph15.nightGreet15 === 'function') return fill(_ph15.nightGreet15(mirG, CHG + ':' + MNG));
          } else if (_ph15 && typeof _ph15.dayGreetMismatch15 === 'function') {
            return fill(_ph15.dayGreetMismatch15(mirG, CHG + ':' + MNG));
          }
          return mirG + ', {A}? На аппаратѣ — ' + CHG + ':' + MNG + (sunUpG ? ', и солнце еще на небѣ.' : '.') + ' Впрочемъ, вестовымъ положено приветствие при любой погодѣ и часѣ — здравствуйте!';
        })();
        if (_gX100) return fill(_gX100); var _g59e = (typeof zaharFindReplica === 'function') ? zaharFindReplica(String(nn || '')) : null; if (_g59e) return zaharReplicaAnswer(_g59e); lastCounter = true; if (/(?:(?:^|[^а-я])ноч|полуночи|полноч)/.test(String(nn || ''))) return fill(pick(NIGHT_GREETS)); /* №59.9м: ночь не встречаетъ встречнымъ вопросомъ */ return fill(pick(GREETS)) + ' ' + counterText(); } },
    { re: /здрави[яе]/, run: function (qq, nn) { var _g59e = (typeof zaharFindReplica === 'function') ? zaharFindReplica(String(nn || '')) : null; if (_g59e) return zaharReplicaAnswer(_g59e); lastCounter = true; if (/(?:(?:^|[^а-я])ноч|полуночи|полноч)/.test(String(nn || ''))) return fill(pick(NIGHT_GREETS)); /* №59.9м: ночь не встречаетъ встречнымъ вопросомъ */ return fill(pick(GREETS)) + ' ' + counterText(); } },
    { re: /(до\s*(?:свидан|новых\s+встреч)|прощай|всего доброго|до встречи|бывай|(?:^|[^а-яёіѣ])покид(?=$|[^а-яёіѣ])|(?:^\s*пока[!.,?]*\s*$|,\s*пока[!.,?]*\s*$))/i,
      run: function () { lastCounter = true; return fill(pick(FAREWELL)); } },
    { re: /(попил|попивал|выпил|любите чай|любишь чай|про чай|о чае|чай)/, run: function (qq, nn) {
        /* №122б-1d: единая чайная вѣтка — «я чай пью/пил» въ TEA, «что такое чай» къ словарю, прочее — на выборъ */
        try { window.zaharStamp121('chat'); } catch (eSt122t) {} /* №122в-3: чайная вѣтка — реле chat */
        if (/что\s+такое/.test(nn || '')) return null;
        if (/(?:^|[^а-я])(?:пью|пил|попил|попивал|люблю|нрав|отведал)/.test(nn || '')) return fill(pick(TEA));
        return fill(zaharTeaPick189()); } },
    { re: /(день|числ|дат|календар|какой год|какой месяц)/, run: answerDate },
    { re: /(?:^|[^а-я])(?:как\s+(?:тебя|вас)\s+по\s+отчеству|какое\s+(?:твое|ваше)\s+отчество|по\s+отчеству\s+(?:ты|вы))/i, run: function () { awaitingJob = false; return fill(window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.myPatronymic15 ? window.ZAHAR_PHRASES.myPatronymic15() : 'Захаръ Давыдовичъ, сударь — такъ въ казенныхъ бумагахъ и записано.'); } }, /* №93 */
    { re: /(кто ты|кто вы|ты кто|(тебя|вас)\s+(?:как[ъь]?\s+)?[зз]ову?т[а-я]*|зову?[ть]?\s+(тебя|вас)|твое имя|как твое имя|как фамилия|твоя фамилия|представ)/,
      run: function () {
        if (lastTopic === 'id') return 'Уже рапортовал о себе, ' + addr() + ', но повторю кратко: Захаръ Кузнецовъ, младший телеграфист барнаульской станции. А что вас интересует сверх того?';
        return fill(pick(IDENTITY));
      }, topic: 'id' },
    { re: /^(как [мс][еи]ня зовут|какое мое имя|какое у меня имя|какое имя у меня|как мое имя|что мое имя|мое имя|как я зовусь|как я зовус)$/i, run: recallName }, /* №107 п.5: опечатки «как меня/сеню зовут» */
    { re: /(выглядите|выглядишь|внешность|какой ты на вид|какой я на вид)/, run: function () { return fill(pick(APPEAR)); } },
    { re: /(морз|азбук|скорость приема|ключ стуч)/, run: function () { return fill(pick(MORSE)); } },
    { re: /(провод|лини|авари|изолятор|столб)/, run: function () { return fill(pick(WIRES)); } },
    { re: /(газет|пресс|листок)/, run: function () { return fill(pick(NEWSPAPERS)); } },
    { re: /(ярмарк)/, run: function () { return fill(pick(FAIR)); } },
    { re: /(время года|зим|лет[оа]м?|осен|весн)/, run: function (qq, nn) { var _s59m = String(nn || ''); var _si59m = /зим/.test(_s59m) ? 0 : (/(?:(?:^|[^а-я])лет)/.test(_s59m) ? 1 : (/весн/.test(_s59m) ? 2 : (/осен/.test(_s59m) ? 3 : null))); return fill(pick(_si59m == null ? SEASON : [SEASON[_si59m]])); } }, /* №59.9м: сезонъ по слову */
    { re: /(друз|приятел|товарищ)/, run: function () { return fill(pick(FRIENDS)); } },
    { re: /(как учил|где учил|учил(ся|ась)|учишься|учитесь|обучал|обучен|образован|школ)/, run: function () { return fill(pick(LEARNED)); } },
    { re: /(почему телеграф|зачем телеграф|почему выбор)/, run: function () { return fill(pick(WHY_TG)); } },
    { re: /(как дела|как пожива|как здоров|как жизнь|как сам|как\s+(?:у\s+)?(?:тебя|вас)\s+дела)/, run: function () { return fill(pick(HOW_ARE)); } },
    { re: /(здоровь|болезн|болеешь|простуд)/, run: function () { return fill(pick(HEALTH)); } },
    { re: /(новост|что слы)/, run: function (qq, nn) { /* 59.9д: рыбья новость прежде городской молвы */
        if (/рыбалк|рыбач|удочк|кл[её]в|снаст/.test(nn || '')) return fill(pick(FISH_NEWS));
        return fill(newsPool71(nn)); } },
    { re: /(настроен|дух|весело ли)/, run: function () { return fill(pick(MOOD)); } },
    { re: /(скучно|скука|занудно)/, run: function () { return fill(pick(BORED)); } },
    { re: /(устал|отдых|отдохн)/, run: function () { return fill(pick(TIRED)); } },
    /* эт.12б: чай гостя — «я чай пью / ты чай пил» — въ пулъ TEA, не въ вилку */
    /* 50: родители — прежде еды */
    
    /* №94-4: «кто твой отецъ» — пулъ о батюшкѣ прежде общаго правила о родителяхъ */
    { re: /(?:кто\s+(?:твой|ваш)\s+отец|как\s+(?:зовут|величают)\s+(?:твоего|вашего)\s+отца|про\s+(?:твоего|вашего)\s+отца)/i, run: function () { try { awaitingJob = false; } catch (eF94) {} return fill(pick(FATHER)); } },
    { re: /(родител|отц|мам|пап|бабушк|дедушк|сем[яиое]|(^|[^а-я])мат(?:[ьеи]|[^а-я]|$))/i, run: function (qq, nn) {
        if (/(?:мой|моя|моего|моей|мо[её]|(?:^|[^а-яёіѣ])ой|у\s+меня)\s*(?:отец|отца|отче(?!ств)|батюшк|папа?)/i.test(nn || '')) return fill(__zDeck156(PARENT_ASK189));
        /* №113 ч.2-3: только отецъ — пулъ FATHER, только мать — пулъ MOTHER */
        var _q113p = (qq || '') + ' ' + (nn || '');
        if (/(?:отц|батюшк|папа?)/i.test(_q113p) && !/(?:мат[ьеи]|мам|матушк)/i.test(_q113p)) return fill(pick(FATHER));
        if (/(?:мат[ьеи]|мам|матушк)/i.test(_q113p) && !/(?:отц|батюшк|папа?)/i.test(_q113p)) return fill(pick(MOTHER));
        return fill(pick(PARENTS)); } },

    /* 50: «ел» по границам — «хотел» и «поехал» больше не еда */
    { re: /(завтрак|обед|ужин|голоден|голодн|ел ли|(^|[^а-я])ел(?:[^а-я]|$)|(^|[^а-я])поел(?:[^а-я]|$)|(^|[^а-я])поели(?:[^а-я]|$))/, run: function () { return fill(pick(MEALS)); } },
    { re: /(старше|младше)/, run: ageCompare },
    { re: /(проездом|проезд|транзит|мимо еду)/, run: function () { return fill(pick(TRANSIT)); } },
    { re: /(родил|родом|от\s?куд[оа](?![а-я]*\s+(знаешь|научил|подслышал))|из какого.*город|здешний)/,
      run: function () { return fill(pick(WHERE_FROM)); }, topic: 'from' },
    { re: /(живе|прожива|обитаешь|в каком городе|где находишься)/,
      run: function () { return fill(pick(WHERE_LIVE)); }, topic: 'where' },
    { re: /(где.*работа|где.*труди|кем.*работа|твоя должность|кем служишь|место службы)/,
      run: function () { return fill(pick(WORK_WHERE)); } },
    { re: /(?:^|[^а-я])мне\s+[а-я0-9]+(?:\s+[а-я0-9]+)?\s+(?:лет|год)/, run: ageSet },
    { re: /(сколк[а-я]* лет|скол\s*ко.{0,10}лет|сколько мне лет|скольк[оо] мне|сколько годов|возраст|лет тебе)/, run: ageRun },
    /* эт.12в №29: зеркальный кофе (утв. Max — всегда) */
    { re: /(?:^|[^а-я])я\s+(?:кофе|кофій?)\s+пью|кофе\s+я\s+пью|пью\s+кофе/, run: function () { return fill('А я кофейню на Иркутской поглядѣваю только мимоходомъ, {N}: за чашку тамъ полдня заработка. Портеръ „Братьевъ Ворсиныхъ“ — вотъ къ чему душа лежитъ.'); } },
    { re: /(что ты делаешь|что делаешь|что поделываешь|чем занят(?![а-я])|чем занятой|занимаеш)/, run: function (qq, nn) {
        if (/(?:мой|моя|моего|моей|мо[её]|(?:^|[^а-яёіѣ])ой|у\s+меня)\s*(?:отец|отца|отче(?!ств)|батюшк|матушк|мать|мам|папа?|родител)/i.test(nn || '')) return null;
        var _fc189b = window.__zaharFamCtx;
        if (_fc189b && (Date.now() - _fc189b.t) < 600000 && /(?:^|[^а-я])(он|она)(?:[^а-я]|$)/.test(String(nn || '').toLowerCase()) && /(?:чем|что|кем|гд[еѣ]).{0,12}(?:занима|работа|служит|делает|трудит)/.test(String(nn || '').toLowerCase())) {
          return fill(pick(_fc189b.k === 'father' ? FATHER : MOTHER));
        }
        /* №163: профессія въ вопросѣ — къ словарю, а не къ дѣламъ Захара */
        var _lw163 = String(nn || '').toLowerCase();
        var _pf163 = _lw163.match(/(?:^|[^а-яёіѣ])(кондуктор[а-я]*|фельдшер[а-я]*|кузнец|кузнеца|столяр[а-я]*|приказчик[а-я]*|извозчик[а-я]*|лоцман[а-я]*|землемер[а-я]*|шв[еёя][а-я]*|егер[а-яё]*)/);
        if (_pf163) { var _ad163 = (typeof dictAnswer88 === 'function') ? dictAnswer88(_pf163[1]) : null; if (_ad163) return _ad163; return fill('Въ моемъ словарѣ о семъ покаместъ пусто, {N}. Спрашивайте инако — что ведаю, расскажу.'); }
        if (/занима[её]тся|занимаится|занимают/.test(_lw163) && !/(?:^|[^а-яёіѣ])(?:ты|вы|сам|захар)/.test(_lw163)) return null;
        return fill(pick(DEEDS)); }, topic: 'deed' },
    { re: /(что умеешь|что можешь|какие навыки)/, run: function () { return fill(pick(CAN_DO)); } },
    /* №59.7: праздники по датѣ — «31 декабря какой праздник» бьетъ въ календарь, а не въ «нынче» */
    { re: /(?:^|[^а-я])(\d{1,2})\s+(?:числа\s+)?([а-яё]{3,12})|как(ой|ая)\s+((?:сегодня|сейчас|нынч[еѣ])\s+)?праздник|ближайш[а-я]*\s+праздник/, run: function (qq, nn) { if (/(рассвет|восход|закат|долгот|сколько свету)/.test(String(nn || ''))) return null; if (window.__zaharSunCtx72 && zaharFresh125(window.__zaharSunCtx72, 180000) && !/праздн|св[еѣ]тк|именин/.test(String(nn || ''))) return null; /* №95-3: дата при живом солнечном контекстѣ — къ астрономіи */ try { window.__zaharLastTopic97 = 'holiday'; } catch (eTh97) {} return holidayOnDate57(qq); } },
    /* 55: какіе праздники въ мѣсяцѣ */
    { re: /каки[а-я]*\s+(еще\s+)?праздник|праздник[а-я]*\s+(в|во)\s+(январ|феврал|март|апрел|ма[йея]|июн|июл|август|сентябр|октябр|ноябр|декабр)|(?:январ|феврал|март|апрел|ма[йея]|июн|июл|август|сентябр|октябр|ноябр|декабр)[а-я]*\s+[\s\S]{0,24}праздник/, run: holidaysOfMonth55 },
    /* №153: еда-контекстъ — одноходовый слушатель следующего хода */
    { re: /(?:^|[^а-я])(?:ещ[её])\s+(?:какие|какой|что)\s+(?:блюд[а-я]*|кушан[а-я]*|снед[а-я]*|еда)/, run: function () {
      var _out153 = null;
      try {
        var _c153 = window.__zaharFoodCtx153;
        var _tn153 = (window.__zaharTurn59e || 0);
        if (_c153 && _tn153 - (_c153.turn || 0) === 1) {
          var _pl153 = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.FOOD_MORE_153) || [];
          if (_pl153.length) {
            var _i153 = (_c153.i == null) ? 0 : (_c153.i + 1);
            if (_i153 >= _pl153.length) _i153 = _i153 % _pl153.length;
            _c153.i = _i153;
            _out153 = _pl153[_i153];
          }
        }
      } catch (eFm153) {}
      return _out153 ? fill(_out153) : fill(pick(FOOD));
    } },
    { re: /(любимая еда|любимое блюдо|что ешь|любимая пища|(?:^|[^а-я])(?:еда|блюд|кушан|снед|пищ|харч|трапез|яств|поесть|покушать))/, run: function () { try { window.zaharStamp121('chat'); } catch (eS147f) {} try { window.__zaharFoodCtx153 = { turn: (window.__zaharTurn59e || 0) }; } catch (eFd153) {} return fill(pick(FOOD)); } },
    { re: /(сладк|сладост|конфет|пряник|варень|карамел|шоколад|печенье)/, run: function () { return fill(pick(SWEET)); } },
    /* 44a: «твоя правда» — идиома, а не слово из словаря */
    { re: /(твоя|ваша)\s+правда/, run: function () { return fill('Твоя правда, {A}: так оно и есть. Слушаю депешу — извольте.'); } },
    { re: /(любимая книга|любимые книги|что читаешь|любимая книжка)/, run: function () { return fill(pick(BOOKS)); }, topic: 'books' },
    { re: /(любим.*писател|жюль верн)/, run: function () { return fill(pick(WRITER)); } },
    /* 44a: «понравилась она тебе» — отклик по недавней теме, не отписка */
    { re: /понравила|она тебе|она вам|а тебе она|а вам она/, run: function () {
        if (lastTopic === 'books') return fill('Нравится, {A}! Верн — мое увлеченье: «Таинственный остров» в два вечера осилил — вот бы в явь такой остров.');
        return fill('Нравится, {A}: слово что надо — в тетрадку записал. А к делу — извольте депешу.');
      }, topic: 'like' },
    { re: /(нравится.*работ|любишь.*работ|работа нравится|как.*работа)/, run: function () { return fill(pick(WORK_LIKE)); } },
    { re: /(занимаешься|увлек|хобби|любимое заняти)/, run: function (qq, nn) { if (/(?:мой|моя|моего|моей|мо[её]|(?:^|[^а-яёіѣ])ой|у\s+меня)\s*(?:отец|отца|отче(?!ств)|батюшк|матушк|мать|мам|папа?|родител)/i.test(nn || '')) return null; return fill(pick(HOBBY)); } },
    { re: /(женат|жена|холост)/, run: function () { return fill(pick(FAMILY)); } },
    { re: /(начальство|люту|пережив)/, run: function () { return fill(pick(SYMPATHY)); } }, /* №153: начальникъ|шефъ — въ BOSS_WHO_146, не въ самопредставленіи */
    { re: /(я\s+(из|в|во)\s+барнаул|я\s+из\s+города)/, run: function () { return fill(pick(LANDSMAN)); } },
    { re: /город/, run: function () { return fill(pick(CITY_WHICH)); } },
    { re: /^\s*\d{1,3}\s*$/, run: function (nn) { if (window.__zaharAgeAsked) return ageRun(nn, nn); return null; } },
    { re: /(?:гд[еѣ][^.!?]{0,24}жив[ецца]|жив[ецца][^.!?]{0,18}(?:взять|купить|достать|найти)|малявк[ау]?[^.!?]{0,12}(?:взять|купить))/, run: function () { var _mz189 = new Date().getMonth() + 1; var _bait189 = ['Живца нынчѣ, {N}, проще всего малявочницей аль мелкою удочкой у берега въ заводяхъ надергать — пескарь да уклейка въ тѣплой водѣ стайками ходятъ; а недосугъ — на Старомъ базарѣ въ рыбномъ ряду завсегда въ кадкахъ держатъ.','Коли самому с утра съ сачкомъ по отмелямъ бродить неохота, {N} — загляните къ трактиру: тамошніе мальчишки на Оби за мѣдный пятакъ цѣлую банку пескарей наловятъ.','На рыбномъ торгу у пристани спросите, {N}: мужики съ утра свежаго пескаря да гольяна на живца приносятъ — для щуки да судака лучшей наживки нѣтъ.','У берега въ тихихъ затонахъ на хлѣбный мякишъ за полчаса десятокъ верховокъ аль пескарей наберете, {N}; а не то на Старомъ базарѣ у рыбниковъ возьмите за пару копѣекъ.','По лѣтнему времени за живцомъ далеко ходить не надобно, {N}: либо у мостковъ на Оби мелкою снастью надергать, либо на Старомъ базарѣ въ рыбномъ ряду свежаго малька купить.']; var _baitZ189 = ['Живца, {N}, прикупите на Старомъ базарѣ въ рыбномъ ряду — ершика да пескаря тамъ съ утра держатъ; а ежели жадничаютъ, мальчишки возле трактира за пару копеекъ и живца, и опарыша продадутъ.','На Старомъ базарѣ у рыбниковъ спросите, {N}: пескарь да мелкій ершъ на живца тамъ завсегда въ кадкахъ плаваютъ.','Коли самому мелкою удочкой у берега наловить недосугъ, {N} — сходите къ трактиру: тамошніе мальчишки за мѣдный пятакъ цѣлую банку пескарей наберутъ.','Пескаря или ершика на живца ищите на рыбномъ торгу у пристани, {N} — тамошніе мужики къ утру свежаго малька приносятъ.','За живцомъ далеко ходить не надобно, {N}: либо у проруби у берега на мормышку десятокъ ершиковъ дернуть, либо на Старомъ базарѣ въ рыбномъ ряду за копѣйки взять.']; if (_mz189 >= 5 && _mz189 <= 10) return fill(__zDeck156(_bait189)); return fill(__zDeck156(_baitZ189)); } },
    { re: /(мне\s+\d+|\d+\s+(лет|год|года|годов)|сорок|пятьдесят)/, run: ageRun },
    { re: /(^| )я (работаю|учусь|служу|тружусь)/,
      run: function () { awaitingJob = true; lastCounter = true; return fill(pick(ABOUT_USER)); } }
  ];

  /* №59.9у: клѣвъ по рыбѣ, мѣсяцу и градусу — приманка и снасть по чину 1896 года */
  var FISH_BITE = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.FISH_BITE) || []; /* №158: разгрузка FISH_BITE — пул въ phrases */
  function zaharFishOf(n, noAna) {
    var words = String(n || '').split(/[^а-яё]+/);
    var i, j, s, w, e;
    for (i = 0; i < words.length; i++) {
      w = words[i]; if (!w) continue;
      for (j = 0; j < FISH_BITE.length; j++) {
        e = FISH_BITE[j];
        for (s = 0; s < e.k.length; s++) {
          if (w.indexOf(e.k[s]) === 0) {
            if (e.k[s] === 'яз' && (w.length > 4 || w.indexOf('язы') === 0)) continue;
            try { lastFish59 = e.k[0]; window.__zaharFishEarly = e.k[0]; window.__zaharFishEarlyTime = (window.__zaharTurn59e || 0); window.__zaharFishTalk114 = { fish: e.k[0], ts: Date.now(), turn: (window.__zaharTurn59e || 0)}; } catch (eZF109) {} /* №109 п.2: память рыбы */
            return e;
          }
        }
      }
    }
    /* №108 п.3: нечеткій запасной проходъ — опечатки съ Левенштейномъ ≤1 до основъ рыб (слова съ заглавными — отдельный split) */
    var _words108 = String(n || '').split(/[^а-яёА-ЯЁіѣ]+/);
    for (i = 0; i < _words108.length; i++) {
      w = _words108[i]; if (!w || w.length < 4) continue;
      var _cw = z74canon(w);
      for (j = 0; j < FISH_BITE.length; j++) {
        e = FISH_BITE[j];
        for (s = 0; s < e.k.length; s++) {
          var _kf = String(e.k[s] || '').toLowerCase();
          if (_kf.length < 4) continue; /* №159: короткія основы («лещъ», «ершъ», «сомъ») — мимо нечеткаго прохода: «лечить» не есть «лещъ» */
          if (_kf === 'яз') continue; /* №108: основа «яз» въ запасномъ проходе не участвуетъ — ложныя «языкъ/язва» */
          if (zaharLev99(_cw, _kf) <= 1 || zaharLev99(_cw.slice(0, _kf.length), _kf) <= 1) {
            try { lastFish59 = e.k[0]; window.__zaharFishEarly = e.k[0]; window.__zaharFishEarlyTime = (window.__zaharTurn59e || 0); window.__zaharFishTalk114 = { fish: e.k[0], ts: Date.now(), turn: (window.__zaharTurn59e || 0)}; } catch (eZF109b) {} /* №109 п.2: память рыбы при опечатке */
            return e;
          }
        }
      }
    }
    try { var _lfe101 = window.__zaharFishEarly; if (!noAna && _lfe101 && ((window.__zaharTurn59e || 0) - (window.__zaharFishEarlyTime || 0)) <= 1) return zaharFishOf(_lfe101); } catch (eLFE101) {}
    try { if (!noAna && lastMention && lastMention.w) return zaharFishOf(norm(lastMention.w)); } catch (eF) {}
    return null;
  }
    /* №100 блокъ 4: пулы клёва — уточненіе и ожиданіе (реплики дословно изъ статикъ) */
window.KLEV_CLARIFY_190 = (function () { try { return (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.KLEV_CLARIFY_190) || []; } catch (eP168) { return []; } })();
window.KLEV_PENDING_190 = (function () { try { return (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.KLEV_PENDING_190) || []; } catch (eP168) { return []; } })();

function zaharBiteReply(){ /* шимъ №172: движокъ вынесенъ въ модуль */
  try {
    if (typeof window.zaharBiteReply === 'function') return window.zaharBiteReply.apply(null, arguments);
  } catch (eSh172) {}
  return null; }

  /* нечеткий запас: те же намерения, но с опечатками */
  var FUZZ = [
    { keys: ['погод', 'температур', 'погодк'], run: function () { return answerWeather(); } },
    { keys: ['зовут', 'зоведе', 'зовете', 'зовите', 'зовешь'], run: function (n) { /* №62: вопросы о родне и отчестве — дорога въ стражи, не въ самопредставленіе */ if (/(мат[уе]|мам|батюшк|отц[ае]|отчеств|е[ея]\s*\??$)/.test(n)) return null; var _tn8 = (typeof tryName === 'function') ? tryName(n) : null; if (_tn8) return nameReply(_tn8); return /(?:(?:^|[^а-я])меня)|мое имя/.test(n) ? recallName() : fill(pick(IDENTITY)); } },
    { keys: ['привет', 'здравству', 'здрави', 'здорово', 'салют'], run: function (qq, nn) { var _g59e = (typeof zaharFindReplica === 'function') ? zaharFindReplica(String(nn || '')) : null; if (_g59e) return zaharReplicaAnswer(_g59e); lastCounter = true; if (/(?:(?:^|[^а-я])ноч|полуночи|полноч)/.test(String(nn || ''))) return fill(pick(NIGHT_GREETS)); /* №59.9м: ночь не встречаетъ встречнымъ вопросомъ */ return fill(pick(GREETS)) + ' ' + counterText(); } },
    { keys: ['свидани', 'прощай'], run: function () { lastCounter = true; return fill(pick(FAREWELL)); } },
    { keys: ['выглядиш', 'внешност'], run: function () { return fill(pick(APPEAR)); } },
    { keys: ['чай', 'чаю'], run: function () { return fill(zaharTeaPick189()); } },
    { keys: ['времени', 'часов', 'котрый'], run: function () { return answerTime(); } },
    { keys: ['возраст', 'возрост', 'годков'], run: function (n) { return ageRun(n, n); } },
    /* №163: «ЧЕМ КОНДУКТОР ЗАНИМАЕТСЯ» — профессія къ словарю; голое «занимается» — къ дѣламъ только при обращеніи */
    { keys: ['занимается', 'занимаится'], run: function (n) { var _l8163 = String(n || '').toLowerCase(); if (/(?:мой|моя|моего|моей|мо[её]|(?:^|[^а-яёіѣ])ой|у\s+меня)\s*(?:отец|отца|отче(?!ств)|батюшк|матушк|мать|мам|папа?|родител)/i.test(n || '')) return null; var _pf163b = _l8163.match(/(?:^|[^а-яёіѣ])(кондуктор[а-я]*|фельдшер[а-я]*|кузнец|кузнеца|столяр[а-я]*|приказчик[а-я]*|извозчик[а-я]*|лоцман[а-я]*|землемер[а-я]*|шв[еёя][а-я]*|егер[а-яё]*)/); if (_pf163b) { var _ad163f = (typeof dictAnswer88 === 'function') ? dictAnswer88(_pf163b[1]) : null; if (_ad163f) return _ad163f; return fill('Въ моемъ словарѣ о семъ покаместъ пусто, {N}. Спрашивайте инако — что ведаю, расскажу.'); } if (/(?:^|[^а-яёіѣ])(?:ты|вы|сам|захар)/.test(_l8163)) return fill(pick(DEEDS)); return null; } },
    { keys: ['занят', 'занимаешь', 'делаешь'], run: function (n) { if (/(?:мой|моя|моего|моей|мо[её]|(?:^|[^а-яёіѣ])ой|у\s+меня)\s*(?:отец|отца|отче(?!ств)|батюшк|матушк|мать|мам|папа?|родител)/i.test(n || '')) return null; return fill(pick(DEEDS)); } },
    { keys: ['умеешь', 'можешь'], run: function () { return fill(pick(CAN_DO)); } },
    { keys: ['морзе', 'азбука'], run: function () { return fill(pick(MORSE)); } },
    { keys: ['устал', 'отдых'], run: function () { return fill(pick(TIRED)); } },
    { keys: ['охот', 'лося', 'тайга', 'кабан', 'глухар'], run: function (n) { var tH = null; try { tH = siteTemp(); } catch (eHt) {} noCounterOnce = true; return fill(pick((tH !== null && tH > -1) ? HUNT_CARE_THAW : HUNT_CARE)); } },
    { keys: ['кисет'], run: function (n) { if (/(потер|пропа|исчез|промот|выронил)/.test(n)) return fill(pick(KISSET_LAMENT)); return null; } },
    { keys: ['голоден', 'завтрак', 'обед'], run: function (n) { if (/(^|[^а-я])завтра([^а-я]|$)/.test(n) && !/завтрак/.test(n)) return null; return fill(pick(MEALS)); } },
    { keys: ['здоровье', 'болею'], run: function () { return fill(pick(HEALTH)); } },
    { keys: ['новости', 'новосте'], run: function (qq, nn) { return fill(newsPool71(nn)); } },
    { keys: ['настроение'], run: function () { return fill(pick(MOOD)); } },
    { keys: ['скучно'], run: function () { return fill(pick(BORED)); } },
    { keys: ['друзья', 'приятели'], run: function () { return fill(pick(FRIENDS)); } },
    { keys: ['провода', 'линия'], run: function () { return fill(pick(WIRES)); } }
  ];

  /* ================= связность чата (правка №19) ================= */
  var MENTION_NOTQ = /((?:что|то|чо)\s+такое|что за|что значит|означает|что означает|кто такой|кто таков|кто такая|что это|расскажи|поведай|обясни|объясни|толкуй|проверка|погода|который час|сколк[а-я]* времени|сколк[а-я]* тебе|как тебя|как вас|меня зовут|зовут меня|(?:[^а-я]|^)(?:как вам|какой|какая|каким|какую|каких|какова|каково|когда|где|почему|зачем|кому|чему|знаете|скажите|покажите)(?:[^а-я]|$))/;
  var MENTION_SKIP = { аки: 1, аж: 1, ажно: 1, аккурат: 1, тако: 1 };
  var OLD_TOPICS = { nelma: 1, barnaul: 1, kray: 1, tea: 1, job: 1, id: 1, from: 1, where: 1, deed: 1 };
  var THEMED_COUNTERS = {
    fish:   { q: 'А вы на Оби рыбачили, {N}? Нельма нынче в цене — знатный улов держать надобно.' },
    beast:  { q: 'В тайгу ходить доводилось, {N}? Соболь да белка нынче по весу золото.' },
    bird:   { q: 'Глухариный ток слыхивали, {N}? Утром за версту слышно.' },
    forest: { q: 'Грибы с ягодами нынче на базаре бойко идут, {N}? Кедрач нынче хорош.' },
    craft:  { q: 'Ремесло какое держите, {N}? У нас всякий мастер себе цену знает.' },
    city:   { q: 'На пристани бывали, {N}? Пароходы по Оби нынче споро ходят.' },
    merchant: { q: 'На ярмарке бывали, {N}? Теперь купцы туда всем миром съезжаются.' }
  };
  var THEMED_ANSWERS = {
    fish:     { yes: 'Завидно, {A}! Нельма нынче в цене, так что ловите, пока Обь не смерзлась.',
                no:  'Надо бы восполнить пробел, {A}: как со смены — зайдем на базар, налима возьмем.' },
    beast:    { yes: 'О, тайганили, значит, {A}! Соболь хоть и царь, а белка — казна сибирская.',
                no:  'И умно, {A}: тайга нынче злее обыкновенного. Я и то по вечерам через бор к Оби выхожу.' },
    bird:     { yes: 'Знатное дѣло, {A}! Токование глухаря иные говаривают — что концерт.',
                no:  'И не надо, {A}: ток в мае — протишину встаешь и слушаешь, славно.' },
    forest:   { yes: 'Дело доброе, {A}: груздь постом с луком — икра не надобна.',
                no:  'Прогульте, {A}: кедрач нынче хорош, а брусника к зиме так и просится в моченку.' },
    craft:    { yes: 'Почтенно, {A}: ремесло — что грамота, всегда с человеком.',
                no:  'Всякое ремесло почтенно, {A}: хоть тот же золотарь без которого город в грязи утонет.' },
    city:     { yes: 'Пристань — горло Оби, {A}: пароходы, баржи, крики лоцманов.', no: 'Зайдите как-нибудь, {A}: музей у нас старейший в Сибири, стоит взгляда.' },
    merchant: { yes: 'Славно, {A}: ярмарка — что депеша, только сплетни съезжаются.',
                no:  'Надо бы, {A}: съезд ярмарочный у нас осенью — товару море, и глаз рад.' }
  };
  /* темы: слово → группа, для живых реакций и встречных вопросов */
  var THEME_WORDS = (window.ZAHAR_SHELVES && window.ZAHAR_SHELVES.THEME_WORDS) || {};
  var THEME_REACT = {
    fish: ['О, про {W} изволите, {N}? Завидная тема: я хоть поэму слагай про такую рыбу.', '{W}, говорите, {N}? Заветное словечко — про такое и на Оби спорят да гордятся.'],
    beast: ['Ах, {W}! Тайга, {N}, всех кумирит — и этого зверя не миновать.', '{W} у нас не редкость, {N}, а все ж таки зверь таежный, почитать надобно.'],
    bird: ['{W}! Птица-то у нас бойкая, {N}, слыхивали небось?', 'Про {W} и мне доводилось слыхивать, {N} — завидная тема.'],
    forest: ['{W}! Здешняя сладость, {N}: постом без нее и стол не стол.', 'О, {W} — наше лесное богатство, {N}. Хвалите, хвалите.'],
    craft: ['{W}, значит, {N}? Ремесло почтенное: без такого мастера и город не город.', 'Про {W} и я скажу, {N}: ремесло — что грамота, всегда с человеком.'],
    city: ['{W}! Наше, барнаульское, {N}: чем не тема для разговора.', 'Про {W} и я скажу, {N}: место славное, стоит взгляда.'],
    merchant: ['{W} — дельце купеческое, {N}: такому у нас в Барнауле всегда причина.', 'Ах, {W}! Купеческое словцо, {N}: у нас им базар перетирают.'],
    generic: ['Словечко-то занятно, {N}: «{W}» у нас все слышат, да не всяк толкует.', 'Ах, вы про {W}, {N}? Записал в блокнот — нынче почище депеши иногда попадается.', 'Про {W} говорите, {N}? Дельная тема — про нее в наших краях много сказывали. Могу подробнее разсказать — желаете?']
  };
  var _THEME_MAP = {};
  /* 48: адресные слова — обращения, а не темы для толкования */
  var _ADDR_STOP = { сударь: 1, сударыня: 1, барин: 1, барышня: 1, государь: 1, господин: 1, господа: 1, милостивый: 1, батюшка: 1, матушка: 1, любезный: 1, почтеннейший: 1 };
  (function () {
    for (var t in THEME_WORDS) {
      THEME_WORDS[t].split(' ').forEach(function (w) { if (w && !_ADDR_STOP[w]) { _THEME_MAP[w] = t; _THEME_MAP[norm(w)] = t; } });
    }
  })();

  /* 39: русская фраза, набранная латинской раскладкой */
  var LAY_MAP = { q: 'й', w: 'ц', e: 'у', r: 'к', t: 'е', y: 'н', u: 'г', i: 'ш', o: 'щ', p: 'з', '[': 'х', ']': 'ъ',
    a: 'ф', s: 'ы', d: 'в', f: 'а', g: 'п', h: 'р', j: 'о', k: 'л', l: 'д', ';': 'ж', "'": 'э',
    z: 'я', x: 'ч', c: 'с', v: 'м', b: 'и', n: 'т', m: 'ь', ',': 'б', '.': 'ю' };
  function layoutFix(s) {
    var low = String(s || '').toLowerCase(), out = '', i, c, changed = false;
    for (i = 0; i < low.length; i++) {
      c = low.charAt(i);
      if (LAY_MAP[c]) { out += LAY_MAP[c]; changed = true; }
      else out += c;
    }
    return changed ? out : '';
  }

  /* стем через мозг, если он уже загрузился; иначе — упрощенный запасной */
  function chatStem(w) {
    try { if (typeof zaharStem === 'function') return zaharStem(w); } catch (e) {}
    if (w && w.length >= 5) {
      var end = /(ами|ями|ах|ях|ов|ев|ей|ой|ый|ий|ая|яя|ую|юю|ым|им|ом|ем|ых|их|ее|ые|ие|ы|а|я|е|у|ю|о)$/;
      return w.replace(end, '');
    }
    return w;
  }

  /* картотека упоминаний: оба словаря; личный приоритетен */
  var MENTION_IDX = null, MENTION_PHR = null;
  function buildMention() {
    MENTION_IDX = {}; MENTION_PHR = {};
    function addEntry(e) {
      if (!e || !e.w) return;
      var key = norm(e.w);
      if (!key) return;
      var own = !!(e.b && String(e.b).trim());
      var entry = { w: String(e.w).trim(), b: String(e.b || '').trim(), d: String(e.d || '').trim(), own: own };
      if (/[^а-я0-9\s-]/.test(key)) return;          /* латиница, цифры, номера — мимо */
      if (MENTION_SKIP[key]) return;
      if (key.indexOf(' ') >= 0) {                    /* фразы — по вхождению с границами */
        if (!MENTION_PHR[key]) MENTION_PHR[key] = entry;
        return;
      }
      if (key.length < 4) return;                     /* «язь», «аж» — слишком короткие */
      if (!MENTION_IDX[key] || !MENTION_IDX[key].own) MENTION_IDX[key] = entry;
      var st = chatStem(key);                         /* стем-индекс: «нельму» → «нельм» */
      if (st && st !== key && st.length >= 4 && (!MENTION_IDX[st] || !MENTION_IDX[st].own)) MENTION_IDX[st] = entry;
    }
    if (typeof ENTRIES !== 'undefined' && Array.isArray(ENTRIES)) ENTRIES.forEach(addEntry);
    if (typeof ZAHAR_DICT_FILE !== 'undefined' && Array.isArray(ZAHAR_DICT_FILE)) ZAHAR_DICT_FILE.forEach(addEntry);
  }

  function themeOf(word) {
    var k = norm(word);
    if (_THEME_MAP[k]) return _THEME_MAP[k];
    var st = chatStem(k);
    for (var t in THEME_WORDS) {
      var ws = ' ' + THEME_WORDS[t] + ' ';
      if (ws.indexOf(' ' + st + ' ') >= 0) return t;
      /* №59.9п: стем-в-стем — «карас» найдет «карась» в любом падеже */
      var warr = THEME_WORDS[t].split(' ');
      for (var wi = 0; wi < warr.length; wi++) {
        if (warr[wi] && (norm(warr[wi]) === k || chatStem(norm(warr[wi])) === st)) return t;
      }
    }
    return 'generic';
  }

  /* 50: служебные слова не вытягивают словарные статьи
     («только» → «толко» → «толк» тянул статью «Толки») */
  var MENTION_STOP = {};
  'больше меньше нет разве кроме пожалуй нечего только лишь очень даже может также чтоб когда потом еще опять зато впросто просто давно долго сейчас нынче вчера утром вечером ночью сегодня тут здесь вот этот это такое какой какая какое какие который нужен нужно надо буду будет хочу могу есть ест был была тоже лучше хуже тогда большой большая большое большие сколько сколко сколь'.split(' ').forEach(function (w) { if (w) MENTION_STOP[norm(w)] = 1; });

  var lastMention = null;
  function mentionReply(q, n) {
    /* 59.9д: охрана приветствий — «доброе утречко» не должно цеплять статьи лексикона (Добре) */
    if (/(не|ни)\s+(было|хочу|желаю|буду|добр|хорош|рад)/.test(n)) return null; /* 59.9и: «не доброе утро» — тема молчитъ, мозгъ дастъ отказъ */
    if (/(добр[а-яё]*\s+(утр[а-яё]*|утречк|ден[а-яё]*|день|дня|вечер[а-яё]*|ноч[а-яё]*)|(утр[а-яё]*|утречк|ден[а-яё]*|день|дня|вечер[а-яё]*|ноч[а-яё]*)\s+добр[а-яё]*)/.test(n)) return null;
    /* №119 Блок5.4: новости — мимо города-темы, къ newsPool71 */
    if (/(?:новост|в[еѣ]ст|слышно)/.test(n)) return null;
    /* №59.9п: анафора — «про него / о ней» тянуть последнюю статью лексикона */
    if (lastMention && /(^|[^а-яё])(него|нее|ней|н[её]м)([^а-яё]|$)/.test(n)) {
      n = n.replace(/(^|[^а-яё])(него|нее|ней|н[её]м)([^а-яё]|$)/g, '$1' + norm(lastMention.w) + '$3');
    }
    /* №59.9п: вопрос о живом слове (клюет/ловится/знаешь) — не тизеръ, путь въ мозгъ за статьей */
    if (/(?:(?:^|[^а-я])(клю[её]т|клюют|ловится|ловят|водится|водят|бер[её]тся|знаешь))/.test(n)) return null;
    var toks = n.split(' ');
    if (toks.length <= 1) return null;             /* одиночное слово — пусть мозг отвечает справкой */
    if (MENTION_NOTQ.test(n)) return null;          /* прямой вопрос — путь в мозг */
    if (!MENTION_IDX) buildMention();
    var padded = ' ' + n + ' ', hit = null, hit56 = null, bestLen56 = 0;
    for (var pk in MENTION_PHR) {
      if (padded.indexOf(' ' + pk + ' ') >= 0) { hit = MENTION_PHR[pk]; break; }
    }
    if (!hit) {
      /* 56: подборъ по максимальному совпаденію буквъ — не первый попавшийся */
      for (var i = 0; i < toks.length; i++) {
        var t = toks[i];
        if (_ADDR_STOP[t] || _ADDR_STOP[chatStem(t)] || MENTION_STOP[t] || MENTION_STOP[chatStem(t)]) continue; /* 48+50 */
        var cand56 = MENTION_IDX[t] || MENTION_IDX[chatStem(t)];
        if (cand56 && t.length > bestLen56) { bestLen56 = t.length; hit56 = cand56; }
      }
      if (hit56) hit = hit56;
    }
    if (!hit) return null;
    lastMention = hit;
    /* общая память с мозгом: его «еще» выдаст записку (b) — потому у личной статьи поле d */
    try {
      window.ZAHAR_SESSION = window.ZAHAR_SESSION || { lastWord: null, lastField: null };
      window.ZAHAR_SESSION.lastWord = { w: hit.w, b: hit.b, d: hit.d, t: (window.__zaharTurn59e || 0) };
      window.ZAHAR_SESSION.lastField = hit.own ? 'd' : 'b';
      counterTopic = themeOf(hit.w);
    } catch (e) {}
    /* №115: спячные звѣри — зимой не сезонъ */
    var _m115 = new Date().getMonth();
    if (themeOf(hit.w) === 'beast' && /барсук|медвед|сурок|бурундук/.test(hit.w) && (_m115 >= 9 || _m115 <= 3)) {
      return fill('Ах, {W} — да нынчѣ не сезонъ, {N}: съ Покрова онъ въ нору лѣгъ, въ спячкѣ до вѣсны сидитъ. Тайга дремлетъ — ходить на такого зверя нынчѣ нѣтъ никакой охоты.').replace(/\{W\}/g, hit.w);
    }

    var pool = THEME_REACT[themeOf(hit.w)] || THEME_REACT.generic;
    return fill(pick(pool)).replace(/^\s*\{W\}/, function () { return hit.w.charAt(0).toUpperCase() + hit.w.slice(1); }).replace(/\{W\}/g, hit.w);
  }

  /* расширенные договаривания: «а подробнее», «расскажи еще», «дальше» */
  function extendFollow(n) {
    try { if (window.__zaharNewsQ71 && window.__zaharNewsQ71.length && /^(?:а\s+)?(?:ещ[её]|дальше|другие)(?:\s+(?:какие|новости|вест[иѣ]|есть))?\s*[?!.]*$/i.test(String(n || '').trim())) return fill(newsPool71(n)); } catch (eNQ71) {}
    if (!window.ZAHAR_SESSION || !window.ZAHAR_SESSION.lastWord) return null;
    try { if (((window.__zaharTurn59e || 0) - ((window.ZAHAR_SESSION.lastWord && window.ZAHAR_SESSION.lastWord.t) || -999)) > 1) return null; } catch (eLw59) {}
    if (!/(подробнее|подробней|расскажи еще|расскажи еще|еще про|еще про|что еще|что еще|ну-с, дальше|ну-с дальше|^дальше|^да$|^давай|^расскажи|^хорошо|^валяй|^продолжай)/.test(n)) return null;
    var _sig59e = n.split(/[^а-яё]+/).filter(function (w) {
      return w.length >= 4 && !/^(еще|еще|подробнее|подробней|расскажи|дальше|давай|хорошо|валяй|продолж|продолжай|ну-с)$/.test(w) &&
        String((window.ZAHAR_SESSION && window.ZAHAR_SESSION.lastWord && window.ZAHAR_SESSION.lastWord.w) || '').indexOf(w.slice(0, 3)) !== 0;
    });
    if (_sig59e.length) return null; /* 59.9е: значимое слово — дорога въ словарь */
    if (typeof zaharFollowUp !== 'function') return null;
    var r = null;
    try { r = zaharFollowUp(); } catch (e) { return null; }
    if (r == null) return null;
    /* 55: если мозгъ собрался повторить только что сказанное — не повторяемъ */
    try {
      var rr56 = String(r).replace(/\s+/g, ' ').trim();
        /* №117: рыбьи дѣла повторяемъ безъ «Задайте иную» — прогнозъ на день одинъ */
      if (/рыб|(?:(?:^|[^а-я])клю)|(?:(?:^|[^а-я])улов)|снаст|живца|жерлиц|мормышк|закидк|осетр|стерля|нельм|муксун|щук|карас|сорог|(?:(?:^|[^а-я])елец)|нал[иі]м|(?:(?:^|[^а-я])лещ)|окун|(?:(?:^|[^а-я])ерш)|судак|хариус|таймен|пеляд/.test(rr56)) return r;
      var ring56 = window.ZAHAR_SESSION.repRing || [];
      for (var _q56 = 0; _q56 < ring56.length; _q56++) if (ring56[_q56] === rr56) return fill(pick(EXTEND_DONE));
    } catch (e55) {}
    return r;
  }

  /* общая память тем: чат и мозг видят одну и ту же тему */
  function syncTopic(t) {
    try {
      window.ZAHAR_SESSION = window.ZAHAR_SESSION || { lastWord: null, lastField: null };
      window.ZAHAR_SESSION.chatTopic = t;
    } catch (e) {}
  }
  /* тематические встречные вопросы поверх старой механики counterText/counterReply */
  var _counterText = counterText, _counterReply = counterReply;
  counterText = function () {
    if (counterTopic && THEMED_COUNTERS[counterTopic] && !OLD_TOPICS[counterTopic]) {
      var c = THEMED_COUNTERS[counterTopic]; lastCounter = true;
      return fill(c.q);
    }
    return _counterText();
  };
  counterReply = function (n) {
    var r = _counterReply(n);
    if (r) return r;
    if (counterTopic && /(^|[^а-я])(давно|долго|годами)([^а-я]|$)/.test(n) && !/аппарат|телеграф|станц|служиш/i.test(n)) { /* эт.14 №82: стажъ — не «давно ли» старого дѣла */
      counterTopic = null; lastCounter = true;
      return fill('Дело старое, {A}: рука набита — это сразу слышно. Похвально.');
    }
    var t = counterTopic;
    if (t && THEMED_ANSWERS[t]) {
      counterTopic = null; lastCounter = false;
      var a = THEMED_ANSWERS[t];
      /* 41: только ясные ответы — «удача» и «свиданье» не согласие */
      if (/(^|[^а-я])(да|ага|конечно|точно|верно|именно|бывал|ходил|люблю|пивал|отведал|слыхал)([^а-я]|$)/.test(n)) return fill(a.yes);
      if (/(^|[^а-я])(нет|не очен|так себе|не слыхал|неслыхал|не был|проездом)([^а-я]|$)/.test(n)) return fill(a.no);
      return null;
    }
    return null;
  };
  /* ================= конец блока связности ================= */

    /* ================= 19: справка по прямым вопросам =================
     «что ты знаешь про X» мозг не понимает (его регэкспы знают только
     «что такое X») — потому справку отдает слой, по ОБОИМ словарям:
     сперва личный, потом словарь сайта. Узоры — под нормализованный
     текст (norm отрезает мягкий знак: «знаешь» -> «знаеш»). */
  var REF_RE = /(что\s+(?:ты\s+)?знае|что\s+(?:тебе\s+)?известно|что\s+скаже|знае(?:ш|шь)?\s+ли\s+(?:ты\s+)?(?:о|об|обо|про)|расскажи\s+(?:о|об|обо|про))/;
  /* синонимы и разговорные имена: падежи, которые стеммер не сводит */
  var REF_SYN = {
    лиса: 'лисица', лису: 'лисица', лисе: 'лисица', лисы: 'лисица', лисой: 'лисица', лисою: 'лисица',
    векша: 'белка', векшу: 'белка', векши: 'белка',
    чир: 'сырок', чира: 'сырок', чиру: 'сырок', чиром: 'сырок'
  };
  function refFind(tok) {
    if (MENTION_IDX[tok]) return MENTION_IDX[tok];
    var st = chatStem(tok);
    if (st && MENTION_IDX[st]) return MENTION_IDX[st];
    var syn = REF_SYN[tok] || REF_SYN[st];
    if (syn) return MENTION_IDX[syn] || MENTION_IDX[chatStem(syn)];
    return null;
  }
  function refLookup(q, n) {
    if (!REF_RE.test(n)) return null;
    var m = n.match(/(?:\s|\A)(?:про|обо|об)\s+([а-я0-9\-\s]+)\s*$/);
    if (!m || !m[1]) return null;
    if (!MENTION_IDX) buildMention();
    /* №144: дореформенные родительныя — «горнаго» → «горного», «синяго» → «синего» */
    var toks = m[1].split(' ').filter(Boolean)
      .map(function (t144) { var _t145 = String(t144).replace(/аго$/, 'ого').replace(/яго$/, 'его'); if (/^опят[аыуе]?$/.test(_t145)) _t145 = 'опенок'; return _t145; }) /* №145: «опята» къ статьѣ гриба */
      .sort(function (a, b) { return b.length - a.length; });
    var e = null;
    var phrase = m[1].replace(/\s+/g, ' ').replace(/аго(\s|$)/g, 'ого$1').replace(/яго(\s|$)/g, 'его$1');
    if (MENTION_PHR[phrase]) e = MENTION_PHR[phrase];
    if (!e) for (var k = 0; k < toks.length; k++) { e = refFind(toks[k]); if (e) break; }
    /* №144: стемная сверка фразы — «горнаго инженера» находитъ статью «горный инженеръ» по общимъ приставамъ (3 буквы и болѣе) */
    if (!e && toks.length > 1) {
      var _qSt144 = [];
      for (var _qw144 = 0; _qw144 < toks.length; _qw144++) _qSt144.push(chatStem(toks[_qw144]));
      for (var _ph144 in MENTION_PHR) {
        var _pw144 = _ph144.split(' ');
        if (_pw144.length !== _qSt144.length) continue;
        var _used144 = {};
        var _hit144 = -1;
        for (var _pi144 = 0; _pi144 < _pw144.length; _pi144++) {
          _hit144 = -1;
          var _ws144 = chatStem(_pw144[_pi144]) || '';
          for (var _qk144 = 0; _qk144 < _qSt144.length; _qk144++) {
            if (_used144[_qk144]) continue;
            var _qs144 = _qSt144[_qk144] || '';
            var _mn144 = Math.min(_ws144.length, _qs144.length);
            if (_mn144 >= 3 && _ws144.slice(0, _mn144) === _qs144.slice(0, _mn144)) { _hit144 = _qk144; break; }
          }
          if (_hit144 < 0) break;
          _used144[_hit144] = true;
        }
        if (_hit144 >= 0) { e = MENTION_PHR[_ph144]; break; }
      }
    }
    if (!e) return null;
    try {
      window.ZAHAR_SESSION = window.ZAHAR_SESSION || { lastWord: null, lastField: null };
      /* запись справки: главную строку уже показали — «еще» отдает вторую */
      window.ZAHAR_SESSION.lastWord = e.own ? { w: e.w, b: e.b, d: e.d } : { w: e.w, b: e.d, d: '' };
      window.ZAHAR_SESSION.lastField = 'b';
    } catch (err) {}
    counterTopic = null; awaitingJob = false;
    var body = e.b || e.d;
    var out = body;
    if (out.toLowerCase().indexOf(norm(e.w)) !== 0) out = cap(e.w) + ' — ' + out;
    if (e.own && e.d && e.b) out += ' (Могу подробнее разсказать — желаете?)';
    if (e.own && e.d && e.b) {
      window.__zaharOffer148 = { d: e.d, tick: (window.__zaharTurn59e || 0) };
    }
    return out;

  }

  /* №59.6: кастомъ-первымъ — пары ZAHAR_CUSTOM_DATA отвечают раньше ярусовъ чата.
     Критерий: ключ покрываетъ больше половины значимыхъ словъ депеши (цѣлые слова отъ 4 буквъ,
     стемы по первымъ 5 буквамъ). Рыбья семья (рыбач/рыбалк/удочк) — одиночный ключ ловится
     только у рыбьихъ пар. Сезонные условія сходятся съ нынешнимъ мѣсяцемъ; невѣдомые
     условія (полъ/возрастъ) опускаютъ вариацию на низкій ярусъ. */
  function customFirst(qRaw, n) {
    /* №62: команды — мимо фаззи-матчера кастома */
    var _cb62 = String(qRaw || '').toLowerCase().replace(/ё/g, 'е');
    if (/^(забудьте|забудь|забыть)(\s|$|:)/.test(_cb62) || /^научи(ть)?(\s|:|$)/.test(_cb62) || /^(кто ты|ты кто)(\s|\?|$)/.test(_cb62) || /^что такое\s/.test(_cb62) || /^сколько мне\s/.test(_cb62)) return '';

    try {
      var data = window.ZAHAR_CUSTOM_DATA;
      if (!data || !data.pairs || !data.pairs.length) return '';
      var dep = String(n || '').toLowerCase().replace(/ё/g, 'е').replace(/ѣ/g, 'е').trim();
      if (!dep) return '';
      /* №59.6а: команда забвенья мимо кастома — ее ловит стражъ в install() */
      if (/^(?:забуд(?:ьте|ь)?|забыть)(\s|$|:)/.test(dep)) return '';
      if (/(^|[^а-я])(не|ни)\s*(хочу|буду|собираюсь|желаю|люблю|намерен)/.test(dep)) return ''; /* 59.9е: отказъ не открывает пару */
/* №114: воскресный вызовъ — въ выходной Захара на службу позвали, и он за аппаратомъ */
      var _dw114 = new Date().getDay();
       if (_dw114 === 0 && !/(^|[^а-я])не\s+(пойдем|пойд[её]м|пошли|сходим|сходить|идем|идем)/.test(dep) && (
        /(?:(?:^|[^а-я])(пошли|пойдем|пойдем|сходим|сходит|сходить|идем|идем|давай|собирайся|погуляем|тогда))/.test(dep) && /(трактир|рыбалк|рыбач|на\s+обь|обь|гулять)/.test(dep) ||
        (/сегодня|нынче|сейчас/.test(dep) && /воскресен/.test(dep))
      )) {
        var _co114 = [
          'сменщикъ Черныхъ слѣгъ съ лихорадкой — покуда его мѣсто за аппаратомъ, я въ сменѣ за двоихъ',
          'уполномоченный прислалъ казенную депешу — разборъ да сводка до съѣда, отъ аппарата не отступиться',
          'линію на Новой деревнѣ оборвало — съ рассвета тянули проволоку, покуда не стынетъ',
          'начальство съ инспекціей нагрянуло — аппарат проверяютъ, меня при немъ держатъ'
        ];
        var _k114 = Math.floor(Date.now() / 6048e5) % _co114.length;
        return 'Увы, сударь: нынче воскресенье — выходной мой, да меня на службу вызвали: ' + _co114[_k114] + '. Покуда я за аппаратомъ — трактиръ да Обь на грядущее воскресенье отложимъ.';
      }


      var STO = {};
      'может лучше и а но или же да что как это эти этот эта тот так тоже также ведь вот ну бы ли лишь уже еще еще только очень даже там тут здесь про для под над без не ни при чем за зачем когда где куда почему разве если будто все весь вся от до я ты мы вы он она оно они меня мне тебя тебе вас вам нас нам его ее их мой моя мои твой твоя ваше ваш наш наше сам самый кто такой какой какая каких какие'.split(' ').forEach(function (w) { STO[w] = 1; });
      var dw = dep.split(/[^а-я]+/).filter(function (w) { return w.length >= 3 && !STO[w]; });
      /* №110: рыбья депеша кастому не по чину — пары «рыбачишь», «сходим на рыбалку» мимо; ведемъ къ клѣв-оцѣнкѣ */
      if (/рыбач|рыбалк|(?:(?:^|[^а-я])лов|половит|улов)|снаст|(?:(?:^|[^а-я])клю)|клев|пойм|удочк|блесн|мормыш|живец|нажив|жор/.test(dep)) return '';
 /* №113: звѣриная депеша кастому не по чину — барсукъ, заяцъ и прочіе ведутъ къ охотничьей нитѣ */
      if (/барсук|заяц|зайц|косул|глухар|тетерев|собол|рябчик|куропатк|белк|медвед|(?:(?:^|[^а-я])волк)|куниц|горноста|росомах|выдр|бобр|кабан|(?:(?:^|[^а-я])олен)|сурк|хорьк|(?:(?:^|[^а-я])норк)|рысь/.test(dep)) return '';
       /* №59.7: отъ 3 буквъ — «еда» больше не выпадаетъ изъ ключа */
      var dsig = dw.length;
      /* №59.9м: флагъ трактира — голое «сходимъ» после трактирной пары */
      if (window.__zaharTavernFlag && !/(трактир|рыбалк|воскресень)/.test(dep) && dsig <= 3 && /^(давай\s+)?(сходим|пойдем|пошли)(\s|$)/.test(dep)) {
        window.__zaharTavernFlag = false;
        return 'Какъ буду свободенъ — обязательно сходимъ.';
      }

      var now = new Date();
      var mn = now.getMonth();
      var season = (mn === 11 || mn <= 1) ? 'winter' : (mn <= 4 ? 'spring' : (mn <= 7 ? 'summer' : 'autumn'));
      var FISH = /(рыбач|рыбалк|удочк)/;
      var depFish = FISH.test(dep);
      var cands = [];
      function stem5(w) { return w.length >= 5 ? w.slice(0, 5) : w; }
      function wordsOf(k) {
        return String(k || '').toLowerCase().replace(/ё/g, 'е').replace(/ѣ/g, 'е').split(/[^а-я]+/).filter(function (w) { return w.length >= 3 && !STO[w]; });
      }
      function covOf(kw) {
        var c = 0;
        for (var i = 0; i < kw.length; i++) {
          var w = kw[i], s5 = stem5(w), hit = false;
          for (var j = 0; j < dw.length; j++) {
            var di = dw[j];
            if (di === w) { hit = true; break; }
            if (w.length >= 5 && di.length >= 5 && (di.slice(0, 5) === s5 || di.indexOf(w) === 0 || w.indexOf(di) === 0)) { hit = true; break; }
          }
          if (hit) c++;
        }
        return kw.length ? c / kw.length : 0;
      }
      data.pairs.forEach(function (p) {
        var keys = [String(p.q || '')].concat((p.qs || []).map(String));
        var best = 0;
        for (var i = 0; i < keys.length; i++) {
          var kw = wordsOf(keys[i]);
          if (!kw.length) continue;
          var cov = covOf(kw), ok = false;
          if (kw.length >= 2) { ok = cov > 0.5; }
          else {
            var single = kw[0];
            if (FISH.test(single)) ok = depFish || dsig <= 2;
            else ok = dsig <= 2;
          }
          if (ok && cov > best) best = cov;
        }
        if (best > 0) cands.push({ cov: best, p: p });
      });
      if (!cands.length) return '';
      cands.sort(function (a, b) { return b.cov - a.cov; });
      var topC = cands[0].cov, top = [];
      for (var i = 0; i < cands.length; i++) if (cands[i].cov === topC) top.push(cands[i]);
      var pair = __zDeck156(top).p;
      var vars = (pair.vars || []);
      var t1 = [], t2 = [], t3 = [];
      for (var i = 0; i < vars.length; i++) {
        var v = vars[i], cs = (v.c || []), hasSeason = false, seasonOk = false, hasPwx142 = false, pwxOk142 = true, unknown = false;
        for (var j = 0; j < cs.length; j++) {
          var cond = String(cs[j] || '');
          if (cond.indexOf('season:') === 0) { hasSeason = true; if (cond.slice(7) === season) seasonOk = true; }
          /* №142: pwx:ok/pwx:no — наличіе давленія на приборахъ; неразрѣшенная вариація съъедается */
          else if (cond.indexOf('pwx:') === 0) {
            hasPwx142 = true;
            var _pwOk = false;
            try {
              var _pd142 = (typeof W75 !== 'undefined' && W75 && W75.data && W75.data.days) ? (W75.data.days[0] || null) : null;
              if (_pd142 && typeof _pd142.pressure === 'number') _pwOk = true;
              if (!_pwOk && typeof WXN !== 'undefined' && WXN && WXN.data && typeof WXN.data.p === 'number') _pwOk = true;
              if (!_pwOk) { var _fcp142 = fullCacheGet(); if (_fcp142 && typeof _fcp142.pressure === 'number') _pwOk = true; }
            } catch (e142p) {}
            pwxOk142 = (cond.slice(4) === 'ok') ? _pwOk : !_pwOk;
          }
          else unknown = true;
        }
        if (!cs.length) t2.push(v);
        else if (unknown) t3.push(v);
        else if (!pwxOk142) { /* №142: условіе не сошлось — вариація не вылавливается */ }
        else if ((hasSeason && seasonOk) || (!hasSeason && hasPwx142)) t1.push(v);
      }
      var pool = t1.length ? t1 : (t2.length ? t2 : (t3.length ? t3 : null));
      if (!pool) return '';
      var pv = __zDeck156(pool);
      try { window.__zaharTavernFlag = (String(pair.topic || '') === 'трактир'); } catch (eTF59m) {} /* №59.9м */
      return String(pv.t || '');
    } catch (eC) { return ''; }
  }
  /* ============================================================
     №59.9н: казенный конструкторъ (zaharCompose). Ярусы молчали —
     Захаръ собираетъ реплику изъ кусковъ: зачинъ + фактъ + хвостъ.
     Факты: казенныя справки и послѣдняя статья лексикона; одинъ и
     тот же фактъ перестраивается каркасами по чередованію, анти-повторъ
     по кольцу репликъ. Ранжировщикъ USER2 (zaharEmbedRank) зовется
     безъ ожиданія: успѣлъ — порядокъ кандидатовъ запоминается на
     следующий ходъ того же ярлыка; не успѣлъ — жребій. Любимыя словца
     вшиты въ каркасы — не болѣе одного на реплику.
     ============================================================ */
  /* №59.9о: сомнительные «имена» — статьи, словца и быт, именемъ не мнятся */
  var COMP_BADNAME = /(толкован|лексикон|словар|аппарат|трактир|самовар|карас|налим|шуба|пальто|примет|погод|морзе|баромет|априори|констатирован|ламентац|осведоми|неужто|ежели|позвольте|извольте|барнаул|демидов|гость|судар)/;
  var COMP_WANT = /(что расскаже|что расскажит|что послушать|чем удивиш|чем удивит|поболта|поговорим|болтаем|что новенького|есть новенькое|расскажи что-нибудь|расскажи что нибудь|расскажи о чем-нибудь|расскажи о чем нибудь|скучно|развесел|потеш)/;
  var COMP_CONT = /(^|[^а-я])(а еще|а что еще|ну и что|и что дальше|что дальше|да ну|а потом|что было дальше|ну и как)([^а-я]|$)/;
  var COMP_TAIL = [
    'На усъ мотаю, {N}, — и вамъ советую.',
    'Записывайте въ тетрадку, авось пригодится.',
    'Вотъ таковы депешіи жизни, {N}.',
    'Аппаратъ благодаритъ за любопытство.',
    'Ключъ молчитъ, а я — говорю.'
  ];
  var COMP_TALK = [
    'Между депешами затишье, {N}: почитываю лексиконъ да записываю словца. Что васъ интересуетъ — рыба, приметы, городъ?',
    'Занимаюсь темъ, что ленту читаю да чай пью. А изъ приметъ любопытное: дымъ столбомъ — къ стуже, туманъ надъ Обью — къ оттепели.',
    'Позвольте вопросить васъ, {N}: о чемъ желаете поговорить? О рыбалке, о заводѣ, о приметахъ — у меня всѣ записи наготовѣ.'
  ];
  var COMP_SKEL = [
    'Априори, въ лексиконѣ значится: {W} — {B} {D}',
    'Констатировано, {N}: {B} {T}',
    'Извольте видѣть, {N}: {B} {D}',
    'Неужто не слыхали, {N}? {B}',
    'Слыхалъ я занятную запись: {B} {D} {T}',
    'Сіе слово по-своему дивное, {N}: {B}',
    'Ежели угодно — растолкую: {W} — {B} {D}',
    'Позвольте вопросить... покуда самъ отвечу: {B} {T}'
  ];
var COMP_FACTS = (function () { try { return (window.ZAHAR_SHELVES && window.ZAHAR_SHELVES.COMP_FACTS) || []; } catch (eS168) { return []; } })();

  
  /* №82: мержъ полокъ казенныхъ дѣлъ изъ файла (zahar_shelves.js подключается до чата) */
  (function () {
    try {
      var SH82 = window.ZAHAR_SHELVES_KAZEN || [];
      if (!SH82.length) return;
      function n82(s) { return String(s || '').toLowerCase().replace(/ё/g, 'е').replace(/ѣ/g, 'е').replace(/і/g, 'и').replace(/[\u0456]/g, 'и').replace(/[\u0463]/g, 'и').replace(/[\u0467]/g, '').replace(/[ъь]/g, '').replace(/[^а-я ]/g, ' ').replace(/\s+/g, ' ').trim(); }
      var have82 = {};
      COMP_FACTS.forEach(function (F) { have82[n82(F.name)] = 1; });
      var add82 = 0;
      SH82.forEach(function (S) {
        var nm = n82(S.label);
        if (!nm || have82[nm]) return;
        have82[nm] = 1;
        var w0 = nm.split(' ')[0];
        var stem = w0.replace(/(ов|ев|ин|ам|ах|ой|ем|им|ом|ум|ым|ій|а|я|ы|и|у|ю|е|о|й)$/, '');
        if (stem.length < 4) stem = w0;
        var pat = stem.split('').map(function (ch) { return (ch === 'и') ? '[иі]' : (ch === 'е') ? '[еѣ]' : ch; }).join('');
        COMP_FACTS.push({ name: S.label, keys: [new RegExp(pat, 'i')], texts: [String(S.fact || '')] });
        add82++;
      });
      try { console.log('[zahar_chat] №82: полокъ изъ файла казенныхъ дѣлъ добавлено: ' + add82); } catch (eL82) {}
    } catch (e82) {}
  })();
/* №59.9о: пять полокъ конструктора — словарь+выученное, казенныя статьи,
     кастомъ по темамъ, память репликъ; анти-повторъ — COMP_SHELF_RING */
  var COMP_SHELF_RING = [];
  function zaharShelfPush(t) {
    if (!t || COMP_SHELF_RING.length >= 40) return;
    var key = norm(String(t)).replace(/\s+/g, ' ').slice(0, 80);
    if (key && COMP_SHELF_RING.indexOf(key) < 0) COMP_SHELF_RING.push(key);
  }
  function zaharShelfSeen(t) {
    if (!t) return false;
    var key = norm(String(t)).replace(/\s+/g, ' ').slice(0, 80);
    return key ? COMP_SHELF_RING.indexOf(key) >= 0 : false;
  }
  var COMP_TOPIC_MAP = [
    { re: /(рыбалк|рыбач|карас|налим|щук|ерш|окун|удочк|клев|стариц|невод)/, topic: 'рыбалка' },
    { re: /(охот|ружь|берданк|глухар|тетерев|тайга|заяц|белк|охотничь)/, topic: 'охота' },
    { re: /(книг|чита|лексикон|словар|журнал|газет)/, topic: 'книги' },
    { re: /(музык|гармон|гитар|патефон|оркестр|романс|песн)/, topic: 'увлечения' }
  ];
  function zaharShelfFacts(nQ, rawQ, topicW) {
    var out = [];
    try {
      var qn = String(nQ || norm(rawQ || ''));
      /* полка 1: словарь + выученное со станції */
      var dict = null;
      try {
        dict = (typeof ZAHAR_DICT_EXTRA !== 'undefined' && Array.isArray(ZAHAR_DICT_EXTRA) && ZAHAR_DICT_EXTRA.length)
          ? ZAHAR_DICT_EXTRA
          : (typeof ZAHAR_DICT_FILE !== 'undefined' && Array.isArray(ZAHAR_DICT_FILE) ? ZAHAR_DICT_FILE : null);
      } catch (eS1) { dict = null; }
      if (dict && dict.length) {
        var cand = null, stem = null;
        if (topicW) {
          var tw = norm(String(topicW));
          stem = tw.slice(0, Math.max(4, tw.length - 2));
          for (var d1 = 0; d1 < dict.length && !cand; d1++) {
            var e1 = dict[d1];
            if (e1 && e1.w && e1.b && norm(e1.w).indexOf(stem) === 0 && !zaharShelfSeen(e1.b)) cand = e1;
          }
        }
        if (!cand) {
          var words = qn.split(/\s+/);
          for (var d2 = 0; d2 < words.length && !cand; d2++) {
            var wq = words[d2];
            if (!wq || wq.length < 4) continue;
            for (var d3 = 0; d3 < dict.length; d3++) {
              var e3 = dict[d3];
              if (e3 && e3.w && e3.b && norm(e3.w) === wq && !zaharShelfSeen(e3.b)) { cand = e3; break; }
            }
          }
        }
        if (cand) out.push(String(cand.b) + (cand.d ? ' ' + cand.d : ''));
      }
      /* полка 2 (№81): казенныя статьи — сперва по смыслу депеши (стемменое
         сходство съ 1127 статей words.js), при промахѣ — случайная;
         всѣ только съ дореформенной статьей b, безъ повторовъ */
      if (out.length < 2 && typeof ENTRIES !== 'undefined' && Array.isArray(ENTRIES) && ENTRIES.length) {
        var candW81 = null;
        try {
          var words81 = qn.split(/\s+/);
          for (var w81 = 0; w81 < words81.length && !candW81; w81++) {
            var wq81 = words81[w81];
            if (!wq81 || wq81.length < 5) continue;
            var st81 = wq81.slice(0, Math.max(4, wq81.length - 2));
            for (var e81 = 0; e81 < ENTRIES.length; e81++) {
              var en81 = ENTRIES[e81];
              if (en81 && en81.w && en81.b && String(en81.b).length > 40 && norm(String(en81.w)).indexOf(st81) === 0 && !zaharShelfSeen(en81.b)) { candW81 = en81; break; }
            }
          }
        } catch (e81w) { candW81 = null; }
        if (candW81) out.push(String(candW81.b) + (candW81.d ? ' ' + candW81.d : ''));
        for (var tr2 = 0; tr2 < 12 && out.length < 2; tr2++) {
          var e2 = ENTRIES[(Math.random() * ENTRIES.length) | 0];
          if (e2 && e2.b && String(e2.b).length > 40 && !zaharShelfSeen(e2.b)) { out.push(String(e2.b)); break; }
        }
      }
      /* полка 3: кастомъ — базовый вариантъ по темѣ */
      if (out.length < 2 && window.ZAHAR_CUSTOM_DATA && Array.isArray(window.ZAHAR_CUSTOM_DATA.pairs) && window.ZAHAR_CUSTOM_DATA.pairs.length) {
        var topic = null;
        if (topicW) {
          var tn = norm(String(topicW));
          for (var c0 = 0; c0 < COMP_TOPIC_MAP.length && !topic; c0++) if (COMP_TOPIC_MAP[c0].re.test(tn)) topic = COMP_TOPIC_MAP[c0].topic;
        }
        if (!topic) for (var c1 = 0; c1 < COMP_TOPIC_MAP.length && !topic; c1++) if (COMP_TOPIC_MAP[c1].re.test(qn)) topic = COMP_TOPIC_MAP[c1].topic;
        var pool = topic ? window.ZAHAR_CUSTOM_DATA.pairs.filter(function (p) { return p && p.topic === topic; }) : [];
        if (!pool.length) {
          pool = window.ZAHAR_CUSTOM_DATA.pairs.filter(function (p) {
            var qs = (p.qs || []).concat([p.q]);
            for (var k1 = 0; k1 < qs.length; k1++) {
              var st = norm(String(qs[k1])).split(/\s+/);
              for (var k2 = 0; k2 < st.length; k2++) if (st[k2].length > 5 && qn.indexOf(st[k2]) >= 0) return true;
            }
            return false;
          });
        }
        if (pool.length) {
          var p2 = pool[(Math.random() * pool.length) | 0];
          var vs2 = (p2.vars || []).filter(function (v) { return v && (!v.c || !v.c.length); });
          if (vs2.length) {
            var t2b = fill(vs2[(Math.random() * vs2.length) | 0].t);
            if (!zaharShelfSeen(t2b)) out.push(t2b);
          }
        }
      }
      /* полка 4: память репликъ — одна за ходъ */
      if (out.length < 2 && typeof ZAHAR_MEMORY !== 'undefined' && Array.isArray(ZAHAR_MEMORY) && ZAHAR_MEMORY.length) {
        var mem2 = null;
        for (var _m2i = 0; _m2i < 6 && !mem2; _m2i++) {
          var _m2c = ZAHAR_MEMORY[(Math.random() * ZAHAR_MEMORY.length) | 0];
          if (!_m2c || !_m2c.a || !_m2c.a.length) continue;
          var _m2s = ((_m2c.q || []).join(' ') + ' ' + _m2c.a.join(' ')).toLowerCase();
          /* №59.9д: прощанья и дѣловыя пары полкѣ не приписываются */
          if (/(?:(?:^|[^а-я])(до завтра|до свидан|прощай|счастлив|пока|чтиша|чти)|распрощайся)/.test(_m2s)) continue;
          if (/(?:(?:^|[^а-я])(трактир|рыбалк|охот|погод|кл[её]в|демидов|лесопилк|пасх|крещен|градус|звер|утк|заяц|глухар)|расклевывает|поклевку|разнопогоде|поклевки|расклевывают|непогоде|поклевк|поклевка)/.test(_m2s)) continue;
          mem2 = _m2c;
        }
        if (mem2) {
          var t3 = fill(mem2.a[(Math.random() * mem2.a.length) | 0]);
          if (t3 && !zaharShelfSeen(t3)) out.push(t3);
        }
      }
    } catch (eSh) {}
    return out.slice(0, 2);
  }
  function zaharAssemble(q, parts, tag) {
    if (!parts || !parts.length) return '';
    var filled = parts.map(function (s) {
      return fill(s).replace(/ {2,}/g, ' ').trim();
    }).filter(function (s) { return s; });
    if (!filled.length) return '';
    var ring = [];
    try { ring = (window.ZAHAR_SESSION && window.ZAHAR_SESSION.repRing) || []; } catch (eR) { ring = []; }
    var fresh = filled.filter(function (s) {
      return ring.indexOf(s) === -1;
    });
    if (!fresh.length) fresh = filled;
    var idx = 0;
    try {
      if (window.__zaharCompRank && window.__zaharCompRank.tag === tag &&
          typeof window.__zaharCompRank.idx === 'number' &&
          window.__zaharCompRank.idx < fresh.length) {
        idx = window.__zaharCompRank.idx;
      } else {
        idx = (window.__zaharCompNo || 0) % fresh.length;
      }
      window.__zaharCompNo = ((window.__zaharCompNo || 0) + 1) % Math.max(1, fresh.length);
    } catch (eI) { idx = 0; }
    try {
      if (typeof window.zaharEmbedRank === 'function' && fresh.length > 1) {
        window.zaharEmbedRank(q, fresh).then(function (ord) {
          if (ord && ord.length) window.__zaharCompRank = { tag: tag, idx: ord[0] };
        }).catch(function () {});
      }
    } catch (eRk) {}
    try { zaharShelfPush(fresh[idx]); } catch (eP59) {}
    return fresh[idx];
  }
  function zaharCompose(q, n) {
    try {
      /* 1. казенныя справки — все ключевые группы обязаны сойтись */
      for (var fi = 0; fi < COMP_FACTS.length; fi++) {
        var F = COMP_FACTS[fi], ok = true, ki;
        for (ki = 0; ki < F.keys.length; ki++) if (!F.keys[ki].test(n)) { ok = false; break; }
        if (ok) { try { window.ZAHAR_SESSION = window.ZAHAR_SESSION || { lastWord: null, lastField: null }; window.ZAHAR_SESSION.lastWord = { w: F.name, b: F.texts[0] || '', d: null, a: null }; window.ZAHAR_SESSION.lastField = 'b'; window.__zaharFreshTick59e = (window.__zaharTurn59e || 0); } catch (eR82) {} return zaharAssemble(q, F.texts, 'справка:' + F.name); }
      }
      /* 2. явное приглашеніе к болтовнѣ или продолженіе темы */
      var lw = null;
      try { lw = window.ZAHAR_SESSION && window.ZAHAR_SESSION.lastWord; } catch (eL) { lw = null; }
      var wantChat = COMP_WANT.test(n);
      var cont = COMP_CONT.test(n) && lw && lw.w && lw.b;
      if (!wantChat && !cont) return '';
      if (!lw || !lw.w || !lw.b) {
        return zaharAssemble(q, COMP_TALK.concat(zaharShelfFacts(n, q, null)), 'болтовня');
      }
      var texts = COMP_SKEL.map(function (sk) {
        return sk
          .replace(/\{W\}/g, hardSign(lw.w))
          .replace(/\{B\}/g, lw.b || '')
          .replace(/\{D\}/g, lw.d || '')
          .replace(/\{T\}/g, pick(COMP_TAIL));
      });
      return zaharAssemble(q, texts.concat(zaharShelfFacts(n, q, lw.w)), 'тема:' + lw.w);
    } catch (eC) { return ''; }
  }
  /* №60.0б: годъ на дворѣ — пулъ и стражъ. Года Захаръ не запамятоваетъ:
     «какой сейчас годъ» — 1896-й, при настоящей датѣ (флагъ ZAHAR_CHAT_1896 = false) — реальный. */
  var YR1896 = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.YR1896) || [];
  function yearReply59() {
    if (window.ZAHAR_CHAT_1896 === false) {
      var _ry59 = new Date().getFullYear();
      return fill('Нынѣ, {N}, ' + _ry59 + '-й годъ отъ Рождества Христова.');
    }
    return fill(pick(YR1896));
  }

  /* №75: хворь собеседника — участливый пулъ */
  var SICK_CARE = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.SICK_CARE) || [];

  function chat(raw) { window.__zaharChatHandled155 = true; /* №155: ответ выдал chat — embed не подменяет реле */
    var q = String(raw || '').trim();
    try { if (window.ZaharCanonState && window.ZaharCanonState.normalizeInput) q = window.ZaharCanonState.normalizeInput(q); } catch (eNz166a) {} /* №166: единый входъ */
    /* №130-3 (Багъ 4): границы слова — «моржовой» не ловится; корень «ржь» покрытъ; «завтроа/завтро» → «завтра» */
    q = q.replace(/(^|[^а-яёіѣ])(?:рьж|ржь)([еёюя])/gi, '$1ружь$2'); /* №130-3 */
    q = q.replace(/(^|[^а-яёіѣ])завтроа(?=$|[^а-яёіѣ])/gi, '$1завтра'); /* №130-3 */
    q = q.replace(/(^|[^а-яёіѣ])завтро(?=$|[^а-яёіѣ])/gi, '$1завтра'); /* №130-3 */
    q = q.replace(/рассомах/gi, 'росомах'); /* №122в-4: опечатка росомахи — прежде всѣхъ стражей */
    if (!q) return null;
    /* №155.2: чай — перехватъ выше HANDLERS (повторный входъ wr11); №155.3: прямое чтение пула безъ _pk152 */
    var _qTea152c = String(q).toLowerCase().replace(/ё/g, 'е').replace(/ѣ/g, 'е');
    if (/чай/.test(_qTea152c) && /(?:зелен|черн|предпочита|какой\s+чай)/.test(_qTea152c)) {
      var _teaArr155 = (window.ZAHAR_PHRASES && Array.isArray(window.ZAHAR_PHRASES.TEA_CHOICE_152) && window.ZAHAR_PHRASES.TEA_CHOICE_152.length)
        ? window.ZAHAR_PHRASES.TEA_CHOICE_152
        : ((window.zaharReserve154 && window.zaharReserve154.TEA_CHOICE_152) || []);
      var _tea152c = _teaArr155.length ? __zDeck156(_teaArr155) : null;
      if (_tea152c) { try { window.zaharStamp121('chat'); } catch (eSt152c) {} if (window.zaharCtxSet152) window.zaharCtxSet152({ domain: 'chat', sub: 'tea' }); window.__zaharTail11 = true; window.__zaharLastGoodOut151 = String(_tea152c); return femizeOut(fillN11(_tea152c)); }
    }
    /* №59.9ж: морзе-ключъ трактира — по сырому депешу, до нормализации */
    var _rz59z = String(q).replace(/\s+/g, '');
    if (/^[.-]+$/.test(_rz59z) && _rz59z === '--.. .- .--. --- .-- . -.. -. -.-- .---'.replace(/\s+/g, '')) {
      try { loreReply._street = true; } catch (eMZ59z) {}
      try { if (typeof window.__zaharNoteTopic === 'function') window.__zaharNoteTopic('трактиръ', null, 0, true); } catch (eMZ59b) {} /* №59.9м */
      return fill('Трактиръ зовется на ключѣ, {N}: --.. .- .--. --- .-- . -.. -. -.-- .---. Рога марала надъ буфетомъ, каминъ изъ дикаго камня, шулюмъ наваристый — половой Игнатъ дѣло знаетъ.');
    }
    var n = norm(q);
    if (!n) return null;
    if (typeof window.zaharLamp1Entry154 !== 'function') { try { window.__zaharTurn59e = (window.__zaharTurn59e || 0) + 1; } catch (eT59e) {} } /* №154: инкрементъ хода живётъ въ диспетчерѣ Лампы-1; здѣсь — резервъ на случай отсутстія диспетчера */ /* №59.9е */
    try { window.__zaharQNorm130 = n; } catch (eQn84) {} /* эт.15 №84 */
    /* №153: отказъ отъ рыбалки — прежде узоровъ сговора (эт.2 п.2) */
    try {
      var _decl153 = /(?:^|[^а-я])не\s+(?:собираюсь|пойду|поеду|хочу|буду|иду)/i.test(n);
      if (_decl153) {
        var _invF153 = (window.__zaharInvite59 && window.__zaharInvite59.t === 'fish' && (window.__zaharTurn59e || 0) - (window.__zaharInvite59.tick || -99) <= 1);
        if (/рыб/.test(n) || _invF153) {
          var _iceT153 = null;
          try { _iceT153 = (window.ZAHAR_K74 && window.ZAHAR_K74.data && window.ZAHAR_K74.data.iceInfo && window.ZAHAR_K74.data.iceInfo.t) || null; } catch (eIce153) {}
          var _isWin153 = (_iceT153 != null && Number(_iceT153) >= 15);
          var _plD153 = (window.ZAHAR_PHRASES && (_isWin153 ? window.ZAHAR_PHRASES.FISHING_DECLINE_WINTER_153 : window.ZAHAR_PHRASES.FISHING_DECLINE_OPEN_153)) || null;
          if (_plD153 && _plD153.length) {
            var _rd153 = __zDeckIdx156(_plD153);
            window.zaharStamp121('klev') /* №155: канонъ — реле klev на ШИНЕ 9 */;
            lastTopic59 = 'fish';
            if (typeof awaitingJob !== 'undefined') awaitingJob = false;
            return (typeof femizeOut === 'function') ? femizeOut(fill(String(_plD153[_rd153]))) : fill(String(_plD153[_rd153]));
          }
        }
      }
    } catch (eDecl153) {}
    /* №153: единый слушатель — рыба на следующий ходъ («а налимъ», «а судакъ») */
    try {
      var _ctx153 = window.__zaharTurnCtx;
      if (_ctx153 && (window.__zaharTurn59e || 0) - (_ctx153.turn || -99) === 1) {
        var _qt153 = _ctx153.askedQType || _ctx153.domain || '';
        var _vest153 = /(?:похолодал|потепл[её]|стало\s+(?:теплее|холоднее)|нас\s+похолодало|(?:^|[^а-я])(?:минус|плюс)\s*\d+|\d+\s*градус)/i.test(n) && (_qt153 === 'weather' || _ctx153.domain === 'weather');
        if (_vest153) {
          try { var _awq153 = (typeof answerWeather === 'function') ? answerWeather : window.__zaharAW153; if (_awq153) return _awq153(); } catch (eVq153) {}
        }
        if ((_qt153 === 'fish') && /(?:^|[^а-я])а\s+(?:нал[иі]м|судак|щук|окун|карась|лещ|ерш|сорог|плотв)/.test(n)) {
          var _fr153 = null;
          try { _fr153 = window.zaharFishReply(n); } catch (eFr153) {}
          if (_fr153) {
            window.zaharStamp121('klev') /* №155: канонъ — реле klev на ШИНЕ 9 */;
            lastTopic59 = 'fish'; lastTopicTick59 = (window.__zaharTurn59e || 0);
            if (typeof awaitingJob !== 'undefined') awaitingJob = false;
            return (typeof femizeOut === 'function') ? femizeOut(fill(String(_fr153))) : fill(String(_fr153));
          }
        }
      }
    } catch (eLis153) {}
    /* эт.15 №83 diag: хуки с пометкой сработавшего */
    try {
      var M15 = window.ZAHAR_MEMORY15, P15 = window.ZAHAR_PHRASES;
      window.__hook15 = null;
      if (M15 || P15) {
        var _r15 = null;
        if (M15) {
          if (!M15._re15) M15._re15 = {
            yuz1: /(?:как|что такое|как устроен|расскажи).{0,26}аппарат.{0,8}юза|аппарат.{0,8}юза.{0,26}(?:устроен|как|что такое|расскажи|какой)|расскажи.{0,14}про юза|кто такой юз/i,
            yuz2: /^(?:(?:да|конечно)[,.!\s]+)?(?:давай|подробнее|подробней|желаю|да)[!.?]{0,2}$/i,
            morze: /(?:чем|как|отлича|разница|различ).{0,26}юза.{0,26}морз[её]|морз[её].{0,26}(?:от|отлич).{0,26}юза/i,
            pay: /(?:хватает|хватит|достат|сколько).{0,24}жалован|жалован.{0,24}(?:хватает|хватит|достат)|на жизн[ьъ]?.{0,16}хватает/i,
            love: /(?:(?:умееш|умеешь|можеш|можешь).{0,10}люб[итъ]|как.{0,10}люб[иё]|влюблял|кого.{0,10}любиш|ест.{0,10}любим)(?![\s\S]*(?:фрукт|овощ|ягод|яблок|груш|арбуз|слив|вишн|малин|брусник|клюкв|клубник|земляник|орех|гриб|сладк|блюд|ед[ауы]|напит|чай|кофе))/i, /* №157: еда и плоды — не романтика */
            taste: /(?:^|[^а-я])(?:я|мы)\s+(?:очень\s+)?люб[иію]\s+[а-яёіѣ]/i,
            dream: /(?:что тебе|что вам).{0,14}(?:снил|снит|снтс)|тебе (?:снил|снит|снтс)|во сн[еѣ]|что снит|какие.{0,12}сны|про сны|о снах/i,
            fear: /(?:чего|что).{0,10}бои[шз]?с[я]|что.{0,10}страшно|чего.{0,10}страш|чего.{0,10}опаса|что.{0,10}пугает/i,
            mistake: /ошибал|ошибк.{0,20}(?:телеграм|служб|лент)|опечатк|помарк/i,
            gold: /(?:мешок.{0,10}золот|нашел бы (?:золото|клад)|если бы наш.{0,24}(?:золот|клад)|(?:золот|клад).{0,24}нашел|^а\s+клад\s*[?!.]*$)/i,
            bag: /(?:^|[^а-я])(?:мешок|мешокъ)/i
          };
          window.__hook15 = 'нет; yuz1=' + M15._re15.yuz1.test(n) + ' yuz2=' + M15._re15.yuz2.test(n) + ' morze=' + M15._re15.morze.test(n) + ' love=' + M15._re15.love.test(n) + ' dream=' + M15._re15.dream.test(n) + ' fear=' + M15._re15.fear.test(n) + ' mistake=' + M15._re15.mistake.test(n) + ' gold=' + M15._re15.gold.test(n) + ' n="' + String(n).slice(0, 50) + '"';
          /* №93: страхъ того же рода — прежде общаго */
          if (/(?:^|[^а-я])(?:я|мы)\s+(?:очень\s+)?бо[юи]с|мне\s+страшно/i.test(n) && /гроз|псов|псами|псовъ|собак/i.test(n) && typeof M15.sameFearReply === 'function') _r15 = M15.sameFearReply(n);
          /* №89: страхъ гостя — поддержка прежде погодныхъ и ветровыхъ стражей */
          if (/(?:^|[^а-я])(?:я|мы)\s+(?:очень\s+)?бо[юи]с|мне\s+страшно/i.test(n) && !M15._re15.fear.test(n) && typeof M15.guestFearReply === 'function') _r15 = M15.guestFearReply(n);
          else if (M15._re15.yuz1.test(n)) _r15 = M15.yuz1Reply(n);
          else if (M15._re15.yuz2.test(n)) { var _ts15 = window.__zaharYuzOpen15 || 0; if (_ts15 && Date.now() - _ts15 < 180000) { try { window.__zaharYuzOpen15 = 0; } catch (eY15b) {} _r15 = M15.yuz2Reply(n); } }
          else if (M15._re15.morze.test(n)) _r15 = M15.morzeReply(n);
          else if (M15._re15.pay.test(n)) _r15 = M15.payReply(n);
          else if (M15._re15.love.test(n) && !/любим[а-яёіѣ]*\s+(?:блюд|кушан|пищ|ед)/i.test(n)) _r15 = M15.loveReply(n); /* №148: ограда — «любимое блюдо» къ FOOD */
          else if (M15._re15.dream.test(n)) _r15 = M15.dreamReply(n);
          else if (M15._re15.fear.test(n)) _r15 = M15.fearReply(n);
          else if (/копилк|откладыв|скопил|накоп[иіл]/i.test(n) && typeof M15.gunSavingsReply === 'function') _r15 = M15.gunSavingsReply(n); /* №93 */
          else if (M15._re15.mistake.test(n)) _r15 = M15.mistakeReply(n);
          else if (M15._re15.gold.test(n)) _r15 = M15.goldReply(n);
          else if (/снасть|удочк|мормышк|спиннинг|жерлиц|донк[ау]?|блесн|поплав/i.test(n) && typeof M15.knownTackleReply === 'function') _r15 = M15.knownTackleReply(n); /* №93 */
          else if (M15._re15.bag && M15._re15.bag.test(n) && /наш[еёо]л|сыскал|попал|бы/.test(n) && !/золот|клад/.test(n) && typeof M15.bagReply === 'function') _r15 = M15.bagReply(n);
          else if (M15._re15.taste && M15._re15.taste.test(n) && !/(?:^|[^а-яёіѣ])не\s+(?:очень\s+)?(?:люб|обожа|нрав)/i.test(n) && window.ZAHAR_PROFILE && typeof window.ZAHAR_PROFILE.tasteReply15 === 'function') { var _tsR15 = window.ZAHAR_PROFILE.tasteReply15(n); if (_tsR15) _r15 = _tsR15; }
        }
        var _p15tag121 = false; if (!_r15 && P15) { _p15tag121 = true;
          /* №93: новость от гостя — слѣдом за новостной репликой */
          if (window.__zaharExpectNews && ((window.__zaharTurn59e || 0) - window.__zaharExpectNews) <= 1 && String(n).length > 12 && !/[?]/.test(String(n)) && !/привет|здравств|до свидан|проща|спасибо/i.test(String(n)) && typeof P15.guestNews15 === 'function') { try { window.__zaharExpectNews = 0; } catch (eN93c) {} window.__hook15 = 'pre:guestnews'; _r15 = P15.guestNews15(); }
          if (/(?:какая|как).{0,16}зима(?:\s+(?:сейчас|нынче|нынчѣ|у вас|в барнауле))?\s*[?!.]*$/i.test(n)) {
            window.__hook15 = (window.__hook15 ? window.__hook15 + ' | winter-reg=' : 'winter-reg=') + 'да';
            try {
              var _t15 = (typeof WXN !== 'undefined' && WXN && WXN.data && typeof WXN.data.t === 'number') ? WXN.data.t : null;
              if (_t15 === null) { try { var _fc15 = (typeof forecastGet === 'function') ? forecastGet() : null; if (_fc15 && typeof _fc15.t === 'number') _t15 = _fc15.t; } catch (eF15) {} }
              _r15 = P15.winterReply15(_t15);
            } catch (eW15) {}
          }
          if (!_r15 && /(?:новости такие|новость такая|у нас тут|случилось|прочитал|телеграфировали|докладыва|сообщаю|провалился|(?:у нас|тут|случилось|прочитал|телеграфировали|докладыва|сообщаю|в округ).{0,60}(?:л[еѣ]д|б[уь]ран|пожар|паводок|снегопад|голол[еѣ]д|дорог))/i.test(n)) {
            window.__hook15 = (window.__hook15 ? window.__hook15 + ' | news-reg=' : 'news-reg=') + 'да';
            _r15 = P15.guestNews15(n);
          }
        }
        if (_r15) { window.zaharStamp121(_p15tag121 ? 'phrases' : 'memory'); return femizeOut(fill(_r15)); }
      }
    } catch (eP15) {}
    /* №190: рыбья нить от стража 74 — тема подхватывается (согласіе со сговоромъ работаетъ) */
    try { if (window.__zaharFishTheme59 && (Date.now() - window.__zaharFishTheme59) < 3 * 60 * 1000) { lastTopic59 = 'fish'; lastTopicTick59 = (window.__zaharTurn59e || 0); } } catch (eF59p) {}
        /* №102 п.3: заглушка №122 снята — данных нетъ, мостъ guard74 дождетъ klev.json */
      try {
        if (!K74.data && window.ZAHAR_K74 && window.ZAHAR_K74.data) K74.data = window.ZAHAR_K74.data;
      } catch (eK74s102) {}
      if ((window.__hook15 || '').indexOf('news15') < 0 && window.ZAHAR_PHRASES && typeof window.ZAHAR_PHRASES.guestNews15 === 'function' && /(?:новости такие|новость такая|у нас тут|случилось|прочитал|телеграфировали|докладыва|сообщаю|провалился)/i.test(n)) {
        var _gnIce15 = window.ZAHAR_PHRASES.guestNews15(n);
        if (_gnIce15) { window.__hook15 = (window.__hook15 ? window.__hook15 + ' | ' : '') + 'news15-ice'; window.zaharStamp121('phrases'); return femizeOut(fill(_gnIce15)); }
      }
      if (/(?:(?:^|[^а-я])л[её]д|обледенел|последнему|вслед)|льд/.test(n)) {
        var _ifb122 = ['Лѣдовой мѣры съ поста покуда нѣтъ, {N} — морозъ только силу набираетъ, подождемъ еще пару дней, тогда и промеряемъ.', 'Толщину льда на посту покуда не мѣряли, {N} — ранній ледоставъ, по первому льду на середину Оби не суйтесь.'];
                /* №141 эт.17.2 (9.12.2026): живой сводъ по льду прежде заглушки — мѣра стефановой считки;
           _ifb122 — только коли ZAHAR_K74.data не загрузился иль iceInfo.h == null */
        var _svcIce17 = null;
        try { _svcIce17 = window.zaharService122(n); } catch (eIceAsk17) {}
        if (_svcIce17) { window.__hook15 = (window.__hook15 ? window.__hook15 + ' | ' : '') + 'ice17-live'; return femizeOut(_svcIce17); }
return femizeOut(fill(__zDeck156(_ifb122)));
      }
      if (window.ZAHAR_RIVER_ASK && !/(?:(?:^|[^а-я])(температур|градус|тепло|льд|кл[её]в|клю|снаст)|расклевывает|поклевку|поклевки|расклевывают|поклевк|поклевка)/.test(n) && !(function(){ try { return zaharFishOf(n, true); } catch (eFr14) { return null; } })()) {
      var _rw84 = String(q).toLowerCase().match(/[а-яёѣъь]+/g) || [];
      /* №143: рыбьи вопросы («какие рыбы водятся въ Оби») — рѣчному мосту не отдаемъ:
         отпускаемъ къ перечню рыбъ (кастомная пара) */
      if (!/водятся|(?:(?:^|[^а-я])водится)|(?:(?:^|[^а-я])водя)|знаешь|(?:(?:^|[^а-я])знает)|как[иеы]+х?\s+рыб|какая\s+рыба|что\s+за\s+рыб|каких\s+рыб/.test(n) &&
          (/уров[её]н|(?:(?:^|[^а-я])р[ѣе]к|перекатам|перекатах|перекаты)/.test(n) ||
          _rw84.indexOf('оби') >= 0 || _rw84.indexOf('обь') >= 0 || _rw84.indexOf('об') >= 0 ||
          _rw84.indexOf('реки') >= 0 || _rw84.indexOf('реке') >= 0 || _rw84.indexOf('рекой') >= 0 ||
          _rw84.indexOf('река') >= 0)) {
        try { zaharRiverNote127(null); } catch (eNB127g) {}
        window.zaharStamp121('river'); return window.ZAHAR_RIVER_ASK();
      }
    }
    /* №150: ноябрь — черви въ землю ушли, накопать не выйдетъ */
    var _monW150 = new Date().getMonth();
            if (/черв/.test(n) && /(?:(?:^|[^а-я])(накоп|копа|нарыть))/.test(n) && (_monW150 >= 9 || _monW150 <= 3)) {
      return femizeOut(fill(pick([
        'Ноябрь, {N}: черви въ землю ушли до весны — грунтъ прихваченъ. Живую насадку ищите на рынкѣ: опарыша да мальковъ мальчишки продаютъ, съ краснымъ червемъ нынчѣ туго.',
        'Червей по ноябрю не накопаешь, {N}: земля простыла. На живца — ершика или пескаря на рынкѣ, опарышъ тоже годится.'
      ])));
    }


    /* №69.1: помѣхи-«нетъ» — прежде клева и болтовни */
    /* №139А: отсечка звѣздной нити — повторный «что видно» не перехватываемъ (списокъ на порогѣ у слоя звѣздъ) */
    try {
      var _svt69 = window.__zaharStarsThread139;
      var _svSkip69 = _svt69 && ((Date.now() - (_svt69.ts || 0)) < 180000) && /(?:что|как[а-яё]+)[^?]{0,24}(?:видно|смотреть|на\s+неб[еѣ])/.test(String(n || ''));
    } catch (eSv139a) { var _svSkip69 = false; }
    if (_svSkip69) return null;
    if (/помех/.test(n) && /(?:(?:^|[^а-я])нет)|(?:(?:^|[^а-я])чист)|исправн/.test(n)) return femizeOut(fill(pick(['Славъ Богу, {N}: линія чиста, помѣх не слыхать. Слушаю васъ дальше.', 'И слава Богу, {N}: помѣхъ нѣтъ, ключъ стучитъ ровно — слушаю депешу.'])));
    /* №69.1: «ты рыбак?» — о самомъ Захарѣ (граница словъ \b на кириллицѣ мертва, сканъ безъ нея) */
    if (/(?:ты|вы).{0,12}рыбак|рыбач(?:ишь|ите|ешь)/.test(n)) return femizeOut(fill(pick(['Рыбакъ ли я? Вѣрно, что такъ, {N}: удочка у меня завсегда въ чуланѣ, налимъ ночами на живца беретъ, а уха въ котелкѣ — по первому разряду!', 'На Обь съ удочкой выхожу, {N}, какъ смѣна отпуститъ. Налимъ — мой завсегдатый клиентъ, уха — по первому разряду.'])));
    /* №69.1: усы и борода — прежде слоя болтовни (№138: расширенный узоръ и пулъ изъ пяти репликъ) */
    if (/(?:^|[^а-яёіѣ])(?:бород[ауыеѣ]|усы|усик)/i.test(n) && /тебя|(?:(?:^|[^а-я])вас)|себя|есть|какие|(?:(?:^|[^а-я])носиш)|подкрут|отрасти|растет/i.test(n)) return femizeOut(fill(pick([
      'Бородѣ въ девятнадцать лѣтъ еще не пора, {N}, а усики у меня юношескія, робкія — отращиваю съ подкрутомъ. Вотъ у Семена усы роскошные, пышные: вся округа завидуетъ!',
      'Какая ужъ тамъ борода въ мои девятнадцать годовъ, {N} — гладокъ, какъ телеграфный бланкъ. Только усики съ подкрутомъ вывожу, да куда мнѣ до Семена: у того усы — загляденье!',
      'Бороды покуда нѣтъ, {N}, не вышла еще по лѣтамъ. А надъ губой робкій пушокъ на подкрутъ ставлю — мечтаю отрастить такіе же пышные усы, какъ у Семена.',
      'Не выросла еще борода, {N} — девятнадцатый годъ всего отъ роду. Зато усики юношескія лелѣю, подкручиваю по утрамъ: глядишь, со временемъ не хуже Семеновыхъ станутъ!',
      'Бородой похвастать не могу, {N} — молодъ еще. А вотъ усы съ подкрутомъ отращиваю усердно, хоть покуда и безуспѣшно — все на Семена равняюсь, у него-то усы на славу!'
    ])));
    /* №75: хворь — участливо прежде интро и нитей о дѣлѣ (ранѣше «я заболел» падалъ въ ветку работы) */
        /* №155: голая «температура» безъ маркеровъ недуга — погода, не хворь */ if (/температур/.test(n) && !/(?:у\s+меня|поднялас|высокая|жар|лихорад|боле|просты|озноб|зноб|нездоров)/.test(n) && !/завтра|послезавтра|вчера|позавчера/.test(n)) return answerTempShort(); /* №155; №159: завтра/вчера — мимо сегодня */
        if (/з[аиое][бп]ол|(?:(?:^|[^а-я])[бп]ол[еиао]|заболела|заболели|заболел|заболею)|болит|ломит|кашл|прост[уы]д|озноб|знобит|температур/.test(n) && !/болот|(?:(?:^|[^а-я])пол[еи])/.test(n) && !(/температур/.test(n) && /(?:(?:^|[^а-я])вод|паводок|невод)|(?:(?:^|[^а-я])об[ьи])|(?:(?:^|[^а-я])рек|перекатам|перекатах|перекаты)/.test(n)) && !/(улиц|погод|на дворе|снаружи)/.test(n) && !/(какая|скольк|сколько)/.test(n) && !(/температур/.test(n) && /(?:завтра|вчера|сегодня|нынче|ныне|сейчас|теперь|на\s+градусник)/.test(n))) {

      awaitingJob = false;
      /* эт.13 №81: консультативные медицинские вопросы — въ аптеку, не съ участіемъ */
      if (/(?:^|[^а-я])(?:как\s+леч[а-яё]*|чем\s+леч[а-яё]*|болит|болят|вылеч|лекарств|таблет|маз[а-яё]*\s+от|порошк[а-яё]*\s+от)/i.test(n)) return femizeOut(fill(pick(APTEKA190)));
      return femizeOut(fill(pick(SICK_CARE)));
    }
    /* №59.9г: личность — въ самом началѣ chat(): имя и полъ изъ тетрадки
       до кастома и секретнаго номера; полъ выводится изъ имени, даже
       если страничную переменную уже выставилъ embedъ */
    if (typeof window.zaharMemory === 'function') {
      try {
        var _memG = window.zaharMemory();
        if (_memG && _memG.notebook) {
          if (!window.ZAHAR_USER_NAME && _memG.notebook.name) window.ZAHAR_USER_NAME = cap(_memG.notebook.name); /* №59.9л: «МАКСИМ» смиряется */
          if (window.ZAHAR_USER_GENDER !== 'f' && window.ZAHAR_USER_GENDER !== 'm') {
            var _gnG = _memG.notebook.name ? NAME_LIST_SET[norm(_memG.notebook.name)] : null;
            if (_gnG === 'f') window.ZAHAR_USER_GENDER = 'f';
            else if (_gnG === 'm') window.ZAHAR_USER_GENDER = 'm';
          }
        }
      } catch (e) {}
    }
    /* №59.9: секретный номеръ — выше ярусовъ; линія очищается */
    var _sl9 = q.replace(/\D+/g, '');
    if (_sl9 === '4815162342') {
      try { if (typeof window.__zaharNoteTopic === 'function') window.__zaharNoteTopic('лента', null, 0, true); } catch (eMZ59m1) {} /* №59.9м */
            /* №92а (9.12.2026): на секретном кодѣ — молитва (всѣ О → Ω по указанію автора) */
      return '>:ΩТ4Е НА6Ъ IѪЕ ЕСI НА НЕ5ЕСѢХЪ ΔА С8ѦТIТСѦ IМѦ Т8ΩЕ ΔА ПРIIΔЕТЪ ЦАРСТ8IЕ Т8ΩЕ ΔА 5УΔЕТЪ 8ΩЛѦ Т8ΩѦ ѦКΩ НА НЕ5ЕСI I НА ЗЕМЛI ХЛѢ5Ъ НА6Ъ НАСУЩНЫЙ ΔАѪΔЬ НАМЪ ΔНЕСЬ I ΩСТА8I НАМЪ ΔΩЛГI НА6А ѦКΩѪЕ I МЫ ΩСТА8ЛѦЕМЪ ΔΩЛѪНИКΩМЪ НА6ИМЪ I НЕ 88ЕΔI НАСЪ 8Ω IСКУ6ЕНIЕ НΩ IЗ5А8I НАСЪ ΩТЪ ЛУКА8АГΩ >:';
    }
    /* №59.9: жалобіи на морзе — подсказка о секретном номеръ (№92: молитва только на кодѣ выше) */
    var _mz9 = /помех/.test(n)
      || (/(?:(?:^|[^а-я])(что за|зачем|почему|откуда|какие|какой))/.test(n) && /(?:(?:^|[^а-я])точк)/.test(n))
      || (/(не понят|непонят|не разобра)/.test(n) && /(?:(?:^|[^а-я])точк)/.test(n))
;
    if (_mz9) {
      try { if (typeof window.__zaharNoteTopic === 'function') window.__zaharNoteTopic('линія', null, 0, true); } catch (eMZ59m2) {} /* №59.9м */
      /* №92а (9.12.2026): пулъ подсказокъ о кодѣ очистки литеръ — на помѣхахъ, безъ повтора подрядъ */
      var _mz9Pool = [
        'Помехи на линіи, {N}, — беда извѣстная: то иней провода обтянетъ, то литеры въ аппаратѣ Юза собьются. Прежде за этимъ мастера изъ Томска вызывали, а я самъ выискалъ кодъ очистки литеръ — отбейте цифрами: 4 8 15 16 23 42, и проводъ въмигъ прояснится.',
        'Слышу трескъ въ проводѣ, {N} — и точки съ тире путаются. Я въ аппаратѣ Юза самъ хитрость примѣтилъ: коли набрать въ депешѣ рядъ чиселъ 4 8 15 16 23 42 — литеры прочищаются и линія встаетъ чисто.',
        'Помехи грызутъ линію, {N}! Раньше чуть что — механика изъ Томска ждали, а я собственнымъ умомъ дошелъ до кода очистки литеръ: отстучите въ депешѣ 4 8 15 16 23 42, и увидите, что аппаратъ выдастъ.',
        'Не разберу сквозь трескъ, {N} — гудитъ медный проводъ! Я на своемъ Юзѣ безъ всякихъ томскихъ мастеровъ выискалъ тайный номеръ продувки литеръ: передайте 4 8 15 16 23 42, и помеху какъ рукой сниметъ.',
        'Виноватъ, {N}, линія нынче шумитъ, оттого и знаки непонятные проскакиваютъ. На сей случай я самъ отыскалъ способъ прочистить литеры — отбейте цифрами: 4 8 15 16 23 42.'
      ];
      var _mz9Prev = -1;
      try { var _mz9Pv = Number(window.__zaharMz9Idx); if (!isNaN(_mz9Pv)) _mz9Prev = _mz9Pv; } catch (eMz9a) {}
      var _mz9Sel = __zDeckIdx156(_mz9Pool);
      if (_mz9Sel === _mz9Prev && _mz9Pool.length > 1) _mz9Sel = (_mz9Sel + 1) % _mz9Pool.length;
      try { window.__zaharMz9Idx = _mz9Sel; } catch (eMz9b) {}
      return femizeOut(fill(_mz9Pool[_mz9Sel]));
    }
    /* №59.9л: «Вечеръ въ хату» — прибаутка и отголосокъ про Даніила */
    if (/вечер\s+в\s+хату/.test(n)) {
      try { window.__zaharHatFlag = true; } catch (eH59l) {}
      return femizeOut(fill('Вечеръ въ хату, часикъ въ радость, чай въ сладость, ногамъ ходу, голове приходу, матушку удачу, сто тузовъ по сдаче!'));
    }
    if (window.__zaharHatFlag && /(от\s?куд[оа]|откода|кто тебя научил|как ты знаешь)/.test(n)) {
      try { window.__zaharHatFlag = false; } catch (eH59l) {}
      return femizeOut(fill('Это Даніилъ барыжник нашепталъ эдакую прибаутку, такъ я въ уши и вмоталъ: на усъ мотаю, а въ лексиконъ не записываю!'));
    }
    /* №59.9ш: стражи прежде кастома — нить, намеренья, рыбы, зверь, трактиръ */
    var _shN = String(n || '').toLowerCase().replace(/ё/g, 'е');
    var _shQ = String(q || '').toLowerCase();
    var _shM = _shN + ' ' + _shQ;
    var _shW = _shN.split(/\s+/).filter(Boolean);
    /* === эт.9-2: согласіе со сговоромъ — прежде всѣхъ стражей, напоминанья и слоевъ === */
    try {
      if (/(?:^|[^а-я])давай\s+в\s+воскресен/.test(_shM) &&
          !/кл[её]в|рыб|снаст|улов|удочк|пойм|когда|завтра|погод|давлен|влажн|осадк|температур|градус/.test(_shM) &&
          ((lastTopic59 === 'fish' && ((window.__zaharTurn59e || 0) - (lastTopicTick59 || -99)) <= 2) ||
           (window.__zaharInvite59 && window.__zaharInvite59.t === 'fish')) && !/(?:^|[^а-я])не\s+(?:собираюсь|пойду|поеду|хочу|буду|иду)/i.test(String(_shM || ''))) { /* №153: ограда отрицанія */
        lastTopicTick59 = (window.__zaharTurn59e || 0);
        try { if (window.ZAHAR87 && window.ZAHAR87.saveTrip) window.ZAHAR87.saveTrip('воскресенье'); } catch (eTrp9A) {}
        try { window.__zaharFishTheme59 = 0; } catch (eTrp9B) {}
        try { lastTopic59 = ''; } catch (eTrp9D) {}
        return femizeOut(fill(pick([
          'Сговорились, {N}: на воскресенье — на Обь къ рассвету, снасть наведите съ вечера. Жду!',
          'Записано, {N}: воскресенье — нашъ день. Къ зорѣ на Оби, живца наканунѣ припасите.',
          'Согласіе принято, {N}: въ воскресенье, какъ солнце встанетъ, стою у омута съ котелкомъ.'
        ])));
      }
    } catch (eAg9) {}
    /* №59.9и: ранніе стражи — прежде всѣхъ нитей и лора */
    if (/трактир|трактиръ/.test(_shM) && !/иркутской/.test(_shM)) {
      if (/(^|[^а-яѣ])(не\s+(пойдем|пойдемъ|пошли|сходим|идем|идемъ)|передумал|передумала)/.test(_shM)) { lastTopic59 = null; return femizeOut(fill('Какъ изволите, {N} — другой разъ соберемся: шулюмъ не убѣжитъ.')); }
      if (/(?:(?:^|[^а-я])завтра)/.test(_shM)) { lastTopic59 = 'tavern'; lastTopicTick59 = (window.__zaharTurn59e || 0); awaitingJob = false; return femizeOut(fill('Завтра, {N}, — при аппаратѣ: смѣна по чину. А трактиръ въ воскресенье — шулюмъ наваристый да портеръ «Братьевъ Ворсиныхъ» ждутъ.')); }
    
      /* №114: воскресный вызовъ — въ выходной Захара на службу позвали */
           if (new Date().getDay() === 0 && /(пойд[её]м|пойдем|пойдемъ|пошли|сходим|сходить|идем|идемъ|давай)/.test(_shM) && !/(^|[^а-яѣ])не\s+(пойдем|пойд[её]м|пошли|сходим|идем|идемъ)/.test(_shM)) {
        var _co114 = [
          'сменщикъ Черныхъ слѣгъ съ лихорадкой — покуда его мѣсто за аппаратомъ, я въ сменѣ за двоихъ',
          'уполномоченный прислалъ казенную депешу — разборъ да сводка до съѣда, отъ аппарата не отступиться',
          'линію на Новой деревнѣ оборвало — съ рассвета тянули проволоку, покуда не стынетъ',
          'начальство съ инспекціей нагрянуло — аппарат проверяютъ, меня при немъ держатъ'
        ];
        var _k114 = Math.floor(Date.now() / 6048e5) % _co114.length;
        return femizeOut(fill('Увы, {N}: нынче воскресенье — выходной мой, да меня на службу вызвали: ' + _co114[_k114] + '. Покуда я за аппаратомъ — трактиръ на грядущее воскресенье отложимъ.'));
      }
  
if (/(пойдем|пойдемъ|пошли|сходим|идем|идемъ|сходить)/.test(_shM)) { lastTopic59 = 'tavern'; lastTopicTick59 = (window.__zaharTurn59e || 0); lastTopicTick59 = (window.__zaharTurn59e || 0); awaitingJob = false; return femizeOut(zaharTavernReply112()); }
    }
        if (/(что такое|что за снасть|что значит).{0,12}мормышк/.test(_shM)) { return femizeOut(fill('Мормышка, {N}, — снасть зимняя: свинцовая дробинка съ впаяннымъ крючкомъ, на лесѣ съ кивкомъ. Подъ льдомъ ею играютъ надъ дномъ — на мотыля или червя; окунь да налимъ берутъ исправно. И слово славное: звенитъ въ ушахъ, какъ капель въ декабрѣ.')); }
      if (/мормышк/.test(_shM) && /(нет|нѣт|нету)([^а-яѣ]*$|\s)/.test(String(_shM).trim())) { return femizeOut(fill(pick(['Изъ моихъ запасовъ пару мормышекъ выкрою, {N} — на двоихъ до зорѣ устроимся.','Пустячное дѣло, {N}: мормышку изъ моихъ запасовъ достану — сами увидите, какъ она подъ льдомъ играетъ.']))); }
      if (/мормышк/.test(_shM) && /(?:(?:^|[^а-я])(гд[её]|взять|купи|найти|достать|продают|приобрест))/.test(_shM)) { return femizeOut(fill(pick(['У Морозова на Большой Тобольской всякая снасть есть — и мормышки тамъ же; на рынкѣ по пятаку отдадутъ. А ждать не изволите — изъ моихъ запасовъ пару выкрою.','Мормышки у снастевщиковъ на рынкѣ водятся, да и въ лавкѣ Морозова спросите. Поспѣхъ въ дѣлѣ нѣтъ — изъ моихъ запасовъ пару выкрою.']))); }
      if (/(не могу|не усп[её]|у меня дѣл|дѣл[аи] у меня|занят)/.test(_shM) && /(?:(?:^|[^а-я])(завтра|пойд|ид[её]м|сходим|пошли))/.test(_shM)) { lastTopic59 = null; awaitingJob = false; return femizeOut(fill(pick(['Дѣло прежде рыбы, {N} — понимайте. Сговоръ не сгинетъ: какъ свободны будете — крикните, на Обь сходимся.','Ничего, {N}: дѣла дѣлами, а Обь никуда не уйдетъ. Какъ свободны будете — сговоримся.']))); }
      if (/ружь/.test(_shM) && /(у тебя|какое твое|каким ходишь|с каким)/.test(_shM) && !/(?:(?:^|[^а-я])(посов[еѣ]т|купи|приобрест|надобно|хочу))/.test(_shM)) { lastTopic59 = 'advice'; lastTopicTick59 = (window.__zaharTurn59e || 0); return femizeOut(fill('Ружья покаместъ нѣтъ, {N} — коплю съ жалованія, въ кисетѣ пятаки отсиживаются. Мечтаю о казнозарядной тульской двустволкѣ шестнадцатаго калибра: съ ней и на утку на обскихъ старицахъ, и на тетерева въ урманъ. А ежели къ веснѣ нужной суммы не наберу — берданку переделанную въ дробовикъ: ружье простое, вѣками провѣренное.')); }
      if (lastTopic59 === 'tavern' && ((window.__zaharTurn59e || 0) - (lastTopicTick59 || -99)) <= 3 && /(пойд[её]м|пойдем|пошли|сходим|ид[её]м|идем)/.test(_shM) && !/(?:(?:^|[^а-я])(лос|глухар|тетерев|зайц|медв[ѣе]д|рыб|нал[иё]м|щук|окун|сорог|плотв|карас|на Обь|об[ьи])|неусталост|обрыбимся)/.test(_shM)) { lastTopicTick59 = (window.__zaharTurn59e || 0); awaitingJob = false; try { window.zaharStamp121('chat'); } catch (eS147t) {} return femizeOut(fill(pick(['Въ трактирѣ въ воскресенье и встрѣтимся, {N}: выходной мой — шулюмъ наваристый да портеръ «Братьевъ Ворсиныхъ». Къ вечеру и пожалую.','Выходной мой — воскресенье, {N}: къ вечеру въ трактирѣ и сядемъ — шулюмъ да портеръ «Ворсиныхъ» ждутъ.']))); }
    /* №165: зверь по приглашенью — дорога на охоту, рыба не глотаетъ */
    var _beast165 = null; try { _beast165 = zaharHuntAnimal59(_shM); } catch (eB165) { _beast165 = null; }
    if (_beast165 && /(пойд[её]ш|пойд[её]м|пойдем|пойдемъ|пошли|сходим|идем|идемъ)/.test(_shM) && !/не\s/.test(_shM)) {
      awaitingJob = false; lastTopic59 = 'hunt'; lastTopicTick59 = (window.__zaharTurn59e || 0);
      var _hp165 = (typeof HUNT_POOLS59 !== 'undefined') ? HUNT_POOLS59[_beast165] : null;
      if (_hp165 && _hp165.length) return femizeOut(fill(pick(['Ружья покаместъ нѣтъ, {N} — коплю на берданку, посему безъ меня. Слово же скажу: ','Присталъ бы, {N}, да ружья покаместъ нѣтъ — коплю съ жалованія. А слово о звѣрѣ: ']) + fill(pick(_hp165))));
      return femizeOut(fill('Ружья покаместъ не нажилъ, {N} — коплю съ жалованія. Какъ обзаведусь, непремѣнно съ вами на охоту пойду.'));
    }
/* №59.9и: срокъ темы — три хода */
    if (lastTopic59 && ((window.__zaharTurn59e || 0) - (lastTopicTick59 || -99)) > 3) { lastTopic59 = null; }
    /* №59.9и: строгій сканъ рыбы — всякая рыбья депеша обновляетъ послѣднюю */
    try {
      for (var _fi59a = 0; _fi59a < FISH_BITE.length; _fi59a++) {
        var _fk59a = FISH_BITE[_fi59a].k || [];
        for (var _fj59a = 0; _fj59a < _fk59a.length; _fj59a++) {
          if (_shM.indexOf(_fk59a[_fj59a]) !== -1) { var _fw59a = FISH_K2W59[_fk59a[_fj59a]]; if (_fw59a) lastFish59 = _fw59a; }
        }
      }
    } catch (eFs59) {}
    /* №69: отказъ отъ рыбалки */
    if (/не\s+(?:хочу|буду|пойду)/.test(n) && /рыбал/.test(n)) return femizeOut(fill(pick(['Какъ вѣшаешь, {N}. Рыбалка — дѣло добровольное; чай на самоварѣ горячій, приходите когда изволите.', 'Слышу, {N}: не рвешься къ Оби — дѣло ваше, посидимъ тогда у самовара.'])));
    /* №69: названіе трактира */
    if (/называ[её]тся/.test(n) && /трактир/.test(n)) { window.ZAHAR_LASTREPL69 = 'трактиръ'; return femizeOut(fill(pick(['Зовется трактиръ --.. .- .--. --- .-- . -.. -. -.-- .---.', 'Трактиръ зовется --.. .- .--. --- .-- . -.. -. -.-- .---.']))); }
    /* №69: приглашенье въ трактиръ */
    if (/может[\s,]+(?:в[ъ]?)\s+трактир/.test(n)) { window.ZAHAR_LASTREPL69 = 'трактиръ'; try { window.zaharStamp121('chat'); } catch (eS147t2) {} return femizeOut(fill(pick(['Извольте, {N}! Шулюмъ — загляденье, портеръ «Братьевъ Ворсиныхъ» въ запасѣ. Жду въ воскресенье по смѣнѣ — за мною столикъ у окна.']))); }
    /* №69: флагъ службы (для анафоры «а гдѣ онъ») */
    if (/работа[её]ш|служ(?:ишь|ите)|какая\s+у\s+вас\s+контор/.test(n)) window.ZAHAR_LASTREPL69 = 'работа';
    /* №69: анафора «а гдѣ онъ находится» — по послѣдней репликѣ */
    if (/(?:^|[^а-яё])(?:а\s+)?гд[её]\s+(?:он[ао]?\s+)?(?:нах[оо]дитс[я]|нахадится)/.test(n)) { var _lt69 = (window.ZAHAR_LASTREPL69 || ''); if (_lt69 === 'трактиръ') return femizeOut(fill(pick(['На улицѣ .-.-..-.--...-.-.-.---, {N}, тамъ отдѣльное зданіе, мимо не пройдете.'
]))); if (_lt69 === 'работа') return femizeOut(fill(pick(['Служба наша въ самомъ сердцѣ Барнаула — Иркутская улица, домъ № 47, {N}, неподалеку отъ Соборной площади.']))); }
        /* №69: «какіе звезды» — по настоящему небу (№130: день/ночь первѣе тучъ, ночью — примѣта по мѣсяцу) */
    if (/зв[ёе]зд|созвезд/.test(n)) {
      var _sk69 = (typeof window.ZAHAR_SKY_INFO === 'function') ? window.ZAHAR_SKY_INFO() : null;
      var _cl71 = (_sk69 && typeof _sk69.cloud === 'number') ? _sk69.cloud : 0;
      var _ni130 = (_sk69 && typeof _sk69.night === 'boolean') ? _sk69.night : (function () { var _h130 = new Date().getHours(); return _h130 >= 21 || _h130 < 5; })();
      var _mo130 = new Date().getMonth(); /* 0..11 */
      var _pr130 = (_mo130 === 11 || _mo130 <= 1) ? 'тучи ночные — по примѣтамъ, крѣпкій снѣгопадъ жди.' : (_mo130 >= 2 && _mo130 <= 7) ? 'тучи ночные — по примѣтамъ, дождь къ утру соберется.' : 'тучи ночные — по примѣтамъ, мокрый снѣгъ пойдетъ.';
      if (_ni130 && _cl71 >= 60) return femizeOut(fill(pick(['Ночью тучи сплошные, {N} — ни Плеядъ, ни Оріона не разглядѣть. ' + _pr130, 'Небо тучами накрыто, {N} — звѣздамъ нынчѣ не сіять. ' + _pr130])));
      if (_cl71 >= 60) return femizeOut(fill(pick(['Хмарь нынче, {N}: небо тучами затянуто — ни Плеядъ, ни Оріона не разглядѣть.', 'Звездамъ сіять не по чину, {N}: сплошныя тучи — погода съ завалинкой.'])));
      if (_cl71 >= 45) return femizeOut(fill(pick(['Кое-гдѣ звезды сквозятъ, {N}: да тучи частыми стаями ходятъ — то видать, то нетъ.', 'Плеяды то проглянутъ, то сгинуть, {N}: небо не пустое — тучки ходятъ.'])));
      if (_sk69 && _sk69.stars) return femizeOut(fill(pick(['Звезды нынче горятъ, {N}: Плеяды надъ Обью, Оріонъ въ полную силу — ночь душевна.', 'Много звездъ нынче, {N} — къ морозу, какъ въ примѣтахъ пишутъ.'])));
      return femizeOut(fill(pick(['Звездъ не видать, {N}: небо затянуто тучами — погода нынче съ завалинкой.', 'Небо въ облакахъ нынче, {N}: звездамъ сіять не по чину.'])));
    }
    /* №59.9и: короткая рыбья депеша — клѣвъ по ней, не планъ */
    if (_shW.length <= 3) {
      var _fs59s = null;
      try {
        for (var _fi59b = 0; _fi59b < FISH_BITE.length; _fi59b++) {
          var _fk59b = FISH_BITE[_fi59b].k || [];
          for (var _fj59b = 0; _fj59b < _fk59b.length; _fj59b++) if (_shM.indexOf(_fk59b[_fj59b]) !== -1) _fs59s = _fk59b[_fj59b];
        }
      } catch (eFs59b) {}
      if (_fs59s && !/(?:(?:^|[^а-я])(пойду|собир|пошли|пойдем|пойдеш|растолк|расскаж|разскаж|раскаж|рассаж|что такое|кто такой|как ловить|как ловит|чем ловить|какая|каких|праздник|погод)|разнопогоде|непогоде)/.test(_shM)) {
        awaitingJob = false; lastTopic59 = 'fish'; lastTopicTick59 = (window.__zaharTurn59e || 0); try { window.__zaharInvite59 = { t: 'fish', tick: (window.__zaharTurn59e || 0) }; } catch (eInvF59) {}
        var _fw59s = FISH_K2W59[_fs59s]; if (_fw59s) { lastFish59 = _fw59s; try{ window.__zaharFishTalk114={fish:_fw59s,ts: Date.now(), turn: (window.__zaharTurn59e || 0)};}catch(eFT114s){} }
        var _bb59s = null; try { _bb59s = zaharBiteReply(_shM); } catch (eBs59) {}
        if (_bb59s) return femizeOut(fill(_bb59s));
if (_bb59s) return femizeOut(fill(_bb59s));
        if (_bb59s && typeof _bb59s.then === 'function') return _bb59s.then(function (vBb59) { if (vBb59) return femizeOut(fill(vBb59)); return null; }); /* №174: обещаніе не въ строку */
      }
    }
    /* №59.9и: чебакъ — разсказъ, не статья изъ словъ */
    if (/(чебак|чабак)/.test(_shM) && /(что за ры|какая ры|про че|растолк|расскаж|разскаж|раскаж|рассаж)/.test(_shM)) {
      lastTopic59 = 'fish'; lastTopicTick59 = (window.__zaharTurn59e || 0); try { window.__zaharInvite59 = { t: 'fish', tick: (window.__zaharTurn59e || 0) }; } catch (eInvF59) {}
      return femizeOut(fill('Чебакъ, {N} — то сорога здѣшняя, плотва сибирская: стаями у дна ходитъ, на мякишъ да опарыша беретъ. Промысловики въ неводахъ постоянно таскаютъ.'));
    }
    /* №111: «когда на охоту пойдем» — охота, не рыбалка */
    if (/(?:(?:^|[^а-я])когда)/.test(_shM) && /(?:(?:^|[^а-я])(охот|ружь|дроб))/.test(_shM)) {
      var _tdh111 = new Date();
      var _tsh111 = (7 - _tdh111.getDay()) % 7;
      var MNH111 = ['января','февраля','марта','апреля','мая','іюня','іюля','августа','сентября','октября','ноября','декабря'];
      var _dh111;
      if (_tsh111 === 0) _dh111 = 'нынчѣ какъ разъ воскресенье';
      else { var _hwd111 = new Date(_tdh111.getFullYear(), _tdh111.getMonth(), _tdh111.getDate() + _tsh111); _dh111 = 'въ воскресенье, ' + _hwd111.getDate() + '-е ' + MNH111[_hwd111.getMonth()]; }
      var _hun112 = [
        'Охоты я покамѣстъ и сам не знаю, {N}: ружья нѣтъ — коплю пятаками съ жалованія. Выходите безъ меня: по свежему снѣгу на зайца — дробь номеръ вторая, да не шумѣть на тропахъ.',
        'Ружья у меня покамѣстъ нѣтъ, {N} — въ кисетѣ пятаки отсиживаются. А вамъ по свежему снѣгу самоѣ: на зайца дробь номеръ вторая, тропы у осокоревниковъ читаются.'
      ];
      lastTopic59 = 'hunt'; lastTopicTick59 = (window.__zaharTurn59e || 0); try { window.__zaharInvite59 = { t: 'hunt', tick: (window.__zaharTurn59e || 0) }; } catch (eInvH111) {} awaitingJob = false;
      var _hr112 = fill(__zDeck156(_hun112));
      try {
        var _hasFish112 = false;
        if (window.ZAHAR_PROFILE && typeof window.ZAHAR_PROFILE.get === 'function') {
          var _p112 = window.ZAHAR_PROFILE.get();
          if (_p112 && _p112.topics) {
            var _arr112 = [];
            for (var _tk112 in _p112.topics) { var _o112 = _p112.topics[_tk112]; var _tn112 = (_o112 && typeof _o112.n === 'number') ? _o112.n : 0; _arr112.push([_tk112, _tn112]); }
            _arr112.sort(function (a, b) { return b[1] - a[1]; });
            for (var _ti112 = 0; _ti112 < _arr112.length && _ti112 < 3; _ti112++) if (String(_arr112[_ti112][0]).indexOf('рыбал') >= 0) _hasFish112 = true;
          }
        }
        if (_hasFish112) _hr112 += ' А покуда давайте на Обь со мной: лунку пешней прорублю, ершъ съ окунемъ у дна вяжутся.';
      } catch (eH112) {}
      return femizeOut(_hr112);
    }
    /* №59.9и: «когда на рыбалку пойдем» — день по настоящей датѣ */
    if (/(?:(?:^|[^а-я])когда)/.test(_shM) && /(рыбалк|пойдем|пойдемъ)/.test(_shM) && !/(пасх|крещен|купал|рождеств|праздник)/.test(_shM) && !/(?:(?:^|[^а-я])(охот|ружь|дроб|зайц|глухар|тетерев))/.test(_shM)) {
      var _td59d = new Date();
      var _ts59 = (7 - _td59d.getDay()) % 7;
      var MN2 = ['января','февраля','марта','апреля','мая','іюня','іюля','августа','сентября','октября','ноября','декабря'];
      var _say59;
      if (_ts59 === 0) _say59 = 'Нынчѣ какъ разъ воскресенье, {N}: какъ смѣну сдамъ къ вечеру — такъ и на Обь.';
      else { var _sun59 = new Date(_td59d.getFullYear(), _td59d.getMonth(), _td59d.getDate() + _ts59); _say59 = 'Въ воскресенье, {N} — выходной мой: ' + _sun59.getDate() + '-е ' + MN2[_sun59.getMonth()] + '. На Обь къ рассвету.'; }
      _say59 += ' Снасть наведите съ вечера; червяка прикупите на рынкѣ, а у мальчишекъ возле трактира за пару копеекъ продадутъ и червяка, и опарыша. По холоду ершъ да окунь у дна вяжутся, налимъ ночами — самая пора.';
      lastTopic59 = 'fish'; lastTopicTick59 = (window.__zaharTurn59e || 0); try { window.__zaharInvite59 = { t: 'fish', tick: (window.__zaharTurn59e || 0) }; } catch (eInvF59) {} awaitingJob = false;
      return femizeOut(fill(_say59));
    }
    /* №59.9и: согласіе на предложенье («желаете?») — пропустить мозгу на записку вторую */
    try {
      if (window.ZAHAR_SESSION && window.ZAHAR_SESSION.lastWord && /желаете\?\s*$/.test(String(window.ZAHAR_SESSION.lastWord)) && /^(а\s+)?(да|давай|давайте|ну давай|хорошо|ладно|ок|окей|валяй|подробнее|расскажи|разскажи|расскажы|рассажы|раскажи|растолкуй|желаю)\s*\??$/i.test(_shQ.trim())) return null;
    } catch (eOf59) {}
        /* №60.0а: «какая луна» — ярусъ отъ мостика неба (ZAHAR_SKY_INFO); запасъ — формула новолунія */
    if (/(?:(?:^|[^а-я])лун|полнолуние|полнолуния|полуночи|новолуний|полнолун|новолуние|полунощницы|новолуния|полнолуний|полнолунную)/.test(_shM) && /(?:(?:^|[^а-я])(какая|какой|какова|что за|фаза|на небе|видна|видно|сейчас|сегодня|сей час))/.test(_shM) && !/лунк|затмен/.test(_shM)) {
      var _sky59 = null;
      try { _sky59 = (typeof window.ZAHAR_SKY_INFO === 'function') ? window.ZAHAR_SKY_INFO() : null; } catch (eSky59) { _sky59 = null; }
      if (_sky59 && _sky59.tierName) {
        var _tn59 = String(_sky59.tierName).replace(/\s*[лЛ]уна\.?(?=[\s,]|$)/g, '').replace(/\s{2,}/g, ' ').trim();
        var _mm59 = [
          fill('Луна нынчѣ, {N}, ' + _tn59 + '.'),
          fill('Луна, {N}, нынчѣ ' + _tn59 + '.'),
          fill('Посмотрѣли на луну, {N}? Она ' + _tn59 + '.')
        ];
        var _m59r = __zDeck156(_mm59);
        try {
          var _lr61 = (window.ZAHAR_SESSION && window.ZAHAR_SESSION.lastReply) ? String(window.ZAHAR_SESSION.lastReply).replace(/\s+/g, ' ').trim() : '';
          if (_lr61) {
            var _pool61 = [];
            for (var _mmi61 = 0; _mmi61 < _mm59.length; _mmi61++) {
              if (String(_mm59[_mmi61]).replace(/\s+/g, ' ').trim() !== _lr61) _pool61.push(_mm59[_mmi61]);
            }
            if (_pool61.length) _m59r = __zDeck156(_pool61);
          }
        } catch (eM61) {}
        try { /* №108: добивка по фазѣ — ротация */
          var _sk78 = (typeof window.ZAHAR_SKY_INFO === 'function') ? window.ZAHAR_SKY_INFO() : null;
          var _mc78;
          if (_sk78 && typeof _sk78.ph12 === 'number') { var _t78n = _sk78.ph12; _mc78 = (_t78n === 0 || _t78n === 12) ? 'new' : (_t78n === 6 ? 'full' : (_t78n < 6 ? 'wax' : 'wan')); }
          else { _mc78 = moonCat78(); }
          var _mt78 = moonTail78(_mc78, '');
          if (_mt78) _m59r = _m59r + ' ' + fill(_mt78);
        } catch (eMT78) {}
        if (_sky59.night && _sky59.moonUp) {
          if (_sky59.stars) _m59r += ' ' + _sky59.stars.charAt(0).toUpperCase() + _sky59.stars.slice(1) + '.';
        } else if (_sky59.night) {
          _m59r += ' Да надъ горизонтомъ въ сей часъ не стоитъ — не видать.';
        } else {
          _m59r += ' А днемъ звездамъ и лунѣ сіять не по чину — солнце въ хозяйствѣ.';
        }
        return femizeOut(_m59r);
      }
      var _d59m = new Date();
      var _ph59m = (((_d59m - new Date(2000, 0, 6)) / 86400000) % 29.530588853 + 29.530588853) % 29.530588853 / 29.530588853;
      var _fz59m;
      if (_ph59m < 0.03 || _ph59m > 0.97) _fz59m = 'новолуніе — не видна';
      else if (_ph59m < 0.21) _fz59m = 'молодой серпъ, растетъ';
      else if (_ph59m < 0.29) _fz59m = 'первая четверть';
      else if (_ph59m < 0.46) _fz59m = 'наливная луна (прибывающая)';
      else if (_ph59m < 0.54) _fz59m = 'полная луна';
      else if (_ph59m < 0.71) _fz59m = 'ущербная луна';
      else if (_ph59m < 0.79) _fz59m = 'послѣдняя четверть';
      else _fz59m = 'старый серпъ';
      _fz59m = _fz59m.replace(/\s*[лЛ]уна\.?(?=[\s,]|$)/g, '').replace(/\s{2,}/g, ' ').trim();
      return femizeOut(fill('Луна нынчѣ, {N}, ' + _fz59m + '.'));
    }

    /* №59.9и: «какой сегодня праздникъ» — по настоящей датѣ, дню недели и фазѣ луны */
    if (/(какой|что за)\s*(сегодня|сейчас|нынч[еѣ])?\s*праздник|(?:^|[^а-я])нынч[еѣ]\s+праздник|сегодня праздник/.test(_shM) && !/когда пасх|когда крещ|когда купал/.test(_shM) && !/\d{1,2}\s+[а-яё]{3,12}/.test(_shM)) { /* №103 п.2: дата въ вопросѣ — къ holidayOnDate57 (Левенштейн ≤ 1), а не къ сегодняшнему календарю */
      var _hd59 = new Date();
      var _MN2b = ['января','февраля','марта','апреля','мая','іюня','іюля','августа','сентября','октября','ноября','декабря'];
      var _hol59 = null; try { _hol59 = holBy(_hd59.getMonth() + 1, _hd59.getDate()); } catch (eH59) {}
      var _dw59b = ['воскресенье','понедельникъ','вторникъ','среда','четвергъ','пятница','суббота'][_hd59.getDay()];
      var _ref59 = new Date(2000, 0, 6);
      var _syn59 = 29.530588853;
      var _ph59 = (((_hd59 - _ref59) / 86400000) % _syn59 + _syn59) % _syn59 / _syn59;
      var _skH59 = null;
      try { _skH59 = (typeof window.ZAHAR_SKY_INFO === 'function') ? window.ZAHAR_SKY_INFO() : null; } catch (eSkH59) { _skH59 = null; }
      var _fz59;
      if (_skH59 && _skH59.tierName) _fz59 = String(_skH59.tierName);
      else if (_ph59 < 0.03 || _ph59 > 0.97) _fz59 = 'новолуніе — не видна';
      else if (_ph59 < 0.21) _fz59 = 'молодой серпъ, растетъ';
      else if (_ph59 < 0.29) _fz59 = 'первая четверть';
      else if (_ph59 < 0.46) _fz59 = 'наливная луна (прибывающая)';
      else if (_ph59 < 0.54) _fz59 = 'полная луна';
      else if (_ph59 < 0.71) _fz59 = 'ущербная луна';
      else if (_ph59 < 0.79) _fz59 = 'послѣдняя четверть';
      else _fz59 = 'старый серпъ';
      _fz59 = _fz59.replace(/\s*[лЛ]уна\.?(?=[\s,]|$)/g, '').replace(/\s{2,}/g, ' ').trim();
      window.__zaharLastTheme59 = 'date'; window.__zaharThemeTick59 = (window.__zaharTurn59e || 0);
      if (_hol59) return femizeOut(fill('Нынчѣ ' + _hd59.getDate() + '-е ' + _MN2b[_hd59.getMonth()] + ', ' + _dw59b + '. Праздникъ — ' + _hol59 + '. Луна нынчѣ — ' + _fz59 + '.'));
      return femizeOut(fill('Нынчѣ ' + _hd59.getDate() + '-е ' + _MN2b[_hd59.getMonth()] + ', ' + _dw59b + ' — праздника въ святцахъ на сей день не значится. Луна нынчѣ — ' + _fz59 + '. А ежели что праздновать надобно — телеграфъ тому не помѣха.'));
    }

    /* №156: нить темы — «а завтра» продолжаетъ погоду, клев или день */
    var _thFresh59 = (window.__zaharTurn59e || 0) - (window.__zaharThemeTick59 || -99) <= 2;
    var _az156 = /(^|[^а-я])(а\s+)?(на\s+)?(?:после)?завтра\s*[?!.,]*\s*$/.test(String(_shM || '').trim());
    var _azD14 = /послезавтра/i.test(String(_shM || '')) ? 2 : 1; /* эт.14 №82: «а послезавтра» — ведомость дня 2 */
    var _azL14 = _azD14 === 2 ? 'послезавтра' : 'завтра';
    var _azW14 = _azD14 === 2 ? 'Послезавтра' : 'Завтра';
    if (_az156 && _thFresh59 && window.__zaharLastTheme59 === 'fish' && !/погод|давлен|барометр|влажн|осадк|температур|в[еѣ]т[её]?ръ?|ветр|градус/.test(String(_shM || ''))) { /* №190 эт.7: погодныя «завтра» мимо рыбьей нити */
      var _k156 = null; try { _k156 = zaharKlevReply('клев завтра'); } catch (eK156) { _k156 = null; }
      if (_k156 && typeof _k156.then === 'function') return _k156.then(function (vK156) { if (vK156) {
        window.zaharStamp121('klev'); awaitingJob = false; lastTopic59 = 'fish'; lastTopicTick59 = (window.__zaharTurn59e || 0); try { window.__zaharInvite59 = { t: 'fish', tick: (window.__zaharTurn59e || 0) }; } catch (eInvF59) {}
        return femizeOut(fill(vK156)); }
        return null; }); /* №174: обещаніе не въ строку */
      if (_k156) { window.zaharStamp121('klev'); awaitingJob = false; lastTopic59 = 'fish'; lastTopicTick59 = (window.__zaharTurn59e || 0); try { window.__zaharInvite59 = { t: 'fish', tick: (window.__zaharTurn59e || 0) }; } catch (eInvF59) {}
        return femizeOut(fill(_k156)); }
    }
    var _topic170 = null;
    try { if (window.__zaharWxTopic && zaharFresh125(window.__zaharWxTopic, 180000)) _topic170 = window.__zaharWxTopic.k; } catch (eT170) {}
    if (_az156 && !/кл[её]в|рыб|щук|сорог|уклейк|густер|чебак|чабак|снаст|улов|удочк|рыбач|на[лиі]м|окун|судак|карас|лещ|плотв|сазан|язь|ерш|пескар|пеляд/.test(String(_shM || '')) && ((_thFresh59 && window.__zaharLastTheme59 === 'weather') || _topic170)) { /* №190 эт.7: рыбьи вопросы мимо погодной нити */
      /* №142: «влажность завтра» — нить погоды отдаетъ влажность изъ ведомости; нѣтъ цифры — честно */
      var _sM170 = String(_shM || '');
      /* №172 (5.12.2026): память темы — «а завтра» возвращается къ послѣдней погодной статьѣ */
      if (/давлен|барометр/.test(_sM170) || (_topic170 === 'pr' && !/осадк|(?:(?:^|[^а-я])дожд)|снег|влажн/.test(_sM170))) {
        awaitingJob = false; lastTopic59 = 'wx';
        try { if (window.__zaharWxTopic) window.__zaharWxTopic.ts = Date.now(); } catch (eT170a) {}
        var _pd170 = (W75.data && W75.data.days && W75.data.days[_azD14] && typeof W75.data.days[_azD14].pressure === 'number') ? W75.data.days[_azD14].pressure : null;
        if (_pd170 === null) return femizeOut(fill('Давленія на ' + _azL14 + ' въ ведомости покаместъ нѣтъ, {N} — барометръ промолчалъ.'));
        var _prNow189g = null; try { var _w75p = (typeof W75 !== 'undefined' && W75.data && W75.data.days && W75.data.days[0] && typeof W75.data.days[0].pressure === 'number') ? W75.data.days[0].pressure : null; var _fc189g = (typeof fullCacheGet === 'function') ? fullCacheGet() : null; if (_w75p != null) _prNow189g = _w75p; else if (_fc189g && typeof _fc189g.pressure === 'number') _prNow189g = _fc189g.pressure; } catch (e189g) {}
        var _d189g = (typeof _prNow189g === 'number') ? Math.round((_pd170 - _prNow189g) * 10) / 10 : null;
        return femizeOut(fill('Давленіе на ' + _azL14 + ' — ' + Number(_pd170).toFixed(1).replace('.', ',') + ' гектопаскалей (' + Math.round(_pd170 * 0.750062) + ' ммъ ртутнаго столба).' + (_d189g !== null && Math.abs(_d189g) >= 0.1 ? ' На ' + String(Math.abs(_d189g)).replace('.', ',') + ' гектопаскалей ' + (_d189g > 0 ? 'выше' : 'ниже') + ' сегодняшнего.' : ' Стоитъ ровно.')));
      }
      if ((/осадк|(?:(?:^|[^а-я])дожд)|сн[еѣ]г/.test(_sM170) && !/(?:(?:^|[^а-я])погод)/.test(_sM170)) || (_topic170 === 'prc' && !/давлен|барометр|влажн|погод/.test(_sM170))) {
        awaitingJob = false; lastTopic59 = 'wx';
        try { if (window.__zaharWxTopic) window.__zaharWxTopic.ts = Date.now(); } catch (eT170b) {}
        var _pd2 = (W75.data && W75.data.days && W75.data.days[_azD14]) ? W75.data.days[_azD14] : null;
        var _pp170 = (_pd2 && typeof _pd2.precip === 'number') ? _pd2.precip : null;
        if (_pp170 !== null && _pp170 > 0.5) return femizeOut(fill('Осадки на ' + _azL14 + ' обещаютъ, {N}: ' + (_pd2.wtext || 'осадки') + ' — ' + String(_pp170).replace('.', ',') + ' ммъ за сутки.'));
        return femizeOut(fill('Осадков на ' + _azL14 + ' не обещаютъ, {N}.'));
      }
      if (/влажн/.test(_sM170) || (_topic170 === 'hum' && !/в[еѣ]т[её]?ръ?|ветр|погод/.test(_sM170))) {
        var _huD156 = (W75.data && W75.data.days && W75.data.days[_azD14]) ? ((W75.data.days[_azD14].hum != null) ? W75.data.days[_azD14].hum : ((typeof W75.data.days[_azD14].humidity === 'number') ? W75.data.days[_azD14].humidity : null)) : null; /* №106 п.2: въ forecast.json полѣ hum, не humidity */
        if (_huD156 === null) {
          var _huDaily156 = null;
          try { var _hud156 = JSON.parse(localStorage.getItem('zahar_hu_daily') || 'null'); if (_hud156 && _hud156.ts && Date.now() - _hud156.ts < 21600000 && typeof _hud156.v === 'number') _huDaily156 = _hud156.v; } catch (eHD156) {}
          if (_huDaily156 !== null) {
            awaitingJob = false; lastTopic59 = 'wx';
            try { window.__zaharWxTopic = { k: 'hum', ts: Date.now(), turn: (window.__zaharTurn59e || 0)}; } catch (eHT156b) {}
            return femizeOut(fill('Влажность воздуха на ' + _azL14 + ' — ' + Math.round(_huDaily156) + '%.'));
          }
          /* №129 (18.12.2026): полка пуста — прямой OM-запросъ за завтра (влажность въ daily), по образцу вчерашней сводки */
          var _adstrH129 = window.zaharWxDstr119(Date.now() + _azD14 * 864e5);
          var _omH129 = (typeof OM_URL === 'string') ? OM_URL : (typeof window.zaharOmUrl125 === 'string' ? window.zaharOmUrl125 : null);
          var _noHu129 = function () { return femizeOut(fill('Влажности на ' + _azL14 + ' въ ведомости покаместъ нѣтъ, {N} — станція влажный столбецъ не телеграфируетъ. Сводку съ метеорной станціи жду съ минуты на минуту.')); };
          if (!_omH129) { awaitingJob = false; lastTopic59 = 'wx'; return _noHu129(); }
          return new Promise(function (resH129) {
            try {
              zaharRaceChannels127(_omH129).then(function (_jH129) {
                try {
                  var _dH129 = (_jH129 && _jH129.daily) || null;
                  var _ttH129 = (_dH129 && _dH129.time) ? _dH129.time : [];
                  var _iH129 = -1;
                  for (var _kH129 = 0; _kH129 < _ttH129.length; _kH129++) { if (String(_ttH129[_kH129]).indexOf(_adstrH129) === 0) { _iH129 = _kH129; break; } }
                  var _hH129 = (_iH129 >= 0 && _dH129.relative_humidity_2m_mean && _dH129.relative_humidity_2m_mean[_iH129] != null) ? _dH129.relative_humidity_2m_mean[_iH129] : null;
                  if (typeof _hH129 === 'number') {
                    awaitingJob = false; lastTopic59 = 'wx';
                    try { window.__zaharWxTopic = { k: 'hum', ts: Date.now(), turn: (window.__zaharTurn59e || 0) }; } catch (eH129t) {}
                    resH129(femizeOut(fill('Влажность воздуха на ' + _azL14 + ' — ' + Math.round(_hH129) + '%.')));
                    return;
                  }
                } catch (eH129b) {}
                awaitingJob = false; lastTopic59 = 'wx';
                resH129(_noHu129());
              }, function () { awaitingJob = false; lastTopic59 = 'wx'; resH129(_noHu129()); });
            } catch (eH129c) { awaitingJob = false; lastTopic59 = 'wx'; resH129(_noHu129()); }
          });
        }
        var _huT156 = ''; /* №107 п.4: сезонныя пулы сыростi и сухости съ анти-повторомъ */
        if (_huD156 >= 85) { var _hp156 = _humPick107('high', _humSeason107()); _huT156 = _hp156 ? ' ' + _hp156 : ''; }
        else if (_huD156 <= 30) { var _hp156b = _humPick107('low', _humSeason107()); _huT156 = _hp156b ? ' ' + _hp156b : ''; }
        awaitingJob = false; lastTopic59 = 'wx';
        try { window.__zaharWxTopic = { k: 'hum', ts: Date.now(), turn: (window.__zaharTurn59e || 0)}; } catch (eT170c) {}
        return femizeOut(fill('Влажность воздуха на ' + _azL14 + ' — ' + Math.round(_huD156) + '%.' + _huT156));
      }
      /* №131 Блокъ 2: «а завтра» при живой теме ветра — только ветеръ на нужный день, безъ полной сводки */
      var _wd131 = (W75.data && W75.data.days && W75.data.days[_azD14]) ? W75.data.days[_azD14] : null;
      var _wAsk131 = /в[еѣ]т[её]|ветр/.test(_sM170) && !/давлен|барометр|осадк|дожд|сн[еѣ]г|влажн|погод|температур/.test(_sM170);
      if ((_topic170 === 'wind' && !/давлен|барометр|осадк|дожд|сн[еѣ]г|влажн|погод/.test(_sM170)) || _wAsk131) {
        awaitingJob = false; lastTopic59 = 'wx';
        try { window.__zaharWxTopic = { k: 'wind', ts: Date.now(), turn: (window.__zaharTurn59e || 0) }; } catch (eT170w2) {}
        try { window.__zaharLastTheme59 = 'weather'; window.__zaharThemeTick59 = (window.__zaharTurn59e || 0); } catch (eTh59w2) {}
        if (_wd131 && _wd131.wind !== null && _wd131.wind !== undefined) {
          var _wms131 = Math.round((_wd131.wind / 3.6) * 10) / 10;
          var _wvr131 = Math.round(_wd131.wind * 0.9374);
          return femizeOut(fill('Ветеръ на ' + _azL14 + ', {N}: ' + (_wd131.wdirName || 'перѣменный') + ', ' + z75windWord(_wms131) + ': ' + String(_wms131).replace('.', ',') + ' ' + formOf(Math.round(_wms131), 'метръ', 'метра', 'метровъ') + ' въ секунду (' + _wvr131 + ' ' + formOf(_wvr131, 'верста', 'версты', 'верстъ') + ' въ часъ).'));
        }
        return femizeOut(fill('О вѣтрѣ на ' + _azL14 + ' въ ведомости покаместъ не значится, {N}.'));
      }
      var _d156 = (W75.data && W75.data.days && W75.data.days[_azD14]) ? W75.data.days[_azD14] : null;
      if (_d156) {
        var _r156 = z75range(_d156);
        var _w156 = z75wtxt(_d156.wtxt || _d156.weather || '') || '';
        var _s156 = _azW14 + ', {N}: ' + (_w156 ? _w156.toLowerCase() : 'погода безъ переменъ');
        if (_r156) _s156 += ', ' + _r156;
        if (typeof _d156.pressure === 'number') _s156 += '. Давленіе — ' + Math.round(_d156.pressure * 0.750062) + ' ммъ ртутнаго столба';
        _s156 += '.';
        awaitingJob = false; lastTopic59 = 'wx';
        return femizeOut(fill(_s156));
      }
    }

    /* №138а: «клев завтра/послезавтра» — прямо въ движокъ №74, мимо святцовъ */
    if (/кл[её]в|(?:(?:^|[^а-я])клю)/.test(_shM) && /(?:(?:^|[^а-я])завтра)|послезавтра/.test(_shM) && !/до\s+завтра|пойдем|пойдемъ|сходим|пошли/.test(_shM)) {
      var _fr138a=null; try{ if(typeof window!=='undefined'&&typeof window.zaharFishReply==='function') _fr138a=window.zaharFishReply(_shM);}catch(e138a){}
if(_fr138a){ lastTopic59='fish'; lastTopicTick59=Date.now(); window.zaharStamp121('klev'); return _fr138a; }
var _k74t = null; try { _k74t = zaharKlevReply(_shM); } catch (eK74t) { _k74t = null; }
      if (_k74t && typeof _k74t.then === 'function') return _k74t.then(function (vK74t) { if (vK74t) {
        window.zaharStamp121('klev'); lastTopic59 = 'fish';       window.__zaharLastTheme59 = 'fish'; window.__zaharThemeTick59 = (window.__zaharTurn59e || 0);
 lastTopicTick59 = (window.__zaharTurn59e || 0); return femizeOut(fill(vK74t)); }
        return null; }); /* №174: обещаніе не въ строку */
      if (_k74t) { window.zaharStamp121('klev'); lastTopic59 = 'fish';       window.__zaharLastTheme59 = 'fish'; window.__zaharThemeTick59 = (window.__zaharTurn59e || 0);
 lastTopicTick59 = (window.__zaharTurn59e || 0); return femizeOut(fill(_k74t)); }
    }


    /* №151: «температура завтра» — только завтрашній градусъ (мимо святцовъ и полной сводки) */
    if (/(?:температур|градус|тепл|потеплеет|подморозит|мороз|жар)/.test(_shM) && /(?:^|[^а-я])завтра/.test(_shM) && !/послезавтра|вчера|сегодня|сейчас|нынче|ныне|вод|оби|рек|давлен|барометр|влажн|осадк/.test(_shM)) {
      var _wxD151t = (window.zaharWxDays75 && window.zaharWxDays75()) || null;
      var _wd151t = (_wxD151t && _wxD151t.days && _wxD151t.days[1]) || null;
      var _wt151t = _wd151t ? ((typeof _wd151t.tmean === 'number') ? _wd151t.tmean : ((typeof _wd151t.temp === 'number') ? _wd151t.temp : null)) : null;
      if (_wt151t !== null) {
        var _wtx151t = String(_wd151t.wtext || '');
        var _r151t = 'Термометръ завтра, {N}, покажетъ около ' + ((_wt151t > 0 ? '+' : '') + String(Math.round(_wt151t * 10) / 10).replace('.', ',')) + ' °C';
        if (_wtx151t) _r151t += ' — станція обещаетъ ' + _wtx151t.charAt(0).toLowerCase() + _wtx151t.slice(1) + '.';
        else _r151t += ' — вѣдомость станціи прочтена.';
        try { window.__zaharWxTopic = { k: 'temp', ts: Date.now(), turn: (window.__zaharTurn59e || 0) }; } catch (eT151t) {}
        try { window.__zaharLastTopic97 = 'weather'; } catch (eL151t) {}
        return femizeOut(fill(_r151t));
      }
    }
    /* №151: «ветер завтра» — только завтрашній вѣтеръ (мимо святцовъ) */
    if (/(?:в[еѣ]т[её]?ръ?|ветр)/.test(_shM) && /(?:^|[^а-я])завтра/.test(_shM) && !/послезавтра|вчера|сегодня|сейчас|нынче|ныне|вод|оби|рек|давлен|барометр|влажн|осадк|градус|температур/.test(_shM)) {
      var _wd151w = (W75.data && W75.data.days && W75.data.days[1]) ? W75.data.days[1] : null;
      if (_wd151w && _wd151w.wind !== null && _wd151w.wind !== undefined) {
        var _wms151 = Math.round((_wd151w.wind / 3.6) * 10) / 10;
        var _wvr151 = Math.round(_wd151w.wind * 0.9374);
        try { window.__zaharWxTopic = { k: 'wind', ts: Date.now(), turn: (window.__zaharTurn59e || 0) }; } catch (eT151w) {}
        try { window.__zaharLastTopic97 = 'weather'; } catch (eL151w) {}
        return femizeOut(fill('Ветеръ завтра, {N}: ' + (_wd151w.wdirName || 'перѣменный') + ', ' + z75windWord(_wms151) + ': ' + String(_wms151).replace('.', ',') + ' ' + formOf(Math.round(_wms151), 'метръ', 'метра', 'метровъ') + ' въ секунду (' + _wvr151 + ' ' + formOf(_wvr151, 'верста', 'версты', 'верстъ') + ' въ часъ).'));
      }
    }
    /* №60.0а: «а завтра?» — завтрашній день недели, дата и святцы */
    if (/((что|какой|какое|какого|какая|какова|какои|какія)\s+завтра|завтра\s+(что|какой|какое|какого|какая|какои|какія|число|день|дата)|(^|[^а-я])завтра\s*\?|(^|[^а-я])(а\s+)?завтра\s*[?!]?$)/.test(_shM) && !/праздник|до завтра|на завтра|пойдем|пойдемъ|сходим|пошли|(?:(?:^|[^а-я])охот)|на лос|на за[йя]|(?:(?:^|[^а-я])(рыбачит|рыбалк|удочк|кл[еѣ]в|клев|совет))|завтрак|давлен|барометр|влажн|сырост/.test(_shM) /* №104 п.3: влажность на завтра — къ zaharGuard75Wx, не къ календарю завтра */
        && !(window.__zaharWxTopic && window.zaharFresh125(window.__zaharWxTopic, 180000) && /^(?:hum|pr|prc|press|osad|wind)$/.test(String(window.__zaharWxTopic.k || ''))) /* №130-3: свежая погодная тема — не календарёмъ */
        && !(window.__zaharForceListener157 === true || (window.__zaharListener125 && window.__zaharListener125.sub && ['mag_storm','moon_culm','hum','prec','pr'].indexOf(String(window.__zaharListener125.sub)) >= 0)) /* №157: приоритет слушателя — депеша не глотается датником */
) {
      var _tm59 = new Date(); _tm59.setDate(_tm59.getDate() + 1);
      var _dw59c = ['воскресенье','понедельникъ','вторникъ','среда','четвергъ','пятница','суббота'][_tm59.getDay()];
      var _MN2c = ['января','февраля','марта','апреля','мая','іюня','іюля','августа','сентября','октября','ноября','декабря'];
      var _hol59t = null; try { _hol59t = holBy(_tm59.getMonth() + 1, _tm59.getDate()); } catch (eH59t) {}
      var _holT112 = _hol59t ? ('Праздникъ въ святцахъ — ' + _hol59t + '. Спрашивайте, что за праздникъ — растолкую.') : 'Въ святцахъ на сей день особаго праздника не значится.';
      var _base112 = fill('Завтра, {N}, — ' + _dw59c + ', ' + _tm59.getDate() + '-е ' + _MN2c[_tm59.getMonth()] + '. ' + _holT112);
      /* №189: полная завтра-сводка — стражъ 75 знаетъ вѣтръ, влажность и столбъ */
      var _gz112 = null; try { _gz112 = zaharGuard75Wx('погода на завтра'); } catch (eGZ112) {}
      if (_gz112) return femizeOut(fill('Завтра, {N}, — ' + _dw59c + ', ' + _tm59.getDate() + '-е ' + _MN2c[_tm59.getMonth()] + '. ' + _holT112 + ' ' + _gz112));
      try {
        var _d112 = (W75 && W75.data && W75.data.days && W75.data.days[1]) ? W75.data.days[1] : null;
        if (_d112 && typeof _d112.tmax === 'number' && typeof _d112.tmin === 'number') {
          var _mo112 = new Date().getMonth() + 1;
          var _tz112 = Math.round((_d112.tmax + _d112.tmin) / 2);
          var _fz112 = (_mo112 >= 4 && _mo112 <= 9) ? '' : ' Тулупъ да валенки не забудьте.';
          return femizeOut(fill('Завтра, {N}, — ' + _dw59c + ', ' + _tm59.getDate() + '-е ' + _MN2c[_tm59.getMonth()] + '. По метеорной станціи около ' + (_tz112 > 0 ? '+' : '') + _tz112 + '°С.' + _fz112));
        }
      } catch (eAZ112) {}
      return femizeOut(_base112);
    }


    /* №67: сказъ о зверѣ — прежде блока короткихъ стражей («про зайца» мимо _shShort) */
    try {
      var _zE67 = null;
       if (/(?:(?:^|[^а-я])про|распрощайся)|расскаж|растолкуй|ресскаж|рескаж|кто\s+(такая|такой|такое)/.test(_shM)) {
        var _zEs67 = String(_shM).toLowerCase().replace(/ё/g, 'е');
        var _zEarr67 = _zEs67.split(/[^а-яѣ]+/);
        var _zEmap67 = [['зайц','заяц'],['лос(?!ьс|ось)','лось'],['медвед','медвѣдь'],['медвѣд','медвѣдь'],['утк','утка'],['глухар','глухарь'],['тетерев','тетерев'],['рябчик','рябчик'],['белк','белка'],['косул','косуля'],['кабарг','кабарга'],['кабан','кабан'],['лис(?!т)','лиса'],['рыс','рысь'],['волк','волк'],['собол','соболь'],['барсук','барсук'],['росомах','росомаха'],['марал','марал'],['бурундук','бурундук'],['выдр','выдра'],['колон(?!н)','колонок']]; /* №123: пять звѣрей въ карту */
        for (var _zEi67 = 0; _zEi67 < _zEarr67.length && !_zE67; _zEi67++) {
          var _zEw67 = _zEarr67[_zEi67];
          if (_zEw67.length < 3) continue;
          for (var _zEk67 = 0; _zEk67 < _zEmap67.length; _zEk67++) {
            if (new RegExp('^' + _zEmap67[_zEk67][0] + '[а-яѣ]*$').test(_zEw67)) {
              var _zEp67 = _zEs67.indexOf(_zEw67);
              var _zEpre67 = _zEs67.slice(Math.max(0, _zEp67 - 14), _zEp67);
              if (!/(?:не|ни)\s+(?:про\s+)?$/.test(_zEpre67)) _zE67 = _zEmap67[_zEk67][1];
              break;
            }
          }
        }
      }
           /* №148б: «ресскажи про нее» — свежему зверю; повторъ — промыселъ, а не тот же сказъ */
      var _ana67 = false;
      if (!_zE67 && (/про\s*(нее|ней|нее)/.test(_shM) || /(как|чем)\s+(на\s+)?(не[яё]|нее|него|его|нему|нем)\s+охотит/.test(_shM)) && window.__zaharLastAnimal59 &&
          ((window.__zaharTurn59e || 0) - (window.__zaharLastAnimalTick59 || -999)) <= 1) { /* №122в-4: «как на нея охотиться» — тоже къ послѣднему звѣрю */
        _zE67 = window.__zaharLastAnimal59; _ana67 = true;
      }


            if (_zE67 && typeof HUNT_POOLS59 !== 'undefined' && HUNT_POOLS59[_zE67]) {
        awaitingJob = false;
        window.__zaharLastAnimal59 = _zE67; window.__zaharLastAnimalTick59 = (window.__zaharTurn59e || 0);
        /* №148: «расскажи про X» — сказъ + оферта; промыселъ по согласію */
                if (typeof HUNT_INFO59 !== 'undefined' && HUNT_INFO59[_zE67] && !_ana67) {

          var _d67 = pick(HUNT_POOLS59[_zE67]);
          window.__zaharOffer148 = { d: _d67, tick: (window.__zaharTurn59e || 0) };
          try {
            window.ZAHAR_SESSION = window.ZAHAR_SESSION || {};
            window.ZAHAR_SESSION.lastWord = { w: _zE67, b: HUNT_INFO59[_zE67], d: _d67 };
            window.ZAHAR_SESSION.lastField = 'd';
          } catch (eZI67) {}
          /* №125 Блокъ 3: штампъ 'chat' — звѣриная ветка шла мимо Лампы */
          try { window.zaharStamp121('chat'); } catch (eS125b1) {}

          return femizeOut(fill(HUNT_INFO59[_zE67] + ' (Могу подробнее разсказать — желаете?)'));
                /* №125 Блокъ 3: штампъ 'chat' — звѣриная ветка шла мимо Лампы */
                try { window.zaharStamp121('chat'); } catch (eS125b2) {}
        }
                return femizeOut(fill(pick(HUNT_POOLS59[_zE67])));
      }
    } catch (eZE67) {}


    var _shShort = _shW.length <= 7 && !/(что|как|сколько|который|когда|почему|зачем|проверк|погод|пагод|спасибо|(?:^\s*пока[!.,?]*\s*$|,\s*пока[!.,?]*\s*$)|привет|свидан|прощай|расскажи|растолк|разскаж|расскаж|как ловить|чем ловить|утро|утречк|добр[ое]|тебя|тебе|(?:^|[^а-яё])ты(?:$|[^а-яё])|новост|кошел|праздник|ружье|оруж|где|работ|контор|патронташ|станц|научи|забуд)/.test(_shM);
            /* №99: перехватчикъ «сводка клева без рыбы» изъятъ — сводка въ дверѣ №74 (zaharGuard74Klev) */


    /* №62: чебакъ и сорога — одно и то же */
    if (/чебак/.test(_shM) && /сорог/.test(_shM)) {
      awaitingJob = false;
      return femizeOut(fill('Одно и то же, {N}: чебакъ — такъ въ здешнихъ мѣстахъ сорогу кличутъ. Рыбка одна, названія двѣ.'));
    }
    /* №62: патроны (кромѣ патронташа) — прежде рыбьей нити */
    if (/патрон/.test(_shM) && !/патронташ/.test(_shM)) {
      awaitingJob = false;
      return femizeOut(fill('На охоту, {N}, патроновъ берутъ съ запасомъ: по дичи — до десятка, по крупному зверю болѣе. Къ перволедью прикупите ящикъ — въ запасѣ не помѣшаетъ.'));
    }
    /* №62: сказ о зверѣ («про зайца») — к пулу охоты */
    var _zA62 = null; try { _zA62 = zaharHuntAnimal59(_shM); } catch (eZA62) { _zA62 = null; }
    /* №66: прямой сканъ зверя по слову — «про зайца» безъ предлога «на» */
    if (!_zA62) {
      var _zStr66 = String(_shM || '').toLowerCase().replace(/ё/g, 'е');
      var _zArr66 = _zStr66.split(/[^а-яѣ]+/);
      var _zMap66 = [['зайц', 'заяц'], ['лос(?!ьс|ось)', 'лось'], ['медвед', 'медвѣдь'], ['медвѣд', 'медвѣдь'], ['утк', 'утка'], ['глухар', 'глухарь'], ['тетерев', 'тетерев'], ['рябчик', 'рябчик'], ['белк', 'белка'], ['косул', 'косуля'], ['кабарг', 'кабарга'], ['кабан', 'кабан'], ['лис(?!т)', 'лиса'], ['рыс', 'рысь'], ['волк', 'волк'], ['собол', 'соболь'], ['барсук', 'барсук']];
      for (var _zI66 = 0; _zI66 < _zArr66.length && !_zA62; _zI66++) {
        var _zW66 = _zArr66[_zI66];
        if (_zW66.length < 3) continue;
        for (var _zK66 = 0; _zK66 < _zMap66.length; _zK66++) {
          if (new RegExp('^' + _zMap66[_zK66][0] + '[а-яѣ]*$').test(_zW66)) {
            var _zPos66 = _zStr66.indexOf(_zW66);
            var _zPre66 = _zStr66.slice(Math.max(0, _zPos66 - 14), _zPos66);
            if (!/(?:не|ни)\s+(?:про\s+)?$/.test(_zPre66)) _zA62 = _zMap66[_zK66][1];
            break;
          }
        }
      }
    }
    if (_zA62 && window.HUNT_POOLS59 && HUNT_POOLS59[_zA62] && /(?:(?:^|[^а-я])(про|расскажи|растолкуй)|распрощайся)/.test(_shM)) {
      /* №125 Блокъ 3: штампъ 'chat' — звѣриная ветка шла мимо Лампы */
      try { window.zaharStamp121('chat'); } catch (eS125b3) {}
      awaitingJob = false;
      return femizeOut(fill(pick(HUNT_POOLS59[_zA62])));
    }
/* нить трактира */
    if (/трактир|шулюм|игнат/.test(_shM)) { /* №113 ч.2-2а: «игнат» — тоже въ нить */
      /* эт.14 №82: «что слышно въ трактирѣ» — трактирныя новости, не голый адресъ */
      if (/(?:что\s+слышно|какие\s+новости|что\s+нового|как\s+дела).{0,16}трактир/i.test(_shM)) { var _tnPool149b = zaharTraktirPool149(); var _tns148b = pick(_tnPool149b); try { window.__zaharTraktirCtx148 = { turn: (window.__zaharTurn59e || 0), ts: Date.now(), idx: _tnPool149b.indexOf(_tns148b) }; } catch (eTn148i) {} /* №148: следъ вестей */ lastTopic59 = 'tavern'; lastTopicTick59 = (window.__zaharTurn59e || 0); return femizeOut(fill(_tns148b)); }
      /* №113 ч.2-2: адресъ трактира — строго морзянкой, прежде визитки */
      if (/улиц|адрес|нахадится|находится/.test(_shM) && !/иркутской|черв|накопат|не\s+пойдем|передум/ && !/(?:кто\s+(?:держит|содержит)|как\s+зовут)/.test(_shM)) {
        lastTopic59 = 'tavern'; lastTopicTick59 = (window.__zaharTurn59e || 0);
        return femizeOut(fill('На улицѣ .-.-..-.--...-.-.-.---, {N}, тамъ отдѣльное зданіе, мимо не пройдете.'));
      }
      /* №113 ч.2-2: половой Игнатъ — рассказъ о немъ, не визитка и не словарь */
      if (/(?:кто\s+(?:держит|содержит)\s+трактир|как\s+зовут\s+трактирщика?|трактирщика?\s+как\s+зовут|кто\s+так[а-яё]+\s+игнат|про\s+игната|об\s+игнат)/i.test(_shM)) {
        lastTopic59 = 'tavern'; lastTopicTick59 = (window.__zaharTurn59e || 0);
        return femizeOut(fill(pick(IGNAT_REP113)));
      }
      if (/расскажи|разскажи|расскажы|рассажы|раскажи|(?:(?:^|[^а-я])описан)|что за трактиръ|какой трактиръ/.test(_shN)) return femizeOut(fill('Трактиръ, {N}, — мѣсто знаменитое: рога марала надъ буфетомъ, каминъ изъ дикого камня, шулюмъ наваристый на огнѣ. Охотники тамъ собираются, половой Игнатъ дѣло знаетъ. А стоитъ на улицѣ .-.-..-.--...-.-.-.--- — отдѣльное зданіе, мимо не пройдете.'));
      /* №59.9я: утренняя ветка — ранняя смена, паръ надъ самоваромъ */
      if (/(?:(?:^|[^а-я])(утро|утречк|поутру))/.test(_shM)) {
        lastTopic59 = 'tavern'; lastTopicTick59 = (window.__zaharTurn59e || 0);
        return femizeOut(fill('Утромъ, {N}, трактиръ особенный: паръ надъ самоваромъ столбомъ, охотники за завтракомъ — чай да шаньги, у камина дрова трещатъ. Ранняя смена: Игнатъ печи топитъ, а стряпня ужъ по избѣ слышна. А стоитъ на улицѣ .-.-..-.--...-.-.-.--- — отдѣльное зданіе, мимо не пройдете.'));
      }
      /* №114: воскресный вызовъ — въ выходной Захара на службу позвали */
          if (new Date().getDay() === 0 && /(пойд[её]м|пойдем|пойдемъ|пошли|сходим|сходить|идем|идемъ|давай)/.test(_shM) && !/(^|[^а-яѣ])не\s+(пойдем|пойд[её]м|пошли|сходим|идем|идемъ)/.test(_shM)) {
        var _co114 = [
          'сменщикъ Черныхъ слѣгъ съ лихорадкой — покуда его мѣсто за аппаратомъ, я въ сменѣ за двоихъ',
          'уполномоченный прислалъ казенную депешу — разборъ да сводка до съѣда, отъ аппарата не отступиться',
          'линію на Новой деревнѣ оборвало — съ рассвета тянули проволоку, покуда не стынетъ',
          'начальство съ инспекціей нагрянуло — аппарат проверяютъ, меня при немъ держатъ'
        ];
        var _k114 = Math.floor(Date.now() / 6048e5) % _co114.length;
        return femizeOut(fill('Увы, {N}: нынче воскресенье — выходной мой, да меня на службу вызвали: ' + _co114[_k114] + '. Покуда я за аппаратомъ — трактиръ на грядущее воскресенье отложимъ.'));
      }

      if (/(^|[^а-яѣ])(не\s+(пойдем|пойдемъ|пошли|сходим|идем|идемъ)|передумал|передумала)/.test(_shM)) { lastTopic59 = null; return femizeOut(fill('Какъ изволите, {N} — другой разъ соберемся: шулюмъ не убѣжитъ.')); }
      if (/(пойдем|пойдемъ|пошли|сходим|идем|идемъ|давай)/.test(_shM) && !/иркутской/.test(_shM)) {
        lastTopic59 = 'tavern'; lastTopicTick59 = (window.__zaharTurn59e || 0); awaitingJob = false;
        return femizeOut(zaharTavernReply112());
      }
      if (((/улиц|адрес|нахадится|находится/.test(_shM) || /гдѣ|(?:(?:^|[^а-я])где)/.test(_shM)) && !/иркутской|черв|накопат|не\s+пойдем|передум/.test(_shM)) || (lastTopic59 === 'tavern' && _shShort && /(?:(?:^|[^а-я])(гдѣ|где|адрес|нахадится|находится|улиц))/.test(_shM) && !/иркутской|черв|накопат|не\s+пойдем|передум/)) {
        lastTopic59 = 'tavern'; lastTopicTick59 = (window.__zaharTurn59e || 0);
        return femizeOut(fill('На улицѣ .-.-..-.--...-.-.-.---, {N}, тамъ отдѣльное зданіе, мимо не пройдете.'));
      }
    }
    /* №59.9ц: способы ловли по каждой рыбѣ — прежде нитей и клева */
    var FISH_HOW59 = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.FISH_HOW59) || {}; /* №158: разгрузка FISH_HOW59 — пул въ phrases */
    /* №59.9д: способы ловли — стемъ въ имя по картѣ (записи клѣва поля w не имѣютъ) */
    /* №60.0а: карта рыбы перенесена выше скана — былъ сбой «налимъ» */
            if (/(ловит|ловля|ловить|ловиш|снаст|ловя)/.test(_shM) && !/патрон/.test(_shM) && !/(люблю|охочус|спиннинг|спининг)/.test(_shM) &&
        !/как[иеы]+х?\s+рыб|рыб[ыи]\s+ловят|ловятся\s+ли|какая\s+рыба|с\s+рыб|со\s+рыб|про\s+рыб/.test(_shM)) {

      var _howF = null; try { _howF = zaharFishOf(_shM); } catch (eHw59c) {}
      var _howN = (_howF && _howF.k && _howF.k.length) ? (FISH_K2W59[_howF.k[0]] || null) : null;
      /* №106: анафора — рыбы въ депешѣ нѣтъ, тянемъ изъ ранней памяти (свѣжость 10 минутъ) */
            if (!_howN) {
        try {
          var _eF106w = window.__zaharFishEarly;
          /* №108: свежій звѣрь старѣ рыбьей памяти — «его» по рыбѣ не тянемъ */
          var _beast106 = window.__zaharLastAnimal59 &&
            ((window.__zaharTurn59e || 0) - (window.__zaharLastAnimalTick59 || -999)) <= 1;
          if (_eF106w && FISH_HOW59[_eF106w] && !_beast106 &&
              ((window.__zaharTurn59e || 0) - (window.__zaharFishEarlyTime || 0)) <= 1) _howN = _eF106w;
        } catch (eAn106) {}
      }

      /* №136: совместное приглашенье съ рыбой («пойдемъ щуку ловить») — не лекція о снастяхъ,
         отпускаемъ къ №109: тамъ согласіе товарища или отговорка съ лучшей рыбой */
      var _jointHow136 = /(пойдем|пойдемъ|пошли|сходим|вместе|давай)/.test(_shM) &&
                         !/не\s+(пойдем|пойдемъ|пошли|сходим)/.test(_shM);
      /* №124: движенье къ ловле безъ имени рыбы — переспросъ, а не угадыванье памяти;
         ежели свежъ звѣрь («пойдемъ его ловить» про зайца) — молчимъ, звѣрь слойъ ответитъ */
      if (_jointHow136 && !_howN && !/(?:(?:^|[^а-я])ты|перекаты)|тебя|тебе/.test(_shM)) {
        var _beast124 = false;
        try { _beast124 = !!(zaharHuntAnimal59(_shM) || (window.__zaharLastAnimal59 && ((window.__zaharTurn59e || 0) - (window.__zaharLastAnimalTick59 || -999)) <= 1)); } catch (eB124) { _beast124 = false; }
        if (!_beast124) {
          awaitingJob = false;
          return femizeOut(fill(pick([
            'Извольте уточнить, {N}: кого же изволите ловить? Судакъ нынче у омутовъ беретъ, щука на живца — назовите рыбу, я и снасть подскажу.',
            'Покорнейше переспрошу, {N}: на кого рыбалка-то? Налимъ ночами, щука по зарѣ — безъ имени рыбы и снасть не угадать.',
            'Вестимо дѣло — на Обь, {N}, да только кого удить-то? Назовите рыбу: по ней и сводку дамъ, и мѣсто укажу.',
            'Помилуйте, {N}, уточните: какую рыбу изволите ловить? На ершика — одна снасть, на щуку — жерлица, разница велика.',
            'Экое дѣло безъ имени, {N}: ловить — ловимъ, да кого? Судакъ, окунь, налимъ — всякій по своей порѣ; назовите — скажу, гдѣ клѣвъ держитъ.'
          ])));
        }
      }
      if (_howN && FISH_HOW59[_howN] && !_jointHow136) {
        awaitingJob = false; lastTopic59 = 'fish'; lastTopicTick59 = (window.__zaharTurn59e || 0); try { window.__zaharInvite59 = { t: 'fish', tick: (window.__zaharTurn59e || 0) }; } catch (eInvF59) {} lastFish59 = _howN;
        var _kp103 = (typeof klevPrefix101 === 'function') ? klevPrefix101(_howN, fill(FISH_HOW59[_howN])) : fill(FISH_HOW59[_howN]); return femizeOut(_kp103);
      }
    }
    /* №107а: согласіе после «желаете?» — нити рыбалки и охоты не глотаютъ, пропускаемъ мозгу на записку вторую */
    try {
      if (window.ZAHAR_SESSION && window.ZAHAR_SESSION.lastWord &&
          /желаете\?\s*$/.test(String(window.ZAHAR_SESSION.lastWord)) &&
          /^(а\s+)?(да|давай|давайте|ну давай|хорошо|ладно|ок|окей|валяй|подробнее|расскажи|разскажи|расскажы|рассажы|раскажи|растолкуй|желаю|добро|добренько)\s*\??$/i.test(String(_shQ || '').trim())) {
        lastTopic59 = null;
      }
    } catch (eSg107) {}
/* №106-чатъ: ранняя память о рыбѣ — прежде перехватчиковъ слоя */
    try {
      var _fE106 = null;
      try { var _fR106 = zaharFishOf(String(_shM || '').toLowerCase()); if (_fR106 && _fR106.w) _fE106 = _fR106.w; } catch (eFE106) {}
      if (!_fE106) {
        var _M106c = { 'карас':'карась','налим':'налим','судак':'судак','щук':'щука','окун':'окунь','ерш':'ерш','лещ':'лещ','яз':'язь','хариус':'хариус','таймен':'таймень','стерля':'стерлядь','осетр':'осетр','пескар':'пескарь','плотв':'плотва','сорог':'сорога','чебак':'сорога','чабак':'сорога','чибак':'сорога','чибака':'сорога',
'сазан':'сазан','карп':'сазан','елец':'елец','ельц':'елец','нельм':'нельма','муксун':'муксун','пеляд':'пелядь','сырок':'сырок','ленок':'ленок','уклейк':'уклейка','уклей':'уклейка','густер':'густера' };
        var _w106c = String(_shM || '').toLowerCase().split(/[^а-яё]+/);
        for (var _i106c = 0; _i106c < _w106c.length && !_fE106; _i106c++) {
          var _t106c = _w106c[_i106c];
          _t106c = _t106c.replace(/ё/g, 'е');

          for (var _c106c = 0; _c106c <= 2 && _t106c; _c106c++) {
            var _cu106c = _t106c.slice(0, _t106c.length - _c106c);
            if (_cu106c && _M106c[_cu106c]) { _fE106 = _M106c[_cu106c]; break; }
          }
        }
      }
            if (_fE106) {
        try { st.lastFish92 = _fE106; st.lastFish92Turn = st.turn; } catch (eSt106) {} /* №106: подхватъ memory делаетъ часть Въ */
        window.__zaharFishEarly = _fE106; window.__zaharFishEarlyTime = (window.__zaharTurn59e || 0);
        console.info('[№106] рыба въ наружной дверѣ слоя:', _fE106);
      }

    } catch (eF106) {}

            /* №158: приглашенье — «ты со мной пойдешь», «на корося рыбачить» */
        if (/(пойд[её]м|пойдемте|пойд[её]ш|пошли|сходим)/.test(n) && /(рыбалк|рыбач|удочк|со\s+мной|со\s+мною)/.test(n) && !/не\s/.test(n) && !/(?:(?:^|[^а-я])(охот|на лос|на за[йя]|на медв|на глухар|на тетерев|на утк|на рябчик|на белк|на лис|на кабан|на косу))/.test(n)) {

      var _cx158 = null; try { _cx158 = zaharFishOf(String(n).replace(/коро[сз][а-я]*|какас[а-я]*/g, 'карась')); } catch (e158c) { _cx158 = null; }
      if (_cx158 && _cx158.w) lastFish59 = _cx158.w;
      if (_cx158 && _cx158.w && /карас|сазан|стерля|осетр|(?:(?:^|[^а-я])лещ)|сорога|плотва|(?:(?:^|[^а-я])елец)|пескар|язь|пелядь/.test(String(_cx158.w))) { /* №118 Блок5.2 */
        lastFish59 = 'налим';
        lastTopic59 = 'fish'; lastTopicTick59 = (window.__zaharTurn59e || 0); try { window.__zaharInvite59 = { t: 'fish', tick: (window.__zaharTurn59e || 0) }; } catch (eInvF59) {}
        return femizeOut(fill((/карас/.test(String(lastFish59)) ? 'Карася въ иле не гони, {N} — до весны спитъ. ' : 'Постойте, {N}: по примѣтамъ клѣвъ на эту рыбу вялый — вхолостую сходите. ') + 'Лучше на налима: ночами на живца беретъ, къ рассвету закидку оставьте. Такъ и запишу — на налима!'));
      }
      awaitingJob = false;
      lastTopic59 = 'fish'; lastTopicTick59 = (window.__zaharTurn59e || 0); try { window.__zaharInvite59 = { t: 'fish', tick: (window.__zaharTurn59e || 0) }; } catch (eInvF59) {}
      /* №118 Блок5.2: приглашеніе безъ рыбы — общая сводка клёва */
      if (!_cx158 || !_cx158.w) {
        /* №119 Блок5.3: завтра/послезавтра въ будни — живая реплика прежде сводки клёва */
        if (/(?:^|[^а-я])(?:завтра|завтро|послезавтра)(?:[^а-я]|$)/.test(n)) {
          var _tm119 = new Date(Date.now() + 864e5);
          if (_tm119.getDay() !== 0) { awaitingJob = false; return femizeOut(fillN11(pick(NB_PU_WD189))); }
        }
        var _k118b = null; try { _k118b = (typeof window.zaharKlevReply === 'function') ? window.zaharKlevReply(n) : null; } catch (eK118b) { _k118b = null; }
        if (_k118b && typeof _k118b.then === 'function') return _k118b.then(function (vK118b) { if (vK118b) {
        window.zaharStamp121('klev'); lastTopic59 = 'fish'; lastTopicTick59 = (window.__zaharTurn59e || 0); try { window.__zaharInvite59 = { t: 'fish', tick: (window.__zaharTurn59e || 0) }; } catch (eInvF118) {} return femizeOut(fill(String(vK118b))); }
        return null; }); /* №174: обещаніе не въ строку */
      if (_k118b) { window.zaharStamp121('klev'); lastTopic59 = 'fish'; lastTopicTick59 = (window.__zaharTurn59e || 0); try { window.__zaharInvite59 = { t: 'fish', tick: (window.__zaharTurn59e || 0) }; } catch (eInvF118) {} return femizeOut(fill(String(_k118b))); }
      }
var _dC101 = new Date();
      var _aC101 = (7 - _dC101.getDay()) % 7; if (_aC101 === 0) _aC101 = 7;
      _dC101.setDate(_dC101.getDate() + _aC101);
      var _moC101 = ['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
      return femizeOut(fill('Извольте, {N}: сговоримся? Воскресенье, ' + _dC101.getDate() + '-е ' + _moC101[_dC101.getMonth()] + ' — выходной мой: на Обь къ рассвету, снасть наведите съ вечера. Согласитесь — въ тетрадку поставлю.'));
    }



    /* нить рыбалки */
/* №153: «пошли сегодня / въ будний день» — срокъ по чину */
        if (/(?:(?:^|[^а-я])(пошли|ошли|пойдем|пойдемъ|сходим|пойдемте))/.test(n) && /(сегодня|сейчас)/.test(n) && !/не\s/.test(n)) {

      awaitingJob = false;
      return femizeOut(fill(pick([
        'Сегодня на службѣ, {N}: смѣна до вечера, шефъ не отпуститъ. Воскресенье — выходной мой: на Обь къ рассвету.',
        'Нынчѣ при аппаратѣ, {N}: депеши стучатъ безъ передышки. Зато въ воскресенье — по чину: къ рассвету на Обь.'
      ])));
    }
           if (/(?:(?:^|[^а-я])(пошли|ошли|пойдем|пойдемъ|сходим|пойдемте))/.test(n) && /(понедельн|понедел|вторник|сред[ау]|четверг|пятниц)/.test(n) && !/не\s/.test(n)) {

      awaitingJob = false;
      return femizeOut(fill(pick([
        'Въ будни съ аппарата не сойти, {N}: смѣна у шефа на учетѣ. Воскресенье — выходной мой: на Обь къ рассвету.',
        'Будни — дѣлу, {N}: депеши сами себя не перешлютъ. Воскресенье же — наше: къ рассвету на Обь.'
      ])));
    }
            /* №109: нить не глотаетъ именованную рыбу (идетъ къ клѣв-оцѣнкѣ) и звѣря («ЗАЯЦ» мимо «запишу») */
        var _fishNow59 = null; try { _fishNow59 = zaharFishOf(_shM); } catch (eFn59) { _fishNow59 = null; }
    var _beastNow59 = false; try { _beastNow59 = !!zaharHuntAnimal59(_shM); } catch (eBn59) { _beastNow59 = false; }
    /* №134: словарный страж — голое слово, значимое въ лексиконѣ, нити темъ не глотаютъ */
    if (_shShort && /^[а-яё-]{3,}$/.test(_shM) && !_fishNow59 && !_beastNow59 &&
        !/^(?:да|ну|ага|угу|ладно|добро|буде|ок|хм|стоп|погоди|хорошо|согласен|соглаш|давай|договорились|ясно|понятно|пусть|пойд[её]м|погнали|извольте|будетъ?)$/i.test(_shM)) {
      var _dAns134 = null;
      try { _dAns134 = dictAnswer88(_shM); } catch (eD134) { _dAns134 = null; }
      if (_dAns134) { lastTopic59 = null; try { window.__zaharInvite59 = null; } catch (eInvD134) {} return femizeOut(_dAns134); }
    }
    /* №136: весточка гостя о погодѣ («у насъ −22») и вспоминанье — по сырой строкѣ, знакъ не теряется */
    try {
      var _s136 = String(q).toLowerCase();
      var _thrQ136 = (window.__zaharActiveThread154 && window.__zaharActiveThread154.hasQuestion && /(?:мороз|похолод|потепл|тепл|градус|[-−+]?\d{1,2})/i.test(q)); /* №155: встречный вопросъ Захара безъ «у» */
      if (/(?:^|[^а-яё])(?:у\s+)?(?:нас|меня)(?:[^а-яё]|$)/.test(_s136) || /^(?:нынче|сегодня|сейчас)\s*[\u2212\u2013-]\s*\d{1,2}/.test(_s136) || _thrQ136 || /(?:^|[^а-яё])(?:мой|моего)\s+день\s+рожден/i.test(_s136)) { /* №164: «НЫНЧЕ -10» наравне съ «у насъ» */ /* №155: «мой день рожденія» — запись; допущена форма «нас/меня» безъ «у» */
        /* вспоминанье прежде записи */
        if (/(?:^|[^а-яё])(?:какая|какой|сколько)\s+(?:у\s+(?:нас|меня))[^а-яё]*\s*(?:погод|градус|температур)/.test(_s136.replace(/ъ/g, ''))) {
          var nmQ136 = String(window.__zaharGuestName || window.__zaharName || '').trim();
          var kQ136 = nmQ136 ? ('zahar_guest_' + nmQ136.replace(/[^а-яёa-z]/gi, '').toUpperCase()) : 'zahar_guest__temp';
          var pQ136 = null;
          try { pQ136 = JSON.parse(localStorage.getItem(kQ136) || 'null'); } catch (eQ136) { pQ136 = null; }
          if (pQ136 && typeof pQ136.temp === 'number') {
            var daysQ136 = Math.floor((Date.now() - (pQ136.ts || 0)) / 86400000);
            var whenQ136 = daysQ136 <= 0 ? 'сегодня' : (daysQ136 === 1 ? 'вчера' : 'давеча');
            var vQ136 = Math.round(pQ136.temp);
            return femizeOut(fillN11('У васъ, {N}, по тетради моей значилось ' + (vQ136 < 0 ? '-' : '') + Math.abs(vQ136) + '°С (записано ' + whenQ136 + ').'));
          }
          /* ведомости нѣтъ — вопросъ уходитъ ниже, къ обычному градусному ответу */
        } else {
          /* №100 блокъ 6: день рождения — не весточка: въ полку due (ultimativeNote98) */
          try {
            if (/(?:^|[^а-яё])(?:день\s+рожден[иіяе]|родил[аи]сь?)/.test(_s136)) {
              try { if (window.ZAHAR_PROFILE && typeof window.ZAHAR_PROFILE.noteUltimate98 === 'function') window.ZAHAR_PROFILE.noteUltimate98(q); } catch (eBD136a) {}
              var _bdm136 = _s136.match(/(\d{1,2})\s*([а-яё]+)/);
              var _bdTxt136 = 'Въ тетрадку вписалъ, {N} — поздравить не забуду.';
              if (_bdm136) {
                var _bdStem136 = (_bdm136[2].match(/^(январ|феврал|март|апрел|ма[йя]|июн|июл|август|сентябр|октябр|ноябр|декабр)/) || [])[1];
                var _bdGen136 = ({ 'январ':'января','феврал':'февраля','март':'марта','апрел':'апреля','ма':'мая','июн':'июня','июл':'июля','август':'августа','сентябр':'сентября','октябр':'октября','ноябр':'ноября','декабр':'декабря' })[_bdStem136];
                if (_bdGen136) _bdTxt136 = 'Въ тетрадку вписалъ, {N} — къ ' + parseInt(_bdm136[1], 10) + '-му ' + _bdGen136 + ' не забуду поздравить.';
                if (_bdGen136) try { if (window.ZAHAR_PROFILE && typeof window.ZAHAR_PROFILE.noteFact === 'function') window.ZAHAR_PROFILE.noteFact('birthday', parseInt(_bdm136[1], 10) + ' ' + _bdGen136); } catch (eBD138f) {}
              try { if (window.P139 && typeof window.P139.noteEvent === 'function') window.P139.noteEvent({ n: 'день рождения', d: parseInt(_bdm136[1], 10), m: _bdGen136 }); } catch (eBD156e) {} /* №138: чистая дата — для чтенія выше */
              }
              return femizeOut(fillN11(_bdTxt136));
            }
          } catch (eBD136) {}
          /* №100 блокъ 6: весточка требуетъ погодныхъ словъ — «у меня 2» безъ погоды не пишется */
          /* №115-4a: весточка и безъ словъ «холодно/тепло» — минусъ/плюсъ сами говорятъ о погодѣ */
          var _wxOk136 = /(?:холодно|мороз|тепл|теп[еѣ]?ръ|жар|градус|стуж|похолод|потепл|температур|снег|дожд|минус|плюс)/.test(_s136) || /^(?:нынче|сегодня|сейчас)\s*[\u2212\u2013-]\s*\d{1,2}/.test(_s136); /* №165: минусъ самъ подтверждаетъ погодность */
          /* запись весточки: знакъ цифрою или словомъ */
          var _mD136 = _s136.match(/(?:минус|\+|[\u2212\u2013\u2014-])\s*(\d{1,2})/);
          var _signD136 = null, _numD136 = null;
          if (_mD136) { _signD136 = (_mD136[0].charAt(0) === '+') ? 1 : -1; _numD136 = parseInt(_mD136[1], 10); }
          if (_numD136 === null) {
            var _mG136 = _s136.match(/(\d{1,2})\s*(?:градус|°|у нас|на дворе|на улице)?/);
            if (_mG136) { _numD136 = parseInt(_mG136[1], 10); _signD136 = 1; }
          }
          if (_numD136 === null) {
            /* №115-4b: без-ъ парсер числительныхъ прописью (по zahar_profile.js, эт.114) — десятокъ + единица, длинныя первыми; знаки: минусъ/мороза → минусъ, плюсъ/тепла → плюсъ */
            var _sg115 = null;
            if (/(?:минус|мороз)[а-я]*/.test(_s136)) _sg115 = -1;
            else if (/(?:плюс|тепла)[а-я]*/.test(_s136)) _sg115 = 1;
            if (_sg115 !== null) {
              var _tn115 = 0, _un115 = 0;
              var _ts115 = _s136.match(/сорок|тридцат|двадцат/);
              if (_ts115) _tn115 = (_ts115[0] === 'сорок') ? 40 : (_ts115[0].charAt(0) === 'т' ? 30 : 20);
              var _um115 = { 'нуль':0, 'ноль':0, 'одного':1, 'один':1, 'двух':2, 'два':2, 'две':2, 'трех':3, 'три':3, 'четырех':4, 'четыре':4, 'четырнадцать':14, 'четырнадцат':14, 'пятнадцать':15, 'пятнадцат':15, 'шестнадцать':16, 'шестнадцат':16, 'семнадцать':17, 'семнадцат':17, 'восемнадцать':18, 'восемнадцат':18, 'девятнадцать':19, 'девятнадцат':19, 'одиннадцать':11, 'одиннадцат':11, 'двенадцать':12, 'двенадцат':12, 'тринадцать':13, 'тринадцат':13, 'пять':5, 'пяти':5, 'пят':5, 'шесть':6, 'шести':6, 'шест':6, 'семь':7, 'семи':7, 'сем':7, 'восемь':8, 'восьми':8, 'восем':8, 'девять':9, 'девяти':9, 'девят':9, 'десять':10, 'десят':10 };
              var _us115 = _s136.match(/(?:^|[^а-я])(девятнадцать|девятнадцат|восемнадцать|восемнадцат|семнадцать|семнадцат|шестнадцать|шестнадцат|пятнадцать|пятнадцат|четырнадцать|четырнадцат|тринадцать|тринадцат|двенадцать|двенадцат|одиннадцать|одиннадцат|десять|десят|девять|девяти|девят|восемь|восьми|восем|семь|семи|сем|шесть|шести|шест|пять|пяти|пят|четырех|четыре|три|трех|две|два|двух|один|одного|ноль|нул|нол)(?![а-я])/);
              if (_us115) _un115 = _um115[_us115[1]] || 0;
              var _vv115 = _tn115 + _un115;
              if (_vv115 > 0 || /нул/.test(_s136)) { _numD136 = _vv115; _signD136 = _sg115; }
            }
          }
          if (_numD136 !== null && _signD136 !== null && _numD136 <= 60 && _numD136 >= 0 && _wxOk136) {
            var v136 = _signD136 * _numD136;
            if (v136 >= -60 && v136 <= 50) {
              var nm136 = String(window.__zaharGuestName || window.__zaharName || '').trim();
              var k136 = nm136 ? ('zahar_guest_' + nm136.replace(/[^а-яёa-z]/gi, '').toUpperCase()) : 'zahar_guest__temp';
              var rec136 = null;
              try { rec136 = JSON.parse(localStorage.getItem(k136) || 'null'); } catch (eR136) { rec136 = null; }
              var prev136 = (rec136 && typeof rec136.temp === 'number') ? rec136.temp : null;
              var rec2 = rec136 || {};
              rec2.temp = v136; rec2.ts = Date.now();
              try { localStorage.setItem(k136, JSON.stringify(rec2)); } catch (eS136) {}
              var _ans136 = (prev136 !== null && Math.abs(prev136 - v136) >= 3)
                ? 'Поправилъ тетрадку, {N}: въ прошлый разъ значилось ' + (prev136 < 0 ? '-' : '') + Math.abs(prev136) + '°С, нынчѣ записалъ ' + (v136 < 0 ? '-' : '') + Math.abs(v136) + '°С.'
                : 'Записалъ въ тетрадку мою, {N}: у васъ нынчѣ ' + (v136 < 0 ? '-' : '') + Math.abs(v136) + '°С. Покуда знаю.';
              try {
                var wx136 = (typeof window.wxVal === 'number' && isFinite(window.wxVal)) ? Math.round(window.wxVal) : null;
                if (wx136 !== null && Math.abs(wx136 - v136) >= 5)
                  _ans136 += ' У насъ на станціи нынчѣ около ' + (wx136 < 0 ? '-' : '') + Math.abs(wx136) + '°С — разница изрядная.';
              } catch (eW136) {}
              return femizeOut(fillN11(_ans136));
            }
          }
        }
      }
    } catch (eA136) {}
    if (lastTopic59 === 'fish' && ((window.__zaharTurn59e || 0) - (lastTopicTick59 || -99)) <= 1 && !(_fishNow59 && _fishNow59.k && _fishNow59.k.length) && !_beastNow59 && !/(меня\s+зовут|зовут\s+меня|мо[её]\s+имя|люблю|охочус|спиннинг|спининг)/.test(_shM) && 
        !/(?:(?:^|[^а-я])(охот|ружь|промысл|на зайца|на медв|на утку|на глухар|на тетерев))/.test(_shM) && !/на\s+кого|какую\s+рыбу/.test(_shM)
        /* эт.12ж: о родне и жилье рыба ни при чѣмъ — нить отступаетъ */
        && !/(брат|сестр|сем[ьѣ]|дом[аеу]|квартир|жиль[её]|комнат|цвет)/i.test(_shM)
) {



      if (/растолк|разскаж|расскаж|что такое|кто такой|как ловить|чем ловить|что за рыба/.test(_shM)) {
        /* №59.9д: депеша о разсказѣ — нить пропускаетъ */
      } else if (/(?:(?:^|[^а-я])(клю|кль|кл[её]т|ловит|жируе|бер[её]т|брать(?!я|ев|ям|ями|ях|ишк))|половит)/.test(_shM) && !/патрон/.test(_shM)) {
        var _curF59 = null; try { _curF59 = zaharFishOf(_shM); } catch (eCur59) { _curF59 = null; }
        var _curW59 = (_curF59 && _curF59.k && _curF59.k.length) ? (FISH_K2W59[_curF59.k[0]] || null) : null;
        if (_curW59) lastFish59 = _curW59;
        var _bt59 = null; try { _bt59 = zaharBiteReply(_curW59 ? _shM : (lastFish59 || 'налим')); } catch (eBt59) { _bt59 = null; }
        if (_bt59 && typeof _bt59.then === 'function') return _bt59.then(function (vBt59) { if (vBt59) {
        lastTopic59 = 'fish'; lastTopicTick59 = (window.__zaharTurn59e || 0); try { window.__zaharInvite59 = { t: 'fish', tick: (window.__zaharTurn59e || 0) }; } catch (eInvF59) {} return femizeOut(fill(vBt59)); }
        return null; }); /* №174: обещаніе не въ строку */
      if (_bt59) { lastTopic59 = 'fish'; lastTopicTick59 = (window.__zaharTurn59e || 0); try { window.__zaharInvite59 = { t: 'fish', tick: (window.__zaharTurn59e || 0) }; } catch (eInvF59) {} return femizeOut(fill(_bt59)); }
      }
      /* №59.9я: «а другие рыбы» — сводка, а не закупка червяковъ */
      if (/[бд]руг(их|ие|ій|им)?\s*(рыб|дич)/.test(_shM)) {
        lastTopic59 = 'fish'; lastTopicTick59 = (window.__zaharTurn59e || 0); try { window.__zaharInvite59 = { t: 'fish', tick: (window.__zaharTurn59e || 0) }; } catch (eInvF59) {} lastFish59 = 'налим';
        return femizeOut(fill('О другихъ рыбахъ, {N}, по ноябрю такъ: налимъ — самая пора, ночами на живца; щука по перволедью на жерлицы; окунь да ершъ у дна съ мормышкой; судакъ у омутовъ на закидку. Карась въ иле — до весны.'));
      }
            if (/(?:^|[^а-я])(понедельник|вторник|сред[уу]|четверг|пятниц|суббот)/.test(_shM) && !/(?:кл[её]в|рыб|снаст|улов|удочк|на\s+обь)/.test(_shM) &&
        !(window.__zaharInvite59 && window.__zaharInvite59.t === 'fish' && ((window.__zaharTurn59e || 0) - (window.__zaharInvite59.tick || -99)) <= 2)) {
        return null;
      }
      if (_shShort && !/растолк|разскаж|расскаж|что такое|кто такой|что за/.test(_shM) && !/^(какой|какая)\s+кл/.test(_shM) &&
        !/попил|попивал|выпил|чай|ча[юя]|привет|здравств|добр|до\s+свидан|проща|-?\d+\s*градус|\d+°|погод|давлен|влажн|осадк|в[еѣ]т[её]?ръ?|ветр/.test(_shM)) { /* №190 эт.7: чужія депеши мимо напоминанья */

                /* эт.12в №189б: батюшка гостя — нить не глотаетъ */
        if (/(?:мой|моя|моего|моей|мо[её]|(?:^|[^а-яёіѣ])ой|у\s+меня)\s*(?:отец|отца|отче(?!ств)|батюшк|матушк|мать|мам|папа?|родител)/i.test(_shM)) {
          lastTopic59 = null; awaitingJob = false;
          var _mDad189 = String(_shM || '').toLowerCase().match(/(?:мой|моя|моего|моей|мо[её]|(?:^|[^а-яёіѣ])ой|у\s+меня)\s+(?:отец|отца|отче(?!ств)|батюшк[а-я]*|пап[ау])[а-я]*\s+(?:зовут|зовутъ|имя|назыв)\w*\s+([а-яёіѣ]{3,12})/i) || String(_shM || '').toLowerCase().match(/(?:мой|мая|моего|моей|мо[её]|у\s+меня)\s+(?:отец|отца|отче(?!ств)|батюшк[а-я]*|пап[ау])[а-я]*\s+([а-яёіѣ]{3,12})/i);
          try {
            if (_mDad189 && window.FATHER_PAT12[_mDad189[1]]) {
              var _pe189b = window.FATHER_PAT12[_mDad189[1]];
              var _pat189b = _pe189b[0];
              var _nm189b = String(window.ZAHAR_USER_NAME || '').trim();
              var _capFull189b = (_nm189b ? _nm189b.charAt(0).toUpperCase() + _nm189b.slice(1) + ' ' : '') + _pat189b;
              window.ZAHAR_USER_NAME = _capFull189b;
              try { if (window.ZAHAR_PROFILE && typeof window.ZAHAR_PROFILE.notePerson === 'function') window.ZAHAR_PROFILE.notePerson(_nm189b || '', _pat189b, null, null, null); } catch (eNp189b) {}
              return femizeOut(fillN11(_capFull189b + ' — такъ и запомню, {N}: батюшку вашего величать по депеше въ тетрадь вписалъ. Вежливѣе и не скажешь.'));
            }
          } catch (eFp189b) {}
          window.__z128patT = Date.now();
          return femizeOut(fill(__zDeck156(PARENT_ASK189)));
        }
        /* эт.12в №189д: голая цифра возраста — тетрадка прежде нити */
        if (/^\s*\d{1,3}\s*$/.test(String(_shM || '').trim()) && window.__zaharAgeAsked) {
          var _age189n = parseInt(String(_shM || '').trim(), 10);
          if (_age189n >= 5 && _age189n <= 99) {
            window.ZAHAR_USER_AGE = _age189n;
            try { if (window.ZAHAR_PROFILE && typeof window.ZAHAR_PROFILE.notePerson === 'function') window.ZAHAR_PROFILE.notePerson('', '', _age189n, '', ''); } catch (eA189n) {}
            var _yw189 = (_age189n % 10 === 1 && _age189n % 100 !== 11) ? 'годъ' : ((_age189n % 10 >= 2 && _age189n % 10 <= 4 && (_age189n % 100 < 10 || _age189n % 100 >= 20)) ? 'года' : 'годовъ');
            return femizeOut(fillN11('Въ тетрадку записалъ: вамъ ' + _age189n + ' ' + _yw189 + ', {N}. Такъ и значится.'));
          }
        }
        /* №141: отказъ пользователя — всякій видъ */
        if (/(не\s+могу|не\s+выйдет|не\s+полу(чается|чится)|занят|не\s+(пойдем|пойдемъ|пошли|сходим|идем|идемъ)|передумал|передумала|откажусь)/.test(_shM)) {
          lastTopic59 = null; awaitingJob = false;
          return femizeOut(fill(pick(REGRET55)));
        }
        /* №142б: названый будній день — на службѣ; свободенъ только въ воскресенье */
        if (/понедель|вторник|сред[уыа]|четверг|пятниц|суббот/.test(_shM)) {
          lastTopic59 = null; awaitingJob = false;
          return femizeOut(fill('На службѣ, {N}, до воскресенья — Иркутская депеша не отпуститъ. Въ воскресенье и пойдемте — снасть наведите съ вечера.'));
        }
               
        
        /* №146: «когда пойдем» — три варианта; живецъ — только живцовымъ рыбамъ */
        var _when59 = [
          'Въ воскресенье, {N}, и сговорено: на Обь къ рассвету, снасть наведите съ вечера. Наживку ежели нетъ — на рынкѣ прикупите, а мальчишки возле трактира за пару копеекъ продадутъ и червяка, и опарыша.',
          'Въ воскресенье и пойдемте, {N}: удочка да уха въ котелкѣ. Наживку запасите наканунѣ — мальчишки съ опарышемъ и жмыхомъ возле трактира вечно торчатъ.'
        ];
        try {
          if (/щук|нал[иі]м|судак|нельм/.test(String(window.__zaharFishEarly || '')) &&
              ((window.__zaharTurn59e || 0) - (window.__zaharFishEarlyTime || 0)) <= 1)
            _when59.push('Запишу, {N}: воскресенье — выходной мой. Снасть наведите съ вечера; живца наканунѣ запасите — ершика или пескаря: рыбный рядъ на базарѣ да мальчишки возле трактира всегда выручатъ.');
        } catch (eW146) {}
        return femizeOut(fill(pick(_when59)));

      }
            if (/рыб/.test(_shM) && !/(что такое|кто такой|что за рыба|что за)/.test(_shM) && !/(пошли|сходим|пойд[её]ш)/.test(_shM)) {

        lastTopic59 = 'fish'; lastTopicTick59 = (window.__zaharTurn59e || 0); try { window.__zaharInvite59 = { t: 'fish', tick: (window.__zaharTurn59e || 0) }; } catch (eInvF59) {} lastFish59 = 'налим';
        return femizeOut(fill('О рыбахъ, {N}, по ноябрю такъ: налимъ — самая пора, ночами на живца; щука на жерлицы; окунь да ершъ у дна съ мормышкой; судакъ у омутовъ на закидку. Карась въ иле — до весны.'));
      }
    }
    /* нить охоты */
    if (lastTopic59 === 'hunt' && _shShort && !/перечен|ноябрьск/.test(_shM)) {
      if (/(не\s+могу|не\s+выйдет|занят)/.test(_shM)) { lastTopic59 = null; return femizeOut(fill('Какъ изволите, {N} — промыселъ не убѣжитъ.')); }
      lastTopic59 = null;
      var _shA0 = zaharHuntAnimal59(_shM);
      if (_shA0 && HUNT_POOLS59[_shA0]) return femizeOut(fill(pick(['Ружья покаместъ нѣтъ, {N} — коплю на берданку, посему безъ меня. ','Слово о звѣрѣ скажу, {N}, да ружья покаместъ нѣтъ — коплю. ']) + fill(pick(HUNT_POOLS59[_shA0]))));
      /* №59.9ц: рыбье намеренье охоту не глотаетъ */
      if (/(?:(?:^|[^а-я])(рыбалк|удочк|клю|клѣв|клев|рыб|на Обь)|расклевывает|поклевку|поклевки|обрыбимся|расклевывают|поклевк|поклевка)/.test(_shM)) { lastTopic59 = 'fish'; lastTopicTick59 = (window.__zaharTurn59e || 0); try { window.__zaharInvite59 = { t: 'fish', tick: (window.__zaharTurn59e || 0) }; } catch (eInvF59) {} awaitingJob = false; }
      else return femizeOut(fill('Ружья покаместъ нѣтъ, {N} — коплю на берданку съ жалованія. Выходите безъ меня: по свежему снѣгу тропу держите, а ружье наведите съ вечера — смазка на морозе дубеетъ.'));
    }
    /* сводка о рыбахъ */
        if (/как[иеы]+х?\s+рыб|рыб[ыи]\s+ловят|ловятся\s+ли|какая\s+рыба|с\s+рыб|со\s+рыб|про\s+рыб/.test(_shM) &&
        !/(?:(?:^|[^а-я])(что такое|кто такой|водятся|знаешь|знает|есть в оби|в оби есть))/.test(_shM)) {
      lastTopic59 = 'fish'; lastTopicTick59 = (window.__zaharTurn59e || 0); try { window.__zaharInvite59 = { t: 'fish', tick: (window.__zaharTurn59e || 0) }; } catch (eInvF59) {}       window.__zaharLastTheme59 = 'fish'; window.__zaharThemeTick59 = (window.__zaharTurn59e || 0);

      /* №133: живая сводка №74 прежде статики (№132: въ zaharBiteReply — тот же чинъ) */
      var _k74n = null; try { _k74n = zaharKlevReply(_shM); } catch (eK74n) { _k74n = null; }
      if (_k74n && typeof _k74n.then === 'function') return _k74n.then(function (vK74n) { if (vK74n) {
        lastFish59 = 'налим'; window.zaharStamp121('klev'); return femizeOut(fill(vK74n)); }
        return null; }); /* №174: обещаніе не въ строку */
      if (_k74n) { lastFish59 = 'налим'; window.zaharStamp121('klev'); return femizeOut(fill(_k74n)); }
      lastFish59 = 'налим';
      window.zaharStamp121('klev'); return femizeOut(fill('Ноябрь по чину, {N}: налимъ — самая пора, ночами на живца беретъ; щука по перволедью на жерлицы; окунь да ершъ у дна — мормышка съ червемъ; судакъ у омутовъ на закидку. Карась въ иле зимовать собрался — до весны.'));
    }

        
        /* №148: согласіе послѣ «желаете?» — записка вторая по флагу, рыбья нить не глотаетъ */
    try {
      var _o148 = window.__zaharOffer148;
      if (_o148 && _o148.d && ((window.__zaharTurn59e || 0) - (_o148.tick || -999)) <= 1 &&
          /^(а\s+)?(да|давай|давайте|ну давай|хорошо|ладно|ок|окей|валяй|подробнее|желаю|конечно|ава|ага|добро|добренько)\s*[\?\!.]*$/i
.test(String(_shQ || '').trim())) {
        window.__zaharOffer148 = null;
        return femizeOut(fill(_o148.d));
      }
    } catch (e148) {}
    /* №161: голое «когда» при живой рыбьей нити — срокъ, не ночь */
        if (((lastTopic59 === 'fish' && ((window.__zaharTurn59e || 0) - (lastTopicTick59 || -99)) <= 2) ||
        (window.__zaharInvite59 && window.__zaharInvite59.t === 'fish' &&
         ((window.__zaharTurn59e || 0) - (window.__zaharInvite59.tick || -99)) <= 2)) &&
        /^а?\s*когда\s*[?!.,]*$/.test(String(_shN || '').trim())) {

      lastTopicTick59 = (window.__zaharTurn59e || 0);
      return femizeOut(fill(pick([
        'Въ воскресенье, {N}, и сговорено: на Обь къ рассвету, снасть наведите съ вечера.',
        'Въ воскресенье къ зорѣ, {N}: я наживку припасу — вы живца наканунѣ.'
      ])));
    }
    /* №162: короткое согласіе — подтвержденье плана, а не праздная бесѣда */
    if (/^(а\s+)?(добро|добренько)\s*[!.]?$/i.test(String(_shQ || '').trim())) {
      awaitingJob = false;
      if (lastTopic59 === 'fish' && ((window.__zaharTurn59e || 0) - (lastTopicTick59 || -99)) <= 3
        && window.__zaharInvite59 && window.__zaharInvite59.t === 'fish' && ((window.__zaharTurn59e || 0) - (window.__zaharInvite59.tick || -999)) <= 2) {
        lastTopicTick59 = (window.__zaharTurn59e || 0);
        try { window.__zaharInvite59 = { t: 'fish', tick: (window.__zaharTurn59e || 0) }; } catch (eInv162x) {}
        var _f162 = String(lastFish59 || 'налим');
        if (/карас|сазан|стерля|осетр|(?:(?:^|[^а-я])лещ)/.test(_f162)) _f162 = 'налим';
                var _a162 = (typeof z74accOf === 'function') ? z74accOf(_f162) : 'на налима'; if (_a162 === 'на плотва') _a162 = 'на плотву';
        return femizeOut(fill(pick(['Такъ и запишу' + ', {N}: идемте ','Записано' + ', {N}: идемте ','Сговорено' + ', {N}: идемте ']) + _a162 + '. ' + (/нал[иё]м|щук/.test(String(lastFish59||'налим')) ? 'Живца наканунѣ запасите — ершика или пескаря.' : 'Снасть да мормышки съ червемъ наканунѣ не забудьте.')));
      }
      if (lastTopic59 === 'advice' && ((window.__zaharTurn59e || 0) - (lastTopicTick59 || -99)) <= 3) { lastTopicTick59 = (window.__zaharTurn59e || 0); return femizeOut(fill(pick(['Слава Богу, договорились, {N}. Ежели въ Морозовскую лавку соберетесь — прихватите меня: поглядѣть хоть.','Добро, {N}. Ружье — дѣло наживное, а слово первое: замокъ сухой да дробь по звѣрю.']))); }
      if (lastTopic59 === 'hunt' && ((window.__zaharTurn59e || 0) - (lastTopicTick59 || -99)) <= 3) {
        return femizeOut(fill('Какъ сговорено, {N}: по свежему снѣгу — на зайца, дробь вторая. Не шумѣть на тропахъ.'));
      }
      return femizeOut(fill('Добро, добро, {N} — а дѣло-то какое? По рыбѣ, погодѣ или про трактиръ?'));
    }
        /* №190: «давай въ воскресенье» — согласіе со сговоромъ при рыбьей нитѣ: запись поездки */
    if (lastTopic59 === 'fish' && ((window.__zaharTurn59e || 0) - (lastTopicTick59 || -99)) <= 3 &&
        /(?:^|[^а-я])давай\s+в\s+воскресен/.test(String(_shM || '')) && !/(?:^|[^а-я])не\s+(?:собираюсь|пойду|поеду|хочу|буду|иду)/i.test(String(_shM || ''))) { /* №153: ограда отрицанія */
      lastTopicTick59 = (window.__zaharTurn59e || 0);
      try { if (window.ZAHAR87 && window.ZAHAR87.saveTrip) window.ZAHAR87.saveTrip('воскресенье'); } catch (eTrp190) {}
      return femizeOut(fill(pick([
        'Сговорились, {N}: на воскресенье — на Обь къ рассвету, снасть наведите съ вечера. Жду!',
        'Записано, {N}: воскресенье — нашъ день. Къ зорѣ на Оби, живца наканунѣ припасите.',
        'Согласіе принято, {N}: въ воскресенье, какъ солнце встанетъ, стою у омута съ котелкомъ.'
      ])));
    }
/* №163: «значит завтра идем на налима» — планъ подтверждается, не словечко */
    if (lastTopic59 === 'fish' && ((window.__zaharTurn59e || 0) - (lastTopicTick59 || -99)) <= 3 &&
        /(ид[её]м|ид[её]мте|пойд[её]м|пойд[её]ш)/.test(String(_shM || '')) &&
        /^(а\s+)?(значит|ну|итак|так)/.test(String(_shM || '').trim())) {
      lastTopicTick59 = (window.__zaharTurn59e || 0);
      return femizeOut(fill(pick(['Такъ и запишу' + ', {N}: идемте ','Записано' + ', {N}: идемте ','Сговорено' + ', {N}: идемте ']) + (typeof z74accOf === 'function' ? z74accOf(String(lastFish59 || 'налим')) : 'на налима') + '. ' + (/нал[иё]м|щук/.test(String(lastFish59||'налим')) ? 'Живца наканунѣ запасите — ершика или пескаря.' : 'Снасть да мормышки съ червемъ наканунѣ не забудьте.')));
    }


    /* №152: «на кого пойдем?» — лучшая рыба по сводкѣ */
        if (/(на\s+кого\s+(?:пойд[её]м|рыбач|будем|лови)|какую\s+рыбу\s+(?:пойд|лови|брать(?!я|ев|ям|ями|ях|ишк)|будем)|что\s+(?:лучше\s+)?(?:клю[её]т|ловить|брать))/.test(n)) {
      try {
        var _k152 = (window.ZAHAR_K74 && window.ZAHAR_K74.data && window.ZAHAR_K74.data.days) ? window.ZAHAR_K74.data : null;


        if (_k152 && _k152.days && _k152.days.length) {
          var _di152 = 0;
          if (/(?:(?:^|[^а-я])завтра)|воскресен|суббот/i.test(n)) _di152 = (_k152.days.length > 1) ? 1 : 0;
          if (_di152 === 0 && _k152.days.length > 1 && new Date().getHours() >= 13) _di152 = 1;
          var _day152 = _k152.days[_di152];
          if (_day152 && _day152.top && _day152.top.length) {
            var _e152 = _day152.top[0];
            var _n152 = _e152.n || _e152.name || '';
            window.__zaharSuggested59 = _n152; window.__zaharSuggestedTick59 = (window.__zaharTurn59e || 0);
            var _w152 = (typeof _e152.s === 'number') ? z74kshort(Math.round(_e152.s / 10)) : 'добрый';
            var _acc152 = z74accOf(_n152);
            var _when152 = (_di152 === 0) ? 'нынчѣ' : 'въ ' + (Z74_ACC_DOW[_day152.dow] || _day152.dow);
            awaitingJob = false; lastTopic59 = 'fish'; lastTopicTick59 = (window.__zaharTurn59e || 0); try { window.__zaharInvite59 = { t: 'fish', tick: (window.__zaharTurn59e || 0) }; } catch (eInvF59) {}
            return femizeOut(fill('Лучше всего ' + _when152 + ' беретъ ' + _n152 + ' — клѣвъ ' + _w152 + '. Снасть ' + _acc152 + ' наведите, {N}; я съ смѣны нагоню — уха въ котелкѣ будетъ по первому разряду.'));
          }
        }
      } catch (e152) {}
    }
    




            /* намеренье на рыбалку */
    /* №160: «не пойдем» — отказъ, а не планъ */
    if (/не\s+(пойдем|пойдемъ|пойду|пойд[её]м|пойд[её]ш)|передумал|передумала|отмен/.test(n) && /(рыбалк|рыб|обь)/.test(n)) {
      awaitingJob = false; lastTopic59 = null;
      return femizeOut(fill(pick(REGRET55)));
    }

    /* №98 2.1: отрицаніе дѣйствія о рыбалкѣ — не въ рыбій планъ */
    if (/(?:^|[^а-яёіѣ])(?:я|мы)\s+(?:на\s+рыбалку\s+|за\s+рыбой\s+)?не\s+(?:ходил[аи]?|ездил[аи]?|выбирал[аи]?с[ья]|ловил[аи]?|собирал[аи]?с[ья])/i.test(String(q || ''))) {
      awaitingJob = false;
      return femizeOut(fill('Понялъ, {N}, не ходили — ну ничего, еще выберетесь на Обь, какъ время выйдетъ!'));
    }
    /* №59.9д: опечатки «пойбеш/пойдеш» — тоже рыбье намеренье (безъ именованной рыбы) */
    if (/(пойбеш|пойдеш|пойб)/.test(_shM) && /(рыбалк|рыб|обь)/.test(_shM) &&
        !(_fishNow59 && _fishNow59.k && _fishNow59.k.length)) {
      lastTopic59 = 'fish'; lastTopicTick59 = (window.__zaharTurn59e || 0); try { window.__zaharInvite59 = { t: 'fish', tick: (window.__zaharTurn59e || 0) }; } catch (eInvF59) {} awaitingJob = false;
      return femizeOut(fill(pick(FISH_PLAN)));
    }
    /* №124: рыба — только явная въ депешѣ (безъ памяти): «пошли на охоту» къ судаку не вяжется */
    var _fishStrict124 = null; try { _fishStrict124 = zaharFishOf(_shM, true); } catch (eFS124) { _fishStrict124 = null; }
    if ((_fishStrict124 && _fishStrict124.k && _fishStrict124.k.length) &&
        /(?:(?:^|[^а-я])(пойду|собираюсь|хочу|пойдем|пойдемъ|пойдешь|пошли|иду|направляюсь))/.test(_shM) &&
        !/(?:(?:^|[^а-я])ты|перекаты)|тебя|тебе/.test(_shM) &&
        !/(что такое|кто такой|расскажи|разскажи|расскажы|рассажы|раскажи)/.test(_shM)) {
      /* №109: приглашенье съ именованной рыбой — клѣв-оцѣнка прямо здѣсь (№111) */
      var _invFish59 = FISH_K2W59[_fishNow59.k[0]] || lastFish59;
      console.info('[№109] приглашенье съ рыбой:', _invFish59);
      lastTopic59 = 'fish'; lastTopicTick59 = (window.__zaharTurn59e || 0); try { window.__zaharInvite59 = { t: 'fish', tick: (window.__zaharTurn59e || 0) }; } catch (eInvF59) {}
      lastFish59 = _invFish59; awaitingJob = false;
       /* №127: совместное («пойдемъ/пошли/сходим») — Захаръ товарищъ: согласіе или
         отговорка съ лучшей рыбой; одиночное («пойду/собираюсь») — совѣтъ въ путь, какъ было */
      var _sugg59 = window.__zaharSuggested59 &&
        window.__zaharSuggested59 === _invFish59 &&
        ((window.__zaharTurn59e || 0) - (window.__zaharSuggestedTick59 || -99)) <= 3;

      var _joint59 = /(пойдем|пойдемъ|пошли|сходим|вместе|давай)/.test(_shM);
      var _invB = null; try { _invB = zaharBiteReply('клев ' + _invFish59); } catch (eInv59) { _invB = null; }
      if (_invB && typeof _invB.then === 'function') { try { if (window.zaharKlevDataGrab103) window.zaharKlevDataGrab103(); } catch (eInvP59) {} try { _invB.catch(function () {}); } catch (eInvP59b) {} _invB = null; } /* №174: полка не свежая — статика сговора, полка подтянется къ следующему ходу */
      var _bestF59 = null;
      try {
        var _k59 = (window.ZAHAR_K74 && window.ZAHAR_K74.data && window.ZAHAR_K74.data.days && window.ZAHAR_K74.data.days[0]) || null;
        if (_k59 && _k59.top && _k59.top.length) _bestF59 = (_k59.top[0].n || _k59.top[0].name || null);
      } catch (eK59) { _bestF59 = null; }
      var _acc59 = { 'карась':'карася','налим':'налима','судак':'судака','щука':'щуку','окунь':'окуня','ерш':'ерша','лещ':'леща','сорога':'сорогу','сазан':'сазана','язь':'язя','елец':'ельца','пескарь':'пескаря','пелядь':'пелядь','нельма':'нельму','муксун':'мукуна','сырок':'сырка','ленок':'ленка','хариус':'хариуса','таймень':'тайменя','стерлядь':'стерлядь','осетр':'осетра','плотва':'плотву','чебак':'чебака' };       /* №145: фирменные добивки по сезонамъ + снасть по уговоренной рыбѣ */
      var KICK59 = {
        autumn: ['До встречи на Оби, {N}: осенняя рыба жадна къ зимѣ — ловите, покуда лѣдъ не сталъ.','Я съ смѣны нагоню: костеръ разложу — уха въ котелкѣ сама сварится.','Пойдемте на зорькѣ: туманъ надъ Обью до солнца стоитъ — рыба тогда и беретъ.','Дождик не бойтесь, {N}: по ситному дождичку рыба смѣлѣе беретъ — Обь накрыта, не пугается.','До встречи на берегу, {N}: возьмите одежду теплей — у воды нынчѣ хлябь да сырость.','Я наживку припасу, вы снасть наведите — и Обь наша, {N}.'],
        winter: ['До встречи на льду, {N}: пешню возьму, лунку прорублю — рыба сама отыскается.','Морозъ въ трубу — налимъ об томъ и радъ: до встречи на ямѣ.','Валенки да рукавицы, {N}: на Оби въ стужу главное — тепло, а поклевки будутъ.','Термосъ съ кипяткомъ не забудьте: сидѣть надъ лункой — дѣло терпѣнья.','Огоньку да щепы захвачу: надъ лункой и согрѣемся, и чайку разопьемъ.','До встречи, {N}: по снѣгу къ затонамъ я на лыжахъ нагоню.'],
        spring: ['По ледоходу отъ берега держитесь, {N}: рѣка весной шутить не любитъ.','Вѣсенняя рыба жадна: зимою голодала — на всякую насадку беретъ, {N}.','До встречи на Оби, {N}: вода резва — снасть покрепче.','Я червей у навозной кучи накопаю — къ утру банка полная.','По мутной вѣснѣ рыба у берега держится — тамъ и ставьте, {N}.','До встречи, {N}: первая вѣсенняя уха — лакомка изъ лакомокъ.'],
        summer: ['Лѣтнюю рыбу рано вставать: клѣвъ до восхода, потомъ дремлетъ.','До встречи на берегѣ, {N}: я наживку съ вечера накопаю, вы снасть наведите.','Въ зной рыба въ тѣнь уходитъ: у корягъ да подъ нависшими ветвями и ловите.','Комаръ тамъ жадный, {N}: накомарникъ возьмите — а то больше съ нимъ наговоритесь, чемъ со мной.','Крынку квасу возьмите, {N}: въ жару на Оби и рыба, и рыбакъ пьютъ.','До встречи на Оби, {N}: лѣтняя уха съ зеленью — и царю не надоѣло бы.']
      };
      function kickSeason59() {
        var m = new Date().getMonth();
        return (m <= 1 || m === 11) ? 'winter' : (m <= 4) ? 'spring' : (m <= 7) ? 'summer' : 'autumn';
      }
      var GEAR59 = {
        'щука': 'Жерлицы съ живцомъ приготовьте — щука снасть не щадитъ.',
                'налим': 'Живца наканунѣ запасите — на рынкѣ или у мальчишекъ возле тракътира.',
        'судак': 'Закидку у омутовъ на пескаря: судакъ бережливый, а беретъ верно.',
        'сорога': 'Мормышку съ червемъ да опарышемъ — и к зорѣ готовы.',
        'плотва': 'Мормышку съ червемъ да опарышемъ — и к зорѣ готовы.',
        'чебак': 'Мормышку съ червемъ да опарышемъ — и к зорѣ готовы.',
        'ерш': 'Мормышку съ червемъ да опарышемъ — и к зорѣ готовы.',
        'окунь': 'Мормышку съ червемъ да опарышемъ — и к зорѣ готовы.'
      };

            if (_joint59) {
                /* №147: имя вычищаемъ и изъ {N}, и изъ ужѣ заполненной сводки */
        var _invClean59 = String(_invB || '')
          .replace(/,\s*\{N\}/g, '')
          .replace(/,\s*[А-ЯЁѢ][а-яёѣъ]+(?=\s*[;:])/g, '');

        if (_invB && /(?:(?:^|[^а-я])(иле|залегъ|залег|не предвидится|зимовать|вяло|беретъ неохотно|бѣрезжно|беретъ вяло|въ ям))/.test(_invB)) {
          var _alt59 = (_bestF59 && _bestF59 !== _invFish59) ? _bestF59 : 'налим';
          var _altKey59 = String(_alt59).replace(/[ъь]/g, '');
          var _alt59a = _acc59[_altKey59] || _acc59[_alt59] || _alt59;
          var _genW59 = /щук|сорог|стерл|пеляд|нельм/.test(_altKey59) ? 'нее' : 'него';
          return femizeOut(fill(_invClean59 + ' Нынчѣ ту рыбу не гони, {N}. Лучше на ' + _alt59a + ' — вотъ на ' + _genW59 + ' и пойдемте: снасть наведите съ вечера, я за вами къ рассвету, встрѣтимся на берегѣ.'));
        }
        if (_invB) {
          var _gear59t = GEAR59[String(_invFish59)] || '';
                             var _lead59 = _sugg59 ? ('Извольте, {N}! На ' + (_acc59[_invFish59] || _invFish59) + ' и гони — я самъ об томъ и говорилъ. ') : '';
                    return femizeOut(fill(_lead59 + _invClean59 + ' Пойдемте вместе. ' + (_gear59t ? _gear59t + ' ' : '') + pick(KICK59[kickSeason59()])));
        }

        /* клѣв-прогноза нѣтъ — отпускаемъ глубже, какъ прежде */
      }
      if (_invB) {
        var _invClean59b = String(_invB).replace(/, \{N\}/g, '');
        if (/(?:(?:^|[^а-я])(иле|залегъ|залег|не предвидится|зимовать|вяло|беретъ неохотно|бѣрезжно|беретъ вяло|въ ям))/.test(_invB))
          return femizeOut(fill(_invClean59b + ' Нынчѣ ту рыбу не гони, {N} — ищите живую: налимъ ночами на живца, щука на жерлицы, окунь да ершъ у дна.'));
        return femizeOut(fill(_invClean59b + ' Извольте, {N} — снасть наготовѣ.'));
      }

      /* клѣв-прогноза нѣтъ — отпускаемъ глубже, какъ прежде */

            } else if (/(?:(?:^|[^а-я])(пойду|собираюсь|хочу|пойдем|пойдемъ|пойдешь|пошли|иду|направляюсь))/.test(_shM) && /(рыбалк|рыбу\s+лов|удочк|рыбач|рыбк)/.test(_shM) && !/(?:(?:^|[^а-я])ты|перекаты)|тебя|тебе/.test(_shM) && !/(что такое|кто такой|расскажи|разскажи|расскажы|рассажы|раскажи)/.test(_shM) && !/щук|окун|нал[иі]м|судак|карас|(?:(?:^|[^а-я])коро[сз])|какас|сазан|(?:(?:^|[^а-я])лещ)|(?:(?:^|[^а-я])леш)|сорог|плотв|чебак|(?:(?:^|[^а-я])елец)|язь|(?:(?:^|[^а-я])ерш)|пескар/.test(_shM)) {

      /* №123: «на нее рыбачить» — анафора свежей рыбы ведетъ къ клев-оцѣнкѣ №109 */
      var _ana123 = /(?:(?:^|[^а-я])нее)|(?:(?:^|[^а-я])ней)|нея/.test(_shM) && window.__zaharFishEarly && ((window.__zaharTurn59e || 0) - (window.__zaharFishEarlyTime || 0)) <= 1;
      if (_ana123) {
        lastTopic59 = 'fish'; lastTopicTick59 = (window.__zaharTurn59e || 0); try { window.__zaharInvite59 = { t: 'fish', tick: (window.__zaharTurn59e || 0) }; } catch (eInvF59) {} awaitingJob = false;
        var _invB123 = null; try { _invB123 = zaharBiteReply('клев ' + window.__zaharFishEarly); } catch (eInv123) { _invB123 = null; }
        var _invC123 = String(_invB123 || '')
          .replace(/,\s*\{N\}/g, '')
          .replace(/,\s*[А-ЯЁѢ][а-яёѣъ]+(?=\s*[;:])/g, '');

                if (_invB123 && typeof _invB123.then === 'function') return _invB123.then(function (vInvB123) { if (vInvB123) {
        var _invC123p = String(vInvB123 || '').replace(/,\s*\{N\}/g, '').replace(/,\s*[А-ЯЁѢ][а-яёѣъ]+(?=\s*[;:])/g, '');
        if (/(?:(?:^|[^а-я])(иле|залегъ|залег|не предвидится|зимовать|вяло|беретъ неохотно|бѣрезжно|беретъ вяло|въ ям))/.test(vInvB123))
            return femizeOut(fill(_invC123p + ' Нынчѣ ту рыбу не гони, {N} — ищите живую: налимъ ночами на живца, щука на жерлицы, окунь да ершъ у дна.'));
          return femizeOut(fill(_invC123p + ' Извольте, {N} — снасть наготовѣ.'));
        }
        return null; }); /* №174: обещаніе не въ строку */
      if (_invB123) {
          if (/(?:(?:^|[^а-я])(иле|залегъ|залег|не предвидится|зимовать|вяло|беретъ неохотно|бѣрезжно|беретъ вяло|въ ям))/.test(_invB123))
            return femizeOut(fill(_invC123 + ' Нынчѣ ту рыбу не гони, {N} — ищите живую: налимъ ночами на живца, щука на жерлицы, окунь да ершъ у дна.'));
          return femizeOut(fill(_invC123 + ' Извольте, {N} — снасть наготовѣ.'));
        }
      }
      lastTopic59 = 'fish'; lastTopicTick59 = (window.__zaharTurn59e || 0); try { window.__zaharInvite59 = { t: 'fish', tick: (window.__zaharTurn59e || 0) }; } catch (eInvF59) {} awaitingJob = false;
      return femizeOut(fill(pick(FISH_PLAN)));
    }


    /* клѣвъ по рыбѣ — прежде кастома (нельму какъ ловить не глотается парами) */
    var _shAnimalNow = null; try { _shAnimalNow = zaharHuntAnimal59(_shM); } catch (eShA0) { _shAnimalNow = null; }
    if (((/(?:(?:^|[^а-я])(клевк|брать(?!я|ев|ям|ями|ях|ишк)|жируе|клюну|улов|пойма|снаст|наживк|приман|лучше на|хочу на|пойду на|иду на|как ловить|кль|кл[её]т|кл[её]в|клев|клб)|расклевывает|поклевку|поклевки|расклевывают|поклевк|поклевка)/.test(_shM) && !/патрон/.test(_shM) && !/примет|примѣт/.test(_shM) && !_shAnimalNow) ||
        (_shW.length <= 3 && /(?:(?:^|[^а-я])(клю|кль|кл[её]т|клѣв|клев|клб|рыб|улов|жируе|покл)|расклевывает|обрыбимся|расклевывают)/.test(_shM) &&
 !/патрон/.test(_shM) && !/примет|примѣт/.test(_shM) && !_shAnimalNow) ||
        (_shW.length <= 3 && /(?:(?:^|[^а-я])(клю|кль|кл[её]т|клѣв|клев|рыб|улов|жируе|покл)|расклевывает|обрыбимся|расклевывают)/.test(_shM) &&
         !/(что|как|гдѣ|где|когда|привет|пока|проверк|погод|пагод|добр|утро|вечер|ноч|здравств|свидан|спасибо|прощай|проверка|про([^а-я]|$)|растолк|разскаж|расскаж)/.test(_shM)))) {
      /* №108: анафора клева — рыбы въ депешѣ нѣтъ, подсовываемъ свежую память (звѣрь старѣ — не тянемъ) */
      var _biteQ = _shQ || n;
            try {
        var _beastNow = window.__zaharLastAnimal59 &&
          ((window.__zaharTurn59e || 0) - (window.__zaharLastAnimalTick59 || -999)) <= 1;
        
                        
            /* №139: всякій общий вопросъ о клеве — свежую память не подсовываемъ */
var _genKlev113 = /как(?:ой|ая|ое|их|ие)[а-яё]*\s+(?:кл[её]|рыб)|что\s+клю[её]т|сейчас\s+клю|как(?:ой|ая)\s+кл/.test(String(_shM || '').trim());


      if (!_beastNow && !_genKlev113 && window.__zaharFishEarly &&
          ((window.__zaharTurn59e || 0) - (window.__zaharFishEarlyTime || 0)) <= 1)
        _biteQ = String(_biteQ) + ' ' + window.__zaharFishEarly;
      } catch (eBq108) {}

      var _shBite = null; try { _shBite = zaharBiteReply(_biteQ); } catch (eShB) { _shBite = null; }
      if (_shBite && typeof _shBite.then === 'function') return _shBite.then(function (vShBite) { if (vShBite) {
        awaitingJob = false; lastTopic59 = 'fish'; lastTopicTick59 = (window.__zaharTurn59e || 0); try { window.__zaharInvite59 = { t: 'fish', tick: (window.__zaharTurn59e || 0) }; } catch (eInvF59) {}
        try { var _fx59w = zaharFishOf(_shM); if (_fx59w && _fx59w.w) lastFish59 = _fx59w.w; } catch (eFx59) {}
        return femizeOut(fill(vShBite)); }
        return null; }); /* №174: обещаніе не въ строку */
      if (_shBite) { awaitingJob = false; lastTopic59 = 'fish'; lastTopicTick59 = (window.__zaharTurn59e || 0); try { window.__zaharInvite59 = { t: 'fish', tick: (window.__zaharTurn59e || 0) }; } catch (eInvF59) {}
        try { var _fx59w = zaharFishOf(_shM); if (_fx59w && _fx59w.w) lastFish59 = _fx59w.w; } catch (eFx59) {}
        return femizeOut(fill(_shBite)); }
    }

    /* намеренье на охоту со зверем */
    if (!/(?:(?:^|[^а-я])ты|перекаты)|тебя|тебе/.test(_shM) && !/(что такое|кто такой|что значит)/.test(_shM)) {
      var _shA1 = zaharHuntAnimal59(_shM);
      /* №59.9я: анафора зверя — «на него» тянуть последнего зверя, срок три хода */
      if (!_shA1 && /на него|на нѣя|на нее/.test(_shM) && window.__zaharLastAnimal59 &&
          ((window.__zaharTurn59e || 0) - (window.__zaharLastAnimalTick59 || -999)) <= 1)
        _shA1 = window.__zaharLastAnimal59;
      if (_shA1) { window.__zaharLastAnimal59 = _shA1; window.__zaharLastAnimalTick59 = (window.__zaharTurn59e || 0); }
      if (_shA1 && (/(?:(?:^|[^а-я])(охот|промысл|пойду|иду|собираюсь|хочу|пойт|пошли|направляюсь))/.test(_shM) || _shW.length <= 4)) {
        lastTopic59 = 'hunt'; lastTopicTick59 = (window.__zaharTurn59e || 0); awaitingJob = false;
        return femizeOut(fill(pick(HUNT_POOLS59[_shA1])));
      }
    }
    /* №59.9я: «мне посоветуй ружье» — советъ просителю, а не мечта Захара */
    if (/(мне|мо[её]й|мо[её]|у меня).{0,20}(ружь|оруж)|посов[еѣ]т.{0,15}(мне|ружь)/.test(_shM)) { lastTopic59 = 'advice'; lastTopicTick59 = (window.__zaharTurn59e || 0);
      awaitingJob = false;
      return femizeOut(fill(pick(['Смотрѣлъ я ружья у Морозова на Большой Тобольской, {N}: цѣны отъ двенадцати рублей за одностволку. Начните съ простой — сухой да исправный замокъ дороже всякихъ затей. Дробь къ ней — вторымъ да седьмымъ номеромъ.','Ружьѣ, {N}, выбираютъ по промыслу: по болоту да по пернатой дичи — шестнадцатый калибръ, по крупному звѣрю — разговоръ уже нарезной. Для начала советую одностволку — проста, какъ вѣрная лопата.'])));
    }
          
    /* №67: отбор мимо последней реплики (послѣ fill — пулы съ {N}) */
    function pickNorep66(pool) {
      var chosen = fill(pick(pool));
      try {
        var lr = (window.ZAHAR_SESSION && window.ZAHAR_SESSION.lastReply) ? String(window.ZAHAR_SESSION.lastReply).replace(/\s+/g, ' ').trim() : '';
        if (lr) {
          var tries = 0;
          while (String(chosen).replace(/\s+/g, ' ').trim() === lr && tries < pool.length + 2) { chosen = fill(pick(pool)); tries++; }
        }
      } catch (ePN67) {}
      return femizeOut(chosen);
    }
    var PATRON_POOL62 = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.PATRON_POOL62) || [];
    var BUY_PATRON_POOL66 = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.BUY_PATRON_POOL66) || [];
/* №66: покупка патронташа — прежде описанія */
    if (/патронташ/.test(_shM) && /(?:(?:^|[^а-я])(куп|где взять|гдѣ взять|достать|приобрест|суговор|продают|продает|продаютъ|продаетъ))/.test(_shM)) {
      awaitingJob = false;
      return pickNorep66(BUY_PATRON_POOL66);
    }
/* №61: патронташъ — прежде кастома */
    if (/патронташ/.test(_shM)) {
      awaitingJob = false;
      return pickNorep66(PATRON_POOL62);
    }
    var STANC_POOL62 = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.STANC_POOL62) || [];
/* №81: захват станціи ДО стража «станці» — стражъ 62 отвечаетъ про
       Иркутскую улицу, но ничего не записываетъ; теперь сперва запись */
    try { var _r81s = zaharStationStep79(n); if (_r81s) return _r81s; } catch (e81s) {}
    /* №61: станція — прежде кастома */
    if (/(станці|станци)/.test(_shM)) {
      awaitingJob = false;
      return pickNorep66(STANC_POOL62);
    }
    /* №61: ноябрьский перечень — прежде кастома */
    if (/ноябрьск|перечень/.test(_shM)) {
      awaitingJob = false;
      return femizeOut(fill('Перечень мой ноябрьский, {N}, коротокъ: дрова к Рождеству припасти, луку да сала запас, свечей десятокъ, керосину полпуда, а охотничье — дроби да пороху къ перволедью. Съ такимъ спискомъ на рынокъ хожу, какъ на казенную поверку.'));
    }
    /* №59.6: кастомъ-первымъ — раньше яруса «что это», благодарности и HANDLERS */
    /* №60.0а: приглашенье на охоту — согласіе на двоихъ */
    try { var _qi60 = String(q || '').toLowerCase();
      if (/пойд[её]м|пошли/.test(_qi60) && /(?:(?:^|[^а-я])охот)/.test(_qi60) && !/не\s+(пойд|пошл)/.test(_qi60)) {
        awaitingJob = false;
        return femizeOut(fill('Извольте, {N}! Охота — дѣло серьѣзное: ружья покаместъ не нажилъ, коплю съ жалованія. Выходите безъ меня: по свежему снѣгу на зайца — дробь вторая, не шумѣть на тропахъ. А какъ берданку наживу — вместе и схожу.'));
      }
    } catch (eQinv60) {}
    var _cfq = '';
    try { _cfq = customFirst(q, n); } catch (eCF6) { _cfq = ''; }
    if (_cfq) { try { if (/жалован|оклад|серебромъ/.test(_cfq)) window.__zaharSalaryCtx147 = { turn: (window.__zaharTurn59e || 0), ts: Date.now() }; } catch (eSl149) {} /* №149: следъ жалованья — слушателю №147 */ window.zaharStamp121('custom'); return femizeOut(fill(_cfq)); } /* №59.9з: {N} подставляется */
    /* 54: ярус памяти разговора — «что это» и «еще» раньше всехъ */
    var _ta54 = topicAnswer(n);
    if (_ta54) return _ta54;

    /* 59.4: прощаніе старше благодарности — «спасибо и до свиданія» не отвѣчаетъ благодарностью */
    if (/спасиб|благодарствую|мерси/.test(n) && /(до\s*(?:свидан|новых\s+встреч)|досвидан|прощай|всего доброго|до встречи|(?:^\s*пока[!.,?]*\s*$|,\s*пока[!.,?]*\s*$))/.test(n)) {
      lastCounter = true;
      return fill(pick(FAREWELL));
    }
    /* 56: благодарность — до словарей и мозга */
    if (/спасиб|благодарствую|мерси/.test(n)) {
      if (/приглаш|сходим|схожу|пойду|приду|пойдемте|ид[её]м|ид[её]мте|договорились|на рыбалку|давай в воскресень|давай в воскресен/.test(n)) return fill((function () { var _rE7 = pick([
        'Извольте, {A}: въ {Д} съ зорѣ — удочку прихвачу, васъ жду на берегу.',
        'Записано, {A}: въ {Д} на Обь. До того дня — ни шагу на воду, пусть рыба отдыхаетъ.',
        'Согласіе принято, {A}: въ {Д}, какъ солнце встанетъ, стою у омута съ котелкомъ.',
        'Договорились, {A}: въ {Д} къ зорѣ. Червей накопаю съ вечера — банку наберу.',
        'Не за что, {A}! Разъ обещаніе дано — въ {Д} къ зорѣ на Обь: уха въ котелкѣ будетъ по первому разряду.',
        'Обѣщаю, {A}: въ {Д}, какъ солнце встанетъ — мы на берегу. Запишу меломъ на станціи, чтобы не позабыть.',
        'Договорились, {A}: въ {Д}. Наживку припасу я — вы удочку наканунѣ наведите.',
        'Въ {Д}, {A}. Ежели смена задержитъ — весточку пришлю аппаратомъ, не пропадете.',
        'Слово даю, {A}: въ {Д} — встретимся на берегу, уха въ котелкѣ будетъ.']);
        try {
          var _dE7 = new Date();
          var _adE7 = (7 - _dE7.getDay()) % 7; if (_adE7 === 0) _adE7 = 7;
          _dE7.setDate(_dE7.getDate() + _adE7);
          try { var _isoE7 = _dE7.toISOString().slice(0,10); if (window.ZAHAR87 && window.ZAHAR87.saveTrip) window.ZAHAR87.saveTrip(_isoE7); window.ZAHAR_TRIP_DAY = _isoE7; } catch (eSE7) {}
          var _moE7 = ['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
          _rE7 = String(_rE7).replace(/\{Д\}/g, 'воскресенье, ' + _dE7.getDate() + '-е ' + _moE7[_dE7.getMonth()]);
        } catch (eE7) { _rE7 = String(_rE7).replace(/\{Д\}/g, 'воскресенье'); }
        return _rE7; })());
      return fill(pick([
        'Пожалуйста, {A}. Обращайтесь на линію — всегда слушаю.',
        ('Не стоитъ благодарности, {A}. ' + (function(){ try { var h = new Date().getHours(); return (h >= 21 || h < 5) ? 'ночью станція не спитъ — депеши принимаю' : (h < 10 ? 'раннимъ утромъ аппаратъ уже на линіи' : (h < 17 ? 'днемъ телеграфъ работаетъ какъ заведено' : 'вечеромъ станція все еще на линіи')); } catch (eTg60) { return 'телеграфъ работаетъ и ночью'; } })()),
        'Радъ стараться, {A}. Извольте следующую депешу.']));
    }
    /* 56: «больше праздниковъ нет что ли» — по последнему мѣсяцу въ памяти */
    if (/праздник/.test(n) && /больше|что ли|разве|развѣ|(?:(?:^|[^а-я])уж)/.test(n) && window.ZAHAR_SESSION && window.ZAHAR_SESSION.lastHolMonth) {
      var _hm56 = window.ZAHAR_SESSION.lastHolMonth, _parts56 = [], _k56;
      for (_k56 = 0; _k56 < HOL1896.length; _k56++) if (HOL1896[_k56][0] === _hm56) _parts56.push(HOL1896[_k56][1] + '-го — ' + HOL1896[_k56][2]);
      if (_parts56.length) {
        var MNAME56 = { 1: 'январѣ', 2: 'февралѣ', 3: 'мартѣ', 4: 'апрелѣ', 5: 'маѣ', 6: 'іюнѣ', 7: 'іюлѣ', 8: 'августѣ', 9: 'сентябрѣ', 10: 'октябрѣ', 11: 'ноябрѣ', 12: 'декабрѣ' };
        return fill('Въ ' + MNAME56[_hm56] + ', {A}, больше ничего и не пишется: всего значится ' + _parts56.join('; ') + '. О любомъ растолкую — назовите.');
      }
    }

    /* 59.4: праздникъ завтра — «завтра есть праздник» */
    if (/праздник/.test(n) && /(^|[^а-я])завтра/.test(n)) {
      var dd59 = new Date();
      var tm59 = new Date(dd59.getFullYear(), dd59.getMonth(), dd59.getDate() + 1);
      var ht59 = (window.ZAHAR_CHAT_1896 === false) ? null : holBy(tm59.getMonth() + 1, tm59.getDate());
      awaitingJob = false;
      if (ht59) { noteHoliday(ht59); return fill('А завтра, ' + nmOr() + ', — ' + ht59 + '. Спрашивайте, что за праздникъ — растолкую.'); }
      return fill('На завтра, ' + nmOr() + ', въ календарѣ праздника не значится. Спросите о другомъ днѣ — сверю по журналамъ.');
    }

    /* №59.9г: имя и полъ изъ тетрадки — восстановленье перенесено въ началѣ chat() */

    /* 39: cj,thb → собери — фраза латиницей читается как русская раскладка */
    if (!/[а-яё]/.test(n) && /[a-z]{3,}/.test(n)) {
      var _lt = layoutFix(q);
      if (_lt) {
        try { console.log('[zahar_chat] раскладка исправлена: ' + q + ' → ' + _lt); } catch (e) {}
        q = _lt;
        n = norm(q);
        if (!n) return null;
      }
    }

    /* эт.15 №87: подтверждение станции, тетрадь, долгота, вкус и звёзды — прежде introStep, чтобы «да/нет», «что обо мне записано» и «что видно» не гасли в приветствии и lex-ветке */
    try {
      var _pst15c = window.__zaharPendingSt15;
      if (_pst15c) {
        var _qa15c = String(q || '').trim().toLowerCase();
        if (/^(?:да|ага|верно|точно|именно|так точно)[!.]?$/.test(_qa15c)) {
          var _stOk15c = _pst15c.st.charAt(0).toUpperCase() + _pst15c.st.slice(1) + ((/[бвгджзйклмнпрстфхцчшщ]$/i.test(_pst15c.st)) ? 'ъ' : '');
          try { if (window.ZAHAR_PROFILE && typeof window.ZAHAR_PROFILE.notePerson === 'function') window.ZAHAR_PROFILE.notePerson('', '', null, null, _stOk15c); } catch (eOk15c) {}
          try { if (typeof window.zaharSetStation === 'function') window.zaharSetStation(_stOk15c); } catch (eOk15cb) {}
          try { FRAME.station = String(_stOk15c).toLowerCase(); } catch (eOk15cc) {}
          window.__zaharPendingSt15 = null;
          return fill('Принято, {N}: станція ' + _stOk15c + ' — вписалъ въ журналъ. Слушаю депешу!');
        }
        if (/^(?:нет|не так|ошибка|не верно|неверно)[!.]?$/.test(_qa15c)) {
          window.__zaharPendingSt15 = null;
          return fill('Понялъ, {N}, не записываю — слушаю депешу.');
        }
        window.__zaharPendingSt15 = null;
      }
    } catch (ePsC15) {}
    if (/^(?:что\s+обо\s+мн[еѣ]\s+записано|что\s+ты\s+обо\s+мн[еѣ]\s+знаешь|что\s+въ?\s+тетрадк[еѣ]\s+обо\s+мн[еѣ])\s*[?!]?$/.test(String(q || '').toLowerCase()) && window.ZAHAR_PROFILE && typeof window.ZAHAR_PROFILE.renderNotebook === 'function') { window.zaharStamp121('profile'); return femizeOut(fill(window.ZAHAR_PROFILE.renderNotebook(false))); }
    /* №97: откликъ на честное «я на рыбалку не ходилъ» — по свежей рыбьей нити */
    try {
      var _fa97 = window.__zaharFishAsked97;
      if (_fa97 && (Date.now() - _fa97) < 600000 &&
          /(?:^|[^а-яёіѣ])не\s+(?:ходил|ходите|хожу|бывал|сходил)/i.test(String(q || '')) &&
          /рыбалк|удоч|кл[еѣ]в|оби|рыб/i.test(String(q || ''))) {
        try { window.__zaharFishAsked97 = 0; } catch (eFi97b) {}
        return femizeOut(fill('Понялъ, {N}, не ходили — ну ничего, еще выберетесь на Обь, какъ время выйдетъ!'));
      }
    } catch (eFa97) {}
    try { if (window.ZAHAR_PROFILE && typeof window.ZAHAR_PROFILE.tasteReply15 === 'function') { var _tsP15 = window.ZAHAR_PROFILE.tasteReply15(q); if (_tsP15) return femizeOut(fill(_tsP15)); } } catch (eTs15c) {}
    if (/долгот|сколько свету|сколько длится день/.test(String(q || '').toLowerCase()) && typeof sunTimes72 === 'function') {
      try {
        var _qL15 = String(q || '').toLowerCase();
        var _off15 = 0, _dName15 = null;
        var _dm15 = _qL15.match(/черезъ?\s+(\d{1,2})\s+(?:дн[а-яё]*|сут)/);
        if (/послезавтра/.test(_qL15)) _off15 = 2;
        else if (/(?:^|[^а-я])завтра/.test(_qL15)) _off15 = 1;
        else if (_dm15) _off15 = +_dm15[1];
        else {
          /* №93: дата въ вопросѣ — «28 ДЕКАБРЯ какая долгота дня» */
          var _dmg15 = _qL15.match(/(\d{1,2})\s*(?:-?\s*)?(ноябр|декабр|январ|феврал|март|апрел|ма[йя]|июн|июл|август|сентябр|октябр)[а-яё]*/i);
          if (_dmg15) {
            var _MM15 = { 'январ': 1, 'феврал': 2, 'март': 3, 'апрел': 4, 'ма': 5, 'ма[йя]': 5, 'июн': 6, 'июл': 7, 'август': 8, 'сентябр': 9, 'октябр': 10, 'ноябр': 11, 'декабр': 12 };
            var _mo15 = 0, _mk15;
            for (_mk15 in _MM15) if (_mk15.indexOf('[') < 0 && _dmg15[2].toLowerCase().indexOf(_mk15) === 0) { _mo15 = _MM15[_mk15]; break; }
            var _dd15 = parseInt(_dmg15[1], 10);
            if (_mo15 >= 1 && _dd15 >= 1 && _dd15 <= 31) {
              var _t015 = new Date(), _tgt15 = new Date(_t015.getFullYear(), _mo15 - 1, _dd15);
              var _df15 = Math.round((_tgt15 - _t015) / 864e5);
              if (_df15 < 0) { _tgt15 = new Date(_t015.getFullYear() + 1, _mo15 - 1, _dd15); _df15 = Math.round((_tgt15 - _t015) / 864e5); }
              if (_df15 >= 0 && _df15 <= 366) { _off15 = _df15; _dName15 = _dd15 + '-е ' + (MONTH_GEN72[_mo15 - 1] || ''); }
            }
          }
        }
        try { window.__zaharSunCtx72 = { off: _off15, ts: Date.now(), turn: (window.__zaharTurn59e || 0), mode: 'daylen' }; } catch (eDol15c) {} /* №89: контекстъ долготы дня */
        var _st72e = sunTimes72(_off15);
        var _rM2e = parseInt(_st72e.rise.slice(0, 2), 10) * 60 + parseInt(_st72e.rise.slice(3), 10);
        var _sM2e = parseInt(_st72e.set.slice(0, 2), 10) * 60 + parseInt(_st72e.set.slice(3), 10);
        var _dl2e = Math.max(0, _sM2e - _rM2e), _dH2e = Math.floor(_dl2e / 60), _dM2e = _dl2e % 60;
        var _dOff99e = new Date(Date.now() + _off15 * 864e5);
        var _dTxt99e = _dOff99e.getDate() + '-е ' + (MONTH_GEN72[_dOff99e.getMonth()] || '');
        /* №99: дата всегда — «на завтра, 12-е декабря» */
        var _whn2e = _off15 === 0 ? 'нынчѣ' : (_off15 === 1 ? 'на завтра, ' + _dTxt99e : _off15 === 2 ? 'на послезавтра, ' + _dTxt99e : (_dName15 ? 'на ' + _dName15 : 'черезъ ' + dayWord72(_off15))); /* №93: дата словомъ, склонение по чину */
        /* №98 2.3А: глаголы по времени сутокъ */
        var _vR98e = 'встанетъ', _vS98e = 'зайдетъ';
        try {
          var _cn98e = new Date(), _curM98e = _cn98e.getHours() * 60 + _cn98e.getMinutes();
          if (_off15 === 0) {
            if (_curM98e >= _sM2e) { _vR98e = 'встало'; _vS98e = 'зашло'; }
            else if (_curM98e >= _rM2e) { _vR98e = 'встало'; }
          }
        } catch (e98ve) {}
        window.__zaharTail11 = true;
        return femizeOut(fill('Долгота дня ' + _whn2e + ', {N}, — ' + _dH2e + ' часовъ ' + _dM2e + ' минутъ: солнце ' + _vR98e + ' въ ' + _st72e.rise + ', а ' + _vS98e + ' въ ' + _st72e.set + ' — по счету Барнаульской долготы.'));
      } catch (eDol15) {}
    }
    /* эт.15 №87: звёзды — «что видно» и выборъ изъ тройки до lex-ветки */
    try {
      var _qSt15 = String(q || '').toLowerCase();
      if (window.zaharStarsReply && (/(?:что.{0,6}видно|какие созв|какие зв)/.test(_qSt15) || (window.__zaharStarsSurveyList && /^(?:первое|второе|третье|1|2|3)[!.]?$/.test(_qSt15)))) {
        var _sr15 = window.zaharStarsReply(q);
        if (_sr15) { window.zaharStamp121('stars'); return femizeOut(fill(_sr15)); }
      }
    } catch (eS15) {}

    /* №93: ночное приветствіе — прежде intro */
    try {
      if (/(?:^|[^а-я])(?:доброй ночи|спокойной ночи|споки ночи|всем спать|пора спать|до завтра)/i.test(n) && typeof NIGHT_GREETS !== 'undefined' && NIGHT_GREETS.length) {
        awaitingJob = false;
        return femizeOut(fill(pick(NIGHT_GREETS)));
      }
    } catch (eN93p) {}
    var __intro = introStep(n, q);
    if (__intro) return __intro;

    detectGender(q);
    /* 48: пол по отрицанию и смена имени */
    if (/я\s+не\s+судар/.test(n)) {
      window.ZAHAR_USER_GENDER = 'f';
      return fill('Виноватъ: званіе перепуталъ. Буду звать васъ сударыней — извольте, говорить стану какъ съ дамой.');
    }
    if (/я\s+сударын/.test(n)) {
      window.ZAHAR_USER_GENDER = 'f';
      return fill('Помню, {A}: званіе ваше я записалъ — и держу въ тетрадкѣ. Виноватъ, коль смутилъ.');
    }
    var _nsw48 = n.match(/я\s+не\s+[а-яё]+\s+а\s+([а-яё]+)/);
    if (_nsw48 && window.ZAHAR_USER_NAME && norm(_nsw48[1]) !== norm(window.ZAHAR_USER_NAME)) {
      var _nn48 = cap(_nsw48[1]), _old48 = window.ZAHAR_USER_NAME;
      window.ZAHAR_USER_NAME = _nn48;
      zaharSetGender74(_nn48); /* №75: полъ по списку, а не по окончанію */
      if (typeof window.zaharSetName === 'function') window.zaharSetName(_nn48);
      return fill('Записалъ, ' + _nn48 + ': буду звать васъ ' + _nn48 + ', а прежнее имя (' + _old48 + ') изъ тетрадки выпишу. Какъ слышно у васъ, ' + _nn48 + '?');
    }
    if (/(при чем тут|причем тут|что за кони)/.test(n)) {
      return fill('Виноватъ, {N}: увлекся словаремъ — старинныя слова сами лезутъ. Говорите прямо — что имелось въ виду?');
    }

    /* 19: приоритет живого общения — имя, справка и подхват поверх счетчика */
    var nm0 = tryName(q);
    if (nm0) return nameReply(nm0);
    var _lore = loreReply(n);
    if (_lore) return maybeCounter(_lore);
    /* 43: прощание — прежде подхвата словаря и счетчиков */
    if (/(до\s*(?:свидан|новых\s+встреч)|досвидан|прощай|всего доброго|до встречи|(?:^\s*пока[!.,?]*\s*$|,\s*пока[!.,?]*\s*$))/.test(n)) { lastCounter = true; return fill(pick(FAREWELL)); }
    /* 45: еда в любом обороте — прежде подхвата и счетчиков */
    if (/(любиш|нрав|обожа)[\s\S]{0,24}(рыб|ух|ед[ау]|кушат|есть|трапез)/.test(n) || /(рыб|ух|каш|мяс)[\s\S]{0,24}(люб|нрав)/.test(n) || /(^|[^а-я])что\s+(ты\s+)?(ел|ешь|едите)/.test(n)) {
      lastCounter = true;
      try { window.zaharStamp121('chat'); } catch (eS147f2) {}
      return fill(pick(FOOD));
    }
    /* 48: питание и углеводы — живой ответ, не отписка */
    if (/(углевод|калори|белк[аи] съед|жирн|диет)/.test(n)) {
      awaitingJob = false;
      return fill('Ученые мужи говорятъ, {N}: трудовому человеку — хлеба да каши вдоволь, мясъ да молока, щи да каша съ саломъ. Две трети тарелки — хлебное и кашное, остальное — мясное. Сытъ — и линия держится.');
    }
    /* 55: согласіе на приглашеніе и «радъ бы, да некогда» — прежде подхвата словаря */
    if (/(с\s*радост|рад[а-я]*\s+бы|с удовольствием|хоч[уе][^а-я]{0,6}(на|к|в)\s*(рыбалк|об[ьи]))/.test(n) &&
        !/(?:(?:^|[^а-я])(погод|градус|который час|сколк|проверк)|разнопогоде|непогоде)/.test(n) &&
        !/(^|[^а-я])(не|ни)[а-я]*\s+(хоч|рад|с удовольствием|на рыбалк)/.test(n)) {
      awaitingJob = false;
      lastCounter = true;
      if (/(?:мой|моя|моего|моей|мо[её]|(?:^|[^а-яёіѣ])ой|у\s+меня)\s*(?:отец|отца|отче(?!ств)|батюшк|матушк|мать|мам|папа?|родител)/.test(n)) return null;
      return fill(pick(/(некогда|нет времени|не могу|занят|не выйдет|не получится|смѣна|смена)/.test(n) ? REGRET55 : INVITE55));
    }
    /* №59.9т: потери жалко — прежде регистраціи словъ и жалованья */
    if (/(потер|пропа|исчез|промот|выронил|унил)/.test(n) && /(?:(?:^|[^а-я])(кисет|рубл|серебр|деньг|кошель|сум[а-я]|полтин))/.test(n)) {
      var _lossT = fill(pick(LOSS_LAMENT));
      awaitingJob = false;
      return _lossT;
    }
    /* №59.9ч: клѣвъ — по рыбѣ въ любомъ падежѣ и безъ глагола («а налимъ», «лучше на щуку») */
        /* №151: описки въ названіяхъ рыбъ — «корося», «какася» къ карасю */
    n = String(n || '').replace(/коро[сз][а-я]*|какас[а-я]*/g, 'карась');


    var _fx59c = zaharFishOf(n, true);
    /* эт.12в №29: уловъ съ вѣсомъ — не клѣвъ, а запись (весовая зона ниже) */
    var _w189g = null; try { _w189g = zaharWeight11(n); } catch (eW189g) {}
        /* №110б: именованная рыба — не планъ, а сговоръ (клѣв-оцѣнка) */
   var _fishPlan59c = /(рыбалк|на рыб|удочк|рыбачит|посоветуй.{0,18}рыб|совет.{0,18}рыб)/.test(n) && /(?:(?:^|[^а-я])(пойду|пойдем|собираюсь|соберу|собира|хочу|иду|направляюсь|отправляюсь|в субботу|в воскресенье|совет|на что|куда))/.test(n) &&
        !/не\s+(пойд|пойдем|пойду)/.test(n) &&
        !/щук|окун|налим|судак|карас|сазан|(?:(?:^|[^а-я])лещ)|(?:(?:^|[^а-я])леш)|сорог|плотв|чебак|чабак|(?:(?:^|[^а-я])елец)|ельц|язь|язов|(?:(?:^|[^а-я])ерш)|пескар|пеляд|нельм|муксун|хар[ию]з|таймен|стерля/.test(n);

    if (_fx59c && !_w189g && !/(что такое|кто такой|что значит|проверк|погод|каких звер|зовут|имя|охот|расскажи|разскажи|расскажы|рассажы|раскажи|растолк|что за|про([^а-я]|$))/.test(n) &&
                (/(?:(?:^|[^а-я])(клю[её]т|клюют|клев|клѣв|ловится|ловит|ловля|поклевк|клевк|брать(?!я|ев|ям|ями|ях|ишк)|жируе|клюну|улов|пойма|снаст|наживк|приман|лучше на|хочу на|пойду на|собираюсь|иду на|пойдем|пошли|сходим)|расклевывает|половит|расклевывают)/.test(n) || n.split(/\s+/).length <= 3)) {

      awaitingJob = false; lastTopic59 = 'fish'; lastTopicTick59 = (window.__zaharTurn59e || 0); try { window.__zaharInvite59 = { t: 'fish', tick: (window.__zaharTurn59e || 0) }; } catch (eInvF59) {}
      try { if (_fx59c && _fx59c.w) lastFish59 = _fx59c.w; } catch (eFxc) {}
      var _bite = zaharBiteReply(n);
      if (_bite && typeof _bite.then === 'function') return _bite.then(function (b) { return fill(b); }); /* №159: Promise не въ строку */
      if (_bite) return fill(_bite);
    }
    /* №59.9ч: намеренье пользователя на рыбалку безъ рыбы — дѣлу отвечаю, не о себѣ */
    if (_fishPlan59c && !/(что такое|кто такой|проверк|погод|расскажи|разскажи|расскажы|рассажы|раскажи)/.test(n)) {
      awaitingJob = false; lastTopic59 = 'fish'; lastTopicTick59 = (window.__zaharTurn59e || 0); try { window.__zaharInvite59 = { t: 'fish', tick: (window.__zaharTurn59e || 0) }; } catch (eInvF59) {}
      try {
        var _k74plan = (window.ZAHAR_K74 && window.ZAHAR_K74.data && window.ZAHAR_K74.data.days) ? window.ZAHAR_K74.data.days : null;
        var _di59c = /(?:^|[^а-я])завтра/.test(n) ? 1 : 0;
        var _day59c = _k74plan ? _k74plan[_di59c] : null;
        var _top0c = (_day59c && _day59c.top && _day59c.top[0]) ? _day59c.top[0] : null;
        if (_top0c && typeof _top0c.s === 'number' && _top0c.s >= 40) {
          var _whn59c = _di59c === 1 ? 'на завтра' : 'на нынче';
          return femizeOut(fill('Съ Богомъ на Обь, {N}! По сводкѣ ' + _whn59c + ' лучше всего беретъ ' + _top0c.n + ' (' + _top0c.g + ') — на нее и настраивайтесь!'));
        }
      } catch (e59c) {}
      return fill(pick(FISH_PLAN));
    }
    /* №159: совместное приглашенье на охоту — ружья покаместъ нетъ */
    if (/(пойдем|пойдемъ|пойдемте|пойд[её]м|пойд[её]ш|пошли|сходим)/.test(n) && /(?:(?:^|[^а-я])(охот|промысл|на лос|на за[йя]|на медв|на глухар|на тетерев|на утк|на рябчик|на белк|на лис|на кабан|на косу))/.test(n) && !/не\s/.test(n)) {
      awaitingJob = false; lastTopic59 = 'hunt'; lastTopicTick59 = (window.__zaharTurn59e || 0);
      return femizeOut(fill('Ружья покаместъ не нажилъ, {N} — коплю съ жалованія. Какъ обзаведусь, непремѣнно съ вами на охоту пойду.'));
    }
    /* №59.9ч: намеренье на охоту — вплоть до зайца */

    if (/(?:(?:^|[^а-я])(охот|промысл))/.test(n) && !/(что такое|кто такой|что значит|проверк|погод)/.test(n) &&
        /(?:(?:^|[^а-я])(пойду|пойдем|собираюсь|соберу|собира|хочу|иду|охотит|на охоту|охотой|на зайца|на лося|на медведя|на глухаря|на тетерева|на утку|на рябчика|на белку|на лису|на кабана|на косу))/.test(n)) {
      awaitingJob = false; lastTopic59 = 'hunt'; lastTopicTick59 = (window.__zaharTurn59e || 0);
      var tP59 = null; try { tP59 = siteTemp(); } catch (eP59) {}
      return femizeOut(fill(pick(['Ружья покаместъ нѣтъ, {N} — коплю на берданку, посему безъ меня. ','Присталъ бы, {N}, да ружья покаместъ нѣтъ — коплю. Слово же скажу: ']) + fill(pick((tP59 !== null && tP59 > -1) ? HUNT_PLAN_THAW : HUNT_PLAN))));
    }
    var ref0 = refLookup(q, n);
    if (ref0) return fill(ref0);
            /* №154: вода въ Оби — температуру и уровень говорим порознь */
    if (/(температур|градус|тепло|скольк).{0,24}(вод|об[ьи]|рек)|вод[аы].{0,24}(температур|градус|скольк|тепл)/.test(n)) {
      if (/уров[её]н/.test(n)) {
        try { zaharRiverNote127(null); } catch (eNB127f) {}
        try { if (typeof window.ZAHAR_RIVER_ASK === 'function') { window.zaharStamp121('river'); return window.ZAHAR_RIVER_ASK(); } } catch (e154l) {}
      } else {
        var _obT154 = null;
        try { _obT154 = JSON.parse(localStorage.getItem('barnaul-ob-level') || 'null'); zaharRiverNote127(_obT154); } catch (e154r) { _obT154 = null; }
        /* №110: мост прежде кэша */
        try { /* №113: мостъ пере-штамповки снятъ — свежесть по датѣ замера изъ json */ } catch (eBt154) {}
        awaitingJob = false;
        if (_obT154 && zaharObFresh129(_obT154) && typeof _obT154.temp === 'number') { /* №129: свежесть по хелперу */
          var _tv154 = String(_obT154.temp).replace('.', ',');
          return femizeOut(fill('Термометръ въ рѣкѣ, {N}: вода въ Оби нынче ' + _tv154 + '°С.'));
        }
        try { _tw154 = zaharWater110(); } catch (eT154x) {}
        if (_tw154 !== null) { return femizeOut(fill('Вода въ Оби нынче ' + String(Math.round(_tw154 * 10) / 10).replace('.', ',') + '°С, {N}.')); }
        try { zaharRiverNote127(null); } catch (eNB127e) {}
        try { if (typeof window.ZAHAR_RIVER_ASK === 'function') { window.zaharStamp121('river'); return window.ZAHAR_RIVER_ASK(); } } catch (e154z) {}
        return femizeOut(fill('Термометръ мой замолчалъ, {N}: по приметамъ вода близко къ льду. А уровень Оби сведу — извольте спросить'));
      }
    }

    /* №59.9ч: погода — прежде статей и упоминаній («а погода какая» не огрызается тетрадкой) */
        if (/(погод|пагод|сколк[а-я]* градус|температур|метель)/.test(n) && !/(что такое|кто такой|что значит)/.test(n) &&
        !/(температур|градус|тепло|скольк).{0,24}(вод|об[ьи]|рек)/.test(n) && !/вчера|позавчера/.test(n)) {
      if (/(?:сколк[а-яё]*(?:\s+сейчас)?\s+градус|какой градус|какая температура|температура (?:какая|сейчас))/.test(n) && !/(?:(?:^|[^а-я])(вод|рек|льд|об[ьи])|паводок|перекатам|перекатах|перекаты|невод)/.test(n) && !/завтра|послезавтра|вчера|позавчера/.test(n)) { awaitingJob = false; return answerTempShort(); } /* №159: завтра — вь W75.data.days[1], не вь сегодня */
      awaitingJob = false; lastTopic59 = 'wx';
      window.__zaharLastTheme59 = 'weather'; window.__zaharThemeTick59 = (window.__zaharTurn59e || 0);
      return answerWeather();
    }


    var mnt0 = null; /* №112: подхватъ словъ снятъ */
    if (mnt0) { awaitingJob = false; return maybeCounter(mnt0); }

    /* 39: диагностика прежде счетчиков — мелкая реплика очереди не занимает */
    if (/^проверка связи?$/.test(n)) return diagReply();
    if (/^(погода проверка|проверка погоды)$/.test(n)) return answerWeatherDiag();
    /* 41: время — раньше счетчиков и прочих перехватчиков, с оглядкой на «время года» */
    if (/(который час|сколк[а-я]* времени|сколк[а-я]* время|сколк[а-я]* часов|сколк[а-я]* на часах|сколк[а-я]* сейчас(?!\s*(?:градус|температур|тепло|холодн|жарко|мороз))|какое время(?! года))/.test(n)) {
      awaitingJob = false;
      return answerTime();
    }
    /* №60.0б: страж года — прежде памяти о возрастѣ и прочихъ ярусовъ.
       Границы словъ: «какой сейчас годъ», «который годъ», «какой годъ на дворѣ» —
       а «в каком году», «каким годом», «годы назад» и прошлыя/будущія — мимо. */
    if (/(?:как[ао][йіи]|который)\s+(?:(?:сейчас|ныне|нынче|теперь|у нас|на дворе|сегодня)\s+)*год(?:ок|ъ)?(?![а-я])/.test(n)
        && !/(?:(?:^|[^а-я])(пасх|рождеств|купал|крещен|в каком|каким годом|годы|годов|был|будет|прошл|будущ|сколько (?:мне|вам)))/.test(n)) {
      awaitingJob = false;
      return femizeOut(yearReply59());
    }
    /* 48: день недели и число — прежде счетчиков; №61: ветки разведены */
    if (/(ден недел|как[ао][йіи] сегодня ден|как[аое][еоіи] сегодня число|как[аое][еоіи] число|как[ао][еяй] дата|как[ао][йіи] месяц|календар)/.test(n)) {
      awaitingJob = false;
      var _now48 = new Date();
      var dd48 = (window.ZAHAR_CHAT_1896 === false) ? _now48 : new Date(1896, _now48.getMonth(), _now48.getDate());
      var dn48 = ['воскресенье', 'понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота'][dd48.getDay()];
      var ms48 = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'][dd48.getMonth()];
      /* №52: праздник при дате — сегодня и завтра, как в answerDate */
      var holTxt48 = '';
      if (window.ZAHAR_CHAT_1896 !== false) {
        var hd48 = holBy(dd48.getMonth() + 1, dd48.getDate());
        var tm48 = new Date(dd48.getFullYear(), dd48.getMonth(), dd48.getDate() + 1);
        var ht48 = holBy(tm48.getMonth() + 1, tm48.getDate());
        if (hd48) holTxt48 = ' И нынче праздник: ' + hd48 + '.';
        else if (ht48) holTxt48 = ' А завтра — ' + ht48 + '.';
        if (hd48) noteHoliday(hd48); else if (ht48) noteHoliday(ht48);
      }
      var _dayQ48 = /(ден недел|как[ао][йіи] сегодня ден)/.test(n);
      var _numQ48 = /(число|как[ао][еяй] дата|как[ао][йіи] месяц|календар)/.test(n);
      window.__zaharLastTheme59 = 'date'; window.__zaharThemeTick59 = (window.__zaharTurn59e || 0);

      if (_dayQ48 && !_numQ48) return fill('День недели — ' + dn48 + ', {N}.' + holTxt48 + ' По журналамъ и аппарату сверено.');
      if (_numQ48 && !_dayQ48) return fill('Число — ' + dd48.getDate() + ' ' + ms48 + ' ' + dd48.getFullYear() + ' года, {N}.' + holTxt48 + ' По журналамъ и аппарату сверено.' + (function(){ try { return (typeof omen56Phrase === 'function' && typeof window.zaharOmenDot56 === 'function') ? window.zaharOmenDot56(omen56Phrase(dd48.getMonth() + 1, dd48.getDate())) : ''; } catch (eO56w) { return ''; } })());
      return fill('День недели — ' + dn48 + ', число — ' + dd48.getDate() + ' ' + ms48 + ' ' + dd48.getFullYear() + ' года, {N}.' + holTxt48 + ' По журналамъ и аппарату сверено.' + (function(){ try { return (typeof omen56Phrase === 'function' && typeof window.zaharOmenDot56 === 'function') ? window.zaharOmenDot56(omen56Phrase(dd48.getMonth() + 1, dd48.getDate())) : ''; } catch (eO56w) { return ''; } })());
    }
    /* 43: погода и градус — прежде счетчиков */
    if (/(погод|пагод|сколк[а-я]* градус|температур|метель)/.test(n) && !/вчера|позавчера/.test(n)) { awaitingJob = false; return answerWeather(); }
    /* №59.9е: «да» при свежей статье — дорога договариванию, не счетчику */
    /* №60.0а: «что еще» по свежему зверю — вторая заметка, прежде яруса памяти */
    try { var _ceA60 = window.__zaharLastAnimal59;
      if (_ceA60 && /что\s+ещ/.test(_shM) && ((window.__zaharTurn59e||0) - (window.__zaharLastAnimalTick59||-999)) <= 1) {
        var HM60 = {
          'соболь': 'Соболь, {N}, и сверхъ того: гонъ октябрь—ноябрь, капканы по чернотропу у кедрачей, кулемки на тропахъ; приманку въ головахъ кладутъ — шкурка въ эту пору по чину.',
          'рысь': 'Рысь, {N}, и сверхъ того: ходитъ по зверинымъ тропамъ — флажки да приманку на задъ; дробь крупная, петли на зимнихъ тропахъ. Зверь скрытный — крикомъ не выманишь.',
          'кабарга': 'Кабарга, {N}, и сверхъ того: мускусная «струя» цѣнится; скрадокъ у скалъ съ навѣтренной стороны — обоняніе острое.',
          'барсук': 'Барсукъ, {N}, и сверхъ того: жира да мяса много, шуба теплая — съ ноября въ спячкѣ спитъ; ждите весны, тогда и нора вразумитъ.',
          'лось': 'Лось, {N}, и сверхъ того: гоньба октябрь, самецъ реветъ; стрѣлять въ лопатку либо шѣю. Мясо въ походе дорого стоитъ.',
          'заяц': 'Заяц, {N}, и сверхъ того: къ зимѣ линяетъ въ бѣлого — тропы у осокоревниковъ да черной мари; дробь вторая.',
          'глухарь': 'Глухарь, {N}, и сверхъ того: весной на токовищѣ поетъ и глухъ бываетъ — подъходитъ тихонько; зимой почками на березахъ кормится.',
          'тетерев': 'Тетерев, {N}, и сверхъ того: ночью въ снѣгу лунками ночуетъ — накрываетъ сѣтями; осенью на ягодахъ да на овсахъ.',
          'белка': 'Бѣлка, {N}, и сверхъ того: облущенныя шишки на пняхъ гайно выдаютъ; стрѣлять въ глазъ — иначе шубку попортите.',
          'лиса': 'Лиса, {N}, и сверхъ того: капканы у мышиныхъ норъ подъ порошею; манокъ мышинъ — пищать научитесь, зверь и выйдетъ.'
        };
        var _ceN60 = HM60[_ceA60];
        if (_ceN60) { awaitingJob = false; return femizeOut(fill(_ceN60)); }
      }
    } catch (eCe60) {}
    if (/^(да|давай|хорошо|ладно)$/i.test(n) && ((window.__zaharTurn59e||0) - (window.__zaharFreshTick59e||-99)) <= 2) {
      var ef59e = extendFollow(n);
      if (ef59e) { awaitingJob = false; return ef59e; }
    }
    /* №59.9е: Барнаулъ по нраву — личный ответ, а не словарная статья */
    if (/барнаул/.test(n) && /(нрав|по душе|понрав|как вам|как тебе|по-нраву)/.test(n) && !/что такое|расскажи про/.test(n)) {
      lastTopic = null;
      var _bl59e = [
        'Барнаулъ — родной уголъ, {N}: пристань, ярмарка, Обь за окномъ. Выросъ изъ заводской деревни при Демидовыхъ — а шумитъ по-прежнему.',
        'Люблю нашъ городъ, {N}. Служба при станціи, Обь рядомъ, ярмарка въ базарный день — чего еще молодому телеграфисту?',
        'Барнаулъ, {N}, по нраву: городъ небольшой, да живой. Лавки, ялымъ, купцы на пристани — со всѣхъ сторонъ шумъ.'
      ];
      return maybeCounter(fill(__zDeck156(_bl59e)));
    }
    if (counterTopic && n.split(' ').length <= 6 &&
        !/\?|погод|который час|сколк[а-я]* врем|на часах|сколк[а-я]* сейчас(?!\s*(?:градус|температур|тепло|холодн|жарко|мороз))|числ|кто ты|зовут|знае|известн|расскажи|проверка|учил|тайг|свидан|проща|градус|метель|температур|мое имя/.test(n)) {
      var cr = counterReply(n);
      if (cr) return maybeCounter(cr);
    }

    if (!/(?:(?:^|[^а-я])(погод|холодн|тепло|градус|который час|сколько|врем|проверк|числ|осадк|в[еѣ]т[её]?ръ?|ветръ?)|разнопогоде|непогоде)/.test(n) &&
        (/^(ты|а ты|вы|а вы)?\s*(сейчас)?\s*(в|во) барнаул/.test(n) ||
         (lastTopic === 'where' && n.split(' ').length <= 4 && /(?:(?:^|[^а-я])(барнаул|здесь|тут))/.test(n)))) {
      lastTopic = null;
      return maybeCounter(fill(pick(BARN_CONFIRM)));
    }

    if (/^(я|а я)$/.test(n)) return 'Слушаю, ' + nmOr() + '. Договорите депешу — что вы?';

    /* 18: расширенные договаривания — подробнее, расскажи еще, дальше */
    var ef = extendFollow(n);
    if (ef) { awaitingJob = false; return ef; }

    for (var i = 0; i < HANDLERS.length; i++) {
      var h = HANDLERS[i];
      try {
        if (h.re.test(n)) {
          var out = h.run(q, n);
          if (out) {
            awaitingJob = false;
            if (typeof out.then === 'function') return out;
            lastTopic = h.topic;
            syncTopic(h.topic);
            return maybeCounter(String(out));
          }
        }
      } catch (e) { warn('ошибка в обработчике #' + i + ': ' + e); }
    }

    /* №59.9ж: приветствия сквозь встречный вопросъ о дѣлѣ */
    if (awaitingJob && /(привет|здравств|(добр[а-яё]*\s+(утр|ден|вечер|ноч)|(утр|ден|вечер|ноч)[а-яё]*\s*добр[а-яё]*))/.test(n)) awaitingJob = false;
    if (awaitingJob && n.split(' ').length >= 2 && !REF_RE.test(n)) {
      awaitingJob = false;
      lastCounter = true;
      try { window.__zaharInvite59 = null; } catch (eInv119) {}
      if (/железн|билет|поезд|вагон|касс/.test(n)) return fill(pick(JOB_RAIL));
      return /торгов|(?:(?:^|[^а-я])лавк)|продаж|магазин|купц|станк|(?:(?:^|[^а-я])печат)|реклам/.test(n)
        ? fill(pick(JOB_TRADE)) : fill(pick(JOB_FOLLOW));
    }

    if (q.length <= 60 && n.split(' ').length <= 8) {
      for (var f = 0; f < FUZZ.length; f++) {
        try {
          if (fuzzyHas(n, FUZZ[f].keys)) {
            var fo = FUZZ[f].run(n);
            if (fo) {
              awaitingJob = false;
              if (typeof fo.then === 'function') return fo;
              return maybeCounter(String(fo));
            }
          }
        } catch (e2) { warn('сбой нечеткого разбора #' + f + ': ' + e2); }
      }
    }

    var nm = tryName(q);
    if (nm) return nameReply(nm);

    for (var j = 0; j < SHORTS.length; j++) {
      if (SHORTS[j][0].test(n)) return maybeCounter(fill(pick(SHORTS[j][1])));
    }

    /* 18: живой подхват слов из словарей в обычной речи */
    var mr = null; /* №112: подхватъ словъ снятъ */
    if (mr) { awaitingJob = false; return maybeCounter(mr); }

    /* №59.9н: конструкторъ — ярусы молчали; Захаръ собираетъ реплику самъ */
    var _comp = zaharCompose(q, n);
    if (_comp) { awaitingJob = false; window.zaharStamp121('chat'); return maybeCounter(femizeOut(_comp)); }
    return null;
  }

  /* 56: кольцо анти-повтора — пятьъ послѣднихъ репликъ */
  function pushRep56(s) {
    try {
      window.ZAHAR_SESSION = window.ZAHAR_SESSION || { lastWord: null, lastField: null };
      var a = window.ZAHAR_SESSION.repRing || [];
      a = a.slice(-4); a.push(String(s).replace(/\s+/g, ' ').trim());
      window.ZAHAR_SESSION.repRing = a;
      window.ZAHAR_SESSION.lastReply = String(s);
    } catch (e) {}
  }

  /* 59.4: стражъ повтора на выходѣ слоя — одна реплика два раза кряду не выдается;
        повторъ одинаковой депеши позволенъ (вопрос тотъ же — отвѣт тот же) */
  function repeatGuard56(s, qRaw) {
    try {
      if (typeof s !== 'string' || !s) return s;
      var st = window.ZAHAR_SESSION = window.ZAHAR_SESSION || { lastWord: null, lastField: null };
      var qq = norm(String(qRaw || ''));
      var rr = String(s).replace(/\s+/g, ' ').trim();
      var last = String(st.lastReply || '').replace(/\s+/g, ' ').trim();
      var sameQ = !!qq && qq === String(st.lastAskQ || '');
      var lastQ = String(st.lastAskQ || '');

            /* №117б: рыбьи дѣла повторяемъ безъ «Задайте иную» — прогнозъ на день одинъ */
            if (rr && last && rr === last && !sameQ &&
          (qq.indexOf(lastQ) >= 0 || lastQ.indexOf(qq) >= 0) &&

          !/рыб|(?:(?:^|[^а-я])клю)|(?:(?:^|[^а-я])улов)|снаст|живца|жерлиц|мормышк|закидк|стерля|осетр|нал[иі]м|(?:(?:^|[^а-я])лещ)|окун|(?:(?:^|[^а-я])ерш)|судак|щук|карас|сорог|(?:(?:^|[^а-я])елец)|хариус|таймен|пеляд|муксун|нельм/.test(String(rr))) {
        lastCounter = true;
        return fillN(pick(EXTEND_DONE));
      }

      st.lastAskQ = qq;
    } catch (e) {}
    return s;
  }

  /* ---------- установка поверх мозга ---------- */
  var TAIL_RE = /Впрочем[ъь]?,?[^\n]*?задайте другую депешу\.?/g;
  function stripTail(s) {
    if (s === null || s === undefined) return s;
    return String(s).replace(TAIL_RE, '').replace(/\s{2,}/g, ' ').trim();
  }
  /* хвост отцепляем только у строк; обещания мозга проходят насквозь */
  function stripSafe(x) {
    if (x && typeof x.then === 'function') return x.then(stripSafe, function () { return x; });
    return stripTail(x);
  }
  function install() {
    if (window.__zaharChatInstalled) return true;
    if (typeof window.ZAHAR_ASK !== 'function') return false;
    window.__zaharChatInstalled = true;
    var _ask = window.ZAHAR_ASK;
    window.ZAHAR_ASK = function (q) {
      /* №116-1a: одноходовый резолвер местоимений — «гдѣ его найти» → «гдѣ Тихона найти» */
      try {
        var _bm119 = (window.__zaharLastAnimal59 && window.zaharBeastMemo119) ? window.zaharBeastMemo119(window.__zaharLastAnimal59) : null;
        if (_bm119 && _bm119.acc && ((window.__zaharTurn59e || 0) - (window.__zaharLastAnimalTick59 || -999)) <= 1) {
          q = String(q).replace(/(^|[^а-я])ак(?=\s+на\s+н[её]го)/i, '$1как').replace(/на\s+н[её]го/g, 'на ' + _bm119.acc);
        }
      } catch (eAk119) {}
      try { if (typeof window.__zaharEntResolve116 === 'function') q = window.__zaharEntResolve116(q); } catch (eEntR116) {}
      /* №116-1e: сканеръ объекта по депешѣ гостя — entity на одинъ ходъ */
      try { if (typeof window.__zaharEntScan116 === 'function') window.__zaharEntScan116(q, null); } catch (eEntS116) {}
      /* №148в: согласіе послѣ «желаете?» — самая вершина: прежде слоя, мозга и отписокъ */
      try {
        var _o148t = window.__zaharOffer148;
        if (_o148t && _o148t.d && !window.__zaharWipe114 && ((window.__zaharTurn59e || 0) - (_o148t.tick || -999)) <= 1 && /* №129: согласіе не забираетъ «да» у стиранія */
            /^(а\s+)?(да|давай|давайте|ну давай|хорошо|ладно|ок|окей|валяй|подробнее|желаю|конечно|ава|ага|добро|добренько)\s*[\?\!.]*$/i.test(String(q || '').trim())) {
          window.__zaharOffer148 = null;
          return femizeOut(fill(_o148t.d));
        }
      } catch (e148t) {}
      /* №59.5: команда забвенья проходит мимо слоя болтовни прямо в мозгъ */
      var _f55 = /^\s*(?:забуд(?:ьте|ь)?|забыть)(\s|$|:)/i.exec(String(q || '').trim());
      /* №59.7: «забыть всѣ» — после ответа стирать и тетрадку (имя, станція, темы), и рамку */
      var _wipe7 = !!_f55 && /(?:^|[^а-яё])(?:вс[её]х?|все)(?:$|[^а-яё])/i.test(String(q || ''));
      /* №114: забвенье въ два шага — переспросъ прежде стирания */
      var _wq114 = String(q || '').toLowerCase().replace(/ё/g, 'е').replace(/ъ/g, '');
      var _wConfirm114 = /^(?:да|ага|верно|точно)\s*[.!]?\s*$|стира[йя]/;
      var _wRefuse114 = /^не\s+над[оа]|^не\s+стира[йя]|^нетъ?|передумал|остав/;
      var _wNotWord114 = /слов[оау]|выучен|патронташ|трактир|станці|станци/;
      var _wName114 = (window.ZAHAR_USER_NAME || window.__zaharGuestName || 'сударь');
      if (_f55 && !window.__zaharWipe114 && !_wNotWord114.test(_wq114)) {
        window.__zaharWipe114 = true;
        var _WP114 = ['Погодите, {N}: дѣло непростое. Ежели сотру — забуду всѣ подчистую: имя ваше, лѣта ваши и тетрадь съ бесѣдами нашими — какъ будто и не былъ знакомы. Рѣшайтесь: скажите «да, стирай» — и всѣ сотру; передумали — «не надо».', 'Стойте, {N}, — предупреждаю по чину: сотру имя ваше, лѣта и всѣ бесѣды, тетрадь будетъ черна — начнемъ сызнова. Подтвердите, ежели рѣшено: «да, стирай». Передумали — «не надо».', 'Сотру ли? Спрошу напослѣдокъ, {N}: забуду имя, лѣта ваши и всѣ разговоры — записокъ не останется. Ежели рѣшились — скажите «да, стирай»; ежели нетъ — «не надо».'];
        return fill ? fill(__zDeck156(_WP114)) : _WP114[0].replace(/\{N\}/g, _wName114);
      }
      if (window.__zaharWipe114) {
        window.__zaharWipe114 = null;
        if (_wConfirm114.test(_wq114) && !_wRefuse114.test(_wq114)) {
          try {
            var _rm114 = [];
            for (var _ki114 = 0; _ki114 < localStorage.length; _ki114++) {
              var _kk114 = localStorage.key(_ki114);
              if (_kk114 && (_kk114.indexOf('zahar_guest_') === 0 || _kk114 === 'zahar_age87_v2' || _kk114 === 'ZAHAR_TRIP_DAY')) _rm114.push(_kk114);
            }
            for (var _rj114 = 0; _rj114 < _rm114.length; _rj114++) localStorage.removeItem(_rm114[_rj114]);
            try { localStorage.removeItem('zahar_prefs101'); localStorage.removeItem('zahar_memory_v1'); localStorage.removeItem('zahar_learned_v1'); } catch (eW114x) {} /* эт.15 №84 + №89 */
          } catch (eW114) {}
          try { if (typeof window.zaharForgetName === 'function') window.zaharForgetName(); } catch (eW114b) {}
          try { if (window.ZAHAR_PROFILE && window.ZAHAR_PROFILE.erase) window.ZAHAR_PROFILE.erase(); } catch (eW114d) {}
          window.ZAHAR_USER_NAME = null; window.ZAHAR_USER_GENDER = null;
          try { if (typeof FRAME !== 'undefined') { FRAME.station = null; FRAME.done = false; FRAME.greeted = false; FRAME.deny = 0; } } catch (eF114z) {} /* эт.15 №84 */
          try { if (window.ZAHAR87) { window.ZAHAR87.age = null; window.ZAHAR87.patName = ''; window.ZAHAR87.patDone = false; window.ZAHAR87.tripDay = null; if (window.ZAHAR87.saveTrip) window.ZAHAR87.saveTrip(''); } } catch (eW114c) {}
          return fill ? fill('Сотрено подчистую, {N}: тетрадь черна, память чиста. Виноватъ ли я въ чемъ — забылъ и то. Съ чистого листа начнемъ.') : 'Сотрено подчистую, сударь: тетрадь черна, память чиста.';
        }
        if (_wRefuse114.test(_wq114)) { try { window.__zaharOffer148 = null; } catch (eW114o) {} /* №129: отказъ отъ стиранія гаситъ и висящее предложеніе */ return fill ? fill('Записалъ, {N}: ничего не стираю — все при мне, какъ было.') : 'Записалъ, сударь: ничего не стираю — все при мне, какъ было.'; }
        /* иная депеша — ожиданье снято, ход дальше */
      }
      if (_f55 && typeof _ask === 'function') {
        var _r55;
        try { _r55 = _ask.call(this, q); } catch (eF55) { warn('сбой забвенья: ' + eF55); _r55 = null; }
        if (_r55 && typeof _r55.then === 'function') {
          return _r55.then(function (vF55) {
            try { if (vF55 && !window.__zaharChatHandled155) window.zaharStamp121('brain'); } catch (eSF121) {} /* №155.4: штампъ chat не перетирается */ var _gF = repeatGuard56(String(vF55 || ''), q);
            try { window.ZAHAR_SESSION = window.ZAHAR_SESSION || { lastWord: null, lastField: null }; pushRep56(_gF); } catch (eF55b) {}
            if (_wipe7) { try { if (typeof window.zaharForgetName === 'function') window.zaharForgetName(); } catch (eW7) {} try { window.ZAHAR_USER_NAME = null; FRAME.done = false; FRAME.greeted = false; FRAME.station = null; FRAME.deny = 0; } catch (eW7b) {} }
            return _gF;
          });
        }
        try { if (_r55 && !window.__zaharChatHandled155) window.zaharStamp121('brain'); } catch (eSf121x) {} /* №155.4: штампъ chat не перетирается */ var _gF2 = repeatGuard56(String(_r55 || ''), q);
        try { window.ZAHAR_SESSION = window.ZAHAR_SESSION || { lastWord: null, lastField: null }; pushRep56(_gF2); } catch (eF55c) {}
        if (_wipe7) { try { if (typeof window.zaharForgetName === 'function') window.zaharForgetName(); } catch (eW7c) {} try { window.ZAHAR_USER_NAME = null; FRAME.done = false; FRAME.greeted = false; FRAME.station = null; FRAME.deny = 0; } catch (eW7d) {} }
        return femizeOut(_gF2);
      }
      /* №114-3.9: уточненія на вершинѣ стража — прежде chat(), словарныхъ и индексныхъ поисковъ */
      try {
        var _ctx114v = window.__zaharTopicCtx102;
        if (_ctx114v && _ctx114v.ts && (zaharFresh125(_ctx114v, 120000))) {
          var _nl114 = String(q || '').toLowerCase().replace(/ъ/g, '').replace(/ё/g, 'е').replace(/ѣ/g, 'е').replace(/і/g, 'и');
          var _tp114v = String(_ctx114v.topic || '');
          if (_tp114v === 'greet_scold' && /(?:как\s+(?:надо|нужно|правильно|сл[еѣ]дует|положено|здороваться)|а\s+как)/i.test(_nl114)) {
            try { window.zaharTopicCtxWrite(null, null, 'state-machine'); } catch (eCt114va) {}
            var _ph114v = (window.ZAHAR_PHRASES && typeof window.ZAHAR_PHRASES.zaharPoliteHow15 === 'function') ? window.ZAHAR_PHRASES.zaharPoliteHow15() : '';
            /* №115-3c: удержаніе вежливости — реплика стража сама держитъ тему greet_scold (стражъ отдаётъ до пост-оболочки) */
            if (_ph114v) { try { window.zaharTopicCtxWrite('greet_scold', null, 'chat', { src: '114-3.3' }); } catch (eGS115c) {} window.__zaharTail11 = true; return fillN11(_ph114v); }
          }
          if (_tp114v === 'traktir' && /(?:на\s+какой|какая)\s+(?:он\s+)?улиц|гд[еѣ]\s+(?:он|находится|стоит)/i.test(_nl114)) {
            try { window.zaharTopicCtxWrite(null, null, 'state-machine'); } catch (eCt114vb) {}
            window.__zaharTail11 = true;
            return fillN11('На улицѣ .-.-..-.--...-.-.-.---, {N}, тамъ отдѣльное зданіе, мимо не пройдете.');
          }
          if (_tp114v === 'traktir' && /(?:как\s+(?:он\s+|трактир\s+)?называется|как\s+его\s+зовут|названи[ея]|назван)/i.test(_nl114)) {
            try { window.zaharTopicCtxWrite(null, null, 'state-machine'); } catch (eCt114vc) {}
            window.__zaharTail11 = true;
            return fillN11('Зовется трактиръ --.. .- .--. --- .-- . -.. -. -.-- .---, {N}.');
          }
          if (_tp114v === 'salary' && /много\s+или\s+мало|хватает/i.test(_nl114)) {
            var _M114v = window.ZAHAR_MEMORY15;
            if (_M114v && typeof _M114v.payReply === 'function') {
              try { window.zaharTopicCtxWrite(null, null, 'state-machine'); } catch (eCt114vd) {}
              var _pay114v = _M114v.payReply(String(q || ''));
              if (_pay114v) { window.__zaharTail11 = true; return fillN11(String(_pay114v)); }
            }
          }
          if (_tp114v === 'tikhon' && /(?:гд[ее]\s+(?:он|тихон|найти|искать|торгует|продает|продаёт|сбывает|стоит)|куда\s+(?:пойти|идти)\s+(?:за|к)\s+тихон)/i.test(_nl114)) { /* №117-4b1: места торговли Тихона */
            try { window.zaharTopicCtxWrite(null, null, 'state-machine'); } catch (eCt114ve) {}
            window.__zaharTail11 = true;
            return fillN11('Ежели Тихонъ Дмитріевичъ не на промыслѣ, то найти его можно либо въ трактирѣ, либо на Старомъ базарѣ въ мясномъ ряду — тамъ онъ свои товары продаетъ, {N}.');
          }
        }
      } catch (eCl114v) {}
      var h = null;
      try { h = chat(q); } catch (e) { warn('сбой слоя: ' + e); h = null; }
      if (h === null || h === undefined) {
        try { var _b55 = stripSafe(_ask.call(this, q));
          if (_b55 && typeof _b55.then === 'function') {
            return _b55.then(function (v55) {
              try { if (v55 && !window.__zaharChatHandled155) window.zaharStamp121('brain'); } catch (eSV121) {} /* №155.4: штампъ chat не перетирается */
              var _g55 = repeatGuard56(String(v55 || ''), q); if (!_g55) _g55 = zaharMissRep132(q);
              try { window.ZAHAR_SESSION = window.ZAHAR_SESSION || { lastWord: null, lastField: null };
                    pushRep56(_g55); } catch (e55c) {}
              return _g55;
            });
          }
          try { if (_b55 && !window.__zaharChatHandled155) window.zaharStamp121('brain'); } catch (eSG121) {} /* №155.4: штампъ chat не перетирается */ var _g55 = repeatGuard56(String(_b55 || ''), q); if (!_g55) _g55 = zaharMissRep132(q);
          try { window.ZAHAR_SESSION = window.ZAHAR_SESSION || { lastWord: null, lastField: null };
                pushRep56(_g55); } catch (e55c) {}
          return _g55; }
        catch (e2) { warn('сбой линіи: ' + e2); return femizeOut(fill('Помѣха на линіи, {N}. Повторите депешу — аппаратъ вторую попытку держитъ.')); }
      }
      if (h && typeof h.then === 'function') {
        /* №62: обещанья мозга тоже отчищаются отъ хвоста — «пароходъ» не прилипаетъ */
        return h.then(stripSafe).then(function (v55) {
          var _g55 = repeatGuard56(String(v55 || ''), q); if (!_g55) _g55 = zaharMissRep132(q);
          try { window.ZAHAR_SESSION = window.ZAHAR_SESSION || { lastWord: null, lastField: null };
                pushRep56(_g55); } catch (e55e) {}
          return femizeOut(_g55);
        });
      }
      var _g55 = repeatGuard56(String(h), q);
      try {
        window.ZAHAR_SESSION = window.ZAHAR_SESSION || { lastWord: null, lastField: null };
        pushRep56(_g55);
      } catch (e55b) {}
      return femizeOut(_g55);
    };
    return true;
  }
  function boot() {
    if (install()) { warn('слой встал поверх мозга'); try { if (typeof zaharDictLoad === 'function') { zaharDictLoad(); if (typeof zaharMergeAll === 'function') zaharMergeAll(); } } catch (eDL11) {} try { if (window.zaharOuterEnsure11) window.zaharOuterEnsure11(); } catch (eOI11) {} return; } try { if (!window.__zaharKp146 && typeof window.zaharKpFetch140 === 'function') { window.__zaharKp146 = true; window.zaharKpFetch140(); } } catch (eKp146) {}
    var tries = 0;
    var iv = setInterval(function () {
      if (install()) { warn('слой встал поверх мозга'); clearInterval(iv); try { if (typeof zaharDictLoad === 'function') { zaharDictLoad(); if (typeof zaharMergeAll === 'function') zaharMergeAll(); } } catch (eDL12) {} try { if (window.zaharOuterEnsure11) window.zaharOuterEnsure11(); } catch (eOI12) {} return; } try { if (!window.__zaharKp146 && typeof window.zaharKpFetch140 === 'function') { window.__zaharKp146 = true; window.zaharKpFetch140(); } } catch (eKp146) {}
      if (++tries > 200) { clearInterval(iv); warn('мозг не найден за 10 секунд — слой НЕ встал.'); }
    }, 50);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  window.zaharChatStatus = function () {
    return { файл: VERSION, установлен: !!window.__zaharChatInstalled, имя: window.ZAHAR_USER_NAME,
             пол: window.ZAHAR_USER_GENDER, возраст: window.ZAHAR_USER_AGE, год1896: window.ZAHAR_CHAT_1896 };
  };
  /* №51: выходъ пуловъ наружу — обучающая станція показывает родную рѣчь
     во вкладкѣ «Речь Захара». Сам слой не тронутъ: только экспортъ. */
  try {
    var _pools = {};
    try { if (Array.isArray(IDENTITY)) _pools.IDENTITY = IDENTITY; } catch (e0) {}
    try { if (Array.isArray(GREETS)) _pools.GREETS = GREETS; } catch (e1) {}
    try { if (Array.isArray(FAREWELL)) _pools.FAREWELL = FAREWELL; } catch (e2) {}
    try { if (Array.isArray(HOW_ARE)) _pools.HOW_ARE = HOW_ARE; } catch (e3) {}
    try { if (Array.isArray(HEALTH)) _pools.HEALTH = HEALTH; } catch (e4) {}
    try { if (Array.isArray(NEWS)) _pools.NEWS = NEWS; } catch (e5) {}
    try { if (Array.isArray(MOOD)) _pools.MOOD = MOOD; } catch (e6) {}
    try { if (Array.isArray(BORED)) _pools.BORED = BORED; } catch (e7) {}
    try { if (Array.isArray(TIRED)) _pools.TIRED = TIRED; } catch (e8) {}
    try { if (Array.isArray(MEALS)) _pools.MEALS = MEALS; } catch (e9) {}
    try { if (Array.isArray(MORSE)) _pools.MORSE = MORSE; } catch (e10) {}
    try { if (Array.isArray(WIRES)) _pools.WIRES = WIRES; } catch (e11) {}
    try { if (Array.isArray(NEWSPAPERS)) _pools.NEWSPAPERS = NEWSPAPERS; } catch (e12) {}
    try { if (Array.isArray(FAIR)) _pools.FAIR = FAIR; } catch (e13) {}
    try { if (Array.isArray(SEASON)) _pools.SEASON = SEASON; } catch (e14) {}
    try { if (Array.isArray(FRIENDS)) _pools.FRIENDS = FRIENDS; } catch (e15) {}
    try { if (Array.isArray(MUSHROOMS)) _pools.MUSHROOMS = MUSHROOMS; } catch (e16) {}
    try { if (Array.isArray(COAT_ADVICE)) _pools.COAT_ADVICE = COAT_ADVICE; } catch (e17) {}
    try { if (Array.isArray(STUDY_SELF)) _pools.STUDY_SELF = STUDY_SELF; } catch (e18) {}
    try { if (Array.isArray(BEAST_SELF)) _pools.BEAST_SELF = BEAST_SELF; } catch (e19) {}
    try { if (Array.isArray(FACTORY)) _pools.FACTORY = FACTORY; } catch (e20) {}
    try { if (Array.isArray(STEZA)) _pools.STEZA = STEZA; } catch (e21) {}
    try { if (Array.isArray(SCIFI)) _pools.SCIFI = SCIFI; } catch (e22) {}
    try { if (Array.isArray(SCIENCE)) _pools.SCIENCE = SCIENCE; } catch (e23) {}
    try { if (Array.isArray(BAGEL)) _pools.BAGEL = BAGEL; } catch (e24) {}
    try { if (Array.isArray(LEARNED)) _pools.LEARNED = LEARNED; } catch (e25) {}
    try { if (Array.isArray(WHY_TG)) _pools.WHY_TG = WHY_TG; } catch (e26) {}
    try { if (Array.isArray(WHERE_LIVE)) _pools.WHERE_LIVE = WHERE_LIVE; } catch (e27) {}
    try { if (Array.isArray(WHERE_FROM)) _pools.WHERE_FROM = WHERE_FROM; } catch (e28) {}
    try { if (Array.isArray(CITY_WHICH)) _pools.CITY_WHICH = CITY_WHICH; } catch (e29) {}
    try { if (Array.isArray(LANDSMAN)) _pools.LANDSMAN = LANDSMAN; } catch (e30) {}
    try { if (Array.isArray(TRANSIT)) _pools.TRANSIT = TRANSIT; } catch (e31) {}
    try { if (Array.isArray(WORK_WHERE)) _pools.WORK_WHERE = WORK_WHERE; } catch (e32) {}
    try { if (Array.isArray(BARN_CONFIRM)) _pools.BARN_CONFIRM = BARN_CONFIRM; } catch (e33) {}
    try { if (Array.isArray(CAN_DO)) _pools.CAN_DO = CAN_DO; } catch (e34) {}
    try { if (Array.isArray(FOOD)) _pools.FOOD = FOOD; } catch (e35) {}
    try { if (Array.isArray(SWEET)) _pools.SWEET = SWEET; } catch (e36) {}
    try { if (Array.isArray(BOOKS)) _pools.BOOKS = BOOKS; } catch (e37) {}
    try { if (Array.isArray(WRITER)) _pools.WRITER = WRITER; } catch (e38) {}
    try { if (Array.isArray(WORK_LIKE)) _pools.WORK_LIKE = WORK_LIKE; } catch (e39) {}
    try { if (Array.isArray(DEEDS)) _pools.DEEDS = DEEDS; } catch (e40) {}
    try { if (Array.isArray(ABOUT_USER)) _pools.ABOUT_USER = ABOUT_USER; } catch (e41) {}
    try { if (Array.isArray(JOB_TRADE)) _pools.JOB_TRADE = JOB_TRADE; } catch (e42) {}
    try { if (Array.isArray(JOB_RAIL)) _pools.JOB_RAIL = JOB_RAIL; } catch (e43) {}
    try { if (Array.isArray(JOB_FOLLOW)) _pools.JOB_FOLLOW = JOB_FOLLOW; } catch (e44) {}
    try { if (Array.isArray(AGE_REACT)) _pools.AGE_REACT = AGE_REACT; } catch (e45) {}
    try { if (Array.isArray(AGE_SELF46)) _pools.AGE_SELF46 = AGE_SELF46; } catch (e46) {}
    try { if (Array.isArray(AGE_KID)) _pools.AGE_KID = AGE_KID; } catch (e47) {}
    try { if (Array.isArray(OLDER_YOUNGER)) _pools.OLDER_YOUNGER = OLDER_YOUNGER; } catch (e48) {}
    try { if (Array.isArray(SYMPATHY)) _pools.SYMPATHY = SYMPATHY; } catch (e49) {}
    try { if (Array.isArray(TEA)) _pools.TEA = TEA; } catch (e50) {}
    try { if (Array.isArray(APPEAR)) _pools.APPEAR = APPEAR; } catch (e51) {}
    try { if (Array.isArray(HOBBY)) _pools.HOBBY = HOBBY; } catch (e52) {}
    try { if (Array.isArray(PARENTS)) _pools.PARENTS = PARENTS; } catch (e53) {}
    try { if (Array.isArray(FATHER)) _pools.FATHER = FATHER; } catch (e53a) {}
    try { if (Array.isArray(FAMILY)) _pools.FAMILY = FAMILY; } catch (e54) {}
    try { if (Array.isArray(SIBLINGS190)) _pools.SIBLINGS190 = SIBLINGS190; } catch (e190a) {}
    try { if (Array.isArray(DED_MOROZ190)) _pools.DED_MOROZ190 = DED_MOROZ190; } catch (e190b) {}
    try { if (Array.isArray(SNOWMAN190)) _pools.SNOWMAN190 = SNOWMAN190; } catch (e190f) {}
    try { if (Array.isArray(FAITH190)) _pools.FAITH190 = FAITH190; } catch (e190ff) {}
    try { if (Array.isArray(APTEKA190)) _pools.APTEKA190 = APTEKA190; } catch (e190apt) {}
    try { if (Array.isArray(MY_HOME190)) _pools.MY_HOME190 = MY_HOME190; } catch (e190c) {}
    try { if (Array.isArray(FAV_COLOR190)) _pools.FAV_COLOR190 = FAV_COLOR190; } catch (e190d) {}
    try { if (Array.isArray(FREEZE_CARE190)) _pools.FREEZE_CARE190 = FREEZE_CARE190; } catch (e190e) {}
    try { if (Array.isArray(SHORTS)) _pools.SHORTS = SHORTS; } catch (e55) {}
    try { if (Array.isArray(TAIGA_SELF)) _pools.TAIGA_SELF = TAIGA_SELF; } catch (e56) {}
    try { if (Array.isArray(WX_FAIL)) _pools.WX_FAIL = WX_FAIL; } catch (e57) {}
    try { if (Array.isArray(STAZH190)) _pools.STAZH190 = STAZH190; } catch (eS190) {}
    try { var _tnPool149c = zaharTraktirPool149(); if (Array.isArray(_tnPool149c)) _pools.TRAKTIR_NEWS190 = _tnPool149c; } catch (eT190) {} /* №149: снимокъ отъ сборщика — тетрадный заказъ «трактирныя новости» живъ */
    window.ZAHAR_CHAT_POOLS = _pools;
    window.__ZAHAR_POOL_BY_NAME = _pools; /* реестр пулов по имени — для приказа тетради */
  } catch (e51) {}

  /* ===== №70 (20.11.2026): полнолуніе по синодическому мѣсяцу ===== */
  
  /* ===== №108 (2.12.2026): лунныя добивки по фазамъ — ротация «не та же, что прошлый ход» ===== */
function moonCat78(){ /* шимъ №172: движокъ вынесенъ въ модуль */
  try {
    if (typeof window.moonCat78 === 'function') return window.moonCat78.apply(null, arguments);
  } catch (eSh172) {}
  return null; }
function moonCatRaw127(){ /* шимъ №172: движокъ вынесенъ въ модуль */
  try {
    if (typeof window.moonCatRaw127 === 'function') return window.moonCatRaw127.apply(null, arguments);
  } catch (eSh172) {}
  return null; }
function moonCatAt127(){ /* шимъ №172: движокъ вынесенъ въ модуль */
  try {
    if (typeof window.moonCatAt127 === 'function') return window.moonCatAt127.apply(null, arguments);
  } catch (eSh172) {}
  return null; }
function moonTail78(){ /* шимъ №172: движокъ вынесенъ въ модуль */
  try {
    if (typeof window.moonTail78 === 'function') return window.moonTail78.apply(null, arguments);
  } catch (eSh172) {}
  return null; }
function moonFull70(){ /* шимъ №172: движокъ вынесенъ въ модуль */
  try {
    if (typeof window.moonFull70 === 'function') return window.moonFull70.apply(null, arguments);
  } catch (eSh172) {}
  return null; }
  /* ===== №70: стать о звѣряхъ — «кто такой лось» и пр. ===== */
var BEAST_WHO70 = (function () { try { return (window.ZAHAR_SHELVES && window.ZAHAR_SHELVES.BEAST_WHO70) || {}; } catch (eS168) { return {}; } })();
  function beastWord70(n) {
    var m = /(^|[^а-я])(ло[сь]|зайц|медвед|медвѣд|волк|лис[ауо]|собол|рыс[ьи]|б[ѣе]лк|глухар|тетерев|кабан|барсук|косул|росомах|марал|бурундук|выдр|колон)/.exec(String(n || ''));
    if (!m) return null;
    var w = m[2];
    if (/^ло[сь]/.test(w)) return 'лось';
    if (/зайц/.test(w)) return 'заяц';
    if (/медв/.test(w)) return 'медвѣдь';
    if (/(?:(?:^|[^а-я])волк)/.test(w)) return 'волк';
    if (/(?:(?:^|[^а-я])лис)/.test(w)) return 'лиса';
    if (/собол/.test(w)) return 'соболь';
    if (/рыс/.test(w)) return 'рысь';
    if (/б[ѣе]лк/.test(w)) return 'белка';
    if (/глухар/.test(w)) return 'глухарь';
    if (/тетерев/.test(w)) return 'тетерев';
    if (/кабан/.test(w)) return 'кабан';
    if (/барсук/.test(w)) return 'барсук';
    if (/косул/.test(w)) return 'косуля';
    /* №122б-2c: новые звѣри въ распознаваніи */
    if (/росомах/.test(w)) return 'росомаха';
    if (/марал/.test(w)) return 'марал';
    if (/бурундук/.test(w)) return 'бурундук';
    if (/выдр/.test(w)) return 'выдра';
    if (/колон/.test(w)) return 'колонок';
    return null;
  }
  /* ===== №71 (21.11.2026): страж-оболочка ПОВЕРХЪ кастома =====
     кастом-матчер оборачиваетъ ZAHAR_ASK сверху, потому стражи внутри chat()
     депеш кастома не видятъ. Стражъ встаетъ на вершину цепочки: опозналъ —
     отвечаетъ, не опозналъ — пропускаетъ депешу дальше по чину. */
  /* №72: солнце — восходъ и закатъ по счету для Барнаула (53.35 с.ш., 83.78 в.д., +7) */
  var MONTH_GEN72 = ['января','февраля','марта','апрѣля','мая','іюня','іюля','августа','сентября','октября','ноября','декабря'];
  function dayWord72(k) { return k + ' ' + formOf(k, 'день', 'дня', 'дней'); } /* №93: склонение по чину */
function sunTimes72(){ /* шимъ №172: движокъ вынесенъ въ модуль */
  try {
    if (typeof window.sunTimes72 === 'function') return window.sunTimes72.apply(null, arguments);
    if (typeof window.zaharSunTimes72 === 'function') return window.zaharSunTimes72.apply(null, arguments);
  } catch (eSh172) {}
  return null; }
  try { if (!window.zaharSunTimes72) window.zaharSunTimes72 = sunTimes72; } catch (eST102x) {} /* №102 п.1: для Диспетчера уточнений */
  function zaharGuard71Answer(q) {
  window.__zaharChatHandled155 = true; /* №155.2: отвѣтъ выдалъ chat — не brain */
  try { window.zaharCtxSet152 && window.zaharCtxSet152({ domain: 'answer' }); } catch (eCtx152a) {} /* №152 */
    var nq = String(q || '').toLowerCase().replace(/ё/g, 'е').replace(/ѣ/g, 'е');
    if (!nq.trim()) return null;
    var mq = nq.replace(/[ъь]/g, '');

    /* №165: живой переспрос числа мѣсяца — хелперы и подстановка на следующемъ ходѣ */
    function wordDay165(s) {
      var t = String(s || '').toLowerCase().replace(/ё/g, 'е');
      var mW = t.match(/(?:^|[^а-я])(?:двадцать|тридцать)\s+(?:п[еи]рв|втор|трет|четв[еѣ]рт|пят|шест|седьм|восьм|девят)/);
      if (mW) {
        var _b165w = mW[0].indexOf('двадцать') >= 0 ? 20 : 30;
        var _uMap165 = { 'перв': 1, 'втор': 2, 'трет': 3, 'четверт': 4, 'четвѣрт': 4, 'пят': 5, 'шест': 6, 'седьм': 7, 'восьм': 8, 'девят': 9 };
        var _uTxt165 = (mW[0].match(/(?:п[еи]рв|втор|трет|четв[еѣ]рт|пят|шест|седьм|восьм|девят)/) || [''])[0];
        return _b165w + (_uMap165[_uTxt165] || 0);
      }
      var mS = t.match(/(?:^|[^а-я])(девятнадцат|восемнадцат|семнадцат|шестнадцат|пятнадцат|четырнадцат|тринадцат|двенадцат|одиннадцат|десятое|десят|девятое|девят|восьмое|восьм|седьмое|седьм|шестое|шест|пятое|пят|четвертое|четверт|четвѣрт|третье|трет|второе|втор|первое|перв|перво|нулевое|нулев)/);
      var _sMap165 = { 'девятнадцат': 19, 'восемнадцат': 18, 'семнадцат': 17, 'шестнадцат': 16, 'пятнадцат': 15, 'четырнадцат': 14, 'тринадцат': 13, 'двенадцат': 12, 'одиннадцат': 11, 'десятое': 10, 'десят': 10, 'девятое': 9, 'девят': 9, 'восьмое': 8, 'восьм': 8, 'седьмое': 7, 'седьм': 7, 'шестое': 6, 'шест': 6, 'пятое': 5, 'пят': 5, 'четвертое': 4, 'четверт': 4, 'четвѣрт': 4, 'третье': 3, 'трет': 3, 'второе': 2, 'втор': 2, 'первое': 1, 'перв': 1, 'перво': 1, 'нулевое': 0, 'нулев': 0 };
      if (mS) return _sMap165[mS[1]] || 0;
      return 0;
    }
    function sunApply165(mo, dd, knd) {
      var _t0s = new Date(); var _t0d = new Date(_t0s.getFullYear(), _t0s.getMonth(), _t0s.getDate());
      var _cand = [new Date(_t0d.getFullYear(), mo - 1, dd), new Date(_t0d.getFullYear() + 1, mo - 1, dd), new Date(_t0d.getFullYear() - 1, mo - 1, dd)];
      var _off165 = 0, _best165 = 1e9;
      for (var _ci165 = 0; _ci165 < _cand.length; _ci165++) {
        var _df165 = Math.round((_cand[_ci165] - _t0d) / 864e5);
        if (Math.abs(_df165) < Math.abs(_best165)) { _best165 = _df165; _off165 = _df165; }
      }
      try { window.__zaharSunCtx72 = { off: _off165, ts: Date.now(), turn: (window.__zaharTurn59e || 0), mode: knd }; } catch (eSA165c) {}
      try { window.__zaharSunDateName72 = dd + '-е ' + (MONTH_GEN72[mo - 1] || ''); } catch (eSA165d) {}
      window.__zaharSunMonthAsk165 = null; try { if (window.ZaharCanonState && window.ZaharCanonState.clearPending) window.ZaharCanonState.clearPending(); } catch (eCp166a) {}
      var _st165 = sunTimes72(_off165);
      var _dName165 = dd + '-е ' + (MONTH_GEN72[mo - 1] || '');
      if (knd === 'daylen') {
        var _rM165 = parseInt(_st165.rise.slice(0, 2), 10) * 60 + parseInt(_st165.rise.slice(3), 10);
        var _sM165 = parseInt(_st165.set.slice(0, 2), 10) * 60 + parseInt(_st165.set.slice(3), 10);
        var _dl165 = Math.max(0, _sM165 - _rM165), _dH165 = Math.floor(_dl165 / 60), _dM165 = _dl165 % 60;
        var _vR165 = 'встанетъ', _vS165 = 'зайдетъ';
        if (_off165 < 0) { _vR165 = 'вставало'; _vS165 = 'зашло'; }
        window.__zaharTail11 = true;
        return femizeOut(fill('Долгота дня ' + _dName165 + ', {N}, — ' + _dH165 + ' часовъ ' + _dM165 + ' минутъ: солнце ' + _vR165 + ' въ ' + _st165.rise + ', а ' + _vS165 + ' въ ' + _st165.set + ' — по счету Барнаульской долготы.'));
      }
      var _askR165 = (knd === 'rise' || knd === 'both'), _askS165 = (knd === 'set' || knd === 'both');
      var _vR2 = 'встанетъ', _vS2 = 'зайдетъ';
      if (_off165 < 0) { _vR2 = 'вставало'; _vS2 = 'зашло'; }
      window.__zaharTail11 = true;
      if (_askR165 && _askS165) return femizeOut(fill('Солнце ' + _dName165 + ' (' + _st165.date + ') ' + _vR2 + ' въ ' + _st165.rise + ', ' + _vS2 + ' въ ' + _st165.set + ' — по счету Барнаульской долготы.'));
      if (_askS165) return femizeOut(fill('Солнце ' + _dName165 + ' (' + _st165.date + ') ' + _vS2 + ' въ ' + _st165.set + ' — по счету Барнаульской долготы.'));
      return femizeOut(fill('Солнце ' + _dName165 + ' (' + _st165.date + ') ' + _vR2 + ' въ ' + _st165.rise + ' — по счету Барнаульской долготы.'));
    }
    try {
      var _askPrev165 = window.__zaharSunMonthAsk165;
      if (_askPrev165 && _askPrev165.month >= 1 && _askPrev165.month <= 12 && ((window.__zaharTurn59e || 0) - (_askPrev165.turn || 0)) <= 1 && ((Date.now() - (_askPrev165.ts || 0)) < 600000)) {
        if (/(?:январ|феврал|март|апрел|ма[йея]|июн|июл|август|сентябр|октябр|ноябр|декабр)/.test(nq)) {
          window.__zaharSunMonthAsk165 = null; try { if (window.ZaharCanonState && window.ZaharCanonState.clearPending) window.ZaharCanonState.clearPending(); } catch (eCp166b) {} /* новый запросъ съ мѣсяцемъ — переспросъ снятъ */
        } else {
          var _short165 = /^\s*(?:а\s+)?(?:число\s+)?[а-я0-9\s\-]{1,24}\s*[?!.]*\s*$/.test(nq);
          var _day165 = 0;
          var _mDay165 = nq.match(/(?:^|\s)(\d{1,2})(?:-?\s*(?:го|е|ое|й|я))?\s*[?!.]*\s*$/);
          if (_mDay165) _day165 = parseInt(_mDay165[1], 10); else _day165 = wordDay165(nq);
          if (_short165 && _day165 >= 1 && _day165 <= 31) return sunApply165(_askPrev165.month, _day165, _askPrev165.kind || 'both');
          window.__zaharSunMonthAsk165 = null; try { if (window.ZaharCanonState && window.ZaharCanonState.clearPending) window.ZaharCanonState.clearPending(); } catch (eCp166c) {} /* не число — состояние сброшено */
        }
      } else if (_askPrev165) { window.__zaharSunMonthAsk165 = null; try { if (window.ZaharCanonState && window.ZaharCanonState.clearPending) window.ZaharCanonState.clearPending(); } catch (eCp166d) {} }
    } catch (eSA165) {}
    /* №120.1: ранній звѣрій гейтъ — статья прежде лексикона */
    if (/(?:что\s+за|кто\s+так[а-яё]+|что\s+такое|звѣръ\s+такой|зверь\s+такой)/.test(nq)) {
      var _bw120g = null;
      try { _bw120g = beastWord70(mq) || beastWord70(nq); } catch (eBW120g) { _bw120g = null; }
      if (_bw120g) {
        awaitingJob = false;
        try { window.zaharBeastMemo119(_bw120g); } catch (eBM120g) {}
        try { window.ZAHAR_BEAST_WHO70 = BEAST_WHO70; } catch (eBWexp120) {}
        return femizeOut(fill(BEAST_WHO70[_bw120g]));
      }
    }
    /* №94-4: «кто твой отецъ» — пулъ о батюшкѣ прежде общаго правила о родителяхъ */
    if (/(?:кто\s+(?:твой|ваш)\s+отец|как\s+(?:зовут|величают)\s+(?:твоего|вашего)\s+отца|про\s+(?:твоего|вашего)\s+отца)/i.test(nq)) {
      awaitingJob = false;
      return femizeOut(fill(pick(FATHER)));
    }
    /* №98 2.1: отрицаніе дѣйствія о рыбалкѣ — не въ рыбій планъ */
    if (/(?:^|[^а-яёіѣ])(?:я|мы)\s+(?:на\s+рыбалку\s+|за\s+рыбой\s+)?не\s+(?:ходил[аи]?|ездил[аи]?|выбирал[аи]?с[ья]|ловил[аи]?|собирал[аи]?с[ья])/i.test(String(q || ''))) {
      awaitingJob = false;
      return femizeOut(fill('Понялъ, {N}, не ходили — ну ничего, еще выберетесь на Обь, какъ время выйдетъ!'));
    }
    /* №89: «а завтра» послѣ долготы дня — долгота на будущій день, а не погода */
    if (window.__zaharSunCtx72 && window.__zaharSunCtx72.mode === 'daylen' && zaharFresh125(window.__zaharSunCtx72, 180000)
        && /^(?:а\s+)?(?:после)?завтра\s*[?!.]*$/.test(nq)) {
      var _off89d = /послезавтра/.test(nq) ? 2 : 1;
      try { window.__zaharSunCtx72 = { off: _off89d, ts: Date.now(), turn: (window.__zaharTurn59e || 0), mode: 'daylen' }; } catch (eSunCtx89d) {}
      var _st89d = sunTimes72(_off89d);
      var _rM89d = parseInt(_st89d.rise.slice(0, 2), 10) * 60 + parseInt(_st89d.rise.slice(3), 10);
      var _sM89d = parseInt(_st89d.set.slice(0, 2), 10) * 60 + parseInt(_st89d.set.slice(3), 10);
      var _dl89d = Math.max(0, _sM89d - _rM89d), _dH89d = Math.floor(_dl89d / 60), _dM89d = _dl89d % 60;
      var _dOff99d = new Date(Date.now() + _off89d * 864e5);
      var _dTxt99d = _dOff99d.getDate() + '-е ' + (MONTH_GEN72[_dOff99d.getMonth()] || '');
      var _whn89d = _off89d === 1 ? 'на завтра, ' + _dTxt99d : 'на послезавтра, ' + _dTxt99d; /* №99: дата всегда */
      var _rep89d = 'Долгота дня ' + _whn89d + ', {N}, — ' + _dH89d + ' часовъ ' + _dM89d + ' минутъ: солнце встанетъ въ ' + _st89d.rise + ', а зайдетъ въ ' + _st89d.set + ' — по счету Барнаульской долготы.';
      try { if (typeof fill === 'function' && typeof femizeOut === 'function') return femizeOut(fill(_rep89d)); } catch (eF89d) {}
      return _rep89d;
    }
    /* эт.12в №29: живец — прежде всѣхъ нитей (зимній и летній пулы, утв. Max) */
    if (/(?:^|[^а-я])(?:гд[еѣ]|у\s+кого|как)\s+(?:взять|купить|найти|достать|наловить|продают)[^.!?]{0,16}живц/i.test(nq)) {
      awaitingJob = false;
      var _mz71b = new Date().getMonth() + 1;
      var _baitZ71 = ['Живца, {N}, прикупите на Старомъ базарѣ въ рыбномъ ряду — ершика да пескаря тамъ съ утра держатъ; а ежели жадничаютъ, мальчишки возле трактира за пару копеекъ и живца, и опарыша продадутъ.','На Старомъ базарѣ у рыбниковъ спросите, {N}: пескарь да мелкій ершъ на живца тамъ завсегда въ кадкахъ плаваютъ.','Коли самому мелкою удочкой у берега наловить недосугъ, {N} — сходите къ трактиру: тамошніе мальчишки за мѣдный пятакъ цѣлую банку пескарей наберутъ.','Пескаря или ершика на живца ищите на рыбномъ торгу у пристани, {N} — тамошніе мужики къ утру свежаго малька приносятъ.','За живцомъ далеко ходить не надобно, {N}: либо у проруби у берега на мормышку десятокъ ершиковъ дернуть, либо на Старомъ базарѣ въ рыбномъ ряду за копѣйки взять.'];
      var _baitS71 = ['Живца нынчѣ, {N}, проще всего малявочницей аль мелкою удочкой у берега въ заводяхъ надергать — пескарь да уклейка въ тѣплой водѣ стайками ходятъ; а недосугъ — на Старомъ базарѣ въ рыбномъ ряду завсегда въ кадкахъ держатъ.','Коли самому с утра съ сачкомъ по отмелямъ бродить неохота, {N} — загляните къ трактиру: тамошніе мальчишки на Оби за мѣдный пятакъ цѣлую банку пескарей наловятъ.','На рыбномъ торгу у пристани спросите, {N}: мужики съ утра свежаго пескаря да гольяна на живца приносятъ — для щуки да судака лучшей наживки нѣтъ.','У берега въ тихихъ затонахъ на хлѣбный мякишъ за полчаса десятокъ верховокъ аль пескарей наберете, {N}; а не то на Старомъ базарѣ у рыбниковъ возьмите за пару копѣекъ.','По лѣтнему времени за живцомъ далеко ходить не надобно, {N}: либо у мостковъ на Оби мелкою снастью надергать, либо на Старомъ базарѣ въ рыбномъ ряду свежаго малька купить.'];
      return femizeOut(fill(((_mz71b >= 11 || _mz71b <= 4) ? _baitZ71 : _baitS71)[Math.floor(Math.random() * 5)]));
    }
    /* №93: «КОГДА СОЛНЦЕСТОЯНИЕ» и «КОГДА РАВНОДЕНСТВИЕ» — ближайшее впередъ, потомъ второе */
    if (/солнцестоян|равноденств/i.test(nq) && !/луна/.test(nq)) {
      awaitingJob = false;
      var _now93 = new Date(), _yr93 = _now93.getFullYear();
      var _mkd93 = function (mm, dd) { var t = new Date(_yr93, mm - 1, dd); if (t - _now93 < -864e5) t = new Date(_yr93 + 1, mm - 1, dd); return t; };
      var _arr93, _lab93;
      if (/солнцестоян/i.test(nq)) { _arr93 = [['зимнее', 12, 22], ['летнее', 6, 21]]; _lab93 = 'солнцестояніе'; }
      else { _arr93 = [['весеннее', 3, 20], ['осеннее', 9, 23]]; _lab93 = 'равноденствіе'; }
      _arr93 = _arr93.map(function (a93) { a93.push(_mkd93(a93[1], a93[2])); return a93; });
      _arr93.sort(function (x, y) { return x[3] - y[3]; });
      var _d1 = _arr93[0], _d2 = _arr93[1];
      var _f93 = function (a93) { return a93[0] + ' — ' + a93[2] + '-го ' + (MONTH_GEN72[a93[1] - 1] || '') + ', ' + dayWord72(Math.max(1, Math.round((a93[3] - _now93) / 864e5) + 1)) + ' отсюда'; };
      return femizeOut(fill('Ближайшее ' + _lab93 + ', ' + nmOr() + ': ' + _f93(_d1) + '. А затемъ — ' + _f93(_d2) + '. — по счету Барнаульской долготы.'));
    }
    /* эт.12в №29: «когда день начнет прибавляться» — зимнее солнцестояніе, прежде календаря */
    if (/(?:когда|съ\s+какого\s+дня|съ\s+какой\s+поры)[^.!?]{0,25}(?:день|св[еѣ]тъ|свет)[^.!?]{0,20}(?:прибав|удлин|на\s+л[еѣ]то|на\s+лето)/i.test(nq)) {
      awaitingJob = false;
      var _sol71z = (typeof window.zaharSolsticeReply === 'function') ? window.zaharSolsticeReply('winter') : null;
      if (_sol71z) return femizeOut(fill(_sol71z));
    }
    /* полнолуніе — расчетъ фазы, не допросъ о станціи */
    if (/полнолун|новолун/.test(nq) || (/(?:(?:^|[^а-я])лун|полнолуние|полнолуния|полуночи|новолуний|полнолун|новолуние|полунощницы|новолуния|полнолуний|полнолунную)/.test(nq) && /(?:(?:^|[^а-я])когда)|какого числа|какой день/.test(nq))) {
      awaitingJob = false;
      if (/новолун/.test(nq)) return femizeOut(fill(moonNew77()));
      return femizeOut(fill(moonFull70()));
    }
    /* покупка ружья — совѣтъ, а не мечта Захара о берданкѣ */
    if (/(?:(?:^|[^а-я])(куплю|купить|купи|приобрест|приобрет|хочу|надобно|хотел|хочется))/.test(nq) && /(?:(?:^|[^а-я])(ружь|оруж))/.test(nq) &&
        !/(как[оаи]е|какую|тебе|тво[йяе]|у тебя|есть ли у тебя|хочешь|желает|мечта)/.test(nq)) {
      awaitingJob = false;
      return femizeOut(fill(pick(['Смотрѣлъ я ружья у Морозова на Большой Тобольской, {N}: цѣны отъ двенадцати рублей за одностволку. Начните съ простой — сухой да исправный замокъ дороже всякихъ затей. Дробь къ ней — вторымъ да седьмымъ номеромъ.','Ружьѣ, {N}, выбираютъ по промыслу: по болоту да по пернатой дичи — шестнадцатый калибръ, по крупному звѣрю — разговоръ уже нарезной. Для начала советую одностволку — проста, какъ вѣрная лопата.'])));
    }
    /* сводка клева по сезону — «какія рыбы сейчасъ ловятся», а не перечень */
    if (/(как[аоиые]+[а-яё]*\s+рыб[а-яё]*\s+(сейчас\s+)?(ловя|ловит)|рыб[аы]\s+(сейчас\s+)?(ловя|ловит)|лов[иія]тс[яо]\s+рыб)/.test(nq) &&
        !/(?:(?:^|[^а-я])(что такое|кто такой|водя|есть в оби|в оби есть))/.test(nq)) {
      awaitingJob = false; lastTopic59 = 'fish'; lastTopicTick59 = (window.__zaharTurn59e || 0); try { window.__zaharInvite59 = { t: 'fish', tick: (window.__zaharTurn59e || 0) }; } catch (eInvF59) {}
            /* №134: живая сводка №74 прежде статики */
      var _k74m = null; try { _k74m = zaharKlevReply(nq); } catch (eK74m) { _k74m = null; }
      if (_k74m && typeof _k74m.then === 'function') return _k74m.then(function (vK74m) { if (vK74m) {
        window.zaharStamp121('klev'); return femizeOut(fill(vK74m)); }
        return null; }); /* №174: обещаніе не въ строку */
      if (_k74m) { window.zaharStamp121('klev'); return femizeOut(fill(_k74m)); }
      window.zaharStamp121('klev'); return femizeOut(fill('Ноябрь по чину, {N}: налимъ — самая пора, ночами на живца; щука по перволедью на жерлицы; окунь да ершъ у дна — мормышка съ червемъ; судакъ у омутовъ на закидку; сорога у тростника на опарыша. Карась въ иле — до весны, стерлядь да осетръ въ ямахъ сидятъ.'));

    }
    /* эт.14 №82: трактирныя новости — прежде общихъ новостейъ №72 */
    if (/(?:что\s+слышно|какие\s+новости|как\s+дела).{0,16}трактир/i.test(nq)) { awaitingJob = false; lastTopic59 = 'tavern'; lastTopicTick59 = (window.__zaharTurn59e || 0); return femizeOut(fill(pick(zaharTraktirPool149()))); }
    /* №72: новости — ответ изъ пула и нить на «еще» */
    if (/(новост|что слы)/.test(nq) && !/(рыбалк|рыбач|удочк|кл[её]в|снаст|лесопилк)/.test(nq)) {
      awaitingJob = false;
      var _shn72 = newsPool71();
      try { if (window.__zaharNoteTopic) window.__zaharNoteTopic('новости', [_shn72], 0, true); } catch (eNT72) {}
      return femizeOut(fill(_shn72));
    }
    /* №72: деликатный вопросъ о возрастѣ — разъ за беседу, не раньше шестого обмена */
    if (!window.__zaharAgeQ72 && !window.ZAHAR_USER_AGE && (window.__zaharTurn59e || 0) >= 6 &&
        nq.length <= 40 && /(устал|устала|скучно|грустно|плохо|болен|болею|не спал)/.test(nq)) {
      window.__zaharAgeQ72 = true;
      awaitingJob = false;
      return femizeOut(fill('Ежели позволите, {N}: сколько вамъ годовъ? Не для казенныхъ книгъ — просто къ беседѣ надобно.'));
    }
    /* №72: рассветъ и закатъ — по счету для Барнаула, окно въ семь дней */
    if (/(рассвет|восход|закат|долгот|сколько свету|сколько длится день)/.test(nq) && !/луна|полнолун|новолун/.test(nq) && (/(?:(?:^|[^а-я])(когда|кагда|кага|кака|во сколько|в котором часу|сегодня|завтра|послезавтра|через))/.test(nq) || /\d{1,2}\s*(?:ноябр|декабр|январ|феврал|март|апрел|ма[йя]|июн|июл|август|сентябр|октябр)/.test(nq) || (window.__zaharSunCtx72 && zaharFresh125(window.__zaharSunCtx72, 180000))) && !/праздн|св[еѣ]тк|именин/i.test(nq)) {
      awaitingJob = false;
      var _off72 = 0; try { window.__zaharLastTopic97 = 'sun'; } catch (eTs97) {}
      var _dm72 = nq.match(/черезъ?\s+(\d{1,2})\s+(?:дн[а-яё]*|сут)/);
      if (/послезавтра/.test(nq)) _off72 = 2;
      else if (/(?:(?:^|[^а-я])завтра)/.test(nq)) _off72 = 1;
      else if (/позавчера/.test(nq)) _off72 = -2;
      else if (/(?:^|[^а-я])в?чера/.test(nq)) _off72 = -1;
      else if (_dm72) _off72 = +_dm72[1];
      else {
        /* №93: дата въ вопросѣ — «28 ДЕКАБРЯ какая долгота дня» — счетъ съ разницей */
        var _dmg72 = nq.match(/(\d{1,2})\s*(?:-?\s*)?(ноябр|декабр|январ|феврал|март|апрел|ма[йя]|июн|июл|август|сентябр|октябр)[а-яё]*/i);
        if (_dmg72) {
          var _MM72 = { 'январ': 1, 'феврал': 2, 'март': 3, 'апрел': 4, 'ма': 5, 'ма[йя]': 5, 'июн': 6, 'июл': 7, 'август': 8, 'сентябр': 9, 'октябр': 10, 'ноябр': 11, 'декабр': 12 };
          var _mo72 = 0, _mk72;
          for (_mk72 in _MM72) if (_mk72.indexOf('[') < 0 && _dmg72[2].toLowerCase().indexOf(_mk72) === 0) { _mo72 = _MM72[_mk72]; break; }
          var _dd72 = parseInt(_dmg72[1], 10);
          if (_mo72 >= 1 && _dd72 >= 1 && _dd72 <= 31) {
            var _t0r72 = new Date(), _t0 = new Date(_t0r72.getFullYear(), _t0r72.getMonth(), _t0r72.getDate()), _tgt72 = new Date(_t0.getFullYear(), _mo72 - 1, _dd72);
            var _df72 = Math.round((_tgt72 - _t0) / 864e5);
            if (_df72 < 0) { _tgt72 = new Date(_t0.getFullYear() + 1, _mo72 - 1, _dd72); _df72 = Math.round((_tgt72 - _t0) / 864e5); }
            if (_df72 >= 0 && _df72 <= 366) { _off72 = _df72; try { window.__zaharSunDateName72 = _dd72 + '-е ' + (MONTH_GEN72[_mo72 - 1] || ''); } catch (eDN72) {} }
          }
        } else if (/(?:^|[^а-я])(январ|феврал|март|апрел|ма[йея]|июн|июл|август|сентябр|октябр|ноябр|декабр)/.test(nq)) {
          /* №165: мѣсяцъ безъ числа — живой переспросъ, чужая дата не подставляется */
          var _stM165d = ((nq.match(/(?:^|[^а-я])(январ|феврал|март|апрел|ма[йея]|июн|июл|август|сентябр|октябр|ноябр|декабр)/)) || ['', ''])[1];
          var _MM165d = { 'январ': 1, 'феврал': 2, 'март': 3, 'апрел': 4, 'ма': 5, 'июн': 6, 'июл': 7, 'август': 8, 'сентябр': 9, 'октябр': 10, 'ноябр': 11, 'декабр': 12 };
          var _mo165d = 0; for (var _mk165d in _MM165d) if (_mk165d.indexOf('[') < 0 && _stM165d.indexOf(_mk165d) === 0) { _mo165d = _MM165d[_mk165d]; break; }
          if (_mo165d >= 1) {
            var _knd165d = /долгот|сколько свету|сколько длится день/.test(nq) ? 'daylen' : (/закат/.test(nq) && !/рассвет|восход/.test(nq) ? 'set' : (/рассвет|восход/.test(nq) && !/закат/.test(nq) ? 'rise' : 'both'));
            var _wDay165d = wordDay165(nq);
            if (_wDay165d >= 1 && _wDay165d <= 31) return sunApply165(_mo165d, _wDay165d, _knd165d);
            try { window.__zaharSunCtx72 = null; } catch (eSC165d) {}
            window.__zaharSunMonthAsk165 = { month: _mo165d, kind: _knd165d, turn: (window.__zaharTurn59e || 0), ts: Date.now() };
            try { if (window.ZaharCanonState && window.ZaharCanonState.setPending) window.ZaharCanonState.setPending('sun_month_ask', { month: _mo165d, sunKind: _knd165d }, { ownerId: 'state-machine' }); } catch (eSp166) {}
            var _pool165d = [
              'Про сей мѣсяцъ вѣдомо, {N}, да число на лентѣ не пропечаталось — о какомъ именно числѣ у васъ справка?',
              'Мѣсяцъ я запомнилъ, {N}, а вотъ числа на депешѣ не видать — назовите число, и долготу дня сверю!',
              'Число, {N}, на лентѣ пропало — скажите, которого числа надобно, и по счету отвечу.',
              'О мѣсяцѣ сведуще, {N}, но безъ числа расчетъ не выходитъ — какое число у васъ на памяти?',
              'Записалъ мѣсяцъ, {N}, числа же недостаетъ — назовите его, и рассветъ съ закатомъ по счету отгадаю.'
            ];
            var _idx165d = (Number(window.__zaharSunAskIdx165 || 0) % _pool165d.length);
            window.__zaharSunAskIdx165 = _idx165d + 1;
            return femizeOut(fillN11(_pool165d[_idx165d]));
          }
        }
      }
      if (!_off72) {
        var _date72 = nq.match(/(\d{1,2})\s*(?:ноябр|декабр|январ|феврал|март|апрел|ма[йя]|июн|июл|август|сентябр|октябр)[а-яё]*/);
        if (_date72) {
          var _now72 = new Date();
          for (var _d72 = 0; _d72 <= 366; _d72++) {
            var _t72 = new Date(_now72.getFullYear(), _now72.getMonth(), _now72.getDate() + _d72);
            if (_t72.getDate() === +_date72[1]) { _off72 = _d72; break; }
          }
        }
      }
     /* эт.12з: контекстъ даты солнца — «а закатъ» въ теченіе 3 минутъ къ той же датѣ */
     try {
       var _hadDate72 = /(?:сегодня|завтра|послезавтра|вчера|позавчера|через|\d{1,2}\s*(?:ноябр|декабр|январ|феврал|март|апрел|ма[йя]|июн|июл|август|сентябр|октябр))/.test(nq);
       if (_hadDate72) { var _mode72 = 'both'; if (/долгот|сколько свету|сколько длится день/.test(nq)) _mode72 = 'daylen'; else if (/рассвет|восход/.test(nq) && !/закат/.test(nq)) _mode72 = 'rise'; else if (/закат/.test(nq) && !/рассвет|восход/.test(nq)) _mode72 = 'set'; else if (window.__zaharSunCtx72 && zaharFresh125(window.__zaharSunCtx72, 180000) && window.__zaharSunCtx72.mode) _mode72 = window.__zaharSunCtx72.mode; window.__zaharSunCtx72 = { off: _off72, ts: Date.now(), turn: (window.__zaharTurn59e || 0), mode: _mode72 }; }
       else if (window.__zaharSunCtx72 && zaharFresh125(window.__zaharSunCtx72, 180000)) _off72 = window.__zaharSunCtx72.off;
     } catch (eSunCtx190) {}
     var _st72 = sunTimes72(_off72);
     if (/долгот|сколько свету|сколько длится день/.test(nq) || (window.__zaharSunCtx72 && window.__zaharSunCtx72.mode === 'daylen' && zaharFresh125(window.__zaharSunCtx72, 180000) && !/рассвет|восход|закат/.test(nq))) {
       var _rM2 = parseInt(_st72.rise.slice(0, 2), 10) * 60 + parseInt(_st72.rise.slice(3), 10);
       var _sM2 = parseInt(_st72.set.slice(0, 2), 10) * 60 + parseInt(_st72.set.slice(3), 10);
       var _dl2 = Math.max(0, _sM2 - _rM2), _dH2 = Math.floor(_dl2 / 60), _dM2 = _dl2 % 60;
       var _dOff99 = new Date(Date.now() + _off72 * 864e5);
       var _dTxt99 = _dOff99.getDate() + '-е ' + (MONTH_GEN72[_dOff99.getMonth()] || '');
       /* №99: дата всегда — «Долгота дня на завтра, 12-е декабря, {N}…» */
       var _whn2 = _off72 === 0 ? 'нынчѣ' : (_off72 === 1 ? 'на завтра, ' + _dTxt99 : _off72 === 2 ? 'на послезавтра, ' + _dTxt99 : _off72 === -1 ? 'на вчера, ' + _dTxt99 : _off72 === -2 ? 'на позавчера, ' + _dTxt99 : (window.__zaharSunDateName72 ? window.__zaharSunDateName72 : 'черезъ ' + dayWord72(_off72)));
       /* №98 2.3А: глаголы по времени сутокъ */
       var _vR98 = 'встанетъ', _vS98 = 'зайдетъ';
       if (_off72 < 0) { _vR98 = 'вставало'; _vS98 = 'зашло'; }
       try {
         var _cn98m = new Date(), _curM98 = _cn98m.getHours() * 60 + _cn98m.getMinutes();
         if (_off72 === 0) {
           if (_curM98 >= _sM2) { _vR98 = 'встало'; _vS98 = 'зашло'; }
           else if (_curM98 >= _rM2) { _vR98 = 'встало'; }
         }
       } catch (e98vm) {}
       window.__zaharTail11 = true;
       return femizeOut(fill('Долгота дня ' + _whn2 + ', {N}, — ' + _dH2 + ' часовъ ' + _dM2 + ' минутъ: солнце ' + _vR98 + ' въ ' + _st72.rise + ', а ' + _vS98 + ' въ ' + _st72.set + ' — по счету Барнаульской долготы.'));
     }
      var _when72 = _off72 === 0 ? 'сегодня' : _off72 === 1 ? 'завтра' : _off72 === 2 ? 'послезавтра' : _off72 === -1 ? 'вчера' : _off72 === -2 ? 'позавчера' : (window.__zaharSunDateName72 ? window.__zaharSunDateName72 : 'черезъ ' + dayWord72(_off72)); /* №93: дата въ вопросѣ — съ числомъ */
      var _nowM72 = new Date();
      var _cur72 = _nowM72.getHours() * 60 + _nowM72.getMinutes();
      var _rM72 = parseInt(_st72.rise.slice(0, 2), 10) * 60 + parseInt(_st72.rise.slice(3), 10);
      var _sM72 = parseInt(_st72.set.slice(0, 2), 10) * 60 + parseInt(_st72.set.slice(3), 10);
      var _vR72 = 'встанетъ', _vS72 = 'зайдетъ';
      if (_off72 < 0) { _vR72 = 'вставало'; _vS72 = 'зашло'; }
      if (_off72 === 0 && _cur72 >= _sM72) { _vR72 = 'встало'; _vS72 = 'зашло'; }
      else if (_off72 === 0 && _cur72 >= _rM72) { _vR72 = 'встало'; _vS72 = 'зайдетъ'; }
      var _tail72 = ' — по счету Барнаульской долготы.';
      var _askR72 = /рассвет|восход/.test(nq), _askS72 = /закат/.test(nq);
      if (!_askR72 && !_askS72) { var _mC72 = (window.__zaharSunCtx72 && zaharFresh125(window.__zaharSunCtx72, 180000)) ? window.__zaharSunCtx72.mode : ''; if (_mC72 === 'rise') _askR72 = true; else if (_mC72 === 'set') _askS72 = true; else { _askR72 = true; _askS72 = true; } }
      window.__zaharTail11 = true;
      if (_askR72 && _askS72) return femizeOut(fill('Солнце ' + _when72 + ' (' + _st72.date + ') ' + _vR72 + ' въ ' + _st72.rise + ', ' + _vS72 + ' въ ' + _st72.set + _tail72));
      window.__zaharTail11 = true;
      if (_askS72) return femizeOut(fill('Солнце ' + _when72 + ' (' + _st72.date + ') ' + _vS72 + ' въ ' + _st72.set + _tail72));
      window.__zaharTail11 = true;
      return femizeOut(fill('Солнце ' + _when72 + ' (' + _st72.date + ') ' + _vR72 + ' въ ' + _st72.rise + _tail72));

    }
    /* №113 ч.2-1в: товары Тихона — и безъ предварительного упоминанія дяди, на верхнемъ уровне функции */
    if ((/(?:стру[яе]\s*бобра|бобров[уаяо]|желч|мускус|мум[іи]е|кабарг|мясн[оа][йе]\s+ряд)/i.test(nq) && !/самовар|желчнок/.test(nq)) || (/(?:^|[^а-я])тихон/i.test(nq) && /(?:продает|продаёт|торгует|снабжает|(?:^|[^а-я])товар)/i.test(nq) && !/(?:^|[^а-яёіѣ])(?:гд[еѣ]|куда)(?=$|[^а-яёіѣ])/i.test(nq))) { /* №114-3.1б: Тихонъ «что продаетъ» — къ дарам тайги; №117-4b3: «гдѣ Тихонъ» — въ стража 71 */
      awaitingJob = false; window.__zaharTikhon72 = (window.__zaharTurn59e || 0);
      return femizeOut(fill('Товары его, {N}, дары тайги: струя бобра — по женскимъ недугамъ почитается, желчь медвѣжья, мускусъ кабарги, муміе алтайское. Кому что надобно — самъ подскажетъ и не втридорога.'));
    }
    /* №72: нить Тихона — товары и «гдѣ онъ», въ теченіе двухъ ходовъ */
    var _tt72 = (window.__zaharTurn59e || 0);
    var _th72 = window.__zaharTikhon72 || 0;
    if (_th72 != null && (_tt72 - _th72) <= 2) {
      if (/товар/.test(nq)) {
        awaitingJob = false; window.__zaharTikhon72 = _tt72;
        return femizeOut(fill('Товары его, {N}, дары тайги: струя бобра — по женскимъ недугамъ почитается, желчь медвѣжья, мускусъ кабарги, муміе алтайское. Кому что надобно — самъ подскажетъ и не втридорога.'));
      }
      if (/(^|[^а-я])он([^а-я]|$)/.test(nq) && /(?:(?:^|[^а-я])(где|когда|искат))/.test(nq)) {
        awaitingJob = false; window.__zaharTikhon72 = _tt72;
        return femizeOut(fill('Самъ нынче гдѣ на промыслѣ, а ежели въ городѣ — то въ трактирѣ, либо на Старомъ базарѣ въ мясномъ ряду, {N}.'));
      }
    }
    /* №72: какъ трактиръ зовется — морзе, въ любомъ порядкѣ словъ */
    if (/трактир/.test(nq) && /(зовет|называет|назван)/.test(nq)) {
      awaitingJob = false;
      return femizeOut(fill(pick(LORE.traktir)));
    }
    /* «кто такой звѣръ» — статья, а не Семенъ съ усами */
    /* №155: «что за косуля» — звѣрiя статья прежде лексикона */
    if (/что\s+за/.test(nq)) {
      var _bw155 = null;
      try { _bw155 = beastWord70(mq) || beastWord70(nq); } catch (eB155) { _bw155 = null; }
      if (_bw155) { awaitingJob = false; try { window.zaharBeastMemo119(_bw155); } catch (eBMa119) {} return femizeOut(fill(BEAST_WHO70[_bw155])); }
    }

    if (/кто так[а-яё]+/.test(nq)) {
      var _bw71 = null;
      try { _bw71 = beastWord70(mq) || beastWord70(nq); } catch (eBW71) { _bw71 = null; }
      if (_bw71) { awaitingJob = false; try { window.zaharBeastMemo119(_bw71); } catch (eBMb119) {} return femizeOut(fill(BEAST_WHO70[_bw71])); }
      if (/(?:(?:^|[^а-я])тихон)/.test(nq)) { awaitingJob = false; window.__zaharTikhon72 = (window.__zaharTurn59e || 0);
        return femizeOut(fill('Тихонъ Дмитріевичъ — мой старшій товарищъ, {N}: знатный промысловикъ да разсказчикъ разныхъ исторій. Ежели нужна медвѣжья желчь или мускусъ кабарги — то у него всегда можно купить.'));
      }
      if (/семен/.test(nq)) return null; /* Семена — кастому, какъ прежде */
      var _xw = '';
      /* №127: ять и еръ въ захватѣ — «язь» и «Обь» не отваливаются; длина по сырой словѣ */
      var _xm71 = nq.match(/кто так[а-яё]+\s+([а-яёъь]+)/);
      var _xwRaw71 = '';
      if (_xm71) { _xwRaw71 = _xm71[1].toLowerCase().replace(/ё/g, 'е'); _xw = _xwRaw71.replace(/[ъь]/g, ''); }
      var _inDict = false; var _d71e = null;
      try {
        var _D71 = (typeof ZAHAR_DICT_FILE !== 'undefined' && ZAHAR_DICT_FILE && ZAHAR_DICT_FILE.length) ? ZAHAR_DICT_FILE : (window.ZAHAR_DICT_FILE || null);
        if (_D71 && _xw && (_xw.length >= 3 || _xwRaw71.length >= 3)) {
          var _cands71 = []; var _D127 = [];
          for (var _di71 = 0; _di71 < _D71.length; _di71++) {
            var _e71 = _D71[_di71];
            if (_e71 && _e71.w) {
              var _dw71 = String(_e71.w).toLowerCase().replace(/ё/g, 'е').replace(/[ъь]/g, '');
              if (_dw71 === _xw) { _D127 = [[_e71, _dw71]]; break; }
              _D127.push([_e71, _dw71]);
            }
          }
          /* №127: точное совпаденіе прежде корня — «боръ» не отвѣчаетъ боровикомъ */
          if (_D127.length === 1) { _inDict = true; _d71e = _D127[0][0]; }
          if (!_inDict) {
            for (var _dj71 = 0; _dj71 < _D127.length; _dj71++) {
              var _e71c = _D127[_dj71][0], _dw71c = _D127[_dj71][1];
              /* мн. число и падежи: словарное слово — начало гостинаго («промысловики») */
              if (_xw.indexOf(_dw71c) === 0 && /(ы|и|а|я|у|е|ю|ой|ом|ем|ах|ами|ями|ов|ев|ая|ий|ые|ие)$/.test(_xw.slice(_dw71c.length))) { _inDict = true; _d71e = _e71c; break; }
              /* обрезанное слово — спорное, переспросъ по чину №124 */
              if (_dw71c.indexOf(_xw) === 0 && _xw.length >= 3) _cands71.push(String(_e71c.w));
            }
          }
          if (!_inDict && _cands71.length) {
            awaitingJob = false;
            return femizeOut(fill(['Позвольте уточнить, {N}: вы о «{W}» спрашивали али о чемъ иномъ? Слово цѣликомъ назовите — статью скажу.', 'Не понялъ въ точности, {N}: въ тетрадкѣ моей есть статья про «{W}» — о ней речь али о другомъ словѣ?', 'Уточните, {N}: «{W}» ли васъ интересуетъ? По цѣлому имени растолкую — тетрадка не врѣтъ.'][Math.floor(Math.random() * 3)]).replace('{W}', _cands71[0]));
          }
        }
      } catch (eD71) {}
      if (!_inDict) {
        awaitingJob = false;
        return femizeOut(fill('Такого не ведаю, {N}: въ тетрадкахъ моихъ о семъ не записано. Ежели звѣръ — спросите «кто такой медвѣдь», статью скажу; ежели человѣкъ — представьте сами, послушаю.'));
      }
      /* №126: статья найдена — выдаю ея, а не пропускаю въ рыбью дверь */
      if (_d71e && typeof zaharFishOf === 'function') {
        try {
          var _f71 = zaharFishOf(_shM || nq);
          if (!_f71) {
            awaitingJob = false;
            return femizeOut(fill(String(_d71e.b || '') + (_d71e.d ? ' ' + _d71e.d : '')));
          }
        } catch (eF71) {}
      }
      return null;
    }
    /* гдѣ искать Тихона — трактиръ да Старый базаръ */
    /* №117-4b2: голый вопросъ «гдѣ Тихонъ» — канонъ по границамъ кириллицы */
    if (/(?:^|[^а-яёіѣ])тихон/i.test(nq) && /(?:^|[^а-яёіѣ])(?:гд[еѣ]|куда|на\s+каком\s+(?:базар|рынк)|в\s+каком\s+ряд)(?=$|[^а-яёіѣ])/i.test(nq)) {
      awaitingJob = false; window.__zaharTikhon72 = (window.__zaharTurn59e || 0);
      return femizeOut(fill('Ежели Тихонъ Дмитріевичъ не на промыслѣ, то найти его можно либо въ трактирѣ, либо на Старомъ базарѣ въ мясномъ ряду — тамъ онъ свои товары продаетъ, {N}.'));
    }
    /* намеренье пользователя: «пойду на рыбалку» — пожелаю дѣлу удачи (№72: и безъ «завтра») */
    if (/(?:(?:^|[^а-я])(пойду|иду|собираюсь|направляюсь|соберу|поуду))/.test(nq) &&
        /(рыбалк|удочк|на рыб)/.test(nq) &&
        !/пойдем|пошли|сходим|вместе/.test(nq)) {
      awaitingJob = false; lastTopic59 = 'fish'; lastTopicTick59 = (window.__zaharTurn59e || 0); try { window.__zaharInvite59 = { t: 'fish', tick: (window.__zaharTurn59e || 0) }; } catch (eInvF59) {}
      return femizeOut(fill('Съ Богомъ на Обь, {N}: снасть наведите съ вечера, червяка на рынкѣ прикупите. По холоду налимъ ночами на живца беретъ, окунь да ершъ у дна вяжутся. Не хвоста ни чешуи вамъ, {N}, — и уха въ котелкѣ будетъ по первому разряду!'));
    }
    /* отецъ и мать — по имени и отчеству */
    if (/кто\s+(?:тво|ваш)[а-яёѣ]*\s+(?:отец|отца|батюшк|отц)|как\s+зовут\s+(?:твоего|вашего|твой|ваш)?\s*отца?|твоего\s+отца|твой\s+отец/i.test(nq)) {

      awaitingJob = false;
      return femizeOut(fill(pick(FATHER)));
    }
    if (/кто\s+(твоя|ваша)\s+(мать|матушка|мама)|как\s+зовут\s+(?:тво[яю]|ваш[ау])?\s*(?:мам[уае]|матер|матушк)|твоей\s+матери|твоя\s+мат|твоя\s+мам|как\s+зовут\s+е[ея](?=[\s?!.]|$)/.test(nq)) {
      awaitingJob = false;
      return femizeOut(fill(pick(MOTHER)));
    }
    return null;
  }

  /* ===== №73 (21.11.2026): стражъ-73 — очередь новостей (одна за ход), сезонный
     пулъ по мѣсяцу и настоящему градусу (ZAHAR_SKY_INFO.temp), нить Тихона, «еще»
     по-новому (везъ \b — на кириллицѣ не работаетъ), редкое имя съ переспросомъ,
     отчество, соцпулы грусть/страх/одиночество. Отвѣчаетъ прежде №71. ===== */
  var Z73_COMMON = (window.ZAHAR_SHELVES && window.ZAHAR_SHELVES.Z73_COMMON) || [];
  var Z73_F = (window.ZAHAR_SHELVES && window.ZAHAR_SHELVES.Z73_F) || [];
  var Z73_RARE_ASK = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.Z73_RARE_ASK) || [];
  /* №62: глаголы и служебныя словеса — въ буферъ имени не попадаютъ */
  var Z73_STOP_NAME = /^(новост|в[еѣ]ст|слышно|погод|помнишь|помню|помните|работаю|работал|пойдем|пойду|пойдемте|пошли|куплю|купим|купите|покажи|расскажи|разскажи|растолкуй|объясни|придумай|спой|напиши|запиши|забудь|забудьте|скажи|отвечай|проверка|здравствуй|здравствуйте|привет|спасибо|прощай|сегодня|завтра|вчера|сейчас|потом|когда|сколько|куда|зачем|почему|да|нет|ага|ошибка|как|что|какое|какой|какая|имя|знаешь|знаете|меня|зовут|тебя|вас|тебе|вам|скажи|скажите|помнишь|прода[её]тъ?|торгуетъ?|говоритъ?|пишетъ?|ходитъ?|сидитъ?|стоитъ?|идетъ?|идётъ?|пошелъ?|пошёлъ?|живетъ?|живётъ?|работаетъ?|служитъ?|ловитъ?|клю[её]тъ?|беретъ?|берётъ?|делаетъ?|знаетъ?|можетъ?|хочетъ?|любитъ?|спитъ?|естъ?|пьетъ?|пьётъ?|домохозяйк|хозяинъ?|хозяйк|инженер|учител|врач|доктор|студент|рабоч|служащ|пенсионер|мам|отец)$/i; /* №117-4c */
  var _nameStop166 = function (w) { /* №166: единый источникъ правды — Z73_STOP_NAME + каноническій window.ZAHAR_NAME_STOP */
    var _lw = String(w || '').toLowerCase().replace(/ё/g, 'е').replace(/ъ/g, '');
    if (Z73_STOP_NAME.test(_lw)) return true;
    try { var _cns166 = window.ZAHAR_NAME_STOP; if (_cns166 && _cns166[_lw]) return true; } catch (eC7166) {}
    return false;
  };
  /* №114-3.7а: пулы Z73_TIH и Z73_TIH_DONE сняты (мёртвые, ссылокъ нѣтъ) */
  var Z73_EXH = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.Z73_EXH) || [];
  var Z73_GRUST = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.Z73_GRUST) || [];
  var Z73_STRAH = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.Z73_STRAH) || [];
  var Z73_ODIN = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.Z73_ODIN) || [];
  var Z73_SEASON = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.Z73_SEASON) || [];
  function z73sky() { try { return (typeof window.ZAHAR_SKY_INFO === 'function') ? (window.ZAHAR_SKY_INFO() || null) : null; } catch (eSk73) { return null; } }
  function z73nextSeasonal(G) {
    var mo = (new Date()).getMonth() + 1;
    var sk = z73sky();
    var tp = (sk && typeof sk.temp === 'number') ? sk.temp : null;
    for (var i = 0; i < Z73_SEASON.length; i++) {
      var it = Z73_SEASON[i];
      if (G.used.indexOf(i) >= 0) continue;
      var ok = true;
      if (it.m) ok = (it.m[0] <= it.m[1]) ? (mo >= it.m[0] && mo <= it.m[1]) : (mo >= it.m[0] || mo <= it.m[1]);
      if (ok && it.t === 'frost') ok = (tp != null && tp <= -27);
      if (ok && it.t === 'hot') ok = (tp != null && tp >= 25);
      if (ok && it.t === 'ice') ok = (tp != null && tp < 0);
      if (ok) { G.used.push(i); return femizeOut(fill(String(it.s).replace(/\{T\}/g, (tp != null ? String(tp) : String(-30))))); }
    }
    return null;
  }
  function zaharGuard73Answer(q) {
    window.__zaharChatHandled155 = true; /* №155.2: отвѣтъ выдалъ chat — не brain */
    var nq = String(q || '').toLowerCase().replace(/ё/g, 'е').replace(/ѣ/g, 'е').replace(/[ъь]/g, '')
      .replace(/[іi]/g, 'и').replace(/[^а-я0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
    if (!nq) return null;
    var G = window.__zahar73 || (window.__zahar73 = { thread: null, left: 0, alt: 0, used: [], tikhN: 0, pending: null, mode: null, age: null, pendPat: null, pendTick: 0 });
    var words = nq.split(' ');
    var isMore = words.indexOf('еще') >= 0 || words.indexOf('еще') >= 0;
    var isNewsAsk = /(^| )(новост|что слышно|какие вести|что новенького)/.test(nq);
    /* смена темы гаситъ нить */
    if (!isMore && G.thread) { G.thread = null; G.left = 0; }
    /* №62: инверсія чинена — «не сударыня» значитъ сударь, «не сударь» значитъ сударыня */
    if (/я\s+не\s+судар/.test(nq)) {
      var _nm62 = /не\s+сударын/.test(nq);
      window.ZAHAR_USER_GENDER = _nm62 ? 'm' : 'f';
      return femizeOut(fill(_nm62
        ? 'Виноватъ: званіе перепуталъ. Буду звать васъ сударемъ — извольте, говорить стану какъ съ господиномъ.'
        : 'Виноватъ: званіе перепуталъ. Буду звать васъ сударыней — извольте, говорить стану какъ съ дамой.'));
    }
    /* №75: хворь — участливо, въ тетрадку не пишется, буферъ гасится */
                /* №155: голая «температура» безъ маркеровъ недуга — погода, не хворь */ if (/температур/.test(nq) && !/(?:у\s+меня|поднялас|высокая|жар|лихорад|боле|просты|озноб|зноб|нездоров)/.test(nq) && !/завтра|послезавтра|вчера|позавчера/.test(nq)) return answerTempShort(); /* №155; №159: завтра/вчера — мимо сегодня */
                if (/з[аиое][бп]ол|(?:(?:^|[^а-я])[бп]ол[еиао]|заболела|заболели|заболел|заболею)|болит|ломит|кашл|прост[уы]д|озноб|знобит|температур/.test(nq) && !/болот|(?:(?:^|[^а-я])пол[еи])/.test(nq) && !(/температур/.test(nq) && /(?:(?:^|[^а-я])вод|паводок|невод)|(?:(?:^|[^а-я])об[ьи])|(?:(?:^|[^а-я])рек|перекатам|перекатах|перекаты)/.test(nq)) && !/(улиц|погод|на дворе|снаружи)/.test(nq) && !/(какая|скольк|сколько)/.test(nq) && !(/температур/.test(nq) && /(?:завтра|вчера|сегодня|нынче|ныне|сейчас|теперь|на\s+градусник)/.test(nq))) {


      G.mode = null; G.pending = null; G.pendPat = null;
      /* эт.13 №81: консультативные медицинские вопросы — въ аптеку, не съ участіемъ */
      if (/(?:^|[^а-я])(?:как\s+леч[а-яё]*|чем\s+леч[а-яё]*|болит|болят|вылеч|лекарств|таблет|маз[а-яё]*\s+от|порошк[а-яё]*\s+от)/i.test(nq)) return femizeOut(fill(pick(APTEKA190)));
      return femizeOut(fill(pick(SICK_CARE)));
    }
    /* №75: званія и родъ — въ имя не записываются, полъ ставится */
    var _gv75 = /(?:^|[^а-я])я\s+(?:прост[оо]\s+)?(судар(?:ын[яи]|ин[яи])?|мужчин[ауы]|женщин[ауы]|дам[ау]|господ[аин]|бар[ин]ь?|парен[ь]?)(?=$|[^а-я])/.exec(nq);
    if (_gv75) {
      var _gf75 = /сударын|сударин|женщин|(?:(?:^|[^а-я])дам)/.test(_gv75[1]);
      window.ZAHAR_USER_GENDER = _gf75 ? 'f' : 'm';
      return femizeOut(fill(_gf75
        ? 'Помню, {A}: званіе ваше я записалъ — сударыня. Виноватъ, коль смутилъ.'
        : 'Помню, {A}: званіе ваше я записалъ — сударь. Виноватъ, коль смутилъ.'));
    }
    var _gs75 = genderStep46(nq);
    if (_gs75) return femizeOut(_gs75);
    /* №62а: одиночное имя въ ответъ на переспросъ отчества */
    if (G.pendPat && /^[а-я-]{2,}$/.test(nq) && !Z73_STOP_NAME.test(nq)) {
      var nm62 = (window.ZAHAR_PROFILE && typeof window.ZAHAR_PROFILE.capName15 === 'function') ? window.ZAHAR_PROFILE.capName15(nq) : (nq.charAt(0).toUpperCase() + nq.slice(1));
      window.ZAHAR_USER_NAME = nm62 + ' ' + G.pendPat;
      zaharSetGender74(nm62); /* №75: полъ по имени и при отчествѣ */
      G.pendPat = null; G.mode = null; G.pending = null;
      return femizeOut(fill('Запишу, {N}: теперь такъ и звать-величать.'));
    }
    /* подтвержденіе редкого имени */
    if (G.mode === 'rare' && G.pending) {
      /* №62: буфер живетъ два хода — чужая тема гаситъ переспросъ */
      if (((window.__zaharTurn59e || 0) - (G.pendTick || 0)) > 2) { G.mode = null; G.pending = null; }
      else if (/^(да|верно|так точно|именно|ага|записывай|точно)$/.test(nq)) {
        window.ZAHAR_USER_NAME = G.pending;
        zaharSetGender74(G.pending); /* №75: полъ по имени */
        G.mode = null; G.pending = null;
        return femizeOut(fill('{N} — записано въ тетрадку. Теперь депеши пойду по имени.'));
      }
      else if (nq === String(G.pending).toLowerCase()) {
        /* №74: имя повторено — это и есть согласіе, переспросъ не зацикливается */
        window.ZAHAR_USER_NAME = G.pending;
        zaharSetGender74(G.pending); /* №75: полъ по имени */
        if (typeof window.zaharSetName === 'function') { try { window.zaharSetName(G.pending); } catch (eRep62) {} }
        G.mode = null; G.pending = null;
        return femizeOut(fill('{N} — записано въ тетрадку. Теперь депеши пойду по имени.'));
      }
      if (/^(нет|не так|ошибка|не верно|неверно)$/.test(nq)) { G.mode = null; G.pending = null; return femizeOut(fill('Понимаю, оговорка. Какъ звать по правде?')); }
      /* посторонняя депеша — режим снят, ход дальше */
      G.mode = null; G.pending = null;
    }
    /* подтвержденіе отчества */
    if (G.mode === 'pat' && G.pending) {
      if (/^(да|верно|так точно|именно|ага|записывай|точно)$/.test(nq)) { G.mode = null; G.pending = null; return femizeOut(fill('Отлично, {N}. Такъ и буду звать — по отчеству.')); }
      if (/^(нет|не так|ошибка|не надо|неверно)$/.test(nq)) { G.mode = null; G.pending = null; return femizeOut(fill('Какъ скажете, {N} — останусь при имени.')); }
      G.mode = null; G.pending = null;
    }
    /* возрастъ въ стражѣ — для отчества */
    var mA73 = nq.match(/мне\s+(\d{1,2})\b/);
    if (mA73) G.age = +mA73[1];
    /* №62а: одиночное отчество — «мое отчество Юрьевичъ», «я Юрьевичъ» */
    var mPat62 = nq.match(/(?:мо[еи]\s*)?отчество\s+([а-я]+(?:вич|ович|евич|вна|евна|овна|ична))(?=$|[\s,.;!?])/) ||
                 nq.match(/(?:^|\s)я\s+([а-я]+(?:вич|ович|евич))\s*$/);
    if (mPat62) {
      var wPat62 = mPat62[1].charAt(0).toUpperCase() + mPat62[1].slice(1);
      wPat62 = wPat62.replace(/ревич$/, 'рьевич'); /* №74: нормалізація съѣла «ь» — возвращаю */
      if (window.ZAHAR_USER_NAME) {
        var _full62 = /\s/.test(window.ZAHAR_USER_NAME)
          ? window.ZAHAR_USER_NAME.replace(/\s+\S+$/, ' ' + wPat62)
          : (window.ZAHAR_USER_NAME + ' ' + wPat62);
        window.ZAHAR_USER_NAME = _full62;
        zaharSetGender74(_full62); /* №75: полъ по имени (отчество не мняетъ) */
        if (typeof window.zaharSetName === 'function') { try { window.zaharSetName(_full62); } catch (ePN62) {} }
        G.mode = null; G.pending = null; G.pendPat = null;
        return femizeOut(fill('Запишу, {N}: теперь такъ и звать-величать.'));
      }
      G.pendPat = wPat62; G.mode = null; G.pending = null;
      return femizeOut(fill('Отчество записалъ, но одного его мало, ' + (window.ZAHAR_USER_GENDER === 'f' ? 'сударыня' : 'сударь') + ': какъ звать-величать васъ целикомъ?'));
    }
    /* имя + отчество одной депешей */
    var mP = nq.match(/(?:меня зовут|зовут меня|^я)\s+([а-я-]+)\s+([а-я]+ич)(\s|$)/);
    if (mP) {
      var wFirst = mP[1], wPat = mP[2];
      wPat = wPat.replace(/ревич$/, 'рьевич'); /* №74: нормалізація съѣла «ь» — возвращаю */
      var isCommon = Z73_COMMON.indexOf(wFirst.toUpperCase()) >= 0;
      var endsL = /л$/.test(wFirst) && Z73_COMMON.indexOf(wFirst.toUpperCase()) < 0;
      if (!endsL) {
        var _wf15 = (window.ZAHAR_PROFILE && typeof window.ZAHAR_PROFILE.capName15 === 'function') ? window.ZAHAR_PROFILE.capName15(wFirst) : (wFirst.charAt(0).toUpperCase() + wFirst.slice(1).toLowerCase());
        window.ZAHAR_USER_NAME = _wf15;
        zaharSetGender74(_wf15); /* №75: полъ по имени */
        if (G.age != null && G.age >= 30) {
          G.pending = wPat.charAt(0).toUpperCase() + wPat.slice(1);
          G.mode = 'pat';
          return femizeOut(fill('{N}? Отчество величавое. Вамъ, ' + (window.ZAHAR_USER_GENDER === 'f' ? 'сударыня' : 'сударь') + ', какъ звать по отчеству — такъ и буду обращаться?'));
        }
        return null;
      }
    }
    /* редкое имя съ переспросомъ */
    var mN = nq.match(/(?:меня зовут|зовут меня)\s+([а-я-]{3,})/) || nq.match(/^я\s+([а-я-]{3,})$/);
    if (mN) {
      var w = mN[1];
      if (_nameStop166(w)) return null; /* №114+№166: вопросныя слова — не имена */
      var endsL2 = /л$/.test(w) && Z73_COMMON.indexOf(w.toUpperCase()) < 0;
      if (!endsL2) {
        var cap = (window.ZAHAR_PROFILE && typeof window.ZAHAR_PROFILE.capName15 === 'function') ? window.ZAHAR_PROFILE.capName15(w) : (w.charAt(0).toUpperCase() + w.slice(1).toLowerCase());
        if (Z73_COMMON.indexOf(w.toUpperCase()) >= 0) {
          try {
            var _prevNm73 = String(window.ZAHAR_USER_NAME || '').trim();
            if (_prevNm73 && _prevNm73.toLowerCase() !== String(cap).toLowerCase() && window.ZAHAR_PROFILE && typeof window.ZAHAR_PROFILE.rekeyFrom === 'function') window.ZAHAR_PROFILE.rekeyFrom(_prevNm73);
          } catch (eRk73) {}
          window.ZAHAR_USER_NAME = cap;
          try { if (window.__zaharPatTemp15 && String(window.ZAHAR_USER_NAME || '').indexOf(String(window.__zaharPatTemp15)) < 0) window.ZAHAR_USER_NAME = String(window.ZAHAR_USER_NAME || '').trim() + ' ' + String(window.__zaharPatTemp15); } catch (ePt15z73) {}
          try { if (typeof window.zaharSetName === 'function') window.zaharSetName(window.ZAHAR_USER_NAME); } catch (eSn73) {}
          zaharSetGender74(cap); /* №75: полъ по имени */
          /* №62а: отчество уже ждало въ буферѣ — сливаемъ */
          if (G.pendPat) {
            window.ZAHAR_USER_NAME = cap + ' ' + G.pendPat;
            zaharSetGender74(cap); /* №75: полъ по имени при слиянiи съ отчествомъ */
            G.pendPat = null;
            return femizeOut(fill('Запишу, {N}: теперь такъ и звать-величать.'));
          }
          return null;
        }
        if (_nameStop166(w)) { G.mode = null; G.pending = null; } /* №62+№166: глаголы — не имена */
        else if (zaharNameNear81(w)) {
          /* №81: имя съ опечаткой — предлагаю ходовое съ списковъ */
          var _nearCap81 = zaharNameNear81(w);
          _nearCap81 = _nearCap81.charAt(0).toUpperCase() + _nearCap81.slice(1);
          G.pending = _nearCap81; G.mode = 'rare';
          G.pendTick = (window.__zaharTurn59e || 0);
          return femizeOut(fill('Имени «' + cap + '» въ спискахъ нашихъ нѣтъ, {N} — не «' + _nearCap81 + '» ли васъ звать? Подтвердите — запишу.'));
        }
        else {
          G.pending = cap; G.mode = 'rare';
          G.pendTick = (window.__zaharTurn59e || 0);
          var ask73 = __zDeck156(Z73_RARE_ASK);
          return femizeOut(fill(ask73.replace(/\{X\}/g, cap)));
        }
      }
    }
    /* соцпулы */
    if (/(грустно|скучно|тоскую|хандра|грустить)/.test(nq)) return femizeOut(fill(__zDeck156(Z73_GRUST)));
    if (/(?:(?:^|[^а-я])(страшно|боюсь|страх|испугался|пугает))/.test(nq)) return femizeOut(fill(__zDeck156(Z73_STRAH)));
    if (/(одиноко|никого нет|совсем один|один я)/.test(nq)) return femizeOut(fill(__zDeck156(Z73_ODIN)));
    /* «еще» — по нити */
    if (isMore) {
      /* №113 ч.2-1а: нить Тихона сънята — товары дяди Тихона отнынѣ въ zaharGuard71Answer */
      if (G.thread === 'news') {
        G.alt++; G.left--;
        var sItem = null, bItem = null;
        try { bItem = (typeof newsPool71 === 'function') ? newsPool71() : null; } catch (eN73) { bItem = null; }
        sItem = (G.alt % 2 === 1) ? z73nextSeasonal(G) : null;
        var rep73 = sItem || (bItem ? femizeOut(fill(String(bItem))) : null);
        if (!rep73 || G.left <= 0) { G.thread = null; G.left = 0; return femizeOut(fill(__zDeck156(Z73_EXH))); }
        return rep73;
      }
      return null; /* нити нѣтъ — нить чужая, к мозгу */
    }
    /* №113 ч.2-1б: открытие нити Тихона сънято */
    /* новости открывают нить, первая — к мозгу */
    if (isNewsAsk) { G.thread = 'news'; G.left = 8; return null; }
    return null;
  }

  /* === мостъ клева (74) и смотритель погоды (75) — общая редакція === */
  var K74 = (window.ZAHAR_K74 = window.ZAHAR_K74 || { data: null, ts: 0, lastAsk: 0 });
  var W75 = (window.ZAHAR_W75 = window.ZAHAR_W75 || { data: null, ts: 0 });
     var WXN = (window.ZAHAR_WXN = window.ZAHAR_WXN || { data: null, ts: 0 });
  /* №110 п.1: экспортъ клёвого моста въ окно — pre103 и внешніе слои читаютъ черезъ window (K74 въ этомъ IIFE невидимъ извнѣ) */
  try { window.ZAHAR_K74 = K74; window.zaharKlevDataGrab103 = zaharKlevDataGrab103; window.zaharKlevPrefetch = zaharKlevPrefetch; } catch (eExp110k) {}
  /* №111 п.1: синхронный grab при инициализации — полка наполняется до fetch */
  try { zaharKlevDataGrab103(); } catch (eBoot111k) {}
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
  /* №136: мосты архива на окно — верхній ярусъ зоветъ ихъ голымъ именемъ, сквозъ скоуп оно доходитъ только черезъ окно */
  try { window.zaharWxArchGet107 = zaharWxArchGet107; window.zaharWxArchPut107 = zaharWxArchPut107; } catch (eBr136a) {}
  try { window.zaharWxRefresh75 = zaharWxPrefetch; window.zaharWxDays75 = function () { try { return (W75 && W75.data) ? W75.data : null; } catch (eBr136b) { return null; } }; } catch (eBr136c) {}
  function zaharWxArchToday107() {
    /* №118 Блок5.1: ключъ архива по UTC+7 (Барнаулъ) */
    var _n = new Date(Date.now() + 7 * 3600000), _p = function (x) { return ('0' + x).slice(-2); };
    return _n.getUTCFullYear() + '-' + _p(_n.getUTCMonth() + 1) + '-' + _p(_n.getUTCDate());
  }
  function zaharWxNowPrefetch() {
    var now = Date.now();
    if (WXN.data && now - WXN.ts < 10 * 60 * 1000) return;
    try {
      fetch('/data/wxnow.json?_=' + now).then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      }).then(function (d) {
        if (d && typeof d.t === 'number') { try { if (typeof d.ws === 'number' && d.ws > 15) d.ws = Math.round((d.ws / 3.6) * 10) / 10; } catch (eWs137) {} /* №137: км/ч → метры, какъ въ forecast.json */ WXN.data = d; WXN.ts = now; zaharWxArchPut107(zaharWxArchToday107(), { t: d.t, pressure: (typeof d.pressure === 'number') ? d.pressure : null, hum: (d.hu != null) ? d.hu : null, ws: (d.ws != null) ? d.ws : null, wtext: null }); } /* №107 п.3: архив за сегодня */
      }).catch(function () {});
    } catch (eWNp) {}
  }


  function z74canon(x) {
    return String(x || '').toLowerCase().replace(/ё/g, 'е').replace(/ѣ/g, 'е')
      .replace(/і/g, 'и').replace(/[ъь]/g, '');
  }

  var Z74_ACC_DOW = { 'воскресенье': 'воскресенье', 'понедельник': 'понедѣльникъ', 'вторник': 'вторникъ', 'среда': 'среду', 'четверг': 'четвергъ', 'пятница': 'пятницу', 'суббота': 'субботу' };
  var Z74_MONGEN = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];



  /* №129 (18.12.2026): стражъ свежести полокъ клёва — сводка дѣйствуетъ на день, на который составлена.
     ISO «год-месяц-день», «день.месяцъ» и «день.месяцъ.годъ»; датъ нетъ вовсе — полку устаревшей не объявляемъ */
  function _klevToday129(d129) {
    try {
      if (!d129) return true;
      var _dd129 = (d129.date && typeof d129.date === 'string') ? d129.date : null;
      if (!_dd129) return true;
      var _p129 = String(_dd129).split(/[-.]/);
      var _y129 = null, _m129 = null, _da129 = null;
      if (_p129.length >= 3 && +_p129[0] >= 1 && +_p129[0] <= 2999 && +_p129[1] >= 1 && +_p129[1] <= 12 && +_p129[2] >= 1 && +_p129[2] <= 31) { _y129 = +_p129[0]; _m129 = +_p129[1]; _da129 = +_p129[2]; }
      else if (_p129.length === 2 && +_p129[0] >= 1 && +_p129[0] <= 31 && +_p129[1] >= 1 && +_p129[1] <= 12) { var _t129 = new Date(); _y129 = _t129.getFullYear(); _m129 = +_p129[1]; _da129 = +_p129[0]; }
      if (_y129 === null || _m129 === null || _da129 === null) return true;
      var _td129 = new Date();
      return (_y129 === _td129.getFullYear() && _m129 === _td129.getMonth() + 1 && _da129 === _td129.getDate());
    } catch (eK129) { return true; }
  }
  /* №103 п.1: готовые данные клёва изъ всѣхъ источниковъ на страницѣ */
  function zaharKlevDataGrab103() {
    if (K74.data && K74.data.days && K74.data.days.length && _klevToday129(K74.data)) return true;
    try {
      if (window.ZAHAR_K74 && window.ZAHAR_K74.data && window.ZAHAR_K74.data.days && window.ZAHAR_K74.data.days.length && _klevToday129(window.ZAHAR_K74.data)) { K74.data = window.ZAHAR_K74.data; K74.ts = Date.now(); return true; }
    } catch (eKg102a) {}
    try {
      var _gk103 = window.ZAHAR_KLEV;
      if (_gk103) {
        if (!(_gk103.days && _gk103.days.length) && _gk103.length) _gk103 = { days: _gk103 };
        if (_gk103.days && _gk103.days.length && _klevToday129(_gk103)) { K74.data = _gk103; K74.ts = Date.now(); return true; }
      }
    } catch (eKg102b) {}
    try {
      var _ls103 = localStorage.getItem('barnaul-klev') || localStorage.getItem('zahar_klev');
      if (_ls103) {
        var _d103 = JSON.parse(_ls103);
        if (Array.isArray(_d103) && _d103.length) _d103 = { days: _d103 };
        if (_d103 && _d103.days && _d103.days.length && _klevToday129(_d103)) { K74.data = _d103; K74.ts = Date.now(); return true; }
      }
    } catch (eKg102c) {}
    try {
      var _ls111 = localStorage.getItem('zahar_klev_cache');
      if (_ls111) {
        var _d111 = JSON.parse(_ls111);
        if (Array.isArray(_d111) && _d111.length) _d111 = { days: _d111 };
        if (_d111 && _d111.days && _d111.days.length && _klevToday129(_d111)) { K74.data = _d111; K74.ts = Date.now(); return true; } /* №111 п.1: синхронный кэшъ */ /* №111 п.1: синхронный кэшъ */
      }
    } catch (eKg111a) {}
    return false;
  }
  function zaharKlevPrefetch() {
    var now = Date.now();
    if (K74.data && now - K74.ts < 10 * 60 * 1000) return;
    try { if (zaharKlevDataGrab103()) return; } catch (eKg102d) {}
    /* №109 п.1: прошлую неудачу не помнимъ — грузим всегда, съ ангажементомъ кэша (?t=) */
    var _fk109 = function (u) { return fetch(u).then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }); };
    try {
      K74.promise = _fk109('/data/klev.json?t=' + now)
        .catch(function () { return _fk109('data/klev.json?t=' + now); })
        .then(function (d) { if (d && d.days && d.days.length) { K74.data = d; K74.ts = Date.now(); try { localStorage.setItem('zahar_klev_cache', JSON.stringify(d)); } catch (eLS111) {} } return d; }) /* №111 п.1: синхронный кэшъ въ localStorage */
        .catch(function () { K74.promise = null; return null; });
      return K74.promise; /* №111 п.1: обещаніе отдаётся наружу */
    } catch (eK74p109) { K74.promise = null; }
    return null;
  }

  function zaharWxPrefetch() {
    var now = Date.now();
    if (W75.data && now - W75.ts < 10 * 60 * 1000) return;
    try {
      fetch('/data/forecast.json?_=' + now).then(function (r) { /* №137: антикэшъ — вёдомость не читается по старой записи */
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
      }).catch(function () {});
    } catch (eW75p) {}
  }



function zaharKlevReply(){ /* шимъ №172: движокъ вынесенъ въ модуль */
  try {
    if (typeof window.zaharKlevReply === 'function') return window.zaharKlevReply.apply(null, arguments);
  } catch (eSh172) {}
  return null; }
function zaharFishReply(){ /* шимъ №172: движокъ вынесенъ въ модуль */
  try {
    if (typeof window.zaharFishReply === 'function') return window.zaharFishReply.apply(null, arguments);
  } catch (eSh172) {}
  return null; }
function z74kshort(){ /* шимъ №172: движокъ вынесенъ въ модуль */
  try {
    if (typeof window.z74kshort === 'function') return window.z74kshort.apply(null, arguments);
  } catch (eSh172) {}
  return null; }
function z74accOf(){ /* шимъ №172: движокъ вынесенъ въ модуль */
  try {
    if (typeof window.z74accOf === 'function') return window.z74accOf.apply(null, arguments);
  } catch (eSh172) {}
  return null; }
function z74genderOf(){ /* шимъ №172: движокъ вынесенъ въ модуль */
  try {
    if (typeof window.z74genderOf === 'function') return window.z74genderOf.apply(null, arguments);
  } catch (eSh172) {}
  return null; }


   
  /* === №122 (3.12.2026): страж служебныхъ депешъ прежде слоевъ — сменщикъ, смѣна по времени
     сутокъ (утро/день: до вечера; вечеръ/ночь: до утра — ночная дежурка), ружье-даръ (вежливый
     отказъ — копилка къ Пасхѣ), «повтори» (повтор последней реплики), лѣдъ по iceInfo (сводка №117),
     нить разговора: ответъ на вопросъ Захара («казенная или своя», «какъ служба ваша») не рвется
     въ словарь. Вечерніе и ночные пулы — черновики, на утвержденіе. === */
  var SERVICE122_K = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.SERVICE122_K) || []; /* №158: разгрузка SERVICE122_K — пул въ phrases */
  var SERVICE122_S = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.SERVICE122_S) || []; /* №158: разгрузка SERVICE122_S — пул въ phrases */
  var SERVICE122_ACK = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.SERVICE122_ACK) || []; /* №158: разгрузка SERVICE122_ACK — пул въ phrases */
  var SMEN122_D = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.SMEN122_D) || []; /* №158: разгрузка SMEN122_D — пул въ phrases */
  var SMEN122_M = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.SMEN122_M) || []; /* №158: разгрузка SMEN122_M — пул въ phrases */
  var SMEN122_E = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.SMEN122_E) || []; /* №158: разгрузка SMEN122_E — пул въ phrases */
  var SMEN122_N = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.SMEN122_N) || []; /* №158: разгрузка SMEN122_N — пул въ phrases */
  var GUN122_GIFT = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.GUN122_GIFT) || []; /* №158: разгрузка GUN122_GIFT — пул въ phrases */
  /* №114-3.7в: пулъ REP122_W снятъ (мёртвый, ссылокъ нѣтъ) */
  var ICE122_T = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.ICE122_T) || []; /* №158: разгрузка ICE122_T — пул въ phrases */
  function zaharService122(nq) {
    var s = String(nq || '').toLowerCase().replace(/ё/g, 'е').replace(/[ъ]/g, '');
    if (!s.trim()) return null;
    var th = window.__zaharThread122;
    if (th && th.k === 'service' && (Date.now() - th.t) < 15 * 60 * 1000 && s.split(/\s+/).length <= 4 && s.indexOf('?') < 0) {
      var rp122 = null;
      if (/^казен/.test(s)) rp122 = __zDeck156(SERVICE122_K);
      else if (/^сво/.test(s)) rp122 = __zDeck156(SERVICE122_S);
      else if (/^(работаю|норм|порядк|хорошо|не жалуюсь|как обычно|все хор|все хорош)/.test(s)) rp122 = __zDeck156(SERVICE122_ACK);
      if (rp122) {
        window.__zaharThread122 = { k: 'service', t: Date.now(), n: (th.n || 0) + 1 };
        try { console.info('[№122] нить разговора продолжена (съ шага', (th.n || 0), 'на', (th.n || 0) + 1, ')'); } catch (eLog122) {}
        return fill(rp122);
      }
    }
    if (window.__zaharThread122 && (Date.now() - window.__zaharThread122.t) >= 15 * 60 * 1000) window.__zaharThread122 = null;
    if (/^(повтори|повторите|повторить)(?:\s|$)|^еще\s+раз\s+(?:то\s+же|последнее|последн)|^скажи\s+еще\s+раз/.test(s)) {
      var last122 = window.__zaharLastGoodOut151 || window.__zaharLastCore11 || window.__zaharLastOut11 || ''; /* №151: добротный выходъ прежде */
      if (last122) { try { window.zaharStamp121('repeat'); } catch (eS146r) {} try { if (window.__zaharTopicCtx102) { window.__zaharTopicCtx102.ts = Date.now(); window.__zaharTopicCtx102.turn = (window.__zaharTurn59e || 0); } window.__zaharTopicCtx152Keep = (window.__zaharTopicCtx102) ? { topic: window.__zaharTopicCtx102.topic, sub: window.__zaharTopicCtx102.sub } : null; } catch (eRep152) {} window.__zaharTail11 = true; return String(last122); }
      return fill('Повторять нечего, {N}: лента пуста, вы только на линию встали.');
    }
    if (/сменщик/.test(s)) return fill(__zDeck156(SMEN122_D));
    if (/когда.{0,24}см[е]н|см[е]н.{0,24}(сдадишь|сдашь|конч)|когда.{0,16}(освободишься|свободен)/.test(s)) {
      var hh122 = new Date().getHours();
      var pool122 = (hh122 >= 6 && hh122 < 17) ? SMEN122_M : (hh122 >= 17 && hh122 < 23) ? SMEN122_E : SMEN122_N;
      return fill(__zDeck156(pool122));
    }
    if (/(?:^|[^а-я])(дам|дарю|подарю|подарить|даром|въ дар|в дар|куплю|купим).{0,28}(руж|оруж)|руж.{0,28}(дам|дарю|подарю|подарить|куплю|купим)/.test(s)) {
      return fill(__zDeck156(GUN122_GIFT));
    }
    if (/(?:(?:^|[^а-я])л[е]д|обледенел|последнему|вслед)|льд/.test(s) && /(?:(?:^|[^а-я])оби)|обь|(?:(?:^|[^а-я])об[е])|(?:(?:^|[^а-я])р[е]к|перекатам|перекатах|перекаты)|сколько|(?:(?:^|[^а-я])какой)|какая|встал|толщин|меря/.test(s)) {
      try {
        if (window.ZAHAR_K74 && window.ZAHAR_K74.data) {
          var ice122 = window.ZAHAR_K74.data.iceInfo || (window.ZAHAR_K74.data.days && window.ZAHAR_K74.data.days[0] && window.ZAHAR_K74.data.days[0].ice) || null;
          if (ice122 && ice122.h != null) {
            var H122 = String(Math.round(ice122.h)) + ' смъ';
            var SN122 = (ice122.snow != null) ? ('снѣга поверху около ' + Math.round(ice122.snow) + ' ' + zaharCmWord127(Math.round(ice122.snow)) + '.') : '';
            var O122 = (ice122.o2 === 'poor') ? 'кислородъ подъ льдомъ скудѣетъ — рыба вялая, тънко беретъ.' : ((ice122.o2 === 'weak') ? 'подъ льдомъ воздуха вполовину — рыба беретъ неохотно.' : 'воздуху подо льдомъ хватаетъ — рыба дышитъ свободно.');
            return fill(__zDeck156(ICE122_T)).replace('{H}', H122).replace('{SN}', SN122).replace('{O}', O122);
          }
        }
      } catch (eIce122) {}
      return null;
    }
    return null;
  }
  window.zaharService122 = zaharService122;
  /* №126: словотолкованіе прежде рыбьей двери — «кто таковой промысловикъ» есть статья личнаго словаря */
  window.zaharDictArticle126 = function (_nq126) {
    try {
      /* №147: счетные вопросы («сколько...») въ словарную дверь не идутъ */
      if (/(?:^|[^а-я])(?:сколько|сколко|сколь)(?:$|[^а-я])/i.test(String(_nq126 || ''))) return null;
      /* №127: формы растолкуй/что такое/что это въ словарной дверѣ; ять и еръ въ захватѣ */
      var _m126 = String(_nq126 || '').match(/(?:кто так[а-яё]+|что так(?:о[еи]|имъ)?|что это(?: так[а-яё]+)?|растолкуй|объясни)\s+([а-яёъь]+)/);
      var _r126 = _m126 ? _m126[1].toLowerCase().replace(/ё/g, 'е').replace(/ѣ/g, 'е') : '';
      var _w126 = _r126.replace(/[ъь]/g, '');
      /* №146: вольная форма вопроса — «про опята», «фельдшер кто такой», «обо городе» — чистка прежде словаря */
      if (!_r126) {
        var _cl146 = String(_nq126 || '').toLowerCase().replace(/ё/g, 'е').replace(/ѣ/g, 'е');
        _cl146 = _cl146.replace(/[.,!?;:—-]+$/g, '').trim();
        _cl146 = _cl146.replace(/(?:^|\s)(?:кто|что)\s+(?:так(?:о[еи]|имъ)?|это)(?:\s+так[а-яё]+)?/gi, ' ');
        _cl146 = _cl146.replace(/(?:^|\s)(?:растолкуй|объясни|расскажи|расскажите)\s+/gi, ' ');
        _cl146 = _cl146.replace(/(?:^|\s)(?:про|обо|об)\s+/gi, ' ');
        _cl146 = _cl146.replace(/(?:^|\s)и\s+/gi, ' ');
        _cl146 = _cl146.replace(/[ъь]/g, '').replace(/\s+/g, ' ').trim();
        var _cand146 = _cl146.split(/\s+/).filter(function (c146) { return c146.length >= 3; });
        if (_cand146.length) { _r126 = _cand146[_cand146.length - 1]; _w126 = _r126; }
      }
      /* №147: трактиръ — къ статьѣ только строгая форма (что такое/что значитъ слово трактиръ) */
      if (/трактир/.test(_r126) || /трактир/.test(_w126)) {
        if (!/(?:что\s+так(?:о[еи]|имъ)?|что\s+это|что\s+значит)\s+(?:слово\s+)?трактир/i.test(String(_nq126 || ''))) return null;
      }
      /* №145: «опята» — къ статьѣ гриба */
      if (/^опят[аыуе]?$/.test(_r126) || /^опят[аыуе]?$/.test(_w126)) { _r126 = 'опенок'; _w126 = 'опенок'; }
      /* №164: голые «был/была/было/были» — не словарная статья (защита «ВЧЕРА КАКОЙ БЫЛ») */
      if (/^(?:был|была|было|были)$/.test(_r126) || /^(?:был|была|было|были)$/.test(_w126)) return null;
      if (!_w126 || (_w126.length < 3 && _r126.length < 3)) return null;
      /* №127: рыбы — сводкѣ клёва, не словарной статѣ */
      try { if (typeof FISH_P101 !== 'undefined' && FISH_P101 && (FISH_P101[_r126] || FISH_P101[_w126])) return null; } catch (eF126) {}
      var _D126 = (typeof ZAHAR_DICT_FILE !== 'undefined' && ZAHAR_DICT_FILE && ZAHAR_DICT_FILE.length) ? ZAHAR_DICT_FILE : (window.ZAHAR_DICT_FILE || null);
      if (!_D126) return null;
      var _E127 = [];
      for (var _i126 = 0; _i126 < _D126.length; _i126++) {
        var _e126 = _D126[_i126];
        if (_e126 && _e126.w) {
          var _dw126 = String(_e126.w).toLowerCase().replace(/ё/g, 'е').replace(/ѣ/g, 'е').replace(/[ъь]/g, '');
          if (_dw126 === _w126) return _e126;
          _E127.push([_e126, _dw126]);
        }
      }
      /* №127: точное прежде корня; корень — только падежи и мн. число */
      for (var _j126 = 0; _j126 < _E127.length; _j126++) {
        var _ec127 = _E127[_j126][0], _dw127 = _E127[_j126][1];
        /* №147: короткій корень «густ» статью густеры не будитъ */
        if (_dw127.indexOf('густ') === 0 && _dw127.length < 6) continue;
        if (_w126.indexOf(_dw127) === 0 && /(ы|и|а|я|у|е|ю|ой|ом|ем|ах|ами|ями|ов|ев|ая|ий|ые|ие)$/.test(_w126.slice(_dw127.length))) return _ec127;
      }
    } catch (eD126) {}
    return null;
  };
  function zaharGuard74Klev(nq) {
    var s = z74canon(nq);
    if (!s) return null;
    try { if (window.zaharDictArticle126 && window.zaharDictArticle126(nq) && !/кл[еёѣ]в|клю|бер[её]т/.test(s)) return null; } catch (eD126b) {} /* №151: клѣвъ по рыбѣ мимо словарной статьи */
    if (/глухар|собол|косул|(?:(?:^|[^а-я])лос|неусталост)|(?:(?:^|[^а-я])охот)|ружь|(?:(?:^|[^а-я])дроб)|зайц|(?:(?:^|[^а-я])работ|постобработка|отработал|поработаеш|обработки|отработали|обработчике)|служб/.test(s)) return null;

    /* №190: завтра-погодные депеши идутъ къ завтра-сводкѣ, не въ рыбью дверь */
    if (/послезавтра|(?:(?:^|[^а-я])завтра)/.test(s) && /погод|влажн|давлен|осадк|градус|тепл|теп[еѣ]?ръ|мороз|в[еѣ]т[её]?ръ?|ветр/.test(s)) return null;

    var isKlev = /кл[еёѣ]в/.test(s); /* №99: дореформенное «клѣвъ» */
    var isSum74 = /(?:^|[^а-я])(?:общ[а-яё]*\s+)?сводк[а-яё]*\b/.test(s) || /сводка\s+(?:на\s+)?день/.test(s); /* №99: «общая сводка / сводка на день» */
    var isWhen = /(?:(?:^|[^а-я])(завтра|суббот|воскресен|понедельн|вторник|сред[ауы]|четверг|пятниц))/.test(s);
        var isFish = /(?:(?:^|[^а-я])(рыб|клю|улов|снаст|лов|налим|щук|судак|окун|карас|сазан|лещ|сорог|плотв|елец|язь|язов|нельм|хари|таймен|стерляд|пескар|пеляд|ерш|уклейк|густер|чебак|чабак)|половит|обрыбимся)/.test(s);
    if (!isKlev && !isFish && /(?:(?:^|[^а-я])(температур|тепл|теп[еѣ]?ръ|градус|мороз|жарк|холодн|давлен|ртутн|барометр)|подморозит|отморозите|потеплене|потеплело|потеплению|потеплее|заморозит|подморозило|потепл)/.test(s)) return null;
    if (!isFish && /(?:(?:^|[^а-я])тихон)|новост|(?:(?:^|[^а-я])груст)|страш|одинок|бол[еи]т|болен|погод/.test(s)) return null;
        /* №90: не клѣвъ — дорога по чину: способы ловли, сроки, приглашенья, «ты рыбакъ» */
            var _skip74 = /как ловит|чем ловит|на что ловит|как\s+[а-я]+\s+ловит|как\s+на\s+[а-я]+\s+(?:ловит|рыбачит)|когда.{0,24}рыбалк|пойд[ео]м|пойдеш|пойдешь|пойду|пошли|сходим|идем|идеш|идешь|поедем|поедеш|зовеш|зовешь|(?:(?:^|[^а-я])зови)|ты рыбак|вы рыбак|рыбач|что брать|что взять|какие снаст|какая снаст/.test(s);

    if (_skip74) return null;

    var _lr74 = (window.ZAHAR_SESSION && window.ZAHAR_SESSION.lastReply) ? String(window.ZAHAR_SESSION.lastReply) : '';
    var follow = isWhen && ((Date.now() - (K74.lastAsk || 0)) < 10 * 60 * 1000 || /клѣв|клев/.test(_lr74));
    if (!(isKlev || isFish || isSum74 || follow)) return null; /* №99: сводка допущена къ 4-блочной */
    try { window.__zaharLastTopic97 = 'klev'; } catch (eTk97g) {}
    /* №100 блокъ 4: режимъ 1 — общий клѣвъ безъ рыбы и безъ словъ сводки → уточненіе (до Promise-блока) */
    try {
      var _ana190 = (window.__zaharFishEarly && (((window.__zaharTurn59e || 0) - (window.__zaharFishEarlyTime || 0)) <= 1));
      var _swWords190 = /(?:^|[^а-я])(?:общ[а-яё]*|сводк|на\s+день)/i.test(s);
      /* №106 п.1: clarify только на голый общий вопросъ — без рыбы, без слов сводки и без датъ/дней недели */
      if (isKlev && !isFish && !isSum74 && !_swWords190 && !_ana190 && !/\d{1,2}/.test(s) && !/(?:завтра|послезавтра|сегодня|нынче|сейчас|воскресен|понедельн|вторник|сред[ауы]|четверг|пятниц|суббот)/i.test(s)) {
        var _poolC190 = (window.KLEV_CLARIFY_190 && window.KLEV_CLARIFY_190.length) ? window.KLEV_CLARIFY_190[Math.floor(Math.random() * window.KLEV_CLARIFY_190.length)] : null;
        if (!_poolC190) { var _ph190c = window.ZAHAR_PHRASES; _poolC190 = (_ph190c && typeof _ph190c.klevClarify15 === 'function') ? _ph190c.klevClarify15() : null; }
        if (_poolC190) return fillN11(_poolC190);
      }
    } catch (eK190m1) {}
  /* №102 п.3: синхронізація K74.data изъ общемирового кэша */
  try {
    if (!K74.data && window.ZAHAR_K74 && window.ZAHAR_K74.data) K74.data = window.ZAHAR_K74.data;
  } catch (eK74s102b) {}
  try { if (!K74.data) zaharKlevDataGrab103(); } catch (eKg74) {} /* №103 п.1: готовые данные изъ всѣхъ источниковъ */
  try { if (!K74.data) zaharKlevPrefetch(); } catch (eK101a) {} /* №101 п.1 */
    if (!K74.data) {
      try { zaharKlevPrefetch(); } catch (eKp97) {}
      /* №104 п.1: живое Promise-ожидание klev.json — сводка строится сразу после прихода депеши */
      var _prK104 = (K74.promise && typeof K74.promise.then === 'function') ? K74.promise : Promise.resolve(K74.data);
      return _prK104.then(function (d) {
        try {
          if (d && d.days && d.days.length) {
            K74.data = d; K74.ts = Date.now(); K74.lastAsk = Date.now();
            try { window.__zaharLastTopic97 = 'klev'; } catch (eTk104) {}
            return zaharGuard74Klev(s) || fillN11((window.KLEV_PENDING_190 && window.KLEV_PENDING_190.length) ? prePick11(window.KLEV_PENDING_190) : '');
          }
        } catch (eK104r) {}
        return fillN11((window.KLEV_PENDING_190 && window.KLEV_PENDING_190.length) ? prePick11(window.KLEV_PENDING_190) : '');
      });
    }
    K74.lastAsk = Date.now();
        /* №126: «что за рыба …» — дорога къ статье, не къ сводкѣ №74 (какъ въ заголовкѣ №60.0а) */
    if (/что\s+за\s+рыб|кто\s+так[оа][йя]\s+рыб/i.test(String(s || ''))) return null;
    var fr = zaharFishReply(s);
    if (fr) { try { window.__zaharTail11 = true; } catch (eT98f) {} window.zaharStamp121('klev'); return fr; }
    try { window.__zaharTail11 = true; } catch (eT98k) {} /* №98: сводка клёва — безъ добивокъ tales */
    return zaharKlevReply(s);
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
    var i;
    do { i = __zDeckIdx156(_arr); } while (_arr.length > 1 && i === _last);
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

  function z75pressPhrase(day, whenP) {
    if (!day || day.pressure === null || day.pressure === undefined) return femizeOut(fill(z75pick(Z75_NOPRES)));
    /* №167 (4.12.2026): точный форматъ — одинъ знакъ, запятая, старая мера въ скобкахъ всегда */
    try { window.__zaharWxTopic = { k: 'pr', ts: Date.now(), turn: (window.__zaharTurn59e || 0)}; } catch (eT170e) {}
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

  function zaharWxReply(s) {
    var d = W75.data;
    if (!d || !d.days || !d.days.length) return null;
    var j = z75dayIndex(s);
    var isWat = /(температур|градус|тепл|скольк)/.test(s) && (/(?:(?:^|[^а-я])вод|паводок|невод)/.test(s) || /(?:(?:^|[^а-я])об[ьи])|(?:(?:^|[^а-я])рек|перекатам|перекатах|перекаты)/.test(s));
    var isPres = /давлен|ртутн|барометр/.test(s);
    var isTemp = !/(?:(?:^|[^а-я])вод|паводок|невод)/.test(s) && !/(?:(?:^|[^а-я])об[ьи])/.test(s) && !/(?:(?:^|[^а-я])рек|перекатам|перекатах|перекаты)/.test(s) && /(?:(?:^|[^а-я])(температур|тепл|теп[еѣ]?ръ|градус|мороз|жарк|холодн)|подморозит|отморозите|потеплене|потеплело|потеплению|потеплее|заморозит|подморозило|потепл)/.test(s);
    var isGen = /погод|за окн|на двор|(?:(?:^|[^а-я])в[еѣ]т[её]?ръ?)|ветр/.test(s);
    /* №140: влажный вопросъ */
    var isHum = /влажн/.test(s);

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
      if (kw === null && K74.data && K74.data.level && typeof K74.data.level.temp === 'number') kw = K74.data.level.temp;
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
      } else {
        p0.push('Вѣтръ и осадковъ аппарат не телеграфирует.');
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
    /* эт.12ж: сказочныя и личныя фразы — не погода */
    if (/дед[а-я]*\s+мороз|морозк|снеговик|снегурочк|зам[её]рз|озяб/i.test(s)) return null;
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
    if (/вчерашн|было вчера|накануне|вчера/.test(s) && (s.indexOf('давлен') >= 0 || s.indexOf('барометр') >= 0) && s.indexOf('завтра') < 0) { try { window.__zaharLastTheme59 = 'weather'; window.__zaharThemeTick59 = window.__zaharTurn59e; } catch (eT75y) {} /* эт.15 №84 */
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
      return femizeOut(fill('Вчерашней сводки въ тетрадкахъ нетъ, {N} — столбъ я тогда не записалъ. Сводку съ метеорной станціи жду съ минуты на минуту.'));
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
    if (!W75.data) { zaharWxPrefetch(); return /давлен|ртутн|барометр/.test(s) ? femizeOut(fill(z75pick(Z75_NOPRES))) : null; }
    return zaharWxReply(s);
  }

function moonPhase77(){ /* шимъ №172: движокъ вынесенъ въ модуль */
  try {
    if (typeof window.moonPhase77 === 'function') return window.moonPhase77.apply(null, arguments);
  } catch (eSh172) {}
  return null; }
function moonNew77(){ /* шимъ №172: движокъ вынесенъ въ модуль */
  try {
    if (typeof window.moonNew77 === 'function') return window.moonNew77.apply(null, arguments);
  } catch (eSh172) {}
  return null; }
function zaharSkyGuard77(){ /* шимъ №172: движокъ вынесенъ въ модуль */
  try {
    if (typeof window.zaharSkyGuard77 === 'function') return window.zaharSkyGuard77.apply(null, arguments);
  } catch (eSh172) {}
  return null; }

   try { if (!(window.ZAHAR_K74 && window.ZAHAR_K74.data)) window.ZAHAR_K74 = K74; } catch (eK74w) {} /* №90: K74 наружу — но живую сводку не затирать */
       try { window.ZAHAR_Z74 = { fishOf: (typeof window.z74fishOf === 'function' ? window.z74fishOf : null), accOf: (typeof window.z74accOf === 'function' ? window.z74accOf : null), genderOf: (typeof window.z74genderOf === 'function' ? window.z74genderOf : null), canOf: z74canon }; } catch (eZ74w172) {}
  try { if (!window.zaharFill172 && typeof fill === 'function') window.zaharFill172 = fill; } catch (eExp172_0) {}
  try { if (!window.zaharFemizeOut172 && typeof femizeOut === 'function') window.zaharFemizeOut172 = femizeOut; } catch (eExp172_1) {}
  try { if (!window.zaharPick172 && typeof pick === 'function') window.zaharPick172 = pick; } catch (eExp172_2) {}
  try { if (!window.zaharPrePick11 && typeof prePick11 === 'function') window.zaharPrePick11 = prePick11; } catch (eExp172_3) {}
  try { if (!window.zaharFillN11 && typeof fillN11 === 'function') window.zaharFillN11 = fillN11; } catch (eExp172_4) {}
  try { if (!window.z74canon172 && typeof z74canon === 'function') window.z74canon172 = z74canon; } catch (eExp172_5) {}
  try { if (!window.zaharObFresh129 && typeof zaharObFresh129 === 'function') window.zaharObFresh129 = zaharObFresh129; } catch (eExp172_6) {}
  try { if (!window.zaharWater110 && typeof zaharWater110 === 'function') window.zaharWater110 = zaharWater110; } catch (eExp172_7) {}
  try { if (!window.zaharStamp121 && typeof zaharStamp121 === 'function') window.zaharStamp121 = zaharStamp121; } catch (eExp172_8) {}
  try { if (!window.zaharKlevDataGrab103 && typeof zaharKlevDataGrab103 === 'function') window.zaharKlevDataGrab103 = zaharKlevDataGrab103; } catch (eExp172_9) {}
  try { if (!window.zaharKlevPrefetch && typeof zaharKlevPrefetch === 'function') window.zaharKlevPrefetch = zaharKlevPrefetch; } catch (eExp172_10) {}
  try { if (!window.zaharMoonFrac136 && typeof zaharMoonFrac136 === 'function') window.zaharMoonFrac136 = zaharMoonFrac136; } catch (eExp172_11) {}
  try { if (!window.zaharCulmClock136 && typeof zaharCulmClock136 === 'function') window.zaharCulmClock136 = zaharCulmClock136; } catch (eExp172_12) {}
  try { if (!window.zaharCulmWord136 && typeof zaharCulmWord136 === 'function') window.zaharCulmWord136 = zaharCulmWord136; } catch (eExp172_13) {}
  try { if (!window.zaharMoonWord136 && typeof zaharMoonWord136 === 'function') window.zaharMoonWord136 = zaharMoonWord136; } catch (eExp172_14) {}

  zaharKlevPrefetch();
  zaharWxPrefetch();
     zaharWxNowPrefetch();

  setInterval(function () { try { zaharKlevPrefetch(); } catch (eK74i) {} }, 10 * 60 * 1000);
  setInterval(function () { try { zaharWxPrefetch(); } catch (eW75i) {} }, 10 * 60 * 1000);      
  setInterval(function () { try { zaharWxNowPrefetch(); } catch (eWNi) {} }, 10 * 60 * 1000);
  /* === №140: геомагнитка — 3-часовой NOAA Kp-прогнозъ; хелпер zaharKpSoon140 для MAG_STORM_SOON_140 === */
  try {
    window.__zaharKp140 = window.__zaharKp140 || { data: null, ts: 0 };
    window.zaharKpFetch140 = function () {
      var K = window.__zaharKp140;
      if (K.data && (Date.now() - K.ts) < 3600000) return Promise.resolve(K.data); /* часъ жизни */
      return fetch('https://services.swpc.noaa.gov/products/noaa-planetary-k-index-forecast.json')
        .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
        .then(function (j) {
          if (!j || !j.length) throw new Error('пустой прогнозъ');
          K.data = j; K.ts = Date.now();
          try { localStorage.setItem('zahar_kp_cache_140', JSON.stringify({ d: j, ts: Date.now() })); } catch (eKpL140) {}
          return j;
        })
        .catch(function () {
          try {
            var c = JSON.parse(localStorage.getItem('zahar_kp_cache_140') || 'null');
            if (c && c.d && (Date.now() - c.ts) < 21600000) { K.data = c.d; K.ts = c.ts; }
          } catch (eKpC140) {}
          return null;
        });
    };
    window.zaharKpSoon140 = function () {
      try {
        var j = (window.__zaharKp140 && window.__zaharKp140.data) || null;
        if (!j || !j.length) return null;
        var now = Date.now(), kpNow = null, kpSoon = null;
        for (var i = 1; i < j.length; i++) { /* 0-я строка — шапка [time_tag, Kp, ...] */
          var row = j[i]; if (!row || row.length < 2) continue;
          var t = Date.parse(row[0]); if (!t || t > now + 26 * 3600000) continue;
          var v = parseFloat(row[1]); if (isNaN(v)) continue;
          if (kpNow === null && t <= now + 3 * 3600000) kpNow = v;
          if (t > now + 6 * 3600000 && t <= now + 24 * 3600000 && (kpSoon === null || v > kpSoon)) kpSoon = v;
        }
        return { kp: kpNow, soon: kpSoon };
      } catch (eKpR140) { return null; }
    };
    try { window.zaharKpFetch140(); } catch (eKpBoot140) {}
    setInterval(function () { try { window.zaharKpFetch140(); } catch (eKpI140) {} }, 60 * 60 * 1000);
  } catch (eKp140) {}
  /* №137: возвращенье на вкладку — свежая погода безъ перезагрузки страници */
  try {
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState !== 'visible') return;
      try {
        if (Date.now() - (window.__zaharVisLast137 || 0) < 10 * 60 * 1000) return;
        window.__zaharVisLast137 = Date.now();
        try { zaharWxNowPrefetch(); } catch (eVis137a) {}
        try { zaharWxPrefetch(); } catch (eVis137b) {}
        if (typeof fetchFull === 'function') { var _fv137 = fetchFull(); if (_fv137 && typeof _fv137.catch === 'function') _fv137.catch(function () {}); }
      } catch (eVis137c) {}
    });
  } catch (eVis137d) {}


  function zaharWrap71() {
        if (window.__zaharWrap71Done) return; /* №102: обертка — единожды; цепь дверей не растетъ */
    var f = window.ZAHAR_ASK;
    if (typeof f !== 'function') return;

    var _yo88 = function (v) { try { if (typeof v === 'string') return v.replace(/ё/g, 'е').replace(/Ё/g, 'Е'); } catch (eY88) {} return v; };
        var g = function () {
      var args = arguments;
      var r = null;
      try { if (window.ZaharCanonState && window.ZaharCanonState.normalizeInput && typeof args[0] === 'string') args[0] = window.ZaharCanonState.normalizeInput(args[0]); } catch (eNz166d) {} /* №166: единый входъ */
      /* ===== №98 2.3Б: уточненіе даты въ солнечномъ контекстѣ — прежде погоды и праздниковъ ===== */
      try {
        var _ctx98s = window.__zaharSunCtx72;
        if (_ctx98s && _ctx98s.mode && (Date.now() - (_ctx98s.ts || 0) < 180000)) {
          var _qq98s = String(args[0] || '').trim().toLowerCase().replace(/ё/g, 'е').replace(/ѣ/g, 'е');
          if (_qq98s && _qq98s.length <= 40 && !/праздн|свѣтк|светк|именин|погода|давлен|влажност|кл[е]в/.test(_qq98s)) {
            var _dm98s = _qq98s.match(/^(?:а\s+)?(?:на\s+)?\d{1,2}\s+(?:января|февраля|марта|апреля|мая|іюня|июня|іюля|июля|августа|сентября|октября|ноября|декабря)[!.?]*$/) ||
                        (/^а\s+(?:после)?завтра[!.?]*$/.test(_qq98s) ? true : null) ||
                        _qq98s.match(/^а\s+через\s+\d+\s+дн[ейя][!.?]*$/);
            if (_dm98s) {
              try { window.__zaharSunCtx72 = { off: _ctx98s.off, ts: Date.now(), turn: (window.__zaharTurn59e || 0), mode: _ctx98s.mode }; } catch (e98sc) {}
              var _a98s = (typeof zaharGuard71Answer === 'function') ? zaharGuard71Answer(args[0]) : null;
              if (_a98s) return _fz103(_yo88(_a98s));
            }
          }
        }
      } catch (e98ctx) {}
      /* ===== №98 2.5: похвала и критика — прежде погоды ===== */
      try {
        var _pp98g = window.ZAHAR_PHRASES || {};
        var _s98g = String(args[0] || '').trim();
        if (/^(отличн|прекрасн|молодец|умница|здорово|славн|браво|восхит|похвальн|любо|толков|честь и хвала|красав|брав|замечательн|великолепн|супер|класс)/i.test(_s98g)) {
          var _pb98g = (typeof _pp98g.praiseExtra15 === 'function') ? _pp98g.praiseExtra15() : null;
          if (_pb98g) return _fz103(_yo88(_pb98g));
        }
        if (/(?:^|[^а-яёіѣ])(?:плохо|ерунд|глупост|неправильн|неверн|не так|ошибся|ошибаеш|вр[её]ш|соврал|брехн|бред|чуш[ь]?|ахине|чепух|фигн|херн|хрен|тупиш|тормозиш|скучн|зануд|бестолков|непонятлив|дурн|не годится|никуда не годится|что ты несеш|что за чушь|неправда|выдумываеш|сочиняеш)/i.test(_s98g)) {
          var _cb98g = (typeof _pp98g.criticExtra15 === 'function') ? _pp98g.criticExtra15() : null;
          if (_cb98g) return _fz103(_yo88(_cb98g));
        }
      } catch (e98pcg) {}
      /* ===== №98 2.4: общій вопросъ о клѣвѣ безъ уточненія — прежде guard74Klev (переносъ изъ outerPre103) ===== */
      try {
        var _q1c98g = String(args[0] || '').trim();
        /* №106 п.1: clarify только на голый общий вопросъ — без рыбы, без слов сводка/на день/общий, без датъ и дней недели («Какой клёв?», «Как там клёв?») */
        if ((/^а?\s*(?:какой|каков|что\s+(?:по|с|со)|как(?:\s+там)?)\s+кл[еёѣ]в[ау]?[ъ]?\s*[?!.]*$/i.test(_q1c98g) /* №107 п.1: каковъ и клѣвъ въ голомъ регексе */
            && !/(?:сегодня|нынче|сейчас|завтра|послезавтра|воскресен|понедельн|вторник|сред[ауы]|четверг|пятниц|суббот|налим|щук|судак|окун|карас|сазан|лещ|сорог|плотв|елец|яз|нельм|хари|таймен|стерляд|пескар|пеляд|ерш|уклейк|густер|чебак|рыб)/i.test(_q1c98g))) {
          try { window.__zaharLastTopic97 = 'klev'; } catch (e98k1) {}
          /* №103 п.1: общий вопрос — уточнение сразу изъ KLEV_CLARIFY_190, безъ ожиданія klev.json */
          var _r1c98g = (window.KLEV_CLARIFY_190 && window.KLEV_CLARIFY_190.length) ? fillN11(prePick11(window.KLEV_CLARIFY_190)) : null;
          if (_r1c98g) { window.__zaharTail11 = true; return fillN11(_r1c98g); }
        }
      } catch (e98k2) {}
      /* ===== №98 2.4: клѣвъ на дальнюю дату — прежде guard74Klev (сводка смотритъ не дальше 3 днейъ) ===== */
      try {
        var _fdk98gq = String(args[0] || '').toLowerCase().replace(/ё/g, 'е').replace(/ѣ/g, 'е');
        if (/кл[е]в/.test(_fdk98gq)) {
          var _fdk98gm = _fdk98gq.match(/(\d{1,2})\s+(январ|феврал|март|апрел|ма[йя]|июн|июл|август|сентябр|октябр|ноябр|декабр)[а-я]*/);
          if (_fdk98gm) {
            var _MM98kg = { 'январ': 0, 'феврал': 1, 'март': 2, 'апрел': 3, 'ма': 4, 'июн': 5, 'июл': 6, 'август': 7, 'сентябр': 8, 'октябр': 9, 'ноябр': 10, 'декабр': 11 };
            var _fmo98kg = _MM98kg[_fdk98gm[2].replace(/[йя]$/, '')];
            if (_fmo98kg !== undefined) {
              var _tgt98kg = new Date(new Date().getFullYear(), _fmo98kg, parseInt(_fdk98gm[1], 10));
              if (!isNaN(_tgt98kg.getTime())) {
                var _off98kg = Math.round((_tgt98kg.getTime() - new Date().setHours(0, 0, 0, 0)) / 864e5);
                if (_off98kg < 0) { _tgt98kg.setFullYear(_tgt98kg.getFullYear() + 1); _off98kg = Math.round((_tgt98kg.getTime() - new Date().setHours(0, 0, 0, 0)) / 864e5); }
                if (_off98kg > 7) {
                  try { window.__zaharLastTopic97 = 'klev'; } catch (e98k4) {}
                  window.__zaharTail11 = true;
                  var _fdk98gr = (window.ZAHAR_PHRASES && typeof window.ZAHAR_PHRASES.farDateKlev15 === 'function') ? window.ZAHAR_PHRASES.farDateKlev15() : null;
                  if (_fdk98gr) return fillN11(_fdk98gr);
                }
              }
            }
          }
        }
      } catch (e98k3) {}
      try { if (window.ZAHAR87 && window.ZAHAR87.tick) window.ZAHAR87.tick(); } catch (eT87g) {}
      try { var _pre87g = (window.ZAHAR87 && typeof window.ZAHAR87.pre === 'function') ? window.ZAHAR87.pre(args[0]) : null; } catch (eP87g) { _pre87g = null; }
      if (_pre87g != null) return _fz103(_yo88(_pre87g));
      try { var _svc122 = zaharService122(args[0]); } catch (eSvc122) { _svc122 = null; }
      if (_svc122 != null) return _fz103(_yo88(_svc122));
      /* №120.1: дружеское отрицаніе рыбалки прежде сводки клёва (безъ 1-го лица) */
      try {
        var _dn120 = String(args[0] || '').toLowerCase().replace(/ѣ/g, 'е').replace(/ё/g, 'е');
        if (!/[?]/.test(_dn120) && /(?:на\s+рыбалку\s+не\s+ходил|не\s+ходил\s+на\s+рыбалку|не\s+был\s+на\s+оби|на\s+оби\s+не\s+был)/.test(_dn120)) {
          var _rep120 = fillN11('Понялъ, {N}, не ходили — ну ничего, еще выберетесь на Обь!');
          try { window.__zaharFishTheme59 = Date.now(); } catch (eF120) {}
          return _fz103(_yo88(_rep120));
        }
      } catch (eDn120) {}
      /* №151: рыбалка и уха — живые двери прежде сводки клёва */
      try {
        var _fd151 = String(args[0] || '').toLowerCase().replace(/ё/g, 'е').replace(/ѣ/g, 'е');
        var _bak151 = window.ZAHAR_WFISH_BAK151 || {};
        var _pool151 = function (name, bakKey) {
          var arr = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES[name] && window.ZAHAR_PHRASES[name].length) ? window.ZAHAR_PHRASES[name] : null;
          if (!arr && _bak151[bakKey] && _bak151[bakKey].length) arr = _bak151[bakKey];
          return (arr && arr.length) ? __zDeck156(arr) : null;
        };
        if (!/[?]/.test(_fd151) && /(?:^|[^а-я])ух[уое]/.test(_fd151) && /любишь|нравится|уважаешь/.test(_fd151)) {
          var _uk151 = _pool151('LOVE_UKHA_151', 'ukha');
          if (_uk151) { try { window.__zaharTail11 = true; } catch (eU151) {} return _fz103(_yo88(fillN11(_uk151))); }
        }
        var _mo151 = new Date().getMonth();
        var _ice151 = (_mo151 === 11 || _mo151 === 0 || _mo151 === 1);
        try { var _ii151 = (window.ZAHAR_K74 && window.ZAHAR_K74.data && window.ZAHAR_K74.data.iceInfo && window.ZAHAR_K74.data.iceInfo.h); if (typeof _ii151 === 'number' && _ii151 >= 15) _ice151 = true; } catch (eI151) {}
        if (/(?:ты\s+(?:ходил|был)|ходил\s+ли\s+ты|собираешься\s+ли\s+ты).{0,20}рыбал|рыбал.{0,20}(?:ходил|был)/.test(_fd151) && !/не\s+ходил|не\s+был/.test(_fd151) && !/кл[её]в|клю/.test(_fd151)) {
          var _wr151 = _pool151(_ice151 ? 'WENT_FISHING_ICE_151' : 'WENT_FISHING_OPEN_151', _ice151 ? 'ice' : 'open');
          if (_wr151) { try { window.__zaharTail11 = true; } catch (eW151) {} return _fz103(_yo88(fillN11(_wr151))); }
        }
      } catch (eRf151) {}
      try { r = zaharGuard74Klev(args[0]); } catch (eK74) { r = null; }
      if (r != null) { try { window.__zaharFishTheme59 = Date.now(); } catch (eF59t74) {} window.zaharStamp121('klev'); return _fz103(_yo88(r)); }

      try { r = zaharSkyGuard77(args[0]); if (r != null) window.zaharStamp121('sky'); } catch (eS77) { r = null; }
      if (r != null) return _fz103(_yo88(r));
      /* №170 (5.12.2026): сверка явленій съ приборами — Захаръ не идетъ на поводу у гостя */
      var Z166_DW170 = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.Z166_DW170) || []; /* №158: разгрузка Z166_DW170 — пул въ phrases */
      var Z166_DENY170 = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.Z166_DENY170) || {}; /* №158: разгрузка Z166_DENY170 — пул въ phrases */
      function zaharVerify170(mq) {
        try {
          var q = String(mq || '').toLowerCase().split('ё').join('е').split('ѣ').join('е');
  try { /* №152: контрастъ «вчера было — сегодня» — слушаемъ только нынешнюю частьъ */
    var _mSeg152 = q.match(/(?:^|[^а-я])(сегодня|нынче|сейчас)[\s\S]*$/);
    if (_mSeg152 && /(?:вчера|позавчера|[^а-я]было[^а-я])/.test(q.substring(0, _mSeg152.index))) q = _mSeg152[0];
  } catch (eV152) {}
          /* №153: не спорить со вчерашней погодой гостя, ежели въ текущей части морозъ */
          try { if (_mSeg152 && /(?:мороз|стуж|зам[её]рз|вмерз|холод)/.test(q)) return null; } catch (eV153) {}
          if (/^(как|какая|какой|какого|скольк|сколько|будет|будешь|когда|что|почему|зачем)/.test(q)) return null;
          if (/влажност|давлен|градус|температур|уровен|снегир|погод|осадк|\bли\b| ли$/.test(q)) return null;
          /* №137: будущіе дни и вопросы — не явленія (предъ констатаціей снегопада) */
          if (/\?/.test(q) || /(?:^|[^а-я])(?:в\s+ближайш|на\s+днях|ожидается|ожидает|пойде[тt]|будет)/.test(q) || /(?:^|[^а-я])ли(?![а-яё])/.test(q)) return null;

          /* эт.12ж: сказочныя и личныя фразы — не явленія */
          if (/дед[а-я]*\s+мороз|морозк|снеговик|снегурочк|зам[её]рз|озяб/i.test(q)) return null;
          var key = null;
          for (var i170 = 0; i170 < Z166_DW170.length; i170++) {
            var wsl170 = Z166_DW170[i170][1];
            for (var j170 = 0; j170 < wsl170.length; j170++) {
              /* №115-1a: «тихо» строго по границамъ слова — «Тихонъ» не явленіе */
              var _wv115 = wsl170[j170].split('ё').join('е');
              if (_wv115 === 'тихо') { if (/(?:^|[^а-я])тихо(?=$|[^а-я])/.test(q)) { key = Z166_DW170[i170][0]; break; } }
              else if (q.indexOf(_wv115) >= 0) { key = Z166_DW170[i170][0]; break; }
            }
            if (key) break;
          }
          if (!key) return null;
          var d = { t: null, ws: null, hu: null, pr: null, sky: null, wc: null };
          try { if (typeof z75tempValue === 'function') { var _t = z75tempValue(); if (typeof _t === 'number') d.t = _t; } } catch (e170a) {}
          try { var fc = (typeof fullCacheGet === 'function') ? fullCacheGet() : null;
            if (fc) { if (d.t === null && typeof fc.t === 'number') d.t = fc.t; if (d.ws === null && typeof fc.ws === 'number') d.ws = fc.ws; if (d.hu === null && typeof fc.hu === 'number') d.hu = fc.hu; if (d.pr === null && typeof fc.pr === 'number') d.pr = fc.pr; if (d.wc === null && typeof fc.wc === 'number') d.wc = fc.wc; } } catch (e170b) {}
          try { if (typeof W75 !== 'undefined' && W75 && W75.data && W75.data.days && W75.data.days[0]) { var d0 = W75.data.days[0];
            if (d.t === null && typeof d0.tmean === 'number') d.t = d0.tmean; else if (d.t === null && typeof d0.temp === 'number') d.t = d0.temp;
            if (d.ws === null && typeof d0.wind === 'number') d.ws = Math.round((d0.wind / 3.6) * 10) / 10; /* №136: км/ч → метры */
            if (d.hu === null && typeof d0.humidity === 'number') d.hu = d0.humidity;
            if (d.pr === null && typeof d0.precip === 'number') d.pr = d0.precip;
            if (d.sky === null && typeof d0.wtext === 'string') d.sky = d0.wtext; } } catch (e170c) {}
          var t170 = d.t, w170 = d.ws, h170 = d.hu, p170 = d.pr;
          var sky170 = d.sky || (typeof d.wc === 'number' ? (d.wc <= 1 ? 'ясно' : (d.wc <= 3 ? 'переменно' : 'облачно')) : null);
          var now170 = new Date(), mo170 = now170.getMonth() + 1;
          var winter170 = (mo170 === 12 || mo170 <= 3 || mo170 === 11);
          var ok170 = null;
          switch (key) {
            case 'cold': ok170 = (t170 === null) ? null : (t170 <= 0); break;
            case 'hot': ok170 = (t170 === null) ? null : (t170 >= 15); break;
            case 'warm': ok170 = (t170 === null) ? null : (t170 >= (winter170 ? -3 : 10)); break;
            case 'thaw': ok170 = (t170 === null || !winter170) ? false : (t170 >= 0); break;
            case 'wind': ok170 = (w170 === null) ? null : (w170 >= 6); break;
            case 'calm': ok170 = (w170 === null) ? null : (w170 <= 3); break;
            case 'blizzard': ok170 = (p170 === null || w170 === null) ? null : (p170 > 0 && w170 >= 6); break;
            case 'snow': ok170 = (p170 === null || t170 === null) ? null : (p170 > 0 && t170 <= 2); break;
            case 'rain': ok170 = (p170 === null || t170 === null) ? null : (p170 > 0 && t170 > 0); break;
            case 'ice': ok170 = (t170 === null) ? null : (t170 >= -2 && t170 <= 1); break;
            case 'damp': ok170 = (h170 === null) ? null : (h170 >= 70); break;
            case 'dry': ok170 = (h170 === null) ? null : (h170 <= 40); break;
            case 'overcast': ok170 = (sky170 === null) ? null : (sky170.indexOf('ясн') < 0); break;
            case 'clear': ok170 = (sky170 === null) ? null : (sky170.indexOf('ясн') >= 0); break;
          }
          if (ok170 !== false) return null;
          var pool170 = Z166_DENY170[key];
          if (!pool170) return null;
          var rep170 = __zDeck156(pool170);
          rep170 = rep170.split('{N}').join(String(window.ZAHAR_USER_NAME || 'сударь'));
          if (t170 !== null) rep170 = rep170.split('{T}').join((t170 < 0 ? '-' : '') + Math.abs(Math.round(t170)));
          if (w170 !== null) rep170 = rep170.split('{W}').join(String(Math.round(w170)));
          if (h170 !== null) rep170 = rep170.split('{H}').join(String(Math.round(h170)));
          return rep170;
        } catch (eV170) { return null; }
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
      /* эт.15 №83: пулы эт.15 — до внешних стражей */
      try {
        var M15x = window.ZAHAR_MEMORY15, P15x = window.ZAHAR_PHRASES, _n15x = (typeof norm === 'function') ? norm(args[0]) : null;
        var _rx15 = null;
        if (M15x && _n15x) {
          if (!M15x._re15) M15x._re15 = { yuz1: /(?:как|что такое|как устроен|расскажи).{0,26}аппарат.{0,8}юза|аппарат.{0,8}юза.{0,26}(?:устроен|как|что такое|расскажи|какой)/, yuz2: /^(?:(?:да|конечно)[,.!\s]+)?(?:давай|подробнее|подробней|желаю|да)[!.?]{0,2}$/, morze: /(?:чем|как|отлича|разница|различ).{0,26}юза.{0,26}морз[её]|морз[её].{0,26}(?:от|отлич).{0,26}юза/, pay: /(?:хватает|хватит|достат|сколько).{0,24}жалован|жалован.{0,24}(?:хватает|хватит|достат)|на жизн[ьъ]?.{0,16}хватает/, love: /(?:умееш|умеешь|можеш|можешь).{0,10}люб[итъ]|как.{0,10}люб[иё]/, dream: /(?:что тебе|что вам).{0,14}снил|тебе снил|что во сн[ѣе]|что снит|какие.{0,12}сны|про сны|о снах/, fear: /(?:чего|что).{0,10}бои[шз]?с[я]|что.{0,10}страшно|чего.{0,10}страш|чего.{0,10}опаса|что.{0,10}пугает/, mistake: /ошибал.{0,40}телеграм|ошибал.{0,40}служб|когда.{0,14}ошибал|ошибался ли|в телеграмм.{0,20}ошиб/, gold: /(?:мешок.{0,10}золот|нашел бы (?:золото|клад)|если бы наш.{0,24}(?:золот|клад)|(?:золот|клад).{0,24}нашел|^а\s+клад\s*[?!.]*$)/ };
          /* №93: страхъ того же рода — прежде общаго */
          if (/(?:^|[^а-я])(?:я|мы)\s+(?:очень\s+)?бо[юи]с|мне\s+страшно/i.test(_n15x) && /гроз|псов|псами|псовъ|собак/i.test(_n15x) && typeof M15x.sameFearReply === 'function') { window.__hook15 = 'pre:samefear'; _rx15 = M15x.sameFearReply(_n15x); }
          /* №89: страхъ гостя — прежде погодныхъ и ветровыхъ стражей */
          if (/(?:^|[^а-я])(?:я|мы)\s+(?:очень\s+)?бо[юи]с|мне\s+страшно/i.test(_n15x) && !M15x._re15.fear.test(_n15x) && typeof M15x.guestFearReply === 'function') { window.__hook15 = 'pre:guestfear'; _rx15 = M15x.guestFearReply(_n15x); }
          else if (M15x._re15.yuz1.test(_n15x)) { try { window.__zaharYuzOpen15 = Date.now(); } catch (eY15x) {} window.__hook15 = 'pre:yuz1'; _rx15 = M15x.yuz1Reply(_n15x); }
          else if (M15x._re15.yuz2.test(_n15x) && window.__zaharYuzOpen15 && (Date.now() - window.__zaharYuzOpen15) < 180000) { window.__hook15 = 'pre:yuz2'; _rx15 = M15x.yuz2Reply(_n15x); try { window.__zaharYuzOpen15 = null; } catch (eY15b) {} }
          else if (M15x._re15.morze.test(_n15x)) { window.__hook15 = 'pre:morze'; _rx15 = M15x.morzeReply(_n15x); }
          else if (M15x._re15.pay.test(_n15x)) { window.__hook15 = 'pre:pay'; _rx15 = M15x.payReply(_n15x); }
          else if (M15x._re15.love.test(_n15x) && !/любим[а-яёіѣ]*\s+(?:блюд|кушан|пищ|ед)/i.test(_n15x)) { window.__hook15 = 'pre:love'; _rx15 = M15x.loveReply(_n15x); } /* №148: ограда — «любимое блюдо» къ FOOD */
          else if (M15x._re15.dream.test(_n15x)) { window.__hook15 = 'pre:dream'; _rx15 = M15x.dreamReply(_n15x); }
          else if (M15x._re15.fear.test(_n15x)) { window.__hook15 = 'pre:fear'; _rx15 = M15x.fearReply(_n15x); }
          else if (/копилк|откладыв|скопил|накоп[иіл]/i.test(_n15x) && typeof M15x.gunSavingsReply === 'function') { window.__hook15 = 'pre:gun'; _rx15 = M15x.gunSavingsReply(_n15x); } /* №93 */
          else if (M15x._re15.mistake.test(_n15x)) { window.__hook15 = 'pre:mistake'; _rx15 = M15x.mistakeReply(_n15x); }
          else if (M15x._re15.gold.test(_n15x)) { window.__hook15 = 'pre:gold'; _rx15 = M15x.goldReply(_n15x); }
          else if (/снасть|удочк|мормышк|спиннинг|жерлиц|донк[ау]?|блесн|поплав/i.test(_n15x) && typeof M15x.knownTackleReply === 'function') { window.__hook15 = 'pre:tackle'; _rx15 = M15x.knownTackleReply(_n15x); } /* №93 */
        }
        var _p15xtag121 = false; if (!_rx15 && P15x) { _p15xtag121 = true;
          /* №93: новость от гостя — слѣдом за новостной репликой */
          if (window.__zaharExpectNews && ((window.__zaharTurn59e || 0) - window.__zaharExpectNews) <= 1 && String(_n15x || '').length > 12 && !/[?]/.test(String(_n15x)) && !/привет|здравств|до свидан|проща|спасибо/i.test(String(_n15x)) && P15x && typeof P15x.guestNews15 === 'function') { try { window.__zaharExpectNews = 0; } catch (eN93c) {} window.__hook15 = 'pre:guestnews'; _rx15 = P15x.guestNews15(); }
          var _n15l = String(args[0] || '');
          var _gm15 = /(?:у нас|тут|случилось|прочитал|телеграфировали|докладыва|сообщаю|в округ).{0,60}(?:л[еѣ]д|б[уь]ран|пожар|паводк|снегопад|голол[еѣ]д|дорог)/i.test(_n15l);
          var _gm15b = /украл[аио]?|пропал[аои]?|сгорел|горел[аои]?|мусорк|обоз|провалил|случилось|приключилось|у нас тут|на базаре|у купца|на пристани/i.test(_n15l); /* №93-2: житейскія вѣсти безъ вопроса; №98: вопросы и советы о рыбалкѣ — не въ вѣсти */
          var _q98f15 = /совет|рыбач|кл[её]в/i.test(_n15l);
          var _w15m = /(?:какая|как).{0,16}зима(?:\s+(?:сейчас|нынче|нынчѣ|у вас|в барнауле))?\s*[?!.]*$/i.test(_n15l);
          if (((_gm15 || (_gm15b && _n15l.indexOf('?') < 0)) && !_q98f15 && typeof P15x.guestNews15 === 'function')) { window.__hook15 = 'pre:guest'; _rx15 = P15x.guestNews15(); }
          else if (_w15m && typeof P15x.winterReply15 === 'function') {
            var _t15x = null;
            try { _t15x = (window.__zaharWxN && window.__zaharWxN.data && typeof window.__zaharWxN.data.t === 'number') ? window.__zaharWxN.data.t : null; } catch (eT15x) {}
            if (_t15x === null) { try { _t15x = (typeof forecastGet === 'function' && forecastGet() && typeof forecastGet().t === 'number') ? forecastGet().t : null; } catch (eF15x) {} }
            window.__hook15 = 'pre:winter'; _rx15 = P15x.winterReply15(_t15x);
          }
        }
        if (_rx15) { window.zaharStamp121(_p15xtag121 ? 'phrases' : 'memory'); return _fz103(_yo88(fill(_rx15))); }
      } catch (e15pre) { try { console.info('[эт.15] pre-pools сбой:', String(e15pre && e15pre.message || e15pre)); } catch (eL15) {} }
      /* №130-3 (Багъ 6): «гдѣ Тихонъ» — прежде явленій и вѣтра (явленійный страж ловитъ «тихо» подстрокой) */
      try {
        var _qT130 = String(args[0] || '').toLowerCase().replace(/ё/g, 'е').replace(/ѣ/g, 'е');
        if (/(?:^|[^а-яёіѣ])тихон/.test(_qT130) && /(?:^|[^а-яёіѣ])(?:гд[еѣ]|куда|на\s+каком\s+(?:базар|рынк)|в\s+каком\s+ряд)(?=$|[^а-яёіѣ])/.test(_qT130)) {
          window.__zaharTikhon72 = (window.__zaharTurn59e || 0);
          return _fz103(_yo88(fill('Ежели Тихонъ Дмитріевичъ не на промыслѣ, то найти его можно либо въ трактирѣ, либо на Старомъ базарѣ въ мясномъ ряду — тамъ онъ свои товары продаетъ, {N}.')));
        }
      } catch (eT130) {}
      try { r = zaharPhenWrap170(args[0]); } catch (eP166) { r = null; }
      if (r != null) return _fz103(_yo88(r));
      /* №130-3 (Багъ 2): весточка съ цифрой безъ «у нас/у меня» (ихъ держитъ №136) и давленіе гостя —
         сверка со станціей (z75tempValue/W75), запись въ тетрадь, не-повтор варианта по счету хода */
      try {
        var _gRaw130 = String(args[0] || '');
        var _gLow130 = _gRaw130.toLowerCase();
        if (_gRaw130 && _gRaw130.length <= 80 && /\d/.test(_gRaw130)
            && !/(?:^|[^а-я])(?:у нас|у меня|какая|какой|како[её]|сколько)/.test(_gLow130)
            && !/(?:влажн|осадк|кл[еѣ]в|погод|в[ѣе]тр|клю|бер[её]т|рубл|коп[еѣ]йк|год[уа]|час)/.test(_gLow130)) {
          var _g130 = _gLow130.replace(/ё/g, 'е').replace(/ѣ/g, 'е').replace(/\u2212/g, '-').replace(/[\u2013\u2014]/g, '-');
          if (/минус\s*(\d{1,3})/.test(_g130)) _g130 = _g130.replace(/минус\s*(\d{1,3})/, '-$1');
          var _isPr130 = /(?:давлен|барометр|ртутн|столб|мм)/.test(_g130);
          var _V130 = null;
          if (_isPr130) {
            var _pm130 = _g130.match(/(\d{2,4})(?:[.,](\d{1,2}))?/);
            if (_pm130) {
              var _pv130 = parseFloat(_pm130[1] + '.' + (_pm130[2] || '0'));
              var _pMm130 = null, _pHpa130 = null;
              if (_pv130 >= 600 && _pv130 <= 830) { _pMm130 = _pv130; _pHpa130 = _pv130 / 0.750062; } /* ммъ ртутнаго столба */
              else if (_pv130 >= 930 && _pv130 <= 1080) { _pHpa130 = _pv130; _pMm130 = _pv130 * 0.750062; } /* гектопаскали */
              if (_pMm130 !== null) {
                var _sp130 = (W75.data && W75.data.days && W75.data.days[0] && W75.data.days[0].pressure != null) ? Number(W75.data.days[0].pressure) : null;
                try {
                  var _k130b = 'zahar_guest_' + String(window.ZAHAR_USER_NAME || window.__zaharGuestName || 'temp').replace(/[^а-яёa-z]/gi, '').toUpperCase();
                  var _r130b = null; try { _r130b = JSON.parse(localStorage.getItem(_k130b) || 'null'); } catch (eR130b) { _r130b = null; }
                  _r130b = _r130b || {};
                  _r130b.guestWx = { pr: _pHpa130, ts: Date.now() }; _r130b.pressure = _pHpa130; _r130b.ts = Date.now();
                  localStorage.setItem(_k130b, JSON.stringify(_r130b));
                } catch (eW130b) {}
                try { window.__zaharWxTopic = { k: 'pr', ts: Date.now(), turn: (window.__zaharTurn59e || 0) }; } catch (eTP130) {}
                if (_sp130 !== null) {
                  var _gm130 = Math.round(Math.abs(_sp130 - _pHpa130) * 0.750062);
                  _V130 = [
                    'Барометръ на станціи держитъ ' + String(_sp130.toFixed(1)).replace('.', ',') + ' гектопаскалей (' + Math.round(_sp130 * 0.750062) + ' ммъ ртутнаго столба), у васъ ' + String(Math.round(_pMm130)) + ' ммъ — на ' + _gm130 + ' ммъ ' + ((_pHpa130 < _sp130) ? 'ниже' : 'выше') + '. Въ тетрадку записалъ.',
                    'Вѣсточку принялъ, {N}: у васъ столбъ показываетъ ' + String(Math.round(_pMm130)) + ' ммъ, станція доноситъ ' + String(_sp130.toFixed(1)).replace('.', ',') + ' гектопаскалей. Разницу приметьте.',
                    'Записалъ въ тетрадку, {N}: у васъ ' + String(Math.round(_pMm130)) + ' ммъ ртутнаго столба (' + String(_pHpa130.toFixed(1)).replace('.', ',') + ' гектопаскалей); барометръ станціи — ' + String(_sp130.toFixed(1)).replace('.', ',') + ' гектопаскалей.'
                  ];
                } else {
                  _V130 = ['Записалъ, {N}: у васъ ' + String(Math.round(_pMm130)) + ' ммъ ртутнаго столба. Барометръ мой молчитъ — заглянете опосля, сверимъ.'];
                }
              }
            }
          } else {
            var _pureT130 = /^\s*(?:а\s+)?(?:сейчас|щас|теперь)?\s*(-?\d{1,2}(?:[.,]\d+)?)\s*°?\s*[!.?]*$/.test(_g130.trim());
            var _hasTctx130 = /(?:^|[^а-я])(?:градус|мороз|тепло|теплѣе|холодн|стуж)/.test(_g130);
            /* №137: голое число безъ приборныхъ словъ — температура не принимается */
            var _tWord137 = /(?:^|[^а-я])(?:градус|°|мороз|тепло|плюс|минус|у нас)/.test(_g130);
            var _pureSunPend166 = null; try { var _pc166 = (window.ZaharCanonState && typeof window.ZaharCanonState.getPending === 'function') ? window.ZaharCanonState.getPending() : null; if (_pc166 && _pc166.kind === 'sun_month_ask') _pureSunPend166 = _pc166; } catch (ePc166) { _pureSunPend166 = null; }
            if (_pureT130 && !_tWord137 && !_pureSunPend166) { /* №166: при активном переспросѣ месяца страж молчитъ — голое число идѣтъ въ sunApply165 */
              var _hn137 = null;
              try { _hn137 = parseInt(String(_g130).match(/(-?\d{1,2}(?:[.,]\d+)?)/)[1].replace(',', '.'), 10); } catch (eHn137) {}
              if (_hn137 !== null && !isNaN(_hn137)) {
                var _holFresh137 = false, _holMn137 = null;
                try {
                  var _turn137 = (window.__zaharTurn59e || 0);
                  var _fr137 = function (o) { return !!(o && typeof o === 'object' && (o.turn != null ? (_turn137 - o.turn) <= 1 : (Date.now() - (o.ts || 0)) < 180000)); };
                  if (_fr137(window.__zaharHolPlainCtx132)) { _holFresh137 = true; _holMn137 = window.__zaharHolPlainCtx132.mn || null; }
                  if (!_holFresh137 && _fr137(window.__zaharHolCtx99)) { _holFresh137 = true; _holMn137 = window.__zaharHolCtx99.mn || null; }
                } catch (eHf137) {}
                if (_holFresh137 && _hn137 >= 1 && _hn137 <= 31) {
                  var _MN137 = ['января','февраля','марта','апреля','мая','іюня','іюля','августа','сентября','октября','ноября','декабря'];
                  if (!_holMn137) { try { _holMn137 = new Date().getMonth() + 1; } catch (eMd137) { _holMn137 = 12; } }
                  try { if (window.__zaharHolPlainCtx132) window.__zaharHolPlainCtx132.mn = _holMn137; } catch (eHm137) {}
                  var _holAns137 = (window.holidayOnDate57) ? window.holidayOnDate57(_hn137 + ' ' + _MN137[_holMn137 - 1]) : null;
                  if (_holAns137) { try { window.__zaharTail11 = true; } catch (eHt137) {} window.zaharStamp121('shelves'); return _fz103(_yo88(_holAns137)); }
                } else if (!_holFresh137 && !window.__zaharAgeAsked && !(window.__zaharPhenWait && (Date.now() - (window.__zaharPhenWait.ts || 0)) < 180000)) {
                  try { window.__zaharTail11 = true; } catch (eTq137) {}
                  return _fz103(_yo88('Не разобралъ по лентѣ, {N}: что за число «' + _hn137 + '» вы имѣли въ виду — градусы за окномъ, число мѣсяца али иное что? Уточните по чину.'));
                }
              }
            }

            if (_hasTctx130 || (_pureT130 && _tWord137)) {
              var _tm130 = _g130.match(/(-?\d{1,2}(?:[.,]\d+)?)/);
              if (_tm130) {
                var _tv130 = parseFloat(_tm130[1].replace(',', '.'));
                if (_tv130 >= -60 && _tv130 <= 50) {
                  var _st130 = z75tempValue();
                  try {
                    var _k130 = 'zahar_guest_' + String(window.ZAHAR_USER_NAME || window.__zaharGuestName || 'temp').replace(/[^а-яёa-z]/gi, '').toUpperCase();
                    var _r130 = null; try { _r130 = JSON.parse(localStorage.getItem(_k130) || 'null'); } catch (eR130) { _r130 = null; }
                    _r130 = _r130 || {};
                    _r130.guestWx = { t: _tv130, ts: Date.now() }; _r130.temp = _tv130; _r130.ts = Date.now();
                    localStorage.setItem(_k130, JSON.stringify(_r130));
                  } catch (eW130) {}
                  try { window.__zaharGuestWx59 = (window.__zaharTurn59e || 0); } catch (eGW130) {}
                  var _gt130 = (_tv130 < 0 ? '-' : '+') + Math.round(Math.abs(_tv130)) + '°С';
                  if (_st130 !== null) {
                    var _d130 = Math.round(Math.abs(_st130 - _tv130));
                    var _rel130 = (_tv130 < _st130) ? 'у васъ холоднѣе' : 'у васъ теплѣе';
                    _V130 = [
                      'На станціи градусникъ нынчѣ ' + tempShort101(_st130) + ', у васъ ' + _gt130 + ' — ' + _rel130 + ' на ' + _d130 + '°. Въ тетрадку записалъ.',
                      'Записалъ, {N}: у васъ ' + _gt130 + '; станція доноситъ ' + tempShort101(_st130) + '. Разницу приметьте.',
                      'Вѣсточку принялъ: у васъ ' + _gt130 + ', а на станціи ' + tempShort101(_st130) + '. Въ тетрадку въписалъ.'
                    ];
                  } else {
                    _V130 = ['На словахъ вамъ верю, {N}: записалъ — у васъ ' + _gt130 + '. Приборъ мой молчитъ, сверимъ опосля.'];
                  }
                }
              }
            }
          }
          if (_V130) {
            var _turn130 = (window.__zaharTurn59e || 0);
            var _vi130 = _turn130 % _V130.length;
            if (window.__zaharGuestWx130 && window.__zaharGuestWx130.turn === _turn130 && window.__zaharGuestWx130.idx === _vi130) _vi130 = (_vi130 + 1) % _V130.length;
            window.__zaharGuestWx130 = { turn: _turn130, idx: _vi130 };
            window.zaharStamp121('chat');
            return _fz103(_yo88(fill(_V130[_vi130])));
          }
        }
      } catch (eG130) {}
      try { r = zaharGuard75Wx(args[0]); if (r != null) window.zaharStamp121('chat') /* №155: канонъ — реле chat на ШИНЕ 8 */; } catch (eW75) { r = null; }
      if (r != null) return _fz103(_yo88(r));
      try { r = zaharGuard73Answer(args[0]); } catch (eG73) { r = null; }
      if (r != null) return _fz103(_yo88(r));
      try { r = zaharGuard71Answer(args[0]); } catch (eG71) { r = null; }
      try { window.zaharGuard71Answer = zaharGuard71Answer; } catch (eG71x) {} /* №96: выносъ guard71 на окно — перехватъ датъ изъ outerPre103 */
      if (r != null) return _fz103(_yo88(r));
            r = _yo88(f.apply(this, args));
      try { var _r87g = (window.ZAHAR87 && typeof window.ZAHAR87.post === 'function') ? window.ZAHAR87.post(args[0], r) : null; } catch (ePost87g) { _r87g = null; }
      return _fz103((_r87g != null) ? _r87g : r);

    };
    g.__zaharGuard71 = true;
    window.ZAHAR_ASK = g;
    window.__zaharWrap71Done = true; /* №102: флагъ въ файлѣ — переживетъ любые обертки */

  }
  setTimeout(zaharWrap71, 80);
  setInterval(function () { try { zaharWrap71(); } catch (eW71) {} }, 500);
  /* №110 п.2: финальная обёртка g98 поверхъ embed/lex — накатывается постоянно */
  /* №161: финальная обёртка g98 — только пока embed-диспетчер не всталъ на вершину */
  setInterval(function () { try { if (window.zaharFinalEnsure98 && !(window.ZAHAR_ASK && window.ZAHAR_ASK.__zahar_patched)) window.zaharFinalEnsure98(); } catch (eFE110) {} }, 1200);

})();




console.log('ZAHAR-90 загружен');
(function () {
  'use strict';
  if (window.ZAHAR87) return;
      var st = { ask: false, pat: false, patDone: false, tries: 0, cd: 0, turn: 0, askedTurn: -999, age: null, patName: '', tripDay: null, lastFish: -999, lastHunt: -999 };
  try {
    var raw = JSON.parse(localStorage.getItem('zahar_age87_v2') || 'null');
            if (raw) { st.tries = raw.t || 0; st.cd = raw.c || 0; st.age = raw.a || null; st.patDone = !!raw.p; st.patName = raw.pn || ''; st.tripDay = raw.td || null; }
  } catch (e0) {}
  window.ZAHAR87 = st;
  window.ZAHAR87.dbg = function () { return JSON.stringify(st); };
     window.ZAHAR87.pre = pre87; window.ZAHAR87.post = post87; window.ZAHAR87.tick = function () { try { st.turn++; } catch (eT87) {} };
   window.ZAHAR87.saveTrip = function (iso) { try { st.tripDay = String(iso || '') || null; window.ZAHAR_TRIP_DAY = st.tripDay; save(); try { localStorage.setItem('ZAHAR_TRIP_DAY', st.tripDay || ''); } catch (eLS101) {} } catch (eST101) {} };

    window.zaharAgeAsk = function () { try { st.cd = 0; st.tries = 0; st.ask = false; st.askedTurn = -999; save(); console.log('[pre87 №101] возрастной вопросъ разблокированъ'); return 'разблокировано'; } catch (eAA101) { return null; } };

    function save() { try { localStorage.setItem('zahar_age87_v2', JSON.stringify({ t: st.tries, c: st.cd, a: st.age, p: st.patDone, pn: st.patName, td: st.tripDay })); } catch (e) {} }
  function nm() { return String(window.ZAHAR_USER_NAME || ''); }
  function addr() { try { var _an112 = String(window.__zaharGuestName || (window.ZAHAR_PROFILE && window.ZAHAR_PROFILE.get ? (window.ZAHAR_PROFILE.get().name || '') : '') || '').trim(); if (_an112 && ((window.__zaharTurn59e || 0) % 5 !== 0)) return _an112.split(/\s+/)[0]; } catch (eA112b) {} return window.ZAHAR_USER_GENDER === 'f' ? 'сударыня' : 'сударь'; }
  function N() { return nm() ? nm() : addr(); }
  function fillN(t) { return String(t).replace(/\{N\}/g, N()).replace(/\{A\}/g, addr()); }
  function s87(q) { return String(q || '').toLowerCase().replace(/ё/g, 'е').replace(/ѣ/g, 'е').replace(/[ъь]/g, ' ').replace(/\s+/g, ' ').trim(); }
  function pick(a) { return __zDeck156(a); }
  function yearWord(v) {
    var m10 = v % 10, m100 = v % 100;
    if (m10 === 1 && m100 !== 11) return 'годъ';
    if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return 'года';
    return 'годовъ';
  }
  function hasPat() { return /[а-я]+(?:вич|ович|евич|вна|евна|овна|ична)$/i.test(nm()); }
  function nb() { try { return (typeof window.zaharMemory === 'function' && window.zaharMemory() && window.zaharMemory().notebook) ? window.zaharMemory().notebook : null; } catch (e) { return null; } }
  var AGE_Q = ' А позволите ли узнать, {N}: сколькихъ годовъ вы? Въ тетрадку запишу — по годамъ и вежливость моя выправится.';
  var AGEQX101 = ['А позволите ли узнать, {N}: что за лѣта вашія? Въ тетрадку запишу.','Позвольте осведомиться, {N}: сколькихъ годовъ? Къ вежливости.','Не погрешу ли, {N}: сколько лѣтъ? Въ тетрадку — по чину.','Любопытно бы знать, {N}: сколько вамъ годовъ?'];
  var PAT_Q = ' Позвольте узнать еще, {N}: по отчеству какъ величать? Въ тетрадку запишу.';
  var TOPIC87 = /(кто ты|кто вы|как тебя звать|как вас звать|как звать|сколько тебе|сколько вам|сколько годов|как дела|как поживаешь|как жизнь|как сам|чем занимаешься|чем занимаетесь|что делаешь|что делаете|служ|родител|отец|мать|семья|училс|школ|где жив|откуда|родом|чай|книг|хобби|любишь|любите|как выглядиш|внешност|устал|скучно|грустно|тоскливо|болен|болею|не спал|тайга|настроен)|зарабатыва|оклад|жалован|получаешь/;
  var W87 = { 'двадцать': 20, 'тридцать': 30, 'сорок': 40, 'пятьдесят': 50, 'шестьдесят': 60, 'семьдесят': 70, 'восемьдесят': 80, 'девяносто': 90 };
  var U87 = { 'один': 1, 'одна': 1, 'два': 2, 'две': 2, 'три': 3, 'четыре': 4, 'пять': 5, 'шесть': 6, 'семь': 7, 'восемь': 8, 'девять': 9 };
  function parseAge(q) { q = String(q || '').toLowerCase().replace(/ё/g, 'е').replace(/[ъ]/g, '');
    var bad = /(?:(?:^|[^а-я])(минут|минуту|час[аов]*|дн[ейя]|сутк|недел|месяц|сантиметр|градус)|последнему|полудня|полуднем)/.test(q);
    var m = q.match(/мне\s+(?:уже\s+|почти\s+)?(\d{1,2})(?:\s+\S+)?/);
    if (m) { var v = +m[1]; if (v >= 5 && v <= 99 && !bad) return v; }
    var w = q.match(/(двадцать|тридцать|сорок|пятьдесят|шестьдесят|семьдесят|восемьдесят|девяносто)(?:\s+(один|одна|два|две|три|четыре|пять|шесть|семь|восемь|девять))?(?:\s+(?:год|год[ау]|лет|лѣт))?/);
    if (w) {
      var t = W87[w[1]] || 0, u = w[2] ? (U87[w[2]] || 0) : 0, v2 = t + u;
      if (v2 >= 20 && (w[3] || st.ask) && !bad) return v2;
    }
    if (st.ask) {
      var p = q.match(/^(\d{1,2})$/);
      if (p) { var v3 = +p[1]; if (v3 >= 5 && v3 <= 99) return v3; }
      var p2 = q.match(/(\d{1,2})\s*(?:год|год[аоуы]|лет|лѣт)(?:\s|$)/);
      if (p2) { var v4 = +p2[1]; if (v4 >= 5 && v4 <= 99 && !bad) return v4; }
    }
    return null;
  }
  var RYBAK87 = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.RYBAK87) || [];
  var PLAN87 = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.PLAN87) || [];
    var INVITE_YES86 = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.INVITE_YES86) || [];

  var INVITE_NO86 = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.INVITE_NO86) || [];

    var fish87 = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.fish87) || {};
  fish87['щук'] = fish87['щука']; fish87['окун'] = fish87['окунь']; fish87['пескар'] = fish87['пескарь']; fish87['карас'] = fish87['карась']; fish87['яз'] = fish87['язь']; fish87['леш'] = fish87['лещ'];

  fish87['сорог'] = fish87['сорога']; fish87['плотв'] = fish87['плотва']; fish87['пеляд'] = fish87['пелядь'];
  try { window.ZAHAR_FISH87 = fish87; } catch (eFE87) {}

  function obCache() {
    try {
      var ob = JSON.parse(localStorage.getItem('barnaul-ob-level') || 'null');
      try { zaharRiverNote127(ob); } catch (eNB127b) {}
      if (ob && !zaharObFresh129(ob)) return null; /* №129: свежесть по хелперу (ts и дата замера) */
      return ob;
    } catch (e) { return null; }
  }
  /* === №102 эт.5: пулы краткихъ репликъ === */
var GREET_ADD_W101 = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.GREET_ADD_W101) || [];
var GREET_ADD_S101 = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.GREET_ADD_S101) || [];
var SPR_REACT101 = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.SPR_REACT101) || [];
var SPR_NIT101 = (window.ZAHAR_PHRASES && window.ZAHAR_PHRASES.SPR_NIT101) || [];
function greetAdd101(r){try{if(!window.__zaharGreetFlag101||!r||typeof r!=='string')return r;if((window.__zaharGreetTick101!=null)&&(window.__zaharTurn59e||0)!==window.__zaharGreetTick101){window.__zaharGreetFlag101=false;return r;} /* №190 эт.7: чужой ходъ — хвоста нѣтъ */window.__zaharGreetFlag101=false;var mo=new Date().getMonth();var P=(mo>=10||mo<=1)?GREET_ADD_W101:GREET_ADD_S101;return r+' '+P[Math.floor(Math.random()*P.length)];}catch(eG101){return r;}}
function pre87(q) {
    if (st.cd && Date.now() >= st.cd) { st.cd = 0; st.tries = 0; save(); }
    if (st.ask && (st.turn - st.askedTurn) >= 4) {
      st.ask = false; st.tries++;
      if (st.tries >= 2) { st.cd = Date.now() + 3 * 3600 * 1000; st.tries = 0; }
      save();
    }
        var s = s87(String(q || '').toLowerCase());

    if (!s) return null;
    /* ==== №103 эт.6: стражи прежде слоевъ (локальная строка — краш исключенъ) ==== */
    var _s103 = String(s || '');
    /* ==== №128: гейты прежде слоевъ — тема, словарь, возрастъ, отчество ==== */
    var _q128 = String(q || '');
    try { if (typeof window.zaharTalesTopic === 'function') window.zaharTalesTopic(_q128); } catch (eTT128) {}
    try {
      if (typeof window.zaharDictArticle126 === 'function' && !(typeof window.zaharFishIntent174 === 'function' && window.zaharFishIntent174(_q128) === 'klev')) { /* №175: интентъ 'klev' прежде словаря — статья молчитъ, дорога къ рыбьей сводкѣ въ нижнихъ слояхъ */
        var _art128 = window.zaharDictArticle126(_q128);
        if (_art128 && _art128.w && _art128.d) {
          var _nmd128 = String(window.ZAHAR_USER_NAME || 'сударь');
          console.info('[pre87 №128] словарная статья:', _art128.w);
          window.zaharStamp121('lex'); return 'Слово «' + _art128.w + '», ' + _nmd128 + ': ' + _art128.b + ' ' + _art128.d;
        }
      }
    } catch (eGD128) {}
    var _mBare128 = /^(\d{1,3})$/.exec(_s103);
    var _mMine128 = /(?:^|[^а-я])мн[еѣ]\s+(\d{1,3})\b/.exec(_s103);
    var _mAgeW128 = /(?:^|[^а-я])(\d{1,3})\s*(?:год(?:а|ы)?|лет|годк)/.exec(_s103);
    var _age128 = null;
    if (_mBare128 && window.__zaharAgeAsked) _age128 = parseInt(_mBare128[1], 10);
    else if (_mMine128) _age128 = parseInt(_mMine128[1], 10);
    else if (_mAgeW128) _age128 = parseInt(_mAgeW128[1], 10);
    if (_age128 != null && _age128 > 0 && _age128 < 130) {
      var _nma128 = String(window.ZAHAR_USER_NAME || 'сударь');
      var _had128 = null;
      try { _had128 = window.ZAHAR_USER_AGE || (window.ZAHAR87 && window.ZAHAR87.age) || null; } catch (eH128) {}
      try { window.ZAHAR_USER_AGE = _age128; } catch (eA1) {}
      try { if (window.ZAHAR87) window.ZAHAR87.age = _age128; } catch (eA2) {}
      try {
        var _memA128 = (typeof zaharMemory === 'function') ? zaharMemory() : null;
        if (_memA128 && _memA128.notebook) {
          _memA128.notebook.age = _age128;
          try { persistNotebook(); } catch (eA3) {}
        }
      } catch (eA4) {}
      console.info('[pre87 №128] возрастъ записанъ:', _age128);
      window.__z128patT = Date.now();
      var _wA128 = numWords128(_age128) + ' ' + yearWord128(_age128);
      if (_had128 && Number(_had128) === _age128) return 'Уже въ тетрадкѣ, ' + _nma128 + ': ' + _wA128 + ' записано. А какъ по отчеству васъ величать?';
      return 'Записалъ въ тетрадку, ' + _nma128 + ': ' + _wA128 + '. А какъ по отчеству васъ величать?';
    }
    var _patGate128 = (window.__z128patT && Date.now() - window.__z128patT < 10 * 60 * 1000) ||
      /(?:мое|мо[её])\s+отчество|отца\s+(?:зовут|зовутъ|имя)\s+[а-яё]/i.test(_q128) ||
      /^\s*[а-яё]+(?:ович|евич|ична|инична|евна|вич|ич)[ъь]?\s*\.?\s*$/i.test(_s103);
    if (_patGate128) {
      /* №128 эт.2: склейка честная — «юр евич» → «юрьевич» (еръ возвращаю по головкѣ на согласной),
         «максим юрьевич» → отчество по послѣднему слову; старое испорченное отчество въ имени счищаю */
      var _pat128 = null;
      var _mPatW128 = /(?:мое|мо[её])\s+отчество\s+([а-яё]{4,25})/i.exec(_q128);
      var _mDad128 = /отца\s+(?:зовут|зовутъ|имя)\s+([а-яё]{3,25})/i.exec(_q128);
      if (_mPatW128) {
        _pat128 = _mPatW128[1].replace(/[^а-яё]/g, '');
      } else if (_mDad128) {
        var _dadKey128 = _mDad128[1].toLowerCase().replace(/ё/g, 'е').replace(/ѣ/g, 'е').replace(/[ъь]/g, '');
        var _patEntry128 = (typeof window.FATHER_PAT12 !== 'undefined') ? window.FATHER_PAT12[_dadKey128] : null;
        if (_patEntry128) _pat128 = (String(window.ZAHAR_USER_GENDER || 'm') === 'f') ? _patEntry128[1] : _patEntry128[0];
      }
      if (!_pat128) {
      var _msuf128 = _q128.match(/(\S+)\s+(ович|евич|ична|инична|евна|овна|вич|ич)([ъь])?\s*$/);
      if (_msuf128) {
        var _hd128 = _msuf128[1].replace(/[^а-яёъь]/g, '');
        if (_hd128.length >= 2 && /[^аеиоуыэюяё]$/i.test(_hd128) && !/ь$/i.test(_hd128)) _hd128 += 'ь';
        _pat128 = _hd128 + _msuf128[2] + (_msuf128[3] === 'ь' ? 'ъ' : '');
      } else {
        var _lw128 = _q128.split(/\s+/).pop().replace(/[^а-яёъь-]/g, '').replace(/[ъь]+$/, '');
        if (_lw128 && _lw128.length <= 20 && /(?:ович|евич|ична|инична|евна|ич)$/.test(_lw128)) _pat128 = _lw128 + (/[^аеиоуыэюяё]$/.test(_lw128) ? 'ъ' : '');
      }
      }
      if (_pat128) {
        _pat128 = _pat128.charAt(0).toUpperCase() + _pat128.slice(1);
        var _nmp128 = String(window.ZAHAR_USER_NAME || 'сударь');
        var _base128 = String(window.ZAHAR_USER_NAME || '').trim().replace(/(?:\s+[а-яё]+(?:вич|ович|евич|ична|инична|евна|овна|вна|ич)[ъь]?)+\s*$/i, '');
        var _full128 = (_base128 ? _base128 + ' ' : '') + _pat128;
        try { if (typeof window.zaharSetName === 'function') window.zaharSetName(_base128); } catch (ePN1) {}
        try {
          var _memP128 = (typeof zaharMemory === 'function') ? zaharMemory() : null;
          if (_memP128 && _memP128.notebook) {
            _memP128.notebook.name = _full128;
            try { persistNotebook(); } catch (ePN2) {}
          }
        } catch (ePN3) {}
        try { if (window.ZAHAR_PROFILE && window.ZAHAR_PROFILE.notePerson) window.ZAHAR_PROFILE.notePerson(_base128, _pat128, null, null, null); } catch (eNP128) {}
      console.info('[pre87 №128] отчество принято:', _pat128);
        window.__z128patT = 0;
        return _full128 + ' — такъ и запомню, ' + _nmp128 + ': вежливѣе и не скажешь.';
      }
    }
    /* ==== конецъ гейтовъ №128 ==== */
    /* === №125: чинъ тетрадного узнаванья — про гостя отвечаю по тетрадкѣ, а не своей биографіей === */
    try {
      var _g125 = String(_s103 || '');
      var _isMine125 = /(?:(?:^|[^а-я])(лет|годов|годы|возраст))/.test(_g125)
        && /(?:(?:^|[^а-я])(мне|у меня|мой|моя|мо[её])|озимое)/.test(_g125)
        && !/[0-9]/.test(_g125)
        && !/двадцат|тридцат|сорок|пятдесят|шестидесят|семидесят|восемьдесят|девяност/.test(_g125)
        && !/тебе|тебя|у тебя|(?:(?:^|[^а-я])тво[йяеимх])|(?:(?:^|[^а-я])вам)|(?:(?:^|[^а-я])ваш)|захар/.test(_g125)
        && !/кл[её]в|поймал|(?:(?:^|[^а-я])улов)|рыб/.test(_g125);
      var _isPat125 = /отчеств/.test(_g125)
        && /у меня|(?:(?:^|[^а-я])мо[её]|озимое)|(?:(?:^|[^а-я])как)/.test(_g125)
        && !/тебе|тебя|у тебя|(?:(?:^|[^а-я])тво[йяеимх])|захар/.test(_g125);
      var _isBare125 = /^а\s+у\s+меня\s*[.?!]*$/.test(_g125);
      if (_isMine125) {
        var _age125 = window.ZAHAR_USER_AGE || st.age || ((window.ZAHAR_PROFILE && typeof window.ZAHAR_PROFILE.get === 'function') ? (Number(window.ZAHAR_PROFILE.get().age) || 0) : 0) || null;
        if (_age125) return femizeOut103(fillN('Въ тетрадке у меня записано: вамъ ' + _age125 + ' ' + yearWord(_age125) + ', {N}. Такъ вы о себѣ докладывали.'));
        window.__zaharAgeAsked = true;
        return femizeOut103(fillN(prePick101([
          'Виноватъ, {N}: въ тетрадкѣ о вашемъ возрастѣ пусто. Доложите — запишу.',
          'Не докладывали, {N}: сколькихъ годовъ вы? Въ тетрадку запишу.',
          'Въ тетрадкѣ о вашемъ возрастѣ пусто, {N}. Извольте доложить — запишу.'
        ])));
      }
      if (_isPat125) {
        /* эт.12б: отчество безъ возраста — принять на совести гостя (№128 безъ patT) */
        var _isPatAsk15 = /(?:какое|каково|помниш[ъь]?|записан|знаеш[ъь]?)/i.test(_g125); /* №170: «знаешь» въ условіи */ /* №93: «помнишь» нормализация съѣдаеть ь — помнишъ */ /* эт.15 №86 */
        try {
          /* эт.15 №86: одиночное отчество — «моё отчество сергеевичъ» */
          var _mPatSolo15 = _g125.match(/(?:мо[её]|у\s+меня)?\s*отчество\s+([а-яё]+(?:ович|евич|ична|инична|евна|овна|вна|вич|ич)[ъь]?)/i);
          if (_mPatSolo15 && !_isPatAsk15) {
            var _patSolo15 = _mPatSolo15[1].charAt(0).toUpperCase() + _mPatSolo15[1].slice(1);
            _patSolo15 = _patSolo15.replace(/([гкх])е/g, '$1ѣ');
            if (/[^аеиоуыэюяёъь]$/.test(_patSolo15)) _patSolo15 += 'ъ';
            if (!window.ZAHAR_USER_NAME) {
              try { window.__zaharPatTemp15 = _patSolo15; } catch (ePatS15) {}
              try { if (window.ZAHAR_PROFILE && typeof window.ZAHAR_PROFILE.notePerson === 'function') window.ZAHAR_PROFILE.notePerson('', _patSolo15); } catch (ePatS15p) {} /* №89: отчество въ тетрадь + ожиданіе имени */
              try { window.__zaharExpectName103 = true; } catch (ePatS15x) {}
              return femizeOut103(fillN('Отчество ваше, {N}, — ' + _patSolo15 + ' — въ тетрадку вписалъ. А имя какъ васъ величать? Въ тетрадку по чину запишу.'));
            }
            var _baseSolo15 = String(window.ZAHAR_USER_NAME || '').trim().replace(/(?:\s+[а-яё]+(?:вич|ович|евич|ична|инична|евна|овна|вна|вич|ич)[ъь]?)+\s*$/i, '');
            var _fullSolo15 = (_baseSolo15 ? _baseSolo15 + ' ' : '') + _patSolo15;
            window.ZAHAR_USER_NAME = _fullSolo15;
            try { if (window.ZAHAR_PROFILE && typeof window.ZAHAR_PROFILE.notePerson === 'function') window.ZAHAR_PROFILE.notePerson(_baseSolo15, _patSolo15); } catch (ePatS15b) {}
            window.__z128patT = Date.now();
            return femizeOut103(fillN(_fullSolo15 + ' — такъ и запомню, {N}: вежливѣе и не скажешь.'));
          }
          var _mPatP75 = _g125.match(/(\S+)\s+(ович|евич|ична|инична|евна|овна|вич|ич)([ъь])?\s*[.!?]*$/i);
          if (_mPatP75) {
            var _hdP75 = _mPatP75[1].replace(/[^а-яёъь]/g, '');
            if (_hdP75.length >= 2 && /[^аеиоуыэюяё]$/i.test(_hdP75) && !/ь$/i.test(_hdP75)) _hdP75 += 'ь';
            var _patP75 = _hdP75 + _mPatP75[2] + (_mPatP75[3] === 'ь' ? 'ъ' : '');
            /* эт.12е: ъ на согласномъ концѣ, если гость не поставилъ (юрьевичъ) */
            if (/[^аеиоуыэюяёъь]$/.test(_patP75)) _patP75 += 'ъ';
            _patP75 = _patP75.replace(/([гкх])е/g, '$1ѣ'); /* эт.15 №86: канонъ съ ятомъ */
            _patP75 = _patP75.charAt(0).toUpperCase() + _patP75.slice(1);
            var _nmP75 = String(window.ZAHAR_USER_NAME || 'сударь');
            var _baseP75 = String(window.ZAHAR_USER_NAME || '').trim().replace(/(?:\s+[а-яё]+(?:вич|ович|евич|ична|инична|евна|овна|вна|ич)[ъь]?)+\s*$/i, '');
            var _fullP75 = (_baseP75 ? _baseP75 + ' ' : '') + _patP75;
            if (!_baseP75) { /* эт.15 №86: безъ имени — не пишемъ отчество вместо имени */
              try { window.__zaharPatTemp15 = _patP75; } catch (ePatP15) {}
              try { if (window.ZAHAR_PROFILE && typeof window.ZAHAR_PROFILE.notePerson === 'function') window.ZAHAR_PROFILE.notePerson('', _patP75); } catch (ePatP15p) {} /* №89: отчество въ тетрадь + ожиданіе имени */
              try { window.__zaharExpectName103 = true; } catch (ePatP15x) {}
              return femizeOut103(fillN('Отчество ваше, {N}, — ' + _patP75 + ' — въ тетрадку вписалъ. А имя какъ васъ величать? Въ тетрадку по чину запишу.'));
            }
            try { if (typeof window.zaharSetName === 'function') window.zaharSetName(_baseP75); } catch (ePN1b) {}
            try {
              var _memP75 = (typeof zaharMemory === 'function') ? zaharMemory() : null;
              if (_memP75 && _memP75.notebook) { _memP75.notebook.name = _fullP75; try { persistNotebook(); } catch (ePN2b) {} }
            } catch (ePN3b) {}
            window.__z128patT = Date.now();
            return femizeOut103(fillN(_fullP75 + ' — такъ и запомню, ' + _nmP75 + ': вежливѣе и не скажешь.'));
          }
        } catch (ePatP75) {}
        /* эт.15 №86: чтение изъ тетради — только на вопросительные формы */
        var _profPat125 = '';
        try { if (window.ZAHAR_PROFILE && typeof window.ZAHAR_PROFILE.get === 'function') { var _gp125 = window.ZAHAR_PROFILE.get(); if (_gp125 && _gp125.patronym) _profPat125 = String(_gp125.patronym); } } catch (eGP125) {} /* №89: отчество и изъ тетради */
        try { /* №93: тетрадь-профиль — patronym прямо изъ хранилища, если профиль пустъ */
          if (!_profPat125) {
            var _pnote93 = null;
            try { _pnote93 = JSON.parse(localStorage.getItem('zahar_guest__temp') || 'null'); } catch (ePR93a) { _pnote93 = null; }
            if (!_pnote93) {
              var _pkey93 = 'zahar_guest_' + String(window.ZAHAR_USER_NAME || window.__zaharName || '').trim().replace(/[^а-яёa-z]/gi, '').toUpperCase();
              if (_pkey93 && _pkey93 !== 'zahar_guest_') { try { _pnote93 = JSON.parse(localStorage.getItem(_pkey93) || 'null'); } catch (ePR93b) { _pnote93 = null; } }
            }
            var _patRead93 = ''; try { _patRead93 = (_pnote93.patronym || _pnote93['отчество'] || '') + ''; } catch (ePR93c) {} if (String(_patRead93).trim()) _profPat125 = String(_patRead93).trim(); /* №93: въ тетради графѣ «отчество» по чину */
          }
        } catch (ePR93) {}
        if (_isPatAsk15 && (hasPat() || _profPat125)) return femizeOut103(fillN('Величать васъ, {N}, — ' + (_profPat125 || nm()) + '. Такъ въ тетрадкѣ записано.'));
        if (_isPatAsk15) return femizeOut103(fillN(prePick101([
          'Виноватъ, {N}: въ тетрадкѣ отечества вашего нѣтъ. Скажите — запишу и буду по отчеству величать.',
          'Обѣщаго отечества въ тетрадкѣ не слыхалъ, {N}. Доложите — запишу.'
        ])));
        return femizeOut103(fillN('Отчество ваше, {N}? Въ тетрадку запишу — по чину.'));
      }
      if (_isBare125) {
        return femizeOut103(fillN(prePick101([
          'А у васъ что, {N}? Договаривайте — въ тетрадь запишу.',
          'Что у васъ, {N}? Депеша коротка — докончите.',
          'Слушаю васъ, {N}: «а у меня» — а дальше-то? Договорите до конца.'
        ])));
      }
    } catch (e125) {}
    function femizeOut103(x) { return x; } /* №103: локальный пропускъ — полъ правитъ _fz103 на внешней дверѣ */
    /* №113: гейт кафе/трактира — прежде всѣхъ нитей и вспоминанья сговора */
    try {
      var _g113 = String(_s103 || '').toLowerCase().replace(/ё/g, 'е');
      var _isCafe113 = /кафе|кафейн|кофейн/.test(_g113) && /(пошли|пойд|сходим|ид[её]м|идем|сходить|зайд|заходим|заглянем|сбегаем|сбегать|давай|кошл)/.test(_g113);
      var _isTav113 = /трактир/.test(_g113) && /(?:(?:^|[^а-я])(пойд|пошли|сходим|идем|ид[её]м|сходить|когда|заходим|заглянем|тогда))/.test(_g113) && !/(?:(?:^|[^а-я])(гд[её]|улиц|адрес|находится|иркутской|что такое))/.test(_g113);
      if (_isCafe113 || _isTav113) {
        if (_isCafe113 && window.ZAHAR_CUSTOM_DATA && window.ZAHAR_CUSTOM_DATA.pairs) {
          var _cp113 = null;
          for (var _ci113 = 0; _ci113 < window.ZAHAR_CUSTOM_DATA.pairs.length; _ci113++) {
            var _pq113 = window.ZAHAR_CUSTOM_DATA.pairs[_ci113];
            var _qj113 = ((_pq113.qs || []).join(' ') + ' ' + (_pq113.q || ''));
            if (_pq113.vars && _pq113.vars.length && /каф/.test(_qj113)) { _cp113 = _pq113; break; }
          }
          if (_cp113) {
            var _vs113 = _cp113.vars; var _v113 = __zDeck156(_vs113);
            return femizeOut103(fillN(String(_v113.t || '')));
          }
        }
        if (_isCafe113) return null; /* №153: кафе не подменяется трактиромъ — пряма на кастомную пару */
        return femizeOut103(fillN(zaharTavernReply112()));
      }
    } catch (eGate113) {}
    /* №103 эт.11: земляки — прежде словаря и записки второй */
    if (/земляк/.test(_s103)) {
      return femizeOut103(fillN(prePick101([
        'Земляки, {N} — доброе дѣло! Депеши отъ своихъ читаются охотнѣе.',
        'Стало быть, земляки, {N}. На Оби рыбачить вмѣсте — тутъ и знакомиться сподручнѣе.',
        'Землякъ въ проводѣ — радъ вдвойне, {N}: Барнаулъ нашъ городъ славный.'
      ])));
    }
    /* №103 эт.6: вода — чистый вопрос о температуре воды: воздухъ, а не уровень моста */
    if (/температур/.test(_s103) && /(?:(?:^|[^а-я])вод(а|ы|у|ой|е))/.test(_s103) && !/уровн|подъ(е|ё)м|(?:(?:^|[^а-я])мал[ао])|прибыл|убыл|(?:(?:^|[^а-я])спал)/.test(_s103)) {
      if (typeof answerTempShort === 'function') {
        try {
          return answerTempShort().then(function (_w103) {
            return femizeOut103(fill(String(_w103 || '').replace(/^Метеорная станція доноситъ:\s*/, 'Температуру воды, {N}, по датчикамъ не меряютъ — воздухъ такъ: ')));
          });
        } catch (eW103a) {}
      }
      return femizeOut103(fillN('Температуру воды, {N}, по датчикамъ не меряютъ: аппарат смотритъ на воздухъ. Спросите «температура» — скажу градусы.'));
    }
    /* уловъ: «я вчера поймал окуня» → похвала + статья + нерѣстъ по сезону */
    if (/(^|\s)я\s+(вчера\s+|недавно\s+|сегодня\s+|только что\s+)?(поймал|поймала|удил|удила|наловил|вытащил[аи]?|выудил[аи]?)/.test(_s103) || /(^|\s)(поймал|вытащил|выудил)[аи]?\s/.test(_s103)) {
      var _fk103 = '';
      try {
        var _STEM103 = [[/на[лł]им/,'налим'],[/ст(е|ё|ѣ)рл/,'стерлядь'],[/нельм/,'нельма'],[/муксун/,'муксун'],[/таймен/,'таймень'],[/хариус/,'хариус'],[/п(е|ё|ѣ)ляд/,'пелядь'],[/пескар/,'пескарь'],[/окун/,'окунь'],[/щук/,'щука'],[/судак/,'судак'],[/л(е|ё|ѣ)щ/,'лещ'],[/ел(ь|ъ)?ец/,'елец'],[/яз(ь|а|у|е|я|ом)|яз\s/,'язь'],[/ерш/,'ерш'],[/сорог/,'сорога'],[/плотв/,'плотва'],[/карас/,'карась'],[/осетр/,'осетр']];
        for (var _si103 = 0; _si103 < _STEM103.length; _si103++) { if (_STEM103[_si103][0].test(_s103)) { _fk103 = _STEM103[_si103][1]; break; } }
      } catch (eS103) { _fk103 = ''; }
      var _FI103 = (typeof fish87 !== 'undefined' && fish87 && fish87[_fk103]) ? fish87 : (window.ZAHAR_FISH87 || {});
      var _art103 = _FI103[_fk103] || _FI103[String(_fk103).replace(/[ья]$/, '')] || '';
      var SP103 = { 'налим':[12,1,2],'щука':[4,5],'окунь':[5,6],'судак':[5,6],'лещ':[5,6],'язь':[5,6],'ерш':[4,5],'сорога':[4,5],'плотва':[5,6],'карась':[5,6],'елец':[3,4],'пескарь':[5,8],'пелядь':[9,10],'хариус':[4,5],'таймень':[9,10],'муксун':[9,10],'нельма':[9,10],'стерлядь':[5,6],'осетр':[5,6] };
      var _mn103 = ['январь','февраль','мартъ','апрель','май','іюнь','іюль','августъ','сентябрь','октябрь','ноябрь','декабрь'];
      var _note103 = '';
      if (_fk103 && SP103[_fk103]) {
        var _sp = SP103[_fk103], _mo = new Date().getMonth() + 1, _hit = false;
        for (var _i103 = 0; _i103 < _sp.length; _i103++) if (_sp[_i103] === _mo) _hit = true;
        if (_hit) _note103 = ' А въ примету, {N}: у него нерѣстъ ' + (_sp.length > 2 ? 'декабрь — февраль' : _mn103[_sp[0] - 1] + ' — ' + _mn103[_sp[_sp.length - 1] - 1]) + ' — въ пору нерѣста рыбу берегите, отпустите помоложе.';
      }
      try { window.__zaharLastCatch103 = { w: _fk103, ts: Date.now(), turn: (window.__zaharTurn59e || 0)}; } catch (eLC103) {}
      try { if (_fk103 && window.ZAHAR_PROFILE) window.ZAHAR_PROFILE.noteCatch(_fk103, 0); } catch (eNC6) {}
      return femizeOut103(fillN(prePick101([
        'Поздравляю, {N}: рыба въ рукѣ — дѣло очевидно!',
        'Славно, {N}! Съ уловомъ и рука тверѣе.',
        'Хвалю, {N}: не въ вранье, а въ дѣлѣ — уловъ засчитанъ.',
        'И славно, {N}! Аппаратъ поздравляетъ — записываю въ тетрадку.',
        'Отлично, {N}! Рыба не промахнулась — значитъ, снасть вѣрная.'
      , 'Диво, {N}: и вправду въ руки взялъ!','Вотъ это промыселъ, {N}.','Не всякій такой трофей достанетъ, {N}.','Экій уловъ, {N}! Снасть твоя дѣло знаетъ.','Славная добыча, {N}. Хвастаться не грешно.','Ну и рука у васъ, {N}, вѣрная.' ]) + ' ' + (_art103 ? zaharSeason103(_k74103 || can11, _art103) : 'А какая рыба — запишу въ тетрадку и примѣты сверю, {N}.') + _note103));
    }
    /* анафора клѣва: «а какой у него клѣвъ» — по свежему улову */
    if (/кл[её]в/.test(_s103) && /у него|про него|о нем|о н[её]м/.test(_s103)) {
      var _lc103 = window.__zaharLastCatch103 || null;
      /* №114: сперва последняя обсужденная рыба, уловъ — запасомъ */
      var _ft114 = window.__zaharFishTalk114 || null;
      if (_ft114 && (Date.now() - (_ft114.ts || 0)) < 600000) {
        try { if (typeof zaharFishReply === 'function') { var _fr114 = zaharFishReply(_ft114.fish); if (_fr114) { window.zaharStamp121('klev'); return _fr114; } } } catch (eFT114) {}
      }
      var _k74103 = (window.ZAHAR_K74 && window.ZAHAR_K74.data && window.ZAHAR_K74.data.days && window.ZAHAR_K74.data.days[0]) || null;
      if (!_k74103 && _lc103 && (Date.now() - _lc103.ts) < 600000) {
        return femizeOut103(fillN(prePick101([
          'По памяти так, {N}: былъ клѣвъ — не значитъ, что и нынче держится. Спросите примѣты — сверю по станціи.',
          'Ежели вчера клевало, {N}, нынче рыба можетъ и передумать — дѣло ея своенравное.',
          'Клѣвъ — дѣло минутное, {N}: вчера брало, а сегодня вхолостую бываетъ. Примѣты у меня спросите.',
          'Не поклянусь, {N}: клѣвъ у него былъ, а будетъ ли — по примѣтамъ скажу точнѣе.',
          'Память моя цѣпкая, {N}, но рыба — нѣтъ: примѣты скажутъ.'
        ])));
      }
      if (!_k74103) return femizeOut103(fillN('Не помню за нимъ клѣва, {N}: по примѣтамъ спросите — скажу точно.'));
      /* сводка есть — клѣв-воротамъ */
    }
    /* «когда пойдем» безъ дѣла — уточненіе (№158 рыбалку не глотаетъ, трактиръ отдельно) */
    if (/(?:(?:^|[^а-я])когда)/.test(_s103) && /(пойдем|пойдемте|пойду|сходим)/.test(_s103) && !/рыбалк|рыбач|тракт|(?:(?:^|[^а-я])об[ьи])|удочк|завтрак|обѣд|служб|контор/.test(_s103)) {
      return femizeOut103(fillN(prePick101([
        'Въ чемъ дѣло, {N}: на рыбалку или въ трактиръ? Назовите — срокъ въ тетрадку поставлю.',
        'Куда же, {N}? На Обь или въ чайную «Сибирскій»? Отвѣтьте — воскресенье запишу.',
        'Уточните, {N}: рыбалка или трактиръ — тогда и число назову.'
      ])));
    }
    /* похвала знанію рыбалки */
    if (/(?:(?:^|[^а-я])(знаток|умелец|мастак|профессор|учен[а-я]*|знат[а-я]*)|выучен|выучение|обучение|обучен)/.test(_s103) && /рыб|кл[её]в|(?:(?:^|[^а-я])об[ьи])/.test(_s103)) {
      return femizeOut103(fillN(prePick101([
        'Смѣшно, {N}: я аппаратомъ служу, а рыбное дѣло по сводкѣ да трактирнымъ бѣседамъ знаю.',
        'Льстите, {N}: рукамъ моихъ рыба покуда не довѣрилась — по сводкѣ сверяю.',
        'Спасибо, {N}: знаніе у меня изъ тетрадокъ да чужихъ разсказовъ.'
      ])));
    }
    /* «я работаю» — про собеседника */
    if (/^я\s+(работаю|служу|на службе|занят|занята|тружусь)/.test(_s103)) {
      return femizeOut103(fillN(prePick101([
        'И славно, {N}. А я покуда ленту правлю: депеши стучатъ.',
        'Заняты дѣлом — хвалю, {N}. Работа — первый человекъ.',
        'Служба — службой, {N}: а у меня смена вечерами — аппарат не молчитъ.'
      ])));
    }
    /* ѣлка по чину 1896 */
    if (/(^|\s)(елк|ёлк)/.test(_s103)) {
      return femizeOut103(fillN(prePick101([
        'О ѣлкѣ, {N}: по новѣшнему обычаю въ домахъ ставятъ — свечи да бумажныя игрушки, съ подарками.',
        'Ѣлку торгуютъ на рынкѣ, {N}: срубленныя, съ макушкой. Цены просятъ порядочные.',
        'Ставить ѣлку — обычай новый, {N}: въ газетахъ пишутъ, отъ немцевъ пошелъ. Дѣтямъ любопытно.',
        'Самъ ѣлки не ставилъ, {N}: въ станціи рождественскую ѣлку для дѣтей устраивали — въ минувшій годъ.',
        'Ѣлка въ домѣ — гостья изъ лѣса, {N}: красиво, да иголки на полу — потомъ мети.',
        'Вѣроятно, къ Рождеству поставите, {N}: ѣлку наряжаютъ съ вечера, свечи зажигаютъ въ сочельникъ.',
        'Про ѣлку слыхалъ отъ мальчишекъ, {N}: обещаютъ подарки подъ нею. Верю ли — не знаю, но любопытно.',
        'Ѣлку съвозятъ изъ лѣса, {N}: обозами; въ городѣ на площадяхъ торгуютъ — пихта да сосна.'
      ])));
    }
    /* голое «добро/ладно/буде» — согласіе при живомъ приглашеніи */
    if (/^(добро|ладно|буде|хорошо|согласен|согласна|давай|ид[её]м|ид[её]мте|договорились)(\s+(в|во)\s+воскресенье)?\.?$/i.test(_s103)) {
      var _inv103 = window.__zaharInvite59 || null;
      var _invOk103 = _inv103 && ((window.__zaharTurn59e || 0) - (_inv103.tick || -9)) <= ((_inv103.t === 'fish') ? 3 : 2); /* №148: рыбьему следу — запась */
      if (_invOk103) {
        var _d103 = new Date(); var _ad103 = (7 - _d103.getDay()) % 7; if (_ad103 === 0) _ad103 = 7;
        _d103.setDate(_d103.getDate() + _ad103);
        var _iso103 = _d103.toISOString().slice(0, 10);
        try { if (window.ZAHAR87 && window.ZAHAR87.saveTrip) window.ZAHAR87.saveTrip(_iso103); window.ZAHAR_TRIP_DAY = _iso103; } catch (eC103) {}
        try { delete window.__zaharInvite59; } catch (eI103) {}
        try { window.zaharStamp121('chat'); } catch (eS147g) {}
        return femizeOut103(fillN(prePick101([
          'Извольте, {N}: въ воскресенье, ' + _d103.getDate() + '-е ' + ['января','февраля','марта','апреля','мая','іюня','іюля','августа','сентября','октября','ноября','декабря'][_d103.getMonth()] + ' — на Обь къ зорѣ, снасть наведите съ вечера.',
          'Записано, {N}: воскресенье, ' + _d103.getDate() + '-е ' + ['января','февраля','марта','апреля','мая','іюня','іюля','августа','сентября','октября','ноября','декабря'][_d103.getMonth()] + '. Уха въ котелкѣ будетъ по первому разряду.',
          'Добро, {N}: въ воскресенье, ' + _d103.getDate() + '-е ' + ['января','февраля','марта','апреля','мая','іюня','іюля','августа','сентября','октября','ноября','декабря'][_d103.getMonth()] + ' — жду на берегу.'
        ])));
      }
      return femizeOut103(fillN(prePick101(['Добро, {N}.', 'Ладно, {N}.', 'Буде, {N}.', 'Такъ и запишу, {N}.'])));
    }
    /* ==== конецъ стражей №103 ==== */
    /* №102 эт.5: ночной страж — прежде всѣхъ слоевъ */
    var _h101 = new Date().getHours();
    if (_h101 >= 22 || _h101 < 6) {
      if (/добр(ое|о|ая)?\s*утр/i.test(String(q || '')) && !/не\s+добр/i.test(String(q || ''))) {
        return fillN(prePick101(NIGHT101));
      }
    } else if (/^(привет|здравств|добры[йя])/i.test(String(q || '')) || /добр(ое|о|ая)?\s*утро|добры[йя]\s+ден|добры[йя]\s+вечер/i.test(String(q || ''))) {
      window.__zaharGreetFlag101 = true; window.__zaharGreetTick101 = (window.__zaharTurn59e || 0); /* №190 эт.7: штампъ хода */
    }
    /* №102 эт.5: нить блица о спиннингѣ — живетъ ровно одинъ ходъ */
    if (window.__zaharNit101) {
      delete window.__zaharNit101;
      if (!/\?/.test(String(q || '')) && !/^(привет|здравств|добры|до свидан|пока)/i.test(s) && s && s.length <= 60) {
        var _rn101 = prePick101(SPR_REACT101);
        if (Math.random() < 0.6) _rn101 += ' ' + prePick101(SPR_NIT101);
        return fillN(_rn101);
      }
    }
    /* №101 эт.4: журнал предпочтеній — на каждой депешѣ */
    try { if (typeof window.__zaharPrefCatch === 'function') window.__zaharPrefCatch(s); } catch (ePC101) {}
    function prePick101(arr) { return __zDeck156(arr); }
    /* №101 эт.4: имя — прежде рыбных нитей */
    if (/(меня\s+зовут|зовут\s+меня|мо[её]\s+имя)/.test(s)) return null;
    /* №101 эт.4: спиннинг — снасть заморская */
    if (/спиннинг|спининг/.test(s)) {
      try { window.__zaharNit101 = true; } catch (eN101) {}
      return fillN(prePick101([
        'Спиннингомъ, {N}, самъ не промышлялъ — Жюль Вернъ въ книжкахъ хвалитъ, а у насъ на Оби удочка да закидка вернѣе.',
        'О спиннингѣ читалъ, {N}, у Верна: снасть заморская. У промысловиковъ въ трактирѣ слыхалъ — блесна на лескѣ да катушка.',
        'Спиннингомъ бьютъ щуку на дальней рѣкѣ, {N}, — такъ въ газетахъ писано. У насъ на Оби живецъ да дорожка честнее.',
        'Заводской такой снасти въ лавкахъ нашихъ покуда не видѣлъ, {N}. Попробуете — и мне поведайте: въ тетрадку запишу.',
        'Спиннингомъ, {N}, самъ не промышлялъ — у насъ на Оби гуляютъ удочкой да закидкою. Промысловики въ трактирѣ упоминали: блесна на лескѣ, катушка, забросъ рукой. Заводской такой снасти въ лавкахъ нашихъ покуда не видѣлъ — попробуете, и мне поведайте.',
        'О спиннингѣ слыхалъ, {N}, отъ промысловиковъ — снасть заморская, въ нашихъ краяхъ редкая. Живцомъ или дорожкою вернѣе будетъ.'
      ]));
    }
    /* №101 эт.4: похвала */
    if (/^(отличн|прекрасн|молодец|умница|здорово|славн|браво|восхит|похвальн|любо|толков|честь и хвала)/i.test(s)) {
      return fillN(prePick101([
        'Спасибо, {N}. Доброе слово смену веселитъ — депеши ровнее пойдутъ.',
        'Кланяюсь, {N}. Похвала отъ гостя — дороже начальственной похвалки.',
        'Спасибо на добромъ словѣ, {N}. Такъ и запишу.',
        'Приятно слышать, {N}: за доброе слово и слово ответомъ.',
        'Радъ стараться, {N}. На линіи похвалы реже депешъ бываютъ.'
      ]));
    }
    /* №101 эт.3: вспоминанье сговора — дата въ журналѣ, прежде слоевъ */
    if (/обеща|сговор|договорили/.test(s) && /(?:(?:^|[^а-я])когда)/.test(s) && !/трактир|кафе|кафейн|кофейн/.test(s)) {
      var _td101 = window.ZAHAR_TRIP_DAY || null; try { if (!_td101) _td101 = localStorage.getItem('ZAHAR_TRIP_DAY'); } catch (eTD102) {}
      if (_td101 && /^\d{4}-\d{2}-\d{2}$/.test(String(_td101))) {
        var _d101r = new Date(String(_td101) + 'T12:00:00');
        var _mo101 = ['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
        var _past101 = _d101r.getTime() < Date.now() - 12 * 3600 * 1000;
        var _ds101 = _d101r.getDate() + '-е ' + _mo101[_d101r.getMonth()];
        return fillN(prePick101([
          (_past101 ? 'Обѣщаніе было, {N}: въ воскресенье, ' : 'Обѣщаніе въ силѣ, {N}: въ воскресенье, ') + _ds101 + ' — къ зорѣ на Обь, уха въ котелкѣ будетъ.',
          'Значится въ тетрадкѣ, {N}: воскресенье, ' + _ds101 + '. Снасть наведите съ вечера — я съ червями.',
          'Въ силѣ, {N}: воскресенье, ' + _ds101 + ', на Обь къ зорѣ — уха въ котелкѣ по первому разряду.',
          'Помню, {N}: воскресенье, ' + _ds101 + ' — стою у омута, покуда светло.',
          'Записано, {N}: воскресенье, ' + _ds101 + '. Жду на берегу съ удочкой.'
        ]));
      }
      return fillN(prePick101(['О сговорѣ покуда не поминалось, {N}. Буде желаете — на грядущее воскресенье и сговоримся: на Обь къ рассвету, снасть наведите съ вечера.','Не сговорились, {N}, — впустую вчера погуторили. Ничего: в другой разъ на Обь пойдемъ.','Сговора не было, {N}. Портеру «Братьевъ Ворсиныхъ» стаканъ — и въ тетрадку запишу грядущее воскресенье.','Покуда не сговорились, {N}: обещаній въ тетрадкѣ ноль. Назовите день — и запишу.','Не поминалось, {N}. Шулюмъ съ портеромъ — это съговор, а не рыбалка.']));
    }
    /* №101 эт.3: копилка — прежде слоевъ (мозгъ перехватывалъ «не встрѣчалось») */
    if (/(?:(?:^|[^а-я])копиш)|копишь|копите|копить|(?:(?:^|[^а-я])коплю)/.test(s)) {
      return fill(pick([
        'Копѣчка къ копѣчкѣ, {N}: на берданку копится. Къ Пасхѣ, дастъ Богъ, достанется — и въ тайгу.',
        'Коплю, {N}, съ жалованія: пятакъ къ пятаку. Накопится — тульская двустволка шестнадцатаго калибра моя будетъ.',
        'Копится, {N}: уже половина есть. Остальное къ Пасхѣ доберу, и берданка въ тайгѣ отшумитъ.',
        'На ружье коплю, {N}: съ жалованія пятакъ къ пятаку. Берданку промысловики расхваливали — вотъ къ ней и копейка едетъ.',
        'Копилка на ружье, {N}: каждый пятакъ отъ жалованія туда ложится. Покуда въ тайгу хожу по чужимъ разсказамъ.',
        'На охотничье ружье коплю, {N}: въ трактирѣ у промысловиковъ ружья разсматриваю. Дай Богъ, къ Пасхѣ достанется.',
        'Ружье желаю, {N} — и коплю на него со всѣхъ пятаковъ. Съ ружьемъ, по слову промысловиковъ, и въ тайгу не страшно.',
        'На ружье, {N}: пятакъ къ пятаку. На заморскія лакомства казенныя деньги не тратятъ.'
      ]));
    }

         if (!nm()) { try { var _nbN = nb(); if (_nbN && _nbN.name) window.ZAHAR_USER_NAME = _nbN.name; } catch (eNN91) {} }
        /* === №101 (25.11.2026): память о рыбѣ — карта локальная; ходъ памяти самолѣчится; сбои видны === */
    var FISH_STEMS101 = { 'карас':'карась','налим':'налим','судак':'судак','щук':'щука','окун':'окунь','ерш':'ерш','лещ':'лещ','яз':'язь','хариус':'хариус','таймен':'таймень','стерля':'стерлядь','осетр':'осетр','пескар':'пескарь','плотв':'плотва','сорог':'сорога','чебак':'сорога','чабак':'сорога','сазан':'сазан','карп':'сазан','елец':'елец','ельц':'елец','нельм':'нельма','муксун':'муксун','пеляд':'пелядь','сырок':'сырок','ленок':'ленок','уклейк':'уклейка','уклей':'уклейка','густер':'густера' };
    try {
            

      var _wd101 = s.split(/[^а-я]+/), _fish101 = null, _fishSet190 = {};
      for (var _i101 = 0; _i101 < _wd101.length; _i101++) {
        var _t101 = _wd101[_i101];
        for (var _c101 = 0; _c101 <= 2 && _t101; _c101++) {
          var _cu101 = _t101.slice(0, _t101.length - _c101);
          if (_cu101 && FISH_STEMS101[_cu101]) { if (!_fishSet190[FISH_STEMS101[_cu101]]) _fishSet190[FISH_STEMS101[_cu101]] = 1; if (!_fish101) _fish101 = FISH_STEMS101[_cu101]; break; }
        }
      }
            var _fishCnt190 = 0; for (var _kC190 in _fishSet190) _fishCnt190++;
      if (_fishCnt190 > 1) console.info('[№190] рыбъ въ депешѣ:', _fishCnt190);
      if (_fish101) console.info('[№101] рыба въ депешѣ:', _fish101);
      var _fishNow101 = _fish101; /* №100: рыба именно въ депешѣ */
if (!_fish101 && window.__zaharFishEarly && ((window.__zaharTurn59e || 0) - (window.__zaharFishEarlyTime || 0)) <= 1) { _fish101 = window.__zaharFishEarly; } /* №106: ранняя память — дожившая до слоя */

      if (_fish101) { st.lastFish92 = _fish101; st.lastFish92Turn = st.turn; }
      s = s.replace(/ловят(?=[^а-я]|$)/g, 'ловит'); /* №105: «ловят» → «ловит» на любую депешу */

      if (st.__mem101 !== st.lastFish92) { st.__mem101 = st.lastFish92; if (st.lastFish92) console.info('[№101] память смѣнилась:', st.lastFish92); }
            var _fishCtx101 = /(?:(?:^|[^а-я])лов|половит|улов)|снаст|(?:(?:^|[^а-я])клю)|кл[её]в|пойм|рыбач|удочк|блесн|мормыш|живец|нажив|жор/.test(s) || /^(расскажи|поведай)\s+про\s+(него|нее|его|ее)/.test(s);
      /* №190 эт.2: две рыбы въ депешѣ — въ folly-сводку по каждой, а не по первой изъ памяти */
      if (_fishCnt190 > 1 && _fishCtx101) { try { window.__zaharFishTheme59 = Date.now(); } catch (eFth190g) {} var _frM190 = (typeof window.zaharFishReply === 'function') ? window.zaharFishReply(s) : null; if (_frM190) { window.zaharStamp121('klev'); return _frM190; } } /* №190 эт.7: зовъ через окно */
      if (!_fish101 && _fishCtx101 && st.lastFish92) {

        if (st.lastFish92Turn == null) st.lastFish92Turn = st.turn; /* самолѣченіе: память безъ хода — свежая */
        if ((st.turn - st.lastFish92Turn) <= 1) {
          var _stem101 = null;
          for (var _k101 in FISH_STEMS101) if (FISH_STEMS101[_k101] === st.lastFish92) { _stem101 = _k101; break; }
          if (_stem101) {
                        s = s.replace(new RegExp('(^|[^а-я])(него|нее|ее|ее|нее|ней)(?=[^а-я]|$)', 'g'), '$1' + _stem101);
            

            console.info('[№101] депеша послѣ замѣнъ:', s);
          }
        }
      }
    } catch (eM101) { console.warn('[№101] сбойъ скана:', eM101 && eM101.message); }

        /* №101: клѣвъ послѣдней рыбы; коли рыбы въ свѣдкѣ нѣтъ — Захаръ скажетъ по приметамъ */
    try {
      var _clv101 = /(?:(?:^|[^а-я])(кл[её]в|клю|бер[ёе]т)|расклевывает|поклевку|поклевки|расклевывают|поклевк|поклевка)/.test(s) || /ловит(ся)?/.test(s);var _genQ101 = /((?:что|кака[яо]|что за)\s*(?:сейчас\s*)?(?:кл[её]в|клю[её]т|бер[ёе]т|ловится))|((?:что|какая)\s*(?:сейчас\s*)?(?:рыба|рыбы)\s*(?:сейчас\s*)?(?:клю[её]т|бер[ёе]т|ловится))/.test(s);var _fishNow101 = null;
      if (_clv101) console.info('[№101] клѣвъ-ворота: рыба=' + st.lastFish92 + ' ходъПамяти=' + st.lastFish92Turn + ' ходъНыне=' + st.turn + ' запретКакЛов=' + /как\s+(?:[а-я]+\s+)?(?:лов|поймат)/.test(s) + ' рыба()' + (window.ZAHAR_Z74 && window.ZAHAR_K74.data && window.ZAHAR_K74.data.days ? 'есть' : 'нетъ') + ' статья=' + (function(){ try { return (window.ZAHAR_Z74.fishOf(window.ZAHAR_K74.data.days[0], st.lastFish92) ? 'есть' : 'нетъ'); } catch(e){ return 'сбой:' + e.message; } })());

      if (_clv101 && !/клюкв/.test(s) && !/(?:(?:^|[^а-я])(всех|всѣх|общ|сводк))/.test(s) && !/(?:^|[^а-я])(?:завтра|послезавтра)/.test(s) &&
          !/как\s+(?:[а-я]+\s+)?(?:лов|поймат)/.test(s) && !(_genQ101 && !_fishNow101) && st.lastFish92) {
        if (st.lastFish92Turn == null) st.lastFish92Turn = st.turn;
        if ((st.turn - st.lastFish92Turn) <= 1) {
          var _gB101 = st.lastFish92, _stB101 = null;
          for (var _kB101 in FISH_STEMS101) if (FISH_STEMS101[_kB101] === _gB101) { _stB101 = _kB101; break; }
          var _eB101 = null;
          if (window.ZAHAR_Z74 && window.ZAHAR_K74.data && window.ZAHAR_K74.data.days && window.ZAHAR_K74.data.days[0]) {
            var _fdB101 = window.ZAHAR_K74.data.days[0];
            _eB101 = window.ZAHAR_Z74.fishOf(_fdB101, _stB101) || window.ZAHAR_Z74.fishOf(_fdB101, _gB101) || window.ZAHAR_Z74.fishOf(_fdB101, _gB101 + 'ъ');
          }
          if (_eB101) {
            var _whyB101 = _eB101.why ? String(_eB101.why).trim() : '';
            var _fvB101 = (typeof _eB101.s === 'number') ? _eB101.s : ((typeof _eB101.score === 'number') ? _eB101.score : null);
            var _fscB101 = (_fvB101 !== null) ? Math.min(10, Math.max(1, Math.round(_fvB101 / 10))) : null;
            if (!(_whyB101 || _fscB101 !== null)) _eB101 = null; /* №103: пустая статья — какъ отсутствіе */
          }
          if (_eB101) {
            try { window.__zaharFishTheme59 = Date.now(); } catch (eFth101a) {} /* №190 эт.2 */ var _GENB101 = { 'щука':'щуки','окунь':'окуня','налим':'налима','ерш':'ерша','карась':'карася','лещ':'леща','сорога':'сороги','сазан':'сазана','язь':'язя','елец':'ельца','пескарь':'пескаря','пелядь':'пеляди','судак':'судака','хариус':'хариуса','таймень':'тайменя','стерлядь':'стерляди','осетр':'осетра','нельма':'нельмы','муксун':'мукуна','сырок':'сырка','ленок':'ленка','уклейка':'уклейки','густера':'густеры' };
            var _ballB101 = (_fscB101 !== null) ? (((window.z74kshort74) ? window.z74kshort74(Math.round(_fscB101)) : (_fscB101 >= 8 ? 'крепкій' : (_fscB101 >= 6 ? 'добрый' : (_fscB101 >= 4 ? 'серединный' : 'слабый'))))) : null;
            var _bodyB101 = _whyB101 || (_fscB101 >= 4 ? 'рыба беретъ, да безъ азарта' : 'рыба лѣнива, беретъ неохотно');
            var _tailB101 = (_fscB101 !== null) ? '' : '';
                        if (_gB101 === 'карась') return fillN('Про карася, {N}: по сводкѣ нынчѣ не беретъ — въ непоклѣвныхъ значится, въ иле зимовать легъ. Не донимайте его до лучшаго часа: въ другой разъ сверю.');
            return fillN('У ' + (_GENB101[_gB101] || _gB101) + ', {N}, ' + ((_ballB101) ? ('клѣвъ нынчѣ ' + _ballB101 + ': ' + _bodyB101) : ('клѣва нынчѣ не жди: ' + _bodyB101)) + '.' + _tailB101);
          } else {
            var _GENM101 = { 'щука':'щуку','окунь':'окуня','налим':'налима','ерш':'ерша','карась':'карася','лещ':'леща','сорога':'сорогу','сазан':'сазана','язь':'язя','елец':'ельца','пескарь':'пескаря','пелядь':'пелядь','судак':'судака','уклейка':'уклейку','густера':'густеру' };
            (function () { try {
              var _dX101 = window.ZAHAR_K74 && window.ZAHAR_K74.data && window.ZAHAR_K74.data.days;
              for (var _diX101 = 1; _diX101 <= 2 && _dX101 && _dX101[_diX101]; _diX101++) {
                var _eX101 = window.ZAHAR_Z74.fishOf(_dX101[_diX101], _stB101) || window.ZAHAR_Z74.fishOf(_dX101[_diX101], _gB101) || window.ZAHAR_Z74.fishOf(_dX101[_diX101], _gB101 + 'ъ');
                if (_eX101) {
                  var _vX101 = (typeof _eX101.s === 'number') ? _eX101.s : ((typeof _eX101.score === 'number') ? _eX101.score : null);
                  var _scX101 = (_vX101 !== null) ? Math.min(10, Math.max(1, Math.round(_vX101 / 10))) : null;
                  if (_scX101 !== null) {
                    var _whX101 = (_diX101 === 1) ? 'на завтра' : 'на послезавтра';
                    return fillN('Свѣдка нынчѣ молчитъ, {N}, да ' + _whX101 + ' клѣвъ ' + (z74genderOf(_gB101) === 'f' ? 'у ней' : 'у него') + ' — ' + z74kshort(_scX101) + ((typeof _eX101.why === 'string' && _eX101.why) ? ': ' + _eX101.why : '') + '.');
                  }
                }
              }
            } catch (eX101) {}
            return fillN('Про ' + (_GENM101[_gB101] || _gB101) + ', {N}, свѣдка нынчѣ молчитъ — изъ перечня выпала. По приметамъ сужу: вода студеная, хищникъ побойче, мирная рыба смирна. Какъ вѣсть придетъ — скажу точнѣе.'); })()
          }
        }
      }
    } catch (eB101) { console.warn('[№101] сбойъ клѣва:', eB101 && eB101.message); }


    /* №100: клѣвъ послѣдней рыбы — по сводкѣ, а не общій */
    try {
      if (_clv101 && !/клюкв/.test(s) && !/(?:(?:^|[^а-я])(всех|всѣх|общ|сводк))/.test(s) && !/(?:^|[^а-я])(?:завтра|послезавтра)/.test(s) &&
          !(_genQ101 && !_fishNow101) && !/как\s+(?:[а-я]+\s+)?(?:лов|поймат)/.test(s) &&
          st.lastFish92 && st.lastFish92Turn != null && (st.turn - st.lastFish92Turn) <= 1) {
        var _gB100 = st.lastFish92, _stB100 = null;
        for (var _kB100 in FISH_K2W59) if (FISH_K2W59[_kB100] === _gB100) { _stB100 = _kB100; break; }
        var _eB100 = null;
        if (window.ZAHAR_Z74 && window.ZAHAR_K74.data && window.ZAHAR_K74.data.days && window.ZAHAR_K74.data.days[0]) {
          var _fdB100 = window.ZAHAR_K74.data.days[0];
          _eB100 = window.ZAHAR_Z74.fishOf(_fdB100, _stB100) || window.ZAHAR_Z74.fishOf(_fdB100, _gB100) || window.ZAHAR_Z74.fishOf(_fdB100, _gB100 + 'ъ');
        }
        if (_eB100) {
          var _whyB100 = _eB100.why ? String(_eB100.why).trim() : '';
          var _fvB100 = (typeof _eB100.s === 'number') ? _eB100.s : ((typeof _eB100.score === 'number') ? _eB100.score : null);
          var _fscB100 = (_fvB100 !== null) ? Math.min(10, Math.max(1, Math.round(_fvB100 / 10))) : null;
          if (_whyB100 || _fscB100 !== null) {
            try { window.__zaharFishTheme59 = Date.now(); } catch (eFth101b) {} /* №190 эт.2 */ var _GENB100 = { 'щука':'щуки','окунь':'окуня','налим':'налима','ерш':'ерша','карась':'карася','лещ':'леща','сорога':'сороги','сазан':'сазана','язь':'язя','елец':'ельца','пескарь':'пескаря','пелядь':'пеляди','судак':'судака','хариус':'хариуса','таймень':'тайменя','стерлядь':'стерляди','осетр':'осетра','нельма':'нельмы','муксун':'мукуна','сырок':'сырка','ленок':'ленка','уклейка':'уклейки','густера':'густеры' };
            var _ballB100 = (_fscB100 !== null) ? (((window.z74kshort74) ? window.z74kshort74(Math.round(_fscB100)) : (_fscB100 >= 8 ? 'крепкій' : (_fscB100 >= 6 ? 'добрый' : (_fscB100 >= 4 ? 'серединный' : 'слабый'))))) : null;
            var _bodyB100 = _whyB100 || (_fscB100 >= 4 ? 'рыба беретъ, да безъ азарта' : 'рыба лѣнива, беретъ неохотно');
            var _tailB100 = (_fscB100 !== null) ? '' : '';
            return fillN('У ' + (_GENB100[_gB100] || _gB100) + ', {N}, ' + ((_ballB100) ? ('клѣвъ нынчѣ ' + _ballB100 + ': ' + _bodyB100) : ('клѣва нынчѣ не жди: ' + _bodyB100)) + '.' + _tailB100);
          }
        }
      }
    } catch (eB100) {}

    if (st.pat) {
      if (/^(нет|не надо|не нужно|не скажу|отстань)$/.test(s)) { st.pat = false; save(); return fillN('Какъ скажете, {N} — останусь при имени.'); }
            var _patS = s.replace(/\s+/g, ''); /* №90: «ь» в s87 стал пробелом — «ю ревич» склеиваем */
      var pm = _patS.match(/^([а-я]+)$/);
      if (pm && /(?:вич|вна|ична)$/.test(pm[1])) {
        if (/ревич$/.test(pm[1])) pm[1] = pm[1].replace(/ревич$/, 'рьевич'); /* №90: восстановление «ь» — тем же приемом, что в страже-73 */
        var pat = pm[1].charAt(0).toUpperCase() + pm[1].slice(1);

        var cur = nm(), full = cur ? (/\s/.test(cur) ? cur.replace(/\s+\S+$/, ' ' + pat) : cur + ' ' + pat) : pat;
        window.ZAHAR_USER_NAME = full;
        var _nb = nb(); if (_nb) { try { _nb.name = full; } catch (eNB) {} }
        try { if (typeof window.zaharSetName === 'function') window.zaharSetName(full); } catch (eSN) {}
        st.pat = false; st.patDone = true; st.patName = pat; save();
        return fillN('Запишу, {N}: теперь такъ и звать-величать.');
      }
    }
    var v = parseAge(s);
    if (v !== null && (st.ask || /мне\s/.test(s))) {
      st.age = v; window.ZAHAR_USER_AGE = v;
      var _nbA = nb(); if (_nbA) { try { _nbA.age = v; if (typeof window.zaharSaveNotebook === 'function') window.zaharSaveNotebook(); } catch (eNA) {} }
      st.ask = false; st.tries = 0; st.cd = 0; save();
      var r = 'Запишу въ тетрадку, {N}: вамъ ' + v + ' ' + yearWord(v) + '.';
      if (!hasPat() && v >= 31) { st.pat = true; r += PAT_Q; }
      return fillN(r);
    }
     
        
/* №91: уровень и вода — отдаю старой веткѣ, она отвечает фразой водомѣрнаго поста */
    if (/уровен/.test(s) || (/(температур|градус|тепл)/.test(s) && /(?:(?:^|[^а-я])(вод|об[ьи]|рек)|паводок|перекатам|перекатах|перекаты|невод)/.test(s))) return null;

        if (/^(ты|вы)\s+рыбак$|^рыбак\s+ли\s+(ты|вы)$/.test(s)) return fillN(pick(RYBAK87));
             /* №93.1: короткая доводка «а завтра?» послѣ охотничьей темы */
    if (/^(а\s*)?завтра[?!.]*$/.test(s)) {
      var _lrP93 = (window.ZAHAR_SESSION && window.ZAHAR_SESSION.lastReply) ? String(window.ZAHAR_SESSION.lastReply).toLowerCase() : '';
      if (/(?:(?:^|[^а-я])(глухар|собол|косул|лос|охот|зайц)|неусталост)/.test(_lrP93) || (st.turn - st.lastHunt) <= 6) {
        return 'А завтра, ' + N() + ', смотрите по погодѣ: по оттепели дичь у воды держится, въ морозъ — по пороше. Спросите «какая погода завтра» — сверимъ сводку.';
      }
    }

    /* №93.2: доводка охоты — «а какъ на нея охотиться?» (раньше отсечки!) */
    if (/(как|чем)\s+(на\s+)?(не[яё]|нее|него|оно|их|его|нему|нем)\s+охотит/.test(s) && st.lastHuntName) {
      var _h92t = {
        'глухарь': 'Глухаря, {N}, стрѣляютъ подъ вечеръ на осинахъ: подходить тихонько, дробь крупная. А по веснѣ — на току, тамъ самъ выдастъ.',
        'тетерев': 'Тетерева, {N}, ищутъ на березовыхъ гривахъ: подъходъ тихій, дробь средняя.',
        'соболь': 'Соболь, {N}, — дѣло промысловиковъ: по слѣду со лайкой, капканы у тропъ; съ ружьемъ — дробь мелкая.',
        'косуля': 'Косуля, {N}: краденая ходьба противъ вѣтра, дробь первая, въ осокорникахъ на зорькѣ.',
        'заяц': 'Зайца, {N}, тропятъ по свежей порошѣ: слѣдъ читай, дробь вторая, выстрѣлъ съ руки.',
        'лиса': 'Лисицу, {N}, караулятъ у замерзшихъ старицъ: подходъ противъ вѣтра, дробь крупная, и безъ шума — слыхъ у нея острый.',
        'лось': 'Лося, {N}, стерегутъ на солонцахъ и переходахъ: подъходъ съ подветренной стороны, дробь крупная.'
      };
      if (_h92t[st.lastHuntName]) return fillN(_h92t[st.lastHuntName]);
    }

    /* №93: охота, зверь и служба — не рыбалка, дорога мимо */
    if (/(?:(?:^|[^а-я])(охот|глухар|собол|косул|лос|ружь|дроб)|неусталост)/.test(s)) {
      st.lastHunt = st.turn;
      st.lastHuntName = /глухар/.test(s) ? 'глухарь' : (/тетерев/.test(s) ? 'тетерев' : (/собол/.test(s) ? 'соболь' : (/косул/.test(s) ? 'косуля' : (/зайц/.test(s) ? 'заяц' : (/(?:(?:^|[^а-я])лис)/.test(s) ? 'лиса' : (/(?:(?:^|[^а-я])лос|неусталост)/.test(s) ? 'лось' : (st.lastHuntName || null)))))));
      return null;
    }
    if (/(?:(?:^|[^а-я])(работ|служб)|постобработка|отработал|поработаеш|обработки|отработали|обработчике)/.test(s) && /(пойду|пойд|ид[её]м|идеш)/.test(s)) {
      return fillN('На службу, {N}, — дѣло прежде всего. А я при аппарате: смена моя до вечера, а на Обь — въ воскресенье, выходной.');
    }






    fish87['щук'] = fish87['щука']; fish87['окун'] = fish87['окунь']; fish87['пескар'] = fish87['пескарь']; fish87['карас'] = fish87['карась']; fish87['яз'] = fish87['язь']; fish87['леш'] = fish87['лещ'];
    fish87['сорог'] = fish87['сорога']; fish87['плотв'] = fish87['плотва']; fish87['пеляд'] = fish87['пелядь'];
  try { window.ZAHAR_FISH87 = window.ZAHAR_FISH87 || fish87; } catch (eFE87b) {}

    function obCache() {
      try {
        var ob = JSON.parse(localStorage.getItem('barnaul-ob-level') || 'null');
        try { zaharRiverNote127(ob); } catch (eNB127c) {}
        if (ob && !zaharObFresh129(ob)) return null; /* №129: свежесть по хелперу (ts и дата замера) */
        return ob;
      } catch (e) { return null; }
    }

    /* №94: дата грядущего воскресенья — для сговора */
    var _sun92 = function () {
      var _mo94 = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
      var _d94 = new Date();
      var _ad94 = (7 - _d94.getDay()) % 7; if (_ad94 === 0) _ad94 = 7;
      _d94.setDate(_d94.getDate() + _ad94);
      return _d94.getDate() + '-е ' + _mo94[_d94.getMonth()];
    };
    var _dayTxt92 = function () { return (st.tripDay === 'воскресенье') ? ('воскресенье, ' + _sun92()) : st.tripDay; };

    /* №96: «а ты со мной пойдешь?» */
    if (/со\s+мной/.test(s) && /(пойд[её]ш|пойдете|пойд[её]м)/.test(s) && /(?:(?:^|[^а-я])(рыбалк|рыбачит|об[ьи]))/i.test(s)) {
      if (st.tripDay) return fillN('Взялъ, {N}: сговоръ на ' + _dayTxt92() + ' — на Обь къ рассвету. Уху въ котелкѣ обещаю.');
      return fillN('Зову меня? Выходной мой — воскресенье, {N}: тогда и на Обь сговоримся, клѣвъ примѣтами проверю.');
    }


    /* №94.1: доводки — «какъ ея ловить?» по послѣдней рыбѣ и голое «пойдем» */
    if (st.lastFish92) {
      if (/(как|чем|на\s+что)\s+(ея|ее|оно|их)\s+(лови|ловит|ловят|пойма|поймат)/.test(s) || /^(а\s*)?(как\s+)?(на\s+нее\s+)?лови(ть|т)?[?!.]*$/.test(s)) {
        var _artF94 = fish87[st.lastFish92];
        if (_artF94) return fillN(_artF94);
      }
    }
    if (/^(а?\s*)?(пойд[её]м|ид[её]м|пошли|сходим)[?!.]*$/.test(s)) {
      if (st.tripDay) return fillN('Жду, {N}: на ' + _dayTxt92() + ' — на Обь къ рассвету, снасть наведите съ вечера.');
      return fillN('На Обь — извольте, {N}. Назовите рыбу — сверю примѣты да сговоримся на воскресенье.');
    }

    /* №95: сыщик рыбы — находитъ рыбу въ любомъ порядкѣ словъ */
    var z95stem = function (w) {
      var _k95 = ['стерляд', 'нельм', 'щук', 'окун', 'налим', 'судак', 'карас', 'лещ', 'сорог', 'плотв', 'сазан', 'яз', 'ерш', 'елец', 'пескар', 'пеляд'];
      for (var _i95 = 0; _i95 < _k95.length; _i95++) if (w.indexOf(_k95[_i95]) === 0) return _k95[_i95];
      return null;
    };
    var _m92 = null;
    if (!/(?:(?:^|[^а-я])(кл[её]в|клю)|расклевывает|поклевку|поклевки|расклевывают|поклевк|поклевка)/.test(s)) {
      var _wds95 = s.split(/[^а-я]+/);
      for (var _wi95 = 0; _wi95 < _wds95.length && !_m92; _wi95++) {
                var _st95 = z95stem(_wds95[_wi95]);
        if (_st95) _m92 = [null, _st95];
      }
    }

        /* №92: рыбалка — дни, сговоръ, отказъ и память */
    var _day92 = null;
    if (/суббот/.test(s)) _day92 = 'субботу';
    else if (/пятниц/.test(s)) _day92 = 'пятницу';
    else if (/понедельн/.test(s)) _day92 = 'понедельникъ';
    else if (/вторник/.test(s)) _day92 = 'вторникъ';
    else if (/сред[ау]/.test(s)) _day92 = 'среду';
    else if (/четверг/.test(s)) _day92 = 'четвергъ';
    else if (/воскресен/.test(s)) _day92 = 'воскресенье';
    var _svc92 = function () {
      return fillN((_day92 === 'вторникъ' ? 'Во ' : 'Въ ') + _day92 + ', {N}, служба моя — съ аппарата не отлучусь. А вотъ въ воскресенье — выходной мой: тогда и на Обь сговоримся, клѣвъ примѣтами проверю.');
    };

    /* №92: отказъ — отдельный чин, работаетъ и безъ «пойдемъ» */
    if (/(не\s+(хочу|желаю|надобно|надо|нужно|могу|сможе)|не\s+(пойду|пойдем|пошли|сходим|идем)|неохот|откажусь|передумал)/.test(s) && /(рыбалк|рыбачит|на\s+рыб|на\s+об[ьи])/.test(s)) {
      st.lastFish = st.turn;
      if (_day92 && _day92 !== 'воскресенье') return _svc92();
      st.tripDay = null; save();
      return fillN('Какъ изволите, {N}. Обь не убѣжитъ — въ другое воскресенье сговоримся.');
    }

    /* №92: «когда» — отвечает, если рыбалка была темы или сговоръ есть */
    if (/(?:(?:^|[^а-я])когда)|(?:(?:^|[^а-я])огд[ау])|какой день/.test(s) && !/(?:(?:^|[^а-я])лун|полнолуние|полнолуния|полуночи|новолуний|полнолун|новолуние|полунощницы|новолуния|полнолуний|полнолунную)|затмен/.test(s) && !/трактир|кафе|кафейн|кофейн/.test(s) && ((/(пойд|пойдем|рыбалк|ид[её]м)/.test(s)) || (st.tripDay && /(рыбалк|обь|пойдем|пойду|ид[её]м)/.test(s)))) {
      st.lastFish = st.turn;
      if (st.tripDay) return fillN('Сговорились, {N}: на ' + zaharDayIso11(_dayTxt92()) + ' — на Обь къ рассвету, снасть наведите съ вечера. Жду!');
      return fillN('Выходной мой — воскресенье, {N}: тогда и на Обь сговоримся, клѣвъ примѣтами проверю.');
    }
    if ((/(?:(?:^|[^а-я])(пойд[её]м|пойдеш|пойду|пошли|сходим|сходит|собирайся|соберемся|выходим|отправляемся|ид[её]м|идеш))/.test(s) &&
        (/(рыбалк|рыбачит|на обь|ловит)/.test(s) || /(на|за)\s+(щук|окун|налим|судак|карас|лещ|сорог|плотв|сазан|язь|ерш|елец|пескар|пеляд)/.test(s))) ||
        (false)) {
      st.lastFish = st.turn;
      var _solo92 = (/(^|[^а-я])пойду([^а-я]|$)/.test(s)) || (/(^|[^а-я])иду([^а-я]|$)/.test(s)) || /собираюсь/.test(s);
      if (/(не\s+(могу|смогу|хочу|желаю|надо|нужно|пойду|пойдем|пошли|сходим)|занят|занята|неохот|(^|\s)дел[а]($|\s|[?!,.]))/.test(s)) {
        st.tripDay = null; save();
        return fillN('Какъ скажете, {N}: тогда перенесемъ — какъ освободитесь, сговоримся на грядущее воскресенье.');
      }
      if (_day92 && _day92 !== 'воскресенье') return _svc92();
      /* №92: конкретная рыба — по ея клеву изъ сводки */
      if (!_m92) _m92 =  s.match(/(?:на|за)\s+(щук|окун|налим|судак|карас|лещ|сорог|плотв|сазан|язь|ерш|елец|пескар|пеляд)/);
      if (_m92) {
        var _fs92 = _m92[1];
        if (_fs92 === 'плотв') _fs92 = 'сорог';
        if (_fs92 === 'стерляд' || _fs92 === 'нельм') {
          st.lastFish92 = (_fs92 === 'нельм') ? 'нельма' : 'стерлядь';
          return fillN((_fs92 === 'нельм')
            ? 'Постой, {N}: нельма въ ноябрѣ въ ямахъ зимовать отходитъ — она въ светлую пору на дорожку да на живца беретъ, а теперь снасть къ ней не наведете.'
            : 'Постой, {N}: стерлядь въ такую стужу на ямахъ зимовать легла — снасть къ ней наведете по открытой водѣ. А нынчѣ на живца налимъ пойдетъ.');
        }

        var _gn92 = _fs92;
        if (_fs92 === 'плотв' || _fs92 === 'сорог') _gn92 = 'сорога';
        else if (_fs92 === 'щук') _gn92 = 'щука';
        else if (_fs92 === 'окун') _gn92 = 'окунь';
        else if (_fs92 === 'пескар') _gn92 = 'пескарь';
                var _e92 = null;
        try {
          if (window.ZAHAR_Z74 && window.ZAHAR_K74.data && window.ZAHAR_K74.data.days && window.ZAHAR_K74.data.days[0]) {
            var _fd92 = window.ZAHAR_K74.data.days[0];
            _e92 = window.ZAHAR_Z74.fishOf(_fd92, _fs92)
                || window.ZAHAR_Z74.fishOf(_fd92, _gn92)
                || window.ZAHAR_Z74.fishOf(_fd92, _gn92 + 'ъ');
          }
        } catch (eF92) { _e92 = null; }

        var _facc = (window.ZAHAR_Z74 && window.ZAHAR_Z74.accOf) ? window.ZAHAR_Z74.accOf(_gn92) : ('на ' + _gn92);
        var _accMap92 = { 'пескарь': 'пескаря', 'налим': 'налима', 'щука': 'щуку', 'окунь': 'окуня', 'карась': 'карася', 'лещ': 'леща', 'сорога': 'сорогу', 'сазан': 'сазана', 'язь': 'язя', 'ерш': 'ерша', 'елец': 'елеца', 'пелядь': 'пелядь', 'судак': 'судака' };
        if (_facc === 'на ' + _gn92 && _accMap92[_gn92]) _facc = 'на ' + _accMap92[_gn92];
        var _fwhy = (_e92 && _e92.why) ? String(_e92.why).trim() : '';
        var _av92 = null;
        try {
          var _avs92 = (window.ZAHAR_K74.data && window.ZAHAR_K74.data.days[0].avoid) || [];
          for (var _ai92 = 0; _ai92 < _avs92.length; _ai92++) {
            var _an92 = String(_avs92[_ai92].n || _avs92[_ai92].name || '');
            var _ac92 = (window.ZAHAR_Z74 && window.ZAHAR_Z74.canOf) ? window.ZAHAR_Z74.canOf(_an92) : _an92;
            if (_ac92 && (_ac92.indexOf(_fs92) === 0 || _fs92.indexOf(_ac92) === 0)) { _av92 = _avs92[_ai92]; break; }
          }
        } catch (eAv92) {}
        var _adv92 = '';
        try {
          var _t92 = (window.ZAHAR_K74.data && window.ZAHAR_K74.data.days[0] && window.ZAHAR_K74.data.days[0].top && window.ZAHAR_K74.data.days[0].top.length) ? window.ZAHAR_K74.data.days[0].top[0] : null;
          if (_t92) {
            var _tn92 = _t92.n || _t92.name || '';
            var _tv = (typeof _t92.s === 'number') ? _t92.s : ((typeof _t92.score === 'number') ? _t92.score : null);
            var _tsc = (_tv !== null) ? Math.min(10, Math.max(1, Math.round(_tv / 10))) : null;
            if (_tn92 && _tsc !== null && _tsc >= 4) {
              var _ts92 = String(_tn92).toLowerCase();
              if (!(_ts92.indexOf(_fs92) === 0 || _fs92.indexOf(_ts92) === 0)) {
                _adv92 = ' А вотъ ' + _tn92.charAt(0).toUpperCase() + _tn92.slice(1) + ' нынчѣ беретъ бойче прочихъ — перекиньте снасть, {N}.';
              }
            }
          }
        } catch (eA92) {}
        if (!_adv92) _adv92 = ' Клѣвъ скромный у всѣхъ, {N} — стало быть, на Обь для души.';
        var _fv = (_e92 && (typeof _e92.s === 'number')) ? _e92.s : ((_e92 && (typeof _e92.score === 'number')) ? _e92.score : null);
        var _fsc = (_fv !== null) ? Math.min(10, Math.max(1, Math.round(_fv / 10))) : null;

        var _fgen = (window.ZAHAR_Z74 && window.ZAHAR_Z74.genderOf) ? window.ZAHAR_Z74.genderOf(_gn92) : 'm';
        st.lastFish92 = _gn92;
        var _who92 = (_fgen === 'f') ? 'она' : 'онъ';
        var _whyTxt92;
        if (_fwhy) {
          var _fwLow92 = _fwhy.charAt(0).toLowerCase() + _fwhy.slice(1);
          _whyTxt92 = /^клѣв/.test(_fwLow92) ? ('у него ' + _fwLow92) : (_who92 + ' ' + _fwLow92);
        } else {
          _whyTxt92 = 'клѣва не предвидится';
        }
        if (_av92 || (_fsc !== null && _fsc < 4)) {
          st.tripDay = null; save();
          if (_solo92) return fillN('Экий вы скорый, {N}: ' + _facc + ' нынчѣ слабо беретъ — ' + _whyTxt92 + '.' + _adv92);
          return fillN('Постой, {N}: ' + _facc + ' нынчѣ не пойду — ' + _whyTxt92 + '.' + _adv92);
        }
        if (_solo92) {
          return fillN('Хорошо, {N}: на зарѣ на Обь — снасть наведите съ вечера. Удачи на воде!' + (_fsc !== null ? ' Примѣты добрую вѣсть донесли.' : ''));
        }
                        if (_fsc === null) {
          st.tripDay = 'воскресенье'; save();
          var _phs92 = [
            'Пойду ' + _facc + ', {N}: по всемъ приметамъ клѣвъ нынчѣ вялый — рыба лѣнива, беретъ неохотно. Снасть наведите, на зарѣ попробуемъ.',
            'Что ж, пойду ' + _facc + ', {N}: хоть приметы на клѣвъ и скромныя — но разъ зовете, иду.',
            'Иду ' + _facc + ', {N}: скажу сразу — нынчѣ не рыбацкій день, клѣвъ вялъ. Терпѣніе запасите да снасть наведите съ вечера.',
            'Пойдем ' + _facc + ', {N}: нынчѣ по приметамъ клѣвъ смирный — не раздолье, да и не глухарь. На зарѣ попробуемъ.',
            'Что ж, {N}, пойду ' + _facc + ': клѣвъ нынчѣ тихій, какъ вода въ старицѣ. Авось да вытащимъ — был бы живецъ добрый.',
            'Иду, {N}: по всемъ признакамъ рыба нынчѣ лѣнива, клѣвъ вялый. Но поры никто не знаетъ напередъ — снасть наведите, попробуемъ.',
            'Пойду ' + _facc + ', {N}: нынчѣ приметы не ласковы — рыба ко дну прижалась, беретъ лениво. На зарѣ узнаемъ правду.'
          ];
          if (_tn92 && String(_tn92)) {
            _phs92.push('Хорошо, {N}, пойду ' + _facc + ': клѣвъ нынчѣ не изъ лучшихъ, по всемъ приметамъ вялый. Зато ' + _tn92 + ' чужой удачи не отыметъ.');
          }
          var _ph92 = __zDeck156(_phs92);
          return fillN(_ph92 + (String(_ph92).indexOf('чужой удачи') < 0 ? _adv92 : ''));
        }

      if (_solo92) {
        return fillN('Хорошо, {N}: на зарѣ на Обь — снасть наведите съ вечера. Удачи на воде!');
      }
      var _k92 = null;
      try { _k92 = (window.ZAHAR_K74 && window.ZAHAR_K74.data && window.ZAHAR_K74.data.days && window.ZAHAR_K74.data.days[0]) || null; } catch (eK92) {}
      var _sc92 = null;
      if (_k92) {
        var _raw92 = (_k92.score != null) ? _k92.score : ((_k92.s != null) ? _k92.s : ((_k92.k != null) ? _k92.k : ((_k92.bite != null) ? _k92.bite : null)));
        if (_raw92 != null && !isNaN(+_raw92)) {
          var _v92 = +_raw92;
          _sc92 = (_v92 <= 10) ? Math.round(_v92) : Math.min(10, Math.max(1, Math.round(_v92 / 10)));
        }
      }
      if (_sc92 !== null) {
        if (_sc92 >= 4) { st.tripDay = 'воскресенье'; save(); return fillN(pick(INVITE_YES86)); }
        return fillN(pick(INVITE_NO86));
      }
      st.tripDay = 'воскресенье'; save();
      return fillN(pick(PLAN87));
    }
    }
         /* №100: сказъ о рыбѣ — про саму рыбу, а не про снасть */
    try {
var FISH_TALE100 = (function () { try { return (window.ZAHAR_SHELVES && window.ZAHAR_SHELVES.FISH_TALE100) || {}; } catch (eS168) { return {}; } })();
      if (/расскаж|поведай|что за|кто так|\sпро\s|^про\s/.test(s) &&
          !/(?:(?:^|[^а-я])(лов|снаст|клю|кл[её]в|пойд|пошл|сход|ид[её]м|удочк|блесн|мормыш)|расклевывает|половит|поклевку|улов|поклевки|расклевывают|поклевк|поклевка)/.test(s) &&
          (typeof window.zaharFishIntent174 !== 'function' || window.zaharFishIntent174(s) !== 'klev')) { /* №174: при клёве статья молчитъ */
        var _wdT100 = s.split(/[^а-я]+/);
        for (var _iT100 = 0; _iT100 < _wdT100.length; _iT100++) {
          var _tT100 = _wdT100[_iT100];
          for (var _cT100 = 0; _cT100 <= 2 && _tT100; _cT100++) {
            var _cuT100 = _tT100.slice(0, _tT100.length - _cT100);
            if (_cuT100 && FISH_TALE100[_cuT100]) return fillN(FISH_TALE100[_cuT100]);
          }
        }
      }
    } catch (eT100) {}

        /* №90: s87 съелъ «ь» — «ловить» стало «ловит», «поймать» стало «поймат» */
       var hm = s.match(/как\s+лов(?:ит|ят)\s+([а-я]+)/) || s.match(/как\s+поймат\s+([а-я]+)/);
    var _wi90, _wd, _cut;
            if (!hm && /(?:(?:^|[^а-я])(?:как|рас[с]?ка[жз]|что за|кто так|поведай))/.test(s) && !/(?:(?:^|[^а-я])(кл[её]в|клю)|расклевывает|поклевку|поклевки|расклевывают|поклевк|поклевка)/.test(s) &&
 (/(?:(?:^|[^а-я])(ловит|поймат|снаст|брат|взят|рыбачит|удочк|рыбалк)|половит)/.test(s) || /(?:(?:^|[^а-я])(щук|окун|налим|судак|карас|лещ|сорог|плотв|сазан|язь|ерш|елец|пескар|пеляд))/.test(s))) {

      var _wds = s.split(/[^а-я]+/);
      for (_wi90 = 0; _wi90 < _wds.length && !hm; _wi90++) {
        _wd = _wds[_wi90];
        for (_cut = 0; _cut <= 3 && _wd; _cut++) {
          var _try = _wd.slice(0, _wd.length - _cut);
          if (_try && fish87[_try]) { hm = [null, _try]; break; }
        }
      }
    }

    if (hm) {
      var fw = hm[1], fx = fish87[fw] || fish87[fw.replace(/(а|у|е|ом|ой|ы|и)$/, '')];
      try{ var _fxk2w59=FISH_K2W59&&FISH_K2W59[String(_shM||'').toLowerCase().replace(/ё/g,'е')]; if(_fxk2w59) window.__zaharFishTalk114={fish:_fxk2w59,ts: Date.now(), turn: (window.__zaharTurn59e || 0)};}catch(eFT114a){}
if (fx) return fillN(fx);
    }

    return null;
  }
  function post87(q, r) {
    if (!r || typeof r !== 'string') return r;
    /* №128: нить отчества — взводится по вопросу въ ответѣ Захара */
    try { if (/по отчеству васъ величать/.test(String(r))) window.__z128patT = Date.now(); } catch (eP87) {}
    /* №97: «Договоръ въ депешахъ» — снасть по рыбѣ и сезону */
    if (/Договоръ въ депешахъ/.test(r)) {
      var _iceG = (new Date().getMonth() >= 10 || new Date().getMonth() <= 2);
      var _gear94 = {
        'щука': _iceG ? 'жерлицы со льда не забудьте' : 'жерлицы да блесну не забудьте',
        'окунь': _iceG ? 'мормышку да червя не забудьте' : 'удочку да червяка не забудьте',
        'карась': _iceG ? 'мотыля да мормышку не забудьте' : 'удочку да мякишъ не забудьте',
        'лещ': _iceG ? 'мотыля да мормышку не забудьте' : 'закидку да горохъ не забудьте',
        'налим': 'живца — ершика или пескаря — не забудьте',
        'сорога': _iceG ? 'мормышку да мотыля не забудьте' : 'удочку да опарыша не забудьте',
        'ерш': _iceG ? 'мормышку да червя не забудьте' : 'удочку да червяка не забудьте',
        'язь': _iceG ? 'мормышку да червя не забудьте' : 'удочку да опарыша не забудьте',
        'елец': _iceG ? 'мормышку да мушку не забудьте' : 'удочку да мушку не забудьте',
        'пелядь': _iceG ? 'мормышку да мотыля не забудьте' : 'удочку да опарыша не забудьте',
        'пескарь': 'удочку да червячка не забудьте',
        'сазан': 'крепкую снасть да пареный горохъ не забудьте',
        'судак': 'живца да жерлицу не забудьте'
      }[st.lastFish92];
      if (_gear94) r = r.replace(/удочка съ осокоревымъ поплавкомъ/, _gear94);
    }
    /* №93: чинка старого словаря и примѣтка зверя изъ ответа */
    r = r.replace(/подъзод/g, 'подходъ').replace(/жирует/g, 'жирует').replace(/зонт да калоши/g, 'шапку да валенки');    
 var _mh92r = /глухар/.test(r) ? 'глухарь' : (/тетерев/.test(r) ? 'тетерев' : (/собол/.test(r) ? 'соболь' : (/косул/.test(r) ? 'косуля' : (/зайц/.test(r) ? 'заяц' : (/(?:(?:^|[^а-я])лис)/.test(r) ? 'лиса' : (/(?:(?:^|[^а-я])лос|неусталост)/.test(r) ? 'лось' : null))))));
    if (_mh92r) st.lastHuntName = _mh92r;

    /* №93: глухарь и тетеревъ — токъ въ маѣ; въ ноябрѣ — дичь по порошѣ */
    if (/глухар|тетерев/.test(r) && !/заяц|косул|(?:(?:^|[^а-я])лис[ау])|(?:(?:^|[^а-я])лос|неусталост)/.test(r)) {
      r += fillN(' А въ ноябрѣ дичь по сезону, {N}: заяцъ по пороше, косуля на осокорникахъ, лось на солонцахъ, лиса на манокъ. Спросите про любую — расскажу.');
    }
    if (/исчерпал/.test(r) && /(?:(?:^|[^а-я])(уровен|об[ьи]|р[её]к)|перекатам|перекатах|перекаты)/.test(s)) {
      var ob3 = obCache();
      if (ob3 && ob3.level != null) { try { zaharRiverNote127(ob3); } catch (eNB127d) {} return fillN('Уровень Оби въ Барнаулѣ — ' + ob3.level + ' смъ, {N}.'); }
      return fillN('Про уровень Оби, {N}, покуда молчу — мостъ депеши не прислалъ. Спросите опосля.');
    }
    if (/давлен|ммъ|ртутн/.test(r) && !/гектопаскалей/.test(r)) {
      r = r.replace(/(\d{3,4})\s*ммъ(?!\s*ртутнаго)/g, function (_, p) {
        return Math.round(+p / 0.750062) + ' гектопаскалей (' + p + ' ммъ ртутнаго столба)';
      });
    }
    r = r.replace(/часъ\s+ливень/gi, 'часъ. Ливень').replace(/сгинетъ\s+давленіе/gi, 'сгинетъ. Давленіе');
    if (/(?:сколькихъ годовъ вы|сколько вамъ годовъ|что за лѣта вашія)/.test(r)) { st.ask = true; st.askedTurn = st.turn; try { window.__zaharAgeAsked = true; } catch (eAge170) {} save(); return r; } /* №170: «что за лѣта вашія» взводитъ ожиданіе */
    if (!nm() && !window.ZAHAR_USER_AGE && !(function () { try { var _nbA122 = (typeof zaharMemory === 'function') ? zaharMemory() : null; return _nbA122 && _nbA122.notebook && _nbA122.notebook.age > 0; } catch (eA122) { return false; } })() && !st.ask && st.tries < 2 && Date.now() > (st.cd || 0) && TOPIC87.test(s)) { /* №109: возрастъ — только гостю съ именемъ */
      r += fillN((function () { var _aq101 = [AGE_Q].concat(AGEQX101); return _aq101[Math.floor(Math.random()*_aq101.length)]; })());
      st.ask = true; st.askedTurn = st.turn; save();
    }
    try { r = greetAdd101(r); } catch (eG101b) {}
    return r;
  }
  try { if (st.age && !window.ZAHAR_USER_AGE) window.ZAHAR_USER_AGE = st.age; } catch (eR) {}
  try {
    var _nbR = nb();
    if (_nbR) {
      if (st.age && !_nbR.age) _nbR.age = st.age;
      if (st.patDone && st.patName && nm() && !hasPat() && !/\s/.test(nm())) _nbR.name = nm() + ' ' + st.patName;
    }
    } catch (eR2) {}
  /* №89: самопочинка имени — «Максим юревич» → «Максим Юрьевич» при загрузке */
  (function () {
    try {
      var _n89 = String(window.ZAHAR_USER_NAME || '');
      if (!_n89) return;
      var _m89 = _n89.match(/^(\S+)\s+([а-я]+(?:вич|вна))$/);
      if (!_m89) return;
      var _pat89 = _m89[2].toLowerCase().replace(/ревич$/, 'рьевич');
      _pat89 = _pat89.charAt(0).toUpperCase() + _pat89.slice(1);
      var _full89 = _m89[1] + ' ' + _pat89;
      if (_full89 !== _n89) {
        window.ZAHAR_USER_NAME = _full89;
        var _nb89 = nb(); if (_nb89) { try { _nb89.name = _full89; } catch (eNB89) {} }
        try { if (typeof window.zaharSetName === 'function') window.zaharSetName(_full89); } catch (eSN89) {}
        save();
      }
    } catch (e89) {}
  })();
  function install(f) {

    if (!f || f.__z87) return;
    var Z = function (q) {
      /* №128: дедуп дубль-прогона — та же депеша въ полторы секунды отдаётъ кэшъ */
      var _k128 = 'z' + String(q || '');
      var _n128 = Date.now();
      try { if (Z.__l && Z.__l.k === _k128 && _n128 - Z.__l.t < 1500) return Z.__l.r; } catch (eDD128) {}
      try { st.turn++; } catch (eT) {}
      var _res128 = null;
      try { var pre = pre87(q); if (pre != null) _res128 = pre; } catch (ePre) {}
      if (_res128 == null) {
        var r = f.apply(this, arguments);
        if (r && typeof r.then === 'function') { Z.__l = { k: _k128, t: _n128, r: r }; return r; }
        try { _res128 = post87(q, r); } catch (ePost) { _res128 = r; }
      }
      Z.__l = { k: _k128, t: _n128, r: _res128 };
      return _res128;
    };
    Z.__z87 = true;
    window.ZAHAR_ASK = Z;
  }
  if (window.ZAHAR_ASK) install(window.ZAHAR_ASK);
  else { var n87 = 0; (function a87() { if (window.ZAHAR_ASK) { install(window.ZAHAR_ASK); return; } if (++n87 < 60) setTimeout(a87, 100); })(); }
})();


(function () {
  'use strict';
var MOON103 = (function () { try { return (window.ZAHAR_SHELVES && window.ZAHAR_SHELVES.MOON103) || []; } catch (eS168) { return []; } })();
  var _orig103 = null, _lastOut103 = '', _ctx103 = null;
  var _curQ103 = '', _prevQ103 = '', _greetVisit103 = -1, _selfVisit103 = -1; /* эт.10 */
  var _tries103 = 0, _askTurn103 = -99, _turn103 = 0;
  var WD_P103 = ['въ воскресенье','въ понедельникъ','во вторникъ','въ средѣ','въ четвергъ','въ пятницу','въ субботу'];
  var MON103 = ['января','февраля','марта','апреля','мая','іюня','іюля','августа','сентября','октября','ноября','декабря'];
  var NAME103 = ['Приятно познакомиться, {N}! Въ тетрадку поставилъ — память депешная, цепкая.',
    '{N}, стало быть. Записалъ въ тетрадку — звать теперь по имени буду.',
    '{N}! Слово въ журнале казенное, назадъ не отнять. Извольте дальше.'];
  var PONYAT103 = ['Понялъ, {N}. Въ аппарат въношу.', 'Понятно, {N}: покорнѣйше запомнилъ.'];
  var HOLOD103 = ['Холодаетъ, {N}: за сѣвернымъ окномъ иней по стекламъ — до ледостава недалеко.',
    'Стужа подъступаетъ, {N}: провода инеемъ обрастаютъ, дежурство въ курткѣ стою.',
    'Холодаетъ, {N}: самоваръ чаще топимъ — вода въ бочкѣ коркой съ краю схватилась.'];
  function pick(a) { try { var pr = prof103(); if (pr && avgLen103(pr) < 25 && a && a.length) return a[0]; } catch (eL103) {} return __zDeck156(a); }
  function N() { try { var _nN95 = String(window.ZAHAR_USER_NAME || ''); try { var _pN95 = (window.ZAHAR_PROFILE && window.ZAHAR_PROFILE.get) ? window.ZAHAR_PROFILE.get() : null; if (_pN95 && _pN95.name && _pN95.patronym) _nN95 = _pN95.name + ' ' + (_pN95.patronym.charAt(0).toUpperCase() + _pN95.patronym.slice(1)); /* №96-4 */ } catch (eN95b) {} return _nN95 || 'сударь'; } catch (eN) { return 'сударь'; } } /* №95-5 */
  function fill(s) { var _r142 = String(s).replace(/\{N\}/g, N()); try { if (window.ZAHAR_WX_TOKENS) _r142 = window.ZAHAR_WX_TOKENS(_r142); } catch (eFx142b) {} try { var _p179 = (window.ZAHAR_PROFILE && window.ZAHAR_PROFILE.get) ? window.ZAHAR_PROFILE.get() : null; if (_p179) { var _f179 = [_p179.name, _p179.patronym].filter(Boolean).join(' '); _r142 = _r142.split('{FULL}').join(_f179 || 'Незнакомецъ').split('{PAT}').join(_p179.patronym || 'покуда не назвали').split('{AGE}').join((_p179.ageTxt || _p179.age) || 'не записалъ').split('{GG}').join(_p179.gender ? (_p179.gender === 'f' ? 'женска пола' : 'мужеска пола') : 'не записалъ').split('{ST}').join(_p179.station || 'Барнаулъ').split('{VIS}').join(String(_p179.visits || 0)).split('{CATCH}').join(_p179.catches && _p179.catches.length ? String(_p179.catches.length) : 'покуда нѣтъ'); var _a179 = []; if (_p179.topics) { for (var _k179 in _p179.topics) { var _o179 = _p179.topics[_k179]; _a179.push([_k179, (_o179 && typeof _o179 === 'object') ? (_o179.n || 0) : (_o179 || 0)]); } _a179.sort(function (x, y) { return y[1] - x[1]; }); } var _t179 = ['покуда пусто', 'покуда пусто', 'покуда пусто']; for (var _i179 = 0; _i179 < 3; _i179++) if (_a179[_i179]) _t179[_i179] = _a179[_i179][0] + ' — ' + _a179[_i179][1]; _r142 = _r142.split('{T1}').join(_t179[0]).split('{T2}').join(_t179[1]).split('{T3}').join(_t179[2]); } } catch (eF179) {} _r142 = _r142.split('{TAUGHT}').join(zaharTaughtCount183()).split('{LIKE}').join(zaharLikeVal183()); return _r142; }
  /* №183 (5.12.2026): тетрадные дополненія — {GG},{TAUGHT},{LIKE} въ обоихъ fill-блокахъ */
  function zaharTaughtCount183() {
    var n = 0, KEYS = ['zahar_learned_v1']; /* №87: только слова гостя, базовый словарь не считаемъ */
    for (var i = 0; i < KEYS.length; i++) {
      try {
        var v = JSON.parse(localStorage.getItem(KEYS[i]) || 'null');
        if (Array.isArray(v)) n += v.length;
        else if (v) { for (var k in v) if (v[k]) n++; }
      } catch (eT183) {}
    }
    return String(n);
  }
  function zaharLikeVal183() {
    try {
      var pp = JSON.parse(localStorage.getItem('zahar_prefs101') || 'null');
      if (pp && pp.pref) return String(pp.pref);
    } catch (eL183) {}
    return 'покуда не записалъ';
  }
  function zaharGender183(p) {
    try {
      var g = (p && p.gender) || null;
      return g ? (g === 'f' ? 'женска пола' : 'мужеска пола') : 'не записалъ';
    } catch (eG183) { return 'не записалъ'; }
  }
  function low103(s) {
    return String(s || '').toLowerCase().replace(/ё/g, 'е').replace(/ѣ/g, 'е').replace(/[ъь]/g, '')
      .replace(/[^а-я0-9\s.,?!-]/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function cap103(w) { return w ? w.charAt(0).toUpperCase() + w.slice(1) + (/[^аеиоуыэюяёіѣ]$/.test(w) && !/[ъь]$/.test(w) ? 'ъ' : '') : w; } /* №139: ъ только после согласной, безъ дублей */
  function book() { try { return (window.zaharMemory() && window.zaharMemory().notebook) || {}; } catch (eB) { return {}; } }
  function persistNotebook() {
    try {
      var m = window.zaharMemory();
      var raw = null;
      try { raw = JSON.parse(localStorage.getItem('zahar_memory_v1') || '{}'); } catch (eL) { raw = null; }
      if (!raw || typeof raw !== 'object') raw = {};
      raw.notebook = m.notebook;
      localStorage.setItem('zahar_memory_v1', JSON.stringify(raw));
    } catch (eP) {}
  }
  /* числительное по чину: 1..120 */
  var U103 = ['','одинъ','два','три','четыре','пять','шесть','семь','восемь','девять'];
  var T103 = ['десять','одиннадцать','двенадцать','тринадцать','четырнадцать','пятнадцать','шестнадцать','семнадцать','восемнадцать','девятнадцать'];
  var D103 = ['','','двадцать','тридцать','сорокъ','пятьдесятъ','шестьдесятъ','семьдесятъ','восемьдесятъ','девяносто'];
  function numText(n) {
    n = Math.round(n);
    if (n < 1 || n > 120) return String(n);
    if (n < 10) return U103[n];
    if (n < 20) return T103[n - 10];
    var d = Math.floor(n / 10), u = n % 10;
    if (n === 100) return 'сто';
    if (n > 100) return 'сто ' + (n - 100 < 10 ? U103[n - 100] : T103[n - 110]);
    return D103[d] + (u ? ' ' + U103[u] : '');
  }
  function yearForm(n) { var r = n % 100; if (r === 1) return 'годъ'; if (r >= 2 && r <= 4) return 'года'; return 'лѣтъ'; }
  function kgForm(n) { var r = n % 100; if (r >= 11 && r <= 14) return 'килограммовъ'; var r2 = n % 10; if (r2 === 1) return 'килограммъ'; if (r2 >= 2 && r2 <= 4) return 'килограмма'; return 'килограммовъ'; }
  function moonNext(kind) {
    var now = Date.now(), want = kind === 'full' ? 1 : 0, best = null;
    for (var i = 0; i < MOON103.length; i++) { if (MOON103[i][1] !== want) continue; if (MOON103[i][0] >= now && (best === null || MOON103[i][0] < best)) best = MOON103[i][0]; }
    if (best === null) { var SYN = 2551442784, EP = 947182440000; var k = Math.ceil((now - EP) / SYN - (want ? 0.5 : 0)); best = EP + (want ? SYN / 2 : 0) + k * SYN; }
    var d = new Date(best);
    return WD_P103[d.getDay()] + ', ' + d.getDate() + '-е ' + MON103[d.getMonth()];
  }
  function moonNow() {
    var SYN = 2551442784, EP = 947182440000;
    var age = ((Date.now() - EP) / SYN) % 29.530588853; if (age < 0) age += 29.530588853;
    if (age < 2) return 'новенькая, не отливаетъ';
    if (age < 6.4) return 'молодая, на растѣ';
    if (age < 8.5) return 'въ первой четверти';
    if (age < 13.8) return 'растущая, прибываетъ';
    if (age < 16) return 'полная, въ весь дискъ';
    if (age < 21.4) return 'убываетъ, ущербная';
    if (age < 23.8) return 'въ послѣдней четверти';
    return 'старая, на убыль';
  }
  var TEA103 = {
    'китайск': 'Китайскій, {N} — тотъ, что по-барски байховый зовутъ: листокъ россыпью, а не плитой. Хороший чайъ, у купцовъ на ярмаркѣ беру. А вы такой пиваете?',
    'байхов': 'Байховый — тотъ китайскій россыпной, {N}: листочкомъ, а не камнемъ. У купцовъ на ярмаркѣ бываетъ. Пиваете такой?',
    'кирпичн': 'Кирпичный — народный нашъ, {N}: плитой, нарубилъ — и въ самоваръ. Крепокъ и въ дорогѣ не боится. Пиваете такой?',
    'копорск': 'Копорка, {N}, — то иванъ-чайъ: въ европейскихъ губерніяхъ гоняютъ, у насъ редкость. Отведывали?',
    'копорка': 'Копорка, {N}, — то иванъ-чайъ: въ европейскихъ губерніяхъ гоняютъ, у насъ редкость. Отведывали?',
    'иван чай': 'Иванъ-чайъ, {N}, то копорка: въ европейскихъ губерніяхъ гоняютъ, у насъ редкость. Отведывали?',
    'индійск': 'Индійскій, {N}? Заморское дѣло: въ Барнаулѣ у купцовъ изредка бываетъ, за большие деньги. Слыхалъ, къ Рождеству привозятъ. Откуда про него знаете?',
    'индийск': 'Индійскій, {N}? Заморское дѣло: въ Барнаулѣ у купцовъ изредка бываетъ, за большие деньги. Слыхалъ, къ Рождеству привозятъ. Откуда про него знаете?'
  };
  var FISH103 = window.FISH_P101 || {};
  function fishPad(w) { return FISH103[w] || (w + 'ѣ'); }
  /* №103 эт.10: пулы узнаванья и доверія (тетрадь наблюдений) */
  var RECOG103 = {
    v2: 'Съ возвращеніемъ, {N}. Аппаратъ безъ дѣла не стоялъ — а я въ тетрадку заглянулъ: вы уже бывали.',
    v3: 'Въ третий разъ, {N} — радъ слышать. Телеграфная нить межъ нами, вижу, надолго.',
    v5: 'Вашихъ депешъ ждали, {N}: аппаратъ безъ васъ скучаетъ.',
    long: 'Долго васъ не было въ проводѣ, {N}. Провода цѣлы, и я тоже — извольте.'
  };
  var PRIV103 = ['Привѣтъ, {N}! Межъ нами такъ и ведемъ — по-приятельски.',
    'И тебе привѣтъ, {N}: ключъ мой нынчѣ добръ.',
    'Привѣтствую, {N}. Чайникъ уже согрѣлъ — присядьте къ аппарату.'];
  var TIRED103 = ['Устали, {N}? Тогда отложите дѣла: прилягте отдохнуть у себя, а я на барнаульской станціи тихонько погужу ключомъ, безъ лишнихъ вопросовъ.','Понимаю васъ, {N} — всякій человѣкъ отъ трудовъ устаетъ. Заварите дома крѣпкаго чаю да переведите духъ, а депеши подождутъ.','Бываетъ такое, {N}, особливо въ нашу сибирскую пору. Не невольте себя — отдохните какъ слѣдуетъ, а связь наша никуда не убѣжитъ.','Берегите силы, {N}: здоровіе дороже всякой спѣшки. Выпейте горячаго чаю съ мёдомъ да дайте себѣ покой.','Слышу по ключу, что вымотались вы, {N}. Оставьте суету на завтра — нынче время тишины и отдыха.'];
  var RUDE103 = 'Со мною вежливѣше будьте, {N}. При казенной линіи грубость не проходитъ.';
  var SELFQ103 = {
    'рыбалка': 'Какъ тамъ клѣвъ-то, {N}? Вы къ Оби ходитѣ — изложите, я въ тетрадку запишу.',
    'охота': 'На охоту сходитѣ ли, {N}? Ружье ваше — какъ оно, собралось?',
    'погода': 'Какъ погода у васъ нынчѣ, {N}? На станціи у насъ приборы — сравнить не с чемъ.',
    'чай': 'Къ «Сибирскому взвару» заглядывали, {N}? Мне бы вѣсточку оттудя.',
    'служба': 'Какъ служба ваша, {N}? Нѣтъ ли новостей съ мѣста?',
    'природа': 'Луну наблюдали, {N}? Нынчѣ она {PN} — я по аппарату сверялъ.'
  };
  function prof103() { try { return (window.ZAHAR_PROFILE && window.ZAHAR_PROFILE.get()) || null; } catch (ePr) { return null; } }
  function avgLen103(p) { try { var L = (p && p.manner && p.manner.lens) || []; return L.length ? L.reduce(function (a, b) { return a + b; }, 0) / L.length : 99; } catch (eA) { return 99; } }
  function trustOk103(p) { return !!(p && p.trust >= 4 && (p.visits || 0) >= 2 && (p.manner.rude || 0) === 0); }
  function guardAnswer(raw) {
    var q = low103(raw), hr = new Date().getHours(), r = null;
    /* эт.12г №191 (инженер): «что такое <заморское>» — чистая POST_MODERN выше lex/custom/brain */
    if (/^(?:что\s+такое|что\s+это\s+такое)\s+(?:интернет|интернетъ|интирнет|бот|компьютер|компутер|телефон|сайт|программа|онлайн|скриншот|эмодзи|мем)(?![а-яё])/i.test(q)) {
      try {
        var _prM = window.ZAHAR_PROFILE;
        if (_prM && typeof _prM.buildSuffix === 'function') {
          window.__zaharTail11 = false;
          var _mAns = _prM.buildSuffix(raw, '').trim();
          if (_mAns) { window.__zaharTail11 = true; return _mAns; }
        }
        if (_prM && typeof _prM.modernReply === 'function' && _prM.modernReply()) { window.__zaharTail11 = true; return _prM.modernReply(); }
      } catch (ePM191) {}
    }
    /* — луна прежде всего: даты по часамъ гостя — №137: кульминація перенесена на верхъ g98 (первымъ звеномъ), здесь — полнолуніе и проч. */
    if (/полнолун/.test(q)) r = 'Полнолуніе, {N} — ' + moonNext('full') + '. Въ канторѣ будетъ светло, какъ днемъ — и свечи не нужны, и лампа замолчитъ.';
    else if (/новолун/.test(q)) r = 'Новолуніе, {N} — ' + moonNext('new') + '. Тѣмная ночь будетъ — звезды въ полную силу.';
    else if (/(?:какая|что за)\s+луна|фаза луны|лун[аеы]\s+(?:сейчас|нынче|нынчѣ)/.test(q)) r = 'Луна нынчѣ {PN}, {N}. Полнолуніе — ' + moonNext('full') + ', новолуніе — ' + moonNext('new') + '.';
    /* — ночные приветствия день/вечер/утро въ 0–5 часовъ — */
    else if (hr < 6 && /^добр(?:ый|ое)\s+(?:день|вечер|утро)/.test(q)) r = pick(window.NIGHT101 || ['На дворѣ ночь, {N}: аппаратъ гудитъ, а людѣ спать положено.']);
    /* №103 эт.10: усталому гостю — мягкая ветка (безъ вопроса въ депешѣ) */
    else if (/устал|устала|проголодал|вымотал|нетъ?\s*сил/.test(q) && !/\?/.test(q)) r = pick(TIRED103);
    /* №103 эт.10: повторный тот же вопросъ — живыя темы (погода/луна/время) исключены */
    /* №157/№158: повторный тот же вопросъ — подмены нет; конвейер выдастъ новую реплику */
    /* №103 эт.10: грубость при высокомъ довѣріи — строгость возвращается */
    else if (/(?:дурак|дурака|идиот|болван|мерзав|(?<![а-яёa-z])хам(?![а-яёa-z]))/.test(q)) {
      var prR103 = prof103();
      if (prR103 && prR103.trust >= 4) { try { window.ZAHAR_PROFILE.setTrust(0); } catch (eR103) {} r = RUDE103; }
    }
    /* №103 эт.10: приветъ по довѣрію — доросло, отзыв по-приятельски; недоросло — въ память, какъ было */
    else if (/^(?:привет|привѣт)(?![а-яёa-z])/.test(q) && trustOk103(prof103())) r = pick(PRIV103);
    /* — ловецъ имени: явное представленіе — */
    else if (/^(?:меня зовут|зовут меня|мое имя|моё имя)\s+([а-яёіѣѳѵ-]{2,24}(?:\s+[а-яёіѣ-]{4,24}(?:ович|евич|ична|инична|евна|овна|вна|вич|ич)[ъь]?)?)/.test(q)) {
      var _nmM189q = q.match(/^(?:меня зовут|зовут меня|мое имя|моё имя)\s+([а-яёіѣѳѵ-]{2,24}(?:\s+[а-яёіѣ-]{4,24}(?:ович|евич|ична|инична|евна|овна|вна|вич|ич)[ъь]?)?)/)[1];
      var _partsM = _nmM189q.trim().split(/\s+/);
      var _nm1 = cap103(_partsM[0]);
      var _lwLast = _partsM.length > 1 ? _partsM[_partsM.length - 1].replace(/[ъь]+$/, '').replace(/ревич$/, 'рьевич') : ''; /* №139: правило №74 — «ь» въ патронимѣ */
      var _patM = (_lwLast && /(?:ович|евич|ична|инична|евна|овна|вна|вич|ич)$/i.test(_lwLast)) ? cap103(_lwLast + (/[^аеиоуыэюяё]$/.test(_lwLast) ? 'ъ' : '')) : null;
      var _nearM = (typeof zaharNameNear81 === 'function') ? zaharNameNear81(_nm1.toLowerCase()) : null;
      var _nmNew = (_nearM && _nearM.toLowerCase() !== _nm1.toLowerCase()) ? cap103(_nearM) : _nm1;
      var _prevNmM = String(window.ZAHAR_USER_NAME || '').trim();
      var _sameM = _prevNmM && (_prevNmM.split(/\s+/)[0].toLowerCase() === _nmNew.toLowerCase());
      try {
        if (_prevNmM && !_sameM && window.ZAHAR_PROFILE && typeof window.ZAHAR_PROFILE.rekeyFrom === 'function') window.ZAHAR_PROFILE.rekeyFrom(_prevNmM);
      } catch (eRkM189q) {}
      var _fullM = _nmNew + (_patM ? ' ' + _patM : '');
      window.ZAHAR_USER_NAME = _fullM;
      try { window.zaharSetName(_fullM); } catch (e1) {}
      try { if (window.ZAHAR_PROFILE && typeof window.ZAHAR_PROFILE.notePerson === 'function') window.ZAHAR_PROFILE.notePerson(_nmNew, _patM || '', null, null, null); } catch (eNpM) {}
      r = _sameM ? pick(NAME103) : ('Записалъ, ' + _fullM + ': буду звать васъ ' + _fullM + (_prevNmM && !_sameM ? ', а прежнее имя (' + _prevNmM + ') изъ тетрадки выпишу' : '') + '. Вежливѣе и не скажешь.');
    } else if (_ctx103 === 'name' && /^[а-яёіѣѳѵ-]{2,20}$/.test(q) && !/забуд/.test(q)) {
      try { window.zaharSetName(cap103(q)); } catch (e2) {}
      r = pick(NAME103); _ctx103 = 'station';
    /* — станція: «да» послѣ вопроса о Барнаулѣ — */
    } else if (_ctx103 === 'station' && /^(?:да|ага|точно|конечно|именно|верно)(?![а-яёa-z])/.test(q)) {
      try { window.zaharSetStation('Барнаулъ'); persistNotebook(); } catch (e3) {}
      r = 'Понялъ, {N}: станція Барнаулъ — такъ и запишу въ тетрадку. Отсудова и депеши идутъ.'; _ctx103 = null;
    /* — отчество — */
    } else if (_ctx103 === 'patronymic' && /^[а-яёіѣ-]{3,20}(?:ович|евич|ична|инична|евна)$/.test(q)) {
      var pat = cap103(q);
      var base = book().name || '';
      var full = (base + ' ' + pat).trim();
      try { window.zaharSetName(full); persistNotebook(); } catch (e4) {}
      r = full + ' — такъ и запомню, {N}: вежливѣе и не скажешь.'; _ctx103 = null;
    /* — возраст гостя — */
    } else if (/(?:мне|мѣ)\s*(\d{1,3})\s*(?:лѣт|лет|год|года)/.test(q)) {
      var ag = parseInt(q.match(/(?:мне|мѣ)\s*(\d{1,3})\s*(?:лѣт|лет|год|года)/)[1], 10);
      var bk = book(); bk.age = ag; persistNotebook();
      r = numText(ag) + ' ' + yearForm(ag) + ', {N}? Запишу въ тетрадку — память у меня депешная.';
      if (ag >= 31) { r += ' А какъ по отчеству васъ величать?'; _ctx103 = 'patronymic'; }
    /* — сорта чая при контекстѣ — */
    } else if (_ctx103 === 'tea') {
      for (var k in TEA103) { if (q.indexOf(k) >= 0) { r = TEA103[k]; break; } }
      if (r) _ctx103 = null;
    /* — казенная/своя и жалованье — */
    } else if (_ctx103 === 'service' && /^казен/.test(q)) { r = 'Казенная, {N}: и аппаратъ казенный, и лента казенная — а работа, шефъ говоритъ, моя собственная.'; _ctx103 = null; }
    else if (_ctx103 === 'service' && /^сво/.test(q)) { r = 'Своя, {N}? То-то: не казенная — не по указу, а по скучѣ.'; _ctx103 = null; }
    else if (_ctx103 === 'money' && /^(?:не много|немного)(?![а-яёa-z])/.test(q)) { r = 'Двадцать пять, {N}, съ ночными — около двадцати восьми. Не богатство, но въ копилку пятакъ ляжетъ.'; _ctx103 = null; }
    /* — понятно — */
    else if (/^(?:понятно|понятн[ао])(?![а-яёa-z])/.test(q)) r = pick(PONYAT103);
    /* — уловъ съ весомъ: любая рыба, любой весъ — */
    else if (/(?:поймал|поймал[аы]|вытащил|вытащила|выудил|выудила)\s+([а-яёіѣ-]{3,12})(?:\s+(?:на|въ|в))?\s*(\d{1,4})\s*((?:грамм[а-яё]*|гр(?![а-яёa-z])|фунт[а-яё]*|кил+ог?рам+[а-яё]*|кило(?![а-яё])|кг(?![а-яёa-z])\.?))/.test(q)) {
      var mm = q.match(/(?:поймал|поймал[аы]|вытащил|вытащила|выудил|выудила)\s+([а-яёіѣ-]{3,12})(?:\s+(?:на|въ|в))?\s*(\d{1,4})\s*((?:грамм[а-яё]*|гр(?![а-яёa-z])|фунт[а-яё]*|кил+ог?рам+[а-яё]*|кило(?![а-яё])|кг(?![а-яёa-z])\.?))/);
      var fw = mm[1], wt = mm[2], un = /фунт/.test(mm[3]) ? 'фунтовъ' : (/кил+ог?рам+|кило|кг/.test(mm[3]) ? kgForm(wt) : 'граммовъ');
      try { var kg103 = /фунт/.test(mm[3]) ? Math.round(wt * 0.4095 * 10) / 10 : (/кил+ог?рам+|кг/.test(mm[3]) ? wt : Math.round(wt / 1000 * 10) / 10); if (kg103 && window.ZAHAR_PROFILE) window.ZAHAR_PROFILE.noteCatch(fw, kg103); } catch (eNC103) {}
      r = fishPad(fw) + ' на ' + wt + ' ' + un + ', {N}: похвалиться не стыдно — рыба честная! Запишу въ тетрадку: у васъ ' + fw + ' нынчѣ водится. Поздравляю.';
    /* — холодаетъ / холодная вода — */
    } else if (/холодает/.test(q)) r = pick(HOLOD103);
    else if (/холодн/.test(q) && _ctx103 === 'water') {
      var mo = new Date().getMonth();
      r = (mo === 11 || mo < 2) ? 'Ужъ съ льдомъ, {N}: Обь съ краевъ встала, лунки рубить пора. Съ ледоставомъ щука да окунь на мормышку берутся.'
        : (mo >= 9 ? 'Холодная, {N}: до ледостава дніе — рыба глубже держится, къ ямамъ отходитъ.'
        : 'Холодная, {N}: Обь всегда холодная — отъ горъ снѣжная вода идетъ.');
      _ctx103 = null;
    }
    if (r) return fill(r.replace('{PN}', moonNow()));
    return null;
  }
  /* эт.12б: словарь отчествъ по имени отца (шапка муж./жен.) */
window.FATHER_PAT12 = (function () { try { return (window.ZAHAR_SHELVES && window.ZAHAR_SHELVES.FATHER_PAT12) || {}; } catch (eS168) { return {}; } })();
window.FATHER_NOM189 = (function () { try { return (window.ZAHAR_SHELVES && window.ZAHAR_SHELVES.FATHER_NOM189) || {}; } catch (eS168) { return {}; } })();

  function setCtxFrom(out) {
    var o = low103(out);
    if (/какъ?\s+(?:васъ?|меня|тебя)\s+(?:зовутъ?|велича)/.test(o) || /ваше имя/.test(o)) _ctx103 = 'name';
    else if (/барнаул/.test(o) && /\?/.test(out)) _ctx103 = 'station';
    else if (/казенная|казенн[оая] ли/.test(o)) _ctx103 = 'service';
    else if (/жалован/.test(o)) _ctx103 = 'money';
    else if (/какой сорт|какой чай/.test(o)) _ctx103 = 'tea';
    else if (/по отчеству|отчеству/.test(o)) _ctx103 = 'patronymic';
    else if (/(?:пойд[её]м|пошли|извольте)/.test(o) && /рыбал|обь/.test(o)) _ctx103 = 'invite';
    else if (/температур|градус/.test(o)) _ctx103 = 'water';
    else if (_ctx103 === 'invite' && !/извольте/.test(o)) _ctx103 = null;
  }
  function ageNudge(out) {
    if (!out) return out;
    var bk = book();
    if (bk.age) return out;
    if (!window.ZAHAR_USER_NAME) return out; /* №109: возрастъ — только гостю съ именемъ */
    if (_tries103 >= 2) return out;
    if (_turn103 - _askTurn103 < 4) return out;
    if (/сколькихъ годовъ|сколько лѣтъ вамъ/.test(low103(out))) return out;
    var prev = low103(_lastOut103);
    if (!/жалован|зарплат|возраст|годов|(?:(?:^|[^а-я])охот)|(?:(?:^|[^а-я])чай)|служб/.test(prev) && _turn103 < 6) return out;
    _tries103++; _askTurn103 = _turn103;
    try { window.__zaharAgeAsked = true; } catch (eAgeN15) {} /* эт.15 №86 */
    var nudge = _tries103 === 1 ? ' Сколько лѣтъ вамъ, {N} — коль не секретъ?' : ' А позволите ли узнать, {N}: сколькихъ годовъ вы?';
    return out + fill(nudge);
  }
  /* №103 эт.10: постобработка — узнаванье на приветствии и самозапросъ топ-темы */
  function post103(out) {
    try {
      var p = prof103(); if (!p) return out;
      /* эт.14 №82: короткая депеша — добивки молчатъ (tales, самозапросъ) */
      if (Number(window.__zaharQLen14) < 15) return out;
      /* эт.15 №83: GeoIP-сценарий — мягкая вставка */
      try { var _ga15 = (window.ZAHAR_MEMORY15 && window.ZAHAR_MEMORY15.geoSoftAdd15) ? window.ZAHAR_MEMORY15.geoSoftAdd15(String(window.__zaharQNorm130 || '')) : null; if (_ga15) { var _pr15s = (typeof prof103 === 'function') ? prof103() : null; var _nm15 = (_pr15s && _pr15s.name) ? _pr15s.name : (String(window.ZAHAR_USER_NAME || '') || 'сударь'); _ga15 = _ga15.replace(/\{N\}/g, _nm15); out += ' ' + _ga15; } } catch (eGeo15) {}
      /* №141 эт.16: магнитная буря — одна строка вызова, вся логика въ ZaharPhrases.magStormSoft16 */
      var P16 = window.ZAHAR_PHRASES; if (!window.__zaharTail11 && P16 && P16.magStormSoft16) { var _ms16 = P16.magStormSoft16(out); if (_ms16) out = out + ' ' + fill(_ms16); }
      var vn = p.visits || 0;
      /* №97: единый стражъ — одинъ хвостъ на ходъ */
      if (window.__zaharTail11 || window.__zaharDecoStage96 || window.__zaharDictAns96) return out;
      if (/^(?:добр|здравств|прив)/i.test(low103(out)) && _greetVisit103 !== vn && vn >= 2) {
        if (window.__zaharTail11) return out; /* эт.12б: слотъ занятъ — отложится, не сгораетъ */
        _greetVisit103 = vn;
        var line = (p.lastVisit && Date.now() - p.lastVisit > 30 * 864e5) ? RECOG103.long
          : (vn >= 5 ? RECOG103.v5 : (vn === 3 ? RECOG103.v3 : RECOG103.v2));
        console.info('[zahar_chat] узнаваніе: ' + vn + '-й визитъ');
        var _fr97b = fill(line);
        var _st97b = (window.ZAHAR_PROFILE && typeof window.ZAHAR_PROFILE.decoStage96 === 'function') ? window.ZAHAR_PROFILE.decoStage96('post', ' ' + _fr97b) : true;
        if (_st97b !== false) { try { window.__zaharTail11 = true; } catch (eT11b) {} return out + ' ' + _fr97b; }
        return out;
      }
      if (_turn103 >= 2 && _selfVisit103 !== vn) {
        var topsArr = [];
        try { topsArr = (window.ZAHAR_PROFILE.tops(3) || []).map(function (s) { return String(s).split(' '); }); } catch (eT) { topsArr = []; }
        /* №128: добивка черезъ tales-мостъ — по теме беседы; старые пулы фолбэкомъ */
        var _tfo128 = null;
        try { if (typeof window.zaharTalesFollow === 'function') _tfo128 = window.zaharTalesFollow(out); } catch (eTF128) {}
        if (_tfo128 && _tfo128.length && !(window.__zaharStarsOut && Date.now() - window.__zaharStarsOut < 3000) && !window.__zaharTail11 && !window.__zaharDecoStage96 && !window.__zaharDictAns96) { console.info('[zahar_chat] добивка tales'); /* №98 1b: словарь/декорации — tales мимо */ var _st97c = (window.ZAHAR_PROFILE && typeof window.ZAHAR_PROFILE.decoStage96 === 'function') ? window.ZAHAR_PROFILE.decoStage96('post', ' ' + _tfo128) : true; if (_st97c !== false) { try { window.__zaharTail11 = true; } catch (eTFt2) {} window.zaharStamp121('tales'); return out + ' ' + _tfo128; } }
        if (topsArr.length && Number(topsArr[0][1]) >= 3 && SELFQ103[topsArr[0][0]]) {
          if (window.__zaharTail11) return out;
          if (String(out).indexOf('?') >= 0) return out;
          if (window.__zaharStarsOut && Date.now() - window.__zaharStarsOut < 3000) return out;
          if (typeof zaharRelev130 === 'function' && zaharRelev130(topsArr[0][0], window.__zaharQNorm130)) return out;
          /* №101 п.5: рыбій вопросъ не задается при рыбьей депешѣ гостя */
          var _isFishQ101 = /кл[еѣ]в|рыбал|улов|ловит/.test(String(q || '').toLowerCase().replace(/ё/g, 'е').replace(/ъ/g, '')); /* №102 п.3: по аргументу q (pre103) */
          if (topsArr[0][0] === 'рыбалка' && _isFishQ101) return out;
          var _sqCd103 = (window.__zaharSelfQcd103 != null) ? window.__zaharSelfQcd103 : -999;
          if ((_turn103 - _sqCd103) < 15) return out;
          if (topsArr[0][0] === 'погода' && ((window.__zaharGuestWx59 != null && ((window.__zaharTurn59e || 0) - window.__zaharGuestWx59) < 15) || window.__zaharGuestTemp114 != null || window.__zaharGuestWxDone114 === true)) return out; /* №114-3.2в: гость уже рассказалъ о своей погодѣ */
          /* №100 блокъ 6: замки самозапроса — отказъ/эмоціи гасятъ, активная депеша гаситъ */
          try {
            var _lockMsg103 = String(window.__zaharQNorm130 || '');
            if (/(?:^|[^а-яё])(?:не\s+(?:хочу|буду|скажу|скажите|отвечу|стану|перестан)|надо[её]л|отстан|отвал|не\s+разговариваю|зл[оию]сь|раздраж|печальн|грустн|тоскливо|обидно|плохо\s+мне|молчите|замолчите|оставьте)/i.test(_lockMsg103)) return out;
            if (window.ZAHAR_PROFILE && window.ZAHAR_PROFILE.rejRe96 && typeof window.ZAHAR_PROFILE.rejRe96.test === 'function' && window.ZAHAR_PROFILE.rejRe96.test(_lockMsg103)) return out;
            if (window.__zaharPendingQ98 && zaharFresh125(window.__zaharPendingQ98, 300000)) return out;
            var _sqStore103b = {};
            try { _sqStore103b = JSON.parse(localStorage.getItem('zahar_selfq_ts') || '{}') || {}; } catch (eSq103a) {}
            if (_sqStore103b['' + topsArr[0][0]] && (Date.now() - _sqStore103b['' + topsArr[0][0]] < 3 * 3600000)) return out;
          } catch (eLk103) {}
          _selfVisit103 = vn;
          /* №114-3.2г: взводъ слушателя на рыбалку/погоду */
          try { if (topsArr[0][0] === 'рыбалка' || topsArr[0][0] === 'погода') window.__zaharPendingQ98 = { qType: 'guest_wx', turn: (typeof __turn11 !== 'undefined' ? __turn11 : 0), ts: Date.now() }; } catch (eSq103w) {}
          var _sq97f = fill(SELFQ103[topsArr[0][0]]);
          var _st97d = (window.ZAHAR_PROFILE && typeof window.ZAHAR_PROFILE.decoStage96 === 'function') ? window.ZAHAR_PROFILE.decoStage96('post', ' ' + _sq97f) : true;
          if (_st97d !== false) {
            try { window.__zaharSelfQcd103 = _turn103; window.__zaharTail11 = true; } catch (eSQ103) {}
            try { var _sqSt103 = {}; try { _sqSt103 = JSON.parse(localStorage.getItem('zahar_selfq_ts') || '{}') || {}; } catch (eSq103c) {} _sqSt103['' + topsArr[0][0]] = Date.now(); localStorage.setItem('zahar_selfq_ts', JSON.stringify(_sqSt103)); } catch (eSq103b) {}
            try { if (topsArr[0][0] === 'рыбалка') window.__zaharFishAsked97 = Date.now(); } catch (eFi97) {}
            console.info('[zahar_chat] самозапросъ темы: ' + topsArr[0][0]);
            if (topsArr[0][0] === 'погода') { try { window.__zaharPhenWait = { ts: Date.now(), turn: (window.__zaharTurn59e || 0)}; } catch (ePhen103) {} }
            return out + ' ' + _sq97f;
          }
          return out;
        }
      }
      return out;
    } catch (eP2) { return out; }
  }
  function boot103() {
    var f = window.ZAHAR_ASK;
    if (!f || f.__z103 || f.__zaharFinal103) return false; /* №98 1a: финальная обёртка — стражу не мешать */
    _orig103 = f;
    /* №190 эт.12а: Единый пульт настроения — на самом верху цепи (выше №87 и наружных перехватов) */
    /* №116-1d: одноходовый резолвер местоимений — сканеръ объекта, резолверъ, дедупъ имени (сборка №116) */
    var ENT116 = (window.ZAHAR_SHELVES && window.ZAHAR_SHELVES.ENT116) || [];
        function _entScan116(qv, ov) {
      try {
        if (window.__zaharEntityUsed116) { window.__zaharEntityUsed116 = false; window.__zaharLastEntity116 = null; return; }
        /* №123: двухфазный скан — депеша прежде ответа; сущность ближе к вопросу сильнее */
        var _phases123 = [String(qv || ''), String(ov || '')];
        var _best123 = null;
        for (var _p123 = 0; _p123 < _phases123.length && _best123 === null; _p123++) {
          var _low123 = _phases123[_p123].toLowerCase().replace(/ё/g, 'е').replace(/ѣ/g, 'е');
          var _pos123 = -1;
          for (var _i116 = 0; _i116 < ENT116.length; _i116++) {
            var _at123 = _low123.indexOf(ENT116[_i116][0]);
            if (_at123 >= 0) {
              /* №123: «колонна» не слывет колонкомъ — страж хвоста слова */
              if (ENT116[_i116][0] === 'колон' && _low123.charAt(_at123 + 5) === 'н') continue;
              if (_at123 > _pos123) { _pos123 = _at123; _best123 = _i116; }
            }
          }
        }
        if (_best123 !== null) {
          var _e116 = ENT116[_best123];
          window.__zaharLastEntity116 = { key: _e116[0], nom: _e116[1], gen: _e116[2], acc: _e116[3], dat: _e116[4], prep: _e116[5], loc: _e116[6], isPerson: !!_e116[7] };
          /* №123: зверь изъ сущности — въ охотничью память, съ тикомъ */
          try {
            var _bn123 = String(_e116[1] || '').toLowerCase().replace(/ъ$/, '').replace(/ѣ/g, 'е');
            if (_bn123 === 'росомаха' || _bn123 === 'марал' || _bn123 === 'бурундук' || _bn123 === 'выдра' || _bn123 === 'колонок') {
              window.__zaharLastAnimal59 = _bn123;
              window.__zaharLastAnimalTick59 = (window.__zaharTurn59e || 0);
            }
          } catch (eBA123) {}
          return;
        }
        window.__zaharLastEntity116 = null;
      } catch (eEnt116) {}
    }
    function _entResolve116(qv) {
      try {
        var _e116 = window.__zaharLastEntity116;
        if (!_e116) return qv;
        /* строго на одинъ следующий ход: не употреблено — живо не дольше 180000 мс */
        if (Date.now() - (_e116.ts || 0) > 180000) { window.__zaharLastEntity116 = null; return qv; }
        var _s116 = String(qv || '');
        if (!_s116.trim() || _s116.trim().split(/\s+/).length > 6) return qv;
        var _nl116 = _s116.toLowerCase().replace(/ъ/g, '').replace(/ё/g, 'е').replace(/ѣ/g, 'е').replace(/і/g, 'и');
        if (/(?:тихон|игнат|трактир|ружь|черных|аркад|демидов|завод|чайн|базар|пристан|верн|уэллс|попов|иолковск)/i.test(_nl116)) return qv;
        var _r116 = _s116;
        /* №117-4: именительный «он» подставляемъ только къ человеку (неодушевленный «онъ» правитъ ветка 114-3.9 по контексту темы) */
        if (_e116.isPerson) {
          _r116 = _r116.replace(/(?:^|[^а-яёіѣ])онъ?(?=$|[^а-яёіѣ])/gi, function (m) {
            var pre = m.replace(/онъ?$/i, '');
            return pre + _e116.nom;
          });
        }
        _r116 = _r116.replace(/(^|[^а-я])о\s+н[её]мъ?(?![а-я])/gi, '$1' + _e116.prep);
        _r116 = _r116.replace(/(^|[^а-я])о\s+н[её]йъ?(?![а-я])/gi, '$1' + _e116.prep);
        _r116 = _r116.replace(/(^|[^а-я])его(?![а-я])/gi, '$1' + _e116.acc);
        _r116 = _r116.replace(/(^|[^а-я])ему(?![а-я])/gi, '$1' + _e116.dat);
        _r116 = _r116.replace(/(^|[^а-я])е[её](?![а-я])/gi, '$1' + _e116.acc);
        _r116 = _r116.replace(/(^|[^а-я])е[йя]ъ?(?![а-я])/gi, '$1' + _e116.dat);
        _r116 = _r116.replace(/(^|[^а-я])она(?![а-я])/gi, '$1' + _e116.nom);
        _r116 = _r116.replace(/(^|[^а-я])там(?![а-я])/gi, '$1' + _e116.loc);
        _r116 = _r116.replace(/(^|[^а-я])туда(?![а-я])/gi, '$1' + _e116.loc);
        if (_r116 !== _s116) { window.__zaharLastEntity116 = null; window.__zaharEntityUsed116 = true; return _r116; }
        return qv;
      } catch (eEntR) { return qv; }
    }
    function _dedupeName116(str) {
      try {
        var s116 = String(str || '');
        var nm116 = '';
        var g116 = window.ZAHAR_PROFILE && window.ZAHAR_PROFILE.get ? window.ZAHAR_PROFILE.get() : null;
        if (g116 && g116.name) nm116 = (g116.patronym ? g116.name + ' ' + (g116.patronym.charAt(0).toUpperCase() + g116.patronym.slice(1)) : g116.name);
        if (!nm116 && window.__zaharGuestName) nm116 = String(window.__zaharGuestName);
        if (!nm116) return str;
        var esc116 = nm116.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        var cnt116 = s116.split(nm116).length - 1;
        if (cnt116 <= 1) return str;
        var first116 = s116.indexOf(nm116);
        var head116 = s116.slice(0, first116 + nm116.length);
        var tail116 = s116.slice(first116 + nm116.length);
        tail116 = tail116.replace(new RegExp(',\\s*' + esc116 + '\\s*,?', 'g'), '');
        tail116 = tail116.replace(new RegExp('\\s*' + esc116 + '(?=[,.:;!?]|\\s|$)', 'g'), '');
        var out116 = head116 + tail116;
        out116 = out116.replace(/,\s*,/g, ',').replace(/,\s*([.!?:;])/g, '$1').replace(/\s+([,.!?;:])/g, '$1').replace(/\s{2,}/g, ' ').trim();
        return out116;
      } catch (e116d) { return str; }
    }
    try { window.__zaharEntResolve116 = _entResolve116; window.__zaharEntScan116 = _entScan116; window.__zaharDedupeName116 = _dedupeName116; } catch (eEntExp116) {} /* №116-1f: экспонирование — стражу и пост-оболочке */
    function attach43(q, r) {
      try {
        var out = String(r == null ? '' : r);
        try { window.__zaharAttach43Stamp = { q: String(q == null ? '' : q), ts: Date.now(), turn: (window.__zaharTurn59e || 0)}; } catch (eSt43) {}
try { /* №153: единый одноходовый слушатель — запись на каждом ответе и вопросе Захара (слияніе, не перезапись) */
  var _tc153 = window.__zaharTurnCtx;
  var _fresh153 = { turn: (window.__zaharTurn59e || 0), ts: Date.now(), domain: String(window.__zaharLastTopic97 || window.__zaharStamp121 || ''), sub: (window.__zaharTopicCtx102 && window.__zaharTopicCtx102.sub) || null, text: String(out || ''), askedQType: 'other' };
  window.__zaharTurnCtx = (_tc153 && _tc153.turn === _fresh153.turn) ? Object.assign({}, _tc153, _fresh153) : _fresh153;
  try {
    var _aqn153 = String(out || '').toLowerCase() + ' ' + String(window.__zaharQNorm130 || '').toLowerCase();
    var _aqt153 = 'other';
    if (/(?:^|[^а-я])(?:да|нет|ага|не\s+пойду|хорошо|конечно|ладно)/.test(_aqn153)) _aqt153 = 'yesno';
    else if (/(?:погод|мороз|тепл|холод|давлен|температ|градус|ветр|снег|небо)/.test(_aqn153)) _aqt153 = 'weather';
    else if (/(?:кл[её]в|клю|рыб|нал[и]м|судак|щук|окун|карась|лещ|ерш|сорог|плотв|налич[и]к|пелядь|стерлядь)/.test(_aqn153)) _aqt153 = 'fish';
    else if (/(?:какое\s+число|какой\s+сегодня|какой\s+день|праздник)/.test(_aqn153)) _aqt153 = 'date';
    else if (/(?:еда|блюд|кушан|снед|пищ|харч|трапез|яств)/.test(_aqn153)) _aqt153 = 'food';
    else if (/(?:гриб|книг|чита)/.test(_aqn153)) _aqt153 = 'dict';
    window.__zaharTurnCtx.askedQType = _aqt153;
  } catch (eAq153) {}
  if (window.__zaharFishTalk114 && (window.__zaharTurn59e || 0) - (window.__zaharFishTalk114.turn || -99) <= 1) window.__zaharTurnCtx.entity = window.__zaharFishTalk114.fish;
  if (window.__zaharWxTopic) window.__zaharTurnCtx.sub = window.__zaharTurnCtx.sub || window.__zaharWxTopic;
  if (window.__zaharHolidayCtx140 && (window.__zaharTurn59e || 0) - (window.__zaharHolidayCtx140.turn || 0) <= 1) { window.__zaharTurnCtx.date = { d: window.__zaharHolidayCtx140.d, m: window.__zaharHolidayCtx140.m, t: window.__zaharHolidayCtx140.t }; window.__zaharTurnCtx.entity = window.__zaharHolidayCtx140.t; }
} catch (eCtx152) {} /* №98 1a: стампъ — финальная обёртка не гоняетъ цепь повторно */
        /* №116-1c: сканеръ последняго объекта лора (резолверу на одинъ ходъ) */
        try { if (typeof window.__zaharEntScan116 === 'function') window.__zaharEntScan116(q, out); } catch (eEntS43) {}
        /* №104 п.3: фиксация темы ответа прямо въ attach43 — «Какое давление» даётъ { topic: 'weather', sub: 'pr' } для Диспетчера уточнений */
        try {
          var _t97a = String(window.__zaharLastTopic97 || '');
          var _outA = String(out || '');
          var _qA = String(q == null ? '' : q);
          var _subA = 'general';
          if (!_t97a) {
            if (/(?:^|[^а-я])(?:луна|мѣсяцъ|полнолун|новолун)/i.test(_outA)) _t97a = 'moon';
            else if (/(?:как[аое][еоіи]\s+число|какой\s+(?:сегодня\s+)?ден|как[ао][йіи]\s+(?:сегодня\s+)?ден|ден\s+недел)/i.test(_qA)) _t97a = 'date';
          }
          if (_t97a === 'weather') {
            /* №124: шапка общей сводки — подтема general безусловно; «Давленіе» внутри сводки болѣе не перезаписываетъ */
            if (/^Метеорная станція доноситъ:/i.test(_outA)) _subA = 'general';
            else if (/(?:давлен|ртутн|барометр)/i.test(_outA)) _subA = 'pr';
            else if (/(?:влажн|гигрометр)/i.test(_outA)) _subA = 'hum'; /* №145: гигрометръ — къ влажности */
            else if (/(?:градус|термометр|тепл|теп[еѣ]?ръ|холод|мороз|жарк)/i.test(_outA)) _subA = 'temp';
            else if (/(?:^|[^а-я])(?:в[еѣ]т[её]?ръ?|ветр)/i.test(_outA)) _subA = 'wind';
            else if (/(?:осадк|дожд|сн[еѣ]г|сн[еѣ]ж|морось|гроза)/i.test(_outA)) _subA = 'prc';
          } else if (_t97a === 'klev') {
            var _fishA = (typeof zaharFishOf === 'function') ? zaharFishOf(_qA) : null;
            _subA = _fishA ? ('fish:' + _fishA) : 'general';
          } else if (_t97a === 'sun') {
            var _scA = window.__zaharSunCtx72;
            _subA = (_scA && _scA.mode) ? _scA.mode : 'daylen';
          }
          /* №115-3d: свежая тема удержанія (114-3.3) не затирается темой по LastTopic97 — защита, как въ post103 и _wxTopic107 */
          var _pcA43v = window.__zaharTopicCtx102;
          /* №161: явная живая подтема (temp/hum/wind/prc/pr/mag_storm/moon_culm) — словамъ ответа перезапись запрещена */
          var _subLocked161 = (_pcA43v && ['temp','hum','wind','prc','pr','mag_storm','moon_culm'].indexOf(String(_pcA43v.sub || '')) >= 0 && ((window.__zaharTurn59e || 0) - (_pcA43v.turn || 0)) <= 2);
          if (_t97a && _subLocked161) window.zaharTopicCtxWrite(_pcA43v && _pcA43v.topic, _pcA43v && _pcA43v.sub, 'state-machine', _pcA43v);
          else if (_t97a && !(_pcA43v && _pcA43v.src === '114-3.3' && Date.now() - (_pcA43v.ts || 0) < 2000)) window.zaharTopicCtxWrite(_t97a, _subA, 'state-machine');
        try { /* №114-3.3: удержаніе утвержденій — тема хода по репликѣ Захара */
          var _oU114 = String(out || ''), _tU114 = null;
          if (/трактир/i.test(_oU114) || _oU114.indexOf('--.. .- .--. --- .-- . -.. -. -.-- .---') >= 0 || _oU114.indexOf('.-.-..-.--...-.-.-.---') >= 0) _tU114 = 'traktir';
          else if (/(?:двадцать пять|двадцати восьми)/i.test(_oU114)) _tU114 = 'salary';
          else if (/(?:извольте\s+«здравствуйте»|такъ?\s+не\s+приветствуют|Здоровайтесь\s+по-челов[еѣ]чески|вежлив[еѣ]ше\s+будьте)/i /* №155.3: узоръ расширенъ */.test(_oU114)) _tU114 = 'greet_scold'; /* №115-3a: удержаніе вежливости по репликѣ */
          else if (/(?:^|[^а-я])[Тт]ихон/.test(_oU114)) _tU114 = 'tikhon';
          if (_tU114) window.zaharTopicCtxWrite(_tU114, 'general', 'state-machine', { src: '114-3.3' });
        } catch (eTU114) {}
        } catch (eTC102a) {}
        /* №118 Блок3.1: гость смѣнилъ тему — объектъ гасится, тема поворачивается */
        try {
          var _qSh118 = String(q == null ? '' : q).toLowerCase().replace(/ё/g, 'е').replace(/ѣ/g, 'е').replace(/[ъь]/g, '');
          if (/(?:^|[^а-я])рыбалк/.test(_qSh118) || (/(?:^|[^а-я])(?:пошли|пойдем|пойдемъ|сходим|пойдемте)/.test(_qSh118) && /(?:^|[^а-я])(?:оби|клев|удоч)(?=$|[^а-я])/.test(_qSh118))) {
            window.__zaharLastEntity116 = null; window.zaharTopicCtxWrite('klev', 'general', 'state-machine');
          } else if (/(?:^|[^а-я])(?:новост|газет)/.test(_qSh118)) {
            window.__zaharLastEntity116 = null; window.zaharTopicCtxWrite('news', 'general', 'state-machine');
          }
        } catch (eSh118) {}
        var pr = window.ZAHAR_PROFILE;
        var pre = String(window.__zaharPrefix43 || '');
        /* №190: звёздная вводка забрала слот — вступление молчит (окно 2 сек. по аудиту) */
        var _si43 = Number(window.__zaharStarsIntro || 0);
        if (_si43 && Date.now() - _si43 < 2000) { window.__zaharPrefix43 = ''; pre = ''; }
        /* эт.12ж: вступление не клеится к пустому ответу и к отказу (висящее двоеточие уродует реплику) */
        if (pre && out && out.trim() && !/внѣ моей компетенціи|лексиконъ не попало|не встрѣчалось|не освѣдомленъ|Просадка на линіи|Помѣха на линіи/i.test(out) && pr && typeof pr.buildPrefix === 'function' && !window.__zaharTail11) { /* №118 Блок4.1 */
          out = pre + ' ' + out;
          window.__zaharTail11 = true;   /* слот вставки занят вступлением */
        }
        window.__zaharPrefix43 = '';
        if (Number(window.__zaharQLen14) >= 15 && pr && typeof pr.buildSuffix === 'function' && !window.__zaharTail11 && !/желаете\?/.test(out)) { /* №118 Блок4.1 */
          var suf = pr.buildSuffix(String(q || ''), out);
          if (String(suf) !== out) { out = suf; window.__zaharTail11 = true; } /* №118 Блок4.1 */
        }
        /* №96-1: контрактъ украшеній — валидація основного ответа, потомъ коммитъ али стриппингъ */
        var _qBase96 = -1, _skipCut96 = false;
        try {
          _qBase96 = String(out).split('?').length - 1;
          _skipCut96 = (_qBase96 === 0); /* №96: «?» только съ приклеенной добивкой — обрезку №93-5 не пускаемъ */
        } catch (eQb96) {}
        try {
          var _dp96 = window.ZAHAR_PROFILE;
          if (_dp96 && typeof _dp96.decoValid96 === 'function') {
            var _ok96 = _dp96.decoValid96(String(q || ''), out);
            if (_ok96) { if (typeof _dp96.decoCommit96 === 'function') _dp96.decoCommit96(true); }
            else {
              var _ns96 = (typeof _dp96.decoStrip96 === 'function') ? _dp96.decoStrip96(out) : out;
              if (typeof _ns96 === 'string') out = _ns96;
              if (typeof _dp96.decoCommit96 === 'function') _dp96.decoCommit96(false);
            }
          }
        } catch (eD96a) {}
        /* №93-5: въ итогѣ не болѣе одного вопроса — вступленія и добивки приклеены выше, лишніе вопросные предложенія срезаются съ конца */
        try {
          var _qcnt93 = out.split('?').length - 1;
          while (_qcnt93 > 1 && !_skipCut96) {
            var _p93 = out.lastIndexOf('?');
            if (_p93 < 0) break;
            var _cut93 = -1, _cutLen93 = 0, _sep93 = ['. ', '! ', '? '];
            for (var _s93 = 0; _s93 < _sep93.length; _s93++) {
              var _d93 = out.lastIndexOf(_sep93[_s93], _p93 - 1);
              if (_d93 > _cut93) { _cut93 = _d93; _cutLen93 = _sep93[_s93].length; }
            }
            var _cand93 = _cut93 > 0 ? out.slice(0, _cut93 + _cutLen93 - 1) : '';
            if (_cand93.trim().length < 15) break;
            out = _cand93;
            _qcnt93 = out.split('?').length - 1;
          }
        } catch (eQ93a) {}
        /* №98 Часть4: слушатель — вопросъ въ финальномъ текстѣ взводится на один ходъ */
        try {
          if (String(out).indexOf('?') >= 0) {
            var _qt98f = 'generic';
            /* №118 Блок3.3: вопросъ о клѣвѣ — взводъ рыбалочного ответа */
            if (/(?:Вы\s+къ\s+Оби\s+ходит|клѣв[ъѣ]\s*-?\s*то)/i.test(out)) _qt98f = 'klev_report';
            else if (/(?:снаст|живц|наживк|приманк|червя|мормыш)/i.test(out)) _qt98f = 'gear';
            else if (/(?:желаете|сходимъ|пойдемъ|встретимся|трактиръ)/i.test(out)) _qt98f = 'invite';
            else if (/(?:величать|имя|отчество|возрастъ|годиков|тетрадкѣ|тетрадку)/i.test(out)) _qt98f = 'bio';
            try { window.__zaharPendingQ98 = { turn: __turn11, qType: _qt98f, topic: String(window.__zaharLastTopic97 || (typeof lastTopic59 !== 'undefined' ? lastTopic59 : '') || 'generic'), entity: '', ts: Date.now() }; } catch (e98qf) {}
          } else { try { window.__zaharPendingQ98 = null; } catch (e98qf2) {} }
        } catch (e98qf3) {}
        /* №116-3a: имя строго одинъ разъ за ответъ */
        /* №125 Блокъ 3: слушатель депеши — взводится на выходѣ attach43 (одинъ ходъ) */
        try { /* №126 Блокъ 1: pinъ — только числовая шина 2..9, никогда строка и не 0 */
          var _qn126 = /(?:^|[^а-яё])(?:как|что)\s+(?:меня\s+|тебя\s+|вас\s+)?(?:зовут|звать|имя)/i.test(String(q || ''));
          if (_qn126) { try { window.__zaharAskedName126 = Date.now(); } catch (eAN126c) {} } /* №126: живой вопросъ имени */
          var _rt126 = _qn126 ? 'name' : ((typeof window.zaharBypassRoute118 === 'function' ? window.zaharBypassRoute118(q) : null) || (window.__zaharStamp121 || null));
          var _pin126 = null;
          try { if (_rt126 && _rt126 !== 'неизвѣстно' && typeof window.zaharRoutePins119 === 'function') { var _ps126 = window.zaharRoutePins119(_rt126); if (_ps126 && _ps126.length) _pin126 = _ps126[0]; } } catch (eP126) {} /* №129: пин на неопрѣдѣленной дороге не горитъ */
          if (!(typeof _pin126 === 'number' && _pin126 >= 2 && _pin126 <= 9)) _pin126 = null;
          window.__zaharListener125 = { route: (_rt126 || null), pin: _pin126, turn: (window.__zaharTurn59e || 0), turn126: (_turn103 || 0), hasQ: /\?/.test(out) };
        } catch (eL125) {}
        out = (typeof window.__zaharDedupeName116 === 'function' ? window.__zaharDedupeName116 : _dedupeName116)(out);
        return out;
      } catch (eA43) { return r; }
    }
    var Z103 = function (q) {
      try { if (window.ZaharCanonState && window.ZaharCanonState.normalizeInput) q = window.ZaharCanonState.normalizeInput(q); } catch (eNz166c) {} /* №166: единый входъ */
      /* №119 Блок5.1: рьжь(ё/е/ю/я) → ружь(ё/е/ю/я) — прежде всѣхъ перехватовъ */
      try { q = String(q).replace(/(^|[^а-яёіѣ])(?:рьж|ржь|рж)(?:ь)?([еёюя])/g, '$1ружь$2'); } catch (eRzh119) {} /* №130-3: границы слова — «моржовой» не ловится */
      try { q = String(q).replace(/(^|[^а-яёіѣ])завтроа(?=$|[^а-яёіѣ])/g, '$1завтра'); } catch (eZav130a) {} /* №130-3 */
      try { q = String(q).replace(/(^|[^а-яёіѣ])завтро(?=$|[^а-яёіѣ])/g, '$1завтра'); } catch (eZav130b) {} /* №130-3 */
      try { q = String(q).replace(/рассомах/g, 'росомах'); } catch (eRos122v) {} /* №122в-4: опечатка росомахи */
      /* №140 эт.2: разрезка слитного «когда+слово» и ледовая дверь на самомъ входѣ стража */
      try { q = String(q).replace(/(^|[^а-яёіѣ])когда([а-яёіѣ]+)/g, '$1когда $2'); } catch (eKog140z) {}
try { q = String(q).replace(/(него|нее|неё|нея)(осталось|дней)/gi, '$1 $2'); } catch (eNego152z) {}
  /* №163: нормализация опечатокъ на входѣ (большой прогонъ) */
  try {
    q = String(q).replace(/(^|[^а-яеіѣ])вколько/gi, '$1сколько');
    q = q.replace(/(^|[^а-яеіѣ])актовност/gi, '$1активност');
    q = q.replace(/(^|[^а-яеіѣ])уле(ц[а-яеіѣ]*)/gi, '$1улиц$2');
    q = q.replace(/(^|[^а-яеіѣ])шампенск/gi, '$1шампанск');
    q = q.replace(/(^|[^а-яеіѣ])раскожи/gi, '$1расскажи');
  } catch (eTypo163) {}
      /* №167: личный день рожденія — верхній перехватъ Z103 (до guardAnswer и блока 3) */
      try {
        var _qMy167 = String(q || '').toLowerCase().replace(/ё/g, 'е').replace(/ѣ/g, 'е');
        if (/(?:когда|какого\s+числа)\s+(?:у\s+меня|мой)\s+д(?:ень|ня)\s+рожден/i.test(_qMy167)) {
          var _kin167 = /(?:жены?|муж|сын|доч|брат|сестр|матери|отца)/.test(_qMy167) || /(?:^|[^а-яеіѣ])(?:анн|андре|виктор|мари|петр|олег|ирин|ельен)/i.test(_qMy167);
          if (!_kin167) {
            var _bd167 = '';
            try {
              if (window.ZAHAR_PROFILE && window.ZAHAR_PROFILE.get) {
                var _p167 = window.ZAHAR_PROFILE.get();
                if (_p167) _bd167 = String(_p167.birthday || _p167.bday || ((_p167.facts && _p167.facts.birthday) || '') || '');
              }
            } catch (eP167) {}
            if (!_bd167) {
              try {
                var _ev167 = [];
                try { _ev167 = JSON.parse(localStorage.getItem('zahar_events_139') || '[]') || []; } catch (eL167) { _ev167 = []; }
                for (var _ei167 = 0; _ei167 < _ev167.length; _ei167++) {
                  var _en167 = String((_ev167[_ei167] && _ev167[_ei167].n) || '');
                  if (_ev167[_ei167] && _ev167[_ei167].d && /^(?:день|дня)\s+рожден[а-яеіѣ]*$/i.test(_en167.trim())) { _bd167 = 'записано'; break; }
                }
              } catch (eE167) {}
            }
            if (_bd167) {
              var _fw167 = (typeof zaharOuterPre103 === 'function') ? zaharOuterPre103(String(q || '')) : null;
              if (_fw167) { if (typeof _fw167.then === 'function') return _fw167.then(function (v167f) { return v167f ? Promise.resolve(String(v167f)) : Promise.resolve(null); }); return Promise.resolve(String(_fw167)); } /* №174: обещаніе не въ строку */
            } else {
              window.__zaharTail11 = true;
              try { window.zaharStamp121('chat'); } catch (eS167) {}
              var _rep167 = fillN11('Въ тетрадкѣ о днѣ вашего рожденія покаместъ пусто, {N}. Назовите число и мѣсяцъ — впишу по чину!');
              try { if (typeof femizeOut === 'function') _rep167 = femizeOut(_rep167); } catch (eF167) {}
              var _out167 = attach43(q, _rep167);
              try { _lastOut103 = _out167; } catch (eO167) {}
              return Promise.resolve(String(_out167));
            }
          }
        }
      } catch (eMB167) {}
      /* №167: «что за дата» съ конкретной датой — прежде guardAnswer/answerDate (любой порядокъ словъ) */
      try {
        var _qZd167 = String(q || '');
        if (/(?:что\s+з[а]\s+(?:дат|дн|числ|праз)|(?:дат|числ)\s+что\s+за)/i.test(_qZd167) && /\d{1,2}\s*[а-яеіѣ]{3,12}/i.test(_qZd167) && !/долгот|рассвет|восход|закат|сколько свету/i.test(_qZd167)) {
          var _fwZ167 = (typeof zaharOuterPre103 === 'function') ? zaharOuterPre103(_qZd167) : null;
          if (_fwZ167) return Promise.resolve(String(_fwZ167));
        }
      } catch (eZD167) {}
      try {
        var _sIce140 = String(q || '').toLowerCase().replace(/ё/g, 'е').replace(/ъ/g, '');
        if (/(?:(?:^|[^а-я])л[еѣ]д|льд|лѣд)/.test(_sIce140) && /(?:как[аоій]|сколько|толщин|мер[яа])/.test(_sIce140)) {
          var _ice140 = null;
          try { _ice140 = window.zaharService122(_sIce140); } catch (eIce140a) { _ice140 = null; }
          if (_ice140) return _ice140; /* живая цифра по ICE122_T; безъ данныхъ дверь молчитъ, дѣло дѣлается дальшѣ */
        }
      } catch (eIce140) {}
      /* №116-1g: одноходовый резолвер местоимений — на самом входѣ стража, выше анкеты и всѣхъ перехватовъ */
      try { if (typeof window.__zaharEntResolve116 === 'function') q = window.__zaharEntResolve116(q); } catch (eEntR116z) {}
      _turn103 = (window.__zaharTurn59e || 0); /* №154: единый счётчикъ ходовъ — чтеніе вместо инкремента */ _prevQ103 = _curQ103; _curQ103 = low103(q);
      try { window.__zaharTurn103Count = _turn103; } catch (eTc126) {} /* №126: счётчикъ хода для Лампы */
      try { if (window.__zaharBus2Turn126 !== _turn103) { window.__zaharBus2Nodes126 = []; window.__zaharBus2Turn126 = _turn103; } } catch (eB2N126) {} /* №126: чистый реестръ узловъ */
      /* №157: приоритет одноходового слушателя — прежде стражей №60.0а (TimeFollow102 первымъ) */
      try {
        var _ls157z = window.__zaharListener125 || null;
        var _sub157z = (_ls157z && _ls157z.sub) ? String(_ls157z.sub) : '';
        if (window.__zaharForceListener157 === true || _sub157z === 'mag_storm' || _sub157z === 'moon_culm' || _sub157z === 'hum' || _sub157z === 'prec' || _sub157z === 'pr') {
          var _tf157z = (typeof zaharTimeFollow102 === 'function') ? zaharTimeFollow102 : window.zaharTimeFollow102;
          if (typeof _tf157z === 'function') {
            var _t157z = null;
            try { _t157z = _tf157z(q); } catch (eT157z) { _t157z = null; }
            if (_t157z != null) {
              window.__zaharForceListener157 = false;
              try { if (window.zaharCtxSet152) window.zaharCtxSet152({ domain: 'weather' }); } catch (eCtx157z) {}
              try { if (window.zaharStamp121) window.zaharStamp121('follow'); } catch (eS157z) {}
              if (typeof _t157z.then === 'function') {
                return _t157z.then(function (o157z) {
                  window.__zaharListener125 = null; window.zaharTopicCtxWrite(null, null, 'state-machine'); /* №158: одноходовый слушатель — гашение (Z103, дубль-then) */
                  try { if (typeof attach43 === 'function') { var _o157z = attach43(q, o157z); _lastOut103 = _o157z; return Promise.resolve(_o157z); } } catch (eA157z) {}
                  return Promise.resolve(String(o157z));
                });
              }
              window.__zaharListener125 = null; window.zaharTopicCtxWrite(null, null, 'state-machine'); /* №158: одноходовый слушатель — гашение (Z103, дубль-sync) */
              try { if (typeof attach43 === 'function') { var _o157z2 = attach43(q, String(_t157z)); _lastOut103 = _o157z2; return Promise.resolve(_o157z2); } } catch (eA157z2) {}
              return Promise.resolve(String(_t157z));
            }
          }
        }
      } catch (eL157z) {}
      try { window.__zaharListener125 = null; } catch (eL125r) {} /* №125: мгновенное остываніе слушателя при смѣнѣ темы */
      /* №94-1: голые «берет?/клюет?» — сводка клёва до guardAnswer (без [object Promise]) */
      if (/^а?\s*(?:бер[её]т|клю[её]т)\s*[?!.]*$/i.test(String(q || ''))) q = 'КАКОЙ СЕГОДНЯ КЛЕВ';
      try { window.__zaharQNorm130 = _curQ103; } catch (eQ130) {}
      /* №190 эт.12а: слот вставки с нуля; телеметрия и ВСТУПЛЕНИЕ — до всяких перехватов */
      window.__zaharTail11 = false; window.__zaharPrefix43 = '';
      try { window.__zaharDictAns96 = false; } catch (eD96) {} /* №96: отметка словарного ответа сбрасывается на каждомъ ходѣ */
      try { window.__zaharQLen14 = String(q || '').trim().length; } catch (eQ14) {} /* эт.14 №82: длина депеши для гейтовъ добивокъ */
      try {
        var _pr43 = window.ZAHAR_PROFILE;
        if (_pr43 && typeof _pr43.noteMsg === 'function') _pr43.noteMsg(String(q || ''));
        try { if (typeof window.__zaharBus2Mark126 === 'function') window.__zaharBus2Mark126('note'); } catch (eN126) {} /* №126: узелъ Шины 2 */
        if (_pr43 && typeof _pr43.buildPrefix === 'function') window.__zaharPrefix43 = _pr43.buildPrefix(String(q || '')) || '';
      } catch (eP43) { window.__zaharPrefix43 = ''; }
      try { window.__zaharStamp121 = ''; } catch (eR121) {} /* №121: штампъ реле гасится на новый ходъ */
      /* №130-3 (Багъ 3): тема «театръ» — дверь прежде словаря и мозга; три реплики, безъ повторовъ по счету хода */
      try {
        var _qTh130 = String(q || '').toLowerCase().replace(/ё/g, 'е').replace(/ѣ/g, 'е');
        if (/(?:^|[^а-я])театр(?:а|ѣ|е|ом|ах|ами)?(?:$|[^а-я])/.test(_qTh130) && !/что\s+(?:такое|значит)|растолку|словечк|лексикон/.test(_qTh130)) {
          var THEATRE130 = [
            'Театръ, {N}: горожане събираются въ Народномъ домѣ — антреприза заезжая, водевили да пьески сельскія. Я туда за газетами захожу, не за зрелищами.',
            'Въ театрѣ, {N}, нынчѣ гастролеры: пьесы ставятъ такія, что барыни вѣером машутъ. А я смотрю на огни да на люстру — и доволенъ: зрелище богатое.',
            'Театръ — дѣло суетное, {N}: лакеи да приказные тамъ толкутся. Зато на галеркѣ кричатъ громче всѣхъ — и народу собралось много.'
          ];
          var _ti130 = (window.__zaharTurn59e || 0) % 3;
          if (window.__zaharTheatre130 && window.__zaharTheatre130.idx === _ti130) _ti130 = (_ti130 + 1) % 3; /* безъ повторовъ */
          window.__zaharTheatre130 = { idx: _ti130 };
          window.zaharStamp121('chat');
          var _tOut130 = attach43(q, fill(THEATRE130[_ti130]));
          _lastOut103 = _tOut130;
          return Promise.resolve(_tOut130);
        }
      } catch (eTh130) {}
      /* №127 Блокъ 2: полный перехватъ праздника — сдвигъ дня (вчера/завтра/позавчера/послезавтра) идетъ въ честный ответъ;
         на сдвинутый день отвечаемъ всегда, хотя бы праздникъ тамъ значится; голый вопросъ о ныне при значащемся празднике — старый путь статей;
         отсечки сохранены; сверхъ плана — масленица и дни недели */
      try {
        var _hq123 = String(q || '').toLowerCase().replace(/ё/g, 'е').replace(/ѣ/g, 'е');
        var _off127 = 0;
        if (/(?:^|[^а-я])позавчера/.test(_hq123)) _off127 = -2;
        else if (/(?:^|[^а-я])послезавтра/.test(_hq123)) _off127 = 2;
        else if (/(?:^|[^а-я])вчера/.test(_hq123)) _off127 = -1;
        else if (/(?:^|[^а-я])завтра/.test(_hq123)) _off127 = 1;
        var _holQ127 = /(?:^|[^а-я])как[ао][йіи]\s*(?:сегодня|сейчас|нынч[еѣ]|вчера|завтра|позавчера|послезавтра)?\s*(?:был[ао]?\s+)?праздник/.test(_hq123) /* №136 */
            || /(?:^|[^а-я])праздник[а-яё]*\s+как[ао][йіи]/.test(_hq123) /* №136: обратный порядокъ «праздник какой» */
            || /(?:^|[^а-я])(?:сегодня|нынч[еѣ]|вчера|завтра|позавчера|послезавтра)\s+(?:был[ао]?\s+)?праздник/.test(_hq123)
            || /(?:^|[^а-я])праздник\s+был[ао]?\s+(?:сегодня|вчера|завтра|позавчера|послезавтра)/.test(_hq123)
            || /(?:^|[^а-я])как[ао][йіи]\s*(?:сегодня|сейчас|нынч[еѣ]|вчера|завтра|позавчера|послезавтра)?\s*день(?:\s+недели)?/.test(_hq123)
            || /(?:^|[^а-я])(?:сегодня|нынч[еѣ]|вчера|завтра|позавчера|послезавтра)\s+день(?:\s+недели)?/.test(_hq123)
            || /(?:^|[^а-я])день\s+недели/.test(_hq123);
        var _cut127 = /(?:пасх|когда\s+(?:пасх|крещ|купал)|что\s+за|\d{1,2}\s+[а-яё]{3,12}|как[аое][еоіи]\s+число|как[ао][йіи]\s+год|месяц|именин|маслениц)/.test(_hq123);
        if (_holQ127 && !_cut127) {
          if (_off127 !== 0) {
            var _rS127 = zaharHolidayHonest127(_off127);
            if (_rS127) {
              window.zaharStamp121('shelves');
              var _rSx127 = attach43(q, fill(_rS127));
              _lastOut103 = _rSx127;
              return Promise.resolve(_rSx127);
            }
          } else {
            var _dn123 = new Date();
            var _holNow123 = holBy(_dn123.getMonth() + 1, _dn123.getDate());
            if (!_holNow123) {
              var _rep123 = zaharHolidayHonest127(0);
              if (_rep123) {
                window.zaharStamp121('shelves');
                var _rH123 = attach43(q, fill(_rep123));
                _lastOut103 = _rH123;
                return Promise.resolve(_rH123);
              }
            }
          }
        }
      } catch (eZ127) {}
      /* №136: снеговая дверь — честная вёдомость прежде guardAnswer; завтра/позавчера идутъ прежнимъ путёмъ */
      /* №136/№137: снеговая дверь — завтра = days[1], послезавтра = days[2], ближайшіе дни = days[0..2]; вчера/позавчера идутъ прежнимъ путёмъ */
      try {
        var _snq136 = String(q || '').toLowerCase().replace(/ё/g, 'е').replace(/ѣ/g, 'е').replace(/[ъь]/g, '');
        if (/(?:^|[^а-я])(?:снег|снѣг)/.test(_snq136) && /(?:будет|ждат|жда|ожида|выпадет|выпад|пойде[тt]|идет|идти)/.test(_snq136)
            && !/растолку|что такое|снегир|снеговик|снегурочк|дед[а-я]*\s|уровен|клев/.test(_snq136)
            && !/(?:^|[^а-я])(?:вчера|позавчера)/.test(_snq136)) { /* №137: завтра/послезавтра въ дверь пускаются — по индексу вёдомости */
          var _snD136 = (window.zaharWxDays75 && window.zaharWxDays75()) || null;
          var _snIdx137 = 0, _snSoon137 = false;
          if (/(?:^|[^а-я])послезавтра/.test(_snq136)) _snIdx137 = 2;
          else if (/(?:^|[^а-я])завтра/.test(_snq136)) _snIdx137 = 1;
          else if (/(?:ближайш|на\s+днях)/.test(_snq136)) _snSoon137 = true;
          var _snWhen137 = (_snIdx137 === 1) ? 'завтра' : ((_snIdx137 === 2) ? 'послезавтра' : 'нынчѣ');
          var _sn0 = (_snD136 && _snD136.days && _snD136.days[_snIdx137]) || null;
          var _snR136 = null;
          var _snBr138 = function (_p138, _t138) { /* №138: осадки и градусъ въ скобкахъ, если вёдомость знаетъ */
            var _pb138 = [];
            if (_p138 != null && _p138 > 0) _pb138.push('около ' + String(Math.round(_p138 * 10) / 10).replace('.', ',') + ' ммъ осадковъ');
            if (_t138 != null) _pb138.push('при ' + Math.round(_t138) + '°С');
            return _pb138.length ? ' (' + _pb138.join(', ') + ')' : '';
          };
          if (!_snSoon137 && _sn0) { /* №137 эт.2: «ближайшіе дни» идутъ въ циклъ по days[0..2] */
            var _snT = (typeof _sn0.tmean === 'number') ? _sn0.tmean : ((typeof _sn0.temp === 'number') ? _sn0.temp : null);
            var _snP = (typeof _sn0.precip === 'number') ? _sn0.precip : null;
            var _snX = String(_sn0.wtext || '');
            if (_snX && /снег/.test(_snX)) _snR136 = 'Снегъ ' + _snWhen137 + ', {N}, пойдетъ — станція доноситъ: ' + _snX + _snBr138(_snP, _snT) + '.';
            else if (_snP != null && _snP > 0.1 && _snT != null && _snT <= 0) _snR136 = 'Снегъ ' + _snWhen137 + ', {N}, выпадетъ — осадковъ вѣдомость насчитала ' + String(Math.round(_snP * 10) / 10).replace('.', ',') + ' ммъ, а термометръ ниже нуля.';
            else if (_snP != null && _snP > 0.1 && _snT != null) _snR136 = 'Осадки ' + _snWhen137 + ' будутъ (' + String(Math.round(_snP * 10) / 10).replace('.', ',') + ' ммъ), да термометръ выше нуля — дождь, не снегъ, {N}.';
            else if (_snP != null) _snR136 = 'Снега ' + _snWhen137 + ' вѣдомость не обещаетъ, {N} — сухо по записи станціи.';
          }
          if (!_snR136 && _snSoon137) {
            var _snArr137 = (_snD136 && _snD136.days) || [], _snNone137 = true;
            for (var _snK137 = 0; _snK137 < 3; _snK137++) {
              var _snd137 = _snArr137[_snK137];
              if (!_snd137) continue;
              var _sdt137 = (typeof _snd137.tmean === 'number') ? _snd137.tmean : ((typeof _snd137.temp === 'number') ? _snd137.temp : null);
              var _sdp137 = (typeof _snd137.precip === 'number') ? _snd137.precip : null;
              var _sdx137 = String(_snd137.wtext || '');
              var _snDay137 = (_snK137 === 0) ? 'нынчѣ' : ((_snK137 === 1) ? 'завтра' : 'послезавтра');
              if (_sdx137 && /снег/.test(_sdx137)) { _snR136 = 'Снегъ ' + _snDay137 + ', {N}, пойдетъ — станція доноситъ: ' + _sdx137 + _snBr138(_sdp137, _sdt137) + '.'; _snNone137 = false; break; }
              if (_sdp137 != null && _sdp137 > 0.1 && _sdt137 != null && _sdt137 <= 0) { _snR136 = 'Снегъ ' + _snDay137 + ', {N}, выпадетъ — осадковъ вѣдомость насчитала ' + String(Math.round(_sdp137 * 10) / 10).replace('.', ',') + ' ммъ, а термометръ ниже нуля.'; _snNone137 = false; break; }
            }
            if (_snNone137) _snR136 = 'Въ ближайшіе дни, {N}, вѣдомость снѣга не обѣщаетъ — по записямъ станціи сухо.';
          }
          if (_snR136) { var _snO136 = attach43(q, fill(_snR136)); _lastOut103 = _snO136; return Promise.resolve(_snO136); }
        }
      } catch (eSN136) {}

      try {
        var r = guardAnswer(q);
        if (r !== null) { r = attach43(q, r); _lastOut103 = r; return Promise.resolve(r); }
      } catch (eG) {}
      var p;
      try { p = _orig103(q); } catch (eO) { p = null; }
      if (p && typeof p.then === 'function') {
        return p.then(function (out) {
          try { out = String(out == null ? '' : out); _lastOut103 = out; setCtxFrom(out); out = post103(out); out = attach43(q, out); return ageNudge(out); } catch (eT) { return out; }
        });
      }
      try { var out2 = String(p == null ? '' : p); _lastOut103 = out2; setCtxFrom(out2); out2 = post103(out2); out2 = attach43(q, out2); return ageNudge(out2); } catch (eS) { return p; }
    };
    Z103.__z103 = true;
    window.ZAHAR_ASK = Z103;
    console.info('[zahar_chat] стражъ №103 эт.10 въсталъ на постъ (внешній)');
    /* эт.11-фикс: оболочка переустанавливается поверхъ стража — тетрадь видитъ всѣ депеши */
    try { if (window.zaharOuterEnsure11) window.zaharOuterEnsure11(); } catch (eOE11) {}
    /* №98 1a: финальная обёртка поверхъ всѣхъ внешнихъ слоевъ — attach43 + zaharOut11 не обходятся */
    function _fin98() {
      try {
        /* №161: embed-диспетчеръ уже на вершинѣ — g98 поверхъ не накатываемъ */
        try { if (window.ZAHAR_ASK && window.ZAHAR_ASK.__zahar_patched) return true; } catch (eFE161) {}
        var f98 = window.ZAHAR_ASK;
        if (typeof f98 !== 'function' || f98.__zaharFinal103) return false;
        var g98 = function () {
          if (window.__zaharInFin98) return f98.apply(null, arguments); /* №155.2: стражъ повторнаго входа — матрёшка прервана */
          window.__zaharInFin98 = true;
          try {
          var _in98 = arguments[0];
          var p98;
          var _fin98x = function (o98) {
            try {
              o98 = String(o98 == null ? '' : o98);
              if (!o98.trim()) return o98;
              /* №125 Блокъ 3: Лампа и на уже пройденной репликѣ — дедупъ на ходъ внутри хелпера */

              var _st98 = window.__zaharAttach43Stamp;
              if (_st98 && (Date.now() - (_st98.ts || 0) < 8000) && _st98.q === String(_in98 == null ? '' : _in98)) return o98;
              var _o98v = o98;
              try { _o98v = String(attach43(_in98, _o98v)); } catch (e98F1) {}
              try { _o98v = String(zaharOut11(_o98v)); } catch (e98F2) {}
              return _o98v;
            } catch (e98F3) { return String(o98 == null ? '' : o98); }
          };
          /* №109 п.3: временныя уточнения «ВЧЕРА/ПОЗАВЧЕРА/ЗАВТРА» — прежде всѣхъ слоевъ, поверхъ lex */
          try { var _tf98 = zaharTimeFollow102(_in98); if (_tf98) { try { window.zaharCtxSet152 && window.zaharCtxSet152({ domain: 'weather' }); } catch (eCtx152t) {} /* №152 */ try { window.zaharStamp121('follow'); } catch (eS146f) {} if (typeof _tf98.then === 'function') return _tf98.then(function (o98) { return _fin98x(o98); }); return _fin98x(_tf98); } } catch (e98TF) {} /* №117-3: погодный слѣд можетъ быть Promise — безъ [object Promise] */
          /* №137: опечатки ружья — нормализация на входе (верхъ g98, прежде всѣхъ слоевъ) */
          try { _in98 = String(_in98).replace(/(^|[^а-яёіѣ])р[уьъ]ж[ьъ]?([еёюя])/gi, '$1ружь$2'); } catch (eGun137n) {} /* №137: «рьже/ръже» → «ружье» (безъ «рыж*» — лиса не ружьё) */
          try { _in98 = String(_in98).replace(/(^|[^а-яёіѣ])рж[ьъ]?([еёюя])/gi, '$1ружь$2'); } catch (eGun137n2) {} /* №137: «ржьё/рже» — прежній запасъ изъ №130-3 */
          /* №138: покупка ружья — два сценарія (свершившаяся покупка и намѣреніе); дубль pre103 на прямой вызовъ */
          try {
            var _qGun138 = String(_in98 || '').toLowerCase().replace(/ё/g, 'е').replace(/ѣ/g, 'е');
            var _gunB138 = /(?:купил[аи]?|приобрел[аи]?|взял[аи]?)\s+(?:себ[е]\s+)?ружь|ружь[а-яё]*\s+(?:уже\s+)?(?:купил[аи]?|приобрел[аи]?|взял[аи]?)/i.test(_qGun138);
            var _gunToZahar159b = /(?:^|[^а-я])(?:ты|вы|у\s+тебя|у\s+вас)(?:$|[^а-я])/i.test(_qGun138); /* №159: обращеніе къ Захару */
            if (_gunB138 && _gunToZahar159b) { /* №159: «ТЫ купил ружье» — копилка Захара, безъ записіи и безъ слушателя */
              window.zaharStamp121('chat');
              window.__zaharTail11 = true;
              var _gOut138z = attach43(_in98, femizeOut(fillN11(rot139(_zaharNoGun160, _zaharNoGun160))));
              _lastOut103 = _gOut138z;
              return Promise.resolve(_gOut138z);
            }
            if (_gunB138) {
              try { if (window.P139 && typeof window.P139.noteGun === 'function') window.P139.noteGun(_in98); } catch (eNG139c) {}
              try { window.__zaharGunBuyCtx138 = { turn: (window.__zaharTurn59e || 0), ts: Date.now() }; } catch (eGc139b) {}
              window.zaharStamp121('chat');
              window.__zaharTail11 = true;
              var _gOut138 = attach43(_in98, femizeOut(fillN11(rot139(window.GUN_BOUGHT_138, NB_GUN_BOUGHT138))));
              _lastOut103 = _gOut138;
              return Promise.resolve(_gOut138);
            }
            if (/ружь/.test(_qGun138) && /(?:купить|приобрести|выбрать|посов[е]т[а-я]*|хочу\s+ружь|надобно\s+ружь)/i.test(_qGun138) && !/(?:купил|приобрел|взял)/i.test(_qGun138)) {
              window.zaharStamp121('chat');
              window.__zaharTail11 = true;
              var _gOut138b = attach43(_in98, femizeOut(fillN11(NB_PU_GUN189)));
              _lastOut103 = _gOut138b;
              return Promise.resolve(_gOut138b);
            }
          } catch (eGun138) {}
          /* №137: кульминація луны — выше всѣхъ слоевъ (переносъ изъ guardAnswer); флагъ сброшенъ, какъ въ прежнемъ потокѣ */
          try {
            var _cr137 = null; try { _cr137 = zaharCulmReply136(_in98); } catch (eCR137a) {}
            if (_cr137) {
              try { window.__zaharTail11 = false; } catch (eCR137f) {}
              window.zaharStamp121('chat') /* №155: канонъ — реле chat на ШИНЕ 8 */;
              return Promise.resolve(attach43(_in98, fill(_cr137)));
            }
          } catch (eCR137b) {}

          try { p98 = f98.apply(null, arguments); } catch (e98F0) { return _in98; }
          if (p98 && typeof p98.then === 'function') return p98.then(function (o98) { return _fin98x(o98); });
          return _fin98x(p98);
          } finally { window.__zaharInFin98 = false; } /* №155.2: сброс флага */
        };
        g98.__zaharFinal103 = true;
        /* №127 Блокъ 1: копия флага журнала изъята — шина журнала идетъ только изъ zahar_log.js */
        window.ZAHAR_ASK = g98;
        return true;
      } catch (e98F5) { return false; }
    }
    try {
      window.zaharFinalEnsure98 = _fin98;
      if (!_fin98()) {
        var _nf98 = 0;
        (function _t98f() { if (_fin98()) return; if (++_nf98 < 80) setTimeout(_t98f, 150); })();
      }
      setTimeout(function () { try { _fin98(); } catch (e98F6) {} }, 400);
    } catch (e98F7) {}
    return true;
  }
  window.__zaharBoot103 = boot103;
  /* ленивая установка: накрываетъ и embed-хукъ, какой бы онъ ни былъ */
  setTimeout(function () { if (!boot103()) { var n = 0; (function t() { if (boot103()) return; if (++n < 80) setTimeout(t, 150); })(); } }, 0);
  /* №116-5b: фоновый архив вчерашней погоды — суточныя свѣдѣнія подтягиваются сами (past_days=2), ещё до вопросовъ гостя */
  try { setTimeout(function () { try { if (typeof fetchFull === 'function') { var _p116a = fetchFull(); if (_p116a && typeof _p116a.catch === 'function') _p116a.catch(function () {}); } } catch (eArch116) {} }, 1500); } catch (eArch116b) {}
  /* ленивый вердиктъ по слоямъ — безъ новаго файла */
  window.zaharBootStatus = function () {
    var layers = [['ZAHAR_ASK', window.ZAHAR_ASK], ['zaharMemory', window.zaharMemory], ['ZAHAR_CUSTOM_DATA', window.ZAHAR_CUSTOM_DATA],
      ['ZAHAR_DICT_FILE', typeof ZAHAR_DICT_FILE !== 'undefined' ? ZAHAR_DICT_FILE : null], ['ZAHAR_MEMORY_FILE', typeof ZAHAR_MEMORY_FILE !== 'undefined' ? ZAHAR_MEMORY_FILE : null],
      ['ZAHAR87', window.ZAHAR87], ['ZAHAR_SKY_INFO', window.ZAHAR_SKY_INFO], ['ZAHAR_K74', window.ZAHAR_K74]];
    var rowsB = [];
    for (var i = 0; i < layers.length; i++) rowsB.push((layers[i][1] ? 'есть ' : 'нетъ ') + layers[i][0]);
    rowsB.push((_orig103 ? 'стражъ эт.10 въсталъ' : 'стражъ еще не всталъ'));
    var verdict = rowsB.join('; ');
    console.info('[zahar] bootStatus: ' + verdict);
    return rowsB;
  };
})()

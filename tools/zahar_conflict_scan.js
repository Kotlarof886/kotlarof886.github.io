#!/usr/bin/env node
/*
  ============================================================
  zahar_conflict_scan.js — авто-сканер конфликтовъ словъ междуъ слоями.
  №174 эт.3 (5.12.2026): w-ключи токенизируются (многословные и
  съ кавычками/дефисами более не валятся въ регистръ одной строкой). Зависимостей нетъ: node tools/zahar_conflict_scan.js
  Вычитывает слои, собираетъ регистръ «слово -> читатели», пишетъ
  zahar/zahar_conflicts.js. Запускается GitHub Actions при каждомъ push —
  Максимъ ничего не дѣлаетъ: заливка любаго файла обновляетъ регистръ.
  Править этотъ файлъ можно (это инструментъ), а zahar_conflicts.js —
  НЕЛЬЗЯ: его пишетъ сканеръ.
  ============================================================
*/
var fs = require('fs');
var path = require('path');
var crypto = require('crypto');

var ROOT = process.argv[2] || '.';

var FILES = {
  custom: ['zahar/zahar_custom.js', 'zahar_custom.js'],
  dict:   ['zahar/zahar_dict.js',   'zahar_dict.js'],
  chat:   ['zahar/zahar_chat.js',   'zahar_chat.js'],
  stars:  ['zahar/zahar_stars.js',  'zahar_stars.js'],
  brain:  ['zahar/zahar_brain.js',  'zahar_brain.js'],
  tales:  ['zahar/zahar_tales.js',  'zahar_tales.js'],
  words:  ['zahar/words.js',        'words.js']
};
var LABELS = {
  custom: 'изъ тетради',
  dict:   'словарная статья',
  chat:   'разговорный пулъ',
  stars:  'звездное дѣло',
  brain:  'мозговой пулъ',
  tales:  'сказы и кушанья',
  words:  'казенныя статьи'
};
/* Звёздный слой сам разруливаетъ свои омонимы (канонъ 3.12) — регистрируем,
   а слой lex конфликты с участиемъ stars пропускаетъ. */

/* Ручные изъятія: слова, коих конфликты считаемъ ложными (пополняется по решению) */
var SKIP_WORDS = [];

/* Служебные слова — не основы */
var STOP = {};
'не ни на за до про что как кто это о об обо от у и в во с со по для ли бы же то там тут здесь ведь а но или али нет так мол лишь только ещ есть бывает наверное точно впрочем какой который какой которая а'.split(' ').forEach(function (w) { STOP[w] = 1; });
/* Местоименья и вопросные слова — читателями не бываютъ */
var EXCLUDE = {};
'когда где какой какая какие сколько зачем почему откуда куда кого чему кем меня мне мой моя мою мои моих мне тебя тебе тобой вами ваш ваш ваша ваши вас себя себе устал устала дел дела делае делаеш первый второй такое такова таков такой таких такому такою вместе очень всегда часто'.split(' ').forEach(function (w) { EXCLUDE[w] = 1; });

function norm(s) {
  return String(s || '').toLowerCase()
    .replace(/ё/g, 'е').replace(/ѣ/g, 'е').replace(/[ъь]/g, '')
    .replace(/і/g, 'и').replace(/ѳ/g, 'ф');
}
function toks(s) {
  var ns = norm(s).replace(/[^а-я0-9\s]/g, ' ');
  var out = [], m, re = /[а-я]{3,}/g;
  while ((m = re.exec(ns)) !== null) out.push(m[0]);
  return out;
}
/* грубый стем — снимок окончанія (какъ у кастома) */
function stem(w) {
  if (w.length >= 5 && /[аяыиоеуюйвшь]$/.test(w)) return w.slice(0, -1);
  return w;
}

function readOne(paths) {
  for (var i = 0; i < paths.length; i++) {
    var p = path.join(ROOT, paths[i]);
    if (fs.existsSync(p)) {
      try { return { txt: fs.readFileSync(p, 'utf8'), p: paths[i] }; } catch (e) {}
    }
  }
  return null;
}

var RE_TEST = /\/((?:\\.|[^/\\])*)\/([a-z]*)\.test\(/g;
function branches(body) {
  var out = [], depth = 0, cur = '';
  for (var i = 0; i < body.length; i++) {
    var ch = body[i];
    if (ch === '\\') { cur += ch + (body[i + 1] || ''); i++; continue; }
    if (ch === '(') depth++;
    else if (ch === ')') depth--;
    if (ch === '|' && depth === 0) { out.push(cur); cur = ''; }
    else cur += ch;
  }
  out.push(cur);
  return out;
}
function branchStem(branch) {
  var m, re = /[а-я]{3,}/g;
  while ((m = re.exec(branch)) !== null) {
    var w = m[0];
    if (STOP[w]) continue;
    if (EXCLUDE[w]) continue;
    return stem(w);
  }
  return null;
}
function stemsFromRegexes(txt, stat) {
  var found = {}, m;
  RE_TEST.lastIndex = 0;
  while ((m = RE_TEST.exec(txt)) !== null) {
    var body = m[1];
    if (!/[а-я]/.test(body)) continue;
    if (body.indexOf('^') >= 0 || body.indexOf('$') >= 0) continue;
    if (/^\[[^\]]*\]$/.test(body)) continue;
    if (body.indexOf('\\?') === 0) continue;
    var bs = branches(body);
    for (var i = 0; i < bs.length; i++) {
      var s = branchStem(bs[i]);
      if (s) { found[s] = (found[s] || 0) + 1; stat.count++; }
    }
  }
  return found;
}
/* POOL-строки звёздного слоя: re: [ 'регекс1', ... ] — те же основы */
function stemsFromPoolRe(txt, stat) {
  var found = {}, m, re = /re\s*:\s*\[([^\]]*)\]/g;
  while ((m = re.exec(txt)) !== null) {
    var inner = /'((?:[^'\\]|\\.)*)'/g, mm;
    while ((mm = inner.exec(m[1])) !== null) {
      branches(mm[1]).forEach(function (b) {
        var s = branchStem(b);
        if (s) { found[s] = (found[s] || 0) + 1; stat.count++; }
      });
    }
  }
  return found;
}

var idx = {};
function addStems(file, map) {
  for (var s in map) {
    if (!idx[s]) idx[s] = {};
    idx[s][file] = (idx[s][file] || 0) + map[s];
  }
}

var stats = {}, loadedFiles = {};
for (var f in FILES) {
  var r = readOne(FILES[f]);
  stats[f] = { stems: 0, words: 0, file: r ? r.p : null };
  loadedFiles[f] = !!r;
  if (!r) continue;
  var txt = r.txt;
  if (f === 'custom') {
    /* №174 эт.5 (5.12.2026): тетрадным читателем — только ГЛАВНЫЙ содержательный токен
       заголовка пары (q) и токены явной метки темы (topic). Перефразы qs — формулировки
       вопросов, ими Максимъ спрашивалъ, а не училъ: ложныхъ тетрадныхъ развилокъ болѣе нетъ. */
    var seen = {}, stems = {};
    function feedPrincipal(s) {
      var tt = toks(s);
      for (var i = 0; i < tt.length; i++) {
        if (STOP[tt[i]] || EXCLUDE[tt[i]]) continue;
        var st = stem(tt[i]);
        if (!seen[st]) { seen[st] = 1; stems[st] = (stems[st] || 0) + 1; }
        return; /* лишь первый содержательный токенъ заголовка */
      }
    }
    function feedTopic(s) {
      toks(s).forEach(function (t) {
        if (STOP[t] || EXCLUDE[t]) return;
        var st = stem(t);
        if (!seen[st]) { seen[st] = 1; stems[st] = (stems[st] || 0) + 1; }
      });
    }
    var mq = /"q"\s*:\s*"((?:[^"\\]|\\.)*)"/g, m;
    while ((m = mq.exec(txt)) !== null) feedPrincipal(m[1]);
    var mt = /"topic"\s*:\s*"((?:[^"\\]|\\.)*)"/g;
    while ((m = mt.exec(txt)) !== null) feedTopic(m[1]);
    stats[f].stems = Object.keys(stems).length;
    stats[f].words = Object.keys(seen).length;
    addStems(f, stems);
  } else if (f === 'dict' || f === 'words') {
    var seen2 = {}, words2 = [];
    var mw = /"w"\s*:\s*"((?:[^"\\]|\\.)*)"/g, mm2;
    while ((mm2 = mw.exec(txt)) !== null) {
      /* ключ можетъ быть многословнымъ или съ кавычками — токенизируемъ */
      toks(mm2[1]).forEach(function (t) {
        if (t && t.length >= 3 && !seen2[t]) { seen2[t] = 1; words2.push(t); }
      });
    }
    stats[f].words = words2.length;
    addStems(f, (function () { var o = {}; words2.forEach(function (w) { o[w] = 1; }); return o; })());
  } else {
    var st = stemsFromRegexes(txt, stats[f]);
    if (f === 'stars') {
      var st2 = stemsFromPoolRe(txt, stats[f]);
      for (var k in st2) st[k] = (st[k] || 0) + st2[k];
    }
    stats[f].stems = Object.keys(st).length;
    addStems(f, st);
  }
}

/* ---------- конфликты ---------- */
var conflict = {};
var keys = Object.keys(idx);
var i2, j, s, files;
for (i2 = 0; i2 < keys.length; i2++) {
  s = keys[i2];
  files = Object.keys(idx[s]);
  if (files.length >= 2) {
    conflict[s] = files.map(function (fl) { return { f: fl, n: idx[s][fl] }; });
  }
}
/* слово словаря/тетради, накрываемое основой другого файла */
for (i2 = 0; i2 < keys.length; i2++) {
  s = keys[i2];
  if (s.length < 4) continue;
  files = Object.keys(idx[s]);
  if (files.length !== 1) continue;
  var f3 = files[0];
  if (f3 !== 'custom' && f3 !== 'dict' && f3 !== 'words') continue;
  for (j = 0; j < keys.length; j++) {
    var s2 = keys[j];
    if (s2.length >= 3 && s.length > s2.length && s.indexOf(s2) === 0) {
      var f2s = Object.keys(idx[s2]);
      var other = f2s.filter(function (x) { return x !== f3; });
      if (other.length) {
        if (!conflict[s]) conflict[s] = [{ f: f3, n: idx[s][f3] }];
        other.forEach(function (fl) {
          var have = conflict[s].some(function (r) { return r.f === fl; });
          if (!have) conflict[s].push({ f: fl, n: idx[s2][fl] });
        });
      }
    }
  }
}

/* слияние: ключ-слово, накрытое стемом с теми же читателями — оставить стем */
var stemsList = Object.keys(conflict).sort(function (a, b) { return b.length - a.length; });
for (i2 = 0; i2 < stemsList.length; i2++) {
  var wa = stemsList[i2];
  for (j = 0; j < stemsList.length; j++) {
    var wb = stemsList[j];
    if (wa === wb) continue;
    if (wb.length >= wa.length) continue;
    if (wa.indexOf(wb) !== 0) continue;
    var ra = conflict[wa].map(function (r) { return r.f; }).sort().join(',');
    var rb = conflict[wb].map(function (r) { return r.f; }).sort().join(',');
    if (ra === rb) { delete conflict[wa]; break; }
  }
}

var list = Object.keys(conflict).map(function (w) {
  var rs = conflict[w].slice().sort(function (a, b) { return b.n - a.n; });
  return { word: w, readers: rs };
}).sort(function (a, b) {
  return b.readers.length - a.readers.length || a.word.localeCompare(b.word);
});

/* ручные изъятія */
if (SKIP_WORDS.length) {
  list = list.filter(function (c) { return SKIP_WORDS.indexOf(c.word) === -1; });
}

/* детерминированный хэш источниковъ (№174 эт.5): одинаковые файлы —
   одинаковый регистъ — никакихъ ложныхъ коммитовъ и конфликтовъ на rebase */
var hashInput = Object.keys(loadedFiles).sort().map(function (k) {
  var f = stats[k].file;
  if (!f) return k + ':none';
  try { return k + ':' + crypto.createHash('sha256').update(fs.readFileSync(path.join(ROOT, f))).digest('hex').slice(0, 16); } catch (e) { return k + ':none'; }
}).join('|');
var sourceHash = crypto.createHash('sha256').update(hashInput).digest('hex').slice(0, 12);
var conflictsObj = {};
list.forEach(function (c) {
  conflictsObj[c.word] = {
    word: c.word,
    readers: c.readers.map(function (r) { return { f: r.f, label: LABELS[r.f] || r.f, n: r.n }; })
  };
});
var head =
  '/* ============================================================\n' +
  '   zahar_conflicts.js — РЕГИСТРЪ КОНФЛИКТОВЪ СЛОВЪ (АВТОГЕНЕРНО!)\n' +
  '   Пишетъ сканеръ tools/zahar_conflict_scan.js (№174 эт.5).\n' +
  '   НЕ ПРАВИТЬ РУКАМИ — перезапишется при слѣдующемъ push.\n' +
  '   Читаетъ словотолковательный слой zahar_lex.js.\n' +
  '   Хэшъ источниковъ: ' + sourceHash + ' — одинаковые файлы даютъ тот же регистъ, часовъ нетъ.\n' +
  '   Файлы: ' + Object.keys(loadedFiles).map(function (k) { return k + (loadedFiles[k] ? '✓' : '✗'); }).join(', ') + '\n' +
  '   ============================================================ */\n\n';
var body = 'window.ZAHAR_CONFLICTS = ' + JSON.stringify(conflictsObj, null, 1) + ';\n\n' +
  'window.ZAHAR_CONFLICTS_META = ' + JSON.stringify({ sourceHash: sourceHash, conflicts: list.length, files: stats }, null, 1) + ';\n';
var outPath = path.join(ROOT, 'zahar', 'zahar_conflicts.js');
try { fs.mkdirSync(path.dirname(outPath), { recursive: true }); } catch (e) {}
fs.writeFileSync(outPath, head + body, 'utf8');

console.info('[сканеръ] вычитаны файлы: ' + Object.keys(loadedFiles).map(function (k) {
  return k + (loadedFiles[k] ? ' ✓ (основ ' + stats[k].stems + ', слов ' + stats[k].words + ')' : ' ✗ нетъ');
}).join('; '));
console.info('[сканеръ] всего основ в регистре: ' + keys.length);
console.info('[сканеръ] конфликтов между слоями: ' + list.length);
list.slice(0, 30).forEach(function (c, i) {
  console.info('[сканеръ] ' + (i + 1) + '. "' + c.word + '" — читают: ' +
    c.readers.map(function (r) { return (LABELS[r.f] || r.f) + ' (×' + r.n + ')'; }).join(' + '));
});
console.info('[сканеръ] регистръ писанъ: ' + outPath);

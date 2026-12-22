/* Двигатель Захара во вкладке «Изысканіе въ эфирѣ», правка №18.
   №18: продлить бумагу справа — eng.style.paddingRight=100000px. При
        длинных сообщениях eng (s-tape-inner) кончался раньше, чем текст
        уходил за левый край — виден был фон tape (тёмно-золотой) вместо
        бумаги. Padding покрыт фоном eng (paper texture), поэтому бумага
        тянется на нужную длину.
   №17: hidePh16 сдвигает msg влево — компенсируем transform.
   №16: hidePh16 (display:none для ph на время скролла — без разрыва).
   №15: мягкий уход ленты (свой цикл, без sTapeTeleOut).
   №14: расширение ϕ-таблицы (29 → 33 ключа).
   №13: подсветка клавиш: буква / shift+буква / пробел / ϕ+буква. */
(function () {
  window.__zaharBusy = false;
  window.__zaharNavSeq = 0;

  /* №14: расширение ϕ-таблицы */
  (function zaharExtendSpec14() {
    if (typeof SYM_TO_LETTER === 'undefined' || !SYM_TO_LETTER) {
      setTimeout(zaharExtendSpec14, 150);
      return;
    }
    try {
      if (!SYM_TO_LETTER['\u00B0']) {
        SYM_TO_LETTER['\u00B0'] = 'Л';
        SYM_TO_LETTER['\u2212'] = 'Ц';
        SYM_TO_LETTER['\u2026'] = 'Б';
        SYM_TO_LETTER['\u2013'] = 'Ю';
        if (typeof LETTER_TO_SYM !== 'undefined' && LETTER_TO_SYM) {
          LETTER_TO_SYM['Л'] = '\u00B0';
          LETTER_TO_SYM['Ц'] = '\u2212';
          LETTER_TO_SYM['Б'] = '\u2026';
          LETTER_TO_SYM['Ю'] = '\u2013';
        }
        try { console.log('[zahar_ether №14] ϕ-таблица расширена: 29 → ' + Object.keys(SYM_TO_LETTER).length + ' ключей'); } catch (e) {}
      }
    } catch (e) {}
  })();

  /* ---- стили: приборы + shift-поворот ---- */
  (function () {
    var st = document.createElement('style');
    st.id = 'zahar-ether-css';
    st.textContent =
      'body.zahar-ether:not(.telegraph-on) .tab .tab-meter { opacity: 0 !important; transition: none !important; }' +
      'body.zahar-ether:not(.telegraph-on) .tab .tab-label { display: block !important; visibility: visible !important; opacity: 1 !important; }' +
      'body.zahar-ether:not(.telegraph-on) #tg-plates { margin-top: -8px; padding-top: 12px; }' +
      '#alphabet-bar .letter.key-shift .well svg { transition: transform .22s ease; }' +
      '#alphabet-bar .letter.key-shift.zahar-shift-up .well svg { transform: rotate(-90deg); }';
    document.head.appendChild(st);
  })();

  function etherOn() {
    try {
      if (document.body.classList.contains('telegraph-on')) return false;
      return typeof currentTab !== 'undefined' && currentTab === 'online';
    } catch (e) { return false; }
  }

  function tabActive(tab) {
    document.querySelectorAll('.tab').forEach(function (b) {
      b.classList.toggle('active', (b.getAttribute('onclick') || '').indexOf("'" + tab + "'") >= 0);
    });
  }

  function markEther() {
    document.body.classList.toggle('zahar-ether', etherOn());
    var ph = document.getElementById('s-ph');
    if (!ph) return;
    if (!etherOn()) ph.style.visibility = '';
    else if (window.__zaharAsked) ph.style.visibility = 'hidden';
    else ph.style.visibility = '';
  }

  function cardsOut(col, done) {
    if (!col) { if (done) done(); return; }
    tgTransEpoch++; var ep = tgTransEpoch;
    tgSlideLock(true);
    var cards = col.children;
    if (!cards.length) { tgSlideLock(false); if (done) done(); return; }
    for (var i = 0; i < cards.length; i++) {
      cards[i].style.animation = 'dict-out .52s cubic-bezier(.5,0,.9,.4) forwards';
      cards[i].style.animationDelay = Math.min(i, 12) * 24 + 'ms';
    }
    var total = 560 + Math.min(cards.length, 13) * 24;
    setTimeout(function () {
      if (ep === tgTransEpoch) {
        for (var i = 0; i < cards.length; i++) { cards[i].style.animation = 'none'; cards[i].style.animationDelay = ''; }
        if (done) done();
      }
      tgSlideLock(false);
    }, total);
  }

  /* ================= установка ================= */
  function install() {
    if (window.__zaharInstalled) return true;
    if (typeof window.switchTab !== 'function') return false;
    if (typeof window.tgCol !== 'function' || typeof window.tgClear !== 'function' ||
        typeof window.tgSlideLock !== 'function' || typeof window.tgColSlideIn !== 'function' ||
        typeof window.tgColSlideOut !== 'function' || typeof window.tgSlideCardsIn !== 'function' ||
        typeof window.toggleTelegraph !== 'function' || typeof window.teleEndReverse !== 'function' ||
        typeof window.render !== 'function') return false;
    window.__zaharInstalled = true;
    var _sw = window.switchTab;

    window.switchTab = function (tab) {
      if (window.__zaharBusy) return;
      if (document.body.classList.contains('telegraph-on')) return _sw.apply(this, arguments);
      var wasEther = etherOn();
      var toEther = (tab === 'online');
      var res = document.getElementById('results');
      var cn = document.getElementById('count-note');

      if (!wasEther && toEther) {
        window.__zaharNavSeq++;
        var seq = window.__zaharNavSeq;
        tabActive('online');
        cardsOut(res, function () {
          if (seq !== window.__zaharNavSeq) return;
          var h0 = res.offsetHeight;
          res.style.visibility = 'hidden';
          try { currentTab = 'online'; } catch (e) {}
          tabActive('online');
          markEther();
          if (typeof render === 'function') render();
          res.style.minHeight = h0 + 'px';
          var tgc = tgCol();
          if (typeof tgNum !== 'undefined') tgNum = 1 + Math.floor(Math.random() * 100);
          tgClear();
          if (tgc) tgc.style.minHeight = '640px';
          if (cn) cn.style.display = 'none';
          var sb = document.getElementById('search-box');
          if (sb) sb.value = '';
          if (typeof window._kbSyncPrev === 'function') window._kbSyncPrev();
          window.__zaharAsked = false;
          tgColSlideIn();
          setTimeout(function () {
            if (!etherOn()) return;
            res.style.display = 'none';
            res.style.minHeight = '';
            res.style.visibility = '';
          }, 720);
        });
        return;
      }

      if (wasEther && !toEther) {
        window.__zaharNavSeq++;
        try { currentTab = tab; } catch (e) {}
        tabActive(tab);
        markEther();
        if (cn) cn.style.display = '';
        tgColSlideOut(function () {
          if (etherOn()) return;
          if (res) res.style.display = '';
          if (typeof render === 'function') render();
          tgSlideCardsIn(res);
        });
        return;
      }

      return _sw.apply(this, arguments);
    };
    markEther();

    var _render = window.render;
    window.render = function () {
      var r = _render.apply(this, arguments);
      if (etherOn() && !window.__zaharBusy) {
        var out = document.getElementById('results');
        if (out && out.style.display !== 'none') {
          out.innerHTML = '<p class="empty">Спросите Захара — наберите депешу и отправьте въ эфиръ (ϕ или Enter).</p>';
        }
        var cn = document.getElementById('count-note');
        if (cn) cn.textContent = '';
      }
      return r;
    };

    var _tgg = window.toggleTelegraph;
    window.toggleTelegraph = function () {
      if (document.body.classList.contains('telegraph-on') || (typeof teleRev !== 'undefined' && teleRev))
        return _tgg.apply(this, arguments);
      if (etherOn() && !window.__zaharBusy) {
        window.__zaharNavSeq++;
        tgColSlideOut(function () {
          if (!etherOn()) return;
          try { currentTab = 'local'; } catch (e) {}
          tabActive('local');
          var cn = document.getElementById('count-note');
          if (cn) cn.style.display = '';
          markEther();
          _tgg();
        });
        return;
      }
      return _tgg.apply(this, arguments);
    };

    var _ter = window.teleEndReverse;
    window.teleEndReverse = function () {
      var r = _ter.apply(this, arguments);
      setTimeout(function () { markEther(); }, 800);
      return r;
    };

    if (window.MutationObserver) {
      try {
        new MutationObserver(function () { markEther(); })
          .observe(document.body, { attributes: true, attributeFilter: ['class'] });
      } catch (e) {}
    }
    return true;
  }

  function boot() {
    if (install()) return;
    var tries = 0;
    var iv = setInterval(function () { if (install() || ++tries > 200) clearInterval(iv); }, 50);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  try { markEther(); } catch (e) {}

  /* ====================== №18: продлить бумагу eng ======================
     При длинных сообщениях eng (s-tape-inner) кончался раньше, чем
     текст уходил за левый край — виден был фон tape (тёмно-золотой)
     вместо бумаги. Padding-right даёт eng бумагу на 100000px вправо.
     Background eng (paper texture) покрывает padding → бумага тянется.
     backgroundRepeat: repeat-x — на случай если было no-repeat. */
  (function zaharPadEng18() {
    var eng = document.getElementById('s-tape-inner');
    if (!eng) { setTimeout(zaharPadEng18, 100); return; }
    try {
      eng.style.paddingRight = '100000px';
      eng.style.backgroundRepeat = 'repeat-x';
      console.log('[zahar_ether №18] eng padding-right=100000px, bg repeat-x — бумага продлена');
    } catch (e) {}
  })();

  /* ====================== shift-стрелка вверх ====================== */
  function zaharShiftUp(on) {
    try {
      var el = document.querySelector('#alphabet-bar .key-shift');
      if (!el) return;
      el.classList.toggle('zahar-shift-up', !!on);
    } catch (e) {}
  }

  /* ====================== №13: подсветка клавиш ====================== */
  function zaharKbFlash(ch) {
    try {
      if (!ch) return;
      var chS = String(ch);
      var chLow = chS.toLowerCase();
      var chUp = chS.toUpperCase();

      var isCyrLetter = /^[а-яёѣіѳѵ]$/.test(chLow);
      var isUpper = isCyrLetter && (chS !== chLow);

      if (isCyrLetter) {
        var norm = chLow.replace(/ё/g, 'е').replace(/ѳ/g, 'ф').replace(/ѵ/g, 'и');
        var normUp = norm.toUpperCase();

        var keyEl = null;
        var skm = (typeof strikeKeyMap !== 'undefined') ? strikeKeyMap : null;

        if (skm) {
          keyEl = skm[chUp] || skm[chS] || skm[chLow] || skm[normUp] || skm[norm] || null;
        }
        if (!keyEl) {
          try { keyEl = document.querySelector('#alphabet-bar .letter[data-letter="' + chUp + '"]'); } catch (e) {}
        }
        if (!keyEl && normUp !== chUp) {
          try { keyEl = document.querySelector('#alphabet-bar .letter[data-letter="' + normUp + '"]'); } catch (e) {}
        }

        if (keyEl && typeof window.telePressKey === 'function') {
          if (isUpper) {
            var shiftEl = document.querySelector('#alphabet-bar .key-shift');
            if (shiftEl) window.telePressKey(shiftEl, true);
            window.telePressKey(keyEl, true, true);
          } else {
            window.telePressKey(keyEl, true);
          }
        }
        return;
      }

      if (chS === ' ') {
        var spEl = document.querySelector('#alphabet-bar .key-space');
        if (spEl && typeof window.telePressKey === 'function') {
          window.telePressKey(spEl, true);
        }
        return;
      }

      var specEl = document.querySelector('#alphabet-bar .key-spec');
      if (!specEl || typeof window.telePressKey !== 'function') return;

      var letterCh = null;
      try {
        if (typeof SYM_TO_LETTER !== 'undefined' && SYM_TO_LETTER) {
          letterCh = SYM_TO_LETTER[chS] || null;
        }
      } catch (e) {}

      if (letterCh) {
        var letterEl = null;
        var skm2 = (typeof strikeKeyMap !== 'undefined') ? strikeKeyMap : null;
        if (skm2) letterEl = skm2[letterCh] || null;
        if (!letterEl) {
          try { letterEl = document.querySelector('#alphabet-bar .letter[data-letter="' + letterCh + '"]'); } catch (e) {}
        }
        window.telePressKey(specEl, true, true);
        if (letterEl) window.telePressKey(letterEl, true);
        return;
      }

      window.telePressKey(specEl, true, true);

      if (!window.__zaharKbDebug13) window.__zaharKbDebug13 = {};
      if (!window.__zaharKbDebug13[chS]) {
        window.__zaharKbDebug13[chS] = true;
        try { console.log('[zahar_ether №13] символ ' + JSON.stringify(chS) + ' — не в SYM_TO_LETTER, только ϕ'); } catch (e) {}
      }
    } catch (e) {}
  }

  /* ====================== печать Захара ====================== */
  window.zaharSend = function () {
    if (window.__zaharBusy || document.body.classList.contains('telegraph-on')) return;
    var box = document.getElementById('search-box');
    if (!box) return;
    var q = (box.value || '').trim();
    if (!q) return;
    markEther();
    window.__zaharBusy = true;
    zaharShiftUp(true);

    var MORSE = '.--. . .-. . -.. .- ---. .-';
    var MIN = 16;
    var m = MORSE.split(''), mi = 0, emitted = 0, mTimer = null, morseOn = true;
    var pending = null;

    function morseStep() {
      if (!morseOn) return;
      var ch = m[mi++];
      window.sTapePush(ch);
      if (ch === '.' || ch === '-') zaharKbFlash(ch);
      emitted++;
      var d = (ch === ' ') ? 280 : 105;
      if (mi >= m.length) { mi = 0; d = 950; }
      if (pending && emitted >= MIN) { stopMorse(); var a = pending; pending = null; printAnswer(a); return; }
      mTimer = setTimeout(morseStep, d);
    }
    function stopMorse() { morseOn = false; if (mTimer) { clearTimeout(mTimer); mTimer = null; } }
    mTimer = setTimeout(morseStep, 350);

    function ready(ans) {
      if (emitted >= MIN) { stopMorse(); printAnswer(flat(ans)); }
      else pending = flat(ans);
    }
    var out;
    try { out = window.ZAHAR_ASK ? window.ZAHAR_ASK(q) : 'Мозгъ не на связи, сударь.'; }
    catch (e) { out = 'Помѣха на линии, сударь.'; }
    if (out && typeof out.then === 'function')
      out.then(ready, function () { ready('Помѣха на линии, сударь.'); });
    else ready(out);

    function printAnswer(ans) {
      var chars = ans.split(''), idx = 0;
      function tick() {
        if (idx >= chars.length) { finish(); return; }
        var ch = chars[idx++];
        window.sTapePush(ch);
        zaharKbFlash(ch);
        var d = 60;
        if (ch === ' ') d = 140;
        else if ('.,!?:;—-'.indexOf(ch) >= 0) d = 220;
        setTimeout(tick, d);
      }
      function finish() {
        var eng = document.getElementById('s-tape-inner');
        var msg = document.getElementById('s-msg');
        var phEl = document.getElementById('s-ph');

        function doFinish() {
          try { if (phEl) phEl.style.display = ''; } catch (e) {}
          try { window.sTapeHideInstant && window.sTapeHideInstant(); } catch (e) {}
          zaharCard(q, ans);
          try { window.sTapeWake && window.sTapeWake(); } catch (e) {}
          var b = document.getElementById('search-box'); if (b) b.value = '';
          var ph = document.getElementById('s-ph'); if (ph) ph.style.visibility = 'hidden';
          window.__zaharAsked = true;
          window.__zaharBusy = false;
          zaharShiftUp(false);
        }

        if (!eng || !msg) { doFinish(); return; }

        /* №18: страховка — если padding был потерян, восстановить */
        try {
          if (eng.style.paddingRight !== '100000px') {
            eng.style.paddingRight = '100000px';
            eng.style.backgroundRepeat = 'repeat-x';
          }
        } catch (e) {}

        var x0 = parseFloat(((eng.style.transform || '').match(/-?\d+\.?\d*/) || [0])[0]);
        var myX = x0;

        if (phEl) {
          var msgL0 = msg.offsetLeft;
          phEl.style.display = 'none';
          var msgL1 = msg.offsetLeft;
          var shift = msgL0 - msgL1;
          myX = x0 + shift;
          eng.style.transform = 'translateX(' + myX.toFixed(2) + 'px)';
        }

        var SPEED = 350;
        var lastT = 0;

        function step(now) {
          var dt = lastT ? Math.min((now - lastT) / 1000, 0.05) : 0.016;
          lastT = now;

          var xEnd = msg.offsetLeft + msg.offsetWidth;

          if (xEnd <= 0 || myX + xEnd <= -20) {
            doFinish();
            return;
          }

          myX -= SPEED * dt;
          eng.style.transform = 'translateX(' + myX.toFixed(2) + 'px)';

          requestAnimationFrame(step);
        }

        requestAnimationFrame(step);
      }
      setTimeout(tick, 320);
    }
  };

  function flat(s) { return String(s || '').replace(/\r?\n+/g, ' ').replace(/ {2,}/g, ' ').trim(); }
  function escPlain(t) { return (t || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

  function zaharDepesha(q, ans) {
    var ch = (typeof teleCharsHTML === 'function') ? teleCharsHTML : null;
    var depot = document.createElement('span');
    depot.className = 'tape-msg';
    depot.innerHTML =
      (ch ? ch(q) : escPlain(q)) +
      '<span data-tgcut="sep">' + (ch ? ch('\u00A0\u00A0\u00A0—\u00A0\u00A0\u00A0') : '—') + '</span>' +
      (ch ? ch(ans) : escPlain(ans));
    return depot;
  }

  function zaharBirth(depot) {
    if (!depot || !depot.querySelector || !depot.querySelector('.tpc')) return;
    var c = (typeof tgCol === 'function') ? tgCol() : document.getElementById('tg-plates');
    if (!c) return;
    var w = tgMake(tgNum++);
    c.insertBefore(w, c.firstChild);
    if (typeof tgFeed === 'function') tgFeed(depot, w);
    var plate = w.querySelector('.tgp');
    plate.classList.add('tgp-s' + tgShadePick(c));
    plate.style.transform = 'translateY(calc(-100% - 14px))';
    plate.style.opacity = '0';
    var h = plate.offsetHeight;
    if (typeof tgAlignClip === 'function') tgAlignClip();
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        w.style.height = h + 'px';
        plate.style.transform = '';
        plate.style.opacity = '';
      });
    });
    setTimeout(function () { w.classList.add('entered'); w.style.height = 'auto'; }, 600);
    var ws = c.querySelectorAll('.tgp-w');
    if (ws.length > 10) {
      for (var i = ws.length - 1; i >= 0; i--) {
        if (!ws[i].classList.contains('tg-open')) { tgRetire(ws[i]); break; }
      }
    }
  }

  function zaharCard(q, ans) {
    var depot = zaharDepesha(q, ans);
    depot.style.position = 'absolute';
    depot.style.visibility = 'hidden';
    document.body.appendChild(depot);
    zaharBirth(depot);
    if (depot.parentNode) depot.parentNode.removeChild(depot);
  }
})();
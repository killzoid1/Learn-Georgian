// ==================== STAGE 1 EXERCISES (quiz, read_traps, build_word, dictation_blind, pair_listen) ====================
const TRAP_SWAPS = {
  'კ': 'ქ', 'ქ': 'კ',
  'ტ': 'თ', 'თ': 'ტ',
  'პ': 'ფ', 'ფ': 'პ',
  'ჩ': 'ჭ', 'ჭ': 'ჩ',
  'ც': 'წ', 'წ': 'ც',
  'გ': 'ღ', 'ღ': 'გ',
  'ყ': 'კ', 'ხ': 'ჰ', 'ჰ': 'ხ', 'ჯ': 'ჩ', 'ძ': 'ზ'
};

function makeReadingTrap(ka) {
  const chars = [...ka];
  const swappable = chars.map((c, i) => (TRAP_SWAPS[c] ? i : -1)).filter(i => i >= 0);
  if (swappable.length) {
    const idx = swappable[Math.floor(Math.random() * swappable.length)];
    const copy = [...chars];
    copy[idx] = TRAP_SWAPS[copy[idx]];
    return transliterateKa(copy.join(''));
  }
  const idx = Math.floor(Math.random() * chars.length);
  const alt = chars[idx] === 'ა' ? 'ო' : chars[idx] === 'ი' ? 'ე' : 'ა';
  const copy = [...chars];
  copy[idx] = alt;
  return transliterateKa(copy.join(''));
}

function getReadingOptions(ka) {
  const correct = transliterateKa(ka);
  const opts = new Set([correct]);
  for (let i = 0; i < 16 && opts.size < 4; i++) {
    const fake = makeReadingTrap(ka);
    if (fake && fake !== correct) opts.add(fake);
  }
  // Fallback traps if word has very few swappable letters
  const chars = [...ka];
  for (let i = 0; i < chars.length && opts.size < 4; i++) {
    const copy = [...chars];
    copy[i] = copy[i] === 'ს' ? 'შ' : copy[i] === 'რ' ? 'ლ' : copy[i] === 'ნ' ? 'მ' : 'უ';
    opts.add(transliterateKa(copy.join('')));
  }
  return shuffle([...opts]).slice(0, 4);
}

// ---------- 1) QUIZ ----------
function renderAlphaQuizTask(container, task, done) {
  const target = LETTER_MAP[task.letter];
  const dir = task.dir || (Math.random() < 0.5 ? 'ka2ru' : 'ru2ka');
  const pool = LETTERS.filter(l => l.ch !== target.ch && (!task.unlocked || task.unlocked.has(l.ch)));
  const opts = [target];
  if (target.pair && LETTER_MAP[target.pair]) opts.push(LETTER_MAP[target.pair]);
  for (const cand of shuffle(pool.length >= 3 ? pool : LETTERS.filter(l => l.ch !== target.ch))) {
    if (opts.length >= 4) break;
    if (!opts.some(o => o.ch === cand.ch)) opts.push(cand);
  }
  const options = shuffle(opts);

  container.innerHTML = `
    <div class="text-center space-y-4">
      <div class="text-[11px] font-bold uppercase tracking-wide text-[#b83227]">Викторина буквы</div>
      <p class="text-sm font-semibold text-[#4f463f]">${dir === 'ka2ru' ? 'Как читается эта буква?' : 'Какая буква даёт этот звук?'}</p>
      <div class="flex flex-col items-center gap-2">
        <button id="sqTargetBtn" type="button" class="min-w-[110px] min-h-[110px] px-6 rounded-3xl border-2 ${dir === 'ka2ru' ? catClass(target.cat) + ' ka text-6xl font-bold' : 'card-surface text-4xl font-extrabold'} inline-flex flex-col items-center justify-center shadow-sm hover:scale-[1.03] transition">
          ${dir === 'ka2ru' ? escapeHtml(target.ch) : `<span>${escapeHtml(target.ru)}</span><span class="text-xs font-mono text-[#6b6158] mt-1">[${escapeHtml(target.ipa)}]</span>`}
        </button>
        <div class="flex items-center gap-2">
          <button id="sqPlay" type="button" class="px-3 py-1 rounded-xl bg-[#fdf0ee] border border-[#f5d0cb] text-[#b83227] text-xs font-semibold">🔊 Послушать</button>
          <button id="sqSlow" type="button" class="px-2.5 py-1 rounded-xl bg-[#fdf0ee] border border-[#f5d0cb] text-[#b83227] text-xs font-semibold">🐢 0.75×</button>
        </div>
      </div>
      <div id="sqOpts" class="grid grid-cols-2 gap-2.5 max-w-md mx-auto pt-2"></div>
    </div>
  `;

  document.getElementById('sqTargetBtn').onclick = () => speakLetter(target.ch);
  document.getElementById('sqPlay').onclick = () => speakLetter(target.ch, 1);
  document.getElementById('sqSlow').onclick = () => speakLetter(target.ch, 0.75);
  speakLetter(target.ch);

  const optsEl = document.getElementById('sqOpts');
  const allowRetryUntilCorrect = !(typeof SessionEngine !== 'undefined' && SessionEngine.active?.isExam);
  let answered = false;
  let hadMistake = false;
  options.forEach(opt => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = dir === 'ka2ru'
      ? 'py-4 px-3 rounded-2xl border-2 border-[#e8e1d9] bg-white hover:border-[#b83227] font-extrabold text-xl transition flex flex-col items-center'
      : 'py-4 px-3 rounded-2xl border-2 border-[#e8e1d9] bg-white hover:border-[#b83227] ka font-bold text-4xl transition flex items-center justify-center';
    btn.innerHTML = dir === 'ka2ru'
      ? `<span>${escapeHtml(opt.ru)}</span><span class="text-[11px] font-medium text-[#8a7e73] mt-0.5">[${escapeHtml(opt.ipa)}]</span>`
      : escapeHtml(opt.ch);
    btn.onclick = () => {
      if (answered || btn.disabled) return;
      const isRight = opt.ch === target.ch;
      if (!isRight && allowRetryUntilCorrect) {
        if (!hadMistake) {
          hadMistake = true;
          recordLetterResult(target.ch, 'quiz', false);
        }
        btn.disabled = true;
        btn.classList.add('shake', '!border-red-400', '!bg-red-50', 'opacity-65');
        playChime('err');
        return;
      }
      answered = true;
      const ok = isRight && !hadMistake;
      if (!hadMistake) recordLetterResult(target.ch, 'quiz', isRight);
      btn.classList.add(isRight ? '!border-emerald-500' : 'shake', isRight ? '!bg-emerald-50' : '!bg-red-50');
      speakLetter(target.ch);
      done(ok, ok
        ? `Верно! <span class="ka font-bold">${escapeHtml(target.ch)}</span> = «${escapeHtml(target.ru)}» (${escapeHtml(target.name)})`
        : (isRight
            ? `Нашёл правильно! <span class="ka font-bold">${escapeHtml(target.ch)}</span> = «${escapeHtml(target.ru)}» — вернёмся в конце урока.`
            : `Это <span class="ka font-bold">${escapeHtml(target.ch)}</span> — «${escapeHtml(target.ru)}». ${escapeHtml(target.tip)}`)
      );
    };
    optsEl.appendChild(btn);
  });
}

// ---------- 2) READ WITH TRAPS ----------
function renderReadTrapsTask(container, task, done) {
  const w = task.word;
  const correct = transliterateKa(w.ka);
  const options = getReadingOptions(w.ka);

  container.innerHTML = `
    <div class="text-center space-y-4">
      <div class="text-[11px] font-bold uppercase tracking-wide text-[#b83227]">Прочитай слово (без подсказки)</div>
      <div class="py-3">
        <div class="ka text-5xl sm:text-6xl font-bold tracking-wide">${escapeHtml(w.ka)}</div>
        <p class="text-xs text-[#6b6158] mt-2">Выбери точное звучание (осторожно с парами კ/ქ, ტ/თ, პ/ფ, ჩ/ჭ, ც/წ!)</p>
      </div>
      <div id="rtOpts" class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-w-lg mx-auto"></div>
    </div>
  `;

  const optsEl = document.getElementById('rtOpts');
  const allowRetryUntilCorrect = !(typeof SessionEngine !== 'undefined' && SessionEngine.active?.isExam);
  let answered = false;
  let hadMistake = false;
  options.forEach(opt => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'py-3.5 px-4 rounded-2xl border-2 border-[#e8e1d9] bg-white hover:border-[#b83227] font-bold text-base transition';
    btn.textContent = opt;
    btn.onclick = () => {
      if (answered || btn.disabled) return;
      const isRight = opt === correct;
      if (!isRight && allowRetryUntilCorrect) {
        if (!hadMistake) {
          hadMistake = true;
          [...new Set([...w.ka])].forEach(ch => recordLetterResult(ch, 'read', false));
          recordWordResult(w.ka, false);
        }
        btn.disabled = true;
        btn.classList.add('shake', '!border-red-400', '!bg-red-50', 'opacity-65');
        playChime('err');
        return;
      }
      answered = true;
      const ok = isRight && !hadMistake;
      if (!hadMistake) {
        [...new Set([...w.ka])].forEach(ch => recordLetterResult(ch, 'read', isRight));
        recordWordResult(w.ka, isRight);
      }
      btn.classList.add(isRight ? '!border-emerald-500' : 'shake', isRight ? '!bg-emerald-50' : '!bg-red-50');
      speakWord(w.ka);
      done(ok, ok
        ? `Точно! <span class="ka font-bold">${escapeHtml(w.ka)}</span> = <b>${escapeHtml(correct)}</b> («${escapeHtml(w.ru)}»)`
        : (isRight
            ? `Верно! <span class="ka font-bold">${escapeHtml(w.ka)}</span> = <b>${escapeHtml(correct)}</b> («${escapeHtml(w.ru)}») — вернёмся в конце урока.`
            : `Правильно: <span class="ka font-bold">${escapeHtml(w.ka)}</span> → <b>${escapeHtml(correct)}</b> («${escapeHtml(w.ru)}»)`)
      );
    };
    optsEl.appendChild(btn);
  });
}

// ---------- 3) BUILD WORD ----------
function renderBuildWordTask(container, task, done) {
  const w = task.word;
  const chars = [...w.ka];
  const hints = task.hints !== false;
  const speakTiles = task.speakTiles !== false;
  const placed = [];

  const extraCandidates = [];
  chars.forEach(c => {
    const inf = LETTER_MAP[c];
    if (inf && inf.pair && !chars.includes(inf.pair)) extraCandidates.push(inf.pair);
  });
  const fallbackPool = LETTERS.map(l => l.ch).filter(c => !chars.includes(c));
  const extras = shuffle([...new Set([...extraCandidates, ...shuffle(fallbackPool).slice(0, 3)])]).slice(0, 2);
  const tiles = shuffle([
    ...chars.map((ch, i) => ({ id: i, ch, used: false })),
    ...extras.map((ch, i) => ({ id: 100 + i, ch, used: false }))
  ]);

  container.innerHTML = `
    <div class="space-y-4">
      <div class="text-center">
        <div class="text-[11px] font-bold uppercase tracking-wide text-[#b83227]">Собери слово</div>
        <h3 class="text-2xl font-extrabold mt-0.5">${escapeHtml(w.ru)}</h3>
        <div class="flex items-center justify-center gap-2 mt-2">
          <button id="bwPlay" type="button" class="px-3 py-1 rounded-xl bg-[#fdf0ee] border border-[#f5d0cb] text-[#b83227] text-xs font-semibold">🔊 Произношение</button>
          <button id="bwSlow" type="button" class="px-2.5 py-1 rounded-xl bg-[#fdf0ee] border border-[#f5d0cb] text-[#b83227] text-xs font-semibold">🐢 0.75×</button>
        </div>
        <p class="text-xs text-[#6b6158] mt-1.5">${hints ? `Звуки: ${escapeHtml(chars.map(c => LETTER_MAP[c]?.ru || c).join(' • '))}` : 'Режим испытания: подсказки скрыты'}</p>
      </div>
      <div id="bwSlots" class="flex flex-wrap gap-2 justify-center min-h-[68px] p-3 rounded-2xl sub-surface border border-dashed cursor-pointer"></div>
      <div class="text-[11px] text-center text-[#6b6158]">${speakTiles ? '1 тап — послушать и вставить • тап по букве в слове или по пустому месту — вернуть' : '1 тап — вставить • тап по букве в слове или по пустому месту — вернуть'}</div>
      <div id="bwPool" class="flex flex-wrap gap-2 justify-center"></div>
    </div>
  `;

  document.getElementById('bwPlay').onclick = () => speakWord(w.ka, 1);
  document.getElementById('bwSlow').onclick = () => speakWord(w.ka, 0.75);
  speakWord(w.ka);

  let mistakes = 0, finished = false;
  const slotsContainer = document.getElementById('bwSlots');
  slotsContainer.onclick = (e) => {
    if (finished || e.target !== slotsContainer || !placed.length) return;
    const removed = placed.pop();
    removed.used = false;
    playChime('tap');
    render();
  };

  const render = () => {
    const slotsEl = document.getElementById('bwSlots');
    const poolEl = document.getElementById('bwPool');
    slotsEl.innerHTML = '';
    chars.forEach((ch, i) => {
      const info = LETTER_MAP[ch];
      const entry = placed[i];
      if (entry) {
        const entryInfo = LETTER_MAP[entry.ch] || info;
        const box = document.createElement('button');
        box.type = 'button';
        box.title = 'Нажми, чтобы вернуть букву';
        box.className = `pop-in w-13 h-15 min-w-[52px] min-h-[60px] px-2 rounded-2xl border-2 flex flex-col items-center justify-center cursor-pointer transition hover:opacity-85 ${catClass(entryInfo.cat)}`;
        box.innerHTML = `<span class="ka text-2xl font-bold leading-none">${escapeHtml(entry.ch)}</span><span class="text-[10px] font-bold mt-0.5">${escapeHtml(hints ? entryInfo.ru : '')}</span>`;
        box.onclick = (ev) => {
          ev.stopPropagation();
          if (finished) return;
          placed.splice(i, 1);
          entry.used = false;
          playChime('tap');
          render();
        };
        slotsEl.appendChild(box);
      } else {
        const box = document.createElement('button');
        box.type = 'button';
        box.title = 'Нажми, чтобы убрать последнюю букву';
        box.className = 'min-w-[52px] min-h-[60px] px-2 rounded-2xl border-2 border-dashed border-[#cfc6bc] bg-white flex items-center justify-center text-[#a3978c] text-xs font-bold cursor-pointer';
        box.textContent = hints ? info.ru : String(i + 1);
        box.onclick = (ev) => {
          ev.stopPropagation();
          if (finished || !placed.length) return;
          const removed = placed.pop();
          removed.used = false;
          playChime('tap');
          render();
        };
        slotsEl.appendChild(box);
      }
    });

    poolEl.innerHTML = '';
    tiles.forEach(item => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.disabled = item.used || finished;
      btn.className = item.used
        ? 'w-14 h-14 rounded-2xl border border-[#ece6df] bg-[#f5f2ee] text-[#c7bdb3] ka text-2xl font-bold cursor-not-allowed'
        : 'w-14 h-14 rounded-2xl border-2 border-[#e0d8cf] bg-white hover:border-[#b83227] shadow-sm ka text-2xl font-bold transition';
      btn.textContent = item.ch;
      btn.onclick = () => {
        if (item.used || finished || placed.length >= chars.length) return;
        item.used = true;
        placed.push(item);
        const target = chars[placed.length - 1];
        if (item.ch !== target) {
          mistakes += 1;
        }
        if (placed.length === chars.length) {
          const answer = placed.map(p => p.ch).join('');
          if (answer === w.ka) {
            finished = true;
            const ok = mistakes === 0;
            [...new Set(chars)].forEach(c => recordLetterResult(c, 'read', ok));
            recordWordResult(w.ka, ok);
            speakWord(w.ka);
            render();
            done(ok, ok
              ? `Отлично! <span class="ka font-bold">${escapeHtml(w.ka)}</span> (${escapeHtml(transliterateKa(w.ka))})`
              : `Собрано: <span class="ka font-bold">${escapeHtml(w.ka)}</span> — попробуем без ошибок в конце!`
            );
            return;
          }
          mistakes += 1;
          playChime('err');
          render();
          slotsEl.classList.add('shake');
          setTimeout(() => slotsEl.classList.remove('shake'), 260);
          return;
        }
        if (speakTiles) speakLetter(item.ch);
        else playChime('tap');
        render();
      };
      poolEl.appendChild(btn);
    });
  };
  render();
}

// ---------- 4) BLIND DICTATION ----------
function renderDictationBlindTask(container, task, done) {
  const w = task.word;
  const chars = [...w.ka];
  const placed = [];
  const extraCandidates = [];
  chars.forEach(c => {
    const inf = LETTER_MAP[c];
    if (inf && inf.pair && !chars.includes(inf.pair)) extraCandidates.push(inf.pair);
  });
  const fallbackPool = LETTERS.map(l => l.ch).filter(c => !chars.includes(c));
  const extras = shuffle([...new Set([...extraCandidates, ...shuffle(fallbackPool).slice(0, 3)])]).slice(0, 2);
  const tiles = shuffle([
    ...chars.map((ch, i) => ({ id: i, ch, used: false })),
    ...extras.map((ch, i) => ({ id: 100 + i, ch, used: false }))
  ]);

  container.innerHTML = `
    <div class="space-y-4 text-center">
      <div class="text-[11px] font-bold uppercase tracking-wide text-violet-600">🎧 Слепой диктант</div>
      <p class="text-sm text-[#4f463f]">Слово скрыто. Послушай и собери его из букв!</p>
      <div class="flex items-center justify-center gap-3 py-1">
        <button id="dbPlay" type="button" class="px-5 py-3 rounded-2xl bg-[#b83227] hover:bg-[#9c281f] text-white font-bold text-sm shadow-sm transition">🔊 Послушать 1.0×</button>
        <button id="dbSlow" type="button" class="px-4 py-3 rounded-2xl bg-[#fdf0ee] border border-[#f5d0cb] text-[#b83227] font-bold text-sm transition">🐢 0.75×</button>
      </div>
      <div id="dbSlots" class="flex flex-wrap gap-2 justify-center min-h-[64px] p-3 rounded-2xl sub-surface border border-dashed"></div>
      <div id="dbPool" class="flex flex-wrap gap-2 justify-center"></div>
      <div class="flex items-center justify-center gap-2">
        <button id="dbClear" type="button" class="px-3 py-1.5 rounded-xl bg-[#f5f1ec] text-xs font-semibold">Сбросить</button>
        <button id="dbCheck" type="button" class="px-5 py-2 rounded-xl bg-[#1f1b18] text-white text-xs font-bold">Проверить</button>
      </div>
    </div>
  `;

  document.getElementById('dbPlay').onclick = () => speakWord(w.ka, 1);
  document.getElementById('dbSlow').onclick = () => speakWord(w.ka, 0.75);
  speakWord(w.ka, 1);

  let finished = false;
  const render = () => {
    const slotsEl = document.getElementById('dbSlots');
    const poolEl = document.getElementById('dbPool');
    slotsEl.innerHTML = '';
    for (let i = 0; i < chars.length; i++) {
      const entry = placed[i];
      if (entry) {
        const box = document.createElement('button');
        box.type = 'button';
        box.title = 'Нажми, чтобы убрать букву';
        box.className = 'w-12 h-14 rounded-2xl border-2 border-[#b83227] bg-white hover:bg-[#fdf0ee] flex items-center justify-center ka text-2xl font-bold pop-in cursor-pointer transition';
        box.textContent = entry.ch;
        box.onclick = () => {
          if (finished) return;
          placed.splice(i, 1);
          entry.used = false;
          playChime('tap');
          render();
        };
        slotsEl.appendChild(box);
      } else {
        const box = document.createElement('div');
        box.className = 'w-12 h-14 rounded-2xl border-2 border-dashed border-[#cfc6bc] bg-white flex items-center justify-center text-[#a3978c] text-xs font-bold';
        box.textContent = String(i + 1);
        slotsEl.appendChild(box);
      }
    }
    poolEl.innerHTML = '';
    tiles.forEach(item => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.disabled = item.used || finished;
      btn.className = item.used
        ? 'w-14 h-14 rounded-2xl border border-[#ece6df] bg-[#f5f2ee] text-[#c7bdb3] ka text-2xl font-bold cursor-not-allowed'
        : 'w-14 h-14 rounded-2xl border-2 border-[#e0d8cf] bg-white hover:border-[#b83227] shadow-sm ka text-2xl font-bold transition';
      btn.textContent = item.ch;
      btn.onclick = () => {
        if (item.used || finished || placed.length >= chars.length) return;
        item.used = true;
        placed.push(item);
        playChime('tap');
        render();
      };
      poolEl.appendChild(btn);
    });
  };
  document.getElementById('dbClear').onclick = () => {
    if (finished) return;
    placed.length = 0;
    tiles.forEach(t => { t.used = false; });
    render();
  };
  document.getElementById('dbCheck').onclick = () => {
    if (finished) return;
    finished = true;
    const answer = placed.map(p => p.ch).join('');
    const ok = answer === w.ka;
    [...new Set(chars)].forEach(c => recordLetterResult(c, 'dictation', ok));
    recordWordResult(w.ka, ok);
    done(ok, ok
      ? `Идеально на слух! <span class="ka font-bold">${escapeHtml(w.ka)}</span> (${escapeHtml(transliterateKa(w.ka))}) — «${escapeHtml(w.ru)}»`
      : `Правильно: <span class="ka font-bold">${escapeHtml(w.ka)}</span> (${escapeHtml(transliterateKa(w.ka))}) — «${escapeHtml(w.ru)}»`
    );
  };
  render();
}

// ---------- 5) PAIR LISTEN BATTLE ----------
function renderPairListenTask(container, task, done) {
  const pair = task.pair || PAIRS_INFO[Math.floor(Math.random() * PAIRS_INFO.length)];
  const targetCh = Math.random() < 0.5 ? pair.a : pair.b;
  const info = LETTER_MAP[targetCh];
  const other = LETTER_MAP[targetCh === pair.a ? pair.b : pair.a];

  container.innerHTML = `
    <div class="text-center space-y-4">
      <div class="text-[11px] font-bold uppercase tracking-wide text-[#c2410c]">⚔️ Битва минимальных пар</div>
      <p class="text-sm text-[#4f463f]">Какая буква прозвучала? Слушай разницу: резкая без воздуха или с выдохом.</p>
      <div class="flex items-center justify-center gap-3">
        <button id="plPlay" type="button" class="px-5 py-3 rounded-2xl bg-[#c2410c] hover:bg-[#9a3412] text-white font-bold text-sm shadow-sm transition">🔊 Послушать звук</button>
        <button id="plSlow" type="button" class="px-4 py-3 rounded-2xl bg-[#fff4ed] border border-[#fed7aa] text-[#c2410c] font-bold text-sm transition">🐢 0.75×</button>
      </div>
      <div id="plOpts" class="grid grid-cols-2 gap-4 max-w-sm mx-auto pt-2"></div>
    </div>
  `;

  document.getElementById('plPlay').onclick = () => speakLetter(targetCh, 1);
  document.getElementById('plSlow').onclick = () => speakLetter(targetCh, 0.75);
  speakLetter(targetCh, 1);

  const optsEl = document.getElementById('plOpts');
  const allowRetryUntilCorrect = !(typeof SessionEngine !== 'undefined' && SessionEngine.active?.isExam);
  let answered = false;
  let hadMistake = false;
  shuffle([info, other]).forEach(opt => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'py-6 rounded-3xl border-2 border-[#e8e1d9] bg-white hover:border-[#c2410c] flex flex-col items-center gap-1 transition shadow-sm';
    btn.innerHTML = `
      <span class="ka text-5xl font-bold text-[#c2410c]">${escapeHtml(opt.ch)}</span>
      <span class="text-sm font-bold">${escapeHtml(opt.ru)}</span>
      <span class="text-[11px] text-[#6b6158]">${escapeHtml(opt.pairRole || '')}</span>
    `;
    btn.onclick = () => {
      if (answered || btn.disabled) return;
      const isRight = opt.ch === targetCh;
      if (!isRight && allowRetryUntilCorrect) {
        if (!hadMistake) {
          hadMistake = true;
          recordLetterResult(targetCh, 'dictation', false);
        }
        btn.disabled = true;
        btn.classList.add('shake', '!border-red-400', '!bg-red-50', 'opacity-65');
        playChime('err');
        return;
      }
      answered = true;
      const ok = isRight && !hadMistake;
      if (!hadMistake) recordLetterResult(targetCh, 'dictation', isRight);
      btn.classList.add(isRight ? '!border-emerald-500' : 'shake', isRight ? '!bg-emerald-50' : '!bg-red-50');
      done(ok, ok
        ? `Точно! <span class="ka font-bold">${escapeHtml(info.ch)}</span> — ${escapeHtml(info.ru)} (${escapeHtml(info.pairRole)})`
        : (isRight
            ? `Верно! <span class="ka font-bold">${escapeHtml(info.ch)}</span> — ${escapeHtml(info.ru)} (${escapeHtml(info.pairRole)}) — вернёмся в конце урока.`
            : `Это была <span class="ka font-bold">${escapeHtml(info.ch)}</span> — ${escapeHtml(info.ru)} (${escapeHtml(info.pairRole)}). ${escapeHtml(pair.desc)}`)
      );
    };
    optsEl.appendChild(btn);
  });
}

// ==================== TASK BUILDERS FOR CHAPTERS, REVIEW & EXAM ====================
function getUnlockedSetUpToChapter(chapterNum) {
  const s = new Set();
  const chapters = window.GEORGIAN_ALPHA_PATH?.chapters || [];
  chapters.forEach(c => {
    if (c.num <= chapterNum) {
      (c.newLetters || []).forEach(ch => s.add(ch));
    }
  });
  return s;
}

function buildChapterNodeTasks(chapter, node) {
  const unlocked = getUnlockedSetUpToChapter(chapter.num);
  const words = shuffle(getWordsForUnlocked(unlocked, DICT_LIST, {
    minLen: node.len[0],
    maxLen: node.len[1],
    onlySingle: true,
    requireMp3: true
  }));
  const fallbackWords = shuffle(WORDS.filter(w => !w.ka.includes(' ')));
  const wordPool = words.length >= 4 ? words : fallbackWords;
  const focusLetters = chapter.newLetters && chapter.newLetters.length ? chapter.newLetters : [...unlocked];
  const pairsInScope = PAIRS_INFO.filter(p => unlocked.has(p.a) && unlocked.has(p.b));

  const tasks = [];
  for (let i = 0; i < node.size; i++) {
    const type = node.types[i % node.types.length];
    const w = wordPool[i % wordPool.length];
    const ch = focusLetters[i % focusLetters.length];
    if (type === 'quiz') {
      tasks.push({ kind: 'quiz', letter: ch, unlocked, dir: i % 2 === 0 ? 'ka2ru' : 'ru2ka' });
    } else if (type === 'read_traps') {
      tasks.push({ kind: 'read_traps', word: w });
    } else if (type === 'build_word') {
      tasks.push({ kind: 'build_word', word: w, hints: node.hints, speakTiles: node.speakTiles });
    } else if (type === 'dictation_blind') {
      tasks.push({ kind: 'dictation_blind', word: w });
    } else if (type === 'pair_listen') {
      const p = pairsInScope.length ? pairsInScope[i % pairsInScope.length] : PAIRS_INFO[i % PAIRS_INFO.length];
      tasks.push({ kind: 'pair_listen', pair: p });
    }
  }
  return shuffle(tasks);
}

function buildSmartReviewTasks(chapterNum = 6) {
  const unlocked = getUnlockedSetUpToChapter(chapterNum);
  const dueLetters = getDueLetters(5).filter(ch => unlocked.has(ch));
  const lettersPool = dueLetters.length ? dueLetters : shuffle([...unlocked]).slice(0, 5);
  const words = shuffle(getWordsForUnlocked(unlocked, DICT_LIST, { minLen: 2, maxLen: 7, onlySingle: true, requireMp3: true }));
  const tasks = [];
  lettersPool.forEach((ch, i) => {
    tasks.push({ kind: 'quiz', letter: ch, unlocked, dir: i % 2 === 0 ? 'ka2ru' : 'ru2ka' });
  });
  words.slice(0, 3).forEach((w, i) => {
    tasks.push(i % 2 === 0 ? { kind: 'read_traps', word: w } : { kind: 'dictation_blind', word: w });
  });
  if (unlocked.has('კ') && unlocked.has('ქ')) {
    tasks.push({ kind: 'pair_listen', pair: PAIRS_INFO[0] });
  }
  return shuffle(tasks).slice(0, 8);
}

function buildAlphaExamTasks() {
  const allWords = shuffle(DICT_LIST.filter(w => !w.ka.includes(' ') && w.id && w.ka.length >= 3 && w.ka.length <= 8));
  const tasks = [];
  for (let i = 0; i < 5; i++) tasks.push({ kind: 'dictation_blind', word: allWords[i] });
  for (let i = 5; i < 10; i++) tasks.push({ kind: 'read_traps', word: allWords[i] });
  for (let i = 0; i < 5; i++) tasks.push({ kind: 'pair_listen', pair: PAIRS_INFO[i % PAIRS_INFO.length] });
  return shuffle(tasks);
}

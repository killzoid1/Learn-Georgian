// ==================== APP CONTROLLER: NAV, POPOVER & CLASSIC TRAINERS 1-5 ====================
function updateStatsUI() {
  const mastered = getMasteredLettersCount();
  const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  setTxt('hdrScore', state.score);
  setTxt('hdrStreak', state.streak);
  setTxt('hdrMastery', `${mastered}/33`);
  setTxt('mobScore', state.score);
  setTxt('mobStreak', state.streak);
  setTxt('mobMastery', `${mastered}/33`);
  setTxt('navDictLabel', `Словарь (${DICT_LIST.length})`);
  const sub = document.getElementById('hdrSubtitle');
  if (sub) sub.textContent = `Путь • FSRS • ${DECODE_ALL_WORDS.length} слов • Kore MP3`;
}

function applyTheme(isDark, save = false) {
  document.documentElement.classList.toggle('dark', isDark);
  const icon = document.getElementById('themeIcon');
  const btn = document.getElementById('themeToggleBtn');
  const meta = document.getElementById('themeColorMeta');
  if (icon) icon.textContent = isDark ? '☀️' : '🌙';
  if (btn) btn.title = isDark ? 'Светлая тема' : 'Тёмная тема';
  if (meta) meta.setAttribute('content', isDark ? '#12100e' : '#faf8f5');
  if (save) {
    try { localStorage.setItem('ka_games_theme', isDark ? 'dark' : 'light'); } catch (e) {}
  }
}

function switchMode(mode) {
  state.activeMode = mode;
  document.querySelectorAll('.mode-btn').forEach(b => {
    b.className = b.dataset.mode === mode
      ? 'mode-btn mode-pill-active px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition whitespace-nowrap'
      : 'mode-btn mode-pill-idle px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition whitespace-nowrap';
  });
  document.getElementById('mode-path').classList.toggle('hidden', mode !== 'path');
  document.getElementById('mode-trainers').classList.toggle('hidden', mode !== 'trainers');
  document.getElementById('mode-dictionary').classList.toggle('hidden', mode !== 'dictionary');

  if (mode === 'path') renderPathUI();
  if (mode === 'trainers') switchTab(state.activeTab || 'decode');
  if (mode === 'dictionary') renderDictionary();
}

function switchTab(tab) {
  state.activeTab = tab;
  document.querySelectorAll('.tab-btn').forEach(b => {
    b.className = b.dataset.tab === tab
      ? 'tab-btn tab-active whitespace-nowrap px-3.5 py-2 rounded-xl text-xs font-semibold transition shrink-0'
      : 'tab-btn tab-idle whitespace-nowrap px-3.5 py-2 rounded-xl text-xs font-semibold transition shrink-0';
  });
  document.querySelectorAll('.tab-panel').forEach(p => {
    p.classList.toggle('hidden', p.id !== `panel-${tab}`);
  });
  if (tab === 'decode') renderDecode();
  if (tab === 'builder' && state.bldPool.length === 0) pickBuilderWord(0, true);
  if (tab === 'quiz' && !state.quizCurrent) nextQuizQuestion();
  if (tab === 'alphabet') renderAlphabet();
  if (tab === 'arena') { initArenaControls(); }
}

// ==================== FLOATING TRANSLATION & AUDIO POPOVER ====================
const popEl = document.getElementById('wordPopover');

function showWordPopover(kaText, anchorRect = null, autoSpeak = false) {
  const clean = String(kaText || '').trim().replace(/[.,!?;:()«»"']/g, '');
  if (!clean || ![...clean].some(c => LETTER_MAP[c])) return;

  state.popoverKa = clean;
  const entry = WORD_DICT[clean];
  document.getElementById('popKa').textContent = clean;
  document.getElementById('popRu').textContent = entry
    ? `— ${entry.ru}`
    : (clean.length === 1 && LETTER_MAP[clean] ? `— буква «${LETTER_MAP[clean].ru}»` : '— разбор по буквам');
  document.getElementById('popTranslit').textContent = (entry && entry.translit)
    ? `Читается: ${entry.translit}`
    : `Звуки: ${transliterateKa(clean)}`;
  const hasWordMp3 = hasWordAudio(entry);
  const isSingleLetter = clean.length === 1 && !!LETTER_MAP[clean];
  document.getElementById('popSpeakBtn').innerHTML = (hasWordMp3 || isSingleLetter)
    ? '<span>🔊</span> Произнести'
    : '<span>🔊</span> По буквам';

  popEl.classList.remove('hidden');

  const pad = 12;
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const pw = Math.min(340, vw - pad * 2);
  let left = (vw - pw) / 2;
  let top = vh - 148;
  if (anchorRect && (anchorRect.width > 0 || anchorRect.height > 0)) {
    left = Math.max(pad, Math.min(vw - pw - pad, anchorRect.left + anchorRect.width / 2 - pw / 2));
    top = anchorRect.top - 122;
    if (top < pad) top = anchorRect.bottom + 10;
    if (top + 116 > vh - pad) top = Math.max(pad, vh - 140);
  }
  popEl.style.left = `${left}px`;
  popEl.style.top = `${top}px`;

  if (autoSpeak) {
    if (isSingleLetter) speakLetter(clean);
    else speakWord(clean);
  }
}

function hideWordPopover() {
  if (popEl) popEl.classList.add('hidden');
}

function handleTextSelectionPopover(e) {
  if (e && popEl.contains(e.target)) return;
  const sel = window.getSelection();
  const text = (sel ? sel.toString() : '').trim();
  if (text && [...text].some(c => LETTER_MAP[c]) && text.length <= 40) {
    const range = sel.rangeCount ? sel.getRangeAt(0) : null;
    const rect = range ? range.getBoundingClientRect() : null;
    showWordPopover(text, rect, false);
  }
}

// ==================== TAB 1: DECODE ====================
let decodeCatsBuilt = false;

function buildDecodeCats() {
  if (decodeCatsBuilt) return;
  decodeCatsBuilt = true;
  const sel = document.getElementById('decodeCatSelect');
  if (!sel) return;
  const dictCounts = {};
  DICT_LIST.forEach(w => { dictCounts[w.cat] = (dictCounts[w.cat] || 0) + 1; });
  const cats = [
    { key: 'starter', label: `База (${WORDS.length})` },
    { key: 'all', label: `Все слова (${DECODE_ALL_WORDS.length})` },
    ...Object.keys(dictCounts).map(k => ({ key: `dict:${k}`, label: `${k} (${dictCounts[k]})` }))
  ];
  sel.innerHTML = '';
  cats.forEach(c => {
    const opt = document.createElement('option');
    opt.value = c.key;
    opt.textContent = c.label;
    if (c.key === state.decodeCat) opt.selected = true;
    sel.appendChild(opt);
  });
  sel.addEventListener('change', () => {
    playChime('tap');
    state.decodeCat = sel.value;
    const list = getFilteredDecodeWords();
    if (list.length && !list.some(w => w.id === state.decodeWordId)) {
      state.decodeWordId = list[0].id;
      state.customKa = null;
      state.revealedCols.clear();
      state.selectedLetterCh = null;
    }
    renderDecode();
  });
}

function getFilteredDecodeWords() {
  const q = (state.decodeSearch || '').trim().toLowerCase();
  let base;
  if (state.decodeCat === 'all' || (q && state.decodeCat === 'starter')) {
    base = DECODE_ALL_WORDS;
  } else if (state.decodeCat === 'starter') {
    base = DECODE_ALL_WORDS.filter(w => w.isStarter);
  } else if (state.decodeCat.startsWith('dict:')) {
    const targetCat = state.decodeCat.slice(5);
    base = DECODE_ALL_WORDS.filter(w => {
      if (w.dictCat === targetCat) return true;
      const m = DICT_MAP.get(w.ka);
      return m && m.cat === targetCat;
    });
  } else {
    base = DECODE_ALL_WORDS.filter(w => w.cat === state.decodeCat);
  }
  if (!q) return base;
  return base.filter(w => {
    const tr = (w.translit || transliterateKa(w.ka)).toLowerCase();
    return w.ru.toLowerCase().includes(q) || w.ka.toLowerCase().includes(q) || tr.includes(q);
  });
}

function getDecodeWord() {
  return DECODE_ALL_WORDS.find(w => w.id === state.decodeWordId) || DECODE_ALL_WORDS[0];
}

function renderWordChips() {
  buildDecodeCats();
  const box = document.getElementById('wordChips');
  const list = getFilteredDecodeWords();
  document.getElementById('decodeFoundCount').textContent = list.length;
  const hintEl = document.getElementById('decodeFilterHint');
  const q = (state.decodeSearch || '').trim();
  if (hintEl) {
    if (q && state.decodeCat === 'starter') hintEl.textContent = `Поиск «${q}» по всему словарю`;
    else if (q) hintEl.textContent = `Поиск «${q}»`;
    else if (state.decodeCat === 'starter') hintEl.textContent = 'Категория: Базовый старт';
    else if (state.decodeCat === 'all') hintEl.textContent = 'Категория: Все слова';
    else hintEl.textContent = `Категория: ${state.decodeCat.replace(/^dict:/, '')}`;
  }
  box.innerHTML = '';
  if (!list.length) {
    box.innerHTML = '<div class="text-xs text-[#8a7e73] py-2">Ничего не найдено — попробуй другое слово или категорию «Все».</div>';
    return;
  }
  list.forEach(w => {
    const active = !state.customKa && w.id === state.decodeWordId;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = active
      ? 'px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#b83227] text-white shadow-sm transition'
      : 'px-3 py-1.5 rounded-xl text-xs font-medium bg-[#faf8f5] hover:bg-[#f0eae2] border border-[#e8e1d9] text-[#3a332e] transition';
    btn.textContent = w.ru;
    btn.onclick = () => {
      state.decodeWordId = w.id;
      state.customKa = null;
      state.revealedCols.clear();
      state.selectedLetterCh = null;
      state.seenWords.add(w.id);
      updateStatsUI();
      persist();
      document.getElementById('customDecodeErr').classList.add('hidden');
      renderDecode();
      speakWord(w.ka);
    };
    box.appendChild(btn);
  });
}

function renderStackedWords(kaText) {
  const container = document.getElementById('stackedContainer');
  container.innerHTML = '';
  const wordsArr = String(kaText || '').trim().split(/\s+/).filter(Boolean);
  let globalIdx = 0;

  wordsArr.forEach((wordStr, wIdx) => {
    const wrap = document.createElement('div');
    if (wordsArr.length > 1) {
      const safeWord = escapeHtml(wordStr);
      const lbl = document.createElement('div');
      lbl.className = 'text-[11px] font-semibold uppercase tracking-wide text-[#8a7e73] mb-1.5 flex items-center gap-2';
      lbl.innerHTML = `Слово ${wIdx + 1}: <button type="button" class="ka-word-chip" data-ka-word="${safeWord}"><span class="ka">${safeWord}</span><span>🔊</span></button>`;
      wrap.appendChild(lbl);
    }
    const grid = document.createElement('div');
    grid.className = 'flex flex-wrap gap-1.5 sm:gap-2 items-stretch';
    const axis = document.createElement('div');
    axis.className = 'hidden sm:flex flex-col justify-between text-[10px] font-semibold text-[#8a7e73] uppercase tracking-wide py-2 pr-1 text-right shrink-0 w-[68px]';
    axis.innerHTML = '<div class="h-12 flex items-center justify-end">Груз.</div><div class="h-8 flex items-center justify-end">Звук</div><div class="h-5 flex items-center justify-end">IPA</div>';
    grid.appendChild(axis);

    for (const ch of [...wordStr]) {
      const info = LETTER_MAP[ch];
      const idx = globalIdx++;
      const hiddenSound = state.blindMode && !state.revealedCols.has(idx);
      const col = document.createElement('button');
      col.type = 'button';
      col.dataset.colIdx = String(idx);
      col.dataset.colCh = ch;
      const isSelected = state.selectedLetterCh === ch && !hiddenSound;
      col.className = `letter-col ${info ? catClass(info.cat) : 'bg-[#f5f1ec] text-[#4f463f] border-[#e8e1d9]'} ${isSelected ? 'selected' : ''} border rounded-2xl px-2 py-2 flex flex-col items-center justify-between min-w-[48px] sm:min-w-[68px] cursor-pointer focus:outline-none relative`;
      col.innerHTML = `
        <span class="ka text-3xl sm:text-4xl font-bold leading-none h-12 flex items-center justify-center">${escapeHtml(ch)}</span>
        <span class="w-full h-px bg-current opacity-15 my-1"></span>
        <span class="col-sound text-sm sm:text-base font-extrabold leading-tight h-8 flex items-center justify-center">${hiddenSound ? '?' : escapeHtml(info ? info.ru : ch)}</span>
        <span class="col-ipa text-[10px] font-medium opacity-75 h-5 flex items-center justify-center">${hiddenSound ? 'нажми' : (info ? `[${escapeHtml(info.ipa)}]` : '')}</span>
      `;
      col.onclick = () => {
        if (info) speakLetter(ch);
        if (state.blindMode && !state.revealedCols.has(idx)) {
          state.revealedCols.add(idx);
          addPoints(2);
          col.querySelector('.col-sound').textContent = info ? info.ru : ch;
          col.querySelector('.col-ipa').textContent = info ? `[${info.ipa}]` : '';
        }
        if (info) {
          state.selectedLetterCh = ch;
          renderInspector(info);
        }
        container.querySelectorAll('.letter-col').forEach(node => {
          const nIdx = Number(node.dataset.colIdx);
          const nHidden = state.blindMode && !state.revealedCols.has(nIdx);
          node.classList.toggle('selected', node.dataset.colCh === state.selectedLetterCh && !nHidden);
        });
      };
      grid.appendChild(col);
    }
    wrap.appendChild(grid);
    container.appendChild(wrap);
  });
}

function renderInspector(info) {
  const el = document.getElementById('letterInspector');
  el.classList.remove('hidden');
  const pairHtml = info.pair ? (() => {
    const p = LETTER_MAP[info.pair];
    return `
      <button type="button" data-speak-letter="${escapeHtml(p.ch)}" class="mt-2 sm:mt-0 sm:ml-auto bg-white border border-[#fed7aa] hover:border-[#c2410c] rounded-xl px-3 py-2 flex items-center gap-2.5 shrink-0 transition">
        <span class="text-[11px] font-semibold text-[#c2410c]">Не путай с:</span>
        <span class="ka text-2xl font-bold text-[#c2410c]">${escapeHtml(p.ch)}</span>
        <span class="text-xs font-bold text-[#4f463f]">${escapeHtml(p.ru)} <span class="font-normal text-[#6b6158]">(${escapeHtml(p.pairRole)})</span> 🔊</span>
      </button>
    `;
  })() : '';
  el.innerHTML = `
    <div class="flex flex-col sm:flex-row sm:items-center gap-3">
      <div class="flex items-center gap-3">
        <button type="button" data-speak-letter="${escapeHtml(info.ch)}" class="w-12 h-12 rounded-2xl border ${catClass(info.cat)} flex items-center justify-center ka text-3xl font-bold shrink-0 hover:scale-105 transition">${escapeHtml(info.ch)}</button>
        <div>
          <div class="flex items-center gap-2 flex-wrap">
            <span class="text-base font-extrabold">Звук «${escapeHtml(info.ru)}»</span>
            <span class="text-xs font-mono text-[#6b6158]">[${escapeHtml(info.ipa)}]</span>
            <span class="text-xs text-[#6b6158]">«${escapeHtml(info.name)}»</span>
            <button type="button" data-speak-letter="${escapeHtml(info.ch)}" class="text-[11px] font-semibold text-[#b83227] hover:underline">🔊 Послушать</button>
          </div>
          <p class="text-xs sm:text-sm text-[#4f463f] mt-0.5">${escapeHtml(info.tip)}</p>
          <p class="text-xs text-[#6b6158] mt-1 flex items-center gap-1.5 flex-wrap">Пример: <button type="button" class="ka-word-chip" data-ka-word="${escapeHtml(info.exKa)}"><span class="ka">${escapeHtml(info.exKa)}</span><span>— ${escapeHtml(info.exRu)}</span><span>🔊</span></button></p>
        </div>
      </div>
      ${pairHtml}
    </div>
  `;
}

function renderDecode() {
  renderWordChips();
  const w = getDecodeWord();
  if (state.customKa) {
    document.getElementById('decodeRuTitle').textContent = 'Своё слово';
    document.getElementById('decodeBadge').textContent = 'Разбор';
    document.getElementById('decodeTranslit').textContent = transliterateKa(state.customKa);
    document.getElementById('decodeNote').textContent = '';
    const m = document.getElementById('decodeNoteMobile');
    m.textContent = ''; m.classList.add('hidden');
    renderStackedWords(state.customKa);
  } else {
    document.getElementById('decodeRuTitle').textContent = w.ru;
    document.getElementById('decodeBadge').textContent = w.catLabel || w.cat || 'Словарь';
    document.getElementById('decodeTranslit').textContent = w.translit || transliterateKa(w.ka);
    document.getElementById('decodeNote').textContent = w.note ? ` — ${w.note}` : '';
    const m = document.getElementById('decodeNoteMobile');
    m.textContent = w.note || ''; m.classList.toggle('hidden', !w.note);
    renderStackedWords(w.ka);
  }
  if (state.selectedLetterCh && LETTER_MAP[state.selectedLetterCh]) renderInspector(LETTER_MAP[state.selectedLetterCh]);
  else document.getElementById('letterInspector').classList.add('hidden');
  document.getElementById('revealAllBtn').classList.toggle('hidden', !state.blindMode);
}

// ==================== TAB 2: WORD BUILDER ====================
function getBuilderPool() {
  const mode = (document.getElementById('bldPoolSelect')?.value) || 'short_dict';
  const dictSingle = DICT_LIST.filter(w => !w.ka.includes(' ') && [...w.ka].every(c => LETTER_MAP[c]));
  if (mode === 'starter') return BUILDER_WORDS;
  if (mode === 'mp3') return dictSingle.filter(w => !!w.id);
  if (mode === 'all_dict') return dictSingle;
  return dictSingle.filter(w => [...w.ka].length >= 2 && [...w.ka].length <= 7);
}

function setupBuilderFromWord(w, autoSpeak = false) {
  const chars = [...w.ka];
  state.bldOrder = chars;
  state.bldPlaced = [];
  state.bldPlacedIds = [];
  state.bldCompleted = false;
  state.bldPool = shuffle(chars.map((ch, i) => ({ id: i, ch, used: false })));
  const extraCandidates = [];
  chars.forEach(c => {
    const inf = LETTER_MAP[c];
    if (inf && inf.pair && !chars.includes(inf.pair)) extraCandidates.push(inf.pair);
  });
  const fallback = LETTERS.map(l => l.ch).filter(c => !chars.includes(c));
  const extras = shuffle([...new Set([...extraCandidates, ...shuffle(fallback).slice(0, 3)])]).slice(0, 2);
  extras.forEach((ch, i) => state.bldPool.push({ id: 100 + i, ch, used: false }));
  state.bldPool = shuffle(state.bldPool);
  document.getElementById('bldFeedback').classList.add('hidden');
  renderBuilder();
  if (autoSpeak && w?.ka) speakWord(w.ka, 1);
}

function loadCustomBuilderWord(ka, ru) {
  const cleanKa = String(ka || '').replace(/\s+/g, '');
  if (!cleanKa) return;
  const entry = WORD_DICT[ka] || WORD_DICT[cleanKa];
  state.customBuilderWord = {
    id: entry?.id || `dict_${cleanKa}`,
    ka: cleanKa,
    ru: ru || entry?.ru || ka,
    cat: entry?.catLabel || 'Словарь',
    hasMp3: hasWordAudio(entry),
    translit: entry?.translit || transliterateKa(cleanKa)
  };
  switchMode('trainers');
  switchTab('builder');
  setupBuilderFromWord(state.customBuilderWord, true);
}

function pickBuilderWord(idx = state.bldIndex, randomPick = false, autoSpeak = true) {
  const pool = getBuilderPool();
  if (!pool.length) return;
  state.customBuilderWord = null;
  if (randomPick && pool.length > 1) {
    let nextIdx = idx;
    for (let t = 0; t < 10 && nextIdx === state.bldIndex; t++) nextIdx = Math.floor(Math.random() * pool.length);
    state.bldIndex = nextIdx;
  } else {
    state.bldIndex = ((idx % pool.length) + pool.length) % pool.length;
  }
  const w = pool[state.bldIndex];
  state.currentBuilderWord = {
    id: w.id || `dict_${w.ka}`,
    ka: w.ka,
    ru: w.ru,
    cat: w.cat || w.catLabel || 'Словарь',
    hasMp3: hasWordAudio(WORD_DICT[w.ka]),
    translit: w.translit || transliterateKa(w.ka)
  };
  setupBuilderFromWord(state.currentBuilderWord, autoSpeak);
}

function getActiveBuilderWord() {
  return state.customBuilderWord || state.currentBuilderWord || getBuilderPool()[0] || BUILDER_WORDS[0];
}

function renderBuilder() {
  const poolList = getBuilderPool();
  const w = getActiveBuilderWord();
  const showHints = document.getElementById('bldSoundHints').checked;
  document.getElementById('bldRuWord').textContent = w.ru;
  document.getElementById('bldCatBadge').textContent = w.cat || 'Словарь';
  document.getElementById('bldSpeakBtn').textContent = hasWordAudio(WORD_DICT[w.ka]) ? '🔊 Произношение' : '🔊 По буквам';
  const cue = state.bldOrder.map(c => LETTER_MAP[c]?.ru || c).join(' • ');
  document.getElementById('bldCue').textContent = showHints ? `Звуки: ${cue}` : 'Режим без подсказки звуков';
  document.getElementById('bldProgress').textContent = `${state.bldPlaced.length}/${state.bldOrder.length}`;

  const poolDone = poolList.filter(item => state.bldSolved.has(canonicalWordKey(item))).length;
  document.getElementById('bldDoneCount').textContent = poolDone;
  document.getElementById('bldTotalCount').textContent = poolList.length;
  const doneHint = document.getElementById('bldDoneTotalHint');
  if (doneHint) {
    const showTotal = state.bldSolved.size > poolDone;
    doneHint.textContent = showTotal ? `(всего: ${state.bldSolved.size})` : '';
    doneHint.classList.toggle('hidden', !showTotal);
  }

  const slots = document.getElementById('bldSlots');
  slots.innerHTML = '';
  state.bldOrder.forEach((ch, i) => {
    const placed = state.bldPlaced[i];
    const placedInfo = placed ? LETTER_MAP[placed] : null;
    const info = LETTER_MAP[ch];
    const box = document.createElement('button');
    box.type = 'button';
    if (placed && placedInfo) {
      box.className = `pop-in w-14 h-16 sm:w-16 sm:h-[72px] rounded-2xl border-2 flex flex-col items-center justify-center ${catClass(placedInfo.cat)} cursor-pointer`;
      box.title = state.bldCompleted ? `${placed}` : 'Нажми, чтобы вернуть букву';
      box.innerHTML = showHints
        ? `<span class="ka text-2xl sm:text-3xl font-bold leading-none">${escapeHtml(placed)}</span><span class="text-[11px] font-bold mt-1">${escapeHtml(placedInfo.ru)}</span>`
        : `<span class="ka text-2xl sm:text-3xl font-bold leading-none">${escapeHtml(placed)}</span>`;
      box.onclick = () => {
        if (state.bldCompleted) { speakLetter(placed); return; }
        playChime('tap');
        const id = (state.bldPlacedIds || [])[i];
        const tile = state.bldPool.find(p => p.id === id);
        if (tile) tile.used = false;
        state.bldPlaced.splice(i, 1);
        if (state.bldPlacedIds) state.bldPlacedIds.splice(i, 1);
        const fb = document.getElementById('bldFeedback');
        if (fb) fb.classList.add('hidden');
        renderBuilder();
      };
    } else {
      box.className = 'w-14 h-16 sm:w-16 sm:h-[72px] rounded-2xl border-2 border-dashed border-[#cfc6bc] bg-white flex flex-col items-center justify-center text-[#a3978c]';
      box.innerHTML = `<span class="text-xs font-bold">${showHints ? escapeHtml(info.ru) : i + 1}</span>`;
    }
    slots.appendChild(box);
  });

  const pool = document.getElementById('bldPool');
  pool.innerHTML = '';
  if (!state.bldPlacedIds) state.bldPlacedIds = [];
  state.bldPool.forEach(item => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = item.used
      ? 'w-14 h-14 sm:w-16 sm:h-16 rounded-2xl border border-dashed border-[#d6ccc2] bg-[#f5f2ee] text-[#c7bdb3] ka text-2xl sm:text-3xl font-bold cursor-pointer hover:border-[#b83227] transition select-none'
      : 'w-14 h-14 sm:w-16 sm:h-16 rounded-2xl border-2 border-[#e0d8cf] bg-white hover:border-[#b83227] hover:-translate-y-0.5 shadow-sm ka text-2xl sm:text-3xl font-bold transition select-none';
    btn.title = item.used ? 'Нажми, чтобы вернуть букву' : 'Нажми, чтобы вставить букву';
    btn.textContent = item.ch;
    btn.onclick = () => {
      if (state.bldCompleted) return;
      if (item.used) {
        playChime('tap');
        const idx = state.bldPlacedIds.indexOf(item.id);
        if (idx !== -1) {
          state.bldPlaced.splice(idx, 1);
          state.bldPlacedIds.splice(idx, 1);
        }
        item.used = false;
        const fb = document.getElementById('bldFeedback');
        if (fb) fb.classList.add('hidden');
        renderBuilder();
        return;
      }
      if (state.bldPlaced.length >= state.bldOrder.length) return;
      item.used = true;
      state.bldPlaced.push(item.ch);
      state.bldPlacedIds.push(item.id);

      const fb = document.getElementById('bldFeedback');
      if (state.bldPlaced.length === state.bldOrder.length) {
        const assembled = state.bldPlaced.join('');
        const targetWord = state.bldOrder.join('');
        if (assembled === targetWord) {
          state.bldCompleted = true;
          addPoints(15);
          state.bldSolved.add(canonicalWordKey(w));
          recordWordResult(w.ka, true);
          persist();
          const tr = w.translit || transliterateKa(w.ka);
          const safeKa = escapeHtml(w.ka);
          fb.className = 'mt-4 rounded-xl px-4 py-3 text-sm font-semibold bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-center justify-between gap-3 flex-wrap pop-in';
          fb.innerHTML = `<span>Отлично! <span class="ka font-bold">${safeKa}</span> (${escapeHtml(tr)})</span><button type="button" class="ka-word-chip" data-ka-word="${safeKa}">🔊 Послушать</button>`;
          fb.classList.remove('hidden');
          speakWord(w.ka);
          if (state.bldSolved.size % 3 === 0) celebrate();
        } else {
          playChime('err');
          resetStreak();
          fb.className = 'mt-4 rounded-xl px-4 py-3 text-sm font-semibold bg-red-50 border border-red-200 text-red-800 flex items-center justify-between gap-3 flex-wrap pop-in';
          fb.innerHTML = `<span>Пока неверно: <span class="ka font-bold">${escapeHtml(assembled)}</span>. Нажми на букву в слове или её пустое место, чтобы поправить.</span>`;
          fb.classList.remove('hidden');
        }
      } else {
        if (fb) fb.classList.add('hidden');
        speakLetter(item.ch);
      }
      renderBuilder();
    };
    pool.appendChild(btn);
  });
}

// ==================== TAB 3: QUIZ ====================
function getQuizPool() {
  return state.quizFilter === 'all' ? LETTERS : LETTERS.filter(l => l.cat === state.quizFilter);
}

function pickRandomWordWithLetter(ch, avoidKa = null) {
  const matches = DICT_LIST.filter(w => w.ka.includes(ch));
  if (!matches.length) {
    const l = LETTER_MAP[ch];
    return { ka: l.exKa, ru: l.exRu, cat: 'База', id: WORD_DICT[l.exKa]?.id || null };
  }
  const filtered = avoidKa && matches.length > 1 ? matches.filter(w => w.ka !== avoidKa) : matches;
  return filtered[Math.floor(Math.random() * filtered.length)];
}

function highlightLetterInKa(kaStr, ch) {
  return [...kaStr].map(c => c === ch
    ? `<span class="text-[#b83227] underline decoration-2 underline-offset-2 font-extrabold">${escapeHtml(c)}</span>`
    : escapeHtml(c)
  ).join('');
}

function nextQuizQuestion() {
  const pool = getQuizPool();
  const target = pool[Math.floor(Math.random() * pool.length)];
  const opts = [target];
  if (target.pair && LETTER_MAP[target.pair]) opts.push(LETTER_MAP[target.pair]);
  for (const cand of shuffle(LETTERS.filter(l => l.ch !== target.ch))) {
    if (opts.length >= 4) break;
    if (!opts.some(o => o.ch === cand.ch)) opts.push(cand);
  }
  state.quizCurrent = { target, options: shuffle(opts), exWord: pickRandomWordWithLetter(target.ch) };
  state.quizAnswered = false;
  renderQuiz();
}

function renderQuiz() {
  const { target, options, exWord } = state.quizCurrent;
  const qEl = document.getElementById('quizQuestion');
  const pLbl = document.getElementById('quizPromptLabel');
  const exEl = document.getElementById('quizExample');
  const fbEl = document.getElementById('quizFeedback');
  fbEl.classList.add('hidden');

  if (state.quizMode === 'ka2ru') {
    pLbl.textContent = 'Как читается эта буква?';
    qEl.className = `inline-flex items-center justify-center min-w-[116px] min-h-[116px] px-6 rounded-3xl border-2 ka text-6xl sm:text-7xl font-bold shadow-sm hover:scale-[1.03] transition cursor-pointer ${catClass(target.cat)}`;
    qEl.textContent = target.ch;
    exEl.innerHTML = `<span class="inline-flex items-center gap-1.5 flex-wrap justify-center"><span>Из словаря:</span><button type="button" class="ka-word-chip" data-ka-word="${escapeHtml(exWord.ka)}"><span class="ka text-base">${highlightLetterInKa(exWord.ka, target.ch)}</span><span class="text-[11px] text-[#6b6158]">${escapeHtml(exWord.ru)}</span><span>🔊</span></button><button id="quizSwapExBtn" type="button" class="text-[11px] font-semibold text-[#6b6158] hover:text-[#b83227] px-1.5 py-0.5 rounded-lg border border-[#e8e1d9] bg-white transition">↻ Другой пример</button></span>`;
  } else {
    pLbl.textContent = 'Какая буква даёт этот звук?';
    qEl.className = 'inline-flex flex-col items-center justify-center min-w-[150px] min-h-[116px] px-6 rounded-3xl border-2 border-[#e8e1d9] bg-[#faf8f5] shadow-sm hover:scale-[1.03] transition cursor-pointer';
    qEl.innerHTML = `<span class="text-4xl sm:text-5xl font-extrabold text-[#1f1b18]">${escapeHtml(target.ru)}</span><span class="text-xs text-[#6b6158] mt-1">[${escapeHtml(target.ipa)}]</span>`;
    exEl.innerHTML = `${escapeHtml(target.tip)} <button id="quizSwapExBtn" type="button" class="ml-1 text-[11px] font-semibold text-[#6b6158] hover:text-[#b83227] px-1.5 py-0.5 rounded-lg border border-[#e8e1d9] bg-white transition">↻ Пример: ${escapeHtml(exWord.ru)}</button>`;
  }
  const swap = document.getElementById('quizSwapExBtn');
  if (swap) swap.onclick = () => { playChime('tap'); state.quizCurrent.exWord = pickRandomWordWithLetter(target.ch, exWord.ka); renderQuiz(); };

  const optsBox = document.getElementById('quizOptions');
  optsBox.innerHTML = '';
  options.forEach(opt => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = state.quizMode === 'ka2ru'
      ? 'py-4 px-3 rounded-2xl border-2 border-[#e8e1d9] bg-white hover:border-[#b83227] font-extrabold text-xl transition flex flex-col items-center'
      : 'py-4 px-3 rounded-2xl border-2 border-[#e8e1d9] bg-white hover:border-[#b83227] ka font-bold text-4xl transition flex items-center justify-center';
    btn.innerHTML = state.quizMode === 'ka2ru'
      ? `<span>${escapeHtml(opt.ru)}</span><span class="text-[11px] font-medium text-[#8a7e73] mt-0.5">[${escapeHtml(opt.ipa)}]</span>`
      : escapeHtml(opt.ch);
    btn.onclick = () => {
      if (state.quizAnswered) return;
      state.quizAnswered = true;
      const correct = opt.ch === target.ch;
      recordLetterResult(target.ch, 'quiz', correct);
      speakLetter(target.ch);
      if (correct) {
        addPoints(10);
        btn.className += ' !border-emerald-500 !bg-emerald-50 !text-emerald-800';
        fbEl.className = 'max-w-xl mx-auto mt-4 rounded-xl px-4 py-3 text-sm font-medium text-center bg-emerald-50 border border-emerald-200 text-emerald-800 pop-in';
        fbEl.innerHTML = `Верно! <span class="ka font-bold">${escapeHtml(target.ch)}</span> = «${escapeHtml(target.ru)}» (${escapeHtml(target.name)}) • <button type="button" class="ka-word-chip" data-ka-word="${escapeHtml(exWord.ka)}"><span class="ka">${escapeHtml(exWord.ka)}</span> — ${escapeHtml(exWord.ru)} 🔊</button>`;
      } else {
        resetStreak();
        btn.className += ' shake !border-red-400 !bg-red-50 !text-red-800';
        fbEl.className = 'max-w-xl mx-auto mt-4 rounded-xl px-4 py-3 text-sm font-medium text-center bg-red-50 border border-red-200 text-red-800 pop-in';
        fbEl.innerHTML = `Не совсем. <span class="ka font-bold">${escapeHtml(target.ch)}</span> читается как <b>«${escapeHtml(target.ru)}»</b> — ${escapeHtml(target.tip)}`;
        [...optsBox.children].forEach((child, i) => {
          if (options[i].ch === target.ch) child.className += ' !border-emerald-500 !bg-emerald-50';
        });
      }
      fbEl.classList.remove('hidden');
    };
    optsBox.appendChild(btn);
  });
}

// ==================== TAB 4: ALL 33 LETTERS (WITH MASTERY BARS!) ====================
function renderAlphabet() {
  const grid = document.getElementById('alphaGrid');
  grid.innerHTML = '';
  const list = state.alphaFilter === 'all' ? LETTERS : LETTERS.filter(l => l.cat === state.alphaFilter);
  list.forEach(l => {
    const active = l.ch === state.alphaSelected;
    const pct = getLetterMasteryPct(l.ch);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `rounded-2xl border p-2.5 flex flex-col items-center justify-center transition ${catClass(l.cat)} ${active ? 'ring-2 ring-[#b83227] scale-[1.03]' : 'hover:-translate-y-0.5'}`;
    btn.innerHTML = `
      <span class="ka text-2xl sm:text-3xl font-bold leading-none">${escapeHtml(l.ch)}</span>
      <span class="text-xs font-extrabold mt-1">${escapeHtml(l.ru)}</span>
      <div class="mastery-bar" title="Мастерство: ${pct}%"><div class="mastery-fill" style="width:${pct}%"></div></div>
    `;
    btn.onclick = () => {
      state.alphaSelected = l.ch;
      speakLetter(l.ch);
      renderAlphabet();
    };
    grid.appendChild(btn);
  });

  const det = document.getElementById('alphaDetail');
  const sel = LETTER_MAP[state.alphaSelected];
  if (sel) {
    det.classList.remove('hidden');
    const p = sel.pair ? LETTER_MAP[sel.pair] : null;
    const m = state.letterMastery[sel.ch];
    const pct = getLetterMasteryPct(sel.ch);
    det.innerHTML = `
      <div class="flex flex-col sm:flex-row sm:items-center gap-3">
        <button type="button" data-speak-letter="${escapeHtml(sel.ch)}" class="w-14 h-14 rounded-2xl border ${catClass(sel.cat)} flex items-center justify-center ka text-4xl font-bold shrink-0 hover:scale-105 transition">${escapeHtml(sel.ch)}</button>
        <div>
          <div class="flex items-center gap-2 flex-wrap">
            <span class="text-lg font-extrabold">«${escapeHtml(sel.ru)}»</span>
            <span class="text-xs font-mono text-[#6b6158]">[${escapeHtml(sel.ipa)}]</span>
            <span class="text-xs text-[#6b6158]">«${escapeHtml(sel.name)}»</span>
            <span class="text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">${pct}% освоено</span>
            <button type="button" data-speak-letter="${escapeHtml(sel.ch)}" class="text-xs font-semibold text-[#b83227] hover:underline">🔊 Послушать</button>
          </div>
          <p class="text-xs sm:text-sm text-[#4f463f] mt-0.5">${escapeHtml(sel.tip)}</p>
          <p class="text-xs text-[#6b6158] mt-1 flex items-center gap-1.5 flex-wrap">
            Пример: <button type="button" class="ka-word-chip" data-ka-word="${escapeHtml(sel.exKa)}"><span class="ka">${escapeHtml(sel.exKa)}</span><span>— ${escapeHtml(sel.exRu)}</span><span>🔊</span></button>
            ${m ? `<span class="text-[10px] text-[#8a7e73]">(тест: ${m.byType?.quiz ? '✓' : '·'} | чтение: ${m.byType?.read ? '✓' : '·'} | слух: ${m.byType?.dictation ? '✓' : '·'})</span>` : ''}
          </p>
        </div>
        ${p ? `<button type="button" data-speak-letter="${escapeHtml(p.ch)}" class="sm:ml-auto bg-white border border-[#fed7aa] hover:border-[#c2410c] rounded-xl px-3 py-2 flex items-center gap-2 shrink-0 transition"><span class="text-[11px] font-semibold text-[#c2410c]">Пара:</span><span class="ka text-2xl font-bold text-[#c2410c]">${escapeHtml(p.ch)}</span><span class="text-xs font-bold">${escapeHtml(p.ru)} 🔊</span></button>` : ''}
      </div>
    `;
  }

  const pairsBox = document.getElementById('pairsCards');
  if (!pairsBox.hasChildNodes()) {
    PAIRS_INFO.forEach(pr => {
      const wA = WORD_DICT[pr.exA] || { ru: '' };
      const wB = WORD_DICT[pr.exB] || { ru: '' };
      const card = document.createElement('div');
      card.className = 'rounded-2xl border border-[#f2dfc8] bg-[#fffaf4] p-3.5';
      card.innerHTML = `
        <div class="flex items-center justify-between mb-1.5">
          <div class="flex items-center gap-2">
            <button type="button" data-speak-letter="${escapeHtml(pr.a)}" class="ka text-3xl font-bold text-[#c2410c] hover:scale-110 transition">${escapeHtml(pr.a)}</button>
            <span class="text-xs text-[#a3978c]">vs</span>
            <button type="button" data-speak-letter="${escapeHtml(pr.b)}" class="ka text-3xl font-bold text-[#7c2d12] hover:scale-110 transition">${escapeHtml(pr.b)}</button>
          </div>
          <span class="text-xs font-extrabold text-[#c2410c]">${escapeHtml(pr.sound)}</span>
        </div>
        <p class="text-xs text-[#5c4b40]">${escapeHtml(pr.desc)}</p>
        <div class="flex flex-wrap items-center gap-2 mt-2.5">
          <button type="button" class="ka-word-chip" data-ka-word="${escapeHtml(pr.exA)}"><span class="ka font-bold">${escapeHtml(pr.exA)}</span><span class="text-[11px] font-medium text-[#6b6158]">${escapeHtml(wA.ru)}</span><span>🔊</span></button>
          <button type="button" class="ka-word-chip" data-ka-word="${escapeHtml(pr.exB)}"><span class="ka font-bold">${escapeHtml(pr.exB)}</span><span class="text-[11px] font-medium text-[#6b6158]">${escapeHtml(wB.ru)}</span><span>🔊</span></button>
        </div>
      `;
      pairsBox.appendChild(card);
    });
  }
}

// ==================== TAB 5: DICTIONARY (555 WORDS + CHAPTER BADGES) ====================
const dictState = { cat: 'all', query: '' };
let dictCatsBuilt = false;

function buildDictCats() {
  if (dictCatsBuilt) return;
  dictCatsBuilt = true;
  const bar = document.getElementById('dictCatBar');
  const counts = {};
  DICT_LIST.forEach(w => { counts[w.cat] = (counts[w.cat] || 0) + 1; });
  const mp3Count = DICT_LIST.filter(w => !!w.id).length;
  const items = [
    { key: 'all', label: `Все (${DICT_LIST.length})` },
    { key: 'mp3', label: `🔊 С озвучкой (${mp3Count})` },
    ...Object.keys(counts).map(k => ({ key: k, label: `${k} (${counts[k]})` }))
  ];
  bar.innerHTML = '';
  items.forEach(it => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.dataset.dcat = it.key;
    btn.className = it.key === dictState.cat
      ? 'dict-cat-btn px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#1f1b18] text-white transition'
      : 'dict-cat-btn px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#f5f1ec] text-[#4f463f] hover:bg-[#ebe4dc] transition';
    btn.textContent = it.label;
    btn.onclick = () => {
      playChime('tap');
      dictState.cat = it.key;
      bar.querySelectorAll('.dict-cat-btn').forEach(b => {
        b.className = b.dataset.dcat === dictState.cat
          ? 'dict-cat-btn px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#1f1b18] text-white transition'
          : 'dict-cat-btn px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#f5f1ec] text-[#4f463f] hover:bg-[#ebe4dc] transition';
      });
      renderDictionary();
    };
    bar.appendChild(btn);
  });
}

function renderDictionary() {
  buildDictCats();
  const q = (dictState.query || '').trim().toLowerCase();
  const list = DICT_LIST.filter(w => {
    if (dictState.cat === 'mp3' && !w.id) return false;
    if (dictState.cat !== 'all' && dictState.cat !== 'mp3' && w.cat !== dictState.cat) return false;
    if (!q) return true;
    const tr = transliterateKa(w.ka).toLowerCase();
    return w.ka.toLowerCase().includes(q) || w.ru.toLowerCase().includes(q) || tr.includes(q);
  });
  document.getElementById('dictCount').textContent = list.length;
  document.getElementById('dictEmpty').classList.toggle('hidden', list.length > 0);
  const grid = document.getElementById('dictGrid');
  grid.innerHTML = '';

  list.forEach(w => {
    const tr = transliterateKa(w.ka);
    const chNum = WORD_CHAPTER_MAP.get(w.ka);
    const exSent = WORD_SENTENCE_MAP.get(w.ka);
    const card = document.createElement('div');
    card.className = 'rounded-2xl border border-[#e8e1d9] bg-[#faf8f5] hover:bg-white p-3 flex flex-col justify-between gap-2 transition';
    card.innerHTML = `
      <div>
        <div class="flex items-start justify-between gap-2">
          <span class="ka text-lg font-bold text-[#1f1b18] leading-snug">${escapeHtml(w.ka)}</span>
          <div class="flex items-center gap-1 shrink-0">
            ${chNum ? `<span class="text-[10px] font-semibold px-1.5 py-0.5 rounded-md bg-blue-50 text-blue-700">Гл.${chNum}</span>` : ''}
            <span class="text-[10px] font-semibold px-1.5 py-0.5 rounded-md ${w.id ? 'bg-[#fdf0ee] text-[#b83227] border border-[#f5d0cb]' : 'bg-[#f0eae2] text-[#6b6158]'}">${w.id ? 'MP3' : escapeHtml(w.cat)}</span>
          </div>
        </div>
        <div class="text-sm font-semibold text-[#3a332e] mt-0.5">${escapeHtml(w.ru)}</div>
        <div class="text-[11px] text-[#7a6f65]">${escapeHtml(tr)}</div>
        <div class="d-example hidden mt-1.5 rounded-lg bg-[#f5f1ec] px-2.5 py-1.5 text-[11px]"></div>
      </div>
      <div class="flex items-center gap-1.5 pt-1 flex-wrap">
        <button type="button" class="d-speak px-2.5 py-1 rounded-lg bg-white border border-[#dfd6cc] hover:border-[#b83227] text-xs font-semibold transition">${w.id ? '🔊 Звук' : '🔊 Буквы'}</button>
        ${exSent ? '<button type="button" class="d-phrase px-2.5 py-1 rounded-lg bg-[#fdf0ee] border border-[#f5d0cb] text-[#b83227] hover:bg-[#fae2df] text-xs font-semibold transition">В фразе</button>' : ''}
        <button type="button" class="d-decode px-2.5 py-1 rounded-lg bg-white border border-[#dfd6cc] hover:border-[#1f1b18] text-xs font-semibold transition">Разложить →</button>
        ${w.ka.includes(' ') ? '' : '<button type="button" class="d-build px-2.5 py-1 rounded-lg bg-white border border-[#dfd6cc] hover:border-emerald-600 text-xs font-semibold transition">Собрать</button>'}
      </div>
    `;
    card.querySelector('.d-speak').onclick = () => speakWord(w.ka);
    const phraseBtn = card.querySelector('.d-phrase');
    if (phraseBtn && exSent) {
      phraseBtn.onclick = () => {
        const exEl = card.querySelector('.d-example');
        exEl.innerHTML = `<div class="ka font-bold text-[#1f1b18]">${escapeHtml(exSent.ka)}</div><div class="text-[#6b6158]">${escapeHtml(formatBiText(exSent.ru, exSent.en))}</div>`;
        exEl.classList.remove('hidden');
        speakSentence(exSent);
      };
    }
    card.querySelector('.d-decode').onclick = () => {
      state.customKa = w.ka;
      state.revealedCols.clear();
      state.selectedLetterCh = null;
      switchMode('trainers');
      switchTab('decode');
      speakWord(w.ka);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    const buildBtn = card.querySelector('.d-build');
    if (buildBtn) {
      buildBtn.onclick = () => {
        playChime('tap');
        loadCustomBuilderWord(w.ka, w.ru);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      };
    }
    grid.appendChild(card);
  });
}

// ==================== TAB 5: EAR & PAIRS ARENA ====================
const arenaState = {
  cat: 'pair',         // 'pair' | 'unique' | 'vowel' | 'easy' | 'all' | 'custom'
  pairKey: 'all',      // 'all' or e.g. 'კ_ქ'
  mode: 'ear',         // 'ear' | 'word_gap' | 'traps'
  hideHints: false,    // hide Russian sound hints on answer buttons
  filtersOpen: typeof window === 'undefined' ? true : window.innerWidth >= 640, // collapsed by default on mobile
  customLetters: new Set(['კ', 'ქ', 'ტ', 'თ', 'პ', 'ფ']),
  groupSelected: {
    pair: null,
    unique: null,
    vowel: null,
    easy: null,
    all: null
  },
  streak: 0,
  ok: 0,
  total: 0,
  active: false,
  modalOpen: false,
  controlsBound: false
};

function openArenaModal() {
  const modal = document.getElementById('arenaModal');
  if (!modal) return;
  arenaState.modalOpen = true;
  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  syncArenaButtons();
  updateArenaStatsUI();
  nextArenaQuestion();
}

function closeArenaModal() {
  const modal = document.getElementById('arenaModal');
  if (!modal) return;
  arenaState.modalOpen = false;
  modal.classList.add('hidden');
  document.body.style.overflow = '';
}

function getArenaGroupPool() {
  if (arenaState.cat === 'pair') {
    if (arenaState.pairKey !== 'all') {
      const [a, b] = arenaState.pairKey.split('_');
      return [LETTER_MAP[a], LETTER_MAP[b]].filter(Boolean);
    }
    return LETTERS.filter(l => l.cat === 'pair');
  }
  if (arenaState.cat === 'all' || arenaState.cat === 'custom') return LETTERS;
  return LETTERS.filter(l => l.cat === arenaState.cat);
}

function getArenaActiveSet() {
  if (arenaState.cat === 'custom') return arenaState.customLetters;
  const pool = getArenaGroupPool();
  const saved = arenaState.groupSelected[arenaState.cat];
  if (!saved) {
    const full = new Set(pool.map(l => l.ch));
    arenaState.groupSelected[arenaState.cat] = full;
    return full;
  }
  // Ensure at least one letter from current pool stays active
  const inPool = pool.filter(l => saved.has(l.ch));
  if (!inPool.length) {
    const full = new Set(pool.map(l => l.ch));
    arenaState.groupSelected[arenaState.cat] = full;
    return full;
  }
  return saved;
}

function renderArenaLetterPicker() {
  const cGrid = document.getElementById('arenaCustomGrid');
  const cLabel = document.getElementById('arenaCustomLabel');
  if (!cGrid) return;
  const pool = getArenaGroupPool();
  const activeSet = getArenaActiveSet();
  const selectedInPool = pool.filter(l => activeSet.has(l.ch)).length;

  const groupNames = {
    pair: 'Парные',
    unique: 'Особые',
    vowel: 'Гласные',
    easy: 'Простые',
    all: 'Все 33',
    custom: 'Свои буквы'
  };
  if (cLabel) {
    cLabel.innerHTML = `Буквы из «${escapeHtml(groupNames[arenaState.cat] || '')}» (<span id="arenaCustomCount">${selectedInPool}</span>/${pool.length}):`;
  }

  cGrid.innerHTML = '';
  pool.forEach(l => {
    const selected = activeSet.has(l.ch);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.dataset.ach = l.ch;
    btn.setAttribute('aria-pressed', selected ? 'true' : 'false');
    btn.title = `${l.ch} — ${l.ru} (${l.name})`;
    btn.className = selected
      ? `arena-letter-chip is-selected ${catClass(l.cat)}`
      : 'arena-letter-chip is-unselected';
    btn.innerHTML = `<span class="alc-ka ka">${escapeHtml(l.ch)}</span><span class="alc-ru">${escapeHtml(l.ru)}</span>`;
    btn.onclick = () => {
      playChime('tap');
      const set = getArenaActiveSet();
      const poolChars = new Set(pool.map(x => x.ch));
      const countInPool = [...set].filter(c => poolChars.has(c)).length;
      if (set.has(l.ch)) {
        if (countInPool > 1) set.delete(l.ch);
      } else {
        set.add(l.ch);
      }
      syncArenaButtons();
      if (arenaState.modalOpen) nextArenaQuestion();
    };
    cGrid.appendChild(btn);
  });
}

function updateArenaStatsUI() {
  const sEl = document.getElementById('arenaStreak');
  const aEl = document.getElementById('arenaAcc');
  const msEl = document.getElementById('arenaModalStreak');
  const maEl = document.getElementById('arenaModalAcc');
  if (sEl) sEl.textContent = String(arenaState.streak);
  if (aEl) aEl.textContent = `${arenaState.ok}/${arenaState.total}`;
  if (msEl) msEl.textContent = String(arenaState.streak);
  if (maEl) maEl.textContent = `${arenaState.ok}/${arenaState.total}`;
}

function syncArenaButtons() {
  document.querySelectorAll('.arena-cat-btn').forEach(b => {
    const active = b.dataset.acat === arenaState.cat;
    b.className = active
      ? 'arena-cat-btn px-3 py-1.5 rounded-xl text-xs font-bold bg-[#1f1b18] text-white transition'
      : 'arena-cat-btn px-3 py-1.5 rounded-xl text-xs font-bold bg-[#f5f1ec] text-[#4f463f] hover:bg-[#ebe4dc] transition';
  });
  document.querySelectorAll('.arena-mode-btn').forEach(b => {
    const active = b.dataset.amode === arenaState.mode;
    b.className = active
      ? 'arena-mode-btn px-3 py-1.5 rounded-xl text-xs font-bold bg-[#b83227] text-white transition'
      : 'arena-mode-btn px-3 py-1.5 rounded-xl text-xs font-bold bg-[#f5f1ec] text-[#4f463f] hover:bg-[#ebe4dc] transition';
  });
  const wrap = document.getElementById('arenaPairBarWrap');
  if (wrap) wrap.classList.toggle('hidden', arenaState.cat !== 'pair');
  const cWrap = document.getElementById('arenaCustomBarWrap');
  if (cWrap) cWrap.classList.remove('hidden');
  renderArenaLetterPicker();
  const hBtn = document.getElementById('arenaHideHintsBtn');
  if (hBtn) {
    hBtn.textContent = arenaState.hideHints ? '🙈 Подсказки: скрыты' : '👁️ Подсказки: вкл';
    hBtn.className = arenaState.hideHints
      ? 'px-2.5 py-1 rounded-xl text-[11px] sm:text-xs font-bold bg-[#1f1b18] text-white border border-[#1f1b18] transition'
      : 'px-2.5 py-1 rounded-xl text-[11px] sm:text-xs font-bold bg-[#f5f1ec] text-[#4f463f] hover:bg-[#ebe4dc] border border-[#e8e1d9] transition';
  }
  const mhBtn = document.getElementById('arenaModalHintsBtn');
  if (mhBtn) {
    mhBtn.textContent = arenaState.hideHints ? '🙈' : '👁️';
    mhBtn.className = arenaState.hideHints
      ? 'px-2.5 py-1.5 rounded-xl text-xs font-bold bg-[#1f1b18] text-white border border-[#1f1b18] transition shrink-0'
      : 'px-2.5 py-1.5 rounded-xl text-xs font-bold bg-[#f5f1ec] text-[#4f463f] hover:bg-[#ebe4dc] border border-[#e8e1d9] transition shrink-0';
  }
  const mSum = document.getElementById('arenaModalSummary');
  if (mSum) {
    const pool = getArenaGroupPool();
    const activeSet = getArenaActiveSet();
    const selCount = pool.filter(l => activeSet.has(l.ch)).length;
    const catLabels = { pair: '⚔️ Парные', unique: '✨ Особые', vowel: '🔵 Гласные', easy: '🟢 Простые', all: 'Все 33', custom: '🎯 Свои' };
    const pairSuffix = arenaState.cat === 'pair' && arenaState.pairKey !== 'all' ? ` ${arenaState.pairKey.replace('_', '/')}` : '';
    const countSuffix = selCount < pool.length || arenaState.cat === 'custom' ? ` (${selCount}/${pool.length})` : '';
    mSum.textContent = `${catLabels[arenaState.cat] || 'Слух и пары'}${pairSuffix}${countSuffix}`;
  }
  document.querySelectorAll('.arena-pair-btn').forEach(b => {
    const active = b.dataset.apair === arenaState.pairKey;
    b.className = active
      ? 'arena-pair-btn ka px-2.5 py-1 rounded-lg text-xs font-bold bg-[#fff4ed] text-[#c2410c] border-2 border-[#c2410c] transition'
      : 'arena-pair-btn ka px-2.5 py-1 rounded-lg text-xs font-bold bg-white text-[#4f463f] border border-[#e8e1d9] hover:border-[#c2410c] transition';
  });
}

function initArenaControls() {
  if (arenaState.controlsBound) {
    syncArenaButtons();
    return;
  }
  arenaState.controlsBound = true;

  const pairBar = document.getElementById('arenaPairBar');
  if (pairBar) {
    pairBar.innerHTML = '';
    const items = [
      { key: 'all', label: 'Все 5 пар' },
      ...PAIRS_INFO.map(p => ({ key: `${p.a}_${p.b}`, label: `${p.a} / ${p.b}` }))
    ];
    items.forEach(it => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'arena-pair-btn ka px-2.5 py-1 rounded-lg text-xs font-bold bg-white text-[#4f463f] border border-[#e8e1d9] hover:border-[#c2410c] transition';
      b.dataset.apair = it.key;
      b.textContent = it.label;
      b.onclick = () => {
        playChime('tap');
        arenaState.pairKey = it.key;
        arenaState.groupSelected.pair = null;
        syncArenaButtons();
        if (arenaState.modalOpen) nextArenaQuestion();
      };
      pairBar.appendChild(b);
    });
  }

  document.querySelectorAll('.arena-cat-btn').forEach(b => {
    b.onclick = () => {
      playChime('tap');
      arenaState.cat = b.dataset.acat;
      if (arenaState.cat !== 'pair') arenaState.pairKey = 'all';
      syncArenaButtons();
      if (arenaState.modalOpen) nextArenaQuestion();
    };
  });

  document.querySelectorAll('.arena-mode-btn').forEach(b => {
    b.onclick = () => {
      playChime('tap');
      arenaState.mode = b.dataset.amode;
      syncArenaButtons();
      if (arenaState.modalOpen) nextArenaQuestion();
    };
  });

  const cClear = document.getElementById('arenaCustomClearBtn');
  if (cClear) {
    cClear.onclick = () => {
      playChime('tap');
      const pool = getArenaGroupPool();
      const first = pool[0]?.ch;
      const nextSet = new Set(first ? [first] : ['კ']);
      if (arenaState.cat === 'custom') {
        arenaState.customLetters = nextSet;
      } else {
        arenaState.groupSelected[arenaState.cat] = nextSet;
      }
      syncArenaButtons();
      if (arenaState.modalOpen) nextArenaQuestion();
    };
  }
  const cAll = document.getElementById('arenaCustomAllBtn');
  if (cAll) {
    cAll.onclick = () => {
      playChime('tap');
      const pool = getArenaGroupPool();
      const nextSet = new Set(pool.map(l => l.ch));
      if (arenaState.cat === 'custom') {
        arenaState.customLetters = nextSet;
      } else {
        arenaState.groupSelected[arenaState.cat] = nextSet;
      }
      syncArenaButtons();
      if (arenaState.modalOpen) nextArenaQuestion();
    };
  }
  const toggleHints = () => {
    playChime('tap');
    arenaState.hideHints = !arenaState.hideHints;
    syncArenaButtons();
    document.querySelectorAll('.arena-opt-hint').forEach(el => {
      el.classList.toggle('hidden', arenaState.hideHints);
    });
  };
  const hBtn = document.getElementById('arenaHideHintsBtn');
  if (hBtn) hBtn.onclick = toggleHints;
  const mhBtn = document.getElementById('arenaModalHintsBtn');
  if (mhBtn) mhBtn.onclick = toggleHints;

  const startBtn = document.getElementById('arenaStartBtn');
  if (startBtn) startBtn.onclick = () => { playChime('tap'); openArenaModal(); };
  const closeBtn = document.getElementById('arenaCloseBtn');
  if (closeBtn) closeBtn.onclick = () => { playChime('tap'); closeArenaModal(); };
  const modal = document.getElementById('arenaModal');
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeArenaModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && arenaState.modalOpen) closeArenaModal();
  });

  syncArenaButtons();
  updateArenaStatsUI();
}

function getArenaLetters() {
  const pool = getArenaGroupPool();
  const activeSet = getArenaActiveSet();
  const picked = pool.filter(l => activeSet.has(l.ch));
  return picked.length ? picked : pool;
}

function finishArenaRound(isFirstTryOk, feedbackHtml, onAfter) {
  arenaState.total += 1;
  if (isFirstTryOk) {
    arenaState.ok += 1;
    arenaState.streak += 1;
    addPoints(10);
    playChime('ok');
  } else {
    arenaState.streak = 0;
    resetStreak();
    playChime('err');
  }
  updateArenaStatsUI();
  updateStatsUI();
  persist();
  const fb = document.getElementById('arenaFeedback');
  const nextBtn = document.getElementById('arenaNextBtn');
  if (fb) {
    fb.className = isFirstTryOk
      ? 'flex-1 rounded-xl px-3 py-2 text-xs sm:text-sm font-semibold leading-snug text-center sm:text-left border bg-emerald-50 border-emerald-200 text-emerald-800 pop-in'
      : 'flex-1 rounded-xl px-3 py-2 text-xs sm:text-sm font-semibold leading-snug text-center sm:text-left border bg-red-50 border-red-200 text-red-800 pop-in';
    fb.innerHTML = feedbackHtml;
    fb.classList.remove('hidden');
  }
  if (nextBtn) {
    nextBtn.className = isFirstTryOk
      ? 'w-full sm:w-auto px-5 py-3 sm:py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold shadow-sm transition shrink-0'
      : 'w-full sm:w-auto px-5 py-3 sm:py-2 rounded-xl bg-[#b83227] hover:bg-[#9c281f] text-white text-sm font-bold shadow-sm transition shrink-0';
    nextBtn.textContent = 'Дальше →';
  }
  if (onAfter) onAfter();
}

function nextArenaQuestion() {
  arenaState.active = true;
  const stage = document.getElementById('arenaStage');
  const fb = document.getElementById('arenaFeedback');
  const nextBtn = document.getElementById('arenaNextBtn');
  if (!stage) return;
  if (fb) { fb.classList.add('hidden'); fb.innerHTML = ''; }
  if (nextBtn) {
    nextBtn.className = 'w-full sm:w-auto px-5 py-2.5 sm:py-2 rounded-xl bg-[#1f1b18] hover:bg-[#38312c] text-white text-xs sm:text-sm font-bold transition shrink-0';
    nextBtn.textContent = 'Пропустить →';
  }
  const pool = getArenaLetters();
  if (!pool.length) return;

  if (arenaState.mode === 'ear') {
    const target = pool[Math.floor(Math.random() * pool.length)];
    let options;
    let subtitle;
    if (arenaState.cat === 'pair' && target.pair && LETTER_MAP[target.pair]) {
      options = shuffle([target, LETTER_MAP[target.pair]]);
      const pairInfo = PAIRS_INFO.find(p => (p.a === target.ch && p.b === target.pair) || (p.b === target.ch && p.a === target.pair));
      subtitle = pairInfo ? `Дуэль пары: ${pairInfo.a} / ${pairInfo.b} (${pairInfo.sound})` : 'Слушай разницу: резкая без воздуха или с выдохом';
    } else {
      const distractors = shuffle(pool.filter(l => l.ch !== target.ch)).slice(0, 3);
      if (distractors.length < 3) {
        shuffle(LETTERS.filter(l => l.ch !== target.ch && !distractors.some(d => d.ch === l.ch)))
          .slice(0, 3 - distractors.length)
          .forEach(d => distractors.push(d));
      }
      options = shuffle([target, ...distractors]);
      subtitle = 'Послушай звук и выбери правильную букву';
    }

    stage.innerHTML = `
      <div class="text-[11px] font-bold uppercase tracking-wide text-[#c2410c]">🎧 На слух • звук → буква</div>
      <p class="text-xs sm:text-sm text-[#6b6158]">${escapeHtml(subtitle)}</p>
      <div class="flex items-center justify-center gap-2.5">
        <button id="arPlayBtn" type="button" class="px-4 sm:px-5 py-2.5 sm:py-3 rounded-2xl bg-[#b83227] hover:bg-[#9c281f] text-white font-bold text-sm shadow-sm transition">🔊 Послушать</button>
        <button id="arSlowBtn" type="button" class="px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-2xl bg-[#fdf0ee] border border-[#f5d0cb] text-[#b83227] font-bold text-sm transition">🐢 0.75×</button>
      </div>
      <div id="arOpts" class="grid grid-cols-2 gap-2.5 sm:gap-3 w-full ${options.length === 2 ? 'max-w-xs' : 'max-w-md'} pt-0.5"></div>
    `;
    document.getElementById('arPlayBtn').onclick = () => speakLetter(target.ch, 1);
    document.getElementById('arSlowBtn').onclick = () => speakLetter(target.ch, 0.75);
    speakLetter(target.ch, 1);

    const optsEl = document.getElementById('arOpts');
    let answered = false;
    let hadMistake = false;
    options.forEach(opt => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'py-3.5 sm:py-5 px-3 rounded-2xl border-2 border-[#e8e1d9] bg-white hover:border-[#b83227] flex flex-col items-center gap-0.5 sm:gap-1 transition shadow-sm';
      btn.innerHTML = `
        <span class="ka text-5xl font-bold leading-none">${escapeHtml(opt.ch)}</span>
        <span class="arena-opt-hint text-xs font-bold text-[#4f463f] ${arenaState.hideHints ? 'hidden' : ''}">${escapeHtml(opt.ru)}</span>
        ${opt.pairRole ? `<span class="arena-opt-hint text-[10px] font-semibold text-[#8a7e73] ${arenaState.hideHints ? 'hidden' : ''}">${escapeHtml(opt.pairRole)}</span>` : ''}
      `;
      btn.onclick = () => {
        if (answered || btn.disabled) return;
        const isRight = opt.ch === target.ch;
        if (!isRight) {
          if (!hadMistake) {
            hadMistake = true;
            recordLetterResult(target.ch, 'dictation', false);
          }
          btn.disabled = true;
          btn.classList.add('shake', '!border-red-400', '!bg-red-50', 'opacity-60');
          playChime('err');
          return;
        }
        answered = true;
        if (!hadMistake) recordLetterResult(target.ch, 'dictation', true);
        btn.classList.add('!border-emerald-500', '!bg-emerald-50');
        finishArenaRound(!hadMistake,
          `<span class="ka font-bold">${escapeHtml(target.ch)}</span> — «${escapeHtml(target.ru)}» (${escapeHtml(target.name)}). ${escapeHtml(target.tip)}`
        );
      };
      optsEl.appendChild(btn);
    });
    return;
  }

  // Word-based modes: pick a real word with MP3 containing a letter from pool
  const targetChars = new Set(pool.map(l => l.ch));
  const wordCandidates = DECODE_ALL_WORDS.filter(w => {
    if (!w || !w.ka || w.ka.includes(' ')) return false;
    if (!hasWordAudio(WORD_DICT[w.ka] || w)) return false;
    return [...w.ka].some(ch => targetChars.has(ch));
  });
  const chosenWord = wordCandidates.length
    ? wordCandidates[Math.floor(Math.random() * wordCandidates.length)]
    : WORDS[Math.floor(Math.random() * WORDS.length)];

  if (arenaState.mode === 'word_gap') {
    const matches = [...chosenWord.ka].map((ch, idx) => (targetChars.has(ch) ? { ch, idx } : null)).filter(Boolean);
    const pick = matches[Math.floor(Math.random() * matches.length)];
    const target = LETTER_MAP[pick.ch];
    const masked = [...chosenWord.ka].map((c, i) => (i === pick.idx ? '＿' : c)).join('');
    let options;
    if (arenaState.cat === 'pair' && target.pair && LETTER_MAP[target.pair]) {
      options = shuffle([target, LETTER_MAP[target.pair]]);
    } else {
      const distractors = shuffle(pool.filter(l => l.ch !== target.ch)).slice(0, 3);
      if (distractors.length < 3) {
        shuffle(LETTERS.filter(l => l.ch !== target.ch && !distractors.some(d => d.ch === l.ch)))
          .slice(0, 3 - distractors.length)
          .forEach(d => distractors.push(d));
      }
      options = shuffle([target, ...distractors]);
    }

    stage.innerHTML = `
      <div class="text-[11px] font-bold uppercase tracking-wide text-blue-700">🔤 Буква в слове</div>
      <div class="ka text-4xl sm:text-5xl font-bold tracking-wider">${escapeHtml(masked)}</div>
      <div class="text-xs sm:text-sm text-[#6b6158]">${escapeHtml(chosenWord.ru)}</div>
      <div class="flex items-center justify-center gap-2.5">
        <button id="arPlayBtn" type="button" class="px-4 sm:px-5 py-2 sm:py-2.5 rounded-2xl bg-[#b83227] hover:bg-[#9c281f] text-white font-bold text-sm shadow-sm transition">🔊 Послушать слово</button>
        <button id="arSlowBtn" type="button" class="px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-2xl bg-[#fdf0ee] border border-[#f5d0cb] text-[#b83227] font-bold text-sm transition">🐢 0.75×</button>
      </div>
      <div id="arOpts" class="grid grid-cols-2 gap-2.5 sm:gap-3 w-full ${options.length === 2 ? 'max-w-xs' : 'max-w-md'} pt-0.5"></div>
    `;
    document.getElementById('arPlayBtn').onclick = () => speakWord(chosenWord.ka, 1);
    document.getElementById('arSlowBtn').onclick = () => speakWord(chosenWord.ka, 0.75);
    speakWord(chosenWord.ka, 1);

    const optsEl = document.getElementById('arOpts');
    let answered = false;
    let hadMistake = false;
    options.forEach(opt => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'py-3 sm:py-4 px-3 rounded-2xl border-2 border-[#e8e1d9] bg-white hover:border-[#b83227] flex flex-col items-center gap-0.5 transition shadow-sm';
      btn.innerHTML = `
        <span class="ka text-4xl font-bold leading-none">${escapeHtml(opt.ch)}</span>
        <span class="arena-opt-hint text-xs font-bold text-[#4f463f] ${arenaState.hideHints ? 'hidden' : ''}">${escapeHtml(opt.ru)}</span>
        ${opt.pairRole ? `<span class="arena-opt-hint text-[10px] font-semibold text-[#8a7e73] ${arenaState.hideHints ? 'hidden' : ''}">${escapeHtml(opt.pairRole)}</span>` : ''}
      `;
      btn.onclick = () => {
        if (answered || btn.disabled) return;
        const isRight = opt.ch === target.ch;
        if (!isRight) {
          if (!hadMistake) {
            hadMistake = true;
            recordLetterResult(target.ch, 'dictation', false);
          }
          btn.disabled = true;
          btn.classList.add('shake', '!border-red-400', '!bg-red-50', 'opacity-60');
          playChime('err');
          return;
        }
        answered = true;
        if (!hadMistake) recordLetterResult(target.ch, 'dictation', true);
        btn.classList.add('!border-emerald-500', '!bg-emerald-50');
        speakWord(chosenWord.ka, 1);
        finishArenaRound(!hadMistake,
          `<span class="ka font-bold">${escapeHtml(chosenWord.ka)}</span> (${escapeHtml(transliterateKa(chosenWord.ka))}) — буква <span class="ka font-bold">${escapeHtml(target.ch)}</span> (${escapeHtml(target.ru)})`
        );
      };
      optsEl.appendChild(btn);
    });
    return;
  }

  // traps mode
  const correct = transliterateKa(chosenWord.ka);
  const options = typeof getReadingOptions === 'function' ? getReadingOptions(chosenWord.ka) : [correct];
  stage.innerHTML = `
    <div class="text-[11px] font-bold uppercase tracking-wide text-violet-700">👁 Чтение-ловушки</div>
    <div class="ka text-4xl sm:text-5xl font-bold tracking-wide">${escapeHtml(chosenWord.ka)}</div>
    <p class="text-xs text-[#6b6158]">Выбери точное звучание (осторожно с парами и особыми звуками!)</p>
    <div id="arOpts" class="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-2.5 w-full max-w-lg pt-0.5"></div>
  `;
  const optsEl = document.getElementById('arOpts');
  let answered = false;
  let hadMistake = false;
  options.forEach(opt => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'py-2.5 sm:py-3.5 px-4 rounded-2xl border-2 border-[#e8e1d9] bg-white hover:border-[#b83227] font-bold text-base transition';
    btn.textContent = opt;
    btn.onclick = () => {
      if (answered || btn.disabled) return;
      const isRight = opt === correct;
      if (!isRight) {
        if (!hadMistake) {
          hadMistake = true;
          [...new Set([...chosenWord.ka])].forEach(c => recordLetterResult(c, 'read', false));
        }
        btn.disabled = true;
        btn.classList.add('shake', '!border-red-400', '!bg-red-50', 'opacity-60');
        playChime('err');
        return;
      }
      answered = true;
      if (!hadMistake) {
        [...new Set([...chosenWord.ka])].forEach(c => recordLetterResult(c, 'read', true));
      }
      btn.classList.add('!border-emerald-500', '!bg-emerald-50');
      speakWord(chosenWord.ka, 1);
      finishArenaRound(!hadMistake,
        `<span class="ka font-bold">${escapeHtml(chosenWord.ka)}</span> = <b>${escapeHtml(correct)}</b> («${escapeHtml(chosenWord.ru)}»)`
      );
    };
    optsEl.appendChild(btn);
  });
}

// ==================== EVENT BINDINGS & INIT ====================
function initApp() {
  applyTheme(document.documentElement.classList.contains('dark'), false);

  document.getElementById('themeToggleBtn').onclick = () => {
    playChime('tap');
    applyTheme(!document.documentElement.classList.contains('dark'), true);
  };
  // Sound mixer popover & controls
  const soundBtn = document.getElementById('soundToggleBtn');
  const mixerPanel = document.getElementById('soundMixerPanel');
  const mixerMuteBtn = document.getElementById('mixerMuteBtn');
  const mixerCloseBtn = document.getElementById('mixerCloseBtn');
  const mixerResetBtn = document.getElementById('mixerResetBtn');
  const mixerStatusHint = document.getElementById('mixerStatusHint');
  const mixerChannels = [
    { key: 'voice', inputId: 'mixerVoice', valId: 'mixerVoiceVal' },
    { key: 'ui', inputId: 'mixerUi', valId: 'mixerUiVal' },
    { key: 'correct', inputId: 'mixerCorrect', valId: 'mixerCorrectVal' },
    { key: 'wrong', inputId: 'mixerWrong', valId: 'mixerWrongVal' }
  ];

  const syncMixerUI = () => {
    const m = getAudioMixer();
    state.soundOn = m.enabled;
    const allZero = m.voice === 0 && m.ui === 0 && m.correct === 0 && m.wrong === 0;
    const isMuted = !m.enabled || allZero;
    document.getElementById('soundIcon').textContent = isMuted ? '🔇' : '🔊';
    document.getElementById('soundLabel').textContent = isMuted ? 'Тихо' : 'Звук';
    if (mixerMuteBtn) {
      mixerMuteBtn.textContent = m.enabled ? 'Выключить' : 'Включить';
    }
    if (mixerStatusHint) {
      if (!m.enabled) mixerStatusHint.textContent = 'Весь звук выключен';
      else if (allZero) mixerStatusHint.textContent = 'Все ползунки на 0%';
      else mixerStatusHint.textContent = 'Активные каналы сохранены';
    }
    mixerChannels.forEach(({ key, inputId, valId }) => {
      const inp = document.getElementById(inputId);
      const val = document.getElementById(valId);
      const pct = Math.round(m[key] * 100);
      if (inp) {
        inp.value = String(pct);
        inp.disabled = !m.enabled;
      }
      if (val) val.textContent = `${pct}%`;
    });
  };

  const setMixerOpen = (open) => {
    if (!mixerPanel || !soundBtn) return;
    mixerPanel.classList.toggle('hidden', !open);
    soundBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) syncMixerUI();
  };

  syncMixerUI();

  if (soundBtn && mixerPanel) {
    soundBtn.onclick = (e) => {
      e.stopPropagation();
      setMixerOpen(mixerPanel.classList.contains('hidden'));
    };
    mixerPanel.onclick = (e) => e.stopPropagation();
    document.addEventListener('click', (e) => {
      if (!mixerPanel.classList.contains('hidden') && !mixerPanel.contains(e.target) && !soundBtn.contains(e.target)) {
        setMixerOpen(false);
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !mixerPanel.classList.contains('hidden')) setMixerOpen(false);
    });
  }
  if (mixerCloseBtn) mixerCloseBtn.onclick = () => setMixerOpen(false);
  if (mixerMuteBtn) {
    mixerMuteBtn.onclick = () => {
      const next = !getAudioMixer().enabled;
      setAudioMixer({ enabled: next });
      syncMixerUI();
      if (next) playChime('tap');
    };
  }
  if (mixerResetBtn) {
    mixerResetBtn.onclick = () => {
      resetAudioMixer();
      syncMixerUI();
      playChime('tap');
    };
  }
  mixerChannels.forEach(({ key, inputId }) => {
    const inp = document.getElementById(inputId);
    if (!inp) return;
    inp.oninput = () => {
      setAudioMixer({ [key]: Number(inp.value) / 100 });
      syncMixerUI();
    };
    inp.onchange = () => {
      if (key === 'ui') playChime('tap');
      else if (key === 'correct') playChime('ok');
      else if (key === 'wrong') playChime('err');
    };
  });
  document.querySelectorAll('[data-mixer-test]').forEach(btn => {
    btn.onclick = () => {
      const ch = btn.dataset.mixerTest;
      if (!getAudioMixer().enabled) {
        setAudioMixer({ enabled: true });
        syncMixerUI();
      }
      if (ch === 'voice') speakLetter('ქ');
      else if (ch === 'ui') playChime('tap');
      else if (ch === 'correct') playChime('ok');
      else if (ch === 'wrong') playChime('err');
    };
  });
  document.getElementById('logoSpeakBtn').onclick = () => speakLetter('ქ');

  const langSel = document.getElementById('uiLangSelect');
  if (langSel) {
    langSel.value = state.uiLang;
    langSel.onchange = () => {
      state.uiLang = langSel.value;
      persist();
      if (state.activeMode === 'path') renderPathUI();
    };
  }

  document.querySelectorAll('.mode-btn').forEach(btn => {
    btn.onclick = () => { playChime('tap'); switchMode(btn.dataset.mode); };
  });
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.onclick = () => { playChime('tap'); switchTab(btn.dataset.tab); };
  });

  // Session modal close
  document.getElementById('sessionCloseBtn').onclick = () => SessionEngine.close();

  // Popover
  document.getElementById('popCloseBtn').onclick = hideWordPopover;
  document.getElementById('popSpeakBtn').onclick = () => {
    if (!state.popoverKa) return;
    if (state.popoverKa.length === 1 && LETTER_MAP[state.popoverKa]) speakLetter(state.popoverKa);
    else speakWord(state.popoverKa);
  };
  document.getElementById('popDecodeBtn').onclick = () => {
    if (!state.popoverKa) return;
    SessionEngine.close();
    hideWordPopover();
    const found = DECODE_ALL_WORDS.find(w => w.ka === state.popoverKa);
    if (found) { state.decodeWordId = found.id; state.customKa = null; }
    else { state.customKa = state.popoverKa; }
    state.revealedCols.clear();
    state.selectedLetterCh = null;
    switchMode('trainers');
    switchTab('decode');
  };
  document.addEventListener('mouseup', handleTextSelectionPopover);
  document.addEventListener('touchend', (e) => setTimeout(() => handleTextSelectionPopover(e), 90), { passive: true });
  document.addEventListener('click', (e) => {
    const chip = e.target.closest('[data-ka-word]');
    if (chip) { e.stopPropagation(); showWordPopover(chip.dataset.kaWord, chip.getBoundingClientRect(), true); return; }
    const lbtn = e.target.closest('[data-speak-letter]');
    if (lbtn) { speakLetter(lbtn.dataset.speakLetter); return; }
    if (popEl && !popEl.contains(e.target)) {
      const sel = window.getSelection();
      if (!sel || !sel.toString().trim()) hideWordPopover();
    }
  });

  // Tab 1 bindings
  document.getElementById('playWordBtn').onclick = () => speakWord(state.customKa || getDecodeWord().ka, 1);
  document.getElementById('playWordSlowBtn').onclick = () => speakWord(state.customKa || getDecodeWord().ka, 0.75);
  document.getElementById('decodeSearchInput').oninput = (e) => { state.decodeSearch = e.target.value; renderWordChips(); };
  document.getElementById('decodeRandBtn').onclick = () => {
    playChime('tap');
    const list = getFilteredDecodeWords();
    if (!list.length) return;
    let next = list[Math.floor(Math.random() * list.length)];
    if (list.length > 1 && next.id === state.decodeWordId) next = list[(list.indexOf(next) + 1) % list.length];
    state.decodeWordId = next.id; state.customKa = null; state.revealedCols.clear(); state.selectedLetterCh = null;
    state.seenWords.add(next.id); updateStatsUI(); persist(); renderDecode(); speakWord(next.ka);
  };
  document.getElementById('blindModeToggle').onchange = (e) => {
    playChime('tap'); state.blindMode = e.target.checked; state.revealedCols.clear(); renderDecode();
  };
  document.getElementById('revealAllBtn').onclick = () => {
    playChime('tap'); for (let i = 0; i < 60; i++) state.revealedCols.add(i); renderDecode();
  };
  const shiftDecode = (dir) => {
    const list = getFilteredDecodeWords(); if (!list.length) return;
    const cur = list.findIndex(w => w.id === state.decodeWordId);
    const next = list[(cur + dir + list.length) % list.length];
    state.decodeWordId = next.id; state.customKa = null; state.revealedCols.clear(); state.selectedLetterCh = null;
    state.seenWords.add(next.id); updateStatsUI(); persist(); renderDecode(); speakWord(next.ka);
  };
  document.getElementById('prevWordBtn').onclick = () => shiftDecode(-1);
  document.getElementById('nextWordBtn').onclick = () => shiftDecode(1);
  const doCustomDecode = () => {
    const val = document.getElementById('customKaInput').value.trim();
    const err = document.getElementById('customDecodeErr');
    if (!val || ![...val].some(ch => LETTER_MAP[ch])) {
      err.textContent = 'Введи хотя бы одну грузинскую букву (например, შოკოლადი).';
      err.classList.remove('hidden'); return;
    }
    err.classList.add('hidden');
    state.customKa = val; state.revealedCols.clear(); state.selectedLetterCh = null;
    renderDecode(); speakWord(val);
  };
  document.getElementById('customDecodeBtn').onclick = doCustomDecode;
  document.getElementById('customKaInput').onkeydown = (e) => { if (e.key === 'Enter') doCustomDecode(); };

  // Tab 2 bindings
  document.getElementById('bldSpeakBtn').onclick = () => speakWord(getActiveBuilderWord().ka, 1);
  document.getElementById('bldSpeakSlowBtn').onclick = () => speakWord(getActiveBuilderWord().ka, 0.75);
  document.getElementById('bldSoundHints').onchange = renderBuilder;
  document.getElementById('bldResetBtn').onclick = () => { playChime('tap'); setupBuilderFromWord(getActiveBuilderWord()); };
  document.getElementById('bldNextBtn').onclick = () => { playChime('tap'); pickBuilderWord(state.bldIndex, true); };
  document.getElementById('bldRandBtn').onclick = () => { playChime('tap'); pickBuilderWord(state.bldIndex, true); };
  document.getElementById('bldPoolSelect').onchange = () => { playChime('tap'); pickBuilderWord(0, true); };
  document.getElementById('bldHintBtn').onclick = () => {
    if (state.bldCompleted) return;
    if (!state.bldPlacedIds) state.bldPlacedIds = [];
    const target = state.bldOrder[state.bldPlaced.length];
    if (!target) return;
    const item = state.bldPool.find(p => !p.used && p.ch === target);
    if (!item) return;
    item.used = true;
    state.bldPlaced.push(item.ch);
    state.bldPlacedIds.push(item.id);
    if (state.bldPlaced.length === state.bldOrder.length) {
      const assembled = state.bldPlaced.join('');
      const targetWord = state.bldOrder.join('');
      const fb = document.getElementById('bldFeedback');
      if (assembled === targetWord) {
        state.bldCompleted = true;
        const w = getActiveBuilderWord();
        state.bldSolved.add(canonicalWordKey(w));
        persist();
        const tr = w.translit || transliterateKa(w.ka);
        const safeKa = escapeHtml(w.ka);
        fb.className = 'mt-4 rounded-xl px-4 py-3 text-sm font-semibold bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-center justify-between gap-3 flex-wrap pop-in';
        fb.innerHTML = `<span>Собрано с подсказкой: <span class="ka font-bold">${safeKa}</span> (${escapeHtml(tr)})</span><button type="button" class="ka-word-chip" data-ka-word="${safeKa}">🔊 Послушать</button>`;
        fb.classList.remove('hidden');
        speakWord(w.ka);
      } else {
        speakLetter(item.ch);
      }
    } else {
      speakLetter(item.ch);
    }
    renderBuilder();
  };

  // Tab 3 bindings
  document.getElementById('quizQuestion').onclick = () => { if (state.quizCurrent) speakLetter(state.quizCurrent.target.ch); };
  document.getElementById('quizSpeakBtn').onclick = () => { if (state.quizCurrent) speakLetter(state.quizCurrent.target.ch); };
  document.querySelectorAll('.qmode-btn').forEach(btn => {
    btn.onclick = () => {
      playChime('tap'); state.quizMode = btn.dataset.qmode;
      document.querySelectorAll('.qmode-btn').forEach(b => {
        b.className = b.dataset.qmode === state.quizMode
          ? 'qmode-btn px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#1f1b18] text-white'
          : 'qmode-btn px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#f5f1ec] text-[#4f463f]';
      });
      nextQuizQuestion();
    };
  });
  document.querySelectorAll('.qflt-btn').forEach(btn => {
    btn.onclick = () => {
      playChime('tap'); state.quizFilter = btn.dataset.qfilter;
      document.querySelectorAll('.qflt-btn').forEach(b => {
        b.className = b.dataset.qfilter === state.quizFilter
          ? 'qflt-btn px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#fdf0ee] text-[#b83227] border border-[#f5d0cb]'
          : 'qflt-btn px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#f5f1ec] text-[#4f463f]';
      });
      nextQuizQuestion();
    };
  });
  document.getElementById('quizNextBtn').onclick = () => { playChime('tap'); nextQuizQuestion(); };

  // Tab 4 bindings
  document.querySelectorAll('.aflt-btn').forEach(btn => {
    btn.onclick = () => {
      playChime('tap'); state.alphaFilter = btn.dataset.af;
      document.querySelectorAll('.aflt-btn').forEach(b => {
        b.style.outline = b.dataset.af === state.alphaFilter ? '2px solid #1f1b18' : 'none';
      });
      renderAlphabet();
    };
  });

  // Tab 5 bindings
  document.getElementById('dictSearchInput').oninput = (e) => { dictState.query = e.target.value; renderDictionary(); };

  // Tab 5 (Ear & Pairs Arena) binding
  const arenaNextBtn = document.getElementById('arenaNextBtn');
  if (arenaNextBtn) arenaNextBtn.onclick = () => { playChime('tap'); nextArenaQuestion(); };

  updateStatsUI();
  if (typeof initSyncUI === 'function') initSyncUI();
  switchMode('path');
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initApp);
else initApp();

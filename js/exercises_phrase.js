// ==================== STAGE 2 EXERCISES (sentence_build, morpho_lego, phrase_dictation, mini_dialogue) ====================
function getRoleLabel(role) {
  const meta = ROLE_LABELS[role];
  if (!meta) return '';
  return state.uiLang === 'en' ? meta.en : meta.ru;
}

function renderRoleChipContent(text, role, label) {
  const rLbl = getRoleLabel(role);
  return `
    <span class="ka text-lg font-bold leading-tight">${escapeHtml(text)}</span>
    ${(label || rLbl) ? `<span class="role-tag">${escapeHtml(state.uiLang === 'en' ? (rLbl || label) : (label || rLbl))}</span>` : ''}
  `;
}

// ---------- 1) SENTENCE BUILD ----------
function renderSentenceBuildTask(container, task, done) {
  const item = task.item;
  const targetTokens = item.tokens.map(t => t.text);
  const poolItems = shuffle([
    ...item.tokens.map((t, i) => ({ id: i, text: t.text, role: t.role, label: t.label || '', dictKey: t.dictKey || t.text, used: false })),
    ...(item.distractors || []).map((d, i) => ({ id: 100 + i, text: d, role: 'verb', label: '', dictKey: d, used: false }))
  ]);
  const placed = [];

  const promptText = formatBiText(item.ru, item.en);
  const hint = item.transferHint
    ? (state.uiLang === 'en' ? item.transferHint.en : state.uiLang === 'ru' ? item.transferHint.ru : `${item.transferHint.ru} • ${item.transferHint.en}`)
    : '';

  container.innerHTML = `
    <div class="space-y-4">
      <div class="text-center">
        <div class="text-[11px] font-bold uppercase tracking-wide text-[#b83227]">Собери предложение</div>
        <h3 class="text-xl sm:text-2xl font-extrabold mt-1">${escapeHtml(promptText)}</h3>
        ${hint ? `<p class="text-xs text-[#6b6158] mt-1">${escapeHtml(hint)}</p>` : ''}
        <div class="flex items-center justify-center gap-2 mt-2 flex-wrap">
          <button id="sbPlay" type="button" class="px-3 py-1 rounded-xl bg-[#fdf0ee] border border-[#f5d0cb] text-[#b83227] text-xs font-semibold">🔊 Фраза 1.0×</button>
          <button id="sbSlow" type="button" class="px-2.5 py-1 rounded-xl bg-[#fdf0ee] border border-[#f5d0cb] text-[#b83227] text-xs font-semibold">🐢 0.75×</button>
          <span id="sbAudioHint" class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#f5f1ec] text-[#6b6158]">аудио</span>
        </div>
      </div>

      <div id="sbSlots" class="flex flex-wrap gap-2 justify-center min-h-[72px] p-3 rounded-2xl sub-surface border border-dashed"></div>
      <div class="text-[11px] text-center text-[#6b6158]">1 тап — послушать слово • 2 тапа — вставить (клик по собранному слову убирает его)</div>
      <div id="sbPool" class="flex flex-wrap gap-2 justify-center"></div>

      <div class="flex items-center justify-center gap-2 pt-1">
        <button id="sbClear" type="button" class="px-3 py-1.5 rounded-xl bg-[#f5f1ec] text-xs font-semibold">Сбросить</button>
        <button id="sbCheck" type="button" class="px-5 py-2 rounded-xl bg-[#1f1b18] text-white text-xs font-bold">Проверить</button>
      </div>
    </div>
  `;

  const onStatus = (st) => {
    const el = document.getElementById('sbAudioHint');
    if (!el) return;
    if (st === 'fallback') el.textContent = 'пословная озвучка';
    else el.textContent = 'MP3';
  };
  document.getElementById('sbPlay').onclick = () => speakSentence(item, 1, onStatus);
  document.getElementById('sbSlow').onclick = () => speakSentence(item, 0.75, onStatus);

  let lastId = null, lastTime = 0, finished = false;
  const render = () => {
    const slotsEl = document.getElementById('sbSlots');
    const poolEl = document.getElementById('sbPool');
    slotsEl.innerHTML = '';
    if (!placed.length) {
      slotsEl.innerHTML = '<span class="text-xs text-[#8a7e73] self-center">Выбери слова снизу в нужном порядке…</span>';
    } else {
      placed.forEach((p, idx) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'role-chip pop-in';
        b.dataset.role = p.role;
        b.innerHTML = renderRoleChipContent(p.text, p.role, p.label);
        b.onclick = () => {
          if (finished) return;
          placed.splice(idx, 1);
          p.used = false;
          playChime('tap');
          render();
        };
        slotsEl.appendChild(b);
      });
    }

    poolEl.innerHTML = '';
    poolItems.forEach(p => {
      const b = document.createElement('button');
      b.type = 'button';
      b.disabled = p.used || finished;
      b.className = 'role-chip';
      b.dataset.role = p.role;
      b.innerHTML = renderRoleChipContent(p.text, p.role, p.label);
      b.onclick = () => {
        if (p.used || finished) return;
        const now = Date.now();
        if (lastId === p.id && (now - lastTime) < 380) {
          lastId = null; lastTime = 0;
          p.used = true;
          placed.push(p);
          playChime('tap');
          render();
        } else {
          lastId = p.id; lastTime = now;
          speakWord(p.dictKey);
          b.classList.add('playing');
          setTimeout(() => b.classList.remove('playing'), 420);
        }
      };
      poolEl.appendChild(b);
    });
  };

  document.getElementById('sbClear').onclick = () => {
    if (finished) return;
    placed.forEach(p => { p.used = false; });
    placed.length = 0;
    render();
  };
  document.getElementById('sbCheck').onclick = () => {
    if (finished) return;
    finished = true;
    const ans = placed.map(p => p.text).join(' ');
    const expected = targetTokens.join(' ');
    const ok = ans === expected;
    (item.tags || []).forEach(tag => recordTagResult(tag, ok));
    speakSentence(item, 1, onStatus);
    done(ok, ok
      ? `Отлично! <span class="ka font-bold">${escapeHtml(item.ka)}</span>`
      : `Правильный порядок: <span class="ka font-bold">${escapeHtml(item.ka)}</span>`
    );
  };
  render();
}

// ---------- 2) MORPHO-LEGO ----------
function renderMorphoLegoTask(container, task, done) {
  const item = task.item;
  const target = item.pieces.map(p => p.text);
  const pool = shuffle([
    ...item.pieces.map((p, i) => ({ id: i, text: p.text, role: p.role, hint: p.hint, used: false })),
    ...(item.distractors || []).map((d, i) => ({ id: 100 + i, text: d, role: 'postpos', hint: '', used: false }))
  ]);
  const placed = [];

  container.innerHTML = `
    <div class="space-y-4 text-center">
      <div class="text-[11px] font-bold uppercase tracking-wide text-amber-600">🧩 Морфо-Лего</div>
      <h3 class="text-xl sm:text-2xl font-extrabold">${escapeHtml(formatBiText(item.ru, item.en))}</h3>
      <p class="text-xs text-[#6b6158]">Склей слово из основы и аффикса/послелога:</p>
      <div id="mlSlots" class="flex items-center justify-center gap-1 min-h-[72px] p-3 rounded-2xl sub-surface border border-dashed flex-wrap"></div>
      <div id="mlPool" class="flex flex-wrap gap-2 justify-center"></div>
      <div class="flex items-center justify-center gap-2">
        <button id="mlClear" type="button" class="px-3 py-1.5 rounded-xl bg-[#f5f1ec] text-xs font-semibold">Сбросить</button>
        <button id="mlCheck" type="button" class="px-5 py-2 rounded-xl bg-[#1f1b18] text-white text-xs font-bold">Проверить</button>
      </div>
    </div>
  `;

  let finished = false;
  const render = () => {
    const slotsEl = document.getElementById('mlSlots');
    const poolEl = document.getElementById('mlPool');
    slotsEl.innerHTML = placed.length
      ? placed.map((p, i) => `${i > 0 ? '<span class="text-lg font-bold text-[#8a7e73]">+</span>' : ''}<button type="button" data-rm="${i}" class="role-chip pop-in" data-role="${escapeHtml(p.role)}"><span class="ka text-xl font-bold">${escapeHtml(p.text)}</span>${p.hint ? `<span class="role-tag">${escapeHtml(p.hint)}</span>` : ''}</button>`).join('')
      : '<span class="text-xs text-[#8a7e73]">Нажми на части слова ниже…</span>';
    slotsEl.querySelectorAll('[data-rm]').forEach(btn => {
      btn.onclick = () => {
        if (finished) return;
        const idx = Number(btn.dataset.rm);
        const [removed] = placed.splice(idx, 1);
        removed.used = false;
        render();
      };
    });

    poolEl.innerHTML = '';
    pool.forEach(p => {
      const b = document.createElement('button');
      b.type = 'button';
      b.disabled = p.used || finished;
      b.className = 'role-chip';
      b.dataset.role = p.role;
      b.innerHTML = `<span class="ka text-xl font-bold">${escapeHtml(p.text)}</span>${p.hint ? `<span class="role-tag">${escapeHtml(p.hint)}</span>` : ''}`;
      b.onclick = () => {
        if (p.used || finished) return;
        p.used = true;
        placed.push(p);
        playChime('tap');
        render();
      };
      poolEl.appendChild(b);
    });
  };
  document.getElementById('mlClear').onclick = () => {
    if (finished) return;
    placed.forEach(p => { p.used = false; });
    placed.length = 0;
    render();
  };
  document.getElementById('mlCheck').onclick = () => {
    if (finished) return;
    finished = true;
    const ok = placed.map(p => p.text).join('') === target.join('');
    (item.tags || []).forEach(tag => recordTagResult(tag, ok));
    speakWord(item.ka);
    const note = state.uiLang === 'en' ? (item.noteEn || item.note) : item.note;
    done(ok, `${ok ? 'Склеено верно!' : 'Нужно:'} <span class="ka font-bold">${escapeHtml(item.ka)}</span>${note ? ` — ${escapeHtml(note)}` : ''}`);
  };
  render();
}

// ---------- 3) PHRASE DICTATION ----------
function renderPhraseDictationTask(container, task, done) {
  const item = task.item;
  const targetTokens = item.tokens.map(t => t.text);
  const pool = shuffle([
    ...item.tokens.map((t, i) => ({ id: i, text: t.text, role: t.role, used: false })),
    ...(item.distractors || []).map((d, i) => ({ id: 100 + i, text: d, role: 'verb', used: false }))
  ]);
  const placed = [];

  container.innerHTML = `
    <div class="space-y-4 text-center">
      <div class="text-[11px] font-bold uppercase tracking-wide text-violet-600">🎧 Диктант фразы</div>
      <p class="text-sm text-[#4f463f]">Послушай и собери фразу по словам (если MP3 ещё нет — сработает пословная озвучка).</p>
      <div class="flex items-center justify-center gap-3 flex-wrap">
        <button id="pdPlay" type="button" class="px-5 py-3 rounded-2xl bg-[#b83227] hover:bg-[#9c281f] text-white font-bold text-sm">🔊 Послушать 1.0×</button>
        <button id="pdSlow" type="button" class="px-4 py-3 rounded-2xl bg-[#fdf0ee] border border-[#f5d0cb] text-[#b83227] font-bold text-sm">🐢 0.75×</button>
        <span id="pdAudioHint" class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#f5f1ec] text-[#6b6158]">аудио</span>
      </div>
      <div id="pdSlots" class="flex flex-wrap gap-2 justify-center min-h-[68px] p-3 rounded-2xl sub-surface border border-dashed"></div>
      <div id="pdPool" class="flex flex-wrap gap-2 justify-center"></div>
      <div class="flex items-center justify-center gap-2">
        <button id="pdClear" type="button" class="px-3 py-1.5 rounded-xl bg-[#f5f1ec] text-xs font-semibold">Сбросить</button>
        <button id="pdCheck" type="button" class="px-5 py-2 rounded-xl bg-[#1f1b18] text-white text-xs font-bold">Проверить</button>
      </div>
    </div>
  `;

  const onPdStatus = (st) => {
    const el = document.getElementById('pdAudioHint');
    if (!el) return;
    el.textContent = st === 'fallback' ? 'пословная озвучка' : 'MP3';
  };
  document.getElementById('pdPlay').onclick = () => speakSentence(item, 1, onPdStatus);
  document.getElementById('pdSlow').onclick = () => speakSentence(item, 0.75, onPdStatus);
  speakSentence(item, 1, onPdStatus);

  let finished = false;
  const render = () => {
    const slotsEl = document.getElementById('pdSlots');
    const poolEl = document.getElementById('pdPool');
    slotsEl.innerHTML = placed.length ? '' : '<span class="text-xs text-[#8a7e73] self-center">Выбери услышанные слова…</span>';
    placed.forEach((p, idx) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'role-chip pop-in';
      b.dataset.role = p.role;
      b.innerHTML = `<span class="ka text-lg font-bold">${escapeHtml(p.text)}</span>`;
      b.onclick = () => { if (finished) return; placed.splice(idx, 1); p.used = false; render(); };
      slotsEl.appendChild(b);
    });
    poolEl.innerHTML = '';
    pool.forEach(p => {
      const b = document.createElement('button');
      b.type = 'button';
      b.disabled = p.used || finished;
      b.className = 'role-chip';
      b.dataset.role = p.role;
      b.innerHTML = `<span class="ka text-lg font-bold">${escapeHtml(p.text)}</span>`;
      b.onclick = () => { if (p.used || finished) return; p.used = true; placed.push(p); playChime('tap'); render(); };
      poolEl.appendChild(b);
    });
  };
  document.getElementById('pdClear').onclick = () => {
    if (finished) return;
    placed.forEach(p => { p.used = false; });
    placed.length = 0;
    render();
  };
  document.getElementById('pdCheck').onclick = () => {
    if (finished) return;
    finished = true;
    const ok = placed.map(p => p.text).join(' ') === targetTokens.join(' ');
    (item.tags || []).forEach(tag => recordTagResult(tag, ok));
    done(ok, `${ok ? 'Отлично!' : 'Правильно:'} <span class="ka font-bold">${escapeHtml(item.ka)}</span> (${escapeHtml(formatBiText(item.ru, item.en))})`);
  };
  render();
}

// ---------- 4) MINI-DIALOGUE (TBLT) ----------
function renderMiniDialogueTask(container, task, done) {
  const dlg = task.dialogue;
  const line = task.line;
  const history = task.history || [];

  const historyHtml = history.map(h => `
    <div class="flex ${h.speaker === 'B' ? 'justify-end' : 'justify-start'}">
      <div class="max-w-[85%] rounded-2xl px-3.5 py-2 border ${h.speaker === 'B' ? 'bg-[#fdf0ee] border-[#f5d0cb]' : 'sub-surface'}">
        <div class="text-[10px] font-bold text-[#8a7e73]">${h.speaker === 'B' ? 'Вы' : 'Собеседник'}</div>
        <div class="ka font-bold text-base">${h.ka.split(/\s+/).map(w => `<button type="button" class="underline decoration-dotted hover:text-[#b83227]" data-ka-word="${escapeHtml(w.replace(/[?!.,]/g, ''))}">${escapeHtml(w)}</button>`).join(' ')}</div>
        <div class="text-[11px] text-[#6b6158]">${escapeHtml(formatBiText(h.ru, h.en))}</div>
      </div>
    </div>
  `).join('');

  container.innerHTML = `
    <div class="space-y-4">
      <div class="text-center">
        <div class="text-[11px] font-bold uppercase tracking-wide text-emerald-600">💬 Мини-диалог • ${escapeHtml(dlg.title)}</div>
        <p class="text-xs text-[#6b6158] mt-0.5">${escapeHtml(state.uiLang === 'en' ? dlg.situationEn : dlg.situation)}</p>
      </div>
      <div class="space-y-2">${historyHtml}</div>
      <div class="flex justify-start">
        <div class="max-w-[90%] rounded-2xl px-4 py-3 card-surface border-2 border-[#b83227]/30">
          <div class="flex items-center gap-2">
            <span class="ka text-xl font-bold">${escapeHtml(line.ka)}</span>
            <button id="dlgSpeakBtn" type="button" class="text-xs font-bold text-[#b83227]">🔊</button>
          </div>
          <div class="text-xs text-[#6b6158] mt-0.5">${escapeHtml(formatBiText(line.ru, line.en))}</div>
        </div>
      </div>
      <div class="text-xs font-semibold text-[#6b6158]">Выбери естественный ответ:</div>
      <div id="dlgOpts" class="space-y-2"></div>
    </div>
  `;

  document.getElementById('dlgSpeakBtn').onclick = () => speakSentence(line);
  speakSentence(line);

  const optsEl = document.getElementById('dlgOpts');
  let answered = false;
  let hadMistake = false;
  shuffle(line.options).forEach(opt => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'w-full text-left px-4 py-3 rounded-2xl border-2 border-[#e8e1d9] bg-white hover:border-[#b83227] transition';
    btn.innerHTML = `
      <div class="ka font-bold text-base">${escapeHtml(opt.ka)}</div>
      <div class="text-xs text-[#6b6158]">${escapeHtml(formatBiText(opt.ru, opt.en))}</div>
    `;
    btn.onclick = () => {
      if (answered || btn.disabled) return;
      if (!opt.ok) {
        hadMistake = true;
        btn.disabled = true;
        btn.classList.add('shake', '!border-red-400', '!bg-red-50', 'opacity-65');
        playChime('err');
        return;
      }
      answered = true;
      btn.classList.add('!border-emerald-500', '!bg-emerald-50');
      speakSentence(opt);
      done(!hadMistake, !hadMistake
        ? `Естественный ответ! <span class="ka font-bold">${escapeHtml(opt.ka)}</span>`
        : `Верный ответ! <span class="ka font-bold">${escapeHtml(opt.ka)}</span> — вернёмся к этой реплике в конце.`
      );
    };
    optsEl.appendChild(btn);
  });
}

function buildStage2NodeTasks(node, unit) {
  if (node.type === 'dialogue') {
    const dlg = window.GEORGIAN_DIALOGUES?.[node.dialogueId];
    if (!dlg) return [];
    const tasks = [];
    const history = [];
    dlg.lines.forEach(line => {
      if (line.isPrompt) {
        tasks.push({ kind: 'mini_dialogue', dialogue: dlg, line, history: [...history] });
        const best = line.options.find(o => o.ok);
        history.push({ speaker: 'A', ka: line.ka, ru: line.ru, en: line.en });
        if (best) history.push({ speaker: 'B', ka: best.ka, ru: best.ru, en: best.en });
      } else {
        history.push({ speaker: line.speaker, ka: line.ka, ru: line.ru, en: line.en });
      }
    });
    return tasks;
  }
  if (node.type === 'morpho') {
    return (node.items || []).map(item => ({ kind: 'morpho_lego', item }));
  }
  if (node.type === 'listen') {
    return (node.items || []).map(item => ({ kind: 'phrase_dictation', item }));
  }
  return (node.items || []).map(item => ({ kind: 'sentence_build', item }));
}

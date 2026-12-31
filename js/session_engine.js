// ==================== UNIFIED SESSION ENGINE (Queue + Re-queue errors + Summary) ====================
const SessionEngine = {
  active: null,

  start(config) {
    // config: { id, title, subtitle, tasks, onComplete, isExam, passScore, grammarKey }
    if (!config || !Array.isArray(config.tasks) || !config.tasks.length) return;
    this.active = {
      id: config.id,
      title: config.title || 'Урок',
      subtitle: config.subtitle || '',
      queue: [...config.tasks],
      initialCount: config.tasks.length,
      doneCount: 0,
      firstTryOk: 0,
      firstTryTotal: config.tasks.length,
      mistakes: 0,
      isExam: !!config.isExam,
      passScore: config.passScore || 0,
      grammarKey: config.grammarKey || null,
      onComplete: config.onComplete || null
    };

    const audioToPreload = [];
    config.tasks.forEach(t => {
      if (t.word && t.word.id) audioToPreload.push(`audio/words/${t.word.id}.mp3`);
      if (t.letter) audioToPreload.push(`audio/letters/l${String(LETTER_MAP[t.letter]?.idx || 1).padStart(2, '0')}.mp3`);
      if (t.item && t.item.audio) audioToPreload.push(t.item.audio);
    });
    preloadAudioPaths(audioToPreload);

    document.getElementById('sessionModal').classList.remove('hidden');
    document.getElementById('sessionTitle').textContent = this.active.title;
    document.getElementById('sessionSubtitle').textContent = this.active.subtitle;
    this.renderGrammarBanner();
    this.renderCurrent();
  },

  close() {
    stopCurrentAudio();
    this.active = null;
    document.getElementById('sessionModal').classList.add('hidden');
    const body = document.getElementById('sessionBody');
    if (body) body.innerHTML = '';
    const fb = document.getElementById('sessionFooterFeedback');
    if (fb) { fb.classList.add('hidden'); fb.innerHTML = ''; }
    if (typeof hideWordPopover === 'function') hideWordPopover();
  },

  renderGrammarBanner() {
    const el = document.getElementById('sessionGrammarBanner');
    if (!el) return;
    const g = this.active?.grammarKey;
    if (!g) { el.classList.add('hidden'); return; }
    const bridge = state.uiLang === 'en'
      ? g.enBridge
      : state.uiLang === 'ru'
        ? g.ruBridge
        : `${g.ruBridge} • ${g.enBridge}`;
    el.innerHTML = `
      <div class="text-xs font-semibold text-[#b83227] mb-0.5">Подсказка (RU + EN → KA)</div>
      <div class="text-xs font-medium">${escapeHtml(g.short)}</div>
      ${bridge ? `<div class="text-[11px] text-[#6b6158] mt-1">${escapeHtml(bridge)}</div>` : ''}
    `;
    el.classList.remove('hidden');
  },

  updateProgress() {
    const s = this.active;
    if (!s) return;
    const pct = Math.min(100, Math.round((s.doneCount / Math.max(1, s.initialCount)) * 100));
    document.getElementById('sessionProgressFill').style.width = `${pct}%`;
    document.getElementById('sessionStepLabel').textContent = `${Math.min(s.doneCount + 1, s.initialCount)} / ${s.initialCount}`;
  },

  renderCurrent() {
    const s = this.active;
    if (!s) return;
    if (s.queue.length === 0) {
      this.showSummary();
      return;
    }
    this.updateProgress();
    const task = s.queue[0];
    const body = document.getElementById('sessionBody');
    const fb = document.getElementById('sessionFooterFeedback');
    fb.classList.add('hidden');
    fb.innerHTML = '';
    body.innerHTML = '';

    const done = (isCorrect, messageHtml = '') => {
      if (!this.active) return;
      if (isCorrect) {
        playChime('ok');
        addPoints(task.isRetry ? 5 : 10);
        if (!task.isRetry) s.firstTryOk += 1;
        s.doneCount += 1;
        s.queue.shift();
        this.showFooterFeedback(true, messageHtml || 'Отлично! Так держать.', () => this.renderCurrent());
      } else {
        playChime('err');
        resetStreak();
        s.mistakes += 1;
        const failed = s.queue.shift();
        if (s.isExam) {
          // Exams do not re-queue — honest score!
          s.doneCount += 1;
        } else {
          failed.isRetry = true;
          s.queue.push(failed);
        }
        this.showFooterFeedback(false, messageHtml || 'Не страшно — это задание вернётся в конце урока.', () => this.renderCurrent());
      }
    };

    if (task.kind === 'quiz') renderAlphaQuizTask(body, task, done);
    else if (task.kind === 'read_traps') renderReadTrapsTask(body, task, done);
    else if (task.kind === 'build_word') renderBuildWordTask(body, task, done);
    else if (task.kind === 'dictation_blind') renderDictationBlindTask(body, task, done);
    else if (task.kind === 'pair_listen') renderPairListenTask(body, task, done);
    else if (task.kind === 'sentence_build') renderSentenceBuildTask(body, task, done);
    else if (task.kind === 'morpho_lego') renderMorphoLegoTask(body, task, done);
    else if (task.kind === 'phrase_dictation') renderPhraseDictationTask(body, task, done);
    else if (task.kind === 'mini_dialogue') renderMiniDialogueTask(body, task, done);
    else done(true);
  },

  showFooterFeedback(ok, messageHtml, onContinue) {
    const fb = document.getElementById('sessionFooterFeedback');
    fb.className = ok
      ? 'mt-4 rounded-2xl px-4 py-3 border flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-emerald-50 border-emerald-200 text-emerald-800 pop-in'
      : 'mt-4 rounded-2xl px-4 py-3 border flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-red-50 border-red-200 text-red-800 pop-in';
    fb.innerHTML = `
      <div class="text-sm font-semibold">${messageHtml}</div>
      <button id="sessionContinueBtn" type="button" class="px-5 py-2.5 rounded-xl text-sm font-bold text-white shrink-0 transition ${ok ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-[#b83227] hover:bg-[#9c281f]'}">
        Дальше →
      </button>
    `;
    fb.classList.remove('hidden');
    document.getElementById('sessionContinueBtn').addEventListener('click', () => {
      playChime('tap');
      onContinue();
    });
  },

  showSummary() {
    const s = this.active;
    if (!s) return;
    document.getElementById('sessionProgressFill').style.width = '100%';
    document.getElementById('sessionStepLabel').textContent = 'Готово!';
    const fb = document.getElementById('sessionFooterFeedback');
    fb.classList.add('hidden');

    const acc = Math.round((s.firstTryOk / Math.max(1, s.firstTryTotal)) * 100);
    const stars = acc >= 92 ? 3 : acc >= 75 ? 2 : 1;
    const passedExam = !s.isExam || s.firstTryOk >= s.passScore;

    if (passedExam) celebrate();

    const summary = {
      id: s.id,
      acc,
      stars,
      correct: s.firstTryOk,
      total: s.firstTryTotal,
      mistakes: s.mistakes,
      passedExam
    };
    if (s.onComplete) s.onComplete(summary);
    if (typeof updateStatsUI === 'function') updateStatsUI();
    persist();

    const body = document.getElementById('sessionBody');
    body.innerHTML = `
      <div class="text-center py-6 space-y-3 pop-in">
        <div class="text-5xl">${s.isExam ? (passedExam ? '🏆' : '💪') : (stars === 3 ? '🌟' : '✅')}</div>
        <h3 class="text-2xl font-extrabold">
          ${s.isExam
            ? (passedExam ? 'Экзамен сдан! Этап 2 открыт!' : 'Почти получилось!')
            : 'Урок завершён!'}
        </h3>
        <p class="text-sm text-[#6b6158]">
          ${s.isExam
            ? `Результат: <strong>${s.firstTryOk} / ${s.firstTryTotal}</strong> (нужно минимум ${s.passScore}).`
            : `Точность с первой попытки: <strong>${acc}%</strong> • Ошибок закреплено: <strong>${s.mistakes}</strong>`}
        </p>
        ${!s.isExam ? `<div class="text-2xl tracking-wider">${'⭐'.repeat(stars)}${'☆'.repeat(3 - stars)}</div>` : ''}
        <div class="pt-3 flex items-center justify-center gap-2">
          <button id="sessionFinishBtn" type="button" class="px-6 py-2.5 rounded-xl bg-[#1f1b18] hover:bg-[#38312c] text-white text-sm font-bold transition">
            К карте пути
          </button>
        </div>
      </div>
    `;
    document.getElementById('sessionFinishBtn').addEventListener('click', () => {
      this.close();
      if (typeof renderPathUI === 'function') renderPathUI();
    });
  }
};

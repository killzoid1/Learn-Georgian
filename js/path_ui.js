// ==================== PATH UI (Stage 1 snake + Gate Exam + Stage 2) ====================
const chapterExpandOverrides = {};
let pendingPathScrollId = null;

function isAlphaChapterFullyDone(ch) {
  if (!ch || !ch.nodes.length) return false;
  const nodesDone = ch.nodes.every(n => !!state.pathProgress[n.id]);
  const reviewDone = !ch.reviewId || !!state.pathProgress[ch.reviewId];
  return nodesDone && reviewDone;
}

function handleAlphaChapterAdvance(alpha, ch) {
  if (!ch || !isAlphaChapterFullyDone(ch)) return;
  const idx = alpha.chapters.findIndex(c => c.id === ch.id);
  chapterExpandOverrides[ch.id] = false;
  const nextCh = alpha.chapters[idx + 1];
  if (nextCh) {
    chapterExpandOverrides[nextCh.id] = true;
    pendingPathScrollId = `chapter-card-${nextCh.id}`;
  } else {
    pendingPathScrollId = 'gateExamCard';
  }
}

function renderPathUI() {
  const root = document.getElementById('pathRoot');
  if (!root) return;
  const alpha = window.GEORGIAN_ALPHA_PATH;
  const course = window.GEORGIAN_COURSE;
  if (!alpha || !course) return;

  const mastered = getMasteredLettersCount();
  const dueCount = getDueLetters(33).length;

  let html = `
    <div class="card-surface rounded-2xl p-4 sm:p-5 shadow-sm mb-5">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div class="text-[11px] font-bold uppercase tracking-wide text-[#b83227]">Этап 1 • Алфавит и чтение</div>
          <h2 class="text-lg sm:text-xl font-extrabold">Путь к свободному чтению мхедрули</h2>
          <p class="text-xs text-[#6b6158] mt-0.5">Слова подбираются строго из уже открытых букв • ошибки возвращаются в конце урока.</p>
        </div>
        <div class="flex items-center gap-3 shrink-0">
          <div class="text-right">
            <div class="text-lg font-extrabold tabular-nums">${mastered} / 33</div>
            <div class="text-[10px] font-semibold text-[#6b6158] uppercase">Мастерство</div>
          </div>
          ${dueCount > 0 ? `<button id="pathQuickReviewBtn" type="button" class="px-3 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold transition">↻ Повторение (${dueCount})</button>` : ''}
        </div>
      </div>
      <div class="w-full h-2.5 rounded-full bg-[#eee7de] mt-3 overflow-hidden">
        <div class="h-full bg-emerald-500 transition-all duration-300" style="width:${Math.round((mastered / 33) * 100)}%"></div>
      </div>
    </div>
  `;

  // Stage 1 Chapters (auto-collapse completed & future chapters; active chapter stays expanded)
  const chapterMeta = alpha.chapters.map(ch => {
    const doneNodes = ch.nodes.filter(n => !!state.pathProgress[n.id]).length;
    const isDone = isAlphaChapterFullyDone(ch);
    return { doneNodes, totalNodes: ch.nodes.length, isDone };
  });
  const activeChIdx = chapterMeta.findIndex(m => !m.isDone);

  let offsetIdx = 0;
  alpha.chapters.forEach((ch, chIdx) => {
    const meta = chapterMeta[chIdx];
    const isExpanded = chapterExpandOverrides[ch.id] !== undefined
      ? chapterExpandOverrides[ch.id]
      : (chIdx === activeChIdx);
    const chTitle = state.uiLang === 'en' ? ch.titleEn : ch.title;
    const chDesc = state.uiLang === 'en' ? ch.descEn : ch.desc;
    const newBadges = ch.newLetters.map(l => `<span class="ka px-1.5 py-0.5 rounded-md border text-xs font-bold ${catClass(LETTER_MAP[l]?.cat || 'easy')}">${escapeHtml(l)}</span>`).join('');

    const statusBadge = meta.isDone
      ? `<span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">✓ Выполнена</span>`
      : (chIdx === activeChIdx
          ? `<span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#fdf0ee] text-[#b83227] border border-[#f5d0cb]">Текущая • ${meta.doneNodes}/${meta.totalNodes}</span>`
          : `<span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#f5f1ec] text-[#6b6158]">${isExpanded ? 'Открыта' : 'Свёрнута'} • ${meta.doneNodes}/${meta.totalNodes}</span>`);

    html += `
      <div id="chapter-card-${escapeHtml(ch.id)}" class="card-surface rounded-2xl p-4 sm:p-5 shadow-sm mb-4 ${!isExpanded && !meta.isDone ? 'opacity-90' : ''}">
        <button type="button" data-toggle-ch="${escapeHtml(ch.id)}" class="w-full text-left flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${isExpanded ? 'pb-3 border-b border-[#f0eae2]' : ''} cursor-pointer">
          <div class="min-w-0">
            <div class="flex items-center gap-2 flex-wrap">
              <span class="text-[11px] font-bold uppercase tracking-wide text-[#b83227]">Глава ${ch.num} • ${escapeHtml(ch.focus)}</span>
              ${statusBadge}
            </div>
            <h3 class="text-base sm:text-lg font-extrabold mt-0.5">${escapeHtml(chTitle)}</h3>
            ${isExpanded ? `<p class="text-xs text-[#6b6158]">${escapeHtml(chDesc)}</p>` : ''}
          </div>
          <div class="flex items-center gap-2 shrink-0 flex-wrap">
            ${newBadges ? `<div class="flex flex-wrap gap-1">${newBadges}</div>` : ''}
            <span class="text-xs font-bold text-[#6b6158] px-2 py-1 rounded-lg bg-[#f5f1ec]">${isExpanded ? 'Свернуть ▴' : 'Открыть ▾'}</span>
          </div>
        </button>
        <div class="path-snake ${isExpanded ? '' : 'hidden'}">
    `;

    ch.nodes.forEach(node => {
      const prog = state.pathProgress[node.id];
      const cls = prog ? (prog.stars === 3 ? 'node-gold' : 'node-done') : 'node-available';
      const offsetCls = offsetIdx % 3 === 1 ? 'path-offset-l' : offsetIdx % 3 === 2 ? 'path-offset-r' : '';
      offsetIdx++;
      const label = state.uiLang === 'en' ? node.titleEn : node.title;
      html += `
        <div class="path-node-row ${offsetCls}">
          <button type="button" class="path-node-btn ${cls}" data-alpha-ch="${escapeHtml(ch.id)}" data-alpha-node="${escapeHtml(node.id)}">
            <span class="ka text-2xl leading-none">${escapeHtml(node.icon)}</span>
            ${prog ? `<span class="text-[10px] leading-none mt-0.5">${'★'.repeat(prog.stars)}</span>` : ''}
          </button>
          <div class="path-node-label">${escapeHtml(label)}${prog ? ` • ${prog.bestAcc}%` : ''}</div>
        </div>
      `;
    });

    if (ch.reviewId) {
      const rProg = state.pathProgress[ch.reviewId];
      html += `
        <div class="path-node-row">
          <button type="button" class="path-node-btn node-review" data-review-ch="${ch.num}">
            <span class="text-2xl leading-none">🎁</span>
          </button>
          <div class="path-node-label">Умное повторение (FSRS)${rProg ? ' ✓' : ''}</div>
        </div>
      `;
    }

    html += `</div></div>`;
  });

  // Mastery Gate Exam
  const g = alpha.gate;
  html += `
    <div id="gateExamCard" class="card-surface rounded-2xl p-5 shadow-sm mb-6 border-2 ${state.stage2Unlocked ? 'border-emerald-400' : 'border-amber-400'}">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div class="flex items-center gap-4">
          <button type="button" id="gateExamBtn" class="path-node-btn node-gate shrink-0">
            <span class="text-3xl">${state.stage2Unlocked ? '🏆' : '🔒'}</span>
          </button>
          <div>
            <div class="text-[11px] font-bold uppercase tracking-wide text-amber-600">Рубеж (Mastery Gate)</div>
            <h3 class="text-lg font-extrabold">${escapeHtml(state.uiLang === 'en' ? g.titleEn : g.title)}</h3>
            <p class="text-xs text-[#6b6158] mt-0.5">${escapeHtml(state.uiLang === 'en' ? g.descEn : g.desc)}</p>
            ${state.alphaExamBest > 0 ? `<div class="text-xs font-semibold text-emerald-700 mt-1">Лучший результат: ${state.alphaExamBest} / ${g.total}</div>` : ''}
          </div>
        </div>
        <div class="flex flex-col gap-2 shrink-0">
          <button type="button" id="gateStartBtn" class="px-4 py-2.5 rounded-xl bg-[#b83227] hover:bg-[#9c281f] text-white text-xs sm:text-sm font-bold transition">
            ${state.stage2Unlocked ? 'Пересдать экзамен' : 'Сдать экзамен (15 заданий)'}
          </button>
          ${!state.stage2Unlocked ? `<button type="button" id="testOutBtn" class="px-3 py-1.5 rounded-xl bg-[#f5f1ec] hover:bg-[#ebe4dc] text-[11px] font-semibold transition">Я уже знаю алфавит — Test-out</button>` : ''}
        </div>
      </div>
    </div>
  `;

  // Stage 2: Sentences, Morpho-Lego & Dialogues
  html += `
    <div class="mb-3 flex items-center justify-between gap-2 flex-wrap">
      <div>
        <div class="text-[11px] font-bold uppercase tracking-wide text-[#b83227]">Этап 2 • Предложения, Морфо-Лего и диалоги (RU + EN → KA)</div>
        <h2 class="text-lg sm:text-xl font-extrabold">${state.stage2Unlocked ? 'Живая речь от A1.1 к A2.2' : 'Откроется после сдачи экзамена алфавита 🔒'}</h2>
      </div>
      ${state.stage2Unlocked ? `<button id="stage2ReviewBtn" type="button" class="px-3.5 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold transition shrink-0">↻ Повторить фразы и грамматику</button>` : ''}
    </div>
  `;

  const secMeta = course.sections.map(sec => {
    const allNodes = [];
    (sec.units || []).forEach(u => (u.nodes || []).forEach(n => allNodes.push(n)));
    const doneNodes = allNodes.filter(n => !!state.pathProgress[n.id]).length;
    const isDone = sec.available && allNodes.length > 0 && doneNodes === allNodes.length;
    return { doneNodes, totalNodes: allNodes.length, isDone };
  });
  const activeSecIdx = state.stage2Unlocked
    ? course.sections.findIndex((s, idx) => s.available && !secMeta[idx].isDone)
    : -1;

  course.sections.forEach((sec, secIdx) => {
    const locked = !state.stage2Unlocked;
    const isPlanned = !sec.available;
    const sm = secMeta[secIdx];
    const isSecExpanded = chapterExpandOverrides[sec.id] !== undefined
      ? chapterExpandOverrides[sec.id]
      : (!locked && !isPlanned && secIdx === activeSecIdx);
    const title = state.uiLang === 'en' ? sec.titleEn : sec.title;

    const secBadge = isPlanned
      ? `<span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#f5f1ec] text-[#6b6158]">В разработке</span>`
      : locked
        ? `<span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#f5f1ec] text-[#6b6158]">🔒 Закрыта</span>`
        : sm.isDone
          ? `<span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">✓ Выполнена</span>`
          : (secIdx === activeSecIdx
              ? `<span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#fdf0ee] text-[#b83227] border border-[#f5d0cb]">Текущая • ${sm.doneNodes}/${sm.totalNodes}</span>`
              : `<span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#f5f1ec] text-[#6b6158]">Свёрнута • ${sm.doneNodes}/${sm.totalNodes}</span>`);

    html += `
      <div class="card-surface rounded-2xl p-4 sm:p-5 shadow-sm mb-4 ${locked || isPlanned ? 'opacity-75' : ''}">
        <button type="button" data-toggle-sec="${escapeHtml(sec.id)}" class="w-full text-left flex flex-wrap items-center justify-between gap-2 ${isSecExpanded ? 'pb-3 border-b border-[#f0eae2]' : ''} cursor-pointer">
          <div class="min-w-0">
            <div class="flex items-center gap-2 flex-wrap">
              <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#fdf0ee] text-[#b83227] border border-[#f5d0cb]">${escapeHtml(sec.level)}</span>
              ${secBadge}
            </div>
            <h3 class="text-base sm:text-lg font-extrabold mt-1">${escapeHtml(title)}</h3>
            ${isSecExpanded ? `<p class="text-xs text-[#6b6158]">Темы: ${escapeHtml((sec.topics || []).join(' • '))}</p>` : ''}
          </div>
          <span class="text-xs font-bold text-[#6b6158] px-2 py-1 rounded-lg bg-[#f5f1ec] shrink-0">${isSecExpanded ? 'Свернуть ▴' : 'Открыть ▾'}</span>
        </button>
        <div class="${isSecExpanded ? '' : 'hidden'}">
    `;

    if (isPlanned) {
      html += `<p class="text-xs text-[#6b6158] mt-3">${escapeHtml(sec.planned || '')}</p>`;
    } else {
      html += `<div class="mt-4 space-y-4">`;
      (sec.units || []).forEach(unit => {
        const uTitle = state.uiLang === 'en' ? unit.titleEn : unit.title;
        html += `
          <div class="rounded-2xl sub-surface p-3.5">
            <div class="font-bold text-sm mb-1">${escapeHtml(uTitle)}</div>
            <p class="text-[11px] text-[#6b6158] mb-3">${escapeHtml(unit.grammarKey?.short || '')}</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        `;
        (unit.nodes || []).forEach(node => {
          const prog = state.pathProgress[node.id];
          const nIcon = node.type === 'morpho' ? '🧩' : node.type === 'listen' ? '🎧' : node.type === 'dialogue' ? '💬' : '📝';
          const nTitle = state.uiLang === 'en' ? node.titleEn : node.title;
          html += `
            <button type="button" ${locked ? 'disabled' : ''} data-s2-sec="${escapeHtml(sec.id)}" data-s2-unit="${escapeHtml(unit.id)}" data-s2-node="${escapeHtml(node.id)}"
              class="text-left px-3.5 py-2.5 rounded-xl border transition flex items-center justify-between gap-2 ${locked ? 'bg-[#f5f1ec] border-[#e8e1d9] cursor-not-allowed' : 'bg-white border-[#e8e1d9] hover:border-[#b83227]'}">
              <span class="flex items-center gap-2 min-w-0">
                <span class="text-lg shrink-0">${nIcon}</span>
                <span class="text-xs font-bold truncate">${escapeHtml(nTitle)}</span>
              </span>
              <span class="text-[11px] font-bold shrink-0 ${prog ? 'text-emerald-600' : 'text-[#8a7e73]'}">${prog ? `${'★'.repeat(prog.stars)}` : (locked ? '🔒' : '→')}</span>
            </button>
          `;
        });
        html += `</div></div>`;
      });
      html += `</div>`;
    }
    html += `</div></div>`;
  });

  root.innerHTML = html;

  // Bind chapter expand/collapse toggles
  root.querySelectorAll('[data-toggle-ch]').forEach(btn => {
    btn.onclick = () => {
      playChime('tap');
      const cid = btn.dataset.toggleCh;
      const idx = alpha.chapters.findIndex(c => c.id === cid);
      const curExpanded = chapterExpandOverrides[cid] !== undefined
        ? chapterExpandOverrides[cid]
        : (idx === activeChIdx);
      chapterExpandOverrides[cid] = !curExpanded;
      renderPathUI();
    };
  });

  // Bind Stage 2 section expand/collapse toggles
  root.querySelectorAll('[data-toggle-sec]').forEach(btn => {
    btn.onclick = () => {
      playChime('tap');
      const sid = btn.dataset.toggleSec;
      const idx = course.sections.findIndex(s => s.id === sid);
      const sec = course.sections[idx];
      const curExpanded = chapterExpandOverrides[sid] !== undefined
        ? chapterExpandOverrides[sid]
        : (state.stage2Unlocked && sec?.available && idx === activeSecIdx);
      chapterExpandOverrides[sid] = !curExpanded;
      renderPathUI();
    };
  });

  // Bind Stage 1 node clicks
  root.querySelectorAll('[data-alpha-node]').forEach(btn => {
    btn.onclick = () => {
      playChime('tap');
      const ch = alpha.chapters.find(c => c.id === btn.dataset.alphaCh);
      const node = ch?.nodes.find(n => n.id === btn.dataset.alphaNode);
      if (!ch || !node) return;
      SessionEngine.start({
        id: node.id,
        title: `Глава ${ch.num}: ${node.title}`,
        subtitle: ch.focus,
        tasks: buildChapterNodeTasks(ch, node),
        onComplete: (res) => {
          const prev = state.pathProgress[node.id];
          state.pathProgress[node.id] = {
            status: res.stars === 3 ? 'gold' : 'done',
            stars: Math.max(prev?.stars || 0, res.stars),
            bestAcc: Math.max(prev?.bestAcc || 0, res.acc),
            updatedAt: Date.now()
          };
          handleAlphaChapterAdvance(alpha, ch);
        }
      });
    };
  });

  root.querySelectorAll('[data-review-ch]').forEach(btn => {
    btn.onclick = () => {
      playChime('tap');
      const num = Number(btn.dataset.reviewCh);
      SessionEngine.start({
        id: `rev_ch${num}`,
        title: '🎁 Умное повторение (FSRS)',
        subtitle: `Буквы с минимальной вероятностью запоминания до главы ${num}`,
        tasks: buildSmartReviewTasks(num),
        onComplete: (res) => {
          state.pathProgress[`rev_ch${num}`] = { status: 'done', stars: res.stars, bestAcc: res.acc, updatedAt: Date.now() };
          const chObj = alpha.chapters.find(c => c.num === num);
          handleAlphaChapterAdvance(alpha, chObj);
        }
      });
    };
  });

  const qRev = document.getElementById('pathQuickReviewBtn');
  if (qRev) qRev.onclick = () => {
    playChime('tap');
    SessionEngine.start({
      id: 'rev_quick',
      title: '↻ Быстрое повторение (FSRS)',
      subtitle: 'Самые сложные буквы и слова',
      tasks: buildSmartReviewTasks(6)
    });
  };

  const launchExam = () => {
    playChime('tap');
    SessionEngine.start({
      id: 'alpha_exam',
      title: '🔒 Экзамен алфавита',
      subtitle: `15 заданий • нужно ≥ ${g.passScore} для открытия Этапа 2`,
      isExam: true,
      passScore: g.passScore,
      tasks: buildAlphaExamTasks(),
      onComplete: (res) => {
        state.alphaExamBest = Math.max(state.alphaExamBest, res.correct);
        if (res.passedExam) {
          state.stage2Unlocked = true;
        }
      }
    });
  };
  const gs = document.getElementById('gateStartBtn');
  if (gs) gs.onclick = launchExam;
  const ge = document.getElementById('gateExamBtn');
  if (ge) ge.onclick = launchExam;
  const to = document.getElementById('testOutBtn');
  if (to) to.onclick = launchExam;

  // Bind Stage 2 FSRS review button
  const s2RevBtn = document.getElementById('stage2ReviewBtn');
  if (s2RevBtn) s2RevBtn.onclick = () => {
    playChime('tap');
    const allItems = [];
    course.sections.forEach(sec => {
      (sec.units || []).forEach(u => {
        (u.nodes || []).forEach(n => {
          if (n.type === 'lesson' || n.type === 'listen') {
            (n.items || []).forEach(it => allItems.push({ kind: 'sentence_build', item: it }));
          } else if (n.type === 'morpho') {
            (n.items || []).forEach(it => allItems.push({ kind: 'morpho_lego', item: it }));
          }
        });
      });
    });
    const now = Date.now();
    const scored = allItems.map(t => {
      const tags = t.item.tags || [];
      let minRet = 1;
      let seen = false;
      tags.forEach(tag => {
        const card = state.srsCards[`tag:${tag}`];
        if (card && card.last) {
          seen = true;
          minRet = Math.min(minRet, getRetrievability(card, now));
        }
      });
      return { t, minRet, seen };
    });
    scored.sort((a, b) => (b.seen - a.seen) || (a.minRet - b.minRet));
    const reviewTasks = scored.slice(0, 8).map(x => x.t);
    if (!reviewTasks.length) return;
    SessionEngine.start({
      id: 'rev_stage2_fsrs',
      title: '↻ Повторение A1–A2 (FSRS)',
      subtitle: 'Фразы и грамматика с минимальной вероятностью запоминания',
      tasks: shuffle(reviewTasks)
    });
  };

  // Bind Stage 2 node clicks
  root.querySelectorAll('[data-s2-node]').forEach(btn => {
    btn.onclick = () => {
      playChime('tap');
      const sec = course.sections.find(s => s.id === btn.dataset.s2Sec);
      const unit = sec?.units.find(u => u.id === btn.dataset.s2Unit);
      const node = unit?.nodes.find(n => n.id === btn.dataset.s2Node);
      if (!sec || !unit || !node) return;
      const tasks = buildStage2NodeTasks(node, unit);
      SessionEngine.start({
        id: node.id,
        title: node.title,
        subtitle: `${sec.level} • ${unit.title}`,
        grammarKey: unit.grammarKey,
        tasks,
        onComplete: (res) => {
          const prev = state.pathProgress[node.id];
          state.pathProgress[node.id] = {
            status: res.stars === 3 ? 'gold' : 'done',
            stars: Math.max(prev?.stars || 0, res.stars),
            bestAcc: Math.max(prev?.bestAcc || 0, res.acc),
            updatedAt: Date.now()
          };
        }
      });
    };
  });

  if (pendingPathScrollId) {
    const targetId = pendingPathScrollId;
    pendingPathScrollId = null;
    requestAnimationFrame(() => {
      const el = document.getElementById(targetId);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }
}

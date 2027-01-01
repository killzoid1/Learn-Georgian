// ==================== COMPACT FSRS + STATE V2 & MIGRATION ====================
const DAY_MS = 24 * 60 * 60 * 1000;
const FSRS_TARGET_R = 0.9;

function createEmptySrs() {
  return { s: 0, d: 5, reps: 0, lapses: 0, due: 0, last: 0 };
}

function getRetrievability(card, now = Date.now()) {
  if (!card || !card.s || !card.last) return 0;
  const elapsedDays = Math.max(0, (now - card.last) / DAY_MS);
  return Math.pow(1 + elapsedDays / (9 * card.s), -1);
}

// rating: 1 = Again, 2 = Hard, 3 = Good, 4 = Easy
function reviewFsrsCard(card, rating, now = Date.now()) {
  const c = { ...createEmptySrs(), ...(card || {}) };
  const r = Math.max(1, Math.min(4, rating));
  if (c.reps > 0 && r > 1 && now < c.due) return c; // ещё рано, интервал не растим
  if (c.reps === 0) {
    c.s = r === 1 ? 0.35 : r === 2 ? 0.8 : r === 3 ? 1.8 : 4.0;
    c.d = Math.max(1, Math.min(10, 5.5 - (r - 2) * 0.7));
    c.reps = r === 1 ? 0 : 1;
    if (r === 1) c.lapses += 1;
  } else {
    const ret = getRetrievability(c, now);
    c.d = Math.max(1, Math.min(10, c.d + (3 - r) * 0.45));
    if (r === 1) {
      c.lapses += 1;
      c.s = Math.max(0.25, c.s * 0.3);
    } else {
      const mult = r === 2 ? 1.25 : r === 3 ? 2.1 : 3.0;
      const diffFactor = 1.3 - (c.d / 14);
      const gain = 1 + (1 - ret) * 0.6;
      c.s = Math.max(0.5, Math.min(180, c.s * mult * diffFactor * gain));
      c.reps += 1;
    }
  }
  const intervalDays = Math.max(0.15, c.s * (9 * (1 / FSRS_TARGET_R - 1)));
  c.last = now;
  c.due = now + Math.round(intervalDays * DAY_MS);
  return c;
}

function createEmptyLetterMastery() {
  return {
    seen: 0,
    ok: 0,
    err: 0,
    streak: 0,
    byType: { quiz: false, read: false, dictation: false },
    srs: createEmptySrs()
  };
}

function migrateBldSolvedKeys(rawKeys) {
  const idToKa = new Map();
  [...WORDS, ...EXTRA_WORDS, ...DICT_LIST].forEach(w => {
    if (w && w.id && w.ka) idToKa.set(w.id, w.ka.trim());
  });
  const out = new Set();
  (rawKeys || []).forEach(raw => {
    const key = String(raw || '').trim();
    if (!key) return;
    if (key.startsWith('dict_')) {
      const ka = key.slice(5).trim();
      if (ka) out.add(ka);
    } else if (idToKa.has(key)) {
      out.add(idToKa.get(key));
    } else {
      out.add(key);
    }
  });
  return out;
}

// ==================== GLOBAL STATE (v2) ====================
const state = {
  version: 2,
  score: 0,
  streak: 0,
  seenWords: new Set(['classic-ketchup']),
  bldSolved: new Set(),
  uiLang: 'ru_en',          // 'ru' | 'en' | 'ru_en'
  stage2Unlocked: false,
  alphaExamBest: 0,
  pathProgress: {},         // { [nodeId]: { status, stars, bestAcc, updatedAt } }
  letterMastery: {},        // { [ch]: { seen, ok, err, streak, byType, srs } }
  srsCards: {},             // { "word:<ka>": {...}, "tag:<tag>": {...} }
  updatedAt: 0,

  // UI state (not persisted)
  soundOn: true,
  activeMode: 'path',       // 'path' | 'trainers' | 'dictionary'
  activeTab: 'decode',      // 'decode' | 'builder' | 'quiz' | 'alphabet'
  decodeCat: 'starter',
  decodeSearch: '',
  decodeWordId: 'classic-ketchup',
  customKa: null,
  blindMode: false,
  revealedCols: new Set(),
  selectedLetterCh: null,
  bldIndex: 0,
  bldOrder: [],
  bldPlaced: [],
  bldPool: [],
  currentBuilderWord: null,
  customBuilderWord: null,
  quizMode: 'ka2ru',
  quizFilter: 'all',
  quizCurrent: null,
  quizAnswered: false,
  alphaFilter: 'all',
  alphaSelected: 'კ',
  popoverKa: '',
  lastTileId: null,
  lastTileTime: 0
};

(function loadSavedState() {
  try {
    const saved = JSON.parse(localStorage.getItem('ka_games_state') || 'null');
    if (!saved) return;
    state.score = Number(saved.score) || 0;
    state.streak = Number(saved.streak) || 0;
    if (Array.isArray(saved.seenWords)) state.seenWords = new Set(saved.seenWords);
    if (Array.isArray(saved.bldSolved)) state.bldSolved = migrateBldSolvedKeys(saved.bldSolved);
    if (saved.uiLang === 'ru' || saved.uiLang === 'en' || saved.uiLang === 'ru_en') state.uiLang = saved.uiLang;
    state.stage2Unlocked = !!saved.stage2Unlocked;
    state.alphaExamBest = Number(saved.alphaExamBest) || 0;
    if (saved.pathProgress && typeof saved.pathProgress === 'object') state.pathProgress = saved.pathProgress;
    if (saved.letterMastery && typeof saved.letterMastery === 'object') state.letterMastery = saved.letterMastery;
    if (saved.srsCards && typeof saved.srsCards === 'object') state.srsCards = saved.srsCards;
    state.updatedAt = Number(saved.updatedAt) || 0;
  } catch (e) {}
})();

function persist(skipAutoSync = false) {
  if (!skipAutoSync) state.updatedAt = Date.now();
  try {
    localStorage.setItem('ka_games_state', JSON.stringify({
      version: 2,
      score: state.score,
      streak: state.streak,
      seenWords: [...state.seenWords],
      bldSolved: [...state.bldSolved],
      uiLang: state.uiLang,
      stage2Unlocked: state.stage2Unlocked,
      alphaExamBest: state.alphaExamBest,
      pathProgress: state.pathProgress,
      letterMastery: state.letterMastery,
      srsCards: state.srsCards,
      updatedAt: state.updatedAt || Date.now()
    }));
  } catch (e) {}
  if (!skipAutoSync && typeof scheduleAutoSync === 'function') scheduleAutoSync();
}

function recordLetterResult(ch, modeType, isCorrect) {
  if (!LETTER_MAP[ch]) return;
  const m = state.letterMastery[ch] || createEmptyLetterMastery();
  m.seen += 1;
  if (isCorrect) {
    m.ok += 1;
    m.streak += 1;
    if (modeType === 'quiz' || modeType === 'read' || modeType === 'dictation') {
      m.byType[modeType] = true;
    }
  } else {
    m.err += 1;
    m.streak = 0;
  }
  m.srs = reviewFsrsCard(m.srs, isCorrect ? 3 : 1);
  state.letterMastery[ch] = m;
}

function recordWordResult(ka, isCorrect) {
  const key = `word:${canonicalWordKey(ka)}`;
  if (key === 'word:') return;
  state.srsCards[key] = reviewFsrsCard(state.srsCards[key], isCorrect ? 3 : 1);
}

function recordTagResult(tag, isCorrect) {
  if (!tag) return;
  const key = `tag:${tag}`;
  state.srsCards[key] = reviewFsrsCard(state.srsCards[key], isCorrect ? 3 : 1);
}

function getLetterMasteryPct(ch) {
  const m = state.letterMastery[ch];
  if (!m) return 0;
  const modesCount = ['quiz', 'read', 'dictation'].filter(k => m.byType && m.byType[k]).length;
  const streakPart = Math.min(3, m.streak || 0) / 3;
  const modePart = modesCount / 3;
  return Math.round((streakPart * 0.4 + modePart * 0.6) * 100);
}

function isLetterMastered(ch) {
  const m = state.letterMastery[ch];
  if (!m) return false;
  return (m.streak || 0) >= 3 && m.byType?.quiz && m.byType?.read && m.byType?.dictation;
}

function getMasteredLettersCount() {
  return LETTERS.filter(l => isLetterMastered(l.ch)).length;
}

function getDueLetters(limit = 6) {
  const now = Date.now();
  return LETTERS
    .map(l => {
      const m = state.letterMastery[l.ch];
      const due = m?.srs?.due || 0;
      const ret = m ? getRetrievability(m.srs, now) : 0;
      const isDue = m && due > 0 && due <= now;
      return { ch: l.ch, ret, isDue, seen: m?.seen || 0 };
    })
    .filter(x => x.seen > 0)
    .sort((a, b) => (b.isDue - a.isDue) || (a.ret - b.ret))
    .slice(0, limit)
    .map(x => x.ch);
}

function celebrate() {
  // Lightweight mode: heavy canvas confetti disabled for smooth mobile performance
}

function addPoints(pts) {
  state.score += pts;
  state.streak += 1;
  if (typeof updateStatsUI === 'function') updateStatsUI();
  persist();
  if (state.streak > 0 && state.streak % 5 === 0) celebrate();
}

function resetStreak() {
  state.streak = 0;
  if (typeof updateStatsUI === 'function') updateStatsUI();
  persist();
}

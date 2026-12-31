// ==================== CLOUD SYNC (Private GitHub Gist + JSON backup) ====================
const SYNC_CFG_KEY = 'ka_games_sync';
const SYNC_FILENAME = 'learn-georgian-progress.json';
let syncTimer = null;
let syncInFlight = false;

function loadSyncConfig() {
  try {
    const raw = JSON.parse(localStorage.getItem(SYNC_CFG_KEY) || 'null');
    if (!raw || typeof raw !== 'object') {
      return { token: '', gistId: '', lastSyncAt: 0, autoSync: true };
    }
    return {
      token: String(raw.token || '').trim(),
      gistId: String(raw.gistId || '').trim(),
      lastSyncAt: Number(raw.lastSyncAt) || 0,
      autoSync: raw.autoSync !== false
    };
  } catch (e) {
    return { token: '', gistId: '', lastSyncAt: 0, autoSync: true };
  }
}

let syncConfig = loadSyncConfig();

function saveSyncConfig() {
  try {
    localStorage.setItem(SYNC_CFG_KEY, JSON.stringify(syncConfig));
  } catch (e) {}
}

function isSyncConfigured() {
  return !!(syncConfig.token && syncConfig.gistId);
}

function buildSyncPayload() {
  return {
    app: 'learn-georgian-v2',
    version: 2,
    updatedAt: state.updatedAt || Date.now(),
    state: {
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
    },
    audio: typeof getAudioMixer === 'function' ? getAudioMixer() : null
  };
}

function mergePathProgress(localP, remoteP) {
  const out = { ...(localP || {}) };
  Object.entries(remoteP || {}).forEach(([id, r]) => {
    if (!r || typeof r !== 'object') return;
    const l = out[id];
    if (!l) {
      out[id] = { ...r };
      return;
    }
    const rStars = Number(r.stars) || 0;
    const lStars = Number(l.stars) || 0;
    const rAcc = Number(r.bestAcc) || 0;
    const lAcc = Number(l.bestAcc) || 0;
    const rUpd = Number(r.updatedAt) || 0;
    const lUpd = Number(l.updatedAt) || 0;
    if (rStars > lStars || (rStars === lStars && rAcc > lAcc) || (rStars === lStars && rAcc === lAcc && rUpd > lUpd)) {
      out[id] = { ...l, ...r };
    }
  });
  return out;
}

function mergeLetterMastery(localM, remoteM) {
  const out = { ...(localM || {}) };
  Object.entries(remoteM || {}).forEach(([ch, r]) => {
    if (!r || typeof r !== 'object') return;
    const l = out[ch];
    if (!l) {
      out[ch] = { ...r, byType: { ...(r.byType || {}) }, srs: { ...(r.srs || {}) } };
      return;
    }
    const rLast = Number(r.srs?.last) || 0;
    const lLast = Number(l.srs?.last) || 0;
    const pick = (Number(r.seen) || 0) > (Number(l.seen) || 0) ? r : l;
    out[ch] = {
      ...pick,
      seen: Math.max(Number(l.seen) || 0, Number(r.seen) || 0),
      ok: Math.max(Number(l.ok) || 0, Number(r.ok) || 0),
      byType: {
        quiz: !!(l.byType?.quiz || r.byType?.quiz),
        read: !!(l.byType?.read || r.byType?.read),
        dictation: !!(l.byType?.dictation || r.byType?.dictation)
      },
      srs: rLast > lLast ? { ...(r.srs || {}) } : { ...(l.srs || {}) }
    };
  });
  return out;
}

function mergeSrsCards(localC, remoteC) {
  const out = { ...(localC || {}) };
  Object.entries(remoteC || {}).forEach(([k, r]) => {
    if (!r || typeof r !== 'object') return;
    const l = out[k];
    if (!l || (Number(r.last) || 0) > (Number(l.last) || 0)) {
      out[k] = { ...r };
    }
  });
  return out;
}

function mergeSyncPayloads(localPayload, remotePayload) {
  const l = localPayload?.state || localPayload || {};
  const r = remotePayload?.state || remotePayload || {};
  const lUpd = Number(localPayload?.updatedAt || l.updatedAt) || 0;
  const rUpd = Number(remotePayload?.updatedAt || r.updatedAt) || 0;
  const remoteNewer = rUpd > lUpd;

  const mergedState = {
    version: 2,
    score: Math.max(Number(l.score) || 0, Number(r.score) || 0),
    streak: remoteNewer ? (Number(r.streak) || 0) : (Number(l.streak) || 0),
    seenWords: [...new Set([...(Array.isArray(l.seenWords) ? l.seenWords : []), ...(Array.isArray(r.seenWords) ? r.seenWords : [])])],
    bldSolved: [...new Set([
      ...migrateBldSolvedKeys(Array.isArray(l.bldSolved) ? l.bldSolved : []),
      ...migrateBldSolvedKeys(Array.isArray(r.bldSolved) ? r.bldSolved : [])
    ])],
    uiLang: remoteNewer
      ? ((r.uiLang === 'ru' || r.uiLang === 'en' || r.uiLang === 'ru_en') ? r.uiLang : (l.uiLang || 'ru_en'))
      : ((l.uiLang === 'ru' || l.uiLang === 'en' || l.uiLang === 'ru_en') ? l.uiLang : (r.uiLang || 'ru_en')),
    stage2Unlocked: !!(l.stage2Unlocked || r.stage2Unlocked),
    alphaExamBest: Math.max(Number(l.alphaExamBest) || 0, Number(r.alphaExamBest) || 0),
    pathProgress: mergePathProgress(l.pathProgress, r.pathProgress),
    letterMastery: mergeLetterMastery(l.letterMastery, r.letterMastery),
    srsCards: mergeSrsCards(l.srsCards, r.srsCards),
    updatedAt: Math.max(lUpd, rUpd, Date.now())
  };

  const mergedAudio = remoteNewer
    ? (remotePayload?.audio || localPayload?.audio || null)
    : (localPayload?.audio || remotePayload?.audio || null);

  return {
    app: 'learn-georgian-v2',
    version: 2,
    updatedAt: mergedState.updatedAt,
    state: mergedState,
    audio: mergedAudio
  };
}

function applyMergedPayload(payload) {
  if (!payload || !payload.state) return;
  const s = payload.state;
  state.score = Number(s.score) || 0;
  state.streak = Number(s.streak) || 0;
  state.seenWords = new Set(Array.isArray(s.seenWords) ? s.seenWords : []);
  state.bldSolved = new Set(Array.isArray(s.bldSolved) ? s.bldSolved : []);
  if (s.uiLang === 'ru' || s.uiLang === 'en' || s.uiLang === 'ru_en') state.uiLang = s.uiLang;
  state.stage2Unlocked = !!s.stage2Unlocked;
  state.alphaExamBest = Number(s.alphaExamBest) || 0;
  state.pathProgress = s.pathProgress && typeof s.pathProgress === 'object' ? s.pathProgress : {};
  state.letterMastery = s.letterMastery && typeof s.letterMastery === 'object' ? s.letterMastery : {};
  state.srsCards = s.srsCards && typeof s.srsCards === 'object' ? s.srsCards : {};
  state.updatedAt = Number(s.updatedAt || payload.updatedAt) || Date.now();

  if (payload.audio && typeof setAudioMixer === 'function') {
    setAudioMixer(payload.audio);
  }
  persist(true);

  if (typeof updateStatsUI === 'function') updateStatsUI();
  const langSel = document.getElementById('uiLangSelect');
  if (langSel) langSel.value = state.uiLang;
  if (state.activeMode === 'path' && typeof renderPathUI === 'function') renderPathUI();
  if (state.activeMode === 'trainers' && state.activeTab === 'alphabet' && typeof renderAlphabet === 'function') renderAlphabet();
  if (state.activeMode === 'dictionary' && typeof renderDictionary === 'function') renderDictionary();
}

function explainGistError(status, fallback) {
  if (status === 401) return 'Ошибка 401: неверный токен или не выдано право gist.';
  if (status === 403) return 'Ошибка 403: доступ запрещён или превышен лимит запросов GitHub.';
  if (status === 404) return 'Ошибка 404: Gist не найден. Проверь Gist ID.';
  return fallback || `Ошибка GitHub API (${status})`;
}

async function gistFetch(url, options, token) {
  const res = await fetch(url, {
    ...options,
    headers: {
      'Accept': 'application/vnd.github+json',
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
      ...(options.headers || {})
    }
  });
  if (!res.ok) {
    throw new Error(explainGistError(res.status));
  }
  return res.json();
}

async function syncCreateGist(token) {
  const cleanToken = String(token || '').trim();
  if (!cleanToken) throw new Error('Введи GitHub Token с правом gist.');
  const payload = buildSyncPayload();
  const data = await gistFetch('https://api.github.com/gists', {
    method: 'POST',
    body: JSON.stringify({
      description: 'Learn-Georgian v2 progress sync (private)',
      public: false,
      files: {
        [SYNC_FILENAME]: { content: JSON.stringify(payload, null, 2) }
      }
    })
  }, cleanToken);
  syncConfig.token = cleanToken;
  syncConfig.gistId = data.id;
  syncConfig.lastSyncAt = Date.now();
  saveSyncConfig();
  return data.id;
}

async function syncNow(opts = {}) {
  const token = String(opts.token !== undefined ? opts.token : syncConfig.token).trim();
  const gistId = String(opts.gistId !== undefined ? opts.gistId : syncConfig.gistId).trim();
  if (!token || !gistId) throw new Error('Нужны GitHub Token и Gist ID.');
  if (syncInFlight) return null;
  syncInFlight = true;
  try {
    const gist = await gistFetch(`https://api.github.com/gists/${encodeURIComponent(gistId)}`, { method: 'GET' }, token);
    const fileObj = gist.files && (gist.files[SYNC_FILENAME] || Object.values(gist.files)[0]);
    let remotePayload = null;
    if (fileObj && fileObj.content) {
      try { remotePayload = JSON.parse(fileObj.content); } catch (e) {}
    } else if (fileObj && fileObj.raw_url) {
      const rawRes = await fetch(fileObj.raw_url);
      if (rawRes.ok) {
        try { remotePayload = await rawRes.json(); } catch (e) {}
      }
    }

    const merged = remotePayload ? mergeSyncPayloads(buildSyncPayload(), remotePayload) : buildSyncPayload();
    applyMergedPayload(merged);

    await gistFetch(`https://api.github.com/gists/${encodeURIComponent(gistId)}`, {
      method: 'PATCH',
      body: JSON.stringify({
        files: {
          [SYNC_FILENAME]: { content: JSON.stringify(merged, null, 2) }
        }
      })
    }, token);

    syncConfig.token = token;
    syncConfig.gistId = gistId;
    syncConfig.lastSyncAt = Date.now();
    saveSyncConfig();
    return merged;
  } finally {
    syncInFlight = false;
  }
}

function scheduleAutoSync() {
  if (!isSyncConfigured() || !syncConfig.autoSync) return;
  if (syncTimer) clearTimeout(syncTimer);
  syncTimer = setTimeout(() => {
    syncNow().then(() => {
      updateSyncBadge();
    }).catch(() => {});
  }, 2500);
}

function formatSyncTime(ts) {
  if (!ts) return 'ещё не было';
  try {
    return new Date(ts).toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
  } catch (e) {
    return new Date(ts).toLocaleString();
  }
}

function updateSyncBadge() {
  const dot = document.getElementById('syncStatusDot');
  const badge = document.getElementById('syncBadgeText');
  if (dot) dot.classList.toggle('hidden', !isSyncConfigured());
  if (badge) {
    if (isSyncConfigured()) {
      badge.textContent = `Подключено • ${formatSyncTime(syncConfig.lastSyncAt)}`;
      badge.className = 'text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200';
    } else {
      badge.textContent = 'Не подключено';
      badge.className = 'text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#f5f1ec] text-[#6b6158]';
    }
  }
}

function setSyncMessage(msg, isError = false) {
  const el = document.getElementById('syncStatusMsg');
  if (!el) return;
  if (!msg) { el.classList.add('hidden'); el.textContent = ''; return; }
  el.textContent = msg;
  el.className = isError
    ? 'text-xs font-semibold rounded-xl px-3 py-2 bg-red-50 border border-red-200 text-red-800'
    : 'text-xs font-semibold rounded-xl px-3 py-2 bg-emerald-50 border border-emerald-200 text-emerald-800';
  el.classList.remove('hidden');
}

function initSyncUI() {
  const openBtn = document.getElementById('syncOpenBtn');
  const modal = document.getElementById('syncModal');
  const closeBtn = document.getElementById('syncCloseBtn');
  const tokenInp = document.getElementById('syncTokenInput');
  const gistInp = document.getElementById('syncGistIdInput');
  const autoChk = document.getElementById('syncAutoToggle');
  const createBtn = document.getElementById('syncCreateBtn');
  const nowBtn = document.getElementById('syncNowBtn');
  const disconnectBtn = document.getElementById('syncDisconnectBtn');
  const exportBtn = document.getElementById('syncExportBtn');
  const importInp = document.getElementById('syncImportInput');

  if (!openBtn || !modal) return;

  const refreshInputs = () => {
    if (tokenInp) tokenInp.value = syncConfig.token;
    if (gistInp) gistInp.value = syncConfig.gistId;
    if (autoChk) autoChk.checked = syncConfig.autoSync;
    if (disconnectBtn) disconnectBtn.classList.toggle('hidden', !isSyncConfigured());
    updateSyncBadge();
  };

  const setOpen = (open) => {
    modal.classList.toggle('hidden', !open);
    if (open) {
      refreshInputs();
      setSyncMessage('');
    }
  };

  openBtn.onclick = () => { playChime('tap'); setOpen(true); };
  if (closeBtn) closeBtn.onclick = () => setOpen(false);
  modal.onclick = (e) => { if (e.target === modal) setOpen(false); };
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) setOpen(false);
  });

  if (autoChk) {
    autoChk.onchange = () => {
      syncConfig.autoSync = autoChk.checked;
      saveSyncConfig();
    };
  }

  if (createBtn) {
    createBtn.onclick = async () => {
      setSyncMessage('Создаю приватный Gist…');
      createBtn.disabled = true;
      try {
        const id = await syncCreateGist(tokenInp ? tokenInp.value : '');
        refreshInputs();
        setSyncMessage(`Готово! Приватный Gist создан: ${id}. Скопируй этот ID на второе устройство.`);
      } catch (err) {
        setSyncMessage(err.message || 'Не удалось создать Gist.', true);
      } finally {
        createBtn.disabled = false;
      }
    };
  }

  if (nowBtn) {
    nowBtn.onclick = async () => {
      setSyncMessage('Синхронизирую…');
      nowBtn.disabled = true;
      try {
        await syncNow({
          token: tokenInp ? tokenInp.value : '',
          gistId: gistInp ? gistInp.value : ''
        });
        refreshInputs();
        setSyncMessage('Синхронизация завершена! Прогресс объединён и сохранён.');
      } catch (err) {
        setSyncMessage(err.message || 'Ошибка синхронизации.', true);
      } finally {
        nowBtn.disabled = false;
      }
    };
  }

  if (disconnectBtn) {
    disconnectBtn.onclick = () => {
      syncConfig = { token: '', gistId: '', lastSyncAt: 0, autoSync: true };
      saveSyncConfig();
      refreshInputs();
      setSyncMessage('Синхронизация отключена (локальный прогресс сохранён).');
    };
  }

  if (exportBtn) {
    exportBtn.onclick = () => {
      const payload = JSON.stringify(buildSyncPayload(), null, 2);
      const blob = new Blob([payload], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `learn-georgian-backup-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      setSyncMessage('Резервная копия JSON скачана.');
    };
  }

  if (importInp) {
    importInp.onchange = async () => {
      const file = importInp.files && importInp.files[0];
      if (!file) return;
      try {
        const text = await file.text();
        const remote = JSON.parse(text);
        const merged = mergeSyncPayloads(buildSyncPayload(), remote);
        applyMergedPayload(merged);
        setSyncMessage('Прогресс из файла объединён и загружен!');
      } catch (err) {
        setSyncMessage('Не удалось прочитать JSON-файл.', true);
      } finally {
        importInp.value = '';
      }
    };
  }

  refreshInputs();

  // Pull & merge quietly on startup if configured
  if (isSyncConfigured() && syncConfig.autoSync) {
    syncNow().then(() => updateSyncBadge()).catch(() => {});
  }
}

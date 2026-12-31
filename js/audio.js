// ==================== AUDIO ENGINE (Local MP3 + Map cache + playbackRate + Mixer + graceful fallback) ====================
const AUDIO_MIXER_KEY = 'ka_games_audio';
const DEFAULT_AUDIO_MIXER = {
  enabled: true,
  voice: 0.9,
  ui: 0.45,
  correct: 0.5,
  wrong: 0.5
};

function clampVol(v, fallback) {
  const n = Number(v);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(0, Math.min(1, n));
}

function loadAudioMixer() {
  try {
    const raw = JSON.parse(localStorage.getItem(AUDIO_MIXER_KEY) || 'null');
    if (!raw || typeof raw !== 'object') return { ...DEFAULT_AUDIO_MIXER };
    return {
      enabled: raw.enabled !== false,
      voice: clampVol(raw.voice, DEFAULT_AUDIO_MIXER.voice),
      ui: clampVol(raw.ui, DEFAULT_AUDIO_MIXER.ui),
      correct: clampVol(raw.correct, DEFAULT_AUDIO_MIXER.correct),
      wrong: clampVol(raw.wrong, DEFAULT_AUDIO_MIXER.wrong)
    };
  } catch (e) {
    return { ...DEFAULT_AUDIO_MIXER };
  }
}

const audioMixer = loadAudioMixer();

function saveAudioMixer() {
  try {
    localStorage.setItem(AUDIO_MIXER_KEY, JSON.stringify(audioMixer));
  } catch (e) {}
}

function isAudioEnabled() {
  if (!audioMixer.enabled) return false;
  if (typeof state !== 'undefined' && state.soundOn === false) return false;
  return true;
}

function getAudioMixer() {
  return { ...audioMixer };
}

function setAudioMixer(patch) {
  if (!patch || typeof patch !== 'object') return getAudioMixer();
  if (typeof patch.enabled === 'boolean') {
    audioMixer.enabled = patch.enabled;
    if (typeof state !== 'undefined') state.soundOn = patch.enabled;
    if (!patch.enabled) stopCurrentAudio();
  }
  if ('voice' in patch) {
    audioMixer.voice = clampVol(patch.voice, audioMixer.voice);
    if (currentAudio) {
      try { currentAudio.volume = audioMixer.voice; } catch (e) {}
    }
  }
  if ('ui' in patch) audioMixer.ui = clampVol(patch.ui, audioMixer.ui);
  if ('correct' in patch) audioMixer.correct = clampVol(patch.correct, audioMixer.correct);
  if ('wrong' in patch) audioMixer.wrong = clampVol(patch.wrong, audioMixer.wrong);
  saveAudioMixer();
  return getAudioMixer();
}

function resetAudioMixer() {
  return setAudioMixer({ ...DEFAULT_AUDIO_MIXER });
}

let currentAudio = null;
let audioCtx = null;
const audioCache = new Map();

function getCtx() {
  if (!audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) audioCtx = new AC();
  }
  if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
  return audioCtx;
}

function stopCurrentAudio() {
  if (currentAudio) {
    try {
      currentAudio.pause();
      currentAudio.currentTime = 0;
    } catch (e) {}
    currentAudio = null;
  }
  if (window.speechSynthesis) {
    try { window.speechSynthesis.cancel(); } catch (e) {}
  }
}

function getCachedAudio(path) {
  let audio = audioCache.get(path);
  if (!audio) {
    audio = new Audio(path);
    audio.preload = 'auto';
    audioCache.set(path, audio);
  }
  return audio;
}

function preloadAudioPaths(paths) {
  if (!Array.isArray(paths)) return;
  paths.slice(0, 10).forEach(p => {
    if (!p || audioCache.has(p)) return;
    try {
      const a = new Audio(p);
      a.preload = 'auto';
      audioCache.set(p, a);
    } catch (e) {}
  });
}

function playChime(type) {
  if (!isAudioEnabled()) return;
  const channelVol = type === 'tap' ? audioMixer.ui
    : type === 'ok' ? audioMixer.correct
    : type === 'err' ? audioMixer.wrong
    : 0;
  if (channelVol <= 0) return;

  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.connect(gain);
  gain.connect(ctx.destination);

  if (type === 'tap') {
    osc.type = 'sine';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(660, now + 0.05);
    gain.gain.setValueAtTime(0.05 * channelVol, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
    osc.start(now); osc.stop(now + 0.08);
  } else if (type === 'ok') {
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(523.25, now);
    osc.frequency.setValueAtTime(659.25, now + 0.08);
    osc.frequency.setValueAtTime(783.99, now + 0.16);
    gain.gain.setValueAtTime(0.09 * channelVol, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
    osc.start(now); osc.stop(now + 0.32);
  } else if (type === 'err') {
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(210, now);
    osc.frequency.exponentialRampToValueAtTime(150, now + 0.15);
    gain.gain.setValueAtTime(0.06 * channelVol, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.17);
    osc.start(now); osc.stop(now + 0.18);
  }
}

function playFile(path, onFail, rate = 1) {
  if (!isAudioEnabled() || audioMixer.voice <= 0) return;
  stopCurrentAudio();
  const audio = getCachedAudio(path);
  audio.onended = null;
  audio.onerror = () => { if (onFail) onFail(); };
  try { audio.currentTime = 0; } catch (e) {}
  audio.volume = audioMixer.voice;
  audio.playbackRate = rate;
  currentAudio = audio;
  audio.play().catch(() => { if (onFail) onFail(); });
}

function speakLetter(ch, rate = 1) {
  if (!isAudioEnabled() || audioMixer.voice <= 0) return;
  const info = LETTER_MAP[ch];
  if (!info) return;
  const num = String(info.idx).padStart(2, '0');
  playFile(`audio/letters/l${num}.mp3`, () => playChime('tap'), rate);
}

function speakWord(kaText, rate = 1, onDone = null) {
  if (!isAudioEnabled() || audioMixer.voice <= 0) return;
  const clean = String(kaText || '').trim().replace(/[?!.,;:()«»"']/g, '');
  const entry = WORD_DICT[clean];
  if (hasWordAudio(entry)) {
    stopCurrentAudio();
    const audio = getCachedAudio(`audio/words/${entry.id}.mp3`);
    audio.onended = () => { if (onDone) onDone(); };
    audio.onerror = () => speakLettersSequence(clean, rate, onDone);
    try { audio.currentTime = 0; } catch (e) {}
    audio.volume = audioMixer.voice;
    audio.playbackRate = rate;
    currentAudio = audio;
    audio.play().catch(() => speakLettersSequence(clean, rate, onDone));
    return;
  }
  if (window.speechSynthesis) {
    const voices = window.speechSynthesis.getVoices() || [];
    const kaVoice = voices.find(v => (v.lang || '').toLowerCase().startsWith('ka'));
    if (kaVoice) {
      stopCurrentAudio();
      const u = new SpeechSynthesisUtterance(clean);
      u.voice = kaVoice;
      u.lang = 'ka-GE';
      u.volume = audioMixer.voice;
      u.rate = rate < 1 ? 0.65 : 0.85;
      u.onend = () => { if (onDone) onDone(); };
      window.speechSynthesis.speak(u);
      return;
    }
  }
  speakLettersSequence(clean, rate, onDone);
}

function speakLettersSequence(text, rate = 1, onDone = null) {
  const chars = [...String(text || '')].filter(c => LETTER_MAP[c]).slice(0, 12);
  if (!chars.length) { playChime('tap'); if (onDone) onDone(); return; }
  stopCurrentAudio();
  let i = 0;
  const step = () => {
    if (!isAudioEnabled() || audioMixer.voice <= 0 || i >= chars.length) {
      if (onDone) onDone();
      return;
    }
    const info = LETTER_MAP[chars[i++]];
    const num = String(info.idx).padStart(2, '0');
    const a = getCachedAudio(`audio/letters/l${num}.mp3`);
    try { a.currentTime = 0; } catch (e) {}
    a.volume = audioMixer.voice;
    a.playbackRate = rate;
    currentAudio = a;
    a.onended = () => setTimeout(step, rate < 1 ? 140 : 80);
    a.onerror = () => setTimeout(step, rate < 1 ? 140 : 80);
    a.play().catch(() => { if (onDone) onDone(); });
  };
  step();
}

// Stage 2 sentence audio: audio/sentences/<id>.mp3 -> exact word MP3 -> Web Speech ka-GE -> word-by-word MP3s
function speakSentence(sentenceObjOrKa, rate = 1, onStatus = null) {
  if (!isAudioEnabled() || audioMixer.voice <= 0) return;
  const isObj = sentenceObjOrKa && typeof sentenceObjOrKa === 'object';
  const ka = (isObj ? sentenceObjOrKa.ka : String(sentenceObjOrKa || '')).trim();
  const audioPath = isObj ? sentenceObjOrKa.audio : null;

  const fallbackWordByWord = () => {
    const cleanWords = ka.split(/\s+/).map(w => w.replace(/[?!.,;:()«»"']/g, '')).filter(Boolean);
    const mp3Paths = cleanWords.map(w => {
      const e = WORD_DICT[w];
      return hasWordAudio(e) ? `audio/words/${e.id}.mp3` : null;
    }).filter(Boolean);
    if (onStatus) onStatus('fallback');
    if (window.speechSynthesis) {
      const voices = window.speechSynthesis.getVoices() || [];
      const kaVoice = voices.find(v => (v.lang || '').toLowerCase().startsWith('ka'));
      if (kaVoice) {
        stopCurrentAudio();
        const u = new SpeechSynthesisUtterance(ka);
        u.voice = kaVoice;
        u.lang = 'ka-GE';
        u.volume = audioMixer.voice;
        u.rate = rate < 1 ? 0.65 : 0.85;
        window.speechSynthesis.speak(u);
        return;
      }
    }
    if (!mp3Paths.length) {
      speakLettersSequence(ka, rate);
      return;
    }
    stopCurrentAudio();
    let idx = 0;
    const next = () => {
      if (!isAudioEnabled() || audioMixer.voice <= 0 || idx >= mp3Paths.length) return;
      const a = getCachedAudio(mp3Paths[idx++]);
      try { a.currentTime = 0; } catch (e) {}
      a.volume = audioMixer.voice;
      a.playbackRate = rate;
      currentAudio = a;
      a.onended = () => setTimeout(next, rate < 1 ? 190 : 120);
      a.onerror = () => setTimeout(next, 120);
      a.play().catch(() => {});
    };
    next();
  };

  if (audioPath) {
    playFile(audioPath, fallbackWordByWord, rate);
    return;
  }
  const cleanWhole = ka.replace(/[?!.,;:()«»"']/g, '');
  if (hasWordAudio(WORD_DICT[cleanWhole])) {
    speakWord(cleanWhole, rate);
    return;
  }
  fallbackWordByWord();
}

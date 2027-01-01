// Everything is stored on this device in localStorage. No account, no server.
// Each language has its own progress; French keeps the key it always had.
import { LANG, LANGS, storageKey, setLang } from './lang.js';

const KEY = storageKey(LANG.code);

function defaults() {
  return {
    onboarded: false,
    settings: {
      newPerDay: 10,
      retention: 0.9,
      autoplay: true,
      production: true,
      typeAnswers: false,
      accent: LANG.accents[0][0],
      showRom: true,
      voice: '',
      rate: 0.95,
      lenientAccents: true,
      extraWords: false,
    },
    lessons: {},    // lesson id -> { done, at, score } or { open: true }
    cards: {},      // id -> card
    custom: [],     // sentence/word cards the learner saved
    nextNew: 0,     // pointer into VOCAB for the next new word
    log: {},        // 'YYYY-MM-DD' -> { rev, newR, newP, scenes, practice, minutes }
    scenes: {},     // scene id -> { done: true, score, at }
    readings: {},   // reading id -> { score, at }
    best: { rain: 0, gender: 0 },
    created: Date.now(),
  };
}

function merge(base, saved) {
  if (!saved || typeof saved !== 'object') return base;
  const out = { ...base, ...saved };
  out.settings = { ...base.settings, ...(saved.settings || {}) };
  out.best = { ...base.best, ...(saved.best || {}) };
  out.lessons = { ...(saved.lessons || {}) };
  return out;
}

function load() {
  try { return merge(defaults(), JSON.parse(localStorage.getItem(KEY))); }
  catch { return defaults(); }
}

export let state = load();

export function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); }
  catch (e) { console.warn('Could not save', e); }
}

export function replaceState(next) {
  state = merge(defaults(), next);
  save();
}

/** Everything on this device, every language included, as one backup. */
export function backupAll() {
  save();
  const langs = {};
  for (const l of LANGS) { const raw = localStorage.getItem(storageKey(l.code)); if (raw) langs[l.code] = JSON.parse(raw); }
  return { app: 'petit-a-petit', v: 2, lang: LANG.code, langs };
}

/** Restores a backup. Backups made before the app had other languages hold French only. */
export function restoreAll(data) {
  const langs = data?.langs || (data?.cards && data?.settings ? { fr: data } : null);
  const ok = langs && Object.entries(langs).filter(([c, s]) => LANGS.some((l) => l.code === c) && s?.cards && s?.settings);
  if (!ok?.length) throw new Error('not a backup');
  for (const [c, s] of ok) localStorage.setItem(storageKey(c), JSON.stringify(s));
  const go = ok.find(([c]) => c === data.lang) || ok[0];
  setLang(go[0]);
}

/** Lessons finished in a language you aren't currently in, for the language list. */
export function progressIn(code) {
  try {
    const s = code === LANG.code ? state : JSON.parse(localStorage.getItem(storageKey(code)));
    return s?.onboarded ? { lessons: Object.values(s.lessons || {}).filter((l) => l.done).length } : null;
  } catch { return null; }
}

export function resetAll() {
  localStorage.removeItem(KEY);
  state = defaults();
}

// A "day" rolls over at 4 a.m., so late-night study counts for the day you started.
const ROLLOVER_H = 4;
export function dayKey(t = Date.now()) {
  const d = new Date(t - ROLLOVER_H * 3600e3);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
export function endOfDay(t = Date.now()) {
  const d = new Date(t - ROLLOVER_H * 3600e3);
  d.setHours(0, 0, 0, 0);
  return d.getTime() + 24 * 3600e3 + ROLLOVER_H * 3600e3;
}

export function todayLog() {
  const k = dayKey();
  if (!state.log[k]) state.log[k] = { rev: 0, newR: 0, newP: 0, scenes: 0, practice: 0 };
  return state.log[k];
}

export function bump(field, n = 1) {
  const l = todayLog();
  l[field] = (l[field] || 0) + n;
  save();
}

/** Days in a row with any study. One rest day in a row doesn't break it. */
export function streak() {
  const active = (k) => {
    const l = state.log[k];
    return l && (l.rev || l.newR || l.scenes || l.practice || l.lessons || l.reading);
  };
  let count = 0;
  let gap = 0;
  const t0 = Date.now();
  for (let i = 0; i < 1000; i++) {
    const k = dayKey(t0 - i * 864e5);
    if (active(k)) { count++; gap = 0; }
    else if (i === 0) continue; // today isn't done yet: don't break the streak
    else if (++gap > 1) break;
  }
  return count;
}

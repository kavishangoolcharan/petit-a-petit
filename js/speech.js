// Audio: single words and fixed phrases play real recordings by native speakers
// (Wiktionary / Lingua Libre, via Wikimedia Commons). Sentences use the phone's
// own French text-to-speech voice, which works offline once a French voice is installed.
import { state } from './store.js';
import { AUDIO, AUDIO_BASE, SPEAKERS } from './data/audio.js';

const synth = 'speechSynthesis' in window ? window.speechSynthesis : null;
let voices = [];
let allVoiceCount = 0;
let current = null; // keep a reference so Chrome doesn't garbage-collect the utterance
const listeners = new Set();
let missingVoiceHandler = null;
let warnedMissing = false;

function loadVoices() {
  if (!synth) return;
  const all = synth.getVoices();
  allVoiceCount = all.length;
  voices = all.filter((v) => /^fr([-_]|$)/i.test(v.lang));
  listeners.forEach((fn) => fn(voices));
}

/** Called once when the phone has voices but none of them is French. */
export const onMissingVoice = (fn) => { missingVoiceHandler = fn; };

// ---- native recordings ---------------------------------------------------------
const recKey = (text) => text.toLowerCase().replace(/[’‘]/g, "'").replace(/[«»"“”]/g, '').replace(/[.!?…,;:]+$/, '').trim();

/** The native recording for a word or short phrase, in your chosen accent when there is one. */
export function recordingFor(text) {
  const e = AUDIO[recKey(text)];
  if (!e) return null;
  const order = state.settings.accent === 'fr-CA' ? ['ca', 'fr', 'xx'] : ['fr', 'ca', 'xx'];
  for (const k of order) {
    if (!e[k]) continue;
    const [hash, file, p] = e[k];
    const [who, where, license] = SPEAKERS[p];
    return { url: `${AUDIO_BASE}${hash}/${file}/${file}.mp3`, who, where, license, accent: k };
  }
  return null;
}

const audioEl = typeof Audio !== 'undefined' ? new Audio() : null;
const blobUrls = new Map();
let playToken = 0;

// iPhones only let audio play after a tap. Playing a tiny silent clip on the first tap
// unlocks the shared audio element for every later recording.
function silentWav() {
  const n = 400;
  const b = new ArrayBuffer(44 + n * 2);
  const v = new DataView(b);
  const w = (o, s) => [...s].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)));
  w(0, 'RIFF'); v.setUint32(4, 36 + n * 2, true); w(8, 'WAVE'); w(12, 'fmt ');
  v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
  v.setUint32(24, 8000, true); v.setUint32(28, 16000, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true);
  w(36, 'data'); v.setUint32(40, n * 2, true);
  return URL.createObjectURL(new Blob([b], { type: 'audio/wav' }));
}
if (audioEl) {
  const unlock = () => {
    audioEl.src = silentWav();
    audioEl.play().catch(() => { /* not allowed yet */ });
    document.removeEventListener('pointerdown', unlock, true);
  };
  document.addEventListener('pointerdown', unlock, true);
}

// Recordings are saved on the phone after the first play, so they work offline afterwards.
async function blobFor(url) {
  if (blobUrls.has(url)) return blobUrls.get(url);
  let res = null;
  const cache = 'caches' in window ? await caches.open('pap-audio') : null;
  if (cache) res = await cache.match(url);
  if (!res) {
    res = await fetch(url, { mode: 'cors' });
    if (!res.ok) throw new Error(`audio ${res.status}`);
    if (cache) cache.put(url, res.clone()).catch(() => { /* storage full */ });
  }
  const obj = URL.createObjectURL(await res.blob());
  blobUrls.set(url, obj);
  return obj;
}

async function playRecording(rec, opts) {
  const my = ++playToken;
  const src = await blobFor(rec.url);
  if (my !== playToken) return;
  audioEl.onended = () => { if (my === playToken) opts.onend?.(); };
  audioEl.src = src;
  audioEl.playbackRate = opts.rate && opts.rate < 0.9 ? 0.75 : 1;
  await audioEl.play();
}

/**
 * Say French aloud: a native recording when one exists for this word or phrase,
 * otherwise the phone's voice. Returns the recording used (for credits), or null.
 */
export function say(text, opts = {}) {
  const rec = audioEl ? recordingFor(text) : null;
  if (!rec) { speak(text, opts); return null; }
  stopSpeaking();
  playRecording(rec, opts).catch(() => speak(text, opts));
  return rec;
}
if (synth) {
  loadVoices();
  synth.addEventListener?.('voiceschanged', loadVoices);
}

export const canSpeak = !!synth;
export const frVoices = () => voices;
export const onVoices = (fn) => { listeners.add(fn); return () => listeners.delete(fn); };

const FEMALE = /(amélie|amelie|audrey|aurélie|aurelie|marie|virginie|julie|céline|celine|denise|hortense|sylvie|chantal|caroline|ariane|eloise|élise|elise|brigitte|charlotte|coralie|jacqueline|joséphine|josephine|yvette|vivienne|female|femme)/i;
const MALE = /(thomas|nicolas|daniel|paul|henri|claude|jacques|guillaume|antoine|jean|rémi|remi|alain|jérôme|jerome|maurice|yves|fabrice|thierry|male|homme)/i;
const guessGender = (name) => (FEMALE.test(name) ? 'f' : MALE.test(name) ? 'm' : '');
const langOf = (v) => v.lang.replace('_', '-').toLowerCase();

export function pickVoice(gender) {
  if (!voices.length) return null;
  const s = state.settings;
  const chosen = s.voice ? voices.find((v) => v.voiceURI === s.voice) : null;
  const sameAccent = voices.filter((v) => langOf(v).startsWith(s.accent.toLowerCase()));
  const pool = sameAccent.length ? sameAccent : voices;
  const ranked = [...pool].sort((a, b) => quality(b) - quality(a));
  if (gender) {
    // Prefer the chosen voice when it matches; otherwise the best voice of that gender.
    if (chosen && guessGender(chosen.name) === gender) return chosen;
    const g = ranked.find((v) => guessGender(v.name) === gender);
    if (g) return g;
  }
  return chosen || ranked[0];
}

// Higher-quality voices sound far more natural: Apple "Premium"/"Enhanced",
// Microsoft "Natural"/"Neural", Google's network voices.
function quality(v) {
  const id = `${v.name} ${v.voiceURI}`;
  let q = 0;
  if (/premium/i.test(id)) q += 4;
  if (/enhanced|natural|neural/i.test(id)) q += 3;
  if (/google/i.test(id)) q += 2;
  if (v.localService) q += 1;
  if (/compact|eloquence|espeak/i.test(id)) q -= 3;
  return q;
}

export const voiceQuality = (v) => (quality(v) >= 3 ? 'high' : quality(v) >= 1 ? 'standard' : 'basic');

/**
 * Speak French text. Options: rate, pitch, gender ('m'/'f' for scene characters),
 * onboundary(charIndex), onend(), onstart().
 */
export function speak(text, opts = {}) {
  if (!synth) { opts.onend?.(); return null; }
  playToken++;
  audioEl?.pause();
  synth.cancel();
  if (allVoiceCount && !voices.length && !warnedMissing) { warnedMissing = true; missingVoiceHandler?.(); }
  const u = new SpeechSynthesisUtterance(text);
  const v = pickVoice(opts.gender);
  if (v) { u.voice = v; u.lang = v.lang; } else u.lang = state.settings.accent;
  u.rate = opts.rate ?? state.settings.rate;
  // If we couldn't find a voice of the right gender, shift pitch so characters still sound different.
  const genderMatched = v && opts.gender && guessGender(v.name) === opts.gender;
  u.pitch = genderMatched ? 1 : (opts.pitch ?? 1);
  // Some engines never fire "end" (a known Chrome bug, or no voice installed).
  // A generous watchdog makes sure scenes keep moving anyway.
  let ended = false;
  const finish = () => {
    if (ended) return;
    ended = true;
    clearTimeout(watchdog);
    if (current === u) current = null;
    opts.onend?.();
  };
  const watchdog = setTimeout(() => { if (current === u) finish(); }, (text.length * 110) / u.rate + 2500);
  u.onstart = () => opts.onstart?.();
  u.onboundary = (e) => { if (e.name === 'word' || e.charIndex != null) opts.onboundary?.(e.charIndex); };
  u.onend = finish;
  u.onerror = (e) => {
    if (e.error === 'interrupted' || e.error === 'canceled') { ended = true; clearTimeout(watchdog); return; }
    finish();
  };
  current = u;
  synth.speak(u);
  return u;
}

export function stopSpeaking() {
  current = null;
  playToken++;
  audioEl?.pause();
  synth?.cancel();
}

export const slowRate = () => Math.max(0.5, state.settings.rate - 0.3);

// ---- speech recognition (for speaking practice) ---------------------------
const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
export const canListen = !!Recognition;
let rec = null;

/** Listens for one phrase. Resolves with alternative transcripts (best first). */
export function listen() {
  return new Promise((resolve, reject) => {
    if (!Recognition) { reject(new Error('unsupported')); return; }
    stopSpeaking();
    rec = new Recognition();
    rec.lang = state.settings.accent;
    rec.interimResults = false;
    rec.maxAlternatives = 5;
    rec.continuous = false;
    let done = false;
    rec.onresult = (e) => {
      done = true;
      resolve(Array.from(e.results[0]).map((a) => a.transcript));
    };
    rec.onerror = (e) => { if (!done) { done = true; reject(new Error(e.error)); } };
    rec.onend = () => { if (!done) { done = true; resolve([]); } };
    try { rec.start(); } catch (err) { done = true; reject(err); }
  });
}

export function stopListening() { try { rec?.stop(); } catch { /* already stopped */ } }

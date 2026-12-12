// French voices come from the phone's own text-to-speech engine, so audio works
// offline on most devices once a French voice is installed.
import { state } from './store.js';

const synth = 'speechSynthesis' in window ? window.speechSynthesis : null;
let voices = [];
let current = null; // keep a reference so Chrome doesn't garbage-collect the utterance
const listeners = new Set();

function loadVoices() {
  if (!synth) return;
  voices = synth.getVoices().filter((v) => /^fr([-_]|$)/i.test(v.lang));
  listeners.forEach((fn) => fn(voices));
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
  if (gender) {
    // Prefer the chosen voice when it matches; otherwise find another voice of that gender.
    if (chosen && guessGender(chosen.name) === gender) return chosen;
    const g = pool.filter((v) => guessGender(v.name) === gender);
    if (g.length) return g.find((v) => v.localService) || g[0];
  }
  if (chosen) return chosen;
  return pool.find((v) => v.localService && !/compact|eloquence/i.test(v.name)) || pool[0];
}

/**
 * Speak French text. Options: rate, pitch, gender ('m'/'f' for scene characters),
 * onboundary(charIndex), onend(), onstart().
 */
export function speak(text, opts = {}) {
  if (!synth) { opts.onend?.(); return null; }
  synth.cancel();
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

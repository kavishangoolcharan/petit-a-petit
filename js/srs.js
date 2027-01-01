// Spaced repetition with FSRS-5 (the open-source scheduler Anki offers as an option).
// Each card tracks stability (days until recall drops to 90%) and difficulty (1-10).
import { state, save, bump, todayLog, endOfDay } from './store.js';
import { VOCAB, vocabById } from './pack.js';

const W = [0.40255, 1.18385, 3.173, 15.69105, 7.1949, 0.5345, 1.4604, 0.0046, 1.54575, 0.1192,
  1.01925, 1.9395, 0.11, 0.29605, 2.2698, 0.2315, 2.9898, 0.51655, 0.6621];
const DECAY = -0.5;
const FACTOR = 19 / 81;
const MIN = 60e3;
const DAY = 864e5;
const MAX_IVL = 365;
const LEARN_AHEAD = 20 * MIN;

const clampD = (d) => Math.min(10, Math.max(1, d));
const D0 = (g) => clampD(W[4] - Math.exp(W[5] * (g - 1)) + 1);
const retrievability = (t, s) => Math.pow(1 + FACTOR * t / s, DECAY);
const nextD = (d, g) => {
  const dp = d - W[6] * (g - 3) * (10 - d) / 9;
  return clampD(W[7] * D0(4) + (1 - W[7]) * dp);
};
const sRecall = (d, s, r, g) => s * (1 + Math.exp(W[8]) * (11 - d) * Math.pow(s, -W[9]) *
  (Math.exp(W[10] * (1 - r)) - 1) * (g === 2 ? W[15] : 1) * (g === 4 ? W[16] : 1));
const sForget = (d, s, r) => Math.min(s, W[11] * Math.pow(d, -W[12]) * (Math.pow(s + 1, W[13]) - 1) * Math.exp(W[14] * (1 - r)));
const sShort = (s, g) => s * Math.exp(W[17] * (g - 3 + W[18]));

function intervalDays(s, ret, fuzz) {
  let ivl = s / FACTOR * (Math.pow(ret, 1 / DECAY) - 1);
  if (fuzz && ivl >= 3) ivl *= 0.95 + Math.random() * 0.1;
  return Math.min(MAX_IVL, Math.max(1, Math.round(ivl)));
}

/** Returns the card as it would be after answering with grade g (1 again, 2 hard, 3 good, 4 easy). */
export function schedule(card, g, now, ret, fuzz = false) {
  const c = { ...card };
  const graduate = (minDays = 1) => {
    c.state = 'review';
    c.step = 0;
    c.due = now + Math.max(minDays, intervalDays(c.s, ret, fuzz)) * DAY;
  };
  if (c.state === 'new') {
    c.s = W[g - 1];
    c.d = D0(g);
    c.lapses = 0;
    if (g === 4) graduate(2);
    else {
      c.state = 'learning';
      c.step = g === 3 ? 1 : 0;
      c.due = now + (g === 1 ? 1 : g === 2 ? 5 : 10) * MIN;
    }
  } else if (c.state === 'learning' || c.state === 'relearning') {
    c.s = sShort(c.s, g);
    c.d = nextD(c.d, g);
    const relearn = c.state === 'relearning';
    if (g === 1) { c.step = 0; c.due = now + (relearn ? 10 : 1) * MIN; }
    else if (g === 2) c.due = now + (relearn ? 10 : c.step === 0 ? 5 : 10) * MIN;
    else if (g === 3 && !relearn && c.step < 1) { c.step = 1; c.due = now + 10 * MIN; }
    else graduate(g === 4 ? 2 : 1);
  } else {
    const t = Math.max(0, (now - c.last) / DAY);
    const r = retrievability(t, c.s);
    if (g === 1) {
      c.lapses = (c.lapses || 0) + 1;
      c.s = t < 1 ? sShort(c.s, g) : sForget(c.d, c.s, r);
      c.d = nextD(c.d, g);
      c.state = 'relearning';
      c.step = 0;
      c.due = now + 10 * MIN;
    } else {
      c.s = t < 1 ? sShort(c.s, g) : sRecall(c.d, c.s, r, g);
      c.d = nextD(c.d, g);
      graduate();
    }
  }
  c.last = now;
  c.reps = (c.reps || 0) + 1;
  return c;
}

export function previews(card, now = Date.now()) {
  return [1, 2, 3, 4].map((g) => schedule(card, g, now, state.settings.retention).due - now);
}

export function fmtIvl(ms) {
  const m = ms / MIN;
  if (m < 60) return `${Math.max(1, Math.round(m))} min`;
  const h = m / 60;
  if (h < 20) return `${Math.round(h)} h`;
  const d = Math.max(1, Math.round(h / 24));
  if (d < 31) return `${d} d`;
  const mo = d / 30.4;
  if (mo < 12) return `${mo < 10 ? Math.round(mo * 10) / 10 : Math.round(mo)} mo`;
  return `${Math.round(d / 36.5) / 10} y`;
}

// ---- cards -------------------------------------------------------------

export const cardId = (kind, ref, dir) => `${kind}${ref}${dir}`;

export function createCard(kind, ref, dir, extra = {}) {
  const id = cardId(kind, ref, dir);
  if (state.cards[id]) return state.cards[id];
  const c = { id, kind, ref, dir, state: 'new', due: Date.now(), s: 0, d: 0, step: 0, reps: 0, lapses: 0, last: 0, added: Date.now(), ...extra };
  state.cards[id] = c;
  return c;
}

export function content(card) {
  if (card.kind === 'v') {
    const w = vocabById(card.ref);
    return w ? { ...w, custom: false } : null;
  }
  const c = state.custom.find((x) => x.id === card.ref);
  if (!c) return null;
  return { id: c.id, fr: c.fr, en: c.en, tag: c.tag || 'phr', exFr: c.ctx || '', exEn: c.ctxEn || '', src: c.src, custom: true };
}

const isLearning = (c) => c.state === 'learning' || c.state === 'relearning';
const byDue = (a, b) => a.due - b.due;
let answeredThisSession = 0;

function existingNew(dir) {
  return Object.values(state.cards).filter((c) => c.state === 'new' && c.dir === dir && content(c))
    .sort((a, b) => a.added - b.added)[0];
}

function pickNew(peek = false) {
  const log = todayLog();
  const s = state.settings;
  if ((log.newR || 0) < s.newPerDay) {
    const ex = existingNew('r');
    if (ex) return ex;
    // New words normally come from lessons; this adds common words beyond them when switched on.
    if (s.extraWords) {
      let i = state.nextNew;
      while (i < VOCAB.length && state.cards[cardId('v', VOCAB[i].id, 'r')]) i++;
      if (i < VOCAB.length) return peek ? { peek: true } : createCard('v', VOCAB[i].id, 'r');
    }
  }
  if (s.production && (log.newP || 0) < s.newPerDay) {
    const ex = existingNew('p');
    if (ex) return ex;
  }
  return null;
}

export function counts(now = Date.now()) {
  const eod = endOfDay(now);
  let learn = 0;
  let review = 0;
  for (const c of Object.values(state.cards)) {
    if (!content(c)) continue;
    if (isLearning(c)) { if (c.due <= now + LEARN_AHEAD) learn++; }
    else if (c.state === 'review' && c.due <= eod) review++;
  }
  const log = todayLog();
  const s = state.settings;
  const vocabLeft = s.extraWords ? VOCAB.length - Object.values(state.cards).filter((c) => c.kind === 'v' && c.dir === 'r').length : 0;
  const pendingR = Object.values(state.cards).filter((c) => c.state === 'new' && c.dir === 'r').length;
  const pendingP = Object.values(state.cards).filter((c) => c.state === 'new' && c.dir === 'p').length;
  const newR = Math.max(0, Math.min(s.newPerDay - (log.newR || 0), vocabLeft + pendingR));
  const newP = s.production ? Math.max(0, Math.min(s.newPerDay - (log.newP || 0), pendingP)) : 0;
  return { learn, review, newR, newP, total: learn + review + newR + newP };
}

export function nextCard(now = Date.now()) {
  const cards = Object.values(state.cards).filter((c) => content(c));
  const learnDue = cards.filter((c) => isLearning(c) && c.due <= now).sort(byDue);
  if (learnDue.length) return learnDue[0];
  const reviews = cards.filter((c) => c.state === 'review' && c.due <= endOfDay(now)).sort(byDue);
  const wantNew = !reviews.length || answeredThisSession % 4 === 3;
  if (wantNew) {
    const n = pickNew();
    if (n) return n;
  }
  if (reviews.length) return reviews[0];
  const ahead = cards.filter((c) => isLearning(c) && c.due <= now + LEARN_AHEAD).sort(byDue);
  return ahead[0] || null;
}

export function answer(card, g, now = Date.now()) {
  const wasNew = card.state === 'new';
  const next = schedule(card, g, now, state.settings.retention, true);
  state.cards[card.id] = next;
  if (wasNew) bump(card.dir === 'r' ? 'newR' : 'newP');
  else bump('rev');
  if (card.dir === 'r' && next.state === 'review') unlockProduction(card);
  answeredThisSession++;
  save();
  return next;
}

function unlockProduction(card) {
  if (!state.settings.production) return;
  createCard(card.kind, card.ref, 'p');
}

/** "I already know this word": skip ahead without the learning steps. */
export function markKnown(card, now = Date.now()) {
  const c = state.cards[card.id] || card;
  c.state = 'review';
  c.s = 20 + Math.random() * 20;
  c.d = D0(4);
  c.last = now;
  c.reps = (c.reps || 0) + 1;
  c.due = now + intervalDays(c.s, state.settings.retention, true) * DAY;
  state.cards[c.id] = c;
  unlockProduction(c);
  save();
}

/** Onboarding: mark these words as known, spreading their check-ups over the next month. */
export function seedKnown(vocabIds, now = Date.now()) {
  for (const i of vocabIds) {
    const c = createCard('v', i, 'r');
    if (c.state !== 'new') continue;
    c.state = 'review';
    c.s = 15 + Math.random() * 25;
    c.d = D0(3);
    c.last = now - 2 * DAY;
    c.reps = 1;
    c.due = now + (1 + Math.floor(Math.random() * 30)) * DAY;
  }
  save();
}

/** Mark the first n words of the frequency list as known. */
export function skipAhead(n, now = Date.now()) {
  for (let i = 0; i < Math.min(n, VOCAB.length); i++) {
    const c = createCard('v', i, 'r');
    if (c.state !== 'new') continue;
    c.state = 'review';
    c.s = 15 + Math.random() * 25;
    c.d = D0(3);
    c.last = now - 2 * DAY;
    c.reps = 1;
    c.due = now + (1 + Math.floor(Math.random() * 30)) * DAY;
  }
  state.nextNew = Math.max(state.nextNew, n);
  save();
}

export function resetSession() { answeredThisSession = 0; }

// ---- progress ----------------------------------------------------------

export function knownWords() {
  return Object.values(state.cards).filter((c) => c.dir === 'r' && (c.state === 'review' || c.state === 'relearning')).length;
}

// Rough share of everyday spoken French covered by the n most frequent words.
// Interpolated from frequency studies (top 1,000 words ≈ 85–90% of conversation).
const COVER = [[0, 0], [10, 0.22], [25, 0.33], [50, 0.43], [100, 0.52], [250, 0.68], [500, 0.78], [1000, 0.86], [2000, 0.91], [5000, 0.96]];
export function coverage(n) {
  for (let i = 1; i < COVER.length; i++) {
    const [x1, y1] = COVER[i];
    const [x0, y0] = COVER[i - 1];
    if (n <= x1) return y0 + (y1 - y0) * (n - x0) / (x1 - x0);
  }
  return COVER[COVER.length - 1][1];
}

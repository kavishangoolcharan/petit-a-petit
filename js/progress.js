// Course progress: which lessons are done, and what they unlock.
import { state, save, bump } from './store.js';
import { LESSONS, DRILL_UNLOCK, TENSE_UNLOCK, SCENE_AFTER, VOCAB, SEG } from './pack.js';
import { createCard, cardId, seedKnown } from './srs.js';

const byFr = new Map(VOCAB.map((w) => [w.fr, w]));

export const lessonById = (id) => LESSONS.find((l) => l.id === id);
export const lessonNumber = (id) => LESSONS.findIndex((l) => l.id === id) + 1;
export const isDone = (id) => !!state.lessons[id]?.done;
export const doneCount = () => LESSONS.filter((l) => isDone(l.id)).length;

/** A lesson is open when the one before it is done (or you chose to open it early). */
export function isOpen(id) {
  const i = LESSONS.findIndex((l) => l.id === id);
  if (i <= 0) return true;
  return isDone(id) || isDone(LESSONS[i - 1].id) || !!state.lessons[id]?.open;
}

export function openEarly(id) {
  state.lessons[id] = { ...(state.lessons[id] || {}), open: true };
  save();
}

export const nextLesson = () => LESSONS.find((l) => !isDone(l.id)) || null;

/** The lesson that unlocks a drill, or null when the drill is open. */
export function drillLock(drillId) {
  const l = DRILL_UNLOCK[drillId];
  return l && !isDone(l) ? lessonById(l) : null;
}

export const unlockedTenses = () => Object.keys(TENSE_UNLOCK).filter((t) => isDone(TENSE_UNLOCK[t]));
export const tenseLesson = (t) => lessonById(TENSE_UNLOCK[t]);

export function taughtVerbs() {
  return [...new Set(LESSONS.filter((l) => isDone(l.id)).flatMap((l) => l.verbs || []))];
}

/** Vocabulary entries taught in finished lessons. */
export function taughtWords() {
  return [...new Set(LESSONS.filter((l) => isDone(l.id)).flatMap((l) => l.words || []))].map((f) => byFr.get(f)).filter(Boolean);
}

/** Example sentences from finished lessons, good material for dictation and speaking. */
export function taughtSentences() {
  return LESSONS.filter((l) => isDone(l.id)).flatMap((l) => l.teach.flatMap((p) => p.ex || []))
    .filter(([fr]) => (SEG.get(fr) || fr.split(' ')).length >= 3 && /[.!?。？！؟।]$/.test(fr))
    .map(([fr, en]) => ({ fr, en }));
}

export const sceneAfter = (sceneId) => (SCENE_AFTER[sceneId] ? lessonById(SCENE_AFTER[sceneId]) : null);

export const lessonWords = (L) => (L.words || []).map((f) => byFr.get(f)).filter(Boolean);

/** Marks a lesson done and adds its words to the flashcards. Returns the words that are new to your cards. */
export function completeLesson(id, score) {
  const L = lessonById(id);
  const first = !isDone(id);
  state.lessons[id] = { done: true, at: Date.now(), score: Math.max(score, state.lessons[id]?.score || 0) };
  const added = [];
  const now = Date.now();
  lessonWords(L).forEach((w, i) => {
    if (state.cards[cardId('v', w.id, 'r')]) return;
    createCard('v', w.id, 'r', { added: now + i });
    added.push(w);
  });
  save();
  if (first) bump('lessons');
  return { added, first };
}

/** Mark the first n lessons as done, and their words as known (checked again over the next month). Finished lessons keep their score. */
export function skipLessons(n) {
  const ids = [];
  for (const L of LESSONS.slice(0, n)) {
    if (isDone(L.id)) continue;
    state.lessons[L.id] = { done: true, at: Date.now(), score: null, skipped: true };
    ids.push(...lessonWords(L).map((w) => w.id));
  }
  seedKnown([...new Set(ids)]);
  save();
}

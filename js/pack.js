// The active language's course, vocabulary, recordings and drills, in one place.
// Every screen imports from here, so nothing else needs to know which language is on.
import { LANG, isFr } from './lang.js';

async function french() {
  const [course, vocab, verbs, scenes, extras, readings, tcf, audio] = await Promise.all([
    import('./data/course.js'), import('./data/vocab.js'), import('./data/verbs.js'), import('./data/scenes.js'),
    import('./data/lessons.js'), import('./data/readings.js'), import('./data/tcf.js'), import('./data/audio.js')]);
  return { ...course, ...vocab, ...verbs, ...scenes, ...extras, ...readings, ...tcf, ...audio, EXTRA: {}, romOf: () => '', SEG: new Map() };
}

async function other() {
  const [{ buildPack }, src, audio] = await Promise.all([
    import('./packs/build.js'), import(`./packs/${LANG.code}.js`), import(`./packs/audio-${LANG.code}.js`).catch(() => ({ AUDIO: {}, AUDIO_BASE: '', SPEAKERS: [] }))]);
  const p = buildPack(src.default, LANG);
  const genderHint = (noun, tag) => {
    const r = p.genderRules.filter(([end]) => noun.toLowerCase().endsWith(end)).sort((a, b) => b[0].length - a[0].length)[0];
    return r ? { end: r[0], g: r[1], ex: r[2], follows: r[1] === tag } : null;
  };
  return { ...p, ...audio, genderHint, READINGS: [], READING_LEVELS: {}, PATTERNS: [], TIPS: [], TCF_TASKS: {}, TCF_PHRASES: {}, TCF_PROMPTS: [] };
}

const P = isFr ? await french() : await other();
export const {
  VOCAB, LESSONS, LEVELS, DRILL_UNLOCK, TENSE_UNLOCK, SCENE_AFTER, SCENES, READINGS, READING_LEVELS,
  AUDIO, AUDIO_BASE, SPEAKERS, PATTERNS, TIPS, EXPRESSIONS, CHANNELS, genderHint,
  conjugate, withPronoun, acceptable, startsWithVowel, DRILL_VERBS, TENSES, TENSE_EN, PERSONS,
  TCF_TASKS, TCF_PHRASES, TCF_PROMPTS, EXTRA, romOf, SEG,
} = P;
export const PRAISE = P.PRAISE || ['Bien joué !', 'Parfait !', 'Exactement !', 'Oui !'];
export const GREET = P.GREET || ['Bonjour !', 'Bonsoir !'];

const byId = new Map(VOCAB.map((w) => [w.id, w]));
export const vocabById = (id) => byId.get(id) || null;

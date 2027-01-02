// The active language's course, vocabulary, recordings and drills, in one place.
// Every screen imports from here, so nothing else needs to know which language is on.
import { LANG, isFr } from './lang.js';

async function french() {
  const [course, vocab, verbs, scenes, extras, readings, tcf, audio] = await Promise.all([
    import('./data/course.js'), import('./data/vocab.js'), import('./data/verbs.js'), import('./data/scenes.js'),
    import('./data/lessons.js'), import('./data/readings.js'), import('./data/tcf.js'), import('./data/audio.js')]);
  return { ...course, ...vocab, ...verbs, ...scenes, ...extras, ...readings, ...tcf, ...audio, EXTRA: {}, EXAM: null, inflect: null, eitherGender: new Set(), romOf: () => '', SEG: new Map() };
}

const TEXT_LEVELS = {
  A1: 'First texts: people and everyday places',
  A2: 'Messages, ads and short stories',
  B1: 'Blogs, forums and local news',
  B2: 'Articles and interviews',
  C1: 'Essays, fiction and formal letters',
};

async function other() {
  const [{ buildPack }, src, audio] = await Promise.all([
    import('./packs/build.js'), import(`./packs/${LANG.code}.js`), import(`./packs/audio-${LANG.code}.js`).catch(() => ({ AUDIO: {}, AUDIO_BASE: '', SPEAKERS: [] }))]);
  const p = buildPack(src.default, LANG);
  const genderHint = (noun, tag) => {
    const r = p.genderRules.filter(([end]) => noun.toLowerCase().endsWith(end)).sort((a, b) => b[0].length - a[0].length)[0];
    return r ? { end: r[0], g: r[1], ex: r[2], follows: r[1] === tag } : null;
  };
  const X = p.EXAM || { tasks: {}, phrases: {}, prompts: [] };
  return { ...p, ...audio, genderHint, eitherGender: new Set(src.default.eitherGender || []), READING_LEVELS: TEXT_LEVELS, PATTERNS: [], TIPS: [], TCF_TASKS: X.tasks, TCF_PHRASES: X.phrases, TCF_PROMPTS: X.prompts };
}

const P = isFr ? await french() : await other();
export const {
  VOCAB, LESSONS, LEVELS, DRILL_UNLOCK, TENSE_UNLOCK, SCENE_AFTER, SCENES, READINGS, READING_LEVELS,
  AUDIO, AUDIO_BASE, SPEAKERS, PATTERNS, TIPS, EXPRESSIONS, CHANNELS, genderHint,
  conjugate, withPronoun, acceptable, startsWithVowel, DRILL_VERBS, TENSES, TENSE_EN, PERSONS,
  TCF_TASKS, TCF_PHRASES, TCF_PROMPTS, EXAM, inflect, EXTRA, eitherGender, romOf, SEG,
} = P;
export const PRAISE = P.PRAISE || ['Bien joué !', 'Parfait !', 'Exactement !', 'Oui !'];
export const GREET = P.GREET || ['Bonjour !', 'Bonsoir !'];

const byId = new Map(VOCAB.map((w) => [w.id, w]));
export const vocabById = (id) => byId.get(id) || null;

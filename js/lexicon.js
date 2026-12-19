// Tap-to-translate dictionary built from the word list and every conjugated verb form.
import { VOCAB } from './data/vocab.js';
import { conjugate, TENSES, PERSONS, startsWithVowel } from './data/verbs.js';

const dict = new Map(); // form -> Map(lemma -> entry)

function add(form, base, note) {
  const key = form.toLowerCase().trim();
  if (!key || key === '-') return;
  if (!dict.has(key)) dict.set(key, new Map());
  const m = dict.get(key);
  if (!m.has(base.lemma)) m.set(base.lemma, { ...base, notes: [] });
  const e = m.get(base.lemma);
  if (note && !e.notes.includes(note)) e.notes.push(note);
}

for (const w of VOCAB) {
  const base = { lemma: w.fr, en: w.en, tag: w.tag, id: w.id };
  for (const f of w.fr.split('/')) {
    if (f.startsWith('ne… ')) { add('ne', base); add("n'", base); add(f.slice(4), base); continue; }
    add(f, base);
  }
  if (w.tag === 'v') {
    const v = conjugate(w.fr);
    if (!v) continue;
    for (const t of ['pres', 'imp', 'fut', 'cond', 'subj']) {
      v[t].forEach((form, i) => add(form, base, `${TENSES[t]} (${v.impersonal ? 'il' : PERSONS[i]})`));
    }
    for (const suffix of ['', 'e', 's', 'es']) add(v.pp + suffix, base, 'past participle');
  }
}

// Pieces of fixed expressions and common words that aren't cards of their own.
const EXTRA = {
  'ça': 'that, it (everyday form of cela)',
  'plaît': "s'il vous plaît / s'il te plaît: please (lit. if it pleases you)",
  "qu'est-ce": "qu'est-ce que…: what…? (question opener)",
  'est-ce': 'est-ce que…: turns a sentence into a yes/no question',
  'ah': 'ah, oh',
  'oh': 'oh',
  'droit': 'straight (tout droit: straight ahead); right, law (m)',
  'salle': 'room, hall (f)',
  'bain': 'bath (m)',
  'dollar': 'dollar (m)',
  'yeux': 'eyes (plural of œil)',
  'cela': 'that, it',
  'ceci': 'this',
  'cet': 'this, that (before a vowel, m)',
  'cette': 'this, that (f)',
  'ces': 'these, those',
  'madame': "ma'am, Mrs.",
  'monsieur': 'sir, Mr.',
};
for (const [k, en] of Object.entries(EXTRA)) add(k, { lemma: k, en, tag: '' });

// Group notes like "présent (je), présent (tu)" into "présent (je, tu)".
for (const m of dict.values()) {
  for (const e of m.values()) {
    const groups = new Map();
    for (const n of e.notes) {
      const mm = n.match(/^(.*) \((.*)\)$/);
      if (!mm) { groups.set(n, null); continue; }
      if (!groups.has(mm[1])) groups.set(mm[1], []);
      groups.get(mm[1]).push(mm[2]);
    }
    e.notes = [...groups].map(([t, p]) => (p ? `${t} (${p.join(', ')})` : t));
  }
}

const ELISION = {
  "l'": 'the (le / la)', "d'": 'of, from, some (de)', "j'": 'I (je)', "m'": 'me, myself (me)', "t'": 'you (te)',
  "s'": 'oneself (se), or if (si)', "c'": 'it, this, that (ce)', "n'": 'not (ne)', "qu'": 'that, what (que)',
  "jusqu'": 'until (jusque)', "lorsqu'": 'when (lorsque)', "puisqu'": 'since (puisque)',
};

export const normWord = (w) => w.toLowerCase().replace(/[’‘]/g, "'").replace(/^[«"(\s]+|[»".,!?;:)\s…]+$/g, '');

function variants(w) {
  const out = [];
  const push = (x) => { if (x && x !== w && !out.includes(x)) out.push(x); };
  if (w.endsWith('eaux')) push(w.slice(0, -1));
  if (w.endsWith('aux')) push(w.slice(0, -3) + 'al');
  const b = w.replace(/[sx]$/, '');
  push(b);
  if (b.endsWith('e')) push(b.slice(0, -1));
  if (b.endsWith('euse')) { push(b.slice(0, -4) + 'eux'); push(b.slice(0, -4) + 'eur'); }
  if (b.endsWith('ive')) push(b.slice(0, -3) + 'if');
  if (b.endsWith('elle') || b.endsWith('enne') || b.endsWith('ette')) push(b.slice(0, -2));
  if (b.endsWith('ère')) push(b.slice(0, -3) + 'er');
  if (/ée?s?$/.test(w)) push(w.replace(/ée?s?$/, 'er'));
  return out;
}

/** Looks up a tapped word. gloss = scene-specific extra words. */
export function lookup(raw, gloss = {}) {
  let w = normWord(raw);
  const res = { word: raw, entries: [], prefix: null };
  const tryKey = (k) => {
    if (gloss[k]) res.entries.push({ lemma: k, en: gloss[k], tag: '', notes: [], gloss: true });
    const d = dict.get(k);
    if (d) for (const e of d.values()) res.entries.push({ ...e, notes: [...e.notes] });
    return res.entries.length > 0;
  };
  if (tryKey(w)) return res;
  const m = w.match(/^(l|d|j|m|t|s|c|n|qu|jusqu|lorsqu|puisqu)'(.+)$/);
  if (m) {
    res.prefix = { form: `${m[1]}'`, en: ELISION[`${m[1]}'`] };
    w = m[2];
    if (tryKey(w)) return res;
  }
  if (w.includes('-')) {
    for (const part of w.split('-')) if (part && part !== 't') tryKey(part);
    if (res.entries.length) return res;
  }
  for (const k of variants(w)) if (tryKey(k)) return res;
  return res;
}

export function hasWord(raw, gloss = {}) {
  return lookup(raw, gloss).entries.length > 0;
}

// ---- display helpers -----------------------------------------------------

export function nounForms(w) {
  // Returns [{text, g}] with articles, e.g. [{text:'la maison', g:'f'}]
  const forms = w.fr.split('/');
  const art = (f, g, indef) => {
    if (indef || startsWithVowel(f)) return (g === 'm' ? 'un ' : 'une ') + f;
    return (g === 'm' ? 'le ' : 'la ') + f;
  };
  switch (w.tag) {
    case 'm': return [{ text: art(forms[0], 'm'), g: 'm' }];
    case 'f': return [{ text: art(forms[0], 'f'), g: 'f' }];
    case 'mpl': return [{ text: 'les ' + forms[0], g: 'm' }];
    case 'fpl': return [{ text: 'les ' + forms[0], g: 'f' }];
    case 'mf':
      if (forms.length > 1) return [{ text: art(forms[0], 'm'), g: 'm' }, { text: art(forms[1], 'f'), g: 'f' }];
      return [{ text: `${startsWithVowel(forms[0]) ? 'un / une' : 'le / la'} ${forms[0]}`, g: 'mf' }];
    default: return [{ text: forms.join(' / '), g: '' }];
  }
}

export const isNoun = (tag) => ['m', 'f', 'mf', 'mpl', 'fpl'].includes(tag);

/** Every way of writing the French that we accept as a typed answer. */
export function acceptedAnswers(w) {
  const out = new Set();
  const forms = w.fr.split('/');
  forms.forEach((f) => out.add(f));
  out.add(w.fr);
  if (isNoun(w.tag)) {
    for (const nf of nounForms(w)) {
      out.add(nf.text);
      nf.text.split(' / ').forEach((x) => out.add(x));
    }
    forms.forEach((f) => ['le ', 'la ', "l'", 'les ', 'un ', 'une '].forEach((a) => out.add(a + f)));
  }
  if (w.tag === 'v') forms.forEach((f) => out.add(f.replace(/^(se |s')/, '')));
  return [...out];
}

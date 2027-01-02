// Tap-to-translate dictionary built from the word list and every conjugated verb form.
import { VOCAB, EXTRA as PACK_EXTRA, inflect, eitherGender, DRILL_VERBS, conjugate, TENSES, PERSONS, startsWithVowel } from './pack.js';
import { LANG, isFr } from './lang.js';
import { plain } from './packs/build.js';

const dict = new Map(); // form -> Map(lemma -> entry)

function add(form, base, note) {
  const key = plain(form).toLowerCase().trim();
  if (!key || key === '-') return;
  if (!dict.has(key)) dict.set(key, new Map());
  const m = dict.get(key);
  if (!m.has(base.lemma)) m.set(base.lemma, { ...base, notes: [] });
  const e = m.get(base.lemma);
  if (note && !e.notes.includes(note)) e.notes.push(note);
}

if (isFr) for (const w of VOCAB) {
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
else {
  for (const w of VOCAB) for (const f of [...w.fr.split('/'), ...(inflect?.(w) || [])]) add(f, { lemma: w.fr, en: w.en, tag: w.tag, id: w.id });
  for (const inf of DRILL_VERBS) {
    const w = VOCAB.find((x) => x.fr === inf);
    const v = conjugate(inf);
    for (const t of Object.keys(TENSES)) (v[t] || []).forEach((f, i) => add(f.replace(/^.* /, ''), w ? { lemma: w.fr, en: w.en, tag: w.tag, id: w.id } : { lemma: inf, en: v.en || '', tag: 'v' }, `${TENSES[t]} (${PERSONS[i]})`));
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
for (const [k, en] of Object.entries(isFr ? EXTRA : PACK_EXTRA)) add(k, { lemma: k, en, tag: '' });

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

export const normWord = (w) => plain(w).toLowerCase().replace(/[’‘]/g, "'").replace(/^[«"(\s]+|[»".,!?;:)\s…]+$/g, '');

function variants(w) {
  const out = [];
  if (!isFr) {
    // Plurals and case endings: try the word with one to three letters fewer, longest match first.
    // Packs with real inflected forms don't need this guess.
    if (!LANG.spaceless && !inflect && [...w].length > 3) for (let k = 1; k <= 3; k++) { const st = w.slice(0, -k); if (st.length < 3) break; out.push(st); for (const e of 'aoeyаяь') out.push(st + e); }
    return out.filter((x) => dict.has(x)).slice(0, 1);
  }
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

/** The article that goes with a noun in the other languages, with its trailing space ("la ", "l'"). */
export function article(w) {
  const a = LANG.gender?.[w.tag]?.[0];
  if (!a || LANG.noArticle) return '';
  const f = w.fr.split('/')[0].toLowerCase();
  if (LANG.code === 'it') {
    if (w.tag === 'f') return /^[aeiou]/.test(f) ? "un'" : 'una ';
    return /^(z|s[^aeiou]|gn|ps|y)/.test(f) ? 'uno ' : 'un ';
  }
  if (LANG.code === 'es' && ['agua', 'hambre'].includes(f)) return 'el ';
  return `${a} `;
}

export function nounForms(w) {
  // Returns [{text, g}] with articles, e.g. [{text:'la maison', g:'f'}]
  const forms = w.fr.split('/');
  if (!isFr) return [{ text: `${article(w)}${forms.join(' / ')}`, g: w.tag }];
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

export const isNoun = (tag) => (isFr ? ['m', 'f', 'mf', 'mpl', 'fpl'] : Object.keys(LANG.gender || {})).includes(tag);

/** Every way of writing the French that we accept as a typed answer. */
export function acceptedAnswers(w) {
  const out = new Set();
  const forms = w.fr.split('/');
  forms.forEach((f) => out.add(f));
  out.add(w.fr);
  (w.alt || []).forEach((a) => out.add(a));
  if (!isFr) {
    if (isNoun(w.tag)) {
      const all = { it: ['il ', 'lo ', 'la ', "l'", 'un ', 'uno ', 'una ', "un'"], es: ['el ', 'la ', 'un ', 'una '], pt: ['o ', 'a ', 'um ', 'uma '] }[LANG.code] || [article(w)];
      if (LANG.code === 'no' && (w.tag === 'f' || eitherGender.has(w.fr))) all.push('en ', 'ei ');
      forms.forEach((f) => all.forEach((a) => out.add(a + f)));
    }
    return [...out];
  }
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

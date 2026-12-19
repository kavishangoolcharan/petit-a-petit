// Conjugation engine. Irregular verbs are listed with their present tense,
// past participle and future stem; everything else is built from rules.
// The imparfait is always built from the "nous" present form (minus -ons),
// which is the rule French teachers give, so learners see the pattern.

export const PERSONS = ['je', 'tu', 'il/elle', 'nous', 'vous', 'ils/elles'];
export const TENSES = {
  pres: 'présent',
  pc: 'passé composé',
  imp: 'imparfait',
  fut: 'futur simple',
  cond: 'conditionnel',
  pqp: 'plus-que-parfait',
  subj: 'subjonctif',
};
export const TENSE_EN = {
  pres: 'present (I do / I am doing)',
  pc: 'past (I did / I have done)',
  imp: 'past, ongoing (I was doing / I used to do)',
  fut: 'future (I will do)',
  cond: 'conditional (I would do)',
  pqp: 'past before the past (I had done)',
  subj: 'subjunctive (that I do)',
};

const IRREG = {
  'être': { pres: 'suis es est sommes êtes sont', pp: 'été', fut: 'ser', imp: 'ét' },
  'avoir': { pres: 'ai as a avons avez ont', pp: 'eu', fut: 'aur' },
  'aller': { pres: 'vais vas va allons allez vont', pp: 'allé', fut: 'ir' },
  'faire': { pres: 'fais fais fait faisons faites font', pp: 'fait', fut: 'fer' },
  'dire': { pres: 'dis dis dit disons dites disent', pp: 'dit', fut: 'dir' },
  'pouvoir': { pres: 'peux peux peut pouvons pouvez peuvent', pp: 'pu', fut: 'pourr' },
  'vouloir': { pres: 'veux veux veut voulons voulez veulent', pp: 'voulu', fut: 'voudr' },
  'savoir': { pres: 'sais sais sait savons savez savent', pp: 'su', fut: 'saur' },
  'venir': { pres: 'viens viens vient venons venez viennent', pp: 'venu', fut: 'viendr' },
  'devenir': { pres: 'deviens deviens devient devenons devenez deviennent', pp: 'devenu', fut: 'deviendr' },
  'revenir': { pres: 'reviens reviens revient revenons revenez reviennent', pp: 'revenu', fut: 'reviendr' },
  'se souvenir': { pres: 'souviens souviens souvient souvenons souvenez souviennent', pp: 'souvenu', fut: 'souviendr' },
  'tenir': { pres: 'tiens tiens tient tenons tenez tiennent', pp: 'tenu', fut: 'tiendr' },
  'voir': { pres: 'vois vois voit voyons voyez voient', pp: 'vu', fut: 'verr' },
  'prendre': { pres: 'prends prends prend prenons prenez prennent', pp: 'pris', fut: 'prendr' },
  'apprendre': { pres: 'apprends apprends apprend apprenons apprenez apprennent', pp: 'appris', fut: 'apprendr' },
  'comprendre': { pres: 'comprends comprends comprend comprenons comprenez comprennent', pp: 'compris', fut: 'comprendr' },
  'devoir': { pres: 'dois dois doit devons devez doivent', pp: 'dû', fut: 'devr' },
  'mettre': { pres: 'mets mets met mettons mettez mettent', pp: 'mis', fut: 'mettr' },
  'partir': { pres: 'pars pars part partons partez partent', pp: 'parti', fut: 'partir' },
  'sortir': { pres: 'sors sors sort sortons sortez sortent', pp: 'sorti', fut: 'sortir' },
  'dormir': { pres: 'dors dors dort dormons dormez dorment', pp: 'dormi', fut: 'dormir' },
  'courir': { pres: 'cours cours court courons courez courent', pp: 'couru', fut: 'courr' },
  'ouvrir': { pres: 'ouvre ouvres ouvre ouvrons ouvrez ouvrent', pp: 'ouvert', fut: 'ouvrir' },
  'connaître': { pres: 'connais connais connaît connaissons connaissez connaissent', pp: 'connu', fut: 'connaîtr' },
  'croire': { pres: 'crois crois croit croyons croyez croient', pp: 'cru', fut: 'croir' },
  'boire': { pres: 'bois bois boit buvons buvez boivent', pp: 'bu', fut: 'boir' },
  'lire': { pres: 'lis lis lit lisons lisez lisent', pp: 'lu', fut: 'lir' },
  'écrire': { pres: 'écris écris écrit écrivons écrivez écrivent', pp: 'écrit', fut: 'écrir' },
  'vivre': { pres: 'vis vis vit vivons vivez vivent', pp: 'vécu', fut: 'vivr' },
  'suivre': { pres: 'suis suis suit suivons suivez suivent', pp: 'suivi', fut: 'suivr' },
  'conduire': { pres: 'conduis conduis conduit conduisons conduisez conduisent', pp: 'conduit', fut: 'conduir' },
  'recevoir': { pres: 'reçois reçois reçoit recevons recevez reçoivent', pp: 'reçu', fut: 'recevr' },
  'acheter': { pres: 'achète achètes achète achetons achetez achètent', pp: 'acheté', fut: 'achèter' },
  'appeler': { pres: 'appelle appelles appelle appelons appelez appellent', pp: 'appelé', fut: 'appeller' },
  "s'appeler": { pres: 'appelle appelles appelle appelons appelez appellent', pp: 'appelé', fut: 'appeller' },
  'se lever': { pres: 'lève lèves lève levons levez lèvent', pp: 'levé', fut: 'lèver' },
  'préférer': { pres: 'préfère préfères préfère préférons préférez préfèrent', pp: 'préféré', fut: 'préférer' },
  'répéter': { pres: 'répète répètes répète répétons répétez répètent', pp: 'répété', fut: 'répéter' },
  'essayer': { pres: 'essaie essaies essaie essayons essayez essaient', pp: 'essayé', fut: 'essaier' },
  'payer': { pres: 'paie paies paie payons payez paient', pp: 'payé', fut: 'paier' },
  'envoyer': { pres: 'envoie envoies envoie envoyons envoyez envoient', pp: 'envoyé', fut: 'enverr' },
  "s'asseoir": { pres: 'assieds assieds assied asseyons asseyez asseyent', pp: 'assis', fut: 'assiér' },
  'construire': { pres: 'construis construis construit construisons construisez construisent', pp: 'construit', fut: 'construir' },
  'permettre': { pres: 'permets permets permet permettons permettez permettent', pp: 'permis', fut: 'permettr' },
  'posséder': { pres: 'possède possèdes possède possédons possédez possèdent', pp: 'possédé', fut: 'posséder' },
  "s'inquiéter": { pres: 'inquiète inquiètes inquiète inquiétons inquiétez inquiètent', pp: 'inquiété', fut: 'inquiéter' },
  'falloir': { pres: '- - faut - - -', pp: 'fallu', fut: 'faudr', imp: 'fall', impersonal: true },
  'pleuvoir': { pres: '- - pleut - - -', pp: 'plu', fut: 'pleuvr', imp: 'pleuv', impersonal: true },
  'neiger': { pres: '- - neige - - -', pp: 'neigé', fut: 'neiger', imp: 'neige', impersonal: true },
};

// Subjunctive forms that don't follow the rule (ils stem + -e, -es, -e; nous and vous like the imparfait).
const SUBJ_IRREG = {
  'être': 'sois sois soit soyons soyez soient',
  'avoir': 'aie aies ait ayons ayez aient',
  'aller': 'aille ailles aille allions alliez aillent',
  'faire': 'fasse fasses fasse fassions fassiez fassent',
  'pouvoir': 'puisse puisses puisse puissions puissiez puissent',
  'savoir': 'sache saches sache sachions sachiez sachent',
  'vouloir': 'veuille veuilles veuille voulions vouliez veuillent',
  'falloir': '- - faille - - -',
  'pleuvoir': '- - pleuve - - -',
  'neiger': '- - neige - - -',
};

// Verbs that take "être" in the passé composé (plus every reflexive verb).
const ETRE = new Set(['aller', 'venir', 'devenir', 'revenir', 'arriver', 'partir', 'sortir', 'entrer',
  'rester', 'tomber', 'naître', 'mourir', 'monter', 'descendre', 'retourner', 'rentrer']);

const REG_IR = new Set(['finir', 'choisir', 'réussir', 'grandir', 'réfléchir', 'remplir']);

const END = {
  er: ['e', 'es', 'e', 'ons', 'ez', 'ent'],
  ir: ['is', 'is', 'it', 'issons', 'issez', 'issent'],
  re: ['s', 's', '', 'ons', 'ez', 'ent'],
  imp: ['ais', 'ais', 'ait', 'ions', 'iez', 'aient'],
  fut: ['ai', 'as', 'a', 'ons', 'ez', 'ont'],
};

export const isReflexive = (inf) => /^(se |s')/.test(inf);
const bare = (inf) => inf.replace(/^(se |s')/, '');

function regular(inf) {
  const b = bare(inf);
  if (b.endsWith('er')) {
    const st = b.slice(0, -2);
    const pres = END.er.map((e, i) => {
      if (i === 3 && st.endsWith('g')) return st + 'eons';
      if (i === 3 && st.endsWith('c')) return st.slice(0, -1) + 'çons';
      return st + e;
    });
    return { pres, pp: st + 'é', fut: b };
  }
  if (b.endsWith('ir') && REG_IR.has(b)) {
    const st = b.slice(0, -2);
    return { pres: END.ir.map((e) => st + e), pp: st + 'i', fut: b };
  }
  if (b.endsWith('re')) {
    const st = b.slice(0, -2);
    return { pres: END.re.map((e) => st + e), pp: st + 'u', fut: b.slice(0, -1) };
  }
  return null;
}

const cache = new Map();

/** All forms of a verb: { pres:[6], imp:[6], fut:[6], cond:[6], pc:[6], pp, aux, refl, impersonal } */
export function conjugate(inf) {
  if (cache.has(inf)) return cache.get(inf);
  const ir = IRREG[inf];
  const base = ir ? { pres: ir.pres.split(' '), pp: ir.pp, fut: ir.fut } : regular(inf);
  if (!base) return null;
  const pres = base.pres;
  const impStem = (ir && ir.imp) || (pres[3] && pres[3] !== '-' ? pres[3].replace(/ons$/, '') : '');
  const imp = END.imp.map((e) => joinStem(impStem, e));
  const fut = END.fut.map((e) => base.fut + e);
  const cond = END.imp.map((e) => base.fut + e);
  const refl = isReflexive(inf);
  const aux = refl || ETRE.has(bare(inf)) ? 'être' : 'avoir';
  const auxPres = aux === 'être' ? IRREG['être'].pres.split(' ') : IRREG['avoir'].pres.split(' ');
  const agree = (a, i) => (aux === 'être' ? `${a} ${base.pp}${i < 3 ? '(e)' : '(e)s'}` : `${a} ${base.pp}`);
  const pc = auxPres.map(agree);
  const auxImp = aux === 'être' ? ['étais', 'étais', 'était', 'étions', 'étiez', 'étaient'] : ['avais', 'avais', 'avait', 'avions', 'aviez', 'avaient'];
  const pqp = auxImp.map(agree);
  const subjStem = pres[5] && pres[5] !== '-' ? pres[5].replace(/ent$/, '') : '';
  const subj = SUBJ_IRREG[bare(inf)] ? SUBJ_IRREG[bare(inf)].split(' ')
    : ['e', 'es', 'e', null, null, 'ent'].map((e, i) => (e === null ? imp[i] : subjStem + e));
  const out = { inf, pres, imp, fut, cond, pc, pqp, subj, pp: base.pp, aux, refl, impersonal: !!(ir && ir.impersonal) };
  if (out.impersonal) {
    for (const k of ['pres', 'imp', 'fut', 'cond', 'pc', 'pqp', 'subj']) out[k] = out[k].map((f, i) => (i === 2 ? f : '-'));
  }
  cache.set(inf, out);
  return out;
}

function joinStem(stem, end) {
  // mange + ions -> mangions ; commenç + ions -> commencions
  if (end.startsWith('i') && stem.endsWith('ge')) return stem.slice(0, -1) + end;
  if (end.startsWith('i') && stem.endsWith('ç')) return stem.slice(0, -1) + 'c' + end;
  return stem + end;
}

const VOWEL = /^[aeiouyàâäéèêëîïôöùûüœh]/i;
const H_ASPIRE = /^(hockey|haut|huit|héros|honte|hasard|haïr)/i;
export const startsWithVowel = (w) => VOWEL.test(w) && !H_ASPIRE.test(w);

/** Adds the subject (and reflexive) pronoun: "j'aime", "il se lève", "je me suis levé(e)".
 *  For the subjunctive (tense 'subj') it also adds que: "que je sois", "qu'il vienne". */
export function withPronoun(v, i, form, tense = '') {
  let subj = PERSONS[i];
  if (v.impersonal) subj = 'il';
  let words = form;
  if (v.refl) {
    const r = ['me', 'te', 'se', 'nous', 'vous', 'se'][i];
    words = (r.length === 2 && startsWithVowel(form) ? r[0] + "'" : r + ' ') + form;
  }
  const out = subj === 'je' && startsWithVowel(words) ? "j'" + words : subj + ' ' + words;
  if (tense !== 'subj') return out;
  return startsWithVowel(out) ? "qu'" + out : 'que ' + out;
}

/** Every acceptable spelling of a form, for checking typed answers. */
export function acceptable(form) {
  if (!form.includes('(e)')) return [form];
  const base = form.replace('(e)s', '').replace('(e)', '');
  if (form.includes('(e)s')) return [base + 's', base + 'es', form];
  return [base, base + 'e', form];
}

// Verbs offered in the conjugation drill, most useful first.
export const DRILL_VERBS = ['être', 'avoir', 'aller', 'faire', 'pouvoir', 'vouloir', 'venir', 'prendre', 'savoir',
  'devoir', 'dire', 'voir', 'parler', 'aimer', 'manger', 'finir', 'attendre', 'mettre', 'partir', 'sortir',
  'connaître', 'croire', 'boire', 'lire', 'écrire', 'vivre', 'comprendre', 'apprendre', 'acheter', 'appeler',
  'commencer', 'choisir', 'dormir', 'ouvrir', 'recevoir', 'envoyer', 'payer', 'préférer', 'arriver', 'rester',
  'travailler', 'habiter', 'tenir', 'courir', 'conduire', 'suivre', 'devenir', 'revenir', 'essayer', 'vendre'];

export const VERB_EN = {
  'parler': 'to speak', 'aimer': 'to love, to like', 'manger': 'to eat', 'finir': 'to finish', 'attendre': 'to wait',
  'commencer': 'to begin', 'choisir': 'to choose', 'arriver': 'to arrive', 'rester': 'to stay', 'travailler': 'to work',
  'habiter': 'to live (reside)', 'vendre': 'to sell',
};

// Turns a compact language pack (js/packs/xx.js) into the same shapes the French course uses.
//
// How a pack is written:
//   "text~romanization"      the part after ~ shows how to read it (Mandarin, Japanese, Arabic, Hindi)
//   Mandarin and Japanese text has spaces between words in the pack; they're removed on screen.
//   w:  one word per line: word|english|tag          tags: m f n (noun gender) · noun v adj adv num pron prep conj phr
//   ex: one example per line: sentence = english
//   tb: one table row per line, cells split by |     a * before a heading marks a column you can tap to hear
//       a fourth part (word|english|tag|other || other) lists other answers to accept when typing
//   q:  ? prompt => right || wrong || wrong ## why   options in the language
//       e prompt => right || wrong || wrong ## why   options in English
//       t prompt => answer || other answer ## why    type it
// Optional: levels [{ fr, cefr, upto }] (upto = number of the level's last lesson), readings, exam (see no-read.js).
// Listening, matching, word-order, meaning and typing questions are then added from the lesson's own words.

const lines = (s) => (s || '').trim().split('\n').map((x) => x.trim()).filter(Boolean);
const shortEn = (en) => en.split(/[;(]/)[0].split(', ')[0].trim() || en.replace(/[()]/g, '').split(/[;:]/)[0].trim();
const hash = (s) => { let n = 7; for (const c of s) n = (n * 31 + c.codePointAt(0)) >>> 0; return n; };
export const plain = (s) => s.normalize('NFC').replace(/(\p{Script=Cyrillic})\u0301/gu, '$1').replace(/[\u064B-\u0652\u0640]/g, '');

/** Text for the voice: no Russian stress marks, but Arabic vowel marks stay, since they change how a word is said. */
export const spoken = (s) => s.normalize('NFC').replace(/(\p{Script=Cyrillic})\u0301/gu, '$1');

// ---- romanization by rule ------------------------------------------------------
const RU = { а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'yo', ж: 'zh', з: 'z', и: 'i', й: 'y', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'kh', ц: 'ts', ч: 'ch', ш: 'sh', щ: 'shch', ъ: '', ы: 'y', ь: '’', э: 'e', ю: 'yu', я: 'ya' };
export function romRu(text) {
  const src = text.normalize('NFC')
    .replace(/(^|[^\p{L}])([Чч])то(?!\p{L})/gu, (_, a, c) => a + (c === 'Ч' ? 'Ш' : 'ш') + 'то')
    .replace(/([Сс]е)г(о\u0301?дня)/g, '$1в$2')
    .replace(/([ое]\u0301?)го(\u0301?)(?!\p{L})/gu, (m, a, b, off, s) => (/(мн|дор)$/i.test(s.slice(0, off).replace(/\u0301/g, '')) || /доро$/i.test(s.slice(0, off + 1).replace(/\u0301/g, '')) ? m : `${a}во${b}`));
  let out = '';
  [...src].forEach((ch, i, all) => {
    const low = ch.toLowerCase();
    if (!(low in RU)) { out += ch; return; }
    let r = RU[low];
    if (low === 'е') { let k = i - 1; while (all[k] === '\u0301') k--; if (k < 0 || !/\p{L}/u.test(all[k]) || /[аеёиоуыэюяъь]/i.test(all[k])) r = 'ye'; }
    out += ch !== low ? r.charAt(0).toUpperCase() + r.slice(1) : r;
  });
  return out.normalize('NFC');
}

const KI = ['g', 'kk', 'n', 'd', 'tt', 'r', 'm', 'b', 'pp', 's', 'ss', '', 'j', 'jj', 'ch', 'k', 't', 'p', 'h'];
const KV = ['a', 'ae', 'ya', 'yae', 'eo', 'e', 'yeo', 'ye', 'o', 'wa', 'wae', 'oe', 'yo', 'u', 'wo', 'we', 'wi', 'yu', 'eu', 'ui', 'i'];
const KF = ['', 'k', 'k', 'k', 'n', 'n', 'n', 't', 'l', 'k', 'm', 'l', 'l', 'l', 'p', 'l', 'm', 'p', 'p', 't', 't', 'ng', 't', 't', 'k', 't', 'p', 't'];
// [what stays, what moves to the next syllable] when the next one starts with a vowel
const KL = ['', '|g', '|kk', 'k|s', '|n', 'n|j', '|n', '|d', '|r', 'l|g', 'l|m', 'l|b', 'l|s', 'l|t', 'l|p', '|r', '|m', '|b', 'p|s', '|s', '|ss', 'ng|', '|j', '|ch', '|k', '|t', '|p', '|'];
export function romKo(text) {
  return text.replace(/[가-힣]+/g, (word) => {
    const syl = [...word].map((c) => { const n = c.charCodeAt(0) - 0xac00; return { i: KI[Math.floor(n / 588)], v: KV[Math.floor((n % 588) / 28)], f: n % 28, out: '' }; });
    syl.forEach((s, k) => {
      const nx = syl[k + 1];
      if (!s.f) return;
      if (!nx) { s.out = KF[s.f]; return; }
      if (nx.i === '') {
        const [stay, move] = KL[s.f].split('|');
        s.out = stay;
        nx.i = nx.v === 'i' && move === 'd' ? 'j' : nx.v === 'i' && move === 't' ? 'ch' : move;
        return;
      }
      const hFinal = { 27: '', 6: 'n', 15: 'l' }[s.f];
      if (hFinal !== undefined && ['g', 'd', 'j', 's'].includes(nx.i)) { s.out = hFinal; nx.i = { g: 'k', d: 't', j: 'ch', s: 'ss' }[nx.i]; return; }
      let f = KF[s.f];
      if (nx.i === 'h' && ['k', 't', 'p'].includes(f)) { s.out = ''; nx.i = s.f === 22 ? 'ch' : f; return; }
      if (['n', 'm'].includes(nx.i)) { if (f === 'l' && nx.i === 'n') nx.i = 'l'; else f = { k: 'ng', t: 'n', p: 'm' }[f] || f; }
      else if (nx.i === 'r') {
        if (f === 'l' || f === 'n') { f = 'l'; nx.i = 'l'; } else { f = { k: 'ng', t: 'n', p: 'm' }[f] || f; nx.i = 'n'; }
      }
      s.out = f;
    });
    return syl.map((s) => s.i + s.v + s.out).join('');
  });
}

// ---- the builder ---------------------------------------------------------------
export function buildPack(src, L) {
  const ROM = new Map();
  const SEG = new Map();
  const auto = { ru: romRu, ko: romKo }[L.rom];

  /** "text~rom" -> the text shown on screen; remembers its romanization and word breaks. */
  const parse = (raw) => {
    const [t, r] = raw.split('~').map((x) => x.trim());
    let text = t;
    if (L.spaceless || r) {
      const toks = t.split(/\s+/);
      if (L.spaceless) text = toks.join('');
      if (toks.length > 1) {
        if (L.spaceless) SEG.set(text, toks);
        const rs = (r || '').split(/\s+/);
        if (rs.length === toks.length) toks.forEach((k, i) => { const w = k.replace(/[。，、？！،؟.!?।]/g, ''); if (w && !ROM.has(w)) ROM.set(w, rs[i].replace(/[.,?!]/g, '').toLowerCase()); });
      }
    }
    if (r) ROM.set(text, r);
    return text;
  };
  const romOf = (text) => (auto ? (/[\p{Script=Cyrillic}\p{Script=Hangul}]/u.test(text) ? auto(text) : '') : ROM.get(text) || '');
  const prose = (s) => s.replace(/\*\*.+?\*\*|\*([^*]+?)\*/g, (m, x) => (x === undefined ? m : `*${parse(x)}*`));
  const opts = (s) => s.split('||').map((o) => parse(o.trim()));

  const VOCAB = [];
  const byFr = new Map();
  const conj = src.conj || null;
  const verbs = conj ? conj.verbs : {};
  const examples = [];

  const levels = src.levels || [{ fr: 'First steps', cefr: 'A1', upto: src.split || 6 }, { fr: 'Everyday life', cefr: 'A1–A2', upto: src.lessons.length }];
  // A phrasal verb such as « gi opp » also teaches the forms of its main verb.
  const verbIn = (w, tag) => (verbs[w] ? w : tag === 'v' && src.phrasal && verbs[w.split(' ')[0]] ? w.split(' ')[0] : null);

  const LESSONS = src.lessons.map((S, li) => {
    const words = lines(S.w).map((ln) => {
      const [w, en, tag = 'phr', ...alt] = ln.split('|').map((x) => x.trim());
      const fr = w.split('/').map(parse).join('/');
      if (!byFr.has(fr)) { const v = { id: fr, fr, en, tag, exFr: '', exEn: '', ...(alt.length ? { alt: alt.filter(Boolean) } : {}) }; byFr.set(fr, v); VOCAB.push(v); }
      return fr;
    });
    const teach = S.t.map((pg) => {
      const out = { h: pg.h };
      if (pg.p) out.p = [].concat(pg.p).map(prose);
      if (pg.tip) out.tip = prose(pg.tip);
      if (pg.tb) {
        const rows = lines(pg.tb).map((r) => r.split('|').map((c) => c.trim()));
        const fr = [];
        const head = rows[0].map((c, i) => { if (c.startsWith('*')) { fr.push(i); return c.slice(1); } return c; });
        out.tb = { head, fr, rows: rows.slice(1).map((r) => r.map((c, i) => (fr.includes(i) ? c.split(', ').map(parse).join(', ') : c))) };
      }
      if (pg.ex) out.ex = lines(pg.ex).map((ln) => { const k = ln.lastIndexOf(' = '); const e = [parse(ln.slice(0, k)), ln.slice(k + 3).trim()]; examples.push({ li, fr: e[0], en: e[1] }); return e; });
      return out;
    });
    const own = lines(S.q).map((ln) => {
      const kind = ln[0];
      const [body, why] = ln.slice(1).split('##').map((x) => x.trim());
      const [prompt, ans] = body.split('=>').map((x) => x.trim());
      if (kind === 't') return { t: prose(prompt), a: opts(ans), ...(why ? { why: prose(why) } : {}) };
      return { c: prose(prompt), o: kind === 'e' ? ans.split('||').map((x) => x.trim()) : opts(ans), tl: kind === '?', ...(why ? { why: prose(why) } : {}) };
    });
    return { id: S.id, level: levels.findIndex((l) => li < l.upto) + 1, fr: parse(S.title), en: S.en, words, verbs: [...new Set(words.map((w) => verbIn(w, byFr.get(w).tag)).filter(Boolean))], teach, own };
  });

  for (const sc of src.scenes || []) for (const ln of lines(sc.lines)) { const k = ln.lastIndexOf(' = '); examples.push({ li: 99, fr: parse(ln.slice(2, k)), en: ln.slice(k + 3).trim() }); }
  // Each word's flashcard shows a sentence from the course that uses it.
  const norm = (s) => ` ${plain(s).toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu, ' ').trim()} `;
  const exN = examples.filter((e) => /\s/.test(e.fr) || SEG.has(e.fr)).map((e) => ({ ...e, n: norm(SEG.has(e.fr) ? SEG.get(e.fr).join(' ') : e.fr) }));
  for (const v of VOCAB) {
    const hit = exN.find((e) => v.fr.split('/').some((f) => e.n.includes(norm(SEG.has(f) ? SEG.get(f).join(' ') : f)) && plain(e.fr) !== plain(f)));
    // No exact match: look for the word in another form (bilen, skrev).
    const near = !hit && src.forms ? src.forms(v.fr, v.tag, verbs).map(norm) : [];
    const e = hit || exN.find((x) => near.some((f) => x.n.includes(f)));
    if (e) { v.exFr = e.fr; v.exEn = e.en; }
  }

  // Questions every lesson gets, made from its own words and sentences.
  for (const Lx of LESSONS) {
    const W = Lx.words.map((f) => byFr.get(f)).filter((w) => w && !w.fr.includes('/'));
    const uniq = W.filter((w, i) => W.findIndex((x) => shortEn(x.en) === shortEn(w.en)) === i);
    const at = (k, step) => uniq[(k + step) % uniq.length];
    const quiz = [];
    if (uniq.length >= 4) {
      const s = hash(Lx.id) % uniq.length;
      const three = (k, f) => [at(k, 0), at(k, 1), at(k, 2)].map(f);
      quiz.push({ l: at(s, 0).fr, o: three(s, (w) => w.fr) });
      quiz.push({ m: [0, 1, 2, 3].map((k) => [at(s, k).fr, shortEn(at(s, k).en)]) });
      quiz.push({ c: `What does *${at(s, 4).fr}* mean?`, o: three(s + 4, (w) => shortEn(w.en)), tl: false, hear: at(s, 4).fr });
      quiz.push(...Lx.own);
      quiz.push({ l: at(s, 5).fr, o: three(s + 5, (w) => w.fr) });
      quiz.push({ t: `“${shortEn(at(s, 2).en)}” in ${L.name}:`, a: [at(s, 2).fr, ...(at(s, 2).alt || [])] });
    } else quiz.push(...Lx.own);
    const sents = Lx.teach.flatMap((p) => p.ex || []).map(([fr, en]) => ({ fr, en, toks: (SEG.get(fr) || fr.split(/\s+/)) }))
      .filter((x) => x.toks.length >= 3 && x.toks.length <= 8 && /[.!?。？！؟।]$/.test(x.fr) && !/[.!?。？！؟।].*[.!?。？！؟।]$/.test(x.fr));
    sents.slice(0, 1).concat(sents.slice(-1)).filter((x, i, a) => a.indexOf(x) === i).forEach((x) => {
      const strip = (w) => w.replace(/[.!?。？！؟।,،，、¿¡—]/g, '');
      // A word can be read differently from sentence to sentence, so tiles take their reading from this one.
      const rs = (L.rom === 'given' ? ROM.get(x.fr) || '' : '').split(/\s+/);
      const pairs = x.toks.map((t, i) => [strip(t), rs.length === x.toks.length ? rs[i].replace(/[.,?!]/g, '').toLowerCase() : '']).filter(([t]) => t);
      quiz.splice(quiz.length - 1, 0, { r: x.en, a: x.fr, tiles: pairs.map(([t]) => t), roms: pairs.map(([, r]) => r) });
    });
    Lx.quiz = quiz;
    delete Lx.own;
  }

  const SCENES = (src.scenes || []).map((s) => ({
    id: s.id, title: parse(s.title), en: s.en, level: s.level || 'A1', place: s.place, decor: s.decor, gloss: {},
    cast: Object.fromEntries(Object.entries(s.cast).map(([k, [name, g]]) => [k, { name, g, pitch: g === 'f' ? 1.1 : 0.9 }])),
    lines: lines(s.lines).map((ln) => { const k = ln.lastIndexOf(' = '); return [ln[0], parse(ln.slice(2, k)), ln.slice(k + 3).trim()]; }),
    quiz: s.quiz.map(([q, ...a]) => { const c = hash(q) % a.length; const list = a.slice(1); list.splice(c, 0, a[0]); return { q, a: list, c }; }),
  }));

  // ---- verbs: forms come from the pack; compound pasts are built from helper + participle
  const persons = conj ? conj.persons : [];
  const TENSES = conj ? { pres: conj.names[0], ...(conj.names[1] ? { past: conj.names[1] } : {}), ...(conj.names[2] ? { perf: conj.names[2] } : {}) } : {};
  const conjugate = (inf) => {
    const v = verbs[inf];
    if (!v) return null;
    const [, pres, past, perf] = v;
    const out = { inf, en: v[0], pres: pres.split(' ').map((x) => x.replace(/_/g, ' ')) };
    if (past) {
      if (conj.aux) { const [a, pp] = past.split(' '); out.past = conj.aux[a].split(' ').map((x, i) => `${x} ${conj.agree && a === 'e' ? pp.replace(/o$/, i < 3 ? 'o/a' : 'i/e') : pp}`); } else out.past = past.split(' ').map((x) => x.replace(/_/g, ' '));
    }
    if (perf) out.perf = [perf];
    return out;
  };

  const READINGS = (src.readings || []).map((r) => ({
    ...r,
    paras: r.text.trim().split(/\n\s*\n/).map((para) => lines(para).map((ln) => { const k = ln.lastIndexOf(' = '); return [parse(ln.slice(0, k)), ln.slice(k + 3).trim()]; })),
    quiz: lines(r.q).map((ln) => { const [body, why] = ln.split('##').map((x) => x.trim()); const [c, ans] = body.split('=>').map((x) => x.trim()); return { c, o: opts(ans), ...(why ? { why: why.replace(/\*/g, '') } : {}) }; }),
  }));

  return {
    VOCAB, LESSONS, SCENES, READINGS, ROM, SEG, romOf,
    LEVELS: levels.map((l, i) => ({ n: i + 1, fr: l.fr, en: '', cefr: l.cefr })),
    EXAM: src.exam || null,
    // Endings of nouns and adjectives, so a tapped « bilen » finds « bil ». Only for packs that spell them out.
    inflect: src.forms ? (w) => (w.tag === 'v' ? [] : src.forms(w.fr, w.tag, verbs)) : null,
    DRILL_UNLOCK: { repete: LESSONS[0].id, pluie: LESSONS[1].id, dictee: LESSONS[3].id, ...(src.unlock?.gender ? { gender: src.unlock.gender } : {}), ...(conj ? { conj: src.unlock.conj } : {}), ...(src.exam ? { tcf: src.exam.after } : {}) },
    TENSE_UNLOCK: conj ? { pres: src.unlock.conj, ...(conj.names[1] ? { past: src.unlock.past } : {}), ...(conj.names[2] ? { perf: src.unlock.perf } : {}) } : {},
    SCENE_AFTER: Object.fromEntries((src.scenes || []).map((s) => [s.id, s.after])),
    TENSES, TENSE_EN: { pres: 'present (I do)', past: 'past (I did)', perf: 'perfect (I have done)' }, PERSONS: persons,
    DRILL_VERBS: Object.keys(verbs), VERB_EN: Object.fromEntries(Object.entries(verbs).map(([k, v]) => [k, v[0]])),
    conjugate,
    withPronoun: (v, i, form, t) => `${persons[i]} ${t === 'perf' ? `${conj.have} ` : ''}${form}`,
    acceptable: (form) => (conj?.also?.[form] ? [form, ...conj.also[form]] : form.includes('/') ? [form, form.replace(/o\/a/, 'o').replace(/i\/e/, 'i'), form.replace(/o\/a/, 'a').replace(/i\/e/, 'e')] : [form]),
    startsWithVowel: () => false,
    genderRules: src.genderRules || [],
    EXPRESSIONS: (src.expressions || []).map((e) => { const [t, lit, mean = ''] = e.split(' = '); return [parse(t), lit, mean]; }),
    CHANNELS: (src.channels || []).map((c) => { const [name, level, what] = c.split('|'); return { name, level, what, q: name }; }),
    EXTRA: src.extra || {},
    PRAISE: src.praise.map(parse),
    GREET: src.greet.map(parse),
  };
}

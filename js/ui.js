// Small DOM helpers shared by every screen.
import { lookup, nounForms, isNoun } from './lexicon.js';
import { speak, say, recordingFor } from './speech.js';
import { state, save } from './store.js';
import { createCard, cardId } from './srs.js';
import { vocabById, romOf, SEG, PRAISE } from './pack.js';
import { LANG, isFr, HTML_LANG } from './lang.js';
import { plain } from './packs/build.js';

export function h(tag, props, ...children) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (v == null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k === 'html') el.innerHTML = v;
    else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
    else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2).toLowerCase(), v);
    else if (v === true) el.setAttribute(k, '');
    else el.setAttribute(k, v);
  }
  for (const c of children.flat(Infinity)) {
    if (c == null || c === false) continue;
    el.append(c.nodeType ? c : document.createTextNode(String(c)));
  }
  return el;
}

const svg = (d, extra = '') => `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${d}</svg>`;
export const icon = {
  today: svg('<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/><path d="M8.5 14.5l2.2 2.2 4.8-4.7"/>'),
  learn: svg('<path d="M3 6.5c3-1.5 6-1.5 9 .5 3-2 6-2 9-.5V19c-3-1.5-6-1.5-9 .5-3-2-6-2-9-.5z"/><path d="M12 7v12.5"/>'),
  gear: svg('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z"/>'),
  cards: svg('<rect x="6" y="3.5" width="13" height="16" rx="2" transform="rotate(8 12.5 11.5)"/><rect x="4" y="5" width="13" height="16" rx="2" fill="var(--surface)"/><path d="M7.5 10h6M7.5 13.5h4"/>'),
  watch: svg('<rect x="2.5" y="4.5" width="19" height="13" rx="2.5"/><path d="M10 8.5v5l4.5-2.5z" fill="currentColor"/><path d="M8 21h8"/>'),
  practice: svg('<path d="M4 20l1-4L16.5 4.5a2.1 2.1 0 013 3L8 19z"/><path d="M14 7l3 3"/>'),
  me: svg('<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c1-4 4-6 7.5-6s6.5 2 7.5 6"/>'),
  speaker: svg('<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 010 6M18 6.5a7.5 7.5 0 010 11"/>'),
  slow: svg('<path d="M3 15c0-3.5 3-6.5 7-6.5s7 3 7 6.5H3z"/><path d="M17 15h2.5a1.5 1.5 0 000-3H17"/><path d="M6 15v2M14 15v2"/><circle cx="20" cy="9" r="1.2"/>'),
  play: svg('<path d="M7 4.5v15l12-7.5z" fill="currentColor"/>'),
  pause: svg('<rect x="6" y="4.5" width="4" height="15" rx="1" fill="currentColor"/><rect x="14" y="4.5" width="4" height="15" rx="1" fill="currentColor"/>'),
  prev: svg('<path d="M18 5L8 12l10 7z" fill="currentColor"/><path d="M6 5v14"/>'),
  next: svg('<path d="M6 5l10 7-10 7z" fill="currentColor"/><path d="M18 5v14"/>'),
  repeat: svg('<path d="M4 12a8 8 0 0114-5.3L20 9"/><path d="M20 4v5h-5"/><path d="M20 12a8 8 0 01-14 5.3L4 15"/><path d="M4 20v-5h5"/>'),
  mic: svg('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0013 0M12 17.5V21"/>'),
  back: svg('<path d="M15 5l-7 7 7 7"/>'),
  close: svg('<path d="M6 6l12 12M18 6L6 18"/>'),
  plus: svg('<path d="M12 5v14M5 12h14"/>'),
  check: svg('<path d="M5 12.5l4.5 4.5L19 7"/>'),
  flame: svg('<path d="M12 21c-4 0-6.5-2.6-6.5-6 0-3.7 3-5.6 3.8-9 2.4 1.5 3.4 3.6 3.2 6 1.1-.6 1.9-1.8 2.1-3.2 1.9 1.7 3.9 3.7 3.9 6.4 0 3.3-2.5 5.8-6.5 5.8z"/>'),
  arrow: svg('<path d="M9 5l7 7-7 7"/>'),
};

export function iconBtn(name, label, onClick, cls = '') {
  return h('button', { class: `icon-btn ${cls}`, 'aria-label': label, title: label, onclick: onClick, html: icon[name] });
}

export function toast(msg) {
  const el = h('div', { class: 'toast', role: 'status' }, msg);
  document.body.append(el);
  requestAnimationFrame(() => el.classList.add('show'));
  setTimeout(() => { el.classList.remove('show'); setTimeout(() => el.remove(), 300); }, 2200);
}

/** Bottom sheet. Returns a close function. */
export function sheet(content, { onClose } = {}) {
  document.querySelector('.sheet-wrap')?.remove();
  const wrap = h('div', { class: 'sheet-wrap' });
  const close = () => { wrap.classList.remove('open'); setTimeout(() => wrap.remove(), 220); onClose?.(); };
  const panel = h('div', { class: 'sheet', role: 'dialog', 'aria-modal': 'true' },
    h('div', { class: 'sheet-grab' }), iconBtn('close', 'Close', close, 'sheet-close'), content);
  wrap.append(h('div', { class: 'sheet-scrim', onclick: close }), panel);
  document.body.append(wrap);
  requestAnimationFrame(() => wrap.classList.add('open'));
  const onKey = (e) => { if (e.key === 'Escape') { close(); document.removeEventListener('keydown', onKey); } };
  document.addEventListener('keydown', onKey);
  return close;
}

/** How to read a word or sentence in a non-Latin script, or null (also when switched off in settings). */
export const rom = (text, cls = '') => {
  const r = LANG.rom && state.settings.showRom !== false ? romOf(text) : '';
  return r ? h('span', { class: `rom ${cls}`, lang: 'und-Latn' }, r) : null;
};
/** Attributes for any text box where you type the language. */
export const typeAttrs = { autocomplete: 'off', autocapitalize: 'off', autocorrect: 'off', spellcheck: 'false', lang: HTML_LANG, dir: LANG.dir ? 'auto' : null };
export const praise = () => PRAISE[Math.floor(Math.random() * PRAISE.length)];

/** A word in the language, coloured by gender, with its article when it's a noun. */
export function frWord(w, cls = '') {
  if (!isNoun(w.tag)) return h('span', { class: `fr ${cls}`, lang: HTML_LANG }, w.fr.split('/').map((f, i) => [i ? ' / ' : '', f]), rom(w.fr.split('/')[0]));
  const forms = nounForms(w);
  return h('span', { class: `fr ${cls}` }, forms.map((f, i) => [i ? h('span', { class: 'sep' }, ' · ') : null, h('span', { class: `g-${f.g}` }, f.text)]), rom(w.fr.split('/')[0]));
}

export const tagLabel = (tag) => ({
  m: 'masculine noun', f: 'feminine noun', n: 'neuter noun', c: 'common-gender noun', noun: 'noun', mf: 'noun (masc. & fem.)', mpl: 'masculine plural noun', fpl: 'feminine plural noun',
  v: 'verb', adj: 'adjective', adv: 'adverb', prep: 'preposition', pron: 'pronoun', conj: 'conjunction', det: 'determiner', num: 'number', phr: 'expression',
}[tag] || '');

// Splits a French sentence into words (keeping apostrophes and hyphens) and the gaps between them.
const TOKEN = /([A-Za-zÀ-ÖØ-öø-ÿŒœÆæ0-9]+(?:['’][A-Za-zÀ-ÖØ-öø-ÿŒœÆæ]+)*(?:-[A-Za-zÀ-ÖØ-öø-ÿŒœÆæ]+)*['’]?)|([^A-Za-zÀ-ÖØ-öø-ÿŒœÆæ0-9]+)/g;
const TOKEN_ANY = /([\p{L}\p{M}\p{N}]+(?:['’-][\p{L}\p{M}]+)*)|([^\p{L}\p{M}\p{N}]+)/gu;
export function tokenize(text) {
  const out = [];
  if (!isFr) {
    // Mandarin and Japanese: word breaks come from the pack, since the text has no spaces.
    let at = 0;
    for (const part of SEG.get(text) || [text]) {
      for (const m of part.matchAll(TOKEN_ANY)) out.push({ text: m[0], word: !!m[1], start: at + m.index, end: at + m.index + m[0].length });
      at += part.length;
    }
    return out;
  }
  let m;
  TOKEN.lastIndex = 0;
  while ((m = TOKEN.exec(text))) out.push({ text: m[0], word: !!m[1], start: m.index, end: m.index + m[0].length });
  return out;
}

/** Renders tappable French. Tapping a word opens the word sheet. */
export function frText(text, { gloss = {}, en = '', source = null, cls = '' } = {}) {
  const el = h('span', { class: `fr-text ${cls}`, lang: HTML_LANG });
  for (const t of tokenize(text)) {
    if (!t.word || /^\d/.test(t.text)) { el.append(t.text); continue; }
    el.append(h('span', {
      class: 'w', 'data-start': t.start, 'data-end': t.end, role: 'button', tabindex: '0',
      onclick: (e) => { e.stopPropagation(); wordSheet(t.text, { gloss, sentence: text, en, source }); },
      onkeydown: (e) => { if (e.key === 'Enter') wordSheet(t.text, { gloss, sentence: text, en, source }); },
    }, t.text));
  }
  const r = rom(text, 'block');
  if (r) el.append(r);
  return el;
}

/** Highlights the word being spoken (charIndex from the speech engine). */
export function highlightAt(container, charIndex) {
  container.querySelectorAll('.w.hl').forEach((x) => x.classList.remove('hl'));
  if (charIndex == null) return;
  for (const w of container.querySelectorAll('.w')) {
    if (charIndex >= +w.dataset.start && charIndex < +w.dataset.end) { w.classList.add('hl'); break; }
  }
}

export function wordSheet(word, { gloss = {}, sentence = '', en = '', source = null } = {}) {
  const res = lookup(word, gloss);
  const body = h('div', { class: 'word-sheet' });
  const bare = word.replace(/['’]$/, '');
  const rec = recordingFor(bare);
  body.append(h('div', { class: 'ws-head' },
    h('span', { class: 'fr ws-word', lang: HTML_LANG }, word, res.entries.length ? null : rom(word)),
    iconBtn('speaker', 'Hear the word', () => say(bare))),
  rec ? h('p', { class: 'credit' }, `Native recording: ${[rec.who, rec.where].filter(Boolean).join(', ')}`) : '');
  say(bare);
  if (res.prefix) body.append(h('p', { class: 'ws-prefix' }, h('b', { class: 'fr' }, res.prefix.form), ` = ${res.prefix.en}`));
  if (!res.entries.length) {
    body.append(h('p', { class: 'muted' }, /^[A-ZÀ-Ý]/.test(word) ? 'Probably a name.' : 'This word isn\'t in the dictionary yet. The sentence translation is below.'));
  }
  for (const e of res.entries.slice(0, 3)) {
    const vocab = e.id != null ? vocabById(e.id) : null;
    body.append(h('div', { class: 'ws-entry' },
      vocab ? frWord(vocab, 'ws-lemma') : h('span', { class: 'fr ws-lemma' }, e.lemma),
      h('div', { class: 'ws-en' }, e.en),
      e.notes?.length ? h('div', { class: 'ws-notes' }, e.notes.join(' · ')) : null,
      vocab ? h('div', { class: 'ws-tag' }, tagLabel(vocab.tag)) : null,
      vocab ? addVocabButton(vocab) : null));
  }
  if (sentence) {
    body.append(h('div', { class: 'ws-sentence' },
      h('div', { class: 'ws-sent-fr fr' }, sentence, ' ', iconBtn('speaker', 'Hear the sentence', () => speak(sentence), 'inline')),
      en ? h('div', { class: 'ws-sent-en' }, en) : null,
      saveSentenceButton(sentence, en, source)));
  }
  sheet(body);
}

function addVocabButton(w) {
  const id = cardId('v', w.id, 'r');
  const has = () => !!state.cards[id];
  const btn = h('button', { class: 'btn small ghost', disabled: has() || null }, has() ? 'In your cards' : 'Add to my cards');
  btn.onclick = () => {
    createCard('v', w.id, 'r', { added: Date.now() - 1e12 }); // jump the queue: it's next among new words
    save();
    btn.textContent = 'Added. It comes up in your next review';
    btn.disabled = true;
  };
  return btn;
}

function saveSentenceButton(fr, en, source) {
  const exists = state.custom.some((c) => c.fr === fr);
  const btn = h('button', { class: 'btn small ghost', disabled: exists || null }, exists ? 'Sentence saved' : 'Save sentence as a card');
  btn.onclick = () => {
    addCustom({ fr, en: en || '(add a translation in your cards)', tag: 'phr', src: source });
    btn.textContent = 'Saved to your cards';
    btn.disabled = true;
  };
  return btn;
}

export function addCustom({ fr, en, tag = 'phr', ctx = '', ctxEn = '', src = null }) {
  const id = (state.custom.reduce((m, c) => Math.max(m, c.id), 0) || 0) + 1;
  state.custom.push({ id, fr, en, tag, ctx, ctxEn, src, at: Date.now() });
  createCard('c', id, 'r', { added: Date.now() - 1e12 });
  save();
  return id;
}

// ---- answer checking -------------------------------------------------------

export const stripAccents = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '');
export const normalize = (s) => plain(s).toLowerCase().replace(/[’‘]/g, "'").replace(/œ/g, 'oe').replace(/[«»"“”.,!?;:()…–—¿¡。，、？！「」؟،؛।-]/g, ' ').replace(/\s+/g, ' ').trim();

/** 'exact' | 'accent' (right except accents) | 'wrong' */
export function checkAnswer(input, accepted) {
  const a = normalize(input);
  if (!a) return 'wrong';
  const list = accepted.map(normalize);
  if (list.includes(a)) return 'exact';
  // Typing the romanization counts: most phone keyboards start out in Latin letters.
  const compact = (x) => stripAccents(x).replace(/[^a-z0-9]/g, '');
  if (LANG.rom && /^[\x00-\u036f\u1e00-\u1eff\u2000-\u206f]+$/.test(a) && accepted.some((x) => { const r = romOf(x); return r && compact(normalize(r)) === compact(a); })) return 'exact';
  if (LANG.spaceless && list.some((x) => x.replace(/ /g, '') === a.replace(/ /g, ''))) return 'exact';
  if (list.map(stripAccents).includes(stripAccents(a))) return 'accent';
  const loose = (x) => stripAccents(x).replace(/'/g, '').replace(/\s+/g, ' ');
  if (list.map(loose).includes(loose(a))) return 'accent';
  return 'wrong';
}

/** Word-level comparison for dictation and speaking. Returns words of the target marked ok/miss and a score 0-1. */
export function compareWords(target, said) {
  // Languages written without spaces are compared character by character; romanized typing against the romanization.
  const latin = LANG.rom && /[a-z]/i.test(said) && !/[^\x00-\u036f\u1e00-\u1eff\u2000-\u206f]/.test(said);
  const cut = (s) => (LANG.spaceless && !latin ? [...normalize(s).replace(/ /g, '')] : normalize(s).split(' ')).filter(Boolean);
  const T = cut(latin ? stripAccents(romOf(target)) : target);
  const S = cut(latin ? stripAccents(said) : said);
  const eq = (x, y) => (x === y ? 1 : stripAccents(x) === stripAccents(y) ? 0.5 : 0);
  // Longest common subsequence, allowing accent-only matches at half credit.
  const n = T.length;
  const m = S.length;
  const dp = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      const e = eq(T[i], S[j]);
      dp[i][j] = Math.max(e ? e + dp[i + 1][j + 1] : 0, dp[i + 1][j], dp[i][j + 1]);
    }
  }
  const marks = [];
  let i = 0;
  let j = 0;
  while (i < n) {
    const e = j < m ? eq(T[i], S[j]) : 0;
    if (e && dp[i][j] === e + dp[i + 1][j + 1]) { marks.push({ w: T[i], ok: e === 1 ? 'ok' : 'accent' }); i++; j++; }
    else if (j < m && dp[i][j + 1] >= dp[i + 1][j]) j++;
    else { marks.push({ w: T[i], ok: 'miss' }); i++; }
  }
  const score = n ? dp[0][0] / Math.max(n, m * 0.8) : 0;
  return { marks, score: Math.min(1, score) };
}

export function renderMarks(marks) {
  return h('p', { class: 'marks fr' }, marks.map((m) => [h('span', { class: `mk mk-${m.ok}` }, m.w), LANG.spaceless ? '' : ' ']));
}

export function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

export const ACCENTS = [...(LANG.letters || '')];
/** Row of accent keys that types into the given input. */
export function accentBar(input) {
  if (!ACCENTS.length) return h('span', { hidden: true });
  return h('div', { class: 'accent-bar', 'aria-label': 'Accented letters' }, ACCENTS.map((ch) => h('button', {
    type: 'button', class: 'acc',
    onpointerdown: (e) => e.preventDefault(),
    onclick: () => {
      const s = input.selectionStart ?? input.value.length;
      const e = input.selectionEnd ?? input.value.length;
      input.value = input.value.slice(0, s) + ch + input.value.slice(e);
      input.setSelectionRange(s + 1, s + 1);
      input.focus();
      input.dispatchEvent(new Event('input'));
    },
  }, ch)));
}

export function header(title, { back = null, sub = null, right = null } = {}) {
  return h('header', { class: 'top' },
    back ? h('a', { class: 'icon-btn', href: back, 'aria-label': 'Back', html: icon.back }) : null,
    h('div', { class: 'top-titles' }, h('h1', { class: /[^\x00-\u024f\u2000-\u206f]/.test(title) ? 'upright' : null }, title), sub ? h('p', { class: 'top-sub' }, sub) : null),
    right);
}

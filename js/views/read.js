// Graded reading: read (or listen first, TCF-style), tap any word, then answer questions.
import { h, header, frText, highlightAt, icon, shuffle } from '../ui.js';
import { state, save, bump } from '../store.js';
import { speak, stopSpeaking } from '../speech.js';
import { READINGS, READING_LEVELS } from '../pack.js';
import { T, HTML_LANG } from '../lang.js';
import { lessonById, lessonNumber, isDone } from '../progress.js';

const afterLesson = (r) => (r.after ? lessonById(r.after) : null);

/** The list of texts, shown in the « Lire » tab of Regarder. */
export function readingList(root) {
  root.append(h('p', { class: 'lede' }, `${T('Short texts in the formats of the TCF: posters, messages, announcements, articles and opinions.', 'Posters, messages, ads, articles, letters and stories, from easy to hard.')} Tap any word for its meaning, listen to the whole text, then check your understanding.`));
  const list = h('div', { class: 'scene-list' });
  let last = '';
  for (const r of READINGS) {
    if (r.level !== last) {
      list.append(h('h3', { class: 'level-head' }, h('span', { class: 'lvl-chip' }, r.level), READING_LEVELS[r.level]));
      last = r.level;
    }
    const done = state.readings?.[r.id];
    const after = afterLesson(r);
    const early = after && !isDone(after.id);
    list.append(h('a', { class: `scene-card read-card ${done ? 'done' : ''} ${early ? 'early' : ''}`, href: `#/read/${r.id}` },
      h('div', { class: 'read-decor', 'aria-hidden': 'true' }, h('span', { class: 'mono' }, r.level)),
      h('div', { class: 'scene-info' },
        h('div', { class: 'scene-title fr' }, r.title),
        h('div', { class: 'scene-sub' }, early ? `Best after lesson ${lessonNumber(after.id)}: ${after.fr}` : `${r.kind} · ${r.en}`)),
      h('div', { class: 'scene-state' }, done ? h('span', { class: 'score mono' }, `${done.score}/${r.quiz.length}`) : h('span', { class: 'mins mono' }, `${minutes(r)} min`))));
  }
  root.append(list);
}

const sentences = (r) => r.paras.flat();
const minutes = (r) => Math.max(1, Math.round(sentences(r).reduce((n, [fr]) => n + fr.split(' ').length, 0) / 60));

export function readingView(root, id) {
  const r = READINGS.find((x) => x.id === id);
  if (!r) { root.append(h('a', { href: '#/watch?tab=read' }, 'Back to reading')); return null; }
  root.append(header(r.title, { back: '#/watch?tab=read', sub: `${r.level} · ${r.kind}` }));

  let showEn = false;
  let hidden = false;
  let slow = false;
  let playing = false;
  let cur = -1;
  let token = 0;
  const all = sentences(r);
  const spans = [];

  const textBox = h('article', { class: 'read-text seyes', lang: HTML_LANG });
  for (const para of r.paras) {
    const p = h('p', { class: 'rd-p' });
    for (const [fr, en] of para) {
      const s = h('span', { class: 'rd-s' }, frText(fr, { gloss: r.gloss || {}, en, source: { reading: r.id } }), ' ');
      spans.push(s);
      p.append(s);
    }
    textBox.append(p, h('p', { class: 'rd-en', hidden: true }, para.map(([, en]) => en).join(' ')));
  }
  const cover = h('button', { class: 'rd-cover', hidden: true, onclick: () => setHidden(false) },
    h('b', null, 'Listening first'), h('span', null, 'Listen, answer the questions, then tap here to read the text.'));

  const playBtn = h('button', { class: 'btn primary rd-play', onclick: () => (playing ? pause() : play()) });
  const chip = (label, on, fn) => {
    const b = h('button', { class: `chip ${on ? 'on' : ''}`, 'aria-pressed': on, onclick: () => { fn(); } }, label);
    return b;
  };
  const enChip = chip('English', false, () => { showEn = !showEn; enChip.classList.toggle('on', showEn); enChip.setAttribute('aria-pressed', showEn); textBox.querySelectorAll('.rd-en').forEach((e) => { e.hidden = !showEn; }); });
  const slowChip = chip('Slower', false, () => { slow = !slow; slowChip.classList.toggle('on', slow); slowChip.setAttribute('aria-pressed', slow); });
  const hideChip = chip('Listen first', false, () => setHidden(!hidden));
  function setHidden(v) {
    hidden = v;
    hideChip.classList.toggle('on', hidden);
    hideChip.setAttribute('aria-pressed', hidden);
    textBox.classList.toggle('rd-hidden', hidden);
    cover.hidden = !hidden;
  }
  const drawPlay = () => { playBtn.replaceChildren(h('span', { html: playing ? icon.pause : icon.play }), playing ? ' Pause' : cur > 0 ? ' Continue' : ' Listen'); };
  drawPlay();

  root.append(h('div', { class: 'rd-controls' }, playBtn, h('div', { class: 'controls-chips' }, slowChip, enChip, hideChip)),
    h('div', { class: 'rd-wrap' }, textBox, cover),
    h('p', { class: 'small muted' }, `Tap a word for its meaning and the sentence translation. « Listen first » hides the text${T(', like the TCF listening test', ' so you can practise listening')}.`));

  function mark(i) {
    spans.forEach((s, j) => s.classList.toggle('cur', j === i));
    if (i >= 0 && !hidden) spans[i].scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }
  function say(i) {
    if (i >= all.length) { playing = false; cur = -1; mark(-1); drawPlay(); return; }
    cur = i;
    mark(i);
    const my = ++token;
    speak(all[i][0], {
      rate: state.settings.rate * (slow ? 0.75 : 1),
      onboundary: (ci) => { if (my === token) highlightAt(spans[i], ci); },
      onend: () => {
        if (my !== token) return;
        highlightAt(spans[i], null);
        if (playing) setTimeout(() => { if (my === token && playing) say(i + 1); }, 350);
      },
    });
  }
  function play() { playing = true; drawPlay(); say(cur < 0 ? 0 : cur); }
  function pause() { playing = false; token++; stopSpeaking(); drawPlay(); }

  // ---- questions
  const quizSlot = h('div', { class: 'quiz-slot' });
  root.append(h('h3', { class: 'section-h' }, 'Questions'), quizSlot);
  let qi = 0;
  let score = 0;
  const box = h('div', { class: 'quiz seyes' });
  quizSlot.append(box);
  const step = () => {
    box.replaceChildren();
    if (qi >= r.quiz.length) return finish();
    const q = r.quiz[qi];
    const opts = h('div', { class: 'opts' });
    const why = h('p', { class: 'small muted rd-why', hidden: true }, q.why || '');
    box.append(h('p', { class: 'eyebrow mono' }, `${qi + 1} / ${r.quiz.length}`), h('h3', { class: 'fr', lang: HTML_LANG }, q.c), opts, why);
    const right = q.o[0];
    for (const o of shuffle([...q.o])) {
      opts.append(h('button', {
        class: 'opt fr', lang: HTML_LANG,
        onclick: (e) => {
          opts.querySelectorAll('button').forEach((b) => { b.disabled = true; if (b.textContent === right) b.classList.add('right'); });
          if (o === right) score++;
          else e.currentTarget.classList.add('wrong');
          if (q.why) why.hidden = false;
          box.append(h('button', { class: 'btn primary block', onclick: () => { qi++; step(); } }, qi + 1 < r.quiz.length ? 'Next question' : 'See my score'));
        },
      }, o));
    }
  };
  function finish() {
    const first = !state.readings?.[r.id];
    state.readings = state.readings || {};
    state.readings[r.id] = { score: Math.max(score, state.readings[r.id]?.score || 0), at: Date.now() };
    save();
    if (first) bump('reading');
    const next = READINGS[READINGS.indexOf(r) + 1];
    box.append(h('p', { class: 'eyebrow' }, T('Compréhension', 'Understanding')),
      h('h3', { class: 'fr' }, score === r.quiz.length ? T('Parfait !', 'Perfect!') : score >= r.quiz.length / 2 ? T('Pas mal !', 'Not bad!') : T('On relit ?', 'Read it again?')),
      h('p', null, `${score} of ${r.quiz.length} correct.${score < r.quiz.length ? ' Turn on English, reread the sentences you missed, then try again.' : ''}`),
      h('div', { class: 'done-links' },
        h('button', { class: 'btn ghost', onclick: () => { qi = 0; score = 0; setHidden(false); step(); window.scrollTo({ top: 0, behavior: 'smooth' }); } }, 'Try again'),
        next ? h('a', { class: 'btn primary', href: `#/read/${next.id}` }, 'Next text') : h('a', { class: 'btn primary', href: '#/watch?tab=read' }, 'All texts')));
  }
  step();

  return () => { token++; stopSpeaking(); };
}

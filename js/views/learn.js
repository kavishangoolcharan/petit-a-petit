// Lessons: teach first (explanations, tables, examples with audio), then questions
// on exactly what was taught. Mistakes come back at the end until you get them right.
import { h, icon, header, frText, frWord, sheet, shuffle, checkAnswer, accentBar, normalize, rom, typeAttrs, praise } from '../ui.js';
import { LESSONS, LEVELS, DRILL_UNLOCK, TENSE_UNLOCK, TENSES } from '../pack.js';
import { isFr, NAME, T, HTML_LANG, LANG } from '../lang.js';
import { say, stopSpeaking, slowRate, recordingFor } from '../speech.js';
import { isDone, isOpen, openEarly, skipLessons, completeLesson, lessonNumber, doneCount, lessonWords, lessonById } from '../progress.js';
import { DRILLS } from './practice.js';

// ---- the list ------------------------------------------------------------------
export function learnList(root) {
  root.append(header(T('Leçons', 'Lessons'), { sub: 'Learn it, then try it' }));
  const done = doneCount();
  root.append(h('div', { class: 'course-progress' },
    h('div', { class: 'cp-txt' }, h('b', { class: 'mono' }, `${done} / ${LESSONS.length}`), ' lessons done'),
    h('div', { class: 'cov-bar' }, h('span', { style: { width: `${(done / LESSONS.length) * 100}%` } }))));
  let currentEl = null;
  const next = LESSONS.find((l) => !isDone(l.id));
  for (const lv of LEVELS) {
    const lessons = LESSONS.filter((l) => l.level === lv.n);
    root.append(h('h3', { class: 'level-head' }, h('span', { class: 'lvl-chip' }, lv.cefr), `${T('Niveau', 'Level')} ${lv.n} · ${lv.fr}`, h('span', { class: 'lvl-en' }, lv.en)));
    const list = h('div', { class: 'lesson-list' });
    for (const L of lessons) {
      const n = lessonNumber(L.id);
      const done = isDone(L.id);
      const open = isOpen(L.id);
      const current = next && next.id === L.id;
      const row = h(open ? 'a' : 'button', {
        class: `lesson-row ${done ? 'done' : ''} ${current ? 'current' : ''} ${open ? '' : 'locked'}`,
        href: open ? `#/learn/${L.id}` : null,
        onclick: open ? null : () => lockedSheet(L),
      },
      h('span', { class: 'ln-num mono', html: done ? icon.check : String(n) }),
      h('span', { class: 'ln-body' }, h('span', { class: 'ln-fr fr', lang: HTML_LANG }, L.fr), h('span', { class: 'ln-en' }, L.en)),
      current ? h('span', { class: 'ln-go' }, 'Start') : !open ? h('span', { class: 'ln-lock', 'aria-label': 'Locked', html: lockIcon }) : done ? h('span', { class: 'ln-review' }, 'Review') : null);
      if (current) currentEl = row;
      list.append(row);
    }
    root.append(list);
  }
  if (currentEl && done > 2) setTimeout(() => currentEl.scrollIntoView({ block: 'center' }), 50);
}

const lockIcon = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V7.5a4 4 0 018 0v3"/></svg>';

function lockedSheet(L) {
  const i = LESSONS.indexOf(L);
  const prev = LESSONS[i - 1];
  const gap = LESSONS.slice(0, i).filter((l) => !isDone(l.id)).length;
  const close = sheet(h('div', null,
    h('h3', null, `Lesson ${i + 1}: ${L.fr}`),
    h('p', null, `This lesson builds on lesson ${i}, « ${prev.fr} ». Finishing that one first will make this much easier.`),
    h('div', { class: 'done-links' },
      h('a', { class: 'btn primary', href: `#/learn/${nextOpen().id}`, onclick: () => close() }, 'Go to my next lesson'),
      h('button', { class: 'btn ghost', onclick: () => { openEarly(L.id); close(); location.hash = `#/learn/${L.id}`; } }, 'Open it anyway')),
    gap > 1 ? h('div', { class: 'skip-here' },
      h('p', { class: 'small muted' }, `Already know this material? You can mark the ${gap} lessons before this one as known. They stay open to review, and their words come back for a quick check over the next month.`),
      h('button', { class: 'btn ghost block', onclick: () => { skipLessons(i); close(); location.hash = `#/learn/${L.id}`; } }, `Skip ahead to lesson ${i + 1}`)) : null));
}
const nextOpen = () => LESSONS.find((l) => !isDone(l.id)) || LESSONS[0];

// ---- rich text: **bold** and *French* (tap to hear) -------------------------------
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
function rich(s) {
  return esc(s)
    .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
    .replace(/\*(.+?)\*/g, (_, fr) => `<button type="button" class="say-inline fr" lang="${HTML_LANG}" data-say="${fr.replace(/"/g, '&quot;')}">${fr}</button>${rom(fr)?.outerHTML.replace('class="rom ', 'class="rom inline ') || ''}`);
}
function onSayClick(e) {
  const b = e.target.closest('[data-say]');
  if (b) { e.preventDefault(); say(b.dataset.say); }
}

// ---- the player ------------------------------------------------------------------
export function lessonPlayer(root, id) {
  const L = lessonById(id);
  if (!L) { root.append(h('p', null, 'Lesson not found. '), h('a', { href: '#/learn' }, 'Back to lessons')); return; }
  if (!isOpen(id)) { lockedSheet(L); location.hash = '#/learn'; return; }

  const n = lessonNumber(id);
  const pages = L.teach;
  let phase = 'teach';
  let pi = 0;
  let queue = [];
  let total = 0;
  let firstTry = 0;
  let missed = new Set();
  let answered = 0;

  const bar = h('span', { class: 'bar' });
  const top = h('div', { class: 'lesson-top' },
    h('a', { class: 'icon-btn', href: '#/learn', 'aria-label': 'Leave lesson', html: icon.close }),
    h('div', { class: 'lesson-bar' }, bar),
    h('span', { class: 'lesson-n mono' }, `${n}`));
  const stage = h('div', { class: 'lesson-stage' });
  root.append(top, stage);
  stage.addEventListener('click', onSayClick);

  const steps = () => pages.length + 1 + Math.max(total, L.quiz.length);
  const setBar = (x) => { bar.style.width = `${Math.min(100, (x / steps()) * 100)}%`; };

  function render() {
    stopSpeaking();
    stage.replaceChildren();
    window.scrollTo(0, 0);
    if (phase === 'teach') return renderTeach();
    if (phase === 'intro') return renderIntro();
    if (phase === 'quiz') return renderQuestion();
    return renderDone();
  }

  // -- teaching pages
  function renderTeach() {
    setBar(pi);
    const p = pages[pi];
    const card = h('article', { class: 'lesson-card seyes' });
    if (pi === 0) {
      card.append(h('p', { class: 'eyebrow' }, `${T('Leçon', 'Lesson')} ${n} · ${L.en}`));
      if (L.guide) card.append(h('p', { class: 'guide-ref' }, 'In your guide: ', L.guide));
    }
    if (p.h) card.append(h('h2', { class: 'lc-h' }, p.h));
    for (const t of [].concat(p.p || [])) card.append(h('p', { class: 'lc-p', html: rich(t) }));
    if (p.tb) card.append(table(p.tb));
    if (p.ex) card.append(examples(p.ex));
    if (p.tip) card.append(h('p', { class: 'lc-tip', html: rich(p.tip) }));
    stage.append(card,
      h('div', { class: 'lesson-nav' },
        pi > 0 ? h('button', { class: 'btn ghost', onclick: () => { pi--; render(); } }, 'Back') : h('span'),
        h('button', { class: 'btn primary', onclick: () => { if (pi < pages.length - 1) { pi++; } else { phase = 'intro'; } render(); } },
          pi < pages.length - 1 ? 'Continue' : 'Try it')));
  }

  function renderIntro() {
    setBar(pages.length);
    const words = lessonWords(L);
    stage.append(h('div', { class: 'lesson-card seyes center-card' },
      h('p', { class: 'eyebrow' }, T('À toi !', 'Your turn')),
      h('h2', { class: 'lc-h' }, 'Now you try'),
      h('p', null, `${L.quiz.length} questions on what you just learned. Anything you miss comes back at the end, so you finish having got every one right.`),
      words.length ? h('p', { class: 'small muted' }, `When you finish, ${words.length} words from this lesson go into your flashcards.`) : null),
    h('div', { class: 'lesson-nav' },
      h('button', { class: 'btn ghost', onclick: () => { phase = 'teach'; pi = pages.length - 1; render(); } }, 'Review the lesson'),
      h('button', { class: 'btn primary', onclick: startQuiz }, 'Start')));
  }

  function startQuiz() {
    queue = L.quiz.map((q, i) => ({ q, i, tries: 0 }));
    total = queue.length;
    firstTry = 0;
    missed = new Set();
    answered = 0;
    phase = 'quiz';
    render();
  }

  // -- questions
  function renderQuestion() {
    if (!queue.length) { phase = 'done'; return render(); }
    setBar(pages.length + 1 + answered);
    const item = queue[0];
    const q = item.q;
    const box = h('div', { class: 'quiz-box' });
    stage.append(box);
    if (item.tries) box.append(h('p', { class: 'retry-tag' }, 'Let\'s try this one again'));
    const finish = (ok, correctText, opts = {}) => {
      if (ok && !item.tries) firstTry++;
      if (!ok) missed.add(item.i);
      feedback(box, ok, correctText, q.why, opts, () => {
        queue.shift();
        answered++;
        if (!ok && item.tries < 2) { item.tries++; queue.push(item); }
        render();
      });
    };
    if ('c' in q) choiceQ(box, q, finish);
    else if ('l' in q) listenQ(box, q, finish);
    else if ('t' in q) typeQ(box, q, finish);
    else if ('r' in q) orderQ(box, q, finish);
    else if ('m' in q) matchQ(box, q, finish);
  }

  function renderDone() {
    setBar(steps());
    const score = total ? firstTry / total : 1;
    const { added } = completeLesson(L.id, score);
    const unlocks = [];
    for (const [d, lid] of Object.entries(DRILL_UNLOCK)) if (lid === L.id) unlocks.push(DRILLS.find((x) => x.id === d)?.fr);
    for (const [t, lid] of Object.entries(TENSE_UNLOCK)) if (lid === L.id) unlocks.push(`${T('Conjugaison', 'Verb forms')}: ${TENSES[t]}`);
    const nextL = LESSONS[LESSONS.indexOf(L) + 1];
    stage.append(h('div', { class: 'done seyes' },
      h('p', { class: 'eyebrow' }, isFr ? `Leçon ${n} terminée` : `Lesson ${n} complete`),
      h('h2', { class: 'fr' }, isFr ? (score >= 0.9 ? 'Excellent !' : score >= 0.6 ? 'Bien joué !' : 'Bravo, c\'est fini !') : praise()),
      h('p', null, `${firstTry} of ${total} right on the first try.${missed.size ? ' You fixed the others on the second go.' : ''}`),
      added.length ? h('div', { class: 'added' },
        h('p', { class: 'small muted' }, `Added to your flashcards (${added.length}):`),
        h('div', { class: 'word-chips' }, added.map((w) => h('button', { class: 'word-chip', onclick: () => say(w.fr.split('/')[0]) }, frWord(w))))) : null,
      unlocks.filter(Boolean).length ? h('p', { class: 'unlock-note' }, `Unlocked in ${T('Pratiquer', 'Practice')}: `, unlocks.filter(Boolean).join(', ')) : null,
      h('div', { class: 'done-links' },
        added.length ? h('a', { class: 'btn ghost', href: '#/review' }, 'Practise these words') : null,
        nextL ? h('a', { class: 'btn primary', href: `#/learn/${nextL.id}` }, `Next: ${nextL.fr}`) : h('a', { class: 'btn primary', href: '#/learn' }, 'All lessons'))));
  }

  render();
  return () => stopSpeaking();
}

// ---- teaching widgets ------------------------------------------------------------
function sayChunks(text) {
  return String(text).split(/(, | \/ )/).map((part) => (/^(, | \/ )$/.test(part) ? part : part.trim()
    ? h('button', { type: 'button', class: 'say-chip fr', lang: HTML_LANG, onclick: () => say(part) }, part, rom(part, 'block')) : part));
}

function table(tb) {
  const frCols = new Set(tb.fr || []);
  return h('div', { class: 'lc-table-wrap' }, h('table', { class: 'lc-table' },
    tb.head.some(Boolean) ? h('thead', null, h('tr', null, tb.head.map((c) => h('th', null, c)))) : null,
    h('tbody', null, tb.rows.map((r) => h('tr', null, r.map((c, i) => h('td', { class: frCols.has(i) ? 'fr-cell' : '' }, frCols.has(i) ? sayChunks(c) : c)))))));
}

function examples(ex) {
  return h('ul', { class: 'lc-ex' }, ex.map(([fr, en]) => {
    const rec = recordingFor(fr);
    return h('li', null,
      h('button', { type: 'button', class: 'ex-play', 'aria-label': `Hear: ${fr}`, html: icon.speaker, onclick: () => say(fr) }),
      h('div', { class: 'ex-txt' },
        h('div', { class: 'ex-fr fr' }, frText(fr, { en })),
        h('div', { class: 'ex-en' }, en, rec ? h('span', { class: 'native-tag', title: `Recorded by ${[rec.who, rec.where].filter(Boolean).join(', ')}` }, ' · native recording') : null)));
  }));
}

// ---- question types --------------------------------------------------------------
const looksFrench = (s, q) => q?.tl ?? (isFr && looksFr(s));
const looksFr = (s) => /[àâçéèêëîïôûùœ]|^(je|j'|tu|il|elle|on|nous|vous|ils|elles|le|la|les|l'|un|une|des|c'|ce|ma|mon|mes|sa|son|ses|ta|ton|tes|leur|que|qu'|si|au|à|y|en|du|de|d'|ne|n')\b/i.test(s) || !!recordingFor(s);

function promptEl(text) {
  return h('h2', { class: 'q-prompt', html: rich(text) });
}

function choiceQ(box, q, finish) {
  box.append(h('p', { class: 'q-kind' }, 'Choose the answer'), promptEl(q.c));
  const tl = looksFrench(q.o[0], q);
  const right = q.o[0];
  const opts = h('div', { class: 'opts' });
  for (const o of shuffle(q.o)) {
    opts.append(h('button', {
      class: `opt ${looksFrench(o, q) ? 'fr' : ''}`, 'data-v': o, lang: looksFrench(o, q) ? HTML_LANG : null,
      onclick: (e) => {
        opts.querySelectorAll('button').forEach((b) => { b.disabled = true; if (b.dataset.v === right) b.classList.add('right'); });
        const ok = o === right;
        if (!ok) e.currentTarget.classList.add('wrong');
        if (tl) say(right); else if (q.hear) say(q.hear);
        finish(ok, right, { french: tl });
      },
    }, o, looksFrench(o, q) ? rom(o) : null));
  }
  box.append(opts);
}

function listenQ(box, q, finish) {
  const play = (slow) => say(q.l, slow ? { rate: slowRate() } : {});
  box.append(h('p', { class: 'q-kind' }, 'Listen, then choose what you heard'),
    h('div', { class: 'listen-big' },
      h('button', { class: 'play-big', 'aria-label': 'Play', html: icon.speaker, onclick: () => play(false) }),
      h('button', { class: 'chip', onclick: () => play(true) }, h('span', { html: icon.slow }), 'Slower')));
  const right = q.o[0];
  const opts = h('div', { class: 'opts' });
  for (const o of shuffle(q.o)) {
    opts.append(h('button', {
      class: `opt ${/^\d/.test(o) ? 'mono' : 'fr'}`, 'data-v': o, lang: HTML_LANG,
      onclick: (e) => {
        opts.querySelectorAll('button').forEach((b) => { b.disabled = true; if (b.dataset.v === right) b.classList.add('right'); });
        const ok = o === right;
        if (!ok) e.currentTarget.classList.add('wrong');
        finish(ok, /^\d/.test(right) ? `${right} (${q.l})` : right, { french: true, sayText: q.l });
      },
    }, o, rom(o)));
  }
  box.append(opts);
  setTimeout(() => play(false), 250);
}

function typeQ(box, q, finish) {
  box.append(h('p', { class: 'q-kind' }, 'Type the answer'), promptEl(q.t));
  const input = h('input', { class: 'type-in fr', ...typeAttrs, placeholder: LANG.rom ? 'Type it in either script…' : 'Type here…' });
  const btn = h('button', { class: 'btn primary block' }, 'Check');
  const check = () => {
    if (!input.value.trim()) { input.focus(); return; }
    input.disabled = true;
    btn.remove();
    const res = checkAnswer(input.value, q.a);
    const ok = res !== 'wrong';
    finish(ok, q.a[0], { french: true, note: res === 'accent' ? 'Right, but watch the accents.' : '', typed: res === 'wrong' ? input.value : '' });
  };
  btn.onclick = check;
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); check(); } });
  box.append(input, accentBar(input), btn);
  setTimeout(() => input.focus(), 60);
}

function orderQ(box, q, finish) {
  box.append(h('p', { class: 'q-kind' }, 'Put the words in order'), h('h2', { class: 'q-prompt' }, q.r));
  const m = q.a.match(/^(.*?)\s*([.!?]?)$/);
  const words = q.tiles || m[1].split(' ');
  const end = m[2];
  const line = h('div', { class: 'tile-line fr' });
  const bank = h('div', { class: 'tile-bank fr' });
  const btn = h('button', { class: 'btn primary block', disabled: true }, 'Check');
  const placed = [];
  const refresh = () => { btn.disabled = placed.length !== words.length; };
  shuffle(words.map((w, i) => ({ w, i }))).forEach((t) => {
    const tile = h('button', { type: 'button', class: 'tile', lang: HTML_LANG }, t.w, q.roms?.[t.i] && rom(t.w) ? h('span', { class: 'rom block' }, q.roms[t.i]) : rom(t.w, 'block'));
    tile.onclick = () => {
      if (btn.dataset.done) return;
      if (tile.parentNode === bank) { line.append(tile); placed.push(t); }
      else { bank.append(tile); placed.splice(placed.indexOf(t), 1); }
      refresh();
    };
    bank.append(tile);
  });
  btn.onclick = () => {
    btn.dataset.done = '1';
    btn.remove();
    const ok = normalize(placed.map((t) => t.w).join(' ')) === normalize(words.join(' '));
    line.classList.add(ok ? 'right' : 'wrong');
    say(q.a);
    finish(ok, q.a, { french: true });
  };
  box.append(line, bank, btn);
}

function matchQ(box, q, finish) {
  box.append(h('p', { class: 'q-kind' }, 'Match the pairs'), h('h2', { class: 'q-prompt' }, `Tap a ${NAME} word, then its meaning`));
  let selected = null;
  let left = q.m.length;
  let mistakes = 0;
  const colA = h('div', { class: 'match-col' });
  const colB = h('div', { class: 'match-col' });
  const btnsA = shuffle(q.m).map(([fr, en]) => {
    const b = h('button', { class: 'opt fr', 'data-key': fr, lang: HTML_LANG }, fr, rom(fr));
    b.onclick = () => {
      if (b.disabled) return;
      colA.querySelectorAll('.sel').forEach((x) => x.classList.remove('sel'));
      b.classList.add('sel');
      selected = { fr, en, b };
      say(fr);
    };
    return b;
  });
  const btnsB = shuffle(q.m).map(([fr, en]) => {
    const b = h('button', { class: 'opt', 'data-key': fr }, en);
    b.onclick = () => {
      if (b.disabled || !selected) return;
      if (selected.fr === fr) {
        [selected.b, b].forEach((x) => { x.disabled = true; x.classList.remove('sel'); x.classList.add('right'); });
        selected = null;
        if (--left === 0) finish(mistakes === 0, '', { matched: true, mistakes });
      } else {
        mistakes++;
        b.classList.add('wrong');
        setTimeout(() => b.classList.remove('wrong'), 500);
      }
    };
    return b;
  });
  colA.append(...btnsA);
  colB.append(...btnsB);
  box.append(h('div', { class: 'match-grid' }, colA, colB));
}

function feedback(box, ok, correct, why, opts, onNext) {
  const panel = h('div', { class: `feedback ${ok ? 'fb-ok' : 'fb-bad'}`, role: 'status' },
    h('p', { class: 'fb-title' }, ok ? (opts.note ? T('Presque !', 'Almost!') : praise()) : T('Pas tout à fait', 'Not quite')),
    opts.note ? h('p', { class: 'fb-note' }, opts.note) : null,
    opts.matched && opts.mistakes ? h('p', { class: 'fb-note' }, `${opts.mistakes} wrong match${opts.mistakes > 1 ? 'es' : ''} along the way. These pairs will come back.`) : null,
    !ok && opts.typed ? h('p', { class: 'fb-note' }, 'You wrote: ', h('s', { class: 'fr' }, opts.typed)) : null,
    correct && (!ok || opts.note) ? h('p', { class: 'fb-answer' }, 'Answer: ', h('b', { class: opts.french ? 'fr' : '' }, correct, opts.french ? rom(correct) : null),
      opts.french ? h('button', { class: 'icon-btn inline', 'aria-label': 'Hear it', html: icon.speaker, onclick: () => say(opts.sayText || correct) }) : null) : null,
    why ? h('p', { class: 'fb-why' }, why) : null,
    h('button', { class: 'btn block fb-next', onclick: onNext }, 'Continue'));
  box.append(panel);
  panel.querySelector('.fb-next').focus({ preventScroll: true });
  panel.scrollIntoView({ behavior: 'smooth', block: 'end' });
}


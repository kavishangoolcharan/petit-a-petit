import { h, icon, frText } from '../ui.js';
import { counts, knownWords, coverage } from '../srs.js';
import { state, streak, todayLog } from '../store.js';
import { SCENES, EXPRESSIONS, LESSONS, VOCAB, GREET, DRILL_UNLOCK } from '../pack.js';
import { LANG, NAME, T, isFr, HTML_LANG } from '../lang.js';
import { speak } from '../speech.js';
import { nextLesson, lessonNumber, sceneAfter, isDone, drillLock, doneCount } from '../progress.js';

const SUGGEST = [
  ['dictee', T('Dictée', 'Dictation'), 'Listen and type 8 sentences'],
  ['gender', T('Le ou la ?', 'Which gender?'), 'Guess 20 genders from their endings'],
  ['repete', T('Répétez', 'Say it'), 'Say sentences aloud and check them'],
  ['conj', T('Conjugaison', 'Verb forms'), 'Practise verb forms'],
  ['pluie', T('Pluie de mots', 'Word rain'), 'Quick word game'],
  ['transparents', 'Mots transparents', 'Words you already know'],
].filter(([id]) => isFr || DRILL_UNLOCK[id]);

export function todayView(root) {
  const now = new Date();
  const hour = now.getHours();
  const date = new Intl.DateTimeFormat(isFr ? 'fr-CA' : 'en-CA', { weekday: 'long', day: 'numeric', month: 'long' }).format(now);
  const n = counts();
  const log = todayLog();
  const known = knownWords();
  const cov = coverage(known);
  const days = streak();
  const dayIndex = Math.floor(Date.now() / 864e5);

  root.append(h('header', { class: 'today-head' },
    h('div', null,
      h('p', { class: 'eyebrow' }, date),
      h('h1', { class: 'fr hello', lang: HTML_LANG }, hour >= 18 || hour < 4 ? GREET[1] : GREET[0])),
    h('a', { class: 'lang-btn', href: '#/languages', 'aria-label': `Learning ${NAME}. Change language` }, h('span', { class: 'lang-glyph fr', lang: HTML_LANG }, LANG.glyph), h('span', null, NAME)),
    h('a', { class: 'icon-btn', href: '#/me', 'aria-label': 'Progress and settings', html: icon.gear })));

  // The day's plan: a lesson first, then review, then one way to use it.
  const nextL = nextLesson();
  const lessonToday = (log.lessons || 0) > 0;
  const cardsLeft = n.total;
  const cardsDone = cardsLeft === 0 && (log.rev || log.newR);
  // Suggest a scene you're ready for, and a drill that's open.
  const ready = SCENES.filter((s) => { const a = sceneAfter(s.id); return !a || isDone(a.id); });
  // After skipping ahead, start with scenes at your own level rather than the first one.
  const unseen = ready.filter((s) => !state.scenes[s.id]);
  const nextScene = unseen.find((s) => !state.lessons[sceneAfter(s.id)?.id]?.skipped) || unseen[unseen.length - 1];
  const sceneDone = (log.scenes || 0) > 0;
  const openSug = SUGGEST.filter(([id]) => !drillLock(id));
  const sug = openSug.length ? openSug[dayIndex % openSug.length] : null;
  const practiceDone = (log.practice || 0) > 0;
  const third = nextScene && (dayIndex % 2 === 0 || !sug)
    ? planRow(`#/watch/${nextScene.id}`, sceneDone, T('Regarder', 'Watch'), `${nextScene.title} · ${nextScene.level}`, nextScene.en)
    : sug ? planRow(`#/practice/${sug[0]}`, practiceDone, T('Pratiquer', 'Practice'), sug[1], sug[2]) : null;

  root.append(h('section', { class: 'plan seyes' },
    h('h2', { class: 'plan-title' }, T('Aujourd\'hui', 'Today'), h('span', { class: 'plan-sub' }, 'about 15 minutes')),
    nextL
      ? planRow(`#/learn/${nextL.id}`, false, T('Leçon', 'Lesson'), `${lessonNumber(nextL.id)}. ${nextL.fr}`, lessonToday ? `${nextL.en} · you've done ${log.lessons} today` : nextL.en)
      : planRow('#/learn', true, T('Leçons', 'Lessons'), 'Course complete', 'Revisit any lesson'),
    Object.keys(state.cards).length
      ? planRow('#/review', cardsDone, T('Cartes', 'Cards'), cardsLeft
        ? `${n.review + n.learn} to review · ${n.newR + n.newP} new`
        : cardsDone ? 'Done for today' : 'Nothing due. Come back tomorrow', 'Spaced review of your words')
      : null,
    third));

  // Progress, framed as what you can now understand.
  // The coverage estimate comes from French frequency data, so other languages show course words instead.
  const inCourse = Object.values(state.cards).filter((c) => c.kind === 'v' && c.dir === 'r' && c.state !== 'new').length;
  const pct = isFr ? Math.round(cov * 100) : Math.round((inCourse / VOCAB.length) * 100);
  root.append(h('section', { class: 'progress-card' },
    h('div', { class: 'cov' },
      h('div', { class: 'cov-num mono' }, isFr ? `≈${pct}%` : `${pct}%`),
      h('div', { class: 'cov-txt' },
        !isFr ? h('p', null, `You've started ${inCourse} of the ${VOCAB.length} words in this course.`) : h('p', null, known ? `Your ${known} word${known === 1 ? '' : 's'} cover roughly ${pct}% of everyday spoken French.` :'Learn your first words and this fills up fast: the 100 most common words make up about half of everyday speech.'),
        h('p', { class: 'small muted' }, isFr ? 'Estimate based on word-frequency research.' : 'New words come from your lessons.'))),
    h('div', { class: 'cov-bar', role: 'img', 'aria-label': `${pct}% coverage` }, h('span', { style: { width: `${pct}%` } })),
    h('div', { class: 'stats' },
      stat(days, days === 1 ? 'day in a row' : 'days in a row', icon.flame),
      stat(`${doneCount()}/${LESSONS.length}`, 'lessons'),
      stat((log.rev || 0) + (log.newR || 0) + (log.newP || 0), 'cards today'))));

  if (days > 1) root.append(h('p', { class: 'small muted center' }, 'Missed a day? One rest day in a row won\'t break your streak.'));

  if (!EXPRESSIONS.length) return;
  const [fr, lit, meaning] = EXPRESSIONS[dayIndex % EXPRESSIONS.length];
  root.append(h('section', { class: 'expr' },
    h('p', { class: 'eyebrow' }, T('Expression du jour', 'Saying of the day')),
    h('p', { class: 'expr-fr fr' }, frText(fr, { en: meaning || lit }), ' ',
      h('button', { class: 'icon-btn inline', 'aria-label': 'Hear it', html: icon.speaker, onclick: () => speak(fr) })),
    h('p', { class: 'expr-lit' }, `Literally: ${lit}`),
    meaning ? h('p', { class: 'expr-mean' }, meaning) : null));

  root.append(h('p', { class: 'promise small muted center' }, 'No ads. No purchases. No account. Your progress stays on this phone.'));
}

function planRow(href, done, label, main, sub) {
  return h('a', { class: `plan-row ${done ? 'done' : ''}`, href },
    h('span', { class: 'plan-check', html: done ? icon.check : '' }),
    h('span', { class: 'plan-body' },
      h('span', { class: 'plan-label' }, label),
      h('span', { class: 'plan-main' }, main),
      h('span', { class: 'plan-desc' }, sub)),
    h('span', { class: 'plan-go', html: icon.arrow }));
}

function stat(value, label, ico) {
  return h('div', { class: 'stat' }, h('div', { class: 'stat-v mono' }, ico ? h('span', { class: 'stat-i', html: ico }) : null, String(value)), h('div', { class: 'stat-l' }, label));
}

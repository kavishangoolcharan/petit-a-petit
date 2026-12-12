import { h, icon, frText } from '../ui.js';
import { counts, knownWords, coverage } from '../srs.js';
import { state, streak, todayLog } from '../store.js';
import { SCENES } from '../data/scenes.js';
import { EXPRESSIONS } from '../data/lessons.js';
import { speak } from '../speech.js';

const SUGGEST = [
  ['dictee', 'Dictée', 'Listen and type 8 sentences'],
  ['gender', 'Le ou la ?', 'Guess 20 genders from their endings'],
  ['repete', 'Répétez', 'Say sentences aloud and check them'],
  ['conj', 'Conjugaison', 'Practise verb forms'],
  ['pluie', 'Pluie de mots', 'Quick word game'],
  ['transparents', 'Mots transparents', 'Words you already know'],
];

export function todayView(root) {
  const now = new Date();
  const hour = now.getHours();
  const date = new Intl.DateTimeFormat('fr-CA', { weekday: 'long', day: 'numeric', month: 'long' }).format(now);
  const n = counts();
  const log = todayLog();
  const known = knownWords();
  const cov = coverage(known);
  const days = streak();
  const dayIndex = Math.floor(Date.now() / 864e5);

  root.append(h('header', { class: 'today-head' },
    h('p', { class: 'eyebrow' }, date),
    h('h1', { class: 'fr hello' }, hour >= 18 || hour < 4 ? 'Bonsoir !' : 'Bonjour !')));

  // The day's plan: three things, in the order that works best.
  const cardsLeft = n.total;
  const cardsDone = cardsLeft === 0 && (log.rev || log.newR);
  const nextScene = SCENES.find((s) => !state.scenes[s.id]) || SCENES[dayIndex % SCENES.length];
  const sceneDone = (log.scenes || 0) > 0;
  const sug = SUGGEST[dayIndex % SUGGEST.length];
  const practiceDone = (log.practice || 0) > 0;

  root.append(h('section', { class: 'plan seyes' },
    h('h2', { class: 'plan-title' }, 'Aujourd\'hui', h('span', { class: 'plan-sub' }, 'about 15 minutes')),
    planRow('#/review', cardsDone, 'Cartes', cardsLeft
      ? `${n.review + n.learn} to review · ${n.newR + n.newP} new`
      : cardsDone ? 'Done for today' : 'Nothing due. Come back tomorrow', 'Spaced review of your words'),
    planRow(`#/watch/${nextScene.id}`, sceneDone, 'Regarder', `${nextScene.title} · ${nextScene.level}`, nextScene.en),
    planRow(`#/practice/${sug[0]}`, practiceDone, 'Pratiquer', sug[1], sug[2])));

  // Progress, framed as what you can now understand.
  const pct = Math.round(cov * 100);
  root.append(h('section', { class: 'progress-card' },
    h('div', { class: 'cov' },
      h('div', { class: 'cov-num mono' }, `≈${pct}%`),
      h('div', { class: 'cov-txt' },
        h('p', null, known ? `Your ${known} word${known === 1 ? '' : 's'} cover roughly ${pct}% of everyday spoken French.` :'Learn your first words and this fills up fast: the 100 most common words make up about half of everyday speech.'),
        h('p', { class: 'small muted' }, 'Estimate based on word-frequency research.'))),
    h('div', { class: 'cov-bar', role: 'img', 'aria-label': `${pct}% coverage` }, h('span', { style: { width: `${pct}%` } })),
    h('div', { class: 'stats' },
      stat(days, days === 1 ? 'day in a row' : 'days in a row', icon.flame),
      stat((log.rev || 0) + (log.newR || 0) + (log.newP || 0), 'cards today'),
      stat(Object.keys(state.scenes).length, `of ${SCENES.length} scenes`))));

  if (days > 0) root.append(h('p', { class: 'small muted center' }, 'Missed a day? One rest day in a row won\'t break your streak.'));

  const [fr, lit, meaning] = EXPRESSIONS[dayIndex % EXPRESSIONS.length];
  root.append(h('section', { class: 'expr' },
    h('p', { class: 'eyebrow' }, 'Expression du jour'),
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

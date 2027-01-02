import { h, icon, toast } from './ui.js';
import { state, save } from './store.js';
import { counts } from './srs.js';
import { say, onMissingVoice } from './speech.js';
import { skipLessons } from './progress.js';
import { LESSONS, LEVELS } from './pack.js';
import { LANG, NAME, T, isFr, hasChosen, setLang, HTML_LANG } from './lang.js';
import { languagesView, languageList, switchTo } from './views/languages.js';
import { todayView } from './views/today.js';
import { reviewView } from './views/review.js';
import { learnList, lessonPlayer } from './views/learn.js';
import { watchList, scenePlayer } from './views/watch.js';
import { practiceHub, practiceDrill } from './views/practice.js';
import { meView } from './views/me.js';
import { readingView } from './views/read.js';
import { NATIVE, PLATFORM, handleBackButton, latestAppBuild } from './native.js';
import { BUILD } from './build.js';

const main = document.getElementById('main');
const nav = document.getElementById('tabs');
let cleanup = null;

const TABS = [
  ['today', T('Aujourd\'hui', 'Today'), icon.today],
  ['learn', T('Leçons', 'Lessons'), icon.learn],
  ['review', T('Cartes', 'Cards'), icon.cards],
  ['watch', T('Regarder', 'Watch'), icon.watch],
  ['practice', T('Pratiquer', 'Practice'), icon.practice],
];

function drawTabs(active) {
  const due = counts();
  nav.replaceChildren(...TABS.map(([id, label, ico]) => h('a', {
    class: `tab ${active === id ? 'on' : ''}`, href: `#/${id}`, 'aria-current': active === id ? 'page' : null,
  }, h('span', { class: 'tab-i', html: ico }), h('span', { class: 'tab-l' }, label),
  id === 'review' && due.review + due.learn > 0 ? h('span', { class: 'tab-dot mono' }, due.review + due.learn > 99 ? '99+' : due.review + due.learn) : null)));
}

function route() {
  if (typeof cleanup === 'function') { try { cleanup(); } catch { /* view already gone */ } }
  cleanup = null;
  main.replaceChildren();
  window.scrollTo(0, 0);
  document.querySelector('.sheet-wrap')?.remove();

  if (!state.onboarded) { nav.hidden = true; if (hasChosen && !location.hash.startsWith('#/languages')) onboarding(main); else chooseLanguage(main); return; }

  const [path, query] = (location.hash.slice(2) || 'today').split('?');
  const params = new URLSearchParams(query || '');
  const [section, sub] = path.split('/');
  // Inside a lesson, hide the tab bar so the lesson has the whole screen.
  nav.hidden = section === 'learn' && !!sub;
  document.body.dataset.view = section;
  drawTabs(section === 'read' ? 'watch' : section);
  const page = h('div', { class: `page page-${section}` });
  main.append(page);

  if (section === 'learn' && sub) cleanup = lessonPlayer(page, sub);
  else if (section === 'learn') cleanup = learnList(page);
  else if (section === 'review') cleanup = reviewView(page);
  else if (section === 'watch' && sub) cleanup = scenePlayer(page, sub);
  else if (section === 'watch') cleanup = watchList(page, params);
  else if (section === 'read' && sub) cleanup = readingView(page, sub);
  else if (section === 'practice' && sub) cleanup = practiceDrill(page, sub);
  else if (section === 'practice') cleanup = practiceHub(page);
  else if (section === 'me') cleanup = meView(page);
  else if (section === 'languages') cleanup = languagesView(page);
  else { document.body.dataset.view = 'today'; drawTabs('today'); cleanup = todayView(page); }
}

// First launch: which language? French is already loaded; any other one reloads with its own pack.
function chooseLanguage(root) {
  root.append(h('div', { class: 'onboard' },
    h('div', { class: 'ob-hero seyes' },
      h('p', { class: 'eyebrow' }, 'Welcome'),
      h('h1', { class: 'fr ob-title' }, 'Petit ', h('em', null, 'à'), ' petit'),
      h('p', { class: 'ob-lede' }, 'Learn a language little by little, one short lesson at a time.'),
      h('p', { class: 'ob-promise' }, 'No ads · No purchases · No account')),
    h('p', { class: 'ob-q' }, 'What do you want to learn?'),
    languageList((code) => {
      if (code !== LANG.code) { switchTo(code, '#/today'); return; }
      setLang(code);
      root.replaceChildren();
      window.scrollTo(0, 0);
      onboarding(root);
    }),
    h('p', { class: 'small muted' }, 'You can add or switch languages later.')));
}

function onboarding(root) {
  const lvl1 = LESSONS.filter((l) => l.level === 1).length;
  const lvl2 = LESSONS.filter((l) => l.level <= 2).length;
  const lvl4 = LESSONS.filter((l) => l.level <= 4).length;
  const pick = { skip: 0, accent: LANG.accents[0][0], perDay: 10 };
  // A course that runs to C1 offers a start at most levels.
  const longCourse = () => {
    const names = { 1: 'I know a few words', 2: 'I know the basics', 4: 'Intermediate', 5: 'Upper intermediate', 6: 'Advanced' };
    return [[0, 'Brand new', 'Start at lesson 1'], ...LEVELS.filter((l) => names[l.n]).map((l) => {
      const n = LESSONS.filter((x) => x.level <= l.n).length;
      return [n, names[l.n], `Start at lesson ${n + 1} (${LEVELS[l.n].cefr})`];
    })];
  };
  const group = (label, options, key, cls = '') => {
    const box = h('div', { class: 'ob-group' }, h('p', { class: 'ob-q' }, label));
    const row = h('div', { class: `ob-opts ${cls}` });
    const draw = () => row.replaceChildren(...options.map(([v, title, sub]) => h('button', {
      class: `ob-opt ${pick[key] === v ? 'on' : ''}`, 'aria-pressed': pick[key] === v,
      onclick: () => { pick[key] = v; draw(); if (key === 'accent') { state.settings.accent = v; say(LANG.hello); } },
    }, h('b', null, title), sub ? h('span', null, sub) : null)));
    draw();
    box.append(row);
    return box;
  };
  root.append(h('div', { class: 'onboard' },
    h('div', { class: 'ob-hero seyes' },
      h('p', { class: 'eyebrow' }, T('Bienvenue', NAME)),
      isFr ? h('h1', { class: 'fr ob-title' }, 'Petit ', h('em', null, 'à'), ' petit') : h('h1', { class: 'fr ob-title', lang: HTML_LANG }, LANG.native),
      h('p', { class: 'ob-lede' }, `${NAME}, one short lesson at a time. Each lesson teaches first, then checks what you learned, then turns the new words into flashcards.`),
      h('p', { class: 'ob-promise' }, 'No ads · No purchases · No account')),
    group('Where are you starting?', !isFr && LEVELS.length > 2 ? longCourse() : !isFr ? [
      [0, 'Brand new', 'Start at lesson 1'],
      [lvl1, 'I know the basics', `Skip level 1 (${lvl1} lessons)`],
    ] : [
      [0, 'Brand new', 'Start at lesson 1'],
      [lvl1, 'I know the basics', `Skip level 1 (${lvl1} lessons)`],
      [lvl2, 'Intermediate', `Skip levels 1 and 2 (${lvl2} lessons)`],
      [lvl4, 'Upper intermediate', `Skip levels 1 to 4 (${lvl4} lessons), start at B1`],
    ], 'skip', 'two'),
    LANG.accents.length > 1 ? group(`Which ${NAME} do you want to hear?`, LANG.accents, 'accent') : null,
    group('New flashcards per day', [[5, '5', 'Relaxed'], [10, '10', 'Steady'], [20, '20', 'Intense']], 'perDay'),
    h('p', { class: 'small muted' }, 'Skipped lessons stay open to review, and their words come back for a quick check over the next month.'),
    h('button', {
      class: 'btn primary block big-btn',
      onclick: () => {
        state.settings.accent = pick.accent;
        state.settings.newPerDay = pick.perDay;
        if (pick.skip) skipLessons(pick.skip);
        state.onboarded = true;
        save();
        location.hash = pick.skip ? '#/learn' : `#/learn/${LESSONS[0].id}`;
        route();
      },
    }, T('Commencer · Start', 'Start')),
    h('button', { class: 'btn ghost block', onclick: () => { root.replaceChildren(); window.scrollTo(0, 0); chooseLanguage(root); } }, 'Choose another language')));
}

onMissingVoice(() => toast(`This phone has no ${NAME} voice yet, so sentences may sound wrong. See Settings › Voice to add one.`));

document.documentElement.dataset.lang = LANG.code;
document.documentElement.dataset.script = LANG.script || 'latin';
window.addEventListener('hashchange', route);
route();

if (NATIVE) {
  document.documentElement.dataset.native = PLATFORM;
  handleBackButton();
  // The Android app isn't in an app store: once a day, check whether a newer version was published.
  if (PLATFORM === 'android' && BUILD && state.updateCheck !== dayKeyNow()) {
    latestAppBuild().then((latest) => {
      state.updateCheck = dayKeyNow();
      state.appUpdate = latest > BUILD ? latest : 0;
      save();
      if (state.appUpdate) toast('A new version of the app is ready. Get it from Settings › App version.');
    });
  }
}

function dayKeyNow() { return new Date().toISOString().slice(0, 10); }

if ('serviceWorker' in navigator && location.protocol !== 'file:' && !NATIVE) {
  const hadController = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.register('./sw.js').catch(() => { /* offline mode unavailable */ });
  // When an update finishes installing, switch to it right away unless you're mid-lesson or mid-drill.
  let switched = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadController || switched) return;
    switched = true;
    const busy = /^#\/(learn|practice|watch)\/./.test(location.hash) || location.hash.startsWith('#/review');
    if (busy) toast('An update is ready. It will apply the next time you open the app.');
    else location.reload();
  });
}

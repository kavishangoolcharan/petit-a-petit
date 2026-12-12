import { h, icon } from './ui.js';
import { state, save } from './store.js';
import { skipAhead, counts } from './srs.js';
import { speak } from './speech.js';
import { todayView } from './views/today.js';
import { reviewView } from './views/review.js';
import { watchList, scenePlayer } from './views/watch.js';
import { practiceHub, practiceDrill } from './views/practice.js';
import { meView } from './views/me.js';

const main = document.getElementById('main');
const nav = document.getElementById('tabs');
let cleanup = null;

const TABS = [
  ['today', 'Aujourd\'hui', icon.today],
  ['review', 'Cartes', icon.cards],
  ['watch', 'Regarder', icon.watch],
  ['practice', 'Pratiquer', icon.practice],
  ['me', 'Moi', icon.me],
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

  if (!state.onboarded) { nav.hidden = true; onboarding(main); return; }
  nav.hidden = false;

  const [path, query] = (location.hash.slice(2) || 'today').split('?');
  const params = new URLSearchParams(query || '');
  const [section, sub] = path.split('/');
  document.body.dataset.view = section;
  drawTabs(section);
  const page = h('div', { class: `page page-${section}` });
  main.append(page);

  if (section === 'review') cleanup = reviewView(page);
  else if (section === 'watch' && sub) cleanup = scenePlayer(page, sub);
  else if (section === 'watch') cleanup = watchList(page, params);
  else if (section === 'practice' && sub) cleanup = practiceDrill(page, sub);
  else if (section === 'practice') cleanup = practiceHub(page);
  else if (section === 'me') cleanup = meView(page);
  else { document.body.dataset.view = 'today'; drawTabs('today'); cleanup = todayView(page); }
}

function onboarding(root) {
  const pick = { level: 0, accent: 'fr-CA', perDay: 10 };
  const group = (label, options, key) => {
    const box = h('div', { class: 'ob-group' }, h('p', { class: 'ob-q' }, label));
    const row = h('div', { class: 'ob-opts' });
    const draw = () => row.replaceChildren(...options.map(([v, title, sub]) => h('button', {
      class: `ob-opt ${pick[key] === v ? 'on' : ''}`, 'aria-pressed': pick[key] === v,
      onclick: () => { pick[key] = v; draw(); if (key === 'accent') { state.settings.accent = v; speak(v === 'fr-CA' ? 'Bonjour, bienvenue !' : 'Bonjour, bienvenue !'); } },
    }, h('b', null, title), sub ? h('span', null, sub) : null)));
    draw();
    box.append(row);
    return box;
  };
  root.append(h('div', { class: 'onboard' },
    h('div', { class: 'ob-hero seyes' },
      h('p', { class: 'eyebrow' }, 'Bienvenue'),
      h('h1', { class: 'fr ob-title' }, 'Petit ', h('em', null, 'à'), ' petit'),
      h('p', { class: 'ob-lede' }, 'French, a little every day. Words in the order you\'ll hear them, short scenes to watch, and practice that gets you speaking.'),
      h('p', { class: 'ob-promise' }, 'No ads · No purchases · No account')),
    group('Where are you starting?', [
      [0, 'Brand new', 'Start from bonjour'],
      [100, 'I know some basics', 'Skip the first 100 words'],
      [250, 'Intermediate', 'Skip the first 250 words'],
    ], 'level'),
    group('Which French do you want to hear?', [['fr-CA', 'Canada', 'Québécois voice'], ['fr-FR', 'France', 'Parisian voice']], 'accent'),
    group('New words per day', [[5, '5', 'Relaxed'], [10, '10', 'Steady'], [20, '20', 'Intense']], 'perDay'),
    h('p', { class: 'small muted' }, 'Skipped words still come back for a quick check over the next month, so nothing slips through.'),
    h('button', {
      class: 'btn primary block big-btn',
      onclick: () => {
        state.settings.accent = pick.accent;
        state.settings.newPerDay = pick.perDay;
        if (pick.level) skipAhead(pick.level);
        state.onboarded = true;
        save();
        location.hash = '#/today';
        route();
      },
    }, 'Commencer · Start')));
}

window.addEventListener('hashchange', route);
route();

if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  navigator.serviceWorker.register('./sw.js').catch(() => { /* offline mode unavailable */ });
}

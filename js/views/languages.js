// Choosing what to learn. Each language keeps its own lessons, cards, streak and settings.
import { h, header } from '../ui.js';
import { LANGS, LANG, hasChosen, setLang } from '../lang.js';
import { progressIn } from '../store.js';

export function switchTo(code, hash) {
  setLang(code);
  location.hash = hash;
  location.reload();
}

/** The list of languages. onPick receives the language's code. */
export function languageList(onPick) {
  return h('div', { class: 'lang-list' }, LANGS.map((l) => {
    const p = progressIn(l.code);
    const now = hasChosen && l.code === LANG.code;
    return h('button', { class: `lang-row ${now ? 'on' : ''}`, 'aria-current': now ? 'true' : null, onclick: () => onPick(l.code) },
      h('span', { class: 'lang-tile fr', lang: l.html || l.code, 'aria-hidden': 'true' }, l.glyph),
      h('span', { class: 'lang-txt' }, h('b', null, l.name), h('span', { lang: l.html || l.code }, l.native)),
      h('span', { class: 'lang-note' }, p ? `${p.lessons} lesson${p.lessons === 1 ? '' : 's'} done` : l.level || 'Beginner'));
  }));
}

export function languagesView(root) {
  root.append(header('Languages', { back: '#/today', sub: 'Learn as many as you like' }),
    h('p', { class: 'lede' }, 'Each language keeps its own lessons, flashcards and streak. Switch any time: nothing is lost.'),
    languageList((code) => (code === LANG.code ? (location.hash = '#/today') : switchTo(code, '#/today'))));
}

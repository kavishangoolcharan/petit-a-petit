import { h, icon, iconBtn, frWord, frText, tagLabel, checkAnswer, accentBar, toast } from '../ui.js';
import { nextCard, answer, previews, fmtIvl, content, counts, markKnown, resetSession } from '../srs.js';
import { speak, slowRate, stopSpeaking } from '../speech.js';
import { state } from '../store.js';
import { genderHint } from '../data/lessons.js';
import { acceptedAnswers, isNoun } from '../lexicon.js';

const GRADES = [
  { g: 1, fr: 'Encore', en: 'Again' },
  { g: 2, fr: 'Difficile', en: 'Hard' },
  { g: 3, fr: 'Bien', en: 'Good' },
  { g: 4, fr: 'Facile', en: 'Easy' },
];

export function reviewView(root) {
  resetSession();
  let card = null;
  let revealed = false;
  let typed = null;
  let keyHandler = null;

  const wrap = h('div', { class: 'review' });
  root.append(wrap);

  function render() {
    wrap.innerHTML = '';
    card = nextCard();
    revealed = false;
    typed = null;
    if (!card) return renderDone();
    const c = content(card);
    const n = counts();
    wrap.append(h('div', { class: 'review-top' },
      h('a', { class: 'icon-btn', href: '#/today', 'aria-label': 'Leave review', html: icon.close }),
      h('div', { class: 'review-counts mono' },
        h('span', { class: 'cnt-new', title: 'New' }, n.newR + n.newP),
        h('span', { class: 'cnt-learn', title: 'Learning' }, n.learn),
        h('span', { class: 'cnt-rev', title: 'To review' }, n.review))));

    const face = h('div', { class: 'flash seyes', role: 'button', tabindex: '0', 'aria-label': 'Show answer' });
    const prod = card.dir === 'p';
    const isNew = card.state === 'new';
    const badge = isNew ? h('span', { class: 'badge new' }, 'Nouveau · new') : card.state === 'relearning' ? h('span', { class: 'badge relearn' }, 'À revoir · relearning') : null;
    const sayIt = () => speak(sayable(c));

    if (!prod) {
      face.append(h('div', { class: 'flash-meta' }, badge, h('span', { class: 'kind' }, tagLabel(c.tag))),
        h('div', { class: 'flash-front' }, frWord(c, 'flash-word')),
        h('div', { class: 'flash-audio' }, iconBtn('speaker', 'Hear it', (e) => { e.stopPropagation(); sayIt(); }), iconBtn('slow', 'Hear it slowly', (e) => { e.stopPropagation(); speak(sayable(c), { rate: slowRate() }); })));
    } else {
      face.append(h('div', { class: 'flash-meta' }, badge, h('span', { class: 'kind' }, 'Say it in French')),
        h('div', { class: 'flash-front en-prompt' }, c.en),
        h('div', { class: 'flash-hint' }, isNoun(c.tag) ? 'noun: include le / la / un / une' : tagLabel(c.tag)));
    }

    const back = h('div', { class: 'flash-back', hidden: true });
    face.append(back);
    wrap.append(face);

    let input = null;
    if (prod && state.settings.typeAnswers) {
      input = h('input', { class: 'type-in fr', placeholder: 'Type the French…', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', lang: 'fr' });
      input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); reveal(); } });
      wrap.append(h('div', { class: 'type-wrap' }, input, accentBar(input)));
      setTimeout(() => input.focus(), 50);
    }

    const actions = h('div', { class: 'review-actions' });
    const showBtn = h('button', { class: 'btn primary block' }, 'Show answer');
    showBtn.onclick = reveal;
    actions.append(showBtn);
    wrap.append(actions);

    face.onclick = () => { if (!revealed) reveal(); };
    face.onkeydown = (e) => { if (e.key === 'Enter' && !revealed) reveal(); };
    if (!prod && state.settings.autoplay) setTimeout(sayIt, 150);

    function reveal() {
      if (revealed) return;
      revealed = true;
      if (input) typed = checkAnswer(input.value, acceptedAnswers(c));
      back.hidden = false;
      back.append(h('hr', { class: 'flash-rule' }));
      if (prod) {
        back.append(h('div', { class: 'flash-answer' }, frWord(c, 'flash-word'), iconBtn('speaker', 'Hear it', (e) => { e.stopPropagation(); sayIt(); })));
        if (input) {
          const msg = { exact: ['ok', 'Correct!'], accent: ['accent', 'Almost: check the accents.'], wrong: ['bad', `You wrote: ${input.value || '(nothing)'}`] }[typed];
          back.append(h('p', { class: `typed typed-${msg[0]}` }, msg[1]));
        }
        sayIt();
      } else {
        back.append(h('div', { class: 'flash-en' }, c.en));
      }
      if (c.exFr) {
        back.append(h('div', { class: 'flash-ex' },
          h('div', { class: 'ex-fr' }, frText(c.exFr, { en: c.exEn }), ' ', iconBtn('speaker', 'Hear the example', (e) => { e.stopPropagation(); speak(c.exFr); }, 'inline')),
          h('div', { class: 'ex-en' }, c.exEn)));
      }
      const hint = isNoun(c.tag) && (c.tag === 'm' || c.tag === 'f') ? genderHint(c.fr.split('/')[0], c.tag) : null;
      if (hint) {
        back.append(h('p', { class: 'flash-tip' }, hint.follows
          ? `Words ending in -${hint.end} are usually ${hint.g === 'f' ? 'feminine' : 'masculine'}. This one follows the rule.`
          : `Exception: most -${hint.end} words are ${hint.g === 'f' ? 'feminine' : 'masculine'}, but this one isn't. Worth remembering.`));
      }
      if (c.custom && c.src?.url) back.append(h('a', { class: 'src-link', href: c.src.url, target: '_blank', rel: 'noopener' }, 'Watch where you heard it'));

      actions.innerHTML = '';
      const ivls = previews(card);
      const row = h('div', { class: 'grades' }, GRADES.map(({ g, fr, en }, i) => h('button', {
        class: `grade grade-${g}`, onclick: () => grade(g),
      }, h('span', { class: 'g-fr' }, fr), h('span', { class: 'g-en' }, en), h('span', { class: 'g-ivl mono' }, fmtIvl(ivls[i])))));
      actions.append(row);
      if (isNew) {
        actions.append(h('button', { class: 'btn ghost small know', onclick: () => { markKnown(card); toast('Marked as known. You\'ll see it again in a few weeks.'); render(); } }, 'I already know this word'));
      }
      // Suggest a grade from the typed answer.
      if (typed) row.querySelector(`.grade-${typed === 'exact' ? 3 : typed === 'accent' ? 2 : 1}`)?.classList.add('suggest');
    }

    function grade(g) {
      stopSpeaking();
      answer(card, g);
      render();
    }

    keyHandler = (e) => {
      if (e.target.tagName === 'INPUT') return;
      if (!revealed && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); reveal(); }
      else if (revealed && ['1', '2', '3', '4'].includes(e.key)) grade(+e.key);
      else if (e.key === 'r') sayIt();
    };
  }

  function renderDone() {
    const n = counts();
    const laterLearning = Object.values(state.cards).some((c) => (c.state === 'learning' || c.state === 'relearning'));
    wrap.append(h('div', { class: 'done seyes' },
      h('p', { class: 'eyebrow' }, 'Fini pour aujourd\'hui'),
      h('h2', { class: 'fr' }, 'Bravo !'),
      h('p', null, laterLearning
        ? 'Some cards are still in their learning steps and will be back in a few minutes.'
        : 'All your reviews are done. New cards and reviews show up again tomorrow.'),
      n.newR === 0 && state.settings.newPerDay ? h('p', { class: 'muted' }, `You've learned today's ${state.settings.newPerDay} new words. You can change that number in Settings.`) : null,
      h('div', { class: 'done-links' },
        h('a', { class: 'btn primary', href: '#/watch' }, 'Watch a scene'),
        h('a', { class: 'btn ghost', href: '#/practice' }, 'Practise'))));
  }

  const onKey = (e) => keyHandler?.(e);
  document.addEventListener('keydown', onKey);
  render();
  return () => { document.removeEventListener('keydown', onKey); stopSpeaking(); };
}

// What to say aloud for a card: the noun with its article, or the first form.
function sayable(c) {
  if (['m', 'f', 'mpl', 'fpl'].includes(c.tag)) {
    const f = c.fr.split('/')[0];
    if (c.tag === 'mpl' || c.tag === 'fpl') return 'les ' + f;
    const vowel = /^[aeiouyàâäéèêëîïôöùûüœh]/i.test(f) && !/^h(ockey|aut|uit)/i.test(f);
    return (vowel ? (c.tag === 'm' ? 'un ' : 'une ') : (c.tag === 'm' ? 'le ' : 'la ')) + f;
  }
  if (c.tag === 'mf') {
    const forms = c.fr.split('/');
    return forms.length > 1 ? `${forms[0]}, ${forms[1]}` : forms[0];
  }
  return c.fr.split('/')[0].replace(/…\s*/g, ' ');
}

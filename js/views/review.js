import { h, icon, iconBtn, frWord, frText, tagLabel, checkAnswer, accentBar, toast, typeAttrs, praise } from '../ui.js';
import { nextCard, answer, previews, fmtIvl, content, counts, markKnown, resetSession } from '../srs.js';
import { speak, say, recordingFor, slowRate, stopSpeaking } from '../speech.js';
import { nextLesson, lessonNumber } from '../progress.js';
import { state } from '../store.js';
import { genderHint } from '../pack.js';
import { NAME, T, isFr, LANG } from '../lang.js';
import { acceptedAnswers, isNoun, article } from '../lexicon.js';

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
    const badge = isNew ? h('span', { class: 'badge new' }, T('Nouveau · new', 'New')) : card.state === 'relearning' ? h('span', { class: 'badge relearn' }, T('À revoir · relearning', 'Relearning')) : null;
    // A native speaker's recording when we have one for this word; otherwise the phone's voice.
    const bare = c.fr.split('/')[0];
    const rec = !c.custom ? recordingFor(bare) : null;
    const sayIt = (opts = {}) => (rec ? say(bare, opts) : speak(sayable(c), opts));
    const credit = rec ? h('p', { class: 'credit center' }, `Native recording: ${[rec.who, rec.where].filter(Boolean).join(', ')}`) : '';

    if (!prod) {
      face.append(h('div', { class: 'flash-meta' }, badge, h('span', { class: 'kind' }, tagLabel(c.tag))),
        h('div', { class: 'flash-front' }, frWord(c, 'flash-word')),
        h('div', { class: 'flash-audio' }, iconBtn('speaker', 'Hear it', (e) => { e.stopPropagation(); sayIt(); }), iconBtn('slow', 'Hear it slowly', (e) => { e.stopPropagation(); sayIt({ rate: slowRate() }); })),
        credit);
    } else {
      face.append(h('div', { class: 'flash-meta' }, badge, h('span', { class: 'kind' }, `Say it in ${NAME}`)),
        h('div', { class: 'flash-front en-prompt' }, c.en),
        h('div', { class: 'flash-hint' }, isNoun(c.tag) ? T('noun: include le / la / un / une', LANG.noArticle ? 'noun' : `noun: include ${Object.values(LANG.gender || {}).map((g) => g[0]).join(' / ')}`) : tagLabel(c.tag)));
    }

    const back = h('div', { class: 'flash-back', hidden: true });
    face.append(back);
    wrap.append(face);

    let input = null;
    if (prod && state.settings.typeAnswers) {
      input = h('input', { class: 'type-in fr', placeholder: `Type the ${NAME}…`, ...typeAttrs });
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
      const hint = isNoun(c.tag) && c.tag.length === 1 ? genderHint(c.fr.split('/')[0], c.tag) : null;
      if (hint) {
        back.append(h('p', { class: 'flash-tip' }, hint.follows
          ? `Words ending in -${hint.end} are usually ${LANG.gender[hint.g][1]}. This one follows the rule.`
          : `Exception: most -${hint.end} words are ${LANG.gender[hint.g][1]}, but this one isn't. Worth remembering.`));
      }
      if (c.custom && c.src?.url) back.append(h('a', { class: 'src-link', href: c.src.url, target: '_blank', rel: 'noopener' }, 'Watch where you heard it'));

      actions.innerHTML = '';
      const ivls = previews(card);
      const row = h('div', { class: 'grades' }, GRADES.map(({ g, fr, en }, i) => h('button', {
        class: `grade grade-${g}`, onclick: () => grade(g),
      }, isFr ? h('span', { class: 'g-fr' }, fr) : null, h('span', { class: isFr ? 'g-en' : 'g-fr' }, en), h('span', { class: 'g-ivl mono' }, fmtIvl(ivls[i])))));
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
    const laterLearning = Object.values(state.cards).some((c) => (c.state === 'learning' || c.state === 'relearning'));
    const pendingNew = Object.values(state.cards).some((c) => c.state === 'new');
    const nextL = nextLesson();
    const noCards = !Object.keys(state.cards).length;
    wrap.append(h('div', { class: 'done seyes' },
      h('p', { class: 'eyebrow' }, noCards ? T('Pas encore de cartes', 'No cards yet') : T('Fini pour aujourd\'hui', 'Done for today')),
      h('h2', { class: 'fr' }, noCards ? T('Commençons !', 'Start with a lesson') : T('Bravo !', praise())),
      h('p', null, noCards
        ? 'Your flashcards come from your lessons: finish a lesson and its words appear here for review.'
        : laterLearning
          ? 'Some cards are still in their learning steps and will be back in a few minutes.'
          : 'All your reviews are done. Reviews come back tomorrow.'),
      pendingNew && !noCards ? h('p', { class: 'muted' }, `You've had today's ${state.settings.newPerDay} new cards. The rest of your lesson words wait until tomorrow; you can raise the daily number in Settings.`) : null,
      h('div', { class: 'done-links' },
        nextL ? h('a', { class: 'btn primary', href: `#/learn/${nextL.id}` }, `Lesson ${lessonNumber(nextL.id)}: ${nextL.fr}`) : null,
        h('a', { class: 'btn ghost', href: '#/practice' }, 'Practise'))));
  }

  const onKey = (e) => keyHandler?.(e);
  document.addEventListener('keydown', onKey);
  render();
  return () => { document.removeEventListener('keydown', onKey); stopSpeaking(); };
}

// What to say aloud for a card: the noun with its article, or the first form.
function sayable(c) {
  if (!isFr) return article(c) + c.fr.split('/')[0];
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

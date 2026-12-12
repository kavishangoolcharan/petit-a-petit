import { h, icon, iconBtn, header, frText, frWord, checkAnswer, accentBar, compareWords, renderMarks, shuffle, toast } from '../ui.js';
import { VOCAB } from '../data/vocab.js';
import { SCENES } from '../data/scenes.js';
import { PATTERNS, TIPS, genderHint } from '../data/lessons.js';
import { conjugate, withPronoun, acceptable, DRILL_VERBS, TENSES, TENSE_EN, PERSONS } from '../data/verbs.js';
import { speak, say, slowRate, stopSpeaking, canListen, listen, stopListening } from '../speech.js';
import { state, save, bump } from '../store.js';
import { micError } from './watch.js';
import { drillLock, lessonNumber, unlockedTenses, tenseLesson, taughtVerbs, taughtWords, taughtSentences } from '../progress.js';

export const DRILLS = [
  { id: 'gender', fr: 'Le ou la ?', en: 'Guess the gender from the ending', why: 'Noun endings predict gender most of the time. Train the instinct.' },
  { id: 'conj', fr: 'Conjugaison', en: 'Verb forms', why: 'Type the right form of the most common verbs.' },
  { id: 'dictee', fr: 'Dictée', en: 'Listen and type', why: 'Builds listening and spelling at the same time.' },
  { id: 'repete', fr: 'Répétez', en: 'Say it aloud', why: 'Shadowing: hear a sentence, say it, see which words came through.' },
  { id: 'pluie', fr: 'Pluie de mots', en: 'Word rain game', why: 'Catch falling words by tapping their meaning. Fast recall.' },
  { id: 'transparents', fr: 'Mots transparents', en: 'Words you already know', why: 'English → French patterns: -ty → -té, -ly → -ment, hidden S…' },
  { id: 'astuces', fr: 'Astuces', en: 'Tips & rules', why: 'Pronunciation, false friends, gender rules, Canadian French.' },
];

export function practiceHub(root) {
  root.append(header('Pratiquer', { sub: 'Practice' }));
  root.append(h('p', { class: 'lede' }, 'Lessons teach it, these drills make it automatic. Each one opens after the lesson that teaches what it needs.'));
  root.append(h('div', { class: 'drill-list' }, DRILLS.map((d) => {
    const lock = drillLock(d.id);
    return h('a', { class: `drill ${lock ? 'locked' : ''}`, href: lock ? `#/learn/${lock.id}` : `#/practice/${d.id}` },
      h('div', { class: 'drill-txt' }, h('div', { class: 'drill-fr fr' }, d.fr), h('div', { class: 'drill-en' }, d.en),
        h('div', { class: 'drill-why' }, lock ? `Opens after lesson ${lessonNumber(lock.id)}: ${lock.fr}` : d.why)),
      h('span', { class: 'drill-go', html: lock ? LOCK : icon.arrow }));
  })));
}

const LOCK = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V7.5a4 4 0 018 0v3"/></svg>';

export function practiceDrill(root, id) {
  const d = DRILLS.find((x) => x.id === id);
  if (!d) { root.append(h('a', { href: '#/practice' }, 'Back to practice')); return; }
  root.append(header(d.fr, { back: '#/practice', sub: d.en }));
  const lock = drillLock(id);
  if (lock) {
    root.append(h('div', { class: 'done seyes' },
      h('p', { class: 'eyebrow' }, 'Pas encore'),
      h('h2', { class: 'fr' }, 'Not yet'),
      h('p', null, `This drill practises what lesson ${lessonNumber(lock.id)}, « ${lock.fr} », teaches. Do that lesson first and it opens.`),
      h('div', { class: 'done-links' }, h('a', { class: 'btn primary', href: `#/learn/${lock.id}` }, `Go to lesson ${lessonNumber(lock.id)}`))));
    return;
  }
  const body = h('div', { class: 'drill-body' });
  root.append(body);
  const fn = { gender: genderDrill, conj: conjDrill, dictee: dictation, repete: shadowing, pluie: wordRain, transparents: patterns, astuces: tips }[id];
  return fn(body);
}

// Words taught in lessons or already studied in flashcards; then everything else.
function learnedVocab(filter = () => true) {
  const seen = new Set(Object.values(state.cards).filter((c) => c.kind === 'v' && c.state !== 'new').map((c) => c.ref));
  taughtWords().forEach((w) => seen.add(w.id));
  const learned = VOCAB.filter((w) => seen.has(w.id) && filter(w));
  return { learned, all: VOCAB.filter(filter) };
}

function finishPractice() { bump('practice'); }

// ---- Le ou la ? -----------------------------------------------------------
function genderDrill(body) {
  const { learned, all } = learnedVocab((w) => w.tag === 'm' || w.tag === 'f');
  const pool = shuffle(learned.length >= 15 ? [...learned, ...shuffle(all).slice(0, 10)] : all).slice(0, 20);
  let i = 0;
  let right = 0;
  let streak = 0;
  const step = () => {
    body.innerHTML = '';
    if (i >= pool.length) {
      state.best.gender = Math.max(state.best.gender || 0, right);
      save();
      finishPractice();
      body.append(summary(`${right} / ${pool.length}`, right >= 17 ? 'Excellent ear for gender.' : 'Look at the endings: they give the answer most of the time.', () => genderDrill(body)));
      return;
    }
    const w = pool[i];
    const noun = w.fr.split('/')[0];
    const out = h('div', { class: 'g-feedback' });
    const btns = h('div', { class: 'g-btns' },
      h('button', { class: 'g-btn g-btn-m', onclick: () => pick('m') }, 'un', h('small', null, 'masculine')),
      h('button', { class: 'g-btn g-btn-f', onclick: () => pick('f') }, 'une', h('small', null, 'feminine')));
    body.append(h('p', { class: 'mono progress-txt' }, `${i + 1} / ${pool.length}${streak > 2 ? ` · ${streak} in a row` : ''}`),
      h('div', { class: 'g-card seyes' }, h('div', { class: 'fr g-noun' }, noun), h('div', { class: 'muted' }, w.en)),
      btns, out);
    function pick(g) {
      btns.querySelectorAll('button').forEach((b) => { b.disabled = true; });
      const ok = g === w.tag;
      if (ok) { right++; streak++; } else streak = 0;
      const hint = genderHint(noun, w.tag);
      speak((w.tag === 'm' ? 'un ' : 'une ') + noun);
      out.append(h('p', { class: ok ? 'ok-txt' : 'bad-txt' }, ok ? 'Oui !' : 'Non…', ' ', frWord(w)),
        hint ? h('p', { class: 'small' }, hint.follows ? `Rule: -${hint.end} → usually ${hint.g === 'f' ? 'feminine' : 'masculine'} (${hint.ex}).` : `Exception to the -${hint.end} rule${hint.except ? ` (others: ${hint.except})` : ''}.`) : h('p', { class: 'small muted' }, 'No reliable ending rule for this one: learn it with its article.'),
        h('button', { class: 'btn primary block', onclick: () => { i++; step(); } }, 'Next'));
    }
  };
  step();
}

// ---- Conjugaison ------------------------------------------------------------
function conjDrill(body) {
  const open = unlockedTenses();
  const chosen = new Set((state.settings.conjTenses || ['pres']).filter((t) => open.includes(t)));
  if (!chosen.size) chosen.add('pres');
  const learned = taughtVerbs().filter((v) => { const c = conjugate(v); return c && !c.impersonal; });
  let useAll = state.settings.conjAll && learned.length < DRILL_VERBS.length;
  const setup = () => {
    body.innerHTML = '';
    body.append(h('p', null, 'Pick what to practise. Tenses open as you reach their lesson.'),
      h('div', { class: 'tense-pick' }, Object.entries(TENSES).map(([k, label]) => {
        const lessonFor = tenseLesson(k);
        if (!open.includes(k)) {
          return h('div', { class: 'tense-opt' }, h('button', { class: 'chip locked-chip', disabled: true }, label),
            h('span', { class: 'small muted' }, `After lesson ${lessonNumber(lessonFor.id)}`));
        }
        const b = h('button', { class: `chip ${chosen.has(k) ? 'on' : ''}`, 'aria-pressed': chosen.has(k) }, label);
        b.onclick = () => { chosen.has(k) ? chosen.delete(k) : chosen.add(k); if (!chosen.size) chosen.add('pres'); setup(); };
        return h('div', { class: 'tense-opt' }, b, h('span', { class: 'small muted' }, TENSE_EN[k]));
      })),
      h('p', { class: 'small' }, 'Verbs:'),
      h('div', { class: 'controls-chips' },
        h('button', { class: `chip ${useAll ? '' : 'on'}`, onclick: () => { useAll = false; setup(); } }, `The ${learned.length} from my lessons`),
        h('button', { class: `chip ${useAll ? 'on' : ''}`, onclick: () => { useAll = true; setup(); } }, `All ${DRILL_VERBS.length} common verbs`)),
      h('p', { class: 'small muted' }, learned.join(', ')),
      h('button', { class: 'btn primary block', onclick: run }, 'Start'));
  };
  const run = () => {
    state.settings.conjTenses = [...chosen];
    state.settings.conjAll = useAll;
    save();
    const items = [];
    const verbs = useAll || !learned.length ? DRILL_VERBS : learned;
    for (let k = 0; k < 15; k++) {
      const inf = verbs[Math.floor(Math.random() * verbs.length)];
      const t = [...chosen][Math.floor(Math.random() * chosen.size)];
      const p = Math.floor(Math.random() * 6);
      items.push({ inf, t, p });
    }
    let i = 0;
    let right = 0;
    const step = () => {
      body.innerHTML = '';
      if (i >= items.length) { finishPractice(); body.append(summary(`${right} / ${items.length}`, right >= 13 ? 'Solide !' : 'Missed forms come back in your next round. Repetition does the work.', setup)); return; }
      const { inf, t, p } = items[i];
      const v = conjugate(inf);
      const form = v[t][p];
      const full = withPronoun(v, p, form);
      const pron = full.slice(0, full.length - form.length).trim();
      const input = h('input', { class: 'type-in fr', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', lang: 'fr', placeholder: '…' });
      const out = h('div', { class: 'conj-out' });
      body.append(h('p', { class: 'mono progress-txt' }, `${i + 1} / ${items.length}`),
        h('div', { class: 'conj-card seyes' },
          h('div', { class: 'conj-verb' }, h('span', { class: 'fr' }, inf), h('span', { class: 'lvl-chip' }, TENSES[t])),
          h('div', { class: 'conj-line' }, h('span', { class: 'fr conj-pron' }, pron.replace(/'$/, "'")), input)),
        accentBar(input), out);
      setTimeout(() => input.focus(), 50);
      let checked = false;
      const check = () => {
        if (checked) { i++; step(); return; }
        checked = true;
        input.disabled = true;
        const res = checkAnswer(input.value, acceptable(form));
        if (res === 'exact') right++;
        if (res === 'accent' && state.settings.lenientAccents) right += 0.5;
        speak(full.replace('(e)', '').replace('(e)s', 's'));
        out.append(h('p', { class: res === 'exact' ? 'ok-txt' : res === 'accent' ? 'accent-txt' : 'bad-txt' },
          res === 'exact' ? 'Correct !' : res === 'accent' ? 'Almost: watch the accents.' : 'Not quite.', ' ', h('b', { class: 'fr' }, full)),
          conjTable(v, t));
        checkBtn.textContent = 'Next';
        checkBtn.focus();
      };
      input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); check(); } });
      const checkBtn = h('button', { class: 'btn primary block', onclick: check }, 'Check');
      body.append(checkBtn);
    };
    step();
  };
  setup();
}

function conjTable(v, t) {
  return h('table', { class: 'conj-table' }, h('tbody', null, PERSONS.map((p, i) => (v[t][i] === '-' ? null : h('tr', null,
    h('td', { class: 'fr' }, withPronoun(v, i, v[t][i])))))));
}

// ---- sentence pools for listening/speaking --------------------------------
function sentencePool() {
  const { learned } = learnedVocab();
  const fromCards = learned.filter((w) => w.exFr && w.exFr.split(' ').length >= 3).map((w) => ({ fr: w.exFr, en: w.exEn }));
  const watched = SCENES.filter((s) => state.scenes[s.id]);
  const scenes = (watched.length ? watched : SCENES.slice(0, 3)).flatMap((s) => s.lines.map(([, fr, en]) => ({ fr, en, gloss: s.gloss })))
    .filter((x) => x.fr.split(' ').length >= 3 && x.fr.split(' ').length <= 14);
  // Sentences from your lessons first: you've been taught every word in them.
  const pool = [...taughtSentences(), ...fromCards, ...scenes];
  return shuffle(pool.length >= 10 ? pool : [...pool, ...VOCAB.slice(0, 60).filter((w) => w.exFr).map((w) => ({ fr: w.exFr, en: w.exEn }))]);
}

// ---- Dictée ------------------------------------------------------------------
function dictation(body) {
  const pool = sentencePool().slice(0, 8);
  let i = 0;
  let total = 0;
  const step = () => {
    body.innerHTML = '';
    stopSpeaking();
    if (i >= pool.length) { finishPractice(); body.append(summary(`${Math.round((total / pool.length) * 100)}%`, 'Average accuracy. Dictation is hard: anything over 70% means your ear is working.', () => dictation(body))); return; }
    const s = pool[i];
    const input = h('textarea', { class: 'type-in fr dict-in', rows: 3, autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', lang: 'fr', placeholder: 'Type what you hear…' });
    const out = h('div');
    body.append(h('p', { class: 'mono progress-txt' }, `${i + 1} / ${pool.length}`),
      h('div', { class: 'listen-row' },
        h('button', { class: 'btn primary', onclick: () => speak(s.fr) }, h('span', { html: icon.speaker }), 'Play'),
        h('button', { class: 'btn ghost', onclick: () => speak(s.fr, { rate: slowRate() }) }, h('span', { html: icon.slow }), 'Slowly')),
      input, accentBar(input), out);
    setTimeout(() => speak(s.fr), 200);
    let checked = false;
    const check = () => {
      if (checked) { i++; step(); return; }
      checked = true;
      const cmp = compareWords(s.fr, input.value);
      total += cmp.score;
      out.append(h('div', { class: 'dict-result seyes' },
        h('p', { class: 'mono pct' }, `${Math.round(cmp.score * 100)}%`),
        renderMarks(cmp.marks),
        h('p', { class: 'fr' }, frText(s.fr, { gloss: s.gloss, en: s.en })),
        h('p', { class: 'muted' }, s.en)));
      checkBtn.textContent = 'Next';
    };
    const checkBtn = h('button', { class: 'btn primary block', onclick: check }, 'Check');
    body.append(checkBtn);
  };
  step();
}

// ---- Répétez (shadowing) -------------------------------------------------------
function shadowing(body) {
  const pool = sentencePool().slice(0, 8);
  let i = 0;
  let hideText = false;
  const step = () => {
    body.innerHTML = '';
    stopSpeaking();
    if (i >= pool.length) { finishPractice(); body.append(summary('Terminé', 'Shadowing works best a little every day. Repeat whole scenes too: use "Pause each line" in the player.', () => shadowing(body))); return; }
    const s = pool[i];
    const textEl = h('div', { class: `shadow-text seyes ${hideText ? 'blurred' : ''}` }, h('p', { class: 'fr' }, frText(s.fr, { gloss: s.gloss, en: s.en })), h('p', { class: 'muted' }, s.en));
    const out = h('div', { class: 'shadow-out' });
    const hideBtn = h('button', { class: `chip ${hideText ? 'on' : ''}`, onclick: () => { hideText = !hideText; textEl.classList.toggle('blurred', hideText); hideBtn.classList.toggle('on', hideText); } }, 'Hide text (harder)');
    const mic = h('button', { class: 'mic-big', 'aria-label': 'Record yourself', html: icon.mic });
    mic.onclick = async () => {
      if (!canListen) return;
      if (mic.classList.contains('listening')) { stopListening(); return; }
      mic.classList.add('listening');
      out.replaceChildren(h('p', { class: 'muted' }, 'Listening… speak now.'));
      try {
        const alts = await listen();
        const best = alts.map((a) => ({ a, ...compareWords(s.fr, a) })).sort((x, y) => y.score - x.score)[0];
        out.replaceChildren(best
          ? h('div', null, h('p', { class: 'mono pct' }, `${Math.round(best.score * 100)}%`), renderMarks(best.marks), h('p', { class: 'small muted' }, `Heard: "${best.a}"`))
          : h('p', { class: 'muted' }, "Didn't catch anything. Tap the mic and speak right away."));
      } catch (err) {
        out.replaceChildren(h('p', { class: 'muted' }, micError(err)));
      }
      mic.classList.remove('listening');
    };
    body.append(h('p', { class: 'mono progress-txt' }, `${i + 1} / ${pool.length}`), textEl,
      h('div', { class: 'listen-row' },
        h('button', { class: 'btn ghost', onclick: () => speak(s.fr) }, h('span', { html: icon.speaker }), 'Listen'),
        h('button', { class: 'btn ghost', onclick: () => speak(s.fr, { rate: slowRate() }) }, h('span', { html: icon.slow }), 'Slowly'),
        hideBtn),
      canListen ? h('div', { class: 'mic-wrap' }, mic, h('p', { class: 'small muted' }, 'Tap, then say the sentence')) :
        h('p', { class: 'note' }, "Speech recognition isn't available in this browser, so say the sentence aloud along with the audio and judge for yourself. On Android, Chrome supports scoring; on iPhone, try opening the app in Safari."),
      out,
      h('button', { class: 'btn primary block', onclick: () => { i++; step(); } }, 'Next sentence'));
    setTimeout(() => speak(s.fr), 200);
  };
  step();
}

// ---- Pluie de mots (falling words) -----------------------------------------------
function wordRain(body) {
  const { learned, all } = learnedVocab((w) => w.tag !== 'det' && w.tag !== 'pron');
  const pool = learned.length >= 12 ? learned : all.slice(0, 120);
  let score = 0;
  let lives = 3;
  let speed = 7000;
  let alive = true;
  let current = null;
  let timer = null;

  const field = h('div', { class: 'rain-field seyes' });
  const hud = h('div', { class: 'rain-hud mono' });
  const opts = h('div', { class: 'rain-opts' });
  const start = () => {
    body.innerHTML = '';
    score = 0; lives = 3; speed = 7000; alive = true;
    body.append(hud, field, opts);
    spawn();
  };
  const drawHud = () => { hud.textContent = `${'♥'.repeat(lives)}${'♡'.repeat(3 - lives)}   ${score} pts   best ${state.best.rain || 0}`; };
  function spawn() {
    if (!alive) return;
    drawHud();
    field.innerHTML = '';
    const w = pool[Math.floor(Math.random() * pool.length)];
    const wrong = shuffle(pool.filter((x) => x.id !== w.id && x.en !== w.en)).slice(0, 3);
    const drop = h('div', { class: 'drop fr', style: { animationDuration: `${speed}ms` } }, w.fr.split('/')[0]);
    field.append(drop);
    current = w;
    opts.replaceChildren(...shuffle([w, ...wrong]).map((o) => h('button', { class: 'opt', onclick: (e) => choose(o, e.currentTarget) }, o.en.split(';')[0])));
    clearTimeout(timer);
    timer = setTimeout(() => miss(drop), speed);
  }
  function choose(o, btn) {
    if (!alive || !current) return;
    clearTimeout(timer);
    const drop = field.querySelector('.drop');
    if (o.id === current.id) {
      score += 10;
      speed = Math.max(2600, speed - 250);
      btn.classList.add('right');
      drop?.classList.add('pop');
      say(current.fr.split('/')[0]);
      current = null;
      setTimeout(spawn, 450);
    } else {
      btn.classList.add('wrong');
      miss(drop);
    }
  }
  function miss(drop) {
    if (!current) return;
    drop?.classList.add('splash');
    toast(`${current.fr.split('/')[0]} = ${current.en}`);
    current = null;
    lives--;
    drawHud();
    if (lives <= 0) return gameOver();
    setTimeout(spawn, 900);
  }
  function gameOver() {
    alive = false;
    clearTimeout(timer);
    const best = score > (state.best.rain || 0);
    if (best) { state.best.rain = score; save(); }
    finishPractice();
    body.innerHTML = '';
    body.append(summary(`${score} pts`, best ? 'New best score!' : `Best: ${state.best.rain}. ${learned.length < 12 ? 'Learn more words in Cards and they appear here.' : ''}`, start));
  }
  body.append(h('div', { class: 'seyes intro-card' },
    h('p', null, 'Words fall from the top. Tap the right meaning before they land. Three misses and it\'s over; it speeds up as you go.'),
    h('p', { class: 'small muted' }, learned.length >= 12 ? `Using the ${learned.length} words you've studied.` : 'Using the most common words until you\'ve studied a few more.'),
    h('button', { class: 'btn primary block', onclick: start }, 'Play')));
  return () => { alive = false; clearTimeout(timer); };
}

// ---- Mots transparents ------------------------------------------------------------
function patterns(body) {
  body.append(h('p', { class: 'lede' }, 'English and French share thousands of words. Learn the pattern once and you can guess words you\'ve never seen. Tap a word to hear it.'));
  for (const p of PATTERNS) {
    body.append(h('section', { class: 'pattern seyes' },
      h('h3', null, h('span', { class: 'pat-en' }, p.en), h('span', { class: 'pat-arrow' }, ' → '), h('span', { class: 'pat-fr fr' }, p.fr)),
      h('p', { class: 'small muted' }, p.note),
      h('ul', { class: 'pairs' }, p.pairs.map(([en, fr]) => h('li', null,
        h('span', { class: 'pair-en' }, en),
        h('button', { class: 'pair-fr fr', onclick: () => say(fr) }, fr))))));
  }
  body.append(h('button', { class: 'btn primary block', onclick: () => patternQuiz(body) }, 'Quiz me'));
}

function patternQuiz(body) {
  const items = shuffle(PATTERNS.flatMap((p) => p.pairs.map(([en, fr]) => ({ en, fr, p })))).slice(0, 12);
  let i = 0;
  let right = 0;
  const step = () => {
    body.innerHTML = '';
    window.scrollTo({ top: 0 });
    if (i >= items.length) { finishPractice(); body.append(summary(`${right} / ${items.length}`, 'These patterns cover thousands of words. Next time you read French, look for them.', () => patternQuiz(body))); return; }
    const it = items[i];
    const back = h('div', { class: 'pq-back', hidden: true },
      h('p', { class: 'fr pq-fr' }, it.fr),
      h('p', { class: 'small muted' }, `${it.p.en} → ${it.p.fr}`),
      h('div', { class: 'grades two' },
        h('button', { class: 'grade grade-1', onclick: () => { i++; step(); } }, h('span', { class: 'g-fr' }, 'Raté'), h('span', { class: 'g-en' }, 'Missed it')),
        h('button', { class: 'grade grade-3', onclick: () => { right++; i++; step(); } }, h('span', { class: 'g-fr' }, 'Trouvé'), h('span', { class: 'g-en' }, 'Got it'))));
    const reveal = h('button', { class: 'btn primary block', onclick: () => { back.hidden = false; reveal.remove(); say(it.fr); } }, 'Show the French');
    body.append(h('p', { class: 'mono progress-txt' }, `${i + 1} / ${items.length}`),
      h('div', { class: 'pq seyes' }, h('p', { class: 'muted small' }, 'Guess the French word:'), h('p', { class: 'pq-en' }, it.en), back), reveal);
  };
  step();
}

// ---- Astuces -----------------------------------------------------------------------
function tips(body) {
  for (const t of TIPS) {
    body.append(h('details', { class: 'tip seyes' },
      h('summary', null, t.title),
      t.body.map((p) => h('p', null, p))));
  }
}

function summary(big, text, again) {
  return h('div', { class: 'done seyes' },
    h('p', { class: 'eyebrow' }, 'Résultat'),
    h('h2', { class: 'mono big-score' }, big),
    h('p', null, text),
    h('div', { class: 'done-links' },
      h('button', { class: 'btn primary', onclick: again }, 'Again'),
      h('a', { class: 'btn ghost', href: '#/practice' }, 'Other drills')));
}

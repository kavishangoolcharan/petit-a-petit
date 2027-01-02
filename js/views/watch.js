import { h, icon, iconBtn, frText, highlightAt, header, compareWords, renderMarks, toast, addCustom, accentBar } from '../ui.js';
import { readingList } from './read.js';
import { SCENES, CHANNELS, READINGS } from '../pack.js';
import { NAME, T, HTML_LANG } from '../lang.js';
import { speak, stopSpeaking, canListen, listen } from '../speech.js';
import { state, save, bump } from '../store.js';
import { sceneAfter, isDone, lessonNumber } from '../progress.js';

const LEVEL_NOTE = { A1: 'Beginner', A2: 'Elementary', B1: 'Intermediate', B2: 'Upper intermediate', C1: 'Advanced' };

export function watchList(root, params) {
  const tab = params.get('tab') || 'scenes';
  root.append(header(T('Regarder', 'Watch'), { sub: READINGS.length ? 'Watch, listen & read' : 'Watch & listen' }));
  root.append(h('div', { class: 'seg', role: 'tablist' },
    h('a', { class: `seg-btn ${tab === 'scenes' ? 'on' : ''}`, href: '#/watch', role: 'tab' }, 'Scenes'),
    READINGS.length ? h('a', { class: `seg-btn ${tab === 'read' ? 'on' : ''}`, href: '#/watch?tab=read', role: 'tab' }, T('Lire', 'Read')) : null,
    h('a', { class: `seg-btn ${tab === 'youtube' ? 'on' : ''}`, href: '#/watch?tab=youtube', role: 'tab' }, 'YouTube')));
  if (tab === 'youtube') return youtubeLab(root);
  if (tab === 'read') return readingList(root);

  root.append(h('p', { class: 'lede' }, 'Short scenes voiced like a film. Tap any word in the subtitles for its meaning; the English stays hidden until you ask for it. Each scene says which lesson makes it comfortable, but you can watch any of them.'));
  let lastLevel = '';
  const list = h('div', { class: 'scene-list' });
  for (const s of SCENES) {
    if (s.level !== lastLevel) {
      list.append(h('h3', { class: 'level-head' }, h('span', { class: 'lvl-chip' }, s.level), LEVEL_NOTE[s.level]));
      lastLevel = s.level;
    }
    const done = state.scenes[s.id];
    const after = sceneAfter(s.id);
    const early = after && !isDone(after.id);
    list.append(h('a', { class: `scene-card ${done ? 'done' : ''} ${early ? 'early' : ''}`, href: `#/watch/${s.id}` },
      h('div', { class: 'scene-decor', 'aria-hidden': 'true' }, s.decor.split(' ')[0]),
      h('div', { class: 'scene-info' },
        h('div', { class: 'scene-title fr' }, s.title),
        h('div', { class: 'scene-sub' }, early ? `Best after lesson ${lessonNumber(after.id)}: ${after.fr}` : `${s.en} · ${s.place}`)),
      h('div', { class: 'scene-state' }, done ? h('span', { class: 'score mono' }, `${done.score}/${s.quiz.length}`) : h('span', { class: 'mins mono' }, `${Math.max(1, Math.round(s.lines.length / 5))} min`))));
  }
  root.append(list);
}

export function scenePlayer(root, id) {
  const s = SCENES.find((x) => x.id === id);
  if (!s) { root.append(h('p', null, 'Scene not found. '), h('a', { href: '#/watch' }, 'Back to scenes')); return; }
  let idx = 0;
  let playing = false;
  let token = 0;
  let speed = 1;
  let showEn = false;
  let pauseEach = false;
  let finished = false;

  root.append(header(s.title, { back: '#/watch', sub: `${s.en} · ${s.level}` }));

  const avatars = {};
  const cast = h('div', { class: 'cast' }, Object.entries(s.cast).filter(([k]) => k !== 'N').map(([k, c]) => {
    const av = h('div', { class: `av av-${c.g}` }, h('span', { class: 'av-i' }, c.name.replace(/^(Dre|Mme) /, '')[0]), h('span', { class: 'av-n' }, c.name));
    avatars[k] = av;
    return av;
  }));
  const subFr = h('p', { class: 'sub-fr' });
  const subEn = h('p', { class: 'sub-en' });
  const speaker = h('p', { class: 'sub-who' });
  const bar = h('span', { class: 'bar' });
  const repeatSlot = h('div', { class: 'repeat-slot' });
  const screen = h('div', { class: 'screen' },
    h('div', { class: 'screen-top' }, h('span', null, s.place), h('span', { class: 'lvl-chip' }, s.level)),
    h('div', { class: 'screen-decor', 'aria-hidden': 'true' }, s.decor),
    cast,
    h('div', { class: 'subs' }, speaker, subFr, subEn, repeatSlot),
    h('div', { class: 'screen-progress' }, bar));
  root.append(screen);

  const playBtn = iconBtn('play', 'Play', () => (playing ? pause() : play()), 'big');
  const speedBtn = h('button', { class: 'chip mono', onclick: () => { speed = speed === 1 ? 0.8 : speed === 0.8 ? 0.65 : 1; speedBtn.textContent = `${speed}×`; } }, '1×');
  const enBtn = h('button', { class: 'chip', 'aria-pressed': 'false', onclick: () => { showEn = !showEn; enBtn.setAttribute('aria-pressed', showEn); enBtn.classList.toggle('on', showEn); renderSub(); } }, 'EN');
  const eachBtn = h('button', { class: 'chip', 'aria-pressed': 'false', title: 'Stop after each line so you can repeat it', onclick: () => { pauseEach = !pauseEach; eachBtn.classList.toggle('on', pauseEach); eachBtn.setAttribute('aria-pressed', pauseEach); } }, 'Pause each line');
  root.append(h('div', { class: 'controls' },
    iconBtn('prev', 'Previous line', () => go(idx - 1)),
    playBtn,
    iconBtn('next', 'Next line', () => go(idx + 1)),
    iconBtn('repeat', 'Replay this line', () => playLine(idx, true)),
    h('div', { class: 'controls-chips' }, speedBtn, enBtn, eachBtn)));

  const transcript = h('ol', { class: 'transcript' });
  const rows = s.lines.map(([who, fr, en], i) => {
    const c = s.cast[who];
    const enLine = h('span', { class: 'tr-en', hidden: true }, en);
    const row = h('li', { class: 'tr-row' },
      h('button', { class: 'tr-play', 'aria-label': `Play from line ${i + 1}`, onclick: () => { idx = i; play(); }, html: icon.play }),
      h('div', { class: 'tr-body' },
        h('span', { class: 'tr-who' }, c.name),
        h('span', { class: 'tr-fr' }, frText(fr, { gloss: s.gloss, en, source: { scene: s.id } })),
        enLine),
      h('button', { class: 'tr-en-btn chip', onclick: () => { enLine.hidden = !enLine.hidden; } }, 'EN'));
    transcript.append(row);
    return row;
  });
  const quizSlot = h('div', { class: 'quiz-slot' });
  root.append(h('h3', { class: 'section-h' }, 'Transcript'), transcript, quizSlot,
    h('button', { class: 'btn ghost block', onclick: showQuiz }, 'Check your understanding'));

  function renderSub() {
    const [who, fr, en] = s.lines[idx];
    const c = s.cast[who];
    speaker.textContent = who === 'N' ? '' : c.name;
    subFr.replaceChildren(frText(fr, { gloss: s.gloss, en, source: { scene: s.id } }));
    subEn.textContent = showEn ? en : '';
    subEn.hidden = !showEn;
    Object.entries(avatars).forEach(([k, av]) => av.classList.toggle('talking', k === who));
    rows.forEach((r, i) => r.classList.toggle('current', i === idx));
    bar.style.width = `${((idx + 1) / s.lines.length) * 100}%`;
    repeatSlot.replaceChildren();
  }

  function playLine(i, single = false) {
    if (i < 0 || i >= s.lines.length) return;
    idx = i;
    renderSub();
    const my = ++token;
    const [who, fr] = s.lines[i];
    const c = s.cast[who];
    if (single) { playing = false; playBtn.innerHTML = icon.play; }
    speak(fr, {
      rate: state.settings.rate * speed,
      gender: c.g,
      pitch: c.pitch,
      onboundary: (ci) => { if (my === token) highlightAt(subFr, ci); },
      onend: () => {
        if (my !== token) return;
        highlightAt(subFr, null);
        if (single || !playing) { offerRepeat(); return; }
        if (pauseEach) { pause(); offerRepeat(); return; }
        if (i < s.lines.length - 1) setTimeout(() => { if (my === token && playing) playLine(i + 1); }, 450);
        else { pause(); finish(); }
      },
    });
  }

  function offerRepeat() {
    if (!canListen) return;
    const [, fr] = s.lines[idx];
    const result = h('div', { class: 'repeat-result' });
    const mic = h('button', { class: 'chip mic-chip' }, h('span', { html: icon.mic }), 'Say it');
    mic.onclick = async () => {
      mic.disabled = true;
      mic.classList.add('listening');
      result.replaceChildren(h('span', { class: 'muted' }, 'Listening…'));
      try {
        const alts = await listen();
        const best = alts.map((a) => compareWords(fr, a)).sort((a, b) => b.score - a.score)[0];
        result.replaceChildren(best ? h('div', null, h('span', { class: 'mono pct' }, `${Math.round(best.score * 100)}%`), renderMarks(best.marks)) : h('span', { class: 'muted' }, "Didn't catch that. Try again."));
      } catch (err) {
        result.replaceChildren(h('span', { class: 'muted' }, micError(err)));
      }
      mic.disabled = false;
      mic.classList.remove('listening');
    };
    repeatSlot.replaceChildren(mic, result);
  }

  function play() {
    if (finished && idx >= s.lines.length - 1) { idx = 0; finished = false; }
    playing = true;
    playBtn.innerHTML = icon.pause;
    playBtn.setAttribute('aria-label', 'Pause');
    playLine(idx);
  }
  function pause() {
    playing = false;
    token++;
    stopSpeaking();
    playBtn.innerHTML = icon.play;
    playBtn.setAttribute('aria-label', 'Play');
  }
  function go(i) {
    if (i < 0 || i >= s.lines.length) return;
    const was = playing;
    pause();
    idx = i;
    renderSub();
    if (was) play(); else playLine(i, true);
  }
  function finish() {
    finished = true;
    if (!state.scenes[s.id]) showQuiz();
  }

  function showQuiz() {
    pause();
    let qi = 0;
    let score = 0;
    const box = h('div', { class: 'quiz seyes' });
    quizSlot.replaceChildren(box);
    box.scrollIntoView({ behavior: 'smooth', block: 'start' });
    const step = () => {
      box.innerHTML = '';
      if (qi >= s.quiz.length) {
        const first = !state.scenes[s.id];
        state.scenes[s.id] = { done: true, score: Math.max(score, state.scenes[s.id]?.score || 0), at: Date.now() };
        save();
        if (first) bump('scenes');
        box.append(h('p', { class: 'eyebrow' }, 'Compréhension'),
          h('h3', { class: 'fr' }, score === s.quiz.length ? 'Parfait !' : score ? 'Pas mal !' : 'On réessaie ?'),
          h('p', null, `${score} of ${s.quiz.length} correct. ${score < s.quiz.length ? 'Replay with "Pause each line" and tap the words you missed.' : 'Try saying the lines along with the audio next time.'}`),
          h('div', { class: 'done-links' },
            h('button', { class: 'btn ghost', onclick: () => { idx = 0; renderSub(); window.scrollTo({ top: 0, behavior: 'smooth' }); } }, 'Watch again'),
            nextScene() ? h('a', { class: 'btn primary', href: `#/watch/${nextScene().id}` }, 'Next scene') : null));
        return;
      }
      const q = s.quiz[qi];
      box.append(h('p', { class: 'eyebrow mono' }, `${qi + 1} / ${s.quiz.length}`), h('h3', null, q.q));
      const opts = h('div', { class: 'opts' });
      q.a.forEach((a, i) => opts.append(h('button', {
        class: 'opt',
        onclick: (e) => {
          opts.querySelectorAll('button').forEach((b) => { b.disabled = true; });
          if (i === q.c) { score++; e.currentTarget.classList.add('right'); }
          else { e.currentTarget.classList.add('wrong'); opts.children[q.c].classList.add('right'); }
          setTimeout(() => { qi++; step(); }, 900);
        },
      }, a)));
      box.append(opts);
    };
    step();
  }

  function nextScene() {
    const i = SCENES.findIndex((x) => x.id === s.id);
    return SCENES[i + 1];
  }

  renderSub();
  return () => { token++; stopSpeaking(); };
}

export function micError(err) {
  const m = String(err?.message || err);
  if (/not-allowed|denied/.test(m)) return 'Microphone access is blocked. Allow it in your browser settings to practise speaking.';
  if (/network/.test(m)) return 'Speech recognition needs an internet connection on this device.';
  if (/no-speech/.test(m)) return "Didn't hear anything. Tap and speak right away.";
  return "Couldn't listen just now. Try again.";
}

// ---- YouTube: real French videos with French captions ------------------------

function parseVideoId(text) {
  const t = text.trim();
  if (/^[\w-]{11}$/.test(t)) return t;
  const m = t.match(/(?:youtu\.be\/|v=|\/shorts\/|\/embed\/|\/live\/)([\w-]{11})/);
  return m ? m[1] : null;
}

let ytReady = null;
function loadYT() {
  if (ytReady) return ytReady;
  ytReady = new Promise((resolve, reject) => {
    if (window.YT?.Player) { resolve(window.YT); return; }
    window.onYouTubeIframeAPIReady = () => resolve(window.YT);
    const sc = document.createElement('script');
    sc.src = 'https://www.youtube.com/iframe_api';
    sc.onerror = () => { ytReady = null; reject(new Error('offline')); };
    document.head.append(sc);
  });
  return ytReady;
}

function youtubeLab(root) {
  state.videos = state.videos || [];
  let player = null;
  let videoId = null;
  let loopA = null;
  let loopB = null;
  let loopTimer = null;

  const urlIn = h('input', { class: 'text-in', placeholder: 'Paste a YouTube link', inputmode: 'url', autocomplete: 'off' });
  const loadBtn = h('button', { class: 'btn primary', onclick: () => open(urlIn.value) }, 'Load');
  urlIn.addEventListener('keydown', (e) => { if (e.key === 'Enter') open(urlIn.value); });
  root.append(h('p', { class: 'lede' }, `Real ${NAME} from real people. Paste any YouTube video: ${NAME} captions turn on automatically when the video has them, and you can slow it down, loop a sentence and save phrases you hear as cards.`),
    h('div', { class: 'url-row' }, urlIn, loadBtn));

  const stage = h('div', { class: 'yt-stage', hidden: true });
  const frame = h('div', { id: 'yt-frame' });
  const speedRow = h('div', { class: 'controls-chips' }, [0.5, 0.75, 1].map((r) => h('button', {
    class: `chip mono ${r === 1 ? 'on' : ''}`,
    onclick: (e) => { player?.setPlaybackRate(r); speedRow.querySelectorAll('.chip').forEach((c) => c.classList.remove('on')); e.currentTarget.classList.add('on'); },
  }, `${r}×`)));
  const loopBtn = h('button', { class: 'chip', onclick: toggleLoop }, 'Loop: set start');
  stage.append(h('div', { class: 'yt-box' }, frame),
    h('div', { class: 'controls' },
      h('button', { class: 'chip mono', onclick: () => seek(-5) }, '−5 s'),
      iconBtn('play', 'Play or pause', () => { if (!player) return; player.getPlayerState() === 1 ? player.pauseVideo() : player.playVideo(); }, 'big'),
      h('button', { class: 'chip mono', onclick: () => seek(5) }, '+5 s'),
      speedRow, loopBtn));

  const frIn = h('input', { class: 'text-in fr', placeholder: `What you heard, in ${NAME}`, lang: HTML_LANG, dir: 'auto', autocomplete: 'off' });
  const enIn = h('input', { class: 'text-in', placeholder: 'What it means (optional)', autocomplete: 'off' });
  stage.append(h('div', { class: 'mine seyes' },
    h('h3', null, 'Save a phrase'),
    h('p', { class: 'muted small' }, 'Pause, type the line you heard (copy it from the captions), and it becomes a flashcard that links back to this moment in the video.'),
    frIn, accentBar(frIn), enIn,
    h('button', { class: 'btn primary block', onclick: saveLine }, 'Save as a card')));
  root.append(stage);

  const recent = h('div', { class: 'recent' });
  root.append(recent);
  renderRecent();

  root.append(h('h3', { class: 'section-h' }, 'Channels made for learners'),
    h('div', { class: 'channels' }, CHANNELS.map((c) => h('a', {
      class: 'channel', href: `https://www.youtube.com/results?search_query=${encodeURIComponent(c.q)}`, target: '_blank', rel: 'noopener',
    }, h('div', { class: 'ch-top' }, h('b', null, c.name), h('span', { class: 'lvl-chip' }, c.level)), h('p', null, c.what)))),
    h('p', { class: 'muted small' }, 'Find a video you like, use Share › Copy link in YouTube, then paste it above.'));

  function renderRecent() {
    recent.replaceChildren();
    if (!state.videos.length) return;
    recent.append(h('h3', { class: 'section-h' }, 'Recent videos'), h('div', { class: 'recent-list' }, state.videos.map((v) => h('button', { class: 'recent-item', onclick: () => open(v.id) },
      h('img', { src: `https://i.ytimg.com/vi/${v.id}/mqdefault.jpg`, alt: '', loading: 'lazy' }), h('span', null, v.title || v.id)))));
  }

  async function open(text) {
    const id = parseVideoId(text);
    if (!id) { toast("That doesn't look like a YouTube link."); return; }
    if (!navigator.onLine) { toast('Videos need an internet connection.'); return; }
    videoId = id;
    stage.hidden = false;
    clearLoop();
    try {
      const YT = await loadYT();
      if (player) { player.loadVideoById(id); remember(); return; }
      player = new YT.Player('yt-frame', {
        videoId: id,
        host: 'https://www.youtube-nocookie.com',
        playerVars: { cc_load_policy: 1, cc_lang_pref: HTML_LANG, hl: T('fr', 'en'), playsinline: 1, rel: 0 },
        events: { onReady: remember, onStateChange: (e) => { if (e.data === 1) remember(); } },
      });
    } catch {
      toast("Couldn't reach YouTube. Check your connection.");
    }
    stage.scrollIntoView({ behavior: 'smooth' });
  }

  function remember() {
    const title = player?.getVideoData?.().title || '';
    state.videos = [{ id: videoId, title }, ...state.videos.filter((v) => v.id !== videoId)].slice(0, 8);
    save();
    renderRecent();
  }

  function seek(d) { if (player) player.seekTo(Math.max(0, player.getCurrentTime() + d), true); }

  function toggleLoop() {
    if (!player) return;
    if (loopA == null) { loopA = player.getCurrentTime(); loopBtn.textContent = 'Loop: set end'; loopBtn.classList.add('on'); return; }
    if (loopB == null) {
      loopB = Math.max(loopA + 1, player.getCurrentTime());
      loopBtn.textContent = 'Stop loop';
      loopTimer = setInterval(() => { if (player.getCurrentTime() >= loopB) player.seekTo(loopA, true); }, 200);
      player.seekTo(loopA, true);
      return;
    }
    clearLoop();
  }
  function clearLoop() {
    clearInterval(loopTimer);
    loopA = loopB = null;
    loopBtn.textContent = 'Loop: set start';
    loopBtn.classList.remove('on');
  }

  function saveLine() {
    const fr = frIn.value.trim();
    if (!fr) { toast(`Type the ${NAME} phrase first.`); return; }
    const t = Math.max(0, Math.floor((player?.getCurrentTime?.() || 0) - 3));
    const v = state.videos.find((x) => x.id === videoId);
    addCustom({ fr, en: enIn.value.trim() || '(add a meaning)', tag: 'phr', src: { url: `https://youtu.be/${videoId}?t=${t}`, title: v?.title || '' } });
    frIn.value = '';
    enIn.value = '';
    toast('Saved. It will show up in your reviews.');
  }

  return () => { clearInterval(loopTimer); try { player?.destroy(); } catch { /* gone */ } };
}

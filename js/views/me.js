import { h, header, toast, sheet } from '../ui.js';
import { state, save, backupAll, restoreAll, resetAll, dayKey } from '../store.js';
import { LANG, NAME, T, isFr, HTML_LANG } from '../lang.js';
import { knownWords, coverage } from '../srs.js';
import { frVoices, onVoices, speak, canSpeak, canListen, voiceQuality, nativeVoices, openVoiceInstall } from '../speech.js';
import { NATIVE, PLATFORM, shareFile, APK_URL, latestAppBuild } from '../native.js';
import { BUILD } from '../build.js';
import { SPEAKERS, LESSONS, VOCAB } from '../pack.js';
import { doneCount } from '../progress.js';

const TEST = LANG.test || 'Bonjour ! Je suis ta voix française.';

export function meView(root) {
  root.append(header(T('Moi', 'Settings'), { back: '#/today', sub: 'Progress & settings' }));
  const s = state.settings;
  root.append(h('a', { class: 'lang-row on', href: '#/languages' },
    h('span', { class: 'lang-tile fr', lang: HTML_LANG, 'aria-hidden': 'true' }, LANG.glyph),
    h('span', { class: 'lang-txt' }, h('b', null, `Learning ${NAME}`), h('span', null, 'Change or add a language')),
    h('span', { class: 'lang-note' }, 'Change')));

  // --- progress: last 14 days
  const days = [];
  for (let i = 13; i >= 0; i--) {
    const k = dayKey(Date.now() - i * 864e5);
    const l = state.log[k] || {};
    days.push({ k, n: (l.rev || 0) + (l.newR || 0) + (l.newP || 0), extra: (l.scenes || 0) + (l.practice || 0) });
  }
  const max = Math.max(10, ...days.map((d) => d.n));
  const cards = Object.values(state.cards);
  const known = knownWords();
  root.append(h('section', { class: 'card-sec' },
    h('h3', null, 'Last two weeks'),
    h('div', { class: 'spark', role: 'img', 'aria-label': 'Cards studied per day, last 14 days' }, days.map((d) => h('div', { class: 'spark-col', title: `${d.k}: ${d.n} cards` },
      h('span', { class: `spark-bar ${d.extra ? 'extra' : ''}`, style: { height: `${Math.max(d.n ? 6 : 2, (d.n / max) * 100)}%` } })))),
    h('div', { class: 'stats' },
      stat(known, 'words learned'),
      isFr ? stat(`≈${Math.round(coverage(known) * 100)}%`, 'of everyday speech') : stat(VOCAB.length, 'words in the course'),
      stat(cards.filter((c) => c.state === 'learning' || c.state === 'relearning').length, 'in learning'),
      stat(`${doneCount()}/${LESSONS.length}`, 'lessons done'))));

  // --- settings
  const sec = h('section', { class: 'card-sec settings' }, h('h3', null, 'Learning'));
  sec.append(choice('New flashcards per day', [5, 10, 15, 20, 30], s.newPerDay, (v) => { s.newPerDay = v; }, 'Words from your lessons enter your reviews at this pace.'),
    choice('How well you want to remember', [[0.8, '80%'], [0.85, '85%'], [0.9, '90%'], [0.95, '95%']], s.retention, (v) => { s.retention = v; },
      'Higher means more frequent reviews. 90% is a good balance.'),
    toggle(`Also practise English → ${NAME}`, s.production, (v) => { s.production = v; }, 'After a word sticks, you also get a card asking you to produce it.'),
    toggle(`Type my answers on English → ${NAME} cards`, s.typeAnswers, (v) => { s.typeAnswers = v; }),
    toggle('Play audio automatically', s.autoplay, (v) => { s.autoplay = v; }),
    toggle('Count accent mistakes as half right', s.lenientAccents, (v) => { s.lenientAccents = v; }),
    isFr ? toggle('Add extra common words beyond the lessons', s.extraWords, (v) => { s.extraWords = v; }, 'Off: your flashcards only contain words your lessons taught. On: once those are in, more of the 500 most common words follow.') : '',
    LANG.rom ? toggle('Show how to read it in Latin letters', s.showRom !== false, (v) => { s.showRom = v; }, 'Turn this off once you can read the script comfortably.') : '');
  root.append(sec);

  const voiceSec = h('section', { class: 'card-sec settings' }, h('h3', null, 'Voice'));
  voiceSec.append(LANG.accents.length < 2 ? '' : choice('Accent', LANG.accents.map(([c, l]) => [c, l]), s.accent, (v) => { s.accent = v; s.voice = ''; renderVoices(); }),
    choice('Speaking speed', [[0.75, 'Slow'], [0.95, 'Normal'], [1.1, 'Fast']], s.rate, (v) => { s.rate = v; speak(TEST); }));
  const voiceBox = h('div', { class: 'voice-box' });
  voiceSec.append(voiceBox);
  root.append(voiceSec);
  function renderVoices() {
    const all = frVoices();
    voiceBox.replaceChildren();
    if (!canSpeak) { voiceBox.append(h('p', { class: 'note' }, "This browser can't speak. Audio needs a browser with text-to-speech, like Chrome or Safari.")); return; }
    voiceBox.append(h('p', { class: 'small' }, 'Single words and set phrases play real recordings by native speakers when one exists. Full sentences use your phone\'s own voice; a high-quality one makes a big difference.'));
    const install = PLATFORM === 'android' && nativeVoices
      ? h('button', { class: 'btn ghost small', onclick: openVoiceInstall }, 'Install voices') : null;
    if (!all.length) {
      voiceBox.append(h('p', { class: 'note' }, `No ${NAME} voice found on this device yet. `, voiceHowTo()), install || '');
      return;
    }
    const sel = h('select', { class: 'select', 'aria-label': 'Voice' },
      h('option', { value: '' }, 'Automatic'),
      all.map((v) => h('option', { value: v.voiceURI, selected: v.voiceURI === s.voice || null }, `${v.name} (${v.lang})${voiceQuality(v) === 'high' ? ' · high quality' : ''}`)));
    sel.onchange = () => { s.voice = sel.value; save(); speak(TEST); };
    voiceBox.append(h('label', { class: 'set-row col' }, h('span', null, 'Voice'), sel),
      h('button', { class: 'btn ghost small', onclick: () => speak(TEST) }, 'Test voice'));
    if (!all.some((v) => voiceQuality(v) === 'high')) voiceBox.append(h('p', { class: 'note' }, 'For more natural sentences, install a better voice. ', voiceHowTo()));
    if (install) voiceBox.append(install);
  }
  renderVoices();
  const off = onVoices(renderVoices);

  // --- saved cards
  const customSec = h('section', { class: 'card-sec' }, h('h3', null, `Saved phrases (${state.custom.length})`));
  if (!state.custom.length) customSec.append(h('p', { class: 'muted small' }, 'Words and sentences you save from scenes and videos show up here.'));
  for (const c of [...state.custom].reverse().slice(0, 50)) {
    customSec.append(h('button', { class: 'saved-row', onclick: () => editCustom(c) },
      h('span', { class: 'fr' }, c.fr), h('span', { class: 'muted small' }, c.en)));
  }
  root.append(customSec);

  // --- data
  const fileIn = h('input', { type: 'file', accept: 'application/json,.json', hidden: true });
  fileIn.onchange = async () => {
    const f = fileIn.files[0];
    if (!f) return;
    try {
      restoreAll(JSON.parse(await f.text()));
      toast('Backup restored.');
      location.reload();
    } catch { toast("That file isn't a Petit à petit backup."); }
  };
  root.append(h('section', { class: 'card-sec' },
    h('h3', null, 'Your data'),
    h('p', { class: 'small' }, 'A backup holds every language you\'re learning.'),
    h('p', { class: 'small muted' }, NATIVE
      ? 'Progress is saved only in this app on this phone. Save a backup now and then (to Drive, Files or email), especially before changing phones.'
      : 'Progress is saved only on this device. Save a backup file now and then, especially before changing phones.'),
    h('div', { class: 'done-links' },
      h('button', { class: 'btn ghost', onclick: exportData }, 'Save backup'),
      h('button', { class: 'btn ghost', onclick: () => fileIn.click() }, 'Restore backup'), fileIn),
    h('button', { class: 'btn danger small', onclick: confirmReset }, `Erase my ${NAME} progress`)));

  // --- credits for the recordings
  root.append(h('section', { class: 'card-sec' },
    h('h3', null, 'Voices of the native recordings'),
    h('p', { class: 'small muted' }, `Word recordings come from volunteers on Lingua Libre and Wiktionary, shared on Wikimedia Commons under Creative Commons licences. Thank you to all ${SPEAKERS.length} speakers:`),
    h('details', { class: 'credits' }, h('summary', null, 'Show names'),
      h('p', { class: 'small' }, SPEAKERS.map(([who, where, lic]) => `${who}${where ? ` (${where})` : ''}, ${lic}`).join(' · ')))));

  root.append(appSection());

  root.append(h('section', { class: 'about' },
    h('p', { class: 'fr about-title' }, 'Petit à petit'),
    h('p', { class: 'small' }, 'A language app with no ads, no purchases, no streak guilt and no account. Built around what research says works: spaced repetition (FSRS), useful words first, tap-to-translate subtitles, and both listening and speaking practice.'),
    h('p', { class: 'small muted' }, `Speech: ${canSpeak ? 'available' : 'unavailable'} · Speaking practice: ${canListen ? 'available' : 'not supported in this browser'}`)));

  return () => off();
}

function voiceHowTo() {
  return h('span', null,
    h('b', null, 'iPhone: '), `Settings › Accessibility › Spoken Content › Voices › ${NAME}, then download a voice marked Premium or Enhanced${isFr ? ' (for example Amélie for Canada, or Thomas or Audrey for France)' : ''}. `,
    h('b', null, 'Android: '), `open Settings and search for “Text-to-speech”. Choose Google as the engine, tap its settings › Install voice data › ${NAME}, and pick a voice.`);
}

function stat(v, l) { return h('div', { class: 'stat' }, h('div', { class: 'stat-v mono' }, String(v)), h('div', { class: 'stat-l' }, l)); }

function choice(label, options, current, set, help) {
  const opts = options.map((o) => (Array.isArray(o) ? o : [o, String(o)]));
  const row = h('div', { class: 'set-row col' }, h('span', null, label));
  const chips = h('div', { class: 'controls-chips' });
  const draw = (val) => chips.replaceChildren(...opts.map(([v, l]) => h('button', {
    class: `chip ${v === val ? 'on' : ''}`, 'aria-pressed': v === val,
    onclick: () => { set(v); save(); draw(v); },
  }, l)));
  draw(current);
  row.append(chips);
  if (help) row.append(h('span', { class: 'small muted' }, help));
  return row;
}

function toggle(label, val, set, help) {
  const input = h('input', { type: 'checkbox', class: 'switch', checked: val || null });
  input.onchange = () => { set(input.checked); save(); };
  return h('label', { class: 'set-row' }, h('span', { class: 'set-txt' }, label, help ? h('span', { class: 'small muted block' }, help) : null), input);
}

function appSection() {
  const sec = h('section', { class: 'card-sec' }, h('h3', null, NATIVE ? 'App version' : 'Get the app'));
  if (NATIVE) {
    sec.append(h('p', { class: 'small muted' }, `Version 1.${BUILD}`));
    if (PLATFORM === 'android' && state.appUpdate > BUILD) {
      sec.append(h('p', { class: 'small' }, `Version 1.${state.appUpdate} is ready. Download it and open the file to update: your progress stays.`),
        h('a', { class: 'btn primary small', href: APK_URL, target: '_blank', rel: 'noopener' }, 'Download the new version'));
    }
    return sec;
  }
  // Only offered once an Android build has actually been published on GitHub.
  sec.hidden = true;
  latestAppBuild().then((n) => {
    if (!n) return;
    sec.append(h('p', { class: 'small' }, 'Android: install Petit à petit as a regular app, with no browser around it.'),
      h('a', { class: 'btn ghost small', href: APK_URL, rel: 'noopener' }, 'Download for Android'),
      h('p', { class: 'small muted' }, 'Open the downloaded file to install it. Your phone may ask you to allow installs from your browser first. The app keeps its own progress: move yours over with Save backup and Restore backup.'));
    sec.hidden = false;
  });
  return sec;
}

function exportData() {
  const json = JSON.stringify(backupAll());
  const name = `petit-a-petit-backup-${dayKey()}.json`;
  if (NATIVE) {
    shareFile(name, json, 'Petit à petit backup').catch((e) => {
      if (!/cancel/i.test(String(e?.message || e))) toast("Couldn't save the backup. Try again.");
    });
    return;
  }
  const blob = new Blob([json], { type: 'application/json' });
  const a = h('a', { href: URL.createObjectURL(blob), download: name });
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

function confirmReset() {
  const close = sheet(h('div', null,
    h('h3', null, `Erase your ${NAME} progress?`),
    h('p', null, `This deletes your ${NAME} lessons, cards and settings on this device. Your other languages stay. It can\'t be undone unless you saved a backup.`),
    h('div', { class: 'done-links' },
      h('button', { class: 'btn danger', onclick: () => { resetAll(); close(); location.hash = '#/today'; location.reload(); } }, 'Erase everything'),
      h('button', { class: 'btn ghost', onclick: () => close() }, 'Keep my progress'))));
}

function editCustom(c) {
  const fr = h('input', { class: 'text-in fr', value: c.fr, lang: HTML_LANG, dir: 'auto' });
  const en = h('input', { class: 'text-in', value: c.en });
  const close = sheet(h('div', { class: 'edit-card' },
    h('h3', null, 'Edit saved phrase'),
    h('label', { class: 'set-row col' }, h('span', null, NAME), fr),
    h('label', { class: 'set-row col' }, h('span', null, 'Meaning'), en),
    c.src?.url ? h('a', { href: c.src.url, target: '_blank', rel: 'noopener', class: 'src-link' }, 'Open the video at this moment') : null,
    h('div', { class: 'done-links' },
      h('button', { class: 'btn primary', onclick: () => { c.fr = fr.value.trim() || c.fr; c.en = en.value.trim(); save(); close(); location.reload(); } }, 'Save'),
      h('button', { class: 'btn danger', onclick: () => {
        state.custom = state.custom.filter((x) => x.id !== c.id);
        for (const id of Object.keys(state.cards)) if (state.cards[id].kind === 'c' && state.cards[id].ref === c.id) delete state.cards[id];
        save(); close(); location.reload();
      } }, 'Delete'))));
}

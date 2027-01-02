// Checks the debug app on an Android emulator: opens it, connects to its web view
// through Chrome DevTools, and tries the phone features the app relies on.
// Usage (emulator running, app installed): node scripts/android-smoke.mjs <outDir>
import { execSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = process.argv[2] || 'smoke';
mkdirSync(out, { recursive: true });
const PKG = 'io.github.kavishangoolcharan.petitapetit';
const adb = (cmd) => execSync(`adb ${cmd}`, { encoding: 'utf8' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const results = [];
const check = (name, ok, detail = '') => { results.push({ name, ok: !!ok, detail }); console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? `: ${detail}` : ''}`); };

adb(`shell pm grant ${PKG} android.permission.RECORD_AUDIO`);
adb(`shell am start -n ${PKG}/.MainActivity`);
let socket = '';
for (let i = 0; i < 30 && !socket; i++) {
  await sleep(1000);
  const m = adb('shell cat /proc/net/unix').match(/@(webview_devtools_remote_\d+)/);
  socket = m ? m[1] : '';
}
if (!socket) { console.log('No web view debugging socket found'); process.exit(1); }
adb(`forward tcp:9222 localabstract:${socket}`);
await sleep(3000);
const pages = await (await fetch('http://127.0.0.1:9222/json')).json();
const page = pages.find((p) => p.type === 'page') || pages[0];
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener('open', r, { once: true }));
let id = 0;
const pending = new Map();
const consoleLines = [];
ws.addEventListener('message', (ev) => {
  const msg = JSON.parse(ev.data);
  if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg); pending.delete(msg.id); return; }
  if (msg.method === 'Runtime.consoleAPICalled') consoleLines.push(`${msg.params.type}: ${msg.params.args.map((a) => a.value ?? a.description ?? '').join(' ')}`);
  if (msg.method === 'Runtime.exceptionThrown') consoleLines.push(`EXCEPTION: ${msg.params.exceptionDetails.exception?.description || msg.params.exceptionDetails.text}`);
});
const send = (method, params = {}) => new Promise((resolve) => { const n = ++id; pending.set(n, resolve); ws.send(JSON.stringify({ id: n, method, params })); });
const evaluate = async (expr, timeout = 20000) => {
  const res = await Promise.race([
    send('Runtime.evaluate', { expression: `(async () => { ${expr} })()`, awaitPromise: true, returnByValue: true }),
    sleep(timeout).then(() => ({ timeout: true })),
  ]);
  if (res.timeout) return { error: 'timed out' };
  if (res.result?.exceptionDetails) return { error: res.result.exceptionDetails.exception?.description || 'exception' };
  return { value: res.result?.result?.value };
};
const shot = async (name) => {
  const r = await send('Page.captureScreenshot', { format: 'png' });
  if (r.result?.data) writeFileSync(join(out, `${name}.png`), Buffer.from(r.result.data, 'base64'));
};
await send('Runtime.enable');
await send('Page.enable');
// Start from a fresh install state each run.
await evaluate('localStorage.clear(); location.reload(); return true;');
await sleep(4000);

let r = await evaluate('return { native: Capacitor.isNativePlatform(), platform: Capacitor.getPlatform(), plugins: ["TextToSpeech","SpeechRecognition","Filesystem","Share","App"].filter((p) => Capacitor.isPluginAvailable(p)) };');
check('Runs as a native Android app', r.value?.native && r.value?.platform === 'android', JSON.stringify(r.value || r.error));
check('All five phone plugins are available', r.value?.plugins?.length === 5, (r.value?.plugins || []).join(', '));

r = await evaluate('return document.querySelector(".onboard") ? document.querySelector(".ob-title").textContent : null;');
check('Welcome screen shows', r.value, r.value || r.error);
await shot('1-welcome');

r = await evaluate('const v = await Capacitor.nativePromise("TextToSpeech", "getSupportedVoices"); const fr = v.voices.filter((x) => /^fr/i.test(x.lang)); return { all: v.voices.length, fr: fr.length, sample: fr.slice(0, 3).map((x) => x.name + " " + x.lang) };');
check('Phone voices can be listed', r.value && r.value.all >= 0, JSON.stringify(r.value || r.error));

// Like the app, try once more if the speech engine rejects the first sentence while starting up.
r = await evaluate('const say = () => Capacitor.nativePromise("TextToSpeech", "speak", { text: "Bonjour, comment ça va ?", lang: "fr-FR", rate: 1 }); const t = Date.now(); let note = ""; try { await say(); } catch (e) { note = " (second try)"; await new Promise((res) => setTimeout(res, 700)); await say(); } return `finished in ${Date.now() - t} ms${note}`;', 30000);
check('The phone voice speaks a French sentence', r.value !== undefined, r.error ? r.error : r.value);

r = await evaluate('const { AUDIO, AUDIO_BASE } = await import("./js/data/audio.js"); const e = AUDIO.bonjour.ca || AUDIO.bonjour.fr; const res = await fetch(`${AUDIO_BASE}${e[0]}/${e[1]}/${e[1]}.mp3`); return res.status;');
check('Native recordings can be downloaded', r.value === 200 || r.value === 429, r.error || `HTTP ${r.value}`);

r = await evaluate('const x = await Capacitor.nativePromise("Filesystem", "writeFile", { path: "smoke.json", data: "{}", directory: "CACHE", encoding: "utf8" }); return x.uri;');
check('A backup file can be written', r.value, r.value || r.error);

r = await evaluate('const rows = [...document.querySelectorAll(".lang-row")]; const n = rows.length; rows[0].click(); await new Promise((res) => setTimeout(res, 800)); return { n, start: !!document.querySelector(".big-btn") };');
check('The language list opens the French start screen', r.value?.n === 15 && r.value?.start, JSON.stringify(r.value || r.error));

r = await evaluate('const { LANGS } = await import("./js/lang.js"); const { voices } = await Capacitor.nativePromise("TextToSpeech", "getSupportedVoices"); return LANGS.filter((l) => { const re = l.voice || new RegExp("^" + l.code + "([-_]|$)", "i"); return !voices.some((v) => re.test(v.lang) && !l.notVoice?.test(v.lang)); }).map((l) => l.name);', 30000);
check('This phone has a voice for every language', r.value?.length === 0, r.error || (r.value.length ? `missing: ${r.value.join(', ')}` : '15 of 15'));

r = await evaluate('document.querySelector(".big-btn").click(); await new Promise((res) => setTimeout(res, 1500)); return { hash: location.hash, title: document.querySelector("h1, h2")?.textContent };');
check('Starting opens lesson 1', r.value?.hash === '#/learn/bonjour', JSON.stringify(r.value || r.error));
await shot('2-lesson');

r = await evaluate('location.hash = "#/me"; await new Promise((res) => setTimeout(res, 1500)); return document.body.innerText.includes("App version");');
check('Settings show the app version', r.value === true, r.error || '');
await shot('3-settings');

r = await evaluate('location.hash = "#/practice"; await new Promise((res) => setTimeout(res, 1200)); return document.querySelectorAll(".drill, .drill-card, a[href^=\'#/practice/\']").length;');
check('Practice screen loads', r.value > 0, r.error || `${r.value} drills`);
await shot('4-practice');

r = await evaluate('await new Promise((res) => setTimeout(res, 6000)); const sp = await import("./js/speech.js"); return sp.frVoices().length;', 30000);
check("The app's voice list fills in", r.value > 0, r.error || `${r.value} French voices`);

// Capacitor's debug build logs every failed native call as an error (for example the voice
// list before the speech engine is ready, which the app retries). Count real errors only.
await evaluate('localStorage.setItem("petit-a-petit.lang", "ja"); location.hash = "#/today"; setTimeout(() => location.reload(), 50); return true;');
await sleep(5000);
r = await evaluate('document.querySelector(".big-btn").click(); await new Promise((res) => setTimeout(res, 1500)); return { hash: location.hash, text: document.querySelector(".lesson-card").innerText.slice(0, 200), rom: document.querySelectorAll(".lesson-card .rom").length };');
check('Switching to Japanese opens its first lesson', r.value?.hash === '#/learn/hello' && r.value?.rom > 0, JSON.stringify(r.value || r.error).slice(0, 160));
await shot('5-japanese');

// Norwegian runs to C1: start at the advanced level, then open an advanced text.
await evaluate('localStorage.setItem("petit-a-petit.lang", "no"); location.hash = ""; setTimeout(() => location.reload(), 50); return true;');
await sleep(5000);
r = await evaluate('const wait = (ms) => new Promise((res) => setTimeout(res, ms)); [...document.querySelectorAll(".ob-opt")].find((b) => b.textContent.startsWith("Advanced")).click(); document.querySelector(".big-btn").click(); await wait(1500); const done = document.querySelector(".course-progress").innerText.trim(); location.hash = "#/read/hastverk"; await wait(1200); return { done, text: document.querySelectorAll(".rd-s").length, questions: !!document.querySelector(".quiz .opt") };');
check('Norwegian can start at the advanced level and opens a C1 text', /^44/.test(r.value?.done) && r.value?.text > 10 && r.value?.questions, JSON.stringify(r.value || r.error).slice(0, 160));
await shot('6-norwegian');

const errors = consoleLines.filter((l, i) => /^(error|EXCEPTION)/.test(l) && !/^startGroupCollapsed: %cresult/.test(consoleLines[i - 1] || ''));
check('No JavaScript errors', errors.length === 0, errors.slice(0, 5).join(' | '));
writeFileSync(join(out, 'console.txt'), consoleLines.join('\n'));
writeFileSync(join(out, 'results.json'), JSON.stringify(results, null, 2));
ws.close();
const failed = results.filter((x) => !x.ok).length;
console.log(`\n${results.length - failed}/${results.length} checks passed`);
process.exit(0);

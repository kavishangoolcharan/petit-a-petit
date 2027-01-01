// When Petit à petit runs as an installed Android or iPhone app (built with Capacitor),
// these helpers reach the phone's own features: its voice, microphone and share sheet.
// In a web browser window.Capacitor doesn't exist and NATIVE is false.
const cap = typeof window !== 'undefined' ? window.Capacitor : null;

export const NATIVE = !!(cap && typeof cap.isNativePlatform === 'function' && cap.isNativePlatform());
export const PLATFORM = NATIVE ? cap.getPlatform() : 'web';

export const hasPlugin = (name) => NATIVE && !!cap.isPluginAvailable?.(name);

/** Calls a native plugin method. Resolves with its result. */
export const call = (plugin, method, opts = {}) => cap.nativePromise(plugin, method, opts);

/** Listens to a native plugin event. Returns a function that stops listening. */
export function on(plugin, eventName, fn) {
  const handle = cap.addListener(plugin, eventName, (data) => { if (data) fn(data); });
  return () => handle.remove();
}

/** Shares a text file through the phone's share sheet (Drive, Files, email…). */
export async function shareFile(name, text, title) {
  const { uri } = await call('Filesystem', 'writeFile', { path: name, data: text, directory: 'CACHE', encoding: 'utf8', recursive: true });
  await call('Share', 'share', { title, dialogTitle: title, files: [uri] });
}

/** Android's back button: go back a screen, or close the app from a top-level screen. */
export function handleBackButton() {
  if (!hasPlugin('App')) return;
  on('App', 'backButton', ({ canGoBack }) => {
    const hash = location.hash || '#/today';
    if (hash === '#/today' || hash === '#/') call('App', 'exitApp').catch(() => {});
    else if (/^#\/(learn|review|watch|practice|me|languages)$/.test(hash) || !canGoBack) location.hash = '#/today';
    else history.back();
  });
}

// ---- the Android app's own updates (it isn't in an app store, so it checks GitHub) ----
export const APK_URL = 'https://github.com/kavishangoolcharan/petit-a-petit/releases/latest/download/petit-a-petit.apk';
const LATEST_API = 'https://api.github.com/repos/kavishangoolcharan/petit-a-petit/releases/latest';

/** Resolves with the newest app build number published, or 0 when it can't tell. */
export async function latestAppBuild() {
  try {
    const res = await fetch(LATEST_API, { headers: { Accept: 'application/vnd.github+json' } });
    if (!res.ok) return 0;
    const { tag_name: tag = '' } = await res.json();
    return Number((tag.match(/(\d+)$/) || [])[1] || 0);
  } catch { return 0; }
}

// Copies the web app (the repository root) into www/ for the native builds.
// The service worker is left out: inside the app every file is already on the phone.
import { cpSync, rmSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..', '..');
const www = join(here, '..', 'www');

rmSync(www, { recursive: true, force: true });
mkdirSync(www, { recursive: true });
for (const f of ['index.html', 'manifest.webmanifest', 'css', 'js', 'icons']) {
  cpSync(join(root, f), join(www, f), { recursive: true });
}
const build = Number(process.env.APP_BUILD || 0);
writeFileSync(join(www, 'js', 'build.js'), `// Written by native/scripts/copy-web.mjs\nexport const BUILD = ${build};\n`);
console.log(`Copied the web app into www/ (build ${build}).`);

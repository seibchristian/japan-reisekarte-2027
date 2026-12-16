import { cp, mkdir, rm } from 'node:fs/promises';
import { resolve } from 'node:path';

const root = resolve(new URL('..', import.meta.url).pathname);
const webDir = resolve(root, 'www');

await rm(webDir, { recursive: true, force: true });
await mkdir(webDir, { recursive: true });

for (const file of [
  'index.html',
  'manifest.webmanifest',
  'sw.js',
  'qatar-buchungsbestaetigung.png',
  'qatar-flugdaten.jpg'
]) {
  await cp(resolve(root, file), resolve(webDir, file));
}

console.log(`Web-Assets nach ${webDir} synchronisiert.`);

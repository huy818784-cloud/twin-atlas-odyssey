// Twin Atlas Odyssey — make.fun entry program (Node 22+, type stripping, no build step).
// Emits dossier.json for this entry directory using the vendored kit, unchanged.
import { writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const dossier = buildDossier(here, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
});
writeFileSync(here + '/dossier.json', dossier);
console.log('dossier.json written:', dossier.length, 'bytes');

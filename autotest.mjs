// Counts the real content of game/index.html by running its data script in a VM (no DOM).
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const html = readFileSync(new URL('./game/index.html', import.meta.url), 'utf8');
const m = html.match(/<script id="game">([\s\S]*?)<\/script>/);
if (!m) { console.error('game script not found'); process.exit(1); }
const ctx = vm.createContext({});
vm.runInContext(m[1], ctx);
const r = ctx.TWIN_ATLAS.autotest();
// every difference must be a real, distinct target inside its scene
let distinct = true;
for (const sc of ctx.TWIN_ATLAS.SCENES) {
  const keys = new Set(sc.diffs.map(d => d.objId + ':' + d.trick));
  if (keys.size !== 15) distinct = false;
}
console.log(JSON.stringify({ ...r, distinctTargetsPerWorld: distinct }, null, 2));
const pass = r.worlds === 48 && r.differences === 720 && r.diffsPerWorld === 15 &&
  r.trickTypes === 12 && r.tricksUsed === 12 && r.stars === 144 &&
  r.achievements === 16 && r.modes === 5 && r.badCoords === 0 && distinct;
console.log(pass ? 'AUTOTEST PASS' : 'AUTOTEST FAIL');
process.exit(pass ? 0 : 1);

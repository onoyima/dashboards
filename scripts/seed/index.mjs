import latest from './group-latest.mjs';
const groups = [latest];
for (const name of ['group-glassy.mjs', 'group-mid.mjs', 'group-classic.mjs']) {
  try { groups.push((await import('./' + name)).default); } catch (e) { if (e.code !== 'ERR_MODULE_NOT_FOUND') throw e; }
}
import { applyParity } from './source-parity.mjs';
// versions rebuilt from their full previews replace the first-generation ones
const rebuilt = {};
for (const f of (await import('node:fs')).readdirSync(new URL('./rebuilt/', import.meta.url))) if (f.endsWith('.mjs')) { const v = (await import('./rebuilt/' + f)).default; rebuilt[v.meta.id] = v; }
export default applyParity(groups.flat().map((v) => rebuilt[v.meta.id] || v));

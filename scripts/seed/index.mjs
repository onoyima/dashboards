import latest from './group-latest.mjs';
const groups = [latest];
for (const name of ['group-glassy.mjs', 'group-mid.mjs', 'group-classic.mjs']) {
  try { groups.push((await import('./' + name)).default); } catch (e) { if (e.code !== 'ERR_MODULE_NOT_FOUND') throw e; }
}
import { applyParity } from './source-parity.mjs';
export default applyParity(groups.flat());

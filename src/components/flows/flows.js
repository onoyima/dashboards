/* Component: flows. Registered as widget type "flows".
   Automation rules as WHEN / THEN cards with run count, last run, a Run button and an on/off switch.
   Fields: items: [{ name, when, then, runs, last, on, icon }], cols */
(function (DK) {
  'use strict';
  const { I, esc } = DK.util;
  DK.widgets.flows = (w, ctx) => {
    const id = ctx.reg((el) => el.addEventListener('click', (e) => { const r = e.target.closest('[data-run]'); if (r) { const c = r.closest('.dk-flow'); const n = c.querySelector('.dk-flow-n'); n.textContent = (+n.textContent + 1); ctx.toast('Ran “' + r.dataset.run + '”'); } }) || el.addEventListener('change', (e) => { const s = e.target.closest('input'); if (s) { s.closest('.dk-flow').classList.toggle('off', !s.checked); ctx.toast(s.dataset.n + (s.checked ? ' resumed' : ' paused')); } }));
    return { html: '<div class="dk-flows" data-draw="' + id + '" style="--cols:' + (w.cols || 2) + '">' + (w.items || []).map((f) =>
      '<article class="dk-flow' + (f.on === false ? ' off' : '') + '"><header><span class="dk-flow-i">' + I(f.icon || 'bolt', 18) + '</span><b>' + esc(f.name) + '</b><input type="checkbox" class="dk-switch" data-n="' + esc(f.name) + '"' + (f.on === false ? '' : ' checked') + ' aria-label="' + esc(f.name) + '"></header>' +
      '<div class="dk-flow-r"><small>WHEN</small><span>' + esc(f.when) + '</span></div><div class="dk-flow-r"><small>THEN</small><span>' + esc(f.then) + '</span></div>' +
      '<footer><span><b class="dk-flow-n">' + (f.runs || 0) + '</b> runs · last ' + esc(f.last || 'never') + '</span><button class="dk-btn dk-btn-sec sm" data-run="' + esc(f.name) + '">' + I('play', 14) + ' Run</button></footer></article>').join('') + '</div>' };
  };
})(window.DashboardKit);

/* Component: daystrip. Registered as widget type "daystrip".
   Big day number with the weekday, a 7-day strip (click to select) and that day's schedule with a "Next" marker. */
(function (DK) {
  'use strict';
  const { esc, sColor } = DK.util;
  const W = DK.widgets;

  W.daystrip = (w, ctx) => {
    const id = ctx.reg((el) => el.querySelector('.dk-ds-days').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; el.querySelectorAll('.dk-ds-days button').forEach((x) => x.classList.toggle('on', x === b)); }));
    const d = new Date((w.today || '2026-12-06') + 'T12:00:00'), loc = DK.util.locale();
    const days = Array.from({ length: 7 }, (_, i) => { const x = new Date(d); x.setDate(d.getDate() - 6 + i); return x; });
    return { html: '<div class="dk-ds" data-draw="' + id + '"><div class="dk-ds-h"><b>' + String(d.getDate()).padStart(2, '0') + '</b><div><strong>' + d.toLocaleDateString(loc, { weekday: 'long' }) + '</strong><small>' + d.toLocaleDateString(loc, { month: 'long', year: 'numeric' }) + (w.note ? ' · ' + esc(w.note) : '') + '</small></div></div>' +
      '<div class="dk-ds-days">' + days.map((x, i) => '<button type="button" class="' + (i === 6 ? 'on' : '') + '"><small>' + x.toLocaleDateString(loc, { weekday: 'narrow' }) + '</small>' + x.getDate() + '</button>').join('') + '</div>' +
      '<div class="dk-ds-items">' + (w.items || []).map((it, i) => '<div class="dk-ds-i"><time>' + esc(it.time) + '</time><i style="background:' + (it.color || sColor(i, 8)) + '"></i><div><b>' + esc(it.title) + '</b><small>' + esc(it.place || '') + '</small></div>' + (it.next ? '<em>Next</em>' : '') + '</div>').join('') + '</div></div>' };
  };
})(window.DashboardKit);

/* Component: weekgrid. Registered as widget type "weekgrid".
   A week planner: day columns × hour rows with coloured event blocks, Previous / This week / Next week, click a block for
   details, click an empty hour to book. Fields: days ['Mon 7', ...], start (hour, 9), end (17),
   events: [[dayIndex, startHour, lengthHours, title, kind]], kinds { Kind: colour } */
(function (DK) {
  'use strict';
  const { I, esc } = DK.util;
  DK.widgets.weekgrid = (w, ctx) => {
    const days = w.days || ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], a = w.start || 9, b = w.end || 17, kinds = w.kinds || {};
    const hrs = []; for (let h = a; h < b; h++) hrs.push(h);
    const lab = (h) => (h % 12 || 12) + (h < 12 ? ' AM' : ' PM');
    const id = ctx.reg((el) => {
      let wk = 0;
      el.addEventListener('click', (e) => {
        const n = e.target.closest('[data-wk]'); if (n) { wk = n.dataset.wk === '0' ? 0 : wk + (+n.dataset.wk); el.querySelector('.dk-wg-l').textContent = wk === 0 ? 'This week' : (wk > 0 ? wk + ' week' + (wk > 1 ? 's' : '') + ' ahead' : -wk + ' week' + (wk < -1 ? 's' : '') + ' ago'); el.querySelector('.dk-wg-g').classList.toggle('dim', wk !== 0); return; }
        const ev = e.target.closest('.dk-wg-e'); if (ev) { const x = (w.events || [])[+ev.dataset.i]; DK.sheet({ title: x[3], body: '<p>' + esc(days[x[0]]) + ' · ' + lab(x[1]) + ' – ' + lab(x[1] + x[2]) + '</p><p>' + esc(x[4] || '') + '</p>', footer: '<button class="dk-btn" data-close>Done</button>' }); return; }
        const c = e.target.closest('.dk-wg-c'); if (c) ctx.toast('Booked a slot · ' + days[+c.dataset.d] + ' ' + lab(+c.dataset.h));
      });
    });
    const rows = hrs.length;
    let g = '<div class="dk-wg-g" style="--days:' + days.length + ';--rows:' + rows + '"><span></span>' + days.map((d) => '<b>' + esc(d) + '</b>').join('');
    hrs.forEach((h, r) => { g += '<small style="grid-row:' + (r + 2) + '">' + lab(h) + '</small>' + days.map((_, d) => '<i class="dk-wg-c" data-d="' + d + '" data-h="' + h + '" style="grid-row:' + (r + 2) + ';grid-column:' + (d + 2) + '"></i>').join(''); });
    (w.events || []).forEach((e, i) => { const col = kinds[e[4]] || 'var(--accent)'; g += '<button class="dk-wg-e" data-i="' + i + '" style="grid-column:' + (e[0] + 2) + ';grid-row:' + (e[1] - a + 2) + ' / span ' + Math.max(1, Math.round(e[2])) + ';--c:' + col + '"><b>' + esc(e[3]) + '</b><span>' + lab(e[1]) + (e[4] ? ' · ' + esc(e[4]) : '') + '</span></button>'; });
    g += '</div>';
    return { html: '<div class="dk-wg" data-draw="' + id + '"><div class="dk-wg-n"><button class="dk-ghost" data-wk="-1" aria-label="Previous week">' + I('chevronLeft', 16) + '</button><button class="dk-btn dk-btn-sec sm dk-wg-l" data-wk="0">This week</button><button class="dk-ghost" data-wk="1" aria-label="Next week">' + I('chevronRight', 16) + '</button>' +
      Object.keys(kinds).map((k) => '<span class="dk-wg-k" style="--c:' + kinds[k] + '">' + esc(k) + '</span>').join('') + '</div>' + g + '</div>' };
  };
})(window.DashboardKit);

/* Component: slots. Registered as widget type "slots".
   Week × hour grid of round slots: dashed empty circles, soft booked circles, solid "today" circles with a dot.
   Day strip with a selected day pill and arrows. Click a free slot to book it (sheet form).
   Fields: days: [label], selected (index), hours: [label], booked: [[dayIdx, hourIdx, 'soft'|'solid', title]] */
(function (DK) {
  'use strict';
  const { I, esc } = DK.util;
  DK.widgets.slots = (w, ctx) => {
    const days = w.days || [], hours = w.hours || [], map = {};
    (w.booked || []).forEach(([d, h, k, t]) => { map[d + ':' + h] = { k: k || 'soft', t: t || 'Booked' }; });
    const id = ctx.reg((el) => {
      el.addEventListener('click', (e) => {
        const day = e.target.closest('.dk-sl-day'); if (day) { el.querySelectorAll('.dk-sl-day').forEach((x) => x.classList.toggle('on', x === day)); return; }
        const s = e.target.closest('.dk-sl'); if (!s) return;
        if (s.dataset.t) { ctx.toast(s.dataset.t); return; }
        if (!DK.sheet) return;
        DK.sheet({ title: 'Book this slot', subtitle: days[+s.dataset.d] + ' · ' + hours[+s.dataset.h], body: DK.util.fields([{ name: 'title', label: 'Meeting', value: 'Client call', required: true }, { name: 'with', label: 'With' }]), footer: '<button type="button" class="dk-btn dk-btn-ghost" data-close>Cancel</button><button class="dk-btn">Book</button>', onSubmit: (v) => { s.classList.add('soft'); s.dataset.t = v.title; ctx.toast('Booked “' + v.title + '”'); } });
      });
    });
    return { html: '<div class="dk-slots" data-draw="' + id + '" style="--n:' + days.length + '"><div class="dk-sl-strip"><button type="button" class="dk-sl-nav" aria-label="Previous">' + I('up', 14) + '</button>' + days.map((d, i) => '<button type="button" class="dk-sl-day' + (i === (w.selected || 0) ? ' on' : '') + '">' + esc(d) + '</button>').join('') + '<button type="button" class="dk-sl-nav nx" aria-label="Next">' + I('up', 14) + '</button></div>' +
      '<div class="dk-sl-grid">' + hours.map((h, hi) => '<span class="dk-sl-h">' + esc(h) + '</span>' + days.map((_, di) => { const b = map[di + ':' + hi]; return '<button type="button" class="dk-sl' + (b ? ' ' + b.k : '') + '"' + (b ? ' data-t="' + esc(b.t) + '" title="' + esc(b.t) + '"' : ' aria-label="Free slot"') + ' data-d="' + di + '" data-h="' + hi + '"></button>'; }).join('')).join('') + '</div></div>' };
  };
})(window.DashboardKit);

/* Component: kpigrid. Registered as widget type "kpigrid".
   A grid of KPI tiles inside one card; one tile can be highlighted with the accent gradient. */
(function (DK) {
  'use strict';
  const { I, esc, count, delta } = DK.util;
  const W = DK.widgets;

  W.kpigrid = (w) => ({ bare: !w.title, html: '<div class="dk-kgrid" style="--cols:' + (w.cols || 2) + '">' + w.items.map((it, i) =>
    '<button type="button" class="dk-ktile' + (it.highlight ? ' hi' : '') + '" data-toast="' + esc(it.label) + '"><div class="dk-ktile-h"><span>' + esc(it.label) + '</span>' + (it.icon ? '<span class="dk-ichip sm t' + (it.tone != null ? it.tone : i) + '">' + I(it.icon, 15) + '</span>' : '') + '</div>' +
    '<div class="dk-ktile-v">' + count(it.value, it.format) + (it.unit ? '<small>' + esc(it.unit) + '</small>' : '') + '</div><div class="dk-ktile-f">' + delta(it.delta, it.invert, it.deltaLabel || (it.delta != null ? 'This month' : '')) + '</div></button>').join('') + '</div>' });
})(window.DashboardKit);

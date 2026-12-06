/* Component: progress. Registered as widget type "progress". */
(function (DK) {
  'use strict';
  const { I, esc, fmt, sColor } = DK.util;
  const W = DK.widgets;

  W.progress = (w) => ({ html: '<div class="dk-progress">' + w.items.map((it, i) => {
    const p = Math.min(100, (it.value / (it.max || 100)) * 100);
    return '<div class="dk-prog">' + '<div class="dk-prog-h">' + (it.icon ? '<span class="dk-ichip sm">' + I(it.icon, 15) + '</span>' : '') + '<span>' + esc(it.label) + '</span><b>' + (it.max ? fmt(it.value, it.format || w.format) + '<small> / ' + fmt(it.max, it.format || w.format) + '</small>' : Math.round(p) + '%') + '</b></div><div class="dk-bar-t"><i style="width:' + p + '%;background:' + (w.multicolor ? sColor(i, 8) : 'var(--accent)') + '"></i></div>' + (it.meta ? '<small class="dk-prog-m">' + esc(it.meta) + '</small>' : '') + '</div>';
  }).join('') + '</div>' });
})(window.DashboardKit);

/* Component: progress. Registered as widget type "progress". */
(function (DK) {
  'use strict';
  const { I, esc, fmt, sColor } = DK.util;
  const W = DK.widgets;

  W.progress = (w) => ({ html: '<div class="dk-progress">' + w.items.map((it, i) => {
    const p = Math.min(100, (it.value / (it.max || 100)) * 100);
    return '<div class="dk-prog">' + '<div class="dk-prog-h">' + (it.icon ? '<span class="dk-ichip sm">' + I(it.icon, 15) + '</span>' : '') + (w.dots ? '<i class="dk-dot" style="background:' + (it.color || sColor(i, 8)) + '"></i>' : '') + '<span>' + esc(it.label) + (it.count != null ? ' <em class="dk-cnt">' + esc(it.count) + '</em>' : '') + '</span><b>' + (it.max && !w.valueOnly ? fmt(it.value, it.format || w.format) + '<small> / ' + fmt(it.max, it.format || w.format) + '</small>' : w.valueOnly ? fmt(it.value, it.format || w.format) : Math.round(p) + '%') + '</b></div><div class="dk-bar-t' + (w.hatch ? ' hatch' : '') + '"><i style="width:' + p + '%;background:' + (it.color || (w.multicolor ? sColor(i, 8) : 'var(--accent)')) + '"></i></div>' + (it.meta ? '<small class="dk-prog-m">' + esc(it.meta) + '</small>' : '') + '</div>';
  }).join('') + '</div>' });
})(window.DashboardKit);

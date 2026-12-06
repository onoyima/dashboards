/* Component: segbar. Registered as widget type "segbar".
   One limit bar split into coloured segments by category, with the used amount, the limit and a legend. */
(function (DK) {
  'use strict';
  const { esc, fmt, sColor } = DK.util;
  const W = DK.widgets;

  W.segbar = (w) => {
    const total = w.items.reduce((a, it) => a + it.value, 0), max = w.max || total;
    return { html: (w.caption ? '<p class="dk-seg-cap">' + esc(w.caption) + '</p>' : '') + '<div class="dk-segbar" role="img" aria-label="' + esc(fmt(total, w.format) + ' of ' + fmt(max, w.format)) + '">' + w.items.map((it, i) => '<i title="' + esc(it.label + ': ' + fmt(it.value, w.format)) + '" style="width:' + (it.value / max * 100) + '%;background:' + (it.color || sColor(i, 8)) + '"></i>').join('') + '<em></em></div>' +
      '<div class="dk-segbar-v"><span><b>' + fmt(total, w.format) + '</b> ' + esc(w.usedLabel || 'spent out of') + '</span><b>' + fmt(max, w.format) + '</b></div>' +
      '<div class="dk-legend sm">' + w.items.map((it, i) => '<span><i style="background:' + (it.color || sColor(i, 8)) + '"></i>' + esc(it.label) + '</span>').join('') + '</div>' };
  };
})(window.DashboardKit);

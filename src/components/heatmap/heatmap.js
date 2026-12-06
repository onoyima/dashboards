/* Component: heatmap. Registered as widget type "heatmap". */
(function (DK) {
  'use strict';
  const { esc } = DK.util;
  const W = DK.widgets;

  W.heatmap = (w) => {
    const mx = Math.max(1, ...w.values.flat());
    return { html: '<div class="dk-heat" style="grid-template-columns:auto repeat(' + w.cols.length + ',1fr)"><span></span>' + w.cols.map((c) => '<span class="hc">' + esc(c) + '</span>').join('') +
      w.rows.map((r, i) => '<span class="hr">' + esc(r) + '</span>' + w.values[i].map((v, j) => '<i style="--a:' + Math.round((v / mx) * 100) + '%" title="' + esc(r + ' · ' + w.cols[j] + ': ' + v) + '"></i>').join('')).join('') + '</div>' +
      (w.legend ? '<div class="dk-heat-l"><span>' + esc(w.legend[0]) + '</span><i></i><span>' + esc(w.legend[1]) + '</span></div>' : '') };
  };
})(window.DashboardKit);

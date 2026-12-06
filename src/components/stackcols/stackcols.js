/* Component: stackcols. Registered as widget type "stackcols".
   Rounded stacked columns, one colour per column; each series is drawn solid, hatched or muted (e.g. won / open / lost). */
(function (DK) {
  'use strict';
  const { esc, fmt, sColor, showTip, hideTip } = DK.util;
  const W = DK.widgets;

  W.stackcols = (w, ctx) => {
    const id = ctx.reg((el) => {
      el.querySelectorAll('.dk-scol-s').forEach((s) => {
        s.addEventListener('mousemove', (e) => showTip('<b>' + esc(s.dataset.l) + '</b><div>' + esc(s.dataset.n) + '<span>' + esc(s.dataset.v) + '</span></div>', e.clientX, e.clientY));
        s.addEventListener('mouseleave', hideTip);
      });
    });
    const totals = w.labels.map((_, i) => w.series.reduce((a, s) => a + (s.data[i] || 0), 0)), max = Math.max(...totals);
    return { html: '<div class="dk-legend sm dk-scol-lg">' + w.series.map((s) => '<span><i class="st-' + esc(s.style || 'solid') + '"></i>' + esc(s.name) + '</span>').join('') + '</div>' +
      '<div class="dk-scols" data-draw="' + id + '" style="height:' + (w.height || 220) + 'px">' + w.labels.map((l, i) => '<div class="dk-scol" style="--c:' + (w.colors && w.colors[i] || sColor(i, 8)) + '"><div class="dk-scol-b" style="height:' + (totals[i] / max * 100) + '%">' +
        w.series.slice().reverse().map((s) => '<i class="dk-scol-s st-' + esc(s.style || 'solid') + '" style="flex:' + (s.data[i] || 0) + '" data-l="' + esc(l) + '" data-n="' + esc(s.name) + '" data-v="' + esc(fmt(s.data[i] || 0, w.format)) + '"></i>').join('') + '</div><b>' + esc(l) + '</b>' + (w.captions ? '<small>' + esc(w.captions[i]) + '</small>' : '') + '</div>').join('') + '</div>' };
  };
})(window.DashboardKit);

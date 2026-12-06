/* Component: funnel. Registered as widget type "funnel". */
(function (DK) {
  'use strict';
  const { esc, fmt } = DK.util;
  const W = DK.widgets;

  W.funnel = (w) => {
    const mx = Math.max(...w.stages.map((s) => s.value));
    return { html: '<div class="dk-funnel">' + w.stages.map((s, i) => '<div class="dk-fun-row"><span class="dk-fun-l">' + esc(s.label) + '</span><div class="dk-fun-bar"><i style="width:' + (s.value / mx) * 100 + '%;opacity:' + (1 - i * 0.13) + '"></i></div><b>' + fmt(s.value, w.format) + '</b><em>' + (i ? Math.round((s.value / w.stages[i - 1].value) * 100) + '%' : '') + '</em></div>').join('') + '</div>' };
  };
})(window.DashboardKit);

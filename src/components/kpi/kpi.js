/* Component: kpi. Registered as widget type "kpi". */
(function (DK) {
  'use strict';
  const { I, esc, delta, count, sparkline } = DK.util;
  const W = DK.widgets;

  W.kpi = (w, ctx) => {
    const sp = w.trend ? '<div class="dk-spark" data-spark="' + ctx.reg((el) => sparkline(el, w.trend, { bars: w.trendStyle === 'bars' })) + '"></div>' : '';
    return { bare: true, html:
      '<div class="dk-kpi-top">' + (w.icon ? '<span class="dk-ichip">' + I(w.icon) + '</span>' : '') + '<span class="dk-kpi-l">' + esc(w.label) + '</span>' + (w.menu !== false ? '<button class="dk-ghost dk-kpi-m" aria-label="More">' + I('more', 16) + '</button>' : '') + '</div>' +
      '<div class="dk-kpi-v">' + count(w.value, w.format) + (w.unit ? '<small>' + esc(w.unit) + '</small>' : '') + '</div>' +
      '<div class="dk-kpi-f"><div>' + delta(w.delta, w.invert, w.deltaLabel || w.sub) + '</div>' + sp + '</div>' };
  };
})(window.DashboardKit);

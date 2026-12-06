/* Component: bar. Registered as widget type "bar". */
(function (DK) {
  'use strict';
  const { esc, fmt, showTip, hideTip, niceMax, sColor, legend, axes, xLabels } = DK.util;
  const W = DK.widgets;

  function drawBar(el, w) {
    const series = w.series || [], labels = w.labels || [];
    const W = Math.max(240, el.clientWidth), H = w.height || 220;
    const pad = { l: 46, r: 8, t: 12, b: 26 };
    const n = labels.length, m = series.length, stacked = !!w.stacked;
    const totals = labels.map((_, i) => series.reduce((a, s) => a + (s.data[i] || 0), 0));
    const max = niceMax(Math.max(1, ...(stacked ? totals : series.flatMap((s) => s.data))));
    const band = (W - pad.l - pad.r) / n;
    const bw = stacked ? Math.min(34, band * 0.55) : Math.min(26, (band * 0.7) / m);
    const x = (i) => pad.l + band * i + band / 2;
    const yS = (v) => (v / max) * (H - pad.t - pad.b);
    let svg = '<svg class="dk-svg" width="' + W + '" height="' + H + '" role="img" aria-label="' + esc(w.title || 'Bar chart') + '">' + axes(W, H, pad, max, 4, w.format) + xLabels(labels, x, H, pad, W);
    const rr = (bx, by, bw2, bh, round) => {
      const r = Math.min(round ? 4 : 0, bw2 / 2, bh);
      return 'M' + bx + ',' + (by + bh) + ' V' + (by + r) + ' Q' + bx + ',' + by + ' ' + (bx + r) + ',' + by + ' H' + (bx + bw2 - r) + ' Q' + (bx + bw2) + ',' + by + ' ' + (bx + bw2) + ',' + (by + r) + ' V' + (by + bh) + ' Z';
    };
    labels.forEach((_, i) => {
      let base = H - pad.b;
      series.forEach((s, k) => {
        const v = s.data[i] || 0, h = Math.max(0, yS(v) - (stacked && k > 0 ? 2 : 0));
        const bx = stacked ? x(i) - bw / 2 : x(i) - (bw * m + 3 * (m - 1)) / 2 + k * (bw + 3);
        const by = stacked ? base - h : H - pad.b - h;
        const top = !stacked || k === m - 1;
        let fill = sColor(k, m), op = '';
        if (m === 1 && w.highlight != null) op = i === w.highlight ? '' : ' fill-opacity=".32"';
        svg += '<path class="dk-bar" data-i="' + i + '" data-k="' + k + '" d="' + rr(bx, by, bw, h, top) + '" fill="' + fill + '"' + op + '/>';
        if (stacked) base = by - 2;
      });
    });
    el.innerHTML = svg + '</svg>' + legend(series);
    el.querySelectorAll('.dk-bar').forEach((b) => {
      b.addEventListener('mousemove', (e) => {
        const i = +b.dataset.i, k = +b.dataset.k;
        showTip('<b>' + esc(labels[i]) + '</b><div><i style="background:' + sColor(k, m) + '"></i>' + esc(series[k].name || w.title) + '<span>' + fmt(series[k].data[i], w.format) + '</span></div>' + (stacked && m > 1 ? '<div class="dk-tip-total">Total<span>' + fmt(totals[i], w.format) + '</span></div>' : ''), e.clientX, e.clientY);
      });
      b.addEventListener('mouseleave', hideTip);
    });
  }


  W.bar = (w, ctx) => ({ html: '<div class="dk-chart" data-draw="' + ctx.reg((el) => drawBar(el, w)) + '" style="min-height:' + (w.height || 220) + 'px"></div>' });
})(window.DashboardKit);

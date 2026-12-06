/* Chart helpers shared by line, bar, donut, gauge and kpi sparklines. */
(function (DK) {
  'use strict';
  const { esc, fmt, nid } = DK.util;

  function niceMax(v) {
    if (v <= 0) return 1;
    const p = Math.pow(10, Math.floor(Math.log10(v))), n = v / p;
    return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10) * p;
  }
  const sColor = (i, n) => (n === 1 ? 'var(--accent)' : 'var(--s' + ((i % 8) + 1) + ')');
  function smoothPath(pts) {
    if (pts.length < 2) return '';
    let d = 'M' + pts[0][0] + ',' + pts[0][1];
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
      const c1x = p1[0] + (p2[0] - p0[0]) / 6, c1y = p1[1] + (p2[1] - p0[1]) / 6;
      const c2x = p2[0] - (p3[0] - p1[0]) / 6, c2y = p2[1] - (p3[1] - p1[1]) / 6;
      d += ' C' + c1x + ',' + c1y + ' ' + c2x + ',' + c2y + ' ' + p2[0] + ',' + p2[1];
    }
    return d;
  }
  const linePath = (pts) => pts.map((p, i) => (i ? 'L' : 'M') + p[0] + ',' + p[1]).join(' ');
  function legend(series) {
    if (series.length < 2) return '';
    return '<div class="dk-legend">' + series.map((s, i) => '<span><i style="background:' + (s.color || sColor(i, series.length)) + '"' + (s.hatch ? ' class="hatch"' : '') + '></i>' + esc(s.name) + '</span>').join('') + '</div>';
  }
  function axes(W, H, pad, max, ticks, f) {
    let g = '';
    for (let t = 0; t <= ticks; t++) {
      const v = (max / ticks) * t, y = H - pad.b - ((H - pad.t - pad.b) * t) / ticks;
      g += '<line class="dk-grid" x1="' + pad.l + '" x2="' + (W - pad.r) + '" y1="' + y + '" y2="' + y + '"/>';
      g += '<text class="dk-axis" x="' + (pad.l - 8) + '" y="' + (y + 4) + '" text-anchor="end">' + fmt(v, f === 'currency' || f === 'compactCurrency' ? 'compactCurrency' : f === 'percent' ? 'percent' : 'compact') + '</text>';
    }
    return g;
  }
  function xLabels(labels, x, H, pad, W) {
    const step = Math.max(1, Math.ceil((labels.length * 44) / (W - pad.l - pad.r)));
    return labels.map((l, i) => (i % step ? '' : '<text class="dk-axis" x="' + x(i) + '" y="' + (H - 6) + '" text-anchor="middle">' + esc(l) + '</text>')).join('');
  }


  function sparkline(el, data, opts) {
    const W = el.clientWidth || 120, H = el.clientHeight || 36;
    if (!data || data.length < 2) return;
    const mx = Math.max(...data), mn = Math.min(...data), rg = mx - mn || 1;
    const pts = data.map((v, i) => [(i / (data.length - 1)) * (W - 4) + 2, H - 3 - ((v - mn) / rg) * (H - 6)]);
    const gid = nid('sp');
    if (opts && opts.bars) {
      const bw = W / data.length - 3;
      el.innerHTML = '<svg width="' + W + '" height="' + H + '">' + data.map((v, i) => { const h = Math.max(3, ((v - 0) / mx) * (H - 2)); return '<rect x="' + (i * (bw + 3)) + '" y="' + (H - h) + '" width="' + bw + '" height="' + h + '" rx="2" fill="var(--spark, var(--accent))" fill-opacity="' + (i === data.length - 1 ? 1 : 0.4) + '"/>'; }).join('') + '</svg>';
      return;
    }
    el.innerHTML = '<svg width="' + W + '" height="' + H + '"><defs><linearGradient id="' + gid + '" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="var(--spark, var(--accent))" stop-opacity=".3"/><stop offset="1" stop-color="var(--spark, var(--accent))" stop-opacity="0"/></linearGradient></defs><path d="' + smoothPath(pts) + ' L' + (W - 2) + ',' + H + ' L2,' + H + 'Z" fill="url(#' + gid + ')"/><path d="' + smoothPath(pts) + '" fill="none" stroke="var(--spark, var(--accent))" stroke-width="2" stroke-linecap="round"/></svg>';
  }


  Object.assign(DK.util, { niceMax, sColor, smoothPath, linePath, legend, axes, xLabels, sparkline });
})(window.DashboardKit);

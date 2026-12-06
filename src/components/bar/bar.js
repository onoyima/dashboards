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
    // hatched fills (series.hatch or the w.now bar) and an optional dashed target line
    const pid = 'h' + Math.random().toString(36).slice(2, 7);
    svg += '<defs>' + series.map((sr, k) => '<pattern id="' + pid + k + '" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="7" height="7" fill="' + sColor(k, m) + '" fill-opacity=".35"/><rect width="3" height="7" fill="' + sColor(k, m) + '"/></pattern>').join('') + '</defs>';
    const tgt = w.target != null ? (typeof w.target === 'object' ? w.target : { value: w.target }) : null;
    const rr = (bx, by, bw2, bh, round) => {
      const r = Math.min(round ? (w.radius || 4) : 0, bw2 / 2, bh);
      return 'M' + bx + ',' + (by + bh) + ' V' + (by + r) + ' Q' + bx + ',' + by + ' ' + (bx + r) + ',' + by + ' H' + (bx + bw2 - r) + ' Q' + (bx + bw2) + ',' + by + ' ' + (bx + bw2) + ',' + (by + r) + ' V' + (by + bh) + ' Z';
    };
    labels.forEach((_, i) => {
      let base = H - pad.b;
      series.forEach((s, k) => {
        const v = s.data[i] || 0, h = Math.max(0, yS(v) - (stacked && k > 0 ? 2 : 0));
        const bx = stacked ? x(i) - bw / 2 : x(i) - (bw * m + 3 * (m - 1)) / 2 + k * (bw + 3);
        const by = stacked ? base - h : H - pad.b - h;
        const top = !stacked || k === m - 1;
        let fill = (s.hatch || (w.now === i)) ? 'url(#' + pid + k + ')' : (s.color || sColor(k, m)), op = '';
        if (m === 1 && w.highlight != null) { if (w.mute) fill = i === w.highlight ? 'url(#' + pid + k + ')' : w.mute; else op = i === w.highlight ? '' : ' fill-opacity=".32"'; }
        if (w.below != null && m === 1 && v < w.below && w.now !== i) op = ' fill-opacity=".45"';
        svg += '<path class="dk-bar" data-i="' + i + '" data-k="' + k + '" d="' + rr(bx, by, bw, h, top) + '" fill="' + fill + '"' + op + '/>';
        if (stacked) base = by - 2;
      });
    });
    if (tgt) { const ty = H - pad.b - yS(tgt.value); svg += '<line x1="' + pad.l + '" x2="' + (W - pad.r) + '" y1="' + ty + '" y2="' + ty + '" stroke="' + (tgt.color || '#ef4444') + '" stroke-dasharray="4 4" stroke-width="1.3"/>'; }
    if (w.now != null && labels[w.now] != null) { const nv = Math.max(...series.map((sr) => sr.data[w.now] || 0)); svg += '<g class="dk-now"><rect x="' + (x(w.now) - 17) + '" y="' + (H - pad.b - yS(nv) - 24) + '" width="34" height="17" rx="8.5" fill="var(--text)"/><text x="' + x(w.now) + '" y="' + (H - pad.b - yS(nv) - 12) + '" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--panel-solid)">' + esc(w.nowLabel || 'Now') + '</text></g>'; }
    const pin = w.pin && w.highlight != null ? '<div class="dk-bar-pin" style="left:' + (x(w.highlight) / W * 100) + '%;top:' + ((H - pad.b - yS(series[0].data[w.highlight] || 0)) / H * 100) + '%"><b><i></i>' + esc(w.pin.text || fmt(series[0].data[w.highlight], w.format)) + '</b>' + (w.pin.sub ? '<span>' + esc(w.pin.sub) + '</span>' : '') + '</div>' : '';
    el.innerHTML = svg + '</svg>' + pin + legend(series) + (tgt && tgt.label ? '<div class="dk-legend sm dk-tgt-l"><span><i class="dash"></i>' + esc(tgt.label) + '</span></div>' : '');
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

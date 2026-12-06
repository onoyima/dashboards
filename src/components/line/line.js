/* Component: line. Registered as widget type "line" (and "area"). */
(function (DK) {
  'use strict';
  const { esc, nid, fmt, showTip, hideTip, niceMax, sColor, smoothPath, linePath, legend, axes, xLabels } = DK.util;
  const W = DK.widgets;

  function drawLine(el, w) {
    const series = w.series || [], labels = w.labels || [];
    const W = Math.max(240, el.clientWidth), H = w.height || 220;
    const pad = { l: 46, r: 12, t: 12, b: 26 };
    const n = labels.length || (series[0] && series[0].data.length) || 0;
    const max = niceMax(Math.max(1, ...series.flatMap((s) => s.data)));
    const x = (i) => pad.l + (n < 2 ? 0 : (i * (W - pad.l - pad.r)) / (n - 1));
    const y = (v) => H - pad.b - (v / max) * (H - pad.t - pad.b);
    const gid = nid('g');
    let svg = '<svg class="dk-svg" width="' + W + '" height="' + H + '" role="img" aria-label="' + esc(w.title || 'Line chart') + '"><defs>';
    series.forEach((s, i) => { svg += '<linearGradient id="' + gid + i + '" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="' + sColor(i, series.length) + '" stop-opacity=".28"/><stop offset="1" stop-color="' + sColor(i, series.length) + '" stop-opacity="0"/></linearGradient>'; });
    svg += '</defs>' + axes(W, H, pad, max, 4, w.format) + xLabels(labels, x, H, pad, W);
    series.forEach((s, i) => {
      const pts = s.data.map((v, j) => [x(j), y(v)]);
      const d = w.smooth === false ? linePath(pts) : smoothPath(pts);
      const dashed = s.dashed ? ' stroke-dasharray="5 5"' : '';
      if (w.area !== false && !s.dashed) svg += '<path d="' + d + ' L' + x(n - 1) + ',' + (H - pad.b) + ' L' + x(0) + ',' + (H - pad.b) + ' Z" fill="url(#' + gid + i + ')"/>';
      svg += '<path class="dk-line" d="' + d + '" stroke="' + sColor(i, series.length) + '"' + dashed + '/>';
    });
    svg += '<g class="dk-hover" style="opacity:0"><line class="dk-cross" y1="' + pad.t + '" y2="' + (H - pad.b) + '"/>' +
      series.map((s, i) => '<circle r="4.5" class="dk-dot" stroke="' + sColor(i, series.length) + '"/>').join('') + '</g>';
    svg += '<rect class="dk-hit" x="' + pad.l + '" y="0" width="' + (W - pad.l - pad.r) + '" height="' + H + '" fill="transparent"/></svg>';
    el.innerHTML = svg + legend(series);
    const hit = el.querySelector('.dk-hit'), hov = el.querySelector('.dk-hover');
    hit.addEventListener('mousemove', (e) => {
      const r = hit.getBoundingClientRect();
      const i = Math.max(0, Math.min(n - 1, Math.round(((e.clientX - r.left) / r.width) * (n - 1))));
      hov.style.opacity = 1;
      const cx = x(i);
      hov.querySelector('line').setAttribute('x1', cx); hov.querySelector('line').setAttribute('x2', cx);
      hov.querySelectorAll('circle').forEach((c, k) => { c.setAttribute('cx', cx); c.setAttribute('cy', y(series[k].data[i])); });
      showTip('<b>' + esc(labels[i]) + '</b>' + series.map((s, k) => '<div><i style="background:' + sColor(k, series.length) + '"></i>' + esc(s.name || w.title) + '<span>' + fmt(s.data[i], w.format) + '</span></div>').join(''), e.clientX, e.clientY);
    });
    hit.addEventListener('mouseleave', () => { hov.style.opacity = 0; hideTip(); });
  }


  W.line = (w, ctx) => ({ html: '<div class="dk-chart" data-draw="' + ctx.reg((el) => drawLine(el, w)) + '" style="min-height:' + (w.height || 220) + 'px"></div>' });
  W.area = W.line;
})(window.DashboardKit);

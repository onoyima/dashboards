/* Component: gauge. Registered as widget type "gauge". */
(function (DK) {
  'use strict';
  const { esc, fmt } = DK.util;
  const W = DK.widgets;

  function drawGauge(el, w) {
    const W = Math.min(280, Math.max(180, el.clientWidth)), r = W / 2 - 16, cx = W / 2, cy = r + 12, H = r + 34;
    const pct = Math.max(0, Math.min(1, (w.value || 0) / (w.max || 100)));
    const arc = (a0, a1) => { const p = (a) => [cx + r * Math.cos(Math.PI + a * Math.PI), cy + r * Math.sin(Math.PI + a * Math.PI)]; const s = p(a0), e = p(a1); return 'M' + s[0] + ',' + s[1] + ' A' + r + ',' + r + ' 0 0 1 ' + e[0] + ',' + e[1]; };
    let svg = '<svg class="dk-svg" width="' + W + '" height="' + H + '" role="img" aria-label="' + esc(w.title || 'Gauge') + '">';
    svg += '<path d="' + arc(0, 1) + '" class="dk-track" stroke-width="14" fill="none" stroke-linecap="round"/>';
    const gid = 'dkg' + Math.random().toString(36).slice(2, 8), sw = w.stroke || 14;
    if (w.gradient) svg += '<defs><linearGradient id="' + gid + '" x1="0" x2="1" y1="0" y2="0">' + w.gradient.map((c, i) => '<stop offset="' + (i / (w.gradient.length - 1)) + '" stop-color="' + esc(c) + '"/>').join('') + '</linearGradient></defs>';
    svg += '<path d="' + arc(0, Math.max(0.001, pct)) + '" stroke="' + (w.gradient ? 'url(#' + gid + ')' : 'var(--accent)') + '" stroke-width="' + sw + '" fill="none" stroke-linecap="round"/>';
    if (w.ticks) for (let t = 0; t <= 10; t++) { const a = Math.PI + (t / 10) * Math.PI, r1 = r - 14, r2 = r - (t % 5 ? 19 : 24); svg += '<line class="dk-tick" x1="' + (cx + r1 * Math.cos(a)) + '" y1="' + (cy + r1 * Math.sin(a)) + '" x2="' + (cx + r2 * Math.cos(a)) + '" y2="' + (cy + r2 * Math.sin(a)) + '"/>'; }
    if (w.needle) { const a = Math.PI + pct * Math.PI; svg += '<line class="dk-needle" x1="' + cx + '" y1="' + cy + '" x2="' + (cx + (r - 26) * Math.cos(a)) + '" y2="' + (cy + (r - 26) * Math.sin(a)) + '"/><circle cx="' + cx + '" cy="' + cy + '" r="6" class="dk-needle-hub"/>'; }
    svg += '</svg>';
    el.innerHTML = '<div class="dk-gauge' + (w.needle ? ' needle' : '') + '">' + svg + '<div class="dk-gauge-v">' + (w.eyebrow ? '<small>' + esc(w.eyebrow) + '</small>' : '') + '<b>' + fmt(w.value, w.format) + '</b><span>' + esc(w.caption || ('of ' + fmt(w.max || 100, w.format))) + '</span></div></div>';
  }


  // keys: [{ label, icon, on }] square toggle keys under the dial (one active at a time)
  W.gauge = (w, ctx) => ({ html: (w.chip ? '<span class="dk-gauge-chip">' + esc(w.chip) + '</span>' : '') + '<div class="dk-chart dk-center" data-draw="' + ctx.reg((el) => drawGauge(el, w)) + '"></div>' + (w.items ? '<div class="dk-gauge-items">' + w.items.map((i) => '<div><span>' + esc(i.label) + '</span><b>' + fmt(i.value, i.format) + '</b></div>').join('') + '</div>' : '') + (w.keys ? '<div class="dk-gauge-keys" data-draw="' + ctx.reg((el) => el.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; el.querySelectorAll('button').forEach((x) => x.classList.toggle('on', x === b)); ctx.toast('Showing ' + b.textContent.trim()); })) + '">' + w.keys.map((k) => '<button class="' + (k.on ? 'on' : '') + '">' + DK.util.I(k.icon || 'grid', 18) + '<span>' + esc(k.label) + '</span></button>').join('') + '</div>' : '') });
})(window.DashboardKit);

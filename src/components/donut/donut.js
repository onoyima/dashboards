/* Component: donut. Registered as widget type "donut". */
(function (DK) {
  'use strict';
  const { esc, fmt, showTip, hideTip, sColor } = DK.util;
  const W = DK.widgets;

  function drawDonut(el, w) {
    const items = w.items || [], total = items.reduce((a, b) => a + b.value, 0) || 1;
    const S = w.size || 168, sw = w.thickness || 18, r = (S - sw) / 2, C = 2 * Math.PI * r;
    let off = 0;
    let svg = '<svg class="dk-svg dk-donut" width="' + S + '" height="' + S + '" viewBox="0 0 ' + S + ' ' + S + '" role="img" aria-label="' + esc(w.title || 'Donut') + '"><circle cx="' + S / 2 + '" cy="' + S / 2 + '" r="' + r + '" class="dk-track" stroke-width="' + sw + '" fill="none"/>';
    items.forEach((it, i) => {
      const len = (it.value / total) * C, gap = items.length > 1 ? 2.5 : 0;
      svg += '<circle class="dk-seg" data-i="' + i + '" cx="' + S / 2 + '" cy="' + S / 2 + '" r="' + r + '" fill="none" stroke="' + sColor(i, Math.max(2, items.length)) + '" stroke-width="' + sw + '" stroke-dasharray="' + Math.max(0, len - gap) + ' ' + (C - Math.max(0, len - gap)) + '" stroke-dashoffset="' + -off + '" transform="rotate(-90 ' + S / 2 + ' ' + S / 2 + ')"/>';
      off += len;
    });
    svg += '</svg>';
    const c = w.center || { label: 'Total', value: total };
    const center = '<div class="dk-donut-c"><b>' + fmt(c.value, w.format) + '</b><span>' + esc(c.label) + '</span></div>';
    const leg = '<ul class="dk-dlegend">' + items.map((it, i) => '<li><i style="background:' + sColor(i, Math.max(2, items.length)) + '"></i><span>' + esc(it.label) + '</span><b>' + fmt(it.value, w.format) + '</b><em>' + Math.round((it.value / total) * 100) + '%</em></li>').join('') + '</ul>';
    el.innerHTML = '<div class="dk-donut-wrap ' + (w.legend === 'bottom' ? 'col' : '') + '"><div class="dk-donut-fig" style="width:' + S + 'px;height:' + S + 'px">' + svg + center + '</div>' + leg + '</div>';
    el.querySelectorAll('.dk-seg').forEach((s) => {
      s.addEventListener('mousemove', (e) => { const it = items[+s.dataset.i]; showTip('<b>' + esc(it.label) + '</b><div>' + fmt(it.value, w.format) + '<span>' + Math.round((it.value / total) * 100) + '%</span></div>', e.clientX, e.clientY); });
      s.addEventListener('mouseleave', hideTip);
    });
  }


  W.donut = (w, ctx) => ({ html: '<div class="dk-chart" data-draw="' + ctx.reg((el) => drawDonut(el, w)) + '"></div>' });
})(window.DashboardKit);

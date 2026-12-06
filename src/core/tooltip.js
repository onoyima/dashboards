/* Shared chart tooltip. */
(function (DK) {
  'use strict';
  const { esc } = DK.util;

  let tip;
  function showTip(html, x, y) {
    if (!tip) { tip = document.createElement('div'); tip.className = 'dk-tip'; document.body.appendChild(tip); }
    tip.innerHTML = html; tip.style.opacity = 1;
    const r = tip.getBoundingClientRect();
    let left = x + 14, top = y - r.height - 10;
    if (left + r.width > innerWidth - 8) left = x - r.width - 14;
    if (top < 8) top = y + 16;
    tip.style.transform = 'translate(' + left + 'px,' + top + 'px)';
  }
  const hideTip = () => { if (tip) tip.style.opacity = 0; };

  Object.assign(DK.util, { showTip, hideTip });
})(window.DashboardKit);

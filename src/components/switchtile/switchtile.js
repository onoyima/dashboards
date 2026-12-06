/* Component: switchtile. Registered as widget type "switchtile".
   A control tile with an on/off switch, icon, big value and caption; the tile lights up (tone) when on.
   Fields: label, subtitle, on, icon, value, format, caption, tone (accent|green|blue|pink|dark), art: envelope|dial|none */
(function (DK) {
  'use strict';
  const { I, esc, fmt } = DK.util;
  const art = { envelope: '<svg viewBox="0 0 120 80" class="dk-st-art"><rect x="14" y="18" width="92" height="56" rx="8" fill="rgba(255,255,255,.92)"/><path d="M14 26 L60 54 L106 26" fill="none" stroke="rgba(0,0,0,.12)" stroke-width="3"/><rect x="30" y="6" width="60" height="22" rx="4" fill="rgba(255,255,255,.6)"/></svg>',
    dial: '<svg viewBox="0 0 120 80" class="dk-st-art"><circle cx="60" cy="42" r="30" fill="#d9d9de"/><circle cx="60" cy="42" r="22" fill="#9a9aa3"/><circle cx="60" cy="42" r="16" fill="#c4c4cb"/><path d="M60 42 L46 30" stroke="#3a3a40" stroke-width="3" stroke-linecap="round"/></svg>' };
  DK.widgets.switchtile = (w, ctx) => {
    const id = ctx.reg((el) => { const sw = el.querySelector('input'); const card = el.closest('.dk-card'); const sync = () => { card.classList.toggle('dk-on', sw.checked); el.querySelector('.dk-st-s').textContent = sw.checked ? (w.onLabel || 'On') : (w.offLabel || 'Off'); }; sync(); sw.addEventListener('change', () => { sync(); ctx.toast((w.label || 'Switch') + (sw.checked ? ' turned on' : ' turned off')); }); });
    return { bare: true, html: '<div class="dk-st" data-draw="' + id + '" data-tone="' + esc(w.tone || 'accent') + '"><div class="dk-st-h"><span class="dk-st-s"></span><input type="checkbox" class="dk-switch"' + (w.on ? ' checked' : '') + ' aria-label="' + esc(w.label) + '"></div>' +
      (w.art && art[w.art] ? art[w.art] : w.icon ? '<span class="dk-st-i">' + I(w.icon, 20) + '</span>' : '') +
      (w.value != null ? '<b class="dk-st-v">' + fmt(w.value, w.format) + '</b>' : '') + '<div class="dk-st-l"><b>' + esc(w.label || '') + '</b>' + (w.subtitle ? '<span>' + esc(w.subtitle) + '</span>' : '') + '</div>' + (w.caption ? '<small>' + esc(w.caption) + '</small>' : '') + '</div>' };
  };
})(window.DashboardKit);

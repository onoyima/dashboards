/* Component: hero. Registered as widget type "hero". */
(function (DK) {
  'use strict';
  const { I, esc, count } = DK.util;
  const W = DK.widgets;

  W.hero = (w) => ({ bare: true, html:
    '<div class="dk-hero-in"><div class="dk-hero-t">' + (w.eyebrow ? '<span class="dk-eyebrow">' + esc(w.eyebrow) + '</span>' : '') + '<h2>' + esc(w.title).replace(/\*([^*]+)\*/g, '<em>$1</em>') + '</h2>' + (w.text ? '<p>' + esc(w.text) + '</p>' : '') +
    (w.stats ? '<div class="dk-hero-stats">' + w.stats.map((s) => '<div><b>' + count(s.value, s.format) + '</b><span>' + esc(s.label) + '</span></div>').join('') + '</div>' : '') +
    '<div class="dk-hero-a">' + (w.cta ? '<button class="dk-btn dk-btn-inv" data-toast="' + esc(w.cta.toast || w.cta.label) + '">' + esc(w.cta.label) + '</button>' : '') + (w.secondary ? '<button class="dk-btn dk-btn-ghost-inv" data-toast="' + esc(w.secondary.label) + '">' + esc(w.secondary.label) + '</button>' : '') + '</div></div>' +
    (w.ring ? ringArt(w) : '<div class="dk-hero-art" aria-hidden="true"><span class="b1"></span><span class="b2"></span><span class="b3">' + I(w.icon || 'sparkle', 42) + '</span></div>') + '</div>' });
  // progress ring with avatars orbiting it (e.g. sprint shipped %)
  function ringArt(w) {
    const r = 70, C = 2 * Math.PI * r, v = Math.min(100, w.ring.value);
    const av = (w.avatars || []).slice(0, 6);
    return '<div class="dk-hero-ring"><svg viewBox="0 0 200 200" width="200" height="200"><circle cx="100" cy="100" r="' + r + '" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="12"/><circle cx="100" cy="100" r="' + r + '" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" stroke-dasharray="' + (C * v / 100) + ' ' + C + '" transform="rotate(-90 100 100)"/></svg><div class="dk-hero-ring-v"><b>' + count(v, 'number') + '<small>%</small></b><span>' + esc(w.ring.label || '') + '</span></div>' +
      av.map((n, i) => { const a = (i / av.length) * Math.PI * 2 - Math.PI / 2.6; return '<span class="dk-hero-av" style="left:' + (100 + Math.cos(a) * 96) + 'px;top:' + (100 + Math.sin(a) * 96) + 'px">' + DK.util.avatar(n, 34) + '</span>'; }).join('') + '</div>';
  }
})(window.DashboardKit);

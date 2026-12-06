/* Component: sticky. Registered as widget type "sticky".
   A row of taped paper sticky notes with a handwritten title. Fields: items: [{ eyebrow, title, text, tone: yellow|blue|pink|green|lilac }], cols */
(function (DK) {
  'use strict';
  const { esc } = DK.util;
  const TONES = ['yellow', 'blue', 'pink', 'green', 'lilac'];
  DK.widgets.sticky = (w) => ({ bare: true, html: '<div class="dk-stickies" style="--cols:' + (w.cols || (w.items || []).length || 4) + '">' + (w.items || []).map((it, i) =>
    '<article class="dk-sticky ' + esc(it.tone || TONES[i % TONES.length]) + '" style="--rot:' + ([-1.2, 0.8, -0.6, 1.1][i % 4]) + 'deg" tabindex="0"' + (it.toast ? ' data-toast="' + esc(it.toast) + '"' : '') + '><i class="dk-tape"></i>' + (it.eyebrow ? '<small>' + esc(it.eyebrow) + '</small>' : '') + '<b>' + esc(it.title) + '</b>' + (it.text ? '<p>' + esc(it.text) + '</p>' : '') + '</article>').join('') + '</div>' });
})(window.DashboardKit);

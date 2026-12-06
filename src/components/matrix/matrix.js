/* Component: matrix. Registered as widget type "matrix".
   A permissions grid: rows (roles) × columns (actions) of switches. Fields: rows [labels], cols [labels], values [[bool]] */
(function (DK) {
  'use strict';
  const { esc } = DK.util;
  DK.widgets.matrix = (w, ctx) => {
    const id = ctx.reg((el) => el.addEventListener('change', (e) => { const s = e.target; if (s.matches('input')) ctx.toast(s.dataset.r + ' ' + (s.checked ? 'can now' : 'can no longer') + ' ' + s.dataset.c.toLowerCase()); }));
    return { html: '<div class="dk-mx" data-draw="' + id + '"><table><thead><tr><th></th>' + (w.cols || []).map((c) => '<th>' + esc(c) + '</th>').join('') + '</tr></thead><tbody>' + (w.rows || []).map((r, i) => '<tr><th>' + esc(r) + '</th>' + (w.cols || []).map((c, j) => '<td><input type="checkbox" class="dk-switch" data-r="' + esc(r) + '" data-c="' + esc(c) + '"' + (((w.values || [])[i] || [])[j] ? ' checked' : '') + ' aria-label="' + esc(r + ': ' + c) + '"></td>').join('') + '</tr>').join('') + '</tbody></table></div>' };
  };
})(window.DashboardKit);

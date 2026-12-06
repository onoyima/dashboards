/* Component: settings. Registered as widget type "settings". */
(function (DK) {
  'use strict';
  const { esc } = DK.util;
  const W = DK.widgets;

  W.settings = (w) => ({ html: '<div class="dk-settings">' + (w.fields || []).map((f) => '<label class="dk-field"><span><b>' + esc(f.label) + '</b>' + (f.help ? '<small>' + esc(f.help) + '</small>' : '') + '</span>' +
    (f.type === 'toggle' ? '<input type="checkbox" class="dk-switch"' + (f.value ? ' checked' : '') + '>' : f.type === 'select' ? '<select>' + (f.options || []).map((o) => '<option' + (o === f.value ? ' selected' : '') + '>' + esc(o) + '</option>').join('') + '</select>' : '<input type="text" value="' + esc(f.value || '') + '">') + '</label>').join('') + (w.save ? '<button class="dk-btn" data-toast="Saved">' + esc(w.save) + '</button>' : '') + '</div>' });
})(window.DashboardKit);

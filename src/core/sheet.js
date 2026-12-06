/* Side sheet: a panel that slides in from the right. Used for record details (table rows), "New …" forms and the customizer.
   DK.sheet({ title, subtitle, body, footer, onSubmit }) → { el, close }. onSubmit(values) gets the form's named inputs. */
(function (DK) {
  'use strict';
  const { I, esc } = DK.util;
  let last = null;

  function sheet(o) {
    if (last) last.close();
    const root = document.querySelector('.dk-root') || document.body;
    const el = document.createElement('div'); el.className = 'dk-sheet' + ((o.modal || (o.onSubmit && root.dataset && root.dataset.forms === 'modal')) ? ' modal' : ''); el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', o.title || 'Details');
    el.innerHTML = '<form class="dk-sheet-b"><header><div><b>' + esc(o.title || '') + '</b>' + (o.subtitle ? '<p>' + esc(o.subtitle) + '</p>' : '') + '</div><button type="button" class="dk-ghost dk-sheet-x" aria-label="Close">' + I('x', 18) + '</button></header><div class="dk-sheet-c">' + (o.body || '') + '</div>' + (o.footer ? '<footer>' + o.footer + '</footer>' : '') + '</form>';
    root.appendChild(el);
    const prev = document.activeElement;
    const close = () => { el.classList.remove('on'); setTimeout(() => el.remove(), 260); if (last === api) last = null; if (prev && prev.focus) prev.focus(); };
    const api = { el, close };
    el.addEventListener('click', (e) => { if (e.target === el || e.target.closest('.dk-sheet-x') || e.target.closest('[data-close]')) close(); });
    el.addEventListener('keydown', (e) => { if (e.key === 'Escape') { e.stopPropagation(); close(); } });
    el.querySelector('form').addEventListener('submit', (e) => {
      e.preventDefault();
      const vals = {}; el.querySelectorAll('[name]').forEach((f) => { vals[f.name] = f.type === 'number' ? +f.value : f.value; });
      if (!o.onSubmit || o.onSubmit(vals) !== false) close();
    });
    requestAnimationFrame(() => { el.classList.add('on'); const f = el.querySelector('input, select, textarea, .dk-sheet-x'); if (f) f.focus(); });
    last = api;
    return api;
  }

  // a form built from field definitions: [{ name, label, type: text|number|email|date|select|textarea, options, value }]
  function fields(list) {
    return list.map((f) => '<label class="dk-field">' + esc(f.label) + (f.type === 'select'
      ? '<select name="' + esc(f.name) + '">' + (f.options || []).map((op) => '<option' + (op === f.value ? ' selected' : '') + '>' + esc(op) + '</option>').join('') + '</select>'
      : f.type === 'textarea' ? '<textarea name="' + esc(f.name) + '" rows="3">' + esc(f.value || '') + '</textarea>'
      : '<input name="' + esc(f.name) + '" type="' + esc(f.type || 'text') + '" value="' + esc(f.value == null ? '' : f.value) + '"' + (f.required ? ' required' : '') + '>') + '</label>').join('');
  }

  // CSV download of rows using column definitions
  function csv(name, columns, rows) {
    const q = (v) => { const s = v == null ? '' : String(v); return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
    const text = [columns.map((c) => q(c.label)).join(',')].concat(rows.map((r) => columns.map((c) => q(r[c.key])).join(','))).join('\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([text], { type: 'text/csv;charset=utf-8' }));
    a.download = (name || 'export').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '.csv';
    document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
    return a.download;
  }

  Object.assign(DK, { sheet });
  Object.assign(DK.util, { fields, csv });
})(window.DashboardKit);

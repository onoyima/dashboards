/* Component: table. Registered as widget type "table".
   Sort by clicking a header, filter with the search box, export the visible rows as CSV, click a row to open its
   details in a side sheet, and add rows from the page's "New …" form (see app-shell). */
(function (DK) {
  'use strict';
  const { I, esc, fmt, avatar, delta, badge } = DK.util;
  const W = DK.widgets;

  function cell(c, v, w) {
    switch (c.type) {
      case 'money': return fmt(v, 'currency');
      case 'number': return fmt(v);
      case 'percent': return fmt(v, 'percent');
      case 'badge': return badge(v, w.badges);
      case 'person': return '<span class="dk-person">' + avatar(v, 28) + esc(v) + '</span>';
      case 'progress': return '<span class="dk-mini-prog"><i style="width:' + Math.min(100, v) + '%"></i></span><small>' + Math.round(v) + '%</small>';
      case 'delta': return delta(v);
      case 'strong': return '<b>' + esc(v) + '</b>';
      case 'people': return '<span class="dk-avs">' + (v || []).map((n) => avatar(n, 26)).join('') + '</span>';
      case 'chip': return '<span class="dk-chip">' + esc(v) + '</span>';
      case 'project': return '<span class="dk-proj">' + '<span class="dk-proj-i t' + DK.util.hashTone(v.name || v) + '">' + esc((v.name || v).slice(0, 1)) + '</span><span><b>' + esc(v.name || v) + '</b>' + (v.sub ? '<small>' + esc(v.sub) + (v.status ? ' <em class="dk-chip sm">' + esc(v.status) + '</em>' : '') + '</small>' : '') + '</span></span>';
      case 'bar': return '<span class="dk-tbar"><span class="dk-mini-prog"><i style="width:' + Math.min(100, v.pct) + '%"></i></span><small>' + esc(v.label || Math.round(v.pct) + '%') + '</small></span>';
      case 'mono': return '<code>' + esc(v) + '</code>';
      default: return esc(v);
    }
  }
  const right = (c) => c.align === 'right' || c.type === 'money' || c.type === 'number';

  W.table = (w, ctx) => {
    const exportable = w.export !== false && ctx.features.exportCsv !== false;
    const details = w.details !== false && ctx.features.rowDetails !== false;
    const id = ctx.reg((el) => {
      const card = el.closest('.dk-card-b') || el.parentNode;
      let rows = w.rows.slice(), sortKey = null, dir = 1, q = '', shown = rows;
      const body = el.querySelector('tbody');
      const paint = () => {
        shown = rows.filter((r) => !q || Object.values(r).map((x) => (x && typeof x === 'object' ? Object.values(x).join(' ') : x)).join(' ').toLowerCase().includes(q));
        body.innerHTML = shown.map((r, i) => '<tr' + (details ? ' tabindex="0" data-i="' + i + '"' : '') + (r._new ? ' class="dk-new"' : '') + '>' + w.columns.map((c) => '<td class="' + (right(c) ? 'r' : '') + '">' + cell(c, r[c.key], w) + '</td>').join('') + '</tr>').join('') || '<tr><td colspan="' + w.columns.length + '" class="dk-empty">No matches</td></tr>';
        const n = card.querySelector('.dk-tcount'); if (n) n.textContent = shown.length + ' of ' + rows.length;
      };
      el.querySelectorAll('th').forEach((th, i) => th.addEventListener('click', () => {
        const k = w.columns[i].key; dir = sortKey === k ? -dir : 1; sortKey = k;
        rows.sort((a, b) => (a[k] > b[k] ? 1 : a[k] < b[k] ? -1 : 0) * dir);
        el.querySelectorAll('th').forEach((t) => t.removeAttribute('aria-sort')); th.setAttribute('aria-sort', dir > 0 ? 'ascending' : 'descending'); paint();
      }));
      const inp = card.querySelector('.dk-tsearch'); if (inp) inp.addEventListener('input', () => { q = inp.value.toLowerCase(); paint(); });
      const ex = card.querySelector('.dk-texport'); if (ex) ex.addEventListener('click', () => ctx.toast(DK.util.csv(w.title || 'table', w.columns, shown) + ' downloaded (' + shown.length + ' rows)'));
      const open = (tr) => {
        const r = shown[+tr.dataset.i]; if (!r) return;
        const lead = w.columns.find((c) => c.type === 'strong' || c.type === 'person' || c.type === 'mono') || w.columns[0];
        DK.sheet({
          title: String(r[lead.key]), subtitle: w.title,
          body: '<dl class="dk-dl">' + w.columns.map((c) => '<dt>' + esc(c.label) + '</dt><dd>' + cell(c, r[c.key], w) + '</dd>').join('') + '</dl>' +
            '<label class="dk-field">Note<textarea rows="3" placeholder="Add a note to this record"></textarea></label>',
          footer: '<button type="button" class="dk-btn dk-btn-sec" data-close>Close</button><button class="dk-btn">' + I('check', 16) + ' Save</button>',
          onSubmit: () => ctx.toast('Saved ' + r[lead.key])
        });
      };
      if (details) {
        body.addEventListener('click', (e) => { const tr = e.target.closest('tr[data-i]'); if (tr) open(tr); });
        body.addEventListener('keydown', (e) => { const tr = e.target.closest('tr[data-i]'); if (tr && e.key === 'Enter') open(tr); });
      }
      // used by "New …" forms on the same page
      el.dkAdd = (row) => { rows.unshift(Object.assign({ _new: true }, row)); q = ''; if (inp) inp.value = ''; paint(); };
      el.dkColumns = w.columns;
      paint();
    });
    const tools = (w.searchable || exportable) ? '<div class="dk-ttools">' +
      (w.searchable ? '<label class="dk-tsearch-w">' + I('search', 15) + '<input class="dk-tsearch" placeholder="Filter ' + esc((w.title || 'rows').toLowerCase()) + '…" aria-label="Filter ' + esc(w.title || 'rows') + '"></label>' : '<span></span>') +
      '<small class="dk-tcount"></small>' +
      (exportable ? '<button type="button" class="dk-btn dk-btn-sec sm dk-texport">' + I('download', 15) + ' Export CSV</button>' : '') + '</div>' : '';
    return { html: tools + '<div class="dk-table-w" data-draw="' + id + '"><table class="dk-table' + (details ? ' dk-rows-click' : '') + '"><thead><tr>' + w.columns.map((c) => '<th class="' + (right(c) ? 'r' : '') + '" tabindex="0">' + esc(c.label) + '</th>').join('') + '</tr></thead><tbody></tbody></table></div>' };
  };
})(window.DashboardKit);

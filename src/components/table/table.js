/* Component: table. Registered as widget type "table". */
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
      case 'mono': return '<code>' + esc(v) + '</code>';
      default: return esc(v);
    }
  }
  W.table = (w, ctx) => {
    const id = ctx.reg((el) => {
      let rows = w.rows.slice(), sortKey = null, dir = 1, q = '';
      const body = el.querySelector('tbody');
      const paint = () => {
        const shown = rows.filter((r) => !q || Object.values(r).join(' ').toLowerCase().includes(q));
        body.innerHTML = shown.map((r) => '<tr>' + w.columns.map((c) => '<td class="' + (c.align === 'right' || c.type === 'money' || c.type === 'number' ? 'r' : '') + '">' + cell(c, r[c.key], w) + '</td>').join('') + '</tr>').join('') || '<tr><td colspan="' + w.columns.length + '" class="dk-empty">No matches</td></tr>';
      };
      el.querySelectorAll('th').forEach((th, i) => th.addEventListener('click', () => {
        const k = w.columns[i].key; dir = sortKey === k ? -dir : 1; sortKey = k;
        rows.sort((a, b) => (a[k] > b[k] ? 1 : a[k] < b[k] ? -1 : 0) * dir);
        el.querySelectorAll('th').forEach((t) => t.removeAttribute('data-sort')); th.setAttribute('data-sort', dir > 0 ? 'asc' : 'desc'); paint();
      }));
      const inp = el.querySelector('.dk-tsearch'); if (inp) inp.addEventListener('input', () => { q = inp.value.toLowerCase(); paint(); });
      paint();
    });
    return { html: (w.searchable ? '<label class="dk-tsearch-w">' + I('search', 15) + '<input class="dk-tsearch" placeholder="Filter ' + esc((w.title || 'rows').toLowerCase()) + '…"></label>' : '') + '<div class="dk-table-w" data-draw="' + id + '"><table class="dk-table"><thead><tr>' + w.columns.map((c) => '<th class="' + (c.align === 'right' || c.type === 'money' || c.type === 'number' ? 'r' : '') + '">' + esc(c.label) + '</th>').join('') + '</tr></thead><tbody></tbody></table></div>' };
  };
})(window.DashboardKit);

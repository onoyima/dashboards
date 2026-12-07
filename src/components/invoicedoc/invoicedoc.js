/* Component: invoicedoc. Registered as widget type "invoicedoc".
   A printable invoice / quote document: header (brand, number, status), from / bill-to, dates, line items,
   subtotal, tax and total, an optional status stepper and action buttons (Mark as paid flips the status).
   Fields: number, status, kind ('Invoice'|'Quote'), from {name, sub}, to {name, sub}, issued, due, items [{ label, qty, price }],
           tax (percent), currency ('$'), steps [labels], step (index), actions [labels] */
(function (DK) {
  'use strict';
  const { esc } = DK.util;
  DK.widgets.invoicedoc = (w, ctx) => {
    const cur = w.currency || '$'; const m = (n) => cur + Number(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const sub = (w.items || []).reduce((t, it) => t + (it.qty || 1) * it.price, 0); const tax = sub * (w.tax || 0) / 100;
    const id = ctx.reg((el) => el.addEventListener('click', (e) => {
      const b = e.target.closest('[data-ia]'); if (!b) return; const st = el.querySelector('.dk-inv-st');
      if (/paid/i.test(b.dataset.ia)) { const prev = st.textContent; st.textContent = 'Paid'; st.className = 'dk-badge dk-inv-st good'; ctx.toast((w.number || 'Invoice') + ' marked as paid', () => { st.textContent = prev; st.className = 'dk-badge dk-inv-st'; }); return; }
      ctx.toast(b.dataset.ia + ' · ' + (w.number || ''));
    }));
    const steps = w.steps ? '<ol class="dk-inv-steps">' + w.steps.map((s, i) => '<li class="' + (i < (w.step || 0) ? 'done' : i === (w.step || 0) ? 'now' : '') + '">' + esc(s) + '</li>').join('') + '</ol>' : '';
    return { html: '<div class="dk-inv" data-draw="' + id + '"><header><div><small>' + esc(w.kind || 'Invoice') + '</small><b>' + esc(w.number || '') + '</b></div><span class="dk-badge dk-inv-st">' + esc(w.status || 'Pending') + '</span></header>' +
      '<div class="dk-inv-parties"><div><small>From</small><b>' + esc((w.from || {}).name || '') + '</b><span>' + esc((w.from || {}).sub || '') + '</span></div><div><small>Bill to</small><b>' + esc((w.to || {}).name || '') + '</b><span>' + esc((w.to || {}).sub || '') + '</span></div>' +
      '<div><small>Issued</small><b>' + esc(w.issued || '') + '</b><small>Due</small><b>' + esc(w.due || '') + '</b></div></div>' +
      '<table class="dk-inv-t"><thead><tr><th>Item</th><th>Qty</th><th>Rate</th><th>Amount</th></tr></thead><tbody>' + (w.items || []).map((it) => '<tr><td>' + esc(it.label) + '</td><td>' + (it.qty || 1) + '</td><td>' + m(it.price) + '</td><td>' + m((it.qty || 1) * it.price) + '</td></tr>').join('') + '</tbody></table>' +
      '<dl class="dk-inv-sum"><dt>Subtotal</dt><dd>' + m(sub) + '</dd>' + (w.tax ? '<dt>Tax (' + w.tax + '%)</dt><dd>' + m(tax) + '</dd>' : '') + '<dt class="tot">Total</dt><dd class="tot">' + m(sub + tax) + '</dd></dl>' + steps +
      '<div class="dk-inv-a">' + (w.actions || ['Mark as paid', 'Remind', 'Download']).map((a, i) => '<button class="dk-btn' + (i ? ' dk-btn-sec' : '') + '" data-ia="' + esc(a) + '">' + esc(a) + '</button>').join('') + '</div></div>' };
  };
})(window.DashboardKit);

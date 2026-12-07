/* Component: quicksend. Registered as widget type "quicksend".
   Quick transfer / quick deal: a row of favourite avatars (+ New), amount preset chips, a custom amount field and a send button
   whose label follows the chosen amount. Sending shows a toast with undo.
   Fields: people: [name], amounts: [number], currency ('$'), verb ('Send'), selected (index), note */
(function (DK) {
  'use strict';
  const { esc, avatar, I } = DK.util;
  DK.widgets.quicksend = (w, ctx) => {
    const cur = w.currency || '$'; const verb = w.verb || 'Send'; const amts = w.amounts || [50, 100, 500, 1000];
    const fm = (n) => cur + Number(n).toLocaleString('en-US', { maximumFractionDigits: 2 });
    const id = ctx.reg((el) => {
      let who = (w.people || [])[w.selected || 0] || ''; let amt = amts[1] != null ? amts[1] : amts[0];
      const btn = el.querySelector('.dk-qs-go'); const inp = el.querySelector('input'); const to = el.querySelector('.dk-qs-to b');
      const paint = () => { btn.textContent = verb + ' ' + fm(amt || 0) + (w.suffix || ''); to.textContent = who; };
      el.addEventListener('click', (e) => {
        const p = e.target.closest('[data-qp]'); if (p) { el.querySelectorAll('[data-qp]').forEach((x) => x.classList.toggle('on', x === p)); who = p.dataset.qp; paint(); return; }
        if (e.target.closest('.dk-qs-new')) { ctx.toast('Add a new recipient'); return; }
        const a = e.target.closest('[data-qa]'); if (a) { el.querySelectorAll('[data-qa]').forEach((x) => x.classList.toggle('on', x === a)); amt = +a.dataset.qa; inp.value = ''; paint(); return; }
        if (e.target === btn) ctx.toast(verb + ' ' + fm(amt) + ' → ' + who, () => ctx.toast('Cancelled'));
      });
      inp.addEventListener('input', () => { const v = parseFloat(inp.value.replace(/[^0-9.]/g, '')); if (!isNaN(v)) { amt = v; el.querySelectorAll('[data-qa]').forEach((x) => x.classList.remove('on')); paint(); } });
      paint();
    });
    return { html: '<div class="dk-qs" data-draw="' + id + '"><div class="dk-qs-ppl">' + (w.people || []).map((n, i) => '<button data-qp="' + esc(n) + '" class="' + (i === (w.selected || 0) ? 'on' : '') + '" title="' + esc(n) + '">' + avatar(n, 44) + '<small>' + esc(n.split(' ')[0]) + '</small></button>').join('') + '<button class="dk-qs-new" title="New">' + '<span class="dk-avatar" style="--sz:44px">' + I('plus', 18) + '</span><small>New</small></button></div>' +
      '<p class="dk-qs-to">' + esc(w.toLabel || 'Sending to') + ' <b></b></p><div class="dk-qs-a">' + amts.map((a, i) => '<button data-qa="' + a + '" class="dk-chip' + (i === 1 ? ' on' : '') + '">' + fm(a) + '</button>').join('') + '</div>' +
      '<div class="dk-qs-row"><input class="dk-input" inputmode="decimal" placeholder="' + esc(w.placeholder || 'Custom amount') + '"><button class="dk-btn dk-qs-go"></button></div>' + (w.note ? '<p class="dk-qs-n">' + esc(w.note) + '</p>' : '') + '</div>' };
  };
})(window.DashboardKit);

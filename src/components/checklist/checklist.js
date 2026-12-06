/* Component: checklist. Registered as widget type "checklist". */
(function (DK) {
  'use strict';
  const { I, esc, badge } = DK.util;
  const W = DK.widgets;

  W.checklist = (w, ctx) => {
    const id = ctx.reg((el) => el.querySelectorAll('input').forEach((c) => c.addEventListener('change', () => { c.closest('li').classList.toggle('done', c.checked); const n = el.querySelectorAll('input:checked').length; const h = el.closest('.dk-card').querySelector('.dk-card-h p'); if (h) h.textContent = n + ' of ' + w.items.length + ' done'; })));
    return { html: '<ul class="dk-check" data-draw="' + id + '">' + w.items.map((it) => '<li class="' + (it.done ? 'done' : '') + '"><label><input type="checkbox"' + (it.done ? ' checked' : '') + '><span class="dk-cbox">' + I('check', 13) + '</span><span class="dk-ct">' + esc(it.title) + '</span></label>' + (it.tag ? badge(it.tag) : '') + (it.due ? '<small>' + esc(it.due) + '</small>' : '') + '</li>').join('') + '</ul>' };
  };
})(window.DashboardKit);

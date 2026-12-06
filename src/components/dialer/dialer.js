/* Component: dialer. Registered as widget type "dialer". */
(function (DK) {
  'use strict';
  const { I, esc, avatar } = DK.util;
  const W = DK.widgets;

  W.dialer = (w, ctx) => {
    const id = ctx.reg((el) => {
      const out = el.querySelector('.dk-dial-n');
      el.querySelectorAll('.dk-key').forEach((k) => k.addEventListener('click', () => { out.textContent = (out.textContent + k.dataset.k).slice(-16); }));
      el.querySelector('.dk-call').addEventListener('click', () => ctx.toast('Calling ' + (out.textContent || (w.contact && w.contact.name) || '…')));
    });
    const keys = '123456789*0#'.split('');
    return { html: '<div class="dk-dialer" data-draw="' + id + '">' + (w.contact ? '<div class="dk-dial-c">' + avatar(w.contact.name, 44) + '<div><b>' + esc(w.contact.name) + '</b><span>' + esc(w.contact.company || '') + '</span></div></div>' : '') + '<div class="dk-dial-n">' + esc((w.contact && w.contact.phone) || '') + '</div><div class="dk-keys">' + keys.map((k) => '<button class="dk-key" data-k="' + k + '">' + k + '</button>').join('') + '</div><button class="dk-call">' + I('phone', 18) + ' Call</button></div>' };
  };
})(window.DashboardKit);

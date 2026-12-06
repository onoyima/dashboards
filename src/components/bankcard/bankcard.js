/* Component: bankcard. Registered as widget type "bankcard". */
(function (DK) {
  'use strict';
  const { I, esc, count } = DK.util;
  const W = DK.widgets;

  W.bankcard = (w) => ({ bare: true, html: '<div class="dk-bcard"><div class="dk-bcard-t"><span>' + esc(w.label || 'Balance') + '</span><b class="dk-bnet">' + esc(w.network || 'CARD') + '</b></div><div class="dk-bcard-v">' + count(w.balance, 'currency') + '</div><div class="dk-chip-gfx"></div><div class="dk-bcard-n">•••• •••• •••• ' + esc(w.last4 || '0000') + '</div><div class="dk-bcard-f"><span>' + esc(w.holder) + '</span><span>' + esc(w.expiry || '') + '</span></div></div>' +
    (w.actions ? '<div class="dk-bactions">' + w.actions.map((a) => '<button class="dk-qa" data-toast="' + esc(a.label) + '"><span>' + I(a.icon || 'transfer') + '</span>' + esc(a.label) + '</button>').join('') + '</div>' : '') });
})(window.DashboardKit);

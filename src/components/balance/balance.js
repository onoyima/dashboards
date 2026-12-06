/* Component: balance. Registered as widget type "balance".
   Big balance with change chip, currency picker, primary/secondary action pills and an optional wallets strip. */
(function (DK) {
  'use strict';
  const { I, esc, fmt, count, delta } = DK.util;
  const W = DK.widgets;

  W.balance = (w) => {
    const wl = w.wallets;
    return { html:
      '<div class="dk-bal">' +
      '<div class="dk-bal-h"><span>' + esc(w.label || 'Total balance') + '</span>' + (w.currency ? '<button class="dk-cur" data-toast="Switch currency">' + (w.flag ? '<em>' + esc(w.flag) + '</em>' : '') + esc(w.currency) + I('down', 14) + '</button>' : '') + '</div>' +
      '<div class="dk-bal-v">' + count(w.value, w.format || 'currency') + '</div>' +
      '<div class="dk-bal-d">' + delta(w.delta, w.invert, w.deltaLabel || 'than last month') + '</div>' +
      (w.actions ? '<div class="dk-bal-a">' + w.actions.map((a, i) => '<button class="dk-btn' + (i ? ' dk-btn-sec' : ' dk-btn-dark') + '" data-toast="' + esc(a.toast || a.label) + '">' + I(a.icon || 'transfer', 17) + esc(a.label) + '</button>').join('') + '</div>' : '') +
      (wl ? '<div class="dk-wallets"><div class="dk-wallets-h"><b>' + esc(wl.title || 'Wallets') + '</b>' + (wl.subtitle ? '<span>' + esc(wl.subtitle) + '</span>' : '') + '</div><div class="dk-wallets-r">' +
        wl.items.map((it) => '<div class="dk-wallet"><div class="dk-wallet-h">' + (it.flag ? '<em>' + esc(it.flag) + '</em>' : '') + '<b>' + esc(it.code) + '</b><button class="dk-ghost" aria-label="Wallet menu" data-toast="' + esc(it.code) + ' wallet">' + I('more', 14) + '</button></div><div class="dk-wallet-v">' + esc(it.value) + '</div><small>' + esc(it.limit || '') + '</small><span class="dk-wallet-s ' + (/inactive/i.test(it.status) ? 'off' : 'on') + '">' + esc(it.status || 'Active') + '</span></div>').join('') +
        '</div></div>' : '') +
      '</div>' };
  };
})(window.DashboardKit);

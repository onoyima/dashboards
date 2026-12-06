/* Component: cardstack. Registered as widget type "cardstack".
   Payment cards in a horizontal, snap-scrolling row with an "Add new" action. */
(function (DK) {
  'use strict';
  const { I, esc } = DK.util;
  const W = DK.widgets;

  W.cardstack = (w) => ({ html: '<div class="dk-cstack">' + w.items.map((c, i) =>
    '<div class="dk-pcard v' + (c.variant != null ? c.variant : i % 3) + '"' + (c.color ? ' style="--pc:' + esc(c.color) + '"' : '') + '><div class="dk-pcard-t"><span class="dk-pcard-st">' + I('wifi', 13) + esc(c.status || 'Active') + '</span><b>' + esc(c.network || 'VISA') + '</b></div>' +
    '<div class="dk-pcard-f"><div><small>Card number</small><span>•••• •••• ' + esc(c.last4) + '</span></div><div><small>EXP</small><span>' + esc(c.expiry) + '</span></div>' + (c.cvv ? '<div><small>CVV</small><span>' + esc(c.cvv) + '</span></div>' : '') + '</div></div>').join('') + '</div>' });
})(window.DashboardKit);

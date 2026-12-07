/* Shared helpers: escaping, number formatting, avatars, badges, deltas. */
(function (DK) {
  'use strict';

  const I = (n, s) => window.DKIcons.icon(n, s);
  const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ESC[c]);
  let uid = 0;
  const nid = (p) => (p || 'dk') + '-' + (++uid);

  /* ------------------------------------------------------------ formatting */
  let LOCALE = 'en-US', CURRENCY = 'USD';
  function fmt(v, f) {
    if (typeof v !== 'number') return esc(v);
    const t = typeof f === 'string' ? f : (f && f.format) || 'number';
    const frac = Math.abs(v % 1) > 0 ? 2 : 0;
    switch (t) {
      case 'currency':
        return new Intl.NumberFormat(LOCALE, { style: 'currency', currency: CURRENCY, maximumFractionDigits: frac, minimumFractionDigits: frac }).format(v);
      case 'compactCurrency':
        return new Intl.NumberFormat(LOCALE, { style: 'currency', currency: CURRENCY, notation: 'compact', maximumFractionDigits: 1 }).format(v);
      case 'compact':
        return new Intl.NumberFormat(LOCALE, { notation: 'compact', maximumFractionDigits: 1 }).format(v);
      case 'percent':
        return new Intl.NumberFormat(LOCALE, { maximumFractionDigits: 1 }).format(v) + '%';
      case 'duration': {
        const h = Math.floor(v / 60), m = Math.round(v % 60);
        return h ? h + 'h ' + (m ? m + 'm' : '') : m + 'm';
      }
      default:
        return new Intl.NumberFormat(LOCALE, { maximumFractionDigits: 2 }).format(v);
    }
  }
  const initials = (n) => String(n || '?').split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0].toUpperCase()).join('');
  function hashTone(s) { let h = 0; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h % 8; }
  const avatar = (name, size) => '<span class="dk-avatar t' + hashTone(name) + '" style="--sz:' + (size || 32) + 'px">' + esc(initials(name)) + '</span>';

  function delta(d, invert, label) {
    if (d == null) return label ? '<span class="dk-delta-l">' + esc(label) + '</span>' : '';
    const up = d >= 0, good = invert ? !up : up;
    return '<span class="dk-delta ' + (good ? 'good' : 'bad') + '">' + I(up ? 'up' : 'down', 14) + Math.abs(d) + '%</span>' + (label ? '<span class="dk-delta-l">' + esc(label) + '</span>' : '');
  }
  const count = (v, f) => (typeof v === 'number' ? '<span class="dk-count" data-v="' + v + '" data-f="' + esc(typeof f === 'string' ? f : '') + '">' + fmt(v, f) + '</span>' : esc(v));
  const BADGE = { good: ['won', 'paid', 'active', 'done', 'completed', 'delivered', 'success', 'approved', 'online', 'in stock', 'closed won', 'healthy', 'received'], warn: ['pending', 'in progress', 'review', 'processing', 'draft', 'negotiation', 'low stock', 'scheduled', 'away', 'proposal'], bad: ['lost', 'overdue', 'failed', 'cancelled', 'refunded', 'out of stock', 'blocked', 'urgent', 'declined', 'closed lost'] };
  function badge(text, map) {
    const t = String(text).toLowerCase();
    let tone = (map && map[text]) || (BADGE.good.includes(t) ? 'good' : BADGE.warn.includes(t) ? 'warn' : BADGE.bad.includes(t) ? 'bad' : 'n' + hashTone(t));
    return '<span class="dk-badge ' + tone + '">' + esc(text) + '</span>';
  }


  const setLocale = (locale, currency) => { LOCALE = locale || 'en-US'; CURRENCY = currency || 'USD'; };
  const locale = () => LOCALE;
  // number animation: tween (count up) or odometer (each digit rolls like a reel), chosen by data-counter on .dk-root
  function odometer(el, v, f) {
    const txt = fmt(v, f);
    el.classList.add('dk-odo-w'); el.setAttribute('aria-label', txt);
    const old = el.querySelectorAll('.dk-odo');
    if (old.length !== [...txt].filter((ch) => /\d/.test(ch)).length || !old.length) {
      el.innerHTML = [...txt].map((ch) => (/\d/.test(ch) ? '<span class="dk-odo" aria-hidden="true"><span style="transform:translateY(0)">' + '0123456789'.split('').join('<br>') + '</span></span>' : '<span aria-hidden="true">' + esc(ch) + '</span>')).join('');
      el.offsetWidth; // start every reel at 0 so it rolls in
    }
    let i = 0; const digits = [...txt].filter((ch) => /\d/.test(ch));
    el.querySelectorAll('.dk-odo > span').forEach((col) => { col.style.transform = 'translateY(' + (-digits[i++] * 10) + '%)'; });
  }
  function roll(el, from, to, dur) {
    const f = el.dataset.f || 'number', root = el.closest('.dk-root');
    if (root && root.dataset.counter === 'odometer') { odometer(el, to, f); return; }
    const t0 = performance.now(); dur = dur || 900;
    const step = (t) => { const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3), x = from + (to - from) * e; el.textContent = fmt(k < 1 ? (Number.isInteger(to) ? Math.round(x) : +x.toFixed(2)) : to, f); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
    el.classList.remove('dk-tick'); el.offsetWidth; if (from !== 0) el.classList.add('dk-tick');
  }
  Object.assign(DK.util, { I, esc, nid, fmt, initials, hashTone, avatar, delta, count, badge, setLocale, locale, roll, odometer });
  DK.format = fmt;
})(window.DashboardKit);

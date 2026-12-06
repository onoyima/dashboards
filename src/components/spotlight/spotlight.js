/* Component: spotlight. Registered as widget type "spotlight".
   One record in focus (top deal, next call, featured project): eyebrow, title, chip, meta facts, a likelihood meter
   and a stage checklist with the current step marked, plus actions. Pair with the shared field dark: true.
   Fields: eyebrow, title, subtitle, chip, facts [{ label, value }], meter { label, value }, steps [{ label, done }], actions [labels] */
(function (DK) {
  'use strict';
  const { I, esc } = DK.util;
  DK.widgets.spotlight = (w) => ({ html: '<div class="dk-spot">' + (w.eyebrow ? '<small class="dk-spot-e">' + I(w.icon || 'flame', 14) + esc(w.eyebrow) + '</small>' : '') +
    '<div class="dk-spot-t"><b>' + esc(w.headline || '') + '</b>' + (w.chip ? '<span class="dk-chip">' + esc(w.chip) + '</span>' : '') + '</div>' + (w.text ? '<p>' + esc(w.text) + '</p>' : '') +
    (w.facts ? '<dl>' + w.facts.map((f) => '<div><dt>' + esc(f.label) + '</dt><dd>' + esc(f.value) + '</dd></div>').join('') + '</dl>' : '') +
    (w.meter ? '<div class="dk-spot-m"><span>' + esc(w.meter.label) + '</span><b>' + w.meter.value + '%</b><i><em style="width:' + w.meter.value + '%"></em></i></div>' : '') +
    (w.steps ? '<ol>' + w.steps.map((s) => '<li class="' + (s.done ? 'done' : s.now ? 'now' : '') + '">' + I(s.done ? 'check' : 'clock', 13) + esc(s.label) + '</li>').join('') + '</ol>' : '') +
    (w.actions ? '<div class="dk-spot-a">' + w.actions.map((a, i) => '<button class="dk-btn' + (i ? ' dk-btn-sec' : '') + '" data-toast="' + esc(a) + '">' + esc(a) + '</button>').join('') + '</div>' : '') + '</div>' });
})(window.DashboardKit);

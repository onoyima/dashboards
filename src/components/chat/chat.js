/* Component: chat. Registered as widget type "chat". */
(function (DK) {
  'use strict';
  const { I, esc } = DK.util;
  const W = DK.widgets;

  W.chat = (w, ctx) => {
    const id = ctx.reg((el) => {
      const f = el.querySelector('form'), box = el.querySelector('.dk-msgs');
      f.addEventListener('submit', (e) => { e.preventDefault(); const v = f.q.value.trim(); if (!v) return; box.insertAdjacentHTML('beforeend', '<div class="dk-msg me">' + esc(v) + '</div>'); f.q.value = ''; setTimeout(() => { box.insertAdjacentHTML('beforeend', '<div class="dk-msg">' + esc(w.autoReply || 'Got it. I\'ll look into that.') + '</div>'); box.scrollTop = 1e6; }, 600); box.scrollTop = 1e6; });
    });
    return { html: '<div class="dk-chatw" data-draw="' + id + '"><div class="dk-msgs">' + (w.messages || []).map((m) => '<div class="dk-msg' + (m.me ? ' me' : '') + '">' + esc(m.text) + '</div>').join('') + '</div>' + (w.suggestions ? '<div class="dk-sugg">' + w.suggestions.map((s) => '<span class="dk-chip">' + esc(s) + '</span>').join('') + '</div>' : '') + '<form class="dk-chat-f"><input name="q" placeholder="' + esc(w.placeholder || 'Type a message…') + '"><button class="dk-btn" aria-label="Send">' + I('send', 16) + '</button></form></div>' };
  };

})(window.DashboardKit);

/* Click sounds: a short synthesized "tick" (Web Audio, no audio files) on buttons, links, tabs and toggles,
   plus a header volume button to mute or unmute. The choice is remembered per browser in localStorage.
   content.features.sound: false (off, no button) | true (default) | { volume: 0-1, muted: bool } */
(function (DK) {
  'use strict';
  const KEY = 'dk-sound-muted';
  const TARGETS = 'button, a[href], [role="button"], [role="tab"], [data-page], [data-toast], label, select, summary, input[type="checkbox"], input[type="radio"], .dk-sw';
  let ctx = null;

  const store = {
    get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } },
    set(v) { try { localStorage.setItem(KEY, v); } catch (e) { /* storage blocked: keep in memory only */ } }
  };

  function audio() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!ctx) ctx = new AC();
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  // soft two-layer click: a quick pitched blip + a tiny noise transient
  function play(volume, kind) {
    const ac = audio(); if (!ac) return;
    const t = ac.currentTime, v = Math.max(0, Math.min(1, volume));
    const out = ac.createGain(); out.gain.value = v; out.connect(ac.destination);

    const osc = ac.createOscillator(), g = ac.createGain();
    osc.type = 'triangle';
    const f = kind === 'on' ? 1320 : kind === 'off' ? 660 : 1050;
    osc.frequency.setValueAtTime(f, t);
    osc.frequency.exponentialRampToValueAtTime(f * 0.55, t + 0.05);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.35, t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.07);
    osc.connect(g).connect(out); osc.start(t); osc.stop(t + 0.08);

    const len = Math.floor(ac.sampleRate * 0.012), buf = ac.createBuffer(1, len, ac.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const n = ac.createBufferSource(), hp = ac.createBiquadFilter(), ng = ac.createGain();
    hp.type = 'highpass'; hp.frequency.value = 2500; ng.gain.value = 0.18;
    n.buffer = buf; n.connect(hp).connect(ng).connect(out); n.start(t);
  }

  function attach(root, btn, opts) {
    const volume = opts.volume == null ? 0.5 : +opts.volume;
    const saved = store.get();
    let muted = saved == null ? !!opts.muted : saved === '1';
    const I = DK.util.I;
    const sync = () => {
      root.dataset.sound = muted ? 'off' : 'on';
      if (!btn) return;
      btn.innerHTML = I(muted ? 'volume-x' : 'volume', 18);
      btn.setAttribute('aria-pressed', String(muted));
      btn.setAttribute('aria-label', muted ? 'Unmute click sounds' : 'Mute click sounds');
      btn.title = muted ? 'Sound off: click to unmute' : 'Sound on: click to mute';
    };
    sync();
    if (btn) btn.addEventListener('click', (e) => {
      e.stopPropagation();
      muted = !muted; store.set(muted ? '1' : '0'); sync();
      if (!muted) play(volume, 'on');
    });
    root.addEventListener('pointerdown', (e) => {
      if (muted || e.button > 0) return;
      const t = e.target.closest(TARGETS);
      if (!t || t === btn || t.disabled || !root.contains(t)) return;
      play(volume);
    }, true);
    root.addEventListener('keydown', (e) => {
      if (muted || (e.key !== 'Enter' && e.key !== ' ')) return;
      if (e.target.closest && e.target.closest(TARGETS) && e.target !== btn) play(volume);
    }, true);
    return { mute: () => { muted = true; store.set('1'); sync(); }, unmute: () => { muted = false; store.set('0'); sync(); }, get muted() { return muted; } };
  }

  DK.sound = { attach, play: (v) => play(v == null ? 0.5 : v) };
})(window.DashboardKit);

/* Sound for the island and the guide: the sea, a gull now and then, and a small voice for each member. All of it is made here, no recordings.
   One switch for both pages, remembered on this device. Nothing plays until somebody touches the page. */
(function (root) {
  const KEY = 'club-snd'; let on = true, c = null, out, noise, sea = null, gull = 0; try { on = localStorage[KEY] !== 'off'; } catch { } const fns = new Set(), R = Math.random;
  function wake() {
    if (!on) return; if (!c) make(); if (!c) return; if (c.state !== 'running' && !document.hidden) c.resume(); if (want) shore();
  }
  // made behind the curtain, silent; the first touch only says: play
  function make() {
    const A = root.AudioContext || root.webkitAudioContext; if (!A) return;
    c = new A(); out = c.createGain(); out.gain.value = .9; const lim = c.createDynamicsCompressor(); lim.threshold.value = -14; lim.ratio.value = 6; out.connect(lim); lim.connect(c.destination);
    noise = c.createBuffer(1, c.sampleRate * 5, c.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = R() * 2 - 1;
  }
  addEventListener('load', () => { if (!c && on) make(); });
  let want = false; const G = (v, to = out) => { const g = c.createGain(); g.gain.value = v; g.connect(to); return g; }, F = (type, f, q, to) => { const b = c.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; b.connect(to); return b; }, hiss = (to, rate = 1) => { const s = c.createBufferSource(); s.buffer = noise; s.loop = true; s.playbackRate.value = rate; s.loopStart = R() * 2; s.connect(to); s.start(); return s; };
  // two slow washes, never quite in step, with a little foam on top of each
  function shore() { if (sea || !c) return; const all = G(0); all.gain.linearRampToValueAtTime(1, c.currentTime + 4); sea = { all, s: [] }; [[.083, .05, 420], [.061, .042, 620]].forEach(([f, v, hz], i) => { const low = G(v * .75, all), top = G(v * .1, all), l = c.createOscillator(), a = G(v * .55, low.gain), b = G(v * .1, top.gain); l.frequency.value = f; l.connect(a); l.connect(b); l.start(c.currentTime + i * 3); sea.s.push(l, hiss(F('lowpass', hz, .3, low), .5), hiss(F('bandpass', 2600, .5, top))); }); gull = setTimeout(cry, 9000 + R() * 14000); }
  function cry() { if (c?.state === 'running' && sea && !document.hidden) { const n = 2 + Math.floor(R() * 2), t0 = c.currentTime, v = .012 + R() * .01, p = 1500 + R() * 300; for (let i = 0; i < n; i++) { const o = c.createOscillator(), g = G(0, F('bandpass', 2100, 2, out)), t = t0 + i * (.3 + R() * .08); o.type = 'sawtooth'; o.frequency.setValueAtTime(p * .8, t); o.frequency.linearRampToValueAtTime(p * 1.12, t + .06); o.frequency.exponentialRampToValueAtTime(p * .62, t + .26); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .04); g.gain.linearRampToValueAtTime(0, t + .27); o.connect(g); o.start(t); o.stop(t + .3); } } gull = setTimeout(cry, 16000 + R() * 34000); }

  /* A syllable: a buzzing source through two resonances, which is what makes it sound like a mouth. */
  function syl(t, len, f0, f1, wave, r1, r2, v) { const o = c.createOscillator(), g = G(0), a = F('bandpass', r1, 4, g), b = F('bandpass', r2, 6, g); o.type = wave; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(30, f1), t + len); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + len * .18); g.gain.setValueAtTime(v, t + len * .6); g.gain.linearRampToValueAtTime(0, t + len); o.connect(a); o.connect(b); o.start(t); o.stop(t + len + .02); }
  const VOW = [[700, 1200], [420, 2000], [320, 2500], [520, 950], [350, 800]], VOICE = [
    t => { for (let i = 0; i < 5; i++) { const v = VOW[[1, 0, 2, 0, 1][i]], p = 330 + i * 22 + (i === 4 ? 90 : 0); syl(t + i * .1, .09, p, p * 1.08, 'sawtooth', ...v, .22); } }, // Twist, quick and sly
    t => { syl(t, .3, 300, 280, 'triangle', 420, 700, .2); syl(t + .38, .13, 340, 330, 'triangle', 420, 700, .17); syl(t + .55, .42, 330, 270, 'triangle', 420, 700, .2); }, // Index
    t => { for (let i = 0; i < 4; i++) syl(t + i * .19, .17, 118 - i * 5, 104 - i * 5, 'sawtooth', 380, 760, .34); }, // Hardback, low and wobbly
    t => { for (let i = 0; i < 7; i++) { const p = 640 + (i % 2 ? 120 : 0) + i * 16; syl(t + i * .062, .055, p, p * 1.12, 'square', 900, 2300, .1); } }, // Dogear, all at once
    t => { for (const [d, n] of [[0, 6], [.3, 9]]) for (let i = 0; i < n; i++) syl(t + d + i * .024, .021, 170 + i * 9, 190 + i * 9, 'square', 520, 1150, .3); }, // Blurb
    t => { syl(t, .5, 260, 420, 'sawtooth', 500, 1100, .17); syl(t + .46, .6, 420, 150, 'sawtooth', 640, 1000, .19); }, // Overdue, a yawn
    t => { for (let i = 0; i < 4; i++) { const p = 1250 + (i === 1 ? 260 : i * 40); syl(t + i * .085, .06, p, p * 1.16, 'triangle', 1700, 3000, .15); } }, // Footnote
    t => { for (const [d, l] of [[0, .16], [.24, .13], [.42, .3]]) { syl(t + d, l, 390, 330, 'sawtooth', 850, 1500, .3); syl(t + d, l, 197, 166, 'square', 850, 1500, .1); } }, // Spoiler
  ];
  const tone = (t, f0, f1, len, v, wave = 'triangle') => { const o = c.createOscillator(), g = G(0); o.type = wave; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + len); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .006); g.gain.exponentialRampToValueAtTime(.0008, t + len); o.connect(g); o.start(t); o.stop(t + len + .02); }, puff = (t, len, f0, f1, q, v) => { const g = G(0), b = F('bandpass', f0, q, g), s = hiss(b); b.frequency.setValueAtTime(f0, t); b.frequency.exponentialRampToValueAtTime(f1, t + len); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + len * .35); g.gain.linearRampToValueAtTime(0, t + len); s.stop(t + len + .03); };
  const S = {
    turn: t => { puff(t, .42, 900, 2600, .8, .16); puff(t + .34, .2, 2400, 500, .7, .13); tone(t + .56, 130, 70, .09, .12); }, // paper lifts, crosses, lands
    up: t => { [0, .07, .13, .22].forEach((d, i) => tone(t + d, 300 + i * 70 + R() * 30, 520 + i * 80, .07, .055)); }, // things standing up out of the page
    crack: t => { puff(t, .05, 3000, 1200, .6, .5); tone(t, 210, 60, .16, .4, 'square'); puff(t + .07, .09, 1800, 700, .8, .3); [0, .09, .18, .3].forEach((d, i) => tone(t + .46 + d, [392, 466, 622, 784][i], [392, 466, 622, 784][i], .7, .075)); },
    stamp: t => { tone(t, 170, 62, .12, .4); puff(t, .05, 900, 400, .7, .22); },
    show: t => { const up = root.Party?.HERE === 'home' ? 1.1225 : 1; /* in the island's key */ [0, .1, .2, .34].forEach((d, i) => { const f = [523, 659, 784, 1047][i] * up; tone(t + d, f, f, .6, .09); tone(t + d, f / 2, f / 2, .5, .05); }); },
    whoosh: t => { puff(t, .75, 300, 1500, .6, .2); puff(t + .3, .7, 1600, 420, .5, .12); }, // a curtain of clouds, water or leaves
    plop: t => { tone(t, 260, 760, .07, .16, 'sine'); puff(t + .02, .16, 1500, 600, .8, .1); tone(t + .13, 420, 980, .05, .06, 'sine'); },
    rustle: t => { for (let i = 0; i < 5; i++) puff(t + i * .055 + R() * .02, .09, 2600 + R() * 1400, 1700, .9, .085 - i * .012); },
    whale: t => { tone(t, 150, 92, .9, .16, 'sine'); tone(t + .75, 96, 210, 1.1, .13, 'sine'); tone(t + 1.75, 205, 120, .8, .08, 'sine'); puff(t, .5, 900, 2600, .7, .06); },
    star: t => { [1319, 1760, 2093, 2637].forEach((f, i) => tone(t + i * .055, f, f, .5, .03, 'sine')); puff(t, .5, 5200, 2200, 1.2, .03); },
    tick: t => tone(t, 620, 520, .05, .07), knock: t => { tone(t, 240, 120, .08, .24); tone(t + .12, 230, 110, .08, .2); },
  };
  /* And the same eight in a word, at most .4 s long: for the picker and their signature move. */
  const CHIRP = [
    t => { syl(t, .1, 300, 345, 'sawtooth', ...VOW[1], .15); syl(t + .14, .22, 430, 350, 'sawtooth', ...VOW[0], .17); }, // Twist: mm-hm
    t => { syl(t, .13, 350, 335, 'triangle', 420, 700, .11); syl(t + .18, .2, 430, 350, 'triangle', 420, 700, .125); }, // Index: hoo-HOO
    t => { puff(t, .09, 1400, 2600, 1.4, .16); syl(t + .11, .27, 190, 116, 'sawtooth', 420, 820, .34); }, // Hardback: sniff, aww
    t => { puff(t, .035, 4200, 1800, .9, .34); for (let i = 0; i < 8; i++) syl(t + .09 + i * .032, .028, 150 - i * 5, 118 - i * 4, 'square', 620, 1500, .2); }, // Dogear: snap, and a tongue out
    t => { for (let i = 0; i < 5; i++) syl(t + i * .022, .019, 150 + i * 6, 165 + i * 6, 'square', 480, 1000, .26); syl(t + .15, .2, 210, 330, 'square', 560, 1250, .2); }, // Blurb: ribbit
    t => { tone(t, 1250, 1720, .15, .1, 'sine'); tone(t + .17, 1700, 1280, .2, .1, 'sine'); puff(t, .34, 2600, 2300, 3, .02); }, // Overdue: whistles, looking elsewhere
    t => { syl(t, .06, 1500, 1980, 'triangle', 1800, 3100, .18); tone(t + .09, 1760, 1760, .28, .06, 'sine'); tone(t + .09, 2637, 2637, .22, .035, 'sine'); }, // Footnote: eep, and a small bright idea
    t => { syl(t, .3, 420, 300, 'sawtooth', 900, 1650, .36); syl(t, .3, 212, 150, 'square', 900, 1650, .13); puff(t, .07, 1800, 900, .8, .1); }, // Spoiler: HONK
  ];
  const play = f => { if (on && c?.state === 'running' && !document.hidden) try { f(c.currentTime + .01); } catch { } };
  let lent = false; root.Tune = { get on() { return on; }, get lent() { return lent; }, /* sound for one occasion, without writing it down as a wish */ loan(v) { let q; try { q = localStorage[KEY]; } catch { } if (v ? on || q : !lent) return; lent = v; on = v; if (on) wake(); else c?.suspend(); fns.forEach(f => f()); }, hush() { let said; try { said = localStorage[KEY]; } catch { } if (said || !on) return; on = false; c?.suspend(); fns.forEach(f => f()); }, // in company, and nobody has asked for sound: stay quiet, because microphones are open
     play(k) { S[k] && play(S[k]); }, voice(k) { if (VOICE[k]) { play(VOICE[k]); root.Music?.dip(1); } }, /* one short word from creature k */ chirp(k) { if (CHIRP[k]) { play(CHIRP[k]); root.Music?.dip(.6); } }, sea() { want = true; if (c) shore(); }, flip() { on = !on; lent = false; try { localStorage[KEY] = on ? 'on' : 'off'; } catch { } if (on) wake(); else c?.suspend(); fns.forEach(f => f()); }, onflip(f) { fns.add(f); f(); }, wake,
    // the little loudspeaker that turns it all off
    button(b) { this.onflip(() => { b.style.setProperty('--s', root.UI.sign(on ? 'loud' : 'mute')); b.setAttribute('aria-pressed', on); b.setAttribute('aria-label', on ? 'Sound is on. Turn it off' : 'Sound is off. Turn it on'); b.title = on ? 'Sound on' : 'Sound off'; }); b.onclick = () => this.flip(); } };
  for (const e of ['pointerdown', 'pointerup', 'click', 'keydown']) addEventListener(e, wake, true); document.addEventListener('visibilitychange', () => { if (!c) return; document.hidden ? c.suspend() : on && c.resume(); });
})(window);

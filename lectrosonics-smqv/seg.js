/* Six-digit segment display and working copy of the Lectrosonics transmitters with AUDIO, FREQ, UP and DOWN buttons, shared by the SMQV and the WM.
   The shape of every letter is read from the display pictures in the manuals. */
const SEGS = { 0: 'abcdef', 1: 'bc', 2: 'abged', 3: 'abgcd', 4: 'fgbc', 5: 'afgcd', 6: 'afgedc', 7: 'abc', 8: 'abcdefg', 9: 'abcdfg', A: 'abcefg', b: 'cdefg', C: 'adef', c: 'deg', d: 'bcdeg', E: 'adefg', F: 'aefg', f: 'aefg', H: 'bcefg', I: 'bc', L: 'def', n: 'ceg', O: 'abcdef', o: 'cdeg', P: 'abefg', r: 'eg', S: 'afgcd', t: 'defg', u: 'cde', U: 'bcdef', h: 'cefg', y: 'bcdfg', '-': 'g', ' ': '' };
function SEG_DRAW(c, W, H, vm) {
  c.fillStyle = vm.bg; c.fillRect(0, 0, W, H); if (vm.off) return;
  if (vm.plain) { c.fillStyle = vm.ink; c.font = '500 ' + Math.round(H * .4) + 'px "Barlow Semi Condensed", Arial, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(vm.v, W / 2, H / 2); c.textAlign = 'left'; return; }
  const n = 6, p = W * .965 / n, x0 = W * .02, w = p * .68, h = H * .74, y0 = H * .13, t = H * .055, g = t * .32, v = String(vm.v).padEnd(6), sk = -.0;
  c.fillStyle = vm.ink; const poly = L => { c.beginPath(); L.forEach(([x, y], i) => c[i ? 'lineTo' : 'moveTo'](x, y)); c.fill(); };
  for (let i = 0; i < n; i++) { const x = x0 + i * p + p * .1, on = SEGS[v[i]] ?? '', m = y0 + h / 2, b = y0 + h, hz = y => { const k = t / 2; poly([[x + g, y], [x + g + k, y - k], [x + w - g - k, y - k], [x + w - g, y], [x + w - g - k, y + k], [x + g + k, y + k]]); }, vt = (X, a, z) => { const k = t / 2; poly([[X, a + g], [X + k, a + g + k], [X + k, z - g - k], [X, z - g], [X - k, z - g - k], [X - k, a + g + k]]); };
    if (on.includes('a')) hz(y0); if (on.includes('g')) hz(m); if (on.includes('d')) hz(b); if (on.includes('f')) vt(x, y0, m); if (on.includes('e')) vt(x, m, b); if (on.includes('b')) vt(x + w, y0, m); if (on.includes('c')) vt(x + w, m, b);
    if (vm.dp && vm.dp.includes(i)) c.fillRect(x + w + (p - w) / 2 - t * .5, b - t * .5, t, t); }
}
/* CFG: { doc, ink, bg, base (MHz), q (steps of 25 kHz), lo, hi, setU, setD: setup lists, boot: screens, state, battAuto, T: texts } ; setup item: { id, n, p, t, o: [[display, words, plain?]], d } */
const SEGR = [35, 50, 70, 100, 120, 150], SEGHEX = q => Math.floor(q / 4).toString(16).toUpperCase().padStart(2, '0');
const SEGMHZ = (S, C) => ({ v: ((C.base * 1000 + S.q * 25)).toFixed(0).padStart(6, '0'), dp: [2] }), SEGAUD = S => ({ v: 'Aud' + String(S.gain).padStart(3) });
function SEGSim(C) {
  const T = C.T, S = { on: 1, rf: 1, sc: 'aud', gain: 12, lf: 0, q: C.q, lock: 0, setup: null, i: 0, v: {}, mute: 0, tick: 0, lv: -20, msg: null, ...(C.state || {}) }; [...C.setU, ...C.setD].forEach(e => S.v[e.id] = e.d || 0);
  let say = T.home; const step = () => (C.setU.some(e => e.id == 'stp') && S.v.stp == 1 ? 1 : 4), muteOn = () => S.v.at === 0 && C.setD.some(e => e.id == 'at');
  const seq = (L, then) => { S.msg = { L, i: 0, n: L[0][1], then }; }, flash = (v, n = 6) => seq([[v, n]]), cur = () => (S.setup == 'u' ? C.setU : C.setD)[S.i];
  const tell = () => { const e = cur(), o = e.o[S.v[e.id]]; say = [e.n + ': ' + o[1], e.t, e.p]; }, off = () => { S.on = 0; S.setup = null; S.mute = 0; };
  const scr = () => { say = { aud: ['Input gain: ' + S.gain + ' dB', ...T.aud], lf: ['Low frequency roll-off: ' + SEGR[S.lf] + ' Hz', ...T.lf], mhz: [((C.base * 1000 + S.q * 25) / 1000).toFixed(3) + ' MHz', ...T.mhz], hex: ['Hex code ' + SEGHEX(S.q), ...T.hex], rf: T.standby, mute: ['Audio ' + (S.mute ? 'muted' : 'on'), ...(T.mute || [])] }[S.sc]; };
  const start = () => { S.on = 1; S.rf = 1; S.setup = null; S.sc = muteOn() ? 'mute' : 'aud'; seq([[{ v: 'On   1', dp: [2, 3, 4] }, 4], [{ v: 'On   2', dp: [2, 3, 4] }, 4], [{ v: 'On   3', dp: [2, 3, 4] }, 4], ...C.boot(S).map(b => [b, 5])]); say = T.on; };
  function act(a) {
    if (a == 'batt') { const was = S.on; S.lock = 0; S.msg = null; if (C.battAuto || !was) { say = was ? T.battOn : T.battOff; S.setup = null; return; } off(); S.dead = 1; return say = T.battOn; }
    if (!S.on) { if (a == 'af') { if (S.dead && S.v.pb === C.pbOn) { S.dead = 0; return start(); } S.dead = 0; S.on = 1; S.rf = 0; S.sc = 'rf'; return scr(); } S.dead = 0; if (a == 'afL') return start(); if (a == 'uaf' || a == 'daf') { S.on = 1; S.rf = 0; S.setup = a[0]; S.i = 0; return tell(); } return say = T.off; }
    if (S.msg) { S.msg = null; if (!S.on) return; }
    if (a == 'uaf' || a == 'daf') return say = T.offFirst;
    if (S.setup) { const L = S.setup == 'u' ? C.setU : C.setD; if (a == 'audio' || a == 'freq' && C.freqSteps) { S.i = (S.i + 1) % L.length; return tell(); } if (a == 'up' || a == 'dn') { const e = cur(), n = e.o.length; S.v[e.id] = (S.v[e.id] + (a == 'up' ? 1 : n - 1)) % n; if (e.id == 'stp' && S.v.stp == 0) S.q -= S.q % 4; return tell(); } if (a == 'af' || a == 'afL') { off(); return say = T.setOff; } return say = T.setHelp; }
    if (a == 'lk') { if (S.lock) { flash({ v: '   Loc' }); return say = T.locked; } return seq([['unLoc3', 4], ['unLoc2', 4], ['unLoc1', 4], ['   Loc', 7]].map(([v, n]) => [{ v }, n]), () => { S.lock = 1; }), say = T.lock; }
    if (a == 'afL') { if (S.lock) { flash({ v: '   Loc' }); return say = T.locked; } seq([3, 2, 1].map(n => [{ v: 'OFF  ' + n, dp: [2, 3, 4] }, 4]), () => { off(); say = T.off; }); return say = T.goOff; }
    if (a == 'af') { if (S.lock) { flash({ v: '   Loc' }); return say = T.locked; } if (!S.rf && C.tapOff) { off(); return say = T.saved; } flash({ v: 'OFF  3', dp: [2, 3, 4] }, 4); return say = T.tooShort; }
    if (a == 'audio') { if (muteOn() && S.rf) { if (S.sc == 'mute' || S.sc == 'aud') S.mute ^= 1; S.sc = 'mute'; return scr(); } S.sc = S.sc == 'aud' ? 'lf' : 'aud'; return scr(); }
    if (a == 'freq') { S.sc = S.sc == 'mhz' ? 'hex' : 'mhz'; return scr(); }
    if (S.lock) { flash({ v: '   Loc' }); return say = T.locked; }
    if (a == 'up' || a == 'dn') { flash({ v: 'Hold' }); return say = T.hold; }
    const d = a.endsWith('up') ? 1 : -1; if (a[0] == 'a') { if (S.sc != 'lf' || muteOn() && S.rf) S.sc = 'aud'; if (S.sc == 'aud') S.gain = Math.max(0, Math.min(44, S.gain + d)); else S.lf = Math.max(0, Math.min(5, S.lf + d)); return scr(); }
    if (a[0] == 'f') { if (S.sc != 'hex') S.sc = 'mhz'; const m = 1024, t = step(); S.q = (S.q + d * t + m) % m; if (t == 4) S.q -= S.q % 4; return scr(); }
  }
  function vm() { const b = { ink: C.ink, bg: C.bg }; if (S.msg) return { ...b, ...S.msg.L[S.msg.i][0] }; if (!S.on) return { ...b, off: 1, v: 'off' }; if (S.setup) { const o = cur().o[S.v[cur().id]]; return { ...b, v: o[0], plain: o[2] }; } return { ...b, ...{ aud: SEGAUD(S), lf: { v: 'LF ' + String(SEGR[S.lf]).padStart(3) }, mhz: SEGMHZ(S, C), hex: { v: 'CH  ' + SEGHEX(S.q) }, rf: { v: 'rF OFF' }, mute: { v: S.mute ? 'Au oFF' : 'Au  on' } }[S.sc] }; }
  function go(id) { S.msg = null; S.lock = 0; const u = C.setU.findIndex(e => e.id == id), d = C.setD.findIndex(e => e.id == id); if (u >= 0 || d >= 0) { S.on = 1; S.rf = 0; S.setup = u >= 0 ? 'u' : 'd'; S.i = Math.max(u, d); return tell(); } S.setup = null; if (id == 'off') { off(); return say = T.off; } if (id == 'lock') { S.on = 1; S.rf = 1; return act('lk'); } S.on = 1; S.rf = id == 'rf' ? 0 : 1; S.sc = { gain: 'aud', roll: 'lf', freq: 'mhz', hex: 'hex', rf: 'rf' }[id] || 'aud'; scr(); if (!id || id == 'home') say = T.home; }
  const voice = () => { S.tick++; const w = [-9, -6, -2, 0, -3, -8, -5, -1, -4, -12, -7, -3, 1, -2, -10, -14][Math.floor(S.tick / 2) % 16]; S.lv = Math.max(-44, Math.min(14, w + S.gain - 12)); };
  const leds = () => { const v = S.lv, st = S.on && !S.setup; if (S.msg && /^On/.test(S.msg.L[S.msg.i][0].v)) { const c = S.msg.i < 2 ? 'r' : 'g'; return { batt: c, m20: c, m10: c }; } return { batt: S.on ? 'g' : '', m20: st ? v > 0 ? 'r' : v > -20 ? 'g' : '' : '', m10: st ? v > 10 ? 'r' : v > -10 ? 'g' : '' : '' }; }; voice(); scr(); say = T.home;
  const sh = LXShell({ doc: C.doc, W: 6, H: 1, key: 'tx', draw: SEG_DRAW, vm, act, go, say: () => say, leds, tick() { voice(); const m = S.msg; if (m && !--m.n) { if (++m.i < m.L.length) m.n = m.L[m.i][1]; else { S.msg = null; if (m.then) m.then(); } } } });
  window.SIM = { S, P: Object.fromEntries(['home', 'gain', 'roll', 'freq', 'hex', 'rf', 'lock', 'off', ...C.setU.map(e => e.id), ...C.setD.map(e => e.id)].map(k => [k, 1])), act: sh.act, vm, go };
}
const SEGTABS = (C, run) => [{ n: 'Running', p: run.p, items: run.items }, { n: 'UP arrow setup', p: C.pU, items: C.setU }, { n: 'DOWN arrow setup', p: C.pD, items: C.setD }].map(g => g.items == run.items ? g : ({ ...g, items: g.items.map(e => ({ n: e.n, p: [e.p].flat(), what: e.t, go: e.id, opts: e.o.map(o => o[0].replace(/ +/g, ' ').trim() + (o[1] && o[1] != o[0] ? ' = ' + o[1] : '')).join(', ') })) }));
/* The control panel. a: what TXModel gives. o: { w, h, at: [x, y] mm on the case, turn: 1 reads upwards, -1 reads downwards, label, ink, key: r, keys, leds, texts: [text, height, x, y], lines, lcd: [x, y, w, h], logo: [x, y, r, h, color], rest } ; mm from the middle of the panel */
function SEGPanel(a, o) {
  const { k, T, s, P, Lx, root, part, Z } = a, { rb, cy, rg, bx, put } = P, g = new T.Group; put(k.face(root, 'left', 0, 0, Z * s), g, o.at[0], o.at[1], 0); const LAB = P.dark(o.label, .7, { reflectivity: .1 }); if (o.under) o.under(g); put(g, rb(o.w + .5, o.h + .5, .1, 2.1, P.dark('#0b0b0c', .8)), 0, 0, 0); put(g, rb(o.w, o.h, .28, o.r || 1.9, LAB, .1), 0, 0, .02);
  const up = o.turn * Math.PI / 2, m0 = P.ink(o.ink); m0.side = T.DoubleSide; const tx = (G, t, h, x, y, z = .33, c = o.ink) => { const m = P.text(t, h, { color: c, w: 600 }); m.rotation.z = up; put(G, m, x, y, z); };
  o.texts.forEach(([t, h, x, y]) => tx(g, t, h, x, y)); (o.lines || []).forEach(L => { for (let i = 1; i < L.length; i++) { const [x, y] = L[i - 1], [X, Y] = L[i], b = P.flat(bx(Math.hypot(X - x, Y - y) + .13, .15, .02, m0)); b.rotation.z = Math.atan2(Y - y, X - x); put(g, b, (x + X) / 2, (y + Y) / 2, .33); } });
  const WH = k.mat(o.white || '#f1f2f2', { roughness: .55 }), arrow = d => { const m = P.ink(o.blue || '#0a49c8'); m.side = T.DoubleSide; return P.flat(k.mesh(new T.ShapeGeometry(P.shape([[-2.1, 0], [-.2, 1.65], [-.2, .9], [2, .9], [2, -.9], [-.2, -.9], [-.2, -1.65]].map(([x, y]) => [d * x, y]))), m)); };
  o.keys.forEach(([id, x, y, t]) => { const G = new T.Group; G.add(cy(o.key, .22, WH)); if (typeof t == 'number') put(G, arrow(t), 0, 0, .24); else tx(G, t, o.kt || 1.9, 0, 0, .24, '#15171a'); part(id, G, 3.4, { press: .12 }); put(g, G, x, y, .28); });
  const col = { g: o.green || '#a7e01c', r: '#f02a20' }; o.leds.forEach(([id, x, y, on, off = '#101112']) => { const c0 = cy(o.lr || 1, .22, k.mat(off, { roughness: .3 })), G = new T.Group; G.add(c0); part(id, G, 3); put(g, G, x, y, .28); P.lit.push(l => { const m = c0.material, c = col[l[on]] || off; m.color.copy(P.C(c)); if (c != off) m.color.multiplyScalar(.3); if (m.emissive) m.emissive.copy(P.C(c == off ? '#000000' : c)).multiplyScalar(.62); }); });
  { const [x, y, r, h, c] = o.logo, G = new T.Group; G.rotation.z = up; G.add(Lx.logo(r, h, c, o.label)); put(g, G, x, y, .3); }
  { const [x, y, w, h] = o.lcd, G = new T.Group; G.rotation.z = up; G.add(rb(h, w, .1, .15, k.mat(o.glass, { roughness: .25 }))); put(G, k.screen(h * .97 * s, w * .94 * s, 640, (c, W, H, st) => SEG_DRAW(c, W, H, st.tx || o.rest)), 0, 0, .12); part('lcd', G, 3.6); put(g, G, x, y, .29); }
  P.finish(root); const upd = l => P.lit.forEach(f => f(l || {}, {})); upd({ batt: 'g' }); k.screens.push(t => { if (t?.led) upd(t.led); });
}

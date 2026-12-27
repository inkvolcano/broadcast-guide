/* Lawo vsmLBP button panels and vsmENC 17: 3D models and the Guide() call. Text is in content.js. Scale: 1/40 unit per mm.
   Front positions are measured on Lawo's front photos, scaled with the sizes in the manual; the back follows its rear drawing. */
{
const U = 1 / 40, CFG = {
  l8: { w: 258, h: 43.7, c: 8, r: 1, x: 27.4, y: 9.5 }, l17: { w: 483, h: 43.7, c: 17, r: 1, x: 25.6, y: 9.5 }, l16e: { w: 483, h: 43.7, c: 17, r: 1, x: 25.6, y: 9.5, e: 1 }, l24: { w: 258, h: 88, c: 8, r: 3, x: 27.4, y: 7.6 },
  l34: { w: 483, h: 88, c: 17, r: 2, x: 25.6, y: 19.7 }, l33e: { w: 483, h: 88, c: 17, r: 2, x: 25.6, y: 19.7, e: 1 }, l51: { w: 483, h: 88, c: 17, r: 3, x: 25.6, y: 7.8 }, l50e: { w: 483, h: 88, c: 17, r: 3, x: 25.6, y: 7.8, e: 1 },
  l32: { w: 256, h: 151, c: 8, r: 4, x: 26.4, y: 18, dt: 1 }, l31e: { w: 256, h: 151, c: 8, r: 4, x: 26.4, y: 18, dt: 1, e: 1 },
  l42: { w: 483, h: 43.7, c: 21, r: 2, x: 28.2, y: 2.7, k: 1 }, l41e: { w: 483, h: 43.7, c: 21, r: 2, x: 28.2, y: 2.7, k: 1, e: 1 }, l84: { w: 483, h: 87.2, c: 21, r: 4, x: 28.2, y: 5.5, k: 1 }, l83e: { w: 483, h: 87.2, c: 21, r: 4, x: 28.2, y: 5.5, k: 1, e: 1 }, enc: { w: 483, h: 43.7 } };
const rg = (a, n, m) => Array.from({ length: m - n + 1 }, (_, i) => a + (n + i)), C = (n, m) => rg('C', n, m), M = (n, m) => rg('M', n, m), ESC = 'E', NEXT = 'N', G0 = '0';
/* what the buttons show in Lawo's photos, row by row: C camera, M monitor, R camera over monitor, E Escape, N Next, S Shift, T Take, G gain, V volume, 0 dark, 1 lit without a readable text, K knob */
const LAY = {
  l8: [['C1', ...M(2, 8)]], l17: [[...C(1, 6), ...M(1, 9), 'T', ESC]], l16e: [[...C(1, 6), ...M(1, 8), ESC, 'V', 'K']], l24: [M(1, 8), [...C(1, 7), NEXT], [...C(8, 14), ESC]],
  l34: [[...C(1, 8), ESC, ...M(1, 8)], [...C(9, 16), G0, ...M(9, 15), 'G']], l33e: [[...C(1, 8), ESC, ...M(1, 7), 'K'], [...C(9, 16), G0, ...M(8, 14), 'G']],
  l51: [[...C(1, 8), ESC, ...M(1, 8)], [...C(9, 16), G0, ...M(9, 16)], [...C(17, 24), NEXT, ...M(17, 24)]], l50e: [[...C(1, 8), ESC, ...M(1, 7), 'K'], [...C(9, 16), G0, ...M(8, 14), 'G'], [...C(17, 24), G0, 'M15', ...M(17, 22), NEXT]],
  l32: [M(1, 8), C(1, 8), [...C(9, 15), '1'], rg('R', 1, 8)], l31e: [[...M(1, 7), 'K'], [...C(1, 7), '1'], [...C(8, 14), '1'], rg('R', 1, 8)],
  l42: [[...M(1, 20), ESC], [...C(1, 20), NEXT]], l41e: [[...M(1, 20), 'K'], [...C(1, 20), 'G']],
  l84: [[0, ESC], [1, G0], [2, 'S'], [3, NEXT]].map(([i, q]) => [...C(10 * i + 1, 10 * i + 10), q, ...M(10 * i + 1, 10 * i + 10)]), l83e: [[0, 'K'], [1, 'G'], [2, ESC], [3, NEXT]].map(([i, q]) => [...C(10 * i + 1, 10 * i + 10), ...M(10 * i + 1, 10 * i + 10), q]) };
const PID = { C: 'b-cam', M: 'b-mon', R: 'b-rt', E: 'b-esc', N: 'b-next', S: 'b-shift', T: 'b-take', G: 'b-par', V: 'b-par', 0: 'b-off', 1: 'b-lit' };

function build(k, id) {
  const b = BehringerParts(k, U, .32), { S, pl, metal, T } = b, c = CFG[id]; b.light();
  const v = VsmGear(k, b, c.w, c.h), run = v.run, INK = '#26282b', HB = '#7c8082';
  if (c.dt) return desk();
  v.body({ d: id == 'enc' ? 47 : 43, hw: c.w == 258 ? 222 : 440 });
  v.name();
  id == 'enc' ? enc() : grid(v.F);
  const X = v.x, two = c.h > 60, ys = two ? 45 : 29, L3 = id == 'enc';
  if (L3) {
    v.txt([['1', X(48), 4.6], ['2', X(43), 4.6], ['3', X(38), 4.6], ['Status LEDs', X(43), 14.6, 2], ['12VDC', X(71.7), 18.6], ['-  +  -  +', X(71.7), 4, 2], ['RS-422', X(63.5), 38.6]], HB);
    v.leds([['e-l1', X(48), '#ff9a1e'], ['e-l2', X(43), '#ffd83a'], ['e-l3', X(38), '#3fe25a']], 9); v.R.one('r-12', X(71.7), 11, v.phx(4), { zoom: 5 }); v.R.many('r-ser', [[X(72), 29], [X(55), 29]], v.rj(), { zoom: 5 });
  } else {
    v.txt([['LAN', X(10.5), 22.6], ['1    2    3    4    5', X(52), 4.4], ['Status LEDs', X(52), 14.4, 2], ['O2  -  O1  -  I2  -  I1  -', X(129), 4, 2], ['GPI/O', X(129), 16.6], ['-  +  -  +', X(163), 4, 2], ['12VDC', X(163), 16.6], ['RS-422 for accessories only', X(128.5), ys + 9.4]], HB);
    v.leds([['r-l1', X(60.8), '#3d7bff'], ['r-l2', X(56.4), '#3d7bff'], ['r-l3', X(52), '#3fe25a'], ['r-l4', X(47.6), '#3fe25a'], ['r-l5', X(43.2), '#ff9a1e']]);
    v.R.one('r-lan', X(10.5), 12.6, v.rj(), { zoom: 5 }); v.R.one('r-gpio', X(129), 10, v.phx(8), { zoom: 5 }); v.R.one('r-12', X(163), 10, v.phx(4), { zoom: 5 }); v.R.many('r-ser', [[X(137), ys], [X(120), ys]], v.rj(), { zoom: 5 });
  }

  /* ---- grid of display buttons ---- */
  function grid(F) {
    const px = c.k ? 20.32 : 25.4, py = c.k ? 19.05 : 24.13, bw = c.k ? 19 : 24.5, bh = c.k ? 18 : 23.5, sw = c.k ? 12.78 : 17.26, sh = c.k ? 8.3 : 12.14, D = 6, lay = LAY[id], at = (i, j) => [c.x + (i + .5) * px, c.y + (j + .5) * py], w = c.c * px, h = c.r * py;
    const BZ = pl('#101112'), cut = c.e ? [[w, 0], [w - px, 0], [w - px, py], [w, py]] : 0;
    /* black opening behind the keys, stepped where the knob sits */
    if (cut) { F.put(b.box(w - px + .4, h + .4, .5, BZ), c.x + (w - px) / 2, c.y + h / 2); if (c.r > 1) F.put(b.box(px, h - py + .4, .5, BZ), c.x + w - px / 2, c.y + py + (h - py) / 2); } else F.put(b.box(w + .4, h + .4, .5, BZ), c.x + w / 2, c.y + h / 2);
    /* all display contents in one picture; every key takes its own tile from it */
    const Q = c.k ? [128, 83] : [128, 90], map = b.tex(c.c * Q[0], c.r * Q[1], g => lay.forEach((r, j) => r.forEach((q, i) => { g.save(); g.translate(i * Q[0], j * Q[1]); g.beginPath(); g.rect(0, 0, ...Q); g.clip(); tile(g, q, ...Q); g.restore(); }))), mat = new T.MeshBasicMaterial({ map, toneMapped: false, color: new T.Color(.92, .92, .92) });
    const scr = (i, j) => { const g = new T.PlaneGeometry(sw * U, sh * U), a = g.attributes.uv; for (let n = 0; n < 4; n++) a.setXY(n, (i + .01 + a.getX(n) * .98) / c.c, 1 - (j + 1 - .01 - a.getY(n) * .98) / c.r); return { ...S({ geometry: g, material: mat }, D + .1), ink: 1 }; };
    lay.forEach((r, j) => r.forEach((q, i) => { const [x, y] = at(i, j); if (q == 'K') return knob(F, x, y);
      F.one(PID[q[0]], x, y, [S(b.rbox(bw, bh, D, 1.2, pl(c.k ? '#5a5b58' : '#2b2c2d'), 1.1)), S(b.frame(sw + 1.8, sh + 1.8, .5, .9, .6, pl(c.k ? '#4a4b48' : '#1b1c1d')), D - .1), scr(i, j)], { press: .02, zoom: 5 }); }));
    const sc = { l8: [[38.6, 218], [4.3, 39.4]], l24: [[38.6, 218], [4.2, 83.4]], l17: [[40.4, 241.5, 442], [4.3, 39.4]], l16e: [[40.4, 241.5, 442], [4.3, 39.4]], l34: [[40.4, 241.5, 442], [16.3, 72.7]], l33e: [[40.4, 241.5, 442], [16.3, 72.7]], l51: [[40.4, 241.5, 442], [4.2, 83.4]], l50e: [[40.4, 241.5, 442], [4.2, 83.4]] }[id];
    if (sc) v.torx(F, sc[0].flatMap(x => sc[1].map(y => [x, y])));
  }
  function knob(F, x, y) {
    const r = c.k ? 9 : 10, h = 6 + 15.5, B = metal('#8f9394', .32, .85); F.one('knob', x, y, [...b.cap(r, r * .985, h, 0).map(l => ({ ...l, mat: B })), S(b.ring(r * .97, r * .9, .5, metal('#b7baba', .25)), h - .2), S(b.cyl(r * .9, .25, metal('#a3a7a8', .28)), h), S(b.cyl(3.2, 1, pl('#141516')))], { turn: 1, zoom: 5 });
  }
  /* contents of one display */
  function tile(g, q, w, h) {
    if (q == 'K') return;
    const t = q[0], n = q.slice(1), col = { C: c.k ? '#ee6cf2' : '#9a63f7', M: c.k ? '#17d877' : '#17e63c', R: '#33a6ff', E: c.k ? '#ffb01f' : '#ff8d1c', N: c.k ? '#ffb01f' : '#ff7a22', S: '#ffb01f', T: '#7b7d7b', G: { l83e: '#3fb0ff', l41e: '#ff4a48' }[id] || '#ffb52a', V: '#ffd420', 0: '#83857f', 1: '#ffa268' }[t];
    const z = g.createRadialGradient(w / 2, h / 2, h * .2, w / 2, h / 2, w * .72); z.addColorStop(0, col); z.addColorStop(1, '#' + new T.Color(col).multiplyScalar(.72).getHexString()); g.fillStyle = z; g.fillRect(0, 0, w, h);
    const I = t == 'T' ? '#4c4e4c' : 'rgba(18,10,24,.86)', s = (a, x, y, p, f = I) => { g.fillStyle = f; g.font = `500 ${p}px Barlow, Arial, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(a, x, y, w * .94); }, bars = () => { g.fillStyle = I; g.fillRect(4, 6, w - 8, 3); g.fillRect(4, h - 9, w - 8, 3); };
    if (t == 'C' || t == 'M') { const a = t == 'C' ? 'CAM' : 'MON'; if (n > 9) { s(a, w / 2, h * .32, 36); s(n, w / 2, h * .7, 36); } else s(a + ' ' + n, w / 2, h / 2 + 2, 36); }
    else if (t == 'E' || t == 'N' || t == 'S' || t == 'T') { bars(); s({ E: 'Escape', N: 'Next', S: 'Shift', T: 'Take' }[t], w / 2, h / 2 + 2, 35); }
    else if (t == 'R') { s('CAM 1', w / 2, h * .2, 26); g.fillStyle = I; g.fillRect(0, h * .37, w, h * .26); g.fillStyle = col; g.beginPath(); g.moveTo(w / 2 - 9, h * .42); g.lineTo(w / 2 + 9, h * .42); g.lineTo(w / 2, h * .58); g.fill(); s('MON ' + n, w / 2, h * .83, 26); }
    else if ((t == 'G' || t == 'V') && !n) { g.fillStyle = I; g.fillRect(3, 5, w - 6, h * .3); s(t == 'V' ? 'Volume' : id == 'l34' || id == 'l33e' ? 'GAIN 1' : 'Gain', w / 2, 5 + h * .16, 24, col); s(t == 'V' ? '0' : '-128.00dB', w / 2, h * .7, t == 'V' ? 34 : 25); }
  }

  /* ---- encoder strip ---- */
  function enc() {
    const F = v.F, xs = run(17, i => 36.3 + 25.4 * i), y = 21.9, x0 = 22.8, x1 = 459.5, hh = 11.5, col = i => i < 5 ? '#4a2cff' : i < 8 ? '#c9ffb4' : i < 12 ? '#ff4545' : i < 14 ? '#c9ffb4' : '#19eca4';
    const sh = b.shapeMesh([...run(17, i => { const a = Math.PI / 2 + i * Math.PI / 16; return [-(x1 - x0) / 2 + hh + Math.cos(a) * hh, Math.sin(a) * hh]; }), ...run(17, i => { const a = -Math.PI / 2 + i * Math.PI / 16; return [(x1 - x0) / 2 - hh + Math.cos(a) * hh, Math.sin(a) * hh]; })], .5, pl('#c9ccca'));
    const cx = (x0 + x1) / 2, m = b.tex(1746, 92, (g, w, h) => { const f = w / (x1 - x0); g.save(); g.beginPath(); g.arc(h / 2, h / 2, h / 2, Math.PI / 2, Math.PI * 1.5); g.arc(w - h / 2, h / 2, h / 2, -Math.PI / 2, Math.PI / 2); g.closePath(); g.clip(); g.fillStyle = '#b9bcba'; g.fillRect(0, 0, w, h); xs.forEach((x, i) => { const X = (x - x0) * f, r = g.createRadialGradient(X, h / 2, 10, X, h / 2, 68); r.addColorStop(0, col(i)); r.addColorStop(.6, col(i)); r.addColorStop(1, col(i) + '00'); g.fillStyle = r; g.fillRect(X - 70, 0, 140, h); }); g.restore(); });
    const pm = new T.Mesh(new T.PlaneGeometry((x1 - x0) * U, 2 * hh * U), new T.MeshBasicMaterial({ map: m, transparent: true, toneMapped: false, color: new T.Color(.9, .9, .9) }));
    F.one('e-light', cx, y, [S(sh), { ...S(pm, .62), ink: 1 }], { zoom: 12 });
    const h = 16, r = 5.6, B = metal('#8f9394', .32, .85); F.many('e-knob', xs.map(x => [x, y]), [...b.cap(r, r * .985, h, 0).map(l => ({ ...l, mat: B })), S(b.ring(r * .97, r * .88, .4, metal('#b7baba', .25)), h - .2), S(b.cyl(r * .88, .2, metal('#a3a7a8', .28)), h)], { turn: 1, zoom: 6, z: .7 });
    v.torx(F, [40.4, 241.5, 442].flatMap(x => [[x, 4.4], [x, 39.3]]));
  }

  /* ---- desktop housing: 256 x 83.6 x 140.6 mm ---- */
  function desk() {
    const ST = pl('#b9bcbd'), SD = metal('#85898a', .55, .55), yb = 81, yf = 25, zb = -70.3, zf = 68, a = Math.atan2(yb - yf, zf - zb), len = Math.hypot(yb - yf, zf - zb), y0 = -41.8;
    const side = b.shape([[zb, 0], [zb, yb - 3], [zf - 1, yf - 3], [zf + 2.3, yf - 6], [zf + 2.3, 3], [zf - .5, 0], [zf - 9, 0], [zf - 11, 9], [zb + 14, 9], [zb + 12, 0]].reverse());
    for (const s of [-1, 1]) { const m = b.extrude(side, 9, SD, .5); m.geometry.rotateY(-Math.PI / 2); v.put(m, s > 0 ? 126.5 : -117.5, y0, 0); }
    /* inside: back wall, floor and the set-back strip under the plate */
    v.put(b.box(236, yb - 12, 2, SD), 0, y0 + (yb - 12) / 2 + 5, zb + 2); v.put(b.box(236, 2, zf - zb - 14, pl('#3b3d3f')), 0, y0 + 9, -4); v.put(b.box(236, yf - 12, 2, SD), 0, y0 + (yf - 12) / 2 + 7, zf - 12);
    for (const s of [-1, 1]) for (const [z, y] of [[-60, 46], [-32, 38], [8, 24], [38, 15]]) { const g = new T.Group(), r = b.cyl(2.6, 1, metal('#5d6163', .4), 2.3), q = b.cyl(1.4, .08, pl('#111')); q.position.z = 1.02 * U; g.add(r, q); g.rotation.y = s * Math.PI / 2; v.put(g, s * 126.5, y0 + y, z); }
    const G = new T.Group(); k.scene.add(G); G.position.set(0, (y0 + (yb + yf) / 2) * U, (zb + zf) / 2 * U); G.rotation.x = -(Math.PI / 2 - a);
    const top = b.extrude(b.shape([[-128, -len / 2 - 2], [128, -len / 2 - 2], [128, len / 2], [-128, len / 2]]), 3, ST, .6); top.position.z = -3 * U; G.add(top); k.part('plate', top, { zoom: 14 });
    c.h = len; const F = v.F = b.panel(G, 'left', c.w, len, 1, 0, 0, .02); v.F.print(233, 9.4, 249, 14.8, '#b9bcbd', (g, L) => L.t('VSM', 241, 12.2, 3.1, '#0f5c96'), 20); grid(F);
  }
}
const VW = (d, dt) => dt ? { front: { n: 'Front', az: -24, el: 32, d, t: [0, 0, 0] }, top: { n: 'Buttons, straight on', az: 0, el: 66, d: d - 1, t: [0, 0, 0] }, side: { n: 'Side', az: -88, el: 6, d, t: [0, 0, 0] } } : { front: { n: 'Front', az: -16, el: 13, d, t: [0, 0, -.4] }, fsq: { n: 'Front, straight on', az: 0, el: 0, d: d - 1.4, t: [0, 0, 0] }, rear: { n: 'Back', az: 164, el: 13, d, t: [0, 0, -.6] }, rsq: { n: 'Back, sockets', az: 180, el: 0, d: Math.min(d, 9), t: [d > 14 ? -3.1 : 0, 0, -1] } };
const E3 = 'Lawo vsmLBP ', T3 = n => `Button panel for Lawo's vsm control system: ${n}.`;
const Mo = (id, n, title, intro) => { const c = CFG[id], d = c.w > 300 ? 16.6 : c.dt ? 12 : 10.5; return { id, n, over: { title, intro, dist: d, floor: c.dt ? -1.05 : -c.h / 80 - .05, views: VW(d, c.dt), modelNote: c.dt ? NOTES.dt : id == 'enc' ? NOTES.enc : NOTES.std, unsure: c.dt ? UNSURE.dt : id == 'enc' ? UNSURE.enc : UNSURE.std } }; };
const all = [
  Mo('l17', 'LBP 17', E3 + '17', T3('17 buttons with a colour display, 1U high')), Mo('l16e', 'LBP 16e', E3 + '16e', T3('16 buttons with a colour display and a knob, 1U high')), Mo('l8', 'LBP 8', E3 + '8', T3('8 buttons with a colour display, half a rack wide and 1U high')),
  Mo('l24', 'LBP 24', E3 + '24', T3('24 buttons with a colour display, half a rack wide and 2U high')), Mo('l34', 'LBP 34', E3 + '34', T3('34 buttons with a colour display, 2U high')), Mo('l33e', 'LBP 33e', E3 + '33e', T3('33 buttons with a colour display and a knob, 2U high')),
  Mo('l51', 'LBP 51', E3 + '51', T3('51 buttons with a colour display, 2U high')), Mo('l50e', 'LBP 50e', E3 + '50e', T3('50 buttons with a colour display and a knob, 2U high')), Mo('l32', 'LBP 32-DT', E3 + '32-DT', T3('32 buttons with a colour display in a desktop housing')),
  Mo('l31e', 'LBP 31e-DT', E3 + '31e-DT', T3('31 buttons with a colour display and a knob in a desktop housing')), Mo('l42', 'LBP 42', E3 + '42', T3('42 small buttons with a colour display, 1U high')), Mo('l41e', 'LBP 41e', E3 + '41e', T3('41 small buttons with a colour display and a knob, 1U high')),
  Mo('l84', 'LBP 84', E3 + '84', T3('84 small buttons with a colour display, 2U high')), Mo('l83e', 'LBP 83e', E3 + '83e', T3('83 small buttons with a colour display and a knob, 2U high')), Mo('enc', 'ENC 17', 'Lawo vsmENC 17', 'Strip of 17 knobs, 1U high, that works together with a vsmLBP button panel.')];
Guide({ maker: 'Lawo', example: 'panel id', manual: MANUAL, sources: SOURCES, center: [0, 0, 0], start: { n: 'Pick a part', what: 'Drag to turn the panel. Tap a button, the knob, a light or a socket to read what it does. Choose another panel with the buttons above.' }, groups: GROUPS, controls: CONTROLS, menus: MENUS, tasks: TASKS, gaps: GAPS, build, ...all[0].over, models: all.map((m, i) => i ? m : { ...m, over: {} }) });
}

/* 3D model of the DOMO Sapphire-BTX with V-lock plates. Millimetres, lying as in the photos of the guide: battery plate up (+y),
   display panel to the front (+z), bottom panel (SDI) to the right (+x), top panel (antenna) to the left (-x), data panel at the back (-z).
   Housing 155 x 95 x 33 mm (page 1-1). Places of the parts measured in the straight photos on pages 3-4 to 3-7; battery plate from the photos in the datasheet. */
function SapphireModel(k) {
  const s = .055, B = PrismBits(k, s), { P, line, dot, poly, tx, G, rb, cy, rg, bx, put, HOLE } = B, T = k.T, PI = Math.PI, root = new T.Group; k.scene.add(root);
  const L = 77.5, W = 47.5, H = 16.5, BODY = P.dark('#0f1012', .5), PLT = P.dark('#0c0d0e', .62), DK = P.dark('#060607', .7), PATCH = P.dark('#141517', .75), GR = '#a9a8a4', NI = P.NI, GOLD = P.GOLD, BLUE = k.mat('#1f56a8', { roughness: .55 });
  const T_ = (t, h, o = {}) => P.text(t, h, { color: GR, w: 700, ...o });
  /* housing: two shells with a chamfer at both edges */
  const UP = k.face(root, 'top', 0, -H * s, 0); const hs = rb(2 * L, 2 * W, 2 * H, 6, BODY, 2.2); k.part('body', hs, { zoom: 11, el: .35 }); UP.add(hs);
  const F = { d: k.face(root, 'left', 0, 0, W * s), b: k.face(root, 'rear', L * s, 0, 0), t: k.face(root, 'front', -L * s, 0, 0), a: k.face(root, 'right', 0, 0, -W * s) };
  const add = (f, id, o, x, y, z = 0, o2 = {}) => { k.part(id, o, { zoom: 4.6, ...o2 }); put(F[f], o, x, y, z); return o; }, pr = (f, o, x, y, z = .1) => put(F[f], o, x, y, z);
  const scr = (r = 1.7) => { const g = G(cy(r, .3, P.dark('#1b1c1f', .4), { seg: 28 })); for (const a of [0, PI / 2]) { const b = bx(r * 1.3, r * .32, .06, HOLE); b.rotation.z = a + .3; put(g, b, 0, 0, .3); } return g; };
  /* round push-pull connector: nut, shell with latch windows, insert with pins or sockets */
  const hir = (r, n, male, ins, len = 9) => { const g = G(cy(r + 1.1, .9, NI, { seg: 48 })); put(g, rg(r, r - .75, len, NI), 0, 0, .9); put(g, rg(r + .25, r - .5, .8, NI), 0, 0, len - .1); for (let i = 0; i < 4; i++) { const a = PI / 4 + i * PI / 2, w = bx(1.5, .3, 2, HOLE); w.rotation.z = a - PI / 2; put(g, w, Math.cos(a) * r, Math.sin(a) * r, len * .5); } put(g, cy(r - .75, .3, male ? DK : ins), 0, 0, .9); const top = male ? 1.2 : len - 1.6; if (!male) put(g, cy(r - 1.15, len - 2.5, ins, { seg: 40 }), 0, 0, .9); else { put(g, cy(r - 1.6, .6, ins, { seg: 40 }), 0, 0, 1.2); }
    const R = r - 2.55, pts = n == 10 ? [...Array.from({ length: 8 }, (_, i) => [Math.cos(PI / 2 + (i + .5) * PI / 4) * (R + .3), Math.sin(PI / 2 + (i + .5) * PI / 4) * (R + .3)]), [-.95, 0], [.95, 0]] : n == 6 ? [...Array.from({ length: 5 }, (_, i) => [Math.cos(-PI / 2 + (i + .5) * PI * .4) * R, Math.sin(-PI / 2 + (i + .5) * PI * .4) * R]), [0, 0]] : Array.from({ length: 4 }, (_, i) => [Math.cos(PI / 4 + i * PI / 2) * R * .85, Math.sin(PI / 4 + i * PI / 2) * R * .85]);
    for (const [x, y] of pts) male ? put(g, cy(.36, len - 4, GOLD, { seg: 12 }), x, y, 1.8) : put(g, cy(.45, .08, HOLE, { seg: 14 }), x, y, top); return g; };
  const led = (r = 1.5) => { const g = G(rg(r + .3, r, .25, DK)), l = cy(r, .3, P.ink('#5b5a58'), { seg: 28, top: r * .75 }); P.flat(l); g.add(l); g.userData.l = l; return g; };

  /* ---- display panel ---- */
  { const v = G(); for (let i = 0; i < 9; i++) put(v, rb(1.7, 10.2, .12, .5, HOLE), (i - 4) * 3.05, 0, 0); add('d', 'fan', v, -49.8, -5, .02); }
  for (const [x, y] of [[-22.9, 11.3], [-22.9, -6.6], [49.4, 11.3], [49.4, -6.6]]) pr('d', scr(), x, y, 0);
  const btn = (R, r) => G(rg(R, r + .5, .5, P.dark('#4a4b4e', .7)), cy(r + .5, .2, HOLE), cy(r, 1.6, PLT, { top: r * .93, seg: 44 }));
  add('d', 'back', btn(6, 3.7), -16.6, 2.3, 0, { press: .03 });
  { const g = G(line([[-1.6, 0], [2.6, 0], [2.6, 1.3]], .45, GR), poly([[-3.2, 0], [-1.4, .95], [-1.4, -.95]], GR)); pr('d', g, -16.4, -10.8, .06); }
  const joy = btn(8, 5); { const n = 26; for (let i = 0; i < n; i++) { const a = i / n * PI * 2; put(joy, bx(.35, .35, 1, DK), Math.cos(a) * 4.9, Math.sin(a) * 4.9, .5); } } add('d', 'nav', joy, 43.4, 2.1, 0, { press: .03 });
  for (let i = 0; i < 4; i++) { const m = poly([[-1.35, -.95], [1.35, -.95], [0, 1.25]], GR), a = i * PI / 2; m.rotation.z = -a; pr('d', m, 43.4 + Math.sin(a) * 10, 2.1 + Math.cos(a) * 10, .06); }
  const PW = led(), SL = led(), VL = led(1.7);
  { const g = G(P.fr(37.4, 19.8, 1, 1.3, 2, P.dark('#08090a', .4)), rb(36, 18.4, .15, 1, P.dark('#020203', .15))); const m = k.screen(30.5 * s, 15.25 * s, 1024, (c, w, h, st) => { SB_OLED(c, w, h, st); const S = Object.assign({ on: 1, rf: 1 }, st && st.sb); PW.userData.l.material.color.set(S.on ? '#38d66a' : '#5b5a58'); SL.userData.l.material.color.set(!S.on ? '#5b5a58' : S.rf ? '#ffa31a' : '#ff3324'); VL.userData.l.material.color.set(S.on ? '#ff3324' : '#5b5a58'); }); put(g, m, 0, 0, .3); add('d', 'oled', g, 12.8, 2.4, 0, { zoom: 6 }); }
  add('d', 'lpow', PW, 58.2, 8); add('d', 'lstat', SL, 58.2, -4.2); pr('d', T_('POWER', 2.7), 67, 8); pr('d', T_('STATUS', 2.7), 67.2, -4.2);

  /* ---- bottom panel ---- */
  { const g = G(); for (const [x, w] of [[-23.9, 13.8], [-7.7, 13.8], [8.4, 11.8]]) for (const y of [11.9, 8.2, 4.6]) put(g, rb(w, 1.9, .12, .95, HOLE), x, y, 0); add('b', 'vent', g, 0, 0, .02); }
  { const g = G(P.rj45(true)); put(g, P.fr(17.8, 13, 1.4, .9, .4, NI), 0, 0, 0); add('b', 'eth', g, -24, -6); }
  add('b', 'dc', hir(5, 6, true, DK), -3.9, -7.9); add('b', 'audio', hir(5, 6, false, BLUE), 12, -7.9);
  const bnc = () => { const g = G(P.bnc(19)); g.scale.setScalar(.74); return g; };
  add('b', 'sdi', bnc(), 23.1, 6.7, 0, { zoom: 5.2 }); add('b', 'asi', bnc(), 40.2, 6.7, 0, { zoom: 5.2 }); add('b', 'lvid', VL, 31.6, 7.2);
  pr('b', T_('9-36V DC', 2.5), -3.6, .9); pr('b', T_('AUDIO', 2.5), 12, .9); pr('b', T_('12G\nSDI', 2.5), 23.1, -3.2); pr('b', T_('ASI\nOUT', 2.5), 39.2, -3.2);

  /* ---- top panel ---- */
  { const g = G(rb(27, 27, .9, .6, DK)); put(g, rb(26.5, 26.5, 1.8, .5, NI, .2), 0, 0, .9); for (const x of [-9.7, 9.7]) for (const y of [-9.7, 9.7]) { const c = G(cy(3, 3, NI, { top: 2.7, seg: 32 })); put(c, cy(1.5, .1, HOLE, { seg: 6 }), 0, 0, 3); put(g, c, x, y, 2.7); }
    put(g, cy(8.4, 5, NI, { seg: 48 }), 0, 0, 2.7); put(g, rg(7, 5.6, 14, NI), 0, 0, 7.7); for (let i = 0; i < 8; i++) put(g, rg(7.9, 6.9, .65, NI), 0, 0, 10.6 + i * 1.1); put(g, cy(5.6, .4, k.mat('#8b8a86', { metalness: .6, roughness: .5 })), 0, 0, 9); put(g, cy(3.6, 7, P.WHT), 0, 0, 8); put(g, rg(1.5, .8, 2.5, GOLD), 0, 0, 14.6); add('t', 'rfout', g, -22.3, 0, 0, { zoom: 6.4 }); }
  const v90 = (t, x, y) => { const o = T_(t, 2.6); o.rotation.z = -PI / 2; pr('t', o, x, y); }; v90('RF OUT', -4.9, 0); v90('3G/4G\nCTRL', 16.2, -6.6); v90('RF IN', 31.2, -6.3);
  { const g = G(cy(3.7, .8, NI, { seg: 44 })), l = cy(1.7, 1, P.ink('#b4590e'), { top: 1.1 }); put(g, rg(3.3, 2.1, 6.5, NI), 0, 0, .8); put(g, rg(3.45, 3.2, .7, HOLE), 0, 0, 3); put(g, cy(2.1, .2, DK), 0, 0, 1); P.flat(l); put(g, l, 0, 0, 2.2); add('t', 'lctl', g, 16.2, 6.8); }
  add('t', 'rfin', B.sma(), 31.2, 6.4);

  /* ---- data panel ---- */
  { const g = G(rb(31, 26.6, .15, 1, P.dark('#0a0a0b', .4))), W_ = '#d9dadc'; const q = (t, h, x, y, w = 600) => { const o = P.text(t, h, { color: W_, w }); o.geometry.computeBoundingBox(); const b = o.geometry.boundingBox; put(g, o, x + (b.max.x - b.min.x) / 2 / s, y, .22); }; q('DOMO', 4.6, -13.6, 7.6, 700); q('BROADCAST SYSTEMS', 1.25, -13.6, 3.6); q('SAPPHIRE HEVC TX', 1.9, -13.6, -1, 700); q('FREQUENCY: 2000-2700MHz', 1.2, -13.6, -5); q('PART No: SAPPH-BTX-V-200270', 1.2, -13.6, -7); q('SERIAL No:', 1.2, -13.6, -9); add('a', 'label', g, -48.6, 0); }
  { const g = G(rb(38.7, 23, .5, 1.6, P.dark('#0c0d0f', .5), .2)); for (const x of [-16.9, 16.9]) for (const y of [-7.4, 7.6]) put(g, scr(), x, y, .5); pr('a', g, -8.2, -2, 0);
    const w = G(rb(9.4, 13.6, .1, .8, HOLE)), r = rb(7.2, 11.4, 2.2, .6, DK, .3), on = P.text('ON', 1.8, { color: '#e8e8e8' }), of = P.text('OFF', 1.8, { color: '#e8e8e8' }); r.rotation.x = -.13; put(w, r, 0, 0, 0); on.rotation.x = of.rotation.x = -.13; put(w, on, 0, 2.7, 1.98); put(w, of, 0, -2.7, 2.68); add('a', 'power', w, -12.9, -2.6, .5); }
  { const pk = rb(43.6, 15.6, .1, 7.6, P.dark('#030303', .6)); pr('a', pk, 38, -4.8, .02); add('a', 'cam', hir(6, 10, true, P.dark('#1a1a1c', .7), 7), 23.7, -4.8); add('a', 'tally', hir(4.4, 4, false, BLUE, 7), 39.1, -4.8); add('a', 'aux', hir(4.4, 6, true, DK, 7), 54, -4.8); }
  pr('a', T_('CAMERA\nCONTROL', 2.2), 24.3, 9.4); pr('a', T_('TALLY', 2.2), 40, 8.7); pr('a', T_('AUX', 2.2), 55.2, 8.7);

  /* ---- battery plate on top (V-lock). Face: x = right, y = back (-z), z = up ---- */
  const TP = k.face(root, 'top', 0, H * s, 0), pl = G(), X = 69.3, Y = 39;
  put(TP, rb(2 * X + 1.5, 2 * Y + 3, 1.4, 5, DK), 0, 0, -.4);
  pl.add(rb(2 * X, 2 * Y, 13, 6, PLT, 1.6));
  for (let i = 0; i < 9; i++) { const y = -20 + i * 5; put(pl, rb(52, .8, .08, .4, HOLE), 22, y, 12.96); put(pl, rb(26, .8, .08, .4, HOLE), -48, y, 12.96); }
  for (const [x, y, r] of [[-55, 30, .5], [-55, -30, -.5], [46, 30, -.4], [46, -30, .4]]) { const o = P.pl([...B.arc(0, 0, 4.4, .45 * PI, 1.75 * PI, 18), [1.5, 0], [3, 3.5]], .1, HOLE); o.rotation.z = r; put(pl, o, x, y, 12.97); }
  for (const [x, y] of [[-46, 19], [-46, -19], [30, 25], [30, -25]]) put(pl, scr(3), x, y, 12.95);
  /* V-shaped receiver, wide towards the antenna end */
  { const v = [[-29, 17.5], [-16, 17.5], [6, 9.5], [6, -9.5], [-16, -17.5], [-29, -17.5], [-29, -10.5], [-12, -5], [-12, 5], [-29, 10.5]]; put(pl, P.pl(v.slice().reverse(), 5.2, PLT, .8), -2, 0, 12.5); }
  put(pl, bx(3, 8, 2.6, DK), -15, 0, 13);
  for (const y of [36.4, -36.4]) put(pl, rb(19, 5, 6, 2, PLT, 1), 17.5, y, 12.4);
  /* contact block */
  { const g = G(); put(g, rb(14.5, 46, 21.5, 1.2, PLT, .8), 0, 0, 0); put(g, rb(9.5, 41, 3, .8, PLT, .5), -1.5, 0, 21); for (const y of [16, 8, 2, -5, -15]) { const p = cy(1, 2.6, GOLD, { top: .7 }); p.rotation.y = -PI / 2; put(g, p, -7.2, y, 16.8); } for (let i = 0; i < 8; i++) { const r = bx(.5, 1.1, 14, DK); put(g, r, 7.3, -14 + i * 4, 9); } put(pl, g, 62, 0, 0); }
  for (let i = 0; i < 17; i++) put(pl, bx(1.2, 1.4, 8, PLT), -X - .2, -32 + i * 4, 7.5);
  k.part('plate', pl, { zoom: 11, el: .3 }); put(TP, pl, 0, 0, .6);
  /* side patches of the plate, release pin, lever and D-tap */
  for (const [x, w] of [[7, 13], [23.5, 15], [41, 18]]) put(TP, bx(w, .2, 8.4, PATCH), x, -Y - .05, 6.9); for (const [x, w] of [[-10, 26], [9, 11], [18.6, 7]]) put(TP, bx(w, .2, 8.4, PATCH), x, Y + .05, 6.9);
  { const g = G(cy(3.4, 5, PLT, { seg: 36 })); put(g, cy(4.6, 4, PLT, { top: 4.2, seg: 40 }), 0, 0, 5); add('d', 'pin', g, -9.4, H + 7.9, -W + Y + W - Y - 8.6, {}); }
  { const g = G(cy(5.4, 9, PLT, { top: 4.6 })); put(g, rb(9, 5, 11, 2, PLT, 1), 3, 4, 0); k.part('lever', g, { zoom: 5 }); put(TP, g, -60, 26, 11.5); }
  { const g = G(P.holed(P.shape([[-7.8, -5], [7.8, -5], [7.8, 3], [6, 5], [-6, 5], [-7.8, 3]]), [P.rr(12.6, 6.6, 1).reverse()], 1.2, DK, .2), rb(12.6, 6.6, .1, 1, HOLE)); for (const x of [-3.2, 3.2]) { put(g, rg(1.45, .85, .9, GOLD), x, 0, .1); } k.part('dtap', g, { zoom: 5 }); put(F.a, g, 27.5, H + 7.4, -W + Y + .1);
    const m = (t, h, x, y, rot) => { const o = P.text(t, h, { color: '#c9c9c6' }); if (rot) o.rotation.z = -PI / 2; put(F.a, o, x, y, -W + Y + .4); }; m('⊖', 2.4, 15.2, H + 7.2); m('⊕', 2.4, 38, H + 7.2); m('D-TAP\nMAX\n50W', 1.7, 44.4, H + 7.2, 1); put(F.a, bx(12, 8.4, .15, PATCH), 42.6, H + 7.2, -W + Y); put(F.a, bx(5, 8.4, .15, PATCH), 15.4, H + 7.2, -W + Y); }

  /* ---- camera side plate (below) ---- */
  const BT = k.face(root, 'bottom', 0, -H * s, 0), lo = G(); lo.add(rb(2 * X, 2 * Y, 11, 6, PLT, .6)); put(lo, rb(2 * X - 3, 2 * Y - 3, 6.2, 8, PLT, 3), 0, 0, 10.4); k.part('mount', lo, { zoom: 11, el: -.4 }); put(BT, lo);
  { const g = G(rb(36, 6, .1, .4, HOLE)); for (const x of [-15.8, -11.4, -7, -.4, 6.2, 14.8]) put(g, cy(1.3, .1, DK), x, 0, .1); for (const x of [-3.7, 3]) put(g, bx(1.4, 2.2, .3, GOLD), x, -1.6, .1); put(F.b, g, 0, -H - 10.6, -L + X + .1); }
  P.finish(root); P.backlight(k.scene);
}

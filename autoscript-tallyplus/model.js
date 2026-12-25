/* 3D models of the Autoscript TallyPlus (tally) and ClockPlus (clock). Millimetres, 1 mm = .05 units; front = +z.
   Measured in the maker's guide ACC-4980/1: the angled drawings on page 4 are true isometric, the side panels on page 7 are straight views. Sizes follow the table on page 24.
   Digits: outline from page 4, height 57.1 mm (38.1 mm for AM/PM) from page 24. Which segments light for 6, 7 and 9 follows pages 19 and 21. */
const SEG7 = [[[-4.7, 28.5], [14.1, 28.5], [16.7, 26.1], [14.1, 23.6], [-4.7, 23.6], [-7.3, 26.1]], [[17.5, 24], [19.7, 21.2], [16.4, 2.1], [13.6, .3], [11.7, 3], [14.9, 22.1]], [[13, -2], [15.1, -4.8], [11.7, -23.8], [8.8, -25.6], [7.1, -23.1], [10.3, -3.9]], [[5.1, -23.6], [7.7, -26], [5.1, -28.5], [-13.6, -28.5], [-16, -26], [-13.6, -23.6]], [[-13.6, -.1], [-11.7, -2.7], [-15.1, -21.8], [-18, -23.5], [-19.7, -21], [-16.4, -2]], [[-9, 26.1], [-7.1, 23.5], [-10.3, 4.3], [-13.4, 2.7], [-15.1, 5.2], [-11.7, 24.2]], [[9.7, 2.4], [12.1, .1], [9.5, -2.4], [-9.3, -2.4], [-11.9, .1], [-9.3, 2.3]]];
const LIT7 = { 0: 'abcdef', 1: 'bc', 2: 'abged', 3: 'abgcd', 4: 'fgbc', 5: 'afgcd', 6: 'fgedc', 7: 'abc', 8: 'abcdefg', 9: 'abcfg', P: 'abefg', A: 'abcefg', ' ': '' };
function TALLYPLUS(k, id) {
  const T = k.T, s = .05, P = HDParts(k, s), Q = IPParts(k, P), { cy, rg, bx, rb, put, pl, HOLE, NI } = P, all = new T.Group; k.scene.add(all);
  const BODY = P.dark('#33373a', .55), LOW = P.dark('#2a2d30', .6), KEY = P.dark('#54595d', .5), META = k.mat('#a9acae', { metalness: .7, roughness: .4 }), WIN = P.dark('#101213', .35), INK = '#f4f5f5', part = (n, o, q = {}) => k.part(n, o, { zoom: 5, ...q });
  /* plain colours: the kit takes the glow of other materials away when a part is chosen */
  const mat = () => P.ink('#24282a'), glow = (m, on, S) => m.color.copy(P.C(on ? (S.red ? (S.bri ? '#ff3a2c' : '#c9281d') : S.bri ? '#2fe574' : '#1fae55') : '#24282a'));
  const digit = (h, sx, ch) => { const g = new T.Group, f = h / 57, ms = SEG7.map(p => { const m = mat(), o = P.flat(pl(p.map(([x, y]) => [x * f * sx, y * f]), .3, m)); g.add(o); return m; }); k.screens.push(S => { const l = LIT7[ch(S)] || ''; ms.forEach((m, i) => glow(m, l.includes('abcdefg'[i]), S)); }); return g; };
  const hex = (r, d) => { const h = cy(r, d, NI, { seg: 6 }); return h; };
  const jack = () => { const g = new T.Group; g.add(hex(6, 2)); put(g, rg(4.4, 2.2, 2, NI), 0, 0, 2); put(g, cy(2.2, .2, HOLE), 0, 0, 2.6); put(g, rg(2.6, 1.8, .4, P.BLK), 0, 0, 3.8); return g; };
  const barrel = () => { const g = new T.Group; g.add(rg(4.9, 3.2, 1, P.BLK)); g.add(cy(3.2, .15, HOLE)); put(g, cy(1.05, 1, NI), 0, 0, 0); return g; };
  const toggle = (nut, on) => { const g = new T.Group; if (nut) g.add(hex(4, 1.8)); g.add(cy(nut ? 2.9 : 3.1, 4, NI)); put(g, cy(2, .1, HOLE), 0, 0, 4); const l = new T.Group; l.add(cy(1.05, 6.5, NI, { top: 1.35 })); put(l, cy(1.35, .8, NI, { top: .8 }), 0, 0, 6.5); put(g, l, 0, 0, 2.8); k.screens.push(S => l.rotation.y = on(S) * .32); return g; };
  const trim = r => { const g = new T.Group, c = new T.Group; g.add(rg(r + .4, r * .6, .4, LOW)); c.add(cy(r, 14.4, KEY)); put(c, cy(r, .6, KEY, { top: r - .5 }), 0, 0, 14.4); put(c, bx(.6, r * .9, .1, P.ink(INK)), 0, r * .45, 15); g.add(c); k.screens.push(S => c.rotation.z = -(.35 + (S.trim || 0))); return g; };
  const thumb = (r, l, r0, l0) => { const g = new T.Group; if (l0) g.add(cy(r0, l0, KEY)); put(g, cy(r, l - .5, KEY), 0, 0, l0); put(g, cy(r, .5, KEY, { top: r - .5 }), 0, 0, l0 + l - .5); return g; };
  const stud = () => { const g = new T.Group; for (let i = 0; i < 8; i++) put(g, cy(i % 2 ? 1.75 : 2, 1, META), 0, 0, i); return g; };
  const word = (g, t, x, y, a, h = 2.1) => { const o = new T.Group; o.add(P.text(t, h, { color: INK, w: 600 })); o.rotation.z = a; put(g, o, x, y, .06); }, dcm = (g, x, y) => { const m = P.ink(INK); put(g, P.flat(bx(.35, 3.6, .04, m)), x + .6, y, .06); for (const d of [-1.35, 0, 1.35]) put(g, P.flat(bx(.35, .9, .04, m)), x - .6, y + d, .06); };
  const plate = (w, h, r, d, cut) => P.holed(P.shape(P.rr(w, h, r)), cut.map(([x, y, q]) => Q.arc(x, y, q, 0, 360, 24).slice(0, -1).reverse()), d, META, .2);
  const D = -Math.PI / 2, tl = id == 'tally', [W, H, Z] = tl ? [60, 82, 31] : [383, 88, 34.5]; all.position.y = -H / 2 * s;
  { const b = pl(P.rr(W, H, .6, 0, H / 2, 3), Z - .6, BODY, .3); b.position.z = (-Z / 2 + .3) * s; all.add(b); }
  const F = new T.Group; F.position.z = Z / 2 * s; all.add(F); const L = k.face(all, 'front', -W / 2 * s, 0, 0), R = k.face(all, 'rear', W / 2 * s, 0, 0), B = new T.Group; B.rotation.y = Math.PI; B.position.z = -Z / 2 * s; all.add(B);
  /* d = distance from the back edge, h = height */
  const left = (n, o, d, h, z = 0) => { put(L, o, d - Z / 2, h, z); if (n) part(n, o, { zoom: 4 }); }, right = (n, o, d, h) => { put(R, o, Z / 2 - d, h, 0); if (n) part(n, o, { zoom: 4 }); }, lt = (t, d, h) => word(L, t, d - Z / 2, h, D), rt = (t, d, h) => word(R, t, Z / 2 - d, h, -D);

  if (tl) {
    const dg = new T.Group; put(dg, bx(47.8, 69.6, .6, WIN), 0, 0, -.3); put(dg, digit(57, 1, S => String(S.num ?? 8)), 0, 0, 0); put(F, dg, 0, 41, .4); part('digit', dg, { zoom: 7, at: [0, 0, .02] });
    /* slots that run from the back edge to the sockets, as page 7 draws them */
    for (const [h, r, d] of [[56.2, 5, 7.1], [21.7, 3, 7.1], [10.2, 3, 7.1]]) { const o = [[-Z / 2 + .3, h - r], ...Q.arc(d - Z / 2, h, r, -90, 90, 14), [-Z / 2 + .3, h + r]]; put(L, P.flat(pl(o, .08, LOW)), 0, 0, 0); }
    left('dcin', barrel(), 7.1, 56.2, .08); left('dcjack', jack(), 6.9, 35.7); left('bri', toggle(false, S => S.bri ? 1 : -1), 7.1, 21.7); left('number', toggle(false, S => S.key || 0), 7.1, 10.2);
    dcm(L, 22.2 - Z / 2, 60.2); lt('IN 12V 0.25A', 22.2, 46.4); lt('CENTRE/TIP +VE', 17, 46.6); lt('TALLY', 22.2, 15.4); lt('BRI', 17, 22.2); lt('NUMBER', 17, 9.4); lt('+', 11.6, 15.9); put(L, P.flat(bx(.35, 1.4, .04, P.ink(INK))), 3.6 - Z / 2, 15.9, .06);
    right('repeat', jack(), 7.4, 58.4); right('opto', jack(), 7.4, 34.6); right('trim', trim(5.6), 7.4, 12.3); for (const [a, b, h] of [['TALLY REPEAT', 'OUTPUT', 58.4], ['OPTO', 'SENSOR', 34.6], ['SENSOR', 'TRIM', 12.3]]) { rt(a, 21.9, h); rt(b, 17.8, h); }
    /* wing plate on the back, its top level with the top of the housing */
    const w = new T.Group; w.add(plate(134.7, 26.6, 5, 3, [[0, 7, 3.4]])); put(B, w, 0, 68.7, 0); part('wing', w, { zoom: 9, at: [50 * s, 4 * s, 3 * s] }); const o = new T.Group; o.add(cy(3.3, .2, HOLE)); put(B, o, 0, 75.7, .3); part('sensor', o, { zoom: 5 });
    for (const x of [-7.35, 7.35]) { put(B, P.cross(3.3), x, 63, 2.7); put(B, cy(1.8, .1, HOLE), x, 17, .02); } const th = new T.Group; all.add(th); for (const x of [-51.3, 51.3]) { const t = thumb(5.1, 3.6, 3.2, 2.6); put(th, t, x, 68.7, -Z / 2); put(B, stud(), x, 68.7, 3); } part('screws', th, { zoom: 8 });
  } else {
    const X = u => u - W / 2; const g = new T.Group; F.add(g); put(g, bx(291.4, 66.5, .5, WIN), X(170.9), 44.2, .1); [59, 99, 151.2, 192.7, 244.9, 285.2].forEach((u, i) => { put(g, digit(57, .9, S => (S.time || '173800')[i]), X(u), 44.2, .35); put(g, P.flat(cy(2.4, .3, P.ink('#24282a'))), X([74.7, 115, 167.2, 208.7, 260.9, 301.2][i] + 3), 16.6, .35); });
    for (const u of [125.4, 219]) for (const h of [52.8, 32.6]) { const m = mat(); put(g, P.flat(cy(2.5, .3, m)), X(u) + (h > 40 ? 1.4 : -1.4), h, .35); k.screens.push(S => glow(m, true, S)); } part('digits', g, { zoom: 14, at: [X(172) * s, 44 * s, .5 * s] });
    const ap = new T.Group; put(ap, bx(26.4, 48.6, .5, WIN), 0, 0, -.25); ap.add(digit(38.1, .9, S => S.ap || ' ')); put(F, ap, X(340.5), 42.7, .35); part('ampm', ap, { zoom: 5, at: [0, 0, .02] });
    left('dcin', barrel(), 10.2, 68); { const t = new T.Group; t.add(hex(6.2, 2)); put(t, rg(4.4, 3.5, 5, NI), 0, 0, 2); put(t, cy(3.5, .4, P.BLK), 0, 0, 2); for (const [x, y] of [[-1.5, 1], [1.5, 1], [0, -1.5]]) put(t, cy(.45, 3, P.GOLD), x, y, 2.4); left('ltc', t, 10.2, 43); const b = P.bnc(17); b.scale.set(.76, .76, .8); const v = new T.Group; v.add(b); left('vitc', v, 10.2, 20); }
    dcm(L, 22 - Z / 2, 71.2); lt('IN', 22, 65.6); lt('12V 2A', 18.4, 68); lt('LTC', 18.4, 43.4); lt('VITC', 21.7, 20); lt('VIDEO 75R', 18.4, 20);
    for (const [d, h] of [[5.3, 83.5], [5.3, 4.3], [30.6, 42.8]]) { put(L, cy(1.6, .1, HOLE), d - Z / 2, h, .02); put(R, cy(1.6, .1, HOLE), Z / 2 - d, h, .02); }
    right('tallyin', jack(), 11.2, 70.7); right('opto', jack(), 11.2, 54); right('trim', trim(5.2), 12.8, 38.5); right('fmt', toggle(true, S => S.h12 ? 1 : -1), 12.8, 28.3); right('sel', toggle(true, S => S.vitc ? -1 : 1), 12.8, 20.7); right('bri', toggle(true, S => S.bri ? -1 : 1), 12.8, 13.5);
    for (const [a, b, h] of [['TALLY', 'INPUT', 70.7], ['OPTO', 'SENSOR', 54], ['SENSOR', 'TRIM', 38.5]]) { rt(a, 23.4, h); rt(b, 20, h); } for (const [a, h] of [['12/24', 28.3], ['V/L', 20.7], ['BRI', 13.5]]) rt(a, 20, h);
    const w = new T.Group; w.add(plate(136.7, 44, 6, 3, [[0, -14, 3.6]])); put(B, w, 0, 89.7, 0); part('spacer', w, { zoom: 11, at: [30 * s, 14 * s, 1.5 * s] }); const o = new T.Group; o.add(cy(3.5, .2, HOLE)); put(B, o, 0, 75.7, .3); part('sensor', o, { zoom: 5 });
    const th = new T.Group; F.add(th); for (const x of [-51, 51]) { put(th, thumb(6.8, 6, 0, 0), x, 82, 0); put(B, stud(), x, 82, 3); } part('screws', th, { zoom: 9, at: [51 * s, 82 * s, 6 * s] });
  }
  P.backlight(k.scene); P.finish(all);
}

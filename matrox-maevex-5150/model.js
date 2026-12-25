/* Matrox Maevex 5150 encoder (215.9 x 25.9 x 101.6 mm) and decoder (128.3 x 25.9 x 109 mm), page 63 and 64 of the user guide. 0.09 units per mm.
   Front and rear places: drawings on pages 37 and 40 (px of the 170 dpi render) and the maker's product photos; top, screws, feet and lips from the photos. */
function Maevex5150(k, m) {
  const T = k.T, s = .09, P = HDParts(k, s), { rb, cy, rg, bx, put } = P, E = m == 'enc', W = E ? 215.9 : 128.3, D = E ? 101.6 : 109, HT = 25.9, FT = 1.6, H = HT - FT, root = new T.Group; k.scene.add(root);
  const AL = P.dark('#0b0c0e', .55), PL = P.dark('#08090a', .6), DK = P.dark('#030304', .5), HOLE = P.HOLE, WH = '#f2f4f5', M = P.ink(WH), G = () => new T.Group, NI = k.mat('#c9ccd0', { metalness: .8, roughness: .3 });
  const part = (id, o, z = 5, x = {}) => { k.part(id, o, { zoom: z, ...x }); return o };
  /* wrap: one sheet round top, sides and the lips under the case */
  { const t = 1.7, a = W / 2, b = H / 2, r = 4.8, lip = a - (E ? 18 : 17), p = [], Q = Math.PI / 2, arc = (cx, cy, R, a0, a1) => { for (let i = 0; i <= 10; i++) { const q = a0 + (a1 - a0) * i / 10; p.push([cx + Math.cos(q) * R, cy + Math.sin(q) * R]) } };
    p.push([-lip, -b]); arc(-a + r, -b + r, r, -Q, -2 * Q); arc(-a + r, b - r, r, 2 * Q, Q); arc(a - r, b - r, r, Q, 0); arc(a - r, -b + r, r, 0, -Q); p.push([lip, -b], [lip + 1.5, -b + t]); arc(a - r, -b + r, r - t, -Q, 0); arc(a - r, b - r, r - t, 0, Q); arc(-a + r, b - r, r - t, Q, 2 * Q); arc(-a + r, -b + r, r - t, -2 * Q, -Q); p.push([-lip - 1.5, -b + t]);
    const o = new T.Mesh(new T.ExtrudeGeometry(P.shape(p.reverse()), { depth: D * s, bevelEnabled: false, curveSegments: 1 }), AL); o.castShadow = o.receiveShadow = true; put(root, o, 0, 0, -D / 2) }
  { const w = W - 3.8, h = H - 3.6; put(root, bx(w - 1, h, D - 5, PL), 0, 0, 0); for (const z of [D / 2 - 2.9, -D / 2 + 1.5]) put(root, rb(w, h, 1.4, 3.4, PL, .1), 0, 0, z) }
  const front = k.face(root, 'left', 0, 0, (D / 2 - 1.4) * s), rear = k.face(root, 'right', 0, 0, -(D / 2 - 1.4) * s);
  const F = (o, x, y, d = 0) => put(front, o, x, y, d), R = (o, x, y, d = 0) => put(rear, o, x, y, d), txt = (f, t, x, y, h, o = {}) => f(P.text(t, h, { color: WH, w: 700, ...o }), x, y, .06);
  const arc = (r, w, a0, len) => P.flat(new T.Mesh(new T.RingGeometry((r - w) * s, r * s, 32, 1, a0, len), M));
  const ln = (q, x1, y1, x2, y2, w = .3) => { const b = P.flat(bx(Math.hypot(x2 - x1, y2 - y1) + w, w, .03, M)); b.rotation.z = Math.atan2(y2 - y1, x2 - x1); put(q, b, (x1 + x2) / 2, (y1 + y2) / 2, .05) };
  /* front: light and reset hole; the numbers are mm from the middle */
  { const x = E ? 58.5 : 54.2, y0 = E ? 7.6 : 7.6; F(arc(1.45, .34, Math.PI * .66, Math.PI * 1.68), x, y0, .06); ln(front, x, y0 + .1, x, y0 + 1.7, .34);
    const g = G(); g.add(cy(E ? 1.25 : 1.7, .12, HOLE, { seg: 28 })); const o = P.flat(cy(E ? 1 : 1.45, .3, P.ink('#3a3c3f'), { seg: 28 })); put(g, o, 0, 0, .06); part('led', g, 3.4); F(g, x, E ? 3.6 : 3.4);
    k.screens.push(S => { S = S || {}; const v = S.led, t = (S.t || 0) % 2; o.material.color.copy(P.C({ green: '#35d94f', greenf: t ? '#35d94f' : '#2c3a2f', init: t ? '#35d94f' : '#ff3b30', redf: t ? '#ff3b30' : '#3a2a2a', amber: '#ffb020' }[v] || '#3a3c3f')) });
    const q = G(); q.add(cy(.75, .06, HOLE, { seg: 24 })); part('reset', q, 3.4); F(q, x, E ? -2 : -1.2); txt(F, 'RESET', x, E ? -5 : -4.4, 1.35) }
  if (E) { txt(F, 'Maevex Encoder', 84, 2.6, 2.3); txt(F, 'matrox', 84, -3.2, 4, { w: 800 }) } else { txt(F, 'Maevex Decoder', 34.5, 3.8, 2.2); txt(F, 'matrox', 34.5, -2.3, 4, { w: 800 }) }
  /* DE-9 or HD-15 with pins, a dark plastic shroud and two hexagon posts */
  const dsub = vga => { const g = P.de9(), n = vga ? 15 : 9; for (const c of [...g.children]) g.remove(c); const w = 17, h = 8.6, t = 1.6, r = 1.8, sh = (w, h) => { const a = w / 2, b = h / 2; return [[-a + r, b], [a - r, b], [a - r * .3, b - r * .3], [a, b - r], [a - t, -b + r], [a - t - r * .35, -b + r * .35], [a - t - r, -b], [-a + t + r, -b], [-a + t + r * .35, -b + r * .35], [-a + t, -b + r], [-a, b - r], [-a + r * .3, b - r * .3]] };
    g.add(P.holed(P.shape(sh(w + 1.6, h + 1.6)), [sh(w, h).reverse()], 2.6, NI, .1)); put(g, k.plate(sh(w, h).map(([x, y]) => [x * s, y * s]), .05 * s, vga ? '#1d57c4' : '#0a0a0b', .001), 0, 0, .2); if (vga) put(g, k.plate(sh(w - 1.2, h - 1.2).map(([x, y]) => [x * s, y * s]), 1.9 * s, '#1d57c4', .001), 0, 0, .2);
    for (let i = 0; i < n; i++) { const row = vga ? Math.floor(i / 5) : i < 5 ? 0 : 1, c = vga ? i % 5 : row ? i - 5 : i, x = vga ? -4.6 + c * 2.3 + (row == 1 ? -.55 : 0) : (row ? -4.15 : -5.5) + c * 2.76, y = vga ? 2.1 - row * 2.1 : row ? -1.4 : 1.4; put(g, cy(vga ? .48 : .5, vga ? .1 : 1.9, vga ? HOLE : k.mat('#d9c27a', { metalness: .8, roughness: .3 }), { seg: 16 }), x, y, vga ? 2.15 : .3) }
    for (const a of [-1, 1]) { put(g, cy(2.5, 2.6, NI, { seg: 6 }), a * 12.5, 0); put(g, cy(1.25, .1, HOLE, { seg: 20 }), a * 12.5, 0, 2.62) } return g };
  const rj = () => { const g = P.rj45(true), [a, b] = g.children.slice(-2); g.remove(a, b); [[-5.2, 'g', '#1f8a52'], [5.2, 'a', '#d9b414']].forEach(([x, q, c]) => { const l = P.flat(rb(3.2, 1.7, .3, .2, P.ink(c))); put(g, l, x, -4.6, 1); k.screens.push(S => { S = S || {}; const on = S.on && (q == 'a' || S.tr && S.t % 2); l.material.color.copy(P.C(on ? (q == 'a' ? '#ffb020' : '#3df07a') : q == 'a' ? '#5d4d12' : '#174a2e')) }) }); g.scale.setScalar(.88); return g };
  const din = () => { const g = G(); g.add(cy(6.4, .3, DK, { seg: 56 })); put(g, rg(5.6, 5.25, .5, P.dark('#1a1b1d', .4)), 0, 0, .3); put(g, cy(5.2, .06, HOLE, { seg: 48 }), 0, 0, .3); put(g, bx(3, 1.1, .3, P.dark('#1a1b1d', .4)), 0, 4.9, .32); for (const [x, y] of [[-1.7, 1.5], [1.7, 1.5], [-1.7, -1.7], [1.7, -1.7]]) put(g, cy(.75, .1, P.dark('#000', .8), { seg: 24 }), x, y, .37), put(g, rg(.95, .75, .15, P.dark('#1a1b1d', .4)), x, y, .36); return g };
  const jack = c => { const g = G(); put(g, rg(3.1, 1.75, 1.4, k.mat(c, { roughness: .42 })), 0, 0, .05); put(g, cy(1.75, .1, HOLE), 0, 0, .1); return g };
  const wave = (x, y, d) => { for (const q of [-1, 1]) for (const r of [1, 1.6, 2.2]) R(arc(r, .28, q > 0 ? -.75 : Math.PI - .75, 1.5), x + q * .25 - .6, y, .06); ln(rear, x - (d < 0 ? 2.4 : .6), y, x + 2.6, y, .32); const t = P.flat(new T.Mesh(new T.CircleGeometry(.8 * s, 3, d > 0 ? 0 : Math.PI), M)); R(t, d > 0 ? x + 3.2 : x - .3, y, .06) };
  const dc = (x, t) => { txt(R, '5VDC', x, 9.1, 1.6); R(part('power', din(), 5), x, 1.2); for (const q of [-1.1, 0, 1.1]) ln(rear, x + q - .25, -6.6, x + q + .25, -6.6, .2); ln(rear, x - 1.5, -6.1, x + 1.5, -6.1, .2); txt(R, '5.0A MAX', x, -8.4, 1.6) };
  if (E) {
    const X = px => (px - 764) * W / 723;
    dc(X(452)); R(part('lan', rj(), 5), X(524), 1.1); txt(R, 'LAN 1', X(525), -8.4, 1.6); R(part('vga', dsub(1), 5.4), X(619), .4); txt(R, 'VGA', X(619), -8.4, 1.6);
    R(part('hout', P.hdmi(), 4.8), X(717), -1.6); txt(R, 'HDMI OUT', X(717), -8.4, 1.6); R(part('rs', dsub(0), 5.4), X(815), .4); txt(R, 'RS 232', X(815), -8.4, 1.6); R(part('hin', P.hdmi(), 4.8), X(914), -1.6); txt(R, 'HDMI IN', X(914), -8.4, 1.6);
    { const g = G(); g.add(P.holed(P.shape(P.rr(12, 11, .3)), [[[-4.1, -3.7], [4.1, -3.7], [4.1, 1.8], [2.6, 3.7], [-2.6, 3.7], [-4.1, 1.8]].reverse()], 1, NI, .1)); put(g, rb(10, 9, .1, .2, HOLE)); put(g, rb(4.6, 3.2, 1, .2, P.dark('#111214', .5)), 0, 0, .1); R(part('usb', g, 4.6), X(984), .9); const y = -7.4, x = X(984); ln(rear, x - 4, y, x + 4, y, .3); R(P.flat(cy(.85, .04, M, { seg: 20 })), x - 4.2, y, .04); const t = P.flat(new T.Mesh(new T.CircleGeometry(.85 * s, 3, 0), M)); R(t, x + 4.3, y, .06); ln(rear, x - 2, y, x - .6, y + 1.3, .28); ln(rear, x - .6, y + 1.3, x + .8, y + 1.3, .28); R(P.flat(cy(.55, .04, M, { seg: 16 })), x + 1, y + 1.3, .04); ln(rear, x - 1, y, x + .4, y - 1.3, .28); ln(rear, x + .4, y - 1.3, x + 1.8, y - 1.3, .28); R(P.flat(bx(1.1, 1.1, .04, M)), x + 2.1, y - 1.3, .05) }
    R(part('aout', jack('#6fc3a4'), 4.4), X(1035), 1.6); wave(X(1035), -6.4, 1); R(part('ain', jack('#7cc0e6'), 4.4), X(1079), 1.6); wave(X(1079), -6.4, -1);
    for (const x of [X(717), X(914)]) R(cy(1.2, .06, HOLE, { seg: 24 }), x, 7.6, .02)
  } else {
    const X = px => (px - 733) * W / 430; dc(X(569)); R(part('lan2', rj(), 5), X(640), .9); txt(R, 'LAN 2', X(640), -8.4, 1.6); R(part('lan', rj(), 5), X(707), .9); txt(R, 'LAN 1', X(707), -8.4, 1.6); R(part('hout', P.hdmi(), 4.8), X(780), -1.9); txt(R, 'HDMI', X(780), -8.4, 1.6); R(P.cross(1.5), X(780), 6.9, -.1); R(part('aout', jack('#7cc0e6'), 4.4), X(839), 1.8); wave(X(839), -5.6, 1);
    const g = dsub(0); F(part('rs', g, 5.4), (598 - 741) * W / 430, 1.4); txt(F, 'RS 232', (598 - 741) * W / 430, -7.2, 1.9)
  }
  /* small slots above both plates (encoder: front and rear; decoder: rear drawing) */
  { const y = H / 2 - 2.5, xs = E ? [-80, -67, -6.5, 6.5, 67, 80] : []; for (const x of xs) { F(bx(1, 1, .1, HOLE), x, y, .02); R(bx(1, 1, .1, HOLE), x, y, .02) } }
  /* top: name and screws */
  { const q = k.face(root, 'top', 0, H / 2 * s, 0); put(q, P.text('Matrox', E ? 9 : 7.4, { color: '#7c8085', w: 300 }), E ? -22 : -20, E ? 20 : 25, .05); put(q, P.text('Maevex', E ? 9 : 7.4, { color: '#9a9ea3', w: 800 }), E ? 21 : 18.5, E ? 20 : 25, .05);
    const sc = () => { const g = G(); g.add(cy(3.3, .3, P.dark('#0f1012', .4), { seg: 40, top: 2.9 })); for (const a of [0, Math.PI / 2]) { const b = bx(3.2, .55, .1, HOLE); b.rotation.z = a; put(g, b, 0, 0, .27) } return g }; for (const x of E ? [-79, 0, 79] : [-36, 36]) for (const y of E ? [-D / 2 + 8, D / 2 - 8] : [-D / 2 + 9]) put(q, sc(), x, y) }
  /* underside: four round feet */
  { const q = k.face(root, 'bottom', 0, (-H / 2 + 1.8) * s, 0); for (const x of [-1, 1]) for (const y of [-1, 1]) { const g = G(); g.add(cy(4.4, FT + 1.8, P.dark('#050505', .8), { seg: 40, top: 4 })); put(q, g, x * (E ? 78 : 36), y * (D / 2 - 11)); k.part('feet', g, { zoom: 9 }) } }
  P.finish(root);
}

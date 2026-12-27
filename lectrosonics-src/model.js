/* 3D model of the Lectrosonics SRc5P with the SREXT rear panel. Millimetres; s = .1 units per mm.
   Front: measured in the straight front photo on manual page 8 (74 mm = 491 px) and the maker's large product photo. Depth: 125 mm in total, manual page 30. Rear panel: photos on manual pages 8 and 10. */
/* o (for the SRb): lab panel colour, ink print colour, ir false = no infrared port, L depth of the case, sx = places of the outputs and the power input */
function LectroSRc(k, O = {}) {
  const T = k.T, s = .1, P = HDParts(k, s), Lx = LXParts(k, s, P), { rb, cy, rg, bx, pl, put } = P, root = new T.Group; k.scene.add(root); const q = 74 / 491, X = p => (p - 952.5) * q, Y = p => (110 - p) * q, FZ = 50;
  const MET = k.mat('#7d766f', { metalness: .42, roughness: .5 }), LAB = O.lab ? k.mat(O.lab, { roughness: .6 }) : P.dark('#242a30', .7, { reflectivity: .08 }), NI = Lx.NI, WH = k.mat('#f2f3f3', { roughness: .55 }), INK = O.ink || '#f3f5f5', HOLE = P.HOLE;
  const part = (id, o, z = 4, x = {}) => (k.part(id, o, { zoom: z, ...x }), o), tx = (g, t, h, x, y, o = {}) => { const m = P.text(t, h, { color: INK, w: 700, ...o }); if (o.wx) m.scale.x *= o.wx; if (o.r) m.rotation.z = o.r; put(g, m, x, y, o.z ?? .06); return m; }, screwT = (g, x, y, r = 1.5) => { const a = new T.Group; a.add(cy(r, .35, NI)); for (const z of [.6, .6 + Math.PI / 2]) { const b = bx(r * 1.2, .34, .06, HOLE); b.rotation.z = z; put(a, b, 0, 0, .35); } put(g, a, x, y, 0); };
  /* outline of the front frame, with the hollows beside the four ears */
  const soft = (p, n = 2) => { for (let r = 0; r < n; r++) p = p.flatMap(([x, y], i) => { const [a, b] = p[(i + 1) % p.length]; return [[x * .75 + a * .25, y * .75 + b * .25], [x * .25 + a * .75, y * .25 + b * .75]]; }); return p; };
  const qd = [[-37, 0], [-37, 8.8], [-35.4, 9.9], [-32.6, 9.9], [-30.8, 11.8], [-28.4, 11.8], [-26.6, 10.6], [-24, 10.6], [-22, 10.8], [0, 10.8]], up = [...qd, ...[...qd].reverse().slice(1).map(([x, y]) => [-x, y])], OUT = soft([...up, ...[...up].reverse().slice(1, -1).map(([x, y]) => [x, -y])]).reverse();
  const F = k.face(root, 'left', 0, 0, FZ * s), fr = new T.Group; put(F, fr, 0, 0, 0);
  put(fr, pl(OUT, 9.5, MET, .9), 0, 0, -9.5); /* frame */
  /* flange behind it with the four ears */
  { const g = new T.Group; put(g, rb(73, 21.6, 6.2, 2.4, MET, .4), 0, 0, 0); for (const mx of [-1, 1]) for (const my of [-1, 1]) { const h = [], o = []; for (let i = 0; i < 24; i++) { const a = -i / 24 * Math.PI * 2; h.push([Math.cos(a) * 1.35, Math.sin(a) * 1.35]); } for (let i = 0; i <= 16; i++) { const a = i / 16 * Math.PI; o.push([Math.cos(a) * 2.75, Math.sin(a) * 2.75]); } o.push([-3.2, -4], [3.2, -4]); const e = P.holed(P.shape(o), [h], 6, MET, .3); if (my < 0) e.rotation.z = Math.PI; put(g, e, mx * 33.1, my * 12.75, .1); } put(F, g, 0, 0, -15.9); part('ears', g, 7); }
  /* printed panel */
  put(fr, rb(69, 19.4, .16, 2.6, LAB, .05), X(951), Y(112), -.02);
  tx(fr, 'LECTROSONICS', 1.95, X(951), Y(60.5), { wx: 1.52, z: .2 }); tx(fr, 'SR DUAL RECEIVER', 1.95, X(948.5), Y(161.5), { wx: 1.3, z: .2 });
  const key = (id, x, y, f) => { const g = new T.Group; g.add(cy(3.5, .22, WH)); f(g); part(id, g, 3.4, { press: .12 }); put(fr, g, X(x), Y(y), .14); }, two = (a, b) => g => { tx(g, a, 1.55, 0, 1.15, { color: '#17191b', w: 500, z: .27 }); tx(g, b, 1.55, 0, -1.25, { color: '#17191b', w: 500, z: .27 }); put(g, P.flat(bx(4, .13, .02, P.ink('#17191b'))), 0, -.05, .26); };
  const arrow = d => g => { const m = P.ink(O.ink || '#0a78c8'); m.side = T.DoubleSide; put(g, P.flat(k.mesh(new T.ShapeGeometry(P.shape([[0, 2.2 * d], [-1.8 * d, .3 * d], [-.85 * d, .3 * d], [-.85 * d, -2.1 * d], [.85 * d, -2.1 * d], [.85 * d, .3 * d], [1.8 * d, .3 * d]])), m)), 0, 0, .27); };
  key('menu', 807, 77, two('MENU', 'SEL')); key('back', 807, 142, two('PWR', 'BACK')); key('up', 1094, 79, arrow(1)); key('dn', 1094, 140, arrow(-1));
  if (O.ir !== false) { const g = new T.Group; g.add(cy(1.5, .16, k.mat('#c3cbcc', { roughness: .35 }))); part('ir', g, 3.4); put(fr, g, X(833), Y(111), .13); tx(fr, 'IR PORT', 1.3, X(850.5), Y(111), { r: Math.PI / 2, w: 500, z: .2 }); }
  { const g = new T.Group, w = 26, h = 12.2; g.add(rb(w + .5, h + .5, .05, 1.7, P.ink('#c9ced1'))); put(g, rb(w, h, .1, 1.5, P.dark('#14170f', .3)), 0, 0, 0); const sc = k.screen((w - 1) * s, (h - 1) * s, 1024, (c, W, H, t) => { SR_DRAW(c, W, H, t.sr || SR_REST()); }); put(g, sc, .2, .15, .13); part('lcd', g, 4); put(fr, g, X(950.5), Y(112), .12); }
  for (const [id, x] of [['ant1', 750], ['ant2', 1150]]) { const a = Lx.sma(7.6, NI); part(id, a, 4.6); put(fr, a, X(x), Y(112), .1); }
  /* side box with the 5-pin output, only on the SRc5P */
  { const g = new T.Group, w = 20.3, h = 22.9, D = 34, c = [[-w / 2 + 1.4, h / 2], [w / 2 - 1.2, h / 2], [w / 2, h / 2 - 1.2], [w / 2, -h / 2 + 5.4], [w / 2 - 3.4, -h / 2 + 3.6], [w / 2 - 5, -h / 2], [-w / 2 + 1.4, -h / 2], [-w / 2, -h / 2 + 1.4], [-w / 2, h / 2 - 1.4]].reverse(); put(g, pl(c, D, MET, .7), 0, 0, -D); for (const [x, y] of [[590, 54], [680, 54], [680, 148], [590, 167]]) screwT(g, X(x) - X(639.5), Y(y) - Y(109)); { const j = Lx.ta5(5.6, 1, 1.4); j.rotation.z = Math.PI / 2; put(g, j, 0, 0, .02); } put(F, g, X(639.5), Y(109), 1.2); part('ta5', g, 5.5); put(F, rb(5, 15, 12, .8, MET, .3), -38.3, 0, -15); }
  /* body and rear panel */
  const L = O.L || 125 - 8 - 15.9 - 9, sx = O.sx || [-19.8, -6, 7.6], body = rb(66, 18.4, L, 1.6, MET, .4); put(F, body, 0, 0, -15.9 - L); part('body', body, 9);
  { const R = k.face(root, 'right', 0, 0, (FZ - 15.9 - L - 9) * s), g = new T.Group; put(g, rb(66, 18.2, 8.7, 1.6, MET, .5), 0, 0, -8.7); put(R, g, 0, 0, 0); part('plate', g, 7);
    const ta3 = () => { const a = new T.Group; a.add(rg(5.3, 4.4, .55, NI)); put(a, cy(4.4, .1, HOLE), 0, 0, 0); put(a, rg(4.35, 3.9, .3, k.mat('#6d6a64', { metalness: .9, roughness: .4 })), 0, 0, .08); for (const [x, y] of [[-1.35, .7], [1.35, .7], [0, -1.5]]) put(a, cy(.5, .5, Lx.gold, { top: .4 }), x, y, .1); put(a, bx(1.8, .7, .3, NI), 0, 3.7, .15); return a; };
    [['out1', sx[0]], ['out2', sx[1]]].forEach(([id, x]) => { const a = ta3(); part(id, a, 4); put(R, a, x, 0, .02); });
    const d = new T.Group; d.add(cy(4.6, .8, NI, { seg: 6 })); put(d, rg(3.5, 2.7, 5, NI), 0, 0, .6); for (let i = 0; i < 6; i++) put(d, rg(3.75, 3.4, .3, NI), 0, 0, 1.7 + i * .55); put(d, cy(2.7, .1, HOLE), 0, 0, 1); put(d, cy(.95, 4, Lx.gold, { top: .5 }), 0, 0, 1); part('dc', d, 4); put(R, d, sx[2], 0, .02);
    for (const m of [-1, 1]) { const S = k.face(root, m > 0 ? 'rear' : 'front', m * 33 * s, 0, 0), a = new T.Group; screwT(a, 0, 0, 1.2); put(S, a, -m * (FZ - 15.9 - L - 4.6), 0, -.2); } }
  P.finish(root);
}

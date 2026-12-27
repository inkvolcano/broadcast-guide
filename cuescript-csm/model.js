/* 3D models of the CueScript CSM15, CSM17 and CSM19 prompter monitors. Millimetres, 1 mm = .022 units.
   Outer size and picture area: manual pages 4 and 5. Everything else is measured in photos with tools/fit.py, fit19.py and fitunder.py:
   CSM15 in four photos of a rental dealer, CSM19 in the photos on pages 7 and 11 of the manual and in Fig. 3 of Appendix 4 of the mounting manual (errors of 1 to 3 image pixels).
   No photo shows the sides of the CSM17: its places lie between those of the other two.
   x = across, + is the side with the buttons; q = distance from the straight rear edge; y = down from the screen side.
   sag = height of the curve, bh = half the width of the box, bl = length of the box, sb = rear edge to picture, fs = screws of the frame, ws = screws of the box, up..red = rows of buttons */
const CSM = {
  15: { w: 360, h: 295, sw: 304.1, sh: 228.1, sag: 20, bh: 152.5, bl: 264, sb: 27.2, ty: 6, fs: [37, 116.6, 205.3], rs: [159, 84, 0], ws: [36.5, 99.7, 175.6, 239], c: { iec: 41, sw: 57.5, xin: 92.3, vga: 149, m1: 136.5, m2: 148, usb: 164, term: 182.3, a: 201.2, b: 221.9, led: 211, xout: 245.4, mod: 117.5 }, k: { up: 194.3, br: 156.4, ip: 144, red: 131.1, logo: 62 } },
  17: { w: 396, h: 341, sw: 337.9, sh: 270.3, sag: 22, bh: 154.5, bl: 280.5, sb: 28.5, ty: 5.5, fs: [32, 111, 199, 240], rs: [168, 86, 0], ws: [41, 111, 189, 259], c: { iec: 40, sw: 55.2, xin: 90.6, vga: 163, m1: 150, m2: 161.8, usb: 178, term: 196.3, a: 215.3, b: 235.7, led: 225.4, xout: 260.7, mod: 131.5 }, k: { up: 212.2, br: 173.7, ip: 161, red: 147.9, logo: 70 } },
  19: { w: 430, h: 369, sw: 376.3, sh: 301.1, sag: 24, bh: 156.5, bl: 297, sb: 28, ty: 4.7, fs: [27.7, 106.5, 192, 277], rs: [178.6, 88, 0], ws: [45.5, 122.7, 201.2, 278.8], c: { iec: 39.4, sw: 52.8, xin: 88.9, vga: 177.4, m1: 163.6, m2: 175.6, usb: 192.2, term: 210.4, a: 229.5, b: 249.8, led: 239.6, xout: 276, mod: 145.6 }, k: { up: 230, br: 190.9, ip: 177.9, red: 164.7, logo: 77.5 } } };
/* outline seen from the screen side, y up = towards the curved edge, origin in the middle of the size */
function csmOutline(w, h, sag, o = 0, rb = 8, rc = 11) {
  const a = w / 2 - o, H = h / 2 - o, B = -h / 2 + o, R = (w * w / 4 + sag * sag) / (2 * sag) - o, cy = H - R, r = Math.max(rc - o, .5), q = Math.max(rb - o, .5), f = [a - r, cy + Math.sqrt((R - r) ** 2 - (a - r) ** 2)], e = Math.atan2(f[1] - cy, f[0]), P = [], arc = (x, y, r, s, t, n) => { for (let i = 0; i <= n; i++) { const g = s + (t - s) * i / n; P.push([x + Math.cos(g) * r, y + Math.sin(g) * r]); } };
  arc(a - q, B + q, q, -Math.PI / 2, 0, 8); arc(f[0], f[1], r, 0, e, 20); arc(0, cy, R, e + .002, Math.PI - e - .002, 60); arc(-f[0], f[1], r, Math.PI - e, Math.PI, 20); arc(-a + q, B + q, q, Math.PI, Math.PI * 1.5, 8);
  return { P, f, r, e, R, cy };
}
function CSMMON(k, size) {
  const T = k.T, s = .022, P = HDParts(k, s), { cy, rg, bx, rb, put, pl, HOLE } = P, M = CSM[size], { w, h, sag, bh, bl } = M, F = 25, H = 68, all = new T.Group; k.scene.add(all); all.position.y = H / 2 * s;
  const BODY = P.dark('#232628', .5), LOW = P.dark('#2a3033', .6), RAIL = k.mat('#4b4f55', { metalness: .55, roughness: .45 }), INK = '#e9ebea', W = P.ink(INK), Q = q => q - h / 2, GLASS = new T.MeshPhysicalMaterial({ color: '#0b0d0f', roughness: .22, metalness: 0, clearcoat: .5, clearcoatRoughness: .15 });
  const O = csmOutline(w, h, sag), top = (y, o = all) => { const g = new T.Group; g.rotation.x = -Math.PI / 2; g.scale.y = -1; g.position.y = y * s; o.add(g); return g; };
  /* the face 'top' has y pointing to the rear, so the outline (y to the curved edge) is mirrored there */
  const mir = p => p.map(([x, y]) => [x, -y]).reverse(), lay = y => { const g = new T.Group; g.rotation.x = -Math.PI / 2; g.position.y = y * s; all.add(g); return g; };
  const screw = (r = 2.6, m = P.dark('#33393b', .4)) => { const g = new T.Group; g.add(rg(r + .5, r, .12, HOLE)); g.add(cy(r, .35, m)); for (const a of [0, 1]) put(g, a ? bx(.6, r * 1.25, .1, HOLE) : bx(r * 1.25, .6, .1, HOLE), 0, 0, .36); return g; };

  /* frame: plate with the opening of the picture on top of a closed tray */
  const sq = Q(M.sb + M.sh / 2);
  put(lay(-2.6), P.holed(P.shape(mir(O.P)), [P.rr(M.sw + 2, M.sh + 2, .8, 0, -sq).reverse()], 2.6, BODY, .8));
  put(lay(-F), pl(mir(O.P), F - 2.5, BODY, .5));
  { const g = new T.Group; g.add(rb(M.sw + 1.6, M.sh + 1.6, .5, .3, GLASS)); put(lay(-2.5), g, 0, -sq, 0); k.part('screen', g, { zoom: 15, at: [-M.sw * .25 * s, M.sh * .1 * s, .6 * s] }); }
  /* cue lights: a red window that runs from the side round the corner to the curved edge */
  const TL = [];
  for (const e of [1, -1]) { const out = [], inn = [], path = (d, o) => { const c = csmOutline(w, h, sag, d), z0 = Q(h - sag - (size == 19 ? 40 : 42)), x1 = w / 2 - 48; o.push([w / 2 - d, z0]); for (const p of c.P) if (p[0] > x1 && p[1] > z0) o.push(p); };
    path(-.35, out); path(1.5, inn); const pts = [...out, ...inn.reverse()].map(([x, y]) => [e * x, -y]); if (T.ShapeUtils.area(pts.map(p => new T.Vector2(...p))) < 0) pts.reverse();
    const m = new T.MeshPhysicalMaterial({ color: '#7d060a', roughness: .5, clearcoat: .12, reflectivity: .2, metalness: 0 }), o = pl(pts, 13, m, .3), g = new T.Group; g.add(o); put(lay(-M.ty - 13), g, 0, 0, 0); TL.push(o); k.part('cue', g, { zoom: 5.5, n: [e * .75, .15, .65], at: [e * (O.f[0] + O.r * .72) * s, -(O.f[1] + O.r * .72) * s, 7 * s] }); }
  k.screens.push(S => TL.forEach(o => o.traverse(m => { if (m.isMesh) { m.material.color.copy(P.C(S.tally ? '#ff2a22' : '#7d060a')); m.material.emissive?.copy(P.C(S.tally ? '#ff1a10' : '#000')); m.material.emissiveIntensity = S.tally ? 1.1 : 0; } })));
  /* maker's name on the curved edge, plain letters */
  { const f = k.face(all, 'left', 0, 0, h / 2 * s); put(f, P.text('CueScript', 11, { color: INK, w: 600 }), size == 15 ? 2 : 0, -12, -.2); }

  /* box: core, two walls, front, bottom in strips with the two T-rail slots, and the rail for the mount at the rear */
  const N = 54, sl = 115, zc = q => Q(q), slab = (pts, y0, y1, m) => put(lay(-y1), pl(mir(pts), y1 - y0, m, .15), 0, 0, 0), BT = [[-79, -36], [36, 79]];
  const cut = (a, c, r = 12) => { const o = [[a, zc(bl - 1.6)], [a, zc(r)]]; for (const [x, y] of BT) if (x > a && y < c) o.push([x, zc(r)], [x, zc(21)], [y, zc(21)], [y, zc(r)]); o.push([c, zc(r)], [c, zc(bl - 1.6)]); return o; };
  slab(cut(-bh + 1.6, bh - 1.6), F, 57, HOLE);
  for (const [d, y0, y1] of [[7, 57, 62], [2.6, 62, 68]]) { slab(cut(-sl + d, sl - d), y0, y1, LOW); for (const e of [1, -1]) { const a = e * (sl + d), b = e * (bh - 1.6), l = Math.min(a, b), r = Math.max(a, b); slab(cut(l, r), y0, y1, LOW); } }
  for (const e of [1, -1]) put(all, bx(1.6, H - F, bl - 11.2, LOW), e * (bh - .8), -(F + H) / 2, zc((bl + 11) / 2));
  { const g = new T.Group; g.position.set(0, -(F + H) / 2 * s, zc(bl - 1.7) * s); all.add(g); const t = H - F, b = -t / 2, o = [[-bh, t / 2], [-bh, b]]; for (const c of [-sl + 5, sl - 5]) o.push([c - 2.8, b], [c - 2.8, b + 7], [c - 6.6, b + 7], [c - 6.6, b + 10.8], [c + 6.6, b + 10.8], [c + 6.6, b + 7], [c + 2.8, b + 7], [c + 2.8, b]); o.push([bh, b], [bh, t / 2]); put(g, pl(o, 1.7, LOW, .1)); for (const c of [-sl + 5, sl - 5]) { put(g, bx(13, 3.7, .3, HOLE), c, b + 8.9, -.1); put(g, bx(5.5, 7.2, .3, HOLE), c, b + 3.6, -.1); }
    for (const x of [134.5, 120.3, 100, 67.5, 0]) for (const e of x ? [1, -1] : [1]) put(g, screw(2.2), e * (x + (x ? bh - 152.5 : 0)), -18, 1.7); }
  /* rail with the two open slots for the mount */
  { const f = k.face(all, 'right', 0, -(F + H) / 2 * s, zc(0) * s), t = H - F, b = -t / 2, o = [[-bh, t / 2], [-bh, b]], g = new T.Group; for (const c of [-N, N]) { o.push([c - 12, b]); for (let i = 0; i <= 16; i++) { const a = Math.PI - i * Math.PI / 16; o.push([c + Math.cos(a) * 12, t / 2 - (46.3 - F) + Math.sin(a) * 12]); } o.push([c + 12, b]); } o.push([bh, b], [bh, t / 2]); put(g, pl(o, 11.4, RAIL, .3), 0, 0, -11.4);
    for (const e of [1, -1]) { for (const x of [137, 123, 102, 93]) put(g, screw(2.2), e * (x - 156.5 + bh), t / 2 - 35.3); put(g, cy(1.3, .1, HOLE), e * 19.5, t / 2 - 24.5); } put(g, screw(2.2), 0, t / 2 - 35.3); put(f, g); k.part('mount', g, { zoom: 8, at: [N * s, -(46.3 - (F + H) / 2) * s, .2 * s] });
    const fr = k.face(all, 'right', 0, 0, zc(0) * s); for (const x of M.rs) for (const e of x ? [1, -1] : [1]) put(fr, screw(), e * x, -17.8); }

  /* underside: air holes in rows, the slots as parts, markings */
  const bf = k.face(all, 'bottom', 0, -H * s, 0), holes = (list, y, p = 5.4) => { const geo = new T.CylinderGeometry(1.15 * s, 1.15 * s, .12 * s, 12), m = [], q = new T.Matrix4, v = new T.Vector3, u = new T.Quaternion, S1 = new T.Vector3(1, 1, 1.75); for (const [x0, x1, a, b, r] of list) for (let i = 0; i < r; i++) for (let z = a + (i % 2) * p / 2; z < b; z += p) m.push([r > 1 ? x0 + (x1 - x0) * i / (r - 1) : x0, z]); const im = new T.InstancedMesh(geo, HOLE, m.length); m.forEach(([x, z], i) => { q.compose(v.set(x * s, (-y - .02) * s, zc(z) * s), u, S1); im.setMatrixAt(i, q); }); all.add(im); };
  { const L = [], z1 = bl - 38; for (const e of [1, -1]) L.push([e * (sl + 17), e * (sl + 32), 44, z1, 4], [e * 71, e * 97, 44, z1, 6]); holes(L, H); }
  { const L = [], a = bh + 5, b = w / 2 - 9, n = Math.max(2, Math.round((b - a) / 9) + 1); for (const e of [1, -1]) { L.push([e * a, e * b, 30, h - sag - 24, n]); if (size > 15) L.push([e * (bh - 26), e * (bh - 4), bl + 8, h - sag - 22, 4]); } holes(L, F); }
  for (const e of [1, -1]) { const g = new T.Group; g.add(bx(5, bl - 14, .1, HOLE)); put(bf, g, e * sl, zc(bl / 2 + 5.6), -10.9); k.part('rail', g, { zoom: 9, n: [0, 0, 1], at: [0, -(bl / 2 - 40) * s, 11 * s] }); }
  { const g = new T.Group, tx = (t, x, y, hh, c = INK) => put(g, P.text(t, hh, { color: c, w: 600 }), x, y, .06), ln = (x, y, a, b) => put(g, P.flat(bx(a, b, .04, W)), x, y, .03), q0 = size == 19 ? 0 : size == 17 ? -14 : -28;
    tx('CueScript', 0, zc(70), 14); tx('www.cuescript.tv', 12, zc(92), 4.6);
    const tri = [[-13, -11], [13, -11], [0, 11]]; put(g, P.flat(P.holed(P.shape(tri), [[[-9.5, -9], [9.5, -9], [0, 7]].reverse()], .05, W, 0)), 0, zc(205 + q0), .02); tx('!', 0, zc(208 + q0), 9);
    tx('WARNING:', 8, zc(226 + q0), 4); tx('HAZARDOUS VOLTAGE', 0, zc(232 + q0), 3.4); tx('DO NOT OPEN', 0, zc(237 + q0), 3.4); put(bf, g); k.part('label', g, { zoom: 8, at: [0, zc(205 + q0) * s, .3 * s] }); }

  /* side with the sockets. Local x = towards the curved edge */
  const e = k.face(all, 'front', -bh * s, 0, 0), on = (o, q, y, z = 0) => { put(e, o, zc(q), -y, z); return o; }, C = M.c, part = (id, o, q, y, z = 5.5) => { on(o, q, y); k.part(id, o, { zoom: z }); }, tx = (t, q, y, hh = 2.7) => on(P.text(t, hh, { color: INK, w: 600 }), q, y, .12);
  const lf = k.face(all, 'front', -w / 2 * s, 0, 0), rf = k.face(all, 'rear', w / 2 * s, 0, 0);
  for (const q of M.fs) { put(lf, screw(), zc(q), -(size == 15 ? 19.6 : 18.2)); put(rf, screw(), -zc(q), -(size == 15 ? 19.8 : 18.2)); }
  { const g = new T.Group; g.add(rb(48.5, 27, 1.6, 3, P.dark('#15171a', .5), .3)); const p = P.iec(); p.children[0].visible = false; p.rotation.z = Math.PI; put(g, p, -10.6, 0, .2); put(g, bx(.5, 25, .1, HOLE), 9.6, 0, 1.6); part('ac', g, C.iec, 43.5);
    const f = new T.Group; f.add(rb(8.4, 24, .7, .4, P.dark('#1b1e21', .5), .15)); put(f, bx(4, 2.6, .15, HOLE), 0, -9.4, .7); on(f, C.iec + 4.3, 43.5, 1.6); k.part('fuse', f, { zoom: 5 }); }
  { const g = new T.Group, m = new T.MeshPhysicalMaterial({ color: '#8f0d10', roughness: .5, clearcoat: .1, reflectivity: .2 }); g.add(rb(13.4, 23.5, .7, .8, P.dark('#0f1113', .5), .1)); const r = rb(11, 20.5, 2.2, .7, m, .3); r.rotation.x = -.09; put(g, r, 0, 0, .5); put(r, P.flat(bx(.7, 3.6, .1, W)), 0, 5, 2.3); put(r, P.flat(rg(2, 1.4, .1, W)), 0, -5, 2.3); on(g, C.sw, 43.5, 1.6); k.part('power', g, { zoom: 5 }); k.screens.push(S => { r.rotation.x = S.on === false ? .09 : -.09; m.color.copy(P.C(S.on === false ? '#5c0a0c' : '#8a0509')); m.emissive?.copy(P.C(S.on === false ? '#000' : '#4a0305')); }); }
  tx('~ 100 - 240 VAC', C.iec - 9.5, 59.6, 2.5); if (size == 15) { tx('1A 50-60Hz', C.iec + 15.5, 59.6, 2.5); tx('FUSE 3A', C.iec + 15.5, 63.4, 2.5); } else tx('1A 50-60Hz FUSE 3A', C.iec + 21, 59.6, 2.5);
  const dc = (q, y) => { on(P.flat(bx(10, .6, .05, W)), q, y - .8, .06); for (const d of [-3.8, 0, 3.8]) on(P.flat(bx(2.4, .6, .05, W)), q + d, y + .8, .06); };
  { const g = new T.Group, x = P.xlr('m4'); x.children.slice(3, 5).forEach(o => o.visible = false); g.add(rb(37, 25.5, 2.2, .8, P.dark('#15171a', .5), .3)); x.scale.set(.93, .93, 1); put(g, x, 0, 0, .4); for (const d of [-1, 1]) put(g, screw(2.2), d * 14.6, 0, 2.2); part('dcin', g, C.xin, 43.2); dc(C.xin - 13, 59.4); tx('IN 12V  5.5A MAX', C.xin + 8, 59.4);
    const t = new T.Group; t.add(P.flat(P.holed(P.shape([[-3.6, -3], [3.6, -3], [0, 3.2]]), [[[-2.6, -2.4], [2.6, -2.4], [0, 2]].reverse()], .05, W, 0))); put(t, P.text('!', 2.8, { color: INK, w: 600 }), 0, -.7, .04); on(t, C.xin - 5.5, 63.6 - (size == 19 ? 8.4 : 0), .06); if (size == 19) t.position.x = zc(C.xin - .5) * s, t.position.y = -57.4 * s; }
  { const ds = (a, b, q, r) => [[-a / 2 + r, b / 2], [a / 2 - r, b / 2], [a / 2, b / 2 - r], [a / 2 - q, -b / 2 + r], [a / 2 - q - r, -b / 2], [-a / 2 + q + r, -b / 2], [-a / 2 + q, -b / 2 + r], [-a / 2, b / 2 - r]], g = new T.Group; g.add(P.holed(P.shape(ds(18.4, 10.2, 1.6, 2)), [ds(16.4, 8.4, 1.3, 1.5).reverse()], 5, P.CHR, .3)); g.add(pl(ds(16.6, 8.6, 1.3, 1.5), 4.4, P.dark('#17191b', .5))); [[1.95, 0], [0, -1.1], [-1.95, 0]].forEach(([y, o]) => { for (let i = 0; i < 5; i++) { put(g, rg(.9, .5, .12, P.GOLD), (i - 2) * 2.2 + o, y, 4.4); put(g, cy(.5, .1, HOLE, { seg: 16 }), (i - 2) * 2.2 + o, y, 4.42); } }); for (const x of [-1, 1]) { put(g, cy(2.8, 4.4, P.NI, { seg: 6 }), x * 12.4, 0, 0); put(g, cy(1.3, .1, HOLE), x * 12.4, 0, 4.4); } part('vga', g, C.vga, 37.6); }
  const mini = () => { const g = new T.Group, o = [[-3.8, 2], [3.8, 2], [3.8, .2], [2.9, -2], [-2.9, -2], [-3.8, .2]]; g.add(P.holed(P.shape(o.map(p => p.map(v => v * 1.2))), [o.slice().reverse()], .5, P.NI, .1)); g.add(pl(o.map(p => p.map(v => v * 1.02)), .12, HOLE)); put(g, bx(4.6, .9, .4, P.dark('#1c1d1f')), 0, .2, .1); return g; };
  part('sensor', mini(), C.m1, 51, 4); part('repeat', mini(), C.m2, 51, 4);
  { const g = new T.Group; g.add(P.holed(P.shape(P.rr(15.4, 7.8, .8)), [P.rr(12.8, 5.2, .4).reverse()], .6, P.CHR, .15)); g.add(bx(13, 5.4, .1, HOLE)); put(g, rb(10.6, 2, .4, .2, P.dark('#26282a', .5)), 0, 1, .1); part('usb', g, C.usb, 52.8, 4); }
  tx('TALLY LIGHT', (C.m1 + C.m2) / 2 + .4, 45.6, 2.5); tx('USB OUT', C.usb + .4, 45.4, 2.5); tx('SENSOR', C.m1 - 3.2, 55.6, 2.5); tx('IN', C.m1 - 3, 59.2, 2.5); tx('REPEAT', C.m2 + 1.6, 55.6, 2.5); tx('OUT', C.m2 + 1.4, 59.2, 2.5);
  { const g = new T.Group; g.add(bx(4.6, 8, .1, HOLE)); const n = rb(3.6, 3.6, 1.4, .3, P.dark('#d5d6d3', .5), .2); put(g, n, 0, 2, .1); part('term', g, C.term, 54.6, 4); tx('LOOP', C.term, 46.4, 2.5); tx('TERM', C.term + .5, 60.2, 2.5); tx('75\u03a9', C.term + .5, 63.8, 2.5); }
  part('sdiout', P.bnc(13), C.a, 35.8, 4.5); part('sdiin', P.bnc(13), C.b, 35.8, 4.5); part('cv', P.bnc(13), C.a, 56.4, 4.5); part('cv', P.bnc(13), C.b, 56.4, 4.5);
  { const g = new T.Group; g.add(cy(1.5, .5, P.dark('#0f6a2c', .4))); part('sdiled', g, C.led, 31.4, 4); }
  tx('OUT  HD-SDI  IN', C.led + .2, 45.9, 2.4).position.z += .02 * s; tx('COMPOSITE', C.led, 65.6, 2.4);
  { const g = new T.Group, x = P.xlr('f4'); x.children.slice(3, 5).forEach(o => o.visible = false); x.children[x.children.length - 1].visible = false; x.rotation.z = -Math.PI / 2; x.scale.set(.9, .9, 1); g.add(rb(27, 27, 2, 1, P.dark('#15171a', .5), .3)); put(g, x, 0, 0, .4); put(g, screw(2.2), 10.4, 10.4, 2); put(g, screw(2.2), -10.4, -10.4, 2); part('dcout', g, C.xout, 43.4); const v = M.ws[3] + (size == 15 ? 11.6 : -11.8); dc(v - 2.8, 60.4); tx('OUT', v + 6.4, 60.4, 2.5); tx('12V 4A', v, 64, 2.5); }
  tx(`CS ${size} HD-SDI`, C.mod, 64, 2.9);
  /* side with the buttons. Local x = towards the straight edge */
  const d = k.face(all, 'rear', bh * s, 0, 0), dn = (o, q, y, z = 0) => { put(d, o, -zc(q), -y, z); return o; }, K = M.k, td = (t, q, y, hh = 2.8) => dn(P.text(t, hh, { color: INK, w: 600 }), q, y, .12);
  const LED = {}, btn = (id, q, y) => { const g = new T.Group, m = new T.MeshPhysicalMaterial({ color: '#c9cdc6', roughness: .25, metalness: .1, clearcoat: .7 }), c = cy(2.2, 1.7, m, { top: 1.7, seg: 28 }); g.add(rg(3.1, 2.1, .9, P.NI)); g.add(c); dn(g, q, y); k.part(id, g, { zoom: 4.2 }); LED[id] = [c, m]; };
  btn('up', K.up, 38); btn('menu', K.up, 48.6); btn('left', K.up + 10.3, 48.6); btn('right', K.up - 10.3, 48.6); btn('down', K.up, 58.5); btn('brup', K.br, 38); btn('brdn', K.br, 58.5); btn('ip', K.ip, 38); btn('rot', K.ip, 58.5); btn('red', K.red, 38); btn('off', K.red, 58.5);
  k.screens.push(S => { for (const id in LED) { const [c, m] = LED[id]; c.position.z = (S.key == id ? -.7 : 0) * s; const lit = S.on !== false && (S.bl == id || (S.hot && id != 'red' && id != 'off')); m.color.copy(P.C(lit ? '#ffffff' : '#c9cdc6')); m.emissive.copy(P.C(lit ? '#dfe8ff' : '#000')); m.emissiveIntensity = lit ? .7 : 0; } });
  const ar = (q, y, a) => { const g = new T.Group; g.add(P.flat(pl([[-.45, -1.5], [.45, -1.5], [.45, 0], [1.3, 0], [0, 1.7], [-1.3, 0], [-.45, 0]], .05, W))); g.rotation.z = a; dn(g, q, y, .06); };
  ar(K.up, 33.2, 0); ar(K.up, 63.4, Math.PI); ar(K.up + 16.4, 48.6, Math.PI / 2); ar(K.up - 16.4, 48.6, -Math.PI / 2); ar(K.br, 33.2, 0); ar(K.br, 63.4, Math.PI);
  td('Menu', K.up - .5, 43.6, 3); td('Brightness', K.br - .8, 48.6, 3); td('I/P', K.ip, 32.6, 3); td('Reduced', K.red - 1, 32.6, 3); td('Backlight', K.red - 1.6, 48.6, 3); td('Off', K.red, 63.6, 3);
  { const g = new T.Group, n = 14; for (let i = 0; i < n; i++) { const a = (215 - i * 250 / n) * Math.PI / 180, o = P.flat(bx(.6, .55, .05, W)); o.rotation.z = a; put(g, o, Math.cos(a) * 1.6, Math.sin(a) * 1.6); } const t = P.flat(pl([[-1.1, .4], [1.1, .4], [0, -1.4]], .05, W)); put(g, t, 1.6, -.7); dn(g, K.ip, 63.3, .06); }
  td('CueScript', K.logo, 37.4, 11); td('www.cuescript.tv', K.logo + 4, 52.4, 3); td(`Cuescript ${size} LED HD-SDI`, K.logo + 2, 59.4, 3.4);
  for (const q of M.ws) { on(screw(2.2), q, 62.3); dn(screw(2.2), q, 62.6); } for (const y of [33.2, 45.8, 58.6]) { on(screw(2.3), 7, y); dn(screw(2.3), 6.4, y); }
  P.backlight(k.scene); P.finish(all);
}

/* Behringer SC-ADAT: 3D model and the Guide() call. Text is in content.js.
   Places: Behringer's square-on front and rear photos (2324 px = the stated 82 mm).
   Depth: solved from the angled photo. Housing 103.5 mm plus the 19.6 mm tab gives the stated 123 mm. */
{
const U = 1 / 16, K = 82 / 2324, CY = 24.5, L0 = 103.5, ZF = L0 / 2, PX = 2324, PY = 1182;
function build(k) {
  const b = BehringerParts(k, U), { S, pl, metal, T, lin } = b, scene = k.scene; b.light();
  const paint = (hex, sp = '#020202') => new T.MeshPhongMaterial({ color: lin(hex).multiplyScalar(.33), specular: sp, shininess: 12 });
  const body = paint('#3b3b3b', '#050505'), plateM = paint('#2c2c2c'), W = '#dcdad2', BLU = '#334a82', SK = { zoom: 4 }, RC = 9.65, RM = 8.15;
  const add = (m, x, y, z, ry = 0) => { m.position.set(x * U, y * U, z * U); m.rotation.y = ry; m.castShadow = m.receiveShadow = true; scene.add(m); return m; };
  const X = x => (x - 1162) * K * U, Y = y => (591 - y) * K * U;
  /* outline in photo px */
  const rr = (g, x0, y0, x1, y1, r) => { const q = r * K * U; g.moveTo(X(x0) + q, Y(y1)); g.lineTo(X(x1) - q, Y(y1)); g.absarc(X(x1) - q, Y(y1) + q, q, -Math.PI / 2, 0); g.lineTo(X(x1), Y(y0) - q); g.absarc(X(x1) - q, Y(y0) - q, q, 0, Math.PI / 2); g.lineTo(X(x0) + q, Y(y0)); g.absarc(X(x0) + q, Y(y0) - q, q, Math.PI / 2, Math.PI); g.lineTo(X(x0), Y(y1) + q); g.absarc(X(x0) + q, Y(y1) + q, q, Math.PI, Math.PI * 1.5); return g; };
  const clean = s => { const pt = []; s.getPoints(12).forEach(p => { if (!pt.length || p.distanceTo(pt[pt.length - 1]) > .05 * U) pt.push(p); }); if (pt[0].distanceTo(pt[pt.length - 1]) < .05 * U) pt.pop(); return new T.Shape(pt); };

  /* housing: an extruded profile with the slot for the mounting tab underneath */
  { const s = new T.Shape, A = (cx, cy, r, a, e, w = true) => s.absarc(X(cx), Y(cy), r * K * U, a * Math.PI / 180, e * Math.PI / 180, w);
    s.moveTo(X(150), Y(0)); s.lineTo(X(2174), Y(0)); A(2174, 150, 150, 90, 0); s.lineTo(X(2324), Y(1032)); A(2174, 1032, 150, 0, -90); s.lineTo(X(1530), Y(1182)); s.quadraticCurveTo(X(1482), Y(1182), X(1482), Y(1222)); A(1434, 1222, 48, 0, -90); s.lineTo(X(1382), Y(1270)); s.lineTo(X(1376), Y(1230)); s.lineTo(X(1442), Y(1230)); s.lineTo(X(1442), Y(1178)); s.lineTo(X(880), Y(1178)); s.lineTo(X(880), Y(1230)); s.lineTo(X(948), Y(1230)); s.lineTo(X(942), Y(1270)); s.lineTo(X(890), Y(1270)); A(890, 1222, 48, -90, -180); s.quadraticCurveTo(X(842), Y(1182), X(794), Y(1182)); s.lineTo(X(150), Y(1182)); A(150, 1032, 150, -90, -180); s.lineTo(X(0), Y(150)); A(150, 150, 150, 180, 90);
    const o = clean(s), hole = () => new T.Path(clean(rr(new T.Shape, 63, 65, 2262, 1118, 52)).getPoints()), sl = new T.Shape(o.getPoints()); sl.holes.push(hole()); const g = b.extrude(sl, L0 - 2.4, body, 0); add(g, 0, CY, -ZF + 1.2);
    const ins = (d, r) => clean(rr(new T.Shape, d, d + 2, 2324 - d, 1184 - d - 2, r));
    for (const f of [1, -1]) { const lip = new T.Shape(o.getPoints()); lip.holes.push(new T.Path(ins(44, 95).getPoints())); const a = b.extrude(lip, 1.6, body, .7); add(a, 0, CY, f > 0 ? ZF - 1.6 : -ZF);
      const rim = ins(24, 115); rim.holes.push(hole()); add(k.mesh(new T.ExtrudeGeometry(rim, { depth: 1.5 * U, bevelEnabled: false }), body), 0, CY, f > 0 ? ZF - 1.52 : -ZF + .02); } }
  const face = (rear, holes) => { const p = rr(new T.Shape, 60, 62, 2265, 1121, 50); holes.forEach(([x, y, r]) => { const h = new T.Path; h.absarc(X(x), Y(y), r * U, 0, Math.PI * 2); p.holes.push(h); }); add(b.extrude(p, 1.4, plateM, 0), 0, CY, rear ? -ZF + 2 : ZF - 2, rear ? Math.PI : 0); };
  add(b.box(562 * K, 52 * K, 60, pl('#050505')), 0, CY + (591 - 1204) * K, 0);
  /* feet, mounting tab with its dished hole */
  for (const x of [366.5, 1957.5]) for (const z of [ZF - 4 - 7, -ZF + 11]) { add(b.rbox(13.6, 4.4, 14, .7, pl('#2b2b2b'), .3), (x - 1162) * K, 2.2, z - 7); }
  { const s = new T.Shape, w = 9.75, r = 2.4; s.moveTo(-w * U, -(L0 - .3) * U); s.lineTo(-w * U, (19.6 - r) * U); s.quadraticCurveTo(-w * U, 19.6 * U, (-w + r) * U, 19.6 * U); s.lineTo((w - r) * U, 19.6 * U); s.quadraticCurveTo(w * U, 19.6 * U, w * U, (19.6 - r) * U); s.lineTo(w * U, -(L0 - .3) * U); s.closePath(); const h = new T.Path; h.absarc(0, 11 * U, 4.3 * U, 0, Math.PI * 2); s.holes.push(h);
    const m = b.extrude(s, 1.5, paint('#262626', '#080808'), .15); m.geometry.rotateX(Math.PI / 2); add(m, 0, CY + (591 - 1185) * K, ZF);
    const d = new T.LatheGeometry([[4.35, 0], [3.6, -.25], [2.7, -1.5], [2.3, -1.9], [2.3, -2.7], [2.9, -2.7], [4.3, -1.5]].map(p => new T.Vector2(p[0] * U, p[1] * U)), 36), q = k.mesh(d, new T.MeshPhongMaterial({ color: lin('#262626').multiplyScalar(.33), specular: '#080808', side: T.DoubleSide })); add(q, 0, CY + (591 - 1185) * K, ZF + 11); }

  const TX = (L, a, x0, x1, y, z, c = W) => { const g = L.g; g.save(); g.font = `600 ${z * 1.32 * L.s}px ${b.FONT}`; g.translate(L.X(x0), L.Y(y)); g.scale((x1 - x0) * L.s / g.measureText(a).width, 1); g.fillStyle = c; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(a, 0, 0); g.strokeStyle = c; g.lineWidth = z * .04 * L.s; g.strokeText(a, 0, 0); g.restore(); };
  const chain = (L, x, y, s, c = W) => { const g = L.g, D = Math.PI / 180; g.save(); g.translate(L.X(x), L.Y(y)); g.scale(s * L.s, s * L.s); g.strokeStyle = c; g.lineWidth = 13; g.beginPath(); g.arc(-13, -34, 22, -35 * D, 120 * D, true); g.arc(18, 0, 21, 135 * D, -135 * D, true); g.arc(-13, 34, 22, -120 * D, 35 * D, true); g.stroke(); g.restore(); };
  const well = (r, d, c) => { const g = new T.CylinderGeometry(r * U, r * U, d * U, 48, 1, true).rotateX(Math.PI / 2); g.translate(0, 0, -d / 2 * U); return [{ geo: g, mat: new T.MeshPhongMaterial({ color: lin(c).multiplyScalar(.33), specular: '#000', side: T.BackSide }), flat: 1 }, { ...S(k.mesh(new T.CircleGeometry(r * U, 40), pl(c)), -d), flat: 1 }]; };
  const arc = (r0, r1, a, d, m, up = Math.PI / 2, v = .1) => { const s = new T.Shape; s.absarc(0, 0, r1 * U, up - a, up + a); s.absarc(0, 0, r0 * U, up + a, up - a, true); s.closePath(); return b.extrude(s, d, m, v); };
  const torx = (r = 2.5) => { const st = new T.Shape; for (let i = 0; i <= 72; i++) { const a = i / 72 * Math.PI * 2, q = r * (.47 + .08 * Math.cos(6 * a)) * U; i ? st.lineTo(Math.sin(a) * q, Math.cos(a) * q) : st.moveTo(Math.sin(a) * q, Math.cos(a) * q); } const d = new T.LatheGeometry([[r, 0], [r, .45], [r * .8, 1], [r * .45, 1.3], [0, 1.4]].map(p => new T.Vector2(Math.max(p[0], .001) * U, p[1] * U)), 28); d.rotateX(Math.PI / 2); return [{ ...S(b.ring(r + .22, r, .06, pl('#161616'))), flat: 1 }, { geo: d, mat: new T.MeshPhongMaterial({ color: lin('#4b4b4b').multiplyScalar(.33), specular: '#030303', shininess: 24, side: T.DoubleSide }) }, { ...S({ geometry: new T.ShapeGeometry(st), material: pl('#0c0c0c') }, 1.42), flat: 1 }]; };
  const pushTex = b.tex(400, 120, g => { g.font = `600 118px ${b.FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#4e4d49'; g.save(); g.translate(200, 66); g.scale(380 / g.measureText('PUSH').width, 1); g.fillText('PUSH', 0, 0); g.restore(); });
  const latch = () => { const m = metal('#7d7b75', .5, .35), s = new T.Shape, V = (x, y) => [x * U, y * U], w = 5.03;
    s.moveTo(...V(-2.5, 8.9)); s.lineTo(...V(-2.5, 9.8)); s.lineTo(...V(-3.4, 9.8)); s.quadraticCurveTo(...V(-w, 9.9), ...V(-w, 11.6)); s.lineTo(...V(-w, 13.2)); s.quadraticCurveTo(...V(-4.8, 14.6), ...V(-3.2, 15.2)); s.quadraticCurveTo(...V(0, 16.3), ...V(3.2, 15.2)); s.quadraticCurveTo(...V(4.8, 14.6), ...V(w, 13.2)); s.lineTo(...V(w, 11.6)); s.quadraticCurveTo(...V(w, 9.9), ...V(3.4, 9.8)); s.lineTo(...V(2.5, 9.8)); s.lineTo(...V(2.5, 8.9)); s.closePath();
    return [S(b.extrude(s, .9, m, .2), 1.6), { ink: 1, ...S({ geometry: new T.PlaneGeometry(8 * U, 2.4 * U), material: new T.MeshBasicMaterial({ transparent: true, map: pushTex }) }, 2.56, 0, 12.8) }]; };
  const gap = r => ({ ...S(b.ring(r, r - 1.4, .06, pl('#0b0b0b'))), flat: 1 });
  const core = (r, c, z) => { const s = new T.Shape; s.absarc(0, 0, r * U, Math.PI / 2 + .37, Math.PI * 2.5 - .37); s.lineTo(2.75 * U, (r - 1) * U); s.lineTo(-2.75 * U, (r - 1) * U); s.closePath(); return S(b.extrude(s, 6, c, .25), z - 6); };
  const dots = (pts, z) => ({ ...S({ geometry: b.join(pts.map(([x, y, r]) => new T.CircleGeometry(r * U, 28).translate(x * U, y * U, 0))), material: pl('#050505') }, z), flat: 1 });
  const pin = () => { const g = new T.LatheGeometry([[0, 13], [.5, 12.8], [.82, 12.2], [.9, 11.6], [.9, 0]].reverse().map(p => new T.Vector2(p[0] * U, p[1] * U)), 18); g.rotateX(Math.PI / 2); return g; };
  const male = c => [gap(11.05), S(b.ring(10.7, RM, 1.5, paint(c || '#4d4d4d'))), ...well(RM, 14, c ? '#121824' : '#0e0e0e'), { ...S({ geometry: b.join([[-4, 0], [4, 0], [0, -4]].map(([x, y]) => pin().translate(x * U, y * U, 0))), material: metal('#e8dcae', .3) }, -13.6) }, S(arc(8, 8.45, .4, .5, metal('#d5d3cb', .35, .5)), 1.2), { ...S({ geometry: b.join([[7.1, .75], [7.1, -.75]].map(([x, y]) => b.box(1.7, .22, .1, pl('#000')).geometry.translate(x * U, y * U * 2.9, 0)).concat([[-7.1, .75], [-7.1, -.75]].map(([x, y]) => b.box(1.7, .22, .1, pl('#000')).geometry.translate(x * U, y * U * 2.9, 0)))), material: pl('#050505') }, -13.9), flat: 1 }];
  const female = [gap(11.05), S(b.ring(10.7, RC, 1.5, paint(BLU))), ...well(RC, 6, '#10141d'), core(7.6, paint('#3d558f'), .9), dots([[-4, 0, 1.25], [4, 0, 1.25], [0, -4, 1.25]], .93), ...latch()];

  const dc = (L, x0, x1, y) => { L.wire([[x0, y - 9], [x1, y - 9]], 8, W); const s = (x1 - x0) / 11; for (const i of [0, 4, 8]) L.wire([[x0 + s * i, y + 9], [x0 + s * (i + 3), y + 9]], 8, W); };
  const sec = () => [...torx(2.4), { ...S(b.cyl(.36, .1, pl('#2a2a2a'))), flat: 1 }].map((l, i, a) => i == a.length - 1 ? { ...l, geo: l.geo.translate(0, 0, 1.4 * U) } : l);

  /* ---- front ---- */
  face(false, []);
  const f = b.panel(null, 'left', PX * K, PY * K, K, 0, CY, ZF - .58);
  f.print(70, 72, 2254, 1110, 'rgba(0,0,0,0)', (g, L) => { TX(L, 'SC-ADAT', 118, 648, 160, 78); TX(L, 'IN', 898, 952, 594, 40); L.W = W; L.area(1571, 557, 1750, 630, W, 22); TX(L, 'OUT', 1602, 1718, 595, 40, '#2b2b2a');
    L.line(306, 722, 428, 792, 34, 14); L.wire([[338, 757], [398, 757]], 13, W); TX(L, '5V IN', 182, 318, 1047, 40); dc(L, 337, 413, 1047); TX(L, '0.2A', 432, 552, 1047, 40);
    TX(L, 'SYNC', 670, 823, 976, 40); TX(L, '1-8', 698, 794, 1047, 40); TX(L, '9-16', 1043, 1173, 1047, 40); TX(L, '1-8', 1421, 1516, 1047, 40); TX(L, '9-16', 1767, 1896, 1047, 40); }, 45).material.transparent = true;
  f.many(null, [748, 1110, 1471, 1833].map(x => [x, 490]), torx(2.4)); f.many(null, [[177, 555], [2146, 628]], sec());
  { const oval = (w, h) => { const s = new T.Shape, q = h / 2 * U, a = (w / 2 - h / 2) * U; s.absarc(a, 0, q, -Math.PI / 2, Math.PI / 2); s.absarc(-a, 0, q, Math.PI / 2, Math.PI * 1.5); s.closePath(); return s; };
    const o = oval(8.6, 2.95); o.holes.push(new T.Path(oval(8.1, 2.45).getPoints(10))); f.one('usb', 370, 901, [{ ...S({ geometry: new T.ShapeGeometry(oval(9.5, 3.7), 12), material: pl('#0b0b0b') }, 0), flat: 1 }, S(k.mesh(new T.ExtrudeGeometry(o, { depth: .3 * U, bevelEnabled: false, curveSegments: 12 }), metal('#c9c9c6', .3, .6))), { ...S({ geometry: new T.ShapeGeometry(oval(8.1, 2.45), 12), material: pl('#030303') }, .04), flat: 1 }, { ...S(b.rbox(6.4, .7, .2, .1, pl('#1f1f1f'), .02), .05), flat: 1 }, { ...S({ geometry: b.join([-2.5, 2.2].map(x => b.box(1.7, .12, .05, pl('#fff')).geometry.translate(x * U, 0, 0))), material: metal('#cfcfca', .3) }, .27), flat: 1 }], SK); }
  const tos = c => { const p = (x, y) => [x * K, -y * K], q = [[-89, -103], [89, -103], [89, -34], ...Array.from({ length: 9 }, (_, i) => { const a = -Math.PI / 2 + Math.PI * i / 8; return [89 + 3 + 17 * Math.cos(a), 0 + 22 * Math.sin(a)]; }), [89, 34], [89, 48], [62, 76], [-62, 76], [-89, 48], [-89, 34], ...Array.from({ length: 9 }, (_, i) => { const a = Math.PI / 2 + Math.PI * i / 8; return [-89 - 3 + 17 * Math.cos(a), 22 * Math.sin(a)]; }), [-89, -34]].map(a => p(...a));
    const fr = b.shape([[-139, -138], [139, -138], [139, 107], [-139, 107]].map(a => p(...a))); fr.holes.push(new T.Path(q.map(a => new T.Vector2(a[0] * U, a[1] * U)))); const gap = b.shape([[-144, -143], [144, -143], [144, 112], [-144, 112]].map(a => p(...a)));
    return [{ ...S({ geometry: new T.ShapeGeometry(gap), material: pl('#090909') }, 0), flat: 1 }, S(k.mesh(new T.ExtrudeGeometry(fr, { depth: .8 * U, bevelEnabled: false }), paint('#474747'))), { ...S({ geometry: new T.ShapeGeometry(b.shape(q)), material: paint(c) }, .3), flat: 1 }, { ...S(b.frame(96 * K, 135 * K, .12, .16, .15, paint(c == '#8a8a88' ? '#73736f' : '#2c2c2c')), .3, 0, 5 * K), flat: 1 }]; };
  f.one('in1', 749, 790, tos('#8a8a88'), SK); f.one('in2', 1110, 790, tos('#8a8a88'), SK); f.one('out1', 1472, 790, tos('#3c3c3c'), SK); f.one('out2', 1833, 790, tos('#3c3c3c'), SK);

  /* ---- rear ---- */
  face(true, [[980, 590, RC], [1700, 590, RM]]);
  const r = b.panel(null, 'right', PX * K, PY * K, K, 0, CY, -ZF + .58);
  r.print(70, 72, 2254, 1110, 'rgba(0,0,0,0)', (g, L) => { TX(L, 'SC-ADAT', 116, 646, 160, 78); TX(L, 'STAGECONNECT', 1472, 2060, 180, 56); chain(L, 2156, 181, 1); chain(L, 549, 684, .92); TX(L, 'SYNC', 285, 437, 513, 40); g.lineCap = 'round'; L.wire([[476, 506], [512, 506], [530, 511], [543, 524], [549, 542], [549, 588]], 8, W);
    TX(L, 'CLIENT', 879, 1084, 1047, 40); TX(L, 'HOST', 1628, 1782, 1047, 40); TX(L, '12V', 1550, 1638, 976, 40); dc(L, 1657, 1733, 976); TX(L, '18W', 1752, 1857, 976, 40); }, 45).material.transparent = true;
  r.many(null, [[699, 310], [1262, 875], [1422, 310], [1985, 875]], torx(2.4)); r.many(null, [[177, 628], [2146, 555]], sec());
  r.many(null, [[366, 633], [366, 993]], [S(b.rbox(6.65, 3.65, .5, .9, paint('#404040'), .2))]);
  r.one('sync', 365, 813, [{ ...S(b.rbox(5.4, 5.3, .06, .4, pl('#040404'), .01)), flat: 1 }, S(b.rbox(4.6, 4.7, 2.2, .35, paint('#2d2d2d', '#080808'), .3))], { ...SK, press: .05 });
  r.many('scled', [[546, 838]], [S(b.cyl(1.68, .15, pl('#0a0a0a')))], SK); r.one('scled', 546, 838, [{ geo: new T.SphereGeometry(1.55 * U, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2).rotateX(Math.PI / 2).scale(1, 1, .7).translate(0, 0, .15 * U), mat: new T.MeshBasicMaterial({ color: lin('#25f04a'), toneMapped: false }), ink: 1 }], SK); r.lit('scled', 546, 838, '#25f04a', .1, .1, .3);
  r.one('client', 980, 590, female, SK); r.one('host', 1700, 590, male(BLU), SK);

  /* ---- top ---- */
  const t = b.panel(null, 'top', 60, 60, 1, 0, CY + 591 * K + .02, 0);
  t.print(3, 22, 57, 38, 'rgba(0,0,0,0)', (g, L) => TX(L, 'BEHRINGER', 4.7, 55.3, 30, 6, W), 40).material.transparent = true;
}
Guide({
  title: 'Behringer SC-ADAT', maker: 'Behringer', example: 'add ADAT channels to a WING', manual: MAN, sources: SRC, dist: 13, center: [0, 1.5, 0], floor: 0,
  views: { all: { n: 'Front, angled', az: -28, el: 20, d: 12, t: [0, 1.4, 0] }, front: { n: 'Front', az: 0, el: 4, d: 11, t: [0, 1.5, 3.2] }, back: { n: 'Back', az: 180, el: 4, d: 11, t: [0, 1.5, -3.2] }, side: { n: 'Side', az: 90, el: 10, d: 13, t: [0, 1.4, 0] }, top: { n: 'Top', az: 0, el: 84, d: 15, t: [0, 1.4, 0] } },
  start: { n: 'Pick a part', what: 'Drag to turn it. Tap any connector, light or button to read what it does. Look at “How the channels and the clock run” before you choose a clock with the SYNC button.' },
  groups: GROUPS.map(g => ({ zoom: 4, ...g })), controls: CONTROLS, menus: MENUS, tasks: TASKS, gaps: GAPS, unsure: UNSURE, build,
  modelNote: 'Places come from Behringer’s square-on photos, the depth from the angled photo and the stated size.', intro: 'A converter between ADAT and StageConnect. Every part is explained from the manual.',
});
}

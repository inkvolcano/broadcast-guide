/* Shared parts of the Allen & Heath stage boxes (AudioRacks, DX, GX and DT units): the portable case with rubber corners, sockets turned to any side, small mains parts, print helpers.
   const G = StageBox(k, P, D, B). Faces come from B.panel in ../allen-heath-sq/boxes.js: millimetres, x to the right, y DOWN from the top left corner. */
function StageBox(k, P, D, B) {
  const { T, S, many, pl, satin, metal, rb, bx, cy, pt, rg, lathe } = P, { arr, W } = B, U = P.U, scene = k.scene, RED = '#e0322c', BLK = '#141517';
  /* the same layers turned by a quarter turn or more; deg counts anticlockwise */
  const turn = (L, deg) => L.map(l => { const g = l.geo.clone(); g.rotateZ(deg * Math.PI / 180); return { ...l, geo: g }; });
  const shiftL = (L, x, y, z = 0) => L.map(l => ({ ...l, geo: l.geo.clone().translate(x * U, y * U, 0), z: (l.z || 0) + z * U }));
  const ether = (deg = 0, ring) => turn([...B.ether(), ...(ring ? [S(rg(11.6, 9.3, .4, pl(ring, 2)), null, 2.9)] : [])], deg);
  /* face on the right (s = 1) or left (s = -1) end of a box. up: 'y' = upright, 'z' = the front edge of the box is the top of the picture (right end only) */
  const endFace = (s, X, d, h, y0, up = 'y') => { const F = up == 'z' ? B.panel(h, d, 0) : B.panel(d, h, 0), m = new T.Matrix4(), v = (x, y, z) => new T.Vector3(x, y, z); if (up == 'z') { m.makeBasis(v(0, 1, 0), v(0, 0, 1), v(1, 0, 0)); F.g.position.set(X * U, (y0 + h / 2) * U, d / 2 * U); } else { m.makeBasis(v(0, 0, -s), v(0, 1, 0), v(s, 0, 0)); F.g.position.set(s * X * U, (y0 + h) * U, 0); } F.g.quaternion.setFromRotationMatrix(m); return F; };
  /* picture on the top plate; draw in millimetres from its middle, y towards the back */
  const topSign = (y, w, h, zc, col, o = {}) => { const g = k.group(scene, 0, y * U, zc * U); g.rotation.x = -Math.PI / 2; return P.sheet(g, -w / 2 - 2, -h / 2 - 2, w / 2 + 2, h / 2 + 2, 5, p => D.brand(p, -w / 2, -h / 2, w, h, col, col), { alpha: 1, z: .3, ...o }); };
  /* portable case of the AB168, DX168 and DT168: housing 362 × 154 × 165 mm, rubber ends 389.6 × 182.1 × 189 mm */
  const crate = (o = {}) => { const w = 362, h = 154, d = 165, y0 = 14, skin = satin(o.skin || '#232527', '#141414', 16), rub = satin('#131416', '#111111', 10);
    const b = rb(w, h, d, 1.5, skin, .8); b.position.set(0, (y0 + h / 2) * U, 0); b.updateMatrixWorld(); const bb = new T.Box3().setFromObject(b); b.position.z += -d / 2 * U - bb.min.z; b.castShadow = b.receiveShadow = true; scene.add(b); k.part('case', b, { zoom: 6, press: 0 });
    const q = (x, y, r, a0) => arr(5, i => { const t = (a0 - 90 * i / 4) * Math.PI / 180; return [x + Math.cos(t) * r, y + Math.sin(t) * r]; }), dip = arr(17, i => { const t = i / 16; return [32 + 125 * t, -9.7 * Math.sin(Math.PI * t) ** 1.15]; });
    /* outline seen from the right end: x = distance from the front of the rubber, y = down from its top */
    const top = [...q(5, -5, 5, 180), ...dip, ...q(184, -5, 5, 90), ...q(185, -28, 4, 0), ...q(162, -29, 3, -90), [156, -26], [152, -24], [37, -24], [33, -26], ...q(27, -29, 3, 0), ...q(4, -28, 4, -90)].reverse();
    for (const s of [-1, 1]) { const g = new T.Group(); for (const f of [1, -1]) { const m = pt(f > 0 ? top : top.map(([x, y]) => [x, -y]).reverse(), 31.8, rub, 1.2); m.castShadow = m.receiveShadow = true; const e = new T.Group(); e.add(m); e.rotation.y = Math.PI / 2; e.position.set((s > 0 ? 163 : -194.8) * U, (f > 0 ? 182.1 : 0) * U, 94.5 * U); g.add(e); } scene.add(g); k.part('corners', g, { zoom: 6, press: 0 });
      /* screw holes in the rubber, on the end and on the top */
      const E = k.group(scene, s * 194.9 * U, 0, 0); E.rotation.y = s * Math.PI / 2; many(E, null, [-74.5, 74.5].flatMap(z => [21.6, 160.5].map(y => [z, y])), [S(rg(5, 4, .3, pl('#2b2d30'))), S(cy(4.2, .15, pl('#050506')))]);
      const Q = k.group(scene, 0, 182.2 * U, 0); Q.rotation.x = -Math.PI / 2; many(Q, null, [-74.5, 74.5].map(z => [s * 181, z]), [S(rg(5, 4, .3, pl('#2b2d30'))), S(cy(4.2, .15, pl('#050506')))]); }
    /* handle */
    { const V = (x, y) => new T.Vector3(x * U, y * U, 0), yb = 182.1 - 14 - 127.3, yt = 182.1 - 14 - 27, xo = 218.9, r = 15, c = new T.CurvePath(), Q = (a, b, e) => c.add(new T.QuadraticBezierCurve3(a, b, e)); c.add(new T.LineCurve3(V(181, yb), V(xo - r, yb))); Q(V(xo - r, yb), V(xo, yb), V(xo, yb + r)); c.add(new T.LineCurve3(V(xo, yb + r), V(xo, yt - r))); Q(V(xo, yt - r), V(xo, yt), V(xo - r, yt)); c.add(new T.LineCurve3(V(xo - r, yt), V(181, yt)));
      const g = new T.TubeGeometry(c, 90, 3.75 * U, 18); g.scale(1, 1, 1.64); g.computeVertexNormals(); const m = new T.Mesh(g, o.handle || metal('#b9bdc1', .38, .75)); m.position.z = (d / 2 - (o.hz || 38)) * U; m.castShadow = m.receiveShadow = true; scene.add(m); k.part('handle', m, { zoom: 5, press: 0 }); }
    const F = B.panel(w, h, d / 2 + .1, 1, y0), E = endFace(1, 181.1, d, h, y0, 'z'), L = endFace(-1, 181.1, d, h, y0), R = B.panel(w, h, -d / 2 - .1, -1, y0);
    if (o.sign !== 0) topSign(y0 + h, o.signW || 318, o.signH || 40, 0, o.sign || '#141516');
    const bot = k.group(scene, 0, y0 * U, 0); bot.rotation.x = Math.PI / 2; many(bot, null, [-120, 0, 120].map(x => [x, 74]), P.screw(2.2, '#3a3d41'));
    return { F, E, L, R, w, h, d, y0 }; };
  /* sockets: round plastic fuse holder, plain mains inlet with two screws, push switch, cable clamp pointing down */
  const fuse = (F, id, x, y, r = 7, deg = 0) => F.put(id, [[x, y]], turn([S(rg(r, r * .72, 2.4, pl('#111214', 1.5))), S(cy(r * .74, 1.8, pl('#0b0c0d', 1.4))), S(bx(r * 1.1, 1.3, .4, pl('#000')), null, 1.75)], deg), { zoom: 4 });
  const iec = (F, id, x, y, deg = 0, sc = 19.9, w = 34, h = 25) => F.put(id, [[x, y]], turn([S(rb(w, h, 2.4, 3.4, pl('#0c0d0e', 1.5), .6)), ...shiftL(B.well(0, 0, 0), 0, 0, 2.2), ...[-sc, sc].flatMap(a => shiftL(P.screw(2.7), a, 0))], deg), { zoom: 4, z: .15 });
  const pushSw = (F, id, x, y, r = 5.4) => F.put(id, [[x, y]], [S(rg(r, r * .8, 1, pl('#0a0a0b'))), S(lathe([[0, 5], [r * .66, 5], [r * .76, 4.2], [r * .78, 0]], pl('#17191b', 1.5), 28))], { zoom: 3, press: 1.5, z: .15 });
  const clamp = (F, x, y, deg = 0) => F.put('clamp', [[x, y]], turn([S(rb(9, 13, 8, 2, pl('#0b0c0c', 1.3), .8), null, 0, 0, -8), S(rb(9.4, 9, 2.4, 3, pl('#0b0c0c', 1.3), .5)), ...shiftL(P.screw(2.6), 0, 0, 2.4)], deg), { zoom: 4 });
  /* print: name of the maker in one line, x, y = left end of the base line */
  const brand = (g, x, y, w, h, amp = W, col = W) => D.brand(g.p, g.X(x), g.Y(y), w, h, col, amp);
  /* one word stretched to a width; font = css font of 100 px */
  const word = (g, s, x, y, w, h, font = 'bold 100px "Arial Narrow","Liberation Sans Narrow",Arial', col = W) => { const c = g.p.g; c.save(); c.font = font; c.fillStyle = col; c.textAlign = 'left'; c.textBaseline = 'alphabetic'; c.translate(g.p.X(g.X(x)), g.p.Y(g.Y(y))); c.scale(w / c.measureText(s).width, h / 71.6); c.fillText(s, 0, 0); c.restore(); };
  /* text along a circle; a0 = angle of its middle in degrees (0 = right, 90 = top), read clockwise */
  const arc = (g, s, x, y, r, a0, h, col = W) => { const c = g.p.g; c.save(); c.font = `bold ${h * 1.36}px ${P.FONT}`; c.fillStyle = col; c.textAlign = 'center'; c.textBaseline = 'middle'; const ws = [...s].map(q => c.measureText(q).width), tot = ws.reduce((a, b) => a + b, 0); let u = -tot / 2; [...s].forEach((q, i) => { const a = a0 * Math.PI / 180 - (u + ws[i] / 2) / r; u += ws[i]; c.save(); c.translate(g.p.X(g.X(x)) + Math.cos(a) * r, g.p.Y(g.Y(y)) - Math.sin(a) * r); c.rotate(Math.PI / 2 - a); c.fillText(q, 0, 0); c.restore(); }); c.restore(); };
  const small = (g, L, x, y, w, h, st = h * 1.75) => L.forEach((s, i) => { if (s) g.p.text(s, g.X(x), g.Y(y + i * st), h, W, 'left', 'normal', w); });
  /* lock hole for a cable lock, with its sign */
  const lock = (g, x, y, s = 1) => { g.round(W, x - 2 * s, y - 1 * s, x + 2 * s, y + 3 * s, .4); g.ring(x, y - 1.4 * s, 1.4 * s, .7 * s); g.t('K', x, y + 1.1 * s, 2 * s, 'center', BLK); };
  return { turn, shiftL, ether, endFace, topSign, crate, fuse, iec, pushSw, clamp, brand, word, arc, small, lock, RED, BLK };
}

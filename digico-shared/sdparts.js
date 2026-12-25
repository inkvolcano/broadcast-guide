/* 3D parts that the DiGiCo SD consoles share. const p = SDParts(k, b, U) with b = BehringerParts(k, U, gain). Sizes in mm, from DiGiCo's scale drawings (SD Range brochure, 2016). */
function SDParts(k, b, U) {
  const { S, pl, metal, T } = b, scene = k.scene, p = {}, add = p.add = (m, q = scene) => { m.castShadow = m.receiveShadow = true; q.add(m); return m; };
  /* A side outline [d, h] pulled along x. d = mm from the front edge, h = mm above the floor, z0 = the d of the scene centre. */
  p.slab = (pts, x0, x1, m, v, z0) => { const s = new T.Shape(pts.map(([d, h]) => new T.Vector2(d * U, h * U))), e = new T.Mesh(new T.ExtrudeGeometry(s, { depth: (x1 - x0 - 2 * v) * U, bevelEnabled: v > 0, bevelSize: v * U, bevelThickness: v * U, bevelOffset: -v * U, bevelSegments: 5 }), m); e.rotation.y = Math.PI / 2; e.position.set((x0 + v) * U, 0, z0 * U); return add(e); };
  p.plane = (d, h, a, z0) => { const g = new T.Group(); g.position.set(0, h * U, (z0 - d) * U); g.rotation.x = (a - 90) * Math.PI / 180; scene.add(g); return g; };
  /* Round corners on a side outline: each point may carry a radius [d, h, r]. */
  p.round = pts => { const n = pts.length, o = []; pts.forEach((a, i) => { const r = a[2] || 0; if (!r) return o.push([a[0], a[1]]); const A = pts[(i + n - 1) % n], B = pts[(i + 1) % n], at = q => { const x = q[0] - a[0], y = q[1] - a[1], l = Math.hypot(x, y), t = Math.min(r / l, .5); return [a[0] + x * t, a[1] + y * t]; }, s = at(A), e = at(B); for (let j = 0; j <= 7; j++) { const t = j / 7, u = 1 - t; o.push([u * u * s[0] + 2 * u * t * a[0] + t * t * e[0], u * u * s[1] + 2 * u * t * a[1] + t * t * e[1]]); } }); return o.filter((a, i) => { const q = o[(i + o.length - 1) % o.length]; return Math.hypot(a[0] - q[0], a[1] - q[1]) > .3; }); };
  /* Black hand rail: cross-section [x, depth] pulled along the slope of a plane group, from y0 to y1. */
  p.rail = (g, pts, y0, y1, m) => { const e = new T.Mesh(new T.ExtrudeGeometry(new T.Shape(pts.map(([x, n]) => new T.Vector2(x * U, n * U))), { depth: (y1 - y0) * U, bevelEnabled: false }), m); e.rotation.x = -Math.PI / 2; e.position.y = y0 * U; return add(e, g); };
  const BLK = pl('#0d0d0f'), RUB = pl('#131417');
  /* Round silver key with a clear ring that lights up. */
  p.rkey = () => [S(b.cyl(6, .7, pl('#08080a'), 5.8)), S(b.cyl(5, 2, pl('#8f9396'), 4.7)), S(b.cyl(4, 3.4, metal('#a9adb0', .34, .55), 3.1), .4)];
  p.ringG = new T.RingGeometry(4.15 * U, 4.95 * U, 32);
  /* Square key, 16 x 13, in a black well. The cap is a glowing face made by the caller. */
  p.sq = c => [S(b.rbox(16.6, 14.2, 1, 1.4, BLK, .2)), { ...S(b.rbox(15, 12.4, 3, 1.4, pl(c), .7), .5), flat: 1 }];
  /* Black fluted knob, 14 wide, 16 high, on a clear foot. */
  p.knob = () => { const n = 6, prof = (r, t) => { const s = new T.Shape(); for (let i = 0; i <= 72; i++) { const a = i / 72 * Math.PI * 2, c = r - t * Math.pow(Math.max(0, Math.cos(a * n)), 2), x = Math.cos(a) * c * U, y = Math.sin(a) * c * U; s[i ? 'lineTo' : 'moveTo'](x, y); } return s; };
    return [S(b.cyl(7.4, 1.4, pl('#c9cccd'), 7.1)), { geo: new T.ExtrudeGeometry(prof(6.1, .9), { depth: 12 * U, bevelEnabled: true, bevelSize: .7 * U, bevelThickness: 1.6 * U, bevelSegments: 4 }).translate(0, 0, 3 * U), mat: pl('#17181a') }, { geo: new T.SphereGeometry(5.4 * U, 20, 8, 0, Math.PI * 2, 0, Math.PI / 2).rotateX(Math.PI / 2).scale(1, 1, .32).translate(0, 0, 16 * U), mat: pl('#1d1e21') }]; };
  p.kring = new T.RingGeometry(7.5 * U, 8.2 * U, 40);
  /* Fader cap: black, 11.7 x 25, dished with ribs. */
  p.saddle = () => { const g = new T.ExtrudeGeometry(b.shape([[-12.5, 0], [12.5, 0], [11.6, 9.5], [10, 11.6], [7, 9.4], [6.4, 7.4], [5.8, 8.4], [3.2, 6.8], [2.6, 5.8], [2, 6.6], [.5, 6.2], [.4, 7.2], [-.4, 7.2], [-.5, 6.2], [-2, 6.6], [-2.6, 5.8], [-3.2, 6.8], [-5.8, 8.4], [-6.4, 7.4], [-7, 9.4], [-10, 11.6], [-11.6, 9.5]]), { depth: 11.3 * U, bevelEnabled: false }); g.applyMatrix4(new T.Matrix4().set(0, 0, 1, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1)); g.translate(-5.65 * U, 0, 3 * U); return [{ geo: g, mat: pl('#1b1c1f') }, S(b.box(1.6, 9, 3.4, BLK))]; };
  p.slot = l => ({ ...S(b.box(3.2, l, .12, pl('#030303')), .02), flat: 1 });
  p.holes = (xy, r, c = '#040404') => ({ ...S({ geometry: b.join(xy.map(([x, y]) => new T.CircleGeometry(r * U, 10).translate(x * U, y * U, 0))), material: pl(c) }), flat: 1 });
  p.slits = (n, dx, w, h, c = '#050506') => ({ ...S({ geometry: b.join(Array.from({ length: n }, (_, i) => new T.ShapeGeometry(b.shape([[-w / 2, -h / 2 + 1], [0, -h / 2], [w / 2, -h / 2 + 1], [w / 2, h / 2 - 1], [0, h / 2], [-w / 2, h / 2 - 1]])).translate((i - (n - 1) / 2) * dx * U, 0, 0))), material: pl(c) }), flat: 1 });
  p.bnc = () => [S(b.cyl(8, 1.4, metal('#b9bdbe'), 8)), S(b.ring(6.3, 4.8, 9, metal('#c9cdcc', .25))), S(b.cyl(4.8, 6, pl('#cfd0c8'))), { ...S(b.cyl(1, .3, metal('#d8b04a')), 6), flat: 1 }];
  p.vga = () => [S(b.rbox(31, 13, 1, 1.4, metal('#b9bdbe', .4))), S(b.shapeMesh([[-8.6, -3.8], [8.6, -3.8], [9.6, 3.8], [-9.6, 3.8]], 4, metal('#a4a8a9', .35)), 1), { ...S(b.shapeMesh([[-7.8, -3.1], [7.8, -3.1], [8.7, 3.1], [-8.7, 3.1]], .1, pl('#1c2a55')), 5), flat: 1 }, { ...S({ geometry: b.join([1.9, 0, -1.9].flatMap((y, j) => Array.from({ length: 5 }, (_, i) => new T.CircleGeometry(.5 * U, 8).translate((-4.6 + i * 2.3 + (j == 1 ? -.6 : 0)) * U, y * U, 0)))), material: pl('#000') }, 5.15), flat: 1 }, S(b.cyl(2.7, 4.6, metal('#b9bdbe')), 0, -12.5), S(b.cyl(2.7, 4.6, metal('#b9bdbe')), 0, 12.5)];
  p.glow = (c, on) => new T.MeshBasicMaterial({ color: b.lin(c), toneMapped: false });
  return p;
}

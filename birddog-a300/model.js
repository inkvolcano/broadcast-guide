/* 3D model of the BirdDog A300 outdoor camera. Millimetres; y = height above the bottom, lens towards +z.
   Measured in the size drawing of the guide (printed page 46: 183 wide, 423 high, 118.8 between the mounting holes). The two round windows follow BirdDog's product photos, because the drawing shows them square. The cable is the one of the Bolin SD500 (../bolin-sd500/model.js). */
function A300MODEL(k) {
  const T = k.T, s = .036, P = HDParts(k, s), X = PTZShape(k, P, s), { cy, rg, put, pl, rb } = P, { grid, lathe, on } = X, all = new T.Group; k.scene.add(all); all.position.y = -211.5 * s;
  const two = m => { m.side = T.DoubleSide; return m; }, WH = two(k.mat('#d9dcdc', { roughness: .5, metalness: 0 })), WH2 = two(k.mat('#cfd2d2', { roughness: .6 })), DIM = two(k.mat('#a6aaab', { roughness: .8 })), BLK = two(P.dark('#0b0c0e', .45)), HOLE = P.HOLE, MET = k.mat('#b9bcbe', { metalness: .8, roughness: .35 }), R = 91.5, YC = 331.5, IN = 49.7, Y0 = 101.2;
  const dimple = () => { const g = new T.Group, o = cy(4.6, .15, DIM); o.scale.x = 1.25; g.add(o); put(g, cy(2.7, .5, MET), 1, 0, .1); put(g, cy(1.4, .05, HOLE, { seg: 6 }), 1, 0, .6); return g; };
  const word = (g, t, h, y, r, adv, ink) => { let x = 0; const w = [...t].map(c => adv[c]), W = w.reduce((a, b) => a + b); [...t].forEach((c, i) => { const m = (x + w[i] / 2 - W / 2) * h; x += w[i]; on(g, P.text(c, h, { color: ink, w: 700 }), m / r * 180 / Math.PI, y, r + .3); }); };
  /* base */
  const base = new T.Group; lathe([[0, .4], [86.8, .4], [87.4, 0], [90, 0], [R, 1.5], [R, 86.9], [90, 88.4], [84, 88.4], [82.5, 88]], WH, base); lathe([[82.5, 88], [82.5, 94], [81.6, 94.4], [81.6, 95.4], [82.5, 95.8], [82.5, 102]], WH2, base, 120, 0);
  for (const a of [30, 75, 150, 210, 255, 330]) on(base, cy(1.7, .1, HOLE), a, 91.6, 82.55); word(base, 'NDI', 12, 48, R, { N: .86, D: .82, I: .4 }, '#55595d');
  const bot = new T.Group; bot.rotation.x = Math.PI / 2; base.add(bot); for (const [x, y] of [[79, 0], [-79, 0], [0, 79], [0, -79]]) { const g = new T.Group; g.add(rg(4.4, 3.9, .15, DIM)); g.add(cy(3.8, .1, WH2)); g.add(pl([[-2.4, -.4], [2.4, -.4], [2.4, .4], [-2.4, .4]], .15, HOLE)); g.add(pl([[-.4, -2.4], [.4, -2.4], [.4, 2.4], [-.4, 2.4]], .15, HOLE)); put(bot, g, x, y, 0); }
  put(bot, rg(12.4, 9.6, 2.4, P.dark('#17181a', .7)), -15, -69, 0); k.part('housing', base, { zoom: 14, at: [60 * s, 45 * s, 60 * s] }); all.add(base);
  { const g = new T.Group, f = new T.Group; f.rotation.x = Math.PI / 2; g.add(f); for (const x of [-59.4, 59.4]) for (const y of [-59.4, 59.4]) { const q = new T.Group; q.add(pl(P.rr(19, 19, 7), .2, WH2)); put(q, rg(5.4, 4, .6, MET), 0, 0, .2); put(q, cy(4, .1, HOLE), 0, 0, .25); q.rotation.z = Math.PI / 4; put(f, q, x, y, 0); } k.part('holes', g, { zoom: 14, el: -80 }); all.add(g); }

  /* turning part: two shells with the head between them */
  const yoke = new T.Group; all.add(yoke); const arms = new T.Group, zm = Math.sqrt(R * R - IN * IN);
  for (const e of [-1, 1]) {
    grid(64, 48, (v, u) => { const y = v < .4 ? v / .4 * (YC - Y0) : 0, h = v < .4 ? 0 : Math.sin((v - .4) / .6 * Math.PI / 2) * zm, r = Math.sqrt(R * R - h * h), zz = Math.sqrt(Math.max(0, r * r - IN * IN)), z = (u * 2 - 1) * zz; return [e * Math.sqrt(r * r - z * z), v < .4 ? Y0 + y : YC + h, z]; }, WH, arms, [e, 0, 0]);
    const o = []; for (let i = 0; i <= 40; i++) { const a = i / 40 * Math.PI; o.push([Math.cos(a) * zm, YC + Math.sin(a) * zm]); } o.push([-zm, Y0], [zm, Y0]); const h = k.face(arms, e > 0 ? 'front' : 'rear', e * IN * s, 0, 0); h.add(pl(o, .3, WH2)); 
    grid(1, 48, (v, u) => { const z = (u * 2 - 1) * zm; return [e * (IN + v * (Math.sqrt(R * R - z * z) - IN)), Y0, z]; }, WH2, arms, [0, -1, 0]);
    /* the thin line that follows the edge of the shell */
    { const q = IN + 5.5, z2 = Math.sqrt(R * R - q * q), pts = []; pts.push([q, Y0, z2]); for (let i = 0; i <= 40; i++) { const a = i / 40 * Math.PI; pts.push([q, YC + Math.sin(a) * z2, Math.cos(a) * z2]); } pts.push([q, Y0, -z2]); const c = new T.CatmullRomCurve3(pts.map(p => new T.Vector3(e * p[0] * s, p[1] * s, p[2] * s)), false, 'catmullrom', .01), l = k.mesh(new T.TubeGeometry(c, 160, .18 * s, 5), DIM); l.userData.ink = 0; arms.add(l); }
    for (const y of [162.5, 321]) for (const b of [0, 1]) { const a = Math.asin(70.7 / R) * 180 / Math.PI; on(arms, dimple(), e * (b ? 180 - a : a), y, R); }
    for (const b of [1, -1]) { const d = new T.Vector3(e * .72, .66, b * .2).normalize(), q = new T.Group; q.position.copy(d).multiplyScalar(R * s); q.position.y += YC * s; q.lookAt(q.position.clone().add(d)); q.add(dimple()); arms.add(q); } }
  const RM = 91.1, W2 = 49.2, zf = x => Math.sqrt(RM * RM - x * x), top = (x, z, l) => Math.min(YC - Math.sqrt(Math.max(0, 93.5 * 93.5 - x * x - z * z)), l + (RM - Math.abs(z)) * .85);
  for (const [e, l] of [[1, 192], [-1, 224]]) grid(20, 40, (v, u) => { const x = (u * 2 - 1) * W2, z = zf(x); return [x, Y0 + v * (top(x, z, l) - Y0), e * z]; }, WH, arms, [0, 0, e]);
  grid(80, 40, (v, u) => { const x = (u * 2 - 1) * W2, z = zf(x) * (v * 2 - 1); return [x, top(x, z, z > 0 ? 192 : 224), z]; }, WH2, arms, [0, 1, 0]); grid(1, 40, (v, u) => { const x = (u * 2 - 1) * W2; return [x, Y0, zf(x) * (v * 2 - 1)]; }, WH2, arms, [0, -1, 0]);
  word(arms, 'BirdDog', 13.5, 148, RM, { B: .84, i: .36, r: .5, d: .8, D: .88, o: .8, g: .8 }, '#128a2c'); k.part('arms', arms, { zoom: 16, az: 40, at: [75 * s, 230 * s, 45 * s] }); yoke.add(arms);

  /* head: a ball with flat sides, a large round window and a small one below it */
  const head = new T.Group, ball = new T.Group, RH = 90.6, CX = 47.6, LY = 36, IY = -29, NV = 200, NU = 280; head.position.y = YC * s; yoke.add(head); const pt = (v, u) => { const th = v * Math.PI, ph = u * Math.PI * 2; return [Math.max(-CX, Math.min(CX, Math.sin(th) * Math.sin(ph) * RH)), Math.cos(th) * RH, Math.sin(th) * Math.cos(ph) * RH]; };
  grid(NV, NU, (v, u) => pt(v, u), WH, ball, 0, (x, y, z) => { return z > 0 && (Math.hypot(x, y - LY) < 33.4 || Math.hypot(x, y - IY) < 22.4); });
  const sph = (g, o, x, y, r = RH, e = 1) => { const z = e * Math.sqrt(r * r - x * x - y * y), q = new T.Group; q.position.set(x * s, y * s, z * s); q.lookAt(q.position.clone().multiplyScalar(2)); q.add(o); g.add(q); return q; };
  { const d = dimple(); d.rotation.z = Math.PI / 2; sph(ball, d, 0, 85.7); const f = dimple(); f.rotation.z = Math.PI / 2; sph(ball, f, 0, -80.6); const c = cy(3, .12, DIM); c.scale.x = 1.3; sph(ball, c, -34, -4); }
  k.part('ball', ball, { zoom: 14, at: [-30 * s, 60 * s, 55 * s] }); head.add(ball);
  { const g = new T.Group, F = k.face(g, 'left', 0, LY * s, 0); put(F, rg(37, 34.4, 46, WH), 0, 0, 40); put(F, rg(35, 34, 40, BLK), 0, 0, 44.5); put(F, cy(35, 1, BLK), 0, 0, 44); const LB = P.dark('#17181b', .4); put(F, rg(27, 21, 14, two(LB)), 0, 0, 45); put(F, rg(25, 19.5, 16, two(P.dark('#212429', .45))), 0, 0, 45.5); put(F, rg(19.6, 16.6, 15, LB), 0, 0, 45.6); put(F, cy(16.6, 12, P.dark('#0c1016', .15)), 0, 0, 45); put(F, cy(11, .2, new T.MeshPhysicalMaterial({ color: '#2b2f45', roughness: .05, clearcoat: 1 })), 0, 0, 57); put(F, cy(5, .2, HOLE), 0, 0, 57.2);
    const gl = cy(34.2, .4, new T.MeshPhysicalMaterial({ color: '#27474a', transparent: true, opacity: .32, roughness: .03, clearcoat: 1, depthWrite: false })); gl.userData.ink = 0; gl.castShadow = false; put(F, gl, 0, 0, 84); k.part('lens', g, { zoom: 11 }); head.add(g); }
  { const g = new T.Group; grid(8, 72, (v, u) => { const a = u * Math.PI * 2, r = 25.6 - v * 6.6, x = Math.cos(a) * r, y = IY + Math.sin(a) * r, xo = Math.cos(a) * 25.6, yo = IY + Math.sin(a) * 25.6, z0 = Math.sqrt(RH * RH - xo * xo - yo * yo) + .06; return [x, y, z0 + (70 - z0) * Math.pow(v, .8)]; }, WH2, g, [0, 0, 1]);
    const F = k.face(g, 'left', 0, IY * s, 0); put(F, rg(19.2, 16.4, 4, BLK), 0, 0, 67); put(F, cy(16.6, .5, BLK), 0, 0, 58); put(F, rg(16.5, 15.8, 11, BLK), 0, 0, 58.2); put(F, rg(13, 8, 3, two(P.dark('#15181a', .4))), 0, 0, 58.4); put(F, cy(8.2, 2, new T.MeshPhysicalMaterial({ color: '#0f5a34', roughness: .06, clearcoat: 1 })), 0, 0, 58.6);
    const gl = cy(16.4, .4, new T.MeshPhysicalMaterial({ color: '#1f6b46', transparent: true, opacity: .42, roughness: .03, clearcoat: 1, depthWrite: false })); gl.userData.ink = 0; gl.castShadow = false; put(F, gl, 0, 0, 69.6); k.part('ir', g, { zoom: 9 }); head.add(g); }
  { const g = new T.Group, q = new T.Group; q.add(rg(3.8, 2.8, .4, DIM)); q.add(cy(2.8, .2, P.dark('#0d0e10', .2))); sph(g, q, 34, -4); k.part('eye', g, { zoom: 7 }); head.add(g); }
  { const g = new T.Group; for (const x of [-18.7, 18.7]) { const q = new T.Group; q.add(cy(8, .8, WH2)); put(q, rg(8, 7.2, .3, DIM), 0, 0, .8); put(q, cy(3, .1, DIM, { seg: 6 }), 0, 0, .8); sph(g, q, x, -28, RH, -1); } k.part('valves', g, { zoom: 10, az: 180 }); head.add(g); }
  k.screens.push(S => { const c = S.ptz || { pan: 0, tilt: 0 }; yoke.rotation.y = -c.pan * Math.PI / 180; head.rotation.x = -c.tilt * Math.PI / 180; });
  BOLINCABLE(k, all, s, { dy: -118, at: [40, 104, -40], tail: [[-15, 118, -69], [-14, 106, -69], [4, 100, -66], [60, 102, -44], [120, 124, -12], [152, 148, 0]] });
  P.backlight && P.backlight(all); P.finish(all);
}

/* 3D model of the Decimator MD-DUCC. Millimetres; x = left (HDMI side) to right (SDI side), y = up, z = rear to front. Body 90 x 123 x 23 mm from the maker's brochure.
   Positions measured from the maker's photos of the top, the HDMI side and the SDI side. The case and the SDI sockets are of the same kind as those of the MD-QUAD (../decimator-md-quad/model.js). */
function MDDucc(k) {
  const T = k.T, s = .075, P = HDParts(k, s), { rb, cy, rg, bx, put } = P, root = new T.Group; k.scene.add(root); root.position.y = -11.5 * s;
  const lin = c => new T.Color(c).convertSRGBToLinear(), RED = new T.MeshPhysicalMaterial({ color: lin('#7d0912'), roughness: .5, metalness: .2, reflectivity: .3, envMapIntensity: .3 }), GRV = k.mat('#4a060b', { roughness: .8, metalness: 0 }), BLK = k.mat('#1b1c1e', { roughness: .6, metalness: 0 }), INK = '#dfe7e6';
  /* outline of the end plates and the body: big corners at the top, small ones at the bottom */
  const prof = (w, h, a, b, y0 = 0) => { const o = [], c = (cx, cy, r, f) => { for (let i = 0; i <= 8; i++) { const t = (f + i / 8) * Math.PI / 2; o.push([cx + Math.cos(t) * r, cy + Math.sin(t) * r]); } }; c(w / 2 - a, y0 + h - a, a, 0); c(-w / 2 + a, y0 + h - a, a, 1); c(-w / 2 + b, y0 + b, b, 2); c(w / 2 - b, y0 + b, b, 3); return o; };
  const ext = (pts, d, x) => { const g = new T.ExtrudeGeometry(P.shape(pts), { depth: d * s, bevelEnabled: false, curveSegments: 1 }); g.rotateY(Math.PI / 2); g.translate(x * s, 0, 0); root.add(k.mesh(g, RED)); };
  ext(prof(123, 23, 3, 1.2), 1.5, -45); ext(prof(123, 23, 3, 1.2), 1.5, 43.5); ext(prof(122.4, 22.6, 2.8, 1, .2), 87, -43.5);
  for (const x of [-43.45, 43.45]) root.add(k.mesh(new T.ExtrudeGeometry(P.shape(prof(122.2, 22.4, 2.7, 1, .3)), { depth: .1 * s, bevelEnabled: false }).rotateY(Math.PI / 2).translate(x * s, 0, 0), GRV));
  /* front side: five grooves */
  const FR = k.face(root, 'left', 0, 0, 61.2 * s);
  for (const y of [13.4, 11.5, 9.5, 7.4, 5.5]) put(FR, bx(87, .4, .06, GRV), 0, y, .02);
  const none = (f, y, h, d) => put(f, P.text('NOT PICTURED BY THE MAKER', h, { color: '#d9b9b9' }), 0, y, d);
  none(k.face(root, 'right', 0, 0, -61.2 * s), 11.5, 2.4, .08); none(k.face(root, 'bottom', 0, .2 * s, 0), 0, 3.4, .08);
  /* printing on the top */
  const top = k.face(root, 'top', 0, 22.8 * s, 0), ink = P.ink(lin(INK)); ink.side = T.DoubleSide;
  const fit = (o, w) => { if (w) o.scale.x = w * s / o.geometry.parameters.width; return o; }, tx = (t, h, w, x, z, a = 'center') => put(top, fit(P.text(t, h, { color: INK, align: a }), w), x, -z, .06);
  const up = (t, w, x, z, h = 1.8) => { const g = new T.Group; g.add(fit(P.text(t, h, { color: INK }), w)); g.rotation.z = Math.PI / 2; put(top, g, x, -z, .06); };
  const tri = (x, z, d, r = 1.15) => put(top, P.flat(k.mesh(new T.ShapeGeometry(P.shape([[-r * d, r], [r * d, 0], [-r * d, -r]])), ink)), x, -z, .06);
  { const g = new T.Group; for (const [a, b, f, t] of [[1.35, .95, .6, 5.1], [.6, 0, 0, 6.283]]) g.add(P.flat(k.mesh(new T.RingGeometry(b * s, a * s, 30, 1, f, t), ink))); g.add(P.flat(k.mesh(new T.PlaneGeometry(2.5 * s, .35 * s).translate(1.25 * s, 0, 0), ink))); put(top, g, -41.1, 49.1, .06); }
  tx('+5V to +24V DC', 1.8, 15.5, -38.1, -49.1, 'left'); tri(-38.1, -35.1, 1); tx('GPI', 1.8, 3.75, -35.9, -35.1, 'left'); tri(-41.4, -21.25, 1); tx('USB', 1.8, 4.4, -39, -21.25, 'left');
  tx('UP /', 1.8, 4, -39, -11.5, 'left'); tx('DOWN', 1.8, 6.9, -39, -9, 'left'); tx('MENU', 1.8, 6.1, -39, 0, 'left');
  [['LEFT /', 6.5, 'AES 1', 5.9, 11], ['RIGHT /', 7.9, 'AES 2', 6.1, 26.1], ['HDMI', 5.4, 'OUTPUT', 8.9, 44.8]].forEach(([a, w, b, v, z]) => { tri(-41.4, z, -1); tx(a, 1.8, w, -39.2, z - 1.25, 'left'); tx(b, 1.8, v, -39.2, z + 1.25, 'left'); });
  up('POWER LED', 8.4, -41.3, -35.1, 1.3); [-12.75, -7.65, -2.6, 2.5].forEach((z, i) => up('LED' + (i + 1), 3.5, -41.3, z, 1.3));
  put(top, fit(P.text('MD-DUCC', 7.2, { color: INK, w: 400 }), 47.5), -2.25, -9.1, .06);
  for (const [t, x] of [['ULTI', -22.4], ['EFINITION', -14.6], ['OWN', -3.9], ['P', 3.4], ['ROSS', 10.6], ['ONVERTER', 17.9]]) [...t].forEach((c, i) => tx(c, 2.75, 0, x, 15.75 + 4.26 * i));
  const Z = [-3, -2, -1, 0, 1, 2, 3].map(i => i * 15.2), three = (l, x, z) => l.forEach(([t, w], i) => tx(t, 1.8, w, x, z - 2.5 + 2.5 * i, 'right'));
  tri(41.4, Z[0], -1); three([['3G/HD/SD', 10.2], ['SDI', 3.5], ['INPUT', 6.4]], 37.75, Z[0]); tri(41, Z[1], 1); three([['ACTIVE', 7.75], ['LOOP', 5.75], ['OUTPUT', 8.75]], 37.75, Z[1]);
  for (const i of [2, 3]) { tri(41, Z[i], 1); three([['3G/HD/SD', 10.2], ['SDI', 3.5], ['OUTPUT', 8.75]], 39.25, Z[i]); }
  const line = (x1, z1, x2, z2) => put(top, P.flat(k.mesh(new T.PlaneGeometry((Math.abs(x2 - x1) + .3) * s, (Math.abs(z2 - z1) + .3) * s), ink)), (x1 + x2) / 2, -(z1 + z2) / 2, .06);
  line(38.9, Z[0], 38.9, Z[1]); line(38.9, Z[0], 40.2, Z[0]); line(38.9, Z[1], 40.2, Z[1]);
  /* names of the analogue video sockets: one column for each choice of menu 2 */
  for (const x of [29, 32.5, 36.3]) line(x, 10.9, x, 50.2);
  [['CVBS', 'C', 'Y', 27.1], ['G', 'B', 'R', 30.9], ['Y', 'Pb', 'Pr', 34.5], ['CVBS', 'CVBS', 'CVBS', 38.1]].forEach(c => [0, 1, 2].forEach(i => up(c[i], c[i] == 'CVBS' ? 6 : 0, c[3], Z[4 + i]))); for (const i of [4, 5, 6]) tri(41, Z[i], 1);
  /* screws in both end plates */
  const LF = k.face(root, 'front', -45 * s, 0, 0), RF = k.face(root, 'rear', 45 * s, 0, 0), ZN = k.mat('#b9c3c6', { metalness: .85, roughness: .35 });
  const screw = () => { const g = new T.Group; g.add(cy(3, .04, GRV)); put(g, cy(2.65, .3, ZN), 0, 0, .02); for (const a of [.1, .1 + Math.PI / 2]) { const b = bx(3, .8, .05, P.HOLE); b.rotation.z = a; put(g, b, 0, 0, .32); } return g; };
  for (const F of [LF, RF]) for (const z of [-58, 58]) put(F, screw(), z, 8.6);
  /* HDMI side. On this face x runs from the rear to the front */
  const add = (id, o, x, y, z = .06, q = {}) => { k.part(id, o, { zoom: 5, ...q }); return put(LF, o, x, y, z); };
  { const g = new T.Group; g.add(rb(10.1, 12.3, .08, .1, P.HOLE)); g.add(P.holed(P.shape(P.rr(9.8, 12, .15)), [P.rr(6.8, 6.8, 3.4, 0, 1).reverse()], .5, BLK, .05)); put(g, cy(3.4, .1, P.HOLE), 0, 1, .06); put(g, cy(1, .55, ZN), 0, 1, .1); for (const a of [-1, 1]) put(g, bx(.9, 1.8, .12, P.HOLE), a * 3.5, 1, .46); add('dc', g, -48.9, 13.3); }
  { /* RJ-45 socket, latch at the top and contacts at the bottom, as in the photo */
    const g = new T.Group, h = [[-6.2, 5], [6.2, 5], [6.2, 2.6], [6.7, 2.6], [6.7, .2], [6.2, .2], [6.2, -2.3], [3.2, -2.3], [3.2, -4.4], [2.1, -4.4], [2.1, -5.4], [-2.1, -5.4], [-2.1, -4.4], [-3.2, -4.4], [-3.2, -2.3], [-6.2, -2.3], [-6.2, .2], [-6.7, .2], [-6.7, 2.6], [-6.2, 2.6]];
    g.add(rb(14.7, 12, .08, .1, P.HOLE)); put(g, bx(13.6, 11, .1, P.HOLE), 0, -.1, .05); g.add(P.holed(P.shape(P.rr(14.4, 11.7, .2)), [h], .5, BLK, .06));
    g.rotation.z = Math.PI; for (let i = 0; i < 8; i++) put(g, bx(.5, .3, .3, P.GOLD), -3.57 + i * 1.02, 3.6, .2); const q = new T.Group; q.add(g); add('gpi', q, -34.9, 13.3); }
  { const g = new T.Group, o = (w, h) => [[-w / 2, h / 2], [w / 2, h / 2], [w / 2, -h * .05], [w * .4, -h * .28], [w * .4, -h / 2], [-w * .4, -h / 2], [-w * .4, -h * .28], [-w / 2, -h * .05]]; g.add(rb(8.4, 4.8, .1, .5, P.HOLE)); g.add(P.holed(P.shape(o(7.7, 4)), [o(6.9, 3.2).reverse()], .5, P.CHR, .1)); g.add(k.mesh(new T.ShapeGeometry(P.shape(o(7, 3.3))), P.HOLE)); g.children[2].position.z = .16 * s; put(g, bx(4.2, .9, .4, BLK), 0, .1, .2); for (let i = 0; i < 5; i++) put(g, bx(.3, .3, .45, P.GOLD), -1.6 + i * .8, .1, .2); add('usb', g, -21.1, 9.4); }
  add('hdmiout', P.hdmi(), 45.1, 10.7);
  { const g = new T.Group; g.add(cy(2.5, .05, P.HOLE)); put(g, cy(1.5, 2.6, BLK, { top: 1.4 }), 0, 0, .06); add('updown', g, -9.8, 12.8, .06, { press: .4, zoom: 6 }); }
  { const g = new T.Group; g.add(cy(2.5, .05, P.HOLE)); put(g, cy(1.75, 2, k.mat('#c4303f', { roughness: .5, metalness: 0 })), 0, 0, .06); add('menu', g, .3, 12.6, .06, { press: .5, zoom: 6 }); }
  /* two RCA sockets in round holes */
  const rca = () => { const g = new T.Group, m = P.NI.clone(); m.side = T.DoubleSide; g.add(cy(4.8, .04, P.HOLE)); const q = new T.LatheGeometry([[4.15, 0], [4.15, 8.8], [3.95, 9.1], [3.6, 9.1], [3.5, 8.8], [3.5, 5]].map(v => new T.Vector2(v[0] * s, v[1] * s)), 48); q.rotateX(Math.PI / 2); g.add(k.mesh(q, m)); put(g, cy(3.5, .1, BLK), 0, 0, 5.4); put(g, rg(2.1, 1.65, 3.2, P.NI), 0, 0, 5.4); put(g, cy(1.65, .1, P.HOLE), 0, 0, 5.5); return g; };
  add('audl', rca(), 11.2, 13.5, .03); add('audr', rca(), 26.3, 13.5, .03);
  /* lights */
  const lit = [], led = (id, x) => { const q = new T.Group; q.add(rg(1.3, 1.1, .05, GRV)); const m = new T.MeshBasicMaterial({ color: '#1c0506', toneMapped: false }), d = k.mesh(new T.CircleGeometry(1.15 * s, 28), m); put(q, d, 0, 0, .04); add(id, q, x, 4.9, .03, { zoom: 6 }); lit.push(d); };
  led('power', -35.1); [-12.4, -7.3, -2.25, 2.8].forEach((x, i) => led('led' + (i + 1), x));
  const COL = ['#1c0506', '#2fe05a', '#ff2d22', '#ff9a1f'];
  k.screens.push(st => [st?.pw ?? 2, ...(st?.led || [0, 0, 0, 0])].forEach((c, i) => lit[i].material.color.set(COL[c]).convertSRGBToLinear())); k.screens.at(-1)({});
  /* SDI side: seven gold BNC sockets; on this face x runs from the front to the rear */
  const G1 = k.mat('#e0b24c', { metalness: .92, roughness: .24 }), G2 = k.mat('#b98a34', { metalness: .92, roughness: .34 }), TF = k.mat('#c9b48a', { roughness: .6, metalness: 0 });
  const bnc = () => { const b = new T.Group, lt = (p, m) => { const q = new T.LatheGeometry(p.map(v => new T.Vector2(v[0] * s, v[1] * s)), 44); q.rotateX(Math.PI / 2); const mm = m.clone(); mm.side = T.DoubleSide; b.add(k.mesh(q, mm)); };
    lt([[7, 0], [7, .5], [6.7, .8], [5.5, .8]], G1);
    const flat = (r, c) => { const o = []; for (let i = 0; i < 72; i++) { const a = i / 72 * 2 * Math.PI; o.push([Math.max(-c, Math.min(c, Math.cos(a) * r)), Math.max(-c, Math.min(c, Math.sin(a) * r))]); } return o; };
    for (let i = 0; i < 9; i++) { put(b, P.holed(P.shape(flat(6.3, 5.5)), [], .45, G1, 0), 0, 0, .8 + i * .85); put(b, P.holed(P.shape(flat(5.95, 5.45)), [], .4, G2, 0), 0, 0, 1.25 + i * .85); }
    lt([[5.4, 8.45], [4.9, 8.7], [4.8, 9], [4.8, 19], [4.6, 19.3], [4.35, 19.3], [4.2, 19], [4.2, 10.5], [0, 10.5]], G1); lt([[2.3, 10.5], [2.3, 16.5], [1.1, 16.5]], TF); lt([[1, 10.5], [1, 17], [.5, 17], [.5, 14], [0, 14]], G2);
    for (const a of [1, -1]) { const p = cy(.95, 1.2, G1, { seg: 18 }), h = new T.Group; p.rotation.x = a > 0 ? -Math.PI / 2 : Math.PI / 2; h.add(p); put(b, h, 0, a * 4.6, 14.6); } return b; };
  Z.forEach((z, i) => { const o = bnc(); k.part(['sdiin', 'loop', 'sdi1', 'sdi2', 'an1', 'an2', 'an3'][i], o, { zoom: 5 }); put(RF, o, -z, 13.6, .03); });
}

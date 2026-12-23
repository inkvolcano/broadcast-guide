/* 3D model of the Decimator MD-QUAD version 3. Millimetres; x = left (HDMI side) to right (SDI side), y = up, z = rear to front. Body 90 x 94 x 23 mm from the maker's data sheet.
   Positions measured from the maker's photos of the top, the HDMI side and the SDI side. */
function MDQuad(k) {
  const T = k.T, s = .085, P = HDParts(k, s), { rb, cy, rg, bx, put } = P, root = new T.Group; k.scene.add(root); root.position.y = -11.5 * s;
  const lin = c => new T.Color(c).convertSRGBToLinear(), RED = new T.MeshPhysicalMaterial({ color: lin('#7d0912'), roughness: .5, metalness: .2, reflectivity: .3, envMapIntensity: .3 }), GRV = k.mat('#4a060b', { roughness: .8, metalness: 0 }), BLK = k.mat('#1b1c1e', { roughness: .6, metalness: 0 }), INK = '#dfe7e6';
  /* outline of the end plates and the body: big corners at the top, small ones at the bottom */
  const prof = (w, h, a, b, y0 = 0) => { const o = [], c = (cx, cy, r, f) => { for (let i = 0; i <= 8; i++) { const t = (f + i / 8) * Math.PI / 2; o.push([cx + Math.cos(t) * r, cy + Math.sin(t) * r]); } }; c(w / 2 - a, y0 + h - a, a, 0); c(-w / 2 + a, y0 + h - a, a, 1); c(-w / 2 + b, y0 + b, b, 2); c(w / 2 - b, y0 + b, b, 3); return o; };
  const ext = (pts, d, x) => { const g = new T.ExtrudeGeometry(P.shape(pts), { depth: d * s, bevelEnabled: false, curveSegments: 1 }); g.rotateY(Math.PI / 2); g.translate(x * s, 0, 0); root.add(k.mesh(g, RED)); };
  ext(prof(94, 23, 3, 1.2), 1.5, -45); ext(prof(94, 23, 3, 1.2), 1.5, 43.5); ext(prof(93.4, 22.6, 2.8, 1, .2), 87, -43.5);
  for (const x of [-43.45, 43.45]) root.add(k.mesh(new T.ExtrudeGeometry(P.shape(prof(93.2, 22.4, 2.7, 1, .3)), { depth: .1 * s, bevelEnabled: false }).rotateY(Math.PI / 2).translate(x * s, 0, 0), GRV));
  /* front side: eight holes and five grooves */
  const FR = k.face(root, 'left', 0, 0, 46.7 * s);
  for (const y of [13.4, 11.5, 9.5, 7.4, 5.5]) put(FR, bx(87, .4, .06, GRV), 0, y, .02);
  for (let i = 0; i < 8; i++) { put(FR, cy(1.05, .05, P.HOLE), -36.6 + i * 10.25, 16.2, .05); put(FR, rg(1.2, 1.05, .06, GRV), -36.6 + i * 10.25, 16.2, .04); }
  const none = (f, y, h, d) => put(f, P.text('NOT PICTURED BY THE MAKER', h, { color: '#d9b9b9' }), 0, y, d);
  none(k.face(root, 'right', 0, 0, -46.7 * s), 11.5, 2.4, .08); none(k.face(root, 'bottom', 0, .2 * s, 0), 0, 3.4, .08);
  /* printing on the top */
  const top = k.face(root, 'top', 0, 22.8 * s, 0), ink = P.ink(lin(INK)); ink.side = T.DoubleSide;
  const fit = (o, w) => { if (w) o.scale.x = w * s / o.geometry.parameters.width; return o; }, tx = (t, h, w, x, z, a = 'center') => put(top, fit(P.text(t, h, { color: INK, align: a }), w), x, -z, .06);
  const up = (t, w, z) => { const g = new T.Group; g.add(fit(P.text(t, 1.15, { color: INK }), w)); g.rotation.z = Math.PI / 2; put(top, g, -42.4, -z, .06); };
  const tri = (x, z, d, r = 1.15) => put(top, P.flat(k.mesh(new T.ShapeGeometry(P.shape([[-r * d, r], [r * d, 0], [-r * d, -r]])), ink)), x, -z, .06);
  { const g = new T.Group; for (const [a, b, f, t] of [[1.35, .95, .6, 5.1], [.6, 0, 0, 6.283]]) g.add(P.flat(k.mesh(new T.RingGeometry(b * s, a * s, 30, 1, f, t), ink))); g.add(P.flat(k.mesh(new T.PlaneGeometry(2.5 * s, .35 * s).translate(1.25 * s, 0, 0), ink))); put(top, g, -42, 35.3, .06); }
  tx('+5V to +24V DC', 1.8, 15.5, -38.8, -35.3, 'left'); tri(-39.8, -21.7, 1); tx('GPI', 1.8, 3.7, -37.5, -21.9, 'left'); tri(-39.9, -7.5, 1); tx('USB', 1.8, 4.4, -37.3, -7.5, 'left');
  tx('BUTTON', 1.8, 8.8, -40.3, 3.7, 'left'); tx('MENU', 1.8, 6.6, -40.4, 14.3, 'left'); tri(-41.5, 30.5, -1); tx('HDMI', 1.8, 5.4, -40, 29.1, 'left'); tx('OUTPUT', 1.8, 8.9, -40, 31.6, 'left');
  up('POWER LED', 8.4, -21.4); [2.2, 7, 11.8, 16.6].forEach((z, i) => up('LED' + (i + 1), 3.5, z - .6));
  put(top, fit(P.text('MD-QUAD', 4.1, { color: INK, w: 700 }), 36.4), -.6, -17.4, .06); tx('VERSION 3', 1.9, 15, -.3, 23.2); tx('3G/HD/SD QUAD SPLIT', 1.9, 31.8, -.4, 29.1); tx('WITH', 1.9, 7.4, -.3, 32.8); tx('(3G/HD/SD)-SDI and HDMI OUTPUTS', 1.9, 50, -.3, 36.7);
  const Z = [-31.1, -15.6, 0, 15.6, 31.1]; Z.forEach((z, i) => { tri(41.3, z, i < 4 ? -1 : 1); tx('3G/HD/SD', 1.8, 10.1, 39, z - 2.5, 'right'); tx('SDI', 1.8, 3.4, 39, z, 'right'); tx(i < 4 ? 'INPUT ' + (i + 1) : 'OUTPUT', 1.8, 9, 39, z + 2.4, 'right'); });
  /* screws in both end plates */
  const LF = k.face(root, 'front', -45 * s, 0, 0), RF = k.face(root, 'rear', 45 * s, 0, 0), ZN = k.mat('#b9c3c6', { metalness: .85, roughness: .35 });
  const screw = () => { const g = new T.Group; g.add(cy(3, .04, GRV)); put(g, cy(2.65, .3, ZN), 0, 0, .02); for (const a of [.1, .1 + Math.PI / 2]) { const b = bx(3, .8, .05, P.HOLE); b.rotation.z = a; put(g, b, 0, 0, .32); } return g; };
  for (const F of [LF, RF]) for (const z of [-43.3, 43.3]) put(F, screw(), z, 9);
  /* HDMI side. On this face x runs from the rear to the front */
  const add = (id, o, x, y, z = .06, q = {}) => { k.part(id, o, { zoom: 5, ...q }); return put(LF, o, x, y, z); };
  { const g = new T.Group; g.add(rb(10.1, 12.3, .08, .1, P.HOLE)); g.add(P.holed(P.shape(P.rr(9.8, 12, .15)), [P.rr(6.8, 6.8, 3.4, 0, 1).reverse()], .5, BLK, .05)); put(g, cy(3.4, .1, P.HOLE), 0, 1, .06); put(g, cy(1, .55, ZN), 0, 1, .1); for (const a of [-1, 1]) put(g, bx(.9, 1.8, .12, P.HOLE), a * 3.5, 1, .46); add('dc', g, -34.2, 13); }
  { /* RJ-45 socket, latch at the bottom, as in the photo */
    const g = new T.Group, h = [[-6.2, 5], [6.2, 5], [6.2, 2.6], [6.7, 2.6], [6.7, .2], [6.2, .2], [6.2, -2.3], [3.2, -2.3], [3.2, -4.4], [2.1, -4.4], [2.1, -5.4], [-2.1, -5.4], [-2.1, -4.4], [-3.2, -4.4], [-3.2, -2.3], [-6.2, -2.3], [-6.2, .2], [-6.7, .2], [-6.7, 2.6], [-6.2, 2.6]];
    g.add(rb(14.7, 12, .08, .1, P.HOLE)); put(g, bx(13.6, 11, .1, P.HOLE), 0, -.1, .05); g.add(P.holed(P.shape(P.rr(14.4, 11.7, .2)), [h], .5, BLK, .06));
    add('gpi', g, -20.2, 13); }
  { const g = new T.Group, o = (w, h) => [[-w / 2, h / 2], [w / 2, h / 2], [w / 2, -h * .05], [w * .4, -h * .28], [w * .4, -h / 2], [-w * .4, -h / 2], [-w * .4, -h * .28], [-w / 2, -h * .05]]; g.add(rb(8.4, 4.8, .1, .5, P.HOLE)); g.add(P.holed(P.shape(o(7.7, 4)), [o(6.9, 3.2).reverse()], .5, P.CHR, .1)); g.add(k.mesh(new T.ShapeGeometry(P.shape(o(7, 3.3))), P.HOLE)); g.children[2].position.z = .16 * s; put(g, bx(4.2, .9, .4, BLK), 0, .1, .2); for (let i = 0; i < 5; i++) put(g, bx(.3, .3, .45, P.GOLD), -1.6 + i * .8, .1, .2); add('usb', g, -6.3, 9.4); }
  add('hdmiout', P.hdmi(), 30.5, 10.9);
  { const g = new T.Group; g.add(cy(2.4, .05, P.HOLE)); put(g, cy(1.95, 1.3, k.mat('#c4303f', { roughness: .5, metalness: 0 })), 0, 0, .06); add('button', g, 4.7, 11.6, .06, { press: .5, zoom: 6 }); }
  put(LF, rb(42.6, 1.9, .05, .95, P.HOLE), 17.3, 20.1, .02); put(LF, bx(9.2, 1, .03, k.mat('#0d3c66', { roughness: .5, metalness: 0 })), 14.9, 19.8, .08);
  /* MENU dial: blue ring with the positions, red centre with an arrow. 0 is on the left, the numbers go round to the right */
  const g = new T.Group, BLU = k.mat('#0d4c8a', { roughness: .5, metalness: 0 }), RR = k.mat('#c01c2a', { roughness: .55, metalness: 0 }), RD = k.mat('#8f1019', { roughness: .7, metalness: 0 });
  g.add(cy(4.95, .04, P.HOLE)); { const o = []; for (let i = 0; i < 64; i++) { const a = i / 64 * 2 * Math.PI; o.push([Math.cos(a) * 4.8, Math.max(-4.25, Math.sin(a) * 4.8)]); } g.add(P.holed(P.shape(o), [], .3, BLU, .03)); }
  for (let n = 0; n < 16; n++) { const a = Math.PI - n * Math.PI / 8, d = new T.Group; d.add(P.text(MENU.HEX[n], 1.15, { color: '#e8f1f6' })); d.rotation.z = a - Math.PI / 2; put(g, d, Math.cos(a) * 3.75, Math.sin(a) * 3.65, .36); put(g, P.flat(k.mesh(new T.CircleGeometry(.17 * s, 12), P.ink(lin('#e8f1f6')))), Math.cos(a) * 2.65, Math.sin(a) * 2.65, .36); }
  put(g, cy(2.15, .05, P.HOLE), 0, 0, .33); const rot = new T.Group; { const o = []; for (let i = 0; i < 48; i++) { const a = i / 48 * 2 * Math.PI, r = i % 2 ? 2.05 : 1.85; o.push([Math.cos(a) * r, Math.sin(a) * r]); } put(rot, P.holed(P.shape(o), [], .35, RR, 0), 0, 0, .35); put(rot, bx(3.6, .5, .04, RD), 0, 0, .7); put(rot, k.mesh(new T.ShapeGeometry(P.shape([[1.75, 0], [1, .65], [1, -.65]])), RD), 0, 0, .73); } g.add(rot);
  add('menu', g, 14.9, 12.7, .05, { zoom: 6 });
  /* lights */
  const lit = [], led = (id, x) => { const q = new T.Group; q.add(rg(1.3, 1.1, .05, GRV)); const m = new T.MeshBasicMaterial({ color: '#1c0506', toneMapped: false }), d = k.mesh(new T.CircleGeometry(1.15 * s, 28), m); put(q, d, 0, 0, .04); add(id, q, x, 5, .03, { zoom: 6 }); lit.push(d); };
  led('power', -20.1); [2.2, 7, 11.8, 16.6].forEach((x, i) => led('led' + (i + 1), x));
  const COL = ['#1c0506', '#2fe05a', '#ff2d22', '#ff9a1f'];
  k.screens.push(st => { rot.rotation.z = Math.PI - (st?.r || 0) * Math.PI / 8;[st?.pw || 1, ...(st?.led || [0, 0, 0, 0])].forEach((c, i) => lit[i].material.color.set(COL[c]).convertSRGBToLinear()); }); k.screens.at(-1)({});
  /* SDI side: five gold BNC sockets; on this face x runs from the front to the rear */
  const G1 = k.mat('#e0b24c', { metalness: .92, roughness: .24 }), G2 = k.mat('#b98a34', { metalness: .92, roughness: .34 }), TF = k.mat('#c9b48a', { roughness: .6, metalness: 0 });
  const bnc = () => { const b = new T.Group, lt = (p, m) => { const q = new T.LatheGeometry(p.map(v => new T.Vector2(v[0] * s, v[1] * s)), 44); q.rotateX(Math.PI / 2); const mm = m.clone(); mm.side = T.DoubleSide; b.add(k.mesh(q, mm)); };
    lt([[7, 0], [7, .5], [6.7, .8], [5.5, .8]], G1);
    const flat = (r, c) => { const o = []; for (let i = 0; i < 72; i++) { const a = i / 72 * 2 * Math.PI; o.push([Math.max(-c, Math.min(c, Math.cos(a) * r)), Math.max(-c, Math.min(c, Math.sin(a) * r))]); } return o; };
    for (let i = 0; i < 9; i++) { put(b, P.holed(P.shape(flat(6.3, 5.5)), [], .45, G1, 0), 0, 0, .8 + i * .85); put(b, P.holed(P.shape(flat(5.95, 5.45)), [], .4, G2, 0), 0, 0, 1.25 + i * .85); }
    lt([[5.4, 8.45], [4.9, 8.7], [4.8, 9], [4.8, 19], [4.6, 19.3], [4.35, 19.3], [4.2, 19], [4.2, 10.5], [0, 10.5]], G1); lt([[2.3, 10.5], [2.3, 16.5], [1.1, 16.5]], TF); lt([[1, 10.5], [1, 17], [.5, 17], [.5, 14], [0, 14]], G2);
    for (const a of [1, -1]) { const p = cy(.95, 1.2, G1, { seg: 18 }), h = new T.Group; p.rotation.x = a > 0 ? -Math.PI / 2 : Math.PI / 2; h.add(p); put(b, h, 0, a * 4.6, 14.6); } return b; };
  Z.forEach((z, i) => { const o = bnc(); k.part(i < 4 ? 'in' + (i + 1) : 'sdiout', o, { zoom: 5 }); put(RF, o, -z, 13.1, .03); });
}

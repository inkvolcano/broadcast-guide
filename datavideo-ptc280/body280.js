/* Datavideo PTC-280: measures of the body for PTCBody (../datavideo-ptc140/body.js), from the size drawings on page 96 of the manual, and the parts that this family has on top: the tally lights on the shoulders and the big lens ring. */
const PTC280BODY = {
  mid: 109.5, rows: [64.8, 64.9, 65.2, 200.0, 203.3, 206.6, 208.9, 209.4, 210.0, 210.5, 210.9, 211.3, 211.5, 211.6, 211.6],
  R: [[51.7, 65.4], [55, 66.8], [58.3, 68.3], [61.7, 69.7], [65, 71], [68.3, 72.2], [71.7, 73.3], [75, 74.4], [78.3, 75.4], [81.7, 76.3], [85, 77.1], [91.7, 78.2], [98.3, 78.9], [105, 79.3], [111.7, 79.5], [118.3, 79.5], [125, 79.3], [128.3, 79.2], [131.7, 78.9], [135, 78.6], [138.3, 78.2], [141.7, 77.6], [145, 77], [148.3, 76.2], [151.7, 75.4], [155, 74.5], [158.3, 73.5], [161.7, 72.6], [165, 71.5], [168.3, 70.3], [171.6, 69.1], [175, 67.8], [178.3, 66.6], [181.6, 65.2], [185, 63.8], [188.3, 62.2], [191.6, 60.4], [195, 58.6], [198.3, 56.4], [201.6, 54.1], [205, 52], [208.3, 49.5], [211.7, 45.8]],
  xc: [[64.7, 0], [65, 5.6], [65.5, 9.8], [66.1, 13], [67.2, 17.5], [68.3, 20.9], [70, 25], [71.7, 28.6], [75, 33.4], [78.3, 37.1], [81.7, 39.9], [85, 42.2], [88.3, 43.9], [91.7, 45.2], [95, 46.4], [98.3, 47.1], [101.7, 47.7], [105, 48.1], [111.7, 48.7], [141.7, 48.8], [155, 48.5], [165, 48.2], [175, 47.8], [185, 47.6], [191.6, 47.2], [198.3, 47.1], [208.3, 46.6], [211.6, 45.79]],
  zi: [[111.7, 57], [135, 57], [161.1, 56], [168.3, 55], [171.6, 54.2], [175, 53.3], [178.3, 52], [181.6, 50.7], [185, 49.1], [188.3, 47.2], [191.6, 44.9], [195, 42.2], [198.3, 39], [201.6, 35.1], [205, 30.3], [208.3, 24], [209.4, 20], [210, 14], [210.3, 0]],
  xi: 31.9, bowl: 111.7,
  a: [[31.9, 111.7], [35, 108], [36.6, 104], [37, 99], [36.9, 95], [36, 91.6], [34.7, 88.3], [33, 85], [30, 81.7], [25.8, 78.3], [19.4, 75], [10.7, 72.8], [0, 71.9]], b: [[31.9, 111.7], [31.6, 106], [31.3, 102.8], [30, 99], [26.6, 95.8], [19.6, 93.8], [10, 94], [0, 94.2]],
  groove: [[52.2, 38.7], [58.3, 40.3], [65, 42.1], [71.7, 42.9], [78.3, 44.4], [85, 45.7], [91.7, 46.6], [98.3, 47.1], [105, 47.1], [111.7, 46.7], [118.3, 46], [125, 44.9], [128.3, 44.1], [131.7, 43.2], [135, 42.2], [138.3, 41], [141.7, 39.5], [145, 38], [148.3, 36.4], [151.7, 34.5], [155, 32.4], [158.3, 30.1], [161.7, 27.5], [165, 24.2], [168.3, 20.5], [171.6, 15.8], [173.3, 13.6], [175, 11.1], [175.4, 6], [175.7, 0]],
  neck: 64.6, top: 50, wall: 38.4, bot: 4, rb: 86.5, rw: 84.7, rt: 69.8, back: [89.3, 89.6],
  head: { y: 160.9, z: -3.4, r: 58.5, crown: 83.6, w: 30.2, front: 50, ly: -1.5, hole: 27 }, slotY: 156, sideY: 113.9,
  slots: [[-3, 24.6], [-2, 42.9], [-1, 50.6], [0, 52.4], [1, 50.6], [2, 42.9], [3, 24.6]], pitch: 4.55,
  panel: [[-77, 6], [77, 6], [77, 38], [64, 48], [-64, 48], [-77, 38]], seam: 178.2
};
/* seam across the shoulders, and the lights on the front of them */
function PTC280Tally(k, C, id = 'tally') {
  const { T, s, X, M, o, yoke, shell, X1, Zc, Yi } = C, { two, grid, lerp } = X, y0 = o.seam, TOP = o.xc[o.xc.length - 1][0];
  const cream = c => new T.CatmullRomCurve3(c.map(p => new T.Vector3(p[0] * s, p[1] * s, p[2] * s))), inner = (y, u, f) => { const q = Yi(y), x0 = X1(y), z0 = Zc(y), z1 = lerp(o.zi, q); return [x0 + (o.xi - x0) * u, y + (q - y) * u, f * (z0 + (z1 - z0) * u)]; };
  for (const d of [-1, 1]) { const r = lerp(o.R, y0) + .02, e = Math.asin(X1(y0) / r), c = []; for (let i = 0; i <= 40; i++) { const a = e + (Math.PI - 2 * e) * i / 40; c.push([d * Math.sin(a) * r, y0, Math.cos(a) * r]); } const t = k.mesh(new T.TubeGeometry(cream(c), 80, .3 * s, 6), M.BLK); t.castShadow = false; shell.add(t); for (const f of [1, -1]) { const q = []; for (let i = 0; i <= 6; i++) { const p = inner(y0, i / 6, f); q.push([d * p[0], p[1], p[2] + f * .02]); } const t2 = k.mesh(new T.TubeGeometry(cream(q), 20, .3 * s, 6), M.BLK); t2.castShadow = false; shell.add(t2); } }
  const on = two(new T.MeshBasicMaterial({ color: '#ff2a1c', toneMapped: false })), off = two(new T.MeshPhysicalMaterial({ color: '#a80f1c', roughness: .5, reflectivity: .2 })), all = [];
  for (const d of [-1, 1]) { const g = new T.Group, ed = .5, N = 40, yy = v => y0 + ed + (TOP - 1.2 - y0 - ed) * Math.sin(v * Math.PI / 2);
    all.push(grid(N, 14, (v, u) => { const y = yy(v), r = lerp(o.R, y) + .18, e = Math.asin(Math.min(1, X1(y) / r)), m = Math.asin(Math.min(1, 54.1 / r)), a = e + (Math.max(e, Math.min(m, Math.PI / 2 - .01)) - e) * u; return [d * Math.sin(a) * r, y, Math.cos(a) * r]; }, off, g, [d, 0, 1]));
    all.push(grid(N, 6, (v, u) => { const y = yy(v), x0 = X1(y), p = inner(y, u * (x0 - 38.3) / (x0 - o.xi), 1), w = p[2] + .16; return [d * p[0], p[1] + .1, w]; }, off, g, [0, .3, 1]));
    k.part(id, g, { zoom: 8, el: .5, az: d * .5 }); yoke.add(g); }
  const mine = all.map(q => q.material); k.screens.push(S => { const v = S.tally; all.forEach((q, i) => { q.material = v ? on : mine[i]; if (v) on.color.set(v == 'g' ? '#27d34f' : '#ff2a1c'); }); });
}
/* the square frame on the head, and the lens ring with its two tabs */
function PTC280Lens(k, C) {
  const { P, X, M, T, s, head } = C, { put } = P, ly = C.o.head.ly, f = P.holed(P.shape(P.rr(61, 70, 9, 0, 0)), [[...Array(48)].map((_, i) => { const a = -i / 48 * Math.PI * 2; return [Math.cos(a) * 26, Math.sin(a) * 26]; })], 30, M.HEAD, 1.2), hb = new T.Group; put(hb, f, 0, ly, 22.4); k.part('head', hb, { zoom: 10 }); head.add(hb);
  return PTCLens(k, C, [[27.5, 53], [27.5, 61.7], [33.8, 61.7], [34.3, 62.3], [34.3, 75], [33.6, 75.6], [33.6, 78.1], [29.4, 78.1], [28.6, 77.4], [28, 72], [26.6, 71.6], [26, 66], [24.4, 65.4], [23.4, 60], [22.6, 48]].map(r => [r[0], r[1], M.BLK]), ly, 22, g => {
    for (const d of [1, -1]) { const h = new T.Group, A = Math.asin(20 / 36.6), pr = (r, z) => (v, u) => { const a = (u * 2 - 1) * A; return [Math.sin(a) * r(v), d * Math.cos(a) * r(v), z(v)]; }, n = 24;
      X.grid(1, n, pr(v => 36.6, v => 62 + 12.6 * v), M.BLK, h, [0, d, 0]); for (const z of [62, 74.6]) X.grid(1, n, pr(v => 34.2 + 2.4 * v, v => z), M.BLK, h, [0, 0, z > 70 ? 1 : -1]);
      for (const e of [-1, 1]) X.grid(1, 1, (v, u) => { const r = 34.2 + 2.4 * v; return [e * Math.sin(A) * r, d * Math.cos(A) * r, 62 + 12.6 * u]; }, M.BLK, h, [e, 0, 0]); g.add(h); } });
}
/* PTC-200: a flatter ring with eight tabs, close to the frame */
function PTC200Lens(k, C) {
  const { P, X, M, T, head } = C, { put } = P, ly = -1.8, f = P.holed(P.shape(P.rr(60.3, 64, 3, 0, 0)), [[...Array(48)].map((_, i) => { const a = -i / 48 * Math.PI * 2; return [Math.cos(a) * 26, Math.sin(a) * 26]; })], 30, M.HEAD, .8), hb = new T.Group; put(hb, f, 0, ly, 22.4); k.part('head', hb, { zoom: 10 }); head.add(hb);
  return PTCLens(k, C, [[26.6, 53], [28.4, 53.4], [28.6, 65.6], [30, 65.8], [30, 68.3], [27.2, 68.3], [26.6, 66], [25.6, 65.6], [25, 62], [23.6, 61.6], [22.6, 48]].map(r => [r[0], r[1], M.BLK]), ly, 22, g => { for (let q = 0; q < 4; q++) for (const d of [-1, 1]) { const a = q * Math.PI / 2 + d * .37, b = P.rb(8, 2, 11, .3, M.BLK, .2), o = new T.Group; put(o, b, 0, 29.2, 54.6); o.rotation.z = a; g.add(o); } });
}
/* PTC-150: a silver ring, sunk into the round front of the head */
function PTC150Lens(k, C) {
  const { M } = C, AL = C.X.two(k.mat('#cfd2d3', { metalness: .9, roughness: .28 })), AL2 = C.X.two(k.mat('#a9adaf', { metalness: .9, roughness: .4 }));
  return PTCLens(k, C, [[29.1, 44], [29.1, 57.2, AL], [28.8, 57.7, AL], [23.8, 57.5, AL], [22.9, 55.6, AL2], [22.7, 54.4, AL], [21.6, 54.2, AL2], [21.4, 51], [20, 50.6], [19.6, 40]].map(r => [r[0], r[1], r[2] || M.GLOSS]), -.4, 19.2);
}

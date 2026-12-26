/* 3D model of the Marshall CV-RCP-V2. Millimetres; the panel lies on its back: x = right, y = up, knobs towards +z, connectors at -z.
   Sizes and positions of the front and the side from Marshall's dimension drawing (June 2018); the connector end measured in the product photo. */
function MarshallRCPV2(k) {
  const T = k.T, s = .06, P = HDParts(k, s), { rb, cy, rg, bx, put, pl } = P, all = new T.Group; k.scene.add(all);
  const HOLE = P.HOLE, BODY = P.dark('#121314', .8), PLATE = P.dark('#0f1011', .78), LINE = P.dark('#030304', .95), BLK = P.dark('#0b0c0d', .55), KN = P.dark('#141517', .7), CHR = k.mat('#c9ccce', { roughness: .25, metalness: .85 }), NIC = k.mat('#c2bfb4', { roughness: .25, metalness: .8 }), W = P.ink('#f4f5f5');
  const F = 24.15, BK = -24.15, EAR = F - 4.3;
  const lathe = (p, m, g, n = 72) => { m.side = T.DoubleSide; const o = k.mesh(new T.LatheGeometry(p.map(([r, z]) => new T.Vector2(Math.max(r, .0001) * s, z * s)), n), m); o.rotation.x = Math.PI / 2; g.add(o); return o; };
  const rr = (w, h, r, n = 8, cx = 0, cyy = 0) => { const o = []; for (const [x, y, a] of [[w / 2 - r, h / 2 - r, 0], [-w / 2 + r, h / 2 - r, 1], [-w / 2 + r, -h / 2 + r, 2], [w / 2 - r, -h / 2 + r, 3]]) for (let i = 0; i <= n; i++) { const t = (a + i / n) * Math.PI / 2; o.push([cx + x + Math.cos(t) * r, cyy + y + Math.sin(t) * r]); } return o; };
  const ring = (x, y, r) => Array.from({ length: 28 }, (_, i) => [x + Math.cos(i / 14 * Math.PI) * r, y + Math.sin(i / 14 * Math.PI) * r]);
  /* case: 101.6 x 191.8 mm box, 41.9 mm deep under the sheet with the mounting ears */
  const b = new T.Group, D = EAR - 2 - BK, bz = o => { o.rotation.x = -Math.PI / 2; return o; };
  put(b, bz(rb(101.4, 191.8, D, 1.2, BODY, .35)), 0, BK, 0); for (const y of [BK + 4.4, F - 11.6]) { for (const e of [-1, 1]) put(b, bx(.1, .3, 191, LINE), e * 50.72, y, 0); }
  { const ear = [[-50.8, -96.6], [-41.3, -110], [-39.6, -109.9 - .1], [40.6, -110], [41.8, -109.4], [50.8, -96.6], [50.8, 96.9], [45.6, 104.2], [44.4, 104.6], [-44.4, 104.6], [-45.6, 104.2], [-50.8, 96.9]];
    put(b, bz(P.holed(P.shape(ear), [ring(-40.5, 99, 2.3), ring(40.5, 99, 2.3), ring(0, -105, 2.3)], 2, PLATE, .15)), 0, EAR - 2, 0);
    for (const [x, y] of [[-40.5, 99], [40.5, 99], [0, -105]]) put(b, bz(rg(3.6, 2.35, .06, BLK)), x, EAR + .02, -y); }
  /* front plate with the recess of the screen */
  const cyw = 25.9; put(b, bz(P.holed(P.shape(rr(101.6, 185.4, 2.6)), [rr(75, 121.3, 5, 8, 0, cyw)], 4.3, PLATE, .3)), 0, EAR, 0);
  k.part('body', b, { zoom: 15, at: [-44 * s, F * s, 86 * s], az: -20, el: 45 }); all.add(b);
  const top = k.face(all, 'top', 0, F * s, 0);
  { const g = new T.Group, A = rr(75, 121.3, 5), B = rr(67.5, 113.6, .8), v = [], n = A.length; for (let i = 0; i < n; i++) { const j = (i + 1) % n, q = [[...A[i], 0], [...A[j], 0], [...B[j], -2.9], [...A[i], 0], [...B[j], -2.9], [...B[i], -2.9]]; for (const p of q) v.push(...p.map(t => t * s)); }
    const G = new T.BufferGeometry(); G.setAttribute('position', new T.Float32BufferAttribute(v, 3)); G.computeVertexNormals(); const M = P.dark('#24272a', .5); M.side = T.DoubleSide; g.add(k.mesh(G, M));
    put(g, rb(67.5, 113.6, .4, .8, P.dark('#030407', .2)), 0, 0, -3.1); put(g, k.screen(65.2 * s, 111.8 * s, 816, (c, w, h, S) => { c.save(); c.scale(w / 408, h / 700); RCPV2.paint(c, S.lcd || {}); c.restore(); }), 0, 0, -2.64);
    k.part('screen', g, { zoom: 8.5, el: 70, az: 0 }); put(top, g, 0, cyw, 0); }
  for (const x of [-47.6, 47.6]) for (const y of [83, -82.5]) { const c = new T.Group; c.add(cy(2.9, .12, HOLE)); put(c, cy(2.6, .35, BLK, { top: 2.2 }), 0, 0, .02); for (const a of [.5, .5 + Math.PI / 2]) { const l = bx(2.6, .5, .05, P.dark('#4a4d50', .5)); l.rotation.z = a; put(c, l, 0, 0, .38); } put(top, c, x, y, 0); }
  /* knobs: 13.5 mm wide, 15 mm high, 2.2 mm above the front, on a nut and a round dark recess of 23.6 mm */
  const knob = a => { const g = new T.Group, w = new T.Group; g.add(cy(11.8, .1, P.dark('#050506', .6))); put(g, cy(7.9, .5, CHR), 0, 0, .1); put(g, cy(6.2, 2, NIC, { seg: 6 }), 0, 0, .5); lathe([[6.75, 2.2], [6.75, 4], [6.3, 5.2], [5.2, 16.6], [4.7, 17.2], [0, 17.2]], KN, g); for (let i = 0; i < 18; i++) { const h = new T.Group, r = bx(.6, .7, 10.6, KN); r.rotation.x = .096; put(h, r, 0, 5.8, 5.6); h.rotation.z = i / 9 * Math.PI; g.add(h); }
    put(w, P.flat(bx(1.2, 5, .06, W)), 0, 2.5, 17.22); const v = bx(1.2, .12, 11.6, W); v.rotation.x = .096; put(w, v, 0, 6.28, 5.3); w.rotation.z = a; g.add(w); return g; };
  for (const [id, x, a] of [['knobl', -20.4, -.45], ['knobr', 20.4, -2]]) { const g = knob(a); k.part(id, g, { zoom: 5, turn: 1 }); put(top, g, x, -60.2, 0); }
  put(top, P.text('Marshall', 5.2, { color: '#f1f3f4', w: 900 }), .8, -80.6, .06); put(top, P.text('CV-RCP-V2', 2, { color: '#e3e6e8', w: 600 }), 10.6, -84.6, .06);
  /* connector end, seen with the front panel up; product photo */
  const RE = new T.Group; RE.rotation.y = Math.PI; RE.position.z = -95.9 * s; all.add(RE);
  { const mid = (EAR - 2 + BK) / 2; put(RE, rb(98.6, D - 2.4, .5, 1, P.dark('#0f1011', .7), .1), 0, mid, -.1); const Z = .4;
    const scr = (g, x, y, z = 0, r = 2.7) => { const c = P.cross(r); put(g, c, x, y, z); };
    scr(RE, -47, -2.8, Z); scr(RE, 44.7, -2.6, Z);
    const u = new T.Group; u.add(rb(14.6, 7.2, .15, .6, HOLE)); put(u, P.fr(13.6, 6.1, 1.3, .5, .5, CHR), 0, 0, .1); put(u, bx(11.2, 2, .9, k.mat('#e4e6e7', { roughness: .5 })), 0, 1.2, .15); for (let i = 0; i < 4; i++) put(u, bx(1.1, .08, .7, k.mat('#c9a24a', { metalness: .7, roughness: .3 })), -3.5 + i * 2.33, .16, .2); scr(u, -13.2, 0); scr(u, 13.6, 0); k.part('usb', u, { zoom: 4.5 }); put(RE, u, -25.6, 1.4, Z);
    const d = new T.Group, hx = cy(6.2, 2.2, NIC, { seg: 6 }); hx.rotation.z = Math.PI / 6; put(d, hx, 0, 0, 0); put(d, rg(4.3, 3.1, 2.2, CHR), 0, 0, 2.2); put(d, cy(3.1, .1, HOLE), 0, 0, 2.22); put(d, cy(1.05, 1.7, CHR, { top: .8 }), 0, 0, 2.22); k.part('dc', d, { zoom: 4.5 }); put(RE, d, -25.6, -12.4, Z); put(RE, P.text('9-28 VDC', 2.3, { color: '#f1f3f4', w: 600 }), -40, -13.6, Z + .15);
    const x = new T.Group; put(x, rg(11, 8.8, 2, BLK), 0, 0, 0); put(x, cy(8.8, .2, HOLE), 0, 0, 0); put(x, cy(8.1, 1.4, P.dark('#121314', .5)), 0, 0, 0); put(x, bx(1.4, 1.5, .1, HOLE), -5.4, 5, 1.4); for (const [a, c] of [[-4.2, .4], [4.2, .4], [0, -4]]) { put(x, rg(1.45, 1.05, .12, P.dark('#1c1d1f', .5)), a, c, 1.4); put(x, cy(1.05, .08, HOLE), a, c, 1.4); }
    scr(x, -10.7, 10, 0, 2.9); scr(x, 10.8, -9.9, 0, 2.9); put(x, bx(5, 2.6, 1.4, CHR), 0, 10.2, .6); put(x, rb(10.6, 6.2, 1.4, 2.8, CHR, .5), 0, 13, 1.4); put(x, P.text('PUSH', 2.2, { color: '#4d5154', w: 600 }), 0, 13, 3.4); k.part('remote', x, { zoom: 5 }); put(RE, x, 13.9, -6.5, Z); }
  P.finish(all);
}

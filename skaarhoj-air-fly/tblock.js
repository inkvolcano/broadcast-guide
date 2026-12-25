/* T-Block Right and Left: large T-bar with domed housing, and the two shared displays.
   Sizes in mm from the maker's drawing MegaPanel_V1_MKT1B (front and side) and the 10 px/mm diagram.
   x = middle of the T-bar, y = middle of the housing, xk = left edge of the display over the keyer buttons, xd = of the ATEM display */
function SkTBlock(A, k, o) {
  const { P, T, s, L } = A, { put, rb, bx } = P, B = P.dark('#101113', .55, { reflectivity: .18 }), g = new T.Group;
  const W = 35.3, C = 85.2, H = 16.1, R = (C * C / 4 + H * H) / (2 * H), D = R - H, taper = 11.8;
  { /* housing: a part of a cylinder, wide at the panel and narrower on top */
    const N = 48, pos = [], idx = [], push = (...v) => pos.push(...v.map(e => e * s));
    for (let i = 0; i <= N; i++) { const y = (i / N - .5) * C, h = Math.max(0, Math.sqrt(R * R - y * y) - D), t = W / 2 - taper / 2 * Math.pow(h / H, .8), r = Math.min(1.2, h * .4); push(-W / 2, y, 0); push(-t, y, h - r); push(-t + r, y, h); push(t - r, y, h); push(t, y, h - r); push(W / 2, y, 0); }
    for (let i = 0; i < N; i++) for (let j = 0; j < 5; j++) { const a = i * 6 + j, b = a + 1, c = a + 6, d = c + 1; idx.push(a, d, b, a, c, d); }
    const G = new T.BufferGeometry; G.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); G.setIndex(idx); const f = G.toNonIndexed(); f.computeVertexNormals(); const m = k.mesh(f, B); m.material.side = T.DoubleSide; g.add(m);
    /* the slot in the left side, where the arm goes in */
    const q = [], qi = [], SL = P.dark('#020202', .9); for (let i = 0; i <= 30; i++) { const y = (i / 30 - .5) * C * .8, h = Math.max(0, Math.sqrt(R * R - y * y) - D), at = u => { const z = h * u; return [(-W / 2 + taper / 2 * Math.pow(h / H, .8) * u - .08) * s, y * s, z * s]; }; q.push(...at(.42), ...at(.74)); if (i < 30) { const a = i * 2; qi.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); } }
    const S = new T.BufferGeometry; S.setAttribute('position', new T.Float32BufferAttribute(q, 3)); S.setIndex(qi); S.computeVertexNormals(); SL.side = T.DoubleSide; g.add(k.mesh(S, SL)); }
  k.part('tbase', g, { zoom: 5 }); put(A.top, g, A.X(o.x), A.Y(o.y), A.Z);
  const t = new T.Group, ar = new T.Group, E = 91.2, r = 9.3, M = k.mat('#c9ccce', { metalness: .55, roughness: .42 });
  { /* arm: straight down from the handle, then curved into the slot */
    const c = [[-22.3, E], [-22.3, E - 16], [-21.6, E - 21], [-19.6, E - 26], [-16.4, E - 29.6], [-12.6, E - 32]], sh = [], th = 2.15, nm = i => { const a = c[Math.max(0, i - 1)], b = c[Math.min(c.length - 1, i + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / d, (b[0] - a[0]) / d]; };
    c.forEach((p, i) => { const n = nm(i); sh.push([p[0] + n[0] * th, p[1] + n[1] * th]); }); [...c].reverse().forEach((p, j) => { const n = nm(c.length - 1 - j); sh.push([p[0] - n[0] * th, p[1] - n[1] * th]); });
    const a = P.pl(T.ShapeUtils.area(sh.map(v => new T.Vector2(...v))) < 0 ? sh.reverse() : sh, 15.2, B, .6); a.rotation.x = Math.PI / 2; a.position.y = 7.6 * s; ar.add(a); }
  { const h = new T.Group, l = 66, lathe = (p, m) => { const q = k.mesh(new T.LatheGeometry(p.map(v => new T.Vector2(v[0] * s, v[1] * s)), 72), m); q.rotation.z = Math.PI / 2; h.add(q); }, rad = v => r - .55 * Math.pow(v / 33, 2);
    const seg = (a, b, m, d = 0) => { const p = []; for (let i = 0; i <= 12; i++) { const v = a + (b - a) * i / 12; p.push([rad(v) + d, v]); } lathe(p, m); };
    /* +y of the lathe = left end */ seg(-32, 24.4, M); seg(24.4, 29.4, P.ink(o.ring), .03); seg(29.4, 32, M); lathe([[0, -34.2], [4, -33.9], [7.4, -33.1], [rad(32) - .25, -32.3], [rad(32), -32]], M); lathe([[rad(32), 32], [rad(32) - .25, 32.3], [7.4, 33.1], [4, 33.9], [0, 34.2]], M);
    h.position.z = E * s; h.traverse(e => e.material && (e.material.side = T.DoubleSide)); ar.add(h); }
  ar.rotation.x = -26.5 * Math.PI / 180; ar.position.z = -D * s; t.add(ar); k.part('tbar', t, { zoom: 5 }); put(A.top, t, A.X(o.x), A.Y(o.y), A.Z);
  for (let i = 0; i < 15; i++) A.bar('ledbar', [o.xl, 414 + 50 * i, 76, 26], o.led);
  const disp = (id, x, y, draw) => { const [w, h] = [78.7, 19.2], q = new T.Group; q.add(rb(w, h, .35, .5, P.dark('#050506', .25))); put(q, k.screen(w * s * .985, h * s * .95, 1024, (d, W, H) => { d.fillStyle = '#030304'; d.fillRect(0, 0, W, H); d.fillStyle = '#f4f6f8'; d.textAlign = 'center'; d.textBaseline = 'middle'; const f = (t, z, x, y, m, font = '"Courier New",monospace') => { d.font = `700 ${z * H}px ${font}`; const w = d.measureText(t).width; d.save(); d.translate(x * W, y * H); d.scale(Math.min(1, m * W / w), 1); d.fillText(t, 0, 0); d.restore(); }; draw(f, (x, w) => d.fillRect(x * W, H * .575, w * W, 3)); }), 0, 0, .38); A.part(id, q, x + 393.5, y + 96); };
  disp('oledkey', o.xk, 300, (f, l) => { for (let i = 0; i < 4; i++) { const c = .125 + i * .247; f(`USK${i + 1} CUT`, .3, c, .27, .17); l(.013 + i * .245, .235); f(`Next USK${i + 1}`, .3, c, .8, .2); } });
  disp('oledtrans', o.xk, 1133, (f, l) => { ['Mix', 'Dip', 'Wipe', 'Stinger'].forEach((t, i) => f(t, .32, [.127, .372, .615, .865][i], .27, .16)); [[.012, .31], [.333, .328], [.67, .315]].forEach(a => l(...a)); f('CUT', .34, .164, .8, .2); f('Prev.', .2, .497, .72, .2); f('Trans', .2, .497, .86, .2); f('AUTO', .34, .828, .8, .2); });
  disp('oledme', o.xd, 1298, (f) => { const F = 'Barlow,Arial,sans-serif'; f('SKAARHOJ Mega Panel', .24, .5, .16, .7, F); f('ATEM', .5, .255, .69, .4, F); f('ME ' + o.me, .5, .74, .69, .35, F); });
}

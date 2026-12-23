/* Shared 3D parts for the Behringer guides. All sizes are in millimetres; U is scene units per mm.
   const b = BehringerParts(k, U). Shapes follow Behringer's product photos and CAD drawings. */
function BehringerParts(k, U, GAIN = .33) {
  const T = k.T, scene = k.scene, FONT = '"Barlow Semi Condensed",Barlow,Arial,sans-serif', b = { T, U, FONT };
  const lin = b.lin = hex => new T.Color(hex).convertSRGBToLinear(), cache = {};
  /* Matte plastic, and metal. GAIN matches photo colours to the studio light. */
  const pl = b.pl = (hex, g = 1) => cache[hex + g] ??= new T.MeshPhongMaterial({ specular: '#000', color: lin(hex).multiplyScalar(GAIN * g) });
  const metal = b.metal = (hex, r = .3, m = .9) => cache[hex + r + 'm' + m] ??= new T.MeshStandardMaterial({ color: lin(hex).multiplyScalar(.5), roughness: r, metalness: m });
  b.light = () => { scene.add(new T.HemisphereLight('#ffffff', '#8a9a9a', .55)); const l = new T.DirectionalLight('#ffffff', .75); l.position.set(3, 5, -12); scene.add(l); };
  const redraw = []; document.fonts?.load?.('600 44px "Barlow Semi Condensed"').then(() => redraw.forEach(f => f()));   // print again once the font is in
  const tex = b.tex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = Math.round(w); c.height = Math.round(h); draw(c.getContext('2d'), c.width, c.height); const t = new T.CanvasTexture(c); t.anisotropy = 8; t.encoding = T.sRGBEncoding; redraw.push(() => { const g = c.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, c.width, c.height); draw(g, c.width, c.height); t.needsUpdate = true; }); return t; };
  const printed = b.printed = (map, g = 1) => new T.MeshPhongMaterial({ specular: '#000', map, color: new T.Color(1, 1, 1).multiplyScalar(GAIN * g), polygonOffset: true, polygonOffsetFactor: -1 });
  const S = b.S = (mesh, z = 0, x = 0, y = 0) => { mesh.geometry.translate(x * U, y * U, z * U); return { geo: mesh.geometry, mat: mesh.material }; };
  const flat = g => g.index ? g.toNonIndexed() : g;
  const join = b.join = gs => { gs = gs.map(flat); const out = new T.BufferGeometry(); for (const [n, z] of [['position', 3], ['normal', 3], ['uv', 2]]) { const a = new Float32Array(gs.reduce((q, g) => q + g.attributes[n].array.length, 0)); let i = 0; gs.forEach(g => { a.set(g.attributes[n].array, i); i += g.attributes[n].array.length; }); out.setAttribute(n, new T.BufferAttribute(a, z)); } return out; };
  const merge = (geo, pts) => pts.length == 1 && !pts[0][0] && !pts[0][1] ? geo : join(pts.map(([x, y]) => flat(geo).clone().translate(x, y, 0)));

  /* Building blocks in mm. */
  const box = b.box = (w, h, d, m) => k.box(w * U, h * U, d * U, m), rbox = b.rbox = (w, h, d, r, m, v = .4) => k.rbox(w * U, h * U, d * U, r * U, m, v * U), cyl = b.cyl = (r, h, m, top) => k.cyl(r * U, h * U, m, top ? { top: top * U } : {}), ring = b.ring = (r, i, h, m) => k.ring(r * U, i * U, h * U, m);
  const frame = b.frame = (w, h, d, t, r, m) => { const rr = (g, a, c, q, X) => { a /= 2; c /= 2; q = Math.min(q, a, c); g.moveTo(-a + q, -c); g.lineTo(a - q, -c); g.absarc(a - q, -c + q, q, -Math.PI / 2, 0); g.lineTo(a, c - q); g.absarc(a - q, c - q, q, 0, Math.PI / 2); g.lineTo(-a + q, c); g.absarc(-a + q, c - q, q, Math.PI / 2, Math.PI); g.lineTo(-a, -c + q); g.absarc(-a + q, -c + q, q, Math.PI, Math.PI * 1.5); return g; }; const s = rr(new T.Shape, w * U, h * U, r * U); s.holes.push(rr(new T.Path, (w - 2 * t) * U, (h - 2 * t) * U, Math.max(.2, r - t) * U)); return k.mesh(new T.ExtrudeGeometry(s, { depth: d * U, bevelEnabled: false, curveSegments: 6 }), m); };
  const shape = b.shape = (pts, holes = []) => { const s = k.shape(pts.map(p => p.map(v => v * U))); holes.forEach(h => s.holes.push(h)); return s; };
  b.slot = (x, y, w, h) => { const p = new T.Path, r = h / 2 * U, a = (w / 2) * U - r; x *= U; y *= U; p.absarc(x + a, y, r, -Math.PI / 2, Math.PI / 2); p.absarc(x - a, y, r, Math.PI / 2, Math.PI * 1.5); return p; };
  b.extrude = (s, d, m, v = 0) => k.mesh(new T.ExtrudeGeometry(s, { depth: (d - 2 * v) * U, bevelEnabled: v > 0, bevelSize: v * U, bevelThickness: v * U, bevelOffset: -v * U, bevelSegments: 2, curveSegments: 12 }).translate(0, 0, v * U), m);
  b.halo = {};
  const halo = c => b.halo[c] ??= tex(64, 64, g => { const q = g.createRadialGradient(32, 32, 6, 32, 32, 32); q.addColorStop(0, c); q.addColorStop(1, '#000'); g.fillStyle = q; g.globalAlpha = .5; g.fillRect(0, 0, 64, 64); });

  /* A panel. (x, y) are in the units of the source picture, from its top left corner; q is mm per unit. */
  b.panel = (parent, side, w, h, q, X, Y, Z) => {
    const f = k.face(parent, side, X * U, Y * U, Z * U), P = (x, y) => [(x * q - w / 2) * U, (h / 2 - y * q) * U], p = { f, P, q };
    p.many = (id, pts, layers, o = {}) => {
      pts = pts.map(a => P(...a));
      for (const set of pts.length > 1 && id ? [pts.slice(0, 1), pts.slice(1)] : [pts]) {
        const [x0, y0] = set[0], g = new T.Group();
        for (const l of layers) { const m = new T.Mesh(merge(l.geo, set.map(([x, y]) => [x - x0, y - y0])), l.mat); if (l.ink) m.userData.ink = 1; else { m.castShadow = !l.flat; m.receiveShadow = !l.flat; } g.add(m); }
        k.put(f, g, x0, y0, (o.z ?? .1) * U); if (id) k.part(id, g, { zoom: 5, ...o });
      }
    };
    p.one = (id, x, y, l, o) => p.many(id, [[x, y]], l, o);
    p.put = (mesh, x, y, z = 0) => k.put(f, mesh, ...P(x, y), z * U);
    /* Something that glows: a button face or a light. */
    p.lit = (id, x, y, c, a, h2, z = .5, glow = 1) => { const m = new T.Mesh(new T.PlaneGeometry(a * U, h2 * U), new T.MeshBasicMaterial({ color: lin(c), toneMapped: false })); m.userData.ink = 1; m.userData.part = id; if (glow) { const g = new T.Mesh(new T.PlaneGeometry((a + 7) * U, (h2 + 7) * U), new T.MeshBasicMaterial({ map: halo(c), transparent: true, depthWrite: false, blending: T.AdditiveBlending })); g.userData.ink = 1; g.userData.part = id; g.position.z = -.2 * U; m.add(g); } k.put(f, m, ...P(x, y), z * U); return m; };
    p.led = (id, xy, c, on, r = 1.4) => { p.many(id, xy, [S(cyl(r + .5, .5, pl('#0c0c0c'))), S(cyl(r, 1, on ? new T.MeshPhongMaterial({ color: lin(c).multiplyScalar(.4), emissive: '#000', specular: '#222' }) : pl(c)), 0)], { zoom: 4 }); if (on) xy.forEach(a => { const m = new T.Mesh(new T.CircleGeometry(r * U, 20), new T.MeshBasicMaterial({ color: lin(c), toneMapped: false })), g = new T.Mesh(new T.PlaneGeometry(r * 6 * U, r * 6 * U), new T.MeshBasicMaterial({ map: halo(c), transparent: true, depthWrite: false, blending: T.AdditiveBlending })); for (const v of [m, g]) { v.userData.ink = 1; v.userData.part = id; } k.put(f, m, ...P(...a), 1.15 * U); k.put(f, g, ...P(...a), 1.1 * U); }); };
    p.screws = (pts, r = 2.9, c = '#1a1a1a') => p.many(null, pts, [S(cyl(r, 1.1, pl(c), r * .8)), S(cyl(r * .62, 1.15, pl('#0a0a0a'))), { ...S(box(r * 1, r * .22, .06, pl('#3a3a3a')), 1.18), flat: 1 }, { ...S(box(r * .22, r * 1, .06, pl('#3a3a3a')), 1.18), flat: 1 }]);
    /* All printing on this panel in one texture. draw(g, L): L works in picture units. */
    p.print = (x0, y0, x1, y1, base, draw, res = 9, g2 = 1) => {
      const s = Math.min(res * q, 4096 / (x1 - x0)), map = tex((x1 - x0) * s, (y1 - y0) * s, (g, W, H) => {
        const X = x => (x - x0) * s, Y = y => (y - y0) * s, L = { g, X, Y, s, W: '#e6e6e4' };
        L.path = (a, c, d, e, r = 5) => { r *= s; g.beginPath(); g.moveTo(X(a) + r, Y(c)); g.arcTo(X(d), Y(c), X(d), Y(e), r); g.arcTo(X(d), Y(e), X(a), Y(e), r); g.arcTo(X(a), Y(e), X(a), Y(c), r); g.arcTo(X(a), Y(c), X(d), Y(c), r); g.closePath(); };
        L.area = (a, c, d, e, col, r) => { L.path(a, c, d, e, r); g.fillStyle = col; g.fill(); };
        L.line = (a, c, d, e, r, w = 2) => { L.path(a, c, d, e, r); g.strokeStyle = L.W; g.lineWidth = w * s; g.stroke(); };
        L.t = (a, x, y, z, c = L.W, al = 'center', it) => { g.fillStyle = c; g.font = `${it ? 'italic ' : ''}600 ${z * 1.32 * s}px ${FONT}`; g.textAlign = al; g.textBaseline = 'middle'; String(a).split('\n').forEach((v, i) => g.fillText(v, X(x), Y(y + i * z * 1.35))); };
        L.rot = (a, x, y, z, c, ang) => { g.save(); g.translate(X(x), Y(y)); g.rotate(ang); g.fillStyle = c; g.font = `600 ${z * 1.32 * s}px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(a, 0, 0); g.restore(); };
        L.pill = (a, x, y, w, h, z, full) => { L.path(x - w / 2, y - h / 2, x + w / 2, y + h / 2, h * .42); g.fillStyle = full ? L.W : base; g.fill(); g.strokeStyle = L.W; g.lineWidth = 2 * s; g.stroke(); L.t(a, x, y + 1, z, full ? '#161616' : L.W); };
        L.wire = (pts, w = 1.6, c = L.W) => { g.strokeStyle = c; g.lineWidth = w * s; g.beginPath(); pts.forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](X(x), Y(y))); g.stroke(); };
        L.dot = (x, y, r, c = L.W) => { g.fillStyle = c; g.beginPath(); g.arc(X(x), Y(y), r * s, 0, 7); g.fill(); };
        L.power = (x, y, r, c = L.W) => { g.strokeStyle = c; g.lineWidth = r * .28 * s; g.beginPath(); g.arc(X(x), Y(y), r * s, -Math.PI * .3, Math.PI * 1.3); g.moveTo(X(x), Y(y - r * 1.2)); g.lineTo(X(x), Y(y)); g.stroke(); };
        L.usb = (x, y, r, c = L.W, ang = 0) => { g.save(); g.translate(X(x), Y(y)); g.rotate(ang); g.scale(r * s, r * s); g.strokeStyle = g.fillStyle = c; g.lineWidth = .13; g.beginPath(); g.moveTo(-1, 0); g.lineTo(.85, 0); g.moveTo(-.6, 0); g.lineTo(-.25, -.38); g.lineTo(.15, -.38); g.moveTo(-.25, 0); g.lineTo(.1, .38); g.lineTo(.4, .38); g.stroke(); g.beginPath(); g.arc(-1, 0, .2, 0, 7); g.arc(.2, -.38, .13, 0, 7); g.fill(); g.fillRect(.35, .25, .26, .26); g.beginPath(); g.moveTo(1.1, 0); g.lineTo(.78, .17); g.lineTo(.78, -.17); g.fill(); g.restore(); };
        g.fillStyle = base; g.fillRect(0, 0, W, H); draw(g, L);
      });
      const a = P(x0, y0), c = P(x1, y1), m = new T.Mesh(new T.PlaneGeometry(c[0] - a[0], a[1] - c[1]), printed(map, g2)); m.receiveShadow = true; k.put(f, m, (a[0] + c[0]) / 2, (a[1] + c[1]) / 2, .06 * U); return m;
    };
    return p;
  };

  /* ---- connectors: lists of layers for panel.many ---- */
  const holes = (pts, r, z, c = '#000') => ({ ...S({ geometry: join(pts.map(([x, y]) => cyl(r, .1, pl(c)).geometry.translate(x * U, y * U, 0))), material: pl(c) }, z), flat: 1 });
  const PINS = up => [[-4.1, 1.6 * up], [4.1, 1.6 * up], [0, -3.7 * up]];
  b.xlrF = (o = {}) => [S(ring(11, 9.4, 1.6, pl('#1a1a1a'))), S(ring(9.4, 8.1, 3.6, pl('#343434'))), S(cyl(8.1, .4, pl('#0a0a0a'))), S(cyl(7.4, 3, pl('#262626'))), holes(PINS(o.up ?? 1), 1.15, 3.05), ...(o.latch === 0 ? [] : [S(rbox(9.6, 5.6, 4.4, 1.8, metal(o.latchC || '#6c6c6a', .4), .5), 0, 0, 11.6)])];
  b.xlrM = (o = {}) => [S(ring(11, 9.7, 2, pl('#1a1a1a'))), S(ring(9.7, 8.1, 3.4, pl('#303030'))), S(cyl(8.1, .3, pl('#0b0b0b'))), { ...S({ geometry: join(PINS(o.up ?? 1).map(([x, y]) => cyl(1.15, 2.7, pl('#fff')).geometry.translate(x * U, y * U, 0))), material: metal('#d9d6c8', .25) }) }, { ...S(box(2.6, 1, 2.6, pl('#262626')), 1.2, 0, 7.4 * (o.up ?? 1)) }];
  b.combo = () => [S(ring(11.7, 10.2, 2.4, pl('#1c1c1c'))), S(ring(10.2, 8.4, 3.8, pl('#111'))), S(cyl(8.4, 3, pl('#3a3b3c'), 7.6)), { ...S({ geometry: join([cyl(3.5, .1, pl('#000')).geometry, ...[[-4.7, 0], [4.7, 0], [0, -5]].map(([x, y]) => cyl(1.9, .1, pl('#000')).geometry.translate(x * U, y * U, 0)), box(9.4, 2.4, .1, pl('#000')).geometry.translate(0, 0, .05 * U), box(2.4, 5, .1, pl('#000')).geometry.translate(0, -2.5 * U, .05 * U)]), material: pl('#020202') }, 3.05), flat: 1 }];
  b.trs = (o = {}) => [S(ring(o.r || 7.4, 5.2, 1, pl('#141414'))), S(ring(o.r2 || 6.2, 3.2, 5, metal('#c9cdcc'))), S(cyl(3.3, .4, pl('#000')))];
  b.rca = c => [S(ring(5.4, 3.7, 1.5, metal('#c9cdcc'))), S(ring(3.7, 1.5, 6, pl(c))), S(cyl(1.5, 1, pl('#000')))];
  /* RJ45 opening. rot: quarter turns; the notch for the clip is at the bottom when 0. */
  const jackCut = (s = 1) => shape([[-5.9, 4.2], [5.9, 4.2], [5.9, -2.6], [3.9, -2.6], [3.9, -4.2], [2.2, -4.2], [2.2, -5.4], [-2.2, -5.4], [-2.2, -4.2], [-3.9, -4.2], [-3.9, -2.6], [-5.9, -2.6]].map(p => p.map(v => v * s)));
  const turnL = (ls, rot) => { if (rot) ls.forEach(l => l.geo.rotateZ(rot * Math.PI / 2)); return ls; };
  b.rj45 = (rot = 0, w = 16.4, h = 15.4) => turnL([S(rbox(w, h, 1.4, .8, metal('#c9cdcb', .45, .7), .2)), { ...S({ geometry: new T.ShapeGeometry(jackCut()), material: pl('#050505') }, 1.45), flat: 1 }, { ...S({ geometry: join(Array.from({ length: 8 }, (_, i) => box(.5, 3.6, .1, pl('#fff')).geometry.translate((i - 3.5) * 1.1 * U, 2.2 * U, 0))), material: metal('#b98f3a', .4) }, 1.52), flat: 1 }], rot);
  b.ether = (o = {}) => turnL([S(ring(11.6, 10.5, 2.2, metal('#c2c6c5', .35))), S(cyl(10.5, 1.4, pl('#151515'))), S(box(15.6, 4, 1.2, metal('#8f9291', .5)), 1), { ...S({ geometry: new T.ShapeGeometry(jackCut(1.05)), material: pl('#020202') }, 1.75), flat: 1 }, { ...S({ geometry: join(Array.from({ length: 8 }, (_, i) => box(.45, 2.6, .1, pl('#fff')).geometry.translate((i - 3.5) * 1.1 * U, 2.6 * U, 0))), material: metal('#b98f3a', .4) }, 1.8), flat: 1 }, S(rbox(9.6, 5.6, 4.4, 1.8, metal('#7e807f', .4), .5), 0, 0, 11.4)], o.rot || 0);
  b.usbB = (rot = 0) => turnL([S(rbox(12.4, 11.4, 1.2, .6, metal('#c9cdcb', .4, .7), .2)), { ...S({ geometry: new T.ShapeGeometry(shape([[-4.3, -3.9], [4.3, -3.9], [4.3, 2], [2.6, 3.9], [-2.6, 3.9], [-4.3, 2]])), material: pl('#050505') }, 1.25), flat: 1 }, S(box(5.4, 3, 1, pl('#333')), 1)], rot);
  b.usbA = (rot = 0) => turnL([S(frame(15.4, 7.6, 2, .8, .8, metal('#c4c8c8'))), S(box(14, 6.2, .2, pl('#050505'))), S(box(11.5, 2.2, 1.4, pl('#5a5a5a')), .5, 0, 1.2)], rot);
  b.toslink = () => [S(rbox(11, 9.6, 2.4, .8, pl('#101010'), .3)), S(shapeMesh([[-3.6, -3.6], [3.6, -3.6], [3.6, 2.4], [2.4, 3.6], [-2.4, 3.6], [-3.6, 2.4]], .3, pl('#8fa3a4')), 2.4)];
  function shapeMesh(pts, d, m) { return k.mesh(new T.ExtrudeGeometry(shape(pts), { depth: d * U, bevelEnabled: false }), m); } b.shapeMesh = shapeMesh;
  b.din5 = () => [S(ring(9.4, 7.4, 1.8, metal('#c4c8c8', .4))), S(cyl(7.4, .9, pl('#1c1c1c'))), holes([[-5, 0], [-3.5, -3.5], [0, -5], [3.5, -3.5], [5, 0]].map(([x, y]) => [x, -y]), 1, .95), { ...S(box(2.2, 1.6, .1, pl('#000')), 1, 0, -6), flat: 1 }];
  /* Mains inlet: rounded hexagon socket with three blades. */
  b.iec = (rot = 0) => turnL([S(shapeMesh([[-13.5, -10], [13.5, -10], [13.5, 4], [8, 10], [-8, 10], [-13.5, 4]], .8, pl('#0b0b0b'))), S(shapeMesh([[-12, -8.5], [12, -8.5], [12, 3.4], [7.4, 8.5], [-7.4, 8.5], [-12, 3.4]], .1, pl('#020202')), .8), S({ geometry: join([[-7, -1.5], [7, -1.5], [0, 2.5]].map(([x, y]) => box(2, 5, .6, pl('#fff')).geometry.translate(x * U, y * U, 0))), material: metal('#b9bcbc') }, 1.2)], rot);
  b.rocker = (w = 13, h = 19.5, o = {}) => turnL([S(frame(w + 2.6, h + 2.6, 1.6, 1.4, 1, pl('#121212'))), S(rbox(w, h, 3.4, .8, pl('#1d1d1d'), .8)), { ...S(box(.6, 2.8, .1, pl('#e6e6e4')), 3.5, 0, h * .24), flat: 1 }], o.rot || 0);
  /* ---- keys, knobs ---- */
  b.key = (w, h, c = '#7d8687', d = 3) => [{ ...S(rbox(w + 2.4, h + 2.4, .9, 1.9, pl('#111'), .15)), flat: 1 }, { ...S(rbox(w, h, d, 1.6, pl(c), .6)), flat: 1 }];
  b.cap = (r0, r1, h, mark, c = '#353434') => { const n = 48, pos = [], idx = []; for (let j = 0; j < 4; j++) for (let i = 0; i < n; i++) { const f = i % 6 < 1 ? .93 : 1, r = [r0, r1 * 1.02, r1 * .88, 0][j] * (j < 2 ? f : 1), a = i / n * Math.PI * 2; pos.push(Math.cos(a) * r * U, Math.sin(a) * r * U, [0, h * .9, h, h][j] * U); } for (let j = 0; j < 3; j++) for (let i = 0; i < n; i++) { const a = j * n + i, d = j * n + (i + 1) % n; idx.push(a, d, a + n, d, d + n, a + n); } let g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g = g.toNonIndexed(); g.computeVertexNormals(); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
    const out = [{ geo: g, mat: pl(c) }]; if (mark) { const mm = new T.MeshBasicMaterial({ color: lin(mark), toneMapped: false }), a = box(r1 * .16, r1 * .75, .4, mm), v = box(r1 * .16, .4, h * .8, mm); a.geometry.translate(0, r1 * .5 * U, h * U); v.geometry.rotateX(Math.atan((r0 - r1) / h)); v.geometry.translate(0, ((r0 + r1) / 2 + .2) * U, h * .45 * U); out.push({ geo: a.geometry, mat: mm, ink: 1 }, { geo: v.geometry, mat: mm, ink: 1 }); } return out; };
  b.turned = (ls, a) => { ls.forEach(l => l.geo.rotateZ(a)); return ls; };
  /* Encoder collar with 13 light segments. c: colour when lit, off: colour when dark. */
  b.collar = (r, lit = [], c = '#ff5a2a', off = '#1b1a1a', n = 13, step = .393) => [S(cyl(r + .4, 1.6, pl('#3c3b3b'), r)), { ink: 1, ...(() => { const m = new T.Mesh(new T.CircleGeometry(r * U, 40), new T.MeshBasicMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, map: tex(256, 256, g => { g.translate(128, 128); const q = g.createRadialGradient(0, 0, 60, 0, 0, 127); q.addColorStop(0, '#2a2929'); q.addColorStop(1, '#454343'); g.fillStyle = q; g.beginPath(); g.arc(0, 0, 127, 0, 7); g.fill(); for (let i = 0; i < n; i++) { g.save(); g.rotate((i - (n - 1) / 2) * step); const on = lit.includes(i); if (on) { g.shadowColor = c; g.shadowBlur = 14; } g.fillStyle = on ? c : off; g.fillRect(-4, -116, 8, 27); g.restore(); } }) })); return S(m, 1.68); })() }];
  /* Bent handle bar standing on a panel; pts in mm [x,y,z]. */
  b.bar = (pts, r, m, bend = 7) => { const c = new T.CurvePath(), V = p => new T.Vector3(...p.map(v => v * U)), q = pts.map(V); let s = q[0]; for (let i = 1; i < q.length - 1; i++) { const a = q[i].clone().add(q[i - 1].clone().sub(q[i]).setLength(bend * U)), e = q[i].clone().add(q[i + 1].clone().sub(q[i]).setLength(bend * U)); c.add(new T.LineCurve3(s, a)); c.add(new T.QuadraticBezierCurve3(a, q[i], e)); s = e; } c.add(new T.LineCurve3(s, q.at(-1))); return k.mesh(new T.TubeGeometry(c, 90, r * U, 16), m); };
  /* 7-segment digits on a canvas. */
  b.seg7 = (g, str, x, y, w, h, c, dim) => { const M = { 0: 'abcdef', 1: 'bc', 2: 'abged', 3: 'abgcd', 4: 'fgbc', 5: 'afgcd', 6: 'afgedc', 7: 'abc', 8: 'abcdefg', 9: 'abcdfg', '-': 'g', S: 'afgcd', P: 'abfge', C: 'adef', d: 'bcdeg', A: 'abcefg', ' ': '' }, t = h * .11, a = { a: [0, 0, 1, 0], d: [0, 1, 1, 1], g: [0, .5, 1, .5], f: [0, 0, 0, .5], b: [1, 0, 1, .5], e: [0, .5, 0, 1], c: [1, .5, 1, 1] }; g.save(); g.lineCap = 'butt'; let i = 0; for (const ch of str) { if (ch == '.') { g.fillStyle = c; g.fillRect(x + i * w * 1.42 - w * .3, y + h - t / 2, t, t); continue; } const X = x + i * w * 1.42; for (const s in a) { const on = M[ch]?.includes(s); if (!on && !dim) continue; const [p, q, r, v] = a[s], sk = z => (1 - z) * h * .1, o = t * .62; g.strokeStyle = on ? c : dim; g.lineWidth = t; g.beginPath(); if (q == v) { g.moveTo(X + sk(q) + o, y + q * h); g.lineTo(X + w + sk(q) - o, y + q * h); } else { g.moveTo(X + p * w + sk(q), y + q * h + o); g.lineTo(X + p * w + sk(v), y + v * h - o); } g.stroke(); } i++; } g.restore(); };
  return b;
}

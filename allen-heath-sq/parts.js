/* Shared building blocks for the Allen & Heath 3D models: materials, printed sheets, keys, knobs, faders and connectors.
   const P = Parts(k, U)  with U = scene units per millimetre. Faces are flat groups; x and y on a face are millimetres. */
function Parts(k, U) {
  const T = k.T, scene = k.scene, FONT = 'Arial,"Liberation Sans",Helvetica,sans-serif';
  const lin = hex => new T.Color(hex).convertSRGBToLinear(), GAIN = .33, pm = {}, redraw = [];
  const light = () => { scene.add(new T.HemisphereLight('#ffffff', '#8a9a9a', .55)); const b = new T.DirectionalLight('#ffffff', .75); b.position.set(3, 5, -12); scene.add(b); };
  const pl = (hex, g = 1) => pm[hex + g] ??= new T.MeshPhongMaterial({ specular: '#000', color: lin(hex).multiplyScalar(GAIN * g) });
  const satin = (hex, spec = '#161616', sh = 18, g = 1) => pm['s' + hex + spec + g] ??= new T.MeshPhongMaterial({ color: lin(hex).multiplyScalar(GAIN * g), specular: spec, shininess: sh, side: T.DoubleSide });
  const metal = (hex, r = .3, m = .9) => pm[hex + r + m] ??= new T.MeshStandardMaterial({ color: lin(hex).multiplyScalar(.5), roughness: r, metalness: m });
  const lit = hex => pm['l' + hex] ??= new T.MeshBasicMaterial({ color: hex, toneMapped: false });
  const tex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = Math.round(w); c.height = Math.round(h); const g = c.getContext('2d'), run = () => { g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, c.width, c.height); draw(g, c.width, c.height); }; run(); const t = new T.CanvasTexture(c); t.anisotropy = 8; t.encoding = T.sRGBEncoding; redraw.push(() => { run(); t.needsUpdate = true; }); return t; };
  const printed = (map, g = 1) => new T.MeshPhongMaterial({ specular: '#000', map, color: new T.Color(1, 1, 1).multiplyScalar(GAIN * g), polygonOffset: true, polygonOffsetFactor: 0, polygonOffsetUnits: -6 });
  const glow = map => new T.MeshBasicMaterial({ map, toneMapped: false, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });

  /* pen in millimetres, y up; (x0, y1) is the top left corner of the sheet */
  const pen = (g, x0, y1) => { const X = x => x - x0, Y = y => y1 - y, o = { g, x0, y1, X, Y,
    fill: (c, a, b, x, y) => { g.fillStyle = c; g.fillRect(X(a), Y(y), x - a, y - b); },
    path: (a, b, x, y, r = 1) => { const p = X(a), q = Y(y), w = x - a, h = y - b; r = Math.min(r, w / 2, h / 2); g.beginPath(); g.moveTo(p + r, q); g.arcTo(p + w, q, p + w, q + h, r); g.arcTo(p + w, q + h, p, q + h, r); g.arcTo(p, q + h, p, q, r); g.arcTo(p, q, p + w, q, r); g.closePath(); },
    round: (c, a, b, x, y, r) => { o.path(a, b, x, y, r); g.fillStyle = c; g.fill(); }, box: (c, a, b, x, y, r = 1, w = .35) => { o.path(a, b, x, y, r); g.strokeStyle = c; g.lineWidth = w; g.stroke(); },
    line: (c, w, ...p) => { g.strokeStyle = c; g.lineWidth = w; g.lineJoin = 'round'; g.beginPath(); p.forEach(([x, y], i) => i ? g.lineTo(X(x), Y(y)) : g.moveTo(X(x), Y(y))); g.stroke(); },
    /* line with rounded corners */
    soft: (c, w, r, ...p) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(X(p[0][0]), Y(p[0][1])); for (let i = 1; i < p.length - 1; i++) g.arcTo(X(p[i][0]), Y(p[i][1]), X(p[i + 1][0]), Y(p[i + 1][1]), p[i][2] ?? r); const e = p[p.length - 1]; g.lineTo(X(e[0]), Y(e[1])); g.stroke(); },
    poly: (c, ...p) => { g.fillStyle = c; g.beginPath(); p.forEach(([x, y], i) => i ? g.lineTo(X(x), Y(y)) : g.moveTo(X(x), Y(y))); g.closePath(); g.fill(); },
    dot: (c, x, y, r) => { g.fillStyle = c; g.beginPath(); g.arc(X(x), Y(y), r, 0, 7); g.fill(); }, ring: (c, x, y, r, w = .3) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.arc(X(x), Y(y), r, 0, 7); g.stroke(); },
    text: (s, x, y, h, c = '#f2f2f2', al = 'center', wt = 'bold', mw) => { g.fillStyle = c; g.font = `${wt} ${h * 1.36}px ${FONT}`; g.textAlign = al; g.textBaseline = 'middle'; String(s).split('\n').forEach((l, i, A) => g.fillText(l, X(x), Y(y) + h * .06 + (i - (A.length - 1) / 2) * h * 1.55, mw)); },
    vtext: (s, x, y, h, c, a = 90) => { g.save(); g.translate(X(x), Y(y)); g.rotate(-a * Math.PI / 180); g.fillStyle = c; g.font = `bold ${h * 1.36}px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, 0, 0); g.restore(); } }; return o; };
  const sheet = (face, x0, y0, x1, y1, ppm, draw, o = {}) => { const w = x1 - x0, h = y1 - y0; ppm = Math.min(ppm, 4090 / w, 4090 / h); const map = tex(w * ppm, h * ppm, g => { g.setTransform(ppm, 0, 0, ppm, 0, 0); draw(pen(g, x0, y1)); }), m = new T.Mesh(new T.PlaneGeometry(w * U, h * U), printed(map, o.g)); if (o.alpha) { m.material.transparent = true; m.material.depthWrite = false; } m.receiveShadow = true; k.put(face, m, (x0 + x1) / 2 * U, (y0 + y1) / 2 * U, (o.z ?? .05) * U); return m; };

  /* merged copies: one clickable part drawn at many places */
  const S = (mesh, mat, z = 0, x = 0, y = 0) => { if (x || y) mesh.geometry.translate(x * U, y * U, 0); return { geo: mesh.geometry, mat: mat || mesh.material, z: z * U }; };
  const join = gs => { gs = gs.map(g => g.index ? g.toNonIndexed() : g); const out = new T.BufferGeometry(); for (const [n, z] of [['position', 3], ['normal', 3], ['uv', 2]]) { const a = new Float32Array(gs.reduce((q, g) => q + g.attributes.position.count * z, 0)); let i = 0; gs.forEach(g => { const s = g.attributes[n]; if (s) a.set(s.array, i); i += g.attributes.position.count * z; }); out.setAttribute(n, new T.BufferAttribute(a, z)); } return out; };
  const many = (face, id, pts, layers, o = {}) => {
    for (const set of pts.length > 1 && id ? [pts.slice(0, 1), pts.slice(1)] : [pts]) {
      const [x0, y0] = set[0], g = new T.Group();
      for (const l of layers) { const q = l.geo.index ? l.geo.toNonIndexed() : l.geo, m = new T.Mesh(join(set.map(([x, y]) => { const c = q.clone(); c.translate((x - x0) * U, (y - y0) * U, l.z || 0); return c; })), l.mat); m.castShadow = m.receiveShadow = !l.ink; if (l.ink) m.userData.ink = 1; g.add(m); }
      k.put(face, g, x0 * U, y0 * U, (o.z || 0) * U); if (id) k.part(id, g, { press: 1, zoom: 3, ...o });
    }
  };
  const rb = (w, h, d, r, m, b = 0) => k.rbox(w * U, h * U, d * U, r * U, m, b * U), bx = (w, h, d, m) => k.box(w * U, h * U, d * U, m), cy = (r, h, m, o) => k.cyl(r * U, h * U, m, o), rg = (a, b, h, m) => k.ring(a * U, b * U, h * U, m), pt = (pts, d, m, b = 0) => k.plate(pts.map(p => p.map(v => v * U)), d * U, m, b * U);
  const lathe = (pts, mat, seg = 40) => { const g = new T.LatheGeometry(pts.map(([r, z]) => new T.Vector2(r * U, z * U)), seg); g.rotateX(Math.PI / 2); mat = mat.clone(); mat.side = T.DoubleSide; return new T.Mesh(g, mat); };
  const screw = (r = 2.6, mat = '#c9ccce') => [S(lathe([[0, 1], [r * .55, 1], [r, .2], [r, 0]], metal(mat, .35), 20)), S(cy(r * .42, 1.1, pl('#1a1b1c'), { seg: 6 }))];
  const fluted = (r0, r1, h0, h1, n, a, mat) => { const pts = Array.from({ length: n * 8 }, (_, i) => { const t = i / (n * 8) * Math.PI * 2, q = r0 - a * Math.pow(Math.abs(Math.sin(t * n / 2)), 3); return [Math.cos(t) * q, Math.sin(t) * q]; }), m = pt(pts, h1 - h0, mat, .5), p = m.geometry.attributes.position; for (let i = 0; i < p.count; i++) { const t = p.getZ(i) / ((h1 - h0) * U), s = 1 + (r1 / r0 - 1) * t; p.setX(i, p.getX(i) * s); p.setY(i, p.getY(i) * s); } m.geometry.computeVertexNormals(); return S(m, null, h0); };
  /* oval outline */
  const oval = (w, h, n = 36, e = 2.4) => Array.from({ length: n }, (_, i) => { const t = i / n * Math.PI * 2, c = Math.cos(t), s = Math.sin(t); return [Math.sign(c) * Math.abs(c) ** (2 / e) * w / 2, Math.sign(s) * Math.abs(s) ** (2 / e) * h / 2]; });

  /* lit keys: shape 'rect', 'oval' or 'round'; col(i, state) gives { c: cap colour, on: lamp lit } */
  const lamps = [], live = f => { lamps.push(f); f({}); }; k.screens.push(s => lamps.forEach(f => f(s && s.scr ? s : {})));
  const keys = (face, id, pts, shape, w, h, col, o = {}) => {
    const H = o.h || 3.2, n = pts.length, [x0, y0] = pts[0], g = new T.Group(), M4 = new T.Matrix4(), W = new T.Color(1, 1, 1), geo = (shape == 'rect' ? rb(w, h, H, o.r || 1.6, '#fff', .55) : shape == 'round' ? pt(oval(w, h, 32, 2), H, '#fff', .55) : pt(oval(w, h, 40, 2.7), H, '#fff', .55)).geometry;
    many(face, null, pts, [S(shape == 'rect' ? rb(w + .8, h + .8, .15, 1.8, pl('#050505')) : pt(oval(w + .8, h + .8, 32, shape == 'round' ? 2 : 2.7), .15, pl('#050505')))], { z: o.z || .1 });
    const cap = new T.InstancedMesh(geo, new T.MeshPhongMaterial({ specular: '#070707', shininess: 20, color: W.clone().multiplyScalar(GAIN * .8) }), n), hot = new T.InstancedMesh(geo.clone().scale(1.002, 1.002, 1.004), new T.MeshBasicMaterial({ transparent: true, opacity: .55, toneMapped: false, depthWrite: false }), n), len = new T.InstancedMesh(rb(Math.min(6, w * .5), 1.5, .2, .5, '#fff').geometry, new T.MeshBasicMaterial({ toneMapped: false }), n);
    const rel = pts.map(([x, y]) => [(x - x0) * U, (y - y0) * U]); rel.forEach(([x, y], i) => { M4.makeTranslation(x, y, 0); cap.setMatrixAt(i, M4); M4.makeTranslation(x, y + (h * .5 - 2.1) * U, H * U); len.setMatrixAt(i, M4); cap.setColorAt(i, W); hot.setColorAt(i, W); len.setColorAt(i, W); });
    hot.userData.ink = len.userData.ink = 1; cap.castShadow = cap.receiveShadow = true; g.add(cap, hot); if (!o.nolens) g.add(len); k.put(face, g, x0 * U, y0 * U, (o.z || .1) * U); if (id) k.part(id, g, { press: 1, zoom: 3, ...o });
    live(s => { pts.forEach((_, i) => { const { c, on, l } = col(i, s); cap.setColorAt(i, lin(c)); if (on) M4.makeTranslation(...rel[i], 0); else M4.makeScale(0, 0, 0); hot.setMatrixAt(i, M4); hot.setColorAt(i, new T.Color(l || c)); len.setColorAt(i, new T.Color(on ? '#ffffff' : '#25282a')); }); cap.instanceColor.needsUpdate = hot.instanceColor.needsUpdate = hot.instanceMatrix.needsUpdate = len.instanceColor.needsUpdate = true; });
  };
  const chrome = metal('#b4b7ba', .24, .9), nk = metal('#b9bcbe', .3, .85), gold = metal('#d8a94e', .3), bk = pl('#26282a', 1.5), nil = pl('#000000');
  /* chrome knob with a coloured cap */
  const knob = (c = '#ff4a50', r = 8, h = 18) => [S(lathe([[0, 0], [r, 0], [r, 2.6], [r * .97, 3.2], [0, 3.2]], chrome)), fluted(r * .97, r * .8, 3, h - 1, 8, 1.1, chrome), S(cy(r * .66, .5, pl('#54585c')), null, h - .9), S(cy(r * .3, .3, lit(c)), null, h - .4)];
  const LED = (c, r = 1.1) => [S(cy(r, .5, typeof c == 'string' ? lit(c) : c, { seg: 16 }))];
  const dots = (r, L, z, mat, h = 1) => ({ geo: join(L.map(([x, y]) => { const q = cy(r, h, '#000', { seg: 10 }); q.geometry.translate(x * U, y * U, z * U); return q.geometry; })), mat });
  const ears = (x, y) => [S(cy(1.9, .8, metal('#8b8e90', .4)), null, 1.2, x, y), S(cy(1.9, .8, metal('#8b8e90', .4)), null, 1.2, -x, -y)], plateD = () => S(pt(oval(24, 27, 40, 4), 1.2, bk, .3));
  const xlrF = () => [S(rg(11.2, 9.2, 2.6, bk)), S(cy(9.3, .5, nil)), S(cy(8.2, 1.6, pl('#2a2c2e', 1.3))), dots(1.3, [[-3.6, 1.6], [3.6, 1.6], [0, -3.8]], 1, nil), S(rb(5, 3, 2.9, 1, bk, .3), null, 0, 0, 9), ...ears(-9.7, 11)];
  const xlrM = () => [S(rg(11.2, 9.6, 3, bk)), S(cy(9.7, .3, nil)), dots(1.2, [[-3.6, 1.6], [3.6, 1.6], [0, -3.8]], .3, metal('#d5d8da', .25), 2.4), S(bx(2, 1.4, 2, bk), null, 0, 0, 8.8), ...ears(-9.7, 11)];
  const jack = (r = 6.2) => [S(cy(r + .6, 1.4, nk, { seg: 6 })), S(rg(r - .6, 3.3, 3, chrome), null, 1), S(cy(3.35, 1.6, nil))];
  const mini = () => [S(rg(3.4, 1.8, 1.2, chrome)), S(cy(1.9, .4, nil))];
  const rj = (w = 15.6, h = 13) => [S(k.frame(w * U, h * U, 1.4 * U, .9 * U, 1 * U, metal('#c4c7c9', .35))), S(bx(w - 1.8, h - 1.8, .3, nil)), S(bx(5, 2.6, .4, pl('#26282a')), null, .3, 0, -h / 2 + 2.6), { geo: join(Array.from({ length: 8 }, (_, i) => { const q = bx(.6, 3, .3, '#000').geometry.clone(); q.translate((i - 3.5) * 1.1 * U, (h / 2 - 3) * U, .5 * U); return q; })), mat: gold }];
  const ether = () => [S(rg(11.8, 9, 3, metal('#a9acae', .35))), S(cy(9.1, .4, nil)), S(bx(11.4, 7.6, .6, pl('#0b0c0d')), null, .2, 0, -.4), { geo: join(Array.from({ length: 8 }, (_, i) => { const q = bx(.6, 3, .3, '#000').geometry.clone(); q.translate((i - 3.5) * 1.1 * U, 1.8 * U, .9 * U); return q; })), mat: gold }, S(rb(9, 4.6, 3.2, 1.6, metal('#d3d6d8', .3), .4), null, 0, 0, 12.2), ...ears(9.7, -10.6), S(cy(1.9, .8, metal('#8b8e90', .4)), null, 1.2, -9.7, 9.6)];
  const usbA = (w = 5.6, h = 13.2) => [S(k.frame(w * U, h * U, .7 * U, .6 * U, .8 * U, metal('#c9cccd', .3))), S(bx(w - 1.2, h - 1.2, .1, nil)), S(bx(1.8, h - 2.6, .4, pl('#e9ebec')), null, .1, -.9)];
  const usbB = () => [S(rb(14, 13.4, .5, .6, metal('#b9bcbe', .35))), S(pt([[-4.4, -4], [4.4, -4], [4.4, 2.4], [2.8, 4], [-2.8, 4], [-4.4, 2.4]], .7, nil)), S(bx(4.4, 3, .9, pl('#d9dbdc')), null, 0, 0, -.4)];
  const iec = () => [S(pt([[-16, 13], [16, 13], [25, 5], [25, -5], [16, -13], [-16, -13], [-25, -5], [-25, 5]], 2, bk, .5)), S(pt([[-12.4, 9], [12.4, 9], [12.4, -4], [8, -9], [-8, -9], [-12.4, -4]], 2.3, nil)), ...[[-6, .6], [6, .6], [0, -3]].map(([x, y]) => S(bx(1.8, 5.4, 1.2, metal('#c9cccd', .3)), null, 1.6, x, y)), ...[-1, 1].map(s => S(cy(2, .9, metal('#8b8e90', .4)), null, 2, s * 20.5, 0))];
  const bnc = () => [S(cy(7, 1.2, nk, { seg: 6 })), S(rg(5, 3.9, 9, chrome)), S(cy(2.2, 6, pl('#f0f0ee'))), S(cy(.8, 7, gold)), S(bx(12.6, 1.8, 1.8, chrome), null, 5)];
  const push = (c = '#141516') => [S(rg(6, 5, 1.2, pl('#0a0a0a'))), S(cy(4.9, 6.5, pl(c, 1.3)))];

  /* body: cross-section [d, h] (d = mm from the front, h = mm above the table) drawn out along x */
  const space = (mid) => { const yOf = h => h * U, zOf = d => (mid - d) * U; return { yOf, zOf,
    ext: (pts, mat, x0, x1, bev = 0) => { const m = k.plate(pts.map(([d, h]) => [-(mid - d) * U, yOf(h)]), (x1 - x0) * U, mat, bev * U), g = m.geometry; g.rotateY(Math.PI / 2); g.computeBoundingBox(); g.translate((x0 + x1) / 2 * U - (g.boundingBox.min.x + g.boundingBox.max.x) / 2, 0, 0); m.castShadow = m.receiveShadow = true; scene.add(m); return m; },
    /* flat face that starts at (d0, h0) and goes up to (d1, h1); its y runs along the slope, x to the right */
    face: (d0, h0, d1, h1) => { const g = k.group(scene, 0, yOf(h0), zOf(d0)); g.rotation.x = -(Math.PI / 2 - Math.atan2(h1 - h0, d1 - d0)); return g; },
    rear: (d, h = 0) => { const g = k.group(scene, 0, yOf(h), zOf(d)); g.rotation.y = Math.PI; return g; }, side: (x, s) => { const g = k.group(scene, x * U, 0, 0); g.rotation.y = s * Math.PI / 2; return g; } }; };
  const lcd = (face, id, x, y, w, h, px, draw, o = {}) => { const g = new T.Group(), m = k.screen(w * U, h * U, px, (c, W, H, s) => { c.setTransform(1, 0, 0, 1, 0, 0); draw(c, W, H, s && s.scr ? s : {}); }); if (o.bez !== 0) { const b = o.bez ?? 2; g.add(rb(w + 2 * b, h + 2 * b, o.d ?? 1, o.r ?? 1, pl(o.c || '#0b0c0d', 1.1), .3)); } k.put(g, m, 0, 0, ((o.d ?? 1) + .15) * U); k.put(face, g, x * U, y * U, (o.z || 0) * U); if (id) k.part(id, g, { zoom: 3, press: 0, ...o }); return m; };
  function unsure(text, x, y, z, dir, w = 1.9) { const c = document.createElement('canvas'); c.width = 512; c.height = 128; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, 512, 128); g.strokeStyle = '#111'; g.lineWidth = 6; g.setLineDash([18, 12]); g.strokeRect(5, 5, 502, 118); g.fillStyle = '#111'; g.textAlign = 'center'; g.font = '600 40px Arial'; g.fillText('Not confirmed', 256, 54); g.font = '32px Arial'; g.fillText(text, 256, 98);
    const m = new T.SpriteMaterial({ map: new T.CanvasTexture(c), transparent: true, opacity: 0, depthTest: false, depthWrite: false, toneMapped: false }), q = new T.Sprite(m), d = new T.Vector3(...dir), v = new T.Vector3(), o = new T.Vector3(); q.scale.set(w, w / 4, 1); q.position.set(x, y, z); q.renderOrder = 20; q.raycast = () => {}; q.onBeforeRender = (r, sc, cam) => { v.setFromMatrixPosition(cam.matrixWorld).sub(o.setFromMatrixPosition(q.matrixWorld)).normalize(); m.opacity = v.dot(d) > .86 ? 1 : 0; }; scene.add(q); }
  return { T, scene, U, lin, GAIN, light, pl, satin, metal, lit, tex, printed, glow, pen, sheet, S, join, many, rb, bx, cy, rg, pt, lathe, screw, fluted, oval, live, keys, knob, LED, dots, xlrF, xlrM, jack, mini, rj, ether, usbA, usbB, iec, bnc, push, space, lcd, unsure, chrome, nk, gold, bk, nil, FONT };
}

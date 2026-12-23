/* Behringer WING: 3D model and the Guide() call.
   All measures are in mm, read from the vectors of Behringer's dimension drawing (link in content.js).
   Panel places: x from the left edge, y from the rear edge along the slope. Side view: d = depth from the front, h = height above the table.
   Labels, colors and what the small displays show follow Behringer's product photos. */
{
const U = 1 / 75, A = 14 * Math.PI / 180, SN = Math.sin(A), CS = Math.cos(A), PL = 583.4, D2 = 287, TH = 37.8, SL = 580.6;
/* what changes with the model: panel width, center, height above the full-size WING, color of the print */
let PW = 868.8, CX = PW / 2, UP = 0, INK = '#3a3d40', DARK = '#46474d';
const dims = m => { [PW, UP, INK, DARK] = m == 'rack' ? [486.2, 0, '#6f7073', '#6f7073'] : m == 'compact' ? [453, 24.6, '#e4e4e2', '#5d5f66'] : [868.8, 0, '#3a3d40', '#46474d']; CX = PW / 2; };
const SILVER = '#d3d7d6', LAV = '#d9dcff', GREEN = '#6bff6f', AMBER = '#ffb638';
/* panel (y, t above the surface) to the side view (d, h), and to the scene */
const side = (y, t = 0) => [562.6 - y * CS - t * SN, 200.4 + UP - y * SN + t * CS];
const at = (x, y, t = 0) => { const [d, h] = side(y, t); return [(x - CX) * U, h * U, (D2 - d) * U]; };
const range = (n, a, s) => Array.from({ length: n }, (_, i) => a + s * i);
/* photo pixels to panel mm: four crops of the top photo, so that printing can be placed straight from it */
const Q = (a, b, s) => ({ x: u => (u / s + a) / 2.3026 + .3, y: v => (v / s + b) / 2.3026 + .2 });

const BANKS = [
  { x: [60.4, 83.8, 107.3, 130.8], c: 95.6, f: [1051.5, 1008.8, 972.3, 949.6], col: 'RROO', kind: 'in', n: [['1', 'CRD1', 'KICK'], ['2', 'CRD2', 'SNARE'], ['3', 'CRD3', 'HH'], ['4', 'CRD4', 'TOM 1']], sel: [1, 3], solo: [0], mute: [3], lv: [3, 3, 4, 3], hot: [1, 0, 2, 0], dyn: [1, 2] },
  { x: [165.1, 188.4, 212, 235.4], c: 200.3, f: [950, 977.3, 1015, 1055.4], col: 'BGGG', kind: 'in', n: [['5', 'CRD5', 'TOM 2'], ['6', 'CRD6', 'FLOOR TOM'], ['7', 'CRD7/8', 'OVERHEADS'], ['8', 'CRD9/10', 'ROOM']], sel: [0], solo: [2], mute: [], lv: [2, 2, 2, 2], hot: [0, 0, 0, 0], dyn: [] },
  { x: [269.8, 293, 316.6, 340.1], c: 305, f: [1102, 1109.6, 1095, 1063.6], col: 'RRBY', kind: 'in', n: [['9', 'CRD11', 'BASS DI'], ['10', 'CRD12', 'BASS AMP'], ['11', 'CRD13', 'EL GTR'], ['12', 'CRD14', 'LEAD VOCAL']], sel: [1], solo: [2], mute: [1], lv: [2, 2, 2, 2], hot: [0, 0, 0, 0], dyn: [] },
  { x: [402.2, 425.9, 449.1, 472.7], c: 437.4, f: [965, 945.3, 947.6, 971.5], col: 'RBYY', kind: 'bus', n: [['1', 'BUS', 'DRUMS'], ['2', 'BUS', 'BASS'], ['3', 'BUS', 'BVs'], ['4', 'BUS', '']], sel: [3], solo: [0], mute: [], lv: [3, 3, 4, 3], hot: [1, 0, 2, 0], dyn: [1, 2] },
  { x: [506.9, 530.5, 553.8, 577.4], c: 542.2, f: [1026.9, 1066.5, 1097.4, 1110.2], col: 'RROO', kind: 'bus', n: [['1', 'BUS', 'VOC VERB'], ['2', 'BUS', 'GTR VERB'], ['3', 'BUS', 'SNARE VERB'], ['4', 'BUS', '']], sel: [1], solo: [0, 1], mute: [3], lv: [4, 3, 5, 3], hot: [2, 0, 3, 0], dyn: [1, 2] },
  { x: [762.8, 786.4, 809.8, 833.2], c: 798, f: [975.4, 1013, 1053, 1087.7], col: 'OOYY', kind: 'bus', n: [['1', 'MAIN', ''], ['2', 'MAIN', ''], ['3', 'MAIN', ''], ['4', 'MAIN', '']], sel: [2], solo: [], mute: [], lv: [2, 2, 2, 2], hot: [0, 0, 0, 0], dyn: [] },
];
/* WING Compact: same strip pitch and rows as the WING, 12 strips */
const fm = y => (y - .2) * 2.3026, BANKS_C = [
  { x: [56.7, 80.2, 103.7, 127.1], c: 92, f: [431.2, 440.8, 447.4, 438].map(fm), col: 'OBRY', kind: 'in', n: [['1', 'CRD1', 'KICK'], ['2', 'CRD2', 'SNARE'], ['3', 'CRD3', 'HH'], ['4', 'CRD4', 'TOM 1']], sel: [0], solo: [], mute: [2], lv: [5, 0, 5, 5], hot: [3, 0, 3, 3], dyn: [], gate: [0, 2, 3] },
  { x: [162.2, 185.6, 209.1, 232.5], c: 197.5, f: [431, 420.8, 410.8, 419.2].map(fm), col: 'BRYG', kind: 'in', n: [['5', 'CRD5', 'TOM 2'], ['6', 'CRD6', 'FLOOR TOM'], ['7', 'CRD7/8', 'OVERHEADS'], ['8', 'CRD9/10', 'ROOM']], sel: [], solo: [2], mute: [], lv: [3, 5, 3, 3], hot: [1, 3, 1, 1], dyn: [], gate: [0, 1, 2, 3] },
  { x: [267.4, 290.8, 314.3, 337.7], c: 302.9, f: [423.7, 431, 435.6, 445.1].map(fm), col: 'GBRB', kind: 'in', n: [['9', 'CRD11', 'BASS DI'], ['10', 'CRD12', 'BASS AMP'], ['11', 'CRD13', 'EL GTR'], ['12', 'CRD14', 'LEAD VOCAL']], sel: [], solo: [], mute: [0, 1, 2, 3], lv: [5, 2, 5, 5], hot: [3, 0, 3, 3], dyn: [], gate: [0, 1, 2, 3] },
];
/* WING Rack: front photo, 0.1016 mm per pixel (rack hole distance 465.1 mm). y = center above the table, z = front from the middle */
const RACK = { h: 176.8, y: 6 + 88.4, z: 137, d: 300, px: .1016 };
const BAR = { R: '#ff5a50', O: '#ff9a1e', B: '#4db2ff', G: '#2fe05a', Y: '#ffd84a' };
const LAYERS = [['llayer', 32, ['1-12', '13-24', '25-36', '37-40\nAUX IN', 'BUS\nMASTER', 'USER 1', 'USER 2'], 5], ['clayer', 374.1, ['SOF\nFLIP', 'DCA', 'MAIN\nMATRIX', 'AUX IN', 'BUS\nMASTER', 'USER 1', 'USER 2'], 5], ['rlayer', 734.6, ['MAIN\nMATRIX', 'DCA', 'INPUTS', 'AUX IN', 'BUS\nMASTER', 'USER 1', 'USER 2'], 0]];

function build(k, model = 'wing') {
  dims(model); const RK = model == 'rack', CO = model == 'compact', XD = CO ? -122.5 : 0;
  const T = k.T, scene = k.scene, b = BehringerParts(k, U), { pl, metal, S, lin, FONT } = b;
  b.light();
  const add = (m, p = scene) => { m.castShadow = m.receiveShadow = true; p.add(m); return m; }, SK = { press: 0, zoom: 7 };
  const zOf = d => (D2 - d) * U;

  /* ================= body ================= */
  /* side outline [d, h] pulled along x from x0 to x1 */
  const slab = (pts, x0, x1, mat) => { const m = new T.Mesh(new T.ExtrudeGeometry(new T.Shape(pts.map(([d, h]) => new T.Vector2(d * U, h * U))), { depth: (x1 - x0) * U, bevelEnabled: false }), mat); m.rotation.y = Math.PI / 2; m.position.set((x0 - CX) * U, 0, D2 * U); return add(m); };
  /* outline in panel places (y, t) with rounded corners [y, t, radius] */
  const round = (pts, n = 6) => pts.flatMap(([x, y, r], i) => { if (!r) return [[x, y]]; const u = ([a, c]) => { const l = Math.hypot(a - x, c - y); return [(a - x) / l * r + x, (c - y) / l * r + y]; }, p = u(pts[(i + pts.length - 1) % pts.length]), q = u(pts[(i + 1) % pts.length]); return range(n + 1, 0, 1 / n).map(t => [(1 - t) ** 2 * p[0] + 2 * t * (1 - t) * x + t * t * q[0], (1 - t) ** 2 * p[1] + 2 * t * (1 - t) * y + t * t * q[1]]); });
  const P = pts => round(pts).map(([y, t]) => side(y, t)), sil = pl(CO ? '#272728' : SILVER), blk = pl('#262626'), black = pl('#141414');
  const full = [[0, -TH, 6], [SL, -TH, 6], [SL, 0, 7], [0, 0, 7]], step = q => [[0, -TH, 6], [208, -TH], [208, -22], ...(q ? [[190, -22], [190, -29.5]] : []), [0, q ? -29.5 : -22, 1]];
  if (RK) rackBody(); else if (CO) compactBody(); else {
  slab(P([[207.2, -TH], [SL, -TH, 6], [SL, 0, 7], [207.2, 0]]), 5.2, 863.6, sil); slab(P(full), 5.2, 165, sil); slab(P(full), 474.6, 863.6, sil); slab(P(step(0)), 165, 235, sil); slab(P(step(0)), 410, 474.6, sil); slab(P(step(1)), 235, 410, sil);
  slab(P([[0, -TH, 6], [208, -TH], [208, -30], [0, -30]]), 5.2, 863.6, sil);
  for (const [a, e] of [[.6, 5.2], [863.6, 868.2]]) slab(P([[-.6, -TH - .6, 8], [SL + .6, -TH - .6, 8], [SL + .6, .6, 8], [-.6, .6, 8]]), a, e, blk);
  for (const [a, e] of [[0, .6], [868.2, 868.8]]) slab(P([[.4, -TH + .4, 8], [SL - .4, -TH + .4, 8], [SL - .4, -.4, 8], [.4, -.4, 8]]), a, e, blk);
  /* base box: 480 wide, with the open wings at both sides */
  const base = pl('#3b3a3a');
  slab(round([[71.5, 38], [79, 16.6, 2], [508.4, 16.6, 1.5], [508.4, 145.5], [450.5, 131.5], [450.5, 66], [183, 66]]), 194.7, 674.7, base);
  for (const x of [237, 632.3]) for (const d of [128, 456.5]) add(k.put(scene, b.rbox(45, 45, 16, 6, pl('#0f0f0f'), 1.5), (x - CX) * U, 0, zOf(d))).rotation.x = -Math.PI / 2;
  const sd = b.panel(null, 'rear', 574, 160, 1, 0, 80, 0), sl = b.panel(null, 'front', 574, 160, 1, 0, 80, 0); sd.f.position.x = 240.3 * U; sl.f.position.x = -239.7 * U;
  for (const [p, X] of [[sd, d => d], [sl, d => 574 - d]]) p.screws([[128, 45.5], [200.5, 60], [320.5, 60], [440, 60], [487, 135.5]].map(([d, h]) => [X(d), 160 - h]), 2.8);
  { const xy = []; for (let r = -9; r <= 9; r++) for (let c = -7; c <= 7; c++) { const x = c * 2.6 + (r % 2 ? 1.3 : 0), y = r * 2.0; if (Math.hypot(x, y) < 18) xy.push([273.5 + x, 160 - 39.5 + y]); } sd.many(null, xy, [{ ...S(b.cyl(.85, .1, pl('#000'))), flat: 1 }]); }
  }
  /* ================= wooden arm rest ================= */
  const wood = b.tex(1024, 128, (g, W, H) => { const q = g.createLinearGradient(0, 0, 0, H); q.addColorStop(0, '#a84c20'); q.addColorStop(.5, '#a4491e'); q.addColorStop(1, '#96401a'); g.fillStyle = q; g.fillRect(0, 0, W, H); let s = 7; const R = () => (s = s * 16807 % 2147483647) / 2147483647; for (let i = 0; i < 150; i++) { const y = R() * H, a = R() * 5, f = R() * 3 + 1; g.strokeStyle = R() < .5 ? 'rgba(80,24,6,.13)' : 'rgba(214,116,62,.1)'; g.lineWidth = R() * 2 + .4; g.beginPath(); for (let x = 0; x <= W; x += 32) g.lineTo(x, y + Math.sin(x / W * 6.283 * f + i) * a); g.stroke(); } });
  wood.wrapS = wood.wrapT = T.RepeatWrapping; wood.repeat.set(1 / (420 * U), 1 / (42 * U));
  const wm = new T.MeshPhongMaterial({ specular: '#0a0402', shininess: 25, map: wood, color: new T.Color(.27, .25, .25) });
  const G = new T.Group(); if (RK) G.position.set(0, RACK.y * U, RACK.z * U); else { G.position.set(0, side(PL / 2)[1] * U, zOf(side(PL / 2)[0])); G.rotation.x = A - Math.PI / 2; } scene.add(G);
  if (!RK) { const w = CO ? 395.8 : 771, x = CO ? 226.6 : 434.2, R = 7; const plate = (h, d) => { const s = new T.Shape(); s.moveTo(-w / 2 * U, 0); s.lineTo(w / 2 * U, 0); s.lineTo(w / 2 * U, (h - R) * U); s.absarc((w / 2 - R) * U, (h - R) * U, R * U, 0, Math.PI / 2); s.absarc((R - w / 2) * U, (h - R) * U, R * U, Math.PI / 2, Math.PI); return new T.Mesh(new T.ExtrudeGeometry(s, { depth: (d - .8) * U, bevelEnabled: true, bevelSize: .8 * U, bevelThickness: .8 * U, bevelOffset: -.8 * U, bevelSegments: 2 }), wm); };
    const yl = v => (PL / 2 - v) * U, top = add(plate(35.4, 2.4), G); top.position.set((x - CX) * U, yl(576), 0); const fr = add(plate(14, 2.4), G); fr.rotation.x = Math.PI / 2; fr.rotation.z = 0; fr.position.set((x - CX) * U, yl(SL), -4.6 * U); fr.scale.y = -1; fr.material = wm.clone(); fr.material.side = T.DoubleSide;
    const c = new T.Shape(); c.absarc(0, 0, 7.4 * U, 0, Math.PI / 2, false); c.lineTo(0, 4.6 * U); c.absarc(0, 0, 4.6 * U, Math.PI / 2, 0, true); const ed = add(new T.Mesh(new T.ExtrudeGeometry(c, { depth: w * U, bevelEnabled: false, curveSegments: 8 }), wm), G); ed.rotation.y = -Math.PI / 2; ed.rotation.x = Math.PI / 2; ed.rotation.order = 'YXZ'; ed.rotation.set(0, -Math.PI / 2, 0); ed.position.set((x - CX + w / 2) * U, yl(576), -5 * U);
    /* the quarter round runs from the top plate to the front plate */
    ed.geometry.dispose(); const n = 10, pos = [], idx = [], uv = []; for (let i = 0; i <= n; i++) { const a = i / n * Math.PI / 2; for (const X of [-w / 2, w / 2]) { pos.push(X * U, -Math.sin(a) * 7.4 * U, Math.cos(a) * 7.4 * U); uv.push(X * U, -a * 7 * U); } } for (let i = 0; i < n; i++) idx.push(i * 2, i * 2 + 2, i * 2 + 1, i * 2 + 1, i * 2 + 2, i * 2 + 3); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); ed.geometry = g; ed.rotation.set(0, 0, 0); ed.position.set((x - CX) * U, yl(575.8), -5 * U); ed.material = fr.material; for (const q of [-1, 1]) { const e = add(new T.Mesh(new T.CircleGeometry(7.4 * U, 10, 0, Math.PI / 2), fr.material), G); e.rotation.set(Math.PI / 2, Math.PI / 2, 0, 'YXZ'); e.rotation.set(0, 0, 0); e.geometry.rotateZ(-Math.PI / 2); e.geometry.rotateY(-Math.PI / 2); e.geometry.rotateX(0); e.position.set((x - CX + q * (w / 2 - .05)) * U, yl(575.8), -5 * U); } }

  /* ================= panel tools ================= */
  const panel = (parent, w, h, o = {}) => {
    const p = b.panel(parent, 'left', w, h, 1, 0, 0, .15), f = { p };
    f.many = (id, xy, l, q) => p.many(id, xy, l, { press: 1, zoom: 6, n: [0, -.25, .97], az: 0, ...o, ...q }); f.put = (m, x, y, z = 0) => p.put(m, x, y, z);
    /* see-through print */
    f.ink = (x0, y0, x1, y1, draw, res = 9, z = .06) => { const m = p.print(x0, y0, x1, y1, 'rgba(0,0,0,0)', draw, res); m.material.transparent = true; m.material.depthWrite = false; m.position.z = z * U; return m; };
    /* a black window with something bright in it */
    f.win = (id, x, y, w, h, draw, o2 = {}) => { f.many(id, [[x, y]], [S(b.rbox(w, h, o2.d || .8, o2.r ?? 1.2, pl('#060606'), .15))], { press: 0, zoom: 5.5, ...o2.o }); if (draw) { const m = p.print(x - w / 2 + .4, y - h / 2 + .4, x + w / 2 - .4, y + h / 2 - .4, '#070707', draw, o2.res || 12); m.material = new T.MeshBasicMaterial({ map: m.material.map, toneMapped: false }); m.position.z = ((o2.d || .8) + .2) * U; m.userData.part = id; m.userData.ink = 1; } };
    return f;
  };
  const N = RK ? panel(G, PW, RACK.h, { n: [0, 0, 1] }) : panel(G, PW, PL);

  /* ---- buttons: a black collar, a cap, and a lit face with its word ---- */
  const LOOK = { w: ['#eceeff', '#c3c8f0', '#0c0c10'], o: ['#ffd23c', '#ffa53a', '#d4180c'], k: ['#17171a', '#17171a', '#f1f2ff', LAV], kg: ['#0e2413', '#0c1a0f', '#5dff6e', '#5dff6e'], ky: ['#4a4210', '#2c270a', '#ffe94a', '#ffe94a'], kr: ['#6a1414', '#3c0b0b', '#ff4a42', '#ff4a42'], g: ['#8dff86', '#4eea57', '#0d4a14'] };
  const cache = {}, tri = (g, x, y, r, a) => { g.save(); g.translate(x, y); g.rotate(a); g.beginPath(); g.moveTo(r, 0); g.lineTo(-r * .75, r * .95); g.lineTo(-r * .75, -r * .95); g.fill(); g.restore(); };
  const paint = (g, W, H, label, look, z, icon) => { const [a, e, c, fr] = LOOK[look], q = g.createRadialGradient(W / 2, H / 2, 2, W / 2, H / 2, W * .62); q.addColorStop(0, a); q.addColorStop(1, e); g.fillStyle = q; g.fillRect(0, 0, W, H); if (fr) { g.strokeStyle = fr; g.lineWidth = 7; g.strokeRect(6, 6, W - 12, H - 12); } g.fillStyle = g.strokeStyle = c; if (icon) return icon(g, W, H); g.textAlign = 'center'; g.textBaseline = 'middle'; const L = String(label || '').split('\n'); g.font = `600 ${z * 14}px ${FONT}`; L.forEach((s, i) => g.fillText(s, W / 2, H / 2 + 3 + (i - (L.length - 1) / 2) * z * 13.2, W - 22)); };
  const face = (label, look, w, h, z, icon, circle) => cache[[label, look, w, h]] ??= { geo: (circle ? new T.CircleGeometry(w / 2 * U, 40) : new T.PlaneGeometry(w * U, h * U)).translate(0, 0, 3.45 * U), mat: new T.MeshBasicMaterial({ toneMapped: false, map: b.tex(w * 14, h * 14, (g, W, H) => paint(g, W, H, label, look, z, icon)) }), ink: 1 };
  const body = (w, h, look) => [{ ...S(b.rbox(w, h, 1.3, 2.4, black, .3)), flat: 1 }, S(b.rbox(w - 2.6, h - 2.2, 3.3, 1.6, pl(look[0] == 'k' ? '#17171a' : '#b4b7d8'), .4))];
  const key = (label, look = 'w', o = {}) => { const w = o.w || 17.3, h = o.h || 11.8, z = o.z || (label?.length > 7 && !label.includes('\n') ? 2.9 : 3.4); return [...body(w, h, look), face(label, look, w - 3.4, h - 3, z, o.icon)]; };
  const sq = (label, look = 'w', o = {}) => key(label, look, { w: 11.8, h: 11.8, ...o });
  const view = look => [{ ...S(b.cyl(7.85, 1.3, black)), flat: 1 }, S(b.cyl(6.7, 3.3, pl(look == 'g' ? '#4fdc58' : '#b4b7d8'))), face('VIEW', look, 12.6, 12.6, 2.9, 0, 1)];
  const arrow = a => (g, W, H) => tri(g, W / 2, H / 2, 30, a), four = d => (g, W, H) => { tri(g, W / 2 + d * 26, H / 2, 32, d > 0 ? 0 : Math.PI); g.font = `600 50px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('4', W / 2 - d * 34, H / 2 + 3); };
  const knob = (r = 8, h = 19, mark) => { const k = r / 8; return [S(b.cyl(8.2 * k, .8, black)), S(b.cyl(7.7 * k, h - 1, pl('#2d2d2e'), 6.5 * k)), S(b.cyl(6.5 * k, 1, pl('#3b3b3c'), 5.9 * k), h - 1), ...(mark ? [{ ...S(b.box(.8, 4.6, .15, new T.MeshBasicMaterial({ color: lin('#f4f4f2'), toneMapped: false })), h + .02, 0, 3.4 * k), ink: 1 }, { ink: 1, ...(() => { const m = b.box(.8, .3, h * .75, new T.MeshBasicMaterial({ color: lin('#f4f4f2'), toneMapped: false })); m.geometry.rotateX(Math.atan(1.2 * k / h)); m.geometry.translate(0, 7.2 * k * U, h * .42 * U); return { geo: m.geometry, mat: m.material }; })() }] : [])]; }, KN = { turn: 1, press: 0 };
  /* blue-black display with four fields */
  const LC = '#c9c6ff', lcd4 = (id, x, y, fields, o = {}) => { const h = o.h || 35.1, dh = o.dh || 18.6, y0 = o.bars ? y + 6.7 : y; N.win(id, x, y, 97.9, h, (g, L) => {
    if (o.bars) [...o.bars].forEach((c, i) => { const X = x + (i - 1.5) * 22.9, Y = y - 12; g.save(); g.shadowColor = BAR[c]; g.shadowBlur = 26; L.area(X - 9.6, Y - 1, X + 9.6, Y + 1, BAR[c], .9); g.restore(); L.area(X - 4, Y - .6, X + 4, Y + .6, 'rgba(255,255,255,.65)', .6); });
    const q = g.createRadialGradient(L.X(x), L.Y(y0), 5, L.X(x), L.Y(y0), 45 * L.s); q.addColorStop(0, '#2a2358'); q.addColorStop(1, '#1b1740'); L.area(x - 46.9, y0 - dh / 2, x + 46.9, y0 + dh / 2, '#3a3468', .8); L.area(x - 45.6, y0 - dh / 2 + 1.1, x + 45.6, y0 + dh / 2 - 1.1, q, .4);
    for (const i of [-1, 0, 1]) L.wire([[x + i * 22.9, y0 - dh / 2 + 1.6], [x + i * 22.9, y0 + dh / 2 - 1.6]], .3, LC); fields(L, x, y0, g); }, { res: 14, o }); };
  const inv = (L, a, x, y, w, z = 2.2) => { L.area(x - w / 2, y - 1.4, x + w / 2, y + 1.4, LC, .1); L.t(a, x, y + .15, z, '#241e50'); };

  /* a display key whose word lights up green on its own screen */
  const dkey = (H, id, x, y) => { const word = id.toUpperCase(); H.many('k-' + id, [[x, y]], body(17.2, 11.8, 'k')); const m = k.screen(13.8 * U, 8.8 * U, 193, (g, W, Hh, s) => paint(g, W, Hh, word, WING.keyOf(s.s || 'home') == id ? 'kg' : 'k', word.length > 6 ? 3 : 3.2)); m.userData.part = 'k-' + id; H.put(m, x, y, 3.5); };
  const touch = (H, x, y) => { let last = 'home'; const s = k.screen(217 * U, 135.6 * U, 1280, (g, W, Hh, st) => { g.setTransform(1, 0, 0, 1, 0, 0); if (WING.S[st.s]) last = st.s; wingDraw(g, W, Hh, { s: last, v: st.v || {} }); g.setTransform(1, 0, 0, 1, 0, 0); }); s.userData.part = 'screen'; H.put(s, x, y, .7); };
  const STEPS = ['CLIP', -1, -2, -3, -4, -6, -8, -10, -12, -15, -18, -24, -30, -36, -42, -48, -54, -60];
  if (RK) return rack();

  /* ================= monitor and USB section ================= */
  const q1 = Q(0, 0, 1.75), MO = CO ? { v: [372.6, 135], u: [413.4, 135, 37.8, 16.9], k: [374.2, 399.9, 425.9], ky: 166.9, b: [367.4, 389, 410.6, 432.3], by: 193.6 } : { v: [32.2, 125.2], u: [95.6, 135.6, 37.2, 14.8], k: [60.4, 95.5, 130.8], ky: 168.2, b: [48.7, 72, 119.1, 142.4], by: 194.6 }, ux = MO.u[0] - 95.6, uy0 = MO.u[1] - 135.6;
  if (CO) compactPrint(); else N.ink(21, 0, 163, 210, (g, L) => {
    L.area(22, 113.8, 159.2, 209.3, DARK, 3); const t = (a, u, v, z, c = '#fff') => L.t(a, q1.x(u), q1.y(v), z, c);
    t('USB AUDIO/DATA', 384, 487, 3); t('MONITORING/TALKBACK', 384, 622, 3); L.wire([[q1.x(195), q1.y(591)], [q1.x(573), q1.y(591)]], .7, '#fff'); t('TALK LEVEL', 242, 725, 2.5); t('PHONES LEVEL', 384, 725, 2.5); t('MONITOR LEVEL', 526, 725, 2.5); t('TALK A', 195, 824, 2.5); t('TALK B', 290, 824, 2.5); t('ATTENUATE', 479, 824, 2.5); t('MONO', 573, 824, 2.5);
    L.t('WING', q1.x(365), q1.y(278), 24, '#4a4b52'); t('PERSONAL MIXING CONSOLE', 365, 347, 6.1, INK); t('PHONES', 231, 48, 2.9, INK); phones(L, q1.x(189), q1.y(50)); L.wire([[q1.x(147), q1.y(22)], [q1.x(147), q1.y(47)], [q1.x(173), q1.y(47)]], .5, INK);
  }, 8);
  function phones(L, x, y) { const g = L.g; g.strokeStyle = INK; g.lineWidth = .5 * L.s; g.beginPath(); g.arc(L.X(x), L.Y(y), 4 * L.s, Math.PI, 0); g.stroke(); for (const q of [-4, 4]) { L.path(x + q - 1.2, y, x + q + 1.2, y + 3.4, .8); g.stroke(); } }
  N.many('monview', [MO.v], view('g')); N.win('usb', ...MO.u, (g, L) => { g.translate(ux * L.s, uy0 * L.s); L.t('5V      1000mA', 87.4, 130.4, 2, '#fff'); L.wire([[84.4, 129.9], [87.2, 129.9]], .25, '#fff'); for (const i of [0, 1, 2]) L.wire([[84.4 + i * 1.05, 131], [85.1 + i * 1.05, 131]], .25, '#fff'); L.t('ACCESS', 105.3, 130.4, 2.4, '#fff'); L.usb(99.3, 137.5, 2.7, '#fff', -Math.PI / 2); g.shadowColor = AMBER; g.shadowBlur = 20; L.area(102.8, 136.6, 107.8, 138.7, AMBER, .5); g.shadowBlur = 0; });
  N.many('usb', [[87.3 + ux, 137.6 + uy0]], b.usbA().map(l => (l.geo.translate(0, 0, .8 * U), l)), SK);
  ['talklevel', 'phoneslevel', 'monlevel'].forEach((id, i) => N.many(id, [[MO.k[i], MO.ky]], knob(8, 19, 1), KN));
  const boxed = s => (g, W, H) => { g.lineWidth = 6; g.strokeRect(W * .2, H * .2, W * .6, H * .6); g.font = `600 58px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, W / 2, H / 2 + 4); };
  N.many('talk', [[MO.b[0], MO.by]], sq('A', CO ? 'o' : 'w', { icon: boxed('A') })); N.many('talk', [[MO.b[1], MO.by]], sq('B', 'w', { icon: boxed('B') })); N.many('dim', [[MO.b[2], MO.by]], sq('DIM', CO ? 'o' : 'w', { z: 3.4 })); N.many('mono', [[MO.b[3], MO.by]], sq('O', 'w', { icon: (g, W, H) => { g.lineWidth = 6; g.beginPath(); g.arc(W / 2, H / 2, 32, 0, 7); g.stroke(); } }));

  /* ================= fader sections ================= */
  const fy = v => v / 2.3026 + .2, q4 = Q(30, 490, 2.6);
  /* one print for a bank of four strips; x is counted from the first strip */
  const SC = [['10', 1087], ['5', 1161], ['0', 1237], ['-5', 1311], ['-10', 1386], ['-20', 1461], ['-30', 1536], ['-40', 1573], ['-50', 1610], ['-60', 1648], ['-∞', 1685]].map(([a, v]) => [a, q4.y(v)]);
  const scale = b.tex(98 * 10, 116 * 10, g => { const s = 10, X = x => (x + 12) * s, Y = y => (y - 386) * s; g.strokeStyle = INK; g.fillStyle = INK; g.lineWidth = 3; g.font = `600 25px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle';
    for (let i = 0; i < 4; i++) { const x = i * 23.45, line = (y, a) => { g.beginPath(); for (const q of [-1, 1]) { g.moveTo(X(x + q * 2.4), Y(y)); g.lineTo(X(x + q * a), Y(y)); } g.stroke(); }; SC.forEach(([a, y], j) => { line(y, 7.2); if (i < 3) g.fillText(a, X(x + 11.7), Y(y) + 2); const nx = SC[j + 1]?.[1]; if (nx && (j < 1 || j > 2)) { const n = nx - y > 10 ? 5 : 3; for (let m = 1; m < n; m++) line(y + (nx - y) * m / n, 5.4); } }); for (const [a, e] of [[1173, 1227], [1248, 1302]]) { const y0 = Y(q4.y(a)), y1 = Y(q4.y(e)), r = 14; g.beginPath(); g.moveTo(X(x - 7.2) + r, y0); g.arcTo(X(x + 7.2), y0, X(x + 7.2), y1, r); g.arcTo(X(x + 7.2), y1, X(x - 7.2), y1, r); g.arcTo(X(x - 7.2), y1, X(x - 7.2), y0, r); g.arcTo(X(x - 7.2), y0, X(x + 7.2), y0, r); g.closePath(); g.stroke(); } } });
  const sm = b.printed(scale); sm.transparent = true; sm.depthWrite = false;
  const fcap = (() => { const m = k.plate(round([[-11.7, .4], [-11.7, 10.4, 1], [-10.8, 10.8, .8], [-6, 8.3], [-3, 7.2], [0, 6.8], [3, 7.2], [6, 8.3], [10.8, 10.8, .8], [11.7, 10.4, 1], [11.7, .4]], 3).map(p => p.map(v => v * U)), 13 * U, pl(CO ? '#8a8b8d' : '#232324'), .004); m.geometry.rotateY(Math.PI / 2); m.geometry.rotateX(Math.PI / 2); m.geometry.computeBoundingBox(); const q = m.geometry.boundingBox; m.geometry.translate(-(q.min.x + q.max.x) / 2, -(q.min.y + q.max.y) / 2, -q.min.z); return [{ geo: m.geometry, mat: m.material }, { ...S(b.box(13, .8, .25, new T.MeshBasicMaterial({ color: lin(CO ? '#1a1a1b' : '#f6f6f6'), toneMapped: false })), 6.5), ink: 1 }]; })();
  for (const B of CO ? BANKS_C : BANKS) {
    const m = new T.Mesh(new T.PlaneGeometry(98 * U, 116 * U), sm); N.put(m, B.x[0] - 12 + 49, 386 + 58, .06);
    N.many(null, B.x.map(x => [x, (fy(895) + fy(1150)) / 2]), [{ ...S(b.rbox(3.2, 111, .15, 1.5, pl('#050505'), .02)), flat: 1 }]);
    lcd4('lcd', B.c, 242.1, (L, x, y) => B.n.forEach(([n, tag, name], i) => { const a = x + (i - 2) * 22.9, bus = B.kind == 'bus', w = tag.length * 1.55 + 1; L.wire([[a + .4, y - 5.5], [a + 22.5, y - 5.5]], .3, LC); L.t(n, bus ? a + 21.6 : a + .9, y - 7.2, 2.4, LC, bus ? 'right' : 'left'); inv(L, tag, bus ? a + .5 + w / 2 : a + 22.4 - w / 2, y - 7.1, w); L.t(name, a + 11.4, y + 5.6, name.length > 9 ? 2.5 : 2.8, LC); }), { bars: B.col });
    const split = (id, y, word, on, look) => { const off = B.x.filter((_, i) => !on.includes(i)), lit = B.x.filter((_, i) => on.includes(i)); if (off.length) N.many(id, off.map(x => [x, y]), key(word, 'k')); if (lit.length) N.many(id, lit.map(x => [x, y]), key(word, look)); };
    split('select', 283.6, 'SELECT', B.sel, 'kg'); split('solo', 302.5, 'SOLO', B.solo, 'ky'); split('mute', 357.8, 'MUTE', B.mute, 'kr');
    N.win('meter', B.c, 330.2, 89.3, 32.6, (g, L) => { const y0 = 330.2 - 13.3, dy = 3.81, led = (x, y, w, h, c) => { g.fillStyle = c || '#1e1e1e'; g.shadowColor = c || '#000'; g.shadowBlur = c ? 10 : 0; g.fillRect(L.X(x - w / 2), L.Y(y - h / 2), w * L.s, h * L.s); g.shadowBlur = 0; };
      B.x.forEach((x, i) => { led(x, y0, 7.6, 1.9, B.dyn.includes(i) && '#ff9320'); led(x, y0 + 7 * dy, 7.6, 1.9, (!B.gate || B.gate.includes(i)) && '#1f9a45'); for (let r = 1; r < 7; r++) for (const s of [-2.5, 2.5]) { const n = 7 - r, on = n <= B.lv[i]; led(x + s, y0 + r * dy, 2.4, 2.2, on && (n > B.lv[i] - B.hot[i] ? '#ff9320' : '#35e872')); }
        if (i < 3) { const a = x + 11.7; ['DYN', 'CLIP', '-6', '-12', '-18', '-30', '-60', 'GATE'].forEach((s, r) => { const y = y0 + r * dy; for (const q of [-1, 1]) L.wire([[a + q * 4.7, y], [a + q * 6, y]], .35, '#ddd'); if (r == 0) { L.path(a - 3.9, y - 1.6, a + 3.9, y + 1.6, 1); g.strokeStyle = '#ddd'; g.lineWidth = .3 * L.s; g.stroke(); } if (r == 7) L.area(a - 3.9, y - 1.6, a + 3.9, y + 1.6, '#d8d8d4', 1); L.t(s, a, y + .1, 2.3, r == 7 ? '#151515' : '#e8e8e6'); }); } }); });
    N.many('fader', B.x.map((x, i) => [x, fy(B.f[i])]), fcap, { press: 0, zoom: 7 });
  }
  const LY = [293.1, 312.2, 331.2, 350.3, 369.4, 388.4, 407.5, 426.2, 445.3];
  if (CO) compactMain(); else {
  for (const [x, a] of [[340], [581], [822], [1127]]) N.put(b.box(.7, 292.5, .06, pl('#2a2c2e')), x / 2.3026 + .3, 366.5);
  for (const [id, x, names, lit] of LAYERS) { names.forEach((n, i) => N.many(n.startsWith('SOF') ? 'sof' : id, [[x, LY[i]]], key(n, n.startsWith('SOF') ? 'k' : i == lit ? 'o' : 'w', { z: n.includes('\n') ? 3 : 3.3 }))); N.many('shift', [[x, LY[7]]], key('<4', 'w', { icon: four(-1) })); N.many('shift', [[x, LY[8]]], key('4>', 'w', { icon: four(1) })); N.many('fview', [[x, 242.2]], view('w')); }
  N.ink(355, 278, 393, 284, (g, L) => L.t('SENDS ON FADERS', 374, 282.7, 2.6, INK), 12);

  /* ================= channel strip ================= */
  const q2 = Q(1095, 85, 3.2), X2 = q2.x, Y2 = q2.y;
  N.ink(480, 43, 722.4, 210, (g, L) => {
    L.area(480.6, 43.6, 721.6, 209.4, DARK, 3); const t = (a, u, v, z = 2.5) => L.t(a, X2(u), Y2(v), z, '#fff'), w = (u, v, m = v) => L.wire([[X2(u[0]), Y2(v)], [X2(u[1]), Y2(m)]], .7, '#fff');
    t('CHANNEL PROCESSING', 1006, 447, 3.4); t('CHANNEL EQUALIZER', 1006, 867, 3.4); t('(HOLD FOR ON/OFF)', 329, 814); t('SHIFT', 328, 888); t('5-8', 328, 1054, 2.7); t('BLEND/MIX', 1684, 1054); t('(HOLD FOR ON/OFF)', 329, 1235); t('GAIN', 833, 1235); t('WIDTH', 1006, 1235); t('FREQ', 1179, 1235); t('EQ-BAND/KEY', 1684, 1235);
    [[410, 518], [681, 789], [953, 1060], [1224, 1331], [1495, 1602]].forEach((u, i) => { w(u, 744); if (i < 4) w(u, 969); }); [[599, 636], [870, 907], [1142, 1178], [1412, 1449]].forEach(([a, e], i) => { L.area(X2(a - 17), Y2(1038), X2(a + 17), Y2(1072), '#e8e8e6', .1); L.t(i + 1, X2(a), Y2(1055), 3, '#2a2b30'); L.t(i + 5, X2(e), Y2(1055), 3, '#fff'); });
  }, 9);
  N.many('csview', [[495.9, 104.7]], view('g'));
  /* black window: only the parts that light up in the photo are lit */
  { const lx = 601.2, ly = 68.5; N.win(null, lx, ly, 235, 43, (g, L) => {
    const t = (a, u, v, z = 2.7, al = 'left') => L.t(a, X2(u), Y2(v), z, '#f0f0ee', al), led = (u, v, c) => { g.fillStyle = c || '#1f1f1f'; g.shadowColor = c || '#000'; g.shadowBlur = c ? 14 : 0; g.fillRect(L.X(X2(u) - 1.15), L.Y(Y2(v) - 1.05), 2.3 * L.s, 2.1 * L.s); g.shadowBlur = 0; }, G1 = '#35f07a', G2 = '#1f8a45', O = '#ff9428', Y = '#ffcf1e', R = i => 165 + i * 27.9;
    t('CHANNEL STRIP DETAILS', 108, 117, 3.3); t('LEVEL', 693, 117, 3.3, 'center'); t('GR', 1281, 117, 3.3, 'center'); t('BUS SEND', 1463, 117, 3.3, 'center'); t('GROUPS', 1645, 117, 3.3, 'center');
    [['MAIN SOURCE', 0, G1], ['ALT SOURCE', 1, G2], ['48 V', 3], ['INVERT', 4], ['STEREO', 6, O], ['MONO', 7]].forEach(([a, i, c]) => { led(118, R(i), c); t(a, 141, R(i)); }); [['24 dB LOW-CUT', 0, G1], ['12 dB HIGH-CUT', 1, Y], ['ALLPASS', 2], ['TILT EQUALIZER', 3, Y], ['SOUND MAXER', 4], ['INPUT DELAY', 7]].forEach(([a, i, c]) => { led(364, R(i), c); t(a, 387, R(i)); });
    ['CLIP', -3, -6, -12, -18, -24, -36, -48].forEach((a, i) => { t(a, 716, R(i)); led(655, R(i), i > 5 ? G1 : i == 5 ? G2 : 0); led(693, R(i), i > 4 ? G1 : i == 4 ? G2 : 0); }); [-2, -4, -6, -8, -12, -15, -18, -21].forEach((a, i) => { t(a, 1275, R(i), 2.7, 'right'); led(1299, R(i)); });
    for (let i = 0; i < 8; i++) { t(i * 2 + 1, 1421, R(i), 2.7, 'right'); t(i * 2 + 2, 1505, R(i)); led(1444, R(i), [1, 6, 7].includes(i) && O); led(1481, R(i), i > 0 && O); }
    [1589, 1626, 1663, 1701].forEach((u, i) => { led(u, R(0), [G1, G2][i]); if (i % 2) led(u, R(1)); led(u, R(3), Y); led(u, R(4), Y); led(u, R(6)); led(u, R(7)); }); t('X', 1589, R(1), 2.7, 'center'); t('Y', 1663, R(1), 2.7, 'center'); t('MAIN', 1723, R(0)); t('AUTO', 1723, R(1)); t('DCA', 1723, R(3.5)); t('MUTE', 1723, R(6.5));
  }, { res: 10 });
    const zone = (id, u0, u1) => { const m = new T.Mesh(new T.PlaneGeometry((X2(u1) - X2(u0)) * U, 41 * U), new T.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })); N.many(id, [[(X2(u0) + X2(u1)) / 2, ly]], [{ geo: m.geometry, mat: m.material, flat: 1 }, { ...S(b.frame(X2(u1) - X2(u0), 41, .15, .3, .8, pl('#1b1b1b'))), flat: 1 }], { press: 0, zoom: 5, z: 1.2 }); };
    zone('csdetail', 70, 600); zone('cslevel', 625, 800); zone('csgr', 1235, 1330); zone('cssend', 1390, 1540); zone('csgroup', 1565, 1782);
    N.many('csdisp', [[X2(1003), Y2(236)]], [S(b.rbox(48, 34.6, .5, .8, pl('#1c1c1c'), .1))], { press: 0, zoom: 5, z: 1 });
    const d = N.p.print(X2(836), Y2(115), X2(1171), Y2(356), '#000', (g, L) => { const t = (a, u, v, z, c, al = 'left') => L.t(a, X2(u), Y2(v), z, c, al), ar = (a, e, f, h, c) => { g.fillStyle = c; g.fillRect(L.X(X2(a)), L.Y(Y2(e)), (X2(f) - X2(a)) * L.s, (Y2(h) - Y2(e)) * L.s); }; ar(836, 115, 1171, 151, '#18e452'); t('1', 862, 133, 3.4, '#0b2a12'); t('KICK', 947, 133, 3.6, '#0b2a12'); ar(871, 160, 1139, 271, '#0d0d10'); g.strokeStyle = '#4a4a50'; g.lineWidth = .15 * L.s; g.beginPath(); for (let i = 0; i < 12; i++) { const u = 871 + 268 * Math.log10(1 + i * .82) ; if (u < 1139) { g.moveTo(L.X(X2(u)), L.Y(Y2(160))); g.lineTo(L.X(X2(u)), L.Y(Y2(271))); } } for (let i = 1; i < 5; i++) { g.moveTo(L.X(X2(871)), L.Y(Y2(160 + i * 22))); g.lineTo(L.X(X2(1139)), L.Y(Y2(160 + i * 22))); } g.stroke(); g.fillStyle = '#4a86b8'; g.beginPath(); [[871, 215], [943, 215], [930, 235], [922, 255], [918, 271], [871, 271]].forEach(([u, v], i) => g[i ? 'lineTo' : 'moveTo'](L.X(X2(u)), L.Y(Y2(v)))); g.fill(); L.wire([[918, 271], [930, 235], [943, 219], [1000, 218], [1080, 209], [1139, 216]].map(([u, v]) => [X2(u), Y2(v)]), .35, '#c9cbe8'); ar(836, 282, 882, 326, '#5aa9ff'); L.wire([[846, 315], [856, 294], [874, 294]].map(([u, v]) => [X2(u), Y2(v)]), .5, '#0a1a30'); t('LC FREQ', 888, 297, 2.9, '#fff'); t('63.7 Hz', 1162, 297, 2.9, '#5aa9ff', 'right'); L.wire([[X2(888), Y2(317)], [X2(1162), Y2(317)]], .3, '#888'); ar(991, 308, 1000, 324, '#5ab4ff'); ar(836, 330, 1171, 356, '#ffcf30'); t('FILTER', 1003, 343, 2.9, '#5a4200', 'center'); [1131, 1145, 1159].forEach((u, i) => L.dot(X2(u), Y2(343), .5, i ? '#b08a18' : '#3a2a00')); }, 14); d.material = new T.MeshBasicMaterial({ map: d.material.map, toneMapped: false }); d.position.z = 1.65 * U; d.userData.part = 'csdisp'; d.userData.ink = 1; }
  const PX = [520.2, 557.1, 593.7, 630.6, 667.5, 704.1]; N.many('procknob', PX.map(x => [x, 111]), knob(), KN); ['INPUT', 'FILTER', 'GATE', 'COMP', 'INSERT', 'MAIN'].forEach((a, i) => N.many('proc', [[PX[i], 137.7]], key(a, i == 2 ? 'o' : 'w')));
  N.many('eqshift', [[520.2, 168.2]], sq('')); N.many('eqknob', PX.slice(1, 5).map(x => [x, 168.2]), knob(), KN); N.many('eqblend', [[704.1, 168.2]], knob(), KN); N.many('eqbtn', [[520.2, 194.8]], key('EQ', 'o')); N.many('eqlisten', [[704.1, 194.6]], key('LISTEN', 'k'));
  const ar2 = v => (g, W, H) => { g.save(); g.translate(W / 2, H / 2); if (v == 1) g.rotate(Math.PI / 2); g.lineWidth = 7; if (v < 3) { g.beginPath(); g.moveTo(-22, 0); g.lineTo(22, 0); g.stroke(); tri(g, 30, 0, 14, 0); tri(g, -30, 0, 14, Math.PI); } else { g.beginPath(); g.moveTo(0, -36); g.lineTo(0, 36); g.stroke(); tri(g, 28, 0, 13, 0); tri(g, -28, 0, 13, Math.PI); } g.restore(); };
  N.many('eqsel', [[588.9, 194.6]], sq('|', 'o', { icon: ar2(1) })); N.many('eqsel', [[612.1, 194.6]], sq('-', 'w', { icon: ar2(2) })); N.many('eqsel', [[635.7, 194.6]], sq('+', 'w', { icon: ar2(3) }));
  for (const [x, on] of [[557, 1], [667.4, 0]]) N.win('eqtype', x, 194.9, 27.3, 8.1, (g, L) => { const w = (pts, c) => L.wire(pts.map(([a, e]) => [x + a, 194.9 + e]), .6, c), off = '#262626', c = on ? '#ff9428' : off; w([[-11, -1.8], [-9.2, -1.8], [-7.6, 0], [-5.4, 0]], c); w([[-11, 1.8], [-9.2, 1.8], [-7.6, 0]], c); w([[-2.6, 1.8], [-1.2, .6], [0, -1.8], [1.2, .6], [2.6, 1.8]], off); w([[6, 1.8], [7.4, -.8], [8.6, -1.6], [11, -1.6]], off); });

  /* ================= 4-channel section ================= */
  const q5 = Q(1700, 150, 3.4), X5 = q5.x, Y5 = q5.y;
  N.ink(734, 0, 850, 212, (g, L) => { L.area(X5(85), Y5(69), X5(849), Y5(385), DARK, 2.2); L.area(X5(85), Y5(665), X5(849), Y5(1135), DARK, 2.2); for (const u of [283, 467, 650]) L.wire([[X5(u), Y5(726)], [X5(u), Y5(1075)]], .7, '#e6e6e4'); const x0 = 1694 / 2.3026 + .3, y0 = fy(217), y1 = fy(415); g.strokeStyle = INK; g.lineWidth = .5 * L.s; g.beginPath(); g.moveTo(L.X(X5(70)), L.Y(y0)); g.arcTo(L.X(x0), L.Y(y0), L.X(x0), L.Y(y0 + 9), 2.6 * L.s); g.lineTo(L.X(x0), L.Y(y1 - 3)); g.arcTo(L.X(x0), L.Y(y1), L.X(X5(0)), L.Y(y1), 2.6 * L.s); g.lineTo(L.X(X5(70)), L.Y(y1)); g.stroke();
    L.t('BEHRINGER', 797.8, 63, 5, INK); L.t('PHONES', 810, 11.6, 2.9, INK); phones(L, 821.2, 12.6); L.wire([[826, 11.5], [831.6, 11.5], [831.6, 5.4]], .5, INK); }, 8);
  [['GAIN\n48V', 'GATE', 'COMP', 'FILTER'], ['F1', 'F2', 'F3', 'PAN\nMAIN']].forEach((r, j) => r.forEach((a, i) => N.many('fourlayer', [[BANKS[5].x[i], [84.2, 103.3][j]]], key(a, a == 'F1' ? 'o' : 'w', { z: 3.1, h: 12.1 }))));
  lcd4('fourlcd', 798.1, 132.1, (L, x, y) => { for (let i = 0; i < 4; i++) { const a = x + (i - 1.5) * 22.9; L.t('0', a, y - 3.2, 5.6, LC); L.t('PAN', a, y + 2, 2.7, LC); } L.wire([[x - 45, y + 4.2], [x + 45, y + 4.2]], .3, LC); }, { h: 22.4 });
  N.many('fourknob', BANKS[5].x.map(x => [x, 168.2]), knob(6.9, 19), KN); N.many('fourbtn', BANKS[5].x.map(x => [x, 194.6]), sq(''));

  /* ================= custom controls ================= */
  const q3 = Q(1360, 470, 2.6), X3 = q3.x, Y3 = q3.y, CC = [633.8, 657.2, 680.8, 704.1];
  N.ink(593.6, 219, 722.4, 450.6, (g, L) => { L.area(X3(20), Y3(100), X3(785), Y3(1480), DARK, 3); const t = (a, u, v, z = 2.5) => L.t(a, X3(u), Y3(v), z, '#fff'); t('CUSTOM CONTROLS', 468, 406, 3); t('PRESETS', 88, 591); t('REMOTE', 88, 1262); t('CONTROL', 88, 1281); L.wire([[X3(188), Y3(842)], [X3(750), Y3(842)]], .7, '#fff'); }, 8);
  N.many('ccview', [[605.6, 242.2]], view('w')); N.many('ccview', [[605.6, 382.9]], view('g'));
  lcd4('cclcd', 668.9, 242.1, (L, x, y) => { for (let i = 0; i < 4; i++) { const a = x + (i - 1.5) * 22.9; L.t('-10.0', a, y - 2.9, 4.4, LC); L.t('THR', a, y + 2.4, 2.5, LC); L.t('OFF', a, y + 6.2, 2.5, LC); } L.wire([[x - 45, y + 4.3], [x + 45, y + 4.3]], .3, LC); }, { bars: 'RBYY' });
  N.win('ccnum', 605.5, 273.2, 17.8, 13.6, (g, L) => { b.seg7(g, '8', L.X(599.3), L.Y(269.2), 4 * L.s, 8 * L.s, '#1c1c1c'); b.seg7(g, '8', L.X(606.7), L.Y(269.2), 4 * L.s, 8 * L.s, '#1c1c1c'); b.seg7(g, '7', L.X(606.7), L.Y(269.2), 4 * L.s, 8 * L.s, '#fff'); });
  N.many('ccknob', CC.map(x => [x, 285.6]), knob(6.9, 19), KN); N.many('ccud', [[605.5, 312.2]], key('UP')); N.many('ccud', [[605.5, 331.2]], key('DOWN')); N.many('ccbtn', [312.2, 331.2].flatMap(y => CC.map(x => [x, y])), sq(''));
  N.many('ccrow', [[605.5, 357.9]], key('USER', 'o')); ['2-TRACK\nTRANSP', 'MULTI\nTRANSP', 'MUTE\nGROUPS', 'SHOW\nCNTRL'].forEach((a, i) => N.many('ccrow', [[CC[i], 357.9]], key(a, 'w', { z: 3 })));
  lcd4('cclowlcd', 669, 382.8, (L, x, y) => { L.wire([[x - 45, y - 4.3], [x + 45, y - 4.3]], .3, LC); inv(L, 'PN', x - 42.6, y - 6.3, 4); L.t('100|08|13|', x + 22.4, y - 6.3, 2.3, LC); L.t('17', x + 44, y - 6.3, 2.3, LC, 'right'); [['STOP', 'REWIND'], ['PLAY', 'FFWD'], ['CYCLE', 'TIME/BEATS'], ['RECORD', 'UNDO']].forEach(([a, e], i) => { const X = x + (i - 1.5) * 22.9; L.t(a, X, y - .8, 2.5, LC); i == 3 ? inv(L, e, X, y + 2.4, 7.4, 2.4) : L.t(e, X, y + 2.4, 2.5, LC); }); }, { h: 22.4 });
  N.many('daw', [[605.5, 427.4]], key('DAW', 'k')); N.many('cclowbtn', [417.8, 436.8].flatMap(y => CC.map(x => [x, y])), sq(''));
  [[619.4, 462.8, -Math.PI / 2, 'u'], [605.5, 476.7, Math.PI, 'l'], [633.5, 476.7, 0, 'r'], [619.4, 490.6, Math.PI / 2, 'd']].forEach(([x, y, a, n]) => N.many('arrows', [[x, y]], sq('ar' + n, 'w', { icon: arrow(a) })));
  { /* the wheel, with a round dip for a finger */ const w = pl('#1d1d1e'), prof = [[34, 0], [34, 2.4], [32.6, 4.4], [31.4, 5], [31.2, 19.4], [30.4, 21], [29, 21.7], [0, 21.7]], lathe = new T.LatheGeometry(prof.map(([r, z]) => new T.Vector2(Math.max(r, .001) * U, z * U)), 72); lathe.rotateX(Math.PI / 2); const bowl = new T.CircleGeometry(7.9 * U, 32); bowl.translate((677 - 686.4) * U, -(505 - 488.6) * U, 21.78 * U);
    N.many('wheel', [[686.4, 488.6]], [{ geo: lathe, mat: new T.MeshPhongMaterial({ color: lin('#1d1d1e').multiplyScalar(.33), specular: '#000', side: T.DoubleSide }) }, { geo: bowl, ink: 1, mat: new T.MeshBasicMaterial({ transparent: true, map: b.tex(128, 128, g => { const q = g.createRadialGradient(80, 84, 6, 64, 64, 64); q.addColorStop(0, '#77797b'); q.addColorStop(.25, '#2a2a2b'); q.addColorStop(.8, '#0a0a0a'); q.addColorStop(1, '#161616'); g.fillStyle = q; g.beginPath(); g.arc(64, 64, 63, 0, 7); g.fill(); }) }) }], { ...KN, zoom: 5 }); void w; }
  }

  /* ================= main display, opened to 64 degrees ================= */
  const HG = new T.Group(), HW = 309.6, HL = 204; { const [d, h] = [400.7, 247.7 + UP]; HG.position.set((319.8 + XD - CX) * U, h * U, zOf(d)); HG.rotation.x = 63.9 * Math.PI / 180 - Math.PI / 2; scene.add(HG); }
  const hb = add(b.rbox(HW, HL, 19, 3, pl('#262626'), 1.4), HG); hb.position.z = -19 * U;
  const H = panel(HG, HW, HL, { n: [0, -.15, .98] }), hx = x => x - 165, hy = y => y - 1.5;
  H.win('screen', hx(319.8), hy(93), 219.6, 138.4, null, { d: .5, o: { zoom: 7 } });
  touch(H, hx(319.8), hy(93));
  H.ink(60, 6, 250, 22, (g, L) => L.t('BEHRINGER', hx(323), 12.5, 6, '#8f9294'), 8);
  ['home', 'effects', 'meters', 'routing', 'setup', 'library', 'utility'].forEach((id, i) => dkey(H, id, hx(184.2), hy(30.3 + i * 20.92)));
  H.many('clrsolo', [[hx(455.5), hy(30.3)]], key('CLR\nSOLO', 'k', { z: 3 })); H.many('blank', [[hx(455.5), hy(155.8)]], key('', 'k')); H.many('fine', [[hx(455.5), hy(134.9)]], knob(), KN); H.many('knobs', [232.6, 267.4, 302.4, 337.2, 372.1, 407.1].map(x => [hx(x), hy(186.7)]), knob(), KN);
  H.win('mainmeter', hx(454.6), hy(79), 23, 76, (g, L) => { const y = v => hy(v / 1.75 / 2.3026 + .2), led = (x, v, c) => { g.fillStyle = c || '#1d1d1d'; g.shadowColor = c || '#000'; g.shadowBlur = c ? 10 : 0; g.fillRect(L.X(x - 2.1), L.Y(y(v) - 1), 4.2 * L.s, 2 * L.s); g.shadowBlur = 0; }, a = hx(453.9), e = hx(460.3); L.t('L', a, y(176), 2.6, '#c8c8c6'); L.t('R', e, y(176), 2.6, '#c8c8c6'); STEPS.forEach((s, i) => { const v = 194 + i * 15.55; L.t(s, hx(450.2), y(v), 2.5, '#c8c8c6', 'right'); led(a, v + 3, i > 10 ? '#30e070' : i > 8 && '#ff8a2a'); led(e, v + 3, i > 10 ? '#30e070' : i > 9 && '#ff8a2a'); }); }, { d: .2, r: .6 });
  { /* back of the display and its stand */ const bk = b.panel(HG, 'right', HW, HL, 1, 0, 0, -19), dk = pl('#3a3a3a'); bk.screws([[16, 12], [112, 7], [206, 7], [294, 12], [14, 110], [296, 110], [112, 196], [206, 196]], 2.8); bk.many(null, [[42, 34], [268, 34]], [S(b.cyl(8, 3, pl('#0c0c0c'), 7.4))]); bk.many(null, [[HW / 2, 74]], [{ ...S(b.rbox(160, 110, .3, 4, pl('#0d0d0d'), .05)), flat: 1 }]);
    const win = (w, h, m1, m2) => b.extrude(b.shape([[-w / 2, 0], [w / 2, 0], [w / 2 - 4, h], [-w / 2 + 4, h]], [b.slotR ? b.slotR() : (() => { const q = new T.Path(); q.moveTo((-w / 2 + m1) * U, m2 * U); q.lineTo((-w / 2 + m1 + 3) * U, (h - m2) * U); q.lineTo((w / 2 - m1 - 3) * U, (h - m2) * U); q.lineTo((w / 2 - m1) * U, m2 * U); q.closePath(); return q; })()]), 3, dk);
    const link = (d0, h0, d1, h1, w, m1, m2) => { const L = Math.hypot(d1 - d0, h1 - h0), m = add(win(w, L, m1, m2)); m.position.set((321 + XD - CX) * U, (h0 + UP) * U, zOf(d0)); m.rotation.x = Math.atan2(-(d1 - d0), h1 - h0); return m; };
    link(448.5, 203, 445, 291, 140, 20, 16); link(448.5, 203, 494, 178, 150, 11, 6); const ax = add(b.cyl(8, 148, dk)); ax.rotation.y = Math.PI / 2; ax.position.set((321 + XD - 74 - CX) * U, (203 + UP) * U, zOf(448)); const a2 = add(b.cyl(4, 132, dk)); a2.rotation.y = Math.PI / 2; a2.position.set((321 + XD - 66 - CX) * U, (292 + UP) * U, zOf(447)); }

  /* ================= underside: light bars and headphone sockets ================= */
  const UG = new T.Group(); { const [d, h] = side(PL / 2, -TH - .1); UG.position.set(0, h * U, zOf(d)); UG.rotation.x = A + Math.PI / 2; scene.add(UG); }
  const B = b.panel(UG, 'left', PW, PL, 1, 0, 0, .1), uy = y => PL - y, DN = { ...SK, n: [0, .1, .99] };   // seen from below, front edge on top
  const DR = { ...SK, n: [0, -.9, .45] };   // seen from behind and below, because the lower box is in the way from the front
  if (CO) return compactRear();
  const ybar = 41.8; for (const q of [60.4, 180.2, 300.1, 420]) { const x = 674.7 - q; B.many('patchlight', [[x, uy(ybar)]], [S(b.rbox(87, 4.6, .6, 1.4, pl('#c9c4b0'), .1))], { ...DR, zoom: 6 }); B.lit('patchlight', x, uy(ybar), '#ffd21c', 84, 2.6, .8); }
  for (const x of [36.9, 832.1]) { const y = uy(62.4); B.many('phones', [[x, y]], [{ ...S(b.rbox(33, 50, .7, 15, pl('#c6cac9'), .3)), flat: 1 }, { ...S(b.rbox(28, 45, .8, 13, pl('#8f9392'), .1)), flat: 1 }], { ...DN, zoom: 5 }); const j = new T.Group(); for (const l of b.trs({ r: 8.4, r2: 6.4 })) j.add(new T.Mesh(l.geo, l.mat)); j.rotation.x = -.62; j.position.set(0, 0, .2 * U); const w = new T.Group(); w.add(j); k.put(B.f, w, ...B.P(x, y), 0); k.part('phones', w, { ...DN, zoom: 5 }); }
  B.screws([...[-169.3, -24.6, 120.3, 240.2, 354.7, 440, 550, 649.8].map(q => [674.7 - q, uy(21.1)]), ...[538, 418, 299, 178.6, 59].flatMap(v => [[11.9, uy(v)], [857, uy(v)]])], 2.6, '#a9adac');

  /* ================= rear panel, seen from behind: x from its left edge, heights as in the drawing ================= */
  const RT = 146, r = b.panel(null, 'right', 480, 130, 1, 0, 81, 0), y = h => RT - h, WH = '#e6e6e4', rs = (id, xy, l, o) => r.many(id, xy.map(([x, h]) => [x, y(h)]), l, { ...SK, n: [0, 0, 1], ...o });
  r.f.position.x = 0; r.f.position.z = zOf(508.5); const ax = [92.6, 116.8, 141, 164.9, 189.1, 213.3, 237.3, 261.4], ix = [291.8, 316, 340.1, 364.2, 388.3, 412.4, 436.6, 460.6];
  r.print(1.5, 1, 478.5, 129, '#353434', (g, L) => {
    const t = (a, x, h, z = 2.4, c = WH, al) => L.t(a, x, y(h), z, c, al), w = (...p) => L.wire(p.map(([x, h]) => [x, y(h)]), .45, WH), band = (x0, h0, x1, h1) => L.area(x0, y(h1), x1, y(h0), WH, .1);
    t('LAMP', 38, 115.5, 2.6); g.strokeStyle = WH; g.lineWidth = .4 * L.s; g.beginPath(); g.arc(L.X(38), L.Y(y(122.6)), 2 * L.s, Math.PI * .75, Math.PI * 2.25); g.stroke(); L.wire([[37.2, y(120)], [38.8, y(120)]], .4, WH); L.wire([[37.4, y(119.3)], [38.6, y(119.3)]], .4, WH); t('12V      5W', 18.5, 105.4, 2.1); L.wire([[17.3, y(105.9)], [20.1, y(105.9)]], .2, WH); for (const i of [0, 1, 2]) L.wire([[17.3 + i, y(104.9)], [18 + i, y(104.9)]], .2, WH);
    w([3, 102.4], [79.5, 102.4]); w([27.2, 102.4], [27.2, 69.5]); t('GPIO', 6.6, 98.4, 1.9); t('1-2', 6.6, 95.8, 1.9); t('GPIO', 6.6, 81.8, 1.9); t('3-4', 6.6, 79.2, 1.9); t('MIDI', 52.6, 99.4, 2.6); t('OUT', 39.9, 93.4, 2.2); t('IN', 65.5, 93.4, 2.2);
    w([79.5, 137.5], [274, 137.5]); w([79.5, 129.4], [274, 129.4]); w([79.5, 137.5], [79.5, 69.5]); w([274, 137.5], [274, 69.5]); band(79.5, 113.5, 274, 121.2); band(79.5, 95, 274, 101.8);
    t('AUX', 80.6, 135.2, 2.3, WH, 'left'); t('IN', 80.6, 132, 2.3, WH, 'left'); t('AUX', 80.6, 119.2, 2.3, '#222', 'left'); t('OUT', 80.6, 116, 2.3, '#222', 'left'); t('OUT', 80.8, 98.4, 2.7, '#222', 'left'); ax.forEach((x, i) => { t(8 - i, x + 9.6, 134.4, 2.4); t(8 - i, x + 9.6, 117.3, 2.4, '#222'); t(8 - i, x + 9.6, 98.4, 2.7, '#222'); }); t('R', 85.4, 104.6, 2.2); t('L', 126, 104.6, 2.2); g.strokeStyle = WH; g.lineWidth = .4 * L.s; g.beginPath(); g.arc(L.X(104.7), L.Y(y(106)), 2.4 * L.s, Math.PI, 0); g.stroke(); for (const q of [-2.4, 2.4]) L.area(104.7 + q - .7, y(106.2), 104.7 + q + .7, y(103.8), WH, .4);
    t('WING', 285, 133, 5); t('BEHRINGER', 447, 114, 4); w([274, 102.4], [476, 102.4]); w([274, 95], [280, 95]); w([276, 95], [476, 95]); w([476, 95], [476, 102.4]); t('IN', 277.5, 98.8, 2.7); ix.forEach((x, i) => t(8 - i, x + 11.2, 98.8, 2.7));
    w([3, 69], [476, 69]); t('POWER', 49, 64.8, 2.6); w([86, 66.5], [86, 24]); w([163.5, 66.5], [163.5, 24]); t('CONTROL/AUDIO NETWORK', 125, 64.8, 2.6); for (const x of [104, 128.5]) { L.area(x - 1.3, y(54.4), x + 1.3, y(52.4), WH, .2); for (const q of [-3, 0.0, 3]) if (q) L.area(x + q - 1.3, y(49.8), x + q + 1.3, y(47.8), WH, .2); L.wire([[x, y(52.4)], [x, y(51)]], .35, WH); L.wire([[x - 3, y(49.8)], [x - 3, y(51)], [x + 3, y(51)], [x + 3, y(49.8)]], .35, WH); } L.usb(150.8, y(50.4), 3.4);
    t('AES50 SUPERMAC PORTS', 207.2, 65, 2.6); [['C', 177.1], ['B', 207.2], ['A', 237.3]].forEach(([a, x]) => t(a, x, 61.2, 2.4)); L.area(252, y(68), 281.4, y(18.5), '#efefec', .4); t('StageConnect', 266.7, 64.6, 3.1, '#222'); t('SC', 266.7, 57.4, 3.6, '#222'); L.dot(260.6, y(57.4), .7, '#222'); L.dot(272.8, y(57.4), .7, '#222'); t('12V      18W', 266.7, 25.4, 2, '#222'); L.wire([[265.1, y(25.9)], [267.9, y(25.9)]], .2, '#222'); for (const i of [0, 1, 2]) L.wire([[265.1 + i, y(24.9)], [265.8 + i, y(24.9)]], .2, '#222'); t('PHANTOM POWER', 266.7, 22.4, 2, '#222');
    t('DIGITAL AUDIO AES/EBU', 309, 65, 2.6); t('OUT', 294.4, 59, 2.4); t('IN', 315.5, 60.4, 2.4); t('EXPANSION SLOT', 409, 64.8, 2.6);
  }, 8);
  /* four holes, as in the photo and the drawing */
  rs('lamp', [[18.5, 120.3]], [...b.xlrF().filter((_, i) => i != 4), { ...S({ geometry: b.join([[-4, 1], [4.1, .2], [-2.2, -2.8], [2, -3.7]].map(([a, c]) => b.cyl(.95, .1, pl('#000')).geometry.translate(a * U, c * U, 0))), material: pl('#000') }, 3.05), flat: 1 }]);
  const tr = () => b.trs({ r: 6.5, r2: 5.8 }); rs('gpio', [[18.5, 94.1], [18.5, 77.5]], tr()); rs('midi', [[39.9, 81.8], [65.5, 81.8]], b.din5()); rs('auxin', ax.map(x => [x, 126.2]), tr()); rs('auxout', ax.map(x => [x, 109.5]), tr()); rs('xlrout', ax.map(x => [x, 81.9]), b.xlrM()); rs('micin', ix.map(x => [x, 82]), [...b.combo(), S(b.rbox(9.8, 5.6, 4.4, 1.8, metal('#8d8f8e', .4), .5), 0, 0, 13)]);
  rs('power', [[49.2, 38.5]], [S(b.shapeMesh([[-29.4, 0], [-21.5, 14.7], [21.5, 14.7], [29.4, 0], [21.5, -14.7], [-21.5, -14.7]], 2, pl('#121212')))], { zoom: 6 }); const lift = l => l.map(q => (q.geo.translate(0, 0, 2 * U), q)); rs('power', [[39.8, 38.3]], lift(b.rocker(15.5, 19)), { press: 1, zoom: 6 }); rs('power', [[60, 38.3]], lift(b.iec(3)), { zoom: 6 }); r.screws([[23.1, y(38.5)], [74.1, y(38.5)]], 2.6);
  rs('ether', [[104, 36.4], [128.6, 36.4]], b.rj45()); r.led('ether', [[98.6, y(31)], [123.2, y(31)]], '#35ff5a', 1, .8); r.led('ether', [[109.6, y(31)], [134.2, y(31)]], '#ffc21e', 1, .8); rs('usbb', [[150.8, 34.8]], b.usbB(2)); rs('aes50', [[177.1, 42], [207.2, 42], [237.3, 42]], b.ether()); rs('sc', [[266.6, 42]], b.xlrM()); rs('aes', [[294.4, 42]], b.xlrM()); rs('aes', [[322.4, 42]], b.xlrF());
  r.screws([[8.7, 130.2], [28.4, 110.4], [30.5, 91.2], [56.2, 91.2], [49.2, 72.5], [75, 72.5], ...ax.flatMap(x => [[x - 9.8, 91.8], [x + 9.9, 72.1]]), ...ix.flatMap(x => [[x - 9.8, 91.8], [x + 9.9, 72.1]]), ...[177.1, 207.2, 237.3, 266.6, 294.4, 322.4].flatMap(x => [[x - 9.9, 52], [x + 9.9, 32]]), ...[40.5, 140.2, 240.2, 340.2, 440].map(x => [x, 139.1])].map(([x, h]) => [x, y(h)]), 2.4);
  { /* WING-LIVE card */ rs('slot', [[409, 40.8]], [S(b.rbox(130.4, 36.6, 1, 5, pl('#3d3c3c'), .2))], { zoom: 7 }); const p = b.panel(null, 'right', 480, 130, 1, 0, 81, 0); p.f.position.z = r.f.position.z - 1.02 * U; p.print(348, y(58), 470, y(24), '#3d3c3c', (g, L) => { const t = (a, x, h, z) => L.t(a, x, y(h), z, '#fff'); t('DUAL 32 CHANNEL SD CARD RECORDING/PLAYBACK', 401, 55.4, 2.2); t('WING-LIVE', 458.5, 55.2, 3); [[388.2, 2], [429.4, 1]].forEach(([x, n]) => { L.wire([[x - 4.6, y(51.6)], [x + 3, y(51.6)], [x + 4.6, y(50)], [x + 4.6, y(38.4)], [x - 4.6, y(38.4)], [x - 4.6, y(51.6)]], .4, '#fff'); t(n, x, 46.2, 3.4); for (let i = 0; i < 7; i++) L.wire([[x - 3.2 + i * 1.05, y(41)], [x - 3.2 + i * 1.05, y(38.9)]], .5, '#fff'); }); t('DATA/REC', 369, 36.6, 1.8); t('DATA/REC', 448.6, 36.6, 1.8); }, 11).userData.part = 'slot';
    const q = (xy, l) => p.many('slot', xy.map(([x, h]) => [x, y(h)]), l, { ...SK, n: [0, 0, 1] }); q([[388, 31], [429.3, 31]], [S(b.rbox(28.4, 3.7, .4, .5, pl('#3a3a3a'), .05)), { ...S(b.box(26.4, 2.4, .1, pl('#000')), .42), flat: 1 }]); q([[359.5, 43.3], [458.4, 43.3]], [S(b.cyl(2.9, 9, metal('#b9bcbb', .35), 2.7))]); p.led('slot', [[368.8, y(32.9)], [448.6, y(32.9)]], '#ff8a2a', 0, 1.2); p.screws([[348.8, y(40.8)], [469.2, y(40.8)], [359.4, y(32.8)], [408.9, y(32.8)], [458.4, y(32.8)]], 2.5); }

  /* ================= WING Compact ================= */
  function compactBody() {
    slab(P([[207.2, -TH], [SL, -TH, 6], [SL, 0, 7], [207.2, 0]]), 5.2, 447.8, sil); slab(P(full), 5.2, 42.5, sil); slab(P(full), 352.1, 447.8, sil); slab(P(step(0)), 42.5, 112.5, sil); slab(P(step(0)), 287.5, 352.1, sil); slab(P(step(1)), 112.5, 287.5, sil);
    slab(P([[0, -TH, 6], [208, -TH], [208, -30], [0, -30]]), 5.2, 447.8, sil);
    for (const [a, e] of [[.6, 5.2], [447.8, 452.4]]) slab(P([[-.6, -TH - .6, 8], [SL + .6, -TH - .6, 8], [SL + .6, .6, 8], [-.6, .6, 8]]), a, e, blk);
    for (const [a, e] of [[0, .6], [452.4, 453]]) slab(P([[.4, -TH + .4, 8], [SL - .4, -TH + .4, 8], [SL - .4, -.4, 8], [.4, -.4, 8]]), a, e, blk);
    /* lower box: rear panel and feet from the photos (camera worked out from known points), front edge estimated */
    const hu = d => { const y = (562.6 + TH * SN - d) / CS; return side(y, -TH)[1] + 1; };
    slab(round([[112, hu(112)], [116, 23.1, 2], [499, 23.1, 1.5], [499, hu(499)]]), 5.5, 447.5, pl('#242425'));
    for (const x of [44.3, 408.7]) for (const d of [145.8, 380]) add(k.put(scene, b.rbox(45, 45, 23.1, 6, pl('#0f0f0f'), 1.5), (x - CX) * U, 0, zOf(d))).rotation.x = -Math.PI / 2;
  }
  function bulb(L, x, y, c, w = .45) { const g = L.g; g.strokeStyle = c; g.lineWidth = w * L.s; g.beginPath(); g.arc(L.X(x), L.Y(y), 2.7 * L.s, Math.PI * .72, Math.PI * 2.28); g.stroke(); L.wire([[x - 1.3, y + 3.3], [x + 1.3, y + 3.3]], w, c); L.wire([[x - .9, y + 4.5], [x + .9, y + 4.5]], w, c); }
  function dcMark(L, x, y, c) { L.wire([[x - 1.4, y - .5], [x + 1.4, y - .5]], .22, c); for (const i of [-1, 0, 1]) L.wire([[x + i - .35, y + .5], [x + i + .35, y + .5]], .22, c); }
  function compactPrint() {
    const W = '#e4e4e2', GR = '#6a6b6f';
    N.ink(354, 2, 452, 212, (g, L) => {
      const t = (a, x, y, z, c = W) => L.t(a, x, y, z, c); g.strokeStyle = '#5d5f66'; g.lineWidth = .8 * L.s; L.path(356.9, 118.6, 443.4, 208.1, 2.4); g.stroke();
      t('WING', 401, 46.4, 13, '#a5a5a3'); t('COMPACT', 401, 57.9, 4.2, GR); t('PHONES', 435.9, 21.6, 3, GR); const ink = INK; INK = GR; phones(L, 435.9, 16.2); INK = ink; L.wire([[435.9, 6.4], [435.9, 11]], .5, GR);
      t('LAMP', 418, 96.5, 3); bulb(L, 418, 88.6, W); t('12V      5W', 400.3, 108.3, 2.5); dcMark(L, 400.4, 108.2, W);
      t('USB AUDIO/DATA', 413.6, 147.2, 3); t('TALK LEVEL', 374.4, 178.4, 2.7); t('PHONES LEVEL', 400, 178.4, 2.7); t('MONITOR LEVEL', 425.8, 178.4, 2.7); t('TALK A', 367.4, 203, 2.7); t('TALK B', 389, 203, 2.7); t('ATTENUATE', 410.8, 203, 2.7); t('MONO', 432.3, 203, 2.7);
    }, 9);
    N.many('lamp', [[400.1, 93.1]], [...b.xlrF().filter((_, i) => i != 4), { ...S({ geometry: b.join([[-4, 1], [4.1, .2], [-2.2, -2.8], [2, -3.7]].map(([a, c]) => b.cyl(.95, .1, pl('#000')).geometry.translate(a * U, c * U, 0))), material: pl('#000') }, 3.05), flat: 1 }], SK); N.p.screws([[390.3, 83.2], [409.8, 102.8]], 2.4);
  }
  function compactMain() {
    const W = '#ececea', LN = '#5d5f66', LYC = [...LY, 464.8, 483.7];
    N.ink(10, 219, 452, 525, (g, L) => {
      L.area(12.8, 224.3, 38.8, 519.7, '#5f6067', .8); for (const y of [220.9, 523.3]) L.wire([[12.8, y], [354.6, y]], .7, LN); for (const x of [144.9, 250.3]) L.wire([[x, 220.9], [x, 523.3]], .7, LN);
      g.strokeStyle = W; g.lineWidth = .8 * L.s; L.path(356.9, 220.7, 443.4, 523.3, 1.2); g.stroke(); const y0 = 330.4 - 13.3, dy = 3.81;
      ['DYN', 'CLIP', '-6', '-12', '-18', '-30', '-60', 'PRE'].forEach((s, r) => { const y = y0 + r * dy, x = 414.1; if (!r) { L.path(x - 3.9, y - 1.6, x + 3.9, y + 1.6, 1); g.lineWidth = .3 * L.s; g.stroke(); } if (r == 7) L.area(x - 3.7, y - 1.5, x + 3.7, y + 1.5, '#d8d8d4', .8); L.t(s, x, y + .1, 2.4, r == 7 ? '#151515' : '#d8d8d6'); });
    }, 5);
    const names = ['1-12', '13-24', '25-36', '37-48\nAUX IN', 'BUS\nMASTER', 'MAIN\nMATRIX', 'DCA', 'USER 1', 'USER 2']; names.forEach((n, i) => N.many('llayer', [[25.8, LYC[i]]], key(n, i ? 'w' : 'o', { z: n.includes('\n') ? 3 : 3.3 }))); N.many('shift', [[25.8, LYC[9]]], key('<4', 'w', { icon: four(-1) })); N.many('shift', [[25.8, LYC[10]]], key('4>', 'w', { icon: four(1) })); N.many('fview', [[25.8, 242.3]], view('g'));
    [['BUS', 372.6, 232.7], ['DCA', 393.1, 232.7], ['MAIN\nMATRIX', 372.6, 251.9], ['USER', 393.1, 251.9]].forEach(([a, x, y]) => N.many('mfmode', [[x, y]], key(a, 'w', { z: 3 }))); N.many('mfview', [[427.9, 242.3]], view('g'));
    N.win('mflcd', 382.8, 304.6, 39.4, 53.7, (g, L) => { const x0 = 364.6, y0 = 279.4, w = 36.4, A2 = (x, y, a, h, c) => { g.fillStyle = c; g.fillRect(L.X(x), L.Y(y), a * L.s, h * L.s); }; A2(x0, y0, w, 7.9, '#3f86ad'); L.t('MAIN', x0 + 4.4, y0 + 2.3, 2.7, '#1f6cff'); L.t('1', x0 + 4.4, y0 + 5.6, 2.7, '#1f6cff'); L.wire([[x0 + 8.9, y0], [x0 + 8.9, y0 + 7.9]], .15, '#235'); L.wire([[x0 + w / 2, y0 + 7.9], [x0 + w / 2, y0 + 50.3]], .3, '#6fb878');
      const C = ['#3f86ad', '#2a2ee0', '#ee7b28', '#3f86ad', '#ee2fc4', '#ee2fc4', '#ee2fc4', '#ee7b28', '#a6cc3a', '#a6cc3a', ...Array(6).fill('#9a35d2')], T2 = ['DRUM', 'BASS', 'BVs', '', 'VOC VERB', 'GTR VERB', 'SNARE VERB']; for (let i = 0; i < 16; i++) { const x = x0 + (i % 2) * (w / 2 + .3), y = y0 + 8.3 + (i >> 1) * 5.27; A2(x + .3, y + .4, 4, 4.1, C[i]); L.t(i + 1, x + 2.3, y + 2.5, 2.4, '#10181c'); const q = (T2[i] || '').split(' '); q.forEach((s, j) => L.t(s, x + 13.4, y + 2.4 + (j - (q.length - 1) / 2) * 2.1, q.length > 1 ? 2 : 2.7, C[i])); if (i % 2 == 0 && i < 14) L.wire([[x0, y + 4.85], [x0 + w, y + 4.85]], .3, '#6fb878'); } }, { res: 16 });
    range(8, 0, 1).forEach(r => [0, 1].forEach(c => N.many('mfbtn', [[[372.6, 393.1][c], [351.4, 370.4, 389.4, 408.5, 427.2, 446.3, 465.3, 484.2][r]]], key(String(r * 2 + c + 1), r == 6 && !c ? 'o' : 'w', { z: 3 }))));
    N.many('mfselect', [[427.9, 283.6]], key('SELECT', 'k')); N.many('solo', [[427.9, 302.5]], key('SOLO', 'k')); N.many('mute', [[427.9, 357.8]], key('MUTE', 'kr'));
    N.win('meter', 427.7, 330.2, 17.5, 32.6, (g, L) => { const led = (x, y, w, h, c) => { g.fillStyle = c || '#1e1e1e'; g.shadowColor = c || '#000'; g.shadowBlur = c ? 10 : 0; g.fillRect(L.X(x - w / 2), L.Y(y - h / 2), w * L.s, h * L.s); g.shadowBlur = 0; }; for (let r = 0; r < 8; r++) { const y = 316.9 + r * 3.81; if (r % 7 == 0) led(427.7, y, 7.6, 1.9, r && '#1f9a45'); else for (const q of [-2.5, 2.5]) led(427.7 + q, y, 2.4, 2.2, r > 1 && (r < 5 ? '#ff9320' : '#35e872')); } });
    /* one strip of the same scale, with its numbers on the left */
    const m = new T.Mesh(new T.PlaneGeometry(98 * U, 116 * U), sm); m.geometry = new T.PlaneGeometry(16.4 * U, 116 * U); { const u = m.geometry.attributes.uv, a = (12 + 3 * 23.45 - 8.2) / 98; for (let i = 0; i < u.count; i++) u.setX(i, a + u.getX(i) * 16.4 / 98); } N.put(m, 427.7, 444, .06); N.ink(411, 386, 419.5, 502, (g, L) => SC.forEach(([a, y]) => L.t(a, 415.8, y + .2, 2.5, INK)), 10);
    N.many(null, [[427.7, (fy(895) + fy(1150)) / 2]], [{ ...S(b.rbox(3.2, 111, .15, 1.5, pl('#050505'), .02)), flat: 1 }]); N.many('mfader', [[427.7, 419.8]], fcap, { press: 0, zoom: 7 });
    N.ink(424, 555, 448, 577, (g, L) => { const i = INK; INK = '#6a6b6f'; phones(L, 435.2, 561.2); INK = i; L.t('PHONES', 435.2, 566.2, 3, '#6a6b6f'); L.wire([[435.2, 569], [435.2, 573.8]], .5, '#6a6b6f'); }, 10);
  }
  /* WING-LIVE card, sizes in mm from its center */
  function liveCard(r, X, cx, cy, label, scr) {
    const at2 = xy => xy.map(([x, y]) => [cx + x, cy + y]), D = '#3a3939', put = (xy, l, o) => r.many('slot', at2(xy), l, { ...SK, n: [0, 0, 1], ...o });
    put([[0, 0]], [S(b.rbox(130.4, 36.6, 1, 5, pl(CO || RK ? '#242324' : D), .2))], { zoom: 7 });
    const m = r.print(cx - 62, cy - 17, cx + 62, cy + 17, 'rgba(0,0,0,0)', (g, L) => { const t = (a, x, y, z) => L.t(a, cx + x, cy + y, z, '#f2f2f0'); t(label, label.length > 38 ? 0 : -1, -14, 2.3); t('WING-LIVE', 53, -14, 3); [[-20.6, 2], [20.4, 1]].forEach(([x, n]) => { L.wire([[-5, -8.6], [4.8, -8.6], [4.8, 2.6], [2.8, 4.6], [-5, 4.6], [-5, -8.6]].map(([a, c]) => [cx + x + a, cy + c]), .35, '#f2f2f0'); t(n, x, -3.6, 3.8); for (let i = 0; i < 7; i++) L.wire([[cx + x - 3.7 + i * 1.05, cy + 2.6], [cx + x - 3.7 + i * 1.05, cy + 4]], .6, '#f2f2f0'); }); t('DATA/REC', -39.9, 3.7, 2); t('DATA/REC', 39.8, 3.7, 2); }, 11);
    m.material.transparent = true; m.material.depthWrite = false; m.position.z = 1.5 * U; m.userData.part = 'slot';
    put([[-20.6, 9.6], [20.5, 9.6]], [S(b.rbox(28.4, 3.5, 1.4, .5, pl('#3a3a3a'), .05)), { ...S(b.box(26.4, 2.2, .1, pl('#000')), 1.42), flat: 1 }]); put([[-49.5, -1.5], [49.5, -1.5]], [S(b.cyl(2.9, 10, metal('#b9bcbb', .35), 2.7))]); put([[-39.9, 7.9], [39.8, 7.9]], [S(b.cyl(1.5, 1.4, pl('#c8691e')))]); r.screws(at2([[-60.2, 0], [60, 0], [-49.4, 8], [0, 8], [49.2, 8]]), 2.5);
  }
  function netIcon(L, x, y, c) { const q = 1.25; L.area(x - 1.4 * q, y - 2.6 * q, x + 1.4 * q, y - .8 * q, c, .2); L.wire([[x, y - .8 * q], [x, y + .3 * q]], .35, c); L.wire([[x - 2.6 * q, y + 1 * q], [x - 2.6 * q, y + .3 * q], [x + 2.6 * q, y + .3 * q], [x + 2.6 * q, y + 1 * q]], .35, c); for (const a of [-1, 1]) L.area(x + a * 2.6 * q - 1.4 * q, y + 1 * q, x + a * 2.6 * q + 1.4 * q, y + 2.6 * q, c, .2); }
  function scBlock(L, x, y0, y1, c) { L.area(x - 14.3, y0, x + 14.3, y1, '#66696d', 1.2); L.t('STAGE', x - 2.6, y0 + 3.1, 2.7, c); L.t('CONNECT', x - 3.8, y0 + 6.1, 2.7, c); L.t('SC', x + 8.8, y0 + 4.6, 3.2, c); L.t('12V      18W', x, y1 - 4.1, 2, c); dcMark(L, x - .2, y1 - 4.2, c); L.t('PHANTOM POWER', x, y1 - 1.9, 2.1, c); }
  function compactRear() {
    /* underside: three light bars; the rear socket is where the photo shows it */
    for (const x of [112.3, 226.5, 340.7]) { B.many('patchlight', [[x, uy(41.8)]], [S(b.rbox(87, 4.6, .6, 1.4, pl('#c9c4b0'), .1))], { ...DR, zoom: 6 }); B.lit('patchlight', x, uy(41.8), '#ffd21c', 84, 2.6, .8); }
    for (const [x, y, q] of [[416.5, 40, 1], [435.2, 549, -1]]) { const w = q > 0 ? [27, 34] : [18, 30]; B.many('phones', [[x, uy(y)]], [{ ...S(b.rbox(w[0], w[1], .7, 9, pl('#2b2b2c'), .3)), flat: 1 }, { ...S(b.rbox(w[0] - 4, w[1] - 4, .8, 7, pl('#151516'), .1)), flat: 1 }], { ...(q > 0 ? DR : DN), zoom: 5 }); const j = new T.Group(); for (const l of b.trs({ r: 7.4, r2: 6 })) j.add(new T.Mesh(l.geo, l.mat)); j.rotation.x = -.5 * q; j.position.set(0, 0, .2 * U); const g = new T.Group(); g.add(j); k.put(B.f, g, ...B.P(x, uy(y)), 0); k.part('phones', g, { ...(q > 0 ? DR : DN), zoom: 5 }); }
    /* rear panel from the photo: 7.23 px per mm */
    const X = u => (u - 1758) / 7.23 + 221, Y = v => (v - 1259) / 7.23, WH = '#e6e6e4', BA = '#6d6a69', r = b.panel(null, 'right', 442, 147, 1, 0, 96.6, 0); r.f.position.z = zOf(499);
    const rs = (id, uv, l, o) => r.many(id, uv.map(([u, v]) => [X(u), Y(v)]), l, { ...SK, n: [0, 0, 1], ...o }), run = (u0, n = 8, s = 173.4) => range(n, u0, s);
    r.print(1, 1, 441, 146.5, '#2c2b2b', (g, L) => {
      const t = (a, u, v, z = 2.8, c = WH, al) => L.t(a, X(u), Y(v), z, c, al), w = (p, m = .6) => L.wire(p.map(([u, v]) => [X(u), Y(v)]), m, BA), ar = (u0, v0, u1, v1) => L.area(X(u0), Y(v0), X(u1), Y(v1), BA, .1), bx = (u0, v0, u1, v1) => w([[u0, v0], [u1, v0], [u1, v1], [u0, v1], [u0, v0]]);
      t('BEHRINGER', 1757, 1382, 5.4, '#8d8d8b'); t('GPIO', 256, 1513); t('IN', 254, 1666); t('MIDI', 254, 1740, 3); t('OUT', 254, 1847);
      w([[471, 1472], [471, 1690]]); w([[1882, 1472], [1882, 1690]]); w([[1900, 1472], [1900, 1690]]); w([[3313, 1472], [3313, 1690]]); w([[471, 1709], [471, 1946], [1882, 1946], [1882, 1709]]); w([[1900, 1709], [1900, 1946], [3315, 1946], [3315, 1709]]);
      bx(486, 1474, 1867, 1511); bx(1915, 1474, 3297, 1511); ar(483, 1709, 1867, 1750); bx(1915, 1711, 3299, 1748);
      t('IN', 513, 1493); t('IN', 1943, 1493); t('OUT', 524, 1730); t('IN', 1943, 1731); for (let i = 0; i < 8; i++) { t(16 - i, 627 + i * 173.2, 1492); t(8 - i, 2057 + i * 172.9, 1492); t(8 - i, 626 + i * 173.2, 1730); t(24 - i, 2057 + i * 173.2, 1730); }
      w([[568, 1962], [568, 2268], [2349, 2268], [2349, 1962]]); w([[1058, 1962], [1058, 2268]]); ar(581, 1962, 1045, 2004); t('CONTROL/AUDIO NETWORK', 812, 1984); ar(1072, 1962, 1704, 2004); t('AES50 SUPERMAC PORTS', 1388, 1984); ar(1932, 1962, 2334, 2004); t('DIGITAL AUDIO AES/EBU', 2133, 1984); t('OUT', 2018, 2020); t('IN', 2221, 2017); t('EXPANSION SLOT', 2842, 1972);
      scBlock(L, X(1818), Y(1962), Y(2266), WH); netIcon(L, X(648), Y(2058), WH); netIcon(L, X(824), Y(2058), WH); L.usb(X(984), Y(2057), 4.4, WH); L.dot(X(911), Y(2218), 1, '#000');
    }, 7);
    for (const u of [969.5, 2545.5]) rs(null, [[u, 1387]], [{ ...S(b.rbox(98.4, 4.8, .3, 1, pl('#0a0a0a'), .05)), flat: 1 }, { ...S(b.rbox(96, 1, .7, .4, pl('#343435'), .1), 0, 0, 2.2) }]);
    for (const u of [577, 1364, 2152, 2811]) rs(null, [[u, 1275]], [{ ...S(b.rbox(18.4, 3.4, .2, .4, pl('#0b0b0b'), .03)), flat: 1 }, S(b.rbox(16, 1.6, .7, .3, pl('#2a2a2b'), .05), 0, 0, .9)]);
    rs('gpio', [[340, 1506]], b.trs({ r: 6.6, r2: 5.9 })); rs('midi', [[349, 1665], [349, 1846]], b.din5()); const latch = S(b.rbox(9.8, 5.2, 4.4, 1.8, metal('#9a9c9a', .4), .5), 0, 0, 13.4), combo = () => [...b.combo(), latch];
    rs('micin', [...run(571), ...run(2002)].map(u => [u, 1609]), combo()); rs('micin', run(2002).map(u => [u, 1847]), combo()); rs('xlrout', run(570).map(u => [u, 1847]), b.xlrM());
    rs('power', [[342, 2132]], [S(b.rbox(30.5, 33.2, 2, 3, pl('#141414'), .4))], { zoom: 6 }); const up = (l, z = 2) => l.map(q => (q.geo.translate(0, 0, z * U), q)); rs('power', [[336, 2070]], up(b.rocker(8.4, 15.6, { rot: 1 })), { press: 1, zoom: 6 }); rs('power', [[335, 2177]], up(b.iec(2).map(q => (q.geo.scale(.92, .86, 1), q))), { zoom: 6 });
    rs('ether', [[648, 2175], [824, 2175]], b.rj45()); r.led('ether', [[612, 2208], [788, 2208]].map(([u, v]) => [X(u), Y(v)]), '#35ff5a', 1, .9); r.led('ether', [[682, 2208], [858, 2208]].map(([u, v]) => [X(u), Y(v)]), '#ffc21e', 1, .9); rs('usbb', [[984, 2188]], b.usbB(0));
    rs('aes50', [1172, 1390, 1608].map(u => [u, 2134]), b.ether()); rs('sc', [[1818, 2134]], b.xlrM()); rs('aes', [[2019, 2134]], b.xlrM()); rs('aes', [[2221, 2134]], b.xlrF()); liveCard(r, X, X(2845.5), Y(2144), 'DUAL 32 CHANNEL SD CARD RECORDING/PLAYBACK');
    const d = (u, v) => [[u - 71, v - 71], [u + 71, v + 71]]; r.screws([...[...run(571), ...run(2002)].flatMap(u => d(u, 1609)), ...[...run(570), ...run(2002)].flatMap(u => d(u, 1847)), ...[1172, 1390, 1608, 1818, 2019, 2221].flatMap(u => d(u, 2134)), [280, 1598], [414, 1733], [276, 1778], [411, 1914], [324, 1300], [1040, 1303], [1757, 1303], [2472, 1303], [3189, 1300]].map(([u, v]) => [X(u), Y(v)]), 2.4);
  }

  /* ================= WING Rack ================= */
  function rackBody() {
    const { h, y, z, d } = RACK, c = new T.MeshLambertMaterial({ color: lin('#232324').multiplyScalar(.6) }), x0 = -214, x1 = 214, box = (pts, a, e, m) => { const q = new T.Mesh(new T.ExtrudeGeometry(new T.Shape(round(pts).map(([a, b]) => new T.Vector2(a * U, b * U))), { depth: (e - a) * U, bevelEnabled: false }), m); q.rotation.y = -Math.PI / 2; q.position.x = e * U; return add(q); };
    /* outlines as [depth to the front, height]; the front edges are round */
    box([[z - d, 6], [z, 6, 2], [z, 6 + h, 5], [z - d, 6 + h]], x0, x1, c);
    for (const s of [-1, 1]) {
      const ear = b.extrude(b.shape([[-29.1, -88.4], [29.1, -88.4], [29.1, 88.4], [-29.1, 88.4]], [54.9, -56.9].map(v => { const p = b.slot(s * 18.6, v - .5, 9.4, 7); return p; })), 3, pl('#222223')); add(ear); ear.position.set(s * 214 * U, y * U, (z - 21) * U);
      /* grip: a blade with a bowed front edge and a long hole */
      const pts = [[z - 21, 5], [z + 3, 5]]; for (let i = 0; i <= 24; i++) { const t = i / 24; pts.push([z + 5 + 21 * Math.sin(Math.PI * t) ** .75, 7 + t * 174]); } pts.push([z + 3, 183.4], [z - 21, 183.4]); const sh = new T.Shape(pts.map(([a, v]) => new T.Vector2(a * U, v * U))), H0 = new T.Path(), r = 6.5, cz = z + 6, lo = 48, hi = 136; H0.absarc(cz * U, hi * U, r * U, 0, Math.PI); H0.absarc(cz * U, lo * U, r * U, Math.PI, Math.PI * 2); H0.closePath(); sh.holes.push(H0);
      const m = new T.Mesh(new T.ExtrudeGeometry(sh, { depth: 6.4 * U, bevelEnabled: true, bevelSize: .8 * U, bevelThickness: .8 * U, bevelOffset: -.8 * U, bevelSegments: 2, curveSegments: 14 }), pl('#2c2c2e')); m.rotation.y = -Math.PI / 2; m.position.x = (s * 218.4 + 3.2) * U; add(m);
    }
    for (const x of [-185.5, 185.5]) for (const q of [z - 40, z - d + 40]) { const f = new T.Mesh(new T.CylinderGeometry(6.4 * U, 4 * U, 6 * U, 24), pl('#0c0c0c')); f.position.set(x * U, 3 * U, q * U); add(f); }
    /* right side: two fields of short vents near the rear, from the photo */
    const v = b.panel(null, 'rear', d, h, 1, 0, y, 0), xy = []; v.f.position.x = 214.05 * U; v.f.position.z = (z - d / 2) * U; for (const [a, n] of [[16, 6], [112, 6]]) for (let j = 0; j < n; j++) for (let i = 0; i < 4; i++) xy.push([d - 62 + i * 14 + (j % 2) * 6, a + j * 9]); v.many(null, xy, [{ ...S(b.rbox(9.5, 4, .15, 1.2, pl('#0a0a0a'), .03)), flat: 1 }, S(b.rbox(9, 1.4, .8, .5, pl('#2c2c2d'), .1), 0, 0, 1.3)]);
  }
  function rack() {
    const X = u => u * RACK.px, Y = v => v * RACK.px, W = '#8a8a8c', xy = (us, v) => us.map(u => [X(u), Y(v)]), CH = [3425, 3656, 3886, 4117], o = { n: [0, 0, 1] };
    N.ink(X(290), 4.5, X(4490), 174, (g, L) => { const q = g.createLinearGradient(0, L.Y(4.5), 0, L.Y(174)); q.addColorStop(0, '#3a393b'); q.addColorStop(.5, '#262627'); q.addColorStop(1, '#151515'); g.fillStyle = q; g.fillRect(L.X(X(290)), L.Y(4.5), X(4200) * L.s, 169.5 * L.s); }, 3, .02);
    N.many(null, [[X(1800), Y(885)]], [{ ...S(b.rbox(222, 141, .25, 1, pl('#202022'), .05)), flat: 1 }]);
    N.ink(X(2960), Y(40), X(4480), Y(1735), (g, L) => { const t = (a, u, v, z, c = W, al) => L.t(a, X(u), Y(v), z, c, al); t('WING', 3772, 544, 11, '#8f8e8a'); t('RACK', 4043, 567, 4.4, '#66666a'); t('L', 3081, 389, 3); t('R', 3143, 389, 3); STEPS.forEach((s, i) => t(s, 3006, 478 + i * 37.45, 2.8, W, 'right')); t('MUTE', 3297, 928, 3.6); t('SOLO', 3300, 1115, 3.6); t('LEVEL', 4115, 1699, 3.4); INK = '#77777a'; phones(L, X(4349), Y(1684)); for (const u of CH) for (const [a, e] of [[806, 855], [999, 1045]]) L.wire([[X(u), Y(a)], [X(u), Y(e)]], .7, W); }, 8);
    N.ink(X(1560), Y(70), X(2040), Y(190), (g, L) => L.t('BEHRINGER', X(1800), Y(128), 6, '#77777a'), 8);
    N.win('screen', X(1800.5), Y(885), 217.7, 136.6, null, { d: .5, o: { zoom: 7, ...o } }); touch(N, X(1800.5), Y(885));
    ['home', 'effects', 'meters', 'routing', 'setup', 'library', 'utility'].forEach((id, i) => dkey(N, id, X(500), Y(253 + i * 187.2)));
    N.many('clrsolo', [[X(3112), Y(251)]], key('CLR\nSOLO', 'k', { z: 3 }), o);
    N.win('mainmeter', X(3114), Y(795), 16.9, 76.9, (g, L) => STEPS.forEach((s, i) => { const y = Y(478 + i * 37.45); for (const [u, n] of [[3081, 3], [3143, 7]]) { const c = i >= n && (i > 10 ? '#7fee5a' : '#ff9440'); g.fillStyle = c || '#232325'; g.shadowColor = c || '#000'; g.shadowBlur = c ? 12 : 0; g.fillRect(L.X(X(u) - 2.45), L.Y(y - 1), 4.9 * L.s, 2 * L.s); g.shadowBlur = 0; } }), { d: .4, r: 1.6, o });
    N.many('fine', [[X(3115), Y(1335)]], knob(6.9, 17), KN); N.many('rmetal', [[X(3114), Y(1561)]], [S(b.cyl(6.6, 14, metal('#5b5c5e', .35), 6.4)), S(b.cyl(6.3, .8, metal('#9b9c9e', .3), 5.7), 14)], KN);
    lcd4('rlcd', X(3771), Y(278), (L, x, y) => BANKS[0].n.forEach(([n, tag, name], i) => { const a = x + (i - 2) * 22.9, w = 7.4; L.wire([[a + .4, y - 5.3], [a + 22.5, y - 5.3]], .3, LC); L.t(n, a + .9, y - 7.1, 2.6, LC, 'left'); inv(L, tag, a + 22.4 - w / 2, y - 7, w, 2.5); L.t(name, a + 11.4, y + 5.5, 2.8, LC); }), { bars: 'RGBO' });
    N.win('rnum', X(4349), Y(710), 17.9, 14, (g, L) => { const e = (n, x, c) => b.seg7(g, n, L.X(x), L.Y(Y(710) - 3.9), 3.6 * L.s, 7.8 * L.s, c); e('8', X(4349) - 5.9, '#242426'); e('8', X(4349) + 1.7, '#242426'); e('7', X(4349) + 1.7, '#fff'); }, { r: .6, o });
    N.many('rknob', xy(CH, 712), knob(6.9, 19), KN); const sqs = (id, v, on) => CH.forEach((u, i) => N.many(id, xy([u], v), sq('', on.includes(i) ? 'o' : 'w'))); sqs('rmute', 928, [1, 2]); sqs('rsolo', 1115, [3]);
    N.many('shift', [[X(4349), Y(928)]], sq('<4', 'w', { icon: four2(-1) })); N.many('shift', [[X(4349), Y(1115)]], sq('4>', 'w', { icon: four2(1) }));
    ['INPUT\nAUX', 'BUSES\nMAIN', 'DCA\nMUTE', 'CUST\nTRANS'].forEach((a, i) => N.many('rlayer', xy([CH[i]], 1333), key(a, i ? 'w' : 'o', { z: 3.2 }))); N.many('rview', [[X(4349), Y(1333)]], view('g'));
    N.win('usb', X(3540), Y(1558), 37.4, 16.4, (g, L) => { L.t('5V      1000mA', X(3643), Y(1604), 2.1, '#fff'); dcMark(L, X(3643) - 3.1, Y(1604), '#fff'); g.shadowColor = AMBER; g.shadowBlur = 20; L.area(X(3643) - 2.7, Y(1558) - 1, X(3643) + 2.7, Y(1558) + 1, AMBER, .4); g.shadowBlur = 0; }, { o }); N.many('usb', [[X(3456), Y(1558)]], b.usbA().map(l => (l.geo.translate(0, 0, .8 * U), l)), SK);
    N.many('phoneslevel', [[X(4117), Y(1560)]], knob(6.9, 19, 1), KN); N.many('phones', [[X(4349), Y(1556)]], b.trs({ r: 7.8, r2: 6.9 }), { ...SK, ...o });
    rackRear();
  }
  function four2(d) { return (g, W, H) => { tri(g, W / 2 + d * 14, H / 2, 27, d > 0 ? 0 : Math.PI); g.font = `600 42px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('4', W / 2 - d * 32, H / 2 + 3); }; }
  function rackRear() {
    /* the photo is taken slightly from above, so its picture points are straightened first; rear plate 428 x 176.8 mm */
    const YY = v => { const t = (v - 102) / 776; return RACK.h * t * 1966 / (1898 + t * 68); }, M = (u, v) => { const t = (v - 102) / 776, l = 10 + 37 * t, e = 1976 - 31 * t; return [(u - l) / (e - l) * 428, YY(v)]; };
    const r = b.panel(null, 'right', 428, RACK.h, 1, 0, RACK.y, 0), WH = '#e6e6e4', BA = '#74777a'; r.f.position.z = (RACK.z - RACK.d) * U; const rs = (id, uv, l, o) => r.many(id, uv.map(p => M(...p)), l, { ...SK, n: [0, 0, 1], ...o }), run = (a, e) => range(8, a, (e - a) / 7);
    r.print(1, 1, 427, 175.8, '#262627', (g, L) => {
      const t = (a, u, v, z = 2.8, c = WH, al) => L.t(a, ...M(u, v), z, c, al), w = p => L.wire(p.map(q => M(...q)), .7, BA), ar = (u0, v0, u1, v1) => { const a = M(u0, v0), e = M(u1, v1); L.area(a[0], a[1], e[0], e[1], BA, .1); }, bx = (u0, v0, u1, v1) => w([[u0, v0], [u1, v0], [u1, v1], [u0, v1], [u0, v0]]);
      ar(39, 142, 976, 167); w([[31, 142], [36, 306], [986, 306], [985, 142]]); w([[996, 142], [997, 306], [1949, 306], [1955, 142]]); bx(1006, 144, 1946, 166); w([[996, 319], [997, 481], [1941, 481], [1947, 319]]); bx(1006, 321, 1937, 344); w([[996, 494], [997, 654], [1932, 654], [1939, 494]]); bx(1006, 495, 1930, 517);
      t('OUT', 65, 155, 3); for (let i = 0; i < 8; i++) { t(8 - i, 126 + i * 118.7, 155, 3); t(8 - i, 1097 + i * 119, 156); t(16 - i, 1096 + i * 118.3, 332); t(24 - i, 1095 + i * 117, 506); } t('IN', 1024, 156); t('IN', 1024, 332); t('IN', 1024, 506);
      w([[41, 429], [987, 429]]); w([[274, 319], [283, 540]]); w([[509, 319], [515, 540]]); w([[745, 319], [747, 429]]); const i0 = INK; INK = WH; [[100, '8/7'], [335, '6/5'], [570, '4/3'], [805, '2/1']].forEach(([u, a]) => { phones(L, ...M(u, 361)); t(a, u, 387, 2.6); }); INK = i0; t('GPIO 3-4', 104, 443, 2.6); t('GPIO 1-2', 220, 443, 2.6); t('MIDI OUT', 337, 441, 2.6); t('MIDI IN', 454, 441, 2.6); t('BEHRINGER', 746, 502, 5.4, '#7c7f82'); t('POWER', 125, 582, 3.2); t('EXPANSION SLOT', 1630, 673, 3);
      w([[222, 664], [230, 844], [1320, 847], [1323, 667]]); w([[527, 664], [529, 846]]); ar(231, 666, 517, 690); t('CONTROL/AUDIO NETWORK', 374, 678, 2.9); ar(534, 666, 925, 690); t('AES50 SUPERMAC PORTS', 730, 678, 2.9); ar(1066, 667, 1315, 691); t('DIGITAL AUDIO AES/EBU', 1190, 679, 2.8); t('C', 597, 700); t('B', 731, 700); t('A', 865, 700); t('OUT', 1119, 701); t('IN', 1243, 701);
      const sc = M(995, 769); scBlock(L, sc[0], YY(666), YY(847), WH); netIcon(L, ...M(275, 721), WH); netIcon(L, ...M(383, 721), WH); L.usb(...M(481, 721), 4.4, WH); L.dot(...M(439, 816), 1, '#000');
    }, 7);
    for (const v of [596, 639]) rs(null, [309.5, 491.5, 673, 854].map(u => [u, v]), [{ ...S(b.rbox(32, 5, .15, .4, pl('#060606'), .03)), flat: 1 }, S(b.rbox(31.4, 3.2, 1.2, .5, pl('#2b2b2d'), .3), 0, 0, -.6)]);
    const latch = S(b.rbox(9.8, 5.2, 4.4, 1.8, metal('#9a9c9a', .4), .5), 0, 0, 13.4), rows = [[1061, 1891, 230], [1060, 1885, 407], [1059, 1881, 579]].map(([a, e, v]) => run(a, e).map(u => [u, v])), outs = run(93, 921).map(u => [u, 229]);
    rows.forEach(q => rs('micin', q, [...b.combo(), latch])); rs('xlrout', outs, b.xlrM()); rs('hpout', [160, 394, 628, 863].map(u => [u, 370]), b.trs({ r: 6.6, r2: 6 })); rs('gpio', [[105, 490], [221, 490]], b.trs({ r: 6.6, r2: 6 })); rs('midi', [[340, 491], [456, 491]], b.din5());
    rs('power', [[130, 745]], [S(b.shapeMesh([[-9, 28.5], [9, 28.5], [15.4, 21.8], [15.4, -21.8], [9, -28.5], [-9, -28.5], [-15.4, -21.8], [-15.4, 21.8]], 2, pl('#121212')))], { zoom: 6 }); const up = l => l.map(q => (q.geo.translate(0, 0, 2 * U), q)); rs('power', [[128, 706]], up(b.rocker(19, 14)), { press: 1, zoom: 6 }); rs('power', [[131, 799]], up(b.iec(2)), { zoom: 6 });
    rs('ether', [[277, 790], [386, 790]], b.rj45()); for (const [q, c] of [[[257, 365], '#35ff5a'], [[298, 407], '#ffc21e']]) r.led('ether', q.map(u => M(u, 809)), c, 1, .9); rs('usbb', [[484, 797]], b.usbB(0)); rs('aes50', [600, 733, 866].map(u => [u, 769]), b.ether()); rs('sc', [[995, 769]], b.xlrM()); rs('aes', [[1119, 769]], b.xlrM()); rs('aes', [[1243, 769]], b.xlrF()); const c = M(1626, 775); liveCard(r, 0, ...c, '64 CHANNEL SD CARD RECORDING/PLAYBACK');
    r.screws([...[...rows.flat(), ...outs, ...[600, 733, 866, 995, 1119, 1243].map(u => [u, 769]), [340, 491], [456, 491]].flatMap(p => { const [x, y] = M(...p); return [[x - 9.9, y - 9.9], [x + 9.9, y + 9.9]]; }), M(125, 634), M(133, 857)], 2.4);
  }
}

/* the camera spots of the Compact and the Rack use their own width */
const spots = (m, f) => { dims(m); const v = f(); dims('wing'); return v; };
Guide({
  title: 'Behringer WING', maker: 'Behringer', example: 'phantom power', manual: MAN, sources: SRC, dist: 22, center: [0, 1.7, 0], floor: 0,
  views: { all: { n: 'Overview', az: -14, el: 40, d: 21, t: [0, 1.5, .2] }, screen: { n: 'Display', az: 0, el: 26, d: 7.6, t: [(319.8 - CX) * U, 247.7 * U, zOf0(400.7)] }, left: { n: 'Left faders', az: 0, el: 60, d: 9.6, t: at(190, 370) }, center: { n: 'Center faders', az: 0, el: 60, d: 8, t: at(475, 370) }, right: { n: 'Right faders', az: 0, el: 60, d: 7.6, t: at(790, 350) }, strip: { n: 'Channel strip', az: 0, el: 62, d: 7, t: at(601, 126) }, custom: { n: 'Custom controls', az: 0, el: 62, d: 7.8, t: at(658, 370) }, rear: { n: 'Rear', az: 180, el: 4, d: 11.5, t: [0, 1.2, -2.6] }, },
  intro: 'A digital mixer with 24 motor faders and a 10-inch touch screen. Every part is explained from the manual.',
  start: { n: 'Pick a control', what: 'Drag to turn the console. Tap any knob, button, fader or socket to read what it does. New to mixers? Start with Select, then the 4-channel section, then the fader.' },
  groups: GROUPS.map(g => ({ zoom: 6, ...g })), controls: CONTROLS, menus: MENUS, tasks: TASKS, gaps: GAPS, build,
  modelNote: 'Shape, sizes and places come from Behringer’s dimension drawing. Labels, colors and what the displays show follow Behringer’s photos.',
  models: [
    { id: 'wing', n: 'WING', over: {} },
    { id: 'compact', n: 'WING Compact', over: { title: 'Behringer WING Compact', sources: SRC_C, groups: GROUPS_C.map(g => ({ zoom: 6, ...g })), controls: CONTROLS_C,
      dist: 17, center: [0, 1.8, 0], views: spots('compact', () => ({ all: { n: 'Overview', az: -20, el: 38, d: 17, t: [0, 1.9, .2] }, screen: { n: 'Display', az: 0, el: 26, d: 7.6, t: [(197.3 - CX) * U, 272.3 * U, zOf0(400.7)] }, left: { n: 'Faders', az: 0, el: 60, d: 9.4, t: at(185, 370) }, main: { n: 'Main fader section', az: 0, el: 62, d: 7.6, t: at(400, 370) }, mon: { n: 'USB and monitoring', az: 0, el: 62, d: 6, t: at(400, 120) }, rear: { n: 'Rear', az: 180, el: 4, d: 9.6, t: [0, 1.4, -2.6] } })),
      intro: 'The WING in a small size, with 12 motor faders and one main fader. It has 24 microphone inputs. Every part is explained from the manual.',
      start: { n: 'Pick a control', what: 'Drag to turn the console. Tap any knob, button, fader or socket to read what it does. New to mixers? Start with Select, then the fader, then the quick buttons on the right.' },
      modelNote: 'Behringer has no drawing of this model. Places are measured from its photos and scaled to the sizes in the manual.' } },
    { id: 'rack', n: 'WING Rack', over: { title: 'Behringer WING Rack', sources: SRC_R, groups: GROUPS_R.map(g => ({ zoom: 6, ...g })), controls: CONTROLS_R, menus: { ...MENUS, intro: MENUS.intro + ' On the rack, HOME first opens the Faders screen.' },
      dist: 15, center: [0, 1.2, 0], views: { all: { n: 'Overview', az: -28, el: 18, d: 14, t: [0, 1.1, .4] }, screen: { n: 'Display', az: 0, el: 4, d: 7, t: [-.75, 1.25, RACK.z * U] }, front: { n: 'Front controls', az: 0, el: 4, d: 6, t: [1.75, 1.25, RACK.z * U] }, rear: { n: 'Rear', az: 180, el: 4, d: 8.4, t: [0, 1.25, -2.2] } },
      intro: 'The WING for a 19-inch rack, without faders. It has the same touch screen and 24 microphone inputs. Every part is explained from the manual.',
      start: { n: 'Pick a control', what: 'Drag to turn the rack. Tap any knob, button or socket to read what it does. New to mixers? Start with the layer buttons, then the four knobs.' },
      modelNote: 'Behringer has no drawing of this model. Places are measured from its photos and scaled to the sizes in the manual.' } },
  ],
});
function zOf0(d) { return (D2 - d) * U; }
}

/* Behringer SC16-I, SC16-O and SC88: 3D models and the Guide() call. Text is in content.js.
   Places: Behringer's square-on front and rear photos (4762 px = 482.6 mm, a 19 inch rack front).
   Depth: solved from the two angled photos. All three boxes share one housing. */
{
const U = 1 / 40, K = 482.6 / 4762, H = 43.7, D = 141, CY = 5.7 + H / 2, ZF = D / 2;
function build(k, model) {
  const b = BehringerParts(k, U), { S, pl, metal, T, lin } = b, scene = k.scene, I = model == 'i', O = model == 'o'; b.light();
  const paint = (hex, sp = '#020202') => new T.MeshPhongMaterial({ color: lin(hex).multiplyScalar(.33), specular: sp, shininess: 12 });
  const body = paint('#474746'), W = '#e4e2da', BLU = '#3b528c', SK = { zoom: 6 }, FX = 2381, RX = 2357.5, CYP = 215.5;
  const Cx = Array.from({ length: 16 }, (_, i) => 415 + 241.2 * i), combos = Cx.map((x, i) => [x, 232]).filter((_, i) => I || (!O && i < 8)), males = Cx.map(x => [x, 232]).filter((_, i) => O || (!I && i > 7));
  const add = (m, x, y, z, ry = 0) => { m.position.set(x * U, y * U, z * U); m.rotation.y = ry; m.castShadow = m.receiveShadow = true; scene.add(m); return m; };
  const circle = (x, y, r) => { const p = new T.Path; p.absarc(x * U, y * U, r * U, 0, Math.PI * 2); return p; };
  const rect = (w, h) => b.shape([[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]]);

  /* housing: sleeve, front plate and rear plate with real openings for the XLR sockets */
  add(b.frame(438, H, D - 1, 1.5, .6, body), 0, CY, -ZF + .5);
  const plate = (cx, list) => { const s = rect(435.4, H - .6); list.forEach(([x, y, r]) => s.holes.push(circle((x - cx) * K, (CYP - y) * K, r))); return b.extrude(s, 2, body, .3); };
  const RC = 9.65, RM = 8.15;
  add(plate(FX, [...combos.map(p => [...p, RC]), ...males.map(p => [...p, RM])]), 0, CY, ZF - 2);
  add(plate(RX, [[2195, 235, RC], [2546, 235, RM]]), 0, CY, -ZF + 2, Math.PI);
  /* mounting ears: rounded where they meet the front */
  for (const s of [1, -1]) {
    const e = new T.Shape, x0 = 218.6 * s, x1 = 241.3 * s, h = H / 2, r = 3.2; const V = (x, y) => [x * U, y * U];
    e.moveTo(...V(x0, -h)); e.lineTo(...V(x1 - r * s, -h)); e.quadraticCurveTo(...V(x1, -h), ...V(x1, -h + r)); e.lineTo(...V(x1, h - r)); e.quadraticCurveTo(...V(x1, h), ...V(x1 - r * s, h)); e.lineTo(...V(x0, h)); e.closePath();
    for (const y of [15.65, -16.06]) e.holes.push(b.slot(232.9 * s, y, 9.9, 7.1));
    add(b.extrude(e, 2, body, .15), 0, CY, ZF + .1); const c = b.cyl(1.9, H, body); c.geometry.rotateX(-Math.PI / 2); add(c, 218.7 * s, CY - H / 2, ZF + .2);
  }
  { const fs = b.shape([[-7, -4.5], [-4.5, -7], [4.5, -7], [7, -4.5], [7, 4.5], [4.5, 7], [-4.5, 7], [-7, 4.5]]); for (const x of [-184, 184]) for (const z of [ZF - 12, -ZF + 12]) { const g = new T.Group(); const up = b.extrude(fs, 2.4, pl('#141414')), lo = k.mesh(new T.CylinderGeometry(7 * U, 4.6 * U, 3.3 * U, 8, 1).rotateY(Math.PI / 8), pl('#141414')); up.rotation.x = -Math.PI / 2; up.position.y = 3.3 * U; lo.position.y = 1.65 * U; g.add(up, lo); g.position.set(x * U, 0, z * U); scene.add(g); } }

  /* ---- printing helpers ---- */
  const TX = (L, a, x0, x1, y, z, c = W) => { const g = L.g; g.save(); g.font = `600 ${z * 1.32 * L.s}px ${b.FONT}`; g.translate(L.X(x0), L.Y(y)); g.scale((x1 - x0) * L.s / g.measureText(a).width, 1); g.fillStyle = c; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(a, 0, 0); g.strokeStyle = c; g.lineWidth = z * .05 * L.s; g.strokeText(a, 0, 0); g.restore(); };
  const chain = (L, x, y, s, c = W) => { const g = L.g, D = Math.PI / 180; g.save(); g.translate(L.X(x), L.Y(y)); g.scale(s * L.s, s * L.s); g.strokeStyle = c; g.lineWidth = 13; g.beginPath(); g.arc(-13, -34, 22, -35 * D, 120 * D, true); g.arc(18, 0, 21, 135 * D, -135 * D, true); g.arc(-13, 34, 22, -120 * D, 35 * D, true); g.stroke(); g.restore(); };
  const midi = (L, x, y, w, h) => { const g = L.g, c = W; g.fillStyle = c; for (const [a, t] of [[-w / 2, 0], [-w * .12, 0], [w * .27, 0]]) g.fillRect(L.X(x + a), L.Y(y - h / 2), w * .23 * L.s, h * L.s); g.fillRect(L.X(x - w / 2), L.Y(y - h / 2), w * L.s, h * .22 * L.s); };
  const tag = (L, a, x, y, w, h, z) => { L.area(x - w / 2, y - h / 2, x + w / 2, y + h / 2, W, 7); L.t(a, x, y + 1, z, '#30302f'); };
  const dc = (L, x0, x1, y) => { L.wire([[x0, y - 6], [x1, y - 6]], 4, W); const s = (x1 - x0) / 11; for (const i of [0, 4, 8]) L.wire([[x0 + s * i, y + 4], [x0 + s * (i + 3), y + 4]], 4, W); };
  const print = (p, x0, x1, f, y0 = 20, y1 = 420) => { p.print(x0, y0, x1, y1, 'rgba(0,0,0,0)', f, 110).material.transparent = true; };

  /* ---- parts ---- */
  const torx = (r = 2.5) => { const st = new T.Shape; for (let i = 0; i <= 72; i++) { const a = i / 72 * Math.PI * 2, q = r * (.47 + .08 * Math.cos(6 * a)) * U; i ? st.lineTo(Math.sin(a) * q, Math.cos(a) * q) : st.moveTo(Math.sin(a) * q, Math.cos(a) * q); } const d = new T.LatheGeometry([[r, 0], [r, .45], [r * .8, 1], [r * .45, 1.3], [0, 1.4]].map(p => new T.Vector2(Math.max(p[0], .001) * U, p[1] * U)), 28); d.rotateX(Math.PI / 2); return [{ ...S(b.ring(r + .22, r, .06, pl('#161616'))), flat: 1 }, { geo: d, mat: new T.MeshPhongMaterial({ color: lin('#4b4b4b').multiplyScalar(.33), specular: '#030303', shininess: 24, side: T.DoubleSide }) }, { ...S({ geometry: new T.ShapeGeometry(st), material: pl('#0c0c0c') }, 1.42), flat: 1 }]; };
  const well = (r, d, c) => { const g = new T.CylinderGeometry(r * U, r * U, d * U, 48, 1, true).rotateX(Math.PI / 2); g.translate(0, 0, -d / 2 * U); return [{ geo: g, mat: new T.MeshPhongMaterial({ color: lin(c).multiplyScalar(.33), specular: '#000', side: T.BackSide }), flat: 1 }, { ...S(k.mesh(new T.CircleGeometry(r * U, 40), pl(c)), -d), flat: 1 }]; };
  const arc = (r0, r1, a, d, m, up = Math.PI / 2, v = .1) => { const s = new T.Shape; s.absarc(0, 0, r1 * U, up - a, up + a); s.absarc(0, 0, r0 * U, up + a, up - a, true); s.closePath(); return b.extrude(s, d, m, v); };
  const pushTex = b.tex(400, 120, g => { g.font = `600 118px ${b.FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#4e4d49'; g.save(); g.translate(200, 66); g.scale(380 / g.measureText('PUSH').width, 1); g.fillText('PUSH', 0, 0); g.restore(); });
  const latch = round => { const m = metal(round ? '#8d8b84' : '#aaa79e', .5, .35), s = new T.Shape, V = (x, y) => [x * U, y * U]; const w = 5.15;
    s.moveTo(...V(-2.45, 10.4)); s.lineTo(...V(-2.45, round ? 11.6 : 12.4));
    if (round) { s.bezierCurveTo(...V(-3, 12.4), ...V(-5, 12.2), ...V(-w, 14.3)); s.bezierCurveTo(...V(-5, 16), ...V(-2.6, 16.9), ...V(0, 16.9)); s.bezierCurveTo(...V(2.6, 16.9), ...V(5, 16), ...V(w, 14.3)); s.bezierCurveTo(...V(5, 12.2), ...V(3, 12.4), ...V(2.45, 11.6)); }
    else { s.lineTo(...V(-3.7, 12.4)); s.quadraticCurveTo(...V(-w, 12.5), ...V(-w, 14)); s.lineTo(...V(-w, 15.6)); s.quadraticCurveTo(...V(-5.1, 17), ...V(-3.6, 17.5)); s.quadraticCurveTo(...V(0, 18.9), ...V(3.6, 17.5)); s.quadraticCurveTo(...V(5.1, 17), ...V(w, 15.6)); s.lineTo(...V(w, 14)); s.quadraticCurveTo(...V(w, 12.5), ...V(3.7, 12.4)); s.lineTo(...V(2.45, 12.4)); }
    s.lineTo(...V(2.45, 10.4)); s.closePath();
    return [S(b.extrude(s, .9, m, .2), 1.5), S(arc(9.6, 10.75, .47, .7, m), 1.45), { ink: 1, ...S({ geometry: new T.PlaneGeometry(8 * U, 2.4 * U), material: new T.MeshBasicMaterial({ transparent: true, map: pushTex }) }, 2.46, 0, round ? 14.4 : 15.2) }]; };
  const gap = r => ({ ...S(b.ring(r, r - 1.4, .06, pl('#0b0b0b'))), flat: 1 });
  const core = (r, c, z) => { const s = new T.Shape; s.absarc(0, 0, r * U, Math.PI / 2 + .37, Math.PI * 2.5 - .37); s.lineTo(2.75 * U, (r - 1) * U); s.lineTo(-2.75 * U, (r - 1) * U); s.closePath(); return S(b.extrude(s, 6, c, .25), z - 6); };
  const dots = (pts, z) => ({ ...S({ geometry: b.join(pts.map(([x, y, r]) => new T.CircleGeometry(r * U, 28).translate(x * U, y * U, 0))), material: pl('#050505') }, z), flat: 1 });
  const engr = b.tex(300, 300, g => { g.fillStyle = 'rgba(0,0,0,.42)'; g.font = `600 30px ${b.FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; [['2', 92, 183], ['1', 208, 183], ['3', 150, 238]].forEach(a => g.fillText(...a)); });
  const combo = [gap(11.05), S(b.ring(10.7, RC, 1.5, paint('#424242'))), ...well(RC, 6, '#0d0d0d'), core(7.6, paint('#434343'), .9), dots([[0, 0, 3.35], [-4.1, 0, 1.3], [4.1, 0, 1.3], [0, -4, 1.3]], .93), { ink: 1, ...S({ geometry: new T.PlaneGeometry(15 * U, 15 * U), material: new T.MeshBasicMaterial({ transparent: true, map: engr }) }, .94) }, ...latch(0)];
  const pin = () => { const g = new T.LatheGeometry([[0, 13], [.5, 12.8], [.82, 12.2], [.9, 11.6], [.9, 0]].reverse().map(p => new T.Vector2(p[0] * U, p[1] * U)), 18); g.rotateX(Math.PI / 2); return g; };
  const male = c => [gap(11.05), S(b.ring(10.7, RM, 1.5, paint(c || '#4d4d4d'))), ...well(RM, 14, c ? '#121824' : '#0e0e0e'), { ...S({ geometry: b.join([[-4, 0], [4, 0], [0, -4]].map(([x, y]) => pin().translate(x * U, y * U, 0))), material: metal('#e8dcae', .3) }, -13.6) }, S(arc(8, 8.45, .4, .5, metal('#d5d3cb', .35, .5)), 1.2), { ...S({ geometry: b.join([[7.1, .75], [7.1, -.75]].map(([x, y]) => b.box(1.7, .22, .1, pl('#000')).geometry.translate(x * U, y * U * 2.9, 0)).concat([[-7.1, .75], [-7.1, -.75]].map(([x, y]) => b.box(1.7, .22, .1, pl('#000')).geometry.translate(x * U, y * U * 2.9, 0)))), material: pl('#050505') }, -13.9), flat: 1 }];
  const female = [gap(11.05), S(b.ring(10.7, RC, 1.5, paint(BLU))), ...well(RC, 6, '#10141d'), core(7.6, paint('#3d558f'), .9), dots([[-4, 0, 1.25], [4, 0, 1.25], [0, -4, 1.25]], .93), ...latch(1)];
  const scr = p => [[p[0] - 98, p[1] - 97], [p[0] + 97, p[1] + 99]];
  const lamp = (p, id, x, y, c) => { p.many(id, [[x, y]], [S(b.cyl(2.08, .2, pl('#0c0c0c')))], SK); p.one(id, x, y, [{ geo: new T.SphereGeometry(1.95 * U, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2).rotateX(Math.PI / 2).scale(1, 1, .75).translate(0, 0, .2 * U), mat: new T.MeshBasicMaterial({ color: lin(c), toneMapped: false }), ink: 1 }], SK); p.lit(id, x, y, c, .1, .1, .4); };

  /* ---- front ---- */
  const f = b.panel(null, 'left', 4762 * K, 431 * K, K, 0, CY, ZF + .02);
  const nums = (L, a, e) => { for (let i = a; i < e; i++) { const out = O || (!I && i > 7); out ? tag(L, String(O ? i + 1 : i - 7), Cx[i] + 5, 388, 45, 30, 24) : L.t(String(i + 1), Cx[i] + 1, I ? 382 : 388, 25, W); } };
  print(f, 235, 2222, (g, L) => { nums(L, 0, 8); if (!O) TX(L, 'TRIAD', 303, 347, I ? 400 : 406, 11); });
  print(f, 2222, 4500, (g, L) => { nums(L, 8, 16); TX(L, 'BEHRINGER', 4167, 4462, 137, 40); TX(L, I ? 'SC16-I' : O ? 'SC16-O' : 'SC88', 4256, 4375, O ? 240 : 233, 26);
    chain(L, 4218, 381, .38); midi(L, 4315, 381, 33, 32); const x = 4412; g.strokeStyle = W; g.lineWidth = 4.5 * L.s; g.beginPath(); g.arc(L.X(x), L.Y(381), 17.5 * L.s, 0, 7); g.stroke(); L.wire([[x, 372], [x, 390]], 4.5, W); });
  if (I) print(f, 2180, 2265, (g, L) => TX(L, 'LINE', 2196, 2248, 382, 24), 360, 405);
  /* gaps at the ends of the front plate */
  for (const x of [243, 4519]) f.many(null, [[x, 215]], [{ ...S(b.box(.75, H - 1, .05, pl('#050505'))), flat: 1 }]);
  f.many(null, [[250, 48], [250, 388], [4512, 48], [4512, 388]], [{ ...S(b.box(1.4, .55, .05, pl('#050505'))), flat: 1 }]);
  if (!O) f.many(I ? 'mic' : 'mich', combos.slice(0, 8), combo, SK); if (I) f.many('line', combos.slice(8), combo, SK);
  if (males.length) f.many(O ? 'outs' : 'outh', males, male(), SK);
  f.many(null, Cx.flatMap(x => scr([x, 232])), torx());
  lamp(f, 'scled', 4218, 331, '#25f04a'); lamp(f, 'midiled', 4315, 331, '#25f04a'); lamp(f, 'pwr', 4412, 331, '#ffe01c');

  /* ---- rear ---- */
  const r = b.panel(null, 'right', 4715 * K, 431 * K, K, 0, CY, -ZF - .02);
  print(r, 235, 2015, (g, L) => {
    L.g.strokeStyle = W; const cy = 362; TX(L, '12V IN', 459, 535, 396, 21); dc(L, 541, 571, 397); TX(L, '2.5A', 578, 633, 396, 21);
    L.wire([[509, cy], [521, cy]], 3.4, W); L.wire([[527, cy], [535, cy]], 3.4, W); L.wire([[553, cy], [564, cy]], 3.4, W); L.wire([[570, cy], [582, cy]], 3.4, W); L.wire([[576, cy - 6], [576, cy + 6]], 3.4, W); L.dot(545, cy, 8, W); g.lineWidth = 3.4 * L.s; g.strokeStyle = W; g.beginPath(); g.arc(L.X(545), L.Y(cy), 12.5 * L.s, .75, 5.5); g.stroke();
    L.W = W; L.line(941, 272, 983, 297, 12, 4.5); L.wire([[952, 284.5], [972, 284.5]], 4.5, W);
    const v = x => L.wire([[x, 53], [x, 403]], 4, W); v(O ? 1352 : 1093); v(2010.5); const y = 398;
    if (O) { TX(L, 'ULTRANET', 1662, 1797, 64, 23); TX(L, 'ULTRANET', 1485, 1621, 149, 23); TX(L, '16 CH', 1519, 1586, 181, 23); TX(L, 'STAGECONNECT', 1708, 1911, 149, 23); TX(L, '16 CH', 1776, 1843, 181, 23); L.t('IN', 1553, y, 23, W); tag(L, 'OUT', 1810, y, 75, 30, 23); }
    else { TX(L, 'ULTRANET', 1529, 1664, 64, 23); TX(L, 'STAGECONNECT', 1454, 1658, 182, 23); TX(L, I ? 'ANALOG 16 IN' : 'ANALOG 8X8', I ? 1723 : 1731, I ? 1900 : 1891, 182, 23); I ? (TX(L, 'ON', 1151, 1188, 301, 23), TX(L, 'OFF', 1330, 1379, 301, 23)) : (TX(L, '8CH', 1136, 1188, 301, 23), TX(L, '16 CH', 1330, 1398, 301, 23));
      L.wire([[1259, 358], [1259, 384], [1263, 393], [1273, 398], [1511, 398]], 4, W); tag(L, '1', 1556, y, 43, 30, 23); tag(L, 'OUT', 1683, y, 75, 30, 23); tag(L, '2', 1811, y, 43, 30, 23); }
  });
  print(r, 2100, 4300, (g, L) => {
    chain(L, 2257, 64, .36); TX(L, 'STAGECONNECT', 2289, 2494, 64, 23); TX(L, 'CLIENT', 2148, 2240, 398, 23); TX(L, 'HOST', 2512, 2580, 398, 23); TX(L, '12V', 2479, 2520, 363, 21); dc(L, 2527, 2557, 364); TX(L, '18W', 2563, 2615, 363, 21);
    L.wire([[2732, 53], [2732, 403]], 4, W); O ? (midi(L, 2857, 64, 33, 32), TX(L, 'MIDI', 2889, 2943, 64, 23), tag(L, 'OUT', 2895, 398, 75, 30, 23)) : (midi(L, 2988, 64, 33, 32), TX(L, 'MIDI', 3021, 3074, 64, 23), L.t('IN', 2893, 398, 23, W), tag(L, 'OUT', 3150, 398, 75, 30, 23)); TX(L, 'BEHRINGER', 3611, 4103, 225, 62);
  });
  r.many(null, [[222, 218], [4493, 218]], [{ ...S(b.box(.8, 35, .05, pl('#050505'))), flat: 1 }]); r.many(null, [[227, 47], [227, 389], [4488, 47], [4488, 389]], [{ ...S(b.box(1.2, .6, .05, pl('#050505'))), flat: 1 }]);
  { const hx = Array.from({ length: 6 }, (_, i) => [Math.cos(i * Math.PI / 3 + Math.PI / 6) * 5.6, Math.sin(i * Math.PI / 3 + Math.PI / 6) * 5.6]); r.one('dc', 545, 273, [{ ...S(b.ring(6, 5, .06, pl('#222'))), flat: 1 }, S(b.extrude(b.shape(hx), 2.2, metal('#d2d2cf', .35, .5), .25)), S(b.ring(3.8, 2.85, 4.6, metal('#d6d6d3', .3))), S(b.cyl(2.85, 2.3, pl('#060606'))), S(b.cyl(.75, 3.8, metal('#b9b9b5', .35)))], SK); }
  { const rr = (w, h, q) => { const s = new T.Shape; w = w / 2 * U; h = h / 2 * U; q *= U * .97; s.moveTo(-w + q, -h); s.absarc(w - q, -h + q, q, -Math.PI / 2, 0); s.absarc(w - q, h - q, q, 0, Math.PI / 2); s.absarc(-w + q, h - q, q, Math.PI / 2, Math.PI); s.absarc(-w + q, -h + q, q, Math.PI, Math.PI * 1.5); return s; };
    r.one(O ? 'usbo' : 'usb', 962, 340, [{ ...S(b.extrude(rr(8.7, 2.9, 1.45), .15, metal('#8a8a88', .4, .7))), flat: 1 }, { ...S({ geometry: new T.ShapeGeometry(rr(8.1, 2.35, 1.17), 12), material: pl('#050505') }, .17), flat: 1 }, { ...S(b.box(5.2, .4, .08, pl('#6a6a6a')), .18), flat: 1 }], SK); }
  if (O) { r.one('unin', 1553, 288, b.rj45(0, 16, 14), SK); r.one('scout', 1810.5, 288, b.rj45(0, 16, 14), SK); }
  else { r.one(I ? 'un1' : 'un1h', 1553, 287.5, b.rj45(0, 16, 14), SK); r.one(I ? 'un2' : 'un2h', 1811, 287.5, b.rj45(0, 16, 14), SK);
    r.one(I ? 'sw' : 'swh', 1259, 301, [{ ...S(b.rbox(9.6, 4.6, .1, .4, pl('#040404'), .02)), flat: 1 }, { ...S(b.box(3.8, 3.6, .1, pl('#161616')), .08, 2.6), flat: 1 }, S(b.box(5, 4, 2, pl('#3a3a3a')), 0, -1.95), { ...S({ geometry: b.join(Array.from({ length: 8 }, (_, i) => b.box(.24, 3.9, .1, pl('#1f1f1f')).geometry.translate((-4.1 + i * .61) * U, 0, 0))), material: pl('#1c1c1c') }, 1.98), flat: 1 }], SK); }
  r.one('client', 2195, 235, female, SK); r.one(O ? 'hosto' : 'host', 2546, 235, male(BLU), SK); r.many(null, [...scr([2195, 235]), ...scr([2546, 235])], torx());
  const cut = (R, y) => { const s = new T.Shape, a = Math.asin(y / R); s.absarc(0, 0, R * U, -a, Math.PI + a); s.closePath(); return s; };
  const din = () => { const o = cut(8.75, 7.45); o.holes.push(circle(0, 0, 6.65)); const hs = [[-3.5, 0, -.6], [-2.45, -2.45, -.5], [0, -3.5, 0], [2.45, -2.45, .5], [3.5, 0, .6]]; return [{ ...S(b.cyl(8.75, .06, pl('#0a0a0a'))), flat: 1 }, S(b.extrude(o, .9, metal('#b7b7b1', .7, .25), .1)), { ...S(b.cyl(6.65, .1, pl('#070707'))), flat: 1 }, S(b.cyl(5.65, .7, pl('#3b3b3b'))), { ...S({ geometry: b.join(hs.flatMap(([x, y, a]) => [new T.CircleGeometry(.78 * U, 18).translate(x * U, y * U, 0), new T.PlaneGeometry(.55 * U, 3.6 * U).rotateZ(a).translate(x * U, y * U, 0)]).concat([new T.PlaneGeometry(2.8 * U, 1.9 * U).translate(0, 4.75 * U, 0)])), material: pl('#050505') }, .72), flat: 1 }]; };
  if (!O) r.one('din', 2893, 257, din(), SK); r.one(O ? 'douto' : 'dout', O ? 2893 : 3150, 257, din(), SK);

  /* ---- top seam and screws, side slots ---- */
  const t = b.panel(null, 'top', 438, D, 1, 0, CY + H / 2 + .02, 0);
  t.many(null, [[219, D - 12.1]], [{ ...S(b.box(434, .4, .05, pl('#0a0a0a'))), flat: 1 }]);
  t.many(null, [-185, 0, 185].map(x => [219 + x, D - 7.6]), [{ ...S(b.ring(2.9, 2.6, .05, pl('#0a0a0a'))), flat: 1 }, { ...S(b.cyl(2.6, .04, pl('#2e2e2e'))), flat: 1 }, { ...S(b.cyl(1.15, .08, pl('#080808'))), flat: 1 }], { z: .02 });
  for (const s of ['front', 'rear']) { const d = s == 'rear' ? 1 : -1, p = b.panel(null, s, D, H, 1, d * 219.02, CY, 0), X = z => d > 0 ? z : D - z; const v = [];
    for (let j = 0; j < 5; j++) for (let i = 0; i < 13; i++) v.push([X(111 - 6.25 * i), H / 2 - 12 + 6 * j]);
    p.many(null, v, [{ ...S({ geometry: new T.ShapeGeometry(new T.Shape(b.slot(0, 0, 3.6, 1.1).getPoints(8))).rotateZ(Math.PI / 2), material: pl('#070707') }), flat: 1 }], { z: .05 });
    p.many(null, [[X(132.4), H / 2 - 11.3], [X(132.4), H / 2 + 11.3]], [{ ...S(b.ring(2.9, 2.6, .05, pl('#0a0a0a'))), flat: 1 }, { ...S(b.cyl(2.6, .1, pl('#2e2e2e'))), flat: 1 }, { ...S(b.cyl(1.15, .12, pl('#080808'))), flat: 1 }]); }
}
const V = { all: { n: 'Front, angled', az: -28, el: 18, d: 17, t: [0, .6, 0] }, front: { n: 'Front', az: 0, el: 3, d: 13, t: [0, .69, 1.7] }, back: { n: 'Back', az: 180, el: 3, d: 13, t: [0, .69, -1.7] }, top: { n: 'Top', az: 0, el: 86, d: 14, t: [0, .6, 0] }, side: { n: 'Side', az: 90, el: 8, d: 7, t: [2, .6, 0] } };
Guide({
  title: 'Behringer SC16-I', maker: 'Behringer', example: 'send inputs to personal mixers', manual: MAN, sources: SRC.i, dist: 17, center: [0, .6, 0], floor: 0, views: V, start: START.i,
  groups: GROUPS.map(g => ({ zoom: 6, ...g })), controls: CONTROLS, menus: MENUS.i, tasks: TASKS, gaps: GAPS, unsure: UNSURE, build,
  modelNote: 'Places come from Behringer’s square-on photos. The depth is worked out from the angled photos.', intro: 'A stage box with 16 inputs for StageConnect. Every part is explained from the manual.',
  models: [
    { id: 'i', n: 'SC16-I' },
    { id: 'o', n: 'SC16-O', over: { title: 'Behringer SC16-O', example: 'use an Ultranet source', sources: SRC.o, start: START.o, menus: MENUS.o, intro: 'A stage box with 16 outputs for StageConnect. Every part is explained from the manual.' } },
    { id: 'h', n: 'SC88', over: { title: 'Behringer SC88', example: 'free up channels on the bus', sources: SRC.h, start: START.h, menus: MENUS.h, intro: 'A stage box with 8 inputs and 8 outputs for StageConnect. Every part is explained from the manual.' } },
  ],
});
}

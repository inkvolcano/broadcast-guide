/* 3D model of the Model 204, 205 and 206. Millimetres; x right, y up from the table, front towards +z.
   Rear measured in the rear photo of the user guide (page 5, 0.115 mm a pixel). Front, slope and print worked out from the angled photo on the same page, with the overall size of page 28. */
function STConsole3D(k, M) {
  const s = .085, T = k.T, H = STHW(k, s), { P } = { P: H }, { put, bx, rb, cy, pl, txt } = H, all = new T.Group; k.scene.add(all); all.position.y = -26 * s;
  const W = 109.2, F = 65, y0 = 1.1, hf = 23.6, top = 54, D = 130, ds = 85.6, L = Math.hypot(ds, top - y0 - hf), a = Math.atan2(top - y0 - hf, ds);
  /* bent cover: front, slope and top in one piece, with the overhang at the rear */
  { const prof = [], arc = (cx, cyy, r, a0, a1, n = 8) => { for (let i = 0; i <= n; i++) { const q = (a0 + (a1 - a0) * i / n) * Math.PI / 180; prof.push([cx + Math.cos(q) * r, cyy + Math.sin(q) * r]); } };
    /* x here = towards the front */ const ad = 90 - a * 180 / Math.PI, r = 4, t = r * Math.tan((90 - ad) * Math.PI / 360 + 0), h = y0 + hf; prof.push([0, y0 + 1]); { const k1 = Math.tan((ad) * Math.PI / 360) * r; arc(-r, h - k1, r, 0, ad); } prof.push([-ds, top]); prof.push([-D, top]); prof.push([-D, top - 1.2]); prof.push([-D + 2.4, top - 1.2]); prof.push([-D + 2.4, y0]); prof.push([-1, y0]);
    const g = pl(prof, W, H.CASE, .35); g.rotation.y = -Math.PI / 2; const q = new T.Group; put(q, g, W / 2, 0, F); k.part('case', q, { zoom: 14, at: [35 * s, 54 * s, -52 * s] }); all.add(q);
    /* side view x axis points to +z after the turn */ }
  const front = k.face(all, 'left', 0, 0, F * s), slope = new T.Group; slope.position.set(0, (y0 + hf) * s, F * s); slope.rotation.x = -(Math.PI / 2 - a); all.add(slope);
  /* front: tray edge and level controls */
  put(front, bx(103.4, .35, .1, H.HOLE), 0, y0 + 3.4, .02); for (const x of [-51.7, 51.7]) put(front, bx(.35, 3.4, .1, H.HOLE), x, y0 + 5, .02);
  for (const [id, x] of [['a', -41], ['b', -21.4], ['c', 40.3]]) { const g = H.pot(id); k.part('pot' + id, g, { zoom: 6 }); put(front, g, x, y0 + 14, 0); }
  /* printed panel on the slope: x, v = distance up the slope from the front edge */
  put(slope, rb(107.4, 81.4, .12, 2.6, H.LABEL), 0, 46, .02); const Z = .16, G = (x, y) => [x, y];
  txt(slope, 'STUDIO', 3, -22.3, 80.6, Z, { w: 700 }); txt(slope, 'TECHNOLOGIES', 3, -22.3, 77.6, Z, { w: 700 }); txt(slope, 'www.studio-tech.com', 1.9, -22.3, 74.6, Z); put(slope, P.text('Model ' + M, 5.2, { color: '#5cbf2a', w: 700 }), 33.5, 80.2, Z); txt(slope, 'Announcer’s Console', 2.5, 33, 75.8, Z, { w: 500 });
  H.stripes(slope, -53.4, 83.8, 11, 6.6, 2.65, 1.35, Z + .03);
  const y = 8.8, ln = (p, q, v = y) => H.line(slope, p, q, v, Z - .02); ln(-48, -43); ln(-38, -23.6); ln(-18.8, 2); ln(17.6, 38); ln(42.8, 47.8); txt(slope, 'A', 3, -40.6, y, Z); txt(slope, 'B', 3, -21.3, y, Z); txt(slope, 'PHONES', 3, 9.7, y, Z); txt(slope, 'C', 3, 40.5, y, Z);
  const cap = (key, id, x, w, h, v) => { const g = H.cap(key, w, h, 1); k.part(id, g, { press: .06, zoom: 6 }); H.lit(g); put(slope, g, x, v, .12); };
  if (M == 204) { H.box(slope, 29.6, 35.6, 5, -16.2, 48.2, Z - .02); H.box(slope, 29.6, 35.6, 5, 16.6, 48.2, Z - .02); txt(slope, 'MAIN', 2.9, -16.6, 61.7, Z); txt(slope, 'TALKBACK', 2.9, 16.4, 61.7, Z); cap('main', 'main', -15.8, 16.2, 17.4, 48.2); cap('tb1', 'talk', 17, 16.2, 17.4, 48.2); }
  else if (M == 205) { H.box(slope, 30.5, 34, 5, -25.9, 48.4, Z - .02); H.box(slope, 47.4, 33.6, 5, 18.3, 48.5, Z - .02); txt(slope, 'MAIN', 2.9, -25.5, 62, Z); txt(slope, 'TALKBACK', 2.9, 18.1, 62, Z); txt(slope, '1', 3, 9.3, 35.1, Z); txt(slope, '2', 3, 26.7, 35.1, Z); cap('main', 'main', -25.5, 16.2, 17.4, 48.2); cap('tb1', 'tb1', 9.5, 16.2, 17.4, 48.3); cap('tb2', 'tb2', 27.4, 16.2, 17.4, 48.3); }
  else { H.box(slope, 83, 33.4, 4.5, 1, 48.6, Z - .02); txt(slope, 'MAIN', 2.9, -25.8, 61.4, Z); txt(slope, 'TALKBACK', 2.9, 9.2, 61.4, Z); H.line(slope, -14.7, -.9, 61.4, Z - .02); H.line(slope, 19.3, 32.9, 61.4, Z - .02); [1, 2, 3].forEach(n => txt(slope, String(n), 3, -26.6 + n * 17.7, 35.1, Z)); ['main', 'tb1', 'tb2', 'tb3'].forEach((q, i) => cap(q, i ? 'talk' : 'main', -25.3 + i * 17.7, 16.4, 17.6, 49)); }
  /* rear: millimetres from the middle, seen from behind */
  const R = k.face(all, 'right', 0, 0, (F - D + 2.4) * s), X = p => (p - 477) * .1149, Y = p => (470 - p) * .1149, rp = (id, g, x, yy, q = {}) => { k.part(id, g, { zoom: 6, ...q }); put(R, g, X(x), Y(yy), 0); }, rt = (t, h, x, yy, al) => txt(R, t, h, X(x), Y(yy), .06, { align: al || 'center' });
  for (const [x, yy] of [[92, 70], [861, 68]]) put(R, H.phil(2.5), X(x), Y(yy), 0);
  rt('STUDIO TECHNOLOGIES, INC.', 2.7, 474, 50); rt('www.studio-tech.com', 2.4, 474, 79); rt('PoE ETHERNET', 2.6, 273, 127); rt('100BASE-TX', 2.6, 273, 155); rt('MIC OUT', 2.6, 474, 153); rt('MIC IN', 2.6, 674, 153); rt('PHONES', 2.6, 860, 238); rt('REMOTE', 2.4, 95, 272); rt('CONTROL', 2.4, 95, 299); rt('INPUTS', 2.4, 95, 326); rt('Dante', 3.6, 102, 190); rt('MADE IN USA', 1.9, 95, 438); rt('CE', 3.8, 865, 138); rt('LINK', 1.9, 210, 397); rt('ACT', 1.9, 210, 439); rt('SYS', 1.9, 275, 439); rt('SYNC', 1.9, 342, 439); rt('COMP', 1.9, 610, 439); rt('P48', 1.9, 741, 439);
  rp('eth', H.con('eth'), 274, 283); rp('micout', H.con('m3'), 474, 287); rp('micin', H.con('f3'), 674, 283); rp('phones', H.jackNut(), 861, 342); rp('remote', H.jackSmall(), 95, 373);
  for (const [id, l, x] of [['link', 'link', 209], ['sys', 'sys', 275], ['sync', 'sync', 342], ['comp', 'comp', 608], ['p48', 'p48', 741]]) rp(id, H.led(l), x, 415, { zoom: 5 });
  /* side screws, feet */
  for (const e of [1, -1]) { const f = k.face(all, e > 0 ? 'front' : 'rear', 0, 0, 0); f.rotation.set(0, e * Math.PI / 2, 0); f.position.set(e * W / 2 * s, 33.3 * s, (F - 54.2) * s); f.add(H.phil(2)); }
  for (const x of [-42, 42]) for (const z of [-52, 50]) { const f = k.mesh(new T.CylinderGeometry(5 * s, 4.6 * s, 1.3 * s, 32), H.BLACK); f.position.set(x * s, .6 * s, z * s); all.add(f); }
  H.done(all);
}

/* 3D model of the Autocue 22 inch talent feedback monitor P7009-0001. Millimetres, 1 mm = .022 units; x = right for the presenter, y = up with 0 = middle, z = towards the presenter with 0 = rear plate of the frame.
   Size: Technical Specifications (511 x 309 x 43 mm). Places: measured in the maker's photos P7009-0950_02 and _04 and P7009-0900_01 and _05 with tools/cam.py of autoscript-control-net; two photos agree within 3 mm.
   Below, r = distance from the left end seen from the rear, b = distance from the bottom edge, q = distance behind the rear plate */
function TALENTMON(k) {
  const T = k.T, s = .022, P = HDParts(k, s), { cy, rg, bx, rb, put, HOLE } = P, w = 511, h = 309, t = 16.5, dp = 26.5, all = new T.Group; k.scene.add(all);
  const BODY = P.dark('#1c2022', .6), LOW = P.dark('#171a1c', .66), INK = '#e6e9ea', GLASS = new T.MeshPhysicalMaterial({ color: '#07090b', roughness: .2, metalness: 0, clearcoat: .5, clearcoatRoughness: .15 }), X = r => w / 2 - r, Y = b => b - h / 2;
  const screw = (r = 2.5, m = P.dark('#3a4144', .4)) => { const g = new T.Group; g.add(rg(r + .4, r, .12, HOLE)); g.add(cy(r, .35, m)); put(g, bx(.55, r * 1.25, .1, HOLE), 0, 0, .36); put(g, bx(r * 1.25, .55, .1, HOLE), 0, 0, .36); return g; };
  /* frame and picture */
  { const c = [.2, 2.5], sw = 479, sh = 270.4; put(all, P.holed(P.shape(P.rr(w, h, .8)), [P.rr(sw, sh, .3, c[0], c[1]).reverse()], 2, BODY, .15), 0, 0, t - 2); put(all, rb(w, h, t - 2.2, .8, BODY, .1), 0, 0, 0); const g = new T.Group; g.add(rb(sw + 1, sh + 1, .5, .2, GLASS)); put(all, g, c[0], c[1], t - 2); k.part('screen', g, { zoom: 15, at: [-sw * .27 * s, sh * .15 * s, .6 * s] }); }
  { const g = new T.Group; g.add(rg(3, 2.5, .12, LOW)); g.add(cy(2.5, .1, P.ink('#050607'))); put(all, P.flat(g), w / 2 - 16.3, -h / 2 + 6.6, t); k.part('eye', g, { zoom: 5 }); }
  /* rear face: local x = to the right seen from the rear */
  const R = k.face(all, 'right', 0, 0, 0), rear = (o, r, b, q = 0) => { put(R, o, r - w / 2, Y(b), q); return o; };
  for (const [r, b] of [[11.6, 258], [11.6, 156], [11.6, 54], [92, 16], [257, 16], [422, 16], [499.6, 54], [499.6, 156], [499.6, 258], [92, 293], [257, 293], [422, 293]]) rear(screw(), r, b);
  const b0 = 84, b1 = 254.5, r0 = 72, r1 = 441, bc = (b0 + b1) / 2, rc = (r0 + r1) / 2;
  { const g = rb(r1 - r0, b1 - b0, dp, 1, BODY, .3); rear(g, rc, bc); k.part('box', g, { zoom: 12, at: [-60 * s, -20 * s, dp * s] }); }
  { const g = new T.Group; for (const x of [-50, 50]) for (const y of [-50, 50]) { put(g, rg(3, 2, .3, P.NI), x, y, 0); put(g, cy(2, .1, HOLE), x, y, 0); } rear(g, 258.4, 171.5, dp); k.part('vesa', g, { zoom: 8, at: [50 * s, 50 * s, .3 * s] }); }
  { const g = new T.Group; for (const x of [104, 411]) for (let i = -4; i <= 4; i++) for (let j = -4; j <= 4; j++) { const a = i * 3.7, b = j * 4.1 + (i % 2 ? 2 : 0); if (Math.hypot(a, b * .85) < 15.4) put(g, cy(1.05, .1, HOLE, { seg: 14 }), x - rc + a, b, 0); } rear(g, rc, 214, dp); k.part('spk', g, { zoom: 9, at: [(411 - rc) * s, 0, .1 * s] }); }

  /* bottom wall of the box: sockets. Local y = towards the presenter */
  const B = new T.Group; B.rotation.x = Math.PI / 2; B.position.y = Y(b0) * s; all.add(B); const on = (o, r, q, z = 0) => { put(B, o, X(r), -q, z); return o; }, part = (id, o, r, q) => { on(o, r, q); k.part(id, o, { zoom: 5.5 }); };
  part('sdi2out', P.bnc(13), 174.4, 14.4); part('sdi2in', P.bnc(13), 193.9, 14.4); part('sdi1out', P.bnc(13), 213.2, 14.4); part('sdi1in', P.bnc(13), 232.4, 14.4);
  { const g = new T.Group, u = new T.Group; u.add(rb(15.6, 7.8, .12, .8, HOLE)); u.add(P.holed(P.shape(P.rr(14.8, 7, .9)), [P.rr(13.2, 5.5, .5).reverse()], 1.6, P.CHR, .2)); put(u, rb(11.2, 1.8, 1.1, .2, P.WHT), 0, 1.3, .1); u.rotation.z = Math.PI / 2; g.add(u); part('usb', g, 249.8, 12); }
  const jack = () => { const g = new T.Group; g.add(rg(3.6, 1.9, 1, P.dark('#0f1112', .45))); g.add(cy(1.9, .1, HOLE)); return g; }; part('audio', jack(), 262.5, 10); part('dim', jack(), 274, 10); part('hdmi2', P.hdmi(), 293.1, 15.4); part('hdmi1', P.hdmi(), 315.3, 15.4);
  { const g = new T.Group; g.add(rb(8.8, 10.6, .9, .3, P.BLK)); put(g, rg(3.6, 2.9, .3, P.dark('#24282a', .5)), 0, 0, .9); put(g, cy(2.9, .08, HOLE), 0, 0, .9); put(g, cy(1, .9, P.NI), 0, 0, .95); part('dcin', g, 350.4, 13); }
  for (const r of [133, 383]) on(screw(2, P.NI), r, 6.5);
  /* names printed on the rear, just above the sockets */
  const tx = (a, r, x = 3) => { const o = P.text(a, x, { color: INK, w: 600 }); rear(o, r, b0 + 5.5, dp + .6); }; tx('SDI2/OUT', 172.4); tx('SDI2/IN', 193.4); tx('USB', 249.8); tx('AUO', 262.7); tx('DIM', 274.6); tx('HDMI', 292.8); tx('HDMI/IN', 314.6); tx('DC', 350.4);

  /* top wall of the box: buttons and light. The names stand upside down seen from the rear */
  const U = new T.Group; U.rotation.x = -Math.PI / 2; U.position.y = Y(b1) * s; all.add(U); const up = (o, r, q, z = 0) => { put(U, o, X(r), q, z); return o; }, CAP = P.dark('#0b0c0d', .5);
  [['onoff', 'ON'], ['left', '\u2212'], ['right', '+'], ['menu', 'MENU'], ['auto', 'AUTO']].forEach(([id, n], i) => { const r = 208 + i * 19.7, g = new T.Group, q = cy(3.1, 2.4, CAP, { seg: 40, top: 2.8 }); g.add(cy(3.5, .1, HOLE)); g.add(q); up(g, r, 14.5); k.part(id, g, { zoom: 5 }); k.screens.push(S => { q.position.z = (S.key == id ? -1.3 : 0) * s; }); up(P.text(n, 2.7, { color: INK, w: 600 }), r, 7, .6); });
  { const g = new T.Group, m = P.flat(cy(1.5, .5, P.ink('#35d56c'), { seg: 24 })); g.add(cy(1.9, .1, HOLE)); g.add(m); up(g, 306.5, 14.5); k.part('led', g, { zoom: 5 }); k.screens.push(S => m.material.color.copy(P.C(S.on === false ? '#3c4043' : S.standby ? '#ff3a2c' : '#35d56c'))); }
  for (const r of [124, 374]) up(screw(2), r, 4);
  for (const e of [-1, 1]) for (const r of [33, 256, 477]) { const f = k.face(all, e > 0 ? 'top' : 'left', 0, e > 0 ? h / 2 * s : 0, 0); if (e < 0) { all.remove(f); const g = new T.Group; g.rotation.x = Math.PI / 2; g.position.y = -h / 2 * s; all.add(g); put(g, screw(), X(r), 8.2, 0); } else put(f, screw(), X(r), -8.2, 0); }
  /* ends: screws of the frame, and air holes, screws and two studs on the end walls of the box */
  for (const e of [-1, 1]) { const f = k.face(all, e < 0 ? 'front' : 'rear', e * w / 2 * s, 0, 0); for (const y of [255, 154.5, 53.5]) put(f, screw(), -e * 7.5, Y(y), 0);
    const g = k.face(all, e < 0 ? 'front' : 'rear', (e < 0 ? X(r1) : X(r0)) * s, 0, 0), D = (o, y, q) => put(g, o, e * q, Y(h - y), 0); for (const y of [76.4, 193.6]) { D(screw(1.9, P.NI), y, 7.5); } D(rg(2.2, 1.1, .5, P.NI), 129.2, 16.8); D(rg(2.7, 1.4, .5, P.NI), 137.2, 13.9); for (const y0 of [93.4, 153]) for (let i = 0; i < 8; i++) for (const q of [7.1, 11.1, 15.1]) D(cy(1.05, .1, HOLE, { seg: 14 }), y0 + i * 3.97, q); }
  P.backlight(k.scene); P.finish(all);
}

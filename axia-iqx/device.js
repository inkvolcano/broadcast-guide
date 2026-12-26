/* Axia iQx: 3D model and the Guide() call. Texts are in content.js, web pages in web.js, shared 3D parts come from ../allen-heath-sq/parts.js.
   Sizes and places: scale drawing on page 57 of the manual (518.55 mm wide, 463.29 mm deep, 111.35 mm high). px = pixels in that drawing at 300 dpi.
   Prints, colors and the overbridge front: pages 9, 12 and 14 and the maker's photos. Underside: the maker's photo from below.
   x = mm from the center, d = mm from the front, h = mm above the table. */
{
function build(k) {
  const U = 1 / 60, P = Parts(k, U), { T, S, many, pl, satin, metal, rb, bx, cy, pt, rg, sheet, keys, nil } = P, scene = k.scene, M = .3696; P.light();
  const { ext, face, rear, yOf, zOf } = P.space(232), body = satin('#33363a', '#080808', 8), dark = satin('#1b1d1f', '#101010', 12), BLK = '#17191b';
  /* ---------- body ---------- */
  const TOP = [[1, 9.8], [8, 18.5], [19, 29.5], [33, 38], [44, 41.8], [55.2, 43.4], [411.9, 61.5], [424, 61], [437, 57.4], [450, 50], [463, 39]];
  ext([...TOP, [431, 22], [20, 22]], body, -217.8, 217.8);
  ext([[1, 9.8], [20, 22], [33, 22], [24, 3], [9, 3]], body, -217.8, 217.8); ext([[463, 39], [431, 4], [419, 4], [431, 24]], body, -217.8, 217.8);
  const hTop = d => 43.4 + .05074 * (d - 55.2);
  /* side cheeks: rounded shoulder that gets narrower to the front */
  for (const s of [-1, 1]) {
    const xo = d => d < 8 ? 240 + d * .7 : d < 57 ? 245.6 + (d - 8) * .165 : d < 414 ? 253.7 + (d - 57) * .0157 : 259.3 - Math.max(0, d - 440) ** 2 * .02;
    const O = [...TOP, [431, 3], [9, 3]], n = O.length, N = 9, ROW = [];
    for (let j = 0; j <= N; j++) { const a = j / N * Math.PI / 2, off = 26 * (1 - Math.cos(a)); ROW.push(O.map(([d, h], i) => { const X = 218.3 + (xo(d) - 218.3) * Math.sin(a); if (i >= 11) return [X, d + (i == 11 ? -off * .5 : off * .5), h]; const A = O[Math.max(0, i - 1)], B = O[Math.min(10, i + 1)], l = Math.hypot(B[0] - A[0], B[1] - A[1]); const q = Math.min(1, .25 + h / 60); return [X, d + (B[1] - A[1]) / l * off * q, h - (B[0] - A[0]) / l * off * q]; })); }
    const v = [], ix = []; ROW.forEach(r => r.forEach(([x, d, h]) => v.push(s * x * U, yOf(Math.max(3, h)), zOf(d)))); for (let j = 0; j < N; j++) for (let i = 0; i < n; i++) { const a = j * n + i, b = j * n + (i + 1) % n, c = a + n, e = b + n; ix.push(a, b, c, b, e, c); }
    const c0 = v.length / 3, L = ROW[N]; v.push(s * 252 * U, yOf(26), zOf(232)); for (let i = 0; i < n; i++) ix.push(N * n + i, N * n + (i + 1) % n, c0);
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.setIndex(ix); g.computeVertexNormals(); const m = new T.Mesh(g, body); m.castShadow = m.receiveShadow = true; scene.add(m);
    ext([[56, hTop(56) + .1], [410, hTop(410) + .1], [410, hTop(410) - 1], [56, hTop(56) - 1]], dark, s * 218 - .5, s * 218 + .5);
  }
  /* ---------- metal panel ---------- */
  const F = face(57, hTop(57), 366.6, hTop(366.6)), X = p => (p - 851.5) * M, Y = p => (1027 - p) * M, q = L => L.map(([x, y]) => [X(x), Y(y)]), alu = metal('#c9ccce', .42, .55), CH = Array.from({ length: 8 }, (_, i) => 356.5 + i * 110);
  k.put(F, rb(431.2, 309.8, 1.4, .8, alu, .3), 0, 154.9 * U, 0);
  const I = '#3c4145', at = (dx, y) => CH.map(x => [x + dx, y]);
  const print = p => { p.fill('#d3d6d8', -216, -1, 216, 311); const t = (s, x, y, h = 1.75, al = 'center', w = 'normal') => p.text(s, X(x), Y(y), h, I, al, w), ln = (w, ...a) => p.line(I, w, ...q(a));
    for (const x of [...CH.map(x => x - 55), CH[7] + 55]) ln(.45, [x, 232], [x, 968]); ln(.45, [1401, 232], [1401, 968]);
    for (const x of CH) { t('OPTIONS', x, 275.5, 1.6); t('PGM 1', x - 24, 323, 1.45); t('PGM 2', x + 24, 323, 1.45); t('PGM 3', x - 24, 371, 1.45); t('PHONE +', x + 24, 371, 1.45);
      p.round('#dfe2e4', X(x - 15), Y(746), X(x + 15), Y(391), 5.4); p.box('#a2a7ab', X(x - 15), Y(746), X(x + 15), Y(391), 5.4, .3);
      for (const [s, y] of [['0', 437], ['10', 493], ['20', 544], ['30', 590], ['50', 634], ['70', 672], ['∞', 701]]) { ln(y == 493 ? 1.1 : .4, [x - 39, y], [x - 20, y]); p.text('- ' + s, X(x + 25), Y(y), 1.8, I, 'left', 'normal'); }
      t('SOFT', x - 24, 866, 1.45); t('PREVIEW', x + 24, 866, 1.45); ln(.35, [x - 24, 820], [x - 24, 831]); }
    t('OPTIONS', 1236, 277.5); t('EVENT TIMER', 1346, 277.5); t('METER', 1212, 323, 1.6); t('CLOCK', 1260, 323, 1.6); t('RESET', 1322, 323, 1.6); t('RUN - STOP', 1370, 323, 1.6); [...'ABCD'].forEach((s, i) => t(s, 1321.5 + i * 16.3, 352, 1.5)); ln(.35, [1346, 367], [1346, 379]); t('RECORD', 1236, 418, 1.6); t('PROFILE', 1346, 418, 1.6);
    ln(.55, [1203, 440], [1381, 440]); ln(.55, [1203, 646], [1381, 646]); t('STUDIO', 1346, 459, 1.7); ln(.35, [1355, 523], [1360, 540], [1360, 558]); t('TALK TO', 1222, 564, 1.6); t('BACKFEEDS', 1222, 605, 1.6); t('TALK TO', 1360, 564, 1.6); t('STUDIO', 1360, 605, 1.6);
    for (const [s, x, y] of [['PGM 1', 1212, 796], ['PGM 2', 1260, 796], ['PGM 3', 1212, 844], ['PHONE +', 1260, 844], ['EXT 1', 1212, 893], ['EXT 2', 1260, 893]]) t(s, x, y, 1.6);
    spk(p, X(1323), Y(762), .75, I); t('PREVIEW', 1351, 762, 1.7); ln(.35, [1346, 828], [1346, 844]); t('PREVIEW IN', 1346, 850, 1.55); t('HEADPHONES', 1346, 893, 1.55); ln(.35, [1346, 898], [1346, 912]); p.box(I, X(1207) - .9, Y(975) - 1.1, X(1207) + .9, Y(975) + 1.1, .2, .35); p.dot(I, X(1207), Y(975) - .2, .5); t('MONITORS', 1240, 975, 1.7); hp(p, X(1312), Y(975), .75, I); t('HEADPHONES', 1351, 975, 1.7);
    axia(p, X(1291), Y(243), 21, '#26292c'); };
  /* small drawings on the keys and the panel */
  function spk(p, x, y, z, c) { p.poly(c, [x - 2 * z, y - .8 * z], [x - 1 * z, y - .8 * z], [x + .3 * z, y - 1.9 * z], [x + .3 * z, y + 1.9 * z], [x - 1 * z, y + .8 * z], [x - 2 * z, y + .8 * z]); const g = p.g; g.strokeStyle = c; g.lineWidth = .45 * z; for (const r of [1.3, 2.2]) { g.beginPath(); g.arc(p.X(x), p.Y(y), r * z, -.9, .9); g.stroke(); } }
  function hp(p, x, y, z, c) { const g = p.g; g.strokeStyle = c; g.lineWidth = .5 * z; g.beginPath(); g.arc(p.X(x), p.Y(y - .2 * z), 2 * z, Math.PI, 0); g.stroke(); p.fill(c, x - 2.5 * z, y - 2 * z, x - 1.3 * z, y); p.fill(c, x + 1.3 * z, y - 2 * z, x + 2.5 * z, y); }
  function axia(p, x, y, w, c) { const z = w / 21; p.dot(c, x - 7.4 * z, y, 3.1 * z); p.poly(p.bg || '#d3d6d8', [x - 7.4 * z, y + 2 * z], [x - 5.2 * z, y - 1.6 * z], [x - 6.4 * z, y - 1.6 * z], [x - 7.4 * z, y + .2 * z], [x - 8.4 * z, y - 1.6 * z], [x - 9.6 * z, y - 1.6 * z]); p.text('AXIA', x + 3.2 * z, y - .5 * z, 3 * z, c, 'center', 'bold', 13 * z); }
  sheet(F, -215, .4, 0, 309.4, 12.5, print, { z: 1.75, g: .95 }); sheet(F, 0, .4, 215, 309.4, 12.5, print, { z: 1.75, g: .95 });
  const Z = 1.8; many(F, null, q([[288, 208], [851, 208], [1415, 208], [288, 608], [1415, 608], [288, 1008], [851, 1008], [1415, 1008]]), P.screw(3.3, '#2b2d2f'), { z: Z }); many(F, null, q([...at(0, 406), ...at(0, 731)]), P.screw(2.2, '#2b2d2f'), { z: Z });

  /* ---------- keys ---------- */
  const OFFC = '#c6d0d4', AMB = { c: '#f0b07c', l: '#ffb878' }, RED = { c: '#ee8f8c', l: '#ff8f8a' }, col = f => (i, s) => { const c = f(i, s); return c ? { ...c, on: true } : { c: OFFC, on: false }; }, key = (id, L, f, w = 10.4, h = 10.4, o = {}) => { many(F, null, q(L), [S(rb(w + 1, h + 1, .25, 1.4, pl('#8d9498')))], { z: Z }); keys(F, id, q(L), 'rect', w, h, col(f), { z: Z + .15, h: 2.6, r: 1.3, nolens: 1, ...o }); };
  const PG = CH.flatMap(x => [[x - 24, 301], [x + 24, 301], [x - 24, 349], [x + 24, 349]]), pgOn = [[0], [1], [2], [3], [0, 1], [0, 1], [0], [0]];
  key('pgm', PG, i => pgOn[i >> 2].includes(i % 4) && AMB); key('soft', at(-24, 846), () => 0); key('preview', at(24, 846), () => 0);
  key('meter', [[1212, 301]], (i, s) => s.scr == 'sys' && AMB); key('clock', [[1260, 301]], () => AMB); key('timer', [[1322, 301], [1370, 301]], () => 0); key('record', [[1236, 395]], () => 0); key('profile', [[1346, 395]], () => 0); key('talkback', [[1222, 584]], () => 0); key('talkstudio', [[1360, 584]], () => 0);
  const MS = [[1212, 773], [1260, 773], [1212, 821], [1260, 821], [1212, 870], [1260, 870]]; key('monsel', MS, i => i == 0 && RED); key('prevhp', [[1346, 870]], () => 0);
  many(F, 'profled', q([0, 1, 2, 3].map(i => [1321.5 + i * 16.3, 361])), P.LED('#38403a', 1), { z: Z });
  /* ON and OFF on their black holder */
  many(F, null, q(at(0, 941)), [S(rb(28, 32.4, 3.4, 1.2, pl(BLK), .5))], { z: Z }); keys(F, 'on', q(at(0, 913)), 'rect', 18.8, 18.4, col(i => i == 0 && RED), { z: Z + 3, h: 5.4, r: 2, nolens: 1 }); keys(F, 'off', q(at(0, 969)), 'rect', 18.8, 18.4, col(i => i > 0 && AMB), { z: Z + 3, h: 5.4, r: 2, nolens: 1 });
  const KT = p => { const g = p.g, c = '#2d3134', num = (x, y, s) => p.text(s, X(x), Y(y), 3.6, c), ph = (x, y) => { x = X(x); y = Y(y); g.strokeStyle = c; g.lineWidth = 1.2; g.beginPath(); g.moveTo(p.X(x - .6), p.Y(y + 2.8)); g.quadraticCurveTo(p.X(x - 4.4), p.Y(y), p.X(x - .2), p.Y(y - 2.9)); g.stroke(); p.dot(c, x - .7, y + 2.5, .95); p.dot(c, x - .3, y - 2.6, .95); p.ring(c, x + 2.1, y - 1.6, 1.1, .5); };
    PG.forEach(([x, y], i) => i % 4 == 3 ? ph(x, y) : num(x, y, String(i % 4 + 1))); [[1212, 773, '1'], [1260, 773, '2'], [1212, 821, '3']].forEach(a => num(...a)); ph(1260, 821); at(24, 846).forEach(([x, y]) => spk(p, X(x), Y(y), 1.35, c));
    { const x = X(1212), y = Y(301); g.strokeStyle = c; g.lineWidth = .8; g.beginPath(); g.arc(p.X(x), p.Y(y - 2.6), 4, Math.PI * 1.2, Math.PI * 1.8); g.stroke(); p.line(c, .7, [x, y - 2.8], [x, y + 2.2]); }
    { const x = X(1260), y = Y(301); p.ring(c, x, y, 2.9, .8); p.line(c, .7, [x, y + 2], [x, y], [x + 1.7, y]); } p.text('Ø', X(1322), Y(301), 4, c); { const x = X(1370), y = Y(301); p.poly(c, [x - 1.6, y + 2.3], [x + 2.2, y], [x - 1.6, y - 2.3]); }
    p.ring(c, X(1236), Y(395), 2, .9); for (const u of [-1.6, 0, 1.6]) p.fill(c, X(1346) - 2.4, Y(395) + u - .4, X(1346) + 2.4, Y(395) + u + .4);
    for (const u of [1222, 1360]) { const x = X(u), y = Y(584); p.line(c, 1.5, [x - 3, y - .5], [x + 2.4, y + 2.2]); p.dot(c, x + 2, y + 2, 1.3); p.line(c, .7, [x, y + .8], [x, y - 3]); }
    for (const [u, s] of [[1212, '1'], [1260, '2']]) { const x = X(u), y = Y(870); p.line(c, .9, [x - 2.7, y + .6], [x - 1.4, y - 1.2], [x + .7, y + 2.8]); p.text(s, x + 1.8, y - 1.4, 2.3, c); } hp(p, X(1346), Y(870), 1.35, c); };
  const lab = (x0, y0, x1, y1, f, z) => { const m = sheet(F, x0, y0, x1, y1, 14, f, { alpha: 1, z, g: 1 }); m.raycast = () => {}; }; lab(-215, Y(380), 215, Y(285), KT, Z + 3.05); lab(-215, Y(885), 215, Y(755), KT, Z + 3.05); lab(X(1195), Y(600), X(1385), Y(380), KT, Z + 3.05);
  lab(-215, Y(990), X(1195), Y(890), p => at(0, 913).forEach(([x], i) => { p.text('ON', X(x), Y(913), 3.2, '#4a4e50'); p.text('OFF', X(x), Y(969), 3.2, '#4a4e50'); }), Z + 8.75);

  /* ---------- knobs, faders ---------- */
  const kn = satin('#232527', '#3a3a3a', 24), knob = () => [S(P.lathe([[0, 3.2], [8.2, 3.2], [10.4, 1.6], [10.5, 0], [0, 0]], kn)), S(P.lathe([[0, 17], [5.4, 17], [6.7, 16], [7.3, 3]], kn))];
  const kb = (id, L) => many(F, id, q(L), knob(), { z: Z, turn: 1 }); kb('option', at(0, 241)); kb('studioknob', [[1346, 494]]); kb('previewknob', [[1346, 797]]); kb('crknob', [[1236, 940]]); kb('hpknob', [[1346, 940]]);
  many(F, null, q(at(0, 567.5)), [S(rb(4, 111, .3, 1.9, nil))], { z: Z + .1 });
  /* cap: raised ends with a hollow in the middle, as in the side drawing */
  const cs = new T.Shape([[-13.5, 1.6], [13.5, 1.6], [13.5, 6.6], [9.4, 9.6], [6.2, 8.4], [3, 7.2], [-3, 7.2], [-6.2, 8.4], [-9.4, 9.6], [-13.5, 6.6]].map(p => new T.Vector2(p[0] * U, p[1] * U))), cgeo = new T.ExtrudeGeometry(cs, { depth: 11 * U, bevelEnabled: true, bevelSize: .8 * U, bevelThickness: .8 * U, bevelSegments: 3 }); cgeo.translate(0, 0, -5.5 * U);
  { const a = cgeo.attributes.position; for (let i = 0; i < a.count; i++) { const u = a.getX(i), v = a.getY(i), w = a.getZ(i); a.setXYZ(i, w, u, v); } cgeo.computeVertexNormals(); } const cg = new T.Mesh(cgeo, satin('#1d1f21', '#060606', 6));
  many(F, 'fader', q(at(0, 493)), [S(cg)], { z: Z, press: 0 });

  /* ---------- displays ---------- */
  const NM = ['Live_Op', 'PHONE1', 'PHONE2', '2018', 'Multi 1', 'vmix', 'TONE', '1402 PC'], disp = (id, x, y, f) => { const g = new T.Group(); g.add(rb(24.2, 21.4, 1.3, 1.6, pl('#0b0c0c'), .3)); k.put(g, k.screen(20.5 * U, 16 * U, 512, (c, w, h, s) => { c.setTransform(1, 0, 0, 1, 0, 0); f(c, w, h, s || {}); }), 0, .8 * U, 1.7 * U); k.put(F, g, X(x) * U, Y(y) * U, Z * U); return g; };
  { const g = new T.Group(); CH.forEach((x, i) => { const d = disp(0, x, 792, (c, w, h) => OLED.name(c, w, h, NM[i])); F.remove(d); g.add(d); }); k.put(F, g, 0, 0, 0); const o = new T.Group(), rest = new T.Group(), a = g.children[0]; g.remove(a); k.put(F, o, a.position.x, a.position.y, a.position.z); a.position.set(0, 0, 0); o.add(a); k.part('chdisp', o, { press: 0, zoom: 3 }); k.part('chdisp', g, { press: 0, zoom: 3 }); }
  k.part('studiodisp', disp(0, 1291, 584, (c, w, h, s) => s.scr == 'sys' && s.o ? OLED.list(c, w, h, s.o) : OLED.name(c, w, h, 'PGM 1', 'STUDIO MON')), { press: 0, zoom: 3 }); k.part('crdisp', disp(0, 1291, 708, (c, w, h) => OLED.name(c, w, h, 'PGM 1', 'C/R MONITOR')), { press: 0, zoom: 3 });

  /* ---------- overbridge ---------- */
  const OB = [[411, 69.4], [424, 111.3], [427, 111], [444, 102.7], [463.3, 89], [476, 75], [484.5, 65.3], [467.4, 44.7], [463, 47], [447.4, 59], [431.6, 67], [420, 69.4]]; ext(OB, body, -222, 222); for (const s of [-1, 1]) ext(OB.map(([d, h]) => [d - (d < 425 ? .8 : 0), h]), body, s > 0 ? 220 : -229.5, s > 0 ? 229.5 : -220, 2.4);
  for (const x of [-190, 190]) ext([[416, 60], [416, 70], [426, 69], [446, 60], [462, 47], [455, 40], [440, 54]], dark, x - 14, x + 14);
  const O = face(410.7, 69.4, 423.7, 111.3); const gr = p => { p.bg = '#08090a'; p.fill('#08090a', -230, -5, 230, 60); p.box('#6b7074', -217, 3.4, 217, 40.4, 1, .5); for (const a of [-69.5, 69.5]) for (let y = 9.5; y < 36; y += 2.1) p.line('#3c4043', .5, [a - 25, y], [a + 25, y]); axia(p, -198, 22, 27, '#f2f2f2'); p.text('iQ', 194, 21, 12, '#f2f2f2', 'center', 'italic bold'); p.text('x', 206.5, 27, 7, '#f2f2f2', 'center', 'italic bold'); for (const x of [-138.7, 0, 138.7]) p.box('#7d8387', x - 41, 6.5, x + 41, 37.4, .8, .7); };
  k.put(O, rb(441, 41.6, 1, 1, pl('#08090a'), .2), 0, 21.9 * U, 0); sheet(O, -219, 1.6, 219, 42.2, 9.3, gr, { z: 1.25, g: 1.6 });
  const bar = (c, w, h, l, nm) => { c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = '#050603'; c.fillRect(0, 0, w, h); const Yc = OLED.Y; for (const [y, v] of [[.1, .74], [.5, .7]]) for (let i = 0; i < 46; i++) { c.fillStyle = i / 46 < v ? Yc : '#2c2f10'; c.fillRect(w * (.09 + i * .018), h * y, w * .012, h * .16); } OLED.line(c, 'L', w * .045, h * .18, h * .15, w * .05, Yc, 'center'); OLED.line(c, 'R', w * .045, h * .58, h * .15, w * .05, Yc, 'center'); OLED.line(c, nm, w / 2, h * .87, h * .17, w * .7, Yc, 'center'); };
  const od = (id, x, f) => { const g = new T.Group(); g.add(k.screen(74 * U, 25 * U, 900, f)); k.put(O, g, x * U, 22 * U, 1.7 * U); k.part(id, g, { press: 0, zoom: 4 }); };
  od('meterA', -138.7, (c, w, h) => bar(c, w, h, 0, 'PROGRAM 1')); od('meterB', 0, (c, w, h) => bar(c, w, h, 0, 'PROGRAM 2'));
  od('clockdisp', 138.7, (c, w, h) => { c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = '#050603'; c.fillRect(0, 0, w, h); const L = OLED.line, y = OLED.Y; L(c, 'CLOCK', w * .26, h * .14, h * .15, w * .3, y, 'center'); L(c, 'TIMER', w * .76, h * .14, h * .15, w * .3, y, 'center'); L(c, '--:--', w * .26, h * .5, h * .34, w * .42, y, 'center'); L(c, '00:00', w * .76, h * .5, h * .34, w * .42, y, 'center'); });

  /* ---------- underside ---------- */
  const B = k.group(scene, 0, yOf(21.8), zOf(0)); B.rotation.x = Math.PI / 2; const b = L => L.map(([x, d]) => [x, -d]), box = satin('#26292b', '#0a0a0a', 8), HB = 19;
  k.put(B, bx(380, 330, .4, box), 0, -250 * U, .1 * U); k.put(B, pt(b([[-170, 229], [165, 229], [165, 363], [-13, 363], [-13, 301], [-170, 301]]), HB, box, .4), 0, 0, .3 * U);
  many(B, null, b([[-154, 242], [-162, 290], [-91, 262], [-54, 250], [18, 262], [34, 242], [-177, 90], [-92, 90], [-4, 90], [82, 90], [169, 90]]).map(([x, y]) => [x, y]), P.screw(2.4, '#b9bcbe'), { z: .6 }); many(B, null, b([[-154, 242], [-162, 290], [-91, 262], [-54, 250], [18, 262], [34, 242]]), P.screw(2.2, '#8b8f92'), { z: HB + .4 });
  many(B, null, b([113, 212, 285, 381].flatMap(d => [[-201, d], [201, d]])), [S(cy(8, .6, nil)), ...P.screw(4, '#4a4d50')], { z: .3 }); many(B, null, b([[-205, 32], [205, 32], [-205, 408], [205, 408]]), [S(rb(22, 26, 18, 3, body, 1)), S(cy(4.6, 19.2, nil))], { z: .2 });
  many(B, null, b([[-140, 416], [126, 409]]), [S(rb(48, 20, 1.4, 5, nil))], { z: .4 });
  const R = rear(301.4, 21.8 - HB / 2 - .6), sock = P.rj(15, 12.6); many(R, 'uplink', [[148, 0]], sock, { z: .1, press: 0 }); many(R, 'ioport', [[122, 0]], P.rj(15, 12.6), { z: .1, press: 0 });
  const din = [S(cy(7, .5, pl('#0a0a0a'))), S(rg(6.4, 5.2, 1.6, pl('#1c1d1f', 1.2))), ...[[-2, 2], [2, 2], [-2, -2], [2, -2]].map(([x, y]) => S(cy(1, 1.4, P.gold), null, .3, x, y)), ...[[-8.4, 6], [8.4, -6]].map(([x, y]) => S(cy(1.9, 1.2, metal('#c9ccce', .3)), null, .2, x, y))]; many(R, 'power', [[98, 0], [76, 0]], din, { z: .1, press: 0 });
  { const g = k.group(scene, -13.5 * U, yOf(21.8 - HB / 2 - .6), zOf(332)); g.rotation.y = -Math.PI / 2; many(g, 'expansion', [[-16, 0], [12, 0]], [S(rb(17, 11.5, 3.4, 1, pl('#e4e6e4', 1.3), .4)), S(rb(11, 5, 3.7, .6, pl('#6d7072'))), S(rb(6, 4, 5, .8, pl('#f1f2f0', 1.4), .3), null, 0, 0, 5.4)], { z: .1, press: 0 }); }
}
Guide({ ...CONTENT, build });
}

/* Midas M32: 3D model and the Guide() call. Content is in content.js, screens in display.js.
   Scale: U scene units per mm. Overall 891 x 612 x 256 mm (manual page 47).
   Shape and all positions: measured in the vector drawings on pages 50 and 51 of the manual. d = depth from the front, h = height above the table.
   Labels and colors: the panel pictures on pages 6 to 19, 44 and 45. */
{
const U = 1 / 81, D0 = 306, W0 = 891, A50 = 50 * Math.PI / 180, C5 = Math.cos(A50), S5 = Math.sin(A50);
const BODY = '#232728', PANEL = '#262c2e', WHITE = '#e4e6e4', OR = '#ff8a1e', RED = '#ff2d3a', BLUE = '#45b4f0', YEL = '#f2e21c';
const zOf = d => (D0 - d) * U, V = yf => (yf - 8.7) / S5;                      // V: front view height to distance down the upper panel

function build(k, model) {
  const T = k.T, scene = k.scene, b = BehringerParts(k, U), { pl, metal, S, tex, lin, FONT } = b; b.light();
  const lab = c => new T.MeshBasicMaterial({ color: lin(c), toneMapped: false }), SILVER = metal('#cfcac6', .32, .85);
  /* ================= body ================= */
  const arc = (cx, cy, r, a0, a1, n) => Array.from({ length: n + 1 }, (_, i) => { const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; });
  /* the bent band that carries both panels; s = how far inside the outer edge */
  const band = (s = 0, n = 14) => [...arc(375.2, 120, 70 - s, -90, -40, n), ...arc(527.05, 231, 25 - s, -40, 140, n * 2), ...arc(375.2, 120, 20 + s, -40, -90, n), ...arc(25, 75, 25 - s, 90, 270, n * 2)];
  const slab = (pts, w, mat, x, v = 0) => { const o = b.extrude(b.shape(pts), w, mat, v); o.rotation.y = Math.PI / 2; o.position.set((x - W0 / 2) * U, 0, D0 * U); scene.add(o); return o; };
  const matt = hex => new T.MeshLambertMaterial({ color: lin(hex).multiplyScalar(.33) }), dark = matt(BODY), side = matt('#1d2021'), edge = matt('#2b3031');   // no highlight at a flat angle
  slab(band(.15), 850.4, dark, 20.6);
  for (const x of [0, W0 - 36]) { // end caps with a rounded outer edge
    const g = new T.ExtrudeGeometry(b.shape(band(8, 20)), { depth: 8 * U, bevelEnabled: true, bevelThickness: 14 * U, bevelSize: 8 * U, bevelSegments: 9, curveSegments: 1 }).translate(0, 0, 14 * U), m = k.mesh(g, side);
    m.rotation.y = Math.PI / 2; m.position.set((x - W0 / 2) * U, 0, D0 * U); scene.add(m);
    slab(band(15, 20), 1.6, edge, x ? W0 - 1.2 : -.4, .5);
  }
  slab([[62, 50.5], [78, 22.3], [84, 17.4], [94, 15], [430, 15], [430, 70], [400, 50.5]], 854, matt('#1b1e1f'), 18.5);               // lower body
  slab([[400, 15], [604, 15], [607.1, 18], [607.1, 157], [605, 160.8], [535, 189], [520, 183]], 807, dark, 42);
  /* side wings with ribs, over a grid of depth and height */
  const plan = [[392, 19], [415, 16.5], [440, 14], [470, 12], [500, 10.6], [530, 9.9], [553, 9.8], [566, 11.6], [578, 14.6], [588, 18.2], [596, 22], [602, 25.6], [606, 29.6], [607, 33], [607, 43]];
  const RIB = [[58, 466], [66, 477], [74, 489], [82, 500], [90, 512], [98, 523], [106, 535], [114, 549], [122, 566]];
  const roof = d => d > 535 ? 189 - (d - 535) * 29 / 72 : 215 - (546.2 - d) * 1.1918;
  for (const sg of [1, -1]) {
    const pos = [], idx = [], P = []; plan.forEach(([d, x], i) => { if (i) { const [d0, x0] = plan[i - 1], n = Math.max(1, Math.round(Math.hypot(d - d0, x - x0) / 5)); for (let j = 1; j <= n; j++) P.push([d0 + (d - d0) * j / n, x0 + (x - x0) * j / n]); } else P.push([d, x]); });
    const hs = [15, 20, 28, 38, 48, 56]; for (let r = 57; r <= 125; r += .9) hs.push(r); hs.push(132, 140, 150, 160, 170, 180, 189);
    P.forEach(([d, x]) => { const top = Math.max(16, Math.min(189, d < 535 ? roof(d) + 4 : roof(d))), row = [...hs]; row.push(top); row.forEach((h, j) => { h = Math.min(h, top); const cut = RIB.some(([g, s]) => Math.abs(h - g) < .95 && d > s) ? 3.6 : 0; pos.push(sg * (x + (h < 45 ? (45 - h) / 30 * 4 : 0) + (x < 40 ? cut : 0) - W0 / 2) * U, (j == row.length - 1 ? top : h) * U, zOf(d - (x > 31 ? cut : 0))); }); });
    const n = hs.length + 1; for (let i = 0; i < P.length - 1; i++) for (let j = 0; j < n - 1; j++) { const a = i * n + j, c = a + n; idx.push(...(sg > 0 ? [a, a + 1, c, c, a + 1, c + 1] : [a, c, a + 1, c, c + 1, a + 1])); }
    // the top edge, closed to the body
    const n0 = pos.length / 3; P.forEach(([d], i) => { const q = (i * n + n - 1) * 3; pos.push(pos[q], pos[q + 1], pos[q + 2], sg * (44 - W0 / 2) * U, pos[q + 1], pos[q + 2]); if (i) { const a = n0 + i * 2; idx.push(...(sg > 0 ? [a - 2, a - 1, a, a, a - 1, a + 1] : [a - 2, a, a - 1, a, a + 1, a - 1])); } });
    const g = new T.BufferGeometry; g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); const f = g; scene.add(k.mesh(f, side));
  }
  for (const x of [89.9, 136.2, 445.5, 754.8, 801.2]) for (const d of x == 445.5 ? [329] : [136, 536]) { if (Math.abs(x - 445.5) > 330 || d == 329 || d == 536) { const f = b.rbox(37, d == 136 ? 37 : 37, 15.2, 3, pl('#101112'), .8); f.rotation.x = Math.PI / 2; f.position.set((W0 / 2 - x) * U, 15.2 * U, zOf(d)); scene.add(f); } }

  /* ================= shared parts ================= */
  const K = { turn: 1, press: 0, zoom: 5 }, plain = pl('#0d0f10');
  /* pill shaped button: black face in a silver rim */
  const pill = (w, h, r = Math.min(w, h) * .36) => [{ ...S(b.rbox(w + 2.2, h + 2.2, .5, r + 1.1, pl('#0a0b0b'), .1)), flat: 1 }, { ...S(b.rbox(w, h, 2.2, r, SILVER, .5)), flat: 1 }, { ...S(b.rbox(w - 2.2, h - 2.2, .7, r - 1, pl('#141718'), .3), 2), flat: 1 }];
  const round = [{ ...S(b.cyl(7.7, .5, pl('#0a0b0b'))), flat: 1 }, S(b.cyl(7, 2.2, SILVER, 6.6)), S(b.cyl(5.7, .5, pl('#12181b')), 2)];
  const oval = pill(16, 12);
  /* fluted black knob with a silver top; no pointer line is drawn, because the pictures show none */
  const knob = (r = 8, h = 18) => [...b.cap(r, r * .86, h, null, '#17191a'), S(b.ring(r * .86, r * .56, 1, SILVER), h - .4), S(b.cyl(r * .56, .7, pl('#0c0d0d')), h - .4)];
  const collar = lit => b.collar(13, lit, '#ff8d1a', '#53595b', 13, .393);
  const enc = lit => [...collar(lit), ...knob(7.6, 19).map(l => (l.geo.translate(0, 0, 1.4 * U), l))];
  const words = (p, list, res = 13, g) => { // glowing words on the buttons: [text, x, y, size, color]
    const W = p.w, H = p.h, s = Math.min(res, 4096 / W), map = tex(W * s, H * s, c => { c.textAlign = 'center'; c.textBaseline = 'middle'; for (const [a, x, y, z, col] of list) { c.fillStyle = col; c.font = `600 ${z * 1.32 * s}px ${FONT}`; const L = a.split('\n'); L.forEach((q, i) => c.fillText(q, x * s, (y + (i - (L.length - 1) / 2) * z * 1.12) * s)); } });
    const m = new T.Mesh(new T.PlaneGeometry(W * U, H * U), new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false, toneMapped: false })); m.userData.ink = 1; m.raycast = () => {}; m.position.z = (g || 2.85) * U; p.f.add(m);
  };
  const strip = (w, h) => [S(b.rbox(w, h, .5, 1.2, pl('#070808'), .1))];
  const leds = (p, id, xs, ys) => { const by = {}; xs.forEach(x => ys.forEach(([y, c]) => (by[c] ??= []).push([x, y]))); for (const c in by) p.many(null, by[c], [{ geo: new T.PlaneGeometry(3.6 * U, 1.1 * U), mat: lab(c), ink: 1 }], { z: .7 }); };
  const frame = (L, a, c, d, e, title, al = 'right', z = 3.1) => { L.line(a, c, d, e, 3, .45); if (title) L.t(title, al == 'right' ? d - 3 : (a + d) / 2, c + 5, z, L.W, al); };
  const R1 = '#e0402c', Y1 = '#dfa926', G1 = '#3fa84a';

  /* ================= upper panel ================= */
  const up = k.group(scene, 0, (247.1 - 91.4 * S5) * U, zOf(507.9 - 91.4 * C5)); up.rotation.x = A50;
  const u = b.panel(up, 'top', W0, 182.8, 1, 0, 0, 0); u.w = W0; u.h = 182.8; const w1 = [];
  const F = (id, xs, l, o) => u.many(id, xs.map(([x, y]) => [x, V(y)]), l, o);
  u.print(20.8, .5, 870.2, 182.3, PANEL, (g, L) => {
    const { t } = L, y0 = 17.2, y1 = 167, vv = V;
    frame(L, 42.6, y0, 174.6, 90.4, 'CONFIG /\nPREAMP'); frame(L, 42.6, 93, 109.1, y1, 'GATE'); frame(L, 109.1, 93, 174.6, y1, 'DYNAMICS'); frame(L, 178, y0, 284.8, y1, 'EQUALISER'); frame(L, 290.9, y0, 370.7, y1, 'BUS SENDS'); frame(L, 375.8, 15.5, 455.1, 50, 'RECORDER'); frame(L, 375.8, 53.5, 455.1, y1, 'MAIN BUS'); frame(L, 734.3, 14, 789.7, y1, 'MONITOR'); frame(L, 794.8, 14, 850, y1, 'TALKBACK');
    const kn = (a, x, yf, z = 2.7) => t(a, x, vv(yf) + 17.2, z);
    kn('GAIN', 76.8, 35.4); kn('FREQUENCY', 141.5, 35.4); kn('THRESHOLD', 76.8, 93.7); kn('THRESHOLD', 141.5, 93.7); kn('WIDTH', 229.1, 35.4); kn('FREQUENCY', 229.1, 64.5); kn('GAIN', 229.1, 93.7); kn('M/C LEVEL', 401.7, 64.5); kn('PAN / BAL', 401.7, 93.7);
    const scale = (x, yf, l) => l.forEach(([a, q]) => t(a, x + Math.sin(q * .393) * 16.2, vv(yf) - Math.cos(q * .393) * 15.2, 1.6));
    scale(141.5, 35.4, [['20', -5.7], ['35', -4], ['60', -2.2], ['90', 0], ['230', 4], ['350', 5.7]]); scale(229.1, 64.5, [['40', -4.9], ['120', -3], ['340', -1], ['1k', 1], ['3k3', 3], ['10k', 4.9]]);
    [['CLIP', 0], ['-3', 5.4], ['-6', 8.4], ['-9', 11.6], ['-12', 14.8], ['-18', 18], ['-30', 21.2], ['SIG', 26.4]].forEach(([a, y]) => t(a, 114.6, vv(45.5) - 13.1 + y, 1.9, L.W, 'left'));
    [['COMP', 0], ['-3', 5.4], ['-6', 8.4], ['-9', 11.6], ['-12', 14.8], ['-18', 18], ['-30', 21.2]].forEach(([a, y]) => t(a, 114.6, vv(106) - 13.1 + y, 1.9, L.W, 'left')); t('GATE', 103.8, vv(106) + 13.3, 1.9, L.W, 'right');
    [['HCUT', -19.5], ['HSHV', -14.3], ['VEQ', -2.3], ['PEQ', 2.7], ['LSHV', 14.6], ['LCUT', 19.4]].forEach(([a, y]) => t(a, 190.6, vv(64.5) + y, 1.9, L.W, 'right')); L.wire([[197.4, vv(64.5) + 25], [197.4, vv(106) - 9]], .35);
    for (const [a, y] of [['HIGH 2', [52.9, 71]], ['LOW 2', [88, 106]]]) { const m = (vv(y[0]) + vv(y[1])) / 2, x = 257.6; L.wire([[265, vv(y[0])], [x, vv(y[0])], [x, m - 3]], .35); L.wire([[x, m + 3], [x, vv(y[1])], [265, vv(y[1])]], .35); t(a, x, m, 2.4); }
    [35.4, 64.5, 93.7, 123.3].forEach((y, i) => t(i + 1, 332.6, vv(y), 2.4));
    L.usb(387, vv(27.5), 4.4); t('ACCESS', 407, vv(37.7), 2.1, L.W, 'left');
    for (const [x, y, a] of [[761.8, 40.2, 'MONITOR LEVEL'], [761.8, 70.5, 'PHONES LEVEL'], [822.1, 69.5, 'TALK LEVEL']]) { g.strokeStyle = L.W; g.lineWidth = .5 * L.s; for (let i = 0; i < 8; i++) { const c = (135 + 34.6 * i) * Math.PI / 180, e = c + .5; g.beginPath(); g.arc(L.X(x), L.Y(vv(y)), 10.6 * L.s, c, e); g.stroke(); } t('MIN', x - 6.4, vv(y) + 13, 1.9); t('MAX', x + 6.4, vv(y) + 13, 1.9); t(a, x, vv(y) + 17.6, 2.3); }
    t('EXT MIC', 822.1, vv(42) + 16.5, 2.3);
  }, 9);
  const B = (id, x, y, a, c, z = 2.1) => { F(id, [[x, y]], oval, { press: 1 }); w1.push([a, x, V(y), z, c]); }, VW = (id, x, y) => { F(id, [[x, y]], round, { press: 1, zoom: 6 }); w1.push(['VIEW', x, V(y), 2, BLUE]); }, E = (id, x, y, lit) => F(id, [[x, y]], enc(lit), K);
  const upto = n => Array.from({ length: n }, (_, i) => i);
  E('gain', 76.8, 35.4, upto(9)); E('lowfreq', 141.5, 35.4, [6, 7, 8, 9]); B('phantom', 65, 57.9, '48V', RED, 2.5); B('phase', 88.5, 57.9, 'Ø', OR, 2.8); B('lowcut', 141.5, 57.9, 'LOW\nCUT', OR); VW('preview', 161.8, 67.2);
  E('gatethr', 76.8, 93.7, upto(5)); B('gate', 76.8, 117.2, 'GATE', OR); VW('gateview', 97.1, 126.5); E('compthr', 141.5, 93.7, upto(8)); B('comp', 141.5, 117.2, 'COMP', OR); VW('dynview', 161.8, 126.5);
  const mg = (y, id, last) => { F(id, [[109.1, y]], strip(6, 33), { press: 0, zoom: 4.5 }); leds(u, id, [109.1], [[V(y) - 13.1, last ? Y1 : R1], ...[5.4, 8.4, 11.6, 14.8, 18, 21.2].map((q, i) => [V(y) - 13.1 + q, !last && i == 5 ? G1 : Y1]), [V(y) + 13.3, last ? R1 : G1]]); }; mg(45.5, 'inmeter'); mg(106, 'grmeter', 1);
  F('eqmode', [[197.4, 106]], oval, { press: 1 }); w1.push(['MODE', 197.4, V(106), 2.1, OR]); F('eqmode', [[197.4, 64.5]], strip(9, 46), { press: 0, zoom: 4.5 });
  { const map = tex(180, 920, g => { g.strokeStyle = '#ffb52a'; g.lineWidth = 11; g.lineCap = g.lineJoin = 'round'; const y = v => 460 + v * 20, c = (y0, pts) => { g.beginPath(); pts.forEach(([x, v], i) => g[i ? 'lineTo' : 'moveTo'](x, y(y0) + v)); g.stroke(); }; c(-19.5, [[28, -12], [100, -12], [148, 30]]); c(-14.3, [[28, 0], [72, 0], [104, -24], [148, -24]]); c(-14.3, [[72, 0], [104, 24], [148, 24]]); const bell = (y0, k) => { g.beginPath(); for (let i = 0; i <= 40; i++) { const x = 28 + i * 3, q = Math.exp(-(((x - 88) / k) ** 2)); g[i ? 'lineTo' : 'moveTo'](x, y(y0) + 30 - 62 * q); } g.stroke(); }; bell(-2.3, 24); bell(2.7, 24); c(14.6, [[148, 0], [104, 0], [72, -24], [28, -24]]); c(14.6, [[104, 0], [72, 24], [28, 24]]); c(19.4, [[28, 30], [76, -12], [148, -12]]); }), m = new T.Mesh(new T.PlaneGeometry(9 * U, 46 * U), new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false, toneMapped: false })); m.userData.ink = 1; m.userData.part = 'eqmode'; u.put(m, 197.4, V(64.5), .8); }
  E('eqwidth', 229.1, 35.4, [0, 1]); E('eqfreq', 229.1, 64.5, [0, 1]); E('eqgain', 229.1, 93.7, upto(10)); B('eqon', 229.1, 117.2, 'EQ', OR, 2.5); VW('eqview', 273.2, 126.5);
  const four = (id, x, l) => { F(id, [52.9, 71, 88, 106].map(y => [x, y]), oval, { press: 1 }); l.forEach((a, i) => w1.push([a, x, V([52.9, 71, 88, 106][i]), 2.1, OR])); };
  four('eqband', 273.2, ['HIGH', 'HI MID', 'LO MID', 'LOW']); four('sendbank', 358.2, ['BUS\n1-4', 'BUS\n5-8', 'BUS\n9-12', 'BUS\n13-16']); [35.4, 64.5, 93.7, 123.3].forEach((y, i) => E('sendknob', 316.3, y, [upto(10), [0, 1], [0, 1, 5, 6], [0, 1, 4, 5]][i])); VW('sendview', 358.2, 126.5);
  F('usb', [[401.7, 27.5]], b.usbA(), { zoom: 4.5 }); F('access', [[401.7, 37.7]], strip(6, 6), { zoom: 4 }); leds(u, 'access', [401.7], [[V(37.7), OR]]); VW('recview', 443.6, 37.7);
  E('mclevel', 401.7, 64.5, upto(12)); E('pan', 401.7, 93.7, [0, 1, 5, 6]); B('monobus', 443.6, 71, 'MONO\nCENTRE', OR, 1.9); B('stbus', 443.6, 101.1, 'MAIN\nSTEREO', OR, 1.9); VW('mainview', 443.6, 126.5);
  for (const [id, x, y] of [['monlevel', 761.8, 40.2], ['phoneslevel', 761.8, 70.5], ['talklevel', 822.1, 69.5]]) F(id, [[x, y]], knob(), K);
  B('monmono', 761.8, 94.9, 'MONO', OR); B('dim', 761.8, 113.5, 'DIM', OR); VW('monview', 777.4, 126.5); B('talk', 822.1, 94.9, 'TALK A', OR, 1.9); B('talk', 822.1, 113.5, 'TALK B', OR, 1.9); VW('talkview', 837.7, 126.5);
  F('extmic', [[822.2, 42]], b.xlrF({ latchC: '#c9cdcc' }), { zoom: 5 }); u.screws([[812.4, V(42) - 9.4], [832, V(42) + 9.4]], 2.4, '#8d9190'); u.screws([28.6, 863].flatMap(x => [32.9, 124.8].map(y => [x, V(y)])), 2.4);
  words(u, w1, 9);

  /* ---- display ---- */
  const v0 = V(19.8), v1 = V(138.7), dx = 595, dv = (v0 + v1) / 2, H = [...[16.7]];
  { const m = b.rbox(262, v1 - v0, 3, 7, pl('#0f1112'), 1.2); u.put(m, dx, dv); m.receiveShadow = true; }
  const zd = 3; u.many('screen', [[579.6, 79]], [S(b.rbox(207.4, 101.6, .7, 4, pl('#060707'), .2))], { z: zd, press: 0, zoom: 7 });
  { const s = k.screen(148.9 * U, 88.8 * U, 1320, (g, W, Hh, q) => { g.setTransform(W / 880, 0, 0, Hh / 534, 0, 0); const id = q.id || 'home/home'; if (M32LCD.D[id]) M32LCD.draw(g, id, q.set || {}); else { g.fillStyle = '#050607'; g.fillRect(0, 0, 880, 534); g.fillStyle = '#7c858b'; g.font = '28px Barlow,Arial,sans-serif'; g.textAlign = 'center'; g.fillText('The manual has no picture of this tab', 440, 270); } g.setTransform(1, 0, 0, 1, 0, 0); }); s.userData.part = 'screen'; u.put(s, 554.05, 76.8, zd + .85); }
  /* main meters: 24 segments, lit as in the picture on page 12 */
  { const map = tex(520, 1180, (g, W, Hh) => { const s = W / 36, X = x => (x - 641.5) * s, Y = v => (v - 36) * s, MK = ['CLIP', '-1', '-2', '-3', '-4', '-6', '-8', '-10', '-12', '-15', '-18', '-21', '-24', '-27', '-30', '-33', '-36', '-39', '-42', '-45', '-48', '-51', '-54', '-57']; g.textAlign = 'center'; g.textBaseline = 'middle'; MK.forEach((a, i) => { const v = 40.3 + i * 3.24; g.fillStyle = i == 0 ? '#ff3030' : i < 11 ? '#f08a2a' : '#45c060'; for (const x of [647.1, 662.5, 671.5]) g.fillRect(X(x) - 1.6 * s, Y(v) - .75 * s, 3.2 * s, 1.5 * s); g.fillStyle = WHITE; g.font = `600 ${2.3 * s}px ${FONT}`; g.fillText(a, X(655), Y(v)); }); g.font = `600 ${2.5 * s}px ${FONT}`; g.fillText('M/C', X(647.1), Y(119.6)); g.fillText('SOLO', X(647.1), Y(122.6)); g.fillText('L', X(662.5), Y(119.6)); g.fillText('R', X(671.5), Y(119.6)); });
    const m = new T.Mesh(new T.PlaneGeometry(36 * U, 36 * 1180 / 520 * U), new T.MeshBasicMaterial({ map, transparent: true, toneMapped: false, depthWrite: false })); m.userData.ink = 1; const g = new T.Group; g.add(m); g.add(new T.Mesh(new T.PlaneGeometry(35 * U, 88 * U), pl('#060707')).translateZ(-.05 * U)); u.put(g, 659.5, 36 + 18 * 1180 / 520, zd + .85); k.part('mainmeter', g, { zoom: 5 }); }
  const ZD = { z: zd }; u.many('encoder', [493.7, 519.1, 544.5, 569.9, 595.3, 620.6].map(x => [x, 149]), [S(b.cyl(8, .6, pl('#0a0b0b'))), ...knob(7, 18)], { ...K, ...ZD });
  { const sh = b.rbox(36, 24, 4.4, 8, SILVER, 1.4); u.many('nav', [[663.4, 149]], [S(sh), S(b.rbox(33.6, 21.6, 1, 7, pl('#17191a'), .4), 3.9), S(b.shapeMesh([[-8, -4], [8, -4], [8, 4], [-8, 4]], .3, pl('#0c0d0e')), 4.8), ...[[0, 7.6, 0], [0, -7.6, Math.PI], [-12.6, 0, Math.PI / 2], [12.6, 0, -Math.PI / 2]].map(([x, y, a]) => { const t = new T.Shape(); t.moveTo(0, 1.4 * U); t.lineTo(-1.4 * U, -1.1 * U); t.lineTo(1.4 * U, -1.1 * U); const g = new T.ShapeGeometry(t); g.rotateZ(a); g.translate(x * U, y * U, 4.95 * U); return { geo: g, mat: lab(WHITE), ink: 1 }; })], { ...ZD, press: 1, zoom: 5 }); }
  const KEYS = ['home', 'meters', 'routing', 'setup', 'library', 'effects', 'mute', 'utility']; KEYS.forEach((id, i) => { const y = 33.3 + i * 16.58, word = id == 'mute' ? 'MUTE GRP' : id.toUpperCase(); u.many('k-' + id, [[704.2, y]], pill(25, 11.4, 4), { ...ZD, press: 1, zoom: 5 }); const m = k.screen(20.5 * U, 6.6 * U, 240, (g, W, Hh, s) => { const on = SCREENS[s.s || 0].key == word, c = id == 'mute' ? RED : OR; g.fillStyle = on ? c : '#141718'; g.fillRect(0, 0, W, Hh); g.fillStyle = on ? '#141718' : c; g.font = `600 46px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(word, W / 2, Hh / 2 + 2, W - 8); }); m.userData.part = 'k-' + id; u.put(m, 704.2, y, zd + 2.85); });
  u.many(null, Array.from({ length: 19 }, (_, i) => { const r = i ? i < 7 ? 1.7 : 3.4 : 0, a = i < 7 ? i * 1.047 : i * .5236; return [476.6 + r * Math.cos(a), V(127.8) + r * Math.sin(a)]; }), [{ ...S(b.cyl(.5, .1, pl('#000'))), flat: 1 }], { z: zd });

  /* ================= lower panel ================= */
  const lo = b.panel(scene, 'top', W0, 618.47, 1, 0, 100, D0 - 309.235); lo.w = W0; lo.h = 618.47;
  const seq = (x, n, s = 23.46) => Array.from({ length: n }, (_, i) => x + s * i), inX = [...seq(79.6, 8), ...seq(279.2, 8)], buX = seq(494.3, 8), MX = 696.5, asX = [739.7, 770.8, 801.8, 833], ST = 11.73;
  const MARK = [['10', 416.1, 1], ['5', 428.7], ['0', 441.2, 1], ['5', 453.8], ['10', 466], ['20', 478.4], ['30', 491], ['40', 497.5], ['50', 503.5], ['70', 509.8], ['∞', 516, 1]];
  const METY = [278.6, 283.7, 286.9, 290, 293.2, 296.4, 299.6, 304.6];
  lo.print(20.8, 243, 870.2, 593.5, PANEL, (g, L) => {
    const { t } = L, X = x => L.X(x), Y = y => L.Y(y), box = (x0, x1) => { g.strokeStyle = L.W; g.lineWidth = .4 * L.s; const r = 2.4 * L.s; g.beginPath(); g.moveTo(X(x0), Y(331.8)); g.lineTo(X(x0), Y(251.6) + r); g.arcTo(X(x0), Y(251.6), X(x1), Y(251.6), r); g.arcTo(X(x1), Y(251.6), X(x1), Y(260), r); g.lineTo(X(x1), Y(331.8)); g.moveTo(X(x0), Y(363.5)); g.lineTo(X(x0), Y(548.4) - r); g.arcTo(X(x0), Y(548.4), X(x1), Y(548.4), r); g.arcTo(X(x1), Y(548.4), X(x1), Y(540), r); g.lineTo(X(x1), Y(363.5)); g.stroke(); };
    [...inX, ...buX, MX].forEach(x => { box(x - ST, x + ST); g.fillStyle = L.W; for (const [a, y, hv] of MARK) { g.fillRect(X(x - 8.6), Y(y) - (hv ? .42 : .25) * L.s, 6 * L.s, (hv ? .84 : .5) * L.s); g.fillRect(X(x + 1.9), Y(y) - (hv ? .42 : .25) * L.s, 5 * L.s, (hv ? .84 : .5) * L.s); t(a, x + 9.3, y, 1.7); } });
    const m = (xs, last) => xs.forEach(x => ['COMP', 'CLIP', '-6', '-12', '-18', '-30', '-60', last].forEach((a, i) => t(a, x + 1.2, METY[i], 1.75, L.W, 'left'))); m(inX, 'GATE'); m(buX, 'PRE'); t('COMP', MX + 1.2, 278.6, 1.75, L.W, 'left'); t('MAIN', MX, 392.9, 2.9);
    L.line(43.6, 282, 64.8, 306, 2, .4); t('DAW\nREMOTE', 54.2, 300.2, 1.75); L.line(43.6, 418, 64.8, 514.4, 2, .4); L.line(458.4, 282, 479.6, 306, 2, .4); t('SENDS\nON FADER', 469, 300.2, 1.7); L.line(458.4, 418, 479.6, 514.4, 2, .4);
    frame(L, 724.5, 251.6, 849, 285.5, 'SHOW\nCONTROL', 'right', 2.3); frame(L, 724.5, 290.5, 849, 460.5, ''); t('ASSIGN', 847, 295, 2.5, L.W, 'right'); frame(L, 724.5, 465.5, 849, 548.4, ''); t('MUTE GROUPS', 846.5, 470.4, 2.5, L.W, 'right');
    asX.forEach((x, i) => t(i + 1, x, 329, 2)); g.strokeStyle = L.W; L.wire([[755.2, 425.6], [755.2, 422.2], [782, 422.2]], .35); L.wire([[790.6, 422.2], [817.4, 422.2], [817.4, 425.6]], .35); L.wire([[786.3, 425.6], [786.3, 424.4]], .35); t('SET', 786.3, 422.4, 2);
  }, 9);
  const w2 = [], O = (id, xy, l, o) => lo.many(id, xy, l, { press: 1, ...o }), bt = (id, xs, y, a, c, z = 2.1) => { O(id, xs.map(x => [x, y]), oval); xs.forEach((x, i) => w2.push([Array.isArray(a) ? a[i] : a, x, y, z, c])); }, sel = (id, xs, y = 261.8, a = 'SEL') => { O(id, xs.map(x => [x, y]), round, { zoom: 6 }); xs.forEach(x => w2.push([a, x, y, 2, BLUE])); };
  for (const [xs, q] of [[inX, ['select', 'solo', 'mute', 'fader', 'chmeter']], [buX, ['busselect', 'bussolo', 'busmute', 'busfader', 'busmeter']], [[MX], ['mainselect', 'mainsolo', 'mainmute', 'mainfader', 'maincomp']]]) {
    sel(q[0], xs); bt(q[1], xs, 319.6, 'SOLO', YEL); bt(q[2], xs, 376, 'MUTE', RED);
    if (q[4] == 'maincomp') { O('maincomp', [[MX - 3.2, 278.6]], strip(6, 6), { press: 0, zoom: 4 }); leds(lo, 0, [MX - 3.2], [[278.6, Y1]]); } else { O(q[4], xs.map(x => [x - 3.2, 291.6]), strip(6, 33), { press: 0, zoom: 4.5 }); leds(lo, 0, xs.map(x => x - 3.2), METY.map((y, i) => [y, [Y1, R1, Y1, Y1, Y1, i == 5 && G1, G1, R1][i] || G1])); }
    lo.many(null, xs.map(x => [x, 466]), [{ ...S(b.rbox(3, 110, .3, 1.4, pl('#040505'), .05)), flat: 1 }], { z: .08 });
    /* fader cap: dished black top, silver sides, round spot */
    const cap = (() => { const pts = [[-13.2, 1.6], [-13.2, 7.2], [-11.6, 10.6], [-9.4, 11.4], [-6, 9.6], [-2.5, 8.6], [2.5, 8.6], [6, 9.6], [9.4, 11.4], [11.6, 10.6], [13.2, 7.2], [13.2, 1.6]], mk = (w, m, v) => { const o = b.extrude(b.shape(pts), w, m, v); o.geometry.translate(0, 0, -w / 2 * U).rotateY(Math.PI / 2).rotateX(Math.PI / 2); return o; }, a = mk(13, SILVER, .8), c = mk(10.4, pl('#161819'), .3); c.geometry.translate(0, 0, .35 * U); return [S(a), S(c), { ...S(b.cyl(3.4, .4, pl('#c9cccb')), 8.75), flat: 1 }, S(b.box(1.6, 6, 2, plain))]; })();
    lo.many(q[3], xs.map(x => [x, 466]), cap, { z: .2, press: 0, zoom: 6 });
  }
  bt('clearsolo', [MX], 299.3, 'CLR\nSOLO', YEL, 1.9);
  bt('rem', [54.2], 291.6, 'REM', RED); ['INPUTS\n1-16', 'INPUTS\n17-32', 'AUX IN\nUSB', 'BUS\nMAST'].forEach((a, i) => bt('inlayer', [54.2], [428.1, 453.5, 478.9, 504.3][i], a, OR, 1.8));
  bt('sof', [469], 291.6, 'FADER\nFLIP', RED, 1.9); ['GROUP\nDCA 1-8', 'BUS\n1-8', 'BUS\n9-16', 'MTX 1-6\nMAIN C'].forEach((a, i) => bt('buslayer', [469], [428.1, 453.5, 478.9, 504.3][i], a, OR, 1.7));
  bt('showkeys', [739.6, 765.4, 791, 816.8], 261.8, ['LAST', 'NEXT', 'UNDO', 'NOW'], OR); sel('showview', [837.7], 276.7, 'VIEW');
  asX.forEach((x, i) => O('asknob', [[x, 313.2]], enc([upto(13), [0], [0, 1, 2], [0, 1]][i]), K)); bt('asbtn', asX, 376, ['5', '6', '7', '8'], OR); bt('asbtn', asX, 405.2, ['9', '10', '11', '12'], OR); bt('setabc', [755.2, 786.3, 817.4], 433.8, ['A', 'B', 'C'], OR); sel('asview', [837.7], 449.4, 'VIEW');
  bt('mutegrp', [755.2, 786.3, 817.4], 483, ['1', '2', '3'], RED); bt('mutegrp', [755.2, 786.3, 817.4], 512.2, ['4', '5', '6'], RED);
  words(lo, w2, 9); lo.screws([28.6, 863].flatMap(x => [291.6, 411.6, 531.5].map(y => [x, y])), 2.4);
  /* active layer: a lit frame */
  for (const [id, x, key] of [['inlayer', 54.2, 'in'], ['buslayer', 469, 'bus']]) { const m = b.frame(17, 13, .3, 1, 5, '#fff'); m.material = lab(OR); m.userData.ink = 1; m.userData.part = id; lo.put(m, x, 428.1, 2.3); k.screens.push(s => { m.position.y = lo.P(0, [428.1, 453.5, 478.9, 504.3][s[key] || 0])[1]; }); }
  /* channel displays: windows with small blue screens */
  for (const [x0, x1, xs, id] of [[65.6, 258, inX.slice(0, 8), 'scribble'], [265.2, 457.6, inX.slice(8), 'scribble'], [480.4, 672.7, buX, 'busscribble'], [680, 713, [MX], 'mainscribble'], [723.3, 849.3, asX, 'aslcd']]) {
    lo.many(id, [[(x0 + x1) / 2, 347.8]], [S(b.rbox(x1 - x0, 32, 1.4, 2.4, pl('#0a0b0c'), .5)), S(b.rbox(x1 - x0 - 6, 24, .2, 1.4, pl('#040506'), .05), 1.35)], { press: 0, zoom: 6 });
    xs.forEach((x, i) => { const m = k.screen(21 * U, 16 * U, 210, (g, W, Hh, s) => { const q = g.createRadialGradient(W * .55, Hh * .5, 6, W * .5, Hh * .5, W * .62); q.addColorStop(0, '#1d5fb0'); q.addColorStop(1, '#071a38'); g.fillStyle = q; g.fillRect(0, 0, W, Hh); g.fillStyle = '#7fe0ff'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.font = `600 34px "Courier New",monospace`; g.fillText('01', 12, 28); g.fillText('Midas', 12, Hh - 28); for (let j = 0; j < 4; j++) g.fillRect(W - 48, Hh * .36 + j * 14, 34, 5); }); m.userData.part = id; lo.put(m, x, 347.8, 1.85); });
  }

  /* ================= rear ================= */
  const r = b.panel(scene, 'right', W0, 256, 1, 0, 128, D0 - 607.1), rs = (id, xy, l, o) => r.many(id, xy, l, { zoom: 6, ...o });
  const oX = seq(179.1, 8, 26.03), iX = [...seq(407.6, 8, 26.04), ...seq(636.3, 8, 26.03)];
  r.print(42.5, 98.6, 848.5, 240.6, '#1f2324', (g, L) => {
    const { t } = L; L.line(56, 113.5, 164, 154.6, 2.6, .4); t('LAMP', 69.2, 118, 2.1); t('MONITOR / CONTROL ROOM OUT', 121, 118, 2.1); t('R', 108.5, 124, 1.9); t('L', 133.6, 124, 1.9); t('L', 157.6, 127.3, 2); t('R', 157.6, 146.3, 2); t('BAL / UNBAL', 147.3, 136.9, 1.5); t('12V ⎓ 5W', 69.2, 151.3, 1.8);
    L.line(166, 113.5, 374.6, 192.6, 2.6, .4); oX.forEach((x, i) => { t('OUT ' + (8 - i), x, 119.2, 2); t('OUT ' + (16 - i), x, i < 2 ? 157.4 : 158.6, 2); }); t('(MAIN RIGHT)', oX[0], 160.6, 1.3); t('(MAIN LEFT)', oX[1], 160.6, 1.3);
    L.line(394, 113.5, 832.2, 192.6, 2.6, .4); iX.forEach((x, i) => { t('IN ' + (16 - i), x, 117, 2); t('IN ' + (32 - i), x, 156, 2); });
    t('AC / POWER', 102.9, 237.4, 2.2); const bx = (a, e, n, x) => { L.line(a, 196.4, e, 237.6, 2.2, .4); t(n, x ?? (a + e) / 2, 200.4, 2); };
    bx(328, 356.4, 'REMOTE\nCONTROL'); t('ETHERNET', 341.4, 210, 1.6); bx(358.2, 408.6, 'MIDI'); t('IN', 370.3, 205, 1.8); t('OUT', 395.7, 205, 1.8); bx(410.4, 444.4, 'AES/EBU OUT'); bx(446.2, 477.6, 'ULTRANET'); bx(479.4, 537.4, 'B — AES50 — A');
    L.line(612, 196.4, 834, 233.8, 2.6, .4); L.wire([[612, 214.9], [834, 214.9]], .4); t('AUX IN', 627, 205.4, 2); t('AUX OUT', 627, 224.3, 2);
    [[651, 6], [714.5, 5], [740.5, 4], [766.5, 3], [792.6, 2], [818.6, 1]].forEach(([x, n]) => { t(n, x + 9.4, 199.6, 1.9); t(n, x + 9.4, 231, 1.9); }); for (const y of [208, 222]) { t('R', 667, y, 1.9); t('L', 698, y, 1.9); } t('6', 675.5, 199.6, 1.9); t('5', 689.2, 199.6, 1.9); t('6', 675.5, 231, 1.9); t('5', 689.2, 231, 1.9);
  }, 9);
  const grid = (xs, ys) => ys.flatMap(y => xs.map(x => [x, y])), sc = (xs, ys, o = 0) => r.screws(xs.flatMap(x => ys.flatMap(y => [[x - 9.6, y - 9.6 + o], [x + 9.6, y + 9.6 + o]])), 2, '#6f7473');
  rs('lamp', [[69.2, 136.8]], (() => { const l = b.xlrF({ latchC: '#c9cdcc' }).filter((_, i) => i != 4); l.push({ ...S({ geometry: b.join([[-3.6, 2.4], [3.6, 2.4], [-2.6, -3], [2.6, -3]].map(([x, y]) => b.cyl(1.15, .1, '#000').geometry.translate(x * U, y * U, 0))), material: pl('#000') }, 3.05), flat: 1 }); return l; })());
  const trs = () => b.trs({ r: 7.4, r2: 6.4 }); rs('monxlr', [[95.9, 136.8], [121.9, 136.8]], b.xlrM()); rs('montrs', [[147.3, 127.3], [147.3, 146.3]], trs());
  rs('xlrout', grid(oX, [136.8, 175.9]), b.xlrM()); rs('xlrin', grid(iX.slice().reverse(), [136.8, 175.9]), b.xlrF({ latchC: '#b9bdbc' })); sc([69.2, 95.9, 121.9, ...oX, ...iX], [136.8]); sc([...oX, ...iX], [175.9]);
  r.led('xlrin', grid(iX.map(x => x - 11.2), [147, 186.1]), '#d8402c', 0, 1.2);
  /* mains inlet with switch in one frame */
  { const pts = [[-15, -20], [-15, 20], [-6, 29.5], [6, 29.5], [15, 20], [15, -20], [6, -29.5], [-6, -29.5]]; rs('power', [[102.9, 202.9]], [S(b.extrude(b.shape(pts), 3, pl('#2a2e30'), .8))]); r.screws([[102.9, 177.6], [102.9, 228.2]].map(([x, y]) => [x, y]), 0.01); r.many('power', [[102.9, 192.6]], b.rocker(20, 15).map(l => (l.geo.translate(0, 0, 3 * U), l)), { zoom: 6, press: 1 }); rs('power', [[102.9, 212.6]], b.iec().map(l => (l.geo.scale(.92, .86, 1), l.geo.translate(0, 0, 3 * U), l))); r.many(null, [[102.9, 178.2], [102.9, 227.6]], [S(b.cyl(2.6, 1, pl('#0d0e0e')))], { z: 3 }); }
  const lamp = (id, xy, c, q) => r.many(id, xy, [S(b.ring(q + .5, q, .5, pl('#0c0c0c'))), { ...S(b.cyl(q, .9, new T.MeshBasicMaterial({ color: lin(c), toneMapped: false }))), flat: 1 }], { z: 1.4, zoom: 4 });
  /* expansion card: DN32-LIVE, from the photo in Klark Teknik's product document, 165 mm wide */
  if (model == 'live') {
    const F = .1179, X = p => 242.6 + (p - 700) * F, Y = p => 218.1 + (p - 129) * F;
    rs('livecard', [[242.6, 218.1]], [S(b.rbox(165, 30.4, 1.2, 3.6, pl('#25282a'), .3))], { zoom: 7 });
    { const m = new T.Mesh(new T.PlaneGeometry(163 * U, 29 * U), b.printed(tex(1630, 290, g => { g.fillStyle = '#25282a'; g.fillRect(0, 0, 1630, 290); const q = p => 815 + (p - 700) * 1.179, r = p => 145 + (p - 129) * 1.179; g.strokeStyle = g.fillStyle = '#e4e6e6'; g.textBaseline = 'middle'; const w = (a, x, y, z, al = 'center') => { g.font = `600 ${z}px ${FONT}`; g.textAlign = al; g.fillText(a, q(x), r(y)); };
      w('KLARK TEKNIK', 50, 28, 30, 'left'); w('DN32-LIVE', 1332, 28, 28, 'right'); w('USB 2.0', 350, 99, 21); w('ACCESS', 485, 144, 21); w('ACCESS', 1158, 144, 21); w('SD / SDHC', 825, 96, 40);
      g.lineWidth = 4; g.beginPath(); g.moveTo(q(312), r(68)); g.lineTo(q(380), r(68)); g.moveTo(q(328), r(68)); g.lineTo(q(340), r(56)); g.lineTo(q(356), r(56)); g.moveTo(q(336), r(68)); g.lineTo(q(348), r(79)); g.lineTo(q(364), r(79)); g.stroke(); g.beginPath(); g.arc(q(317), r(68), 6, 0, 7); g.arc(q(356), r(56), 5, 0, 7); g.fill(); g.fillRect(q(362), r(75), 9, 9); g.beginPath(); g.moveTo(q(378), r(62)); g.lineTo(q(388), r(68)); g.lineTo(q(378), r(74)); g.fill();
      for (const [x, n] of [[649, '2'], [994, '1']]) { g.lineWidth = 3; g.beginPath(); [[-41, 56], [41, 56], [41, 122], [36, 122], [36, 130], [41, 130], [41, 152], [25, 167], [-41, 167], [-41, 122], [-36, 122], [-36, 114], [-41, 108]].forEach(([a, c], i) => g[i ? 'lineTo' : 'moveTo'](q(x + a), r(c))); g.closePath(); g.stroke(); w(n, x, 98, 34); for (let i = 0; i < 8; i++) g.fillRect(q(x - 36 + i * 8), r(150), 5, 14); } }))); m.userData.ink = 1; m.userData.part = 'livecard'; r.put(m, 242.6, 218.1, 1.35); }
    r.many('liveusb', [[X(350), Y(162)]], b.usbB(), { z: 1.4, zoom: 5 }); lamp('liveusb', [[X(242), Y(180)]], '#ff2418', 1.7); lamp('sdaccess', [[X(484), Y(180)], [X(1158), Y(180)]], '#ffb020', 1.6);
    r.many('sdslot', [[X(649), Y(193)], [X(994), Y(193)]], [S(b.rbox(28.6, 3.8, 1, .4, pl('#3a3e40'), .2)), S(b.rbox(25.6, 2.3, .3, .3, pl('#000'), .05), 1)], { z: 1.4, zoom: 5 });
    r.many('livecard', [[X(140), Y(116)], [X(1267), Y(116)]], [S(b.cyl(3.1, 6, SILVER, 2.8))], { z: 1.4 }); r.many(null, [[X(43), Y(129)], [X(1357), Y(129)]], [S(b.cyl(2.4, .6, pl('#0b0c0c')))], { z: 1.2 }); r.screws([[X(151), Y(181)], [X(821), Y(181)], [X(1250), Y(181)]].map(([x, y]) => [x, y]), 2.3);
  } else {
  /* expansion card DN32-USB */
  rs('card', [[242.6, 218.1]], [S(b.rbox(160, 30.4, 1.2, 3, pl('#171a1b'), .3))], { zoom: 7 });
  { const m = new T.Mesh(new T.PlaneGeometry(136 * U, 27 * U), b.printed(tex(1360, 270, g => { g.fillStyle = '#171a1b'; g.fillRect(0, 0, 1360, 270); g.strokeStyle = g.fillStyle = WHITE; g.lineWidth = 4; g.strokeRect(6, 6, 1348, 258); g.fillRect(6, 6, 1348, 52); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#171a1b'; g.font = `600 36px ${FONT}`; g.fillText('32-CHANNEL USB AUDIO INTERFACE', 680, 34); g.fillStyle = WHITE; g.font = `600 30px ${FONT}`; g.fillText('USB 2.0', 938, 84); g.textAlign = 'left'; g.font = `600 34px ${FONT}`; g.fillText('KLARK TEKNIK', 190, 118); g.font = `600 62px ${FONT}`; g.fillText('DN32 USB', 190, 184); }))); m.userData.ink = 1; m.userData.part = 'card'; r.put(m, 242.6, 218.1, 1.35); }
  r.many('card', [[268.3, 222.1]], b.usbB(), { z: 1.4, zoom: 5 }); r.many('card', [[182.6, 218], [307.4, 218]], [S(b.cyl(3, 5, SILVER, 2.6))], { z: 1.4 }); lamp('card', [[251, 224]], '#e02c2c', 1.3); r.many(null, [[165.4, 218], [319.8, 218]], [S(b.cyl(2.2, .6, pl('#0b0c0c')))], { z: 1.2 });
  }
  const din = b.din5(); din[0].mat = metal('#9a9f9e', .45); din.push({ ...S({ geometry: b.join([[-5, 0], [-3.5, 3.5], [0, 5], [3.5, 3.5], [5, 0]].map(([x, y]) => b.cyl(.7, 2.4, '#fff').geometry.translate(x * U, -y * U, 0))), material: SILVER }, .9) });
  rs('ethernet', [[341.4, 220.8]], b.rj45()); rs('midi', [[370.3, 216.2], [395.7, 216.2]], din); rs('aes', [[427.4, 215]], b.xlrM()); rs('ultranet', [[461.7, 215]], b.ether()); rs('aes50', [[495.4, 215], [521.4, 215]], b.ether()); sc([427.4, 461.7, 495.4, 521.4], [215]);
  rs('aux', grid([818.6, 792.6, 766.5, 740.5, 714.5, 651], [205.4, 224.3]), trs()); rs('aux', [[675.5, 208], [675.5, 222]], b.rca('#b81c26')); rs('aux', [[689.2, 208], [689.2, 222]], b.rca('#e6e6e2')); r.screws([[682.3, 215]], 1.6);
  r.screws([[49, 136.8], [49, 215], [842, 136.8], [842, 215], ...seq(48.4, 7, 132.4).filter((_, i) => i != 3).map(x => [x, 105.2])], 2.4);
  /* cooling slots and screws on the back of the arm */
  { const g = k.group(scene, 0, 205 * U, zOf(537.9)); g.rotation.x = -(90 - 50) * Math.PI / 180; const a = b.panel(g, 'right', W0, 40, 1, 0, 0, 0), n = 51; a.many(null, [...seq(77.9, n, 15).map(x => [x, 18]), ...seq(85.4, n - 1, 15).map(x => [x, 22.6])], [{ ...S(b.rbox(12, 2, .15, .9, pl('#030404'), .02)), flat: 1 }], { z: .08 }); a.screws(seq(70, 7, 125).map(x => [x, 12]), 2); }
  /* ---- headphone sockets, in the sloping front plate under the arm ---- */
  { const th = Math.atan2(27.7, 16), g = k.group(scene, 0, 36 * U, zOf(70)); g.rotation.x = Math.PI / 2 - th; const f = b.panel(g, 'left', W0, 26, 1, 0, 0, 0); f.many('phones', [[75.5, 13], [815.5, 13]], [S(b.ring(10.4, 7, 1, pl('#0c0d0d'))), S(b.ring(6.4, 3.3, 3.6, metal('#c9cdcc'))), S(b.cyl(3.4, .5, pl('#000')))], { z: .3, zoom: 5, el: -.1 }); f.screws([[26, 13], [865, 13]], 2); }
}

const at = (x, d, h) => [(x - W0 / 2) * U, h * U, (D0 - d) * U];
Guide({
  title: 'Midas M32', maker: 'Midas', example: 'phantom power',
  intro: 'Every button, screen and connector of the M32 digital mixer, explained from the manual.',
  manual: { url: MANUAL.url, name: 'Official M32 user manual (PDF)', date: 'October 2014, copy at the dealer Full Compass', offset: MANUAL.offset, page: p => typeof p == 'string' ? MANUAL.live.url + '#page=' + MANUAL.live.pdf(+p.slice(4)) : MANUAL.url + '#page=' + p, label: p => typeof p == 'string' ? 'page ' + p.slice(4) + ' of the DN32-LIVE guide' : 'page ' + p },
  models: [{ id: 'm32', n: 'M32' }, { id: 'live', n: 'M32 LIVE', over: { title: 'Midas M32 LIVE', intro: 'Every button, screen and connector of the M32 LIVE digital mixer with its SD card recorder, explained from the manuals.' } }],
  sources: [{ n: 'M32 user manual, pages 50 and 51: dimension drawings (shape, sizes and positions)', url: MANUAL.url + '#page=50' },
    { n: 'M32 LIVE quick start guide, pages 16 to 23: control surface, rear panel, specifications', url: 'https://leisuretec.co.uk/cdn/shop/files/M32_LIVE_Quick_Start_Guide.pdf#page=9' },
    { n: 'Klark Teknik DN32-LIVE quick start guide: the recording card of the M32 LIVE', url: MANUAL.live.url },
    { n: 'Klark Teknik DN32-LIVE product document: photo of the front of the card', url: 'https://r2.gear4music.com/media/64/647172/download_647172.pdf' }],
  dist: 22, center: [0, 1.2, 0], floor: 0,
  views: {
    all: { n: 'Overview', az: -16, el: 40, d: 19.5, t: [0, 1.1, 0] }, top: { n: 'From above', az: 0, el: 78, d: 20, t: [0, 1.2, 0] },
    strip: { n: 'Channel strip', az: 0, el: 42, d: 9.4, t: at(250, 450, 178) }, screen: { n: 'Display', az: 0, el: 42, d: 7.6, t: at(620, 450, 178) }, input: { n: 'Inputs', az: 0, el: 66, d: 10.6, t: at(255, 215, 100) }, bus: { n: 'Groups and main', az: 0, el: 66, d: 9.6, t: at(590, 215, 100) }, assign: { n: 'Show and assign', az: 0, el: 66, d: 8.6, t: at(780, 215, 100) },
    rear: { n: 'Rear', az: 180, el: 6, d: 16.5, t: [0, 1.4, 0] }, front: { n: 'Front', az: 0, el: 4, d: 16.5, t: [0, 1.5, 0] }, side: { n: 'Side', az: 90, el: 4, d: 13.5, t: [0, 1.5, 0] },
  },
  start: { n: 'Pick a control', what: 'Drag to turn the console. Tap any knob, button, fader or socket to read what it does. New to mixers? Start with Select, then Gain, then the channel fader.' },
  groups: GROUPS.map(g => ({ zoom: 6, ...g })), controls: CONTROLS, menus: MENUS, tasks: TASKS, gaps: GAPS, build,
  unsure: ['The drawings show no underside, so only the feet are there.', 'The lights show the positions in the manual’s pictures, not a real sound.', 'The frames around the sections come from the pictures, so they can be off by a millimeter or two.'],
  modelNote: 'Shape, sizes and positions come from the drawings on pages 50 and 51 of the manual. Labels and colors follow the pictures of the panels. The Midas logos are left out.',
});
}

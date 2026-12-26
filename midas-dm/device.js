/* Midas DM12 and DM16. Content is in content.js, the knobs, keys and faders in ../midas-venice-f/venice.js.
   Scale: U scene units per mm. Sizes: specification on PDF page 26. Places and prints: the flat photos by Midas (px of the DM16 photo, 0.2219 mm each). */
{
const U = 1 / 70, D = 370, Q = .2219;
const Y = p => (p - 4) * Q, MODEL = { dm16: { N: 12, W: 438 }, dm12: { N: 8, W: 328 } };
/* Side outline, F from the rear: flat top, bend, sloping front. */
const TOP = [[2, 87.5], [341, 36.2], [345, 35], [347.5, 32.4], [350, 28.6], [353, 23.6], [356, 18.6], [359, 13.6], [361.5, 9.4], [364, 5.2], [365.6, 2.4], [367, 0]];

function build(k, model) {
  const id = MODEL[model] ? model : 'dm16', { N, W } = MODEL[id], T = k.T, scene = k.scene, b = BehringerParts(k, U), { pl, metal, S } = b, v = Venice(k, b, U), C = v.C; b.light();
  C.navy = '#26264f'; C.white = '#f4f6fb'; const navy = pl('#26264f'), CHROME = metal('#d5d3cf', .3, .85), INK = '#23245c', RED = '#d8352b';
  const col = i => (W - 27 * (N + 4)) / 2 + 13.5 + 27 * i, bd = i => col(i) - 13.5, G = i => col(N + i);
  const grp = (y, z, r = 0) => { const g = k.group(scene, 0, y * U, z * U); g.rotation.x = r; return g; }, ZC = D / 2, FT = 8.5;

  /* ================= case ================= cross-sections from rear to front, bottom corners rounded with 28 mm */
  const lv = [0, .4, 1.2, 2.6, 4.6, 7.4, 11, 15.4, 21, 28, 90], ins = y => y >= 28 ? 0 : 28 - Math.sqrt(28 * 28 - (28 - y) ** 2), pos = [], q = (a, c, d, e) => pos.push(...a, ...c, ...d, ...a, ...d, ...e);
  const P = (s, F, y) => [s * (W / 2 - ins(y)) * U, (y + FT) * U, (F - ZC) * U];
  TOP.forEach(([F, h], i) => { if (!i) return; const [F0, h0] = TOP[i - 1]; q(P(-1, F0, h0), P(-1, F, h), P(1, F, h), P(1, F0, h0)); q(P(1, F0, 0), P(1, F, 0), P(-1, F, 0), P(-1, F0, 0));
    for (let j = 1; j < lv.length; j++) { const a = Math.min(lv[j - 1], h0), c = Math.min(lv[j], h0), d = Math.min(lv[j - 1], h), e = Math.min(lv[j], h); q(P(1, F0, a), P(1, F0, c), P(1, F, e), P(1, F, d)); q(P(-1, F0, c), P(-1, F0, a), P(-1, F, d), P(-1, F, e)); } });
  for (let j = 1; j < lv.length; j++) { const a = Math.min(lv[j - 1], 87.5), c = Math.min(lv[j], 87.5); q(P(-1, 2, a), P(-1, 2, c), P(1, 2, c), P(1, 2, a)); }
  const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(pos.length / 3 * 2), 2)); geo.computeVertexNormals(); const body = new T.Mesh(geo, navy); body.castShadow = true; scene.add(body); k.part('case', body, { press: 0 });
  for (const x of [-1, 1]) for (const F of [42, 318]) { const f = b.cyl(9, FT + 1, pl('#15151a'), 10.8); f.rotation.x = -Math.PI / 2; f.position.set(x * (W / 2 - 42) * U, 0, (F - ZC) * U); scene.add(f); k.part('case', f, { press: 0 }); }
  for (const s of [-1, 1]) for (const [F, d] of [[10, 8], [130, 8], [250, 8], [334, 8], [10, 38]]) { const h = 87.5 - (F - 2) * .1512 - d, c = b.cyl(3.4, 1.8, pl('#141418'), 2.6); c.rotation.y = s * Math.PI / 2; c.position.set(s * W / 2 * U, (h + FT) * U, (F - ZC) * U); scene.add(c); k.part('case', c, { press: 0 }); }
  const th = Math.atan2(51.3, 339), len = 347, mid = [2 + len / 2 * Math.cos(th), 87.5 - len / 2 * Math.sin(th) + FT], u = b.panel(grp(mid[1], mid[0] - ZC, th), 'top', W, len, 1, 0, 0, .15);

  /* ================= printing ================= */
  const draw = (g, L) => { const p = v.pen(g, L), t = (s, x, y, z = 2.9, c = C.white, al) => p.t(s, x, Y(y), z, c, al), fr = (x0, y0, x1, y1, r = 1.8) => p.frame(x0, Y(y0), x1, Y(y1), r, C.white, .6), hd = (x0, y0, x1, y1, n, z = 3.4) => { p.box(x0, Y(y0), x1, Y(y1), C.white, 1.4); n && t(n, (x0 + x1) / 2, (y0 + y1) / 2 + 1, z, INK); };
    const ring = (x, y, c, n = 10) => { g.fillStyle = c; const s = L.s, r = 5.6; for (let i = 0; i < n; i++) { g.save(); g.translate(L.X(x), L.Y(Y(y))); g.rotate((i - (n - 1) / 2) * 2.36 / ((n - 1) / 2)); g.fillRect(-(n > 10 ? .5 : .8) * s, -(r + 1.5) * s, (n > 10 ? 1 : 1.6) * s, 2 * s); g.restore(); } };
    const kn = (x, y, name, lo, hi, top, c, d = 8.4, n) => { ring(x, y, c, n); t(name, x - 12.8, y - 32, 2.9, c, 'left'); t(lo, x - d * .5, y + 30.5, 2.1, c); t(hi, x + d * .55, y + 30.5, 2.1, c); if (top != null) t(top, x, y - 37, 2.1, c); };
    for (let i = 0; i < N + 2; i++) { const s = i >= N, x = col(i), a = s ? `${N + 1 + 2 * (i - N)}` : i + 1, z = s ? +a + 1 : 0;
      if (!s) { hd(x - 12.9, 24, x + 12.9, 65); t(a, x + 11.6, 38, 3.6, INK, 'right'); t('mic', x + 12.8, 73, 2.9, C.white, 'right'); t('line', x - 12.8, 202, 2.9, C.white, 'left'); t('insert', x - 12.8, 291, 2.9, C.white, 'left'); kn(x, 424, 'gain', '10', '60', '30', C.white); }
      else { fr(x - 12.9, 256, x + 12.9, 461); hd(x - 12.9, 256, x + 12.9, 297); t(a + '-' + z, x + 11.8, 269, 3.5, INK, 'right'); t('l', x - 9.6, 305); t('(mono)', x + 11.8, 374, 2.4, C.white, 'right'); t('r', x - 9.6, 394); kn(x, 586, 'gain', '-20', '+20', '0', C.white); }
      const y0 = s ? 624 : 461; p.box(x - 12.9, Y(y0), x + 12.9, Y(789), C.white, 1.4); for (const y of s ? [704] : [542, 704]) p.ln([[x - 12.9, Y(y)], [x + 12.9, Y(y)]], INK, .4);
      const e = s ? 667 : 505; kn(x, e, 'treble', '-15', '+15', '0', INK); t('12k', x - 12.4, e, 2.8, INK, 'left'); if (!s) { kn(x, 586, 'freq', '150', '3.5k', '750', INK, 10); kn(x, 667, 'mid', '-15', '+15', '0', INK); } kn(x, 748, 'bass', '-15', '+15', '0', INK); t('80', x - 12.4, 748, 2.8, INK, 'left');
      kn(x, 829, 'aux 1', '0', '10', null, C.white); kn(x, 910.7, 'aux 2', '0', '10', null, C.white); kn(x, 992, s ? 'bal' : 'pan', 'l', 'r', 'c', C.white, 8, 15); t('pfl', x - 6.4, 1096); t('mute', x + 6.4, 1096); t('peak', x, 1122); }
    /* faders */
    const SC = [['10', 1201], ['5', 1230.5], ['0', 1260], ['5', 1289], ['10', 1318], ['15', 1347], ['20', 1376], ['25', 1399], ['30', 1422], ['40', 1445], ['50', 1460], ['∞', 1474]];
    for (let i = 0; i < N + 4; i++) { const x = col(i); for (const [n, y] of SC) { const w = n == '0' || n == '∞' || y == 1201 ? .55 : .35; p.ln([[x + (i == N + 3 ? -12.4 : -13.2), Y(y)], [x + 7, Y(y)]], C.white, w); t(n, x + 12, y, n == '∞' ? 3.2 : 2.5, C.white, 'right'); } if (i < N + 3) { const r = i < N + 2 ? 13.2 : 40.2; p.ln([[x - 13.2, Y(1201)], [x - 13.2, Y(1534)], [x - 11, Y(1544)], [x + r - 2.2, Y(1544)], [x + r, Y(1534)], [x + r, Y(1201)]], C.white, .5); hd(x - 11.6, 1500, x + r - 1.6, 1535); }
      if (i < N) t(i + 1, x + 11, 1519, 3.5, INK, 'right'); else if (i < N + 2) { const a = N + 1 + 2 * (i - N); t(`${a} stereo ${a + 1}`, x, 1519, 3, INK); } } t('l', G(2) - 10, 1519, 3.5, INK); t('mix', bd(N + 3), 1519, 3.5, INK); t('r', G(3) + 10, 1519, 3.5, INK);
    /* output section */
    const A = G(0) - 12.9, B = G(1) + 12.9, E = G(2) - 12.9, F = G(3) + 12.9, X = d => G(2) + (d - 1789.5) * Q; fr(A, 25, B, 142); hd(A, 25, B, 65, 'monitor out'); t('l', A + 3.8, 73); t('r', G(1) - 9.6, 73); fr(A, 149, B, 249); t('aux out', bd(N + 1), 161); for (const [i, n] of [[0, '1'], [1, '2']]) { t('aux', G(i) - 9.4, 177); t(n, G(i) - 9.4, 191); }
    t('DM' + (N + 4), bd(N + 1), 501, 7.4); fr(E, 25, F, 286); hd(E, 25, F, 65, 'main out'); t('master left', G(2), 73, 2.8); t('master right', G(3), 73, 2.8); t('insert', E + 1, 202, 2.9, C.white, 'left'); t('insert', G(3) - 12, 202, 2.9, C.white, 'left');
    fr(E, 293, F, 461); p.ln([[X(1871), Y(293)], [X(1871), Y(461)]], C.white, .5); p.ln([[E, Y(379)], [X(1871), Y(379)]], C.white, .5); hd(X(1871), 293, F, 333, 'phones'); t('2 track', X(1802), 311, 3.2); t('record out', X(1802), 446, 3.2); for (const y of [347, 411]) { t('l', X(1738), y); t('r', X(1864), y); p.ln([[X(1780), Y(y)], [X(1824), Y(y)]], C.white, .4); }
    { const x = L.X(X(1920)), y = L.Y(Y(358)), s = L.s; g.strokeStyle = g.fillStyle = C.white; g.lineWidth = .5 * s; g.beginPath(); g.arc(x, y, 2.9 * s, Math.PI, 0); g.stroke(); for (const d of [-1, 1]) g.fillRect(x + d * 2.7 * s - .8 * s, y, 1.6 * s, 2.8 * s); }
    fr(E, 541, F, 639); hd(E, 541, F, 582, 'phantom power'); t('+48V', G(2), 629, 2.7); { const x = X(1911), P = [[x - 3.4, 623], [x + 3.4, 623], [x, 595]]; g.fillStyle = C.white; g.beginPath(); P.forEach(([a, c], i) => g[i ? 'lineTo' : 'moveTo'](L.X(a), L.Y(Y(c)))); g.fill(); t('!', x, 614, 4, '#1f1f55'); }
    fr(E, 645, F, 789); hd(E, 645, F, 686, 'local monitor'); for (const [i, n] of [[2, 'local'], [3, 'phones']]) { t(n, G(i), 700, 3); ring(G(i), 748, C.white); t('0', G(i) - 4.4, 779, 2.1); t('10', G(i) + 4.4, 779, 2.1); }
    const m0 = X(1847), m1 = X(1854); fr(E, 796, m0, 1135); t('aux masters', G(2), 810, 3); const sw = (y, n, d) => { const x = X(1752); p.box(x - 1.8, Y(y) + .6, x + 1.8, Y(y) + 1, C.white, .1); p.box(x - 1.1, Y(y) - (d ? .1 : 1), x + 1.1, Y(y) + .7, C.white, .1); t(n, X(1761), y, 2.8, C.white, 'left'); }; sw(868, 'aux 1 pre'); sw(882, 'aux 1 post', 1); sw(943, 'aux 2 pre'); sw(957, 'aux 2 post', 1); p.ln([[E, Y(973)], [m0, Y(973)]], C.white, .5); t('2 track', G(2), 990, 3.2); t('monitor', G(2), 1047); t('mix', G(2), 1122);
    fr(m1, 796, F, 1135); hd(m1, 796, F, 836, 'master meters', 2.9); t('pow', X(1888), 846, 2.8); t('pfl', X(1934.5), 846, 2.8); t('mix/solo', X(1911), 881, 2.8); MT.forEach(([n, y]) => t(n, X(1911), y, 2.4)); t('l', X(1888), 1124, 2.8); t('r', X(1934.5), 1124, 2.8);
  };
  const MT = [['+16', 898.5], ['+10', 921], ['6', 944.5], ['3', 968], ['0', 991], ['-3', 1014], ['-6', 1037], ['-12', 1060], ['-16', 1083.5], ['-22', 1107]], nt = N / 4 + 1;
  for (let i = 0; i < nt; i++) u.print(W * i / nt, 0, W * (i + 1) / nt, len, C.navy, draw, 10);

  /* ================= controls ================= */
  const X = d => G(2) + (d - 1789.5) * Q, at = (id, x, y, l, o) => v.at(id, u, x, Y(y), l, o), K = { turn: 1, press: 0, zoom: 5 }, B = { press: 1, zoom: 5 }, Z = { press: 0, zoom: 5 }, GS = '#7b7a78', WS = '#e4e3dc', kn = (c, s) => v.knob(5.3, 14, c, s);
  const JK = [S(b.cyl(6.9, 1.6, CHROME)), S(b.ring(5.4, 3.4, 4.6, CHROME)), S(b.cyl(3.5, 1.9, pl('#050506')))], W1 = v.key('#ecebe4', 9.6, 6, null, null, 3.4), R1 = v.key(RED, 9.6, 6, null, null, 3.4), W2 = v.key('#ecebe4', 7.4, 6, null, null, 3.4), PK = v.led('#6e1a1a', 1.5), SL = v.slot(68), J = (id, x, y) => at(id, x, y, JK, { zoom: 4 }), sil = [], blk = [];
  const XL = (id, x, y, l) => { at(id, x, y, l, { zoom: 4 }); sil.push([x - 10, Y(y - 45)], [x + 10.1, Y(y + 46)]); }, XF = b.xlrF({ latch: 0 }), XM = b.xlrM();
  for (let i = 0; i < N + 2; i++) { const s = i >= N, x = col(i);
    if (!s) { XL('mic', x, 140, XF); J('line', x, 244); J('insert', x, 333); at('gain', x, 424, kn('#2b2b2d', GS), K); at('treble', x, 505, kn(C.wht, GS), K); at('freq', x, 586, kn('#1fb0f0', GS), K); at('mid', x, 667, kn('#1fb0f0', GS), K); }
    else { J('stin', x, 334); J('stin', x, 424); at('sgain', x, 586, kn('#2b2b2d', GS), K); at('treble', x, 667, kn(C.wht, GS), K); }
    at('bass', x, 748, kn('#7d7d7b', GS), K); at('aux', x, 829, kn('#0f8a5a', WS), K); at('aux', x, 910.7, kn('#0f8a5a', WS), K); at(s ? 'bal' : 'pan', x, 992, kn('#e0301e', WS), K); at('pfl', x - 6.4, 1069, W1, B); at('mute', x + 6.4, 1069, R1, B); at('peak', x, 1106, PK, Z); at(null, x, 1338, SL); at('fader', x, 1260, s ? v.fader('#0a7a50', '#ffffff') : v.fader('#d6d5cd', '#22242a'), Z); }
  J('monout', G(0), 103); J('monout', G(1), 103); J('auxout', G(0), 207); J('auxout', G(1), 207); for (const i of [2, 3]) { XL('main', G(i), 140, XM); J('mainins', G(i), 244); at(null, G(i), 1338, SL); at('mix', G(i), 1260, v.fader('#dc2a1e', '#ffffff'), Z); } J('hp', X(1920), 424);
  const RC = c => [S(b.ring(6.2, 4.9, 1.6, pl('#111114'))), S(b.ring(4.2, 2, 6.6, pl(c))), S(b.cyl(4.9, .8, pl('#111114'))), S(b.cyl(2, 1.4, pl('#050506')))], RW = RC('#f2f2ee'), RR = RC('#e02a24'); for (const [id, y] of [['track', 347], ['rec', 411]]) { at(id, X(1770), y, RW, { zoom: 4 }); at(id, X(1834), y, RR, { zoom: 4 }); }
  at('phled', G(2), 609, PK, Z); at('phkey', X(1851), 609, v.key(RED, 7.4, 6, null, null, 3.4), B); at('local', G(2), 748, kn('#e0301e', WS), K); at('phones', G(3), 748, kn('#8a8a88', WS), K); at('auxpre', G(2), 840, W2, B); at('auxpre', G(2), 915, W2, B); at('trmon', G(2), 1020, W2, B); at('trmix', G(2), 1095, W2, B);
  at('pow', X(1888), 863.5, v.led('#ffb020', 1.7), Z); at('pflled', X(1934.5), 863.5, v.led('#6e1a1a', 1.7), Z); MT.forEach(([, y], j) => { for (const x of [1888, 1934.5]) at('meters', X(x), y, v.led(j < 2 ? '#8e1c1c' : j < 5 ? '#ffe02a' : '#5ad81e', 1.7), Z); }); v.done();
  for (const i of id == 'dm16' ? [1, 7, 11] : [1, 4, 7]) blk.push([bd(i), 424]); for (const i of id == 'dm16' ? [1, 7] : [1, 5]) blk.push([bd(i), 829]); blk.push([bd(N + 1), 586], [X(1943), 561], [X(1802), 379], [X(1850.5), 980]); for (let i = 1; i < N + 3; i += 3) blk.push([bd(i), 1146]); for (let i = 1; i < N + 4; i += 2) blk.push([bd(i), 1486]);
  u.screws(sil, 2.1, '#c9cbd0'); u.screws(blk.map(([x, y]) => [x, Y(y)]), 2.6, '#17171b');

  /* ================= rear ================= from the left as seen from behind */
  const r = b.panel(grp(FT + 43.75, 2 - ZC), 'right', W, 87.5, 1, 0, 0, .1), M = 67.7, Pw = 94.6;
  r.print(40, 30, 120, 86, '#26264f', (g, L) => { L.t('power', Pw, 51, 3.4, C.white); L.t('on', Pw, 55, 3.4, C.white); }, 10);
  r.many('mains', [[M, 62.7]], [S(b.rbox(31, 33.6, 2, 1.6, pl('#101013'), .4)), S(b.rbox(24, 9, 2.8, .8, pl('#1c1c20'), .3), 0, 0, 10), S(b.rbox(10, 5, 3.4, .5, pl('#141417'), .3), 0, 0, 10), ...b.iec().map(l => { l.geo.translate(0, -6.8 * U, 1.6 * U); return l; })], { zoom: 5 });
  r.many('power', [[Pw, 69]], b.rocker(12.6, 18.8), { zoom: 5 }); r.screws([[M, 41], [Pw, 41]], 2.6, '#17171b');
}
const V = id => { const { W } = MODEL[id], w = W / 438, x = mm => (mm - W / 2) * U; return {
  all: { n: 'Overview', az: -20, el: 48, d: 6 + 4.4 * w, t: [0, .6, .1] }, top: { n: 'From above', az: 0, el: 80, d: 5.6 + 4 * w, t: [0, .6, 0] }, inp: { n: 'Channel inputs', az: 0, el: 74, d: 4, t: [x(68), 1.2, -1.7] }, eq: { n: 'Equaliser and aux', az: 0, el: 72, d: 4, t: [x(68), 1, -.3] }, fad: { n: 'Faders', az: 0, el: 72, d: 4, t: [x(68), .7, 1.4] }, out: { n: 'Outputs', az: 0, el: 74, d: 4, t: [x(W - 58), 1.2, -1.7] }, mas: { n: 'Master section', az: 0, el: 72, d: 4, t: [x(W - 58), 1, -.1] }, mix: { n: 'Mix faders', az: 0, el: 72, d: 4, t: [x(W - 58), .7, 1.4] },
  rear: { n: 'Rear', az: 180, el: 10, d: 4.6 + 4.4 * w, t: [0, .7, -2.6] }, side: { n: 'Side', az: 90, el: 6, d: 8, t: [0, .7, 0] } }; };
const MAN = { url: MANUAL.url, name: 'Midas DM16/DM12 quick start guide (PDF)', date: MANUAL.date, page: p => MANUAL.url + '#page=' + p, label: p => 'page ' + p };
const SRC = [{ n: 'DM16/DM12 quick start guide', url: MANUAL.url }, { n: 'Midas DM16 product page: photos', url: 'https://www.midasconsoles.com/en/products/0601-AHA' }, { n: 'Midas DM12 product page: photos', url: 'https://www.midasconsoles.com/en/products/0601-AHB' }];
const over = (id, n, m, size) => ({ title: 'Midas ' + n, intro: `Every knob, key, fader and socket of the Midas ${n} analogue mixer, explained from the maker's guide. It has ${m} mono channels, 2 stereo channels and 2 aux sends. Size ${size}.`, manual: MAN, sources: SRC, views: V(id) });
Guide({
  title: 'Midas DM12 and DM16', maker: 'Midas', example: 'phantom power', intro: '', manual: MAN, sources: SRC,
  models: [{ id: 'dm16', n: 'DM16', over: over('dm16', 'DM16', 12, '438 x 370 x 95 mm, 5 kg') }, { id: 'dm12', n: 'DM12', over: over('dm12', 'DM12', 8, '328 x 370 x 95 mm, 3.9 kg') }],
  dist: 10, center: [0, .6, 0], floor: 0, views: V('dm16'),
  start: { n: 'Pick a control', what: 'Drag to turn the mixer. Tap any knob, key, fader or socket to read what it does. New to this mixer? Follow one channel from the MIC socket down to its fader.' },
  groups: GROUPS.map(g => ({ zoom: 5, ...g })), controls: CONTROLS, tasks: TASKS, gaps: GAPS, unsure: UNSURE, build,
  modelNote: 'Sizes come from the specification. The places of the controls and the prints come from the flat photos by Midas. The logos are left out.',
});
}

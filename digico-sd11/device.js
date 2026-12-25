/* DiGiCo SD11: 3D model and the Guide() call. Text is in content.js, the touch screen in ../digico-shared/, this console's own values in cfg.js.
   Positions: DiGiCo's scale drawings (SD Range brochure 2016, p. 31). Top view: 1 drawing unit = .6802 mm; at(x, y) below takes drawing units, y runs from the back to the front.
   Colours and printing: the large photo in the SD11 User Manual, p. 14. Back: the labelled photo in the brochure, p. 31. */
{
const U = 1 / 70, W = 496.8, K = .6802, Z0 = 314, zOf = d => (Z0 - d) * U, xOf = x => (x - W / 2) * U, A0 = 10.05, rad = Math.PI / 180, CA = Math.cos(A0 * rad), hOf = d => 144.35 + d * .1771;
const at = (x, y) => [(x - 41) * K, (y - 98) * K / CA];
function build(k) {
  const b = BehringerParts(k, U, .42), p = SDParts(k, b, U), { S, pl, metal, T } = b, scene = k.scene, FONT = b.FONT; b.light();
  const st0 = SD.clone(), BODY = pl('#232427'), PAD = new T.MeshPhongMaterial({ color: b.lin('#34373f').multiplyScalar(.42), specular: '#1c1d21', shininess: 22 }), PADT = '#0f1013';
  const X = x => x - W / 2, L0 = 31.3, L1 = 465.9, side = a => p.round(a.map(([x, y, r]) => [(967 - y) * K, (x - 9) * K, r]));

  /* ================= body ================= */
  p.slab([[547.6, 0], [547.6, 167], [591, 167], [591, hOf(591) - 2], [37, hOf(37) - 2], [37, 86], [55.8, 0]], X(L0), X(L1), BODY, 0, Z0);
  p.slab(side([[270, 98], [388, 98], [386, 40, 26], [290, 26, 22], [272, 90, 2]]), X(L0 + .6), X(L1 - .6), PAD, 2, Z0);
  p.slab(side([[133, 895], [236, 912], [224, 970, 24], [127, 953, 20]]), X(L0 + .6), X(L1 - .6), PAD, 2, Z0);
  const CH = side([[290, 26, 25], [385, 42, 28], [224, 970, 25], [126, 953, 22], [131, 862, 12], [161, 852, 16], [173, 688, 22], [145, 664, 10], [165, 384, 14], [235, 372, 45], [270, 300], [292, 180, 35], [256, 148, 10]]);
  for (const s of [0, 1]) {
    p.slab(CH, X(s ? L1 : 0), X(s ? W : L0), PAD, 5, Z0);
    const face = (x, i) => { const f = b.panel(null, 'left', 640, 258, 1, 0, 0, 0); f.f.rotation.set(0, s ? Math.PI / 2 : -Math.PI / 2, 0); f.f.position.set(X(s ? W - x : x) * U, 129 * U, 0); scene.add(f.f); return f; };
    const sp = (x, y) => { const d = (967 - y) * K, h = (x - 9) * K; return [s ? 320 + d - Z0 : 320 + Z0 - d, 258 - h]; }, f = face(0), c = face(L0 - .3);
    f.screws([[341, 124], [193, 504], [208, 880]].map(q => sp(...q)), 7.5, '#121316');
    c.screws([[67, 173], [155, 173], [20, 196], [20, 303], [20, 411], [20, 518], [20, 625], [20, 733], [20, 840], [32, 874], [114, 889]].map(q => sp(...q)), 3, '#6d7074'); c.screws([[125, 263], [125, 368]].map(q => sp(...q)), 11, '#1b1c1f');
    c.many('fan', [sp(178, 316)], [{ ...S(b.cyl(39, .3, pl('#050506'))), flat: 1 }, S(b.ring(40.5, 37.5, 1.6, pl('#8b8e92'))), ...[31, 25, 19, 13, 7].map(r => S(b.ring(r, r - 1.8, 1.4, pl('#85888c')))), ...[45, 135].map(a => { const m = b.box(80, 2, 1.1, pl('#85888c')); m.geometry.rotateZ(a * rad); return S(m); })], { zoom: 4.5, press: 0, n: [s ? 1 : -1, 0, 0], az: s ? 90 : -90 });
    const ink = (pan, t, w, h, q, ang, col) => { const m = new T.Mesh(new T.PlaneGeometry(w * U, h * U), new T.MeshBasicMaterial({ map: b.tex(1024, 1024 * h / w, (g, W, H) => { g.fillStyle = col; let z = H * .95; g.textAlign = 'center'; g.textBaseline = 'middle'; do { g.font = `700 ${z}px ${FONT}`; z *= .96; } while (g.measureText(t).width > W * .98); g.fillText(t, W / 2, H * .54); }), transparent: true, depthWrite: false })); m.userData.ink = 1; m.rotation.z = (s ? 1 : -1) * ang * rad; pan.put(m, ...sp(...q), .5); };
    ink(f, 'DiGiCo', 96, 17, [312, 262], s ? 10 : -10, PADT); ink(c, 'SD11', 146, 24, [75, 306], 0, '#3c3f45');
  }
  for (const x of [95, W - 95]) for (const y of [270, 790]) { const f = p.add(b.cyl(12, 3.5, pl('#0a0a0b'), 11)); f.rotation.x = Math.PI / 2; f.position.set(X(x) * U, -1.7 * U, zOf((967 - y) * K)); }

  /* ================= the working surface ================= */
  const PW = L1 - L0, PH = 814 * K / CA, G = p.plane(314.2, 200.1, A0, Z0); p.add(b.box(PW, PH, 2, BODY), G).position.z = -1.05 * U;
  const P = b.panel(G, 'left', PW, PH, 1, 0, 0, .1), OU = { zoom: 5, press: 1, n: [0, CA, Math.sin(A0 * rad)], az: 0 }, up = (i, xy, ls, o) => P.many(i, xy.map(a => at(...a)), ls, { ...OU, ...o });
  const LIT = [], lit = (i, xy, geo, z, f) => xy.forEach((a, j) => { const m = new T.Mesh(geo, new T.MeshBasicMaterial({ toneMapped: false })); m.userData.ink = 1; m.userData.part = i; P.put(m, ...at(...a), z); LIT.push([m.material, s => f(s, j)]); });
  /* silver key: only its rim lights up */
  const uk = (i, xy, f = () => 0, c = '#ff3038', o) => { up(i, xy, p.rkey(), o); lit(i, xy, p.ringG, 2.15, (s, j) => { const v = f(s, j); return v ? v === 1 ? c : v : '#5a5d60'; }); };
  const KN = p.knob().slice(1).map(l => { const g = l.geo.clone().scale(.93, .93, .95).translate(0, 0, -2.3 * U); return { ...l, geo: g }; }), kn = (i, xy) => up(i, xy, KN, { press: 0 });
  const sqG = new T.PlaneGeometry(12.4 * U, 11 * U), SQ = [S(b.rbox(15.6, 14, .9, 1.4, pl('#08080a'), .2)), { ...S(b.rbox(13.9, 12.4, 3, 1.4, pl('#24262a'), .7), .4), flat: 1 }], sq = (i, xy, f, o) => { up(i, xy, SQ, o); lit(i, xy, sqG, 3.95, f); };

  /* ================= printing ================= */
  const YL = '#d9e020', WH = '#d6d9da', BG = '#1b1c1e', PN = '#232427', FX = Array.from({ length: 12 }, (_, i) => 129 + 37.36 * i), RX = Array.from({ length: 12 }, (_, i) => 137 + 37.27 * i), KX = Array.from({ length: 12 }, (_, i) => 122 + 37.3 * i), ODD = i => i % 2 == 0;
  const SC = [['10', 212.6], ['5', 201], ['0', 188], ['5', 176], ['10', 164.3], ['20', 152.7], ['30', 141.5], ['40', 129.9], ['50', 121.4], ['60', 116.6], ['∞', 111.9]].map(([t, d]) => [t, 736 - (d - 188) / K]);
  P.print(0, 0, PW, PH, PN, (g, q) => {
    const V = (x, y) => { const [a, c] = at(x, y); return [q.X(a), q.Y(c)]; }, s = q.s;
    const path = (pts, r = 3, open) => { const v = pts.map(a => V(...a)); g.beginPath(); if (open) { g.moveTo(...v[0]); for (let i = 1; i < v.length - 1; i++) g.arcTo(...v[i], ...v[i + 1], r * s); g.lineTo(...v.at(-1)); } else { const n = v.length; g.moveTo((v[0][0] + v[n - 1][0]) / 2, (v[0][1] + v[n - 1][1]) / 2); for (let i = 0; i < n; i++) g.arcTo(...v[i], ...v[(i + 1) % n], r * s); g.closePath(); } };
    const ln = (pts, w = .7, r = 3, c = YL, open = 1) => { path(pts, r, open); g.strokeStyle = c; g.lineWidth = w * s; g.lineCap = 'butt'; g.lineJoin = 'round'; g.stroke(); }, box = (x0, y0, x1, y1, w = .7, r = 3, c = YL) => ln([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], w, r, c, 0), fill = (pts, c, r = .2) => { path(pts, r); g.fillStyle = c; g.fill(); };
    const t = (a, x, y, z = 2.6, c = WH, al = 'center') => q.t(a, ...at(x, y), z, c, al), arc = (x, y, up = 0, r = 6.6, w = .7) => { const [a, c] = V(x, y), m = up ? -Math.PI / 2 : Math.PI / 2; g.beginPath(); g.arc(a, c, r * s, m - .85, m + .85); g.strokeStyle = YL; g.lineWidth = w * s; g.stroke(); }, dot = (x, y, r, c) => { g.fillStyle = c; g.beginPath(); g.arc(...V(x, y), r * s, 0, 7); g.fill(); }, tri = (x, y, r, d, c = YL) => fill({ u: [[0, -r], [r, r], [-r, r]], d: [[0, r], [r, -r], [-r, -r]], l: [[-r, 0], [r, -r], [r, r]], r: [[r, 0], [-r, -r], [-r, r]] }[d].map(([a, e]) => [x + a, y + e]), c);
    const link = (kx, ky, nx, ny) => { ln([[kx + 6.5, ky - 9.5], [kx + 9, ky - 12], [nx - 4, ny + 9]], .7, .1); };
    /* top row */
    t('mute', 68, 114.5, 2.5); t('talk', 132, 114.5, 2.5); [68, 132].forEach(x => arc(x, 127)); t('headphones', 83, 143.5, 2.9); t('talkback', 145, 143.5, 2.9); t('0', 91.500, 138, 1.9); t('11', 106, 138, 1.9); t('gain', 166, 139.500, 2.1);
    [193, 320].forEach((x, i) => { ['afl', 'single', 'clear'].forEach((a, j) => { t(a, x + 19 * j, 114.5, 2.3); arc(x + 19 * j, 127); }); t('solo ' + (i + 1), x + 19, 143.5, 2.9); t('trim', x + 70, 139, 2.1); });
    for (let j = 0; j < 7; j++) ln([[284.500 + 2.5 * j, 114], [284.500 + 2.5 * j, 127], [284.500 + 2.5 * j, 138]], .35, .1); box(281.500, 113, 302.500, 135, .7, 2); t('sip', 292, 143.5, 2.9); ln([[285, 148.5], [292, 148.5], [299, 148.5]]);
    for (let i = 0; i < 8; i++) { t(i + 1, 415 + 18.7 * i - 5, 115, 2.4); arc(415 + 18.7 * i, 127); } t('macros', 481, 143.5, 2.9); t('usb', 583, 113, 2.6); box(569.5, 118.8, 596.5, 135, 1, 2); q.usb(...at(583, 142), 4.6, YL);
    { const [a, c] = V(628, 129); g.strokeStyle = YL; g.lineWidth = .5 * s; g.beginPath(); g.arc(a, c, 1.7 * s, 0, 7); g.stroke(); for (let i = 0; i < 8; i++) dot(628 + 5 * Math.cos(i * Math.PI / 4), 129 + 5 * Math.sin(i * Math.PI / 4), .3, YL); } t('light', 628, 139.5, 2.6); box(620.500, 146.500, 635.500, 157, .55, 1.4); dot(628, 151.700, 1, YL); t('screen', 628, 161.8, 2.6); ln([[571.500, 170], [571.500, 154], [618, 154]]);
    /* screen frame, quick select */
    box(101.4, 163.6, 570.7, 513.5, 1.1, 7); fill([[108, 171], [563, 171], [563, 507], [108, 507]], '#0c0d0e', 1.2); t('quick\nselect', 68, 172.5, 2.7);
    [['gain', 193], ['lpf', 223], ['hpf', 245], ['comp', 294], ['gate', 318], ['aux', 395], ['pan', 456]].forEach(([n, y]) => { box(55.6, y - 11, 80.4, y + 11, 1.2, 2.2); ln([[80.4, y], [90, y], [101.4, y]]); t(n, 84, y - 4.5, 2.3, WH, 'left'); });
    /* left keys */
    arc(68, 525, 1); tri(56, 526, 2.2, 'u'); tri(56, 546, 2.2, 'd'); t('screen scroll', 69, 536.2, 2.3); t('opt all', 59, 571, 2.3, WH, 'right'); t('2nd', 59, 593, 2.3, WH, 'right'); arc(68, 593); t('lcd\nfunc', 94, 585, 2.3); arc(94, 604, 1); arc(94, 604);
    for (const e of [-3.4, 3.4]) ln([[103.500, 604 + e * 1.3], [108, 604 + e], [114, 604 + e]], .7, 1.5);
    t('headphone', 88, 661, 2.4); arc(88, 682, 1, 12, .8); arc(88, 682, 0, 12, .8);
    RX.forEach((x, i) => { ln([[x, 513.5], [x, 520], [x, 527]]); link(KX[i], 560, x, 538); arc(KX[i], 560, 1); arc(KX[i], 560); });
    /* channel processing */
    t('channel processing', 612, 174.500, 2.9); ln([[579, 172], [579, 300], [579, 502]]); t('in', 589, 181, 2.1); t('in', 589, 210.5, 2.1); t('lpf', 612.500, 198.500, 2.3); t('hpf', 612.500, 228, 2.3); [187, 217, 290, 345, 410].forEach(y => arc(600, y));
    ln([[607, 183], [611, 181], [618, 184]], .55, 1); ln([[607, 212], [611, 210.500], [618, 212]], .55, 1); ln([[581, 233.5], [600, 233.5], [637, 233.5]]);
    [257, 316, 375, 434].forEach(y => t('freq', 613.500, y - 3, 2.2)); [274.5, 326, 394.5, 456].forEach(y => t('gain', 589, y, 2.2)); [286, 345, 404.500, 463].forEach(y => t('q', 616, y - 1, 2.2)); t('curve', 587, 282.5, 2.1); t('eq on', 587, 337.5, 2.1); t('curve', 587, 402.5, 2.1);
    ln([[582, 303], [611, 303], [618, 292.5], [637, 292.5]], .7, 1); ln([[582, 332], [606, 332], [619, 350.5], [637, 350.5]], .7, 1); ln([[582, 358.5], [611, 358.5], [619, 350.5]], .7, 1); ln([[582, 399.4], [614, 399.4], [620, 410], [637, 410]], .7, 1); ln([[640.6, 180], [640.6, 300], [640.6, 463]]);
    ln([[646, 171], [646, 214], [670.500, 214], [670.500, 502]], .7, 2.5); t('comp', 664, 244.5, 2.2); t('comp\ngain', 664, 274, 2.2); t('comp on', 653, 303.5, 2.2); t('gate', 664, 333, 2.2); t('gate on', 653, 362, 2.2); t('insert', 653, 392, 2.2); t('direct', 653, 421, 2.2); [290, 349, 379, 408].forEach(y => arc(652, y));
    ln([[581, 476], [600, 476], [662, 476]]); t('undo/redo', 626, 481, 2.3); arc(626, 492); arc(603, 507); arc(649, 507); tri(591, 507, 2.2, 'l'); tri(662, 507, 2.2, 'r'); t('channel\nselect', 626, 509.5, 2.3);
    /* touch-turn, master level */
    ln([[570.7, 505], [570.7, 522.500]], .7, .1); ln([[563, 545], [563, 522.500], [610.600, 522.500], [610.600, 545]], .9, 2.5); link(578, 560, 592, 538); arc(578, 560, 1); arc(578, 560); t('touch\nturn', 600.500, 564.5, 2.9); ln([[570, 574.500], [585, 574.500], [607, 574.500]], .9);
    for (let i = 0; i < 15; i++) ln([[627 + 2.9 * i, 523], [627 + 2.9 * i, 530], [627 + 2.9 * i, i > 9 ? 560 : 545]], .4, .1); ln([[625.500, 545], [625.500, 522.500], [668.600, 522.500], [668.600, 545]], .9, 2.5); t('master\nlevel', 641, 552.5, 2.9);
    /* snapshots, layer, master screen, fader banks */
    ln([[589, 604], [589, 582], [669, 582], [669, 604]], .9, 2.5); t('previous', 604, 592.8, 2.3); arc(618, 604); box(639, 592.500, 665, 615.500, 1.3, 2.4); t('next', 652, 621.500, 2.5); t('snapshot', 613, 622.5, 2.9); ln([[596, 628.5], [620, 628.5], [661, 628.5]], .9);
    ln([[589.7, 858], [589.7, 637], [635.3, 637], [635.3, 687.5], [669, 687.5], [669, 858]], .8, 2.5); ln([[639, 656], [639, 637], [665, 637], [665, 656]], .8, 2.5); box(605, 644.500, 631, 667.500, 1.3, 2.4); t('layer', 618, 673.500, 2.6); t('master\nscreen', 652, 673, 2.6); ln([[643, 684.2], [652, 684.2], [661, 684.2]], .7);
    t('fader bank', 612, 868, 2.9); ln([[597, 875.500], [620, 875.500], [663, 875.500]], .9);
    /* fader strips */
    FX.forEach((x, i) => { const od = ODD(i), c = od ? '#dfe1e1' : '#3b3d41', ic = od ? '#5a5c60' : '#b9bcbe';
      arc(x, 630); fill([[x + 8, 695], [x + 21, 695], [x + 21, 763], [x + 8, 763]], c, 1.4); { const [x0, y0] = V(x - 14.6, 644), [x1, y1] = V(x + 14.6, 874), r = (x1 - x0) / 2; for (const [e, m] of [[0, c]]) { g.beginPath(); g.moveTo(x0, y1); g.lineTo(x0, y0 + 2 * s); g.quadraticCurveTo(x0, y0, x0 + 2 * s, y0); g.lineTo(x1 - 2 * s, y0); g.quadraticCurveTo(x1, y0, x1, y0 + 2 * s); g.lineTo(x1, y1); g.arc((x0 + x1) / 2, y1, r, 0, Math.PI); g.fillStyle = m; g.fill(); } const w = 1.3 * s; g.strokeStyle = YL; g.lineWidth = .8 * s; g.beginPath(); g.arc((x0 + x1) / 2, y1, r - w, 0, Math.PI); g.moveTo(x0 + w, y1); g.lineTo(x0 + w, y1 - 8 * s); g.moveTo(x1 - w, y1); g.lineTo(x1 - w, V(0, 768)[1]); g.stroke(); }
      box(x - 13, 645.500, x + 13, 667.500, 1.2, 2); ln([[x - 13, 664], [x - 13, 680], [x - 13, 694]], .8, .1); ln([[x + 13, 664], [x + 13, 680], [x + 13, 694]], .8, .1);
      { g.strokeStyle = ic; g.lineWidth = .4 * s; const v = (a, e) => V(x + a, 674 + e); g.beginPath(); [[-3, -1.2], [-1.3, -1.2], [1.3, -3.4], [1.3, 3.4], [-1.3, 1.2], [-3, 1.2]].forEach((e, i) => g[i ? 'lineTo' : 'moveTo'](...v(...e))); g.closePath(); g.moveTo(...v(-3.6, 3.4)); g.lineTo(...v(3.4, -3.8)); g.stroke(); }
      SC.forEach(([a, y]) => { ln([[x - 12.500, y], [x - 8, y], [x - 3, y]], .22, .1, ic); t(a, x - 9, y - 3, 1.7, ic); }); tri(x - 11.500, 736, 1.5, 'r', ic); });
    { const [a, c] = V(83, 780); g.save(); g.translate(a, c); g.rotate(-Math.PI / 2); g.fillStyle = '#e4e6e7'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `700 ${15 * s}px ${FONT}`; g.fillText('DiGiCo', 0, 0); g.restore(); }
    t('STEALTH', 96, 895, 3.6, '#c3c6c8'); t('DIGITAL PROCESSING', 96, 900.5, 1.7, '#c3c6c8'); t('SD', 612, 896, 9, '#d6d9da', 'right'); fill([[616, 888], [642, 888], [640, 903], [614, 903]], YL, .4); t('11', 628, 896, 8.4, '#17181a');
  }, 5.6);
  P.screws([[174, 105], [547, 105], [47, 171], [673, 171], [47, 364], [673, 364], [47, 630], [673, 630], [47, 825], [673, 825], [174, 905], [547, 905]].map(a => at(...a)), 3, '#777a7d');

  /* ================= parts of the working surface ================= */
  const z0 = s => ({ ...st0, ...s }), id = s => s.sel || 'I1', ON = (s, c, on = 1) => SD.on(z0(s), c) ? on : 0, LAY = s => s.scr == 'R' ? 'R' : 'L';
  { const s = k.screen(307 * U, 229 * U, 1536, (g, w, h, q) => SD.draw(g, w, h, z0(q))); s.userData.part = 'screen'; const c = at(335.5, 339); up('screen', [[335.5, 339]], [{ ...S(b.box(310, 232, .4, pl('#050506'))), flat: 1 }], { press: 0, zoom: 7 }); P.put(s, ...c, 1.4); }
  const RED = '#ff2832', DIM = '#4a171b'; for (const [n, y] of [['gain', 193], ['lpf', 223], ['hpf', 245], ['comp', 294], ['gate', 318], ['aux', 395], ['pan', 456]]) sq('q-' + n, [[68, y]], s => (s.qs ?? 'gain') == n ? RED : DIM);
  uk('ph-mute', [[68, 127]]); kn('ph-vol', [[98, 127]]); uk('talk', [[132, 127]], s => ON(s, 'tbon')); kn('talk-vol', [[158, 127]]);
  uk('s-afl', [[193, 127], [320, 127]], (s, j) => ON(s, `solo${j + 1}.afl`, '#3fe04a')); uk('s-single', [[212, 127], [339, 127]], (s, j) => ON(s, `solo${j + 1}.sg`)); uk('s-clear', [[231, 127], [358, 127]], s => Object.values(s.solo || {}).some(Boolean) ? '#4a8cff' : 0); kn('s-trim', [[255, 127], [382, 127]]); uk('s-sip', [[292, 127]]);
  uk('macro', Array.from({ length: 8 }, (_, i) => [415 + 18.7 * i, 127])); up('usbtop', [[583, 127]], b.usbA(), { press: 0 }); kn('k-lights', [[652, 133]]); kn('k-screen', [[652, 155]]);
  uk('filt-in', [[600, 187], [600, 217]], (s, j) => ON(s, (j ? 'hpf@' : 'lpf@') + id(s))); kn('lpf', [[626, 189]]); kn('hpf', [[626, 218]]); kn('eq-freq', [248, 307, 365, 424].map(y => [626, y])); kn('eq-q', [277, 336, 395, 454].map(y => [626, y])); kn('eq-gain', [266, 317, 385, 446].map(y => [600, y])); uk('eq-curve', [[600, 290], [600, 410]]); uk('eq-on', [[600, 345]], s => ON(s, 'eq@' + id(s)));
  kn('comp-thr', [[652, 233]]); kn('comp-gain', [[652, 262]]); uk('comp-in', [[652, 290]], s => ON(s, 'comp@' + id(s))); kn('gate-thr', [[652, 321]]); uk('gate-in', [[652, 349]], s => ON(s, 'gate@' + id(s))); uk('ins', [[652, 379]]); uk('dir', [[652, 408]]); uk('undo', [[626, 492]]); uk('chsel', [[603, 507], [649, 507]]);
  kn('tt', [[592, 538]]); uk('tt-key', [[578, 560]]); kn('ml', [[652, 538]]); uk('snprev', [[618, 604]]); sq('snnext', [[652, 604]], () => '#3fa4f0');
  sq('layer', [[618, 656]], s => LAY(s) == 'R' ? RED : '#2c2e32'); sq('mscr', [[652, 656]], s => s.scr == 'M' ? RED : DIM);
  uk('scroll', [[68, 525], [68, 547]]); uk('option', [[68, 571]]); uk('fn2', [[68, 593]], s => s.fn2 ? '#5cf06a' : 0); uk('lcdfn', [[94, 604]]);
  up('phones', [[88, 682]], [S(b.cyl(9.6, 1.4, pl('#0c0c0e'), 9)), ...b.trs()], { press: 0, zoom: 4.5 });
  kn('rot', RX.map(x => [x, 538])); uk('rot-key', KX.map(x => [x, 560]));
  { const s = k.screen(448.32 * K * U, 24.8 * K * U, 2048, (g, w, h, q) => { const e = w / 448.32; SDL.row(g, w, h, z0(q), LAY(q), PN, { lw: .857, bars: [[.32, .055], [.6, .055]] }); }); s.userData.part = 'lcd'; P.put(s, ...at(334.5, 604.6), 1.4); up('lcd', FX.map(x => [x, 604.6]), [{ ...S(b.box(18, 13.4, .1, pl('#0a0b0c'))), flat: 1 }], { press: 0 }); }
  uk('sel', FX.map(x => [x, 630]), (s, j) => { const z = z0(s), c = SD.cfg.banks[LAY(z)][z.bank[LAY(z)]][2][j]; return c && z.solo?.[c] ? '#3fe04a' : 0; });
  sq('mute', FX.map(x => [x, 656]), (s, j) => { const z = z0(s), d = LAY(z), c = SD.cfg.banks[d][z.bank[d]][2][j]; return c && SD.on(z, 'mute@' + c) ? RED : '#2c2e32'; });
  up('fader', FX.map(x => [x, 775]), [p.slot(170 * K)], { press: 0 }); up('fader', FX.map(x => [x, 736]), p.saddle(), { press: 0 }); P.screws(FX.flatMap(x => [at(x, 684), at(x, 871)]), 3.2, '#1b1c1f');
  { const L = S(b.rbox(4.4, 2.8, .5, 1.1, pl('#4d5a2c'), .1)), O = S(b.rbox(4.4, 2.8, .5, 1.1, pl('#7a4a1c'), .1)); up('meter', FX.flatMap(x => [2, 3, 4, 5, 6, 7].map(j => [x + 17, 703 + 7.3 * j])), [{ ...L, flat: 1 }], { press: 0 }); up('meter', FX.flatMap(x => [0, 1].map(j => [x + 17, 703 + 7.3 * j])), [{ ...O, flat: 1 }], { press: 0 }); }
  const BY = [703, 751, 799, 847]; { const s = k.screen(68 * K * U, 176 * K * U, 512, (g, w, h, q) => { const z = z0(q), m = w / 68; g.fillStyle = PN; g.fillRect(0, 0, w, h); const YY = i => (15.5 + 48 * i) * m; g.fillStyle = YL; g.fillRect(17.4 * m, YY(0), 1.1 * m, YY(3) - YY(0)); g.strokeStyle = YL; g.lineWidth = 1.05 * m; BY.forEach((_, i) => { const y = YY(i); for (const e of [-1, 1]) { g.beginPath(); g.moveTo(30 * m, y + e * 4.2 * m); g.lineTo(39 * m, y + e * 4.2 * m); g.lineTo(42 * m, y + e * 6.5 * m); g.stroke(); g.beginPath(); g.arc(52 * m, y, 10 * m, e * Math.PI / 2 - .9, e * Math.PI / 2 + .9); g.stroke(); } SDL.lcd(g, 2 * m, y - 12.3 * m, 32 * m, 24.6 * m, SDL.bankCell(z, LAY(z), i)); }); }); s.userData.part = 'bank'; P.put(s, ...at(634, 775.5), 1.4);
    up('bank', BY.map(y => [618, y]), [{ ...S(b.box(18, 13.4, .1, pl('#0a0b0c'))), flat: 1 }], { press: 0 }); up('bankkey', BY.map(y => [652, y]), p.rkey(), { z: 1.5 }); lit('bankkey', BY.map(y => [652, y]), p.ringG, 3.6, () => '#5a5d60'); }

  /* ================= front bar: two bolts ================= */
  { const f = b.panel(null, 'left', PW, 60, 1, 0, 0, 0); f.f.position.set(0, 113 * U, zOf(3.2)); f.f.rotation.x = 9.8 * rad; f.screws([[91, 30], [PW - 91, 30]], 6, '#17181b'); }

  /* ================= back (photo units: 1595 = the width of the case) ================= */
  const Q = PW / 1595, R = b.panel(null, 'right', PW, 180, 1, 0, 0, 0); R.f.position.set(0, 90 * U, zOf(547.6) - .4 * U);
  const r = (x, y) => [(x - 150) * Q, 180 - (945 - y) * Q], RO = { zoom: 4.6, press: 0, n: [0, 0, 1] }, rs = (i, xy, ls, o) => R.many(i, xy.map(a => r(...a)), ls, { ...RO, ...o }), MX = Array.from({ length: 8 }, (_, i) => 527 + 92 * i), OX = [1258, 1350, 1440, 1535];
  R.print(...r(470, 338), ...r(1738, 940), '#17181a', (g, z) => {
    const t = (a, x, y, s = 2.4, c = WH, al) => z.t(a, ...r(x, y), s, c, al), ln = (x0, y0, x1, y1, w = .12) => z.line(...r(x0, y0), ...r(x1, y1), w), bx = (x0, y0, x1, y1) => { g.strokeStyle = '#c9cccd'; g.lineWidth = .4 * z.s; const a = r(x0, y0), c = r(x1, y1); g.strokeRect(z.X(a[0]), z.Y(a[1]), z.X(c[0]) - z.X(a[0]), z.Y(c[1]) - z.Y(a[1])); }; z.W = WH;
    MX.forEach((x, i) => { t(i + 1, x - 24, 455, 1.9); t(i + 9, x - 24, 567, 1.9); }); OX.forEach((x, i) => { t(i + 1, x - 14, 457, 1.9); t(i + 5, x - 14, 570, 1.9); }); ln(540, 467, 800, 467); ln(905, 467, 1172, 467); t('MIC/LINE IN 1-8', 852, 467); ln(527, 580, 770, 580); ln(925, 580, 1172, 580); t('MIC/LINE IN 9-16', 848, 580); ln(1262, 470, 1330, 470); ln(1470, 470, 1540, 470); t('LINE OUT 1-4', 1400, 470); ln(1262, 583, 1330, 583); ln(1470, 583, 1540, 583); t('LINE OUT 5-8', 1400, 583);
    bx(530, 597, 775, 737); t('DiGiCo', 652, 612, 4.4); t('Digital mixing console', 652, 640, 2); bx(790, 620, 1037, 717); t('WAVES', 866, 640, 3.4); t('OK    ACT', 922, 688, 1.9); t('IN    AES 1    OUT', 1204, 720, 2.2); t('GP IN', 1400, 607, 2.2); t('GP OUT', 1568, 607, 2.2); t('IN', 1410, 690, 2); t('THRU', 1490, 690, 2); t('OUT', 1572, 690, 2); t('MIDI PORT', 1490, 708, 2.2); ['1', '2'].forEach((v, i) => { t(v, 1376, 652 + 78 * i, 2); t(v, 1683, 662 + 78 * i, 2); });
    t('DiGiCo', 1140, 757, 7); t('SD11', 1372, 775, 12.5); t('WORD CLOCK', 550, 888, 2.2); t('MADI', 765, 885, 2.2); t('DIGICO\nCONNECTION\nFOR D-RACK', 917, 890, 1.9); t('OK  ERR', 1060, 872, 1.6); t('RESET', 1150, 880, 2); t('KEYBOARD', 1352, 893, 1.9); t('MOUSE', 1430, 893, 1.9); t('MONITOR', 1522, 893, 1.9); t('NETWORK\nUSB', 1692, 815, 1.9);
  }, 6);
  rs('r-mic', [...MX.map(x => [x, 405]), ...MX.map(x => [x, 520])], b.xlrF()); rs('r-line', [...OX.map(x => [x, 405]), ...OX.map(x => [x, 520])], b.xlrM()); rs('r-aesin', [[1158, 655]], b.xlrF({ up: -1 })); rs('r-aesout', [[1248, 655]], b.xlrM());
  rs('r-gpi', [[1338, 638], [1338, 710]], b.trs({ r: 6.6, r2: 5.2 })); rs('r-gpo', [[1648, 640], [1648, 712]], b.trs({ r: 6.6, r2: 5.2 })); rs('r-midi', [[1410, 650], [1490, 650], [1572, 650]], b.din5());
  rs('r-waves', [[988, 665]], b.rj45(), { z: .6 }); rs('r-waves', [[905, 665]], [S(b.cyl(1.5, 1, pl('#8a6a10')))], { z: .6 }); rs('r-waves', [[935, 665]], [S(b.cyl(1.5, 1, pl('#5c1a12')))], { z: .6 });
  rs('r-wc', [[550, 775], [550, 832]], p.bnc(), { z: .6 }); rs('r-madi', [[765, 775], [765, 832]], p.bnc(), { z: .6 }); rs('r-earth', [[645, 778]], [S(b.cyl(5.6, 3.4, metal('#8e9294', .4), 5)), S(b.cyl(2.4, 1.6, metal('#6d7174')), 3.4)], { z: .6 }); rs('r-drack', [[970, 815]], b.ether(), { z: .6 });
  rs('r-restart', [[1048, 848], [1070, 848]], [S(b.cyl(1.4, 1, pl('#a01818')))], { z: .6, zoom: 3.5 }); rs('r-restart', [[1150, 845]], [S(b.rbox(9.4, 9.4, 3, .8, pl('#b0181d'), .4))], { z: .6, zoom: 3.5 });
  rs('r-ps2', [[1355, 840], [1420, 840]], [S(b.ring(6.8, 5.3, 1.6, metal('#a4a8a9', .4))), S(b.cyl(5.3, .8, pl('#17181a'))), { ...p.holes([[-2.4, 0], [2.4, 0], [-1.3, 2.4], [1.3, 2.4], [-2, -2], [2, -2]], .6) }].map((o, i) => i == 2 ? { ...o, geo: o.geo.translate(0, 0, .85 * U) } : o), { z: .6 }); rs('r-vga', [[1525, 840]], p.vga(), { z: .6 }); R.many(null, [r(1553, 780)], [S(b.cyl(5.4, 3, metal('#8e9294', .4), 4.8))], { z: .6 });
  R.many(null, [r(1628, 811)], [S(b.box(16, 31, 1, metal('#6d7072', .4)))], RO); rs('r-net', [[1628, 782]], b.rj45(), { z: 1 }); rs('r-usb', [[1628, 818], [1628, 846]], b.usbA(), { z: 1 });
  /* power supply: metal box, slots, handle, inlet, switch */
  { const w = 298 * Q, h = 538 * Q, C = r(311, 619), M = metal('#6f7072', .5, .45); R.many('r-psu', [C], [S(b.rbox(w, h, 2, 1, M, .3))], RO); const sl = [], HT = [58, 104, 128, 146, 150, 150, 146, 128, 104, 58]; HT.forEach((e, i) => { for (const s of [-1, 1]) sl.push(b.box(3.6, e * Q - 1.6, .1, pl('#fff')).geometry.translate((i - 4.5) * 21.8 * Q * U, s * (e / 2 + 4) * Q * U, 0)); });
    rs('r-psu', [[325, 577]], [{ ...S({ geometry: b.join(sl), material: pl('#040405') }, 2.15), flat: 1 }]); rs('r-psu', [[436, 447], [436, 704], [180, 704]], [S(b.cyl(3.2, 1, metal('#8d9194'), 2.8), 2)]); rs('r-psu', [[420, 393]], [{ ...S(b.box(10, 17, .3, pl('#14090b')), 2), flat: 1 }]);
    rs('r-psuled', [[322, 392]], [S(b.cyl(3, 1.6, pl('#2f6fc4'), 2.4), 2)], { zoom: 3.6 }); rs('r-psuled', [[371, 392]], [S(b.cyl(3, 1.6, pl('#1c7a3a'), 2.4), 2)], { zoom: 3.6 });
    const B = b.bar([[9, 45, 0], [9, 45, 16], [-9, 45, 24], [-9, -45, 24], [9, -45, 16], [9, -45, 0]], 2.4, metal('#a4a8ab', .3, .8), 6); rs('r-psu', [[248, 577]], [{ ...S(B), geo: B.geometry }]); rs('r-ac', [[345, 790]], b.iec(), { z: 2 }); rs('r-psusw', [[255, 832]], b.rocker(13, 20), { z: 2 }); R.screws([[237, 912], [386, 912]].map(a => r(...a)), 4, '#6d7174'); }
  /* rear bar: the lamp socket is on it, its exact place is not shown */
  { const f = b.panel(null, 'right', PW, 72, 1, 0, 0, 0); f.f.rotation.order = 'YXZ'; f.f.rotation.x = -9.5 * rad; f.f.position.set(0, 223.500 * U, zOf(635)); f.many('r-lamp', [[(426 - 150) * Q, 36]], [{ ...S(b.box(110, 40, .1, new T.MeshBasicMaterial({ visible: false }))), flat: 1 }], RO); f.many(null, [500, 1412].map(x => [(x - 150) * Q, 26]), [{ ...S(b.cyl(8, .3, pl('#050506'))), flat: 1 }, S(b.ring(5.6, 2.6, 1.2, metal('#8d9194', .4)))], { z: 1.2 });
for (const [t, x, w] of [['DiGiCo', 310, 66], ['SD11', 1612, 58]]) { const m = new T.Mesh(new T.PlaneGeometry(w * U, 11 * U), new T.MeshBasicMaterial({ map: b.tex(1024, 1024 * 11 / w, (g, W, H) => { g.fillStyle = PADT; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `700 ${H * .95}px ${FONT}`; g.fillText(t, W / 2, H * .54); }), transparent: true, depthWrite: false })); m.userData.ink = 1; f.put(m, (x - 150) * Q, 29, 1.2); } }
  const paint = s => LIT.forEach(([m, f]) => m.color.copy(b.lin(f(z0(s))))); k.screens.push(paint); paint({});
}
const v = (n, az, el, d, t) => ({ n, az, el, d, t }), on = (x, y, e = 0) => { const d = (967 - y) * K; return [xOf((x + 5) * K), (hOf(d) + e) * U, zOf(d)]; };
Guide({
  title: 'DiGiCo SD11', maker: 'DiGiCo', example: 'copy the EQ to another channel', manual: MANUAL, sources: SOURCES, floor: 0, build,
  intro: 'Small digital mixing console for live sound and broadcast, with twelve faders and one touch screen. It fits in a 19-inch rack. In the software of this manual it has 32 inputs, of which 8 can be stereo.',
  start: { n: 'Pick a control', what: 'Drag to turn the console. Tap a key, knob, fader, screen or socket to read what it does. New to this console? Start with the layer key and the bank keys: they choose which twelve channels are on the faders and on the screen.' },
  groups: GROUPS, controls: CONTROLS, menus: MENUS, tasks: TASKS, gaps: GAPS,
  views: { all: v('Overview', -26, 42, 15, [0, 1.6, 0]), front: v('Straight on', 0, 60, 14.5, [0, 2, .2]), scr: v('Touch screen', 0, 78, 7.4, on(335, 340)), proc: v('Channel processing', 0, 78, 6, on(622, 330)), mon: v('Solo and headphones', 0, 74, 4.8, on(230, 135)), mac: v('Macros and lights', 0, 74, 4.4, on(530, 140)), snap: v('Layers, banks and snapshots', 0, 78, 5.6, on(620, 700)), fad: v('Faders', 0, 78, 6.6, on(334, 730)), side: v('Side', -90, 8, 11, [0, 1.8, 0]), rear: v('Back', 180, 8, 11, [0, 1.8, zOf(548)]), rio: v('Audio sockets', 180, 4, 5.6, [xOf(230), 1.65, zOf(548)]), rpc: v('Power and control', 180, 4, 7, [0, .9, zOf(548)]) },
  dist: 15, center: [0, 1.6, 0], modelNote: NOTE, unsure: UNSURE,
});
}

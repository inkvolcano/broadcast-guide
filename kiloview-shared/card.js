/* Kiloview cards for the RU01, RU03 and RU03S frames: RE-3, RN-3, RN-40, RD-350, RD-260, RMG-300 v2.
   Millimetres, 0.1 units per mm. Plate 132 x 19.2 mm, 148.65 mm deep with the BNC (data sheet of the RN-40). The front was measured in the drawings
   of the quick start guides, the board seen from above in the drawing on page 4 of the RE-3 quick start guide, the rest in the maker's photos. */
function KVcard(k, id) {
  const T = k.T, s = .1, P = HDParts(k, s), { rb, cy, rg, bx, put } = P, W = 132, H = 19.2, D = 132.2, root = new T.Group, G = () => new T.Group; k.scene.add(root);
  const two = /^(rd|rmg)/.test(id), re = id == 're3', n40 = id == 'rn40', NAME = { re3: 'RE-3', rn3: 'RN-3', rn40: 'RN-40', rd350: 'RD-350', rd260: 'RD-260', rmg: 'RMG-300v2' }[id];
  const CO = (c, a) => new T.MeshBasicMaterial({ color: new T.Color(c), toneMapped: false, ...(a ? { transparent: true, opacity: a } : {}) });
  const PLATE = P.dark('#030304', .55, { envMapIntensity: .3, reflectivity: .25 }), PCB = P.dark('#000101', .6, { envMapIntensity: .2, reflectivity: .15 }), SINK = P.dark('#030304', .5, { envMapIntensity: .35, reflectivity: .3 }), WELL = P.dark('#020203', .85, { envMapIntensity: .2, reflectivity: .08 }), EDGE = k.mat(re || id == 'rn3' ? '#a8935a' : '#c8922c', { metalness: .8, roughness: .4 }), KNOB = k.mat('#17181a', { metalness: .6, roughness: .4 }), HEAD = k.mat('#dfe1e3', { metalness: .9, roughness: .25 }), LUG = k.mat(n40 ? '#a9acae' : '#1c1d1f', { metalness: .8, roughness: .4 });
  const part = (n, g, z = 5) => { k.part(n, g, { zoom: z }); return g; };
  const zf = D / 2, Y = y => H / 2 - y, X = x => x - W / 2, Z = d => zf - d, PT = -5.6; /* front of the plate, places from the top left corner, depth from the front, top of the board */
  /* plate with cut corners */
  { const c = 1.1, a = W / 2, b = H / 2; const p = P.pl([[-a + c, b], [a - c, b], [a, b - c], [a, -b + c], [a - c, -b], [-a + c, -b], [-a, -b + c], [-a, b - c]].reverse(), 2.2, PLATE, .12); put(root, p, 0, 0, zf - 2.2); }
  const at = (g, x, y, z = 0) => put(root, g, X(x), Y(y), zf + z);
  /* print on the plate */
  { const px = 24, c = document.createElement('canvas'); c.width = W * px; c.height = H * px; const x = c.getContext('2d'); x.scale(px, px); x.fillStyle = x.strokeStyle = '#eef0f1'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineCap = 'round';
    const t = (q, a, b, h = 1.75, w = 500) => { x.font = `${w} ${h * 1.36}px "Barlow",Arial,sans-serif`; x.fillText(q, a, b); };
    const usb = (a, b) => { x.lineWidth = .22; x.beginPath(); x.moveTo(a - 1.6, b); x.lineTo(a + 1.5, b); x.moveTo(a - .8, b); x.lineTo(a - .1, b - .75); x.lineTo(a + .6, b - .75); x.moveTo(a - .3, b); x.lineTo(a + .4, b + .75); x.lineTo(a + 1, b + .75); x.stroke(); x.beginPath(); x.arc(a - 1.7, b, .42, 0, 7); x.arc(a + .75, b - .75, .3, 0, 7); x.fill(); x.fillRect(a + .85, b + .5, .55, .55); x.beginPath(); x.moveTo(a + 1.35, b - .4); x.lineTo(a + 2.1, b); x.lineTo(a + 1.35, b + .4); x.fill(); };
    const R = (a, b) => { x.lineWidth = .16; x.beginPath(); x.arc(a, b, .85, -1, 4.2); x.stroke(); x.beginPath(); x.moveTo(a - .1, b - 1.2); x.lineTo(a - .75, b - .85); x.lineTo(a - .1, b - .5); x.fill(); t('R', a, b + .08, .75, 700); };
    { const [lx, lw] = two ? [126.6, id == 'rmg' ? 10.2 : 8.8] : [127.4, 7.2]; x.lineWidth = .2; x.beginPath(); x.roundRect(lx - lw / 2, 1, lw, 3.1, .7); x.stroke(); x.font = `500 ${(id == 'rmg' ? 1.35 : 1.7) * 1.36}px "Barlow",Arial,sans-serif`; x.fillText(NAME, lx, 2.63, lw - 1.2); }
    if (two) { R(16.7, 13.8); t('NET 1', 32.2, 17.2); t('NET 2', 48.9, 17.2); t('OUT', 69.7, 2.2); t('OUT', 99, 2.2); usb(104.1, 17.3); t('LINE OUT', 115.2, 17.3); }
    else { R(15, 13.5); t('NET', 29.1, 17.2); t('Tally', 116.8, 12); if (re) { t('IN', 48, 1.9); t('IN', 74.4, 1.9); usb(85.2, 1.9); usb(98.9, 1.9); t('LINE IN', 109.3, 7.1); } else { t('IN', n40 ? 47.8 : 56.2, 2.8); t('OUT', n40 ? 68.7 : 78, 2.8); t('LINE', 88.4, 5); t('IN/OUT', 88.4, 7); usb(104.5, 4.6); } }
    const m = new T.CanvasTexture(c); m.anisotropy = 8; const o = new T.Mesh(new T.PlaneGeometry(W * s, H * s), new T.MeshBasicMaterial({ map: m, transparent: true, toneMapped: false })); o.userData.ink = 1; put(root, o, 0, 0, zf + .16); }
  /* screws */
  for (const [x, i] of [[14, 0], [118, 1]]) { const g = P.cross(3); at(g, x, 4.7, .13); }
  { const g = G(); for (const x of [6, 126.1]) { const q = G(); put(q, cy(1.4, 12.4, HEAD), 0, 0, -12.4); put(q, cy(2.6, 1.6, KNOB), 0, 0, .1); const n = cy(3.5, 7.2, KNOB, { seg: 48 }); put(q, n, 0, 0, 1.7); for (let i = 0; i < 28; i++) { const a = i / 28 * 6.2832; put(q, bx(.42, .42, 6.6, KNOB), Math.cos(a) * 3.5, Math.sin(a) * 3.5, 5.2); } put(q, cy(3.3, .3, HEAD, { top: 3.1 }), 0, 0, 8.85); put(q, bx(3.4, .7, .06, P.HOLE), 0, 0, 9.16); put(q, bx(.7, 3.4, .06, P.HOLE), 0, 0, 9.16); put(g, q, X(x), Y(9.5), zf); } root.add(part('screws', g, 7)); }
  /* connectors */
  const hole = (x, y, r = .85) => { const g = G(); g.add(cy(r, .05, new T.MeshBasicMaterial({ color: 0 }))); put(g, rg(r + .25, r, .06, P.BLK), 0, 0, 0); at(g, x, y, .14); return g; };
  const net = (n, x, y, up) => { const g = G(), j = P.rj45(up); g.add(j); put(g, k.frame(17.1 * s, 13.6 * s, .9 * s, .8 * s, .3 * s, P.NI), 0, 0, 0); at(part(n, g), x, y, .1); };
  const hdmi = (n, x, y) => { const g = P.hdmi(); at(part(n, g), x, y, .1); };
  const bnc = (n, x, y) => { const g = P.bnc(16); at(part(n, g), x, y, .1); };
  const usba = (x, y) => { const g = G(); g.add(rb(15.4, 7.6, .1, .8, WELL)); put(g, k.frame(14.6 * s, 6.9 * s, 1 * s, .5 * s, .5 * s, P.NI)); put(g, bx(12, 2.2, .9, P.PLB), 0, 1, .1); for (let i = 0; i < 4; i++) put(g, bx(1.1, .25, .1, P.GOLD), -3.6 + i * 2.4, -.25, .9); at(part('usba', g), x, y, .1); };
  const usbc = (x, y) => { const g = G(), c = P.usbc(); c.rotation.z = Math.PI / 2; g.add(c); at(part('usbc', g), x, y, .1); };
  const jack = (x, y) => { const g = G(); g.add(rg(2.9, 1.9, .7, P.PLB)); g.add(cy(1.9, .08, new T.MeshBasicMaterial({ color: 0 }))); at(part('line', g), x, y, .1); };
  const reset = (x, y) => part('reset', hole(x, y), 3.5);
  if (two) { reset(16.7, 11); net('net1', 32.1, 8.3, 1); net('net2', 48.9, 8.3, 1); hdmi('hout', 69.7, 11.5); bnc('sout', 89.9, 8.8); usbc(104.1, 10.3); jack(115.2, 12.5); }
  else { reset(15, 11); net('net', 29.2, 8.3); if (re) { hdmi('hin', 48, 11.6); bnc('sin', 67.2, 8.8); usba(85.2, 10.8); usbc(98.9, 10.2); jack(109.2, 12.6); } else { if (n40) { hdmi('hin', 47.7, 11.5); hdmi('hout', 68.6, 11.5); } else { bnc('sin', 47.7, 8.6); bnc('sout', 68.8, 8.6); } jack(88.4, 12.6); usba(104.4, 10.8); }
    const g = G(); g.add(cy(.85, .12, k.mat('#5a5c1c', { roughness: .4 }))); put(g, rg(1.05, .85, .1, P.BLK)); at(part('tally', g, 3.5), 116.8, 14.4, .14); }
  /* board, seen from above; top(o, x, d, y): x from the left, depth d from the front, height y above the board */
  const top = (o, x, d, y = 0) => { const g = G(); o.rotation.x = -Math.PI / 2; g.add(o); return put(root, g, X(x), PT + y, Z(d)); };
  { const o = [[10.2, 2.2], [121.6, 2.2], [121.6, 120.5], [121, 121], [120.9, 129], [110.7, 129], [110.7, 121.2], [108.8, 121.2], [108.8, 129], [101.4, 129], [101.4, 121], [98, 121], [98, 132.2], [10.2, 132.2]].map(([x, d]) => [x - 66, d - 66]); top(P.pl(o, 1.6, PCB), 66, 66, -1.6);
    for (const [x, d] of [[9.2, 131], [122.7, 120]]) { const e = rb(2, d - 2.2, 1.5, .3, EDGE); top(e, x, 2.2 + (d - 2.2) / 2, -1.55); }
    for (const [a, b] of [[101.7, 108.6], [111, 120.7]]) for (let x = a + .5; x < b; x += 1) top(bx(.6, 7.4, .08, P.GOLD), x, 125, .03); }
  for (const x of [15, 21.9, 29]) top(rb(2, 1.6, 1.2, .2, k.mat('#e6e7dc')), x, 131, 0);
  for (const [x, d] of [[14, 122.2], [14, 114.1], [118, 110], [118, 102]]) { const g = P.cross(2.7); top(g, x, d, .02); }
  /* heatsink with ribs and logo */
  { const w = 85.2, a = 44.5, b = 89.6, g = G(); top(rb(w - 6, b - a - 6, 3, .5, WELL), 66, (a + b) / 2, 0); top(rb(w, b - a, 5.6, .6, SINK, .15), 66, (a + b) / 2, 2.6); const ribs = []; for (let d = 52.4; d < 82.2; d += 1.86) { ribs.push(d); top(rb(w, 1.05, 1.9, .1, SINK), 66, d + .5, 8.1); } for (const [q, r] of [[a, 51.6], [82.8, b]]) top(rb(w, r - q, 1.9, .3, SINK), 66, (q + r) / 2, 8.1);
    const c = document.createElement('canvas'), px = 20, cw = 66, ch = 22; c.width = cw * px; c.height = ch * px; const x = c.getContext('2d'); x.scale(px, px); x.strokeStyle = x.fillStyle = '#f2f3f3'; x.lineWidth = 3.4; x.beginPath(); x.arc(11, 11, 8.3, .75, 5.53); x.stroke(); x.beginPath(); x.arc(11, 11, 3.4, 0, 7); x.fill(); x.font = '900 10px "Barlow",Arial,sans-serif'; x.textBaseline = 'middle'; x.save(); x.translate(20.6, 11.4); const tw = x.measureText('KILOVIEW').width; x.scale(39.5 / tw, 1); x.lineWidth = .5; x.lineJoin = 'round'; x.strokeText('KILOVIEW', 0, 0); x.fillText('KILOVIEW', 0, 0); x.restore(); x.font = '600 2.4px Barlow,Arial'; x.fillText('®', 61, 8.6);
    /* the print is only on top of the ribs */ x.globalCompositeOperation = 'destination-in'; const m = document.createElement('canvas'); m.width = c.width; m.height = c.height; const y = m.getContext('2d'); y.scale(px, px); for (const d of ribs) y.fillRect(0, ch / 2 - (d + 1.02 - 67.2), cw, 1.04); x.drawImage(m, 0, 0, cw, ch);
    const t = new T.CanvasTexture(c); t.anisotropy = 8; const o = new T.Mesh(new T.PlaneGeometry(cw * s, ch * s), new T.MeshBasicMaterial({ map: t, transparent: true, toneMapped: false })); o.userData.ink = 1; top(o, 66.3, 67.2, 10.08); }
  /* holders between plate and board */
  for (const [x, e, h] of [[14.1, 25.6, [14.6, 22.6]], [118, 33.6, [22.6, 30.7]]]) { top(rb(6.1, e - 2.2, 11.6, .5, LUG), x, 2.2 + (e - 2.2) / 2, 0); for (const d of h) top(cy(1.5, .1, P.HOLE), x, d, 11.6); }
  /* backs of the connectors */
  const bk = (x, w, d, h, m = P.NI2) => top(rb(w, d - 2.2, h, .2, m), x, 2.2 + (d - 2.2) / 2, 0), GR = k.mat('#8f9294', { metalness: .85, roughness: .35 });
  if (two) { bk(32.1, 16, 16.2, 13, GR); bk(48.9, 16, 16.2, 13, GR); bk(69.7, 15, 12.2, 6); bk(89.9, 12.8, 12.2, 11, P.PLB); bk(104.1, 3.4, 15, 9); bk(115.2, 6.6, 14.2, 5, P.PLB); }
  else { bk(29.2, 16.4, 16.2, 13.2, GR); jackback(); }
  function jackback() { if (re) { bk(48, 15, 12.2, 6); bk(67.2, 12.8, 12.2, 11, P.PLB); bk(85.2, 13, 14.2, 7); bk(98.9, 3.4, 15, 9); bk(109.2, 6.6, 14.2, 5, P.PLB); } else { for (const x of [47.7, 68.7]) n40 ? bk(x, 15, 12.2, 6) : bk(x, 12.8, 12.2, 11, P.PLB); bk(88.4, 6.6, 14.2, 5, P.PLB); bk(104.4, 13, 14.2, 7); } }
  /* parts at the back edge */
  { const g = rb(10.3, 11.9, 12.6, .3, WELL); top(g, 87.9, 123.4, 0); if (two) { top(rb(13.6, 10, 14, .3, WELL), 45, 124, 0); for (const x of [-3, 3]) top(rb(3, 2, .3, .2, P.NI), 45 + x, 121.5, 14); top(k.frame(13.4 * s, 9 * s, .5 * s, .5 * s, .4 * s, P.NI), 45, 124, 13.8); top(rb(13.8, 5.6, 6, .3, P.NI2), 69.6, 126, 0); for (let i = 0; i < 12; i++) top(bx(.4, 3.4, .1, P.HOLE), 64.1 + i, 126, 6.02); } else if (re || n40) { top(rb(7.6, 5.7, 5.6, .3, P.WHT), 76.6, 124.4, 0); for (const x of [-1.3, 1.3]) top(bx(.7, .7, 1, P.GOLD), 76.6 + x, 124.4, 5.8); } }
  /* switch for the standard address, only drawn for the RE-3 */
  if (re) { const g = G(); g.add(rb(3.3, 5.5, 1.6, .15, P.WHT)); put(g, bx(.95, 3, .06, P.HOLE), 0, 0, 1.62); put(g, bx(.95, 1.3, .7, P.WHT), 0, -.8, 1.9); const f = rb(6.4, 9, .06, .3, CO('#d6a51c', .5)); put(g, f, 0, 0, 2.5); g.rotation.x = -Math.PI / 2; const q = G(); q.add(g); put(root, part('dip', q, 4), X(24.5), PT, Z(104.5)); }
  return { root };
}

/* AWS Elemental Link HD and Link UHD. Millimetres, 0.1 units per mm.
   UHD: 139.7 x 38.1 x 142.9 (AWS product page; fits the proportions of the pictures). HD: 108 wide, 127 deep (specification sheet), 32.4 high as in its pictures.
   Fronts and rears measured in the square-on pictures on page 2 of both specification sheets. No maker logos: plain text instead. */
function AwsLink(k, m) {
  const T = k.T, s = .1, P = HDParts(k, s), { rb, cy, rg, bx, put } = P, root = new T.Group; k.scene.add(root);
  const DK = P.dark('#030304', .35), HOLE = P.HOLE, G = () => new T.Group, C = P.C, part = (id, o, z = 5, x = {}) => { k.part(id, o, { zoom: z, ...x }); return o }, uhd = m == 'uhd';
  const COL = { off: '#17181b', blue: '#2f6bff', red: '#ff2a22', purple: '#a546ff' };
  const print = (W, H, draw) => { const M = 14, o = k.screen(W * s, H * s, W * M, (c, w, h) => { c.clearRect(0, 0, w, h); c.textBaseline = 'middle'; draw((t, x, y, mm, a = 'left', st = '600', r = 0) => { c.save(); c.translate(w / 2 + x * M, h / 2 - y * M); c.rotate(r); c.font = `${st} ${mm * 1.38 * M}px Arial,"Liberation Sans",sans-serif`; c.textAlign = a; c.fillStyle = '#eef0f1'; c.fillText(t, 0, 0); c.restore() }, c, M) }); o.material.transparent = true; o.raycast = () => { }; return o };
  const lamp = (i, sq) => { const g = G(); g.add(sq ? rb(1.9, 1.9, .06, .1, HOLE) : cy(1.1, .06, k.mat('#141518', { roughness: .4 }), { seg: 32 })); const o = P.flat(sq ? rb(1.45, 1.45, .12, .1, P.ink('#17181b')) : cy(.85, .12, P.ink('#17181b'), { seg: 32 })); g.add(o); k.screens.push(S => o.material.color.copy(C(COL[(S.l || [])[i]] || COL.off))); return g };
  const plug = (o, key) => { o.traverse(q => { q.raycast = () => { } }); o.visible = false; k.screens.push(S => { o.visible = !!S[key] }); return o };
  const rj = () => { const g = P.rj45(false), [a, b] = g.children.slice(-2); g.remove(a, b); for (const x of [-6.7, 6.7]) put(g, rb(3.4, 2, .3, .2, k.mat('#8c9088', { roughness: .35 })), x, 4.3, 1); return g };
  const usb = () => { const g = G(); g.add(rb(14.4, 7, .1, .4, HOLE)); put(g, k.frame(13.2 * s, 6 * s, 1.1 * s, .45 * s, .4 * s, P.NI)); put(g, rb(12.2, 5, .1, .1, HOLE), 0, 0, .1); put(g, bx(11, 1.9, .8, k.mat('#1f6fb8', { roughness: .5 })), 0, 1.15, .1); for (let i = 0; i < 4; i++) put(g, bx(1, .12, .6, P.GOLD), -3.3 + i * 2.2, .1, .35); return g };
  const cap = (g, c) => g;

  if (uhd) {
    const W = 139.7, H = 34.2, D = 142.9, a = .08487, BK = P.dark('#07080a', .6), CASE = P.dark('#101114', .5), X = W / 2, Y = H / 2, by = 1.95; const body = G(); root.add(body); body.position.y = by * s;
    /* finned body, open at both ends for the plates */
    { const p = [[-X, -Y], [X, -Y], [X, -10]]; const f = q => { const l = []; for (let i = 0; i < 6; i++) { const y = -8.05 + i * 3; l.push([q * 65.1, y - .65], [q * 68.8, y - .65], [q * 68.8, y + .65], [q * 65.1, y + .65]) } return l };
      p.push([65.1, -10], ...f(1), [65.1, 8.95], [X, 8.95], [X, Y], [61.1, Y], [61.1, 11.7]); for (let i = 27; i >= 0; i--) { const x = -38.2 + i * 3.54; p.push([x + .75, 11.7], [x + .6, Y - .2], [x + .3, Y], [x - .3, Y], [x - .6, Y - .2], [x - .75, 11.7]) } p.push([-42, 11.7], [-42, Y], [-X, Y], [-X, 8.95], [-65.1, 8.95], ...f(-1).reverse(), [-65.1, -10], [-X, -10]);
      const o = new T.Mesh(new T.ExtrudeGeometry(P.shape(p), { depth: (D - 5) * s, bevelEnabled: false }), CASE); o.castShadow = o.receiveShadow = true; put(body, o, 0, 0, -D / 2 + 2.5); part('fins', o, 20, { at: [1.5, 1.7, 7] });
      const e = [[-X, -Y], [X, -Y], [X, -10], [65.1, -10], [65.1, 8.95], [X, 8.95], [X, Y], [61.1, Y], [61.1, 10.8], [-42, 10.8], [-42, Y], [-X, Y], [-X, 8.95], [-65.1, 8.95], [-65.1, -10], [-X, -10]]; for (const z of [D / 2 - 2.5, -D / 2]) put(body, P.holed(P.shape(e), [], 2.5, BK, .2), 0, 0, z) }
    for (const [z, w] of [[1, 1], [-1, 1]]) for (const x of [-54, 55]) { const f = cy(5, 3.9, DK); f.rotation.x = Math.PI / 2; put(body, f, x, -Y, z * 58) }
    const front = k.face(body, 'left', 0, 0, D / 2 * s), rear = k.face(body, 'right', 0, 0, -D / 2 * s), top = k.face(body, 'top', 0, Y * s, 0), F = (o, x, y, z = 0) => put(front, o, (x - 845) * a, (327.5 - y) * a, z), R = (o, x, y, z = 0) => put(rear, o, (x - 846) * .0854, (992 - y) * .0854, z);
    const slot = w => rb(w, 1.9, .12, .9, HOLE); for (const [x, w] of [[417, 17.4], [670, 17.6]]) F(slot(w), x, 240); for (const x of [694, 948, 1205, 1464]) R(slot(17.8), x, 905);
    put(front, print(W, H, t => { const x = v => (v - 845) * a, y = v => (327.5 - v) * a; t('AWS Elemental Link', x(332), y(306), 2.5, 'left', '500'); const l = (s, X, Y) => t(s, x(X), y(Y), 1.65, 'left', '700', .49); l('POWER', 392, 419); l('ONLINE', 503, 419); l('AWS LINK', 572, 419); l('STREAMING', 641, 417); l('SETTINGS', 722, 427) }), 0, 0, .25);
    [380, 489, 558, 627].forEach((x, i) => F(part('l' + i, lamp(i), 4.5), x, 407, .2));
    { const g = G(); g.add(cy(2.9, .1, HOLE, { seg: 48 })); const b = cy(2.6, .7, DK, { seg: 48 }); g.add(b); const q = P.flat(rg(2.5, 2.28, .04, P.ink('#eef0f1'))); put(g, q, 0, 0, .7); const w = G(); for (let i = 0; i < 8; i++) { const t = P.flat(bx(.5, .55, .04, P.ink('#eef0f1'))), r = i * Math.PI / 4; t.rotation.z = r; put(w, t, -Math.sin(r) * 1.55, Math.cos(r) * 1.55, 0) } w.add(P.flat(rg(1.4, .85, .04, P.ink('#eef0f1')))); w.add(P.flat(rg(.45, .22, .04, P.ink('#eef0f1')))); put(g, w, 0, 0, .72); F(part('set', g, 4.5, { press: .03 }), 712, 380, .2) }
    { const g = G(); g.add(rb(35.4, 9.7, .1, .2, HOLE)); const o = P.flat(rb(34.6, 8.9, .12, .1, P.ink('#22356f'))); g.add(o); k.screens.push(S => o.material.color.copy(C(S.pw === false ? '#10131f' : '#22356f'))); put(g, rb(34.6, 8.9, .1, .1, new T.MeshPhysicalMaterial({ color: '#ffffff', transparent: true, opacity: .06, roughness: .1 })), 0, 0, .2); F(part('lcd', g, 7), 1131, 325, .2) }
    for (const x of [80, 1608]) for (const y of [844, 1137]) { const g = G(); g.add(cy(2.75, .1, HOLE, { seg: 40 })); put(g, P.cross(2.3), 0, 0, 0); R(g, x, y, .2) }
    put(rear, print(W, H, t => { const l = (s, X, Y) => t(s, (X - 846) * .0854, (992 - Y) * .0854, 1.55, 'center', '700'); l('ETHERNET', 302, 1106); l('USB', 511, 1106); l('SDI IN', 893, 1152); l('LOCK', 1040, 1105); l('HDMI IN', 1190, 1105); l('LOCK', 1330, 1105); l('12VDC', 1435, 1070); l('2.5A', 1435, 1094) }), 0, 0, .25);
    R(part('lan', rj(), 6), 305, 1015, .2);
    { const g = usb(), h = G(); g.rotation.z = -Math.PI / 2; g.scale.setScalar(.9); h.add(g); R(part('usb', h, 6), 511, 998, .2) }
    { const g = G(); g.add(cy(6.9, 3, P.NI, { seg: 64 })); const n = 72, im = new T.InstancedMesh(new T.BoxGeometry(.03, .025, .26), P.NI, n), q = new T.Matrix4; for (let i = 0; i < n; i++) { const r = i / n * Math.PI * 2; q.makeRotationZ(r); q.setPosition(Math.cos(r) * .69, Math.sin(r) * .69, .15); im.setMatrixAt(i, q) } g.add(im); put(g, rg(5.6, 4.7, 11, P.NI), 0, 0, 2.6); put(g, cy(4.7, .2, k.mat('#6a6a68', { metalness: .6, roughness: .5 })), 0, 0, 3.1); put(g, cy(3.8, 8.4, k.mat('#e8e8e4', { roughness: .5 })), 0, 0, 3.1); put(g, cy(.95, .5, P.GOLD), 0, 0, 11.3); for (const r of [.45, .45 + Math.PI]) { const p = cy(1, 1.8, P.NI, { seg: 16 }), h = G(); p.rotation.x = -Math.PI / 2; h.add(p); h.rotation.z = r; put(g, h, -Math.sin(r) * 5.4, Math.cos(r) * 5.4, 9.8) } R(part('sdi', g, 7, { at: [0, 0, 1.2] }), 888, 1064, .2) }
    R(part('hdmi', P.hdmi(), 6), 1190, 1037, .2);
    for (const [x, id] of [[1040, 'lock'], [1330, 'lock']]) { const g = G(); g.add(rb(1.9, 1.7, .1, .3, HOLE)); put(g, rb(1.3, 1.3, .1, .2, k.mat('#6d6248', { roughness: .5 })), 0, 0, .06); R(part(id, g, 4.5), x, 1067, .2) }
    { const g = G(); g.add(cy(5.6, 2, P.NI, { seg: 6 })); put(g, rg(4.4, 3.2, 4.4, P.NI)); for (let i = 0; i < 4; i++) put(g, rg(4.55, 4.2, .4, P.NI), 0, 0, 2.3 + i * .55); put(g, cy(3.2, .1, HOLE, { seg: 40 }), 0, 0, 2); put(g, cy(1, 2, P.NI, { seg: 24 }), 0, 0, 2); R(part('dc', g, 6), 1437, 985, .2) }
    { const o = print(D, 26, t => t('AWS Elemental Link', -D / 2 + 24, 0, 4, 'left', '500')); const g = G(); g.rotation.z = Math.PI / 2; g.add(o); put(top, g, -56, 0, .05); const h = bx(27, D - 6, .02, CASE); }
    /* two small holes in the side, seen in the slanted picture */
    { const f = k.face(body, 'front', -X * s, 0, 0); for (const x of [-26, 14]) put(f, cy(.8, .05, HOLE), x, -13, 0) }
  } else {
    const W = 108, H = 32.4, D = 127, a = .06316, OR = new T.MeshPhysicalMaterial({ color: '#e08600', roughness: .7, metalness: 0, reflectivity: .2, envMapIntensity: .4 }), LN = k.mat('#8a5a05', { roughness: .8 }), X = W / 2, Y = H / 2; const body = G(); root.add(body);
    { const o = rb(W, H, D, 1.3, OR, .35); put(body, o, 0, 0, -D / 2) }
    const front = k.face(body, 'left', 0, 0, D / 2 * s), rear = k.face(body, 'right', 0, 0, -D / 2 * s), top = k.face(body, 'top', 0, Y * s, 0), F = (o, x, y, z = 0) => put(front, o, (x - 863) * a, (261.5 - y) * a, z), R = (o, x, y, z = 0) => put(rear, o, (x - 863) * a, (788 - y) * a, z);
    for (const f of [front, rear]) { const q = f == front ? 1 : -1; put(f, bx(W - 3, .16, .03, LN), 0, q * (Y - 1.75)); for (const x of [-1, 1]) put(f, bx(.7, 1.1, .05, HOLE), x * (X - 1.5), q * (Y - 1.2)) }
    for (let i = 0; i < 7; i++) { F(rb(2.1, 3.8, .08, 1, HOLE), 660 + i * 68.2, 87); R(rb(2, 3.6, .08, .95, HOLE), 658 + i * 68.2, 612) }
    const scr = () => { const g = G(); g.add(cy(2.3, .7, k.mat('#141517', { metalness: .4, roughness: .4 }), { seg: 40, top: 1.9 })); for (const z of [.3, .3 + Math.PI / 2]) { const b = bx(2.3, .55, .08, HOLE); b.rotation.z = z; put(g, b, 0, 0, .68) } return g }; F(scr(), 431, 433); F(scr(), 1299, 433); R(scr(), 156, 632); R(scr(), 1568, 630);
    put(front, print(W, H, t => { const l = (s, X, Y, mm = 1.7, st) => t(s, (X - 863) * a, (261.5 - Y) * a, mm, 'left', st || '700'); l('AWS Elemental', 122, 184, 4.6, '700'); l('POWER', 457, 311); l('ONLINE', 1350, 136); l('AWS LINK', 1350, 224); l('STREAMING', 1350, 312) }), 0, 0, .06);
    [[420, 311], [1304, 136], [1304, 222], [1304, 311]].forEach(([x, y], i) => F(part('l' + i, lamp(i, 1), 4.5), x, y, .03));
    { const g = G(); g.add(cy(2, .08, HOLE)); g.add(cy(1.75, 2.2, DK, { seg: 40, top: 1.6 })); F(part('set', g, 4.5, { press: .06 }), 1225, 311) }
    put(rear, print(W, H, t => { const l = (s, X, Y, al = 'center') => t(s, (X - 863) * a, (788 - Y) * a, 1.75, al, '700'); l('ETHERNET', 73, 781, 'left'); l('3G-SDI INPUT', 73, 986, 'left'); l('HDMI IN', 951, 920); l('USB', 1205, 790); l('DC 12V', 1408, 792) }), 0, 0, .06);
    { const g = rj(); g.scale.set(.83, 1.02, 1); R(part('lan', g, 5.5), 369, 664) }
    { const g = P.bnc(13); g.traverse(o => { if (o.material && o.material.color && o.isMesh && o.material == P.WHT) o.material = k.mat('#d9b98a', { roughness: .5 }) }); g.scale.set(.86, .86, .95); R(part('sdi', g, 5.5, { at: [0, 0, 1.1] }), 379, 880) }
    R(part('hdmi', P.hdmi(), 5.5), 957, 845); { const g = usb(); g.scale.setScalar(.93); R(part('usb', g, 5.5), 1211, 704) } R(cy(1.15, .06, HOLE), 958, 727);
    { const g = G(); g.add(rb(8.3, 9.9, 1.2, .3, DK, .15)); put(g, rg(3.3, 2.9, .08, k.mat('#2a2b2e')), 0, .6, 1.2); put(g, cy(2.9, .06, HOLE), 0, .6, 1.2); put(g, cy(.9, .5, P.NI, { seg: 24, top: .7 }), 0, .6, 1.2); R(part('dc', g, 5.5), 1414, 685) }
    { const o = print(60, 24, t => t('AWS', 0, 0, 11, 'center', '700')); put(top, o, 0, 0, .05); const h = rb(60, 24, .04, .1, OR); put(top, h, 0, 0, .01); part('fins', h, 18) }
  }
  P.finish(root);
}

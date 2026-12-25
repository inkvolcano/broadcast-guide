/* 3D model of the SKAARHOJ PTZ Pro. Layout: hardware diagram, page 12 of the manual (1446 pixels wide). Shape: drawing, page 11. Finish, lights, prints and display texts: cover photo.
   0.04 units per mm: 258 mm = 10.32 units. */
function SkPtzPro(k) {
  const A = SkPanel(k, { w: 258, px: 5.38, cx: 723, y0: 34, y1: 964, blue: [127, 863], s: .04 }), Z = SkPtz(A), W = '#ebecec', PK = '#e08ff2';
  A.oled('screen', [178, 197, 420, 113], '', '', { draw: (d, W2, H, f) => { [['Menu', 'WB'], ['Joystick Se', '7'], ['Preset Page', 'Prs 1-10'], ['Focus Pos', '0'], ['WB Mode', 'Manual'], ['WB One-Push', 'One-Push|WhiteBal'], ['R Gain', '169'], ['B Gain', '115']].forEach(([t, v], i) => { const cw = W2 * .245, x = W2 * .01 + (i % 4) * cw, y = H * (i < 4 ? .03 : .5), at = (s2, z, yy, m) => { d.save(); d.translate(x + cw / 2 - W2 / 2, 0); f(s2, z, yy, m); d.restore(); }; if (i) { d.fillStyle = '#f4f6f8'; d.fillRect(x + 1.5, y, cw - 3, H * .125); d.fillStyle = d.strokeStyle = '#030304'; } at(t, H * .115, y + H * .065, cw * .92); d.fillStyle = d.strokeStyle = '#f4f6f8'; if (!i) d.fillRect(x + 1.5, y + H * .13, cw - 3, 1.2); const p = v.split('|'); p.length > 1 ? p.forEach((q, j) => at(q, H * .12, y + H * (.21 + j * .13), cw * .72)) : at(v, H * .25, y + H * .28, cw * .56); }); } });
  ['#e3e5e7', '#74c8bd', '#e0583c', '#5048d8'].forEach((c, i) => A.enc('encmenu', 210.5 + i * 117.4, 395, c)); A.enc('encsel', 719, 395, '#e3e5e7');
  A.print('MENU', 327, 462, 2.1); A.rule(181, 289, 462.5); A.rule(366, 473, 462.5); A.print('SELECT', 714, 462, 2.1); A.rule(529, 670, 462.5); A.rule(759, 901, 462.5);
  ['Exp', 'WB', 'Color', 'Image'].forEach((t, i) => A.btn('pages', [180 + i * 80.1, 483, 54, 53.5], i == 1 ? '#fbfcfc' : W, t, { h: 2.7 })); ['U1', 'U2', 'U3', 'U4'].forEach((t, i) => A.btn('user', [180 + i * 80.1, 563, 54, 53.5], i == 3 ? '#c4dcf2' : W, t, { h: 2.7 }));
  for (let i = 0; i < 10; i++) A.btn('preset', [527 + (i % 5) * 80.1, i < 5 ? 483 : 563, 54, 53.5], PK, String(i + 1), { h: 2.7 });
  /* arrows drawn as triangles */
  ['up', 'down'].forEach((n, i) => { A.btn('arrows', [954, i ? 563 : 483, 54, 53.5], i ? '#fbfcfc' : W, ''); const t = A.P.flat(A.P.pl(i ? [[-1, .8], [0, -.9], [1, .8]] : [[-1, -.8], [1, -.8], [0, .9]], .05, A.P.ink(i ? '#6c6f73' : '#26282b'))); A.P.put(A.top, t, A.X(981), A.Y(i ? 590 : 510), A.Z + 3.1); });
  const Y = '#eeedc8';
  [['Cam 1', 'JVC KY-PZ40', Y], ['Cam 2', 'AW-UE70', Y], ['Cam 3', 'AVER PTC500', '#fdfb9c'], ['Cam 4', 'BirdDog P24', '#ef968a'], ['Cam 5', 'CR-N500', '#b2f27a'], ['Cam 6', 'Sony ILME-FR', Y], ['Transition', 'CUT', '#a0bcf8'], ['Cam. Page', 'Cam 1-6', W, 1], ['', 'Camera', W]].forEach((t, i) => { A.oled('oled', [184 + i * 92.7, 671, 72, 40], t[0], t[1], { inv: t[3] }); A.btn('camera', [180 + i * 92.7, 737, 81, 69], t[2], ''); });
  Z.stick(976.5, 285, 2.5, 2.6); A.rear(10); A.done(); return A;
}

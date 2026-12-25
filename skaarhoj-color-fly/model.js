/* 3D model of the SKAARHOJ Color Fly. Layout: hardware diagram, page 13 of the manual (1900 pixels wide). Shape: drawing, page 11. Finish, lights, display texts and fader positions: cover photo.
   0.04 units per mm: 258 mm = 10.32 units. */
function SkColorFly(k) {
  const A = SkPanel(k, { w: 258, px: 7.07, cx: 950, y0: 44, y1: 1266, blue: [167, 1135], s: .04 }), col = i => 147.5 + i * 121.9, ox = i => 153 + i * 121.9;
  [['Exposure', 'Full Auto'], ['Iris', 'F6.2'], ['Shutter', '1/90'], ['Gain', '-3 dB']].forEach((t, i) => { A.oled('oledenc', [153 + i * 182.6, 205, 155, 53], ...t, { inv: 1 }); A.enc('encset', 231 + i * 182.6, 354.5, '#e08a2e'); });
  const rows = [
    ['row1', 554, 92, 467, ['#c4dcf2', '#a9d5fd', '#c4dcf2', '#c4dcf2', '#c4dcf2', '#a9efee'], [['Settings', 'Home'], ['Settings', 'Exposure'], ['Settings', 'White Bal'], ['Settings', 'Focus'], ['Settings', 'Exposure 2'], ['Menu Page', '1-5', 1]]],
    ['row2', 798, 71, 712, ['#a0bcf8', '#a0bcf8', '#a0bcf8', '#a0bcf8', '#a0bcf8', '#b0f2ee'], [...[1, 2, 3, 4, 5].map(n => ['Sony BRC-X4', 'Color Pre ' + n]), ['Preset Page', 'Prs 1-5', 1]]],
    ['row3', 997, 71, 910, ['#eeeef0', '#f3f0cc', '#fdfb9c', '#f3f0cc', '#f3f0cc', '#aaf2f0'], [['Lock Panel', 'Open', 1], ['Cam 1', 'CR-N500'], ['Cam 2', 'Sony BRC-X4'], ['Cam 3', 'AW-UE100'], ['Cam 4', 'BirdDog P4K'], ['Cam. Page', 'Cam 1-4', 1]]]];
  for (const [id, y, h, yo, cs, ts] of rows) ts.forEach((t, i) => { A.oled('oled', [ox(i), yo, 95, 54], t[0], t[1], { inv: t[2] }); A.btn(id, [col(i), y, 106, h], cs[i], ''); });
  /* four channel strips */
  const ch = [['2', '1/4', '1.5dB', 'Iris (F)', 'F8.7', .17, 641, '#ff8a1c', '#a0bcf8', '#e291f2'], ['-10', '1/4', '-3 dB', 'Iris', 'F6.2', .36, 543, '#ff8a1c', '#a0bcf8', '#de45ff'], ['-8', 'Off', '[---]', 'Iris (F)', 'F4', .75, 641, '#f0b478', '#dfe0e2', '#e291f2'], ['5', '1/16', '-4.5dB', 'Iris', 'F8.0', .22, 802, '#ff8a1c', '#a0bcf8', '#e291f2']];
  ch.forEach((c, i) => { const x = i * 212; A.oled('oledped', [980.5 + x, 205, 125, 53], 'Pedestal', c[0], { inv: 1 }); A.enc('encped', 1043 + x, 354.5, '#74c8bd');
    A.btn('ch1', [967 + x, 441, 43, 71], c[7], ''); A.btn('ch2', [967 + x, 553, 43, 71], c[8], ''); A.btn('ch3', [967 + x, 1023, 43, 71], c[9], '');
    A.oled('oledch', [962 + x, 655, 54, 337], '', '', { draw: (d, W, H, f) => { const F = H / 337, inv = (t, y) => { d.fillStyle = '#f4f6f8'; d.fillRect(W * .12, (y - 6) * F, W * .76, 12 * F); d.fillStyle = d.strokeStyle = '#030304'; f(t, 11 * F, y * F, W * .7); d.fillStyle = d.strokeStyle = '#f4f6f8'; }; inv('ND', 11); f(c[1], 12 * F, 27 * F, W * .8); inv('GAIN', 42); f(c[2], 12 * F, 57 * F, W * .8); d.fillRect(W * .34, 73 * F, 1.5 * F, 201 * F); for (let y = 0; y < c[5] * 198; y += 3.6) d.fillRect(W * (.62 + (1 - y / 198) * .06), (270 - y) * F, W * (.1 + y / 198 * .14), 2 * F); d.save(); d.translate(W * .24, 173 * F); d.rotate(-Math.PI / 2); f(c[3], 12 * F, 0, 60 * F); d.restore(); f(c[4], 13 * F, 281 * F, W * .8); inv('PREV', 294); f('Cam' + (i + 1), 17 * F, 315 * F, W * .56); } });
    A.fader('fader', 1085 + x, 534, 1031, c[6], 3); });
  A.rear(10); A.done(); return A;
}

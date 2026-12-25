/* 3D model of the SKAARHOJ PTZ Extreme. Layout: hardware diagram, page 12 of the manual (2000 pixels wide). Shape: drawing, page 11, and the angled photo on the product page. Finish, lights and display texts: cover photo.
   0.028 units per mm: 398 mm = 11.14 units. */
function SkPtzExtreme(k) {
  const A = SkPanel(k, { w: 398, px: 4.889, cx: 1000, y0: 31, y1: 879, blue: [116, 788], s: .028 }), Z = SkPtz(A), X = i => 667 + i * 84.55, D = i => 671 + i * 84.55, W = '#ebecec';
  const tile = (id, x, y, t) => A.oled(id, [x, y, 66, 37], t[0], t[1], { inv: t[2] });
  [['Tally', 'Off', 1], ['Connection', 'Connected', 1], ['Focus', 'OneShot']].forEach((t, i) => { tile('oled', 110 + i * 84.7, 142, t); A.btn('btn3', [106 + i * 84.7, 202, 74, 63], i == 1 ? '#8cfc2a' : W, ''); });
  [['WB Mode', 'Auto', 1, '#e3e5e7'], ['Red Gain', '0', 1, '#e0583c'], ['Blue Gain', '0', 1, '#5048d8'], ['WB Kelvin', '4880K', 1, '#e3e5e7'], ['Push/Turn', 'Exec WB A', 0, '#e08a2e'], ['Push/Turn', 'Exec WB B', 0, '#e08a2e'], ['Pedestal', '-39', 1, '#e3e5e7'], ['BG Level', '-22', 1, '#e3e5e7']].forEach((t, i) => { const x = 471.5 + i * 126.75; A.oled('oledenc', [x - 54, 142, 108, 37], t[0], t[1], { inv: t[2] }); A.enc('enc', x, 246, t[3]); });
  const B = '#c4dcf2';
  [['Settings', 'Home'], ['Settings', 'Exposure'], ['Settings', 'Color'], ['Settings', 'Details'], ['Settings', 'Matrix'], ['Menu Page', '1-5', 1], ['Mode', 'Manual'], ['Focus', 'Auto'], ['Shift', 'Off', 1]].forEach((t, i) => { tile('oled', D(i), 324, t); A.btn('menurow', [X(i), 385, 74, 63], [B, B, '#a9d5fd', B, B, B, '#d2ef6c', '#d2ef6c', '#aaf0ec'][i], ''); });
  [...['Wide Shot', 'Wide Shot 2', 'Drums 1', 'Lead Guitar', 'Bass 1', 'Bass 2', 'Keyboard', 'Vocal 1', 'Vocal Close', 'Pre 20'].map((t, i) => ['Preset ' + (11 + i), t]), ['Preset Page', 'Prs 11-20', 1], ['Preset Page', '1']].forEach((t, i) => { tile('oled', D(i), 494, t); A.btn('preset', [X(i), 554, 74, 49], i < 10 ? '#e08ff2' : B, ''); });
  [...['JVC KY-PZ40', 'AW-UE70', 'AVER PTC500', 'BirdDog P24', 'CR-N500', 'Sony ILME-FR', 'AW-UE100', 'Marshall 700', 'PTX3 BMD', 'BirdDg P4K'].map((t, i) => ['Cam ' + (i + 1), t]), ['Cam. Page', 'Cam 1-6', 1], ['Cam. Page', 'Cam home']].forEach((t, i) => { tile('oled', D(i), 632, t); A.btn('camera', [X(i), 692, 74, 49], { 0: '#b4f27c', 2: '#ef968a', 4: '#fdfb9c', 10: B, 11: '#a9d5fd' }[i] || '#f3f0cc', ''); });
  Z.rocker(366, 404, 53.6, 14.7, -24.8 * Math.PI / 180); Z.knob('iris', 577, 503, 11.95, 14); Z.roller(494, 682, 20.4, 24.1, 5, -25.3 * Math.PI / 180); Z.hall(1622.5, 260);
  A.rear(10); A.done(); return A;
}

/* 3D model of the SKAARHOJ PTZ Fly. Layout: hardware diagram, page 12 of the manual (1700 pixels wide). Shape: drawing, page 11, and the side photo on the product page. Finish, lights and display texts: cover photo.
   0.05 units per mm: 196 mm = 9.8 units. */
function SkPtzFly(k) {
  /* side outline from the drawing, 3.07 pixels per mm, rear = right */
  const c = [[1188, 1381, 1], [1203, 1488, 12], [1170, 1518, 10], [950, 1518, 12], [923, 1490, 10], [914, 1428, 1]].map(([x, y, r]) => [(x - 1058.5) / 3.07, (1523 - y) / 3.07, r]), out = [];
  c.forEach((p, i) => { const a = c[(i + 5) % 6], b = c[(i + 1) % 6], u = (q, r) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]), t = Math.min(r, l * .48) / l; return [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]; }, s0 = u(a, p[2]), s1 = u(b, p[2]); for (let j = 0; j <= 14; j++) { const t = j / 14, m = 1 - t; out.push([m * m * s0[0] + 2 * m * t * p[0] + t * t * s1[0], m * m * s0[1] + 2 * m * t * p[1] + t * t * s1[1]]); } });
  const A = SkPanel(k, { w: 196, px: 8.209, cx: 846, y0: 40, y1: 768, blue: [44, 764], s: .05, th: 3, straight: out, inset: .5, bodyCol: '#00233f', tilt: Math.atan2(47, 274), drop: .8, back: -47,
    screws: [[40.8, 37.6], [-43, 24.5], [42, 8.5], [16.9, 4.6], [-14.6, 4.6], [-40, 9.5]], feet: [1363 - 28.2 * 2.652, 1363 + 29.2 * 2.652] }), Z = SkPtz(A), Y = '#eeedc8';
  for (const y of [67, 743.5]) A.P.put(A.top, A.P.bx(190, .25, .02, A.P.dark('#001528', .9)), 0, A.Y(y), A.Z);
  [['F. Mode', 'Auto'], ['Face Detect', 'Facecatch'], ['F. Track', 'Off'], ['AF Speed', 'Normal']].forEach((t, i) => { A.oled('oledenc', [164 + i * 214.2, 139, 182, 63], ...t, { inv: 1 }); A.enc('enc', 255 + i * 214.2, 315, '#e3e5e7'); });
  [['Cam 1', 'JVC KY-PZ40', Y], ['Cam 2', 'AW-UE70', '#ef968a'], ['Cam 3', 'CR-N500', '#8cfc2a'], ['Cam 4', 'BirdDog P24', Y], ['Transition', 'CUT', '#a0bcf8'], ['', '', '#c4dcf2']].forEach((t, i) => { A.oled('oled', [165 + i * 142.6, 447, 111, 63], t[0], t[1], i < 5 ? {} : { draw: (d, W, H, f) => { f('MENU', H * .17, H * .17, W); f('◄  CYCLE  ►', H * .17, H * .5, W * .9); f('CAMERA/PRESET', H * .17, H * .83, W * .9); d.fillRect(W * .06, H * .32, W * .88, 2); d.fillRect(W * .06, H * .68, W * .88, 2); } }); A.btn('camera', [158 + i * 142.6, 549, 124, 107], t[2], ''); });
  Z.stick(1283, 329); A.rear(10, false); A.done(); return A;
}

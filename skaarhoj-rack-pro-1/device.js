/* SKAARHOJ Rack Pro 1. Facts: the maker's user manual of 15 November 2026. p = printed page, PDF page = p + 1.
   e = parts measured on the hardware diagram and the cover photo, 10 pixels per mm (see ../skaarhoj-air-fly/auto.js) */
{
const D = { name: "Rack Pro 1", sku: "RACK-PRO-1-V1B", case: "pro", w: 483, cx: 2464.5, s: 0.03, size: "483 x 44 mm, body 49 mm deep, 55 mm with the buttons", date: "15 November 2026", mb: "5 MB", usb: false, pg: {"d": 0, "feat": 8, "tab": 12, "dia": 12, "draw": 11, "earth": [10, 11]},
 intro: "A rack panel with 20 square buttons with a clear cap, each with a display. It can control routers, switchers and other devices. It is 1U high, for a 19-inch rack, and can also stand on a table. The connections are on the left end, in a free space of 50 mm so that the cables stay out of the way. It weighs 620 g.",
 views: {"left": {"n": "Left half", "az": 0, "el": 58, "d": 9, "t": [-3.6225, 1, 0]}, "right": {"n": "Right half", "az": 0, "el": 58, "d": 9, "t": [3.6225, 1, 0]}},
 unsure: ["The right end, the rear and the bottom are not pictured in color, so they are plain black. Their shape follows the drawing."],
 gaps: ["The displays on the cover photo show test texts and test pictures, not a working configuration.", "The last two displays on the photo show small pictures. The model shows a plain gray field there."],
 dist: 18,
 endView: {"n": "Connections", "az": -90, "el": -5, "d": 6, "t": [-5.16, 0.6599999999999999, 0]},
 parts: [
  { id: "cap", n: "Buttons", what: "Twenty buttons with a clear square cap (the maker calls it a hard cap or NKK button). The configuration decides what each one does and its color.", ids: "1 to 20", k: "nkk hard cap key toets knop router crosspoint source destination video hub" },
  { id: "oled", n: "Button displays", what: "20 small OLED displays with the label of the button below them. One of the displays shows the IP address after the panel connects to the network.", spec: [["Size", "64 x 48 pixels"]], k: "screen oled label scherm ip address", p: [8, 12, 17] }
 ],
 e: [
  ["h", "cap", 314, 285, 168, 168, "#7e87ee"],
  ["h", "cap", 531, 285, 168, 168, "#2e3eff"],
  ["h", "cap", 749, 285, 168, 168, "#7e87ee"],
  ["h", "cap", 967, 285, 168, 168, "#7e87ee"],
  ["h", "cap", 1184, 285, 168, 168, "#7e87ee"],
  ["h", "cap", 1402, 285, 168, 168, "#7e87ee"],
  ["h", "cap", 1619, 285, 168, 168, "#7e87ee"],
  ["h", "cap", 1837, 285, 168, 168, "#7e87ee"],
  ["h", "cap", 2055, 285, 168, 168, "#b2ee7b"],
  ["h", "cap", 2272, 285, 168, 168, "#b2ee7b"],
  ["h", "cap", 2490, 285, 168, 168, "#b2ee7b"],
  ["h", "cap", 2707, 285, 168, 168, "#b2ee7b"],
  ["h", "cap", 2925, 285, 168, 168, "#b2ee7c"],
  ["h", "cap", 3143, 285, 168, 168, "#b2ee7c"],
  ["h", "cap", 3360, 285, 168, 168, "#b2ee7b"],
  ["h", "cap", 3578, 285, 168, 168, "#b2ee7b"],
  ["h", "cap", 3795, 285, 168, 168, "#8fff2a"],
  ["h", "cap", 4013, 285, 168, 168, "#b2ee7b"],
  ["h", "cap", 4231, 285, 168, 168, "#b2ee7b"],
  ["h", "cap", 4448, 285, 168, 168, "#b2ee7b"],
  ["o", "oled", 323, 123, 150, 116, null, "*Scale 3|1.00"],
  ["o", "oled", 541, 123, 150, 116, null, "*Scale 3+L|-0.50"],
  ["o", "oled", 976, 123, 150, 116, null, "|Color\nImages"],
  ["o", "oled", 1193, 123, 150, 116, null, "*Value:|9999%"]
 ],
 gapsAll: ['The side drawing shows the connections on the left end as outlines. It does not name them. Their kind follows from the picture of the standard connections on page 10.', 'The manual does not say which functions the buttons have in each configuration. It refers to the wiki of SKAARHOJ for that.', 'The pages Configuration (beta) and Simulator are only named in the menu bar. They are not pictured, so the copy does not open them.', 'The manual says the panel can also start on 5 V from Micro USB together with a network cable (4.2.1), while 3.5.1 describes that port only for communication.'],
 more: (A, k) => { const at = (i, draw) => A.oled('oled', [Math.round(323 + 217.58 * i), 123, 150, 116], '', '', { draw });
  at(2, (d, W, H, f) => { f('Inverted', H * .2, H * .14, W * .8); d.fillRect(W * .06, H * .27, W * .88, H * .3); d.fillRect(W * .06, H * .62, W * .88, H * .3); d.fillStyle = '#030304'; f('x:  -1.23', H * .26, H * .43, W * .84); f('y:   4.57', H * .26, H * .78, W * .84); });
  at(5, (d, W, H) => { d.beginPath(); d.moveTo(W * .1, H * .22); d.lineTo(W * .62, H * .22); d.quadraticCurveTo(W * .92, H * .28, W * .92, H * .5); d.quadraticCurveTo(W * .92, H * .74, W * .62, H * .78); d.lineTo(W * .1, H * .78); d.closePath(); d.fill(); d.fillStyle = '#030304'; d.beginPath(); d.moveTo(W * .34, H * .36); d.lineTo(W * .5, H * .36); d.quadraticCurveTo(W * .66, H * .4, W * .66, H * .5); d.quadraticCurveTo(W * .66, H * .6, W * .5, H * .64); d.lineTo(W * .34, H * .64); d.closePath(); d.fill(); });
  [[6, '64x48', .86, .84], [7, '96x48', .92, .82], [8, '64x38', .84, .66], [9, '112x32', .88, .55], [10, '128x32', .88, .6], [11, '48x24', .64, .46], [12, '52x24', .7, .46], [13, '256x20', .9, .36], [14, '64x32', .84, .58], [15, '48x24', .64, .46]].forEach(([i, t, w, h]) => at(i, (d, W, H, f) => { d.strokeStyle = '#f4f6f8'; d.lineWidth = 1.6; d.beginPath(); const x0 = W * (1 - w) / 2, y0 = H * (1 - h) / 2; for (let x = 0; x <= W * w + .1; x += W * w / Math.round(w * 16)) { d.moveTo(x0 + x, y0); d.lineTo(x0 + x, y0 + H * h); } for (let y = 0; y <= H * h + .1; y += H * h / Math.round(h * 12)) { d.moveTo(x0, y0 + y); d.lineTo(x0 + W * w, y0 + y); } d.stroke(); d.fillStyle = '#030304'; d.fillRect(W * .12, H * .36, W * .76, H * .28); d.fillStyle = '#f4f6f8'; f(t, H * .28, H * .5, W * .74); }));
  at(16, (d, W, H) => { d.fillRect(W * .5, H * .2, W * .43, H * .28); d.fillRect(W * .07, H * .48, W * .43, H * .28); });
  at(17, (d, W, H) => { d.font = `900 ${H * .26}px Arial,sans-serif`; d.fillText('R', W * .2, H * .32); d.fillText('B', W * .82, H * .32); d.fillRect(W * .37, H * .2, W * .26, H * .34); d.fillRect(W * .28, H * .54, W * .2, H * .22); d.fillRect(W * .55, H * .6, W * .38, H * .18); });
  for (const i of [18, 19]) at(i, (d, W, H) => { d.fillStyle = '#59626a'; d.fillRect(W * .06, H * .2, W * .88, H * .58); }); }
 };
Guide(SkPage(D));
}

/* Preview screen of the Dejero EnGo, drawn from the pictures in the quick start guides. 440 x 264 units. */
const EN_SRC = { '3x': ['SDI 2160p @ 60 fps', 'Fixed 0.5 s', 4], 3: ['SDI 1080p @ 60 fps', 'Fixed 0.5 s', 4], 265: ['SDI 1080p @ 59.94 fps', 'Fixed 0.5 s', 6], 263: ['HDMI 1080p @ 59.94 fps', 'Fixed 0.8 s', 6], 260: ['SDI 1080p @ 59.94 fps', 'Up to 1.0 s', 6] };
/* parts of the screen: letter in the guide, name, box */
const EN_UI = { power: ['Power source', 2, 2, 56, 21], net: ['Network connections', 300, 2, 138, 21], menu: ['Menu', 408, 25, 31, 29], live: ['Go Live button', 289, 60, 146, 75], lst: ['Status', 289, 138, 146, 19], rec: ['Record button', 289, 163, 146, 75], rst: ['Status', 289, 241, 146, 19], rmenu: ['Record menu', 148, 219, 136, 41], lmenu: ['Live menu', 5, 219, 137, 41] };
function ENGO_UI(c, W, H, id, on) {
  const [src, dl, nets] = EN_SRC[id], BL = '#1d5fcb', box = (x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); }, t = (x, y, a, z, col = '#fff', al = 'left', w = 500) => { c.font = `${w} ${z}px Inter,Roboto,Arial,sans-serif`; c.fillStyle = col; c.textAlign = al; c.textBaseline = 'middle'; c.fillText(a, x, y); };
  c.setTransform(W / 440, 0, 0, H / 264, 0, 0); box(0, 0, 440, 264, '#d9d9d9'); box(0, 0, 440, 25, '#1256a8'); box(0, 25, 440, 30, '#3f7de4');
  t(4, 13, '100%', 11); c.strokeStyle = '#fff'; c.lineWidth = 1.4; c.strokeRect(32.5, 6.5, 20, 12); box(34.5, 8.5, 16, 8, '#fff'); box(53.5, 10, 1.6, 5, '#fff'); t(5, 40.5, 'Mobile Transmitter 1', 13.5, '#fff', 'left', 600);
  c.lineWidth = 2; c.beginPath(); c.moveTo(419, 36); c.lineTo(426.5, 43.5); c.lineTo(434, 36); c.stroke();
  for (let i = 0; i < nets; i++) for (let j = 0; j < 4; j++) box(388 - i * 18 + j * 3.3, 17 - j * 2.7 - 2, 2.5, 3 + j * 2.7, '#fff');
  c.lineWidth = 1.5; for (const r of [3, 6, 9]) { c.beginPath(); c.arc(411, 18, r, -2.35, -.79); c.stroke(); } for (const [x, y] of [[426, 7], [422, 15], [430, 15]]) c.strokeRect(x, y, 4, 3.4); c.beginPath(); c.moveTo(428, 10.4); c.lineTo(428, 13); c.moveTo(424, 15); c.lineTo(424, 13); c.lineTo(432, 13); c.lineTo(432, 15); c.stroke();
  box(0, 55, 283, 159, '#8fb4d0'); box(0, 132, 283, 82, '#587a63'); t(155, 120, 'camera picture', 12, '#24333c', 'center'); box(0, 55, 283, 21, 'rgba(20,40,60,.55)'); t(5, 66, src, 11.5, '#fff', 'left', 600); t(279, 66, 'Broadcast Output 1', 11.5, '#fff', 'right', 400);
  const m = (x, y, h, lv, n) => { box(x, y, 7.4, h + 9, 'rgba(10,20,25,.75)'); for (let i = 0; i < 8; i++) if (i < lv) box(x + .8, y + h - (i + 1) * h / 8 + .8, 5.8, h / 8 - 1.3, '#35c13f'); t(x + 3.7, y + h + 5, n, 6.5, '#fff', 'center'); };
  for (let i = 0; i < 4; i++) { m(10 + i * 9, 95, 43, 5, 5 + i); m(10 + i * 9, 150, 43, 5, 1 + i); } m(266, 139, 54, 7, 'I');
  const card = (y, n, s) => { box(289, y, 146, 75, '#aeaeae'); box(290, y + 1, 144, 73, '#fff'); t(362, y + 38, n, 13.5, BL, 'center', 600); c.strokeStyle = '#8d8d8d'; c.lineWidth = .8; c.beginPath(); c.moveTo(329, y + 48); c.lineTo(396, y + 48); c.stroke(); t(362, y + 58, s, 11.5, '#333', 'center', 600); };
  card(60, 'GO LIVE', dl); c.fillStyle = '#25a53a'; c.beginPath(); c.moveTo(355, 71); c.lineTo(369, 78.5); c.lineTo(355, 86); c.fill(); card(163, 'RECORD', '15.0 Mb/s'); c.fillStyle = '#f0212b'; c.beginPath(); c.arc(362, 181, 8.5, 0, 7); c.fill();
  for (const y of [138, 241]) { box(289, y, 146, 19, '#b3b3b3'); t(362, y + 10, 'Ready', 11.5, '#fff', 'center', 600); }
  for (const [x, w, n] of [[5, 137, 'Live Menu'], [148, 136, 'Record Menu']]) { box(x, 219, w, 41, '#aeaeae'); box(x + 1, 220, w - 2, 39, '#fff'); t(x + w / 2, 240, n, 13.5, BL, 'center', 600); }
  if (on) { const [, x, y, w, h] = EN_UI[on]; c.strokeStyle = '#ff8a00'; c.lineWidth = 3; c.strokeRect(x + 1, y + 1, w - 2, h - 2); }
  c.setTransform(1, 0, 0, 1, 0, 0);
}

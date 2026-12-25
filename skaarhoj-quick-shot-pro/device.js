/* SKAARHOJ Quick Shot Pro. Facts: the maker's user manual of 15 November 2026. p = printed page, PDF page = p + 1.
   e = parts measured on the hardware diagram and the cover photo, 10 pixels per mm (see ../skaarhoj-air-fly/auto.js) */
{
const D = { name: "Quick Shot Pro", sku: "QCK-SHOTPRO-V1B-BK", case: "large", w: 178.5, cx: 945.0, s: 0.052, size: "176 x 178 mm, 74 mm high", date: "15 November 2026", mb: "5 MB", usb: true, pg: {"d": 0, "feat": 8, "tab": 13, "dia": 12, "draw": 11, "earth": [10, 11]},
 intro: "A black control panel with 18 hard-cap buttons (made by NKK), each with a display above it. SKAARHOJ describes it as a sidecar for replay, or as extra buttons in a Mega Panel. It weighs 980 g.",
 gaps: ["The manual is for the black version. The cover photo shows test images on the displays, so it does not tell what the buttons are used for."],
 panel: {"blueCol": "#0c0d0f"},
 parts: [
  { id: "row1", n: "Upper row", what: "Six hard-cap buttons, in two groups of three. You choose what they do in Reactor.", ids: "1 to 6", k: "shotbox replay macro nkk" },
  { id: "row2", n: "Middle row", what: "Six hard-cap buttons, in two groups of three. You choose what they do in Reactor.", ids: "7 to 12", k: "shotbox replay macro nkk" },
  { id: "row3", n: "Lower row", what: "Six hard-cap buttons, in two groups of three. You choose what they do in Reactor.", ids: "13 to 18", k: "shotbox replay macro nkk" },
  { id: "oled", n: "Button displays", what: "18 small OLED displays for the label of the button below them. On the cover photo they show test images and sizes in pixels, not the labels of a real setup. One of the displays shows the IP address after the panel connects to the network.", spec: [["Size", "64 x 48 pixels"]], k: "screen oled label scherm ip address", p: [8, 13, 17] }
 ],
 e: [
  ["h", "row1", 298, 473, 144, 144, "#feaba6"],
  ["h", "row1", 498, 473, 144, 144, "#feaba6"],
  ["h", "row1", 698, 473, 144, 144, "#feaba6"],
  ["h", "row1", 1048, 473, 144, 144, "#feaba6"],
  ["h", "row1", 1248, 473, 144, 144, "#feaba6"],
  ["h", "row1", 1448, 473, 144, 144, "#feaba6"],
  ["h", "row2", 298, 938, 144, 144, "#feaba6"],
  ["h", "row2", 498, 938, 144, 144, "#feaba6"],
  ["h", "row2", 698, 938, 144, 144, "#feaba6"],
  ["h", "row2", 1048, 938, 144, 144, "#feaba6"],
  ["h", "row2", 1248, 938, 144, 144, "#fc5842"],
  ["h", "row2", 1448, 938, 144, 144, "#fc5842"],
  ["h", "row3", 298, 1404, 144, 144, "#fc5842"],
  ["h", "row3", 498, 1404, 144, 144, "#fc5842"],
  ["h", "row3", 698, 1404, 144, 144, "#fc5842"],
  ["h", "row3", 1048, 1404, 144, 144, "#fc5842"],
  ["h", "row3", 1248, 1404, 144, 144, "#fc5842"],
  ["h", "row3", 1448, 1404, 144, 144, "#fc5842"]
 ],
 more: (A, k) => { const D = (r, fn) => A.oled('oled', r, '', '', { draw: (d, W, H, f) => { d.fillStyle = '#f4f6f8'; fn(d, W, H, f); } }), grid = (t, w, h) => (d, W, H) => { const a = W * .88 * w / 64, b = H * .84 * h / 48, x = (W - a) / 2, y = (H - b) / 2; for (let i = 0; i <= Math.round(w / 4); i++) d.fillRect(x + i * a / Math.round(w / 4) - 1, y, 2, b); for (let i = 0; i <= Math.round(h / 4); i++) d.fillRect(x, y + i * b / Math.round(h / 4) - 1, a, 2); d.font = `700 ${H * .2}px "Courier New",monospace`; const m = Math.min(1, a * .92 / d.measureText(t).width), tw = d.measureText(t).width * m; d.fillStyle = '#030304'; d.fillRect((W - tw) / 2 - 3, H * .39, tw + 6, H * .22); d.fillStyle = '#f4f6f8'; d.save(); d.translate(W / 2, H * .5); d.scale(m, 1); d.fillText(t, 0, 0); d.restore(); }, txt = (z, ...l) => (d, W, H, f) => l.forEach((t, i) => f(t, H * z, H * (.5 + (i - (l.length - 1) / 2) * z * .95), W * .88)); const X = [295, 495, 695, 1045, 1245, 1445], Y = [305, 770, 1236], V = [[txt(.3, 'Color', 'Images'), (d, W, H, f) => { d.fillRect(W * .06, H * .08, W * .88, H * .16); d.fillStyle = '#030304'; f('Value:', H * .17, H * .165, W * .6); d.fillStyle = '#f4f6f8'; f('9999%', H * .34, H * .58, W * .82); }, (d, W, H) => { d.beginPath(); d.moveTo(W * .06, H * .22); d.lineTo(W * .62, H * .22); d.bezierCurveTo(W * 1.04, H * .22, W * 1.04, H * .78, W * .62, H * .78); d.lineTo(W * .06, H * .78); d.closePath(); d.fill(); d.fillStyle = '#030304'; d.beginPath(); d.moveTo(W * .34, H * .35); d.lineTo(W * .5, H * .35); d.bezierCurveTo(W * .7, H * .35, W * .7, H * .66, W * .5, H * .66); d.lineTo(W * .34, H * .66); d.closePath(); d.fill(); }, grid('64x48', 64, 48), grid('96x48', 64, 48), grid('64x38', 64, 38)], [grid('112x32', 64, 32), grid('128x32', 64, 32), grid('48x24', 48, 24), grid('52x24', 52, 24), txt(.28, 'The quick br', 'jumps over t'), txt(.15, 'Quick brown')], [txt(.28, 'Quick'), txt(.42, 'Quic'), txt(.6, 'Qui'), txt(.6, '123'), txt(.15, 'The quick', 'Font 1'), txt(.15, 'The quic', '+Fixed W')]]; Y.forEach((y, j) => X.forEach((x, i) => D([x, y, 150, 116], V[j][i]))); }
 };
Guide(SkPage(D));
}

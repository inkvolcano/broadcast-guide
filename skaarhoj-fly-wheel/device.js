/* SKAARHOJ Fly Wheel. Facts: the maker's user manual of 15 November 2026. p = printed page, PDF page = p + 1.
   e = parts measured on the hardware diagram and the cover photo, 10 pixels per mm (see ../skaarhoj-air-fly/auto.js) */
{
const D = { name: "Fly Wheel", sku: "FLY-WHEEL-V1B", case: "small", w: 236, cx: 1229.5, s: 0.046, size: "234.5 x 92.5 mm, 46.5 mm high without the wheel", date: "15 November 2026", mb: "6 MB", usb: false, pg: {"d": 0, "feat": 8, "tab": 12, "dia": 12, "draw": 11, "earth": []},
 intro: "A small desktop controller with a large motorized jog wheel, a ring of 40 lights and a curved color display. It also has four encoders and six four-way buttons with displays. The manual names audio volume and replay as uses. It weighs 900 g.",
 example: "jog wheel, volume, usb-c, ip address",
 views: {"wheel": {"n": "Wheel", "az": 10, "el": 42, "d": 8, "t": [2.9, 1.4, 0]}},
 groups: [{"id": "jog", "n": "Jog wheel", "zoom": 6}, {"id": "btn", "n": "Buttons, encoders and displays", "zoom": 8}, {"id": "rear", "n": "Connections", "zoom": 4}],
 gaps: ["The drawing shows a small round part in the middle of the wheel. The photo and the diagram show a finger hollow near the edge, and the model follows the photo."],
 parts: [
  { id: "wheel", n: "Jog wheel", g: "jog", what: "A large wheel with a motor and a hollow for a finger. It is for levels, timelines and positions.", ids: "12", k: "volume scrub search motor wiel draaien" },
  { id: "leds", n: "Light ring", g: "jog", what: "A ring of 40 colored lights around the wheel. It shows levels and positions.", ids: "11", k: "led position level lampjes" },
  { id: "curved", n: "Curved color display", g: "jog", what: "A curved display along the left side of the wheel. On the cover photo it shows two level meters with the name VOCAL.", ids: "13, 15, 19", k: "screen meter level audio scherm" },
  { id: "enc", n: "Encoders", what: "Four rotary controls with a ring of light. On the cover photo they set gain, HPF, Comp and pan of a sound channel.", ids: "7 to 10", k: "knob rotary gain compressor filter pan draaien" },
  { id: "oledenc", n: "Encoder displays", what: "Show the function and value of the encoder below them.", spec: [["Size", "112 x 32 pixels"]], k: "screen value scherm" },
  { id: "btn", n: "Four-way buttons", what: "Six buttons you can program. On the cover photo each one is a sound input: Host, Guest 1, Guest 2, Music, SFX and Phone.", ids: "1 to 6", k: "input channel select microphone geluid" },
  { id: "oled", n: "Button displays", what: "Six small OLED displays with the label of the button below them. One of the displays shows the IP address after the panel connects to the network.", spec: [["Size", "64 x 32 pixels"]], k: "screen oled label scherm ip address", p: [8, 12, 17] }
 ],
 e: [
  ["o", "oledenc", 202, 172, 217, 72, null, "Gain|+32 dB"],
  ["o", "oledenc", 463, 172, 217, 72, null, "HPF|80 Hz"],
  ["o", "oledenc", 723, 172, 217, 72, null, "Comp|4:1"],
  ["o", "oledenc", 984, 172, 217, 72, null, "Pan|L 12"],
  ["o", "oled", 203, 547, 130, 72, null, "Input|Host"],
  ["o", "oled", 377, 547, 130, 72, null, "Input|Guest 1"],
  ["o", "oled", 550, 547, 130, 72, null, "Input|Guest 2"],
  ["o", "oled", 724, 547, 130, 72, null, "Input|Music"],
  ["o", "oled", 898, 547, 130, 72, null, "Input|SFX"],
  ["o", "oled", 1071, 547, 130, 72, null, "Input|Phone"],
  ["b", "btn", 196, 672, 144, 124, "#e9b27f"],
  ["b", "btn", 370, 672, 144, 124, "#9ffb4b"],
  ["b", "btn", 543, 672, 144, 124, "#b2e9e9"],
  ["b", "btn", 717, 672, 144, 124, "#c59de9"],
  ["b", "btn", 891, 672, 144, 124, "#d995e8"],
  ["b", "btn", 1064, 672, 144, 124, "#a0b9e9"],
  ["c", "enc", 246, 319, 130, 130, "#9fcd76"],
  ["c", "enc", 507, 319, 130, 130, "#9bce6e"],
  ["c", "enc", 767, 319, 130, 130, "#9bce6d"],
  ["c", "enc", 1028, 319, 130, 130, "#9bce6d"]
 ],
 usbc: true, more: (A, k) => { const { P, T, s } = A, { cy, pl, put, rg } = P, cx = 1880, y0 = 495, B = P.dark('#0e0f10', .6, { reflectivity: .12 });
  { const p = [], g = new T.Group; for (let i = 0; i < 300; i++) { const a = i / 300 * Math.PI * 2, r = i % 2 ? 28.5 : 28.9; p.push([Math.cos(a) * r, Math.sin(a) * r]); } g.add(cy(28, .6, P.HOLE)); put(g, pl(p, 13, B), 0, 0, .6); put(g, cy(28.5, 1.4, B, { top: 26, seg: 120 }), 0, 0, 13.6); const d = new T.Group; d.add(P.flat(cy(8.6, .05, P.dark('#060607', .7)))); const v = []; for (let i = 0; i <= 14; i++) { const f = i / 14; v.push(new T.Vector2(f * 8.4 * s, (.1 + .02 * f) * s)); } put(d, P.flat(cy(7, .05, P.dark('#1a1b1d', .5))), .4, -.5, .05); put(g, d, -10.6, -10.1, 15); A.part('wheel', g, cx, y0); }
  for (let i = 0; i < 40; i++) { const a = (225 - i * 270 / 39) * Math.PI / 180, o = new T.Group; o.add(cy(.95, .12, P.HOLE)); o.add(P.flat(cy(.8, .16, P.ink(i > 31 ? '#8b949c' : '#e6eaee')))); A.part('leds', o, cx + Math.cos(a) * 328, y0 - Math.sin(a) * 328); }
  { const h = 34 * Math.PI / 180, arc = (r, d) => { const q = []; for (let i = 0; i <= 40; i++) { const a = Math.PI - h + i / 40 * 2 * h * 1; q.push([Math.cos(a) * r, Math.sin(a) * r]); } return d ? q : q.reverse(); }, g = new T.Group; g.add(pl([...arc(56.4, 1), ...arc(43, 0)], .35, P.dark('#050506', .25), .1));
    const N = 74, col = f => f > .93 ? '#e8262a' : f > .62 ? '#e0a11e' : '#22d62e', seg = (r0, r1, a0, a1, c) => put(g, P.flat(pl([[Math.cos(a1) * r1, Math.sin(a1) * r1], [Math.cos(a0) * r1, Math.sin(a0) * r1], [Math.cos(a0) * r0, Math.sin(a0) * r0], [Math.cos(a1) * r0, Math.sin(a1) * r0]].reverse(), .03, P.ink(c))), 0, 0, .4);
    for (let i = 0; i < N; i++) { const f = i / N, a = Math.PI + h * .9 - f * h * 1.7; if (f < .97) seg(48.6, 51, a, a - .011, col(f)); if (f < .8) seg(45, 47.4, a, a - .011, col(f)); } seg(48.6, 51, Math.PI - h * .86, Math.PI - h * .875, '#e8262a'); seg(45, 47.4, Math.PI - h * .72, Math.PI - h * .735, '#e0a11e');
    for (let i = 0; i < 40; i++) { const a = Math.PI - h * .9 + i / 40 * h * 1.8; seg(53, 53.3, a + h * .046, a, '#f4f6f8'); } const t = P.flat(P.text('VOCAL', 2.4, { color: '#f4f6f8', w: 500 })); t.rotation.z = Math.PI / 2; put(g, t, -54.6, 0, .42); A.part('curved', g, cx, y0); } }, rear: (A, k) => SkRearC(A, k, 10)
 };
Guide(SkPage(D));
}

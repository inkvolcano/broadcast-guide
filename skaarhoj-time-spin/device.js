/* SKAARHOJ Time Spin. Facts: the maker's user manual of 15 November 2026. p = printed page, PDF page = p + 1.
   e = parts measured on the hardware diagram and the cover photo, 10 pixels per mm (see ../skaarhoj-air-fly/auto.js) */
{
const D = { name: "Time Spin", sku: "TIME-SPIN-V1B", case: "large", w: 194.5, cx: 1025.0, s: 0.05, size: "190 x 178 mm, 108 mm high with the T-bar", date: "15 November 2026", mb: "7 MB", usb: true, pg: {"d": 1, "feat": 8, "tab": 12, "dia": 13, "draw": 11, "earth": [10, 11]},
 intro: "A replay controller with a combined jog and shuttle wheel, a T-bar for speed, ten hard-cap buttons, ten small buttons and a wide display. The manual names vMix, Softron, TriCaster 3Play and other replay systems. It weighs 1126 g.",
 example: "jog, shuttle, mark in, ip address",
 views: {"wheel": {"n": "Wheel", "az": 12, "el": 40, "d": 8, "t": [2, 1.8, 0.9]}},
 groups: [{"id": "play", "n": "Playback", "zoom": 6}, {"id": "btn", "n": "Buttons and display", "zoom": 7}, {"id": "rear", "n": "Connections", "zoom": 4}],
 gaps: ["The hardware diagram draws one finger hollow in the jog wheel. The photo shows three, and the model follows the photo."],
 parts: [
  { id: "jog", n: "Jog wheel", g: "play", what: "The inner disc with three finger hollows. A jog wheel moves the picture frame by frame. It is made of metal, works without contact (Hall effect) and has a clutch.", ids: "36", k: "scrub frame step search zoeken wiel" },
  { id: "shuttle", n: "Shuttle ring", g: "play", what: "The outer ring. A shuttle ring plays faster or slower, forwards or backwards, the further you turn it.", ids: "35", k: "speed search fast forward rewind spoelen" },
  { id: "tbar", n: "T-bar", g: "play", what: "The metal lever. The manual says it is for speed control.", use: "The end stops and the tolerance are set in the factory. SKAARHOJ support can help to adjust them.", ids: "1", k: "slow motion replay speed fader hendel snelheid vertraagd" },
  { id: "mode", n: "Play and mode buttons", label: "Play, Pause, Stop Mode, Play Mode, Rec Mode", g: "play", what: "Five hard-cap buttons in a column, with these texts on the cover photo.", ids: "30 to 34", k: "play pause stop record afspelen" },
  { id: "mark", n: "Mark and stop buttons", label: "Mark In, Mark Out, Marks Reset, Stop, Rec Stop", g: "play", what: "Five hard-cap buttons in a row, with these texts on the cover photo. Mark in and mark out set the start and end of a clip.", ids: "25 to 29", k: "in point out point clip record stop markeren" },
  { id: "clip", n: "Buttons 1 to 8", label: "1 to 8", what: "Eight small buttons. The manual names clips, macros and replay banks as uses.", ids: "16 to 19, 21 to 24", k: "clip macro bank angle camera" },
  { id: "bank", n: "Left small buttons", what: "Two small buttons without a text, apart from the others. One is green and one is orange on the cover photo. The manual does not say what they do.", ids: "15, 20", k: "bank select" },
  { id: "oledbig", n: "Display", what: "A wide display for settings and button functions. On the cover photo it shows four buffers with their position and state: Rec, Play, Pause and Stop. One of the displays shows the IP address after the panel connects to the network.", spec: [["Size", "256 x 64 pixels"]], ids: "7 to 14", k: "screen oled buffer replay scherm ip address", p: [8, 12, 18] }
 ],
 e: [
  ["b", "bank", 202, 353, 94, 94, "#bced90"],
  ["b", "clip", 402, 353, 94, 94, "#bdee90", "1"],
  ["b", "clip", 552, 353, 94, 94, "#bced8f", "2"],
  ["b", "clip", 702, 353, 94, 94, "#bced8f", "3"],
  ["b", "clip", 852, 353, 94, 94, "#beee92", "4"],
  ["b", "bank", 202, 503, 94, 94, "#fc922e"],
  ["b", "clip", 402, 503, 94, 94, "#ecb581", "5"],
  ["b", "clip", 552, 503, 94, 94, "#ecb581", "6"],
  ["b", "clip", 702, 503, 94, 94, "#ecb683", "7"],
  ["b", "clip", 852, 503, 94, 94, "#ecb582", "8"],
  ["h", "mode", 739, 702, 144, 144, "#5891fd", "Play"],
  ["h", "mark", 986, 702, 144, 144, "#eca767", "Mark\nIn"],
  ["h", "mark", 1164, 702, 144, 144, "#e78f83", "Mark\nOut"],
  ["h", "mark", 1342, 702, 144, 144, "#aeeb77", "Marks\nReset"],
  ["h", "mark", 1520, 702, 144, 144, "#eca768", "Stop"],
  ["h", "mark", 1697, 702, 144, 144, "#eba767", "Rec\nStop"],
  ["h", "mode", 739, 880, 144, 144, "#91b1eb", "Pause"],
  ["h", "mode", 739, 1058, 144, 144, "#da85ec", "Stop\nMode"],
  ["h", "mode", 739, 1236, 144, 144, "#d984eb", "Play\nMode"],
  ["h", "mode", 739, 1414, 144, 144, "#da85ec", "Rec\nMode"],
  ["m", "oledbig", 1066, 373, 781, 205, null, null, {"c": [[["Buffer 1", 0.1, 0.14, "i"], ["0/1345", 0.27, 0.15, ""], ["Rec", 0.74, 0.26, ""]], [["Buffer 2", 0.1, 0.14, "i"], ["452/1345", 0.27, 0.15, ""], ["Play", 0.74, 0.26, ""]], [["Buffer 3", 0.1, 0.14, "i"], ["330/1345", 0.27, 0.15, ""], ["Pause", 0.74, 0.26, ""]], [["Buffer 4", 0.1, 0.14, "i"], ["792/1345", 0.27, 0.15, ""], ["Stop", 0.74, 0.26, ""]]]}]
 ],
 more: (A, k) => { const { P, T, s } = A, { cy, rg, pl, put } = P, B = P.dark('#121315', .55, { reflectivity: .15 }); A.tbar('tbar', { x: 357, y0: 805, y1: 1400, slot: 6, turn: .41, len: 50, r: 9.5, off: 0, reach: 44, ring: [0, 4.8, '#0b0c0d'] });
  { const g = new T.Group, p = []; for (let i = 0; i < 240; i++) { const a = i / 240 * Math.PI * 2, r = i % 2 ? 26.4 : 26.8; p.push([Math.cos(a) * r, Math.sin(a) * r]); } g.add(cy(26, 1, P.HOLE)); const b = pl(p, 9, B); put(g, b, 0, 0, 1); put(g, cy(26.4, 1.2, B, { top: 25.2, seg: 96 }), 0, 0, 10); put(g, cy(22.6, .1, P.HOLE), 0, 0, 11.2); A.part('shuttle', g, 1418, 1253); }
  { const g = new T.Group, D = P.dark('#1c1d20', .5, { reflectivity: .2 }), E = P.dark('#0b0c0d', .6); g.add(cy(22, 1.4, D, { top: 21.6, seg: 96 })); for (const a of [82, 199, 325]) { const c = a * Math.PI / 180, q = []; for (let i = 0; i < 48; i++) { const t = i / 48 * Math.PI * 2, r = 7.6 + 1.1 * Math.cos(3 * t); q.push([Math.cos(t) * r, Math.sin(t) * r]); } const w = new T.Group; w.add(P.flat(pl(q, .06, E))); put(w, P.flat(pl(q.map(v => v.map(e => e * .78)), .05, P.dark('#15161a', .6))), 0, 0, .06); w.rotation.z = c - Math.PI + Math.PI; put(g, w, Math.cos(c) * 13.2, Math.sin(c) * 13.2, 1.4); } A.part('jog', g, 1418, 1253, {}, A.Z + 11.2); } }
 };
Guide(SkPage(D));
}

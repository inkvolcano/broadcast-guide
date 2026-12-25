/* SKAARHOJ Wave Board Mini. Facts: the maker's user manual of 15 November 2026. p = printed page, PDF page = p + 1.
   e = parts measured on the hardware diagram and the cover photo, 10 pixels per mm (see ../skaarhoj-air-fly/auto.js) */
{
const D = { name: "Wave Board Mini", sku: "W-BOARD-MINI-V1B", case: "large", w: 178.5, cx: 945.0, s: 0.052, size: "176 x 178 mm, 72 mm high without the encoders", date: "15 November 2026", mb: "7 MB", usb: true, pg: {"d": 1, "feat": 8, "tab": 12, "dia": 13, "draw": 11, "earth": [10, 11]},
 intro: "A fader panel with four channel strips. Each strip has a motorized fader, an encoder, three two-way buttons, a tall meter display and a wide display. Four more buttons change layers or menus. It is made for audio, and also for lights or camera shading. It weighs 1200 g.",
 example: "fader, mute, gain, ip address",
 views: {"strip": {"n": "Channel strips", "az": 0, "el": 58, "d": 8, "t": [-1.2, 1.6, 0]}},
 groups: [{"id": "ch", "n": "Channel strips", "zoom": 6}, {"id": "btn", "n": "Page buttons", "zoom": 6}, {"id": "rear", "n": "Connections", "zoom": 4}],
 gaps: ["The diagram has thin lines between the channel strips. They are not on the photo, so the model leaves them out.", "The text of the manual names “3 knobs” for each channel. The photo, the diagram and the table show one encoder and three buttons in each channel strip."],
 parts: [
  { id: "fader", n: "Motorized faders", g: "ch", what: "Four faders with a motor, one in each channel strip. On the cover photo a blue-green light shines in the slot.", use: "The end stops and the tolerance are set in the factory. SKAARHOJ support can help to adjust them.", spec: [["Travel", "60 mm"]], ids: "9 to 12", k: "volume level slider schuif geluid iris light" },
  { id: "enc", n: "Encoders", g: "ch", what: "One rotary control with a ring of light in each channel strip. On the cover photo they set the four master levels of a mixer.", ids: "5 to 8", k: "knob rotary send gain knop draaien" },
  { id: "oledenc", n: "Encoder displays", g: "ch", what: "Show the function and value of the encoder below them.", spec: [["Size", "88 x 32 pixels"]], k: "screen value scherm" },
  { id: "ch1", n: "Upper channel buttons", g: "ch", what: "One two-way button in each channel strip. The manual does not say what they do. On the photo the display below has GAIN as its first field.", ids: "35, 38, 41, 44", k: "gain small button channel" },
  { id: "ch2", n: "Middle channel buttons", g: "ch", what: "One two-way button in each channel strip. On the cover photo it is yellow where the display below shows Solo.", ids: "34, 37, 40, 43", k: "solo small button channel" },
  { id: "ch3", n: "Lower channel buttons", g: "ch", what: "One two-way button in each channel strip, below the MUTE field of the display. On the cover photo it is light blue where the display shows Muted.", ids: "33, 36, 39, 42", k: "mute small button channel dempen" },
  { id: "strip", n: "Meter displays", g: "ch", what: "Tall displays next to the faders. On the cover photo they show gain, solo, the name of the input, a level meter and mute. The manual says live metering works if the device supports it.", ids: "13 to 32", k: "screen meter level gain solo mute scherm niveau" },
  { id: "page", n: "Page buttons", what: "Four four-way buttons. The manual says they are for layers, menus and snapshots. On the cover photo they open the next page, Camera Iris, Audio Dynamics and Audio Inputs.", ids: "1 to 4", k: "layer bank page channel snapshot pagina" },
  { id: "oledpage", n: "Page displays", what: "Four small OLED displays with the label of the button below them. One of the displays shows the IP address after the panel connects to the network.", spec: [["Size", "64 x 48 pixels"]], k: "screen oled label scherm ip address", p: [8, 12, 18] }
 ],
 e: [
  ["o", "oledenc", 237, 294, 174, 72, null, "*8x8 Mx 1 Mstr 1|-14dB"],
  ["o", "oledenc", 539, 294, 174, 72, null, "*8x8 Mx 1 Mstr 2|-67dB"],
  ["o", "oledenc", 842, 294, 174, 72, null, "*8x8 Mx 1 Mstr 3|-23dB"],
  ["o", "oledenc", 1144, 294, 174, 72, null, "*8x8 Mx 1 Mstr 4|-98dB"],
  ["o", "oledpage", 1527, 295, 150, 116, null, "Menu|Next\nPage"],
  ["o", "oledpage", 1527, 630, 150, 116, null, "Menu|Camera\nIris"],
  ["o", "oledpage", 1527, 965, 150, 116, null, "Menu|Audio\nDynamics"],
  ["o", "oledpage", 1527, 1300, 150, 116, null, "Menu|Audio\nInputs"],
  ["b", "page", 1530, 458, 144, 94, "#9399f0"],
  ["b", "ch1", 219, 633, 54, 94, "#e098ee"],
  ["b", "ch1", 521, 633, 54, 94, "#e096ef"],
  ["b", "ch1", 824, 633, 54, 94, "#df95ee"],
  ["b", "ch1", 1126, 633, 54, 94, "#df95ee"],
  ["b", "ch2", 219, 793, 54, 94, "#8f96ef"],
  ["b", "ch2", 521, 793, 54, 94, "#9097f0"],
  ["b", "ch2", 824, 793, 54, 94, "#fdfe46"],
  ["b", "ch2", 1126, 793, 54, 94, "#8f96ef"],
  ["b", "page", 1530, 793, 144, 94, "#b7eff0"],
  ["b", "page", 1530, 1128, 144, 94, "#b8eff0"],
  ["b", "ch3", 219, 1463, 54, 94, "#8afcfe"],
  ["b", "ch3", 521, 1463, 54, 94, "#8cfcfe"],
  ["b", "ch3", 824, 1463, 54, 94, "#b9ee8a"],
  ["b", "ch3", 1126, 1463, 54, 94, "#bbee8c"],
  ["b", "page", 1530, 1463, 144, 94, "#8ffbfe"],
  ["c", "enc", 259, 441, 130, 130, "#96cece"],
  ["c", "enc", 561, 441, 130, 130, "#96cece"],
  ["c", "enc", 864, 441, 130, 130, "#94c5c6"],
  ["c", "enc", 1166, 441, 130, 130, "#9ed1d2"]
 ],
 more: (A, k) => { const { P } = A; [['-0.3dB', '-', 'In 3', -38, 'Muted', 914], ['3.0dB', '-', 'In 2', -17, 'Muted', 771], ['0.3dB', 'Solo', 'Out 3', -60, 'On', 1313], ['-1.3dB', '-', 'In 1', -8, 'On', 912]].forEach(([g, so, i, lv, m, yk], n) => { const x = 383.5 + n * 302.4, c = [0, 1, 2, 3].map(j => 0), f = A.fader('fader', x, 741, 1491, yk, 2.4), G = P.flat(P.bx(1.5, 68, .05, P.ink('#2f6f78'))); P.put(A.top, G, A.X(x), A.Y(1116), A.Z + .12); A.oled('strip', [227 + n * 302.4, 936, 55, 476], '', '', { draw: (d, W, H) => { const t = (s2, y, z, inv) => { d.font = `700 ${z}px "Courier New",monospace`; const w = d.measureText(s2).width, q = Math.min(1, W * .84 / w); if (inv) { d.fillStyle = '#f4f6f8'; d.fillRect(W * .08, y - H * .013, W * .84, H * .026); d.fillStyle = '#030304'; } d.save(); d.translate(W / 2, y); d.scale(q, 1); d.fillText(s2, 0, 0); d.restore(); d.fillStyle = '#f4f6f8'; }; t('GAIN', H * .035, W * .2, 1); t(g, H * .08, W * .26); t('SOLO', H * .125, W * .2, 1); t(so, H * .17, W * .34); t(i, H * .222, W * .28); d.textAlign = 'right'; d.font = `700 ${W * .2}px "Courier New",monospace`; for (let j = 0; j < 13; j++) { const y = H * (.273 + j * .0452); d.fillText(String(12 - j * 6), W * .5, y); d.fillRect(W * .58, y - 1, W * .26, 2); } d.textAlign = 'center'; const y1 = H * (.273 + 12 * .0452), y0 = H * (.273 + (12 - lv) / 6 * .0452); d.fillRect(W * .66, y0, W * .2, y1 - y0 + 3); t('MUTE', H * .875, W * .2, 1); t(m, H * .94, W * .36); } }); }); }
 };
Guide(SkPage(D));
}

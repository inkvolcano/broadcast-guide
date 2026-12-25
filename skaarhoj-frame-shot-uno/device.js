/* SKAARHOJ Frame Shot Uno. Facts: the maker's user manual of 15 November 2026. p = printed page, PDF page = p + 1.
   e = parts measured on the hardware diagram and the cover photo, 10 pixels per mm (see ../skaarhoj-air-fly/auto.js) */
{
const D = { name: "Frame Shot Uno", sku: "FRAME-SHOT-UNO-V1B", case: "shot", w: 483, cx: 2464.5, s: 0.03, size: "483 x 44 mm, body 35 mm deep, 38 mm with the buttons", date: "15 November 2026", mb: "5 MB", usb: false, pg: {"d": 0, "feat": 8, "tab": 12, "dia": 12, "draw": 11, "earth": [10, 11]},
 intro: "A rack panel with 16 color displays, each above a wide four-way button. The displays can show still pictures and slow video, for example the picture of each camera preset. It is 1U high, for a 19-inch rack, and can also stand on a table. The connections are on the left end, in a free space of 50 mm so that the cables stay out of the way. It weighs 500 g.",
 views: {"left": {"n": "Left half", "az": 0, "el": 58, "d": 9, "t": [-3.6225, 1, 0]}, "right": {"n": "Right half", "az": 0, "el": 58, "d": 9, "t": [3.6225, 1, 0]}},
 unsure: ["The right end, the rear and the bottom are not pictured in color, so they are plain black. Their shape follows the drawing."],
 gaps: ["The pictures on the color displays are left out of the model. Those displays show a plain gray field."],
 dist: 18,
 endView: {"n": "Connections", "az": -90, "el": -5, "d": 6, "t": [-5.16, 0.6599999999999999, 0]},
 parts: [
  { id: "color", n: "Color displays", what: "Sixteen color displays, one above each button. They can show still pictures, frames and slow video. On the cover photo each one shows a picture with a counter in a colored title bar.", spec: [["Size", "96 x 64 pixels, color"], ["Frame rate", "160 frames per second in total, shared by all displays"]], k: "screen thumbnail picture preset video scherm kleur ip address", p: [8, 12, 17] },
  { id: "btn", n: "Four-way buttons", what: "Sixteen wide, low four-way buttons you can program, for example to recall the camera preset in the picture above.", ids: "1 to 16", k: "preset recall camera voorkeuze" }
 ],
 e: [
  ["b", "btn", 323, 341, 204, 94, "#c7a5e5"],
  ["b", "btn", 583, 341, 204, 94, "#e5b78c"],
  ["b", "btn", 844, 341, 204, 94, "#e5b78c"],
  ["b", "btn", 1104, 341, 204, 94, "#e5b78b"],
  ["b", "btn", 1422, 341, 204, 94, "#e3c4c3"],
  ["b", "btn", 1683, 341, 204, 94, "#d9a0e5"],
  ["b", "btn", 1943, 341, 204, 94, "#f4bbb7"],
  ["b", "btn", 2204, 341, 204, 94, "#d9a0e5"],
  ["b", "btn", 2522, 341, 204, 94, "#d9a0e5"],
  ["b", "btn", 2782, 341, 204, 94, "#d0e596"],
  ["b", "btn", 3043, 341, 204, 94, "#cef760"],
  ["b", "btn", 3303, 341, 204, 94, "#d0e597"],
  ["b", "btn", 3621, 341, 204, 94, "#cfe595"],
  ["b", "btn", 3882, 341, 204, 94, "#b6e4e5"],
  ["b", "btn", 4142, 341, 204, 94, "#b7e4e5"],
  ["b", "btn", 4403, 341, 204, 94, "#b7e4e5"]
 ],
 gapsAll: ['The side drawing shows the connections on the left end as outlines. It does not name them. Their kind follows from the picture of the standard connections on page 10.', 'The manual does not say which functions the buttons have in each configuration. It refers to the wiki of SKAARHOJ for that.', 'The pages Configuration (beta) and Simulator are only named in the menu bar. They are not pictured, so the copy does not open them.', 'The manual says the panel can also start on 5 V from Micro USB together with a network cable (4.2.1), while 3.5.1 describes that port only for communication.'],
 more: (A, k) => { [323, 583, 844, 1104, 1422, 1683, 1943, 2204, 2522, 2782, 3043, 3303, 3621, 3882, 4142, 4403].forEach((x, i) => A.oled('color', [x, 161, 203, 136], '', '', { draw: (d, W, H, f) => { d.fillStyle = ["#eef0f2", "#eef0f2", "#eef0f2", "#eef0f2", "#e8202a", "#e8202a", "#e8202a", "#e22be0", "#5a20e0", "#e22be0", "#e22be0", "#5a20e0", "#5a20e0", "#e22be0", "#e0651c", "#e0651c"][i]; d.fillRect(0, 0, W, H * .17); d.fillStyle = '#030304'; d.textAlign = 'left'; d.font = `700 ${H * .15}px 'Courier New',monospace`; d.fillText('Cnt: 5769', W * .05, H * .09); d.fillStyle = '#59626a'; d.fillRect(0, H * .17, W, H * .83); } })); }
 };
Guide(SkPage(D));
}

/* SKAARHOJ PTZ View. Facts: the maker's user manual of 15 November 2026. p = printed page, PDF page = p + 1.
   e = parts measured on the hardware diagram and the cover photo, 10 pixels per mm (see ../skaarhoj-air-fly/auto.js) */
{
const D = { name: "PTZ View", sku: "PTZ-VIEW-V1B", case: "large", w: 178.5, cx: 945.0, s: 0.052, size: "176 x 178 mm, 155 mm high with the joystick", date: "15 November 2026", mb: "7 MB", usb: true, pg: {"d": 1, "feat": 8, "tab": 13, "dia": 12, "draw": 11, "earth": [10, 11]},
 intro: "A control panel for remote cameras with a precise joystick, four encoders, eight wide four-way buttons and eight color displays. The color displays can show a picture of each camera preset. It weighs 1110 g.",
 example: "joystick, preset, camera, ip address",
 views: {"joy": {"n": "Joystick", "az": -28, "el": 24, "d": 9, "t": [2.6, 3.4, -2]}},
 groups: [{"id": "move", "n": "Joystick", "zoom": 6}, {"id": "btn", "n": "Buttons, encoders and displays", "zoom": 8}, {"id": "rear", "n": "Connections", "zoom": 4}],
 gaps: ["The pictures on the color displays are left out of the model. Those displays show a plain gray field.", "The drawing shows the base of the joystick 48 mm wide. On the diagram and photo it is about 40 mm. The model follows the drawing."],
 tasks: [{"n": "Stop the camera from drifting", "say": "joystick drift camera moves by itself center calibrate beweegt vanzelf", "steps": ["Let go of the joystick.", "Restart the panel without touching the joystick. It measures the center while it starts.", "Does it still drift? Ask SKAARHOJ support to adjust the dead zone."], "p": [13], "c": ["joystick"]}],
 dist: 20,
 parts: [
  { id: "joystick", n: "Joystick", g: "move", what: "Moves the camera. It has three axes: left and right, up and down, and turning the stick. It works without contact (Hall effect).", warn: "Do not touch the joystick while the panel starts. The panel then measures the position and takes it as the center.", ids: "1 to 3", k: "ptz pan tilt zoom move camera bewegen drift" },
  { id: "joytop", n: "Joystick top button", g: "move", what: "The button on top of the joystick. The manual does not say what it does.", ids: "4", k: "press thumb knop" },
  { id: "enc", n: "Encoders", what: "Four rotary controls with a ring of light. On the cover photo they set auto iris, iris, shutter speed and gain.", ids: "5 to 8", k: "knob rotary iris shutter gain exposure knop diafragma" },
  { id: "oledenc", n: "Encoder displays", what: "Show the function and value of the encoder below them.", spec: [["Size", "112 x 32 pixels"]], k: "screen value scherm" },
  { id: "preset", n: "Upper buttons", what: "Four wide four-way buttons. On the cover photo each one is a camera preset, with a picture on the display above it.", ids: "13 to 16", k: "preset recall store voorkeuze" },
  { id: "camera", n: "Lower buttons", what: "Four wide four-way buttons. On the cover photo three choose a camera and the last cycles through menu, preset and camera.", ids: "9 to 12", k: "camera select menu page kiezen" },
  { id: "color", n: "Color displays", what: "Eight color displays with the label of the button below them. The panel can take a picture from the camera or multiviewer and show it with the preset. One of the displays shows the IP address after the panel connects to the network.", spec: [["Size", "96 x 64 pixels, color"]], k: "screen thumbnail picture preset scherm kleur ip address", p: [8, 13, 18] }
 ],
 e: [
  ["o", "oledenc", 177, 294, 217, 72, null, "*Auto Iris|Manual"],
  ["o", "oledenc", 437, 294, 217, 72, null, "*Iris (F)|F2.8"],
  ["o", "oledenc", 698, 294, 217, 72, null, "*Shutter Speed|1/50"],
  ["o", "oledenc", 958, 294, 217, 72, null, "*Gain|3.5dB"],
  ["b", "preset", 184, 978, 204, 124, "#da9ce6"],
  ["b", "preset", 444, 978, 204, 124, "#da9ce7"],
  ["b", "preset", 705, 978, 204, 124, "#da9ce7"],
  ["b", "preset", 965, 978, 204, 124, "#da9be6"],
  ["b", "camera", 184, 1433, 204, 124, "#e6e6c8"],
  ["b", "camera", 444, 1433, 204, 124, "#e6e6c9"],
  ["b", "camera", 705, 1433, 204, 124, "#a4f957"],
  ["b", "camera", 965, 1433, 204, 124, "#c6d7e6"],
  ["c", "enc", 221, 441, 130, 130, "#ce9560"],
  ["c", "enc", 481, 441, 130, 130, "#cd9a69"],
  ["c", "enc", 742, 441, 130, 130, "#d09e6f"],
  ["c", "enc", 1002, 441, 130, 130, "#d09e6f"],
  ["k", "color", 186.0, 781, 199, 132, null, "Sony FR7 - Prst 1|"],
  ["k", "color", 446.7, 781, 199, 132, null, "Sony FR7 - Prst 6|"],
  ["k", "color", 707.4, 781, 199, 132, null, "Sony FR7 - Prst 9|"],
  ["k", "color", 968.0999999999999, 781, 199, 132, null, "Sony FR7 - Prst 10|"],
  ["k", "color", 186.0, 1236, 199, 132, null, "Cam 4|BirdDog P240"],
  ["k", "color", 446.7, 1236, 199, 132, null, "Cam 5|CR-N500"],
  ["k", "color", 707.4, 1236, 199, 132, null, "Cam 6|Sony ILME-FR7"]
 ],
 more: (A, k) => { SkPtz(A).hall(1489, 534); A.oled('color', [968, 1236, 199, 132], '', '', { draw: (d, W, H, f) => { f('▲ MENU  ', H * .2, H * .17, W * .9); f('◄ PRESET ►', H * .2, H * .5, W * .9); f('▼ CAMERA', H * .2, H * .84, W * .9); d.fillRect(W * .06, H * .33, W * .88, 2); d.fillRect(W * .06, H * .67, W * .88, 2); } }); }
 };
Guide(SkPage(D));
}

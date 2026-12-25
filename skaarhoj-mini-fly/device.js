/* SKAARHOJ Mini Fly. Facts: the maker's user manual of 15 November 2026. p = printed page, PDF page = p + 1.
   e = parts measured on the hardware diagram and the cover photo, 10 pixels per mm (see ../skaarhoj-air-fly/auto.js) */
{
const D = { name: "Mini Fly", sku: "MINI-FLY-V1B", case: "mini", w: 166, cx: 880.0, s: 0.055, size: "166 x 70 mm, 47 mm high with the slider", date: "15 November 2026", mb: "4 MB", usb: false, pg: {"d": 0, "feat": 8, "tab": 12, "dia": 12, "draw": 11, "earth": [10, 11]},
 intro: "A small switcher panel with 14 four-way buttons, six displays and a short slider. You can use it to cut and mix on a video switcher, and to control other devices. It weighs 288 g.",
 gaps: ["The hardware diagram draws the slider at the bottom of its slot. The photo shows it near the top, and the model follows the photo."],
 parts: [
  { id: "row1", n: "Upper buttons", what: "Six four-way buttons with displays. On the cover photo four switch overlays on and off, and two set the type and time of the transition.", ids: "7 to 12", k: "overlay dsk key transition type rate time effect" },
  { id: "row2", n: "Input buttons 1 to 6", label: "1 to 6", what: "Six four-way buttons. On the cover photo number 1 is green and number 3 is red. The manual does not explain the colors.", ids: "1 to 6", k: "input source preview program camera bron kiezen" },
  { id: "shift", n: "SHIFT", label: "SHIFT", what: "A four-way button. The manual does not say what it does.", ids: "20", k: "second function layer" },
  { id: "auto", n: "AUTO / CUT", label: "AUTO, CUT", what: "One four-way button with two texts: AUTO above CUT. It is for transitions on a video switcher.", ids: "19", k: "transition take mix cut auto overgang" },
  { id: "fader", n: "Slider", what: "A short slider you can program, for example for a transition or a level. The manual does not say what it does in each configuration.", spec: [["Travel", "20 mm"]], ids: "23", k: "fader t-bar transition volume level schuif" },
  { id: "level", n: "Level lights", what: "Seven small lights next to the slider. The manual does not explain them.", ids: "22", k: "led meter steps" },
  { id: "light", n: "Status light above the slider", what: "One light, green on the cover photo. The manual does not explain it.", ids: "24", k: "led lamp groen" },
  { id: "oled", n: "Button displays", what: "Six small OLED displays with the label of the button below them. One of the displays shows the IP address after the panel connects to the network.", spec: [["Size", "64 x 32 pixels"]], k: "screen oled label scherm ip address", p: [8, 12, 17] },
  { id: "bar", n: "Light bars", what: "Each light bar has three lights behind one strip. The configuration decides what they show. The manual does not explain them.", ids: "13 to 18, 21", k: "led tally strip lampje" }
 ],
 e: [
  ["o", "oled", 198, 137, 130, 72, null, "Overlay 1|Television c"],
  ["o", "oled", 372, 137, 130, 72, null, "Overlay 2|Counter"],
  ["o", "oled", 546, 137, 130, 72, null, "Overlay 3|---"],
  ["o", "oled", 719, 137, 130, 72, null, "Overlay 4|Logo Bug"],
  ["o", "oled", 893, 137, 130, 72, null, "*Trans Type|Fly Rotate"],
  ["o", "oled", 1067, 137, 130, 72, null, "*Trans ms|820ms"],
  ["b", "row1", 191, 261, 144, 94, "#6fa0fd"],
  ["b", "row1", 365, 261, 144, 94, "#f1b984"],
  ["b", "row1", 539, 261, 144, 94, "#f1b984"],
  ["b", "row1", 712, 261, 144, 94, "#f0b782"],
  ["b", "row1", 886, 261, 144, 94, "#bdf0bd"],
  ["b", "row1", 1060, 261, 144, 94, "#bceebb"],
  ["b", "shift", 1425, 261, 144, 94, "#c8dbed", "SHIFT"],
  ["b", "row2", 191, 498, 144, 124, "#9ffc4b", "1"],
  ["b", "row2", 365, 498, 144, 124, "#ececec", "2"],
  ["b", "row2", 539, 498, 144, 124, "#f87563", "3"],
  ["b", "row2", 712, 498, 144, 124, "#ececec", "4"],
  ["b", "row2", 886, 498, 144, 124, "#ececec", "5"],
  ["b", "row2", 1060, 498, 144, 124, "#eeeeee", "6"],
  ["b", "auto", 1425, 498, 144, 124, "#a4bdeb", "AUTO\nCUT"],
  ["l", "bar", 203, 390, 121, 25, "#dcdcdc"],
  ["l", "bar", 377, 390, 121, 25, "#dedede"],
  ["l", "bar", 551, 390, 121, 25, "#dedede"],
  ["l", "bar", 724, 390, 121, 25, "#dfdfdf"],
  ["l", "bar", 898, 390, 121, 25, "#dedede"],
  ["l", "bar", 1072, 390, 121, 25, "#dfdfdf"],
  ["l", "bar", 1437, 390, 121, 25, "#b5b5b5"],
  ["n", "light", 1244, 137, 75, 25, "#a2f755"],
  ["v", "level", 1232, 346, 27, 17, "#9b9b9b"],
  ["v", "level", 1232, 379, 27, 17, "#a0a0a0"],
  ["v", "level", 1232, 412, 27, 17, "#aeaeae"],
  ["v", "level", 1232, 445, 27, 17, "#b8b8b8"],
  ["v", "level", 1232, 479, 27, 17, "#b8b8b8"],
  ["v", "level", 1232, 512, 27, 17, "#bababa"],
  ["v", "level", 1232, 545, 27, 17, "#bbbbbb"],
  ["g", "fader", 1314, 315, 22, 272, null, null, 360],
  ["t", "", 1491, 175, 0, 3.4, null, "MINI-FLY", {}]
 ]
 };
Guide(SkPage(D));
}

/* SKAARHOJ Frame Shot Pro. Facts: the maker's user manual of 15 November 2026. p = printed page, PDF page = p + 1.
   e = parts measured on the hardware diagram and the cover photo, 10 pixels per mm (see ../skaarhoj-air-fly/auto.js) */
{
const D = { name: "Frame Shot Pro", sku: "FR-SHOT-PRO-V1B", case: "large", w: 178, cx: 945.0, s: 0.052, size: "176 x 178 mm, 72 mm high", date: "15 November 2026", mb: "6 MB", usb: true, pg: {"d": 0, "feat": 8, "tab": 13, "dia": 12, "draw": 11, "earth": [10, 11]},
 intro: "A control panel with twelve color displays that can show pictures of camera presets, each above a wide four-way button. A row of seven more buttons with displays is above them. It weighs 1000 g.",
 gaps: ["The pictures on the color displays are left out of the model. Those displays show a plain gray field."],
 parts: [
  { id: "color", n: "Color displays", what: "Twelve color displays above the wide buttons. On the cover photo ten show a picture and the name of a camera preset. The other two show the preset page.", spec: [["Size", "96 x 64 pixels, color"]], k: "screen thumbnail picture preset scherm kleur" },
  { id: "row2", n: "Middle buttons", what: "Six wide four-way buttons. On the cover photo five are presets 6 to 10 of a camera and the last chooses the page of presets.", ids: "7 to 12", k: "preset recall camera page" },
  { id: "row3", n: "Lower buttons", what: "Six wide four-way buttons. On the cover photo five are presets 1 to 5 of a camera and the last chooses the page of presets.", ids: "1 to 6", k: "preset recall camera page" },
  { id: "first", n: "Upper left button", what: "A four-way button apart from the row. On the cover photo its display shows QuickClass and the name of an ATEM switcher.", ids: "13", k: "device switcher atem" },
  { id: "row1", n: "Upper buttons", what: "Six four-way buttons. On the cover photo they are for sound: input, volume, balance, audio follow video, and two master levels.", ids: "14 to 19", k: "audio volume balance master afv geluid" },
  { id: "oled", n: "Button displays", what: "Seven small OLED displays with the label of the button below them. One of the displays shows the IP address after the panel connects to the network.", spec: [["Size", "64 x 48 pixels"]], k: "screen oled label scherm ip address", p: [8, 13, 17] }
 ],
 e: [
  ["o", "oled", 199, 294, 150, 116, null, "*QuickClass I|ATEM 2 M/E\nConstellati"],
  ["o", "oled", 479, 294, 150, 116, null, "*Input 1|Canon"],
  ["o", "oled", 691, 294, 150, 116, null, "*Volume|0.00dB"],
  ["o", "oled", 904, 294, 150, 116, null, "*Balance|0"],
  ["o", "oled", 1116, 294, 150, 116, null, "*Mix AFV|Off"],
  ["o", "oled", 1329, 294, 150, 116, null, "*Master|-15.00dB"],
  ["o", "oled", 1541, 294, 150, 116, null, "*Master|0.08dB"],
  ["b", "first", 202, 463, 144, 124, "#e4e5e5"],
  ["b", "row1", 482, 463, 144, 124, "#b2e4e5"],
  ["b", "row1", 694, 463, 144, 124, "#b5e6e7"],
  ["b", "row1", 907, 463, 144, 124, "#b9e8e9"],
  ["b", "row1", 1119, 463, 144, 124, "#b9e8e9"],
  ["b", "row1", 1332, 463, 144, 124, "#b9e8e9"],
  ["b", "row1", 1544, 463, 144, 124, "#b5e6e7"],
  ["b", "row2", 192, 985, 204, 124, "#a4f958"],
  ["b", "row2", 452, 985, 204, 124, "#da9ce6"],
  ["b", "row2", 713, 985, 204, 124, "#da9ce6"],
  ["b", "row2", 973, 985, 204, 124, "#da9ce6"],
  ["b", "row2", 1234, 985, 204, 124, "#da9ce7"],
  ["b", "row2", 1494, 985, 204, 124, "#e7e7e7"],
  ["b", "row3", 192, 1425, 204, 124, "#da9ce6"],
  ["b", "row3", 452, 1425, 204, 124, "#da9ce7"],
  ["b", "row3", 713, 1425, 204, 124, "#da9ce7"],
  ["b", "row3", 973, 1425, 204, 124, "#da9ce6"],
  ["b", "row3", 1234, 1425, 204, 124, "#da9ce6"],
  ["b", "row3", 1494, 1425, 204, 124, "#f9f9f9"],
  ["k", "color", 188, 785, 200, 130, null, "CR-N500 - Prst 6|"],
  ["k", "color", 448, 785, 200, 130, null, "CR-N500 - Prst 7|"],
  ["k", "color", 708, 785, 200, 130, null, "CR-N500 - Prst 8|"],
  ["k", "color", 968, 785, 200, 130, null, "CR-N500 - Prst 9|"],
  ["k", "color", 1228, 785, 200, 130, null, "CR-N500 - Prst 10|"],
  ["k", "color", 1488, 785, 200, 130, null, "*Preset Page|Prs 1-10"],
  ["k", "color", 188, 1225, 200, 130, null, "CR-N500 - Prst 1|"],
  ["k", "color", 448, 1225, 200, 130, null, "CR-N500 - Prst 2|"],
  ["k", "color", 708, 1225, 200, 130, null, "CR-N500 - Prst 3|"],
  ["k", "color", 968, 1225, 200, 130, null, "CR-N500 - Prst 4|"],
  ["k", "color", 1228, 1225, 200, 130, null, "CR-N500 - Prst 5|"],
  ["k", "color", 1488, 1225, 200, 130, null, "Preset Page|1"]
 ]
 };
Guide(SkPage(D));
}

/* SKAARHOJ Inline 10. Facts: the maker's user manual of 15 November 2026. p = printed page, PDF page = p + 1.
   e = parts measured on the hardware diagram and the cover photo, 10 pixels per mm (see ../skaarhoj-air-fly/auto.js) */
{
const D = { name: "Inline 10", sku: "INLINE-10-V1B", case: "small", w: 130, cx: 699.5, s: 0.06, size: "130 x 94 mm, 55 mm high with the encoders", date: "15 November 2026", mb: "4 MB", usb: false, pg: {"d": -1, "feat": 8, "tab": 11, "dia": 12, "draw": 11, "earth": [10, 11]},
 intro: "A small control panel with four encoders and six four-way buttons, all with displays. It can choose cameras and change settings of cameras, switchers and other devices. It weighs 332 g.",
 parts: [
  { id: "enc", n: "Encoders", what: "Four rotary controls with a ring of light. On the cover photo they set the speed mode, preset speed, preset time and store mode of a camera.", ids: "7 to 10", k: "knob rotary preset speed iris gain knop draaien" },
  { id: "oledenc", n: "Encoder displays", what: "Show the function and value of the encoder below them.", spec: [["Size", "112 x 32 pixels"]], k: "screen value scherm" },
  { id: "btn", n: "Four-way buttons", what: "Six buttons you can program. On the cover photo five choose a camera and the last cycles through menu, camera and preset.", ids: "1 to 6", k: "camera select preset menu page kiezen" },
  { id: "oled", n: "Button displays", what: "Six small OLED displays with the label of the button below them. One of the displays shows the IP address after the panel connects to the network.", spec: [["Size", "64 x 32 pixels"]], k: "screen oled label scherm ip address", p: [8, 11, 16] }
 ],
 e: [
  ["o", "oledenc", 200, 172, 217, 72, null, "*Speed Mode|Speed"],
  ["o", "oledenc", 461, 172, 217, 72, null, "*Preset Speed|100"],
  ["o", "oledenc", 721, 172, 217, 72, null, "*Preset Time|2.0Sec"],
  ["o", "oledenc", 982, 172, 217, 72, null, "*Store Mode|All"],
  ["o", "oled", 201, 547, 130, 72, null, "Cam 1|JVC KY-PZ40"],
  ["o", "oled", 375, 547, 130, 72, null, "Cam 2|AW-UE70"],
  ["o", "oled", 548, 547, 130, 72, null, "Cam 3|AVER PTC500"],
  ["o", "oled", 722, 547, 130, 72, null, "Cam 4|BirdDog P24"],
  ["o", "oled", 896, 547, 130, 72, null, "Cam 5|CR-N500"],
  ["o", "oled", 1069, 547, 130, 72, null, "~"],
  ["b", "btn", 194, 672, 144, 124, "#e8e8c7"],
  ["b", "btn", 368, 672, 144, 124, "#e5a096"],
  ["b", "btn", 541, 672, 144, 124, "#e7e7c7"],
  ["b", "btn", 715, 672, 144, 124, "#e8e8c7"],
  ["b", "btn", 889, 672, 144, 124, "#9efb49"],
  ["b", "btn", 1062, 672, 144, 124, "#c8daeb"],
  ["c", "enc", 244, 319, 130, 130, "#cdcdcd"],
  ["c", "enc", 505, 319, 130, 130, "#d0d0d0"],
  ["c", "enc", 765, 319, 130, 130, "#d0d0d0"],
  ["c", "enc", 1026, 319, 130, 130, "#c6c6c6"]
 ]
 };
Guide(SkPage(D));
}

/* SKAARHOJ PTZ Wiz. Facts: the maker's user manual of 16 November 2026. p = printed page, PDF page = p + 1.
   e = parts measured on the hardware diagram and the cover photo, 10 pixels per mm (see ../skaarhoj-air-fly/auto.js) */
{
const D = { name: "PTZ Wiz", sku: "PTZ-WIZ-V2B", case: "pad", w: 135, cx: 725, s: 0.06, size: "135 x 85 mm, 39 mm high with the encoders", date: "16 November 2026", mb: "4 MB", usb: false, pg: {"d": 0, "feat": 8, "tab": 11, "dia": 12, "draw": 11, "earth": [10]},
 intro: "A very small controller for remote cameras. It has a soft joystick pad, a zoom rocker, two encoders and six four-way buttons with displays. It gets its power from the network cable. It weighs 250 g.",
 example: "zoom, camera, ip address",
 unsure: ["The manual shows the order of the connections on the back edge of this panel, but not their exact place or size. They are on a separate plate behind the panel: press “Rear connections” or pick one from the list.", "The drawing shows the foot under the panel from the side only. Its width in the model follows the rubber feet in the front drawing."],
 dist: 13,
 gapsAll: ["The manual does not say which functions the buttons have in each configuration. It refers to the wiki of SKAARHOJ for that.", "The manual mentions an earth screw above the Micro USB port, but the picture of the connections does not show one.", "The pages Configuration (beta) and Simulator are only named in the menu bar. They are not pictured, so the copy does not open them."],
 col: "#042f52",
 parts: [
  { id: "pad", n: "Joystick pad", what: "A soft pad to pan and tilt the camera. Press it on the side the camera must move to. It feels how hard you press.", ids: "8, 9", k: "ptz pan tilt joystick move camera bewegen" },
  { id: "zoom", n: "Zoom rocker", what: "A soft key for zoom. It feels how hard you press. The manual does not say which end zooms in.", ids: "7", k: "zoom in out tele wide lens" },
  { id: "enc", n: "Encoders", what: "Two rotary controls with a ring of light. On the cover photo they set the white balance mode and one-push white balance.", ids: "10, 11", k: "knob rotary white balance witbalans draaien" },
  { id: "oledenc", n: "Encoder displays", what: "Show the function and value of the encoder below them.", spec: [["Size", "112 x 32 pixels"]], k: "screen value scherm" },
  { id: "btn", n: "Camera buttons", what: "Four four-way buttons. On the cover photo each one chooses a camera.", ids: "1 to 4", k: "camera select kiezen tally" },
  { id: "cut", n: "Transition button", what: "A four-way button. On the cover photo its display shows Transition, CUT, for a video switcher.", ids: "5", k: "cut take switcher overgang" },
  { id: "page", n: "Menu and camera button", what: "A four-way button. On the cover photo it cycles through menu, camera and preset.", ids: "6", k: "menu preset cycle page" },
  { id: "oled", n: "Button displays", what: "Six small OLED displays with the label of the button below them. One of the displays shows the IP address after the panel connects to the network.", spec: [["Size", "64 x 32 pixels"]], k: "screen oled label scherm ip address", p: [8, 11, 17] },
  { id: "erase", n: "Erase button", label: "No label pictured", g: "rear", x: "conn", what: "For service only. Do not press it unless SKAARHOJ support asks you to.", p: 10, k: "reset firmware wissen" }
 ],
 e: [
  ["o", "oledenc", 399, 150, 217, 72, null, "*WB Mode|Manual"],
  ["o", "oledenc", 659, 150, 217, 72, null, "WB One-Push|One Push"],
  ["o", "oled", 226, 525, 130, 72, null, "Cam 1|JVC KY-PZ40"],
  ["o", "oled", 400, 525, 130, 72, null, "Cam 2|AW-UE70"],
  ["o", "oled", 573, 525, 130, 72, null, "Cam 3|AVER PTC500"],
  ["o", "oled", 747, 525, 130, 72, null, "Cam 4|Marshall CV7"],
  ["o", "oled", 921, 525, 130, 72, null, "Transition|CUT"],
  ["o", "oled", 1094, 525, 130, 72, null, "~"],
  ["b", "btn", 219, 650, 144, 124, "#e8e8c7"],
  ["b", "btn", 393, 650, 144, 124, "#e5a096"],
  ["b", "btn", 566, 650, 144, 124, "#9ffb4c"],
  ["b", "btn", 740, 650, 144, 124, "#e8e8c7"],
  ["b", "cut", 914, 650, 144, 124, "#b1e8e9"],
  ["b", "page", 1087, 650, 144, 124, "#c8daeb"],
  ["c", "enc", 443, 297, 130, 130, "#ceacab"],
  ["c", "enc", 703, 297, 130, 130, "#c3a2a0"]
 ],
 more: (A, k) => { SkPad(A, 'pad', 1077, 289); SkRocker(A, 'zoom', [226, 146, 128, 284]); }, sepRear: (A, k) => SkPadRear(A, k, 10),
 rearMap: c => /^(dc|earth)$/.test(c.id) ? null : c
 };
Guide(SkPage(D));
}

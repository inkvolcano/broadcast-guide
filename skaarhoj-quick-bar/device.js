/* SKAARHOJ Quick Bar. Facts: the maker's user manual of 15 November 2026. p = printed page, PDF page = p + 1.
   e = parts measured on the hardware diagram and the cover photo, 10 pixels per mm (see ../skaarhoj-air-fly/auto.js) */
{
const D = { name: "Quick Bar", sku: "QUICK-BAR-V1B", case: "bar", w: 116, cx: 629, s: 0.06, size: "116 x 48 mm, 40 mm high", date: "15 November 2026", mb: "3 MB", usb: false, pg: {"d": 0, "feat": 8, "tab": 12, "dia": 12, "draw": 11, "earth": [10, 11]},
 intro: "A very small control panel with six four-way buttons, each with a display and a light bar. You can use it for quick actions on switchers, cameras, audio mixers and other devices. It weighs 160 g.",
 parts: [
  { id: "btn", n: "Four-way buttons", what: "Six buttons you can program. On the cover photo they are for sound: input, volume, balance, audio follow video, and two master levels.", ids: "1 to 6", k: "audio volume balance mix afv master knop" },
  { id: "oled", n: "Button displays", what: "Six small OLED displays with the label of the button below them. One of the displays shows the IP address after the panel connects to the network.", spec: [["Size", "64 x 32 pixels"]], k: "screen oled label scherm ip address", p: [8, 12, 17] },
  { id: "bar", n: "Light bars", what: "Each light bar has three lights behind one strip. The configuration decides what they show. The manual does not explain them.", ids: "7 to 12", k: "led tally strip lampje" }
 ],
 e: [
  ["o", "oled", 131, 132, 130, 72, null, "*Input 1|BirdDog"],
  ["o", "oled", 304, 132, 130, 72, null, "*Volume|0.00dB"],
  ["o", "oled", 478, 132, 130, 72, null, "*Balance|0"],
  ["o", "oled", 652, 132, 130, 72, null, "*Mix AFV|Off"],
  ["o", "oled", 825, 132, 130, 72, null, "*Master|-15.00dB"],
  ["o", "oled", 999, 132, 130, 72, null, "*Master|0.08dB"],
  ["b", "btn", 124, 256, 144, 94, "#a7c1f1"],
  ["b", "btn", 297, 256, 144, 94, "#e29cf0"],
  ["b", "btn", 471, 256, 144, 94, "#caa1ee"],
  ["b", "btn", 645, 256, 144, 94, "#b9f0f1"],
  ["b", "btn", 818, 256, 144, 94, "#a7c1f1"],
  ["b", "btn", 992, 256, 144, 94, "#a5bfef"],
  ["l", "bar", 136, 385, 121, 25, "#9bf748"],
  ["l", "bar", 309, 385, 121, 25, "#addc81"],
  ["l", "bar", 483, 385, 121, 25, "#addc81"],
  ["l", "bar", 657, 385, 121, 25, "#afdf85"],
  ["l", "bar", 830, 385, 121, 25, "#acdb82"],
  ["l", "bar", 1004, 385, 121, 25, "#acde80"]
 ],
 rear: (A, k) => SkEnd(A, k, {"x": -58.0, "tilt": 0.087, "at": {"earth": [-16.88, 18.04], "usbmicro": [-16.45, 11.98], "lan": [-2.02, 16.88], "dc": [11.69, 16.59], "status": [8.08, 8.95], "config": [13.13, 8.51]}, "screws": [[-19.05, 27.13], [19.34, 20.63], [17.6, 10.53], [-15.58, 5.48]], "hole": [12.84, 5.92]}),
 rearMap: c => ({ ...c, x: undefined, est: undefined, p: [...new Set([].concat(c.p, 11))] }),
 gapsAll: ['The side drawing shows the connections on the left end as outlines. It does not name them. Their kind follows from the picture of the standard connections on page 10.', 'The manual does not say which functions the buttons have in each configuration. It refers to the wiki of SKAARHOJ for that.', 'The pages Configuration (beta) and Simulator are only named in the menu bar. They are not pictured, so the copy does not open them.', 'The manual says the panel can also start on 5 V from Micro USB together with a network cable (4.2.1), while 3.5.1 describes that port only for communication.']
 };
Guide(SkPage(D));
}

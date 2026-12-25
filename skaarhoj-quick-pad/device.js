/* SKAARHOJ Quick Pad. Facts: the maker's user manual of 16 November 2026. p = printed page, PDF page = p + 1.
   e = parts measured on the hardware diagram and the cover photo, 10 pixels per mm (see ../skaarhoj-air-fly/auto.js) */
{
const D = { name: "Quick Pad", sku: "QUICK-PAD-V2-BK", case: "pad", w: 135, cx: 725, s: 0.06, size: "135 x 85 mm, 39 mm high with the encoders", date: "16 November 2026", mb: "3 MB", usb: false, pg: {"d": 0, "feat": 8, "tab": 11, "dia": 12, "draw": 11, "earth": []},
 intro: "A very small black control panel with ten four-way buttons and two push encoders, each with its own display. It gets its power from the network cable. Reactor on a Blue Pill decides what the buttons do. It weighs 212 g.",
 example: "button, encoder, ip address, reset",
 groups: [{"id": "btn", "n": "Buttons, encoders and displays", "zoom": 8}, {"id": "rear", "n": "Connections", "zoom": 4}],
 unsure: ["The manual shows the order of the connections on the back edge of this panel, but not their exact place or size. They are on a separate plate behind the panel: press “Rear connections” or pick one from the list.", "The drawing shows the foot under the panel from the side only. Its width in the model follows the rubber feet in the front drawing."],
 tasks: [{"n": "Connect the panel to Reactor", "say": "blue pill reactor waiting for raw panel add koppelen", "steps": ["Plug a network cable with PoE into the panel.", "Read the IP address on the display above the lower left button.", "Add the Quick Pad as a panel with that address in Reactor on your Blue Pill.", "The displays change from “Waiting for Raw Panel” to the functions from Reactor."], "p": [15, 29], "c": ["oled", "lan"]}, {"n": "Wake the panel", "say": "sleep screen saver dark display off slaap donker", "steps": ["Press a button. The panel goes to sleep after a long time without a press.", "The control software can change this time and the screen saver."], "p": [27], "c": ["btn"]}],
 dist: 13,
 gapsAll: ["The manual does not say what the buttons and encoders do: Reactor decides that.", "The page About is not pictured, so the copy does not open it.", "The manual gives no pictures of the help texts behind “Show help”.", "A Quick Pad with the older UniSketch firmware has other web pages. SKAARHOJ support can move it to the firmware of this manual (page 23)."],
 col: "#0c0d0f",
 link: {"ip": "192.168.9.53", "mask": "255.255.248.0", "gw": "192.168.10.1", "dhcp": 0, "kind": "pad", "ph": "e.g. My Control Panel 1", "pg": {"signin": 19, "adv": 22, "fw": 23, "reset": 24, "serial": 25, "disco": 16, "usb": 17, "setip": 18, "clean": 31, "net": 21, "raw": 29}, "reset": "Hold the config button while you give the unit power, and keep holding it. The status light turns blue, then white, and after 10 seconds red. This clears everything, also the network settings.", "name": "Quick Pad"},
 parts: [
  { id: "enc", n: "Encoders A and B", what: "Two rotary controls that you can also press, with a ring of light. On the cover photo they set the color temperature and blue gain.", ids: "7, 8", k: "knob rotary push white balance draaien" },
  { id: "oledenc", n: "Encoder displays", what: "Show the function and value of the encoder below them.", spec: [["Size", "64 x 32 pixels"]], k: "screen value scherm" },
  { id: "up", n: "Buttons X7 to X10", what: "Four four-way buttons in the top row. On the cover photo they are for focus, tally, the connection and the transition of a switcher.", ids: "9 to 12", k: "focus tally cut transition knoppen" },
  { id: "btn", n: "Buttons X1 to X6", what: "Six four-way buttons in the bottom row. On the cover photo they choose cameras and presets. Without control software X1, on the left, blinks.", ids: "1 to 6", k: "camera preset select knoppen kiezen" },
  { id: "oled", n: "Button displays", what: "Ten small OLED displays with the label of the button below them. Without control software the display above X1 shows the IP address and port 9923. The others show “Waiting for Raw Panel”.", spec: [["Size", "64 x 32 pixels"]], k: "screen label scherm ip address waiting for raw panel", p: [11, 27] },
  { id: "erase", n: "Erase button", label: "No label pictured", g: "rear", x: "conn", what: "Erases the firmware when you press it while the panel is on. After that you must upload new firmware over Micro USB. Only for a panel that no longer works and cannot be updated in another way.", p: 10, k: "reset firmware bricked wissen" }
 ],
 e: [
  ["o", "oledenc", 226, 174, 130, 72, null, "*WB Kelvin|4880K"],
  ["o", "oledenc", 400, 174, 130, 72, null, "*Blue Gain|0"],
  ["o", "oled", 573, 175, 130, 72, null, "Focus|Auto"],
  ["o", "oled", 747, 175, 130, 72, null, "*Tally|Off"],
  ["o", "oled", 921, 175, 130, 72, null, "*Connection|Connected"],
  ["o", "oled", 1094, 175, 130, 72, null, "Transition|CUT"],
  ["o", "oled", 226, 525, 130, 72, null, "Cam 1|JVC KY-PZ40"],
  ["o", "oled", 400, 525, 130, 72, null, "Cam 2|BirdDg P4K"],
  ["o", "oled", 573, 525, 130, 72, null, "Cam 3|AW-UE70"],
  ["o", "oled", 747, 525, 130, 72, null, "Preset 18|Vocal 1"],
  ["o", "oled", 921, 525, 130, 72, null, "Preset 19|Vocal Close"],
  ["o", "oled", 1094, 525, 130, 72, null, "Preset|Drums"],
  ["b", "up", 566, 300, 144, 124, "#a1bae9"],
  ["b", "up", 740, 300, 144, 124, "#a0bae8"],
  ["b", "up", 914, 300, 144, 124, "#9efb49"],
  ["b", "up", 1087, 300, 144, 124, "#a4bdeb"],
  ["b", "btn", 219, 650, 144, 124, "#ebb683"],
  ["b", "btn", 393, 650, 144, 124, "#fb9433"],
  ["b", "btn", 566, 650, 144, 124, "#ebb683"],
  ["b", "btn", 740, 650, 144, 124, "#cbfc4a"],
  ["b", "btn", 914, 650, 144, 124, "#cfe88c"],
  ["b", "btn", 1087, 650, 144, 124, "#d0e98c"],
  ["c", "enc", 231, 303, 120, 119, "#a34ff0"],
  ["c", "enc", 405, 303, 120, 119, "#8f62bd"]
 ],
 sepRear: (A, k) => SkPadRear(A, k, 10),
 rearMap: c => /^(usba|dc|earth)$/.test(c.id) ? null : c.id == 'lan' ? { ...c, what: 'Connects the unit to the network, for control over IP. A PoE switch powers it through the same cable.', spec: [['Connector', 'RJ45, 100 Mbit Ethernet'], ['Power', 'PoE, IEEE 802.3af']], p: [10], warn: 'Use only shielded Cat6 (STP) cables.' } : c.id == 'usbmicro' ? { ...c, what: 'Connects to a computer with the program SKAARHOJ Discovery, to update the firmware or set the IP address.', warn: 'Unplug this cable for normal use. The unit can stop when the computer goes to sleep.', p: [10] } : c.id == 'config' ? { ...c, what: 'Hold it while you give the panel power. The status light turns blue, white after 2 seconds and red after 10 seconds. Then all settings are cleared, also the network settings.', k: 'reset factory fabrieksinstellingen', p: [10], go: 'adv' } : c.id == 'status' ? { ...c, what: 'For monitoring and debugging. It also shows the steps of a factory reset with the config button.', k: 'led colour kleur', p: [10] } : c
 };
Guide(SkPage(D));
}

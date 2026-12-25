/* SKAARHOJ XC7. Facts: the maker's user manual of 17 November 2026. p = printed page, PDF page = p + 1.
   e = parts measured on the hardware diagram and the cover photo, 10 pixels per mm (see ../skaarhoj-air-fly/auto.js) */
{
const D = { name: "XC7", sku: "XC7-V4", case: "large", w: 88, cx: 505, s: 0.045, size: "88 x 178 mm, 134 mm high with the joystick", date: "17 November 2026", mb: "4 MB", usb: false, pg: {"d": 0, "feat": 8, "tab": 11, "dia": 12, "draw": 10, "earth": [10]},
 intro: "A joystick for remote cameras in a small case, to use next to another SKAARHOJ panel. The joystick has three axes and a button on top. Reactor on a Blue Pill decides what it does. It weighs 572 g.",
 example: "joystick, drift, deadzone, ip address",
 groups: [{"id": "btn", "n": "Joystick", "zoom": 6}, {"id": "rear", "n": "Connections", "zoom": 4}],
 tasks: [{"n": "Stop the camera from drifting", "say": "joystick drift camera moves by itself deadzone center beweegt vanzelf", "steps": ["Open the page Joystick of the XC7.", "Make the Deadzone larger, up to 25%.", "Do the values still jitter? Make the Threshold higher.", "Press Save."], "p": [27], "go": "joystick", "c": ["joystick"]}, {"n": "Connect the joystick to Reactor", "say": "blue pill reactor raw panel add koppelen", "steps": ["Connect the XC7 and the Blue Pill to the same network.", "Add the XC7 as a Raw Panel device in Reactor, with its IP address.", "Choose a configuration for it."], "p": [26], "c": ["lan"]}],
 modelNote: "Built from the manual: the drawing with sizes on page 10 (88 x 178 mm, 134 mm high with the joystick), the photo on the cover and the hardware diagram on page 12. The place of the joystick was measured on that photo and diagram.",
 dist: 16,
 gapsAll: ["The manual shows the connections as they are on “most SKAARHOJ products”. It does not picture the rear or the bottom of the XC7.", "The page Raw Panel is described but not pictured, and the page About is not pictured.", "The manual does not say what the axes and the button do: Reactor decides that."],
 link: {"ip": "192.168.8.211", "mask": "255.255.248.0", "gw": "192.168.10.1", "dhcp": 1, "kind": "xc7", "ph": "e.g. My Control Panel 1", "pg": {"signin": 18, "adv": 20, "fw": 21, "reset": 22, "serial": 23, "disco": 15, "usb": 16, "setip": 17, "clean": 29, "net": 19, "raw": 26, "joystick": 27}, "np": ["raw"], "name": "XC7"},
 parts: [
  { id: "joystick", n: "Joystick", what: "Moves the camera. It has three axes: left and right, up and down, and turning the stick for zoom.", use: "You can set the dead zone, the end margin and the gain on the web page Joystick.", ids: "1 to 3", go: "joystick", k: "ptz pan tilt zoom move camera bewegen drift" },
  { id: "joytop", n: "Joystick top button", what: "The button on top of the joystick. The manual calls it a reset or homing button.", ids: "4", k: "press home reset thumb knop" }
 ],
 e: [

 ],
 more: (A, k) => SkPtz(A).stick(505, 526),
 rearMap: c => /^(usba)$/.test(c.id) ? null : c.id == 'lan' ? { ...c, what: 'Connects the unit to the network, for control over IP. A PoE switch powers it through the same cable.', spec: [['Connector', 'RJ45, 100 Mbit Ethernet'], ['Power', 'PoE, IEEE 802.3af']], p: [10], warn: 'Use only shielded Cat6 (STP) cables.' } : c.id == 'usbmicro' ? { ...c, what: 'Connects to a computer with the program SKAARHOJ Discovery, to update the firmware or set the IP address.', warn: 'Unplug this cable for normal use. The unit can stop when the computer goes to sleep.', p: [10] } : c.id == 'config' ? { ...c, what: 'The manual only says that this button switches on a Wi-Fi access point, and refers to a section that is not in the manual.', k: 'reset factory fabrieksinstellingen', p: [10], go: 'adv' } : c.id == 'status' ? { ...c, what: 'For monitoring and debugging.', k: 'led colour kleur', p: [10] } : c
 };
Guide(SkPage(D));
}

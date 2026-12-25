/* SKAARHOJ Micro Fly. Facts: the maker's user manual of 17 November 2026. p = printed page, PDF page = p + 1. Case, connection plate and page: ../skaarhoj-air-fly/box.js */
{
const D = { sku: 'MICRO-FLY-V2', date: '17 November 2026', mb: '2 MB',
 link: {"ip": "192.168.9.127", "mask": "255.255.248.0", "gw": "192.168.10.1", "dhcp": 0, "kind": "micro", "ph": "e.g. My Control Panel 1", "pg": {"signin": 18, "adv": 21, "fw": 22, "reset": 23, "serial": 24, "disco": 15, "usb": 16, "setip": 17, "clean": 29, "net": 20, "raw": 27}, "reset": "Hold the config button while you give the unit power, and keep holding it. The status light turns blue, then white, and after 10 seconds red. This clears everything, also the network settings.", "name": "Micro Fly"},
 name: 'Micro Fly', box: 'small', upright: 1, plateOut: 1, front: '#003f66', dist: 16, pc: [10], pe: [10], status: 'For monitoring and debugging. It also shows the steps of a factory reset with the config button.', config: "Hold it while you give the unit power. The status light turns blue, white after 2 seconds and red after 10 seconds. Then all settings are cleared, also the network settings.", erase: "Erases the firmware when you press it while the unit is on. After that you must upload new firmware over Micro USB. Only for a unit that no longer works and cannot be updated in another way.",
 labels: { lan: 'Ethernet', dc: '12V(+)' }, prints: [['Ethernet', 0, 9.75, 1.9], ['12V(+)', 13.5, 9.75, 1.9]],
 example: 'button, led bar, ip address, sleep', short: 'panel',
 intro: 'A tiny control panel with two four-way buttons, a small display and a bar of light. Reactor on a Blue Pill decides what they do. It weighs 104 g.',
 view: { v: { main: { n: 'Panel', az: 28, el: 18, d: 16 }, front: { n: 'Front', az: 0, el: 3, d: 14.5 }, rear: { n: 'Rear', az: 180, el: 3, d: 14.5 }, side: { n: 'Side', az: 90, el: 4, d: 16 } }, c: [0, 2.7, 0] },
 groupName: 'Buttons and display',
 parts: [
  { id: 'oled', n: 'Display', p: [25], what: 'Shows the label of button A. Without control software it shows the IP address and port 9923 of the panel.', spec: [['Size', '64 x 32 pixels'], ['Component ID', '1']], k: 'oled screen ip address scherm' },
  { id: 'a', n: 'Button A', p: [25], what: 'A four-way button with light in all colors. Without control software it blinks.', spec: [['Component ID', '1']], k: 'upper top button knop boven' },
  { id: 'bar', n: 'Light bar', p: [25], what: 'Three color lights in a row, used for example as a level meter.', spec: [['Component ID', '2']], k: 'led meter level lampjes' },
  { id: 'b', n: 'Button B', p: [25], what: 'A four-way button with light in all colors.', spec: [['Component ID', '3']], k: 'lower bottom button knop onder' }],
 clean: 'Clean the panel',
 tasks: [{ n: 'Connect the panel to Reactor', say: 'blue pill reactor raw panel add koppelen', steps: ['Plug a network cable with PoE into the panel.', 'Read the IP address on the display.', 'Add the Micro Fly as a panel with that address in Reactor on your Blue Pill.'], p: [14, 27], go: 'raw', c: ['oled', 'lan'] },
  { n: 'Wake the panel', say: 'sleep screen saver dark display off slaap donker', steps: ['Press a button. The panel goes to sleep after a long time without a press.', 'The control software can change this time and the screen saver.'], p: [25], c: ['a'] },
  { n: 'Test the lights', say: 'led test colours startup lampjes testen', steps: ['Give the panel power. A color animation runs over the lights.', 'Press a button during the animation to keep the colors going.', 'Press a button again to go on.'], p: [25], c: ['a', 'bar'] }],
 modelNote: 'Built from the manual: the technical drawing on page 11 (57 x 26 x 87 mm), the connections on page 10 and the photo on the cover. The buttons are white and the display is off, as on that photo.',
 unsure: ['The manual shows the rear plate only as a gray drawing. In the model it is black.', 'The depth of the grooves on the side is not in the drawing.'],
 gaps: ['The manual does not say what the buttons do: Reactor decides that. It calls them four-way buttons but does not explain the four ways.', 'The features on page 8 name two OLED displays. The text, the drawing and the photo show one.', 'The page About is not pictured, so the copy does not open it.'],
 parts3d: A => { const { P, k, T, s } = A, { rb, cy, put } = P, H = P.HOLE, BT = c => k.mat(c, { roughness: .55, metalness: 0 });
  { const g = new T.Group; g.add(rb(12.4, 7, .15, .5, H)); put(g, rb(11.8, 6.4, .06, .3, P.dark('#0b0709', .2)), 0, 0, .15); A.part('oled', g, 0, 13.7, { zoom: 6 }); }
  for (const [id, y] of [['a', 3], ['b', -14.4]]) { const g = new T.Group; g.add(rb(16, 10.9, .1, 1, H)); put(g, rb(15.4, 10.3, 3.5, 1.5, BT('#e9ebe8'), .7), 0, 0, 0); A.part(id, g, 0, y, { zoom: 6, press: .02 }); }
  { const g = new T.Group; g.add(rb(12.7, 3, .1, 1.4, H)); put(g, rb(12.2, 2.5, .3, 1.2, BT('#9db4c2')), 0, 0, 0); A.part('bar', g, 0, -5.75, { zoom: 6 }); } }
};
Guide(SkBoxPage(D));
}

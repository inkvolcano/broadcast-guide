/* SKAARHOJ PTZ Fly. Facts: the maker's user manual of 15 November 2026. p = printed page, PDF page = p + 1. */
{
const C = SkCommon({ name: 'PTZ Fly', q: { noUsb: true } }), id = a => ['Component ID', a], PH = 'On the cover photo ', PP = { t: 'Product page', n: 'PTZ Fly', s: 'product page', u: 'https://www.skaarhoj.com/product/ptz-fly' };
Guide({
 title: 'SKAARHOJ PTZ Fly', maker: 'SKAARHOJ', example: 'joystick, focus, camera, ip address',
 intro: 'A small control panel for remote cameras of many makers. It has a joystick, four encoders and six four-way buttons, all with displays. It can also control recorders, routers and other devices.',
 manual: { url: 'https://pid.skaarhoj.com/Manuals/SKAARHOJ_manual-PTZ-FLY-V1B.pdf', name: 'PTZ Fly User Manual (PDF)', date: '15 November 2026', offset: 1, size: '5 MB' },
 sources: [{ n: 'Data sheet: photo, sizes, parts', url: 'https://pid.skaarhoj.com/ext/SKAARHOJ_datasheet-PTZ-FLY-V1B.pdf' }, { n: 'SKAARHOJ product page', url: PP.u }],
 dist: 15, center: [0, 1.4, 0], floor: 0,
 views: { main: { n: 'Panel', az: 0, el: 48, d: 15 }, top: { n: 'Straight on', az: 0, el: 80, d: 15 }, angled: { n: 'Angled', az: -30, el: 28, d: 15 }, joy: { n: 'Joystick', az: -28, el: 24, d: 8, t: [2.6, 2.8, 0] }, side: { n: 'Side', az: 90, el: 3, d: 16, t: [0, 2.6, 0] }, front: { n: 'Front', az: 0, el: 6, d: 15 }, rear: { n: 'Rear', az: 180, el: 22, d: 15 } },
 groups: [{ id: 'move', n: 'Joystick', zoom: 6 }, { id: 'btn', n: 'Buttons, encoders and displays', zoom: 8 }, { id: 'rear', n: 'Connections', zoom: 4 }],
 extras: [{ id: 'conn', n: 'Rear connections' }],
 start: { n: 'Pick a part', what: 'Drag to turn the panel. Tap a part to read what it is. The configuration you choose sets what each part does. The lights and display texts are those of the cover photo.' },
 controls: [
  { id: 'joystick', n: 'Joystick', label: 'No label', g: 'move', what: 'Moves the camera. It has three axes: left and right, up and down, and turning the stick.', use: 'The dead zone, tolerance and limits have safe settings. SKAARHOJ support can help to change them.', warn: 'Do not touch the joystick while the panel starts. The panel then measures the position and takes it as the centre.', spec: [id('11 to 13')], p: [8, 12, 13], k: 'ptz pan tilt zoom move camera bewegen drift' },
  { id: 'joytop', n: 'Joystick top button', label: 'No label', g: 'move', what: 'The button on top of the joystick. The manual does not say what it does.', spec: [id('14')], p: 12, k: 'press thumb knop' },
  { id: 'enc', n: 'Encoders', label: 'No label', g: 'btn', what: 'Four rotary controls with a ring of light, to change settings. ' + PH + 'they set focus mode, face detection, focus tracking and autofocus speed.', spec: [id('7 to 10')], p: [8, 12], k: 'knob rotary focus iris gain knop' },
  { id: 'oledenc', n: 'Encoder displays', label: 'No label', g: 'btn', what: 'Show the function and value of the encoder below them.', spec: [['Size', '112 x 32 pixels']], p: [8, 12], k: 'screen value scherm' },
  { id: 'camera', n: 'Four-way buttons', label: 'No label', g: 'btn', what: 'Six buttons you can program. ' + PH + 'four choose a camera, one is a cut transition and the last cycles through menu, camera and preset.', spec: [id('1 to 6')], p: [8, 12], k: 'camera select preset menu page cut kiezen voorkeuze' },
  { id: 'oled', n: 'Button displays', label: 'No label', g: 'btn', what: 'Six small OLED displays with the label of the button below them. One of the displays shows the IP address after the panel connects to the network.', spec: [['Size', '64 x 32 pixels']], p: [8, 12, 17], k: 'screen oled label scherm ip address' },
  ...C.rear
 ],
 tasks: [{ n: 'Stop the camera from drifting', say: 'joystick drift camera moves by itself centre calibrate beweegt vanzelf', steps: ['Let go of the joystick.', 'Restart the panel without touching the joystick. It measures the centre while it starts.', 'Does it still drift? Ask SKAARHOJ support to adjust the dead zone.'], p: [13], c: ['joystick'] }, ...C.tasks], menus: C.menus,
 modelNote: 'Built from the manual: the hardware diagram on page 12, the drawing with sizes on page 11 (196 x 94 mm, 109 mm high with the joystick) and the photo on the cover. The side also follows a photo on the product page.',
 unsure: ['The front, rear and bottom are not pictured. The photo shows that the blue plate bends down at the front and rear edge, so the model has a blue front and rear.', 'The place of the connections on the rear is not known. They are on a separate plate behind the panel: press “Rear connections” or pick one from the list. They have the standard size of each connector.', 'The drawing shows the round plate of the joystick wider than the diagram and the photo do. The model follows the diagram and the photo.'],
 gaps: [...C.gaps, 'The table lists four-way buttons but does not explain the four ways.', 'The maker’s logo on the panel is left out of the model.'],
 build: k => SkPtzFly(k)
});
}

/* SKAARHOJ PTZ Extreme. Facts: the maker's user manual of 15 November 2026. p = printed page, PDF page = p + 1. */
{
const C = SkCommon({ name: 'PTZ Extreme', q: { earth: [11] } }), id = a => ['Component ID', a], PH = 'On the cover photo ', PP = { t: 'Product page', n: 'PTZ Extreme', s: 'product page', u: 'https://www.skaarhoj.com/product/ptz-extreme' };
Guide({
 title: 'SKAARHOJ PTZ Extreme', maker: 'SKAARHOJ', example: 'joystick, zoom, preset, ip address, add device',
 intro: 'A control panel for remote cameras and robotic heads of many makers. It has a joystick, a zoom rocker, a focus wheel, a large iris knob, eight encoders and 36 buttons with displays for cameras, presets and menus.',
 manual: { url: 'https://pid.skaarhoj.com/Manuals/SKAARHOJ_manual-PTZ-EXTREME-V2B.pdf', name: 'PTZ Extreme User Manual (PDF)', date: '15 November 2026', offset: 1, size: '11 MB' },
 sources: [{ n: 'Data sheet: photo, sizes, parts', url: 'https://pid.skaarhoj.com/ext/SKAARHOJ_datasheet-PTZ-EXTREME-V2B.pdf' }, { n: 'SKAARHOJ product page: photo from the side', url: PP.u }],
 dist: 19, center: [0, 1.6, 0], floor: 0,
 views: { main: { n: 'Panel', az: 0, el: 52, d: 18.5 }, top: { n: 'Straight on', az: 0, el: 80, d: 18 }, angled: { n: 'Angled', az: -30, el: 30, d: 18 }, joy: { n: 'Joystick', az: -28, el: 24, d: 8.5, t: [3.6, 2.8, -1] }, hand: { n: 'Zoom, iris, focus', az: -10, el: 48, d: 7.5, t: [-3, 1.6, .2] }, side: { n: 'Side', az: 90, el: 3, d: 13 }, front: { n: 'Front', az: 0, el: 4, d: 18 }, rear: { n: 'Rear', az: 180, el: 22, d: 18 } },
 groups: [{ id: 'move', n: 'Camera movement and lens', zoom: 6 }, { id: 'btn', n: 'Buttons and displays', zoom: 9 }, { id: 'rear', n: 'Connections', zoom: 4 }],
 extras: [{ id: 'conn', n: 'Rear connections' }],
 start: { n: 'Pick a part', what: 'Drag to turn the panel. Tap a part to read what it is. The configuration you choose sets what each part does. The lights and display texts are those of the cover photo.' },
 controls: [
  { id: 'joystick', n: 'Joystick', label: 'No label', g: 'move', what: 'Moves the camera. It has three axes: left and right, up and down, and turning the stick. A Hall effect sensor reads the position.', use: 'The dead zone, tolerance and limits have safe settings. SKAARHOJ support can help to change them.', warn: 'Do not touch the joystick while the panel starts. The panel then measures the position and takes it as the centre.', spec: [id('60 to 62')], p: [8, 12, 13], k: 'ptz pan tilt move camera bewegen hall drift' },
  { id: 'joytop', n: 'Joystick top button', label: 'No label', g: 'move', what: 'The button on top of the joystick. The manual does not say what it does.', spec: [id('63')], p: 12, k: 'press thumb knop' },
  { id: 'zoom', n: 'Zoom rocker', label: 'No label on the cover photo', g: 'move', what: 'An aluminium rocker, made by SKAARHOJ, to zoom the camera.', spec: [id('58')], p: [8, 12], k: 'tele wide inzoomen uitzoomen' },
  { id: 'focus', n: 'Focus wheel', label: 'No label', g: 'move', what: 'A roller without steps, balanced with friction, for the focus.', spec: [id('59')], p: [8, 12], k: 'sharp focus roller scherpstellen' },
  { id: 'iris', n: 'Iris knob', label: 'No label', g: 'move', what: 'A large rotary control without steps for the exposure. You can give it another function.', spec: [id('57')], p: [8, 12], k: 'large encoder brightness aperture diafragma belichting' },
  { id: 'enc', n: 'Encoders', label: 'No label', g: 'btn', what: 'Eight rotary controls with a ring of light. ' + PH + 'they set white balance, red and blue gain, pedestal and background level.', spec: [id('46 to 53')], p: 12, k: 'knob rotary white balance gain pedestal witbalans knop' },
  { id: 'oledenc', n: 'Encoder displays', label: 'No label', g: 'btn', what: 'Show the function and value of the encoder below them.', spec: [['Size', '112 x 32 pixels']], p: 12, k: 'screen value scherm' },
  { id: 'btn3', n: 'Upper left buttons', label: 'No label', g: 'btn', what: 'Three four-way buttons. ' + PH + 'the displays show the tally, the connection and a one-shot focus.', spec: [id('54 to 56')], p: 12, k: 'tally connection focus one shot' },
  { id: 'menurow', n: 'Menu row', label: 'No label', g: 'btn', what: 'Nine four-way buttons, for menus. ' + PH + 'they open pages with settings, change the page, and hold the exposure mode, focus and shift.', spec: [id('37 to 45')], p: [8, 12], k: 'settings page exposure color details matrix shift' },
  { id: 'preset', n: 'Preset row', label: 'No label', g: 'btn', what: '12 four-way buttons, for presets. ' + PH + 'ten recall a preset and two change the page.', spec: [id('13 to 24')], p: [8, 12], k: 'preset recall position shot page voorkeuze' },
  { id: 'camera', n: 'Camera row', label: 'No label', g: 'btn', what: '12 four-way buttons, to choose a camera. ' + PH + 'ten choose a camera and two change the page.', spec: [id('1 to 12')], p: [8, 12], k: 'camera select page kiezen' },
  { id: 'oled', n: 'Button displays', label: 'No label', g: 'btn', what: 'A small OLED display for each button, with its label. One of the displays shows the IP address after the panel connects to the network.', spec: [['Size', '64 x 32 pixels']], p: [8, 12, 17], k: 'screen oled label scherm ip address' },
  ...C.rear
 ],
 tasks: [{ n: 'Stop the camera from drifting', say: 'joystick drift camera moves by itself centre calibrate beweegt vanzelf', steps: ['Let go of the joystick.', 'Restart the panel without touching the joystick. It measures the centre while it starts.', 'Does it still drift? Ask SKAARHOJ support to adjust the dead zone.'], p: [13], c: ['joystick'] }, ...C.tasks], menus: C.menus,
 modelNote: 'Built from the manual: the hardware diagram on page 12, the drawing with sizes on page 11 (398 x 178 mm, 148 mm high with the joystick) and the photo on the cover. The shape of the joystick and the zoom rocker also follows a photo on the product page.',
 unsure: ['The rear and the bottom are not pictured, so they are plain black.', 'The place of the connections on the rear is not known. They are on a separate plate behind the panel: press “Rear connections” or pick one from the list. They have the standard size of each connector.', 'The joystick has the size of the drawing. On the cover photo it looks about 15% smaller.'],
 gaps: [...C.gaps, 'The table lists 36 four-way buttons. It does not explain the four ways.', 'One photo on the product page shows the letter W on the zoom rocker. The cover photo does not, so the model has no letter.', 'The maker’s logo on the panel is left out of the model.'],
 build: k => SkPtzExtreme(k)
});
}

/* SKAARHOJ PTZ Pro. Facts: the maker's user manual of 15 November 2026. p = printed page, PDF page = p + 1. */
{
const C = SkCommon({ name: 'PTZ Pro', d: 1, q: { dc: [10, 13, 14], usba: [10, 13] } }), id = a => ['Component ID', a], PH = 'On the cover photo ', PP = { t: 'Product page', n: 'PTZ Pro', s: 'product page', u: 'https://www.skaarhoj.com/product/ptz-pro' };
Guide({
 title: 'SKAARHOJ PTZ Pro', maker: 'SKAARHOJ', example: 'joystick, white balance, preset, ip address',
 intro: 'A control panel for remote cameras, between the PTZ Fly and the PTZ Extreme. It has a joystick, a menu display with four encoders, ten preset buttons and nine camera buttons with displays.',
 manual: { url: 'https://pid.skaarhoj.com/Manuals/SKAARHOJ_manual-PTZ-PRO-V2B.pdf', name: 'PTZ Pro User Manual (PDF)', date: '15 November 2026', offset: 1, size: '8 MB' },
 sources: [{ n: 'Data sheet: photo, sizes, parts', url: 'https://pid.skaarhoj.com/ext/SKAARHOJ_datasheet-PTZ-PRO-V2B.pdf' }, { n: 'SKAARHOJ product page', url: PP.u }],
 dist: 18.5, center: [0, 1.4, 0], floor: 0,
 views: { main: { n: 'Panel', az: 0, el: 54, d: 18.5 }, top: { n: 'Straight on', az: 0, el: 80, d: 18 }, angled: { n: 'Angled', az: -30, el: 30, d: 18.5 }, menu: { n: 'Menu section', az: 0, el: 60, d: 9, t: [-2.2, 2, -.8] }, side: { n: 'Side', az: 90, el: 3, d: 18, t: [0, 2.4, 0] }, front: { n: 'Front', az: 0, el: 4, d: 18 }, rear: { n: 'Rear', az: 180, el: 22, d: 18.5 } },
 groups: [{ id: 'move', n: 'Joystick', zoom: 6 }, { id: 'menu', n: 'Menu', zoom: 7 }, { id: 'sel', n: 'Presets and cameras', zoom: 8 }, { id: 'rear', n: 'Connections', zoom: 4 }],
 extras: [{ id: 'conn', n: 'Rear connections' }],
 start: { n: 'Pick a part', what: 'Drag to turn the panel. Tap a part to read what it is. The configuration you choose sets what each part does. The lights and display texts are those of the cover photo.' },
 controls: [
  { id: 'joystick', n: 'Joystick', label: 'No label', g: 'move', what: 'Moves the camera. It has three axes: left and right, up and down, and turning the stick.', use: 'The dead zone, tolerance and limits have safe settings. SKAARHOJ support can help to change them.', warn: 'Do not touch the joystick while the panel starts. The panel then measures the position and takes it as the centre.', spec: [id('1 to 3')], p: [8, 12, 13, 14], k: 'ptz pan tilt zoom move camera bewegen drift' },
  { id: 'joytop', n: 'Joystick top button', label: 'No label', g: 'move', what: 'The button on top of the joystick. The manual does not say what it does.', spec: [id('4')], p: [12, 13], k: 'press thumb knop' },
  { id: 'screen', n: 'Menu display', label: 'No label', g: 'menu', what: 'A large display for the menu, with the values of the encoders. ' + PH + 'the lower half shows white balance mode, one-push white balance, red gain and blue gain, above the four encoders.', spec: [['Size', '256 x 64 pixels'], id('14 to 26')], p: [8, 12, 13], k: 'oled screen scherm white balance gain values ip address' },
  { id: 'encmenu', n: 'Menu encoders', label: 'No label', g: 'menu', what: 'Four rotary controls with a ring of light, for exposure and shading settings of the camera. The display above shows what they change.', spec: [id('35 to 38')], p: [8, 12, 13], k: 'knob rotary iris gain white balance witbalans knop' },
  { id: 'pages', n: 'Menu buttons', label: 'Exp, WB, Color, Image (MENU)', g: 'menu', what: 'Four buttons under the word MENU. The manual does not explain them one by one.', use: 'On the photo WB is lit and the display shows the WB menu.', spec: [id('27 to 30')], p: 12, k: 'exposure white balance color image page menu' },
  { id: 'user', n: 'User buttons', label: 'U1, U2, U3, U4', g: 'menu', what: 'Four buttons under the menu buttons. The manual does not list what they do. All buttons can be customized.', spec: [id('31 to 34')], p: [8, 12], k: 'custom programmable eigen functie' },
  { id: 'encsel', n: 'Encoder above SELECT', label: 'No label', g: 'sel', what: 'A fifth rotary control with a ring of light. The manual does not say what it does.', spec: [id('5')], p: [12, 13], k: 'knob rotary joystick speed knop' },
  { id: 'preset', n: 'Preset buttons', label: '1 to 10 (SELECT)', g: 'sel', what: 'Ten buttons for camera presets.', spec: [id('39 to 48')], p: [8, 12], k: 'preset recall position shot voorkeuze' },
  { id: 'arrows', n: 'Navigation buttons', label: 'Arrow up, arrow down', g: 'sel', what: 'Belong to the preset section, to move through it.', spec: [id('49, 50')], p: [8, 12], k: 'page up down bladeren' },
  { id: 'camera', n: 'Camera buttons', label: 'No label', g: 'sel', what: 'Nine four-way buttons to choose a camera, with displays. ' + PH + 'six choose a camera, one is a cut transition and one changes the page.', spec: [id('6 to 13, 56')], p: [8, 12, 13], k: 'camera select page kiezen transition cut' },
  { id: 'oled', n: 'Camera button displays', label: 'No label', g: 'sel', what: 'Nine small displays with the label of the button below them.', spec: [['Size', '64 x 32 pixels']], p: [8, 12, 13], k: 'screen oled label scherm name' },
  ...C.rear
 ],
 tasks: [{ n: 'Stop the camera from drifting', say: 'joystick drift camera moves by itself centre calibrate beweegt vanzelf', steps: ['Let go of the joystick.', 'Restart the panel without touching the joystick. It measures the centre while it starts.', 'Does it still drift? Ask SKAARHOJ support to adjust the dead zone.'], p: [13, 14], c: ['joystick'] }, ...C.tasks], menus: C.menus,
 modelNote: 'Built from the manual: the hardware diagram on page 12, the drawing with sizes on page 11 (258 mm wide, 133 mm high with the joystick) and the photo on the cover.',
 unsure: ['The rear and the bottom are not pictured, so they are plain black.', 'The place of the connections on the rear is not known. They are on a separate plate behind the panel: press “Rear connections” or pick one from the list. They have the standard size of each connector.', 'The drawing shows the round plate of the joystick wider than the diagram and the photo do. The model follows the diagram and the photo.'],
 gaps: [...C.gaps, 'The feature list names magnetic side panels. They are not pictured apart from the panel.', 'The table lists four-way buttons but does not explain the four ways.', 'The maker’s logo on the panel is left out of the model.'],
 build: k => SkPtzPro(k)
});
}

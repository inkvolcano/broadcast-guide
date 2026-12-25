/* SKAARHOJ Air Fly Pro. Facts: the maker's user manual of 15 November 2026. p = printed page, PDF page = p + 1. */
{
const C = SkCommon({ name: 'Air Fly Pro' }), id = a => ['Component ID', a], PH = 'The texts on the model are those of the cover photo. ';
Guide({
 title: 'SKAARHOJ Air Fly Pro', maker: 'SKAARHOJ', example: 't-bar, joystick, ip address, add device',
 intro: 'A control panel for live switchers with a camera section. It has 12 program and 12 preview buttons with displays, a T-bar, a joystick, a zoom rocker and two encoders. It works with ATEM, vMix, TriCaster and other devices.',
 manual: { url: 'https://pid.skaarhoj.com/Manuals/SKAARHOJ_manual-AIR-FLY-PRO-V3B.pdf', name: 'Air Fly Pro User Manual (PDF)', date: '15 November 2026', offset: 1, size: '10 MB' },
 sources: [{ n: 'Data sheet: photo, sizes, parts', url: 'https://pid.skaarhoj.com/ext/SKAARHOJ_datasheet-AIR-FLY-PRO-V3B.pdf' }],
 dist: 18.5, center: [0, 1.2, 0], floor: 0,
 views: { main: { n: 'Panel', az: 0, el: 55, d: 18.5 }, top: { n: 'Straight on', az: 0, el: 80, d: 18 }, angled: { n: 'Angled', az: -30, el: 30, d: 18 }, ptz: { n: 'Camera section', az: -6, el: 52, d: 8, t: [0, 1.7, -1.4] }, side: { n: 'Side', az: 90, el: 3, d: 13 }, front: { n: 'Front', az: 0, el: 4, d: 18 }, rear: { n: 'Rear', az: 180, el: 22, d: 18 } },
 groups: [{ id: 'src', n: 'Program and preview', zoom: 10 }, { id: 'trans', n: 'Transitions', zoom: 7 }, { id: 'ptz', n: 'Camera control', zoom: 5 }, { id: 'menu', n: 'Menus and displays', zoom: 7 }, { id: 'rear', n: 'Connections', zoom: 4 }],
 extras: [{ id: 'conn', n: 'Rear connections' }],
 start: { n: 'Pick a part', what: 'Drag to turn the panel. Tap a part to read what it is. The configuration you choose sets what each button does. The lights and display texts are those of the photo in the manual.' },
 controls: [
  { id: 'program', n: 'Program buttons', label: 'No label', g: 'src', what: 'The upper of the two source rows: 12 buttons for program. In the photo the lit button is red.', spec: [id('13 to 24')], p: [8, 12], k: 'on air live source input bron uitzending' },
  { id: 'preview', n: 'Preview buttons', label: 'No label', g: 'src', what: 'The lower of the two source rows: 12 buttons for preview. In the photo the lit button is green.', spec: [id('1 to 12')], p: [8, 12], k: 'next source input volgende bron' },
  { id: 'oledsrc', n: 'Source displays', label: 'No label', g: 'src', what: '12 displays above the program and preview rows. In the photo they show the number and the name of each input.', use: 'You set the names in the settings tables of the web page.', p: [9, 25, 26], k: 'screen label input name naam scherm', go: 'router' },
  { id: 'tbar', n: 'T-bar', label: 'No label', g: 'trans', what: 'Makes a transition by hand. A Hall effect sensor reads the position, and there is a ring of light on the handle.', use: 'The end stops and the tolerance are set in the factory. SKAARHOJ support can help to adjust them.', spec: [id('50')], p: [8, 12, 13], k: 'tbar fader mix manual transition lever overgang led ring' },
  { id: 'tbardisp', n: 'T-bar display', label: 'No label', g: 'trans', what: 'A tall display next to the T-bar for visual feedback. In the photo it shows the position of the transition.', spec: [['Size', '256 x 32 pixels'], id('49')], p: [8, 12], k: 'screen position percent' },
  { id: 'cut', n: 'Cut', label: 'CUT', g: 'trans', what: 'One of the four dedicated transition buttons. The manual does not explain them one by one.', spec: [id('51')], p: [8, 12], k: 'switch direct hard cut' },
  { id: 'auto', n: 'Auto', label: 'AUTO', g: 'trans', what: 'One of the four dedicated transition buttons. The manual does not explain them one by one.', spec: [id('52')], p: [8, 12], k: 'automatic transition take' },
  { id: 'ftb', n: 'FTB', label: 'FTB', g: 'trans', what: 'One of the four dedicated transition buttons. The manual does not explain them one by one.', spec: [id('53')], p: [8, 12], k: 'fade to black zwart' },
  { id: 'next', n: 'Next transition buttons', label: 'No label', g: 'trans', what: 'Six buttons, each with a display above it. ' + PH + 'The manual does not explain this row.', spec: [id('57 to 62')], p: 12, k: 'bkgd background dsk keyer show' },
  { id: 'auto4', n: 'Transition and quick-shot buttons', label: 'No label', g: 'trans', what: 'Four buttons that you can assign to transitions or quick shots. ' + PH, spec: [id('63 to 66')], p: [8, 12], k: 'dsk auto keyer quick shot assignable' },
  { id: 'joystick', n: 'Joystick', label: 'No label', g: 'ptz', what: 'A flat elastomer joystick to move a remote camera. It has two axes: left and right, and up and down.', spec: [id('83 and 84')], p: [8, 9, 12], k: 'ptz pan tilt move camera bewegen' },
  { id: 'zoom', n: 'Zoom rocker', label: 'No label', g: 'ptz', what: 'An elastomer rocker to zoom a remote camera.', spec: [id('82')], p: [8, 9, 12], k: 'tele wide ptz inzoomen uitzoomen' },
  { id: 'encl', n: 'Left encoder', label: 'No label', g: 'ptz', what: 'A backlit rotary control in the camera section. The display above it shows what it changes. In the photo that is the iris.', spec: [id('85')], p: [9, 12], k: 'knob rotary iris brightness diafragma knop' },
  { id: 'encr', n: 'Right encoder', label: 'No label', g: 'ptz', what: 'A backlit rotary control in the camera section. The display above it shows what it changes. In the photo that is the focus.', spec: [id('86')], p: [9, 12], k: 'knob rotary focus sharp scherpstellen knop' },
  { id: 'oledenc', n: 'Encoder displays', label: 'No label', g: 'ptz', what: 'Two displays with the function and value of the encoders below them.', spec: [['Size', '112 x 32 pixels']], p: [9, 12], k: 'screen iris focus value' },
  { id: 'middle', n: 'Middle button row', label: 'No label', g: 'menu', what: '12 buttons that you can assign, for macros, aux buses and menus. ' + PH, use: 'The feature list calls the two rows without fixed jobs “12 AUX/sends/macro” and “12 miscellaneous” buttons. It does not say which is which.', spec: [id('25 to 36')], p: [8, 12], k: 'aux macro transition preset wipe dip dve programmable' },
  { id: 'menubtn', n: 'Upper button row', label: 'No label', g: 'menu', what: 'Six buttons, each with a display above it. In the photo they open menus, record and stream.', spec: [id('37 to 42')], p: 12, k: 'main bus macro audio record stream menu' },
  { id: 'oled', n: 'Button displays', label: 'No label', g: 'menu', what: 'Small OLED displays with the label of the button below them. One of the displays shows the IP address after the panel connects to the network.', spec: [['Size', '64 x 32 pixels']], p: [9, 12, 17], k: 'screen oled value label scherm ip address' },
  { id: 'leds', n: 'Light bars', label: 'No label', g: 'menu', what: '18 bars with three lights each. The manual does not say what they show.', spec: [id('43 to 48, 70 to 81')], p: 12, k: 'led meter level' },
  { id: 'oledstat', n: 'Status display', label: 'No label', g: 'menu', what: 'A separate display. In the photo it shows the state of the connection.', spec: [id('69')], p: 12, k: 'connection connected status' },
  { id: 'user', n: 'User buttons', label: 'U1, U2', g: 'menu', what: 'Two user buttons. You choose what they do.', spec: [id('55, 56')], p: [8, 12], k: 'custom macro programmable eigen functie' },
  { id: 'oleduser', n: 'User button displays', label: 'No label', g: 'menu', what: 'Two displays above the user buttons, for their labels.', spec: [['Size', '112 x 32 pixels']], p: [9, 12], k: 'screen label u1 u2' },
  { id: 'shift', n: 'Shift', label: 'SHIFT', g: 'menu', what: 'Together with CUT, AUTO and FTB in the transition section. The manual does not list what it changes.', spec: [id('54')], p: 12, k: 'second function' },
  ...C.rear
 ],
 tasks: C.tasks, menus: C.menus,
 modelNote: 'Built from the manual: the hardware diagram on page 12, the drawing with sizes on page 11 (368 x 178 mm, 99 mm high with the T-bar) and the photo on the cover.',
 unsure: ['The rear and the bottom are not pictured, so they are plain black.', 'The place of the connections on the rear is not known. They are on a separate plate behind the panel: press “Rear connections” or pick one from the list. They have the standard size of each connector.', 'The T-bar is drawn at the end where the cover photo shows it. How the arm looks inside the housing is simplified.', 'The curves of the joystick and the zoom rocker follow the small side drawing.'],
 gaps: [...C.gaps, 'The manual also covers the model AIR-FLY-PRO-N-V3B, but does not say how it differs.', 'The table lists 40 four-way buttons with display and 18 without. It does not explain the four ways.', 'The maker’s logo on the panel is left out of the model.'],
 build: k => SkAirFlyPro(k)
});
}

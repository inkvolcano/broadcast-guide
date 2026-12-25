/* SKAARHOJ Color Fly. Facts: the maker's user manual of 15 November 2026. p = printed page, PDF page = p + 1. */
{
const C = SkCommon({ name: 'Color Fly', d: 1, usb: 'Only on some models, for accessories. ', q: { dc: [10, 12, 14] } }), id = a => ['Component ID', a], PH = 'On the cover photo ';
Guide({
 title: 'SKAARHOJ Color Fly', maker: 'SKAARHOJ', example: 'fader, iris, ip address, add device',
 intro: 'A control panel with four motorized faders and eight encoders. It is made for camera shading, and also for audio levels or DMX lighting. It has 18 four-way buttons with displays, to choose cameras, layers and presets.',
 manual: { url: 'https://pid.skaarhoj.com/Manuals/SKAARHOJ_manual-COLOR-FLY-V3B.pdf', name: 'Color Fly User Manual (PDF)', date: '15 November 2026', offset: 1, size: '8 MB' },
 sources: [{ n: 'Data sheet: photo, sizes, parts', url: 'https://pid.skaarhoj.com/ext/SKAARHOJ_datasheet-COLOR-FLY-V3B.pdf' }],
 dist: 18.5, center: [0, 1.4, 0], floor: 0,
 views: { main: { n: 'Panel', az: 0, el: 56, d: 18.5 }, top: { n: 'Straight on', az: 0, el: 80, d: 18 }, angled: { n: 'Angled', az: -30, el: 32, d: 18.5 }, strips: { n: 'Channel strips', az: 0, el: 62, d: 10, t: [2.6, 2, 0] }, side: { n: 'Side', az: 90, el: 3, d: 15 }, front: { n: 'Front', az: 0, el: 4, d: 18 }, rear: { n: 'Rear', az: 180, el: 22, d: 18.5 } },
 groups: [{ id: 'ch', n: 'Channel strips', zoom: 6 }, { id: 'set', n: 'Settings and cameras', zoom: 8 }, { id: 'rear', n: 'Connections', zoom: 4 }],
 extras: [{ id: 'conn', n: 'Rear connections' }],
 start: { n: 'Pick a part', what: 'Drag to turn the panel. Tap a part to read what it is. The configuration you choose sets what each part does. The lights and display texts are those of the cover photo.' },
 controls: [
  { id: 'fader', n: 'Motorized faders', label: 'No label', g: 'ch', what: 'Four faders with a motor. The manual names iris, RGB, audio levels and DMX lighting as uses.', use: 'The end stops and the tolerance are set in the factory. SKAARHOJ support can help to adjust them.', spec: [['Travel', '60 mm'], id('33 to 36')], p: [8, 12, 13, 14], k: 'iris rgb audio level slider schuif diafragma' },
  { id: 'encped', n: 'Channel encoders', label: 'No label', g: 'ch', what: 'One backlit rotary control for each channel strip. ' + PH + 'they set the pedestal.', spec: [id('29 to 32')], p: [8, 13], k: 'knob rotary black pedestal knop zwart' },
  { id: 'oledped', n: 'Channel encoder displays', label: 'No label', g: 'ch', what: 'Show the function and value of the encoder below them.', p: [8, 13], k: 'screen pedestal value scherm' },
  { id: 'ch1', n: 'Upper channel buttons', label: 'No label', g: 'ch', what: 'One two-way button in each channel strip. The manual does not say what they do.', spec: [id('59, 62, 65, 68')], p: [12, 13], k: 'small button channel' },
  { id: 'ch2', n: 'Middle channel buttons', label: 'No label', g: 'ch', what: 'One two-way button in each channel strip. The manual does not say what they do.', spec: [id('58, 61, 64, 67')], p: [12, 13], k: 'small button channel' },
  { id: 'ch3', n: 'Lower channel buttons', label: 'No label', g: 'ch', what: 'One two-way button in each channel strip. The manual does not say what they do. ' + PH + 'they are below a display with PREV and the camera name.', spec: [id('57, 60, 63, 66')], p: [12, 13], k: 'small button channel preview' },
  { id: 'oledch', n: 'Channel displays', label: 'No label', g: 'ch', what: 'Tall displays next to the faders. ' + PH + 'they show ND filter, gain, the iris position and value, and the camera name.', spec: [id('37 to 40, 45 to 56')], p: 13, k: 'screen nd gain iris camera name scherm' },
  { id: 'encset', n: 'Settings encoders', label: 'No label', g: 'set', what: 'Four backlit rotary controls. ' + PH + 'they set exposure, iris, shutter and gain.', spec: [id('25 to 28')], p: [8, 13], k: 'knob rotary iris shutter gain exposure knop' },
  { id: 'oledenc', n: 'Settings encoder displays', label: 'No label', g: 'set', what: 'Show the function and value of the encoder below them.', p: [8, 13], k: 'screen iris shutter gain value scherm' },
  { id: 'row1', n: 'Upper button row', label: 'No label', g: 'set', what: 'Six four-way buttons. ' + PH + 'five open pages with settings (Home, Exposure, White Bal, Focus, Exposure 2) and the sixth changes the page.', spec: [id('19 to 24')], p: [8, 12, 13], k: 'menu page white balance focus exposure layer' },
  { id: 'row2', n: 'Middle button row', label: 'No label', g: 'set', what: 'Six four-way buttons. ' + PH + 'five are color presets of a camera and the sixth changes the page.', spec: [id('7 to 12')], p: [8, 12, 13], k: 'preset color page' },
  { id: 'row3', n: 'Lower button row', label: 'No label', g: 'set', what: 'Six four-way buttons. ' + PH + 'four choose a camera, the first locks the panel and the last changes the page.', spec: [id('1 to 6')], p: [8, 12, 13], k: 'camera select lock panel page kiezen' },
  { id: 'oled', n: 'Button displays', label: 'No label', g: 'set', what: '18 small OLED displays with the label of the button below them. One of the displays shows the IP address after the panel connects to the network.', spec: [['Size', '64 x 32 pixels']], p: [8, 12, 18], k: 'screen oled label scherm ip address' },
  ...C.rear
 ],
 tasks: C.tasks, menus: C.menus,
 modelNote: 'Built from the manual: the hardware diagram on page 13, the drawing with sizes on page 11 (258 x 178 mm, 80 mm high with the encoders) and the photo on the cover.',
 unsure: ['The rear and the bottom are not pictured, so they are plain black.', 'The place of the connections on the rear is not known. They are on a separate plate behind the panel: press “Rear connections” or pick one from the list. They have the standard size of each connector.', 'The diagram has three thin lines between the channel strips. They are not on the photo, so the model leaves them out.'],
 gaps: [...C.gaps, 'The table lists 18 four-way and 12 two-way buttons. It does not explain the four ways.', 'The maker’s logo on the panel is left out of the model.'],
 build: k => SkColorFly(k)
});
}

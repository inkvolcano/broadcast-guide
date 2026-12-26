/* Marshall CV356-10X. Facts: user manual (p = page, the same number in the PDF). Other sources are named where they are used. Shared texts: ../marshall-cv503/osd.js */
{
const T = (n, say, steps, o) => ({ n, say, steps, ...o }), M = CVPOVMENU(), TH = { t: 'Data sheet', n: 'Marshall data sheet of the CV356-10X', s: 'marshall-usa.com', u: 'https://marshall-usa.com/pdf/CV356-10X-cutsheet.pdf' }, m = (g, r, v) => 'm:' + g + ':' + r + (v ? ':' + v : '');
Guide({
 title: 'Marshall CV356-10X', maker: 'Marshall', example: 'zoom, focus, ND filter, output format',
 intro: 'The CV356-10X is a compact full HD camera with a built-in 10x zoom lens. A ring from the box takes 49 mm close-up lenses and ND filters. It sends video over 3G-SDI and HDMI at the same time. You set it up with a joystick on the cable.',
 manual: { url: CVMAN, page: CVPAGE, name: 'Marshall CV356-10X User Manual (PDF)', offset: 0, note: 'Marshall’s site sometimes shows a waiting page first.' },
 sources: [{ n: 'Marshall data sheet of the CV356-10X (PDF)', url: TH.u }, { n: 'Marshall, product page of the CV356-10X', url: 'https://marshall-usa.com/cameras/CV356-10X/' }, { n: 'Marshall drawing of the 12-pin plug on the cable', url: MARPIN.u }],
 dist: 27, center: [4.6, 0, 0], floor: -3.95,
 views: { main: { n: 'Camera and cable', az: 30, el: 24, d: 27 }, front: { n: 'Front', az: 0, el: 3, d: 17, t: [0, 0, 0] }, rear: { n: 'Rear', az: 180, el: 0, d: 18, t: [0, 0, 0] }, reara: { n: 'Rear, angled', az: 212, el: 20, d: 20, t: [0, 0, 0] }, right: { n: 'Side', az: 90, el: 0, d: 21, t: [0, 0, -1] }, left: { n: 'Other side', az: -90, el: 0, d: 21, t: [0, 0, -1] }, top: { n: 'Top', az: 0, el: 86, d: 21, t: [0, 0, -1] }, cable: { n: 'Cable', az: 0, el: 62, d: 15, t: [11, -3.5, 0] }, under: { n: 'Underside', az: 0, el: -84, d: 21, t: [0, 0, -1] } },
 groups: [{ id: 'cam', n: 'Camera', zoom: 12 }, { id: 'rear', n: 'Rear', zoom: 5 }, { id: 'cable', n: 'Cable in the box', zoom: 9 }],
 start: { n: 'Pick a part', what: 'Drag to turn the camera. Tap a part to read what it does. The practice joystick below also moves the joystick on this model.' },
 controls: [
  { id: 'zlens', n: '10x zoom lens', label: 'No label', g: 'cam', what: 'A zoom lens that stays on the camera. Zoom, focus and iris are controlled by the camera.', spec: [['Focal length', '4.7 to 47 mm'], ['Opening', 'F1.6 to F3.0'], ['Angle', '57.7 degrees wide, 6.4 degrees zoomed in'], ['Digital zoom', 'up to 12x more'], ['Nearest subject', '10 cm wide, 90 cm zoomed in']], p: [3, 9], ref: TH, go: m('FOCUS CONTROL', 'FOCUS MODE'), k: 'zoom focus objectief scherpstellen telephoto' },
  { id: 'ring', n: 'Ring for filters', label: 'No label', g: 'cam', what: 'A ring with thread from the box. It takes 49 mm close-up lenses and 49 mm ND filters.', use: 'Screw it on the front of the camera. The photos show it on the camera and also loose.', p: [1, 3], ref: TH, k: 'nd filter close-up adapter 49mm macro voorzetlens verloopring' },
  { id: 'irfront', n: 'Window on the front', label: 'No label', g: 'cam', what: 'A dark round window beside the lens. The manual does not explain it.', p: 6, k: 'ir infrared remote receiver ontvanger' },
  { id: 'body', n: 'Case', label: 'Marshall, CV356-10X', g: 'cam', what: 'The metal case of the camera. It has a thread for a tripod on the underside.', spec: [['Size', '56 x 56 x 104.55 mm'], ['Weight', '0.80 lb (about 363 g)'], ['Thread', '1/4-20']], p: 3, ref: TH, k: 'size weight maat gewicht statief tripod mount behuizing' },
  { id: 'sdi', n: '3G-SDI', label: '3G-SDI', g: 'rear', what: 'The video output, for a switcher, recorder or monitor.', spec: [['Formats', '1080p up to 60, 1080i up to 60, 720p up to 60'], ['Cable end', '75 ohm']], p: 16, go: m('SETUP', 'OUTPUT FORMAT'), k: 'video out bnc uitgang format resolution' },
  { id: 'hdmi', n: 'HDMI', label: 'HDMI', g: 'rear', what: 'A second video output, for a monitor or recorder with HDMI.', p: 6, go: m('SETUP', 'OUTPUT FORMAT'), k: 'video out monitor beeldscherm' },
  { id: 'io', n: 'I/O connector', label: 'I/O', g: 'rear', what: 'For the cable from the box. It carries power, sound, control and the joystick.', spec: MARPINS(0), use: 'The numbers are for the plug on the cable. The camera side is the mirror image.', p: 6, ref: MARPIN, warn: 'The pin drawing does not name the CV356. It is for the other Marshall cameras with this plug.', k: 'hirose 12 pin breakout pinout power audio rs485' },
  { id: 'led', n: 'Red light', label: 'No label', g: 'rear', what: 'Light on the rear of the camera. The manual does not explain it.', p: 6, k: 'led power lamp licht' },
  { id: 'irrear', n: 'Window on the rear', label: 'No label', g: 'rear', what: 'A dark round window above the connectors. The manual does not explain it.', p: 6, k: 'ir infrared remote receiver ontvanger' },
  { id: 'service', n: 'Service port', label: 'SERVICE', g: 'rear', what: 'A small port with the shape of USB-C. The manual does not explain it.', p: 6, k: 'usb firmware update' },
  ...MARCABLE({ box: 3, joy: 6, audio: 11, com: 16 }, MARPIN, { pw: [['Range', '7 to 15 V'], ['Uses', '6 W']], pref: TH })
 ],
 tasks: [
  T('Zoom in or out', 'zoom telephoto wide closer inzoomen uitzoomen dichterbij', ['Use a controller on RS485. The manual also names an infrared remote in the box.', 'Open FOCUS CONTROL to set the speed at ZOOM SPEED, from 0 to 7.', 'DZOOM adds digital zoom.'], { p: [3, 9], go: m('FOCUS CONTROL', 'ZOOM SPEED'), part: 'zlens' }),
  T('Focus the camera', 'sharp blurry out of focus autofocus scherpstellen onscherp', ['Open FOCUS CONTROL.', 'Set FOCUS MODE to AUTO.', 'Or choose MANUAL and use PUSH to focus once.'], { p: 9, go: m('FOCUS CONTROL', 'FOCUS MODE'), part: 'zlens' }),
  T('Stop the focus from hunting', 'autofocus hunting pumping lock focus scherpte vastzetten zoekt', ['Open FOCUS CONTROL.', 'Set AF MODE to ZOOM TRIG. The camera then focuses only after you zoom.', 'Or set FOCUS MODE to MANUAL.'], { p: 9, go: m('FOCUS CONTROL', 'AF MODE', 'ZOOM TRIG') }),
  T('Use an ND filter or a close-up lens', 'nd filter bright sun close-up macro 49mm ring filter zon grijsfilter', ['Screw the ring from the box on the front of the camera.', 'Screw a 49 mm ND filter or close-up lens into the ring.'], { p: [1, 3], ref: TH, part: 'ring' }),
  T('Set the iris', 'iris aperture f-stop diafragma', ['Open AE CONTROL.', 'Set AE MODE to IRIS PRI or MANUAL.', 'Choose the opening at IRIS, from F1.6 to F16.'], { p: 8, go: m('AE CONTROL', 'IRIS') }),
  T('Show the zoom ratio in the picture', 'zoom display osd text zoomstand tonen', ['Open SPECIAL.', 'Set ZOOM MAG to ON. The ratio shows at the top left.'], { p: 14, go: m('SPECIAL', 'ZOOM MAG', 'ON') }),
  ...MARTASKS(M, { box: 3, joy: 6, exit: 18, trouble: 19, first: '1080p 59.94', exp: ['SHUT PRI', 'AGC PRI'], reset: ['Switch the power of the camera off and on.', 'Push the joystick up, down, up, down.', 'Then press it and hold it for 5 seconds.', 'The camera starts at 1080p 59.94 again.'] })
 ],
 menus: { title: 'Joystick and camera menu', intro: 'A working copy of the joystick and the menu. It is drawn as in the manual and starts with the values from its pictures.', frame: 'menu.html', tabs: MARTABS(M) },
 modelNote: 'Built to 56 by 56 by 104.55 mm, the size in Marshall’s data sheet, with positions measured in Marshall’s straight product photos.',
 unsure: ['No source shows the underside. Its thread is in the specifications, but its place is not, so the underside is plain.', 'The glass inside the lens is a simple stand-in.', 'No source gives the size of the cable. It is scaled to its round plug and drawn shorter than it is.', 'The size is with the filter ring on the camera. Side photos show that, but the data sheet does not say it.', 'The marks CE and FCC and the waste bin on the rear are left out.'],
 gaps: [
  'The manual says that an infrared remote is in the box, but it does not picture it or explain its buttons. The data sheet and the product page do not name a remote.',
  'The manual shows no picture of the pages COMMUNICATION, DNR and BLACK WHITE LV, or of the settings behind MATRIX and DETAIL. They are a plain list here.',
  'The manual says that a new camera starts at 1080p 59.94, but its picture of SETUP shows 1080p30.',
  'The manual explains PICTURE STYLE, but only one of its pictures of the main menu has that line.',
  'For many settings the manual shows no value and gives no list. Those stay empty in the copy.',
  'The manual says that Sens Up goes from x2 to x15, but does not list the shutter speeds, the iris steps or the near limits.',
  'The list of problems talks about a sync signal and a sync light. This camera has no connector for it in the photos.',
  'The practice picture only changes with NIGHT. Other settings do not change it.'],
 build: k => CVPOV(k, 'cv356')
});
}

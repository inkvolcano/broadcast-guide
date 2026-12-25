/* Marshall CV355-10X. Facts: user manual (p = printed page; two on every PDF page). Other sources are named where they are used. Shared texts: ../marshall-cv503/osd.js */
{
const T = (n, say, steps, o) => ({ n, say, steps, ...o }), M = CVPOVMENU(), TH = { t: 'Dealer page', n: 'CV355-10X at Thomann', s: 'thomannmusic.no', u: 'https://thomannmusic.no/marshall_electronics_cv355_10x.htm' }, m = (g, r, v) => 'm:' + g + ':' + r + (v ? ':' + v : '');
Guide({
 title: 'Marshall CV355-10X', maker: 'Marshall', example: 'zoom, focus, iris, output format',
 intro: 'The CV355-10X is a compact full HD camera with a built-in 10x zoom lens. It sends video over 3G-SDI and HDMI at the same time. You set it up with a joystick on the cable, or with the infrared remote from the box.',
 manual: { url: CVMAN, page: CVPAGE, name: 'Marshall CV355-10X User Manual (PDF)', date: 'copy kept by Full Compass', offset: 0, note: 'Two printed pages share every page of the PDF.' },
 sources: [{ n: 'Size, weight and lens, from the dealer Thomann', url: TH.u }, { n: 'Marshall drawing of the 12-pin plug on the cable', url: MARPIN.u }],
 dist: 27, center: [4.6, 0, 0], floor: -3.95,
 views: { main: { n: 'Camera and cable', az: 30, el: 24, d: 27 }, front: { n: 'Front', az: 0, el: 3, d: 17, t: [0, 0, 0] }, rear: { n: 'Rear', az: 180, el: 0, d: 18, t: [0, 0, 0] }, reara: { n: 'Rear, angled', az: 212, el: 20, d: 20, t: [0, 0, 0] }, right: { n: 'Side', az: 90, el: 0, d: 21, t: [0, 0, -1] }, left: { n: 'Other side', az: -90, el: 0, d: 21, t: [0, 0, -1] }, top: { n: 'Top', az: 0, el: 86, d: 21, t: [0, 0, -1] }, cable: { n: 'Cable', az: 0, el: 62, d: 15, t: [11, -3.5, 0] }, under: { n: 'Underside', az: 0, el: -84, d: 21, t: [0, 0, -1] } },
 groups: [{ id: 'cam', n: 'Camera', zoom: 12 }, { id: 'rear', n: 'Rear', zoom: 5 }, { id: 'cable', n: 'Cable in the box', zoom: 9 }],
 start: { n: 'Pick a part', what: 'Drag to turn the camera. Tap a part to read what it does. The practice joystick below also moves the joystick on this model.' },
 controls: [
  { id: 'zlens', n: '10x zoom lens', label: 'No label', g: 'cam', what: 'A zoom lens that stays on the camera. Zoom, focus and iris are controlled by the camera.', spec: [['Focal length', '4.7 to 47 mm'], ['Opening', 'F1.6 to F3.0'], ['Angle', '60 degrees wide, 6 degrees zoomed in'], ['Digital zoom', 'up to 12x more']], p: [2, 8], ref: TH, go: m('FOCUS CONTROL', 'FOCUS MODE'), k: 'zoom focus objectief scherpstellen telephoto' },
  { id: 'irfront', n: 'Window on the front', label: 'No label', g: 'cam', what: 'A dark round window beside the lens. The manual does not explain it.', p: 5, k: 'ir infrared remote receiver ontvanger' },
  { id: 'body', n: 'Case', label: 'Marshall, CV355-10X', g: 'cam', what: 'The metal case of the camera. It has a thread for a tripod on the underside.', spec: [['Size', '56 x 56 x 105 mm'], ['Weight', '360 g, or 460 g with the cable'], ['Thread', '1/4 inch']], p: 2, ref: TH, k: 'size weight maat gewicht statief tripod mount behuizing' },
  { id: 'sdi', n: '3G-SDI', label: '3G-SDI', g: 'rear', what: 'The video output, for a switcher, recorder or monitor.', spec: [['Formats', '1080p up to 60, 1080i up to 60, 720p up to 60'], ['Cable end', '75 ohm']], p: 14, go: m('SETUP', 'OUTPUT FORMAT'), k: 'video out bnc uitgang format resolution' },
  { id: 'hdmi', n: 'HDMI', label: 'HDMI', g: 'rear', what: 'A second video output, for a monitor or recorder with HDMI.', p: 5, go: m('SETUP', 'OUTPUT FORMAT'), k: 'video out monitor beeldscherm' },
  { id: 'io', n: 'I/O connector', label: 'I/O', g: 'rear', what: 'For the cable from the box. It carries power, sound, control and the joystick.', spec: MARPINS(0), use: 'The numbers are for the plug on the cable. The camera side is the mirror image.', p: 5, ref: MARPIN, warn: 'The pin drawing does not name the CV355. It is for the other Marshall cameras with this plug.', k: 'hirose 12 pin breakout pinout power audio rs485' },
  { id: 'led', n: 'Red light', label: 'No label', g: 'rear', what: 'Light on the rear of the camera. The manual does not explain it.', p: 5, k: 'led power lamp licht' },
  { id: 'irrear', n: 'Window on the rear', label: 'No label', g: 'rear', what: 'A dark round window above the connectors. The manual does not explain it.', p: 5, k: 'ir infrared remote receiver ontvanger' },
  { id: 'service', n: 'Service port', label: 'SERVICE', g: 'rear', what: 'A small USB port. The manual does not explain it.', p: 5, k: 'usb firmware update' },
  ...MARCABLE({ box: 2, joy: 5, audio: 10, com: 14 }, MARPIN, { pw: [['Uses', 'up to 4.5 W']], pref: TH })
 ],
 tasks: [
  T('Zoom in or out', 'zoom telephoto wide closer inzoomen uitzoomen dichterbij', ['Use the infrared remote from the box, or a controller on RS485.', 'Open FOCUS CONTROL to set the speed at ZOOM SPEED, from 0 to 7.', 'DZOOM adds digital zoom.'], { p: [2, 8], go: m('FOCUS CONTROL', 'ZOOM SPEED'), part: 'zlens' }),
  T('Focus the camera', 'sharp blurry out of focus autofocus scherpstellen onscherp', ['Open FOCUS CONTROL.', 'Set FOCUS MODE to AUTO.', 'Or choose MANUAL and use PUSH to focus once.'], { p: 8, go: m('FOCUS CONTROL', 'FOCUS MODE'), part: 'zlens' }),
  T('Stop the focus from hunting', 'autofocus hunting pumping lock focus scherpte vastzetten zoekt', ['Open FOCUS CONTROL.', 'Set AF MODE to ZOOM TRIG. The camera then focuses only after you zoom.', 'Or set FOCUS MODE to MANUAL.'], { p: 8, go: m('FOCUS CONTROL', 'AF MODE', 'ZOOM TRIG') }),
  T('Set the iris', 'iris aperture f-stop diafragma', ['Open AE CONTROL.', 'Set AE MODE to IRIS PRI or MANUAL.', 'Choose the opening at IRIS, from F1.6 to F16.'], { p: 7, go: m('AE CONTROL', 'IRIS') }),
  T('Show the zoom ratio in the picture', 'zoom display osd text zoomstand tonen', ['Open SPECIAL.', 'Set ZOOM MAG to ON. The ratio shows at the top left.'], { p: 13, go: m('SPECIAL', 'ZOOM MAG', 'ON') }),
  ...MARTASKS(M, { box: 2, joy: 5, exit: 16, trouble: 17, first: '1080p 30', exp: ['SHUT PRI', 'AGC PRI'], reset: ['Switch the power of the camera off and on.', 'Push the joystick up, down, up, down.', 'Then press it and hold it for 5 seconds.', 'The camera starts at 1080p 30 again.'] })
 ],
 menus: { title: 'Joystick and camera menu', intro: 'A working copy of the joystick and the menu. It is drawn as in the manual and starts with the values from its pictures.', frame: 'menu.html', tabs: MARTABS(M) },
 modelNote: 'Built to 56 by 56 by 105 mm, the size that the dealer Thomann gives, with positions measured in Marshall’s straight product photos.',
 unsure: ['No source shows the underside. Its thread is in the specifications, but its place is not, so the underside is plain.', 'The glass inside the lens is a simple stand-in.', 'No source gives the size of the cable. It is scaled to its round plug and drawn shorter than it is.', 'The marks CE and FCC and the waste bin on the rear are left out.'],
 gaps: [
  'The manual says that an infrared remote is in the box, but it does not picture it or explain its buttons.',
  'The manual shows no picture of the pages COMMUNICATION, DNR and BLACK WHITE LV. They are a plain list here.',
  'For many settings the manual shows no value and gives no list. Those stay empty in the copy.',
  'The manual says that Sens Up goes from x2 to x15, but does not list the shutter speeds, the iris steps or the near limits.',
  'The list of problems talks about a sync signal and a sync light. This camera has no connector for it in the photos.',
  'The practice picture only changes with NIGHT. Other settings do not change it.'],
 build: k => CVPOV(k, 'cv355')
});
}

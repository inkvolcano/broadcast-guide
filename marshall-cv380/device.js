/* Marshall CV380-CS. Facts: user manual (p = printed page, PDF page = printed + 1). Other sources are named where they are used. Shared texts: ../marshall-cv503/osd.js */
{
const T = (n, say, steps, o) => ({ n, say, steps, ...o }), M = CVPOVMENU(), m = (g, r, v) => 'm:' + g + ':' + r + (v ? ':' + v : '');
const MU = { t: 'Product page', n: 'Marshall CV380-CS', s: 'marshall-usa.com', u: 'https://marshall-usa.com/cameras/CV380-CS/' }, DS = { t: 'Data sheet', n: 'Marshall data sheet of the CV380-CS', s: 'la-bs.com', u: 'https://www.la-bs.com/Objets/CV380-CS_dt.pdf' };
Guide({
 title: 'Marshall CV380-CS', maker: 'Marshall', example: '4K, output format, iris, white balance',
 intro: 'The CV380-CS is a compact 4K camera for lenses with a CS mount, which you buy separately. It sends video over one 6G-SDI connector and over HDMI at the same time. You set it up with a joystick on the cable.',
 manual: { url: CVMAN, page: CVPAGE, name: 'Marshall CV380-CS User Manual (PDF)', date: 'December 2017, copy kept by Conference Room AV', offset: 1 },
 sources: [{ n: 'Marshall product page, with size and weight', url: MU.u }, { n: 'Marshall data sheet, with named photos of all connectors', url: DS.u }, { n: 'Marshall drawing of the 12-pin plug on the cable', url: MARPIN.u }],
 dist: 25, center: [4.8, 0, 0], floor: -4.43,
 views: { main: { n: 'Camera and cable', az: 28, el: 24, d: 25 }, front: { n: 'Front', az: 0, el: 4, d: 16, t: [0, 0, 0] }, rear: { n: 'Rear', az: 180, el: 0, d: 16, t: [0, 0, 0] }, reara: { n: 'Rear, angled', az: 212, el: 20, d: 17, t: [0, 0, 0] }, right: { n: 'Side', az: 90, el: 0, d: 17, t: [0, 0, 0] }, left: { n: 'Other side', az: -90, el: 0, d: 17, t: [0, 0, 0] }, top: { n: 'Top', az: 0, el: 86, d: 17, t: [0, 0, 0] }, cable: { n: 'Cable', az: 0, el: 62, d: 15, t: [11, -4, 0] }, under: { n: 'Underside', az: 0, el: -84, d: 17, t: [0, 0, 0] } },
 groups: [{ id: 'cam', n: 'Camera', zoom: 10 }, { id: 'rear', n: 'Rear', zoom: 5 }, { id: 'cable', n: 'Cable in the box', zoom: 9 }],
 start: { n: 'Pick a part', what: 'Drag to turn the camera. Tap a part to read what it does. The practice joystick below also moves the joystick on this model.' },
 controls: [
  { id: 'mount', n: 'Lens mount', label: 'No label', g: 'cam', what: 'For CS-mount and C-mount lenses. There is no lens in the box.', use: 'Take a lens that is sharp enough for 4K. Marshall names lenses of 8 to 12 megapixels.', p: 5, ref: MU, k: 'lens objectief cs c-mount adapter ring' },
  { id: 'body', n: 'Case', label: 'Marshall, CV380-CS', g: 'cam', what: 'The case of the camera, with holes for cooling.', spec: [['Size', '63 x 63 x 75.17 mm without the lens'], ['Weight', '0.55 lbs (250 g) without the lens']], ref: MU, p: 5, k: 'size weight maat gewicht behuizing ventilation holes gaatjes' },
  { id: 'thread', n: 'Tripod threads', label: 'No label', g: 'cam', what: 'A thread on the top and one on the underside, for a tripod or a bracket.', spec: [['Thread', '1/4-20']], ref: DS, p: 5, k: 'tripod mount screw statief montage' },
  { id: 'sdi', n: '6G-SDI', label: 'SDI', g: 'rear', what: 'The video output, for a switcher, recorder or monitor. It sends 6G, 3G or HD-SDI. For 4K the receiver needs 6G-SDI.', spec: [['4K', '4096 x 2160p up to 30'], ['UHD', '3840 x 2160p up to 30'], ['HD', '1080p up to 60, 1080i up to 60, 720p up to 60'], ['Cable end', '75 ohm']], p: [14, 17], ref: DS, go: m('SETUP', 'OUTPUT FORMAT'), k: 'video out bnc uitgang format resolution 4k uhd' },
  { id: 'hdmi', n: 'HDMI', label: 'HDMI', g: 'rear', what: 'A second video output, for a monitor or recorder with HDMI. Both outputs work at the same time.', spec: [['Type', 'HDMI 1.4']], p: 5, ref: DS, go: m('SETUP', 'OUTPUT FORMAT'), k: 'video out monitor beeldscherm' },
  { id: 'io', n: 'I/O connector', label: 'I/O', g: 'rear', what: 'For the cable from the box. It carries power, sound, control and the joystick.', p: 5, ref: DS, warn: 'Marshall has a pin drawing of its own for the 4K cameras. It could not be opened, so the pins are not listed here.', k: 'hirose 12 pin breakout pinout power audio rs485' },
  { id: 'led', n: 'Power light', label: 'POWER', g: 'rear', what: 'Red light for the power.', p: 5, ref: DS, k: 'led power lamp licht' },
  { id: 'service', n: 'Service port', label: 'SERVCE', g: 'rear', what: 'For new firmware. The label on the camera is spelled SERVCE.', p: 5, ref: DS, k: 'usb firmware update service' },
  { id: 'iris', n: 'Iris connector', label: 'IRIS', g: 'rear', what: 'For the cable of a lens with a DC iris. The camera opens and closes the iris by itself.', warn: 'You can not set a DC iris by hand.', p: 8, ref: DS, go: m('AE CONTROL', 'LENS MODE'), k: 'dc iris lens diafragma auto iris' },
  { id: 'audio2', n: 'Yellow audio input', label: 'No label', g: 'cable', what: 'One of the two sound inputs on the cable. The manual names them MIC IN and LINE IN.', warn: 'No source tells whether the yellow or the black one is the microphone input. Look at the labels on your cable.', p: [5, 10], go: m('AUDIO', 'MIC', 'MIC'), k: 'microphone mic line in sound jack geluid microfoon geel' },
  ...MARCABLE({ box: 5, joy: 5, audio: 10, com: 14 }, { ...DS }, { pw: [['Works with', '7 to 15 V'], ['Uses', '9.6 W']], pref: MU, plab: 'No label', over: {
   cable: { what: 'Connects power, sound and control to the camera.' }, power: { what: 'For a 12 V power supply.' }, rs485: { label: 'No label' },
   audio: { n: 'Black audio input', label: 'No label', what: 'One of the two sound inputs on the cable. The manual names them MIC IN and LINE IN.', warn: 'No source tells whether the black or the yellow one is the microphone input. Look at the labels on your cable.', spec: [['Power for a microphone', '1.7 V, up to 3 mA, only with MIC']], go: m('AUDIO', 'MIC', 'MIC') } } })
 ],
 tasks: [
  T('Send 4K video', 'uhd 2160p ultra hd 4096 3840 resolution', ['Open SETUP and go to OUTPUT FORMAT.', 'Choose 4096x2160p or 3840x2160p. The highest is 30 frames per second.', 'Use an SDI input with 6G, or HDMI.'], { p: 14, go: m('SETUP', 'OUTPUT FORMAT', '4096x2160p 30'), part: 'sdi' }),
  T('Use a lens with a DC iris', 'iris lens diafragma auto', ['Connect the lens cable to IRIS on the rear.', 'Open AE CONTROL and set LENS MODE to match the place.', 'The camera sets the iris by itself.'], { p: 8, go: m('AE CONTROL', 'LENS MODE'), part: 'iris' }),
  ...MARTASKS(M, { box: 0, joy: 5, exit: 16, trouble: 17, rp: 15, pal: 0, first1: 'You can choose 4K, UHD, 1080p, 1080i and 720p.', exp: ['SHUT FIX', 'AGC FIX'], reset: ['Switch the power of the camera off and on.', 'Push the joystick up, down, up, down.', 'Then press it and hold it for 5 seconds.', 'The camera starts at 1080p 30 again.'] })
 ],
 menus: { title: 'Joystick and camera menu', intro: 'A working copy of the joystick and the menu. It is drawn as in the manual and starts with the values from its pictures.', frame: 'menu.html', tabs: MARTABS(M) },
 modelNote: 'Built to 63 by 63 by 75.17 mm, the size on Marshall’s product page, with positions measured in Marshall’s product photos.',
 unsure: ['No source shows the underside. Its thread is in the data sheet; the rest is plain.', 'The inside of the lens opening is a simple stand-in.', 'No source gives the size of the cable. It is scaled to its round plug and drawn shorter than it is. The colours come from a small photo on Marshall’s site.'],
 gaps: [
  'The pictures of the main menu show values such as AUTO, OFF and ON> behind some lines, and they differ from page to page. The copy shows > there.',
  'The manual shows no picture of the pages COMMUNICATION and DNR, or of the settings behind MATRIX and DETAIL. They are a plain list here.',
  'The manual lists BLACK BALANCE with AUTO and MANUAL, and AUTO EDGE, but its pictures of the menu do not have them.',
  'The manual names the frame rate 29.94 for 4K. The data sheet and the camera family have 29.97, so the copy has that.',
  'The list of problems talks about a sync signal and a sync light. This camera has no connector for it.',
  'For many settings the manual shows one value and gives no list. Those do not change in the copy.',
  'The practice picture only changes with NIGHT. Other settings do not change it.'],
 build: k => CVPOV(k, 'cv380')
});
}

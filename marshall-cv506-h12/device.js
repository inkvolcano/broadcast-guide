/* Marshall CV506-H12. Facts: user manual (p = printed page, PDF page = printed + 1). Other sources are named where they are used. Shared texts: ../marshall-cv503/osd.js */
{
const T = (n, say, steps, o) => ({ n, say, steps, ...o }), M = CVPOVMENU(), m = (g, r, v) => 'm:' + g + ':' + r + (v ? ':' + v : '');
const DS = { t: 'Data sheet', n: 'Marshall data sheet of the CV506-H12', s: 'la-bs.com', u: 'https://www.la-bs.com/Objets/CV506-H12_dt.pdf' }, D5 = { t: 'Data sheet', n: 'Marshall data sheet of the CV506', s: 'videoexpert.eu', u: 'https://www.videoexpert.eu/f/docs/cameras/CV506-Cutsheet.pdf' };
const jack = x => ({ g: 'cable', p: [4, 8], k: 'microphone mic line in sound jack geluid microfoon audio trs', ...x });
const drop = ['Reset without a picture', 'Lower the gain, less noise', 'Set the shutter speed', 'Reduce noise in low light', 'Stop flicker from lamps', 'Connect a microphone', 'No picture', 'Change the output format'];
Guide({
 title: 'Marshall CV506-H12', maker: 'Marshall', example: '120 frames, slow motion, gain, joystick',
 intro: 'The CV506-H12 is a miniature high-speed camera. It sends up to 120 frames per second over HDMI, for slow motion. The small lens can be exchanged. You set the camera up with a joystick on the cable.',
 manual: { url: CVMAN, page: CVPAGE, name: 'Marshall CV506-H12 User Manual (PDF)', date: 'copy kept by Full Compass', offset: 1 },
 sources: [{ n: 'Marshall data sheet, with named photos of all connectors', url: DS.u }, { n: 'Marshall data sheet of the CV506, with the size drawing of this case', url: D5.u }],
 dist: 24, center: [4.2, 0, 0], floor: -3.98,
 views: { main: { n: 'Camera and cable', az: 28, el: 24, d: 24 }, front: { n: 'Front', az: 0, el: 4, d: 14, t: [0, 0, 0] }, rear: { n: 'Rear', az: 180, el: 0, d: 14, t: [0, 0, 0] }, reara: { n: 'Rear, angled', az: 212, el: 20, d: 15, t: [0, 0, 0] }, right: { n: 'Side', az: 90, el: 0, d: 14, t: [0, 0, 0] }, left: { n: 'Other side', az: -90, el: 0, d: 14, t: [0, 0, 0] }, cable: { n: 'Cable', az: 0, el: 62, d: 15, t: [11, -3.5, 0] }, under: { n: 'Underside', az: 0, el: -84, d: 14, t: [0, 0, 0] } },
 groups: [{ id: 'cam', n: 'Camera', zoom: 9 }, { id: 'rear', n: 'Rear', zoom: 5 }, { id: 'cable', n: 'Cable', zoom: 9 }],
 start: { n: 'Pick a part', what: 'Drag to turn the camera. Tap a part to read what it does. The practice joystick below also moves the joystick on this model.' },
 controls: [
  { id: 'lens', n: 'Lens', label: 'No label', g: 'cam', what: 'A small lens with M12 thread. You can exchange it for another M12 lens.', spec: [['Lens in the box', '3.6 mm, 72 degrees wide']], p: 14, ref: DS, k: 'focus scherpstellen objectief wide angle m12' },
  { id: 'nut', n: 'Ring behind the lens', label: 'No label', g: 'cam', what: 'A ribbed ring around the thread of the lens. The manual and the data sheet of this camera do not explain it.', ref: DS, k: 'lock ring nut lens focus borgring' },
  { id: 'body', n: 'Case', label: 'Marshall, CV506-H12', g: 'cam', what: 'The case of the camera. Inside is a 1/2.8 inch sensor of 2 megapixels.', spec: [['Size', 'Case of the CV506: 44 mm wide, 47 mm high with the foot, 55.45 mm deep without the lens']], ref: D5, p: 4, k: 'size housing maat behuizing sensor' },
  { id: 'foot', n: 'Mounting foot', label: 'No label', g: 'cam', what: 'Screw thread for a tripod or a bracket.', spec: [['Thread', '1/4-20']], ref: DS, k: 'tripod mount screw statief montage' },
  { id: 'hdmi', n: 'HDMI', label: 'HDMI', g: 'rear', what: 'The only video output of the camera, a full-size HDMI connector. The device at the other end must take the frame rate that you choose.', spec: [['1080p', '120, 100, 60, 59.94, 50, 30, 29.97, 25, 24, 23.98'], ['1080i', '60, 59.94, 50'], ['720p', '120, 100, 60, 59.94, 50']], p: [4, 11], ref: DS, go: m('SETUP', 'OUTPUT FORMAT'), k: 'video out monitor beeldscherm uitgang high speed 120 fps' },
  { id: 'io', n: 'I/O connector', label: 'I/O', g: 'rear', what: 'For the cable with power, sound, control and the joystick.', p: 4, ref: DS, k: 'hirose 12 pin breakout power audio rs485' },
  { id: 'led', n: 'Power light', label: 'No label', g: 'rear', what: 'Red light for the power. The drawing in the manual has the text POWER above it.', p: 4, ref: DS, k: 'led power lamp licht' },
  jack({ id: 'audio', n: 'Audio input, first plug', label: 'MIC IN or LINE IN', what: 'One of the two sound inputs on the cable. The manual names them MIC IN and LINE IN.', warn: 'No source shows the plugs in colour or their order from close by. Look at the labels on your cable.', go: m('AUDIO', 'MIC LINE', 'MIC') }),
  jack({ id: 'audio2', n: 'Audio input, second plug', label: 'MIC IN or LINE IN', what: 'The other sound input on the cable. MIC IN is for a microphone and LINE IN for other sound sources.', warn: 'No source shows the plugs in colour or their order from close by. Look at the labels on your cable.', go: m('AUDIO', 'MIC LINE', 'LINE') }),
  ...MARCABLE({ box: 4, joy: 4, audio: 8, com: 11 }, DS, { pref: DS, over: {
   cable: { what: 'Connects power, sound and control to the camera.' }, ioplug: { what: 'The round plug goes into I/O on the camera.', k: 'hirose plug stekker' }, power: { what: 'For a 12 V power supply.' }, rs485: { spec: [['Speed', '2400 to 38400 baud'], ['Camera number', '0 to 7']] } } }).filter(c => c.id != 'audio')
 ],
 tasks: [
  T('Film in slow motion at 120 frames', 'high speed slow motion 120 fps 100 fps slowmotion vertraagd frame rate', ['Open SETUP and go to OUTPUT FORMAT.', 'Choose 1080p 120 or 1080p 100. 720p has them too.', 'The device on HDMI must take this frame rate.'], { p: 11, go: m('SETUP', 'OUTPUT FORMAT', '1080p 120'), part: 'hdmi' }),
  T('Change the output format', 'resolution frame rate 1080p 1080i 720p 25 50 60 resolutie beeldformaat', ['Open SETUP in the menu.', 'Go to OUTPUT FORMAT and push left or right.'], { p: 11, go: m('SETUP', 'OUTPUT FORMAT'), part: 'hdmi' }),
  T('Lower the gain, less noise', 'gain agc noise grain ruis versterking iso', ['Open AE CONTROL.', 'In AUTO, choose a lower AGC MAX.', 'Or set MODE to AGC FIX or MANUAL and choose the gain at AGC.'], { p: 6, go: m('AE CONTROL', 'AGC MAX') }),
  T('Set the shutter speed', 'shutter speed sluitertijd motion blur', ['Open AE CONTROL.', 'Set MODE to SHUT FIX or MANUAL.', 'Choose the speed at SHUTTER, from 1/30 to 1/10000.'], { p: 6, go: m('AE CONTROL', 'SHUTTER') }),
  T('Stop flicker from lamps', 'flicker 50hz 60hz banding led light knipperen', ['Open AE CONTROL and set FLK CONTROL.', 'Or open SPECIAL and use FLICKER DETECT.', 'Do not point the camera at the sun or at a light source.'], { p: [6, 10, 14], go: m('AE CONTROL', 'FLK CONTROL') }),
  T('Reduce noise in low light', 'dnr noise reduction dark ruisonderdrukking', ['Open IMAGE CONTROL, then DNR.', 'Choose LOW, MIDDLE or HIGH at DNR LEVEL.'], { p: 9, go: m('DNR', 'DNR LEVEL') }),
  T('Connect a microphone', 'audio sound input mic line geluid microfoon', ['Connect it to MIC IN on the cable.', 'Open AUDIO and set MIC LINE to MIC. Use LINE for other sound sources.', 'Change AUDIO LEVEL.'], { p: [4, 8], go: m('AUDIO', 'MIC LINE', 'MIC'), part: 'audio' }),
  T('Focus the picture', 'sharp blurry out of focus scherpstellen onscherp lens', ['Clean the glass of the lens with a soft, dry cloth.', 'Focus the lens until the picture is sharp.'], { p: 14, part: 'lens' }),
  ...MARTASKS(M, { box: 0, joy: 4, exit: 13, trouble: 14, rp: 12, pal: 0, wb: 'AUTO or ATW', first1: '', exp: ['SHUT FIX', 'AGC FIX'], reset: [''] }).filter(t => !drop.includes(t.n)),
  T('Reset the camera', 'factory reset default fabrieksinstellingen', ['Open RESET.', 'Set RESET MODE to FACTORY.', 'Choose RESET.'], { p: 12, go: m('RESET', 'RESET MODE', 'FACTORY') }),
  T('No picture', 'black screen no signal geen beeld zwart', ['Check that all devices are on.', 'Check the voltage and that the power supply gives enough current.', 'Check the video cables.', 'Check that the monitor is set up correctly.'], { p: 14, part: 'hdmi' })
 ],
 menus: { title: 'Joystick and camera menu', intro: 'A working copy of the joystick and the menu. It is drawn as in the manual and starts with the values from its pictures.', frame: 'menu.html', tabs: MARTABS(M) },
 modelNote: 'Built after the side and rear photos in Marshall’s data sheet of the CV506-H12, to the size drawing of the CV506, which has the same case in the photos.',
 unsure: ['There are two looks of this camera. The model follows the data sheet of 2018. The manual draws the text I/O above the connector and POWER above the light, and dealers also have photos of a camera with a large Marshall on the side.', 'No source gives the size of the CV506-H12 itself.', 'No source shows the other side of this camera. It has the same texts as the side in the photo here.', 'The manual has only a small line drawing of the cable. Its shape and colours follow a photo of the CV503 cable, and both sound plugs are plain black.', 'The glass inside the lens is a simple stand-in.'],
 gaps: [
  'The pictures of the main menu show values such as AUTO, OFF and ON> behind some lines, and they differ from page to page. The copy shows > there.',
  'The list of menus on page 2 has no IRIS FIX, IRIS SPEED and LENS MODE. The text on page 6 has them, for lenses with a DC iris. This camera has no connector for such a lens in the photos.',
  'The manual shows no picture of the pages COMMUNICATION and DNR. They are a plain list here.',
  'The manual names an AUTO mode for DAY/NIGHT in one sentence, but explains only DAY and NIGHT.',
  'The list of problems talks about a sync signal and a sync light. This camera has no connector for it in the photos.',
  'For many settings the manual shows one value and gives no list. Those do not change in the copy.',
  'The practice picture only changes with NIGHT. Other settings do not change it.'],
 build: k => CVPOV(k, 'cv506-h12')
});
}

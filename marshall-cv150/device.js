/* Marshall CV150-MB/M, CV150-CSB/CS and CV200-MB/M. Facts: the operation manual (p = page) and, with a ref, Marshall's product pages and B&H for sizes and power. */
{
const T = (n, say, steps, p, go, part) => ({ n, say, steps, p, ...(go ? { go } : {}), ...(part ? { part } : {}) }), M = CVPOVMENU(), m = (g, r, v) => 'm:' + g + ':' + r + (v ? ':' + v : '');
const P150 = { t: 'Product page', n: 'Marshall CV150 product page', s: 'marshall-usa.com', u: 'https://marshall-usa.com/discontinued/cameras/CV150-MB-micro-POV-Camera.php' }, P200 = { t: 'Product page', n: 'Marshall CV200 product page', s: 'marshall-usa.com', u: 'https://marshall-usa.com/discontinued/cameras/CV200-MB-FullHD-Lipstick-POV-Camera.php' }, B150 = { t: 'Specifications', n: 'CV150-M specifications at B&H', s: 'bhphotovideo.com', u: 'https://www.bhphotovideo.com/c/product/1131827-REG/marshall_electronics_cv150_m_micro_2_mp.html' };
const info = id => { const L = id == 'cv200', CS = id == 'cv150cs', N = L ? 'CV200' : 'CV150', q = L ? P200 : P150, spec = L ? P200 : B150, yes = c => c;
 return {
 title: 'Marshall CV150 and CV200', maker: 'Marshall', example: 'menu, output format, shutter, focus',
 intro: L ? 'The CV200 is a full HD camera the size of a lipstick, in a weatherproof case. It sends HD-SDI or 3G-SDI video through a fixed cable. A joystick at the end of the cable works the menu.' : `The CV150 is a full HD camera of only 23 mm wide. It sends HD-SDI or 3G-SDI video through a fixed cable. ${CS ? 'This version takes CS-mount lenses, which you buy separately.' : 'This version has a small M12 lens, which you can exchange.'}`,
 manual: { url: CVMAN, page: CVPAGE, name: 'Marshall CV200-MB/M, CV150-MB/M, CV150-CSB/CS Operation Manual (PDF)', date: '29 January 2015', offset: 0, note: 'One manual for all these cameras. If the page does not open, Full Compass keeps a copy.' },
 sources: [{ n: 'Copy of the manual at Full Compass (PDF)', url: 'https://www.fullcompass.com/common/files/26233-CV150MiniCameraManual.pdf' }, { n: q.n + ', with lens, formats and connectors', url: q.u }, ...(L ? [] : [{ n: B150.n + ', with size, weight and power', url: B150.u }])],
 dist: 26, center: [4.4, -.7, 0], floor: L ? -1.19 : CS ? -1.92 : -2.06,
 views: { main: { n: 'Camera and cable', az: 24, el: 32, d: L ? 26 : 22 }, cam: { n: 'Camera', az: 40, el: 16, d: 14, t: [0, -.3, .4] }, front: { n: 'Front', az: 0, el: 4, d: 10, t: [0, -.2, 0] }, side: { n: 'Side', az: -90, el: 4, d: 14, t: [0, -.2, .6] }, rear: { n: 'Rear, angled', az: 212, el: 22, d: 13, t: [0, 0, -1.5] }, cable: { n: 'Plugs', az: 14, el: 42, d: L ? 17 : 14, t: [L ? 7.2 : 5.9, L ? -.8 : -1.6, L ? 4.6 : 4] }, top: { n: 'Top', az: 0, el: 86, d: 25 } },
 groups: [{ id: 'cam', n: 'Camera', zoom: 9 }, { id: 'cable', n: 'Cable', zoom: 9 }],
 start: { n: 'Pick a part', what: 'Drag to turn the camera. Tap a part to read what it does. The practice joystick below also moves the joystick on this model.' },
 controls: [
  CS && { id: 'mount', n: 'CS lens mount', label: 'No label', g: 'cam', what: 'Screw a CS-mount lens on here. Marshall sells lenses of 4, 6, 8 and 12 mm for it.', ref: q, k: 'lens objectief cs mount vatting' },
  CS && { id: 'sensor', n: 'Image sensor', label: 'No label', g: 'cam', what: 'Turns the light into video. Keep a lens on the camera, and clean it only with a lens blower or lens tissue.', spec: [['Size', '1/3 inch CMOS'], ['Pixels', '2.1 megapixels'], ['Lowest light', '0.1 lux']], p: [3, 5], k: 'chip cmos dust stof' },
  !CS && { id: 'lens', n: 'Lens', label: L ? 'No label' : '3.7mm', g: 'cam', what: L ? 'A small lens with M12 thread behind the glass of the cap. You can exchange it for another M12 lens.' : 'A small lens with M12 thread. You can exchange it for another M12 lens.', spec: [['Lens in the box', (L ? '3.6' : '3.7') + ' mm'], ['Sensor', '1/3 inch CMOS, 2.1 megapixels'], ['Lowest light', '0.1 lux']], p: 5, ref: q, k: 'objectief wide angle m12 focus' },
  L && { id: 'cap', n: 'Front cap', label: 'No label', g: 'cam', what: 'Protects the lens from water. Marshall sold a new cap separately (CV200-GLSTIP).', ref: q, k: 'ip67 waterproof kap dop glass glas' },
  { id: 'body', n: 'Case', label: 'No label', g: 'cam', what: L ? 'A round, weatherproof case, rated IP67.' : 'A small square case. Keep it away from rain and water.', spec: L ? [['Size', '60 mm long, 19 mm round'], ['Weight', '22 g'], ['Temperature', '-10 to 50 °C']] : [['Size', '23 x 23 x 37 mm'], ['Weight', '45 g'], ['Temperature', '-5 to 50 °C']], ...(L ? {} : { p: 3 }), ref: spec, k: 'size weight waterproof maat gewicht behuizing water rain regen' },
  L && { id: 'thread', n: 'Mounting thread', label: 'No label', g: 'cam', what: 'The thread for a mount or a stand. Marshall shows it on mounts with a 1/4 inch screw (1/4"-20).', ref: q, k: 'tripod screw statief mount clamp' },
  id == 'cv150' && { id: 'bracket', n: 'Bracket', label: 'No label', g: 'cam', what: 'Holds the camera. The manual shows it on its cover, but does not describe it.', p: 1, k: 'mount stand beugel statief' },
  { id: 'joystick', n: 'Joystick', label: L ? 'U, D, L, R' : 'No label', g: L ? 'cable' : 'cam', what: `Works the menu of the camera. Hold it for 3 seconds to start the menu. Up and down choose a line. Left and right change the value.${L ? ' The letters stand for up, down, left and right.' : ' It is on the back of the camera.'}`, p: 6, ...(L ? {} : { ref: B150 }), go: 'k:hold', try: [['Hold', 'hold'], ['Press', 'set'], ['Up', 'up'], ['Down', 'down'], ['Left', 'left'], ['Right', 'right']], k: 'osd menu button knop' },
  { id: 'cable', n: 'Fixed cable', label: 'No label', g: 'cable', what: 'Carries video and power. It is part of the camera.', ref: L ? P200 : B150, k: 'kabel' },
  !L && { id: 'sdi', n: '3G/HD-SDI output', label: 'No label', g: 'cable', what: 'The video output, for a switcher, recorder or monitor. Use 75 ohm cable, up to 100 m of type 5C-HFBT.', spec: [['MB and CSB models', '59.94 and 29.97 frames'], ['M and CS models', '60, 50, 30 and 25 frames'], ['Standard', 'SMPTE 292M']], p: [5, 11], go: m('SYSTEM', 'FRAME RATE'), k: 'video out bnc uitgang format resolution' },
  L && { id: 'bncy', n: 'BNC, yellow sleeve', label: 'No label', g: 'cable', what: 'One of the two video outputs. One is HD-SDI or 3G-SDI, the other is analog video (CVBS). The manual does not say which plug is which.', spec: [['MB model', '59.94 and 29.97 frames'], ['M model', '60, 50, 30 and 25 frames'], ['SDI cable', '75 ohm, up to 100 m of type 5C-HFBT'], ['CVBS', '1.0 Vp-p, NTSC or PAL']], p: [5, 11], ref: P200, go: m('SYSTEM', 'CVBS'), k: 'video out sdi cvbs composite uitgang format resolution' },
  L && { id: 'bncb', n: 'BNC, black sleeve', label: 'No label', g: 'cable', what: 'One of the two video outputs. One is HD-SDI or 3G-SDI, the other is analog video (CVBS). The manual does not say which plug is which.', p: 5, ref: P200, go: m('SYSTEM', 'FRAME RATE'), k: 'video out sdi cvbs composite uitgang format resolution' },
  { id: 'power', n: '12 V power', label: 'No label', g: 'cable', what: 'The red plug is for a 12 V power supply.', spec: L ? [['Voltage', '12 V DC']] : [['Voltage', '12 V DC (7 to 15 V)']], ref: spec, k: 'adapter 12v voeding stroom psu' }
 ].filter(yes),
 tasks: [
  T('Open the menu', 'osd settings instellingen joystick', ['Hold the joystick for 3 seconds.', 'Push up or down to choose a line, left or right to change it.', 'Press on a line with an arrow to open more settings.'], 6, 'k:hold', 'joystick'),
  T('Change the output format', 'resolution frame rate 1080p 1080i 720p 60 59.94 resolutie beeldformaat', ['Open SYSTEM, then FRAME RATE.', `The MB${L ? '' : ' and CSB'} model${L ? '' : 's'} offer${L ? 's' : ''} 29.97 and 59.94 frames. The M${L ? '' : ' and CS'} model${L ? '' : 's'} offer${L ? 's' : ''} 30 and 60.`], [5, 10], m('SYSTEM', 'FRAME RATE')),
  T('Focus the lens', 'sharp blurry scherpstellen onscherp', ['Set FOCUS ADJUST to ON in the main menu. It is a help for focusing, which the manual hardly explains.'], 7, m('MENU', 'FOCUS ADJUST', 'ON')),
  T('Lower the gain, less noise', 'gain agc noise grain ruis versterking iso', ['Open EXPOSUER.', 'Lower AGC.'], 7, m('EXPOSUER', 'AGC')),
  T('Picture too dark or too bright', 'exposure brightness level helderheid belichting te donker te licht', ['Open EXPOSUER.', 'Change BRIGHTNESS.'], 7, m('EXPOSUER', 'BRIGHTNESS')),
  T('Set the shutter speed', 'shutter speed sluitertijd motion blur', ['Open EXPOSUER.', 'Set SUTTER to MANUAL.', 'Choose the SPEED, from 1/30 to 1/30000.'], 7, m('EXPOSUER', 'SPEED')),
  T('Stop flicker from lamps', 'flicker banding led light knipperen', ['Open EXPOSUER.', 'Set SUTTER to FLICKER.'], 7, m('EXPOSUER', 'SUTTER', 'FLICKER')),
  T('Brighter picture in the dark', 'slow shutter low light sens-up donker nacht', ['Open EXPOSUER.', 'Set SENS-UP to a value from 2X to 32X.'], 7, m('EXPOSUER', 'SENS-UP')),
  T('Set the white balance', 'colour wrong blue yellow kleur witbalans', ['Open COLOR, then AWB.', 'Choose AUTO, or AUTOext for special lamps.', 'Or choose MANUAL and set C-TEMP, R-GAIN and B-GAIN.'], 9, m('COLOR', 'AWB', 'MANUAL')),
  T('Black and white picture', 'monochrome night zwart wit nacht', ['Open DAY & NIGHT.', 'Set MODE to B&W.'], 9, m('DAY & NIGHT', 'MODE', 'B&W')),
  T('Bright window behind the subject', 'backlight blc wdr contrast tegenlicht', ['Set BACKLIGHT to BLC or WDR in the main menu.', 'Press to open the settings.'], 7, m('MENU', 'BACKLIGHT', 'WDR')),
  T('Cover very bright spots', 'hlc highlight mask lamp koplampen', ['Set BACKLIGHT to HLC in the main menu.', 'Press to set the level and the colour.'], 7, m('MENU', 'BACKLIGHT', 'HLC')),
  T('Turn or mirror the picture', 'flip rotate upside down mirror ondersteboven spiegelen omdraaien', ['Open IMAGE.', 'Use MIRROR for left and right, and FLIP for top and bottom.'], 9, m('IMAGE', 'FLIP')),
  T('Sharper picture', 'detail sharpness scherpte', ['Open IMAGE.', 'Change SHARPNESS.'], 9, m('IMAGE', 'SHARPNESS')),
  T('More or less colour', 'saturation colour gain kleur verzadiging', ['Open COLOR.', 'Change COLOR GAIN.'], 9, m('COLOR', 'COLOR GAIN')),
  T('Zoom in', 'digital zoom inzoomen', ['Open IMAGE.', 'Change D-ZOOM, up to 16 times. This is digital zoom.'], 9, m('IMAGE', 'D-ZOOM')),
  T('Reduce noise in low light', 'dnr noise reduction ruisonderdrukking', ['Set DNR to LOW, MIDDLE or HIGH in the main menu.'], 9, m('MENU', 'DNR')),
  T('Clearer picture in fog', 'defog mist haze', ['Open IMAGE.', 'Set DEFOG to ON.'], 9, m('IMAGE', 'DEFOG', 'ON')),
  T('Steady a shaking picture', 'stabilizer vibration shake trillen stabilisatie', ['Set DIS to ON in the main menu and press.', 'Choose RANGE. A bigger range zooms in more.'], 8, m('MENU', 'DIS', 'ON')),
  T('Hide a part of the picture', 'privacy mask cover verbergen masker', ['Open IMAGE, then PRIVACY.', 'Set BOX or POLYGON to ON and press.', 'Choose a mask at ZONE NUM and set ZONE DISP to ON.'], [8, 9], m('PRIVACY', 'BOX', 'ON')),
  T('Show color bars', 'test pattern bars kleurenbalk testbeeld', ['Open SYSTEM.', 'Set COLOR BAR to ON.'], 10, m('SYSTEM', 'COLOR BAR', 'ON')),
  T('Set the video range', 'full legal range levels illegal niveaus', ['Open SYSTEM, then IMAGE RANGE.', 'Choose FULL or COMP, or USER for your own offset.'], 10, m('SYSTEM', 'IMAGE RANGE')),
  ...(L ? [T('Use the analog video output', 'composite cvbs analoog', ['Open SYSTEM.', 'Set CVBS to ON.'], 10, m('SYSTEM', 'CVBS', 'ON'))] : []),
  T('Change the menu language', 'language english chinese korean japanese taal', ['Open SYSTEM.', 'Change LANGUAGE.'], 10, m('SYSTEM', 'LANGUAGE')),
  T('Give the camera a name', 'title label camera naam', ['Open SYSTEM, then CAM TITLE.', 'Push up or down for the character, left or right for the place.'], 10, m('SYSTEM', 'CAM TITLE')),
  T('Go back to the factory settings', 'factory reset default fabrieksinstellingen', ['Open SYSTEM.', 'Choose RESET.'], 10, m('SYSTEM', 'RESET')),
  T('No picture, or a blue or black screen', 'black screen no signal geen beeld zwart blauw', ['Check the SDI plug and cable.', 'Check that the monitor or switcher accepts the output format of the camera. Some monitors do not show 1080p/60 or 1080i/60.', 'Use a cable that is good enough for HD.'], 11, 0, L ? 'bncb' : 'sdi'),
  T('Lines, dropouts or a bad picture over SDI', 'interference stripes storing strepen 75 ohm', ['Use 75 ohm cable, plugs and adapters.', 'Keep to 100 m or less with 5C-HFBT cable.', 'Try another cable and check the plugs.'], 11, 0, L ? 'bncb' : 'sdi'),
  T('Smoke, noise or a strange smell', 'burning smell fire rook geur brand safety', ['Stop using the camera and unplug the power at once.', 'Contact Marshall.'], 3, 0, 'power')
 ],
 menus: { title: 'Joystick and camera menu', intro: 'A working copy of the menu. The manual pictures only the main menu, without values. The other pages are lists there, so this copy shows them as plain lists with the factory settings.', frame: 'menu.html', tabs: MARTABS(M) },
 modelNote: 'Built to the published size, with all proportions measured in Marshall’s product photos.',
 unsure: [...(L ? ['The size of the joystick box and the plugs is not published. They are scaled to the camera in the photo.'] : ['The photos show the back of the camera only from the side. They show that something sticks out there and at what height, so the joystick and the small knob above it are drawn in the middle.', 'The size of the cable and the plugs is not published. They are scaled to the camera in the photos.']), 'The cable is drawn much shorter than it is. Its length is not published.', CS ? 'The sensor in the opening is a simple stand-in.' : 'The lens glass is a simple stand-in.'],
 gaps: [
  'The manual says both that you press the joystick for the menu and that you hold it for 3 seconds. This copy uses the hold.',
  'The line COLOR is in the lists of the manual, but not in its picture of the main menu.',
  'The features in the manual name genlock, but there is no menu line and no connector for it.',
  'The manual names remote control over RS-232 as an option, and does not say how to connect it.',
  'Page 5 lists 50 and 25 frames, but the list of FRAME RATE on page 10 has only the choices for 59.94 and 60.',
  ...(L ? ['The manual advises -5 to 50 °C, and the product page -10 to 50 °C.'] : ['Page 5 names an analog output (CVBS). The CV150 has no plug for it in the photos.', 'Marshall also had a CV150-PH with a pinhole lens of 4.3 mm. The manual does not name it.']),
  'The practice picture does not change with the settings, except for black and white.'],
 build: k => CVMINI(k, id)
}; };
Guide({ ...info('cv150'), models: [['cv150', 'CV150 (M12 lens)'], ['cv150cs', 'CV150 (CS mount)'], ['cv200', 'CV200']].map(([id, n]) => ({ id, n, over: info(id) })) });
}

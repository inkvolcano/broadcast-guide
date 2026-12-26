/* Facts of the Marshall CV355-30X-NDI: user manual (p = printed page); with a ref, Marshall's product page. */
{
const I = (n, go, p, w) => ({ n, go, p, w }), T = (n, say, steps, x) => ({ n, say, steps, ...x });
const PP = { t: 'Product page', n: 'Marshall CV355-30X-NDI', s: 'marshall-usa.com', u: 'https://marshall-usa.com/cameras/CV355-30X-NDI/' };
Guide({
 title: 'Marshall CV355-30X-NDI', maker: 'Marshall',
 intro: 'An HD camera with a 25 times zoom lens for a fixed place. It sends video over the network with NDI|HX, and over 3G-SDI and HDMI at the same time. It has no buttons: you set it up on its web page. Turn the 3D model, tap a part to read what it does, or practise with the web page below.',
 example: 'NDI, resolution, presets, tally',
 manual: { url: NDIDOC.url, name: 'Marshall CV355-30X-NDI User Manual, English (PDF)', date: 'version 1.2, for firmware 0.43', page: NDIDOC.page, note: 'Page numbers are the ones printed in the manual. Each page of the PDF shows two printed pages, and the link opens the right one. Marshall’s site sometimes shows a waiting page first.' },
 sources: [{ n: 'Marshall, product page of the CV355-30X-NDI: lens, sensor, power', url: PP.u }, { n: 'Marshall product photos at the dealer Markertek', url: 'https://www.markertek.com/product/mar-cv355-30xndi/marshall-cv355-30x-ndi-compact-30x-zoom-8-5mp-camera-3g-ndi-hdmi' }],
 dist: 25, center: [0, 0, 0], floor: -2.51,
 views: { main: { n: 'Camera', az: 32, el: 16, d: 25 }, front: { n: 'Front', az: 0, el: 0, d: 20 }, side: { n: 'Side', az: 90, el: 0, d: 25 }, rear: { n: 'Connections', az: 180, el: 0, d: 19 }, reara: { n: 'Rear, angled', az: 212, el: 20, d: 25 }, top: { n: 'Top', az: 90, el: 85, d: 25 }, under: { n: 'Underside', az: 90, el: -85, d: 25 } },
 groups: [{ id: 'cam', n: 'Camera', zoom: 12 }, { id: 'rear', n: 'Picture, sound and network', zoom: 5 }, { id: 'rear2', n: 'Control and power', zoom: 5 }, { id: 'under', n: 'Mounting', zoom: 6 }],
 controls: [
  { id: 'lens', n: 'Lens', label: 'No label', g: 'cam', what: 'The lens with 25 times optical zoom.', spec: [['Focal length', '4.8 to 120.5 mm'], ['View, horizontal', '68 to 3.5 degrees'], ['Closest distance', '1.5 m'], ['Sensor', '1/2.5 inch CMOS, 8 million pixels']], note: 'The name says 30X, but the manual and the product page give a 25 times zoom.', use: 'You zoom on the web page or with a control panel. The camera has no zoom button.', p: [6, 15], ref: PP, go: 'web:zm', k: 'zoom iris focus objectief wide tele' },
  { id: 'tally', n: 'Tally light', label: 'No label', g: 'cam', what: 'Shows the tally state of the camera, for example that it is on air. A VISCA command switches it on, at half or full brightness, or off.', spec: [['Command', '8x 01 7E 01 0A 01 0p FF'], ['p = 0', 'Off'], ['p = 4', 'On, half brightness'], ['p = 5', 'On, full brightness']], p: [6, 7], k: 'on air red light rood lampje live' },
  { id: 'body', n: 'Housing', label: 'CV355-30X-NDI', g: 'cam', what: 'The metal box of the camera.', spec: [['Size', '190.8 x 67 x 67 mm'], ['Weight', '1 kg (product page)'], ['Working temperature', '0 to 40 °C (product page)'], ['Power use', 'under 10 W (product page)']], p: 7, ref: PP, k: 'size weight gewicht afmeting maten' },
  { id: 'lan', n: 'Network port', label: 'ETHERNET, NDI|HX', g: 'rear', what: 'For NDI|HX video, the web page and control. A network switch with PoE also powers the camera over this cable.', spec: [['Power', 'PoE, IEEE 802.3af'], ['First address', '192.168.100.100'], ['Compression', 'H.264 (product page)']], p: [3, 6, 11], ref: PP, go: 'web:dh', k: 'ndi ip poe rj45 ethernet netwerk stream' },
  { id: 'sdi', n: 'SDI output', label: '3G-SDI OUT', g: 'rear', what: 'Sends the picture over 3G-SDI to a switcher, recorder or monitor. The camera comes set to 1080p at 60 frames.', p: [6, 8, 17], go: 'web:res', k: 'video output bnc schakelaar' },
  { id: 'hdmi', n: 'HDMI output', label: 'HDMI OUT', g: 'rear', what: 'Sends video to a monitor or television.', p: [6, 8, 17], go: 'web:hf', k: 'video output monitor tv no image' },
  { id: 'audioin', n: 'Audio input', label: 'AUDIO IN', g: 'rear', what: 'For a microphone or an audio mixer, 3.5 mm. Choose Line In or Mic In on the web page.', p: [6, 9, 22], go: 'web:ai', k: 'sound microphone line jack geluid microfoon' },
  { id: 'audioout', n: 'Audio output', label: 'AUDIO OUT', g: 'rear', what: 'Passes the sound of the audio input on, 3.5 mm.', note: 'The parts list in the manual says audio input here. The label on the camera says AUDIO OUT.', p: 6, ref: PP, k: 'sound jack headphones geluid' },
  { id: 'rs232in', n: 'RS-232 input', label: 'RS-232 IN', g: 'rear2', what: 'For a control panel, a computer or the camera before this one in the chain. Up to 7 cameras in a chain.', spec: [['1, 2', 'DTR, DSR'], ['3, 5', 'TXD, RXD'], ['4, 6', 'GND'], ['7', 'Infrared signal out'], ['8', 'Not used']], p: [6, 10], go: 'web:c1', k: 'serial joystick visca pelco controller din pinout' },
  { id: 'rs232out', n: 'RS-232 output', label: 'RS-232 OUT', g: 'rear2', what: 'Passes the control signal on to the next camera.', spec: [['1, 2', 'DTR, DSR'], ['3, 5', 'TXD, RXD'], ['4, 6', 'GND'], ['7, 8', 'Not used']], p: [6, 10], go: 'web:c1', k: 'serial daisy chain visca doorlussen' },
  { id: 'dc', n: 'Power input', label: 'DC IN 12V', g: 'rear2', what: 'For the power adapter from the box. You do not need it when the network cable powers the camera.', spec: [['Voltage', '12 V DC, 10.8 to 13 V']], p: 6, ref: PP, k: 'adapter psu voeding stroom 12v' },
  { id: 'power', n: 'Power light', label: 'No label', g: 'rear2', what: 'Red when the camera has power.', p: 6, k: 'led on aan stroom lampje' },
  { id: 'tripod', n: 'Screw hole for a tripod', label: 'No label', g: 'under', what: 'For a tripod or a mount. Thread 1/4 inch, 20 UNC.', warn: 'Use a screw that goes in 6 mm or less.', p: [6, 7], k: 'tripod statief screw schroef wall mount muurbeugel' }
 ],
 tasks: [
  T('Watch the camera with NDI', 'ndi hx studio monitor tricaster obs network video netwerk kijken', ['Install the NDI|HX driver on the computer. The manual sends you to ndi.tv.', 'Connect the camera and the computer to the same network.', 'Open the camera in NDI Studio Monitor. It also gives access to the settings.'], { p: 3, part: 'lan' }),
  T('Open the web page', 'browser ip address login password first time setup webpagina wachtwoord inloggen', ['Connect the camera and the computer to the same network. The first address is 192.168.100.100.', 'With a direct cable, give the computer an address in the same network, such as 192.168.100.101.', 'Type the address in a browser. Log in with admin and 9999.'], { p: [11, 13, 14], part: 'lan', go: 'web:pn' }),
  T('Set a fixed address', 'ip address dhcp static network vast adres', ['Open Network on the web page.', 'Set DHCP to Off and fill in the address.', 'Press Apply.'], { p: 23, go: 'web:dh' }),
  T('Set the resolution', 'resolution frame rate 1080p 1080i 720p 50 60 format resolutie beeldformaat', ['Open Configuration on the web page.', 'Choose the Resolution and press Apply. The camera restarts.', 'Refresh the browser.'], { p: 17, go: 'web:res' }),
  T('Zoom in or out', 'zoom closer further inzoomen uitzoomen', ['Open Live View on the web page and drag the zoom slider.'], { p: 15, go: 'web:zm' }),
  T('Save a preset', 'save position store shot zoom preset number positie opslaan', ['Open Live View on the web page and set the zoom.', 'Click a number and then Save.', 'To go back to it, click the number and then Load.'], { p: 15, go: 'web:ps' }),
  T('Focus by hand', 'manual focus blurry sharp hunting onscherp scherpstellen', ['Open Camera, Focus on the web page.', 'Set Mode to Manual and change Focus Range.'], { p: 20, go: 'web:fm' }),
  T('Set the exposure by hand', 'too bright too dark manual exposure iris shutter gain belichting handmatig', ['Open Camera, Exposure on the web page.', 'Set Mode to Manual.', 'Set Gain, Iris and Shutter Speed.'], { p: 19, go: 'web:xm' }),
  T('Lower the gain, less noise', 'gain agc noise grain ruis versterking', ['Open Camera, Exposure on the web page.', 'Set Mode to Manual and choose a lower Gain.', 'Noise reduction is on the page Picture.'], { p: [19, 21], go: 'web:xg' }),
  T('Get the colours right', 'white balance wrong color blue orange skin kleuren witbalans', ['Open Camera, White Balance on the web page.', 'Choose a Mode that fits the light.', 'Or set Mode to One Push WB and press One Push Trigger.'], { p: 20, go: 'web:wm' }),
  T('Hang the camera upside down', 'ceiling mirror flip picture upside down plafond omgekeerd spiegelen', ['Open Camera, Mirror on the web page.', 'Choose Mirror + Flip and press Apply.'], { p: 20, go: 'web:mi' }),
  T('Put the camera on a tripod or a wall', 'mount tripod wall bracket statief muur ophangen', ['Use the 1/4 inch screw hole in the underside.'], { p: [6, 7], part: 'tripod' }),
  T('Make the tally light work', 'tally light off not working on air rs232 lampje werkt niet', ['Send the tally command: 8x 01 7E 01 0A 01 0p FF.', 'With p = 4 it burns at half brightness, with p = 5 at full brightness, and p = 0 switches it off.'], { p: 7, part: 'tally' }),
  T('Control several cameras with one panel', 'visca daisy chain rs-232 joystick controller address doorlussen besturen', ['Connect RS-232 OUT of the first camera to RS-232 IN of the next. At most 7 cameras.', 'Open Maintenance, System Service on the web page and set the Protocol and Baud Rate.'], { p: [10, 25], part: 'rs232out', go: 'web:c2' }),
  T('The control panel does not work', 'visca rs-232 no control joystick dead besturing werkt niet', ['Check the cable in RS-232 IN and RS-232 OUT.', 'Check that Baud Rate is the same on the camera and the panel.'], { p: [25, 27], part: 'rs232in', go: 'web:c2' }),
  T('Switch the sound on', 'audio microphone line in no sound volume geluid microfoon', ['Open Audio on the web page and tick Audio Enable.', 'Set Audio In Type to Line In or Mic In.', 'Set Audio Volume.'], { p: 22, part: 'audioin', go: 'web:ae' }),
  T('Set the clock', 'date time clock sntp ntp klok tijd datum', ['Open Date / Time on the web page.', 'Choose by hand, from the computer or from a time server. Press Apply.'], { p: 24, go: 'web:tk' }),
  T('Add a user', 'user account password rights admin operator viewer gebruiker toevoegen', ['Open Add / Edit Users on the web page.', 'Fill in a name and password, choose the rights and press OK.'], { p: 16, go: 'web:un' }),
  T('Copy the settings to another camera', 'backup profile save load export import instellingen kopieren', ['Open Maintenance, System Service on the web page.', 'Press Save behind Setting Profile.', 'On the other camera, press Load.'], { p: 25, go: 'web:sv' }),
  T('Reset the camera', 'factory reset default restore fabrieksinstellingen', ['Open Maintenance, System Service on the web page.', 'Press Reset behind Factory Reset.'], { p: 25, go: 'web:fr2' }),
  T('Update the software', 'firmware update upgrade versie bijwerken', ['Download the firmware and the upgrade manual from the Marshall website.', 'Open Maintenance, FW Upgrade on the web page.'], { p: 25, go: 'web:uf' }),
  T('There is no picture', 'no image black screen output geen beeld zwart', ['Check the power or the PoE switch.', 'Check that the screen can show the resolution of the camera.', 'Try another cable.'], { p: 27, part: 'hdmi', go: 'web:res' }),
  T('The picture is late', 'delay latency lag slow image vertraging', ['Use 60 or 50 frames, not 25 or 30.'], { p: 27, go: 'web:res' }),
  T('The camera does not start', 'boot no power dead start niet aan poe', ['Check the power cable.', 'With power over the network cable, check that the switch supports IEEE 802.3af.'], { p: 27, part: 'dc' })
 ],
 menus: { title: 'Web page', intro: 'A working copy of the web page of the camera, drawn after the pictures in the manual.', frame: 'menu.html', tabs: [(t => ({ ...t, items: [I('Open the pages', 'web:pn', 13, 'Type the IP address of the camera in a browser.'), ...t.items] }))(WEBUI.tab(NDIWEB()[0]))] },
 modelNote: 'Built from the size drawing on page 7 of the manual and from Marshall’s product photos.',
 unsure: ['The depth of the lens behind the front window. The photos show it only from the front.', 'Connector places come from the rear photo and drawing.'],
 gaps: [
  'The manual says very little about NDI on the camera itself: the web page has no NDI settings in its pictures.',
  'The product page names H.264 streams of 4K30 and 640 x 360. The manual gives HD resolutions only.',
  'The manual lets you choose 1080i, but the product page says that only HDMI and SDI have it.',
  'The large picture of the page Camera shows other values for Gain and Iris than the small one. The copy has the values of the small one.',
  'The manual gives no list for Gain, Iris, Shutter Speed and some other choices. The copy shows only the value in the picture.',
  'The page Picture shows Hue where the table lists Contrast. The copy shows Hue.',
  'The table of contents names a chapter Specifications, but the manual does not have it.',
  'The picture of the page Date / Time comes from another camera (VC-BC701P).'
 ],
 build: k => MarshallCV355Z(k, 'n') });
}

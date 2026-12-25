/* Facts of the Lumens VC-BC601P. Everything comes from the maker's user manual (March 2024). p = printed page; the PDF page is one higher. The optical data come from the maker's product page. */
{
const I = (n, go, p, w) => ({ n, go, p, w }), T = (n, say, steps, x) => ({ n, say, steps, ...x });
Guide({
 title: 'Lumens VC-BC601P', maker: 'Lumens',
 intro: 'A Full HD box camera with a 30 times zoom lens for a fixed place, such as a wall or a tripod. It has no menu on the screen: you set it up on its web page. Turn the 3D model, tap a part to read what it does, or practise with the web page below.',
 example: 'set the resolution',
 manual: { url: LUMURL, name: 'Lumens VC-BC601P User Manual, English (PDF)', date: 'March 2024', offset: 1, note: 'Page numbers are the ones printed in the manual. The link opens the PDF one page further, on the same page.' },
 sources: [{ n: 'Lumens, product page of the VC-BC601P (lens, power, colours)', url: 'https://www.mylumens.com/en/Products_detail/43/VC-BC601P-Box-Camera' }],
 dist: 24, center: [0, 0, 0], floor: -2.51,
 views: { main: { n: 'Camera', az: 32, el: 16, d: 24 }, front: { n: 'Front', az: 0, el: 0, d: 19 }, side: { n: 'Side', az: 90, el: 0, d: 24 }, rear: { n: 'Connections', az: 180, el: 0, d: 19 }, reara: { n: 'Rear, angled', az: 212, el: 18, d: 24 }, top: { n: 'Top', az: 90, el: 85, d: 24 }, under: { n: 'Underside', az: 90, el: -85, d: 24 } },
 groups: [{ id: 'cam', n: 'Camera', zoom: 11 }, { id: 'rear', n: 'Picture, sound and network', zoom: 5 }, { id: 'rear2', n: 'Control and power', zoom: 5 }, { id: 'under', n: 'Mounting', zoom: 6 }],
 controls: [
  { id: 'lens', n: 'Lens', label: 'No label', g: 'cam', what: 'The lens with 30 times optical zoom and up to 12 times digital zoom.', spec: [['Focal length', '4.6 to 135 mm'], ['Aperture', 'F1.6 to F3.4'], ['View', '68 degrees wide'], ['Closest distance', '1.5 m'], ['Sensor', '1/2.5 inch CMOS, 8.57 million pixels']], use: 'You zoom on the web page or with a control panel. The camera has no zoom button.', p: [6, 16], go: 'web:zm', k: 'zoom iris focus objectief wide tele' },
  { id: 'tally', n: 'Tally light', label: 'No label', g: 'cam', what: 'Shows the tally state of the camera, for example that it is on air. A command over RS-232 can switch it on, if Tally Lamp is on Enable on the web page.', p: [6, 7, 21], go: 'web:ta', k: 'on air red light rood lampje live' },
  { id: 'body', n: 'Housing', label: 'No label', g: 'cam', what: 'The metal box of the camera.', spec: [['Size', '186.71 long, 67 wide, 67 mm high'], ['Weight', '1 kg'], ['Presets', '256 on the product page'], ['Power use', '9.5 W, or 10.5 W over the network cable']], p: 8, k: 'size weight gewicht afmeting maten' },
  { id: 'lan', n: 'Network port', label: 'ETHERNET', g: 'rear', what: 'For the web page, network streams and control. A network switch with PoE also powers the camera over this cable.', spec: [['Power', 'PoE, IEEE 802.3af'], ['First address', '192.168.100.100']], p: [6, 11], go: 'web:dh', k: 'ip poe rj45 ethernet netwerk stream' },
  { id: 'sdi', n: 'SDI output', label: '3G-SDI OUT', g: 'rear', what: 'Sends video to a screen or switcher with an SDI input. The camera comes set to 1080p at 60 frames.', p: [6, 9], go: 'web:res', k: 'bnc video output 3g no image' },
  { id: 'hdmi', n: 'HDMI output', label: 'HDMI OUT', g: 'rear', what: 'Sends video to a monitor or television, up to 1080p at 60 frames.', p: [6, 9], go: 'web:hf', k: 'video output monitor tv no image' },
  { id: 'audioin', n: 'Audio input', label: 'AUDIO IN', g: 'rear', what: 'For a microphone or an audio mixer, 3.5 mm. Choose Line In or Mic In on the web page.', p: [6, 9, 23], go: 'web:ai', k: 'sound microphone line jack geluid microfoon' },
  { id: 'audioout', n: 'Audio output', label: 'AUDIO OUT', g: 'rear', what: 'A 3.5 mm socket for sound. The table in the manual calls it an output, but writes that it supports audio input.', p: 6, k: 'sound jack headphones geluid' },
  { id: 'rs232in', n: 'RS-232 input', label: 'RS-232 IN', g: 'rear2', what: 'For a control panel, a computer or the camera before this one in the chain. Up to 7 cameras in a chain.', spec: [['1, 2', 'DTR, DSR'], ['3, 5', 'TXD, RXD'], ['4, 6', 'GND'], ['7', 'Infrared signal out'], ['8', 'Not used']], p: [6, 10], go: 'web:c1', k: 'serial joystick visca pelco controller din pinout' },
  { id: 'rs232out', n: 'RS-232 output', label: 'RS-232 OUT', g: 'rear2', what: 'Passes the control signal on to the next camera.', spec: [['1, 2', 'DTR, DSR'], ['3, 5', 'TXD, RXD'], ['4, 6', 'GND'], ['7, 8', 'Not used']], p: [6, 10], go: 'web:c1', k: 'serial daisy chain visca doorlussen pinout' },
  { id: 'dc', n: 'Power input', label: 'DC IN 12V', g: 'rear2', what: 'For the power adapter from the box. You do not need it when the network cable powers the camera.', p: [6], k: 'adapter psu voeding stroom 12v' },
  { id: 'power', n: 'Power light', label: 'No label', g: 'rear2', what: 'Red when the camera has power.', p: 6, k: 'led on aan stroom lampje' },
  { id: 'tripod', n: 'Screw hole for a tripod', label: 'No label', g: 'under', what: 'For a tripod or the wall mount VC-WM11, which you buy apart. Thread 1/4 inch, 20 UNC.', p: [6, 8], k: 'tripod statief screw schroef wall mount muurbeugel' },
  { id: 'locate', n: 'Locating hole', label: 'No label', g: 'under', what: 'A second hole, 14 mm behind the screw hole. The size drawing shows it, but the manual does not explain it, and the photo in the manual does not show it. In the manual of the sister camera VC-BC701P it is a locating hole.', p: 8, k: 'pin turn pen' }
 ],
 tasks: [
  T('Open the web page', 'browser ip address login password first time setup webpagina wachtwoord inloggen', ['Connect the camera and the computer to the same network.', 'Find the address with the program Lumens VMS. If your network gives no address, the camera has 192.168.100.100.', 'Type the address in a browser. Log in with admin and 9999, and change the password.'], { p: [11, 12, 13, 15], part: 'lan', go: 'web:pn' }),
  T('Set a fixed address', 'ip address dhcp static network vast adres', ['Open Network on the web page.', 'Set DHCP to Off and fill in the address.', 'Press Apply.'], { p: 24, go: 'web:dh' }),
  T('Set the resolution', 'resolution frame rate 1080p 720p 50 60 format resolutie beeldformaat', ['Open Configuration on the web page.', 'Choose the Resolution and press Apply. The camera restarts.', 'Refresh the browser.'], { p: 18, go: 'web:res' }),
  T('Zoom in or out', 'zoom closer further inzoomen uitzoomen digital', ['Open Live View on the web page and drag the zoom slider.', 'To zoom in further than the lens can, open Camera, D-Zoom Limit and choose more than x1.'], { p: [16, 21], go: 'web:zm' }),
  T('Save a preset', 'save position store shot zoom preset number positie opslaan', ['Open Live View on the web page and set the zoom.', 'Click a number and then Save.', 'To go back to it, click the number and then Load.'], { p: 16, go: 'web:ps' }),
  T('Watch the camera in VLC', 'rtsp player stream vlc url address meekijken', ['Check that the stream is on, on the page Video.', 'Open one of these addresses in the player.', 'Main: rtsp://camera IP:8554/hevc. Sub1: rtsp://camera IP:8557/h264. Sub2: rtsp://camera IP:8556/h264.'], { p: [13, 14, 19], go: 'web:e2' }),
  T('Stream to YouTube or another platform', 'rtmp rtmps live stream youtube facebook streamen', ['Open Audio on the web page and tick Audio Enable. YouTube needs sound.', 'Open Network and paste the RTMP URL and the Stream Key.', 'Tick Publish to Server.'], { p: [23, 24], go: 'web:rp' }),
  T('Send an SRT stream', 'srt caller stream key latency', ['Open Network on the web page.', 'Fill in the address, the port and the other boxes under SRT.', 'Then tick Enable SRT Streaming.'], { p: [24, 25], go: 'web:se' }),
  T('Focus by hand', 'manual focus blurry sharp hunting onscherp scherpstellen', ['Open Camera, Focus on the web page.', 'Set Mode to Manual and change Focus Range.', 'One Push AF focuses once.'], { p: 21, go: 'web:fm' }),
  T('Set the exposure by hand', 'too bright too dark manual exposure iris shutter gain belichting handmatig', ['Open Camera, Exposure on the web page.', 'Set Mode to Manual.', 'Set Gain, Iris and Shutter Speed.'], { p: 20, go: 'web:xm' }),
  T('Get the colours right', 'white balance wrong color blue orange skin kleuren witbalans', ['Open Camera, White Balance on the web page.', 'Set Mode to One Push WB and press One Push Trigger.'], { p: [20, 21], go: 'web:wm' }),
  T('Hang the camera upside down', 'ceiling mirror flip picture upside down plafond omgekeerd spiegelen', ['Open Camera, Mirror on the web page.', 'Choose Flip or Mirror + Flip.'], { p: 21, go: 'web:mi' }),
  T('Put the camera on a tripod or a wall', 'mount tripod wall bracket statief muur ophangen', ['Use the 1/4 inch screw hole in the underside.', 'For a wall, use the mount VC-WM11.'], { p: [6, 8], part: 'tripod' }),
  T('Make the tally light work', 'tally light off not working on air rs232 lampje werkt niet', ['Open Camera, Tally Lamp on the web page.', 'Set Tally Lamp to Enable.', 'With Tally CMMD Mode on Link, a command also switches the light on.'], { p: [21, 31], part: 'tally', go: 'web:ta' }),
  T('Control several cameras with one panel', 'visca daisy chain rs-232 joystick controller address doorlussen besturen', ['Connect RS-232 OUT of the first camera to RS-232 IN of the next. At most 7 cameras.', 'Open Maintenance, System Service on the web page and set Protocol, Baud Rate and address.'], { p: [10, 28], part: 'rs232out', go: 'web:c1' }),
  T('The control panel does not work', 'visca rs-232 no control joystick dead besturing werkt niet', ['Check the cable in RS-232 IN and RS-232 OUT.', 'Check that Baud Rate is the same on the camera and the panel.'], { p: [31, 28], part: 'rs232in', go: 'web:c1' }),
  T('Switch the sound on', 'audio microphone line in no sound volume geluid microfoon', ['Open Audio on the web page and tick Audio Enable.', 'Set Audio In Type to Line In or Mic In.', 'Set Audio Volume.'], { p: 23, part: 'audioin', go: 'web:ae' }),
  T('The sound and the picture do not match', 'audio delay lip sync lipsync geluid loopt voor', ['Open Audio on the web page.', 'Set Audio Delay to On and choose Audio Delay Time.'], { p: 23, go: 'web:ad' }),
  T('Give several cameras the same picture', 'match cameras iq sync same look colors gelijk maken', ['Set Exposure and White Balance to Auto.', 'Open Camera, IQ Sync(Beta) on the web page and tick IQ Sync Master.', 'Add the address of the other cameras.'], { p: 22, go: 'web:iq', note: 'The manual calls this a trial function.' }),
  T('Add a user', 'user account password rights admin operator viewer gebruiker toevoegen', ['Open Add / Edit Users on the web page.', 'Fill in a name and password, choose the rights and press OK.'], { p: 17, go: 'web:un' }),
  T('Reset the camera', 'factory reset default restore fabrieksinstellingen', ['Open Maintenance, System Service on the web page.', 'Press Reset behind Factory Reset.'], { p: 28, go: 'web:fr2' }),
  T('Update the software', 'firmware update upgrade versie bijwerken', ['Download the firmware and the upgrade manual from the Lumens website.', 'Open Maintenance, FW Upgrade on the web page.', 'Choose the file and press Upgrade.'], { p: 27, go: 'web:ug' }),
  T('There is no picture', 'no image black screen output geen beeld zwart', ['Check the power or the PoE switch.', 'Check that the screen can show the resolution of the camera. Most screens show 1080p at 60 frames.', 'Try another cable.'], { p: 31, part: 'hdmi', go: 'web:res' }),

  T('The camera does not start', 'boot no power dead start niet aan poe', ['Check the power cable.', 'With power over the network cable, check that the switch supports IEEE 802.3af.'], { p: 31, part: 'dc' }),
  T('Another program does not find the camera', 'onvif not found vms discovery niet gevonden', ['Open Video on the web page.', 'Use only letters and numbers for the name and the location of the camera, no spaces or special signs.'], { p: [19, 31], go: 'web:lo' })
 ],
 menus: { title: 'Web page', intro: 'A working copy of the web page of the camera, drawn after the pictures in the manual.', frame: 'menu.html', tabs: [(t => ({ ...t, items: [I('Open the pages', 'web:pn', 13, 'Type the IP address of the camera in a browser.'), ...t.items] }))(WEBUI.tab(LUMWEB[0]))] },
 modelNote: 'Built from the manual: the size drawings on page 8 and the photos on page 6. The colours come from the photos in the manual. It shows the white version; there is also a black one.',
 unsure: ['The depth of the lens behind the front window. The photos show its rings only from the front.', 'The shape of the front face, which is slightly round. Its height comes from the side drawing.'],
 gaps: [
  'The web page chapter pictures only the tab Stream 2 of the page Video, and it does not picture the tab Focus. The values of streams 1 and 3 come from the table on page 19.',
  'The manual gives no list for Gain, Iris, Shutter Speed and some other choices. The copy shows only the value in the picture.',
  'The third stream is 640 x 360 on page 19 and 720P on page 13.',
  'The live picture is not drawn.',
  'The maker’s name and the text on the sides are left out of the model.'
 ],
 build: k => BOX(k)
});
}

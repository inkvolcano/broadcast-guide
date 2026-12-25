/* Kiloview E3. Facts: E3 user manual (printed page numbers), quick start guide V2.9, data sheet December 2025. */
{
const U = 'https://enstatic.kiloview.com/wp-content/uploads/2025/', MAN = U + '08/User-Manual_E3.pdf', QS = U + '08/E3_Quick-Start-Guide_En_NG_V2.9.pdf', DS = U + '12/E3_Datesheet_En_LG-2025.pdf';
const T = (n, say, steps, p, o) => ({ n, say, steps, p, ...o });
Guide({
 title: 'Kiloview E3', maker: 'Kiloview', example: 'rtmp, srt, ip address, record',
 intro: 'A small video encoder with an HDMI and an SDI input. It sends one or both pictures over the network as NDI|HX, RTMP, SRT, RTSP, HLS or UDP, and can put one picture in the other. You set it up on its web page; the front screen shows its state.',
 manual: { url: MAN, name: 'E3 user manual (PDF)', date: '2023', size: '51 pages', offset: 4 },
 sources: [{ n: 'Quick start guide V2.9 (PDF)', url: QS }, { n: 'Data sheet, December 2025 (PDF)', url: DS }],
 dist: 19, center: [0, 0, 0], floor: -1.14,
 views: { main: { n: 'Front', az: 24, el: 26, d: 19 }, front: { n: 'Front panel', az: 0, el: 0, d: 15 }, back: { n: 'Back', az: 205, el: 26, d: 19 }, rear: { n: 'Back panel', az: 180, el: 0, d: 15 }, side: { n: 'Side', az: 90, el: 0, d: 14 }, top: { n: 'Top', az: 0, el: 88, d: 19 } },
 groups: [{ id: 'front', n: 'Front', zoom: 7 }, { id: 'rear', n: 'Back', zoom: 7 }],
 start: { n: 'Pick a part', what: 'Drag to turn the unit. Tap a part to read what it does. Below you can practise on a working copy of its front screen and web page.' },
 controls: [
  ...[1, 2].map(i => ({ id: 'usbc' + i, n: 'USB-C port ' + i, label: String(i), g: 'front', what: 'For a USB stick to record on or to put in new firmware.', spec: [['Type', 'USB 2.0, Type-C']], p: [4, 5, 25], go: 'recm/usb', k: 'usb type-c stick opnemen record' })),
  { id: 'left', n: 'Left button', label: '<', g: 'front', what: 'Touch it to go to the page before, or up in a menu.', p: 8, go: 'lcd/l-turn', k: 'touch knop links' },
  { id: 'lcd', n: 'Screen', label: 'No label', g: 'front', what: 'Shows how busy the unit is, the HDMI and SDI signal and the network address. It is also a big tally light.', pos: [['Green', 'Preview'], ['Red', 'On air']], p: [5, 6, 8, 9], go: 'lcd/l-0', k: 'display lcd scherm tally on air' },
  { id: 'right', n: 'Right button', label: '>', g: 'front', what: 'Touch it to go to the next page, or down in a menu.', p: 8, go: 'lcd/l-turn', k: 'touch knop rechts' },
  { id: 'ok', n: 'OK button', label: '○', g: 'front', what: 'Touch it to confirm or to open the menu.', use: 'Hold it for more than 10 seconds at the start logo for recovery mode.', p: [8, 44], go: 'lcd/l-ok', k: 'touch enter knop rondje recovery' },
  { id: 'led', n: 'Power light', label: 'No label', g: 'front', what: 'Shows if the unit has power.', pos: [['White', 'The unit has power'], ['Off', 'No power, or a power fault']], p: 6, k: 'led lamp stroom' },
  { id: 'power', n: 'Power switch', label: 'ON, OFF', g: 'front', what: 'Switches the unit on and off. Starting takes 30 to 40 seconds.', p: [5, 7], k: 'aan uit schakelaar' },
  { id: 'net', n: 'Network port', label: 'ETHERNET, PoE', g: 'rear', what: 'Connects the unit to the network. The same cable can also power the unit.', spec: [['Speed', '10, 100 or 1000 Mbps'], ['Power', 'PoE, IEEE 802.3af class 3']], p: [4, 5, 6, 7], go: 'net/ipm', k: 'lan ethernet rj45 poe netwerk stroom' },
  { id: 'hin', n: 'HDMI input', label: 'IN', g: 'rear', what: 'Takes the picture and sound from a camera or computer.', spec: [['Type', 'HDMI 1.4b'], ['Largest signal', '3840x2160 at 30 fps'], ['Sound', '4 channels']], p: [4, 5, 6], go: 'lcd/l-1', k: 'camera video beeld ingang 4k' },
  { id: 'hout', n: 'HDMI loop output', label: 'LOOP', g: 'rear', what: 'Passes the HDMI input on, for example to a monitor.', spec: [['Type', 'HDMI 1.4b']], p: [4, 5], k: 'loop monitor uitgang doorlus' },
  { id: 'sin', n: 'SDI input', label: 'IN', g: 'rear', what: 'Takes the picture and sound from an SDI camera or switcher.', spec: [['Type', '3G-SDI, BNC'], ['Largest signal', '1920x1080 at 60 fps'], ['Sound', '8 channels']], p: [4, 5], go: 'lcd/l-2', k: 'camera bnc video beeld ingang' },
  { id: 'sout', n: 'SDI loop output', label: 'LOOP', g: 'rear', what: 'Passes the SDI input on.', spec: [['Type', '3G-SDI, BNC']], p: [4, 5], k: 'loop bnc monitor uitgang doorlus' },
  { id: 'usba', n: 'USB port', label: 'USB sign', g: 'rear', what: 'For a USB stick to record on, or for add-ons such as a serial cable for a remote camera.', spec: [['Type', 'USB 2.0, Type-A']], p: [4, 5, 25], go: 'recm/usb', k: 'usb stick opnemen record' },
  { id: 'line', n: 'Line input', label: 'LINE IN', g: 'rear', what: 'Sound from a mixer or player. Choose Line-IN as audio source to use it.', spec: [['Connector', '3.5 mm jack']], p: [4, 5, 19, 20], go: 'home/asrc', k: 'audio geluid mixer jack' },
  { id: 'dc', n: 'Power socket', label: 'DC12~18V', g: 'rear', what: 'For the 12 V adapter from the box. You don’t need it when the network cable gives power.', spec: [['Adapter', '12 V, 1 A'], ['Power use', '6 W']], p: [4, 5, 7], k: 'voeding stroom adapter' }
 ],
 tasks: [
  T('Open the web page', 'log in, ip address, browser, settings, inloggen', ['Touch > until you see the network page and read the IP address.', 'Type it in Chrome or Edge on a computer in the same network.', 'Sign in. From the factory the user name and the password are both admin.'], [10, 11], { c: ['right'], go: 'lcd/l-3' }),
  T('Stream to YouTube or another platform', 'rtmp, rtmps, facebook, live, uitzenden', ['Copy the server address and the stream key from the platform.', 'On the Home page, click + Add and choose RTMP/RTMPS.', 'Paste the address, a / and the key at Publish Address, without spaces. Click OK.', 'Switch the new stream on.'], [31, 32, 35], { go: 'home/mpa' }),
  T('Send your picture as NDI', 'ndi hx, studio monitor, obs, vmix', ['Connect the camera and the network.', 'NDI|HX is already in the list on the Home page. Check that it is on.', 'Pick the unit in an NDI program in the same network.', 'Click … to change the name or the group.'], [27, 28], { c: ['net'], go: 'home/nc' }),
  T('Stream with SRT', 'srt, internet, caller, listener', ['Click + Add and choose SRT.', 'Choose Caller or Listener. The side with the public address is the listener.', 'Fill in the address, port and latency, click OK and switch it on.'], [37, 38], { go: 'home/tm' }),
  T('Change the picture quality', 'bitrate, kwaliteit, h265, resolution, resolutie', ['On the Home page, choose another value at Bitrate.', 'Click the gear for the codec, size and frame rate.'], [17, 18, 19], { go: 'home/vb' }),
  T('Show two pictures in one', 'mix, picture in picture, pip, beeld in beeld', ['Click Mix at the left and confirm. The separate HDMI and SDI encoding stops.', 'Click the layout button and set the size and place of the small picture.'], [14, 15], { go: 'home/lw' }),
  T('Put a logo, text or time in the picture', 'overlay, osd, watermark, klok, titel', ['Click the overlay button under the preview.', 'For a picture, first open Image management and upload it.', 'Click + Add Material, choose the type and place, and click OK.', 'You see it in the stream, not in the preview.'], [22, 23, 24], { go: 'home/ot' }),
  T('Record on a USB stick', 'recording, opnemen, nas', ['Put a USB stick in the unit.', 'Click Recording under the preview. Click again to stop.', 'Stop before you take the stick out.', 'File size and format are under Settings, Record Management.'], [25, 26], { c: ['usba'], go: 'home/recb' }),
  T('Use sound from a mixer', 'line in, audio, geluid', ['Connect the mixer to LINE IN.', 'Click the gear at Audio Source and choose Line-IN.'], [19, 20], { c: ['line'], go: 'home/asrc' }),
  T('Set a fixed IP address', 'static, dhcp, netwerk, vast adres', ['Open Settings, Network Settings.', 'Set IP Obtain Mode to Set Manually.', 'Fill in the addresses and click Apply.'], 12, { go: 'net/ipm' }),
  T('Go back to factory settings', 'reset, restore, fabrieksinstellingen, wachtwoord vergeten', ['On the first screen page, touch ○.', 'Go to Restore Factory and touch ○ again.', 'You lose all your settings, also the password.'], [9, 42], { c: ['ok'], go: 'lcd/l-rf' }),
  T('Update the firmware', 'upgrade, software, bijwerken', ['Download the .bin file from Kiloview.', 'Open Settings, System Settings and choose the file.', 'Click Firmware update. Do not take the power away.'], [43, 44], { go: 'sys/up' }),
  T('Rescue a unit whose web page does not open', 'recovery, brick, herstel, usb', ['Put the firmware on a USB stick, FAT32, and put it in the unit.', 'Switch on and wait for the KILOVIEW logo.', 'Hold ○ for more than 10 seconds.', 'Choose Recover from USB and touch ○. It takes 3 to 5 minutes.', 'After it, choose Reboot.'], [44, 45, 46], { c: ['ok'], go: 'lcd/l-rec' })
 ],
 menus: { title: 'The front screen and the web page', intro: 'Working copies, drawn from the pictures in the manual. Nothing you do here changes a real unit.', frame: 'menu.html', tabs: KVtabs() },
 modelNote: 'Built to the size in the data sheet. The places of the parts were measured in the drawing of the quick start guide.',
 unsure: ['The air slots, the lines on the top and the pattern on the front were measured in the maker’s photos, some taken at an angle.', 'We found no picture of the left side or the underside, so they are plain.', 'A drawing on page 5 of the manual shows the back in mirrored order. The photos and the quick start guide agree with each other, so the model follows those.'],
 gaps: ['The manual is from 2023. Newer firmware shows more on the web page, such as PTZ, Onvif and KiloLink. The manual names them but does not picture them, so they are not in this copy.', 'The manual does not show the screens behind Screen Protector and Keyboard Clicks.', 'A dash means your unit fills in the value.', 'Some lists are not written out, such as the 7 sizes under Scaling and the 7 places for text. The copy then has only what a picture shows.', 'The starting sizes and the small frame in Layout settings are only an example.', 'The windows to change a user or password, and Routing Strategy, are named but not pictured.'],
 build: k => KVE3(k)
});
}

/* Kiloview RE-3. Facts: RE-3 quick start guide V1.4 (printed page = PDF page less 2), brochure of the frames. Web page settings: E3 user manual. */
{
const K = KVcarddev, T = K.T, U = K.U;
Guide({ ...K.base,
 title: 'Kiloview RE-3', example: 'rtsp, ndi, ip address, 4k',
 intro: 'A card for the Kiloview RU01, RU03 and RU03S frames. It sends an HDMI and an SDI picture over the network, one, both or mixed into one. You set it up on its web page.',
 manual: { url: U + '2025/08/RE-3-_Quick-Start-Guide_En_LG_V1.4.pdf', name: 'RE-3 quick start guide V1.4 (PDF)', date: 'V1.4', size: '14 pages', offset: 2, note: 'Kiloview has no full manual for the RE-3. Its web page is the one of the E3, a small box with the same inputs, so the settings below link to the E3 manual.' },
 sources: [{ n: 'E3 user manual, for the web page (PDF)', url: U + '2025/08/User-Manual_E3.pdf' }, ...K.frames, { n: 'RN-40 data sheet, for the size of a card (PDF)', url: K.DS }],
 groups: [{ id: 'front', n: 'Front', zoom: 7 }, { id: 'board', n: 'Board', zoom: 6 }],
 start: { n: 'Pick a part', what: 'Drag to turn the card. Tap a part to read what it does. Below you can practise on a working copy of its web page.' },
 controls: [
  { id: 'screws', n: 'Thumb screws', label: 'No label', g: 'front', what: 'Hold the card in the frame. Push the card in along the slots at both sides, then tighten both screws by hand.', spec: K.spec, p: 2, k: 'install card kaart plaatsen frame schroef' },
  { id: 'reset', n: 'Reset button', label: 'R in a circle', g: 'front', what: 'Puts all settings back to the factory settings.', use: 'Press it in the hole for 5 seconds.', p: [1, 13], go: 'sys/rst', k: 'factory reset wachtwoord vergeten fabriek' },
  { id: 'net', n: 'Network port', label: 'NET', g: 'front', what: 'Connects the card to the network, for the streams and the web page.', spec: [['Speed', '1000 Mbps'], ['Address without DHCP', '192.168.1.168']], p: [1, 4], go: 'net/ipm', k: 'lan ethernet rj45 netwerk' },
  { id: 'hin', n: 'HDMI input', label: 'IN', g: 'front', what: 'Takes the picture and sound from a camera or computer.', use: 'In Mix mode it takes 1920x1080 at 60 at most.', spec: [['Largest signal', '3840x2160 at 30 fps']], p: [1, 8, 11], go: 'home/inp', k: 'camera video beeld ingang 4k' },
  { id: 'sin', n: 'SDI input', label: 'IN', g: 'front', what: 'Takes the picture and sound from an SDI camera or switcher.', spec: [['Type', '3G-SDI, BNC'], ['Largest signal', '1920x1080 at 60 fps']], p: [1, 8, 10], go: 'home/inp', k: 'camera bnc video beeld ingang' },
  { id: 'usba', n: 'USB port', label: 'USB sign', g: 'front', what: 'The quick start guide names this port but does not say what it is for.', spec: [['Type', 'USB Type-A']], p: 1, k: 'usb type-a' },
  { id: 'usbc', n: 'USB-C port', label: 'USB sign', g: 'front', what: 'The quick start guide names this port but does not say what it is for.', spec: [['Type', 'USB Type-C']], p: 1, k: 'usb type-c' },
  { id: 'line', n: 'Line input', label: 'LINE IN', g: 'front', what: 'Sound from a mixer or player. Choose Line-IN as audio source to use it.', spec: [['Connector', '3.5 mm jack']], p: 1, go: 'home/asrc', k: 'audio geluid mixer jack' },
  { id: 'tally', n: 'Tally light', label: 'Tally', g: 'front', what: 'Shows if the switcher uses this picture. The quick start guide names it but does not list its colors.', p: 1, k: 'on air live led lamp' },
  { id: 'dip', n: 'Switch for the standard address', label: 'ON', g: 'board', what: 'Gives the card its standard address, 192.168.1.168. Use it when your network has no DHCP.', use: 'It sits under a yellow film on the board. Take the card out of the frame, peel off the film and move the switch to ON.', p: 4, k: 'dip switch default ip dhcp standaard adres schakelaar' }
 ],
 tasks: [
  T('Put the card in a frame', 'install, insert, rack, plaatsen, inbouwen', ['Line up the card with the slots at both sides and push it straight in.', 'Tighten both thumb screws by hand.', 'To take it out, loosen the screws and pull the card straight out.'], 2, { c: ['screws'] }),
  T('Open the web page', 'log in, ip address, browser, settings, inloggen', ['Type the address of the card in Chrome or Edge.', 'Sign in. From the factory the user name and the password are both admin.', 'Change the password after the first time.'], 5, { c: ['net'] }),
  T('Reach the card in a network without DHCP', 'default ip, no address, geen adres, 192.168.1.168', ['Take the card out and peel off the yellow film on the board.', 'Move the small white switch to ON and put the card back.', 'The address is now 192.168.1.168.'], 4, { c: ['dip'] }),
  T('Send a picture as RTSP and look at it in VLC', 'stream, player, vlc, bekijken', ['On the Home page, click + Add and choose RTSP.', 'Fill in a name and click OK. The other fields can stay as they are.', 'Switch the new stream on and copy its address.', 'In VLC, choose Media, Open Network Stream, paste the address and click Play.'], [8, 9, 10], { go: 'home/rsi' }),
  T('Stream both inputs at once', 'hdmi and sdi, two streams, port, twee', ['Click HDMI at the left and add a stream. Do the same at SDI.', 'If both are RTSP, give them different ports. The first one has 554.'], [7, 9], { c: ['hin', 'sin'], go: 'home/rsp' }),
  T('Show two pictures in one', 'mix, picture in picture, pip, beeld in beeld', ['Click Mix at the left.', 'Open the layout button under the picture.', 'Video Sources Switching swaps the two pictures. Layout settings sets their size and place.'], [10, 11], { go: 'home/lw' }),
  T('Fix a blue or broken picture', 'blue screen, no signal, geen beeld, blauw scherm', ['Check the source and the cable.', 'Check that the source sends a format that the input takes.'], [6, 8], { c: ['hin', 'sin'] }),
  T('Change the picture quality', 'bitrate, kwaliteit, h265, resolution, resolutie', ['On the Home page, choose another value at Bitrate.', 'Click the gear for the codec, size and frame rate.'], 7, { go: 'home/vb' }),
  T('Go back to factory settings', 'reset, restore, fabrieksinstellingen, wachtwoord vergeten', ['Hold the reset button on the front for 5 seconds.', 'Or open Settings, System Settings and click Restore Factory.', 'User name and password become admin, the card takes an address from DHCP again and all encoding settings are lost.'], 13, { c: ['reset'], go: 'sys/rst' }),
  T('Update the firmware', 'upgrade, software, bijwerken', ['Download the file for the RE-3 from Kiloview. It is under Rackmount Codec.', 'Open Settings, System Settings and choose the file.', 'Click Firmware update and confirm the restart. Then refresh the page.'], 12, { go: 'sys/up' })
 ],
 menus: { title: 'The web page', intro: 'A working copy of the E3 web page. The RE-3 quick start guide pictures the same pages for the card. Nothing you do here changes a real card.', frame: 'menu.html', tabs: RE_T },
 modelNote: 'Built 132 mm wide, 19.2 mm high and 148.65 mm deep with the SDI connector. Kiloview gives this size for the RN-40, a card for the same slot. ' + K.size,
 unsure: [...K.unsure],
 gaps: ['The quick start guide shows only a part of the web page: Home, the stream list, one stream window, Mix and the firmware page. The other pages come from the E3 manual and can differ a little on the card.', 'The board has a small 2-pin connector and a black block near the back. The guide does not name them.', 'Automatic recording and the USB drive are in the E3 manual. The RE-3 guide does not say if the card records.', 'A dash means your card fills in the value.'],
 build: k => KVcard(k, 're3') });
}

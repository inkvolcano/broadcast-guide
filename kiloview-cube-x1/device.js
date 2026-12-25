/* Kiloview CUBE X1. Facts: user manual V2.2 (printed page numbers), quick start guide V3.1, data sheet V1.1. */
{
const U = 'https://enstatic.kiloview.com/wp-content/uploads/2025/', MAN = U + '08/' + encodeURIComponent('CUBE-X1-user-manual_EN（V2.2（231222）.pdf'), QS = U + '08/CUBE-X1_Quick-Start-Guide_En_LG_V3.1.pdf', DS = U + '12/CUBE-X1-Datasheet_En_LG_V1.1.pdf';
const T = (n, say, steps, p, o) => ({ n, say, steps, p, ...o });
Guide({
 title: 'Kiloview CUBE X1', maker: 'Kiloview', example: 'output, playlist, preset, network',
 intro: 'A small server that takes up to 16 NDI sources from your network and sends them on to up to 32 outputs. It does the sending, so your cameras and computers only have to send their picture once. You switch with its touch screen and number buttons, or with its web page.',
 manual: { url: MAN, name: 'CUBE X1 user manual V2.2 (PDF)', date: '22 December 2023', size: '2.9 MB', offset: 4 },
 sources: [{ n: 'Quick start guide V3.1 (PDF)', url: QS }, { n: 'Data sheet V1.1 (PDF)', url: DS }],
 dist: 22, center: [0, 0, 0], floor: -2.26,
 views: { main: { n: 'Overview', az: 28, el: 22, d: 22 }, front: { n: 'Front', az: 0, el: 0, d: 15 }, keys: { n: 'Buttons', az: 0, el: 0, d: 8, t: [3.6, 0, 5.8] }, back: { n: 'Back', az: 180, el: 0, d: 15 }, side: { n: 'Side', az: 90, el: 0, d: 17 }, rear: { n: 'Back at an angle', az: 208, el: 24, d: 22 } },
 groups: [{ id: 'fr', n: 'Front', zoom: 12 }, { id: 'pw', n: 'Power, back', zoom: 8 }, { id: 'io', n: 'Connectors, back', zoom: 8 }],
 start: { n: 'Pick a part', what: 'Drag to turn the unit. Tap a part to read what it does. Below you can practise on a working copy of its touch screen and web page.' },
 controls: [
  { id: 'lcd', n: 'Touch screen', label: 'No label', g: 'fr', what: 'Shows your sources, the outputs and the state of the unit.', spec: [['Size', '5.5 inch'], ['Picture', '1920x1080']], p: [4, 6, 8], go: 'lcd/l-ctl', k: 'display lcd scherm aanraakscherm' },
  { id: 'keys', n: 'Number buttons', label: '1 to 16', g: 'fr', what: 'Each button is one source. Tap an output on the screen, then press the number of the source that it must send.', use: 'On the playlist screen, the number starts that playlist.', p: [6, 11, 12], go: 'lcd/l-out', k: 'knoppen source switch schakelen input' },
  { id: 'pwr', n: 'Power button', label: 'Power sign', g: 'fr', what: 'Switches the unit on. It takes about 30 to 40 seconds to start.', p: [6, 7, 8], k: 'aan uit schakelaar start' },
  { id: 'leds', n: 'Power lights', label: 'PWR 1, PWR 2', g: 'fr', what: 'One light for each power socket.', pos: [['Red', 'This socket has power'], ['Off', 'No power, or a fault']], p: 7, k: 'led lamp voeding' },
  { id: 'ac1', n: 'Power socket 1', label: '1, AC 100~230V', g: 'pw', what: 'For the first power cord. With two cords the unit stays on if one supply fails.', spec: [['Power', '100 to 230 V'], ['Use', '20 W or less']], p: [2, 4, 7], k: 'voeding stroom net redundant' },
  { id: 'ac2', n: 'Power socket 2', label: '2, AC 100~230V', g: 'pw', what: 'For the second power cord, best from another power source.', p: [4, 7], k: 'voeding stroom backup redundant' },
  { id: 'gnd', n: 'Ground screw', label: 'Ground sign', g: 'pw', what: 'For a ground wire. Kiloview advises you to use it.', p: [6, 7], k: 'aarde earth' },
  { id: 'fans', n: 'Fans', label: 'No label', g: 'pw', what: 'Two fan openings that cool the unit. The manual gives no instructions for them.', p: 3, k: 'ventilator koeling' },
  { id: 'lin', n: 'Line input', label: 'LINE IN', g: 'io', what: 'A 3.5 mm sound input. The manual does not say how you use it.', spec: [['Connector', '3.5 mm jack']], p: [4, 6], k: 'audio geluid jack' },
  { id: 'lout', n: 'Line output', label: 'LINE OUT', g: 'io', what: 'A 3.5 mm sound output. The manual does not say how you use it.', spec: [['Connector', '3.5 mm jack']], p: [4, 6], k: 'audio geluid jack' },
  { id: 'hdmi', n: 'HDMI output', label: 'HDMI OUT', g: 'io', what: 'Shows the same picture as the touch screen on a big monitor.', spec: [['Type', 'HDMI 2.0']], p: [4, 6], k: 'monitor scherm uitgang' },
  { id: 'net', n: 'Network port', label: 'ETHERNET', g: 'io', what: 'Connects the unit to your network with a normal cable.', spec: [['Speed', '1 Gbps']], p: [4, 6, 8], go: 'lcd/nic', k: 'lan rj45 netwerk' },
  { id: 'usb1', n: 'USB port 1', label: 'USB 2.0, 1', g: 'io', what: 'For a mouse, a keyboard to switch with, or a USB stick with new software.', spec: [['Type', 'USB 2.0, Type-A']], p: [3, 4], k: 'muis toetsenbord stick' },
  { id: 'usb2', n: 'USB port 2', label: 'USB 2.0, 2', g: 'io', what: 'Does the same as USB port 1.', spec: [['Type', 'USB 2.0, Type-A']], p: [3, 4], k: 'muis toetsenbord stick' },
  { id: 'sfp1', n: 'Fiber port A', label: 'ACT/LNK A', g: 'io', what: 'Takes an SFP+ module for a fast fiber network. You need it for many sources and outputs.', use: 'Use the same brand and type of module here and in your switch.', spec: [['Speed', '10 Gbps']], p: [3, 4, 6], ref: { t: 'Quick start guide', n: 'V3.1', s: 'page 3', u: QS + '#page=4' }, go: 'lcd/nic', k: 'glasvezel sfp 10g fibre optisch' },
  { id: 'sfp2', n: 'Fiber port B', label: 'ACT/LNK B', g: 'io', what: 'A second port, the same as fiber port A.', spec: [['Speed', '10 Gbps']], p: [3, 4, 6], go: 'lcd/nic', k: 'glasvezel sfp 10g fibre optisch' }
 ],
 tasks: [
  T('Send a source to an output', 'switch, route, schakelen, bron, uitgang', ['Tap Control on the touch screen.', 'Tap an output at the right.', 'Press the number button of your source.'], 11, { c: ['keys', 'lcd'], go: 'lcd/l-out' }),
  T('Add a source', 'ndi input, camera, toevoegen, find', ['Open the web page and click Control Panels.', 'Click Manage at NDI Input, then Add Input.', 'Tick your source and click OK.'], [21, 22], { go: 'ctlp/grp' }),
  T('Find a source in another part of the network', 'manual discovery, ip, subnet, not found, niet gevonden', ['Click Add Input and Manual Discovery.', 'Type the address of the source and click +.', 'Tick the source and click OK.'], 23, { go: 'ctlp/mip' }),
  T('Use a discovery server', 'ndi discovery server', ['Click Add Input and then +.', 'Set Discovery Mode to Discovery Server.', 'Type its address and the group, and click OK.'], [23, 24], { go: 'ctlp/dip' }),
  T('Make a new output', 'ndi output, uitgang maken', ['On the web page, click Control Panels.', 'Click Manage at NDI Output, then Add Output.', 'Give it a name and click OK.'], [26, 27], { go: 'ctlp/mo' }),
  T('Change sources by themselves after a set time', 'playlist, carousel, loop, afspeellijst', ['On the web page, click PlayList and Add PlayList.', 'Add your sources and type how long each one plays.', 'On the touch screen, tap Control and PLAYLIST.', 'Tap an output and press the number of the playlist.'], [12, 33, 34], { go: 'plw/plr' }),
  T('Save and call up a preset', 'template, voorinstelling, opslaan, recall', ['Set your sources and outputs on the web page.', 'Click Save, then New, and type a name.', 'On the touch screen, tap Control and the template sign, pick the preset and tap OK.'], [13, 31], { go: 'lcd/l-tpl' }),
  T('Lock an output', 'lock, vergrendelen, protect', ['Click Control Panels and IO Panel.', 'Click the lock next to the output and click OK.'], 29, { go: 'ctlp/io' }),
  T('Open the web page', 'browser, log in, inloggen, ip address, qr', ['Tap the QR sign on the touch screen.', 'Scan the code with a phone in the same network, or type the address in a browser.', 'Sign in. From the factory the user name and the password are both admin.'], [17, 18], { go: 'lcd/l-qr' }),
  T('Set a fixed IP address', 'network, dhcp, netwerk, vast adres', ['Tap Settings and type the password, 123456 from the factory.', 'Tap Network and your port.', 'Switch DHCP off, fill in the address and tap OK.'], 14, { go: 'lcd/dhcp' }),
  T('Update the firmware', 'upgrade, software, bijwerken', ['Download the file from Kiloview.', 'On the web page, click About and Select a file.', 'Click Update and wait for the restart.'], 42, { go: 'abt/up' }),
  T('Go back to factory settings', 'reset, restore, fabrieksinstellingen, wachtwoord vergeten', ['Tap Settings.', 'Tap the power sign at the top right and tap Restore.', 'The web password is then admin again, and the address can change.'], [14, 43], { go: 'lcd/l-rst' }),
  T('Switch the unit off or restart it', 'power off, reboot, uitzetten, herstarten', ['Tap Settings.', 'Tap the power sign at the top right.', 'Tap Power Off or Reboot.'], 14, { go: 'lcd/l-off' })
 ],
 menus: { title: 'The touch screen and the web page', intro: 'Working copies, drawn from the pictures in the manual. Nothing you do here changes a real unit.', frame: 'menu.html', tabs: KVtabs() },
 modelNote: 'Built to the size in the manual. The front and back were measured in the drawings of the manual, the print and colors come from straight photos of the maker.',
 unsure: ['The right side was measured in a drawing. The left side is not pictured and is drawn the same.', 'The top and the underside are plain, because no source shows them straight on. A yellow label on the top is visible in a photo, but its text can’t be read.', 'How far the feet sit from the front and back is not known.', 'The label with the serial number on the back is left out.'],
 gaps: ['A dash means that your unit fills in the value.', 'The QR code is not copied, because it holds the address of one unit.', 'The manual gives no use for the two line sockets.', 'The manual says 13 sources and 26 outputs in full HD at the highest quality. 16 and 32 are the most that you can add.', 'The manual does not show the keyboard of the touch screen.', 'The screens can also be in Chinese. This copy has only English.'],
 build: k => KVcube(k, 'X1', (c, w, h, S) => X1draw(c, w, h, S && S.L || X1L()))
});
}

/* LiveU LU900Q. Facts: LiveU's quick start articles (support.liveu.tv, November 2026) and the LU900Q data sheet. */
{
const T = (n, say, steps, o) => ({ n, say, steps, ...o }), I = (n, go, p, what, opts) => ({ n, go, p, what, ...(opts ? { opts } : {}) });
Guide({
 title: 'LiveU LU900Q', maker: 'LiveU', example: 'go live, choose a channel, eSIM, shut down',
 intro: 'A field unit for in a backpack that sends one or two cameras over up to eleven connections at the same time, with six 5G modems.',
 manual: { url: PAGE.over[1], name: 'LU900Q quick start guide (web pages)', date: 'LiveU support site, November 2026', size: '4 articles', label: k => PAGE[k][0], page: PAGE_URL, note: 'LiveU does not publish the full user guide, so this guide only covers what the quick start pages and the data sheet say.' },
 sources: [{ n: 'LiveU LU900Q data sheet: size, inputs, power', url: PAGE.data[1] }],
 dist: 12, center: [0, 0, 0], floor: -3.38,
 views: { main: { n: 'Front and SDI side', az: 34, el: 12, d: 12.6 }, front: { n: 'Straight on', az: 0, el: 0, d: 11 }, right: { n: 'SDI side', az: 86, el: 3, d: 11 }, left: { n: 'Power side', az: -86, el: 3, d: 11 }, two: { n: 'Front and power side', az: -40, el: 14, d: 12.6 }, wide: { n: 'Further away', az: 30, el: 14, d: 20 } },
 groups: [{ id: 'front', n: 'Front', zoom: 9 }, { id: 'sdi', n: 'SDI side', zoom: 7 }, { id: 'pow', n: 'Power and network side', zoom: 7 }],
 start: { n: 'Pick a part', what: 'Drag to turn the unit. Tap a part to read what it does. Below you can practise on a working copy of the touch screen.' },
 controls: [
  { id: 'lcd', n: 'Touch screen', label: 'No label', g: 'front', what: 'Shows the picture of the camera and the state of the unit. You do everything on the unit with this screen.', use: 'In the backpack, lift the large flap at the front to see it.', spec: [['Size', '5.5 inch'], ['Type', 'Capacitive touch screen']], p: ['hw', 'home', 'over'], go: 'home', k: 'display lcd scherm menu' },
  { id: 'pwr', n: 'Power button', label: 'Power symbol', g: 'sdi', what: 'Switches the unit on with a short press. Holding it is an emergency shutdown.', use: 'Hold it for six to eight seconds only if you must, because you can lose recordings. Normally, switch off on the screen.', p: ['work', 'hw'], go: 'home', try: [['Press', 'pbtn'], ['Hold', 'hold']], k: 'on off aan uit switch knop emergency' },
  { id: 'sdi1', n: 'SDI 1, camera input', label: 'SDI1', g: 'sdi', what: 'The main camera input. In the backpack, connect the camera to the built-in SDI extension cable.', spec: [['Signals', '12G-SDI, HD to 4K']], p: ['hw', 'work'], go: 'home', k: 'bnc video input ingang 12g' },
  { id: 'sdi2', n: 'SDI 2', label: 'SDI2', g: 'sdi', what: 'Output for Video Return, the picture from the station.', use: 'The data sheet also counts it as a second camera input and calls it an output for a reference monitor.', spec: [['Signals', '3G-SDI, HD-SDI']], p: ['hw', 'data'], go: 'say:ret', k: 'bnc video return monitor uitgang' },
  { id: 'hout', n: 'HDMI output', label: 'HDMI-OUT', g: 'sdi', what: 'For a monitor that shows Video Return, the picture from the station.', p: 'hw', go: 'say:ret', k: 'monitor return uitgang' },
  { id: 'hin', n: 'HDMI input', label: 'HDMI-IN', g: 'sdi', what: 'For a camera with HDMI. The unit finds the format by itself.', spec: [['Type', 'HDMI 2.0']], p: ['hw', 'work'], go: 'home', k: 'camera video ingang' },
  { id: 'usbc', n: 'USB-C port', label: 'SS and USB symbol', g: 'sdi', what: 'For external USB devices.', spec: [['Version', '3.0, 3.1 and 3.2']], p: 'hw', k: 'usb type c webcam' },
  { id: 'rc', n: 'USB port for the remote control', label: 'RC and USB symbol', g: 'pow', what: 'For the wired remote control, accessories and extra modems.', spec: [['Extra modems', 'Two']], p: ['hw', 'data'], k: 'afstandsbediening modem rc' },
  { id: 'hs', n: 'Headset jack', label: 'Headset symbol', g: 'pow', what: 'For a headset, to talk with the station. A headset with Bluetooth also works.', use: 'An icon shows at the top of the screen. Tap it for the settings of the headset.', spec: [['Size', '3.5 mm']], p: 'hw', go: 'say:head', k: 'headphone microphone intercom ifb koptelefoon' },
  { id: 'eth1', n: 'Network port 1', label: 'ETH1', g: 'pow', what: 'Connects the unit to a network with a cable. It counts as one of the connections.', p: ['hw', 'over'], go: 'go:net', k: 'ethernet lan rj45 netwerk internet' },
  { id: 'eth2', n: 'Network port 2', label: 'ETH2', g: 'pow', what: 'A second network connection with a cable.', p: ['hw', 'over'], go: 'go:net', k: 'ethernet lan rj45 netwerk internet' },
  { id: 'sd', n: 'SD card slot', label: 'SD CARD', g: 'pow', what: 'For a full-size SD card. Store & Forward can save video on it.', p: ['hw', 'work', 'data'], go: 'say:live', k: 'memory card kaart' },
  { id: 'sim', n: 'Cover of the SIM slots', label: 'No label', g: 'pow', what: 'Behind this cover are three drawers with two SIM cards each, one card for each modem.', use: 'Switch the unit off before you open it.', spec: [['SIM cards', '6'], ['Without cards', 'The unit also has eSIM']], p: ['hw', 'data'], go: 'go:net', k: 'simkaart sim card modem esim' },
  { id: 'bat', n: 'External battery input', label: 'BAT-IN', g: 'pow', what: 'For an external battery or the power of a vehicle. In the backpack, the cable of the booster battery is here.', spec: [['Voltage', '11 to 17 V']], p: 'hw', go: 'say:bat', k: 'accu car vehicle' },
  { id: 'dc', n: 'Power input', label: 'DC-IN', g: 'pow', what: 'For power from the adapter. In the backpack, a cable from the booster battery is here.', spec: [['Voltage', '19 V']], p: 'hw', go: 'say:bat', k: 'adapter stroom opladen charge voeding' },
  { id: 'led', n: 'Battery light', label: 'No label', g: 'pow', what: 'Shows the charge of the internal battery.', pos: [['Green', 'Strong'], ['Red', 'Weak']], p: 'hw', go: 'say:bat', k: 'led lamp accu status' },
  { id: 'boost', n: 'Booster battery', label: 'CHARGE HERE', g: 'pow', what: 'The extra battery behind the unit, for up to seven hours of work with the backpack.', use: 'Connect the adapter at CHARGE HERE. It then charges both batteries.', pos: [['Green light', 'Strong'], ['Red light', 'Weak']], p: ['hw', 'work', 'data'], go: 'say:bat', k: 'accu opladen backpack' }
 ],
 tasks: [
  T('Go live', 'start streaming, on air, uitzenden, live gaan', ['Press the power button shortly.', 'Connect the camera and look at the preview.', 'Look if the right channel is chosen and if there are connections.', 'Tap START. The button changes to STOP and the total bitrate shows at the bottom.'], { c: ['pwr', 'sdi1', 'lcd'], go: 'home', p: 'work' }),
  T('Stop the broadcast', 'end, off air, stoppen', ['Tap STOP.', 'Confirm it on the screen.'], { c: ['lcd'], go: 'air', p: 'work' }),
  T('Switch the unit on', 'power, start, aanzetten', ['Press the power button shortly.', 'The home screen shows.'], { c: ['pwr'], go: 'home', p: 'work' }),
  T('Switch the unit off or restart it', 'power off, shut down, reboot, uitzetten, herstarten', ['Tap the power symbol at the top right of the screen.', 'Choose Shut down or Restart.', 'Wait until the screen is off.'], { c: ['lcd'], go: 'say:pow', p: 'work' }),
  T('Switch off when the screen does not react', 'emergency shutdown, freeze, hangt, vastgelopen', ['Hold the power button for about six to eight seconds.', 'Only do this if you must. You can lose recordings.'], { c: ['pwr'], go: 'home', p: 'work' }),
  T('Connect a camera', 'sdi, hdmi, video input, aansluiten', ['Connect the camera to SDI 1 or to HDMI IN.', 'The unit finds the format and shows the picture.'], { c: ['sdi1', 'hin'], go: 'home', p: 'work' }),
  T('Send two cameras', 'multi-camera, dual camera, twee cameras', ['Tap the second symbol at the left of the screen.', 'Each camera has its own START button and its own channel.'], { c: ['sdi1', 'hin'], go: 'go:multi', p: ['hw', 'data'] }),
  T('Choose a channel', 'destination, server, kanaal, bestemming', ['Tap the channel on the home screen.', 'Tap the channel that you want in the list. A star marks a favorite.'], { c: ['lcd'], go: 'go:chan', p: 'work' }),
  T('Change between Live and Store & Forward', 'mode, quality, file, record, opnemen', ['Tap Live on the home screen.', 'Choose Live, or Store & Forward for places with very little bandwidth.', 'Store & Forward saves the video and sends it as soon as it can.'], { c: ['lcd'], go: 'say:live', p: 'work' }),
  T('Change the delay', 'latency, vertraging, seconds', ['Tap the box with the seconds on the home screen.', 'This does not work in Store & Forward.'], { c: ['lcd'], go: 'say:delay', p: ['home', 'work'] }),
  T('See or switch off a connection', 'wifi, modem, ethernet, network, netwerk, verbinding', ['Tap the antenna symbol at the top of the screen. The number beside it is the number of connections.', 'Use the switch behind a connection to switch it off or on.'], { c: ['lcd'], go: 'go:net', p: 'work' }),
  T('Use your own SIM cards', 'simkaart, sim card, esim, apn, modem', ['Switch the unit off.', 'Open the cover of the SIM slots and put a card in for each modem. Cards from different providers work best.', 'Close the cover and switch the unit on.', 'Open Connections. Change eSIM to SIM under General, and then tap SIM.', 'See if each modem finds a network. Set the APN if the provider asks for it.'], { c: ['sim'], go: 'go:net', p: 'hw' }),
  T('Talk with the station', 'intercom, ifb, headset, bluetooth, koptelefoon', ['Connect a headset with a cable or with Bluetooth.', 'Tap the headset at the top of the screen for the settings.'], { c: ['hs'], go: 'say:head', p: 'hw' }),
  T('See the picture from the station', 'video return, monitor, terugkijken', ['Tap the fourth symbol at the left of the screen.', 'Or connect a monitor to HDMI OUT or SDI 2.'], { c: ['hout', 'sdi2'], go: 'say:ret', p: ['hw', 'data'] }),
  T('Charge the batteries', 'power, adapter, opladen, accu', ['Connect the adapter to the backpack. It charges both batteries.', 'The lights show the charge. Green is strong and red is weak.'], { c: ['boost', 'led'], go: 'say:bat', p: ['work', 'hw'] }),
  T('Control the unit with a phone', 'pairing, qr code, control app, remote, telefoon', ['Tap the square code at the top of the screen.', 'Pair the unit with the LiveU Control+ app.'], { c: ['lcd'], go: 'say:qr', p: 'home' })
 ],
 menus: { title: 'The touch screen', intro: 'A working copy of the screens that LiveU pictures: the home screen, two cameras, Channels and Connections. For the other screens, a tap gives LiveU’s explanation.', frame: 'menu.html', tabs: [
  { n: 'Screens', p: 'home', items: [I('Camera', 'home', 'home', 'The home screen for one camera.'), I('Live', 'air', 'work', 'The home screen while the unit is sending.'), I('Multi-camera', 'go:multi', 'hw', 'Two cameras.'), I('Channels', 'go:chan', 'work', 'Where the video goes.'), I('Connections', 'go:net', 'work', 'WiFi, modems and more.')] },
  { n: 'Buttons', p: 'home', items: [I('Streaming mode', 'say:live', 'work', 'How the video goes to the station.', 'Live, Store & Forward'), I('Delay', 'say:delay', 'work', 'Only in Live.'), I('Metadata', 'say:meta', 'home', 'On or off.'), I('File upload', 'say:up', 'home', 'How much of the files is sent.'), I('LIQ', 'say:liq', 'home', 'LiveU IQ on or off.'), I('Pairing', 'say:qr', 'home', 'With the Control+ app.'), I('Settings', 'say:set', 'home', 'Settings of the unit.'), I('Power', 'say:pow', 'work', 'Switch off or restart.', 'Shut down, Restart')] },
  { n: 'Symbols at the left', p: 'home', items: [I('Intercom', 'say:ifb', 'hw', 'Talk with the station.'), I('Video Return', 'say:ret', 'data', 'The picture from the station.'), I('Files', 'say:files', 'data', 'Send files.'), I('Databridge', 'say:db', 'data', 'Fast internet for other devices.')] } ] },
 modelNote: 'The size is from LiveU’s data sheet: 165 x 240 x 70 mm, without the booster battery. The places of the parts were measured in LiveU’s photos.',
 unsure: ['LiveU does not picture the back. The booster battery is only seen from both sides, so its width of 130 mm is a guess.', 'BAT-IN and DC-IN are covered by plugs in the photo, so the sockets are drawn plain and their places can be a few millimetres off.', 'The two bars that hold the booster battery are only seen from the side.'],
 gaps: [
  'The cables between the booster battery and the unit are not drawn.',
  'LiveU’s hardware page calls SDI 2 an output for Video Return. The data sheet also lists two SDI interfaces for video and two cameras. LiveU does not explain which inputs work together.',
  'The number behind the antenna, the arrow with 24% and the Test button are drawn as in the picture. LiveU does not explain Test.',
  'The screens behind most buttons are not pictured.',
  'The label on the side is drawn without part numbers, serial numbers and certification numbers.',
  'The full user guide is not public.',
  'Names of channels and networks from the pictures are replaced by our own, and the logos by plain text.'
 ],
 build: k => LiveULU900Q(k)
});
}

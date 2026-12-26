/* LiveU LU810-M and LU610S-M. Facts: LiveU's quick start guides (support.liveu.tv) and data sheets. */
{
const T = (n, say, steps, o) => ({ n, say, steps, ...o }), I = (n, go, p, what, opts) => ({ n, go, p, what, ...(opts ? { opts } : {}) }), Q = ['q8', 'q6'], D = ['d8', 'd6'], A = ['lu810'], B = ['lu610s'];
const sdi = i => ({ id: 'sdi' + i, n: 'SDI input ' + i, label: i == 1 ? '1 (12G)' : String(i), g: 'back', m: A, what: i == 1 ? 'For the first camera. Always connect a camera here.' : `For camera ${i}. Use the inputs in order.`, spec: i == 1 ? [['Signals', '12G, 3G, HD and SD-SDI']] : [['Signals', '3G, HD and SD-SDI']], p: ['q8', 'd8'], go: 'u:home', k: 'camera bnc video ingang' });
Guide({
 title: 'LiveU LU810 and LU610S', maker: 'LiveU', example: 'go live, choose a channel, SIM card, four cameras',
 intro: 'Rack units that send live video over mobile networks, WiFi and network cables at the same time. The LU810 takes up to four cameras, the LU610S takes one.',
 manual: { url: PAGE.q8[1], name: 'LU810 quick start guide (web page)', date: 'LiveU support site, August 2024', size: '1 article', label: k => PAGE[k][0], page: PAGE_URL, note: 'LiveU does not publish the full user guides, so this guide only covers what the quick start guides and the data sheets say.' },
 sources: [{ n: 'LiveU: LU610S quick start guide', url: PAGE.q6[1] }, { n: 'LU810 data sheet: size, inputs, power', url: PAGE.d8[1] }, { n: 'LU610S data sheet', url: PAGE.d6[1] }],
 models: [{ id: 'lu810', n: 'LU810-M' }, { id: 'lu610s', n: 'LU610S-M' }],
 dist: 10.5, center: [0, 0, 0], floor: -.46,
 views: { main: { n: 'Front and top', az: 24, el: 22, d: 10.5 }, front: { n: 'Straight on', az: 0, el: 1, d: 8.6 }, mid: { n: 'Display close by', az: 0, el: 4, d: 5 }, back: { n: 'Back', az: 180, el: 1, d: 8.6 }, back2: { n: 'Back and top', az: 204, el: 22, d: 10.5 }, wide: { n: 'Further away', az: 30, el: 26, d: 19 } },
 groups: [{ id: 'front', n: 'Front', zoom: 9 }, { id: 'back', n: 'Back', zoom: 9 }],
 start: { n: 'Pick a part', what: 'Drag to turn the unit. Tap a part to read what it does. Choose the unit with the buttons above. Below you can practise on a working copy of the display.' },
 controls: [
  { id: 'sim', n: 'SIM card slots', label: '1 to 6, A and B', g: 'front', what: 'Six modems with two SIM cards each. The top row is A and the bottom row is B. Only the M models have these slots.', use: 'Switch the unit off first. LiveU Central can change between A and B, for one modem or for all.', spec: [['SIM cards', 'Micro SIM']], p: [...Q, 'kit'], k: 'simkaart modem cellular' },
  { id: 'lcd', n: 'Display', label: 'No label', g: 'front', what: 'Shows the camera picture, the mode, the delay, the channel, the sound level and the state of the stream.', p: Q, go: 'u:home', k: 'lcd screen scherm menu' },
  { id: 'play', n: 'Start and stop button', label: 'Triangle', g: 'front', what: 'Starts and stops the stream. LiveU also calls it Reset and Power.', use: 'Press it once, shortly, to start. Press it twice, shortly, to stop.', p: Q, go: 'u:home', try: [['Press', 'play'], ['Press twice', 'dbl']], k: 'power play reset stream live' },
  { id: 'back', n: 'Back button', label: 'Bent arrow', g: 'front', what: 'Goes back one step in the menu.', p: Q, go: 'u:mode', try: [['Press', 'back']], k: 'prev return terug' },
  { id: 'jog', n: 'JOG knob', label: 'No label', g: 'front', what: 'Moves through the menu. LiveU also calls it the joystick.', use: 'Press it on the home screen to open the menu. Turn it to move the bar and press it to choose.', p: Q, go: 'u:menu', try: [['Turn left', 'jl'], ['Press', 'jp'], ['Turn right', 'jr']], k: 'joystick rotary dial draaiknop' },
  { id: 'aud', n: 'Front audio jack', label: 'Headphones symbol', g: 'front', what: 'LiveU calls it Audio Connector.', spec: [['Size', '3.5 mm']], p: [...Q, ...D], k: 'headphone koptelefoon geluid' },
  { id: 'usb1', n: 'Front USB port', label: 'USB symbol', g: 'front', what: 'USB connector 1. LiveU does not say what it is for.', p: Q, k: 'stick modem' },
  { id: 'sd', n: 'SD card slot', label: 'SD CARD', g: 'front', what: 'For a full-size SD card.', p: [...Q, ...D], k: 'memory card kaart' },
  { id: 'pwr', n: 'Power switch', label: 'ON/OFF', g: 'front', what: 'Switches the unit on. The home screen comes within about 30 seconds.', p: Q, go: 'u:home', try: [['Flip', 'hold']], k: 'on off aan uit schakelaar' },
  { id: 'ac', n: 'Mains input', label: 'AC 110-240V', g: 'back', what: 'For the power cord. LiveU advises to use the DC input as well, as a backup.', spec: [['Voltage', '100 to 240 V']], p: [...Q, ...D], k: 'stroom netsnoer power' },
  { id: 'dc', n: 'DC input', label: 'DC input, 12 to 19 V', g: 'back', what: 'For the power adapter that comes with the unit, or another DC supply.', spec: [['Voltage', '12 to 19 V'], ['Connector', '4-pin XLR'], ['Adapter', '16 V, 90 W']], p: [...Q, ...D], k: 'adapter xlr power backup vehicle voeding' },
  { id: 'wifi1', n: 'WiFi antenna connector 1', label: 'Wi-Fi ANT', g: 'back', what: 'For one of the two WiFi antennas that come with the unit.', spec: [['Connector', 'RP-SMA']], p: [...Q, ...D], k: 'antenne wireless' },
  sdi(1), sdi(2), sdi(3), sdi(4),
  { id: 'sdi', n: 'SDI input', label: 'SDI/HDMI IN', g: 'back', m: B, what: 'For the camera. If SDI and HDMI are both connected, the unit uses SDI.', spec: [['Signals', '12G, 3G, HD and SD-SDI']], p: ['q6', 'd6'], go: 'u:home', k: 'camera bnc video ingang' },
  { id: 'hin', n: 'HDMI input', label: 'SDI/HDMI IN', g: 'back', m: B, what: 'For the camera. It only works while nothing is connected to SDI.', spec: [['Type', 'HDMI 2.0']], p: ['q6', 'd6'], go: 'u:home', k: 'camera video ingang' },
  { id: 'hp', n: 'Headphone output', label: 'Headphones symbol', g: 'back', m: B, what: 'For headphones.', p: 'q6', k: 'koptelefoon audio geluid' },
  { id: 'wifi2', n: 'WiFi antenna connector 2', label: 'Wi-Fi ANT', g: 'back', what: 'For the second WiFi antenna.', spec: [['Connector', 'RP-SMA']], p: [...Q, ...D], k: 'antenne wireless' },
  { id: 'hout', n: 'HDMI output', label: 'HDMI OUT', g: 'back', what: 'For a monitor that shows Video Return, the picture from the station.', p: ['q6', ...D], k: 'monitor return uitgang' },
  { id: 'tally', n: 'Tally connector', label: 'TALLY', g: 'back', what: 'LiveU pictures this 9-pin connector but does not explain it.', p: Q, k: 'd-sub gpio' },
  { id: 'eth1', n: 'Network port, upper', label: 'ETH1', g: 'back', what: 'Connects the unit to a network with a cable, or to a satellite terminal. It counts as one of the connections.', p: D, k: 'ethernet lan rj45 netwerk internet' },
  { id: 'eth2', n: 'Network port, lower', label: 'ETH2, or ETH0 on the LU610S', g: 'back', what: 'A second network connection with a cable.', p: D, k: 'ethernet lan rj45 netwerk internet eth0' },
  { id: 'line', n: 'Line output', label: 'LINE OUT', g: 'back', what: 'Sound output for IFB, the voice from the station.', spec: [['Connector', 'Mini XLR']], p: ['q6', ...D], k: 'ifb audio intercom geluid' },
  { id: 'usb2', n: 'Rear USB port', label: 'USB symbol', g: 'back', what: 'USB connector 2. LiveU does not say what it is for.', p: ['q6', ...D], k: 'stick modem' },
  { id: 'main', n: 'Main antenna connectors', label: 'MAIN ANT, 6 to 1', g: 'back', what: 'For the main antenna of each of the six modems. The M models need external antennas to work well.', spec: [['Connector', 'SMA']], p: [...Q, 'd6'], k: 'antenne cellular 5g modem' },
  { id: 'aux', n: 'Aux antenna connectors', label: 'AUX ANT, 6 to 1', g: 'back', what: 'For the second antenna of each of the six modems.', spec: [['Connector', 'SMA']], p: [...Q, 'd6'], k: 'antenne cellular 5g modem' }
 ],
 tasks: [
  T('Go live', 'start streaming, on air, uitzenden, live gaan', ['Flip the power switch and wait for the home screen.', 'Connect the camera.', 'Choose a channel.', 'Press the button with the triangle once, shortly.'], { c: ['pwr', 'play'], go: 'u:home', p: Q }),
  T('Stop the stream', 'end, off air, stoppen', ['Press the button with the triangle twice, shortly.'], { c: ['play'], go: 'u:live', p: Q }),
  T('Switch the unit on', 'power, start, aanzetten', ['Flip the switch ON/OFF on the front.', 'The home screen comes within about 30 seconds.'], { c: ['pwr'], go: 'u:home', p: Q }),
  T('Choose a channel', 'destination, server, kanaal, bestemming', ['Press the JOG on the home screen.', 'Turn it to Channel and press it.', 'Turn it to the channel that you want and press it.'], { c: ['jog'], go: 'u:chan', p: Q }),
  T('Change between Live and Store & Forward', 'mode, quality, file, delay, modus', ['Press the JOG on the home screen.', 'Turn it to Mode and press it.', 'Choose Live for a stream at once, or Store & Forward for a high quality with a long delay.'], { c: ['jog'], go: 'u:mode', p: Q }),
  T('Connect one camera', 'sdi, video input, aansluiten', ['Connect the camera to SDI input 1.', 'The home screen shows the picture and its resolution.'], { m: A, c: ['sdi1'], go: 'u:home', p: 'q8' }),
  T('Connect several cameras', 'multi-camera, four cameras, meerdere cameras', ['Connect the first camera to SDI input 1 and the others in order.', 'The unit always starts with one camera. Change to several cameras in LiveU Central or in the LiveU Control+ app.'], { m: A, c: ['sdi1', 'sdi2', 'sdi3', 'sdi4'], go: 'u:home', p: 'q8' }),
  T('Connect the camera', 'sdi, hdmi, video input, aansluiten', ['Connect the camera with SDI or HDMI.', 'If both are connected, the unit uses SDI.'], { m: B, c: ['sdi', 'hin'], go: 'u:home', p: 'q6' }),
  T('Put SIM cards in', 'simkaart, sim card, slot, modem', ['Switch the unit off.', 'Unscrew the front cover if it is there, and pull it off.', 'The slots are numbered 1 to 6. The top row is A and the bottom row is B.', 'Put the cards in, in any order, and put the cover back.'], { c: ['sim'], p: [...Q, 'kit'] }),
  T('Change between SIM A and SIM B', 'dual sim, provider, liveu central, wisselen', ['Do this in LiveU Central, for one modem or for all modems at once.'], { c: ['sim'], p: Q }),
  T('Connect the antennas', 'antenna, wifi, cellular, antenne', ['Connect the two WiFi antennas.', 'Connect external antennas for the modems to MAIN ANT and AUX ANT.', 'The place and the type depend on local rules. Ask LiveU for advice.'], { c: ['wifi1', 'wifi2', 'main', 'aux'], p: [...Q, ...D] }),
  T('Use a second power supply as a backup', 'redundant power, dc, backup, noodstroom', ['Connect the power cord to the mains input.', 'Also connect the power adapter to the DC input.'], { c: ['ac', 'dc'], p: Q }),
  T('See if the unit is streaming', 'status, bandwidth, kbps', ['Look at the bottom of the home screen. It says Streaming and shows the bandwidth.'], { c: ['lcd'], go: 'u:live', p: Q }),
  T('See the picture from the station', 'video return, monitor, terugkijken', ['Connect a monitor to HDMI OUT.'], { c: ['hout'], p: ['q6', ...D] })
 ],
 menus: { title: 'The display', intro: 'A working copy of the display, redrawn from the pictures in LiveU’s quick start guides.', frame: 'menu.html', tabs: [
  { n: 'Screens', p: 'q8', items: [I('Home screen', 'u:home', 'q8', 'Camera, mode, delay, channel, sound level and state.'), I('Streaming', 'u:live', 'q8', 'The state and the bandwidth.'), I('Main menu', 'u:menu', 'q8', 'Opens with the JOG.', 'Control App Pairing, Interfaces, Mode, Delay, Channel'), I('Mode', 'u:mode', 'q8', 'How the video goes to the station.', 'Live, Store & Forward'), I('Channels', 'u:chan', 'q8', 'Where the video goes. An eye means a virtual group, for a preview in LiveU Central.')] } ] },
 modelNote: 'The size is from LiveU’s data sheets: 436 x 44 x 280 mm. The places of the parts were measured in LiveU’s photos of the front and the back.',
 unsure: ['The front of the LU610S-M is only pictured with the LU810 name plate in its quick start guide. Its own name plate is on a photo in the data sheet.', 'The underside is not pictured and is drawn plain.', 'The places of the screws on the top are estimated from a photo at an angle.'],
 gaps: [
  'The models are the M versions, with modems. The versions without modems have no SIM slots. LiveU does not picture them.',
  'The SIM slots are drawn open, as in the quick start guide. The data sheet pictures a cover with two thumb screws over them.',
  'The ears for a rack are in the box but are not pictured, so they are not drawn.',
  'The screens for Control App Pairing, Interfaces and Delay, and the items lower in the menu, are not pictured.',
  'LiveU does not say what the tally connector and the USB ports are for.',
  'LiveU calls the button with the triangle Start/Stop, Reset and Power/Play. It does not describe the reset.',
  'The full user guides are not public.',
  'Channel names from the pictures are replaced by our own, and the logos by plain text.'
 ],
 build: (k, id) => LiveURack(k, id)
});
}

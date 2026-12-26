/* LiveU LU800. Facts: LiveU's quick start articles (support.liveu.tv) and the LU800 data sheet. */
{
const T = (n, say, steps, o) => ({ n, say, steps, ...o }), I = (n, go, p, what, opts) => ({ n, go, p, what, ...(opts ? { opts } : {}) }), HS = 'Shows up as an icon at the top of the screen. Tap the icon for the settings of the headset.';
const sdi = i => ({ id: 'sdi' + i, n: 'SDI input ' + i, label: i == 1 ? '1 (12G)' : String(i), g: 'sdi', what: i == 1 ? 'For the first camera. Always connect one camera here, with one camera and with several.' : `For camera ${i}, in one of the modes for several cameras.`, ...(i == 1 ? { spec: [['Signals', '12G, 3G, HD and SD-SDI'], ['4K', 'One 12G cable, or four 3G cables']] } : { spec: [['Several cameras', 'Needs the PRO2 licence for two or PRO4 for four']] }), p: ['con', 'data'], go: i == 1 ? 'home' : 'tab:multi', k: 'camera bnc video input ingang' });
Guide({
 title: 'LiveU LU800', maker: 'LiveU', example: 'go live, four cameras, SIM card, headset',
 intro: 'A field unit for in a backpack that sends up to four cameras over mobile networks, WiFi and network cables at the same time.',
 manual: { url: PAGE.over[1], name: 'LU800 quick start guide (web pages)', date: 'LiveU support site, August 2024', size: '4 articles', label: k => PAGE[k][0], page: PAGE_URL, note: 'LiveU does not publish the full user guide, so this guide only covers what the quick start pages and the data sheet say.' },
 sources: [{ n: 'LiveU LU800 data sheet: size, inputs, power', url: PAGE.data[1] }, { n: 'LiveU: SIM Card Kit, getting started', url: PAGE.kit[1] }],
 dist: 12.5, center: [0, 0, 0], floor: -3.52,
 views: { main: { n: 'Front and SDI side', az: 34, el: 12, d: 13 }, front: { n: 'Straight on', az: 0, el: 0, d: 11.5 }, right: { n: 'SDI side', az: 86, el: 3, d: 11.5 }, left: { n: 'Power side', az: -86, el: 3, d: 11.5 }, two: { n: 'Front and power side', az: -38, el: 14, d: 13 }, wide: { n: 'Further away', az: 30, el: 14, d: 21 } },
 groups: [{ id: 'front', n: 'Front', zoom: 9 }, { id: 'sdi', n: 'SDI side', zoom: 7 }, { id: 'pow', n: 'Power and network side', zoom: 7 }],
 start: { n: 'Pick a part', what: 'Drag to turn the unit. Tap a part to read what it does. Below you can practise on a working copy of the home screen.' },
 controls: [
  { id: 'lcd', n: 'Touch screen', label: 'No label', g: 'front', what: 'Shows the picture of the camera. You do everything on the unit with this screen.', spec: [['Size', '7 inch'], ['Type', 'Capacitive touch screen']], p: ['home', 'data'], go: 'home', k: 'display lcd scherm menu' },
  { id: 'pwr', n: 'Power button', label: 'Power symbol', g: 'sdi', what: 'Switches the unit on.', use: 'Press it for about two seconds. To switch off, use the power button on the screen.', p: 'over', go: 'home', try: [['Press', 'pbtn']], k: 'on off aan uit switch knop' },
  { id: 'usbc', n: 'USB-C port', label: 'SS and USB symbol', g: 'sdi', what: 'LiveU pictures this port but does not explain it.', p: ['con', 'data'], k: 'usb type c' },
  { id: 'sd', n: 'SD card slot', label: 'SD CARD', g: 'sdi', what: 'For a full-size SD card.', p: ['con', 'data'], k: 'memory card kaart' },
  sdi(1), sdi(2), sdi(3), sdi(4),
  { id: 'hdmi', n: 'HDMI output', label: 'HDMI OUT', g: 'sdi', what: 'For a monitor that shows Video Return, the picture from the station.', p: ['con', 'data'], k: 'monitor return uitgang' },
  { id: 'usb', n: 'USB port for files', label: 'SS and USB symbol', g: 'sdi', what: 'For a USB stick, to send files from it.', p: 'con', k: 'stick flash drive bestanden' },
  { id: 'rc', n: 'USB port for the remote control', label: 'RC and USB symbol', g: 'pow', what: 'For the wired remote control that comes with the unit, or for extra modems.', spec: [['Extra modems', 'Two']], p: ['con', 'data'], k: 'afstandsbediening modem rc' },
  { id: 'hs1', n: 'Headset connector 1', label: 'Headset symbol 1', g: 'pow', what: 'For a headset. Use this one for IFB or intercom.', use: HS, p: 'con', go: 'tab:multi,say:head', k: 'headphone microphone intercom ifb koptelefoon' },
  { id: 'hs2', n: 'Headset connector 2', label: 'Headset symbol 2', g: 'pow', what: 'For a second headset.', use: HS, p: 'con', go: 'tab:multi,say:head', k: 'headphone microphone koptelefoon' },
  { id: 'eth1', n: 'Network port 1', label: 'ETH1', g: 'pow', what: 'Connects the unit to a network with a cable. It counts as one of the connections.', p: ['con', 'data'], go: 'say:net', k: 'ethernet lan rj45 netwerk internet' },
  { id: 'eth2', n: 'Network port 2', label: 'ETH2', g: 'pow', what: 'A second network connection with a cable.', p: ['con', 'data'], go: 'say:net', k: 'ethernet lan rj45 netwerk internet' },
  { id: 'bat', n: 'External battery input', label: 'BAT-IN 10-17 VDC', g: 'pow', what: 'For an external battery, with LiveU cable CBL00467.', spec: [['Voltage', '10 to 17 V on the unit, 12 to 17 V in the data sheet']], p: ['con', 'data'], go: 'say:bat', k: 'd-tap v-mount anton bauer accu' },
  { id: 'dc', n: 'Power supply input', label: 'DC-IN 19 VDC', g: 'pow', what: 'For the power adapter that comes with the unit.', spec: [['Voltage', '19 V'], ['Internal battery', '4 hours']], p: ['con', 'data'], go: 'say:bat', k: 'adapter stroom opladen charge voeding' },
  { id: 'led', n: 'Small light', label: 'No label', g: 'pow', what: 'LiveU pictures this light next to the power input but does not explain it.', p: 'con', k: 'led lamp' },
  { id: 'sim', n: 'Cover of the SIM slots', label: 'B and A', g: 'pow', what: 'Behind this cover are two rows of eight slots for micro SIM cards. The bottom row is A and the top row is B.', use: 'Loosen the two screws and gently pull the flap down.', spec: [['SIM cards', '16, two for each modem']], p: ['sim', 'kit'], k: 'simkaart sim card modem' },
  { id: 'anta', n: 'Antenna connectors 1 to 4', label: '4 to 1', g: 'pow', what: 'For external antennas for the mobile networks, with a breakout cable. These connectors are provided on request.', p: ['con', 'sim'], k: 'antenne cellular 5g' },
  { id: 'antb', n: 'Antenna connectors 5 to 8', label: '8 to 5', g: 'pow', what: 'For external antennas for the mobile networks, with a breakout cable. These connectors are provided on request.', p: ['con', 'sim'], k: 'antenne cellular 5g' },
  { id: 'gps', n: 'GPS antenna connector', label: 'GPS', g: 'pow', what: 'For the GPS antenna cable. It is only used with the external antennas.', p: ['over', 'con'], k: 'antenne position' }
 ],
 tasks: [
  T('Go live', 'start streaming, on air, uitzenden, live gaan', ['Press the power button for about two seconds.', 'Connect the camera to SDI 1.', 'Choose a channel on the home screen.', 'Tap START.'], { c: ['pwr', 'sdi1', 'lcd'], go: 'home', p: 'over' }),
  T('Stop the broadcast', 'end, off air, stoppen', ['Tap STOP on the screen.'], { c: ['lcd'], go: 'say:start', p: 'over' }),
  T('Switch the unit on', 'power, start, aanzetten', ['Press the power button for about two seconds.', 'Wait for the home screen.'], { c: ['pwr'], go: 'home', p: 'over' }),
  T('Switch the unit off or restart it', 'power off, shut down, reboot, uitzetten, herstarten', ['Tap STOP if you are sending.', 'Tap the power symbol at the top right of the screen.', 'Tap Shut Down or Restart.'], { c: ['lcd'], go: 'say:pow', p: 'over' }),
  T('Send several cameras at the same time', 'multi-camera, multi-hq, four cameras, meerdere cameras', ['Connect one camera to SDI 1 and the others to SDI 2, 3 and 4.', 'Tap MULTI-CAMERA at the bottom of the screen.', 'Use the Multi-HQ mode. You can send the sound of SDI 1 only, or of each camera.'], { c: ['sdi1', 'sdi2', 'sdi3', 'sdi4'], go: 'tab:multi', p: 'con' }),
  T('Switch between cameras on the unit', 'field switcher, camera wisselen, schakelen', ['Use the Field Switcher mode. Only one camera goes to the server.', 'Choose the camera in the preview area. You can do this while you are sending.'], { c: ['lcd'], go: 'tab:multi,say:prev', p: 'con' }),
  T('Let the station switch the cameras', 'station switcher, remote, liveu central, regie', ['Use the Station Switcher mode.', 'The operator then changes the camera in LiveU Central.'], { c: ['lcd'], go: 'tab:multi', p: 'con' }),
  T('Change the delay', 'latency, vertraging, seconds', ['Tap the box with the seconds on the home screen.', 'The default is 5 seconds.'], { c: ['lcd'], go: 'say:delay', p: 'home' }),
  T('Change between Live and Store and Forward', 'mode, quality, file, opnemen', ['Tap the box with Live on the home screen.'], { c: ['lcd'], go: 'say:live', p: 'home' }),
  T('Choose a channel', 'destination, server, kanaal, bestemming', ['Tap the channel box on the home screen.'], { c: ['lcd'], go: 'say:chan', p: 'home' }),
  T('Connect to WiFi or a network', 'wifi, ethernet, cellular, modem, netwerk', ['For a cable, use ETH1 or ETH2.', 'Tap the round symbol with a number at the top of the screen.', 'Change the mobile, WiFi or network cable settings.'], { c: ['eth1', 'eth2', 'lcd'], go: 'say:net', p: 'home' }),
  T('Control the unit with a phone', 'pairing, qr code, liveu control app, remote, telefoon', ['Tap the square code at the top of the screen.', 'Pair the unit with the LiveU Control app.'], { c: ['lcd'], go: 'say:qr', p: 'home' }),
  T('Put SIM cards in', 'simkaart, sim card, slot, modem', ['Loosen the two screws and gently pull the flap down.', 'The slots are numbered 1 to 8. The bottom row is A and the top row is B.', 'Put the cards in, in any order. The unit first uses the cards in row A.', 'Close the flap and tighten the screws.', 'Leave cards that came in the unit where they are.'], { c: ['sim'], p: 'sim' }),
  T('Change between SIM A and SIM B', 'dual sim, provider, wisselen', ['Tap the round symbol with a number at the top of the screen.', 'You can choose A or B for each modem.'], { c: ['lcd', 'sim'], go: 'say:net', p: 'sim' }),
  T('Talk with the station', 'intercom, ifb, headset, talkback, koptelefoon', ['Connect the headset to headset connector 1.', 'An icon of a headset shows at the top of the screen. Tap it for the settings.'], { c: ['hs1'], go: 'tab:multi,say:head', p: 'con' }),
  T('See the picture from the station', 'video return, monitor, terugkijken', ['Tap VIDEO RETURN on the screen.', 'Or connect a monitor to HDMI OUT.'], { c: ['hdmi', 'lcd'], go: 'say:ret', p: ['con', 'data'] }),
  T('Send files from a USB stick', 'file transfer, clips, bestanden', ['Put the stick in the USB port next to HDMI OUT.', 'Tap FILES on the screen.'], { c: ['usb', 'lcd'], go: 'say:files', p: 'con' }),
  T('See how full the battery is', 'charge, remaining time, accu', ['Look at the battery at the top of the screen.', 'Tap it for the time that is left, or the state of charging.'], { c: ['lcd'], go: 'say:bat', p: 'home' }),
  T('Use an external battery', 'anton bauer, v-mount, d-tap, accu', ['Connect the battery to BAT-IN with LiveU cable CBL00467.', 'LiveU sells a D-TAP cable and adapters for Anton Bauer and V-mount batteries.'], { c: ['bat'], go: 'say:bat', p: ['con', 'over'] })
 ],
 menus: { title: 'The touch screen', intro: 'A working copy of the home screen, redrawn from LiveU’s two pictures: with one camera and with four cameras. LiveU does not picture the other screens, so a tap there gives LiveU’s explanation.', frame: 'menu.html', tabs: [
  { n: 'Home screen', p: 'home', items: [I('Streaming mode', 'say:live', 'home', 'How the video goes to the station.', 'Live, Store and Forward'), I('Delay', 'say:delay', 'home', 'Default 5 seconds.'), I('Channel', 'say:chan', 'home', 'Where the video goes.'), I('Pairing', 'say:qr', 'home', 'With the LiveU Control app.'), I('Network connections', 'say:net', 'home', 'Settings of all connections.', 'Cellular, Wi-Fi, Ethernet'), I('Resolution', 'say:res', 'home', 'Connected cameras and their resolution.'), I('Battery', 'say:bat', 'home', 'Time that is left, or charging.'), I('Settings', 'say:set', 'home', 'Settings of the unit.'), I('Power', 'say:pow', 'home', 'Switch off or restart.', 'Shut Down, Restart')] },
  { n: 'Tabs at the bottom', p: 'home', items: [I('Camera', 'home', 'home', 'One camera.'), I('Multi-camera', 'tab:multi', 'con', 'Several cameras.', 'Multi-HQ, Field Switcher, Station Switcher'), I('Intercom', 'say:ifb', 'con', 'Talk with the station.'), I('Video Return', 'say:ret', 'data', 'The picture from the station.'), I('Files', 'say:files', 'con', 'Send files.'), I('Databridge', 'say:db', 'data', 'High-speed connection for other devices, with an access point.')] } ] },
 modelNote: 'The size is from LiveU’s data sheet: 175 x 280 x 65 mm with the 4 hour battery. The places of the connectors were measured in LiveU’s photos of both sides.',
 unsure: ['LiveU does not picture the back. Only its outline from the side is known, so the back is drawn plain.', 'The front is only pictured at an angle, so the places of the two names on it are estimated.', 'The cover of the SIM slots is drawn closed.'],
 gaps: [
  'The model is the LU800-PRO with four SDI inputs. The LU800-HDR has one SDI and one HDMI input. LiveU does not picture its connectors.',
  'LiveU numbers the antenna connectors from 8 to 1 in one photo and from 1 to 8 in another. The model follows the photo in Connections.',
  'The screens behind the buttons are not pictured, also not the screen during a transmission.',
  'LiveU does not explain Metadata, Storing, Test, the arrow with 50%, the USB-C port, the holes and the small light.',
  'LiveU’s data sheet gives 12 to 17 V for the external battery input, the unit itself says 10 to 17 V.',
  'The full user guide is not public.',
  'Channel names from the pictures are replaced by an example, and the logos by plain text.'
 ],
 build: k => LiveULU800(k)
});
}

/* Lumens OIP-A60D. Facts: the maker's user manual 1.0. p = printed page, PDF page = p + 1; p above 100 = page p - 100 of the OIP-A60C manual, which describes the settings. Size: product page. */
{
const T = (n, say, steps, x) => ({ n, say, steps, ...x }), tab = WEBUI.tab(LUMWEB[0]), up = p => [].concat(p).map(n => n + 100);
Guide({
 title: 'Lumens OIP-A60D', maker: 'Lumens', example: 'no picture, LAN2, rotate',
 intro: 'A decoder that shows a picture from the network on a monitor, up to 4K at 60 Hz. It works with OIP-A60E encoders and is set up on the OIP-A60C controller. Turn the 3D model, tap a part to read what it does, or practise with the copy of its settings page.',
 manual: { url: A60URL.d, name: 'Lumens OIP-A60D User Manual, English, version 1.0 (PDF)', offset: 1, page: p => p > 100 ? A60URL.c + '#page=' + (p - 99) : A60URL.d + '#page=' + (p + 1), label: p => p > 100 ? 'page ' + (p - 100) + ' of the OIP-A60C manual' : 'page ' + p, note: 'Page numbers are the ones printed in the manuals. The links open the PDF one page further, on the same page. The settings are only in the manual of the OIP-A60C.' },
 sources: [{ n: 'Lumens OIP-A60C User Manual, English, version 1.0 (settings of the decoder)', url: A60URL.c }, { n: 'Lumens, product page of the OIP-A60D (photos, size and formats)', url: 'https://www.mylumens.com/en/Products_detail/1168/OIP-A60D' }],
 dist: 15, center: [0, 0, 0], floor: -.6,
 views: { main: { n: 'Front and top', az: -22, el: 28, d: 16 }, front: { n: 'Front', az: 0, el: 4, d: 13.4 }, rear: { n: 'Rear', az: 180, el: 4, d: 13.4 }, side: { n: 'Side', az: 78, el: 10, d: 12.5 }, top: { n: 'Top', az: 0, el: 89, d: 16 } },
 groups: [{ id: 'front', n: 'Front', zoom: 6 }, { id: 'rear', n: 'Rear', zoom: 6 }, { id: 'case', n: 'Case', zoom: 8 }],
 controls: [
  { id: 'power', n: 'Power light', label: 'POWER', g: 'front', what: 'Tells if the box has power.', pos: [['On', 'Has power'], ['Blinks', 'Starting'], ['Off', 'No power']], p: 2, k: 'led' },
  { id: 'status', n: 'Status light', label: 'STATUS', g: 'front', what: 'Green light that tells what the box does.', pos: [['On', 'Works normally'], ['Blinks', 'No encoder or no picture'], ['Blinks slowly', 'Updating the firmware'], ['Blinks fast', 'Find Me is on'], ['Off', 'No power or no network']], p: 2, go: 'web:dc4', k: 'led find me' },
  { id: 'usb2', n: 'USB 2.0 sockets', label: 'USB 2.0', g: 'front', what: 'Two sockets for USB devices that work with a computer on the encoder.', spec: [['Power', '1.5 A for both together']], p: 2, k: 'camera stick kvm' },
  { id: 'usb1', n: 'USB 1.1 sockets', label: 'USB 1.1', g: 'front', what: 'Two sockets for USB devices that work with a computer on the encoder.', spec: [['Power', '1 A for both together']], p: 2, k: 'keyboard mouse kvm' },
  { id: 'dc', n: 'Power input', label: '12V', g: 'rear', what: 'For a power adapter, when the switch has no PoE+.', spec: [['Power', '12 V DC']], p: [3, 4], k: 'adapter stroom' },
  { id: 'reset', n: 'Reset hole', label: 'RESET', g: 'rear', what: 'Puts all settings back to the factory settings.', use: 'With the power on, hold it with a pointed tool for at least 5 seconds. The box restarts.', warn: 'You lose your own settings.', p: 3, go: 'web:dc6', k: 'factory default pin' },
  { id: 'lan1', n: 'Network port 1', label: 'LAN1(POE+)', g: 'rear', what: 'For the picture, control and Dante sound. A PoE+ switch powers the box through this cable.', warn: 'Connect only one LAN port to the switch, unless you make a separate Dante network.', p: 3, go: 'web:dip', k: 'ethernet rj45 poe' },
  { id: 'lan2', n: 'Network port 2', label: 'LAN2', g: 'rear', what: 'Does the same as LAN1, without power. The OIP-A60C can make it a port for Dante only.', p: [3, 6], go: 'web:dd4', k: 'ethernet rj45 dante' },
  { id: 'sfp', n: 'Fiber network port', label: 'LAN3(SFP)', g: 'rear', what: 'For a fiber cable to a 1 Gbps switch. You buy the SFP module separately, single-mode or multimode.', p: 3, k: 'optical glasvezel' },
  { id: 'hout', n: 'HDMI output', label: 'HDMI OUT', g: 'rear', what: 'To the monitor.', p: 3, go: 'web:dv2', k: 'display screen' },
  { id: 'aout', n: 'Audio output', label: 'AUDIO OUT', g: 'rear', what: 'Analog stereo sound to an amplifier.', spec: [['Connector', '3.5 mm stereo, unbalanced']], p: 3, go: 'web:da4', k: 'speaker amplifier jack' },
  { id: 'spdif', n: 'Optical audio input', label: 'S/PDIF IN', g: 'rear', what: 'Digital sound that goes back to an encoder.', p: 3, go: 'web:da6', k: 'toslink return' },
  { id: 'rs232', n: 'RS-232 terminal', label: 'RS232', g: 'rear', what: 'Serial control in both directions, with TX, RX and G.', p: 3, go: 'web:ds5', k: 'serial' },
  { id: 'irin', n: 'IR input', label: 'IR IN', g: 'rear', what: 'For an infrared receiver. The signal goes to the emitter at an encoder.', p: 3, k: 'infrared remote' },
  { id: 'irout', n: 'IR output', label: 'IR OUT', g: 'rear', what: 'For an infrared emitter. It sends what the receiver at an encoder gets.', p: 3, k: 'infrared remote' },
  { id: 'vents', n: 'Air slots', label: 'No label', g: 'case', what: 'Let the warm air out, on both sides. Keep them free.', p: 8, k: 'cooling heat ventilation' },
  { id: 'mount', n: 'Screw holes for the brackets', label: 'No label', g: 'case', what: 'For the two brackets in the box, with two screws on each side.', p: 4, k: 'mounting rack wall montage' }
 ],
 tasks: [
  T('Connect the box', 'install hdmi network cable', ['HDMI OUT to the monitor.', 'One LAN port to a 1 Gbps switch. LAN1 also gives power when the switch has PoE+; otherwise use an adapter on 12V.'], { p: [3, 4], part: 'lan1' }),
  T('No picture on the monitor', 'black screen no video geen beeld', ['Look at STATUS. When it blinks, there is no encoder or no picture. When it is off, there is no power or network.', 'Make a route on the controller.', 'Multicast Address Prefix must be the same as on the encoder.'], { p: [2, 139], part: 'status', go: 'web:dm2' }),
  T('Choose the output format', 'resolution 4k 1080p', ['Open the options, Video.', 'Choose Output Resolution. Pass-Through is the factory setting.'], { p: 117, go: 'web:dv2' }),
  T('Turn the picture', 'rotate portrait upside down 90', ['Open the options, Video.', 'Choose the angle at Rotate and Flip.'], { p: 117, go: 'web:dv6' }),
  T('The picture does not fill the screen', 'aspect ratio black bars stretch', ['Open the options, Video.', 'Choose Fill or Stretch at Stretch Type. It belongs to the video wall settings.'], { p: 117, go: 'web:dv5' }),
  T('Switch the monitor off when there is no picture', 'standby power save no signal', ['Open the options, Video.', 'Switch Turn off Screen on Video Lost on and type the time.'], { p: 117, go: 'web:dv4' }),
  T('Show your own picture when there is no video', 'background logo idle image', ['Open the options, Idle & Logo Images.', 'Load a JPEG of at most 3 MB and 1920 x 1080. Press Apply.'], { p: 120, go: 'web:di1' }),
  T('Show the IP address on the monitor', 'osd find address', ['Open the options, Commands.', 'Press Show OSD.'], { p: [7, 123], go: 'web:dc1' }),
  T('The address begins with 169.254', 'dhcp auto-ip no address', ['The box found no DHCP server, so it chose its own address. Check the cable and the network.'], { p: 7, part: 'lan1' }),
  T('Use a separate network for Dante', 'dante lan2 audio independent', ['Connect LAN1 or LAN3 to the network of the picture and LAN2 to the network for Dante.', 'Make LAN2 the Dante port in the options, Network.'], { p: [6, 119], part: 'lan2', go: 'web:dd4' }),
  T('Send sound back to the source', 'audio return arc spdif', ['Connect the sound to S/PDIF IN, or use the sound of the monitor.', 'Choose TOSLINK or HDMI at Source Select.', 'Make the route on the controller, Audio Return Routing.'], { p: [3, 118], part: 'spdif', go: 'web:da6' }),
  T('Use a keyboard and mouse at the screen', 'kvm usb remote control pc', ['Connect them to the USB sockets on the front.', 'Connect USB HOST of the encoder to the computer.'], { p: [2, 4], part: 'usb1' }),
  T('Set a fixed IP address', 'static ip dhcp vast', ['Open the options, Network.', 'Choose Static, type the addresses and press Apply & Reboot.'], { p: [116, 119], go: 'web:dn1' }),
  T('Open the settings', 'web page options login', ['Open the web page of the OIP-A60C controller.', 'Choose Status, then Decoders, and click the icon Option.'], { p: [7, 113], go: 'web:dv1' }),
  T('Find this box in a rack', 'identify find me blink', ['Open the options, Commands.', 'Press Find Me. STATUS blinks fast.'], { p: [2, 123], go: 'web:dc4' }),
  T('Set up the serial port', 'rs232 baud rate', ['Open the options, RS-232.', 'Set the speed of your device. 9,600 bps is the factory setting.'], { p: 122, part: 'rs232', go: 'web:ds5' }),
  T('Mute the analog sound', 'volume audio silence', ['Open the options, Audio.', 'Switch Mute on or lower Volume.'], { p: 118, go: 'web:da5' }),
  T('Reset to factory settings', 'default erase fabrieksinstellingen', ['Hold RESET with a pointed tool for at least 5 seconds.', 'Or open the options, Commands, and press Factory Reset.'], { p: [3, 123], part: 'reset', go: 'web:dc6', warn: 'You lose your own settings.' }),
  T('Mount the box', 'install bracket rack montage', ['Take the power away.', 'Screw the brackets to the sides, two screws on each side.', 'Fix them with your own screws.'], { p: 4, part: 'mount' })
 ],
 menus: { title: 'Practice settings', intro: 'A working copy of the settings of this decoder, in the web page of the OIP-A60C controller.', frame: 'menu.html', tabs: [{ ...tab, p: up(tab.p), items: tab.items.map(i => ({ ...i, p: up(i.p) })) }] },
 modelNote: 'Built from the photos and the size on the maker’s product page, 215 x 25 x 160 mm, and checked with the drawings on pages 2 to 4 of the manual.',
 unsure: ['The heights of the connectors are measured in the photos.'],
 gaps: ['The underside is not in any picture, so it is plain on the model.', 'The brackets are in the box, but not on the model.', 'The maker’s name on the lid is left out of the model.'],
 build: k => LumensA60(k, 'd')
});
}

/* Lumens OIP-A60E. Facts: the maker's user manual 1.0. p = printed page, PDF page = p + 1; p above 100 = page p - 100 of the OIP-A60C manual, which describes the settings. Size: product page. */
{
const T = (n, say, steps, x) => ({ n, say, steps, ...x }), tab = WEBUI.tab(LUMWEB[0]), up = p => [].concat(p).map(n => n + 100);
Guide({
 title: 'Lumens OIP-A60E', maker: 'Lumens', example: 'audio in, EDID, status light',
 intro: 'An encoder that puts the picture of an HDMI source on the network, up to 4K at 60 Hz. It works with OIP-A60D decoders and is set up on the OIP-A60C controller. Turn the 3D model, tap a part to read what it does, or practise with the copy of its settings page.',
 manual: { url: A60URL.e, name: 'Lumens OIP-A60E User Manual, English, version 1.0 (PDF)', offset: 1, page: p => p > 100 ? A60URL.c + '#page=' + (p - 99) : A60URL.e + '#page=' + (p + 1), label: p => p > 100 ? 'page ' + (p - 100) + ' of the OIP-A60C manual' : 'page ' + p, note: 'Page numbers are the ones printed in the manuals. The links open the PDF one page further, on the same page. The settings are only in the manual of the OIP-A60C.' },
 sources: [{ n: 'Lumens OIP-A60C User Manual, English, version 1.0 (settings of the encoder)', url: A60URL.c }, { n: 'Lumens, product page of the OIP-A60E (photos, size and formats)', url: 'https://www.mylumens.com/en/Products_detail/1169/OIP-A60E' }],
 dist: 15, center: [0, 0, 0], floor: -.6,
 views: { main: { n: 'Front and top', az: -22, el: 28, d: 15 }, front: { n: 'Front', az: 0, el: 4, d: 12.5 }, rear: { n: 'Rear', az: 180, el: 4, d: 12.5 }, side: { n: 'Side', az: 78, el: 10, d: 11 }, top: { n: 'Top', az: 0, el: 89, d: 14 } },
 groups: [{ id: 'front', n: 'Front', zoom: 6 }, { id: 'rear', n: 'Rear', zoom: 6 }, { id: 'case', n: 'Case', zoom: 8 }],
 controls: [
  { id: 'power', n: 'Power light', label: 'POWER', g: 'front', what: 'Tells if the box has power.', pos: [['On', 'Has power'], ['Blinks', 'Starting'], ['Off', 'No power']], p: 2, k: 'led' },
  { id: 'status', n: 'Status light', label: 'STATUS', g: 'front', what: 'Tells if there is a picture.', pos: [['On', 'Gets a picture'], ['Blinks', 'No picture'], ['Off', 'Starting, or no network']], p: 2, k: 'led' },
  { id: 'dc', n: 'Power input', label: '12V', g: 'rear', what: 'For a power adapter, when the switch has no PoE.', spec: [['Power', '12 V DC, 2 A']], p: [3, 4], k: 'adapter stroom' },
  { id: 'reset', n: 'Reset hole', label: 'RESET', g: 'rear', what: 'Puts all settings back to the factory settings.', use: 'With the power on, hold it with a pointed tool for at least 5 seconds. The box restarts.', warn: 'You lose your own settings.', p: 3, go: 'web:ec6', k: 'factory default pin' },
  { id: 'lan1', n: 'Network port', label: 'LAN(POE)', g: 'rear', what: 'Sends the picture and control signals to the network. A PoE switch powers the box through this cable.', warn: 'Use LAN or OPTICAL, not both on the switch. The box may then fail.', p: 3, go: 'web:eip', k: 'ethernet rj45 poe' },
  { id: 'sfp', n: 'Fiber network port', label: 'OPTICAL', g: 'rear', what: 'The same for a fiber cable. You buy the SFP module separately, single-mode or multimode.', p: 3, k: 'sfp glasvezel' },
  { id: 'hin', n: 'HDMI input', label: 'HDMI IN', g: 'rear', what: 'For the source, such as a computer.', p: 3, go: 'web:ev3', k: 'laptop camera' },
  { id: 'hout', n: 'HDMI output', label: 'HDMI OUT', g: 'rear', what: 'Shows the same picture on a monitor nearby.', p: 3, k: 'loop through display' },
  { id: 'aout', n: 'Audio input or output', label: 'AUDIO IN/OUT', g: 'rear', what: 'Analog stereo sound, in or out. You choose the direction.', spec: [['Signal', 'Stereo, unbalanced']], p: 3, go: 'web:ea1', k: 'speaker amplifier jack' },
  { id: 'spdif', n: 'Optical audio output', label: 'S/PDIF OUT', g: 'rear', what: 'Digital sound to an audio receiver.', p: 3, k: 'toslink' },
  { id: 'usbhost', n: 'USB socket for the computer', label: 'USB HOST', g: 'rear', what: 'To a USB port of the computer. The keyboard, mouse and other USB devices are on the decoder.', spec: [['Connector', 'USB-B, USB 2.0']], p: 3, k: 'kvm keyboard mouse' },
  { id: 'rs232', n: 'RS-232 terminal', label: 'RS232', g: 'rear', what: 'Serial control in both directions, with TX, RX and G.', p: 3, go: 'web:es5', k: 'serial' },
  { id: 'irin', n: 'IR input', label: 'IR IN', g: 'rear', what: 'For an infrared receiver. The signal goes to the emitter at a decoder.', p: 3, k: 'infrared remote' },
  { id: 'irout', n: 'IR output', label: 'IR OUT', g: 'rear', what: 'For an infrared emitter. It sends what the receiver at a decoder gets.', p: 3, k: 'infrared remote' },
  { id: 'vents', n: 'Air slots', label: 'No label', g: 'case', what: 'Let the warm air out, on both sides. Keep them free.', p: 7, k: 'cooling heat ventilation' },
  { id: 'mount', n: 'Screw holes for the brackets', label: 'No label', g: 'case', what: 'For the two brackets in the box, with two screws on each side.', p: 4, k: 'mounting rack wall montage' }
 ],
 tasks: [
  T('Connect the box', 'install hdmi network cable', ['HDMI IN to the source.', 'LAN or OPTICAL to a 1 Gbps switch. LAN also gives power when the switch has PoE; otherwise use an adapter on 12V.'], { p: [3, 4], part: 'hin' }),
  T('No picture from the source', 'black no signal status blinks', ['Look at STATUS. When it blinks, there is no picture on HDMI IN.', 'Try another EDID file in the options, Video.'], { p: [2, 114], part: 'status', go: 'web:ev1' }),
  T('No picture at the decoder', 'multicast no video', ['Multicast Address Prefix must be the same on the encoder and the decoder.'], { p: 139, go: 'web:em2' }),
  T('Make the audio socket an input', 'analog audio in microphone mixer', ['Open the options, Audio.', 'Choose Input at Analog Audio Direction.', 'Choose auto or Analog at Audio Input Mode.'], { p: 115, part: 'aout', go: 'web:ea1' }),
  T('Use less of the network', 'bandwidth bitrate', ['Open the options, Video.', 'Lower Maximum Bit Rate and press Apply.'], { p: 114, go: 'web:ev4' }),
  T('Load your own EDID', 'resolution source computer', ['Open the options, Video.', 'Press Upload, choose the file and press Apply.'], { p: 114, go: 'web:ev2' }),
  T('Use a keyboard and mouse at the screen', 'kvm usb remote control pc', ['Connect USB HOST to the computer.', 'Connect the keyboard and mouse to the decoder.'], { p: [3, 4], part: 'usbhost' }),
  T('Some USB devices do not work', 'usb not detected too many', ['One encoder takes at most seven USB devices. Take some away.'], { p: 139, part: 'usbhost' }),
  T('Set a fixed IP address', 'static ip dhcp vast', ['Open the options, Network.', 'Choose Static, type the addresses and press Apply & Reboot.'], { p: 116, go: 'web:en1' }),
  T('Open the settings', 'web page options login', ['Open the web page of the OIP-A60C controller.', 'Choose Status, then Encoders, and click the icon Option.'], { p: [6, 113], go: 'web:ev1' }),
  T('Find this box in a rack', 'identify find me blink', ['Open the options, Commands.', 'Press Find Me.'], { p: 123, go: 'web:ec4' }),
  T('Set up the serial port', 'rs232 baud rate', ['Open the options, RS-232.', 'Set the speed of your device. 9,600 bps is the factory setting.'], { p: 122, part: 'rs232', go: 'web:es5' }),
  T('Mute the analog sound', 'volume audio silence', ['Open the options, Audio.', 'Switch Mute on or lower Volume.'], { p: 115, go: 'web:ea5' }),
  T('Reset to factory settings', 'default erase fabrieksinstellingen', ['Hold RESET with a pointed tool for at least 5 seconds.', 'Or open the options, Commands, and press Factory Reset.'], { p: [3, 123], part: 'reset', go: 'web:ec6', warn: 'You lose your own settings.' }),
  T('Mount the box', 'install bracket rack montage', ['Take the power away.', 'Screw the brackets to the sides, two screws on each side.', 'Fix them with your own screws.'], { p: 4, part: 'mount' })
 ],
 menus: { title: 'Practice settings', intro: 'A working copy of the settings of this encoder, in the web page of the OIP-A60C controller.', frame: 'menu.html', tabs: [{ ...tab, p: up(tab.p), items: tab.items.map(i => ({ ...i, p: up(i.p) })) }] },
 modelNote: 'Built from the photos and the size on the maker’s product page, 215 x 25 x 120 mm, and checked with the drawings on pages 2 to 4 of the manual.',
 unsure: ['The heights of the connectors are measured in the photos.', 'The manual says that you choose the direction of AUDIO IN/OUT with API commands. The manual of the OIP-A60C shows it as a setting in the web page.'],
 gaps: ['The underside is not in any picture, so it is plain on the model.', 'The brackets are in the box, but not on the model.', 'The maker’s name on the lid is left out of the model.'],
 build: k => LumensA60(k, 'e')
});
}

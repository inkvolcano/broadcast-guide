/* Lumens OIP-N60C. Facts: the maker's user manual 1.0. p = printed page, PDF page = p + 1. Size and power: product page. */
{
const T = (n, say, steps, x) => ({ n, say, steps, ...x }), NO = 'Does nothing on this model.';
Guide({
 title: 'Lumens OIP-N60C', maker: 'Lumens', example: 'preset, IP address, reset',
 intro: 'A controller for OIP-N encoders and decoders. It keeps the route presets that you make in the Lumens Routing Switcher software, and runs them from its own web page. It has the case of the OIP-N60D, but most connectors do nothing here. Turn the 3D model, tap a part to read what it does, or practise with the copy of its web page.',
 manual: { url: LUMURL, name: 'Lumens OIP-N60C User Manual, English, version 1.0 (PDF)', offset: 1, note: 'Page numbers are the ones printed in the manual. The link opens the PDF one page further, on the same page.' },
 sources: [{ n: 'Lumens, product page of the OIP-N60C (photos and size)', url: 'https://www.mylumens.com/en/Products_detail/1166/OIP-N60C' }],
 dist: 14, center: [0, 0, 0], floor: -.76,
 views: { main: { n: 'Front and top', az: -24, el: 32, d: 13 }, front: { n: 'Front', az: 0, el: 4, d: 11 }, rear: { n: 'Rear', az: 180, el: 4, d: 11 }, side: { n: 'Side', az: 74, el: 10, d: 11 }, top: { n: 'Top', az: 0, el: 89, d: 13 } },
 groups: [{ id: 'front', n: 'Front', zoom: 6 }, { id: 'rear', n: 'Rear', zoom: 6 }, { id: 'case', n: 'Case', zoom: 8 }],
 controls: [
  { id: 'lan', n: 'Network port', label: 'ETHERNET', g: 'rear', what: 'For the web page and the other OIP devices. A switch with PoE (IEEE 802.3af) powers the box through this cable.', p: [3, 6], go: 'web:dh', k: 'ethernet rj45 poe power stroom' },
  { id: 'hout', n: 'HDMI output', label: 'HDMI OUT', g: 'rear', what: 'Shows only the firmware version and the IP address, at the bottom right of a black screen.', p: [3, 6, 15], k: 'monitor display ip address' },
  { id: 'ain', n: 'Audio input', label: 'AUDIO IN', g: 'rear', what: NO, p: [3, 15], k: 'sound mic' },
  { id: 'aout', n: 'Audio output', label: 'AUDIO OUT', g: 'rear', what: NO, p: [3, 15], k: 'sound speaker' },
  { id: 'usbc', n: 'USB-C port', label: 'TYPE-C', g: 'front', what: 'Only for power.', p: [3, 15], k: 'power stroom adapter' },
  { id: 'usba', n: 'USB-A port', label: 'USB', g: 'front', what: NO, p: [3, 15], k: 'stick webcam' },
  { id: 'reset', n: 'Reset hole', label: 'Round arrow', g: 'front', what: 'A small hole with a reset sign. The drawing shows it, but the manual does not explain it.', p: 3, k: 'factory reset pin' },
  { id: 'power', n: 'Power light', label: 'POWER', g: 'front', what: 'Red when the box has power.', p: 5, k: 'led' },
  { id: 'status', n: 'Status light', label: 'STATUS', g: 'front', what: 'Tells what the box does. The manual calls it Standby.', pos: [['Off', 'Starting'], ['Green', 'Ready'], ['Amber', 'You switched Hello on'], ['Red', 'Updating the firmware']], p: 5, go: 'web:he', k: 'led standby hello amber' },
  { id: 'menu', n: 'Menu dial', label: 'MENU', g: 'front', what: 'The drawing shows it, but the manual gives it no function on this model.', p: 3, k: 'rocker switch osd wheel' },
  { id: 'mount', n: 'Screw holes on the sides', label: 'No label', g: 'case', what: 'The small holes are for the two metal plates in the box, with M3 screws. The holes in the middle are for a tripod with a 1/4"-20 screw.', p: 3, k: 'mounting bracket tripod statief montage' }
 ],
 tasks: [
  T('Run a preset', 'route switch start recall', ['Open the web page, then Route Presets.', 'Press Start next to the preset.'], { p: 9, go: 'web:p2' }),
  T('Stop a preset', 'route end cancel', ['Open the web page, then Route Presets.', 'Press Stop next to the preset.'], { p: 9, go: 'web:p2' }),
  T('Change a preset', 'edit make route routing switcher import', ['Change it in the Lumens Routing Switcher software.', 'Import the presets into the OIP-N60C again.'], { p: [9, 15], go: 'web:p1' }),
  T('See why a preset did not work', 'error log execute history', ['Open the web page, then Route Presets.', 'Read Execute Log.'], { p: 9, go: 'web:p3' }),
  T('See which devices are online', 'status offline camera decoder', ['Open the web page, then Configured Devices.', 'Press Refresh. A green dot is online.'], { p: 8, go: 'web:rf' }),
  T('Find the IP address', 'network address ip opzoeken onvif', ['Connect a screen to HDMI OUT and read the address at the bottom right.', 'Or use the program ONVIF Device Manager on a computer in the same network.'], { p: 6, part: 'hout' }),
  T('Open the web page', 'login password browser wachtwoord admin', ['Type the IP address in a browser.', 'Log in with admin and 9999.'], { p: 7, part: 'lan', go: 'web:he' }),
  T('Set a fixed IP address', 'static ip dhcp off network vast', ['Open the web page, then Network.', 'Switch DHCP off, fill in the addresses and press Apply.'], { p: 10, go: 'web:ip' }),
  T('The address begins with 169.254', 'dhcp no address', ['The box got no address from the network. Check the cable and the DHCP server, or set a fixed address.'], { p: 10, part: 'lan', go: 'web:dh' }),
  T('Find this box in a rack', 'hello blink locate identify', ['Open the web page, then Dashboard.', 'Switch Hello on. The light blinks for one minute.'], { p: [5, 8], part: 'status', go: 'web:he' }),
  T('Change the password', 'user account admin wachtwoord', ['Open the web page, then User.', 'Type the old password and twice the new one, 4 to 32 letters and numbers.', 'Press Apply.'], { p: 12, go: 'web:p6' }),
  T('Forgot the password', 'lost login locked out vergeten', ['Ask your Lumens dealer or service center. The manual gives no other way.'], { p: 15 }),
  T('Save or load the settings', 'configuration import export backup', ['Open the web page, then Maintenance.', 'Press Export or Import at Configuration.'], { p: 13, go: 'web:m4' }),
  T('Update the firmware', 'software upgrade', ['Open the web page, then Maintenance.', 'Choose the file and press Upgrade. It takes 2 to 3 minutes. STATUS is red.'], { p: [5, 13], go: 'web:m3', warn: 'Do not switch the box off during the update.' }),
  T('Reset to factory settings', 'default erase fabrieksinstellingen', ['Open the web page, then Maintenance.', 'Tick what you want to keep: the network settings or the presets.', 'Press Reset.'], { p: 13, go: 'web:m8' }),
  T('No picture on HDMI', 'black screen no video geen beeld', ['This is normal. HDMI OUT shows only the firmware version and the IP address.'], { p: 15, part: 'hout' }),
  T('The computer does not see the box on USB', 'usb not detected', ['This is normal. TYPE-C is only for power, and USB does nothing.'], { p: 15, part: 'usbc' }),
  T('Set up the network switch', 'igmp snooping qos eee', ['Use a managed switch with 1 Gbps on every port.', 'Switch IGMP Snooping on.', 'Use QoS with 4 queues and strict priority if 100 Mbps and 1 Gbps devices share the network.', 'Switch EEE and other power saving off.'], { p: 15, part: 'lan' }),
  T('Mount the box', 'install plate tripod desk montage', ['Screw the two metal plates to the sides with the M3 screws, then screw them to a desk or wall.', 'Or put the box on a tripod with a 1/4"-20 screw.'], { p: 3, part: 'mount' })
 ],
 menus: { title: 'Practice web page', intro: 'A working copy of the web page. The box has no other menu.', frame: 'menu.html', tabs: [WEBUI.tab(LUMWEB[0])] },
 modelNote: 'Built from the photos and the size on the maker’s product page, 125 x 25 x 89 mm, and checked with the drawing on page 3 of the manual.',
 unsure: ['The manual says that the presets come from the Routing Switcher software, but not how you import them.'],
 gaps: ['The manual does not explain the reset hole or the MENU dial.', 'The underside is not in any picture, so it is plain on the model.', 'The metal plates are in the box, but not on the model.', 'The maker’s name on the lid is left out of the model.'],
 build: k => LumensOIP(k, 'd', [['Controller', 31.8, -32, 4.4, 0]])
});
}

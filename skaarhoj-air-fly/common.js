/* What all SKAARHOJ Blue Pill panels share: rear connections, network setup, the Reactor web pages. Facts: chapters 3.5 and 4 of the panel's own user manual.
   SkCommon({name, d}) : d = how many pages later chapter 4 starts than in the Air Fly manual. Page numbers are the printed ones (PDF page = p + 1). */
function SkCommon({ name, d = 0, usb = 'For accessories. ', q = {} }) {
  const p = (...a) => a.map(n => (q.remap || {})[n] || n + (n > 15 ? d : 0)), T = (n, say, steps, o) => ({ n, say, steps, ...o }), EST = 'The manual draws how the connections are arranged, but not where they sit on the rear and not to scale. So they are on a separate plate behind the panel, with standard connector sizes.';
  const rear = [
    { id: 'lan', n: 'Network', label: 'No label pictured', g: 'rear', what: 'Connects the panel to the network, for control over IP. A PoE switch powers the panel through the same cable.', spec: [['Connector', 'RJ45, 1 gigabit Ethernet'], ['Power', 'PoE, IEEE 802.3af/t, 5 to 15 W']], warn: 'Non-standard PoE, such as certain 24 V Ubiquiti models, does not work. Use shielded Cat6 (STP) cables.', p: p(10, 16), k: 'ethernet lan ip poe rj45 netwerk', go: 'ip' },
    { id: 'dc', n: 'Power input', label: 'No label pictured', g: 'rear', what: 'For the supplied power adapter. You do not need it when the network cable gives PoE power.', spec: [['Voltage', '12 V DC, centre positive'], ['Plug', '5.5 x 2.1 x 10 mm']], p: q.dc || p(10, 12, 13), k: 'adapter psu voeding stroom 12v' },
    { id: 'usbmicro', n: 'Micro USB', label: 'No label pictured', g: 'rear', what: 'Serial connection to a computer with the SKAARHOJ Firmware Updater. With it you can set the IP address when the network is not available.', p: p(10, 20), k: 'service port usb computer ip address firmware', go: 'updater' },
    { id: 'config', n: 'Config button', label: 'No label pictured', g: 'rear', what: 'Switches on the Wi-Fi access point of the panel. Hold it for about 3 seconds with a flat tool, such as a paperclip or a small screwdriver, and let go.', p: p(10, 18), k: 'wifi access point reset lost ip address draadloos' },
    { id: 'status', n: 'Status light', label: 'No label pictured', g: 'rear', what: 'For monitoring and debugging. It turns purple when the Wi-Fi access point is on.', p: p(10, 18), k: 'led purple paars' },
    { id: 'usba', n: 'USB-A', label: 'No label pictured', g: 'rear', what: usb + 'The manual names Stream Deck, X-keys, extra network adapters and frame grabbers.', spec: [['Type', 'USB 2.0, 500 mA']], warn: 'The power of this port is not part of the maximum rating of the panel. Near the maximum load, use a powered USB hub.', p: q.usba || p(10, 12), k: 'stream deck x-keys accessory hub' },
    { id: 'earth', n: 'Earth screw', label: 'No label pictured', g: 'rear', what: 'The functional earth of the case, above the Micro USB port. The drawing does not show it. Connect it to a suitable earth point with a short wire of at least 0.75 mm² (18 AWG).', p: q.earth || p(10, 11), k: 'ground grounding aarde' }
  ].filter(c => !(q.noUsb && c.id == 'usba')).map(c => ({ ...c, x: 'conn', est: EST }));
  const I = (n, go, pg, what, opts) => ({ n, go, p: p(...[].concat(pg)), what, ...(opts ? { opts } : {}) });
  const tabs = [
    { n: 'Sign in and network', items: [
      I('Sign in', 'signin', 18, 'Opens in a web browser at the IP address of the panel. From the factory the username is admin and the password is skaarhoj.'),
      I('IP Configuration', 'ip', [18, 19], 'System Menu, then System. Choose DHCP, or Manual for a fixed address. The new address shows on a display of the panel. You may need to restart the panel.', 'DHCP, Manual'),
      I('IP address, Subnet Mask, Gateway', 'ip', 19, 'The fixed address of the panel and the network it is on. Without a DHCP server the panel uses 192.168.10.99.'),
      I('DNS Server, Fallback DNS', 'ip', 19, 'Pictured on the page. The manual does not explain them.'),
      I('Do not use for Internet Access', 'ip', 19, 'Pictured on the page. The manual does not explain it.')] },
    { n: 'Home', items: [
      I('Configuration of the panel', 'config', [21, 22], 'The list next to the panel sets what the buttons do. Generic is enough in most cases. Some panel and device combinations have a configuration of their own.'),
      I('Add Device', 'home', 22, 'Opens the window where you find or choose the devices to control.'),
      I('Settings tables', 'tables', [24, 25], 'The blue buttons under the configuration. Which ones you get depends on the configuration, such as Camera Selector or Router Inputs.')] },
    { n: 'Add devices', items: [
      I('Discover Devices', 'discover', [22, 23], 'Scans the network for compatible devices. Press Select to add one. Hold SHIFT while you press Select to add several. Not every device can be found this way.'),
      I('Add Device Manually', 'manual', 23, 'Look up the model in the list of supported devices and enter its IP address. Hold SHIFT to add several.')] },
    { n: 'Device details', items: [
      I('Active', 'device', 24, 'A device must be active to work. It is active from the start.', 'On, Off'),
      I('IP', 'device', [23, 24], 'The address of the device.'),
      I('Username, Password', 'device', 24, 'For devices that need a sign-in. Leave them empty to use the standard sign-in of the device.'),
      I('Name', 'device', 24, 'The name of the device. It starts as the model name.'),
      I('Device Id', 'device', 24, 'The number of the device. Numbers are given in sequence.'),
      I('Model Id', 'device', 24, 'Pictured with the model of the device. The manual does not explain it.'),
      I('Description', 'device', 24, 'Pictured on the page. The manual does not explain it.')] },
    { n: 'Camera Selector', items: [
      I('Drag', 'camera', 26, 'Changes the order of the cameras. Right-click to delete a row.'),
      I('Mute', 'camera', 26, 'Blocks a camera, or leaves an empty place.'),
      I('Binding', 'camera', 26, 'Chooses a connected camera.'),
      I('Device Number', 'camera', 26, 'The device this row belongs to. It fills in when you choose the camera under Binding.'),
      I('Camera name', 'camera', 26, 'The name on the display. How many letters fit depends on the size of the display.'),
      I('Use device configuration', 'camera', [25, 26], 'Sets the protocol configuration of the camera. The table in the manual calls this column Link Selector.'),
      I('Configuration for Iris/Master black channels', 'camera', [25, 26], 'Chooses the protocol for iris and master black. Not available for every type of camera. The table in the manual calls this column Channel Link.'),
      I('Tally Index', 'camera', 26, 'Connects the camera to its tally source. Optional.'),
      I('Route Index', 'camera', 26, 'Connects the camera to a router. Optional. It is in the table of the manual but not on the pictured page.'),
      I('FrameLink Window', 'camera', 26, 'Connects the camera to the FrameLink device core. Optional.')] },
    { n: 'Router tables', items: [
      I('Drag', 'router', 26, 'Changes the order of the inputs or outputs. Right-click to delete a row.'),
      I('Mute', 'router', 26, 'Blocks an input or output, or leaves an empty place.'),
      I('Input number, Output number', 'router', 26, 'The input or output of the router.'),
      I('Alternative label', 'router', 26, 'Your own name on the display.'),
      I('Color', 'router', 26, 'The colour of the button. Write it in capitals, without spaces.', 'OFF, WHITE, WARM, RED, ROSE, PINK, PURPLE, AMBER, YELLOW, DARKBLUE, BLUE, ICE, CYAN, SPRING, GREEN, MINT')] },
    { n: 'Firmware Updater', what: 'A program for your computer.', p: p(19, 20), items: [
      I('Configure', 'updater', [19, 20], 'Opens the web page of a panel on the same network. This works without a USB cable.'),
      I('Select Device', 'updater', 20, 'Chooses a panel that is connected with a Micro USB cable.'),
      I('IP Config', 'updaterip', [20, 21], 'Sets the IP address over USB. If the warning about device cores appears, press Submit. Then restart the panel.')] }
  ];
  const tasks = [
    T('Open the web page of the panel', 'browser sign in login reactor password admin inloggen webpagina', ['Connect the panel to the network and give it power.', 'Read the IP address on one of the displays of the panel.', 'Enter that address in a web browser on the same network.', 'Sign in with the username admin and the password skaarhoj, unless they were changed.'], { p: p(17, 18), go: 'signin' }),
    T('Set a fixed IP address', 'static ip address network change vast adres', ['Open the web page of the panel.', 'Go to System Menu and then System.', 'Choose Manual and enter the address, subnet mask and gateway.', 'Press Save. If the address does not change, restart the panel.'], { p: p(18, 19), go: 'ip', c: ['lan'] }),
    T('Reach the panel over Wi-Fi', 'lost ip address wifi access point no display cannot connect draadloos', ['Hold the config button next to the network connection for about 3 seconds and let go.', 'The status light turns purple. Join the Wi-Fi network SKAARHOJ- followed by the serial number. The password is skaarhoj.', 'Open 192.168.4.1 in a web browser.'], { p: p(18), c: ['config', 'status'] }),
    T('Set the IP address over USB', 'micro usb firmware updater no network ip adres', ['Connect the panel to your computer with a Micro USB cable.', 'Choose the panel under Select Device in the SKAARHOJ Firmware Updater.', 'Open IP Config and set the address.', 'If a warning appears, press Submit. Restart the panel.'], { p: p(20, 21), go: 'updaterip', c: ['usbmicro'] }),
    T('Add a device to control', 'connect switcher camera router discover add atem toevoegen', ['Press Add Device on the home page of the panel.', 'Choose your device under Discover Devices and press Select.', 'Is it not in the list? Choose the model under Add Device Manually and enter its IP address.'], { p: p(22, 23), go: 'discover' }),
    T('Choose what the panel does', 'configuration default generic layout functie instellen', ['Open the home page of the panel in a web browser.', 'Open the list next to the name of the panel.', 'Choose Generic, or the configuration made for your device.'], { p: p(21, 22), go: 'config' }),
    T('Change the name or order of the cameras', 'camera name rename order label display volgorde naam', ['Open the Camera Selector table on the home page.', 'Type another name under Camera name.', 'Drag a row to change the order. The table saves by itself.'], { p: p(25, 26), go: 'camera' }),
    T('Clean the panel', 'dirty dust wipe schoonmaken', ['Unplug all cables and accessories.', 'Wipe the case with a soft, lint-free cloth and water or glass cleaner. Use isopropyl alcohol for sticky dirt.', 'Remove dust from gaps with a hand blower or a soft brush. Do not use compressed air on the case.'], { p: p(27, 28) })
  ];
  return { rear, tasks, p, menus: { title: 'Web pages of the panel', intro: `You set up the ${name} in a web browser, with the program Reactor on the panel. These are copies of the pages pictured in the manual, with the names and addresses from those pictures. The pictures show other SKAARHOJ panels as examples.`, frame: 'menu.html', tabs },
    gaps: ['The manual shows the connections as they are on “most SKAARHOJ products”. It does not picture the rear of this panel, or the bottom.', 'The manual does not say which functions the buttons have in each configuration. It refers to the wiki of SKAARHOJ for that.', 'The pages Configuration (beta) and Simulator are only named in the menu bar. They are not pictured, so the copy does not open them.', 'The manual says the panel can also start on 5 V from Micro USB together with a network cable (4.2.1), while 3.5.1 describes that port only for communication.'] };
}

/* Autoscript XBox-IP. Facts: the maker's installation guide of 2022. p = printed page, PDF page = p + 2. */
Guide({
 title: 'Autoscript XBox-IP', maker: 'Autoscript', example: 'power, status light, add device, no text',
 intro: 'A small box that makes the prompter picture. It gets its text from the WinPlus-IP software over the network, takes a scroll control, and sends the text to a prompter monitor over HD-SDI.',
 manual: { url: 'https://autoscript.tv/wp-content/uploads/2022/11/a9009-4980_3_pdf_1-1.pdf', name: 'XBox-IP Installation Guide (PDF)', date: '2022, publication A9009-4980', size: '2.2 MB', offset: 2 },
 dist: 20, center: [0, 0, 0], floor: -1.16,
 views: { front: { n: 'Front', az: -28, el: 22, d: 21 }, straight: { n: 'Front, straight', az: 0, el: 3, d: 18 }, rear: { n: 'Rear', az: 180, el: 5, d: 18 }, rearside: { n: 'Rear, angled', az: 208, el: 20, d: 20 }, top: { n: 'Top', az: 0, el: 88, d: 24 } },
 groups: [{ id: 'front', n: 'Front and top', zoom: 10 }, { id: 'power', n: 'Power', zoom: 6 }, { id: 'conn', n: 'Connections', zoom: 6 }],
 start: { n: 'Pick a part', what: 'Drag to turn the box. Tap a part to read what it does. In the practice part below you can connect power and network, watch the status light on this model, and add the box in the software.' },
 controls: [
  { id: 'status', n: 'Status light', label: 'autoscript', g: 'front', what: 'The name on the front lights up and shows how the box is connected.', pos: [['No light', 'No power'], ['Flashing', 'Power and network are there, but no connection to WinPlus-IP'], ['Steady blue', 'Connected to the network and to WinPlus-IP']], p: [4, 9], k: 'led lamp blinking flashing blue knippert lampje logo', go: 's:light', try: [['Give it power', 'power'], ['Connect the software', 'app']] },
  { id: 'vents', n: 'Vent holes', g: 'front', what: 'Openings that keep the box from getting too hot.', warn: 'Do not block or cover them.', p: 3, k: 'ventilation cooling heat warm koeling' },
  { id: 'dc', n: '12 V input', label: '12V', g: 'power', what: 'Takes a 12 V DC power supply. You need it only when the box gets no power over the network. The supply is not included.', spec: [['Plug', '2.1 x 5.5 x 11 mm, centre positive'], ['Supply', '12 V DC, 5 A']], use: 'Screw the plug tight.', p: [4, 6, 9, 11], k: 'power supply adapter psu voeding stroom auxiliary', go: 's:dc', try: [['Connect 12 V', 'dc']] },
  { id: 'poein', n: 'Network and PoE input', label: 'PoE-PD-PORT', g: 'power', what: 'Connects the box to the network and can power it through the same cable. This needs a PoE switch or a power injector.', use: 'Use a good Cat5 or Cat6 cable.', p: [4, 6, 7, 8, 9], k: 'ethernet lan rj45 power over ethernet netwerk injector switch', go: 's:poe', try: [['Connect PoE', 'poe']] },
  { id: 'ctrl', n: 'Controller port', label: 'CONTROLLER', g: 'conn', what: 'Connects a scroll control, such as the HC-IP hand control, and powers it through the cable.', use: 'The control can also be connected to the PoE switch.', p: [4, 7, 8], k: 'hand control hc-ip foot scroll rj45 poe out bediening' },
  { id: 'usb', n: 'Two USB ports', g: 'conn', what: 'The guide names these ports but does not say what they are for.', p: 4, k: 'usb a' },
  { id: 'sdi', n: 'Two HD-SDI outputs', label: 'HD-SDI-OUT', g: 'conn', what: 'Send the prompter text as an HD-SDI picture to the prompter monitor.', use: 'Use a good screened video cable, with the screen earthed at both ends.', p: [4, 7, 8, 11], k: 'video output monitor screen picture beeld uitgang coax' }
 ],
 tasks: [
  { n: 'Power the box over the network', say: 'poe, turn on, switch on, aanzetten, stroom', steps: ['Make sure there is a suitable PoE injector or PoE switch.', 'Plug the PoE cable into the network input, PoE-PD-PORT.', 'The box starts by itself.'], c: ['poein'], go: 's:poe', p: [9] },
  { n: 'Power the box with a 12 V supply', say: 'power supply, adapter, dc, turn on', steps: ['Check that the supply meets the values on page 6.', 'Connect it to the 12 V input.', 'The box starts by itself.'], c: ['dc'], go: 's:dc', p: [6, 9] },
  { n: 'Connect a computer, scroll control and monitor', say: 'local connection, set up, cables, aansluiten', steps: ['Connect the computer to the PoE switch or injector.', 'Run a network cable from the PoE switch to PoE-PD-PORT.', 'Connect the scroll control to CONTROLLER, or to the PoE switch.', 'Run a video cable from HD-SDI-OUT to the prompter monitor.'], c: ['poein', 'ctrl', 'sdi'], p: [7] },
  { n: 'Add the box in WinPlus-IP', say: 'add device, discover, pair, software, toevoegen', steps: ['Start WinPlus-IP.', 'In the Devices panel, click the plus.', 'The Add Discovered Device window opens.', 'Double-click the device. It appears in the Devices panel.'], go: 'w:plus', p: [10] },
  { n: 'Add a box that is not found', say: 'manual, ip address, not discovered, niet gevonden', steps: ['In the Devices panel, click the plus.', 'Click Add Manual Device.', 'Choose XBox-IP as the device type, and enter the name and IP address.', 'Click APPLY. The device appears in the Devices panel.'], go: 'w:manual', p: [10] },
  { n: 'Restart a box that does not respond', say: 'locked, frozen, hangs, reset, reboot, power cycle, vastgelopen', steps: ['With PoE: unplug the PoE cable and connect it again.', 'With a 12 V supply: unplug the 12 V cable and connect it again.'], c: ['poein', 'dc'], p: [11] },
  { n: 'Clean the box', say: 'dust, schoonmaken', steps: ['Disconnect the power.', 'Wipe the box with a dry cloth that leaves no lint.', 'Remove dirt from storage with a vacuum cleaner, and take care with the connectors.'], p: [12] }
 ],
 menus: { title: 'Practise with the box and its software', intro: 'Connect the box and watch its light, then add it in copies of the WinPlus-IP windows that the guide pictures. The names and addresses in the lists are the ones in those pictures.', frame: 'menu.html', tabs: [
  { n: 'Status light', p: 9, items: [
   { n: 'Status light', go: 's:light', what: 'No light: no power. Flashing: power and network, but no WinPlus-IP. Steady blue: connected to WinPlus-IP.', p: 9 },
   { n: 'Power over the network', go: 's:poe', what: 'One network cable carries both the data and the power.', p: 9 },
   { n: '12 V supply', go: 's:dc', what: 'An outside 12 V DC supply on the 12 V input.', p: 9 } ] },
  { n: 'Devices panel', p: 10, items: [
   { n: 'Plus button', go: 'w:plus', what: 'Opens the Add Discovered Device window.', p: 10 },
   { n: 'Name, Type and Status', go: 'w:list', what: 'The list of devices that WinPlus-IP uses. The picture shows a green dot under Status.', p: 10 } ] },
  { n: 'Add Discovered Device', p: 10, items: [
   { n: 'List of found devices', go: 'w:found', what: 'Shows type, name, IP address, serial number, physical address and software version. Double-click a device to add it to the Devices panel.', p: 10 },
   { n: 'Add Manual Device', go: 'w:manual', what: 'Opens the Manually Add Device window, for a device that was not found.', p: 10 } ] },
  { n: 'Manually Add Device', p: 10, items: [
   { n: 'Device Type', go: 'w:type', what: 'Choose the kind of device.', opts: 'XBox-IP, HC-IP', p: 10 },
   { n: 'Name', go: 'w:name', what: 'The name of the device.', p: 10 },
   { n: 'I.P Address', go: 'w:ip', what: 'The IP address of the device. Ask the person who manages the network.', p: 10 },
   { n: 'APPLY', go: 'w:apply', what: 'Saves the device. It then appears in the Devices panel.', p: 10 } ] } ] },
 modelNote: 'Built from the guide: the front drawing on page 9, the rear drawing on page 8, the two views on page 4, the size on page 12 (162 x 182 x 37 mm) and the cover photo.',
 unsure: ['The colours of the rear panel and its connectors are not pictured. The model shows the panel dark, like the front.', 'The inside of the two HD-SDI connectors is not drawn in the guide. The model shows a common round video socket.', 'The underside is not pictured, so it is plain.'],
 gaps: [
  'The guide does not say what the two USB ports are for.',
  'The guide does not say which kind of connector the HD-SDI outputs use.',
  'The guide does not say which video formats the outputs can send. Page 11 only says to choose the right format on the monitor.',
  'Page 6 lists a supply of 12 V and 5 A with a rated output of 5 W. Those numbers do not match. Page 12 gives the use of the box as 8 W, or 11 W with a controller.',
  'In the picture of the Devices panel only the plus is explained. The other buttons are drawn but do nothing in the practice window.',
  'The other panels of WinPlus-IP belong to its own user guide.',
  'The name on the front is set in a plain typeface. The maker’s logo is left out.'
 ],
 build: k => XBoxIP(k)
});

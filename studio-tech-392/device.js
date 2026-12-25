/* Studio Technologies Model 392. Facts: the maker's user guide, issue 1, February 2022 (PDF page = printed page) and the maker's data sheet, issue 2. */
{
const U = 'https://www.fullcompass.com/common/files/73123-Model392UserGuide.pdf', D = 'https://www.fullcompass.com/common/files/73122-Model392SpecSheet.pdf';
const I = (n, go, p, what, opts, more) => ({ n, go, p, what, ...(opts ? { opts } : {}), ...more }), T = (n, say, steps, o) => ({ n, say, steps, ...o });
Guide({
 title: 'Studio Technologies Model 392', maker: 'Studio Technologies', example: 'on-air light, flash, call signal, level meter',
 intro: 'A light in the wall that shows a status: an “on-air” light, a sign that a room is in use, a call light for the intercom, or a level meter in three colors. One network cable carries its data and its power.',
 manual: { url: U, name: 'Model 392 User Guide (PDF)', date: 'Issue 1, February 2022', offset: 0, note: 'Page links open the maker’s own guide, in the copy that Full Compass keeps online. It is for units with serial number M392-00151 and later.' },
 sources: [{ n: 'Studio Technologies: Model 392 data sheet, issue 2 (photos of both sides)', url: D }],
 dist: 21, center: [0, 0, 1], floor: -4.9,
 views: { main: { n: 'Front', az: -24, el: 16, d: 20 }, front: { n: 'Straight on', az: 0, el: 0, d: 20 }, side: { n: 'Side', az: 90, el: 3, d: 20 }, rear: { n: 'Rear', az: 180, el: 0, d: 20, t: [0, 0, -1.2] }, conn: { n: 'Network connection', az: 155, el: -32, d: 16, t: [.8, -1, -1.5] } },
 groups: [{ id: 'light', n: 'The light', zoom: 11 }, { id: 'front', n: 'Behind the wall plate', zoom: 6 }, { id: 'net', n: 'Network and power', zoom: 7 }, { id: 'mount', n: 'Mounting', zoom: 12 }],
 extras: [{ id: 'wall', n: 'Wall plate', on: false }],
 start: { n: 'Pick a part', what: 'Drag to turn the unit. Tap a part to read what it does. The settings below also change the light of this model.' },
 controls: [
  { id: 'lens', n: 'Lens', label: 'No label', g: 'light', what: 'The light itself. 11 LEDs behind a frosted plastic lens make any color, steady or flashing.', use: 'Set it to stay lit in another color when it is “off”. Then you can always see that the unit works.', pos: [['Orange, two flashes', 'A setting was changed from STcontroller'], ['Red, three flashes', 'Someone used Identify to find this unit'], ['Red, green, blue in turn', 'The unit is starting']], spec: [['LEDs', '11, red, green and blue'], ['Lens', 'Polycarbonate, fits a 1-Decora opening']], p: [5, 9, 12, 16], k: 'lamp on air tally indicator display colour licht kleur', try: [['On', 'on'], ['Off', 'off'], ['Identify', 'id']], go: 'onc' },
  { id: 'status', n: 'USB status light', label: 'USB STATUS', g: 'front', what: 'A light behind a small hole that shows how the unit starts and if new firmware loads.', pos: [['Green, a few seconds', 'The unit starts'], ['Orange, 6 to 8 seconds', 'It checks its Dante circuit and its power'], ['Slow green flashes', 'New firmware is loading'], ['Fast green flashes', 'The USB drive has no usable file. The unit goes on with the firmware it has'], ['Red, 1 flash every 2 seconds', 'Error in the Dante circuit'], ['Red, 2 flashes every 2 seconds', 'Error in the power supply'], ['Red, 3 flashes every 2 seconds', 'Both errors']], warn: 'If a red pattern stays, the manual tells you to contact the factory.', p: [11, 12, 14], k: 'led error fault diagnostic storing lampje', try: [['Green', 'usb=g'], ['Orange', 'usb=o'], ['Red', 'usb=r'], ['Not lit', 'usb=']] },
  { id: 'usb', n: 'USB connection', label: 'FIRMWARE UPDATE', g: 'front', what: 'Only for new firmware, from a USB flash drive.', spec: [['Connector', 'USB type A'], ['Drive format', 'FAT32'], ['File name', 'M392vXrXX.stm, in the main folder']], p: [7, 13, 14, 16], k: 'upgrade software update stick' },
  { id: 'reset', n: 'Reset button', label: 'RESET', g: 'front', what: 'Restarts the unit. It does not change the settings or the IP address.', use: 'Press it gently through the hole, if possible with something that is not metal.', p: [8, 14], k: 'reboot restart herstarten' },
  { id: 'label', n: 'Product label', label: 'MODEL 392', g: 'front', what: 'Shows the model and the serial number. The square code leads to the product documents on the maker’s site.', p: 7, k: 'qr serial number serienummer' },
  { id: 'eth', n: 'Network connection', label: 'No label', g: 'net', what: 'One cable for everything: Dante audio, commands and power.', warn: 'The switch port must supply Power-over-Ethernet. There is no other power input.', spec: [['Connector', 'RJ45'], ['Network', '100BASE-TX only. 10BASE-T and Gigabit are not supported'], ['Power', 'PoE, IEEE 802.3af class 1, at most 3.84 W'], ['Dante', '1 input channel, 48 kHz, up to 24 bit'], ['AES67', 'Can be switched on; off from the factory']], p: [7, 8, 16], k: 'ethernet rj45 poe power dante lan netwerk voeding' },
  { id: 'ethled', n: 'Network lights', label: 'LINK, ACT', g: 'net', what: 'Two lights in the network connection. LINK is the one nearest the corner of the unit.', pos: [['LINK, yellow', 'There is a 100 Mb/s connection'], ['ACT, flashes green', 'Data is passing']], use: 'After mounting you can no longer see them.', p: 12, k: 'led activity' },
  { id: 'plate', n: 'Mounting plate', label: 'No label', g: 'mount', what: 'Goes on a US-standard 2-gang electrical box or a 2-gang low-voltage bracket, with four 6-32 screws. They are included.', use: 'The unit can be mounted horizontally, vertically or on a ceiling.', warn: 'Not for outdoor use, and not for boxes with less than 1.5 inch of usable depth.', spec: [['Size', '3.25 x 4.14 inch (8.26 x 10.52 cm)'], ['Weight', '0.40 lb (0.18 kg)']], p: [7, 16, 18], k: 'install wall ceiling screws inbouwen montage' },
  { id: 'housing', n: 'Housing', label: 'No label', g: 'mount', what: 'The part that goes into the wall.', spec: [['Depth behind the plate', '1.17 inch (2.97 cm)'], ['Temperature in use', '0 to 50 °C']], p: [7, 16, 18], k: 'rear box depth diepte' },
  { id: 'wall', n: 'Wall plate', label: 'No label', g: 'mount', x: 'wall', what: 'A stainless steel plate that comes with the unit. It finishes the front and covers the USB connection and the reset button.', use: 'You can use any 2-gang plate with one centered Decora opening, or have your own made with text on it.', spec: [['Type', 'Leviton S746-N'], ['Screws', 'Two 6-32, included']], p: [7, 16, 18], k: 'cover decora frame afdekplaat' }
 ],
 tasks: [
  T('Use it as an on-air light', 'on air light studio recording rood licht uitzending', ['In STcontroller, choose where the on and off comes from under Control Source.', 'Set On Color and On Action.', 'Set Off Intensity and Off Color for the time you are not on air.'], { p: [9, 10, 11], go: 'src', part: 'lens' }),
  T('Show intercom calls', 'call light beltpack 20 khz tone intercom oproep', ['In Dante Controller, send the beltpack channel to the input of the Model 392.', 'In STcontroller, set Control Source to Tone Detect (TOX).', 'Choose a Minimum On Time, so a short call is not missed.'], { p: [5, 8, 9], go: 'src=2', part: 'lens' }),
  T('Use it as a level meter', 'audio level meter loudness green yellow red volume niveau', ['In Dante Controller, send an audio channel to the input of the Model 392.', 'In STcontroller, set Control Source to Input Audio (Level Meter).'], { p: [6, 9, 16], go: 'db=-20', part: 'lens' }),
  T('Make the light flash', 'blink flashing pulse knipperen', ['In STcontroller, set On Action to Slow Flash, Fast Flash or Pulse.'], { p: 10, go: 'act=3,on', part: 'lens' }),
  T('Make the light less bright', 'dim dimmer brightness lower intensity zachter', ['In STcontroller, set On Intensity to Medium or Low.'], { p: 10, go: 'oni=2,on' }),
  T('Make the light fully dark when it is off', 'turn off completely dark no light helemaal uit', ['In STcontroller, set Off Intensity to Off.'], { p: [10, 11], go: 'ofi=3,off' }),
  T('Find one unit among several', 'identify which unit locate vinden', ['Click the eye icon in Dante Controller or STcontroller.', 'The light of that unit flashes red three times.'], { p: 12, go: 'id', part: 'lens' }),
  T('Switch it with network commands', 'udp command automation api control remote besturen', ['In STcontroller, set Control Source to UDP Commands.', 'Send the command to the Dante IP address of the unit, port 8700.', 'Wait at least 200 milliseconds between two messages.'], { p: [9, 19, 20], go: 'src=1' }),
  T('Update the firmware', 'firmware upgrade usb software bijwerken', ['Put the .stm file in the main folder of a FAT32 USB drive.', 'Take off the wall plate and put the drive in the USB connection.', 'Press the reset button gently. The status light flashes green slowly while it loads, about 10 seconds.', 'Take out the drive and check the version in STcontroller, tab Device, Version and Information.'], { p: [13, 14], part: 'usb' }),
  T('Go back to the factory settings', 'factory default reset restore fabrieksinstellingen', ['Select the unit in STcontroller.', 'Open the tab Device, choose Factory Defaults and click OK.'], { p: [15, 17], go: 'def' }),
  T('Find a lost IP address', 'ip address unknown forgot arp adres kwijt', ['Connect only the unit and a computer to a small PoE switch.', 'Use the arp -a command on the computer to list the addresses. The reset button does not clear the address.'], { p: 13 })
 ],
 menus: { title: 'Settings', intro: 'The unit has no menu of its own. All settings are in STcontroller, a free program from Studio Technologies for Windows and macOS. Change one here and the light on the model follows.', frame: 'menu.html', tabs: [
  { n: 'When it lights', p: 9, items: [
   I('Control Source', 'src', 9, 'What switches the light on and off. The four choices are below. Factory setting: STcontroller On/Off Button.', 'STcontroller On/Off Button, UDP Commands, Tone Detect (TOX), Input Audio (Level Meter)'),
   I('STcontroller On/Off Button', 'src=0', [9, 11], 'A button in the program, called Indicator, switches the light. The unit remembers its last state after a power cut.'),
   I('UDP Commands', 'src=1', [9, 19, 20], 'Your own software or a control system switches the light over the network. The commands are in Appendix C.'),
   I('Tone Detect (TOX)', 'src=2', [9, 16], 'A high tone in the Dante input switches the light on: 18 to 23 kHz, at least -27 dBFS, for at least 10 milliseconds. Dante beltpacks of Studio Technologies send a 20 kHz tone when someone presses the call button.'),
   I('Input Audio (Level Meter)', 'db=-20', [9, 16], 'The light shows the level of the Dante input: green from -40 dBFS, yellow from -15 dBFS and red from -5 dBFS. The other settings do not apply then.'),
   I('Minimum On Time', 'min', [9, 10], 'Keeps the light on for a minimum time, so nobody misses a short signal. Follow Source lights exactly as long as the signal. Factory setting: Follow Source.', 'Follow Source, 2 Seconds, 4 Seconds, 6 Seconds')] },
  { n: 'Light when on', p: 10, items: [
   I('On Action', 'act', 10, 'How it lights. Slow Flash: twice a second. Fast Flash: a little more than four times a second. Pulse: two flashes and a short pause, a little more than once a second. Factory setting: Continuous.', 'Continuous, Slow Flash, Fast Flash, Pulse'),
   I('On Intensity', 'oni', 10, 'How bright it is when it is on. Factory setting: High.', 'High, Medium, Low'),
   I('On Color', 'onc', 10, 'Pick a standard color or any color from the color picker of your computer. Black gives dark gray. Factory setting: red.')] },
  { n: 'Light when off', p: 10, items: [
   I('Off Intensity', 'ofi', [10, 11], 'How bright it is when it is off. A little light shows that the unit works. Factory setting: Medium.', 'High, Medium, Low, Off'),
   I('Off Color', 'ofc', 11, 'The color when it is off. Factory setting: white.')] },
  { n: 'Unit', p: 11, items: [
   I('Indicator (button)', 'on', 11, 'Switches the light by hand. It only works when Control Source is STcontroller On/Off Button.'),
   I('Indicator State', '', 11, 'Two lights in the program that show if the light is on or off. They update every two seconds.'),
   I('Identify', 'id', 12, 'Makes the light flash red three times, so you can find the unit.'),
   I('Version and Information', '', 13, 'Under the tab Device. Shows the version of the firmware.'),
   I('Factory Defaults', 'def', [15, 17], 'Under the tab Device. Puts all settings of STcontroller back.')] },
  { n: 'Dante Controller', p: 8, items: [
   I('Routing', '', 8, 'Send one channel to the input of the unit, called Ch1. You only need this for the call tone and the level meter. The unit has no output channels.'),
   I('Device name', '', 8, 'ST-M392- and a code of its own. You can change it.'),
   I('IP address', '', [8, 12], 'Automatic (DHCP or link-local) or fixed. Write a fixed address on the unit: there is no way to reset it on the unit itself.'),
   I('AES67 Mode', '', 8, 'Factory setting: Disabled.', 'Enabled, Disabled'),
   I('Preferred Leader', '', 8, 'Usually left off, so that the unit takes its clock from another Dante device.')] }] },
 modelNote: 'Built from the dimension drawing on page 18 of the user guide and the photos in the maker’s data sheet. Shown horizontally, as in the photos.',
 unsure: ['The photos show a unit with square corners (serial number 00150). The drawing in the guide, for later units, has slanted corners. The model follows the drawing.', 'The thickness and the edge of the wall plate are estimated from a photo.', 'The code on the label is not a copy, so it can’t be scanned. The maker’s logo on the lens is left out.', 'How bright and how clear the lens looks when it is lit is a sketch.'],
 gaps: ['The guide does not picture STcontroller, so the settings are shown as a plain form.', 'The names of the standard colors are not in the guide.', 'Page 18 gives the wall plate as 4.56 inches wide. Page 16 says 4 5/16 inches. The model uses the drawing on page 18.', 'There is no button to clear a fixed IP address (page 13).'],
 build: k => Model392(k)
});
}

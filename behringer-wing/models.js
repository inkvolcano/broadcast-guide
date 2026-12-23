/* Texts of the WING Compact and WING Rack. What is the same as on the WING comes from content.js; here is only what differs.
   Page numbers belong to the same WING series manual. */
const QSGC = CDN + 'd1317771433932189b407b83e7928054/QSG_BE_0603-AEV_WING%20COMPACT_WW.pdf', QSGR = CDN + 'b23f23043383473399f9cc7c4d812a51/QSG_BE_0604-AAE_WING%20RACK_WW.pdf';
const SRC_C = [{ n: 'WING Compact quick start guide, PDF (main fader section)', url: QSGC }, { n: 'WING Compact product page: photos (shape, places, labels and colors)', url: 'https://www.behringer.com/en/products/0603-AEV' }];
const SRC_R = [{ n: 'WING Rack quick start guide, PDF (front section and number display)', url: QSGR }, { n: 'WING Rack product page: photos (shape, places, labels and colors)', url: 'https://www.behringer.com/en/products/0604-AAE' }];
/* the WING list without some groups and controls, with changes, and with new controls after a given group */
const derive = (noG, noC, change, extra) => [...CONTROLS.filter(c => !noG.includes(c.g) && !noC.includes(c.id)).map(c => ({ ...c, ...change[c.id] })), ...extra];

const GROUPS_C = [
  GROUPS[0], GROUPS[1],
  { id: 'faders', n: 'Faders and layers', about: 'Twelve faders. The layer buttons on the left change what they control.' },
  { id: 'main', n: 'Main fader section', about: 'One fader with 16 quick buttons, made for fast changes to monitor and effect mixes.' },
  ...GROUPS.slice(6),
];
const CONTROLS_C = derive(['strip', 'four', 'cc'], ['clayer', 'rlayer', 'sof', 'auxin', 'auxout', 'gpio'], {
  lcd: { use: 'Change the name, icon and color on the Channel Home screen.' },
  fview: { n: 'View button', what: 'Shows the channels of the 12 faders on the display.', use: 'Hold it to open Config, where you decide what is on each layer.', try: [['Overview', 'go:overviewL'], ['Hold: Config', 'go:config']], go: 'overviewL' },
  llayer: { n: 'Layer buttons', what: 'Choose what the 12 faders control.', pos: [['1-12, 13-24, 25-36', 'Input channels'], ['37-48 AUX IN', 'Input channels 37 to 40 and aux channels 1 to 8. The manual calls this button 37-40 AUX IN'], ['BUS MASTER', 'Buses 1 to 16'], ['MAIN MATRIX', 'Mains 1 to 4 and matrices 1 to 8'], ['DCA', 'DCA groups 1 to 16'], ['USER 1, USER 2', 'Empty layers for you to fill']], p: 15 },
  select: { what: 'Points the display at this channel.' },
  fader: { spec: [['Type', 'Motorized, 100 mm, 12 + 1']] },
  micin: { n: 'Inputs 1 to 24', label: 'IN 1-8, 9-16, 17-24' },
  phones: { what: 'Two sockets under the right corners of the top, one at the rear and one at the front. Both play the same sound.' },
  patchlight: { what: 'Three bars under the rear edge that light up the rear panel, so you can see the sockets in the dark. Set them with PATCH in Setup, General.' },
  lamp: { what: 'Powers a standard 12 V lamp. On this model it is on the top. Set its brightness in Setup, General.' },
  slot: { p: [12, 83, 86] },
}, [
  { id: 'mfmode', n: 'Mode buttons', label: 'BUS, DCA, MAIN MATRIX, USER', g: 'main', what: 'Choose what the 16 quick buttons do.', pos: [['BUS', 'Buses 1 to 16'], ['DCA', 'DCA groups 1 to 16'], ['MAIN MATRIX', '1 to 4 are the mains, 5 to 8 are your own functions, 9 to 16 are matrices 1 to 8'], ['USER', 'Your own functions, on the layers U1 to U4']], p: [15, 16, 26], go: 'cc' },
  { id: 'mfbtn', n: 'Quick buttons 1 to 16', label: '1-16', g: 'main', what: 'Choose a mix with one press. The 12 faders then set how much of each channel goes to it.', pos: [['With BUS', 'The faders set the sends to that bus'], ['With DCA', 'The faders show only the channels of that DCA group'], ['With MAIN MATRIX', 'The faders set the sends to that main or matrix'], ['With USER', 'Does the function you gave it']], use: 'If a custom button has more than two settings, hold it and turn the extra knob beside the display.', p: [16, 25, 29], go: 'sends', k: 'sends on faders monitor mix spill aux' },
  { id: 'mflcd', n: 'Main fader display', g: 'main', what: 'Shows what the main fader and the 16 quick buttons control now.', spec: [['Size', '2.4 inch, 320 x 240']], p: [15, 26, 167], k: 'button assignment screen' },
  { id: 'mfview', n: 'View button', label: 'VIEW', g: 'main', what: 'Opens the Faders screen.', use: 'Hold it to open Custom Controls.', p: 20, try: [['Faders', 'go:faders'], ['Hold: Custom Controls', 'go:cc']], go: 'faders' },
  { id: 'mfselect', n: 'Main Select button', label: 'SELECT', g: 'main', what: 'Points the display at what the main fader controls.', use: 'To fill a DCA group: press its quick button, hold this SELECT, and press SELECT on the channels you want in it.', p: [16, 19], k: 'dca assign' },
  { id: 'mfader', n: 'Main fader', g: 'main', what: 'Controls main 1 when no quick button is lit.', use: 'Choose another main, matrix or DCA group with MAIN FADER on the Surface tab of Setup.', spec: [['Type', 'Motorized, 100 mm']], p: [16, 48, 167], go: 'surface', k: 'master volume' },
  { id: 'gpio', n: 'GPIO socket', label: 'GPIO', g: 'ctl', what: 'Two simple contacts on one socket, for things like a foot switch.', use: 'Set them up with the GPIO button on the Custom Controls screen.', spec: [['Connector', 'One 1/4 inch socket, two contacts']], p: [10, 27, 165], go: 'cc', k: 'footswitch foot pedal' },
]);

const GROUPS_R = [
  { id: 'display', n: 'Main display', about: 'The touch screen with its keys. You can tilt it from 0° to 45°.' },
  { id: 'rack', n: 'Front controls', about: 'Four knobs with mute and solo buttons. They step through all channels, four at a time.' },
  { id: 'mon', n: 'USB and headphones' }, { id: 'audio', n: 'Analog audio' }, { id: 'net', n: 'Digital audio and network' }, { id: 'ctl', n: 'Control and power' },
];
const CONTROLS_R = derive(['strip', 'four', 'cc', 'faders'], ['knobs', 'blank', 'monview', 'usb', 'talklevel', 'phoneslevel', 'monlevel', 'talk', 'dim', 'mono', 'auxin', 'auxout', 'phones', 'lamp', 'patchlight'], {
  screen: { spec: [['Size', '10.1 inch, 1280 x 800'], ['Tilt', '0° to 45°']] },
  clrsolo: { use: 'Hold it and turn the knob under the main meter to change the brightness of the display. Hold it and press UTILITY to save a picture of the screen on a USB drive with a folder named “screens”.', k: 'screenshot brightness dim' },
  'k-home': { what: 'Opens the Faders screen. Press it again for the Overview. Press the top of a fader there to open Channel Home.', p: [30, 91], go: 'faders' },
  'k-setup': { use: 'Press it twice to open Custom Controls. Hold it while you switch on the rack if it does not start, so you can load the firmware again.', p: [41, 25, 88, 90] },
  micin: { n: 'Inputs 1 to 24', label: 'IN 1-8, 9-16, 17-24' },
}, [
  { id: 'rlcd', n: 'Channel display', g: 'rack', what: 'Shows the number, name, icon and level of the four channels. The color bar above it helps you find groups.', use: 'Change the name, icon and color on the Channel Home screen.', spec: [['Size', '320 x 48 dots']], p: [21, 22, 167], go: 'home', k: 'scribble strip label' },
  { id: 'rknob', n: 'Four channel knobs', g: 'rack', what: 'Set the level of the four channels, like a fader.', use: 'With custom controls on, they do the functions you gave them.', p: [18, 26], go: 'cc', k: 'fader volume louder quieter' },
  { id: 'rmute', n: 'Mute buttons', label: 'MUTE', g: 'rack', what: 'Silence the channel above.', use: 'In the mute groups layer, these four and the four solo buttons switch the 8 mute groups.', p: [18, 22] },
  { id: 'rsolo', n: 'Solo buttons', label: 'SOLO', g: 'rack', what: 'Let you listen to the channel above.', p: [18, 21, 22], go: 'audio', k: 'pfl listen' },
  { id: 'rnum', n: 'Number display', g: 'rack', what: 'Shows the number of the page that the arrow buttons have chosen.', use: 'This comes from the quick start guide (link under Sources), page 12. The full manual does not name it.', p: 18, k: 'led page' },
  { id: 'shift', n: 'Arrow buttons', label: '◀4, 4▶', g: 'rack', what: 'Go to the four channels before or after these.', use: 'Hold one to jump to the first or last page.', p: 19 },
  { id: 'rlayer', n: 'Layer buttons', label: 'INPUT AUX, BUSES MAIN, DCA MUTE, CUST TRANS', g: 'rack', what: 'Choose what the knobs and buttons control. Press the same button again for its second layer.', pos: [['INPUT AUX', 'Input channels 1 to 40, or aux channels 1 to 8'], ['BUSES MAIN', 'Buses 1 to 16, or mains 1 to 4 and matrices 1 to 8'], ['DCA MUTE', 'DCA groups 1 to 16, or the 8 mute groups. The knobs are off in the mute groups layer'], ['CUST TRANS', 'Custom controls, or playback controls when a playlist is open or an SD card is in the WING-LIVE card']], p: [18, 19, 26], try: [['Custom Controls', 'go:cc'], ['Mute groups', 'go:mutegrp'], ['WING-LIVE', 'go:live']], k: 'more channels bank mute group' },
  { id: 'rview', n: 'View button', label: 'VIEW', g: 'rack', what: 'Opens the Overview of the active layer. Press it again for the Faders screen.', use: 'Hold it to open Config, where you decide what is on each layer.', p: 21, try: [['Overview', 'go:overview'], ['Again: Faders', 'go:faders'], ['Hold: Config', 'go:config']], go: 'overview' },
  { id: 'rmetal', n: 'Metal knob', g: 'rack', what: 'A small metal knob below the extra knob. The manual and the quick start guide do not explain it.', p: 19 },
  { ...CONTROLS.find(c => c.id == 'usb'), label: '5V 1000mA' },
  { id: 'phoneslevel', n: 'Phones level knob', label: 'LEVEL', g: 'mon', what: 'Sets the volume of the headphone socket beside it.', p: [24, 81], go: 'monitors' },
  { id: 'phones', n: 'Front headphone socket', g: 'mon', what: 'For your own headphones. It has its own amplifier.', spec: [['Connector', '1/4 inch, stereo']], p: [11, 24], go: 'monitors', k: 'headphones' },
  { id: 'hpout', n: 'Headphone outputs at the rear', label: '8/7, 6/5, 4/3, 2/1', g: 'audio', what: 'Four headphone outputs. Each plays a copy of two XLR outputs.', use: 'Choose the sound in Outputs, LOCAL OUT. What you send to OUT 1 and 2 is also on the socket 2/1.', spec: [['Connector', '1/4 inch, stereo']], p: [11, 165], go: 'outputs', k: 'headphones in-ear monitors musicians' },
]);

const W_ = ['wing'], C_ = ['compact'], R_ = ['rack'], WC = ['wing', 'compact'], CR = ['compact', 'rack'];
{ const m = { 'Set the gain of a microphone': W_, 'Switch on phantom power': W_, 'Make a monitor mix with the faders': W_, 'Listen to one channel on headphones': W_, 'Talk to the stage': WC, 'Name a channel': WC, 'Change what is on the faders': WC, 'Mute several channels with one button': W_, 'Record to a USB drive': WC }; TASKS.forEach(t => { if (m[t.n]) t.m = m[t.n]; }); }
TASKS.push(
  { n: 'Set the gain of a microphone', m: CR, say: 'lower gain, raise gain, too loud, distortion, clipping, preamp, input level', steps: ['Press ROUTING and open Sources.', 'Select the source and set its gain on the screen.'], c: ['k-routing', 'screen'], go: 'sources', p: 40 },
  { n: 'Switch on phantom power', m: CR, say: '48 volt, condenser microphone, no sound from microphone, phantom', steps: ['Press ROUTING and open Sources.', 'Select the source and use the +48V button.'], c: ['k-routing', 'screen'], go: 'sources', p: 40 },
  { n: 'Make a monitor mix with the faders', m: C_, say: 'aux mix, stage monitor, in-ear mix, sends on fader, bus mix', steps: ['Press BUS in the main fader section.', 'Press the quick button of the bus, 1 to 16.', 'Set how much of each channel goes to the bus with the 12 faders. Unmute a channel to switch its send on.', 'Press the quick button again to stop.'], c: ['mfmode', 'mfbtn', 'fader', 'mute'], go: 'sends', p: [16, 29] },
  { n: 'Make a monitor mix with the knobs', m: R_, say: 'aux mix, stage monitor, in-ear mix, sends on fader, bus mix', steps: ['Open Custom Controls: press SETUP twice.', 'Give a button the function SENDS ON FDR, and choose the bus at CHANNEL.', 'Press that button on the front, in the CUST TRANS layer.', 'Go to the channels with INPUT AUX and the arrows. The knobs now set the sends. Unmute a channel to switch its send on.'], c: ['k-setup', 'rlayer', 'rknob', 'rmute'], go: 'cc', p: [25, 29] },
  { n: 'Listen to one channel on headphones', m: C_, say: 'solo, pfl, pre listen, hear one microphone', steps: ['Plug in headphones under a right corner of the console.', 'Press SOLO on the channel.', 'Set the volume with PHONES LEVEL.', 'Press CLR SOLO to switch off every solo.'], c: ['phones', 'solo', 'phoneslevel', 'clrsolo'], go: 'monitors', p: [10, 14, 21, 24] },
  { n: 'Listen to one channel on headphones', m: R_, say: 'solo, pfl, pre listen, hear one microphone', steps: ['Plug headphones into the front socket.', 'Press SOLO on the channel.', 'Set the volume with LEVEL.', 'Press CLR SOLO to switch off every solo.'], c: ['phones', 'rsolo', 'phoneslevel', 'clrsolo'], go: 'monitors', p: [11, 14, 21, 24] },
  { n: 'Name a channel', m: R_, say: 'rename channel, label, scribble strip, color, colour, icon', steps: ['Press HOME to open the Faders screen.', 'Press the top of the fader of that channel. Channel Home opens.', 'Open the ICON/COLOR tab to choose a picture and a color.', 'Open the NAME tab and type the name.'], c: ['k-home', 'rlcd'], go: 'home', p: [30, 31] },
  { n: 'Change what is on the knobs', m: R_, say: 'move channel, order, layer, arrange', steps: ['Hold VIEW. Config opens.', 'Choose the layer on the right side of the screen.', 'Drag a channel from the top to the row at the bottom.', 'Drag a fader out of the row to remove it.'], c: ['rview', 'rlayer'], go: 'config', p: [21, 64, 65] },
  { n: 'Mute several channels with one button', m: C_, say: 'mute group, mute all microphones', steps: ['Press VIEW beside the layer buttons, then MUTEGRP at the top of the screen.', 'Press the grid of a mute group, then select the channels.', 'Press the button of the group on the right of the screen.'], c: ['fview', 'screen'], go: 'mutegrp', p: [66, 67] },
  { n: 'Mute several channels with one button', m: R_, say: 'mute group, mute all microphones', steps: ['Press VIEW, then MUTEGRP at the top of the screen.', 'Press the grid of a mute group, then select the channels.', 'Press DCA MUTE until the mute groups layer is on. The eight MUTE and SOLO buttons now switch the 8 groups.'], c: ['rview', 'rlayer', 'rmute', 'rsolo'], go: 'mutegrp', p: [18, 66, 67] },
  { n: 'Record to a USB drive', m: R_, say: 'record the mix, stereo recording, usb stick', steps: ['Put a USB drive in the port on the front.', 'Press ROUTING, open Outputs and pick the group RECORDER. Choose what to record.', 'Press the USB icon at the top of the screen.', 'Press REC.'], c: ['usb', 'k-routing'], go: 'usbrec', p: [21, 83, 86] },
);

/* what each model leaves open */
{ const only = { 'The product photo shows': W_, 'The General screen in the manual': W_, 'Dimensions:': W_, 'Display tilt:': W_, 'The specifications count 8 aux': W_, 'GR meter, filter shape': W_, 'Behringer gives no numbers': W_, 'The stand of the display': W_ }; GAPS.forEach((t, i) => { const a = Object.keys(only).find(s => t.startsWith(s)); if (a) GAPS[i] = { t, m: only[a] }; }); }
GAPS.push(
  { m: C_, t: 'Behringer has no dimension drawing for the WING Compact. The top follows the straight-down photo, scaled to the stated width of 453 mm. The rear follows the rear photo. The height is the stated 225 mm.' },
  { m: C_, t: 'The start of the lower box, the depth of the feet and the thickness of the wooden rest are worked out from the photos, so they can be off by some millimeters. The underside is not in any photo and is left plain.' },
  { m: C_, t: 'Headphone sockets: the rear one follows the photo. No photo shows the front one from below, so we placed it above its label.' },
  { m: C_, t: 'Display tilt: the manual says 15° to 60°. The model shows it opened, with the same stand as the full-size WING.' },
  { m: C_, t: 'The photo prints 37-48 AUX IN on the fourth layer button, and the manual writes 37-40 AUX IN. It is the same button.' },
  { m: R_, t: 'Behringer has no dimension drawing for the WING Rack. The front follows the front photo, the rear follows the rear photo, and the depth is the stated 326 mm.' },
  { m: R_, t: 'The vents are only drawn on the right side, because no photo shows the left side or the bottom. The depth of the handles and the shape of the feet are estimated from the photos.' },
  { m: R_, t: 'The manual says the display tilts from 0° to 45°. No picture shows it tilted, so the model shows it closed.' },
  { m: R_, t: 'The metal knob under the extra knob: no manual explains it.' },
  { m: R_, t: 'Front headphone socket: page 11 calls it independent, and page 24 says it plays what goes to AUX OUT 7 and 8. The rack has no aux output sockets. The quick start guide calls the signal MONITOR B.' },
  { m: R_, t: 'Weight: the manual says 15.4 kg and Behringer’s product page says 9.5 kg.' },
);

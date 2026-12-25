/* Behringer SC16-I, SC16-O and SC88: all text. Facts come from Behringer's online manual for the three boxes.
   It has no page numbers, so `p` names the web page: c connectors, r signal routing, s specifications. */
const WEB = 'https://docs.behringer.com/mixers/sc-i-o/', PG = { c: ['connectors', 'Connectors'], r: ['signal-routing', 'Signal routing'], s: ['specifications', 'Specifications'] };
const MAN = { url: WEB + 'introduction-to-sc-i-o-serie', name: 'Official online manual for the SC16-I, SC16-O and SC88', page: p => WEB + PG[p][0], label: p => PG[p][1], note: "The manual is a website without page numbers. The links open the right chapter on Behringer's site." };
const PP = 'https://www.behringer.com/en/products/', SHOP = { n: 'Thomann product page: outside size and weight of the SC16-I, not stated by Behringer', url: 'https://www.thomann.de/be/behringer_sc16_i.htm' };
const SRC = { i: [{ n: 'SC16-I product page: photos (shape and colors only)', url: PP + '0606-AEE' }, SHOP], o: [{ n: 'SC16-O product page: photos (shape and colors only)', url: PP + '0606-AED' }, SHOP], h: [{ n: 'SC88 product page: photos (shape and colors only)', url: PP + '0606-AEF' }, SHOP] };
const START = {
  i: { n: 'Pick a part', what: 'Drag to turn it. Tap any connector, light or switch to read what it does. Look at “How the channels run” to see how many StageConnect channels the box uses.' },
  o: { n: 'Pick a part', what: 'Drag to turn it. Tap any connector or light to read what it does. Look at “How the channels run” to see what changes when you connect an Ultranet source.' },
  h: { n: 'Pick a part', what: 'Drag to turn it. Tap any connector, light or switch to read what it does. Look at “How the channels run” to see how many StageConnect channels the box uses.' },
};
const GROUPS = [{ id: 'fr', n: 'Front: audio connectors' }, { id: 'li', n: 'Front: lights' }, { id: 'un', n: 'Back: Ultranet' }, { id: 'sc', n: 'Back: StageConnect and MIDI' }, { id: 'pw', n: 'Back: power and USB' }];
const PRE = [['Gain', '-18 to +47 dB, for microphone and line'], ['Highest level', '+23.5 dBu'], ['Phantom power', '+48 V per channel'], ['Input impedance', '10 kΩ balanced']], OUT = [['Highest level', '+16 dBu into 200 kΩ, +12 dBu into 300 Ω'], ['Connector', 'XLR male']];
const PH = 'You switch phantom power on from the StageConnect Host, or from the remote control program over USB. There is no button for it on the box.';
const CONTROLS = [
  { m: 'i', id: 'mic', n: 'Inputs 1 to 8', label: '1 to 8, TRIAD', g: 'fr', what: 'For microphones or line signals. The sockets take XLR and jack plugs.', use: PH, spec: PRE, p: ['c', 's'], k: 'xlr combo trs mic preamp phantom 48v condenser gain' },
  { m: 'i', id: 'line', n: 'Inputs 9 to 16', label: '9 to 16, LINE', g: 'fr', what: 'For line signals only. The sockets take XLR and jack plugs.', spec: [['Highest level', '+19 dBu'], ['Input impedance', '40 kΩ balanced']], p: ['c', 's'], k: 'xlr combo trs line keyboard' },
  { m: 'h', id: 'mich', n: 'Inputs 1 to 8', label: '1 to 8, TRIAD', g: 'fr', what: 'For microphones or line signals. The sockets take XLR and jack plugs.', use: PH, spec: PRE, p: ['c', 's'], k: 'xlr combo trs mic preamp phantom 48v condenser gain' },
  { m: 'o', id: 'outs', n: 'Outputs 1 to 16', label: '1 to 16', g: 'fr', what: 'Send line signals out. They play StageConnect channels 1 to 16 from the Host.', use: 'With an Ultranet source connected at the back, they play the 16 Ultranet channels instead.', spec: OUT, p: ['c', 'r', 's'], k: 'xlr line out amplifier speaker', go: 'ultra' },
  { m: 'h', id: 'outh', n: 'Outputs 1 to 8', label: '1 to 8, in light boxes', g: 'fr', what: 'Send line signals out. They play the first eight StageConnect channels from the Host.', spec: OUT, p: ['c', 'r', 's'], k: 'xlr line out amplifier speaker' },

  { id: 'scled', n: 'StageConnect light', g: 'li', what: 'Shows the state of the StageConnect link.', pos: [['Green', 'OK'], ['Yellow', 'Connection errors'], ['Red', 'Not connected']], p: ['c'], k: 'led status error red yellow' },
  { id: 'midiled', n: 'MIDI light', g: 'li', what: 'Shows MIDI activity.', p: ['c'], k: 'led midi' },
  { id: 'pwr', n: 'Power light', g: 'li', what: 'The power light.', p: ['c'], k: 'led power on' },

  { m: 'i', id: 'sw', n: 'Switch for Ultranet output 1', label: 'ON, OFF', g: 'un', what: 'Turns Ultranet output 1 on or off.', pos: [['ON', 'StageConnect channels 1 to 16 from the Host go to output 1. All 32 channels of the bus are then in use'], ['OFF', 'Only the 16 inputs use the bus. 16 channels stay free for other devices']], p: ['c', 'r'], k: 'slide switch monitor channels', go: 'on' },
  { m: 'i', id: 'un1', n: 'Ultranet output 1', label: 'STAGECONNECT, OUT 1', g: 'un', what: 'Sends StageConnect channels 1 to 16 from the Host as Ultranet, when the switch is ON.', p: ['c', 'r'], k: 'rj45 ethernet cat5 p16 monitor', go: 'on' },
  { m: 'i', id: 'un2', n: 'Ultranet output 2', label: 'ANALOG 16 IN, OUT 2', g: 'un', what: 'Always sends the 16 inputs of this box as Ultranet.', use: 'It uses no channels on the StageConnect bus.', p: ['c', 'r'], k: 'rj45 ethernet cat5 p16 monitor' },
  { m: 'h', id: 'swh', n: 'Switch for the channel count', label: '8CH, 16 CH', g: 'un', what: 'Sets how many channels the box takes from the Host.', pos: [['8CH', '8 channels to the box and 8 back. 16 channels stay free for other devices'], ['16 CH', '16 channels to the box and 8 back. All 16 go to Ultranet output 1, and 8 channels stay free']], p: ['r'], k: 'slide switch free channels bus', go: 'ch16' },
  { m: 'h', id: 'un1h', n: 'Ultranet output 1', label: 'STAGECONNECT, OUT 1', g: 'un', what: 'Sends StageConnect channels 1 to 16 from the Host as Ultranet, when the switch is on 16 CH.', use: 'Channels 1 to 8 are the same as the eight XLR outputs.', p: ['c', 'r'], k: 'rj45 ethernet cat5 p16 monitor', go: 'ch16' },
  { m: 'h', id: 'un2h', n: 'Ultranet output 2', label: 'ANALOG 8X8, OUT 2', g: 'un', what: 'Always sends the sound of this box as Ultranet: the eight inputs on channels 1 to 8, the eight outputs on 9 to 16.', use: 'It uses no channels on the StageConnect bus.', p: ['c', 'r'], k: 'rj45 ethernet cat5 p16 monitor' },
  { m: 'o', id: 'unin', n: 'Ultranet input', label: 'ULTRANET 16 CH, IN', g: 'un', what: 'For an Ultranet source with 16 channels.', use: 'When a source is connected, the SC16-O becomes the StageConnect Host. The 16 channels then go to the analog outputs and to the HOST port.', p: ['c', 'r'], k: 'rj45 ethernet cat5 x32 xr18', go: 'ultra' },
  { m: 'o', id: 'scout', n: 'Ultranet output', label: 'STAGECONNECT 16 CH, OUT', g: 'un', what: 'Sends the 16 StageConnect channels from the Host as Ultranet. It is always on.', use: 'With a source on the Ultranet input, it passes that Ultranet signal on.', p: ['c', 'r'], k: 'rj45 ethernet cat5 p16 monitor thru', go: 'ultra' },

  { id: 'client', n: 'StageConnect Client', label: 'CLIENT', g: 'sc', what: 'Connects to the StageConnect Host, for example a mixer.', p: ['c'], k: 'xlr female blue wing input' },
  { m: ['i', 'h'], id: 'host', n: 'StageConnect Host', label: 'HOST, 12V 18W', g: 'sc', what: 'Connects to a second StageConnect box, so you can chain them.', use: 'How many channels the next box can use depends on the switch for Ultranet output 1.', p: ['c', 'r'], k: 'xlr male blue daisy chain power out' },
  { m: 'o', id: 'hosto', n: 'StageConnect Host', label: 'HOST, 12V 18W', g: 'sc', what: 'Connects to a second StageConnect box, so you can chain them.', use: 'With a source on the Ultranet input, the 16 Ultranet channels are sent from here too.', p: ['c', 'r'], k: 'xlr male blue daisy chain power out', go: 'ultra' },
  { m: ['i', 'h'], id: 'din', n: 'MIDI input', label: 'MIDI IN', g: 'sc', what: 'Takes MIDI in and sends it over the StageConnect bus.', p: ['c', 'r'], k: 'din 5-pin midi', go: 'midi' },
  { m: ['i', 'h'], id: 'dout', n: 'MIDI output', label: 'MIDI OUT', g: 'sc', what: 'Sends out the MIDI data from the StageConnect bus.', p: ['c', 'r'], k: 'din 5-pin midi', go: 'midi' },
  { m: 'o', id: 'douto', n: 'MIDI output', label: 'MIDI OUT', g: 'sc', what: 'Sends out the MIDI data from the StageConnect bus. The SC16-O has no MIDI input.', p: ['c', 'r', 's'], k: 'din 5-pin midi', go: 'midi' },

  { id: 'dc', n: 'Power input', label: '12V IN, 2.5A', g: 'pw', what: 'For the power supply that comes with the box.', spec: [['Power', '12 V DC, 2.5 A']], p: ['c', 's'], k: 'adapter psu 12v supply' },
  { m: ['i', 'h'], id: 'usb', n: 'USB port', g: 'pw', what: 'For firmware updates and for the remote control program on a computer.', spec: [['Connector', 'USB-C, USB 2.0']], p: ['c'], k: 'usb-c computer update software' },
  { m: 'o', id: 'usbo', n: 'USB port', g: 'pw', what: 'For firmware updates.', spec: [['Connector', 'USB-C, USB 2.0']], p: ['c'], k: 'usb-c computer update' },
];
const R = (n, what, o = {}) => ({ n, what, p: 'r', ...o });
const MIDI = { n: 'MIDI', items: [R('MIDI between two boxes', 'Two StageConnect boxes carry MIDI to each other.', { go: 'midi' }), R('MIDI to a computer', 'Only the SC-U passes MIDI on to USB.'), R('MIDI and the WING', 'The WING does not send or receive MIDI over StageConnect.')] };
const BUS = 'One StageConnect link carries 32 channels at most, both directions together.';
const MENUS = {
  i: { title: 'How the channels run', intro: 'The box has no menu. ' + BUS, tabs: [{ n: 'Channels', items: [
    R('Switch OFF', 'The 16 inputs go to the Host. 16 channels stay free for other devices.'),
    R('Switch ON', 'The 16 inputs go to the Host, and 16 channels from the Host go to Ultranet output 1. All 32 channels are in use, so no other box can add inputs.', { go: 'on' }),
    R('Another box behind it, switch ON', 'You can still chain boxes that only receive. They get the same 16 channels from the Host.'),
    R('Ultranet output 2', 'Carries the 16 inputs of the box in both settings. It uses no channels on the bus.')] }, MIDI] },
  o: { title: 'How the channels run', intro: 'The box has no menu. ' + BUS, tabs: [{ n: 'Channels', items: [
    R('Connected to a Host', '16 channels from the Host go to the analog outputs and to the Ultranet output. 16 channels stay free, and you can chain more boxes.'),
    R('With an Ultranet source', 'The box becomes the StageConnect Host itself. The 16 Ultranet channels go to the analog outputs and to the HOST port. The Ultranet output passes the source on.', { go: 'ultra' })] }, MIDI] },
  h: { title: 'How the channels run', intro: 'The box has no menu. ' + BUS, tabs: [{ n: 'Channels', items: [
    R('Switch on 8CH', '8 channels come from the Host and 8 go back. 16 channels stay free for other devices.'),
    R('Switch on 16 CH', '16 channels come from the Host and go to Ultranet output 1. The first eight are also on the XLR outputs. 8 channels go back, and 8 stay free.', { go: 'ch16' }),
    R('Ultranet output 2', 'Always on. It uses no channels on the bus.')] }, MIDI] },
};
const TASKS = [
  { m: 'i', n: 'Turn on phantom power', say: '48v, condenser microphone, no sound from microphone', steps: ['Connect the microphone to one of inputs 1 to 8.', 'Switch the 48 V on in the StageConnect Host, or in the remote control program over USB.'], c: ['mic', 'usb', 'client'], p: ['s', 'c'] },
  { m: 'h', n: 'Turn on phantom power', say: '48v, condenser microphone, no sound from microphone', steps: ['Connect the microphone to one of inputs 1 to 8.', 'Switch the 48 V on in the StageConnect Host, or in the remote control program over USB.'], c: ['mich', 'usb', 'client'], p: ['s', 'c'] },
  { m: 'i', n: 'Send the inputs to personal mixers', say: 'p16, monitoring, ultranet, musicians', steps: ['Connect Ultranet output 2 to the Ultranet device. It always carries the 16 inputs.'], c: ['un2', 'mic', 'line'], p: ['c', 'r'] },
  { m: 'i', n: 'Send mixer channels to personal mixers', say: 'p16, monitoring, ultranet from the console', steps: ['Set the switch for Ultranet output 1 to ON.', 'Connect Ultranet output 1 to the Ultranet device.', 'Send channels 1 to 16 from the StageConnect Host.'], c: ['sw', 'un1'], p: ['c', 'r'] },
  { m: 'i', n: 'Free up channels for a second box', say: 'chain, daisy chain, more inputs, 32 channels', steps: ['Set the switch for Ultranet output 1 to OFF. 16 channels are then free.', 'Connect the HOST port to the CLIENT port of the next box.'], c: ['sw', 'host'], p: ['r', 'c'] },
  { m: 'h', n: 'Send mixer channels to personal mixers', say: 'p16, monitoring, ultranet from the console', steps: ['Set the switch to 16 CH.', 'Connect Ultranet output 1 to the Ultranet device.', 'Send channels 1 to 16 from the StageConnect Host. Channels 1 to 8 also play on the XLR outputs.'], c: ['swh', 'un1h', 'outh'], p: ['c', 'r'] },
  { m: 'h', n: 'Free up channels for a second box', say: 'chain, daisy chain, more inputs, 32 channels', steps: ['Set the switch to 8CH. 16 channels are then free.', 'Connect the HOST port to the CLIENT port of the next box.'], c: ['swh', 'host'], p: ['r', 'c'] },
  { m: 'h', n: 'Send inputs and outputs out as Ultranet', say: 'p16, monitoring, recording', steps: ['Connect Ultranet output 2. The inputs are on channels 1 to 8 and the outputs on 9 to 16.'], c: ['un2h'], p: ['c', 'r'] },
  { m: 'o', n: 'Turn Ultranet into analog outputs', say: 'ultranet converter, x32, speakers, amplifiers, without stageconnect', steps: ['Connect the Ultranet source to the Ultranet input.', 'The 16 channels now play on outputs 1 to 16.', 'To add a box, connect it to the HOST port. It gets the same 16 channels.'], c: ['unin', 'outs', 'hosto'], p: ['r', 'c'] },
  { m: 'o', n: 'Send mixer channels to personal mixers', say: 'p16, monitoring, ultranet from the console', steps: ['Connect CLIENT to the StageConnect Host.', 'Connect the Ultranet output to the Ultranet device. It is always on.'], c: ['client', 'scout'], p: ['c', 'r'] },
  { n: 'Connect the box to a mixer', say: 'wing, stageconnect cable, stage box, hook up', steps: ['Connect CLIENT to the StageConnect Host port of the mixer.', 'Connect the power supply that comes with the box.', 'Check that the StageConnect light is green.'], c: ['client', 'dc', 'scled'], p: ['c'] },
  { n: 'Fix a red or yellow StageConnect light', say: 'no connection, not connected, errors', steps: ['Red means not connected: check that CLIENT goes to a StageConnect Host.', 'Yellow means connection errors on the link.'], c: ['scled', 'client'], p: ['c'] },
  { m: ['i', 'h'], n: 'Send MIDI over StageConnect', say: 'midi tunnel, 5-pin', steps: ['Connect the MIDI sender to MIDI IN on this box.', 'Take the MIDI signal from MIDI OUT on the other StageConnect box.'], c: ['din', 'dout', 'midiled'], p: ['r', 'c'] },
  { m: 'o', n: 'Get MIDI out of StageConnect', say: 'midi tunnel, 5-pin', steps: ['Send MIDI into another StageConnect box in the chain.', 'Connect MIDI OUT on this box to the MIDI receiver.'], c: ['douto', 'midiled'], p: ['r', 'c'] },
];
const GAPS = ['The size and weight. Behringer states neither. The shop Thomann lists the SC16-I as 483 × 169 × 49 mm and 2.2 kg.', 'What the colors of the power light mean. The photos show it yellow, the manual only calls it the power light.', 'Whether the box can run on power from the StageConnect cable alone. The manual says to use the supplied power supply. The shop Thomann says it can.', 'How the remote control program works. The manual names it but does not show it.', 'How to set the channels on the StageConnect Host. That is in the manual of the Host.'];
const UNSURE = ['The depth. The model is 141 mm deep, worked out from two angled photos. The shop Thomann lists 169 mm.', 'The underside and the back feet. No official picture shows them.', 'The slots in the sides. The photos show the first rows, the ears hide the rest.', 'The two screws at each side and the seam on top are placed by eye from the angled photos.', 'All lights are drawn as lit, as in the photos.'];

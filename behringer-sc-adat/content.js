/* Behringer SC-ADAT: all text. Facts come from Behringer's online manual. It has no page numbers, so `p` names the web page. */
const WEB = 'https://docs.behringer.com/mixers/sc-adat/', PG = { i: ['introduction-to-sc-adat', 'Introduction'], c: ['connectors', 'Connectors'], r: ['stageconnect-routing', 'StageConnect routing'], e: ['setup-examples', 'Setup examples'], s: ['specifications', 'Specifications'] };
const MAN = { url: WEB + 'introduction-to-sc-adat', name: 'Official online manual for the SC-ADAT', page: p => WEB + PG[p][0], label: p => PG[p][1], note: "The manual is a website without page numbers. The links open the right chapter on Behringer's site." };
const SRC = [{ n: 'SC-ADAT product page: photos (shape and colors only)', url: 'https://www.behringer.com/en/products/0606-AFQ' }];
const GROUPS = [{ id: 'fr', n: 'Front: ADAT and USB' }, { id: 'sc', n: 'Back: StageConnect and sync' }];
const OPT = [['Connector', 'TOSLINK, optical'], ['Sample rate', '44.1 or 48 kHz, not 96 kHz'], ['Resolution', '24 bit']];
const CONTROLS = [
  { id: 'usb', n: 'USB port', label: '5V IN, 0.2A', g: 'fr', what: 'Powers the box and takes firmware updates.', spec: [['Connector', 'USB-C, USB 2.0'], ['Power', '5 V, 0.2 A']], p: ['c'], k: 'usb-c power supply update' },
  { id: 'in1', n: 'ADAT input 1 to 8', label: 'IN, SYNC 1-8', g: 'fr', what: 'Receives ADAT channels 1 to 8.', use: 'This input can also be the clock for both outputs: press SYNC at the back.', spec: OPT, p: ['c', 's', 'i'], k: 'toslink optical lightpipe clock', go: 'sync' },
  { id: 'in2', n: 'ADAT input 9 to 16', label: 'IN, 9-16', g: 'fr', what: 'Receives ADAT channels 9 to 16.', spec: OPT, p: ['c', 's', 'i'], k: 'toslink optical lightpipe' },
  { id: 'out1', n: 'ADAT output 1 to 8', label: 'OUT, 1-8', g: 'fr', what: 'Sends ADAT channels 1 to 8.', spec: OPT, p: ['c', 's', 'i'], k: 'toslink optical lightpipe', go: 'sync' },
  { id: 'out2', n: 'ADAT output 9 to 16', label: 'OUT, 9-16', g: 'fr', what: 'Sends ADAT channels 9 to 16.', spec: OPT, p: ['c', 's', 'i'], k: 'toslink optical lightpipe', go: 'sync' },
  { id: 'sync', n: 'SYNC button', label: 'SYNC', g: 'sc', what: 'Chooses which clock the ADAT outputs follow.', pos: [['Pressed', 'The clock from ADAT input 1 to 8'], ['Not pressed', 'The clock of the StageConnect Host']], p: ['c'], k: 'clock word clock master slave clicks', go: 'sync' },
  { id: 'scled', n: 'StageConnect light', g: 'sc', what: 'Shows the state of the StageConnect link.', pos: [['Green', 'OK'], ['Yellow', 'Connection errors'], ['Red', 'Not connected']], p: ['c'], k: 'led status error red yellow' },
  { id: 'client', n: 'StageConnect Client', label: 'CLIENT', g: 'sc', what: 'Connects to the StageConnect Host, for example a WING.', p: ['c', 'e'], k: 'xlr female blue wing' },
  { id: 'host', n: 'StageConnect Host', label: 'HOST, 12V 18W', g: 'sc', what: 'Connects to a second StageConnect device. It gives that device power and the clock.', p: ['c', 'r'], k: 'xlr male blue daisy chain power out', go: 'chain' },
];
const MENUS = { title: 'How the channels and the clock run', intro: 'The box has no menu. One StageConnect link carries 32 channels at most, both directions together.', tabs: [
  { n: 'Channels', items: [
    { n: 'ADAT and StageConnect', what: '16 channels go from the ADAT inputs to the Host, and 16 come back to the ADAT outputs. That fills all 32 channels.', p: 'r' },
    { n: 'Another device behind it', what: 'It can only receive. It gets the same 16 channels that go to the ADAT outputs. No other device can add inputs.', p: 'r', go: 'chain' },
    { n: 'MIDI', what: 'The SC-ADAT does not send or receive MIDI over StageConnect.', p: 'r' }] },
  { n: 'Clock', items: [
    { n: 'SYNC button', what: 'Pressed: the ADAT outputs follow ADAT input 1 to 8. Not pressed: they follow the StageConnect Host.', p: 'c', go: 'sync' },
    { n: 'Two clocks at once', what: 'The ADAT side can run at 44.1 or 48 kHz, whatever the StageConnect side does. The box converts between the two clocks.', p: 'i' },
    { n: 'Delay', what: '28 samples there and back, 0.58 ms at 48 kHz.', p: 's' }] }] };
const TASKS = [
  { n: 'Add 16 ADAT channels to a WING', say: 'adat, wing, preamps, interface, expand', steps: ['Connect CLIENT to the StageConnect Host port of the WING.', 'Connect the outputs of the ADAT device to the two ADAT inputs.', 'Connect the two ADAT outputs to the inputs of the ADAT device.', 'Choose the clock with the SYNC button.'], c: ['client', 'in1', 'in2', 'out1', 'out2', 'sync'], p: ['e', 'c'] },
  { n: 'Connect two ADAT devices over a long distance', say: 'adat tunnel, 40 m, long cable, extend optical', steps: ['Use two SC-ADAT boxes, one at each ADAT device.', 'Connect HOST on the first box to CLIENT on the second. The first box also powers the second.', 'The cable can be up to 40 m, where optical cables usually stop at 5 to 10 m.'], c: ['host', 'client', 'in1', 'out1'], p: ['e'] },
  { n: 'Make the ADAT outputs follow the ADAT device', say: 'clock, sync, clicks, sample rate', steps: ['Connect the ADAT device to input 1 to 8.', 'Press SYNC.'], c: ['sync', 'in1'], p: ['c'] },
  { n: 'Make the ADAT outputs follow the mixer', say: 'clock, sync, stageconnect clock', steps: ['Set the SYNC button to not pressed.', 'The outputs now follow the StageConnect Host.'], c: ['sync', 'client'], p: ['c'] },
  { n: 'Fix a red or yellow StageConnect light', say: 'no connection, not connected, errors', steps: ['Red means not connected: check that CLIENT goes to a StageConnect Host.', 'Yellow means connection errors on the link.'], c: ['scled', 'client'], p: ['c'] },
  { n: 'Give the box power', say: 'usb power, does not turn on', steps: ['Connect the USB port to a 5 V supply, or connect CLIENT to a StageConnect Host that gives power.'], c: ['usb', 'client'], p: ['c', 'e'] },
];
const GAPS = ['Two chapters of the manual disagree about power. Connectors says 5 V over USB-C. Specifications lists a 12 V, 4 A adapter in the box and two Host ports, but the SC-ADAT has no 12 V input and one Host port. The label on the box says 5 V, 0.2 A.', 'What the two flat blank pieces above and below the SYNC button are for.', 'How to set the StageConnect channels on the Host. That is in the manual of the Host.'];
const UNSURE = ['The underside. No official picture shows it. How far the feet run back is not visible.', 'How the mounting tab continues under the box. The photos show the front end and its slot at the back.', 'The StageConnect light is drawn green, as in the photo.', 'The small ADAT symbol on the front is left out, because it is a logo.'];

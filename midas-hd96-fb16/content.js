/* Midas HD96-FB16: all text. Facts come from the official quick start guide.
   Page numbers are PDF pages: each PDF page of this guide shows two printed pages. */
const MAN = { url: 'https://cdn-media.empowertribe.com/2af0921375d04a7197d03457dc9a9c15/QSG_MI_0603-AET_HD96-FB16.pdf', name: 'Official HD96-FB16 quick start guide (PDF)', date: 'file of May 2025', size: '24 MB', offset: 0 };
const SRC = [{ n: 'HD96-FB16 product page: photo (shape, colors and printed labels)', url: 'https://www.midasconsoles.com/en/products/0603-AET' }];
const GROUPS = [{ id: 'top', n: 'Top: 16 channel strips' }, { id: 'rear', n: 'Rear: connections and power' }];
const CONTROLS = [
  { id: 'strip', n: 'Channel displays', g: 'top', what: 'Show the name of each channel and other labels, just as in the software of the HD96.', spec: [['Number', '16'], ['Resolution', '240 x 240 pixels, color']], p: [9, 31], k: 'scribble strip lcd name screen' },
  { id: 'mute', n: 'Mute buttons', label: 'MUTE', g: 'top', what: 'Press to mute the channel of that strip.', spec: [['Number', '16, with lights']], p: [9, 31], k: 'silence off' },
  { id: 'sel', n: 'Select buttons', label: 'SEL', g: 'top', what: 'Press to select the channel of that strip, so you can adjust it.', spec: [['Number', '16, with lights']], p: [9, 31], k: 'select channel' },
  { id: 'fader', n: 'Channel faders', label: '10 to ∞', g: 'top', what: 'Set the level of the channels. You choose which channels are on the 16 faders.', spec: [['Number', '16, motorized']], p: [9, 31], k: 'volume level slider assign motor' },
  { id: 'usb', n: 'USB port', label: 'USB', g: 'rear', what: 'Connects the fader bay to an HD96 console.', use: 'Use a USB cable with a type A and a type B plug, and plug it into FADER PORTS on the console.', spec: [['Connector', 'USB 3.0, type B']], p: [9, 10, 31], k: 'console connect cable fader port' },
  { id: 'power', n: 'Power switch', label: 'AC/POWER', g: 'rear', what: 'Switches the fader bay on. It is ready when the buttons and displays are lit.', p: 9, k: 'on off' },
  { id: 'mains', n: 'Mains socket', label: 'AC/POWER', g: 'rear', what: 'Connects the supplied mains cable.', spec: [['Mains', '100-240 V, 50/60 Hz'], ['Power use', '75 W']], p: [9, 31], k: 'iec ac in' },
];
const GAPS = [
  'The guide shows two printed pages on each PDF page. The page numbers here are PDF pages.',
  'Midas shows the rear only as a line drawing. Its place and size are right, but the colors of the rear are taken from the black base on the photo.',
  'The names, colors and fader positions on the model are the ones on Midas’ photo.',
  'The guide does not explain how to assign channels. The channels follow the console, so see the HD96 guides for that.',
  'The Midas logos are shown as plain text.',
];
const TASKS = [
  { n: 'Connect the fader bay to the console', say: 'add faders, setup, plug in, hd96, hd96-air, expansion', steps: ['Connect the mains cable.', 'Connect the USB port to a FADER PORTS socket on the console.', 'Switch on the power switch.', 'Wait until the buttons and displays are lit.'], c: ['mains', 'usb', 'power', 'strip'], p: [9, 10] },
  { n: 'Mute a channel', say: 'silence, turn off microphone', steps: ['Press MUTE on the strip of that channel.'], c: ['mute'], p: [9] },
  { n: 'Change the level of a channel', say: 'volume, louder, softer, fader', steps: ['Find the channel by its name on the displays.', 'Move the fader of that strip.'], c: ['strip', 'fader'], p: [9] },
  { n: 'Select a channel to adjust it', say: 'edit eq, sel, choose channel', steps: ['Press SEL on the strip of that channel.', 'Adjust the channel on the console.'], c: ['sel'], p: [9] },
  { n: 'Update the firmware', say: 'new software version, upgrade', steps: ['Connect the fader bay to an HD96 console. Updates of the fader bay are done from the console.', 'Check that the firmware version of the fader bay suits the version on your console.'], c: ['usb'], p: [9] },
];

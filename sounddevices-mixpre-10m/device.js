/* Sound Devices MixPre-10M. Facts: MixPre-10M User Guide of November 2019. p = page of the PDF. */
{
const TA = [['Connector', 'TA3, 3 pins, balanced'], ['Highest level', '+10.8 dBu'], ['Impedance', '1.1k ohm at most']];
const x = MXM({ six: 1, P: { front: 13, left: 13, right: 14, rear: 14, spec: 72, spo: 73, spt: 74, led: 32, bt: 11, pows: 11, usba: [53, 63] },
 ref: { t: 'MixPre Series User Guide v8.00', n: 'page 45, Mounting to a Camera or Tripod', s: 'v8.00 guide', u: MXD.v8 + '#page=47' },
 o: { skip: ['tcin', 'play', 'stop'], outN: 'X1/X2 Out', star: 'Switch with two positions for two shortcuts, * and **. Choose their tasks in the menu * Shortcuts.',
  usba: 'For a USB keyboard, a USB drive that gets a copy of the open song, or a fader controller such as the Korg nanoKONTROL2. With a hub you can use several together.', usbc: 'Connects the recorder to a computer as a sound interface, and copies files from the card. It is not in the list of power sources.', usbcUse: undefined,
  usbSpec: [['Sound to the computer', '12 channels'], ['Sound from the computer', '4 channels'], ['Sample rate', '44.1 to 96 kHz'], ['Bit depth', '16 or 24 bit'], ['Speed', 'USB 2.0 high speed']], hpSpec: [['Power', '300 mW per side']],
  outWhat: 'A second stereo output, for active loudspeakers or a second pair of headphones. It gives the mix, or follows your headphones.', sleds: [['Sled for AA', 'MX-8AA, for 8 AA batteries. Optional.'], ['Sled for L-mount', 'MX-LMount, for one or two Sony L-mount batteries. Optional.'], ['Advice', 'NiMH or lithium AA']],
  at: { star: { n: '*/** switch', label: '* **', try: [['*', 'star'], ['**', 'star2']] }, rec: { n: 'Transport joystick', label: 'REC', what: 'Records, plays, stops and winds. Push it up to record, down to play or pause, and press it in to stop.', use: 'Press it in again to go to the start of the song. Left and right jump to the previous or next cue mark; hold it while the song plays to wind at 2 times the speed, and 16 times after 5 seconds. Its ring is red while it records and green while it plays.', p: [13, 41, 46], try: [['Up: record', 'rec'], ['Down: play', 'play'], ['In: stop', 'stop'], ['Left', 'rew'], ['Right', 'ff']], k: 'record play stop pause rewind forward opnemen afspelen joystick' }, bat: { what: 'Here goes a sled with batteries. Power on the 4-pin connector is used before the batteries.', p: [11, 14, 74] } },
  add: [{ id: 'slate', n: 'Internal microphone', label: '', g: 'front', what: 'Small microphone behind three holes, for a quick recording of an idea when you have no other microphone.', spec: [['Gain', '10 to 50 dB']], use: 'Set Aux In Mode to Internal Mic, then choose Internal Mic as the input of a track.', p: [13, 22, 27], go: 'g:inputs', k: 'built-in mic scratch ingebouwde microfoon' },
   { id: 'outl', n: 'Left output', label: 'L', g: 'right', what: 'Balanced line output, good for long cables. You choose what it gives under L/R Out in the Outputs menu.', spec: TA, p: [14, 29, 73], go: 'g:sto', k: 'mini xlr ta3 line output uitgang' },
   { id: 'outr', n: 'Right output', label: 'R', g: 'right', what: 'The same as the left output, for the right side.', spec: TA, p: [14, 29, 73], go: 'g:sto', k: 'mini xlr ta3 line output uitgang' },
   { id: 'dc', n: 'Power input', label: '', g: 'rear', what: 'Power from the XL-WPH3 power supply or from another battery. It is used before the batteries in the sled.', spec: [['Connector', 'Hirose, 4 pins, locking'], ['Voltage', '12 V DC; the Power menu goes from 10 to 17 V'], ['Power supply', 'XL-WPH3, 45 W']], use: 'Set Ext Power in the Power menu to the kind of source, so that the battery sign is right.', p: [11, 12, 14, 74], go: 'g:power', k: 'power supply hirose voeding 12v' }] } });
Guide({
 title: 'Sound Devices MixPre-10M', maker: 'Sound Devices', example: 'overdub, punch in, metronome, phantom',
 intro: 'A recorder for musicians and bands, with 8 microphone and line inputs and a stereo aux input. You record a song track by track, up to 12 tracks, 8 at a time, and mix it on the device. It is also a USB sound interface.',
 manual: { url: 'https://cdn.sounddevices.com/wp-content/uploads/2019/08/MixPre-10M_UG-11.21.19.pdf', name: 'MixPre-10M User Guide (PDF)', date: 'November 2019', offset: 0, note: 'Page links open the maker’s guide.' },
 sources: [{ n: 'MixPre Series User Guide v8.00: used for the mounting screw only (copy at Adorama)', url: MXD.v8 }, { n: 'Sound on Sound, review of the MixPre-10M: photos, used for shape and colour only', url: 'https://www.soundonsound.com/reviews/sound-devices-mixpre-10m' }, { n: 'Sound Devices, MixPre-10 II product page: photos of the sides and the top, used for shape only', url: 'https://www.sounddevices.com/product/mixpre-10-ii/' }],
 dist: 21, center: [0, 0, 0], floor: -.96, views: MXD.views(18.5), groups: MXD.groups,
 start: { n: 'Pick a part', what: 'Drag to turn the recorder. Tap a part to read what it does. The touch screen shows the same as the working copy below.' },
 ...x, menus: { ...x.menus, intro: x.menus.intro.replace(', for firmware 2.21', '') },
 modelNote: 'Built from the drawings of the four sides in the user guide, pages 13 and 14, the size on page 74, and photos. The housing is the one of the MixPre-10T, without its timecode connectors and HDMI input.',
 unsure: ['The depth of the battery bay, and how far knobs and connectors stand out, are estimated from photos.', 'No photo shows the bottom from straight below. It is drawn with the outline of the top, a pad and the screw hole.', 'The name on the top is taken from the MixPre-10 II, without an M. The photos of the MixPre-3M and 6M show no M there either; the one of the 10M shows only a part of the name.'],
 gaps: ['The guide pictures the boxes of a headphone preset in green and blue without explaining the colours. The copy uses the meaning that the MixPre-10T guide gives.',
  'The guide has no pictures of the settings behind Metronome, Reverb, Record, System, Presets, USB Drive and Project, nor of the keyboard and the questions before formatting. The working copy shows those as plain lists.',
  'The table of the System menu on page 57 does not list Bluetooth and the Wingman password. Page 58 describes them.',
  'The picture on page 38 shows five recordings in the History list; its last line is not in view. The copy shows two recordings and the restart line of the MixPre-3M guide.',
  'The levels in the copy come from the picture of the home screen on page 15. There is no real sound in them.',
  'The battery sled is not drawn, so that the card slot, the wrench and the pin can be seen.',
  'The maker’s logo on the power light is left out.'],
 build: k => SDMX10M(k)
});
}

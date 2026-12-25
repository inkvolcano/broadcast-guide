/* SKAARHOJ Air Fly. Facts: the maker's user manual of 15 November 2026. p = printed page, PDF page = p + 1. */
{
const C = SkCommon({ name: 'Air Fly' }), PAGE = { t: 'Product page', n: 'Air Fly', s: 'product page', u: 'https://www.skaarhoj.com/product/air-fly' };
const DS = v => `https://pid.skaarhoj.com/ext/SKAARHOJ_datasheet-AIR-FLY-${v}-V1B.pdf`, sheet = (v, n) => ({ t: 'Data sheet', n: 'Air Fly for ' + n, s: 'data sheet', u: DS(v) }), TC = sheet('4TC', 'TriCaster'), VM = sheet('4VMIX', 'vMix');
const LAB = 'The manual pictures this button but does not explain it.', LABD = 'The photo in the data sheet shows these labels, but SKAARHOJ does not explain them there.', id = a => ['Component ID', a];
Guide({
 title: 'SKAARHOJ Air Fly', maker: 'SKAARHOJ', example: 'program, ip address, fader, add device',
 intro: 'A control panel for live switchers. It has program and preview rows, keyer buttons, a fader for transitions and six buttons with displays. There are versions for ATEM, TriCaster and vMix, with other labels.',
 manual: { url: 'https://pid.skaarhoj.com/Manuals/SKAARHOJ_manual-AIR-FLY-4ATEM-V1B.pdf', name: 'Air Fly User Manual (PDF)', date: '15 November 2026', offset: 1, size: '9 MB' },
 sources: [{ n: 'SKAARHOJ product page: button lights, four-way buttons, versions', url: PAGE.u }, ...['4ATEM', '4TC', '4VMIX'].map((v, i) => ({ n: 'Data sheet of the version for ' + ['ATEM', 'TriCaster', 'vMix'][i] + ': labels, photo, sizes', url: DS(v) }))],
 dist: 18, center: [0, 1.2, 0], floor: 0,
 views: { main: { n: 'Panel', az: 0, el: 58, d: 18 }, top: { n: 'Straight on', az: 0, el: 80, d: 17 }, angled: { n: 'Angled', az: -30, el: 32, d: 18 }, side: { n: 'Side', az: 90, el: 3, d: 13 }, front: { n: 'Front', az: 0, el: 4, d: 17 }, rear: { n: 'Rear', az: 180, el: 22, d: 18 } },
 groups: [{ id: 'src', n: 'Program and preview', zoom: 10 }, { id: 'trans', n: 'Transitions', zoom: 8 }, { id: 'key', n: 'Keyers and special buttons', zoom: 6 }, { id: 'menu', n: 'Menus and displays', zoom: 8 }, { id: 'rear', n: 'Connections', zoom: 4 }],
 extras: [{ id: 'conn', n: 'Rear connections' }],
 start: { n: 'Pick a part', what: 'Drag to turn the panel. Tap a part to read what it is. The configuration you choose sets what each button does. The lights, colours and display texts are those of the maker’s photo.' },
 controls: [
  { id: 'program', n: 'Program buttons', label: 'PROGRAM; 1 to 12, or 1 to 10, MP and COL on the ATEM version', g: 'src', what: '12 buttons for the program row.', use: 'The manual does not say what MP and COL stand for.', spec: [id('13 to 24')], p: [8, 12], k: 'on air live source input bron uitzending' },
  { id: 'preview', n: 'Preview buttons', label: '1 to 12, or 1 to 10, MP and COL on the ATEM version', g: 'src', what: '12 buttons for the preview row.', spec: [id('1 to 12')], p: [8, 12], k: 'next source input volgende bron' },
  { id: 'fader', n: 'Transition fader', label: 'No label', g: 'trans', what: 'Makes a transition by hand, with smooth and precise control.', use: 'The end stops and the tolerance are set in the factory. SKAARHOJ support can help to adjust them.', spec: [['Travel', '45 mm slider'], id('49')], p: [8, 12, 13], k: 't-bar tbar mix manual transition slider overgang' },
  { id: 'cut', n: 'Cut', label: 'CUT', g: 'trans', what: LAB, spec: [id('50')], p: 12, k: 'switch direct hard cut' },
  { id: 'auto', n: 'Auto', label: 'AUTO', g: 'trans', what: LAB, spec: [id('51')], p: 12, k: 'automatic transition take' },
  { id: 'ftb', n: 'FTB', label: 'FTB', g: 'trans', what: LAB, spec: [id('52')], p: 12, k: 'fade to black zwart' },
  { id: 'transtype', m: ['atem', 'tc'],  n: 'Mix, dip and wipe', label: 'MIX, DIP, WIPE', g: 'trans', what: 'Three of the 12 menu selection buttons, labelled with transition types. The manual does not explain them one by one.', spec: [id('33 to 35')], p: [8, 12], k: 'transition type dissolve overgang' },
  { id: 'prevtrans', m: ['atem', 'tc'],  n: 'Prev trans', label: 'PREV TRANS', g: 'trans', what: 'One of the 12 menu selection buttons. ' + LAB, spec: [id('36')], p: [8, 12], k: 'preview transition' },
  { id: 'bkgd', m: ['atem'], n: 'Background', label: 'BKGD', g: 'key', what: LAB, spec: [id('56')], p: 12, k: 'next transition background achtergrond' },
  { id: 'keytie', m: ['atem'], n: 'Key 1 and 2, tie', label: 'KEY 1 TIE, KEY 2 TIE', g: 'key', what: 'Part of the keyer section. ' + LAB, spec: [id('57, 58')], p: [8, 12], k: 'upstream keyer next transition' },
  { id: 'keycut', m: ['atem'], n: 'Key 1 and 2, cut', label: 'KEY 1 CUT, KEY 2 CUT', g: 'key', what: 'Part of the keyer section. ' + LAB, spec: [id('61, 62')], p: [8, 12], k: 'upstream keyer on air graphics title' },
  { id: 'keyauto', m: ['atem'], n: 'Key 1 and 2, auto', label: 'KEY 1 AUTO, KEY 2 AUTO', g: 'key', what: 'Part of the keyer section. ' + LAB, spec: [id('65, 66')], p: [8, 12], k: 'upstream keyer fade' },
  { id: 'dsktie', m: ['atem'], n: 'DSK 1 and 2, tie', label: 'DSK 1 TIE, DSK 2 TIE', g: 'key', what: 'Part of the keyer section. ' + LAB, spec: [id('59, 60')], p: [8, 12], k: 'downstream keyer' },
  { id: 'dskcut', m: ['atem', 'tc'],  n: 'DSK 1 and 2, cut', label: 'DSK 1 CUT, DSK 2 CUT', g: 'key', what: 'Part of the keyer section. ' + LAB, spec: [id('63, 64')], p: [8, 12], k: 'downstream keyer logo graphics title' },
  { id: 'dskauto', m: ['atem', 'tc'],  n: 'DSK 1 and 2, auto', label: 'DSK 1 AUTO, DSK 2 AUTO', g: 'key', what: 'Part of the keyer section. ' + LAB, spec: [id('67, 68')], p: [8, 12], k: 'downstream keyer fade' },
  { id: 'tcrec', n: 'Stream and record', m: ['tc'], label: 'STREAM, RECORD', g: 'key', what: LABD, spec: [id('56, 57')], p: 12, ref: TC, k: 'streaming recording opnemen' },
  { id: 'tcmedia', n: 'Media buttons', m: ['tc'], label: 'MEDIA PREV, MEDIA PLAY, MEDIA NEXT', g: 'key', what: LABD, spec: [id('58 to 60')], p: 12, ref: TC, k: 'ddr clip play previous next' },
  { id: 'tctab', n: 'DDR and GFX tabs', m: ['tc'], label: 'DDR 1 TAB, DDR 2 TAB, GFX 1 TAB, GFX 2 TAB', g: 'key', what: LABD, spec: [id('61, 62, 65, 66')], p: 12, ref: TC, k: 'media player graphics' },
  { id: 'vmrec', n: 'Live, record and ext', m: ['vmix'], label: 'LIVE, RECORD, EXT', g: 'key', what: LABD, spec: [id('56 to 58')], p: 12, ref: VM, k: 'stream recording external' },
  { id: 'vmlayer', n: 'Layers 1 to 4', m: ['vmix'], label: 'LAYER 1, LAYER 2, LAYER 3, LAYER 4', g: 'key', what: LABD, spec: [id('61, 62, 65, 66')], p: 12, ref: VM, k: 'overlay graphics' },
  { id: 'vmfx', n: 'Transition effects', m: ['vmix'], label: 'STING 1, STING 2, FLY, WIPE, ZOOM, SLIDE', g: 'key', what: LABD, spec: [id('59, 60, 63, 64, 67, 68')], p: 12, ref: VM, k: 'stinger transition' },
  { id: 'menu', m: ['atem', 'tc'],  n: 'Menu buttons', label: 'M/E, AUX, MEDIA, KEYER, MACRO, AUDIO, DVE, USER', g: 'menu', what: 'Eight of the 12 menu selection buttons. They choose a menu. The manual does not list what each menu holds.', spec: [id('25 to 32')], p: [8, 12], k: 'aux audio macro media keyer dve page' },
  { id: 'menu12', n: 'Menu buttons', m: ['vmix'], label: 'No label', g: 'menu', what: '12 menu selection buttons. On the version for vMix they have no printed label.', spec: [id('25 to 36')], p: [8, 12], ref: VM, k: 'aux audio macro page' },
  { id: 'fourway', n: 'Four-way buttons', label: 'No label', g: 'menu', what: 'Six buttons you can program yourself. The display above each one shows its label or value.', use: 'Each button has four functions: it can hold four assignments, or work as a navigation button.', spec: [id('37 to 42')], p: [8, 12], ref: PAGE, k: 'programmable edge parameter value custom' },
  { id: 'oled', n: 'Displays', label: 'No label', g: 'menu', what: 'Six small OLED displays for the labels and values of the four-way buttons. One of the displays shows the IP address after the panel connects to the network.', spec: [['Size', '64 x 32 pixels']], p: [8, 12, 17], k: 'screen oled value label scherm ip address' },
  { id: 'leds', n: 'Light bars', label: 'No label', g: 'menu', what: 'Six bars with three lights each, for level metering or as extra labels.', spec: [id('43 to 48')], p: 12, ref: PAGE, k: 'led audio meter level tally' },
  { id: 'light', n: 'Small light', label: 'No label', g: 'menu', what: 'A single light. The manual does not say what it shows.', spec: [id('69')], p: 12, k: 'led status' },
  { id: 'user', n: 'User buttons', label: 'U1, U2', g: 'menu', what: 'Two user keys. You choose what they do.', spec: [id('54, 55')], p: [8, 12], k: 'custom macro programmable eigen functie' },
  { id: 'shift', n: 'Shift', label: 'SHIFT', g: 'menu', what: 'The shift key in the mix/effect section. The manual does not list what it changes.', spec: [id('53')], p: [8, 12], k: 'second function' },
  ...C.rear
 ],
 tasks: C.tasks, menus: C.menus,
 modelNote: 'Built from the manual: the hardware diagram on page 12, the drawing with sizes on page 11 (310 x 178 x 72 mm) and the photos of the three versions.',
 unsure: ['The rear and the bottom are not pictured, so they are plain black.', 'The place of the connections on the rear edge is not known. They are on a separate plate behind the panel: press “Rear connections” or pick one from the list. They have the standard size of each connector.', 'How thick the buttons are is measured in the small side drawing.'],
 gaps: [...C.gaps, 'The manual pictures the ATEM version only. The labels of the versions for TriCaster and vMix come from their data sheets.', 'The table on page 12 lists 53 buttons, 2 four-way buttons and 6 four-way buttons with display. It does not say which two are the four-way buttons without display.', 'The maker’s logo on the panel is left out of the model.'],
 models: [{ id: 'atem', n: 'For ATEM' }, { id: 'tc', n: 'For TriCaster' }, { id: 'vmix', n: 'For vMix' }],
 build: (k, id) => SkAirFly(k, id)
});
}

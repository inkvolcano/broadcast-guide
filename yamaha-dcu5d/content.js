/* Yamaha DCU5D guide: controls, tasks and page settings. The model is in device.js. p = PDF page of the Owner's Manual (PDF pages 6 and 7 are printed 21 and 22), 'D1' = page 1 of the data sheet. */
const PDF = 'https://data.yamaha.com/files/download/other_assets/1/334711/dcu5d_en_om_a0.pdf', SHEET = 'https://data.yamaha.com/files/download/other_assets/2/322282/DSP5D-DCU5D_datasheet.pdf';
const X = (id, g, n, o) => ({ id, g, n, ...o }), T = (n, what, p, o) => ({ n, what, p, ...o });
const STP = 'Use a shielded cable (STP). The metal parts of the plug must connect to the shield.';
const DC = [['Connector', '4-pin XLR (XLR-4-32 type)'], ['Voltage', '12 V. At least 11.4 V, at most 15 V'], ['Current', '1.5 A'], ['Pins', 'Pin 1 ground, pin 4 +12 V. Pins 2 and 3 are not used']];
const VIEWS = { angle: { n: 'Angle', az: 28, el: 18, d: 14.5, t: [0, .4, 0] }, front: { n: 'Front', az: 0, el: 3, d: 14.5, t: [0, .4, 0] }, rear: { n: 'Rear', az: 180, el: 3, d: 14.5, t: [0, .4, 0] }, side: { n: 'Side', az: 90, el: 4, d: 9, t: [0, .4, 0] }, top: { n: 'Top', az: 0, el: 88, d: 14, t: [0, .4, 0] } };
const NOTE = 'The model is to scale: 480 x 44 mm at the front, and a case of 440 mm wide and 150 mm deep. The outline comes from the drawings in the Yamaha manual, the place of the parts and the colors from Yamaha photos. How far small parts stick out is an estimate, and so are the colors of the power lamps, which come from a photo.';
const HEAT = 'Boxes of this model can sit next to each other in a rack. Leave space next to equipment that gets hot.', NOPW = 'The box has no power switch. Unplug the cord to switch it off, so keep the wall outlet easy to reach.';
const same = {
  pwr: X('pwrled', 'lamp', 'POWER lamps', { label: 'POWER', what: 'Lit when the box gets power. There is one on the front and one on the rear.', use: NOPW, p: [4, 5], k: 'on off indicator' }),
  mode: X('mode', 'front', 'Mode switch', { what: 'Only for a future firmware update (new software inside the box). It sits behind the small hole.', warn: 'Do not press it without a reason.', p: 5, k: 'firmware hole' }),
  gnd: X('gscrew', 'power', 'Ground screw', { what: 'Connects the box to earth when the wall outlet has no earth contact.', p: 5, k: 'earth' }),
  ac: s => X('acin', 'power', 'AC IN', { label: 'AC IN', what: 'Power input. Connect the supplied cord to the box first, then to the wall outlet.', spec: s, warn: 'Use only the supplied cord. Another one can cause failure, heat or fire.', use: NOPW, p: [4, 5, 9, 'D1'], k: 'mains supply' }),
  ears: (w, p) => X('ears', 'case', 'Rack brackets', { what: 'Hold the box in a 19-inch rack. It is 1 rack unit high.', use: HEAT, spec: [['Size', '480 x 44 x 150 mm'], ['Weight', w], ['Temperature', '10 to 35 °C']], p, k: 'rack mount ears' }),
};
const CONTENT = {
  title: 'Yamaha DCU5D', maker: 'Yamaha', example: 'cascade, network cable, backup power',
  intro: 'Cabling unit for the Yamaha PM5D mixer and the DSP5D mixing engine. It replaces the thick cascade cables between them by one network cable. Turn it, tap a part, and read what it does.',
  manual: { url: PDF, page: p => /^D/.test(p) ? SHEET + '#page=' + p.slice(1) : PDF + '#page=' + p, label: p => /^D/.test(p) ? 'data sheet, page ' + p.slice(1) : 'page ' + (p > 5 ? p + 15 : p), name: "DCU5D Owner's Manual (PDF)", note: "Page links open the PDF on Yamaha's site." },
  sources: [{ n: 'DSP5D/DCU5D data sheet with photos (PDF)', url: SHEET }],
  dist: 14.5, center: [0, .4, 0], floor: -.02, views: VIEWS,
  start: { n: 'Pick a part', what: 'This box stands next to a PM5D mixer. It sends the cascade signal, which links the mixer to a DSP5D, through one network cable. It has no display and no settings. All connectors are on the back: choose Rear. Drag to turn the model, and tap a part.' },
  groups: [{ id: 'net', n: 'Cascade connectors', zoom: 3 }, { id: 'lamp', n: 'Lamps', zoom: 2.6 }, { id: 'power', n: 'Power', zoom: 3 }, { id: 'front', n: 'Front', zoom: 2.6 }, { id: 'case', n: 'Case', zoom: 5 }],
  controls: [
    X('cas', 'net', 'CASCADE OUT and IN, 68-pin', { label: 'CASCADE', what: 'Connect the box to the PM5D mixer with cascade cables.', use: 'Connect OUT of one device to IN of the other, both ways.', spec: [['Connector', '68-pin half-pitch D-sub, female'], ['Signal', 'RS422']], warn: 'This box is only for the PM5D and the DSP5D. A Yamaha DME64N can only connect through them.', p: [5, 6, 7], k: 'cascade d-sub pm5d' }),
    X('es', 'net', 'CASCADE OUT and IN, network', { label: 'CASCADE', what: 'Connect the box to the DSP5D with a network cable.', use: 'The connection uses EtherSound technology, but only works between this box and the DSP5D. Do not connect other EtherSound devices.', spec: [['Connector', 'RJ-45, fits etherCON'], ['Cable', 'CAT5'], ['Length', 'Up to 120 m according to the data sheet. It depends on the cable'], ['Speed', '100Base-TX']], warn: STP, p: [5, 6, 7, 'D1'], k: 'ethernet rj45 dsp5d' }),
    X('txrx', 'lamp', 'TX and RX lamps', { label: 'TX / RX', what: 'Blink when the network connector sends (TX) or receives (RX) data.', p: 5, k: 'status traffic' }),
    same.pwr, { ...same.ac([['Power', '100 to 240 V, 50/60 Hz'], ['Use', '12 W'], ['Cord', '2.5 m']]), p: [4, 5, 6, 'D2'] },
    X('extdc', 'power', 'EXT DC INPUT', { label: 'EXT DC INPUT', what: 'Input for an external 12 volt supply. It is a backup for the supply inside the box.', spec: DC, p: [5, 7], k: '12v backup power xlr' }),
    same.gnd, { ...same.mode, unsure: 'The drawing in the manual shows this small hole. The photo in the data sheet does not.' }, same.ears('2.3 kg', [4, 6, 7]),
  ],
  tasks: [
    { n: 'Connect a PM5D and a DSP5D over a network cable', say: 'cascade, long distance, extend, verlengen, afstand', steps: ['Connect CASCADE OUT (68-pin) of the PM5D to CASCADE IN (68-pin) of this box.', 'Connect CASCADE OUT (68-pin) of this box to CASCADE IN of the PM5D.', 'Connect the network connector OUT of this box to IN of the DSP5D.'], c: ['cas', 'es'], p: 6 },
    { n: 'Add a second DSP5D', say: 'two engines, extra dsp5d, tweede', steps: ['Connect the first DSP5D to this box as usual.', 'The picture in the manual shows two links between the DSP5D units: a network cable from OUT to IN, and a 68-pin cascade cable from OUT to IN.'], c: ['es'], p: 6 },
    { n: 'Check if the connection works', say: 'link, traffic, no sound, geen geluid, netwerk', steps: ['Look at the TX and RX lamps on the rear.', 'TX blinks when the connector sends data, RX when it receives data.'], c: ['txrx', 'es'], p: 5 },
    { n: 'Add a backup power supply', say: 'redundant, 12 volt, external dc, noodstroom', steps: ['Use a 12 volt supply that gives 1.5 A.', 'Wire it to a 4-pin XLR plug: pin 1 ground, pin 4 +12 V.', 'Connect it to EXT DC INPUT.'], c: ['extdc'], p: [5, 7] },
    { n: 'Switch the box on or off', say: 'power, no switch, aan uit', steps: ['The box has no power switch. Set the volume of all devices to minimum first.', 'Connect the cord to the box, and then to the wall outlet. The POWER lamps light.', 'To switch it off, pull the plug out of the outlet.'], c: ['acin', 'pwrled'], p: [4, 5] },
    { n: 'Place the box in a rack', say: 'rack mount, heat, warmte, inbouwen', steps: ['The box is 1 rack unit high. Several of these boxes can sit next to each other.', 'Leave space next to equipment that gets very hot.', 'Keep the rack below 40 °C inside. The manual advises a fan kit at the top of the rack.'], c: ['ears'], p: 4 },
  ],
  modelNote: NOTE,
};

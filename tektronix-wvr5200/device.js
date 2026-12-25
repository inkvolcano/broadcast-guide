/* Tektronix WVR5200. Texts and tasks: tektronix-shared/dev5200.js. */
Tek5200Guide('wvr', {
  dsp: 11, date: '077-0532-03', z: [7, 7],
  intro: 'Half-rack box, one unit high, that measures SDI video and sound. It has no screen of its own: a monitor on the DVI output shows up to four displays at once.',
  note: 'Page links open the maker’s own manual, in the copy that Markertek keeps online.',
  view: { dist: 17, center: [0, 0, 0], floor: -1.1, views: { main: { n: 'Front, angled', az: 24, el: 24, d: 15, t: [0, 0, 1] }, front: { n: 'Front', az: 0, el: 0, d: 13, t: [0, 0, 3] }, rear: { n: 'Rear', az: 180, el: 0, d: 13, t: [0, 0, -3] }, reara: { n: 'Rear, angled', az: 205, el: 24, d: 15, t: [0, 0, -1] }, top: { n: 'Top', az: 0, el: 88, d: 17 }, side: { n: 'Side', az: -90, el: 4, d: 14 } } },
  modelNote: 'Built from the front drawing on page 12 of the manual, and the photos of the front and the rear and the sizes in the data sheet.',
  unsure: ['The data sheet gives a depth of 14 cm and does not say if the knobs and connectors are part of it. Here the case itself is 14 cm deep.', 'The top and the left side follow a photo taken at an angle, so the exact place of the screws and holes is an estimate. The right side is drawn like the left. The underside is on no picture and is left plain.', 'The rear carries a sticker with the serial number. It is drawn without one.'],
  build: k => WVR5200(k)
});

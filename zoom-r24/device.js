/* Zoom R24. Texts, tasks and menus are in zoom-r8/rdevice.js, which the R8 also uses. PDF page = printed page + 1. */
{
const url = 'https://www.zoom.co.jp/sites/default/files/products/downloads/pdfs/E_R24.pdf', D = RDEV('r24', {});
Guide({
 title: 'Zoom R24', maker: 'Zoom', example: 'too loud, 48 V, drum pattern, two R24s',
 intro: 'A 24-track recorder with eight inputs, built-in stereo microphones, drum pads and a sampler. It records on an SD card and also works as a sound card and controller for a computer.',
 manual: { url, page: n => url + '#page=' + n, label: n => 'p. ' + (n - 1), name: 'R24 Operation Manual (PDF)', note: 'Zoom’s own manual.' },
 sources: [{ n: 'Photos: Zoom’s product page of the R24', url: 'https://zoomcorp.com/en/us/digital-mixer-multi-track-recorders/multi-track-recorders/r24/' }],
 dist: 23, center: [0, 0, 0], floor: -1.01,
 views: { main: { n: 'Angled', az: -22, el: 44, d: 23 }, top: { n: 'Top', az: 0, el: 84, d: 22 }, front: { n: 'Front', az: 0, el: 14, d: 26 }, rear: { n: 'Rear', az: 180, el: 6, d: 27 }, reara: { n: 'Rear, angled', az: 205, el: 32, d: 23 }, right: { n: 'Side with card and USB', az: 90, el: 6, d: 21 }, left: { n: 'Other side', az: -90, el: 6, d: 21 } },
 ...D,
 modelNote: 'Built to the size in the manual, 376 x 237.1 x 52.2 mm. The top, the rear and the right side are measured from Zoom’s photos.',
 unsure: ['The underside with the battery compartment is not pictured, so it is plain here.', 'The left side is not pictured from the side. It is drawn like the right side, without ports.', 'The switches stand on the left and the faders at 0. They do not move.', 'The level meters stay dark, because the copy has no sound.'],
 build: k => ZoomR24(k)
});
}

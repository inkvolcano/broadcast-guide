/* TVLogic LVM-212W. Facts: LVM-174W/212W Operation Manual v1.2. The page links open the page pictures on manualsdir.com. Texts of the rear and the tasks: ../tvlogic-classic/grey-parts.js. */
Guide({
 title: 'TVLogic LVM-212W', maker: 'TVLogic', example: 'waveform, focus assist, tally, color temperature',
 intro: 'A 21.5-inch Full HD monitor from 2012 for control rooms and OB vans; with a kit it fits in a 19-inch rack. It takes 3G-SDI, HDMI, DVI and analog pictures, and has a waveform, zoom, focus assist, markers and tally.',
 manual: { url: TV.manual, name: 'LVM-174W / LVM-212W Operation Manual', date: 'v1.2', page: p => TV.manual + '?page=' + p + '&original=1', label: p => 'page ' + p, note: 'The links open the pages of the maker’s manual on manualsdir.com, a site that keeps manuals. One manual covers both models; this guide only shows the LVM-212W.' },
 sources: [{ n: 'Panorama Audiovisual, 2 May 2012: the LVM-174W and LVM-212W are new', url: 'https://www.panoramaaudiovisual.com/en/2012/05/02/tvlogic-lanza-seis-nuevos-monitores/' }, { n: 'TVLogic monitor brochure 2015, page 21: size drawing with the side, and photos', url: 'https://movie-men.com/wp-content/uploads/2020/09/2015-tv-logic-monitor-brochure.pdf' }, { n: 'NEP rental page', url: 'https://www.nepgroup.com/rental-products/tv-logic-lvm-212w-21-multi-format-lcd-monitor' }],
 dist: 21, center: [0, -.2, 0], floor: -3.9,
 views: { main: { n: 'Screen', az: 20, el: 10, d: 21 }, front: { n: 'Front', az: 0, el: 0, d: 19.5 }, keys: { n: 'Buttons', az: 0, el: 0, d: 10, t: [2.7, -3, 0] }, rear: { n: 'Rear', az: 180, el: 0, d: 19.5 }, conn: { n: 'Connectors', az: 180, el: 0, d: 11.5, t: [-3.6, 0, 0] }, reara: { n: 'Rear, angled', az: 212, el: 22, d: 21 }, side: { n: 'Side', az: 90, el: 0, d: 19 }, top: { n: 'Top', az: 0, el: 82, d: 20 } },
 groups: [{ id: 'front', n: 'Screen and buttons', zoom: 9 }, { id: 'rear', n: 'Rear', zoom: 9 }, { id: 'body', n: 'Case and stand', zoom: 14 }],
 start: { n: 'Pick a part', what: 'Drag to turn the monitor. Tap a part to read what it does. The screen shows the same as the working copy below.' },
 controls: [
  TV_CTRL.screen({ what: 'Shows the picture and the menu. It is not a touch screen: you use the buttons below it.', spec: [['Size', '21.5 inch, 475 x 267 mm'], ['Resolution', '1920 x 1080'], ['Brightness', '365 cd/m²'], ['Contrast', '1000 : 1'], ['Colours', '16.7 million (8 bits)'], ['Viewing angle', '178° in both directions']], p: [44] }),
  ...GREY_FRONT({ a: 9, sp: 9, pw: 10, f: 10, m: 10 }), ...GREY_CTRL(44),
  { id: 'stand', n: 'Stand', label: 'No label', g: 'body', what: 'Loosen the two knobs at the sides to tilt the monitor. A rack kit is sold apart.', spec: [['Size with the stand', '567.2 x 340.8 x 142 mm'], ['Size without it', '520 x 309 x 79 mm'], ['Weight', '7.8 kg']], p: [9, 44, 45], k: 'yoke tilt foot kantelen voet statief rack' },
 ],
 tasks: GREY_TASKS({ ana: ['Press ANALOG or DIGITAL on the front. A list appears.', 'Turn the knob to the input and press it.', 'Press the same button again to close the list.'], anc: ['analog', 'digital'], blue: 'BLUE ONLY', p: { front: [9], inp: [32], ana: [9, 32], menu: [10, 13], pbp: [], lim: [], scan: [10, 34], blue: [10], wf: [36], mk: [10], ct: [], tsl: [12, 20, 21], gpi: [17] } }),
 menus: TV_MENUS('Use the buttons below the screen as you would on the front of the monitor. The lines and their order come from the pictures in the manual, the values from its text.'),
 modelNote: 'Front and rear follow the drawings on pages 9 and 11 of the manual, the side the drawing in the maker’s brochure, and the printing at the rear a photo in that brochure. Size: 520 x 309 x 79 mm, with the stand 567.2 x 340.8 x 142 mm.',
 unsure: [...GREY_UN, 'A photo in the brochure shows one more square socket beside the audio sockets. The manual does not draw or name it, so it is not in the model.'],
 gaps: [...GREY_GAPS],
 build: LVM212,
});

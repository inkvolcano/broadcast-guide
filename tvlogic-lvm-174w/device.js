/* TVLogic LVM-174W. Facts: LVM-174W/212W Operation Manual v1.2. The page links open the page pictures on manualsdir.com. Texts of the rear and the tasks: ../tvlogic-classic/grey-parts.js. */
Guide({
 title: 'TVLogic LVM-174W', maker: 'TVLogic', example: 'waveform, focus assist, tally, color temperature',
 intro: 'A 17-inch monitor from 2012 that is 6 rack units high, for racks, control rooms and OB vans. It takes 3G-SDI, HDMI, DVI and analog pictures, and has a waveform, zoom, focus assist, markers and tally.',
 manual: { url: TV.manual, name: 'LVM-174W / LVM-212W Operation Manual', date: 'v1.2', page: p => TV.manual + '?page=' + p + '&original=1', label: p => 'page ' + p, note: 'The links open the pages of the maker’s manual on manualsdir.com, a site that keeps manuals. One manual covers both models; this guide only shows the LVM-174W.' },
 sources: [{ n: 'Panorama Audiovisual, 2 May 2012: the LVM-174W and LVM-212W are new', url: 'https://www.panoramaaudiovisual.com/en/2012/05/02/tvlogic-lanza-seis-nuevos-monitores/' }, { n: 'TVLogic monitor brochure 2015, page 16: size drawing with the side, and photos', url: 'https://movie-men.com/wp-content/uploads/2020/09/2015-tv-logic-monitor-brochure.pdf' }],
 dist: 20, center: [0, 0, 0], floor: -3.27,
 views: { main: { n: 'Screen', az: 20, el: 10, d: 20 }, front: { n: 'Front', az: 0, el: 0, d: 18.5 }, keys: { n: 'Buttons', az: 0, el: 0, d: 12, t: [4.4, 0, 0] }, rear: { n: 'Rear', az: 180, el: 0, d: 18.5 }, conn: { n: 'Connectors', az: 180, el: 0, d: 12, t: [-3.8, 0, 0] }, reara: { n: 'Rear, angled', az: 212, el: 22, d: 20 }, side: { n: 'Side', az: 90, el: 0, d: 18 }, top: { n: 'Top', az: 0, el: 82, d: 19 } },
 groups: [{ id: 'front', n: 'Screen and buttons', zoom: 9 }, { id: 'rear', n: 'Rear', zoom: 9 }, { id: 'body', n: 'Case', zoom: 14 }],
 start: { n: 'Pick a part', what: 'Drag to turn the monitor. Tap a part to read what it does. The screen shows the same as the working copy below.' },
 controls: [
  TV_CTRL.screen({ what: 'Shows the picture and the menu. It is not a touch screen: you use the buttons at the right of it.', spec: [['Size', '16.84 inch, 372.9 x 209.6 mm'], ['Resolution', '1366 x 768'], ['Brightness', '280 cd/m² (brochure: 350)'], ['Contrast', '900 : 1'], ['Colours', '16.7 million (8 bits)'], ['Viewing angle', '178° in both directions']], p: [43] }),
  ...GREY_FRONT({ a: 7, sp: 8, pw: 7, f: 8, m: 8 }), ...GREY_CTRL(43),
 ],
 tasks: GREY_TASKS({ sdi: ['Press SOURCE on the front. A list appears.', 'Turn the knob to SDI-A or SDI-B and press it.'], src: ['source'], ana: ['Press SOURCE on the front. A list appears.', 'Turn the knob to the input and press it.', 'Press SOURCE again to close the list.'], p: { front: [7], inp: [31], ana: [7, 31], menu: [8, 13], pbp: [], lim: [], scan: [7, 34], blue: [], wf: [36], mk: [8], ct: [], tsl: [12, 20, 21], gpi: [17] } }),
 menus: TV_MENUS('Use the buttons below the screen as you would on the front of the monitor. The lines and their order come from the pictures in the manual, the values from its text.'),
 modelNote: 'Front and rear follow the drawings on pages 7 and 11 of the manual, the side the drawing in the maker’s brochure, and the printing photos in that brochure. Size: 445 x 264 x 86.9 mm, weight 6.4 kg.',
 unsure: [...GREY_UN, 'The manual gives 280 cd/m² as the brightness, the brochure 350.'],
 gaps: [...GREY_GAPS, 'The brochure names Blue Only and H/V Delay, but this model has no buttons for them and the manual does not say how you use them without a contact on REMOTE.'],
 build: LVM174,
});

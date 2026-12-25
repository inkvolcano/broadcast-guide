/* TVLogic LUM-096G. Facts: Operation Manual V1.1; printed page = PDF page. Shared model and tasks: ../tvlogic-f-7hs/ (desk.js); shared parts of the 9 and 10-inch monitors: c9.js. */
Guide({
 title: 'TVLogic LUM-096G', maker: 'TVLogic', example: 'waveform, quad link, 3d lut, tally',
 intro: 'A 10-inch desk-top monitor for 4K/UHD signals: 12G-SDI, four-cable 3G-SDI and HDMI 2.0. It has buttons for the most used functions, a waveform, colour tables (LUTs) and tally.',
 manual: { url: TV.manual, name: 'LUM-096G Operation Manual (PDF)', date: 'V1.1', page: p => TV.manual, label: p => 'page ' + p, note: 'The links open the maker’s own manual, which TVLogic keeps on Google Drive. That page cannot jump to a page number, so look up the page yourself.' },
 sources: [{ n: 'TVLogic download page, with this manual', url: 'https://www.tvlogic.tv/new/download.asp' }, { n: 'Product page of the LVM-096A, which has the same case, for the colours', url: 'https://www.tvlogic.tv/new/M_Spec.asp?sidx=144' }],
 dist: 22, center: [0, -.4, 0], floor: -5.35,
 views: TV_V9(1), groups: TV_GR9,
 start: { n: 'Pick a part', what: 'Drag to turn the monitor. Tap a part to read what it does. The screen shows the same as the working copy below.' },
 controls: [
  TV_CTRL.screen({ what: 'Shows the camera picture and the menu. It is not a touch screen: you use the buttons and the knob below it.', spec: [['Size', '10.1 inch, 16:10'], ['Resolution', '1920 x 1200'], ['Brightness', '1000 cd/m²'], ['Contrast', '1000 : 1'], ['Viewing angle', '170° in both directions'], ['Picture', '216.58 x 135.36 mm']], p: [43] }),
  ...TV_FRONT({ pf: [11, 32], pm: [11, 13, 31] }),
  ...TV_C9({ f: [11], a: [11, 24], t: [26, 30], r: [10, 12], s: [43], c: [5], v: [6, 7], g: [26], u: [40] }, { wide: 1, pw: 'About 30 W, at most 2.4 A', temp: '-20 to 40 °C', st: '295.2 x 194.2 x 90 mm', vs: 'M4, with four supports of 5 x 14 mm', usb: 'For a USB stick with your own 3D LUTs or new software, and for colour calibration.', hs: [['Kind', 'HDMI 2.0'], ['Formats', '480i to 2160p']], sdi: [
   { id: 'sdia', n: 'SDI input A', label: '12G-SDI-A', g: 'rear', what: 'The input for one cable with 4K/UHD, and for all lower formats.', spec: [['Connector', 'BNC'], ['Kinds', '12G, 6G, 3G and HD-SDI']], p: [12, 41, 43], go: 'inp', k: 'bnc camera ingang 4k uhd' },
   { id: 'sdib', n: 'SDI input B', label: '3G-SDI-B', g: 'rear', what: 'A second input, up to 3G. It is also the second cable of a four-cable (quad link) signal.', spec: [['Connector', 'BNC'], ['Kinds', '3G, HD and SD-SDI']], p: [12, 41, 43], go: 'inp', k: 'bnc camera ingang' },
   { id: 'sdic', n: 'SDI socket C', label: 'SDI-C', g: 'rear', what: 'Passes the signal of input A on. For a four-cable 4K/UHD signal it is the third input.', spec: [['Connector', 'BNC'], ['As output', '12G, 6G, 3G and HD-SDI'], ['As input', '3G and HD-SDI']], p: [12, 41, 43], k: 'bnc loop out quad link doorlus' },
   { id: 'sdid', n: 'SDI socket D', label: 'SDI-D', g: 'rear', what: 'Passes the signal of input B on. For a four-cable 4K/UHD signal it is the fourth input.', spec: [['Connector', 'BNC'], ['As output', '3G, HD and SD-SDI'], ['As input', '3G and HD-SDI']], p: [12, 41, 43], k: 'bnc loop out quad link doorlus' }] }),
 ],
 tasks: TV_TASKS({ more: (T, M) => TV_T9(T, M, { quad: [12, 31, 41], cc: [20], arri: [21], umd: [27, 29, 30] }) }),
 menus: TV_MENUS('Use the buttons below the screen as you would on the front of the monitor. The lines, their order and the values come from the pictures in the manual.'),
 modelNote: 'The model follows the drawings on pages 6, 9 and 10 of the manual. TVLogic has no photo of this model, so the colours come from photos of the LVM-096A, which has the same case. Size: 254 x 175 x 60 mm, with the stand 295.2 x 194.2 x 90 mm.',
 unsure: ['The manual does not picture where the menu stands on the screen, nor the colour of the line that you have chosen.', 'The side of the monitor is only drawn at an angle, so the curve of the case and the shape of the stand are close, not exact.', 'The covers and the narrow channel on the rear are drawn but have no name in the manual.', 'The manual says that the buttons have a light, but not in which colour. In the photos of the LVM-096A they are amber.'],
 gaps: ['The manual mentions UP and DOWN buttons in many places. This monitor has the ENTER knob instead.', 'The pictures of the menu show BRIGHTNESS and CONTRAST on +90 and CHROMA on +40. The working copy starts at 0, so that the picture looks normal.', 'The pictures show CAM LUT as if you can always use it, but the text says that it needs STANDARD on USER 1, 2 or 3. The working copy follows the text.', 'BLACK LEVEL and LOCAL DIMMING are in the menu but the manual does not explain them.', 'The names of a few menu lines are misspelled in the manual (LINE WAVEOFORM, RS-422 BAND). The working copy shows them as pictured.'],
 build: k => TV9(k, { ...TV_F10, rear: TV_R4(1) }),
});

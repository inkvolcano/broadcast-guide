/* Boland LVB17 and LVB23. Printed page = PDF page. Launch 2014 (live-production.tv, new LVB and PVB series). */
BolandGuide({
  title: 'Boland LVB17 and LVB23', example: 'marker, zoom, input',
  intro: 'Monitors of 17 and 23 inches with SDI, HDMI, DVI, PC and analog inputs. They show pictures only: the menu has no sound settings.',
  models: [{ id: 'lvb17', n: 'LVB17', over: {} }, { id: 'lvb23', n: 'LVB23', over: {} }],
  manual: { name: 'LVB Series User Manual (PDF)', date: '2014' },
  floor: -4.3, views: { main: { n: 'Front, angled', az: 24, el: 12, d: 21 }, front: { n: 'Front', az: 0, el: 0, d: 19 }, keys: { n: 'Buttons', az: 0, el: 0, d: 8, t: [0, -3, 0] }, rear: { n: 'Rear', az: 180, el: 0, d: 19 }, conn: { n: 'Connections', az: 180, el: 0, d: 13, t: [2.6, 0, 0] }, reara: { n: 'Rear, angled', az: 206, el: 16, d: 21 } },
  drawP: [6, 7], rearP: [6, 7], dims: 21, screen: 'The LCD screen, 17 or 23 inches.', screenP: [6, 7],
  groups: [{ id: 'src', n: 'Input buttons', zoom: 7, ids: ['sdi1', 'sdi2', 'analog', 'standby'] }, { id: 'fun', n: 'Direct and function buttons', zoom: 7, ids: ['marker', 'scan', 'func'] }, { id: 'nav', n: 'Menu buttons', zoom: 7, ids: ['menu', 'up', 'down', 'sel'] }, { id: 'fp', n: 'Other parts on the front', zoom: 9, ids: ['screen', 'ir'] }, { id: 'vid', n: 'Digital and PC video on the rear', zoom: 7, ids: ['sdi1in', 'sdi1out', 'sdi2in', 'sdi2out', 'hdmiin', 'dviin', 'pcrgb'] }, { id: 'ana', n: 'Analog video', zoom: 7, ids: ['cv1in', 'cv1out', 'cv2in', 'cv2out', 'cv3in', 'cv3out'] }, { id: 'ctl', n: 'Control and network', zoom: 7, ids: ['rs422in', 'rs422out', 'eth', 'rs232', 'lanup'] }, { id: 'oth', n: 'Power, stand and other parts', zoom: 9, ids: ['dc', 'psu', 'vents', 'vesa', 'stand'] }],
  modelNote: 'Built from the front, rear and side drawings on pages 6, 7 and 21 of the manual, with the sizes printed there, and the maker’s photo on its cover.',
  unsure: ['The drawings show the PC RGB socket with 9 pins, like the RS-232C socket. The model follows them, although a PC picture normally comes over a socket with 15 pins.', 'Page 8 lists more functions for the FUNCTION button than page 16. This copy follows page 16 and its picture.', 'On page 8 the button SCAN has the description of a blanking delay. This guide follows its name and the menu.', 'The features name GPI contacts, but the drawings and the menu have none.'],
  gaps: ['The buttons UP and DOWN also change the volume of a speaker, says page 8. The drawings show no speaker or sound socket, and the menu has no audio page.']
});

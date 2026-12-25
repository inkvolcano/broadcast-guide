/* What the guides of the rack cards have in common: views, groups, the frame and the size note. */
const KVcarddev = { U: 'https://enstatic.kiloview.com/wp-content/uploads/', FRAME: 'https://enstatic.kiloview.com/wp-content/uploads/2025/11/RU03RU03S-Quick-Start-Guide-En-LG.pdf', BR: 'https://enstatic.kiloview.com/wp-content/uploads/2025/10/RU01-RU03-RU03S_Brochure.pdf', DS: 'https://enstatic.kiloview.com/wp-content/uploads/2025/10/RN-40_Datesheeet_En_LG.pdf',
  T: (n, say, steps, p, o) => ({ n, say, steps, p, ...o }),
  base: { maker: 'Kiloview', dist: 26, center: [0, 0, 0], floor: -1.05,
    views: { main: { n: 'Front', az: 24, el: 32, d: 25 }, front: { n: 'Front panel', az: 0, el: 0, d: 16 }, top: { n: 'Top', az: 0, el: 88, d: 25 }, left: { n: 'Left side', az: -62, el: 30, d: 25 }, back: { n: 'Back edge', az: 205, el: 36, d: 25 } } },
  frames: [{ n: 'Quick start guide of the RU03 and RU03S frames (PDF)', url: 'https://enstatic.kiloview.com/wp-content/uploads/2025/11/RU03RU03S-Quick-Start-Guide-En-LG.pdf' }, { n: 'Brochure of the frames, with a table of all cards (PDF)', url: 'https://enstatic.kiloview.com/wp-content/uploads/2025/10/RU01-RU03-RU03S_Brochure.pdf' }],
  spec: [['Fits in', 'RU01 (4 cards), RU03 (16 cards), RU03S (32 cards)'], ['Power', 'From the frame']],
  size: 'The front was measured in the drawing of the quick start guide, the board in the drawing from above in the RE-3 guide.',
  unsure: ['The underside is not pictured, so it is plain.', 'The heights of the parts on the board were estimated from photos taken at an angle.'],
  frameFix: { ref: { t: 'RU03 and RU03S quick start guide', n: 'page 3', s: 'RU03 guide p. 3', u: 'https://enstatic.kiloview.com/wp-content/uploads/2025/11/RU03RU03S-Quick-Start-Guide-En-LG.pdf#page=4' } } };

/* Lectrosonics CHSIFBR1B. p = page of the manual; PDF page = printed page. */
{
const T = (n, k, steps, o) => ({ n, k, steps, ...o });
Guide({
 title: 'Lectrosonics CHSIFBR1B', maker: 'Lectrosonics', example: 'charge receiver, connect chargers, light off',
 intro: 'A table charger with four bays. Each bay takes an LB-50 battery or a whole IFBR1B receiver with the battery in it. Up to four chargers click together on one power supply.',
 manual: { url: 'https://lectrosonics.com//wp-content/uploads/filr/3958/CHSIFBR1B_manual.pdf', name: 'CHSIFBR1B instruction manual (PDF)', date: '15 November 2023', note: 'Page links open the maker’s own manual.' },
 sources: [{ n: 'Product photo, Lectrosonics', url: 'https://lectrosonics.com/wp-content/uploads/2024/06/CHSIFBR1B.png' }, { n: 'Photo of the IFBR1B with the charger, Lectrosonics', url: 'https://lectrosonics.com/wp-content/uploads/IFBR1B-and-CHARGER-3000x3000-1-scaled.jpg' }],
 dist: 21, center: [0, 1, 0], floor: -.03,
 views: { main: { n: 'Angled', az: 34, el: 38, d: 20 }, top: { n: 'Top', az: 0, el: 89, d: 23 }, bay: { n: 'One bay', az: 14, el: 56, d: 11, t: [0, 1, 3.9] }, power: { n: 'Power side', az: 90, el: 8, d: 18 }, other: { n: 'Connector side', az: -90, el: 8, d: 18 }, front: { n: 'Front', az: 0, el: 14, d: 15 } },
 extras: [{ id: 'batt', n: 'Batteries and receivers', on: true }],
 groups: [{ id: 'top', n: 'Top', zoom: 6 }, { id: 'side', n: 'Sides', zoom: 6 }, { id: 'body', n: 'Case', zoom: 14 }],
 start: { n: 'Pick a part', what: 'Drag to turn the charger. Tap a part to read what it does. The button above fills or empties the bays.' },
 controls: [
  { id: 'bay', n: 'Charging bay', label: 'No label', g: 'top', what: 'One of four. Holds an LB-50 battery on its edge, or an IFBR1B receiver.', use: 'You know that it makes contact when the light goes on.', warn: 'Only for the LB-50 and the IFBR1B. Do not let liquid get into the openings.', p: [1, 3, 5, 6], k: 'slot charge receiver battery' },
  { id: 'batt', n: 'Battery or receiver', label: 'LB-50, IFBR1B', g: 'top', what: 'Put in batteries, receivers or a mix, four in total. The gold contacts of the battery go down, onto the contacts in the bay.', spec: [['Charging time', '3 hours']], warn: 'Do not open, crush, short or heat the battery above 60 °C (140 °F).', x: 'batt', p: [3, 4, 5, 6], k: 'lb-50 ifbr1b lithium accu batterij' },
  { id: 'led', n: 'Charging light', label: 'No label', g: 'top', what: 'One light at each bay.', pos: [['Red', 'Charging'], ['Green', 'Fully charged'], ['Off', 'Nothing in the bay, or a fault: the timer stopped after several hours']], est: 'The colours in the model are an example.', p: [5, 6], k: 'led red green off status fault' },
  { id: 'pwr', n: 'Power light', label: 'PWR', g: 'top', what: 'Blue light for the power of the charger.', p: [5], k: 'power led blue on' },
  { id: 'dc', n: 'Power input', label: '5VDC 9A MAX', g: 'side', what: '6-pin connector for the DCR5/9AU power supply, which you buy separately. One supply feeds up to four chargers.', spec: [['Power', '5 V DC, 9 A at most'], ['Mains', '100 to 240 V AC, 50 to 60 Hz, 2 A at most']], p: [4, 5], k: 'molex power supply dcr5 adapter voeding' },
  { id: 'fuse', n: 'Fuse', label: 'FUSE, 10A', g: 'side', what: 'A 10 A fuse. The text of the manual does not mention it.', p: [5], k: 'zekering dead no power' },
  { id: 'conA', n: 'Connectors on the power side', label: 'DO NOT CONNECT MORE THAN FOUR (4) UNITS TO ONE POWER SUPPLY', g: 'side', what: 'Two blocks that stick out. They go into the openings of the next charger and pass on the power.', warn: 'No more than four chargers on one power supply.', p: [5, 6], k: 'link module couple join' },
  { id: 'conB', n: 'Connectors on the other side', label: 'No label', g: 'side', what: 'Two openings for the blocks of the next charger. Bring the chargers together out of line and slide them until they are level.', use: 'Take the plastic covers off the connectors first.', p: [5, 6], k: 'link module couple join' },
  { id: 'case', n: 'Case', label: 'LECTROSONICS', g: 'body', what: 'Metal case with black corners.', spec: [['Width', '122.3 mm with the connectors'], ['Length', '228.6 mm'], ['Height', '30.4 mm'], ['Weight', '472 g']], warn: 'Do not open it. If it was dropped, got wet, smokes or smells: pull the plug and contact the dealer.', p: [3, 4], k: 'size weight housing safety water' }
 ],
 tasks: [
  T('Charge a receiver or a battery', 'charge ifbr1b lb-50 load', ['Connect the power supply.', 'Look at the gold contacts on the battery and in the bay.', 'Put the battery or the receiver in the bay with the contacts down.', 'The light turns red when the contact is right.'], { c: 'bay', p: [6] }),
  T('See if it is fully charged', 'full ready done green', ['Look at the light at the bay.', 'Red: still charging. Green: full. Charging takes 3 hours.'], { c: 'led', p: [4, 6] }),
  T('Connect several chargers', 'link join modules couple four', ['Take the plastic covers off the connectors.', 'Hold the chargers next to each other, a little out of line, with the connectors facing.', 'Bring them together and slide them until they are level.', 'Connect one power supply. It feeds up to four chargers.'], { c: 'conB', p: [6] }),
  T('Take chargers apart', 'disconnect separate modules', ['Take all batteries and receivers out.', 'Disconnect the power.', 'Slide the chargers in the opposite direction.'], { c: 'conA', p: [6] }),
  T('A light stays off', 'no light fault not charging problem', ['Take the battery or receiver out and put it in again, with the contacts down.', 'Check the PWR light and the power supply.', 'If it stays off, there may be a fault: the charger stops a battery that is not full after several hours.'], { c: 'led', p: [6] }),
  T('Connect the power', 'power supply install', ['Use the DCR5/9AU power supply. It does not come with the charger.', 'Put its 6-pin plug in the connector at the side.'], { c: 'dc', p: [4, 5] })
 ],
 modelNote: 'The sizes come from page 4. The top and both long sides are measured in the photos on page 5. The way batteries and receivers stand follows the maker’s photo. The receivers are the model of the IFBR1B guide.',
 unsure: ['The contacts for a battery at the end of the bay. The photos show three gold pins in the middle only, so the model has just those.', 'The shape of the deep part of the bays, which is black in every photo, and how deep the battery stands.', 'The exact form of the connectors in the openings. The photo is dark there.', 'The height of the raised frames around the bays: about 2.5 mm, from the photo.'],
 gaps: ['The bottom and the short side at the back are not pictured. The model gives the back the same two screws as the front.', 'The plastic covers for the connectors are mentioned but not pictured, so the model leaves them out.', 'The manual describes no menu, so this guide has no practice panel.', 'The safety text on page 2 speaks of an on/off switch, but the photos show none.'],
 build: LectroCHSIF
});
}

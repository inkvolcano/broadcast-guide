/* Lectrosonics CHS12LB50a. p = page of the manual; PDF page = printed page. */
{
const T = (n, k, steps, o) => ({ n, k, steps, ...o });
const LED = [['Red', 'Charging'], ['Green', 'Fully charged'], ['Off', 'No battery, or a fault: the timer stopped after several hours']];
Guide({
 title: 'Lectrosonics CHS12LB50a', maker: 'Lectrosonics', example: 'charge battery, light off, power supply',
 intro: 'A charger for a 19-inch rack that charges up to twelve LB-50 lithium-ion batteries. Each slot has its own charging circuit and light. The LB-50 is the battery of the IFBR1B receiver, among others.',
 manual: { url: 'https://lectrosonics.com//wp-content/uploads/filr/3950/CHS12LB50a_manual.pdf', name: 'CHS12LB50a instruction manual (PDF)', date: '22 September 2023', note: 'Page links open the maker’s own manual.' },
 sources: [{ n: 'Photo of the earlier CHS12LB50, Lectrosonics', url: 'https://lectrosonics.com/wp-content/uploads/2024/06/chs12lb50.jpg' }],
 dist: 28, center: [0, 0, -.5], floor: -.78,
 views: { main: { n: 'Angled', az: -28, el: 20, d: 27 }, front: { n: 'Front', az: 0, el: 0, d: 26 }, left: { n: 'Slots', az: -14, el: 16, d: 13, t: [-5.2, 0, 0] }, right: { n: 'Switch', az: 8, el: 8, d: 11, t: [6, 0, 0] }, rear: { n: 'Rear', az: 180, el: 0, d: 26 }, power: { n: 'Power input', az: 180, el: 8, d: 11, t: [6, 0, -1] } },
 extras: [{ id: 'batt', n: 'Batteries', on: true }],
 groups: [{ id: 'front', n: 'Front', zoom: 6 }, { id: 'rear', n: 'Rear', zoom: 6 }, { id: 'body', n: 'Case', zoom: 14 }],
 start: { n: 'Pick a part', what: 'Drag to turn the charger. Tap a part to read what it does. The Batteries button puts the batteries in or takes them out.' },
 controls: [
  { id: 'slot', n: 'Battery slot', label: 'No label', g: 'front', what: 'Holds one LB-50. There are twelve, in two rows of six. The two tabs at the front edge keep the battery in place.', use: 'To take a battery out, pull up its outer end so that it clears the tabs, then pull it outward.', warn: 'Only for the LB-50. Another battery can leak, overheat or damage the charger.', p: [4, 6, 7], k: 'bay tray tabs charge' },
  { id: 'batt', n: 'LB-50 battery', label: 'LB-50', g: 'front', what: 'Lithium-ion battery. One corner has a notch: that corner goes to the right.', spec: [['Charging time', '3.5 hours']], warn: 'Do not open, crush, short or heat it above 60 °C (140 °F). Keep it away from coins, paper clips and other metal.', x: 'batt', p: [4, 5, 6, 7], k: 'lithium accu batterij lb50' },
  { id: 'mark', n: 'Battery marks', label: '−, + and a step', g: 'front', what: 'Show how the battery goes in: minus and plus, and at the right a step for the notch in the corner.', p: [6, 7], k: 'polarity orientation notch direction' },
  { id: 'led', n: 'Charging light', label: 'No label', g: 'front', what: 'One light left of each slot shows the state of that battery.', pos: LED, est: 'Which lights are red or green in the model is an example, taken from the photo in the manual.', p: [6, 7], k: 'led red green off status fault' },
  { id: 'pwr', n: 'Light next to the switch', label: 'No label', g: 'front', what: 'The manual pictures this light but does not name it. In the maker’s photo of the earlier CHS12LB50 it is lit in blue.', p: [6, 7], k: 'power led blue' },
  { id: 'sw', n: 'Power switch', label: 'I and O', g: 'front', what: 'Switches the charger on (I) and off (O).', use: 'Keep it within reach. It is the switch to use in an emergency.', p: [3, 6, 7], k: 'on off rocker aan uit' },
  { id: 'front', n: 'Front panel', label: 'CHS12LB50A, LB50 Charging Station', g: 'body', what: 'Front for a 19-inch rack, with slots for four rack screws.', spec: [['Size', '19.00 inch wide, 1.70 inch deep, 1.97 inch high, as printed in the manual'], ['Weight', '703 g empty, 975 g with batteries']], p: [6], k: 'rack mount size weight' },
  { id: 'dc', n: 'Power input', label: '5VDC 9A MAX', g: 'rear', what: '6-pin Molex connector for the power supply that comes with the charger.', spec: [['Power', '5 V DC, 9 A at most'], ['Supply', 'DCR15/4AU on page 6'], ['Mains', '100 to 240 V AC']], use: 'Use only the specified power supply.', p: [5, 6], k: 'molex power supply dcr15 adapter voeding' },
  { id: 'fuse', n: 'Fuse', label: 'FUSE 10A', g: 'rear', what: 'A 10 A fuse in a holder on the rear. The text of the manual does not mention it.', p: [6], k: 'zekering dead no power' },
  { id: 'label', n: 'Sticker', label: 'CHS12LB50A', g: 'rear', what: 'White sticker with the model. The small lines cannot be read in the photo, so the model leaves them out.', p: [6], k: 'serial number' },
  { id: 'case', n: 'Case', label: 'No label', g: 'body', what: 'Metal case behind the front panel.', warn: 'Do not open it. If the charger was dropped, got wet, smokes or smells: switch it off, pull the plug and contact the dealer.', p: [4, 5], k: 'housing safety water' }
 ],
 tasks: [
  T('Charge a battery', 'charge lb-50 load insert', ['Connect the power supply and switch the charger on.', 'Hold the battery with the notched corner to the right, as the mark above the slot shows.', 'Push it gently all the way in.', 'Lower the outer edge, so that the tabs hold the battery.', 'The light turns red.'], { c: 'slot', p: [7] }),
  T('See if a battery is full', 'full ready done charged green', ['Look at the light left of the battery.', 'Red: still charging. Green: full. Charging takes 3.5 hours.'], { c: 'led', p: [6, 7] }),
  T('Take a battery out', 'remove release', ['Pull up on the outer end of the battery, so that it clears the tabs.', 'Pull it outward.'], { c: 'batt', p: [7] }),
  T('A light stays off with a battery in it', 'no light fault not charging problem', ['Check that the charger is switched on.', 'Check that the notch is at the right and the battery is all the way in.', 'If it stays off, there may be a fault: the charger stops a battery that is not full after several hours.'], { c: 'led', p: [7] }),
  T('The whole charger is dead', 'no power nothing works', ['Check the switch on the front, the power supply and the mains.', 'Do not open or repair the charger yourself. Contact the dealer or the maker.'], { c: 'sw', p: [4, 10] }),
  T('Connect the power', 'power supply install', ['Use the power supply that comes with the charger.', 'Put its 6-pin plug in the connector on the rear.', 'Connect the mains cable and switch on at the front.'], { c: 'dc', p: [6, 7] })
 ],
 modelNote: 'The front and rear are measured in the photos on page 6, for a panel of 482.6 mm wide. The slots and their tabs follow the photos on page 7. Colours come from the same photos.',
 unsure: ['Height and depth. The manual says 1.70 inch deep and 1.97 inch high, but its own photo shows a front of about 44 mm, one rack unit, which is near 1.70 inch. The two numbers may have changed places. The model follows the photo.', 'The inside of the slots, and the small print on the rear, which is hard to read in the photo.', 'The color of the lights next to the switch: the model shows it unlit, as in the photo.'],
 gaps: ['The sides, top and bottom are not pictured on their own. The model has four screws on top, as far as the photo shows.', 'The manual describes no menu, so this guide has no practice panel.', 'The photo of the power supply on page 6 shows a round plug, but the rear has the 6-pin connector of which the plug is pictured too.'],
 build: LectroCHS12
});
}

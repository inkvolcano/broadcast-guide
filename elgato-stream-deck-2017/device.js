/* The first Elgato Stream Deck. Facts: the maker's quick start guide (web page) and help articles, and reviews, read on 25 December 2026. */
{
const X = SdText('https://www.elgato.com/us/en/explorer/products/stream-deck/elgato-stream-deck-quick-start-guide/', 'Stream Deck Quick Start Guide', { act: 'Setting Up Actions', look: 'Customize Appearance', fold: 'Create Folders', edit: 'Manage Keys', px: '72 x 72 pixels, jpg or png,', still: 1 }), { A } = X, H = (n, id) => ({ t: 'Help article', n, s: 'whole page', u: 'https://help.elgato.com/hc/en-us/articles/' + id });
const DIF = H('What is the difference between Stream Deck and Stream Deck MK.2', '4405167312397'), CMP = H('Device Comparison', '4422903730573'), ND = H('Network Dock, Technical Specifications', '39072725488145'), HID = { t: 'Developer page', n: 'Stream Deck, 15 keys', s: 'Devices Overview', u: 'https://docs.elgato.com/streamdeck/hid/stream-deck-classic' };
const GR = { t: 'Review', n: 'GamesRadar, photos of the front, rear and stand', s: 'photos', u: 'https://gamesradar.com/elgato-stream-deck-review' }, SL = { t: 'Review', n: 'SlashGear, 2017', s: 'whole page', u: 'https://www.slashgear.com/elgato-stream-deck-review-too-useful-just-for-twitch-streamers-15485031/' }, BT = { t: 'Review', n: 'Basic Tutorials, photos of the side and stand', s: 'photos', u: 'https://basic-tutorials.com/elgato-stream-deck-review-the-allrounder-for-streamer' }, LJ = { t: 'Review', n: 'Larry Jordan, photo of the stand', s: 'photos', u: 'https://larryjordan.com/articles/first-look-elgato-stream-deck/' };
Guide({
 title: 'Elgato Stream Deck (2017)', maker: 'Elgato', example: 'stand, folder, brightness',
 intro: 'The first Stream Deck, a control panel with 15 LCD keys. You choose what each key does in the Stream Deck app on your computer. The MK.2 replaced it in 2021.',
 manual: X.manual,
 sources: [{ n: 'Elgato: the difference between Stream Deck and MK.2', url: DIF.u }, { n: 'Elgato: Device Comparison', url: CMP.u }, { n: 'Elgato developer page', url: HID.u }, { n: 'GamesRadar review: photos of the front, rear and stand', url: GR.u }, { n: 'SlashGear review', url: SL.u }, { n: 'Basic Tutorials review: photos of the side and stand', url: BT.u }, { n: 'Larry Jordan: photo of the stand', url: LJ.u }],
 dist: 12, center: [0, 1.7, 0], floor: 0, extras: [{ id: 'stand', n: 'Stand', on: true }],
 views: { main: { n: 'Front', az: -28, el: 28, d: 11 }, straight: { n: 'Straight on', az: 0, el: 46, d: 10 }, side: { n: 'Side', az: 90, el: 6, d: 10 }, rear: { n: 'Rear', az: 152, el: 26, d: 12 }, keys: { n: 'Keys close up', az: -20, el: 50, d: 6 } },
 groups: [{ id: 'front', n: 'Front', zoom: 7 }, { id: 'rear', n: 'Rear and stand', zoom: 9 }],
 start: { n: 'Pick a part', what: 'Drag to turn the device. Tap a part to read what it is. The pictures on the keys are examples from a photo. Yours depend on the app.' },
 controls: [
  { id: 'keys', n: 'LCD keys', label: 'No label', g: 'front', x: 'stand', what: '15 keys, each with its own small color screen. Press one to start its action.', use: 'Choose the actions and the pictures in the Stream Deck app. A key can also open a folder with more keys.', spec: [['Keys', '15, in three rows of five'], ['Best picture size', '72 x 72 pixels']], p: ['Setting Up Actions', 'Customize Appearance', 'Create Folders'], ref: DIF, go: 'main', k: 'buttons screen icon toetsen knoppen macro shortcut' },
  { id: 'face', n: 'Front', label: 'STREAM DECK', g: 'front', x: 'stand', what: 'The front of the device around the keys. You cannot change it. The MK.2 has a faceplate that you can change.', spec: [['Size', '118 x 84 x 21 mm without the stand'], ['Sold from', '23 March 2017']], ref: DIF, k: 'faceplate dimensions size afmetingen' },
  { id: 'cable', n: 'USB cable', label: 'No label', g: 'rear', x: 'stand', what: 'Connects the device to your computer. It is fixed to the device, so you cannot take it out.', use: 'Plug it straight into a USB port. This first model does not work with the Network Dock.', spec: [['Plug', 'USB-A']], ref: [CMP, SL, ND], k: 'connect power computer kabel aansluiten fixed plug network dock' },
  { id: 'body', n: 'Rear of the device', label: 'Model: 20GAA9901', g: 'rear', off: 'stand', what: 'The rear without the stand, with the type label. The number tells which version you have.', spec: [['2017', '20GAA9901'], ['2019', '20GAA9902']], ref: [GR, HID], k: 'type plate serial number version versie typenummer' },
  { id: 'feet', n: 'Rubber feet', label: 'No label', g: 'rear', off: 'stand', what: 'Four small feet. The device can lie on the desk without the stand, but then it is almost flat.', ref: [SL, GR], k: 'pads flat desk voetjes' },
  { id: 'stand', n: 'Stand', label: 'No label', g: 'rear', x: 'stand', what: 'Holds the device at an angle. The device stands loose on the ledge, so you can lift it off.', ref: [BT, LJ], k: 'angle foot desk ledge standaard voet' },
  { id: 'support', n: 'Support of the stand', label: 'No label', g: 'rear', x: 'stand', what: 'Put its end in other notches of the base to change the angle.', ref: [LJ, BT], k: 'tilt angle notch hoek inkeping' }
 ],
 menus: X.menus,
 tasks: [...X.tasks,
  { n: 'Connect the Stream Deck', say: 'set up install plug usb aansluiten', steps: ['Install the Stream Deck app on your computer.', 'Plug the cable straight into a USB port.', 'Open the app.'], ref: CMP, c: ['cable'] },
  { n: 'Change the angle of the stand', say: 'tilt hoek standaard schuiner', steps: ['Lift the device off the stand.', 'Put the end of the support in other notches.', 'Put the device back on the ledge.'], ref: LJ, c: ['support', 'stand'] },
  { n: 'See which version you have', say: 'model number mk.2 2017 2019 versie', steps: ['Lift the device off the stand.', 'Read the model number on the rear.', '20GAA9901 is from 2017, 20GAA9902 from 2019 and 20GBA9901 is an MK.2.'], ref: HID, c: ['body'] },
  { n: 'Turn the device on its side', say: 'rotate portrait orientation draaien', steps: ['Open the preferences in the app and go to Devices.', 'Choose 90°, 180° or 270° at Device Orientation.'], ref: A.orient, c: ['keys'], go: 'prefs' }],
 modelNote: 'Built from the maker’s size and photo, and from photos of the front, side, rear and stand in reviews. The pictures on the keys are examples after a photo in a review. The maker’s emblem on the front and the stand is left out.',
 unsure: ['The shape of the rear and the stand, the number of notches and the angle are measured on photos.'],
 gaps: ['No photo shows how the 2019 version differs on the outside, so the model shows the 2017 version.', 'The cable on the model is short. Elgato no longer publishes its length.', 'Elgato’s quick start guide is the one for the current Stream Deck. Both use the same app.', 'The app copy has the actions that Elgato’s guides picture. The settings of most actions are not pictured, so they are not drawn.'],
 build: k => SdOne(k)
});
}

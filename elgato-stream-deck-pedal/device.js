/* Elgato Stream Deck Pedal. Facts: the maker's quick start guide (web page) and help articles, read on 25 December 2026. */
{
const H = (n, id, s = 'whole page') => ({ t: 'Help article', n, s, u: 'https://help.elgato.com/hc/en-us/articles/' + id }), QS = 'https://www.elgato.com/us/en/explorer/products/stream-deck/elgato-stream-deck-pedal-quick-start-guide/', M = H('Technical Specifications', '4422763341581'), Q = H('Quick Start Guide', '4422759744397'), SP = H('Interchangeable Tension Springs & Footrest', '4422762441869'), SE = H('Adjusting Pedals Sensitivity', '4422763068301'), CMP = H('Device Comparison', '4422903730573');
const PP = { t: 'Product page', n: 'Stream Deck Pedal', s: 'specifications, photos and customer reviews with photos', u: 'https://www.elgato.com/us/en/p/stream-deck-pedal' }, XG = { t: 'Other guide', n: 'Stream Deck + XL Quick Start Guide', s: 'Create Profiles', u: 'https://www.elgato.com/us/en/explorer/products/stream-deck/elgato-stream-deck-plus-xl-quick-start-guide/' };
const ped = (id, n, extra) => ({ id, n, label: 'No label', g: 'top', what: `Press it with your foot to start its action.${extra}`, use: 'Choose the action in the Stream Deck app. One pedal can also start a series of actions.', p: 'Set Up Actions', ref: [M, PP], go: 'main', k: 'foot switch voet pedaal press key actie' });
Guide({
 title: 'Elgato Stream Deck Pedal', maker: 'Elgato', example: 'spring, footrest, light color',
 intro: 'A foot switch with three pedals. You choose what each pedal does in the Stream Deck app on your computer.',
 manual: { url: QS, name: 'Stream Deck Pedal Quick Start Guide (web page)', label: n => n, note: 'Links open the web page. The name of the section stands in the link.', page: () => QS },
 sources: [{ n: 'Elgato: Stream Deck Pedal Technical Specifications', url: M.u }, { n: 'Elgato: Pedal quick start article, with pictures of the app', url: Q.u }, { n: 'Elgato: Tension Springs & Footrest', url: SP.u }, { n: 'Elgato: Pedals Sensitivity', url: SE.u }, { n: 'Elgato: Device Comparison', url: CMP.u }, { n: 'Elgato product page: photos, and buyers’ photos', url: PP.u }],
 dist: 12, center: [0, .7, 0], floor: 0,
 views: { main: { n: 'Front', az: -30, el: 36, d: 12 }, top: { n: 'From above', az: 0, el: 82, d: 11 }, side: { n: 'Side', az: 90, el: 8, d: 11 }, rear: { n: 'Rear', az: 156, el: 24, d: 12 }, under: { n: 'Underside', az: 20, el: -60, d: 12 } },
 groups: [{ id: 'top', n: 'Pedals', zoom: 9 }, { id: 'rear', n: 'Rear and underside', zoom: 9 }],
 start: { n: 'Pick a part', what: 'Drag to turn the device. Tap a part to read what it is.' },
 controls: [
  ped('left', 'Left pedal', ''), ped('mid', 'Middle pedal', ' You can lock it and use it as a footrest.'), ped('right', 'Right pedal', ''),
  { id: 'usb', n: 'USB port', label: 'No label', g: 'rear', what: 'Connects the pedal to your computer.', use: 'Plug the cable straight into a USB port of your PC or Mac. You can use a cable of up to 5 m.', warn: 'Do not use a USB hub or an extension cable. Elgato does not support them.', spec: [['Connector', 'USB-C'], ['Type', 'USB 2.0'], ['Cable in the box', 'USB-C to USB-A']], p: 'Install Stream Deck', ref: [Q, M, PP], k: 'cable connect power computer kabel aansluiten' },
  { id: 'led', n: 'Power light', label: 'No label', g: 'rear', what: 'Shows that the device is on.', use: 'In the app you can turn it off or give it another color.', ref: [Q, PP], go: 'prefs', k: 'led color lamp indicator lampje kleur' },
  { id: 'base', n: 'Bottom plate', label: 'Type label', g: 'rear', what: 'A metal plate that holds the springs of the pedals.', use: 'Take it off to change the springs.', spec: [['Size', '244 x 175 x 49 mm'], ['Weight', '930 g'], ['Computer', 'Windows 10 (64-bit) or macOS 10.15, or newer']], ref: [SP, M], k: 'springs weight size backplate veren gewicht afmetingen' },
  { id: 'feet', n: 'Feet and screws', label: 'No label', g: 'rear', what: 'Six feet that keep the pedal in place. The screws in the four corner feet hold the bottom plate.', use: 'Use a Phillips screwdriver.', p: 'Adjust Pedal Pressure', ref: [SP, PP], k: 'screw rubber grip schroeven voetjes springs' }
 ],
 menus: { title: 'The Stream Deck app', intro: 'You set up the pedals in the free Stream Deck app on your computer. This is a working copy of the screens that Elgato pictures. Tap an action, then tap a pedal, or drag it.', frame: 'menu.html', tabs: [
  { n: 'Pedals and actions', items: [
   { n: 'List of actions', go: 'main', what: 'The list on the right. Put an action on a pedal.', p: 'Set Up Actions' },
   { n: 'Multi Action', go: 'multi', what: 'One press starts a series of actions.', ref: PP },
   { n: 'Menu of the right mouse button', go: 'main', what: 'Right-click a pedal to copy, delete or move its action.', p: 'Set Up Actions' },
   { n: 'Profiles', go: 'profile', what: 'A set of actions for one program or job. It can change when a program comes to the front.', ref: [PP, XG] },
   { n: 'Folders', what: 'A pedal cannot open a folder.', ref: CMP }] },
  { n: 'Preferences', items: [
   { n: 'Device Name', go: 'prefs', what: 'The name of the pedal in the app.', ref: Q },
   { n: 'LED', go: 'prefs', what: 'Turns the power light on or off.', opts: 'Always On, Always Off', ref: Q },
   { n: 'Color...', go: 'prefs', what: 'Opens a window to choose the color of the light.', ref: Q },
   { n: 'Sensitivity', go: 'prefs', what: 'How hard you have to press before a pedal works.', ref: [SE, Q] },
   { n: 'Firmware Version', go: 'prefs', what: 'The version in the device.', ref: Q }] }] },
 tasks: [
  { n: 'Connect the Stream Deck Pedal', say: 'set up install plug usb aansluiten', steps: ['Install the Stream Deck app on your computer.', 'Plug the cable into the pedal and straight into the computer.', 'Open the app and choose Stream Deck Pedal.'], p: 'Install Stream Deck', ref: Q, c: ['usb'] },
  { n: 'Put an action on a pedal', say: 'assign key shortcut macro actie instellen', steps: ['Open the Stream Deck app.', 'Drag an action from the list on the right to a pedal.', 'Change its settings below.'], p: 'Set Up Actions', c: ['left', 'mid', 'right'], go: 'main' },
  { n: 'Make a pedal lighter or heavier to press', say: 'spring tension pressure resistance veer zwaarder lichter', steps: ['Loosen the four screws in the corner feet.', 'Take the bottom plate off.', 'Change the springs. Copper is soft, silver is medium and black is hard.', 'Put the bottom plate back.'], p: 'Adjust Pedal Pressure', ref: SP, c: ['feet', 'base'] },
  { n: 'Make a pedal react sooner', say: 'sensitivity actuation gevoeligheid', steps: ['Click the gear in the app.', 'Choose Stream Deck Pedal.', 'Move the slider Sensitivity.'], ref: SE, go: 'prefs' },
  { n: 'Use the middle pedal as a footrest', say: 'lock stopper rest voetsteun vastzetten', steps: ['Take the bottom plate off.', 'Put the two stoppers from the box in the middle pedal.', 'Put the bottom plate back.', 'The middle pedal does not work now.'], p: 'Use the Middle Pedal as a Footrest', ref: SP, c: ['mid', 'feet'] },
  { n: 'Change the color of the light or turn it off', say: 'led lamp kleur uit', steps: ['Click the gear in the app.', 'Choose Stream Deck Pedal.', 'Choose Always On or Always Off at LED.', 'Click Color... and choose a color.'], ref: Q, c: ['led'], go: 'prefs' },
  { n: 'Change the pedals per program', say: 'smart profile switch app profiel', steps: ['Open the profile menu under the device name.', 'Choose New Profile and set up the pedals.', 'Let it switch by itself when that program is in front.'], ref: [PP, XG], c: ['left', 'mid', 'right'], go: 'profile' }],
 modelNote: 'Built from the maker’s size and photos, and from buyers’ photos of the top and the underside. The maker’s emblem on the middle pedal is left out.',
 unsure: ['The slope of the pedals and the places of the feet are measured on photos.', 'The place of the power light. Elgato’s photo shows a small opening next to the USB port, but no source names it. A review only says that the light is at the rear.'],
 gaps: ['The springs inside are not on the model.', 'The small print on the bottom plate is not on the model.', 'Elgato’s pictures of the app are from version 5.2. Newer versions have the device settings on a tab called Devices, so the copy has them there.', 'The quick start guide has no page numbers. Links open the page, and the name of the section is given.'],
 build: k => SdPedal(k)
});
}

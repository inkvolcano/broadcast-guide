/* Autoscript FC-IP. Facts: the maker's user guide of 2018. p = printed page, PDF page = p + 2. */
Guide({
 title: 'Autoscript FC-IP', maker: 'Autoscript', example: 'scroll faster, change direction, status light, reset',
 intro: 'A foot control for prompters. Press the pedal to scroll the text, and press further to go faster. One network cable carries the data and the power.',
 manual: { url: 'https://autoscript.tv/wp-content/uploads/2022/11/a9009-4985_3_pdf_1.pdf', name: 'FC-IP User Guide (PDF)', date: 'publication A9009-4985/3', offset: 2 },
 sources: [{ n: 'WinPlus-IP Installation and Operation Manual V1.15.1: standard functions, page 268', url: 'https://autoscript.tv/wp-content/uploads/2026/10/WP-IP-Installation-Operation-Manual-V1-15-1-107.pdf' }],
 dist: 20, center: [0, 0, 0], floor: -1.31,
 views: { front: { n: 'Angled', az: -32, el: 32, d: 19 }, top: { n: 'Top', az: 0, el: 88, d: 20 }, pedal: { n: 'Pedal', az: 0, el: 40, d: 14, t: [-1.6, .3, 1] }, conn: { n: 'Connections', az: 180, el: 7, d: 12, t: [-1.2, .1, -4] }, side: { n: 'Side', az: -90, el: 4, d: 18 } },
 groups: [{ id: 'scroll', n: 'Pedal and button', zoom: 9 }, { id: 'light', n: 'Lights', zoom: 6 }, { id: 'conn', n: 'Connector side', zoom: 6 }],
 start: { n: 'Pick a part', what: 'Drag to turn the control. Tap a part to read what it does. In the practice part below you can scroll a text, and the pedal and light of this model follow.' },
 controls: [
  { id: 'pedal', n: 'Pedal', g: 'scroll', what: 'Press it to scroll the prompter text. The further you press, the faster the text goes. One quick push all the way down and back works as a function button. As delivered, that push changes the scroll direction.', use: 'Set the sensitivity and the dead band in Device Configuration in WinPlus-IP.', p: [4, 8], k: 'foot speed faster slower scroll reverse direction toggle sensitivity dead-band voet voetpedaal sneller richting', go: 'pedal', try: [['Press half way', 'press'], ['Let go', 'stop'], ['Quick full push', 'quick']] },
  { id: 'button', n: 'Button', g: 'scroll', what: 'A button next to the pedal. You choose what it does in the WinPlus-IP software.', p: [4, 8, 10], k: 'programmable function assign user knop instelbaar', go: 'button', try: [['Press it', 'button']] },
  { id: 'status', n: 'Status light', g: 'light', what: 'Shows how the control is connected.', pos: [['Flashes once', 'Powered on'], ['Flashing blue', 'Connected to the network but not to the application'], ['Steady blue', 'Connected to the network and the application'], ['Steady red', 'Connected to the network and the application, and in use']], p: [4, 7], k: 'led lamp blinking flashing blue red lampje knippert rood', go: 'light', try: [['Flashing blue', 'light:flash'], ['Steady blue', 'light:blue'], ['Steady red', 'light:red']] },
  { id: 'poe', n: 'Network connector', label: 'PoE PD PORT', g: 'conn', what: 'Connects the control to the network and powers it through the same cable. The control switches on by itself.', spec: [['Connector', 'RJ45'], ['Power', 'IEEE 802.3af PoE, 3 W at most']], use: 'Use a PoE supply or the Autoscript XBox-IP, and a Cat5 or Cat6 cable. Neither is included.', p: [5, 7, 10], k: 'rj45 ethernet lan poe power supply voeding netwerk injector' },
  { id: 'data', n: 'Data light', label: 'ACT', g: 'conn', what: 'The light named Data LED in the guide.', p: 5, k: 'led network activity' },
  { id: 'link', n: 'Link light', label: 'LINK', g: 'conn', what: 'The light named Link LED in the guide.', p: 5, k: 'led network connection' },
  { id: 'reset', n: 'Factory reset', g: 'conn', what: 'Puts the control back to its factory settings.', p: 5, k: 'default restore hole pinhole fabrieksinstellingen' }
 ],
 tasks: [
  { n: 'Switch the control on', say: 'power, turn on, connect, aanzetten, poe', steps: ['Connect a Cat5 or Cat6 cable with PoE to PoE PD PORT.', 'The control starts by itself.', 'The status light flashes once.', 'Wait for the steady blue light.'], c: ['poe', 'status'], go: 'light', p: [7] },
  { n: 'Scroll the text', say: 'scroll speed, faster, slower, scrollen', steps: ['Press the pedal down to start.', 'Press further for more speed.', 'Let the pedal come up for less speed.'], c: ['pedal'], go: 'pedal', p: [8] },
  { n: 'Change the scroll direction', say: 'reverse, backwards, back, toggle direction, richting, terug', steps: ['Push the pedal quickly all the way down once, and let it come back.', 'This works while the pedal still has its standard function, Toggle Direction.'], c: ['pedal'], go: 'quick', p: [8] },
  { n: 'Change how the pedal feels', say: 'sensitivity, dead band, gevoeligheid', steps: ['Open Device Configuration for the control in WinPlus-IP.', 'Set the sensitivity and the dead band.'], c: ['pedal'], p: [8] },
  { n: 'Restart a control that does not respond', say: 'locked, frozen, hangs, reboot, power cycle, vastgelopen', steps: ['Unplug the cable that brings the power.', 'Connect it again.'], c: ['poe'], p: [11] },
  { n: 'Fix a control that does not move the text', say: 'not working, no scroll, does not scroll, werkt niet', steps: ['Check that the connections are right and fixed.', 'Check in the Devices window of WinPlus-IP that the FC-IP is enabled.', 'Check that a good Cat5 or Cat6 cable goes from the control to the PoE injector.'], c: ['poe'], p: [11] },
  { n: 'Fix a control that is not found on the network', say: 'not discovered, ip address, not visible, niet gevonden', steps: ['Check that no IP gateway sits between the control and the software.', 'Check that the control is not already connected to another network.', 'If you added it by hand, check what you entered in the Manually Add Device window.'], c: ['poe'], p: [11] },
  { n: 'Clean the control', say: 'dust, schoonmaken', steps: ['Disconnect the power.', 'Wipe with a dry cloth that leaves no lint.', 'Remove dirt from storage with a vacuum cleaner.', 'Take extra care with the connector.'], p: [9] }
 ],
 menus: { title: 'Practise with the foot control', intro: 'Press the pedal and watch the text. The text and its window are our own. They are not a picture of the WinPlus-IP software.', frame: 'menu.html', tabs: [
  { n: 'Pedal and button', p: 8, items: [
   { n: 'Scroll speed', go: 'pedal', what: 'Press the pedal. Further is faster.', p: 8 }, { n: 'One quick full push', go: 'quick', what: 'Works as a function button. As delivered it is set to Toggle Direction.', p: 8 }, { n: 'Button', go: 'button', what: 'Set in WinPlus-IP.', p: 8 } ] },
  { n: 'Status light', p: 7, items: [
   { n: 'What the light means', go: 'light', what: 'Flashes once: powered on. Flashing blue: network but no application. Steady blue: both. Steady red: in use.', p: 7 } ] },
  { n: 'In WinPlus-IP', p: 8, items: [
   { n: 'Sensitivity', what: 'How strongly the pedal reacts. The guide does not show this window.', p: 8 }, { n: 'Dead band', what: 'You can change its range. The guide does not show this window.', p: 8 } ] } ] },
 modelNote: 'Built from the guide: the top view on page 4, the connector side on page 5, the angled drawing on page 8, the size on page 10 (195 x 232 x 63 mm) and the cover photo.',
 unsure: ['The guide does not show how far back the connector panel sits. The model puts it about 8 mm inside the housing.', 'The guide shows no colour photo of the connector side. The model shows it dark, like the housing.', 'The underside is not pictured. The four feet are placed by eye.', 'The guide does not say how far the pedal moves. The model moves it by a few degrees.'],
 gaps: [
  'The guide names no function for the button. The WinPlus-IP manual, page 268, lists Change direction and Back to top of run order as the standard functions of the FC-IP, without saying which part does which.',
  'The WinPlus-IP manual gives another weight and size: 610 g and 134 x 230 x 50 mm. The numbers here are from the user guide: 950 g and 195 x 232 x 63 mm.',
  'Page 7 says that the light and the function buttons flash at power on. No light in the button is drawn or listed, so the model has none.',
  'The guide does not say how to use the factory reset, or how long to press it.',
  'The guide does not explain what the Data and Link lights show.',
  'The name on the control is set in a plain typeface. The maker’s logo is left out.'
 ],
 build: k => FCIP(k)
});

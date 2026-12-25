/* Autoscript HC-IP. Facts: the maker's user guide of 2018. p = printed page, PDF page = p + 2. */
Guide({
 title: 'Autoscript HC-IP', maker: 'Autoscript', example: 'scroll faster, next story, status light, reset',
 intro: 'A hand control for prompters. The wheel sets the scroll speed and direction, and the buttons jump between stories. One network cable carries the data and the power.',
 manual: { url: 'https://autoscript.tv/wp-content/uploads/2022/11/a9009-4981_3_pdf_1.pdf', name: 'HC-IP User Guide (PDF)', date: 'publication A9009-4981/3', offset: 2 },
 sources: [{ n: 'WinPlus-IP Installation and Operation Manual V1.15.1: colours of the function buttons, page 267', url: 'https://autoscript.tv/wp-content/uploads/2026/10/WP-IP-Installation-Operation-Manual-V1-15-1-107.pdf' }],
 dist: 18, center: [0, 0, 0], floor: -.76,
 views: { front: { n: 'Operator side', az: -30, el: 34, d: 17 }, top: { n: 'Top', az: 0, el: 88, d: 18 }, buttons: { n: 'Buttons', az: 0, el: 55, d: 9.5, t: [0, .4, -2.8] }, rear: { n: 'Connections', az: 180, el: 9, d: 10, t: [0, .1, -4] }, side: { n: 'Side', az: 90, el: 4, d: 17 } },
 groups: [{ id: 'scroll', n: 'Scroll', zoom: 8 }, { id: 'jump', n: 'Buttons', zoom: 6 }, { id: 'light', n: 'Lights', zoom: 6 }, { id: 'conn', n: 'Connector side', zoom: 6 }],
 start: { n: 'Pick a part', what: 'Drag to turn the control. Tap a part to read what it does. In the practice part below you can scroll a text, and the wheel, buttons and light of this model follow.' },
 controls: [
  { id: 'wheel', n: 'Scroll wheel', g: 'scroll', what: 'Scrolls the prompter text forward or backward. The further you turn, the faster it goes.', pos: [['Mark at the top', 'Stop'], ['Turned to the right', 'Forward, from slow to fast'], ['Turned to the left', 'Backward, from slow to fast']], p: [4, 8], k: 'knob dial speed faster slower scroll reverse forward backward stop snelheid sneller terug vooruit draaiknop', go: 'wheel', try: [['Forward', 'fwd'], ['Backward', 'back'], ['Stop', 'stop']] },
  { id: 'prev', n: 'Previous button', label: 'PREV', g: 'jump', what: 'The first press goes back to the top of the current story. More presses go to the top of the story before it.', p: [4, 9], k: 'back previous story vorige item', go: 'prev', try: [['Press PREV', 'prev']] },
  { id: 'top', n: 'Top of script button', label: 'TOP', g: 'jump', what: 'Takes the text back to the top of the run order.', p: [4, 9], k: 'begin start beginning run order first story', go: 'top', try: [['Press TOP', 'top']] },
  { id: 'next', n: 'Next button', label: 'NEXT', g: 'jump', what: 'Goes to the top of the next story.', p: [4, 9], k: 'skip forward story volgende', go: 'next', try: [['Press NEXT', 'next']] },
  { id: 'f1', n: 'Left function button', g: 'jump', what: 'A button with a light. You choose what it does in the WinPlus-IP software.', spec: [['Light', 'RGB, white as standard (WinPlus-IP manual, page 267)']], p: [4, 9, 11], k: 'programmable assign user button f1 instelbaar', go: 'f1', try: [['Press it', 'f1']] },
  { id: 'f2', n: 'Right function button', g: 'jump', what: 'A second button with a light. You choose what it does in the WinPlus-IP software.', spec: [['Light', 'RGB, white as standard (WinPlus-IP manual, page 267)']], p: [4, 9, 11], k: 'programmable assign user button f2 instelbaar', go: 'f2', try: [['Press it', 'f2']] },
  { id: 'status', n: 'Status light', g: 'light', what: 'Shows how the control is connected.', pos: [['Flashes once, with the function buttons', 'Powered on'], ['Flashing blue', 'Connected to the application but not to the network'], ['Steady blue', 'Connected to the network']], p: [4, 7], k: 'led lamp blinking flashing blue lampje knippert', go: 'light', try: [['Flashing', 'light:flash'], ['Steady', 'light:blue']] },
  { id: 'poe', n: 'Network connector', g: 'conn', what: 'Connects the control to the network and powers it through the same cable. The control switches on by itself.', spec: [['Connector', 'RJ45'], ['Power', 'IEEE 802.3af PoE, 3 W at most']], use: 'Use a PoE injector or the Autoscript XBox-IP, and a Cat5 or Cat6 cable. Neither is included.', p: [5, 7, 11], k: 'rj45 ethernet lan poe power supply voeding netwerk injector' },
  { id: 'data', n: 'Data light', g: 'conn', what: 'The light named Data LED in the guide. It is drawn in amber.', p: 5, k: 'led network activity act yellow' },
  { id: 'link', n: 'Link light', g: 'conn', what: 'The light named Link LED in the guide. It is drawn in green.', p: 5, k: 'led network connection green' },
  { id: 'reset', n: 'Factory reset', g: 'conn', what: 'Puts the control back to its factory settings.', p: 5, k: 'default restore hole pinhole fabrieksinstellingen' }
 ],
 tasks: [
  { n: 'Switch the control on', say: 'power, turn on, connect, aanzetten, poe', steps: ['Connect a Cat5 or Cat6 cable with PoE to the network connector.', 'The control starts by itself.', 'The status light and the function buttons flash once.', 'Wait for the steady blue light.'], c: ['poe', 'status'], go: 'light', p: [7] },
  { n: 'Scroll the text', say: 'scroll speed, faster, slower, forward, scrollen', steps: ['Turn the wheel to the right to scroll forward.', 'Turn it further for more speed.', 'Turn it back until the mark is at the top to stop.'], c: ['wheel'], go: 'wheel', p: [8] },
  { n: 'Scroll back', say: 'reverse, backwards, terug', steps: ['Turn the wheel to the left, past the stop position.', 'Turn it back until the mark is at the top to stop.'], c: ['wheel'], go: 'wheel', p: [8] },
  { n: 'Go to another story', say: 'next story, previous story, skip, item', steps: ['Press NEXT for the top of the next story.', 'Press PREV once for the top of the current story, and again for the story before it.', 'Press TOP for the start of the run order.'], c: ['next', 'prev', 'top'], go: 'next', p: [9] },
  { n: 'Restart a control that does not respond', say: 'locked, frozen, hangs, reboot, power cycle, vastgelopen', steps: ['Unplug the cable that brings the power.', 'Connect it again.'], c: ['poe'], p: [12] },
  { n: 'Fix a control that does not move the text', say: 'not working, no scroll, does not scroll, werkt niet', steps: ['Check that the connections are right and fixed.', 'Check in the Devices window of WinPlus-IP that the HC-IP is enabled.', 'Check that a good Cat5 or Cat6 cable goes from the control to the PoE injector.'], c: ['poe'], p: [12] },
  { n: 'Fix a control that is not found on the network', say: 'not discovered, ip address, not visible, niet gevonden', steps: ['Check that no IP gateway sits between the control and the software.', 'Check that the control is not already connected to another network.', 'If you added it by hand, check what you entered in the Manually Add Device window.'], c: ['poe'], p: [12] },
  { n: 'Clean the control', say: 'dust, schoonmaken', steps: ['Disconnect the power.', 'Wipe with a dry cloth that leaves no lint.', 'Take extra care with the connector.'], p: [10] }
 ],
 menus: { title: 'Practise with the hand control', intro: 'Turn the wheel, press the buttons and watch the text. The text and its window are our own. They are not a picture of the WinPlus-IP software.', frame: 'menu.html', tabs: [
  { n: 'Scroll wheel', p: 8, items: [
   { n: 'Forward', go: 'wheel', what: 'Turn right from the stop position. Further is faster.', p: 8 }, { n: 'Backward', go: 'wheel', what: 'Turn left from the stop position. Further is faster.', p: 8 }, { n: 'Stop', go: 'wheel', what: 'The mark on the wheel points to the top.', p: 8 } ] },
  { n: 'Buttons', p: 9, items: [
   { n: 'PREV', go: 'prev', what: 'First press: top of the current story. More presses: top of the story before it.', p: 9 }, { n: 'TOP', go: 'top', what: 'Top of the run order.', p: 9 }, { n: 'NEXT', go: 'next', what: 'Top of the next story.', p: 9 }, { n: 'Function buttons', go: 'f1', what: 'Two buttons that you set in WinPlus-IP.', p: 9 } ] },
  { n: 'Status light', p: 7, items: [
   { n: 'What the light means', go: 'light', what: 'Flashes once: powered on. Flashing blue: application but no network. Steady blue: network.', p: 7 } ] } ] },
 modelNote: 'Built from the guide: the top view on page 4, the connector side on page 5, the angled drawing on page 6, the size on page 11 (134 x 230 x 42 mm) and the cover photo.',
 unsure: ['The guide does not show how far back the connector panel sits. The model puts it about 8 mm inside the housing.', 'The guide shows no colour photo of the connector side. The model shows it dark, like the housing.', 'The underside is not pictured, so it is plain.', 'The guide does not give the end positions of the wheel. The model turns it up to about 130 degrees each way.'],
 gaps: [
  'Page 7 says that flashing blue means connected to the application but not the network. The guide of the FC-IP foot control says the opposite: network, but not the application.',
  'The guide does not list the functions for the two function buttons. They are set in WinPlus-IP.',
  'The guide does not say how to use the factory reset, or how long to press it.',
  'The guide does not explain what the Data and Link lights show.',
  'The name on the control is set in a plain typeface. The maker’s logo is left out.'
 ],
 build: k => HCIP(k)
});

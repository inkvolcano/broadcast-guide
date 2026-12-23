/* Riedel RSP-1232HL. Texts: ../riedel-shared/text.js. Model: model.js. Displays: ../riedel-shared/lcd.js and sim.js. */
RiedelGuide('1232',()=>({
 title:'Riedel RSP-1232HL SmartPanel',intro:'Intercom panel, 2 rack units high, with 32 lever keys and three touch displays. It connects to a Riedel Artist matrix.',example:'sidetone',
 sources:[{n:"Riedel's product page: photo used for color, speaker holes and microphone shape only",url:'https://www.riedel.net/produkt/intercom/smartpanels/1200-series/rsp-1232hl/'}],
 dist:23,floor:-1.15,center:[0,0,0],
 views:{front:{n:'Front',az:-16,el:12,d:17},keys:{n:'Keys',az:-10,el:20,d:10,t:[-2.6,0,0]},right:{n:'Info display',az:14,el:10,d:9,t:[4.8,0,0]},side:{n:'Side',az:58,el:14,d:15,t:[1.6,0,0]},rear:{n:'Rear',az:166,el:12,d:17},conn:{n:'Connections',az:180,el:4,d:11,t:[-3.2,0,-2.4]}},
 extras:[{id:'goose',n:'Gooseneck microphone'}],
 groups:[{id:'keys',n:'Lever keys and displays',zoom:5},{id:'right',n:'Volume and menu',zoom:4},{id:'audio',n:'Microphone, headset and speakers',zoom:4},{id:'data',n:'Network and matrix connections',zoom:4},{id:'io',n:'Other rear connections',zoom:4},{id:'body',n:'Housing and maintenance',zoom:6}],
 gaps:['The working copy draws only screens that the manual shows: the main view, volume and sidetone, the PIN screen, and the settings screens Settings, Network, MGNT and Applications. The addresses in them are the ones in the pictures of the manual. The other settings screens have no picture, so they are described and not drawn.',
  'The manual gives no scale or step size for the volume bars. The working copy shows the dB value from the manual until you turn the encoder, and after that only the bar.',
  'The manual contradicts itself on GPI-IN and GPI-OUT: the text says female for in and male for out, but the drawing of the rear shows it the other way around. The model follows the text. Check your own panel before you order plugs.',
  'Manual and model differ for the speaker holes: the drawing in the manual shows a wide grille, the product photo shows a smaller field of holes. The model follows the photo.',
  'Riedel gives no measurements for the levers, encoders, air filter grilles, screws and the gooseneck microphone. Their size and place are read from drawings and a photo taken at an angle, so they are approximate.',
  'The Riedel logo and the approval labels are left out.'],
 modelNote:'The model is built to the official size, 483 x 88 x 138 mm. Positions on the front and rear are measured from the figures in the manual.',
 build:RSP_BUILD}));

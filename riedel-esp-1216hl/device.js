/* Riedel ESP-1216HL. Texts: ../riedel-shared/text.js. Model: ../riedel-shared/rack-1u.js. Displays: ../riedel-shared/lcd.js and sim.js. */
RiedelGuide('esp',({OE,TS,PP,NS,OP,SG,link,net100,menus})=>({
 title:'Riedel ESP-1216HL expansion SmartPanel',intro:'Adds 16 lever keys and two touch displays to an RSP-1232HL or RSP-1216HL. It works only with an Artist-1024 matrix.',example:'address',
 dist:22,floor:-.6,center:[0,0,0],
 views:{front:{n:'Front',az:-16,el:14,d:17.5},keys:{n:'Keys',az:-10,el:20,d:9,t:[-2.6,0,0]},side:{n:'Side',az:58,el:14,d:14,t:[1.6,0,0]},rear:{n:'Rear',az:166,el:14,d:17.5},conn:{n:'Connections',az:180,el:5,d:8,t:[1,0,-2.6]}},
 groups:[{id:'keys',n:'Lever keys and displays',zoom:4.5},{id:'data',n:'Connections',zoom:4},{id:'body',n:'Housing',zoom:6}],
 ids:['lever','enc','ring','keydisp','expio','power','sd','s1s2','fan','handles'],
 add:[{id:'expio',n:'EXP I/O (2)',label:'EXP I/O',g:'data',what:'Connects this panel to the EXP port of the main panel, and to the next expansion panel in the chain.',use:'Run a cable from EXP on the main panel to this panel, and from there on to the next one. You can chain as many as 6 expansion panels.',spec:[['Connector','RJ45'],['Cable','Shielded CAT5 patch cable'],...link,...net100],p:['Daisy Chaining',PP,'Status LEDs'],k:'expansion cascade chain link'}],
 over:{
  lever:{n:'Hybrid lever key (16)',spec:[['Numbering','1 to 16 from left to right, across both displays']],use:'Automatic means that a short press stays on and a long press works only while you hold it. Lever up always stays on until you push it again. Only the Intercom app works on this panel, also while the main panel shows another app.',p:[OP,'Operation Mode','Lever Key Numbering','Overview']},
  enc:{n:'Encoder in the lever key (16)'},ring:{n:'LED ring (16)'},
  keydisp:{what:'Color touchscreen with a field for each of its 8 keys: the name, a subtitle and symbols for what is happening.',use:'Names, subtitles and icons are set in Director. Without a connection to the main panel, a display shows the state of the link, the firmware version and the expansion address. The right display is where you set that address.',p:[OP,SG,'Power-Up','Expansion Address']},
  power:{g:'data',spec:[['Voltage','100 to 240 V AC, 50 to 60 Hz'],['Power use','15 W maximum']]},sd:{g:'data'},s1s2:{g:'data'},
  fan:{spec:[['Noise at 0.7 m','Under 23 dB(A) idle, 26 dB(A) at full speed']]},
  handles:{what:'The panel fits a 19 inch rack and takes up 1 rack unit.',spec:[['Width','483 mm, 445 mm in the rack'],['Height','44 mm'],['Depth','131 mm, 102 mm in the rack'],['Weight','2.1 kg'],['Room temperature','0 to 45 °C']]}},
 menus:{title:'Working displays',frame:'menu.html',intro:'Try it: tap a key in a display, move its lever or turn its encoder. This panel has no info display, so there is no settings menu here. Key names are the examples from the manual.',tabs:[
  {n:'Start and address',p:['Power-Up','Expansion Address'],what:'What the displays show while the panel is not connected to a main panel.',items:[
   {n:'Expansion Panel Address',what:'Each expansion panel in the chain needs an address. Set it on the right display with the up and down arrows, or with the rightmost lever key. The screen appears the first time the panel gets power, or when there is no connection to the main panel.',warn:'After 10 seconds without a touch the screen closes and the panel goes on starting up. To change the address later, disconnect the main panel first.',p:['Expansion Address'],go:'adr:1'},
   {n:'Intercom',what:'State of the connection to the main panel.',p:['Power-Up']},
   {n:'Expansion Link',what:'State of the expansion connection.',p:['Power-Up']},
   {n:'Firmware',what:'Firmware version of this panel.',p:['Power-Up']},
   {n:'Address',what:'The expansion address of this panel.',p:['Power-Up']}]},
  ...menus.tabs.filter(t=>['Extra key functions','Signals'].includes(t.n))]},
 gaps:['The manual gives no scale or step size for the volume bar in the key display, so the working copy shows only the bar.',
  'The manual does not say on which of the two displays the status screen appears, so it is shown apart from the panel.',
  'The official depth differs from the RSP-1216HL (131 mm in total, 102 mm behind the ears), but the manual draws the same housing and handles for both. The model follows the official sizes.',
  'Riedel gives no measurements for the levers, screws and the opening in the handles. Their size and place are read from drawings made at an angle, so they are approximate.',
  'The manual has no picture of the underside and the sides. They are left plain.',
  'The Riedel logo and the approval labels are left out.'],
 modelNote:'The model is built to the official size, 483 x 44 x 131 mm. Positions on the front and rear are measured from the figures in the manual.',
 build:RIEDEL_1U(true)}));

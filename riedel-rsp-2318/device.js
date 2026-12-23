/* Riedel RSP-2318. Texts: ../riedel-shared/text23.js. Model: ../riedel-shared/rack23.js. Displays: ../riedel-shared/lcd23.js and sim23.js. */
Guide23(2318,()=>({
 title:'Riedel RSP-2318 SmartPanel',intro:'Intercom panel, 1 rack unit high, with 18 keys and three touch displays. It connects to a Riedel Artist matrix.',example:'sidetone',
 dist:22,floor:-.6,center:[0,0,0],
 views:{front:{n:'Front',az:-16,el:14,d:17.5},keys:{n:'Keys',az:-8,el:16,d:8,t:[-2.6,0,0]},right:{n:'Volume and menu',az:12,el:10,d:6.5,t:[4.4,0,0]},side:{n:'Side',az:58,el:14,d:14,t:[1.6,0,0]},rear:{n:'Rear',az:166,el:14,d:17.5},conn:{n:'Connections',az:180,el:5,d:9.5,t:[-1.4,0,-2]}},
 extras:[{id:'goose',n:'Gooseneck microphone'}],
 groups:[{id:'keys',n:'Keys and displays',zoom:4.5},{id:'right',n:'Volume and menu',zoom:3.6},{id:'audio',n:'Microphone, headset and audio',zoom:4},{id:'data',n:'Network, matrix and data',zoom:4},{id:'io',n:'Power and GPI',zoom:4},{id:'body',n:'Housing',zoom:6}],
 ids:['key','disp','enc','ring','fbank','fmenu','fhs','usb','micjack','goose','leds','xlr','speaker','hsa','hsb','audioa','audiob','eth1','eth2','slot','exp','usb2','hdmi','sd','acin','acout','gpiin','gpiout','vent','body'],
 over:{vent:{n:'Air opening',g:'body',what:'Opening with a honeycomb grille. The manual shows it and does not describe it.',p:[15],k:'fan cooling'}},
 unsure:['Shape of the gooseneck microphone. The manual shows its connector, not the microphone.','How far the keys, the encoder and the connectors stick out.','Screws on the top and sides, and the shape of the underside.'],
 gaps:['The manual does not say which lights around the encoder show which level. The model lights them in proportion.','Two holes on the rear, S 1 and S 2, are on the model but not described in the manual.','The manual does not say what the arrow in the key bank view does.','For the scroll list the text speaks of a 3-digit number, but the pictures show four digits.','Page 38 says that the IP address is under Service. The settings list and page 95 show it under Network.','The Riedel logo and approval labels are left out.'],
 modelNote:'The model has the official size, 483 x 44 x 79 mm. Positions are measured from the figures on pages 15 and 16 of the manual.',
 tasks:[{n:'Clean the air filter',say:'dust, fan, stof, maintenance, replace filter',steps:['Push a thin rod, such as a straightened paper clip, into the hole at the top of the speaker grille. Not too deep.','Pull the grille out a little. Do the same at the bottom and take it off.','Take the filter out of the grille. Put in a clean or new one.','Slide the grille back and press it flat. Check the filter every month, replace it every 3 years.'],c:['speaker'],p:[19,20,104]}],
 build:RIEDEL_RACK23(false)}));

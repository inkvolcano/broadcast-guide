const MAN='https://products.rtsintercoms.com/binary/F01U388223.PDF';
const NB='The manual does not describe the connectors on this plate. The label and place come from the maker\'s photo.';
const O=['open'];
const CONTROLS=[
 /* power supplies */
 {id:'sled',n:'Power supply sleds',g:'power',what:'Two power supplies, each on its own sled. When one stops, the other keeps the frame running.',use:'Switch the sled off, loosen its two thumb screws, take the handle and pull the sled out.',warn:'You can take a sled out while the frame is on, but the manual recommends switching that sled off first.',spec:[['Mains','100 to 240 V AC, 50/60 Hz, 700 VA']],p:[7,10,15,48],k:'psu redundant replace hot swap'},
 {id:'rails',n:'Power lights of a sled',label:'+2.1V, +5V, +15V, -15V',g:'power',what:'One light for each voltage that the sled makes.',pos:[['All four on','The sled works'],['One or more off','That sled has a fault. The alarm sounds too']],p:[10,17,19],k:'led lamp voltage rail status fault'},
 {id:'sledsw',n:'Power switch of a sled',g:'power',what:'Switches one power supply sled on or off. Its light goes on when the mains switch on the back is on.',warn:'When a sled is off and the alarm override switch is on, the alarm sounds.',p:[10,15,17,19],k:'on off psu'},
 {id:'sledhandle',n:'Handle of a sled',g:'power',what:'For pulling the power supply sled out of the frame.',p:[15],k:'grip pull'},
 {id:'sledscrew',n:'Thumb screws of a sled',g:'power',what:'Two screws hold each sled. They stay in the sled when they are loose.',p:[15],k:'release loosen'},
 /* door */
 {id:'door',n:'Front door',g:'front',what:'Covers the cards. It is hinged at the bottom.',use:'Loosen the thumb screws at the top and swing the door down.',p:[11],k:'cover open cards access glass'},
 {id:'doorscrew',n:'Thumb screws of the door',g:'front',what:'Three screws that keep the door closed.',p:[10,11],k:'open door release'},
 {id:'glass',n:'Glass of the door',g:'front',what:'The dark window in the front door. The manual calls the door the front glass door.',p:[11],k:'window'},
 {id:'alarm',n:'Alarm override switch',label:'ALARM OVERRIDE',g:'front',what:'Turns the alarm sound on or off.',pos:[['On','The alarm sounds when a power supply sled has a fault or is off'],['Off','The alarm is silent']],use:'When the frame starts, set this switch to on. The alarm stops when the power supplies run.',p:[10,17,19],k:'mute beep buzzer silence noise siren'},
 {id:'frontvent',n:'Air openings at the front',g:'front',what:'Let cooling air through.',warn:'Keep the air openings at the front and back free.',p:[8],k:'ventilation cooling'},
 /* cards */
 {id:'card',m:O,n:'Front card',g:'cards',what:'The cards decide what you can connect: analog, OMNEO, Dante, MADI, voice over IP and more. The model shows one card, as in the drawing in the manual.',use:'The frame can stay on. Push the card straight in until you feel resistance, then press a little harder until it is flush with the frame. To take it out, press the lower lever down and the upper lever up together.',warn:'Never take the cards out of slot 8 and slot 9 at the same time. The intercom stops working.',p:[7,11,13,14],k:'insert remove replace hot swap aio madi omi rvon'},
 {id:'reset',m:O,n:'Reset button of a card',g:'cards',what:'Restarts one card. It sits near the top of every front card.',use:'Press it briefly when the fail light is on and wait 15 to 30 seconds. If the light stays on, replace the card.',p:[8,18],k:'restart reboot'},
 {id:'fail',m:O,n:'Fail light of a card',g:'cards',what:'A red light directly under the reset button.',pos:[['Off','Normal'],['On while the system starts','Normal for 15 to 30 seconds'],['Stays on after the start','Set up the card slot in AZedit'],['Goes on during use','Press the reset button']],warn:'You only see the light when the middle of the frame is at eye level or higher.',p:[8,17,18],k:'led red fault error lamp'},
 {id:'slots',m:O,n:'Card slots',g:'cards',what:'The connectors inside the frame that the cards plug into. Slot 9 sets the clock of the whole system. Slot 8 is the backup.',use:'Install at least two front cards before you switch the frame on.',warn:'Push cards in with care. The pins inside the frame can bend or break.',spec:[['Slots','17 for port cards, 2 for master controllers, 1 blank']],p:[10,11,17,48],k:'backplane slot clock'},
 /* back: power */
 {id:'acsw',n:'Mains switches',g:'mains',what:'Switch the mains power on and off, one for each power input.',use:'Set these on first. The switches on the front of the sleds then light up.',p:[10,16,17],k:'power on off ac main'},
 {id:'acin',n:'Mains inlets',g:'mains',what:'Two inlets for power cables.',use:'Connect both, if possible to two separate mains phases. The frame then keeps running when one supply or one phase fails.',warn:'Use a socket outlet with a protective earth.',spec:[['Mains','100 to 240 V AC, 50/60 Hz, 700 VA']],p:[10,16,48],k:'power cord iec supply'},
 {id:'fuse',n:'Mains fuses',g:'mains',what:'One fuse for each mains input, behind a round cap.',use:'Set all power switches off and take both power cables out. Turn the cap with a flat screwdriver and it pops out. To close it, push and turn.',spec:[['Fuse','10 A, 250 V AC, fast blow, 5 x 20 mm'],['Type','Eaton Bussmann S500-10-R']],p:[10,16],k:'blown replace dead no power'},
 /* back: connectors */
 {id:'mceth',n:'Network connectors of the master controllers',label:'ETHERNET, J1',g:'conn',what:'Connect the master controller to the network, for the setup program AZedit.',spec:[['AZedit sessions at once','32']],p:[7],k:'ethernet azedit computer laptop ip'},
 {id:'mcj2',n:'Breakout connectors of the master controllers',label:'J2',g:'conn',what:'A 68-pin connector on each master controller. The manual lists a 68-pin cable for it and a breakout panel, XCP-ADAM-MC, with the serial connectors.',p:[28,29,32],k:'xcp-adam-mc breakout serial gpio rs-232 68-pin'},
 {id:'mcled',n:'Network lights of the master controllers',label:'ACT and LINK',g:'conn',what:'Two lights under each network connector. '+NB,p:[9],k:'led lamp ethernet'},
 {id:'aio',n:'Connectors for the analog ports',label:'J1 and J2',g:'conn',what:'The two wide connectors behind an analog card. A 50-pin cable goes from here to a breakout panel, where the keypanels connect.',spec:[['Each port','Two pins for sound in, two for sound out, two for data'],['Level','Unity gain by default']],use:'You can change the level of a port in AZedit or on the connected device.',p:[21,27],k:'aio-16a keypanel analog breakout scsi gain level'},
 {id:'rveth',n:'Network connectors of the RVON+ card',label:'ETHERNET, J1 and J2',g:'conn',what:'Two network connectors for voice over IP. '+NB,p:[7,21],k:'voip rvon ethernet'},
 {id:'rvsfp',n:'Module slots of the RVON+ card',label:'J3 and J4',g:'conn',what:'Two slots for plug-in modules. '+NB,p:[7,21],k:'sfp fiber optical'},
 {id:'rvser',n:'Serial connector of the RVON+ card',label:'SERIAL, J5',g:'conn',what:'A 9-pin connector. '+NB,p:[7,21],k:'rs-232 rs-485 db9'},
 {id:'omieth',n:'Network connectors of the OMI card',label:'ETHERNET, J1 and J2',g:'conn',what:'Two network connectors on the OMI plate. '+NB,p:[7,21],k:'omneo dante ethernet'},
 {id:'omisfp',n:'Module slot of the OMI card',label:'J3',g:'conn',what:'A slot for a plug-in module. '+NB,p:[7,21],k:'sfp fiber optical omneo'},
 {id:'omiled',n:'Light of the OMI card',label:'J3 LED',g:'conn',what:'A light next to J3. '+NB,p:[7,21],k:'led lamp'},
 {id:'omiser',n:'Serial connector of the OMI card',label:'SERIAL, J4',g:'conn',what:'A 9-pin connector. '+NB,p:[7,21],k:'rs-232 db9'},
 {id:'madifib',n:'MADI module slots',label:'J1 MADI A and J2 MADI B',g:'conn',what:'Two slots for plug-in modules on the MADI plate. '+NB,p:[7,21],k:'optical sfp fiber'},
 {id:'madibnc',n:'MADI coax connectors',label:'J3 MADI OUT and J4 MADI IN',g:'conn',what:'Two BNC connectors on the MADI plate. '+NB,p:[7,21],k:'bnc coax'},
 {id:'wordclk',n:'Word clock connector of the MADI card',label:'J5 WORD CLK',g:'conn',what:'A BNC connector on the MADI plate. '+NB,p:[7,21],k:'bnc sync clock'},
 {id:'tvsync',n:'TV sync connector of the MADI card',label:'J6 TV SYNC',g:'conn',what:'A BNC connector on the MADI plate. '+NB,p:[7,21],k:'bnc genlock reference'},
 {id:'madiser',n:'Serial connector of the MADI card',label:'SERIAL, J7',g:'conn',what:'An RJ-45 connector on the MADI plate. '+NB,p:[7,21],k:'rs-232'},
 {id:'fibre',n:'Fibre connectors',label:'SMF SINGLE MODE FIBER, PORT A, B and C',g:'conn',what:'Three fibre connectors on each of these two plates. '+NB,p:[9],k:'optical link frames tribus sfp'},
 {id:'blank',n:'Blank plates',g:'conn',what:'Close the slots that are not used, so the cooling air goes the right way.',p:[14],k:'cover empty slot'},
 /* case */
 {id:'fans',n:'Fans',g:'case',what:'Five fans cool the frame. They start when the power supplies are switched on.',warn:'Keep at least 6 inches (15 cm) free at the fans.',p:[17,48],k:'cooling ventilation noise temperature'},
 {id:'handles',n:'Handles of the frame',g:'case',what:'One on each side of the front.',warn:'A fully loaded frame weighs about 34 kg (75 lbs).',p:[7,10],k:'lift carry weight heavy'},
 {id:'ears',n:'Rack ears',g:'case',what:'Bolt the frame into the front of the rack here.',use:'Leave at least two feet (60 cm) free behind the frame for cables and cards.',spec:[['Size','482.6 x 311.2 x 508 mm, seven rack units'],['Ports','8 to 880'],['Sound','44.1 kHz, 24-bit'],['Temperature','0 to 50 °C']],p:[7,8,48],k:'mount install rack dimensions size weight'},
 {id:'sidevent',n:'Air openings on the sides',g:'case',what:'A strip of small openings low on each side.',warn:'Do not block any air opening.',p:[5,12,13],k:'ventilation cooling'}];
const TASKS=[
 {n:'Switch the frame on',say:'power on, start, boot, turn on',steps:['Check that at least two front cards are in the frame.','Set the mains switches on the back to on. The switches on the sleds light up.','Set the alarm override switch to on.','Set the switch of each power supply sled to on.','The four lights on the sleds go on, the fans start and the alarm stops.','Wait 15 to 30 seconds until the red lights on the cards are off.'],c:['acsw','alarm','sledsw','rails'],p:[17]},
 {n:'Silence the alarm',say:'beep, noise, buzzer, mute alarm, stop the sound',steps:['Set the alarm override switch to off.','Find the sled with a light that is off and switch that sled off.','Repair or replace that sled.'],c:['alarm','rails','sledsw'],p:[19]},
 {n:'Replace a power supply',say:'broken power supply, swap psu, sled',steps:['Switch the sled off.','Loosen the two thumb screws of the sled.','Take the handle and pull the sled out.','Push the new sled in firmly and tighten the thumb screws.','Switch the sled on.'],c:['sled','sledsw','sledscrew','sledhandle'],p:[15]},
 {n:'Get to the cards',say:'open front, open door',steps:['Loosen the thumb screws of the front door.','Swing the door down.'],c:['door','doorscrew'],p:[11]},
 {n:'Replace a card',say:'swap card, hot swap, remove card, insert card',steps:['The frame can stay on.','Never take the cards out of slot 8 and 9 at the same time.','Loosen the screws at the top and bottom of the card, if there are any.','Press the lower lever down and the upper lever up together and pull the card out.','Push the new card straight in until it is flush with the frame.'],c:['card','slots'],p:[11,13,14]},
 {n:'Restart a card that shows a fault',say:'red light, fail light, reset card, card hangs',steps:['Press the reset button of that card briefly.','Wait 15 to 30 seconds.','If the red light stays on, replace the card.'],c:['reset','fail'],p:[18]},
 {n:'Replace a mains fuse',say:'blown fuse, no power, dead',steps:['Set the mains switches on the back to off.','Set the switches of both sleds to off.','Take out both power cables.','Turn the fuse cap with a flat screwdriver. It pops out.','Put in a new fuse of the same type.','Push and turn the cap to close it.'],c:['fuse','acsw','sledsw','acin'],p:[16]}];
const GAPS=[
 'The back is drawn with the cards that are in the maker\'s photo. A real frame can have other cards in other slots.',
 'The manual does not say which slot is which number on the frame, so the model has no slot numbers.',
 'The manual does not describe the connectors on the back of the RVON+, OMI and MADI cards or the fibre plates. The guide only gives their printed names.',
 'The inside behind the door, the inside of the door and the screws on the sides follow small line drawings in the manual, so places there can be some millimetres off. Depths and handle heights are estimated.',
 'Only one front card is drawn, because the manual shows no picture of a filled frame with the door open. The lights in the middle of that card are not described.',
 'The maker shows no picture of the underside. It is striped on the model to show that its real look is unknown.',
 'The manual contradicts itself about the baud rate switch on the master controller card: page 14 says switch 2, page 32 says switch 1.',
 'The frame has no display or menu. Setup with the AZedit program and the separate accessories are in the manual (from page 20) but not in this guide.',
 'The maker\'s logo is replaced by plain letters.'];
const mk=(id,n,t)=>({id,n,over:{intro:'ADAM 2 is a matrix: it connects keypanels and other intercom equipment and decides who hears whom. The cards in it decide what you can connect. '+t+' Turn the model and tap a card, switch, light or connector to read what it does. Every explanation links to its page in the manual.'}});
Guide({title:'RTS ADAM 2 intercom matrix',maker:'RTS',example:'silence the alarm',
 manual:{url:MAN,name:'ADAM 2 Technical Manual',date:'F.01U.388.223 version 01, November 2020',size:'8 MB',offset:0},
 sources:[{n:'RTS ADAM 2 product page, for shape and finish',url:'https://products.rtsintercoms.com/na/en/adam-2'}],
 modelNote:'The model follows the sizes in the manual. The front and back are measured from the maker\'s photos and the drawing on page 9, the sides and the open door from the drawings on pages 12 and 13.',
 dist:26,center:[0,0,0],floor:-3.9,
 views:{hero:{n:'Overview',az:-28,el:16,d:29},front:{n:'Front',az:0,el:0,d:26},rear:{n:'Back',az:180,el:2,d:26},backl:{n:'Cards, back',az:180,el:2,d:16,t:[1.2,-.6,-6]},backf:{n:'Power, back',az:180,el:2,d:13,t:[-1.8,-3,-6]},side:{n:'Side',az:90,el:4,d:25},top:{n:'Top',az:0,el:78,d:27},under:{n:'Underside',az:0,el:-78,d:27}},
 groups:[{id:'power',n:'Power supplies',zoom:8},{id:'front',n:'Front door and alarm',zoom:9},{id:'cards',n:'Cards',zoom:9},{id:'mains',n:'Mains power, back',zoom:6},{id:'conn',n:'Connections on the back',zoom:6},{id:'case',n:'Case',zoom:16}],
 controls:CONTROLS,tasks:TASKS,gaps:GAPS,build(k,id){ADAM2Model(k,id)},
 models:[mk('closed','Front door closed','Choose "Front door open" to see where the cards go.'),mk('open','Front door open','The front door is open here, so you can see where the cards go.')]});

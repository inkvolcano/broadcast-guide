/* RTS MRT-327: explanations, tasks and gaps. p = page of the PDF (the manual itself numbers per chapter: PDF page 4 is 1-1). */
const MAN='https://products.rtsintercoms.com/download/98242',DSH='https://products.rtsintercoms.com/download/98243';
const pins=l=>l.map(([a,b])=>['Pin '+a,b]);
const CONTROLS=[
 {id:'ch',n:'Channel button',label:'CHANNEL 1-2',g:'btn',what:'Picks the channel you talk and listen on.',pos:[['Out','Channel 1'],['In','Channel 2']],try:[['Tap','ch']],p:[4,10],k:'select switch party line'},
 {id:'call',n:'Call button',label:'CALL',g:'btn',what:'Hold it to send a call signal to all stations on the picked channel. Let go when someone answers.',try:[['Hold','call']],p:[4,10],k:'signal attention buzz'},
 {id:'callled',n:'Call light',g:'btn',what:'Green light under the CALL button.',pos:[['On','You are holding CALL'],['Flashes','A call comes in on the picked channel']],use:'A call on the other channel does not show.',try:[['Call comes in','in']],p:[4,10],k:'led green flash incoming'},
 {id:'pm',n:'Panel mic button',label:'PANEL MIC',g:'btn',what:'Picks the microphone.',pos:[['In','The optional microphone on the front panel'],['Out','The microphone of the headset']],try:[['Tap','pm']],p:[4,10],k:'gooseneck source'},
 {id:'sp',n:'Speaker button',label:'SPKR ON',g:'btn',what:'Turns the optional speaker on the back jack on or off.',pos:[['In','Speaker on'],['Out','Speaker off']],use:'The speaker gets softer by itself while your microphone is on.',try:[['Tap','sp']],p:[4,10],k:'loudspeaker external'},
 {id:'mic',n:'Mic button',label:'MIC ON',g:'btn',what:'Opens your microphone.',pos:[['Hold','On while you hold it'],['Tap','Stays on until you tap again']],try:[['Tap','mic']],p:[4,10],k:'talk microphone latch momentary push to talk mute'},
 {id:'micled',n:'Mic light',g:'btn',what:'Red light under the MIC button. It is on while your microphone is on.',use:'It can go off without you: another station can send a talk-off signal that closes your microphone.',try:[['Mic on','mic'],['Talk-off signal','off']],p:[4,10],k:'led red mic kill'},
 {id:'vol',n:'Volume knob',label:'VOLUME',g:'aud',what:'Loudness of the headphones and of the outside speaker.',p:[4,10],k:'level louder softer lower gain listen'},
 {id:'side',n:'Sidetone trimmer',label:'Sidetone',g:'aud',what:'A trimmer behind the small hole.',pos:[['With a headset','Sets how loud you hear your own voice'],['With a speaker and panel microphone','Takes away feedback between the two']],spec:[['Range','-20 dB to full']],p:[4,5,10],k:'own voice feedback null screwdriver howling'},
 {id:'hset',n:'Headset connector',label:'DYN MIC HEADSET',g:'aud',what:'6-pin female XLR for a mono headset with a dynamic microphone.',pos:pins([[1,'Microphone low, or common for an unbalanced microphone'],[2,'Microphone high'],[3,'Common of the headphones and the mic switch'],[4,'Headphone high'],[5,'Headphone high'],[6,'Mic switch high']]),spec:[['Headphones','25 to 600 ohm. Lower is not recommended'],['Headphone output','8 V peak to peak into 25 ohm'],['Microphone input','470 ohm, for a 200 ohm microphone']],p:[4,5,9],k:'xlr pinout microphone headphones a6f'},
 {id:'plug',n:'Cover plug',g:'aud',x:'plug',what:'Closes the hole of the panel microphone jack. Pull it out when you fit the optional microphone.',p:[4],k:'blank cap screw'},
 {id:'pmic',n:'Panel microphone jack',g:'aud',off:'plug',what:'6.35 mm (1/4 inch) three-contact jack for the optional gooseneck microphone.',use:'The manual names the MCP5 (12 inch) and MCP6 (20 inch). The data sheet names the MCP-90 series.',p:[4,5],k:'gooseneck mcp90 trs optional'},
 {id:'line',n:'Line input',label:'Line Input, J4',g:'back',what:'3-pin female XLR for the intercom line. It also brings the power for the unit.',pos:pins([[1,'Common for audio and power'],[2,'Channel 1 and DC power'],[3,'Channel 2']]),spec:[['Supply','18 to 35 V DC'],['Current, idle','45 mA'],['Current, 25 ohm headphones','75 mA, 90 mA with the call light'],['Current, 8 ohm speaker','240 mA, 300 mA with the call light']],p:[4,5,9],k:'xlr pinout power tw party line'},
 {id:'loop',n:'Line loop',label:'Line Loop, J5',g:'back',what:'3-pin male XLR, wired in parallel with the line input. Use it to connect the next station.',pos:pins([[1,'Common for audio and power'],[2,'Channel 1 and DC power'],[3,'Channel 2']]),p:[4,9],k:'xlr daisy chain through output'},
 {id:'spk',n:'Speaker jack',label:'Speaker 8 Ω MIN., J3',g:'back',what:'6.35 mm (1/4 inch) jack for an outside speaker, such as the MCS-325.',pos:[['Tip','Speaker high'],['Ring','Speaker low'],['Sleeve','Not connected']],spec:[['Speaker','8 ohm or more'],['Power','1.5 W into 8 ohm']],p:[4,5,9],k:'loudspeaker external output mcs325'},
 {id:'case',n:'Case',g:'case',what:'Aluminum case with a plastic front, half a rack wide and one rack unit high.',use:'Leave 102 mm (4 in) free behind it for the connectors. Rack, console and desk kits are separate.',spec:[['Height','44 mm (1.71 in)'],['Width','208 mm (8.2 in) in the data sheet'],['Depth','228 mm (9.0 in)'],['Weight','1.25 kg'],['Humidity','5 to 95% without condensation']],p:[5,6,9],k:'size weight dimensions rack mount housing'}];
const cover='Unplug the unit and take the top cover off, as in the drawing in the manual.';
const TASKS=[
 {n:'Turn the sound down or up',say:'lower gain, i want to lower gain, volume, too loud, louder, softer',steps:['Turn VOLUME. It works for the headphones and the outside speaker.'],c:['vol'],p:[10]},
 {n:'Talk with both hands free',say:'latch, keep mic open, unmute, mic on',steps:['Tap MIC ON once. The red light goes on.','Speak.','Tap MIC ON again to turn the microphone off.'],c:['mic','micled'],go:'mic',p:[10]},
 {n:'Talk only while you hold the button',say:'push to talk, ptt, momentary',steps:['Hold MIC ON and speak.','Let go. The microphone is off.'],c:['mic'],p:[10]},
 {n:'Call someone',say:'call light, attention, signal, flash',steps:['Pick the channel with CHANNEL 1-2.','Hold CALL. The green light is on.','Let go when the station answers.'],c:['ch','call'],go:'call',p:[10]},
 {n:'Answer a call',say:'green light flashing, incoming call',steps:['The green light flashes when someone calls on the channel you picked.','Turn on MIC ON and speak.'],c:['callled','mic'],go:'in',p:[10]},
 {n:'Change to the other channel',say:'channel 2, switch channel',steps:['Tap CHANNEL 1-2. Out is channel 1, in is channel 2.'],c:['ch'],go:'ch',p:[4,10]},
 {n:'Use a speaker in place of the headphones',say:'loudspeaker, speaker station, hands free',steps:['Connect a speaker of 8 ohm or more to the Speaker jack on the back.','Tap SPKR ON so it stays in.','Set the loudness with VOLUME.'],c:['spk','sp','vol'],go:'sp',p:[4,9,10]},
 {n:'Hear less or more of your own voice',say:'sidetone, my own voice, echo, lower gain',steps:['Speak into the headset microphone.','Turn the Sidetone trimmer with a small screwdriver until it sounds right.'],c:['side'],go:'side',p:[10]},
 {n:'Stop feedback with a speaker',say:'howling, squeal, howl round, feedback',steps:['Talk into the panel microphone and turn the Sidetone trimmer until the speaker sound is lowest.','Not enough? '+cover,'Turn trimmer R32 counterclockwise. The speaker then gets softer while you talk.'],c:['side','case'],go:'dim',p:[7,8,10]},
 {n:'Use a gooseneck microphone on the front',say:'panel mic, desk microphone, mcp5, mcp6, mcp90',steps:['Pull out the round cover plug.','Fit the microphone in the jack.','Tap PANEL MIC so it stays in.'],c:['plug','pm'],go:'pm',p:[4,10]},
 {n:'Connect one more station',say:'daisy chain, loop through, second station',steps:['Connect Line Loop to the line input of the next station.'],c:['loop'],p:[4,9]},
 {n:'Power it when the cable is too long',say:'local power, battery, separate power supply, voltage drop, long cable',steps:['This is work for a technician.',cover,'Connect a DC supply of at least 14 V, 500 mA: plus to pad E10, minus to pad E11 or E12.'],c:['line','case'],p:[7,8]}];
const GAPS=[
 'The manual gives three widths: 224 mm in the specifications, 8.5 inches (215.9 mm) in the drawings, and 208 mm in the data sheet. The model has a front of 215.9 mm and a case of 208 mm behind it.',
 'There is no official photo of the back. It follows the line drawing in the data sheet, with the connector screws from the drawings in the manual. Its colors are taken from the front and are not certain.',
 'The front in the photo says RTS SYSTEMS. The newer data sheet drawing says RTS TW Series. The model follows the photo, in plain letters.',
 'The manual calls the speaker jack J27 in one place and J3 on the drawings.',
 'The manual gives use from 0 to 60 °C, the data sheet 0 to 50 °C.',
 'The manual does not say how long a tap on MIC ON may last. The practice copy takes anything over 0.4 seconds as holding.',
 'Inside the unit there are more options for a technician: a balanced or carbon microphone, more headphone level and an extra microphone output. They need parts and soldering, so they are not shown here. See pages 7 and 8.'];
Guide({title:'RTS MRT-327 user station',maker:'RTS',example:'stop feedback',
 manual:{url:MAN,name:'MRT327 User Manual',date:'93506593000 revision E, November 2006',size:'28 pages'},
 sources:[{n:'MRT-327 data sheet, February 2013',url:DSH},{n:'MRT-327 product page with a photo of the front',url:'https://products.rtsintercoms.com/na/en/mrt-327'}],
 modelNote:'Front and back are measured from the drawings in the data sheet, the case from the dimensioned drawings in the manual. Colors and print follow the maker\'s photo.',
 intro:'Two-channel station for RTS two-wire intercom, for a headset or a speaker. Turn the model and tap a button, light, knob or connector to read what it does. Page numbers are those of the PDF.',
 dist:21,center:[0,0,0],floor:-1.12,
 views:{hero:{n:'Front',az:-24,el:22,d:21,t:[0,-.6,0]},front:{n:'Straight on',az:0,el:0,d:14.5,t:[0,0,5]},btns:{n:'Buttons',az:0,el:5,d:7.5,t:[-2.4,0,5]},back:{n:'Back',az:180,el:0,d:14.5,t:[0,0,-5]},backt:{n:'Back, from above',az:155,el:24,d:21,t:[0,-.6,0]}},
 extras:[{id:'plug',n:'Cover plug',on:1}],
 groups:[{id:'btn',n:'Buttons and lights',zoom:6},{id:'aud',n:'Sound, headset and microphone',zoom:6},{id:'back',n:'Back panel',zoom:7},{id:'case',n:'Case',zoom:14}],
 controls:CONTROLS,tasks:TASKS,gaps:GAPS,
 menus:{title:'Practice panel',intro:'The MRT-327 has no display and no menu. Try its five buttons here. Hold and tap work as on the unit.',frame:'menu.html',tabs:MRT_TABS()},
 build(k){MRT327Model(k)}});

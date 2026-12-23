/* Blackmagic URSA EF and PL (the original URSA). Page numbers: Blackmagic URSA manual, August 2019. */
{
let hinge;
const F='Barlow,Arial';
/* touchscreen: the status and scope screen in the picture on page 26 */
const touch=(g,w,h)=>{const s=w/900,H=h/s;g.save();g.scale(s,s);g.fillStyle='#151b1f';g.fillRect(0,0,900,H);const k=H/540,t=(x,y,z,a,c='#dfe5e8',al='left',b='')=>{g.font=b+' '+z+'px '+F;g.textAlign=al;g.fillStyle=c;g.fillText(a,x,y*k)};
 [['ISO','400',20],['WB','5600K',103],['ANGLE','180°',204],['IRIS','f2.8',285],['FRAMERATE','24p',358],['CODEC','ProRes HQ',468],['RESOLUTION','3840 x 2160',648]].forEach(([a,b,x])=>{t(x,28,13,a,'#6d7a82');t(x,57,26,b)});
 g.strokeStyle='#7f98a8';g.lineWidth=3;g.beginPath();g.arc(860,38*k,23,0,7);g.stroke();g.strokeRect(848,31*k,21,13);g.fillStyle='#dfe5e8';g.fillRect(851,31*k+3,15,7);g.fillRect(870,31*k+4,3,5);g.fillStyle='#0a0d0f';g.fillRect(0,80*k,900,2);
 t(24,115,13,'TRANSPORT','#6d7a82');t(150,115,13,'RECORD TIME','#6d7a82');g.fillStyle='#5a0f16';g.strokeStyle='#e01b2a';g.lineWidth=4;g.beginPath();g.arc(66,184*k,46,0,7);g.fill();g.stroke();t(66,193,26,'REC','#fff','center','600');g.font='300 112px '+F;g.textAlign='left';g.fillStyle='#fff';g.fillText('00:06:35:02',145,226*k,728);
 [[6,290,'EXPOSURE'],[299,290,'FOCUS'],[592,302,'AUDIO']].forEach(([x,W,a])=>{g.fillStyle='#07090a';g.fillRect(x,268*k,W,188*k);t(x+16,285,12,a,'#6d7a82')});
 const c='#4c6272',y0=456*k,area=P=>{g.fillStyle=c;g.beginPath();g.moveTo(P[0][0],y0);P.forEach(([x,y])=>g.lineTo(x,y*k));g.lineTo(P[P.length-1][0],y0);g.fill()};
 area([[8,440],[20,370],[32,335],[45,370],[62,420],[78,422],[100,385],[118,372],[136,395],[160,436],[178,425],[205,350],[222,312],[232,308],[245,350],[265,405],[282,440],[296,456]]);area([[374,456],[400,400],[425,325],[438,312],[450,325],[478,400],[506,456]]);
 g.fillStyle=c;for(let i=0;i<128;i++){const a=(18+30*Math.abs(Math.sin(i*.21)*Math.cos(i*.047))+13*Math.abs(Math.sin(i*1.7)))*k*(i<8?.3+i*.09:1);g.fillRect(620+i*2.1,366*k-a,2.2,a*2)}t(884,285,12,'L','#6d7a82','right');t(884,452,12,'R','#6d7a82','right');
 [[482,'1','45m 36s','#e01b2a',1],[510,'2','54m 00s','#39434a',0]].forEach(([y,n,a,d,r])=>{g.fillStyle=d;g.beginPath();g.arc(24,y*k,7,0,7);g.fill();t(52,y+5,14,n,'#8d989f','right');g.fillStyle='#000';g.fillRect(62,(y-7)*k,746,14*k);g.fillStyle='#5b6266';g.fillRect(62,(y-7)*k,r?318:546,14*k);if(r){g.fillStyle='#e01b2a';g.fillRect(380,(y-7)*k,88,14*k)}g.fillStyle='#20262a';for(const x of r?[104,120,204,276,294,318]:[72,86,102,122,150,176,200,232,262,300,340,395,460])g.fillRect(x,(y-7)*k,2,14*k);t(884,y+6,14,a,r?'#dfe5e8':'#8d989f','right')});g.restore()};
/* 10 inch monitor: record dot and counter at the bottom as on page 39, over a picture of our own */
const lcd=(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#27324f');q.addColorStop(.55,'#c98f68');q.addColorStop(.56,'#34553f');q.addColorStop(1,'#1c3327');g.fillStyle=q;g.fillRect(0,0,w,h);g.fillStyle='#26324a';g.beginPath();g.ellipse(w*.42,h*1.02,w*.13,h*.42,0,0,7);g.fill();g.fillStyle='#c9906f';g.beginPath();g.ellipse(w*.42,h*.48,w*.05,h*.13,0,0,7);g.fill();g.fillStyle='#0009';g.fillRect(0,h*.9,w,h*.1);g.fillStyle='#e0101c';g.beginPath();g.arc(w*.42,h*.95,h*.018,0,7);g.fill();g.fillStyle='#fff';g.font=`600 ${h*.055}px ${F}`;g.textAlign='left';g.fillText('01:02:17:10',w*.445,h*.969)};
function build(k,id){const A=URSA.body(k,{model:id,touch,lcd});hinge=A.hinge;URSA.vf(k,A.t)}

const E=['ef'],P=['pl'],eflens='Needs an EF lens that the camera can control.',
 irisP=[['Video dynamic range','Average exposure of light and dark parts'],['Film dynamic range','Exposes for the brightest highlight']],
 back=[['Press once','Start of this clip'],['Press twice','Start of the previous clip'],['Hold','Play backwards at 2x. Then press twice for 4x, three times for 8x, four times for 16x']],
 fwd=[['Press once','Start of the next clip'],['Hold','Play forward at 2x. Then press twice for 4x, three times for 8x, four times for 16x']],
 skip='On the EF model these buttons also open and close the iris of a lens the camera can control.';
/* the two stations have the same buttons */
const station=(q,g,w)=>[
 {id:q+'screen',g,n:'Touchscreen, '+w,what:'Shows your picture, the scopes and status, the dashboard or the settings. It works on its own, so the other side of the camera can show something else.',use:'Press DISP below the screen to go to the next display. Tap the picture while recording to open the slate.',spec:[['Size','5 inch']],go:'b5',k:'lcd display scopes histogram',p:[19,25,26,36]},
 {id:q+'iris',g,n:'Iris button, '+w,label:'IRIS',what:'Sets the iris automatically, once.',pos:irisP,use:'To change the iris by hand, use the skip buttons on the fold-out monitor.',warn:eflens,k:'aperture exposure',p:20},
 {id:q+'focus',g,n:'Focus button, '+w,label:'FOCUS',what:'Focuses automatically inside the white square on the fold-out monitor. The square disappears when the picture is sharp.',warn:eflens+' Set the lens itself to auto focus.',k:'autofocus',p:20},
 {id:q+'peak',g,n:'Peak button, '+w,label:'PEAK',what:'Puts a green edge around the sharpest parts of the picture. It is not recorded.',use:'You can also show it on the SDI output, by turning on overlays for that output.',k:'peaking focus assist',p:20},
 {id:q+'disp',g,n:'Display button, '+w,label:'DISP',what:'Steps through the displays of this touchscreen: status and scopes, your picture, and the dashboard.',k:'dashboard scopes',p:[20,26]},
 {id:q+'menu',g,n:'Menu button, '+w,label:'MENU',what:'Opens the dashboard or the settings on this touchscreen.',pos:[['Press','Dashboard'],['Press and hold','Straight to the settings'],['Press again','Close']],go:'id',k:'settings',p:20},
 {id:q+'slate',g,n:'Slate button, '+w,label:'SLATE',what:'Opens or closes the slate, where you type scene, shot, take and other notes for your clips.',k:'metadata clapper',p:[20,39,40]},
 {id:q+'power',g,n:'Power button, '+w,label:'⏻',what:'Turns the camera on and off.',pos:[['Short press','On'],['Press and hold','Off']],k:'start switch on',p:[9,20]}];
const C=[
 {id:'lcd',g:'mon',n:'10 inch fold-out monitor',what:'The large screen for framing and focus. It opens to the side and also pivots up and down for high and low angles.',use:'Behind it are the CFast slots and the operator\'s touchscreen.',go:'b10',k:'viewfinder display',p:[18,19]},
 {id:'erec',g:'mon',n:'Record button',label:'REC',what:'Starts and stops recording.',k:'start stop',p:[13,19]},
 {id:'eplay',g:'mon',n:'Play button',label:'▶',what:'Plays all recorded clips, one after the other.',warn:'Only clips with the codec, frame size and frame rate that the camera is set to can be played.',k:'playback',p:[17,19]},
 {id:'eprev',g:'mon',n:'Reverse skip button',label:'|◀',what:'Goes back through your clips.',pos:back,use:skip,k:'iris rewind',p:[17,19]},
 {id:'enext',g:'mon',n:'Forward skip button',label:'▶|',what:'Goes forward through your clips.',pos:fwd,use:skip,k:'iris fast forward',p:[17,19]},
 {id:'ezoom',g:'mon',n:'Zoom button',label:'ZOOM',what:'Shows the picture pixel for pixel, so you can check focus. Press again for the whole picture.',use:'For shooting in 4K and Ultra HD.',k:'magnify focus punch in',p:19},
 {id:'edisp',g:'mon',n:'Display button of the monitor',label:'DISP',what:'Steps through what is shown over the picture on the monitor. For example status with peaking and guides, guides only, or only the picture.',k:'overlay clean',p:19},
 {id:'epgm',g:'mon',n:'Program button',label:'PGM',what:'Switches the monitor between your own camera and the program picture of the switcher.',use:'Connect the program output of the switcher to SDI IN. The playback output of an external recorder works too.',k:'return video switcher',p:[19,22,41]},

 {id:'orec',g:'out',n:'Record button, outside',label:'REC',what:'Starts and stops recording while the monitor is closed, for example with the camera on your shoulder.',k:'start stop',p:13},
 {id:'oplay',g:'out',n:'Play button, outside',label:'▶',what:'Plays your clips.',p:[17,28]},
 {id:'oprev',g:'out',n:'Reverse skip button, outside',label:'|◀',what:'Goes back through your clips.',pos:back,use:skip,p:17},
 {id:'onext',g:'out',n:'Forward skip button, outside',label:'▶|',what:'Goes forward through your clips.',pos:fwd,use:skip,p:17},
 {id:'oiris',g:'out',n:'Iris button, outside',label:'IRIS',what:'Sets the iris automatically, once.',pos:irisP,warn:eflens,p:[19,20]},
 {id:'ofocus',g:'out',n:'Focus button, outside',label:'FOCUS',what:'Focuses automatically.',warn:eflens+' Set the lens itself to auto focus.',p:[19,20]},
 {id:'latch',g:'out',n:'Monitor grip',what:'The place to open the monitor. The drawing in the manual shows it. The text does not explain how it works.',p:19},

 {id:'cf1',g:'dop',n:'CFast slot 1',label:'1',what:'Takes a CFast 2.0 card for recording.',use:'Insert the card with its label facing the touchscreen, until it locks. When one card is full, the camera goes on with the other, and you can swap the full card while it records.',warn:'Use a card from the list on page 10 and 11. Slower cards drop frames.',go:'dual',k:'memory media',p:[9,10,21,28]},
 {id:'cf2',g:'dop',n:'CFast slot 2',label:'2',what:'The second CFast 2.0 slot. The camera continues here when card 1 is full.',use:'In dual card mode, RAW is written to both cards at the same time.',go:'dual',k:'memory media',p:[9,10,21,34]},
 {id:'eject',g:'dop',n:'Eject buttons',what:'Pushes the card in the slot above it out a little, so that you can take it.',k:'remove card',p:10},
 ...station('d','dop','operator side'),
 ...station('a','ass','assist side'),
 {id:'meters',g:'ass',n:'Audio meters',label:'0 to -48',what:'Show how strong the recorded sound is on the left and right channel.',use:'If the sound gets too loud it is cut off, and you hear distortion. Turn the level down.',k:'level vu',p:21},
 {id:'knob1',g:'ass',n:'Audio knob, left',label:'L',what:'Sets the recording level of channel 1.',pos:[['Clockwise','Louder'],['Counterclockwise','Softer']],go:'ch1',k:'volume gain',p:21},
 {id:'knob2',g:'ass',n:'Audio knob, right',label:'R',what:'Sets the recording level of channel 2.',pos:[['Clockwise','Louder'],['Counterclockwise','Softer']],go:'ch2',k:'volume gain',p:21},
 {id:'solo1',g:'ass',n:'Channel 1 solo',label:'CH1 SOLO',what:'You hear only channel 1 in your headphones. Press again for both.',p:21},
 {id:'mute1',g:'ass',n:'Channel 1 mute',label:'CH1 MUTE',what:'Silences channel 1 in your headphones, so you hear only channel 2.',p:21},
 {id:'solo2',g:'ass',n:'Channel 2 solo',label:'CH2 SOLO',what:'You hear only channel 2 in your headphones. Press again for both.',p:21},
 {id:'mute2',g:'ass',n:'Channel 2 mute',label:'CH2 MUTE',what:'Silences channel 2 in your headphones, so you hear only channel 1.',p:21},
 {id:'phones',g:'ass',n:'Headphone jack',what:'For listening while you record or play.',spec:[['Connector','1/4 inch stereo jack']],go:'vol',p:23},
 {id:'lanc',g:'ass',n:'LANC remote jack',what:'For a LANC remote, for example on your tripod handle. It starts and stops recording, and changes iris and focus of a lens the camera can control.',spec:[['Connector','2.5 mm stereo jack']],k:'remote control',p:[13,23]},

 {id:'sdi3g',g:'con',n:'3G-SDI output',label:'SDI OUT',what:'Always sends 1080 HD. Meant for a viewfinder such as the URSA Viewfinder, or a monitor.',spec:[['Connector','BNC, 3G-SDI'],['Formats','1080p 23.98 to 60']],use:'The menu calls it "Front SDI".',go:'ovf',k:'video out monitor',p:[23,41,42]},
 {id:'out12',g:'con',n:'12V power output',label:'+12V OUT',what:'Powers accessories, such as a viewfinder.',spec:[['Connector','4-pin XLR, 12V']],p:23},
 {id:'xlr1',g:'con',n:'XLR audio input, upper',label:'AUDIO IN',what:'For a microphone, mixer or PA system. It can supply phantom power.',use:'Set Audio Input to Inputs, then choose the right level.',spec:[['Connector','Balanced 3-pin XLR, analog']],go:'src',k:'48v microphone',p:[23,24]},
 {id:'xlr2',g:'con',n:'XLR audio input, lower',label:'AUDIO IN',what:'The second input for a microphone, mixer or PA system. It can supply phantom power.',spec:[['Connector','Balanced 3-pin XLR, analog']],go:'levels',k:'48v microphone',p:[23,24]},

 {id:'sdiout',g:'rear',n:'12G-SDI output',label:'SDI OUT',what:'Sends HD or Ultra HD to a switcher, monitor or recorder.',spec:[['Connector','BNC, 12G-SDI'],['Formats','2160p and 1080p, 23.98 to 60. 1080i 50, 59.94 and 60']],go:'sdi',k:'video out',p:[22,41,42]},
 {id:'sdiin',g:'rear',n:'12G-SDI input',label:'SDI IN',what:'Takes the program picture of the switcher, or the picture of an external recorder. Press PGM to see it on the monitor.',spec:[['Connector','BNC, 12G-SDI']],k:'return program',p:[22,41]},
 {id:'refin',g:'rear',n:'Reference input',label:'REF IN',what:'Takes black burst or tri-level sync, so that several cameras run in step.',spec:[['Connector','BNC']],k:'genlock sync',p:22},
 {id:'tcin',g:'rear',n:'Timecode input',label:'TIMECODE IN',what:'Takes timecode from an audio mixer or clapper board, so sound and picture line up later.',spec:[['Connector','BNC']],p:22},
 {id:'tcout',g:'rear',n:'Timecode output',label:'TIMECODE OUT',what:'Sends the timecode of the camera to other equipment.',spec:[['Connector','BNC']],p:22},
 {id:'pwrin',g:'rear',n:'Power input',label:'12V',what:'For the supplied 12V adapter or another power source.',spec:[['Connector','4-pin XLR'],['Voltage','12 to 20V DC']],use:'When a battery is on too, only the external power is used. The camera goes over to the battery without a break when you unplug it.',k:'adapter mains',p:[8,23]},
 {id:'backplate',off:'batt',g:'rear',n:'Mount for the battery plate',what:'Takes a V-mount or gold mount battery plate, from Blackmagic or another maker.',spec:[['Screws','4 x M3']],use:'Tuck the cable into its slot, so it is not crushed under the plate.',p:[24,48,49]},
 {id:'molex',off:'batt',g:'rear',n:'Battery connector cover',what:'Behind this cover is the connector for the battery plate. Remove the four corner screws to reach it.',spec:[['Connector','12-way Molex 55959-1230'],['Pins 1 to 4','Battery, 12 to 20V'],['Pins 5, 6, 9, 10','Ground'],['Pin 7','Battery level or data'],['Pin 8','Clock'],['Pin 11','Connect to ground to turn on the 12V output'],['Pin 12','12V output, up to 1.5 A']],warn:'Each battery and ground pin carries up to 3 A. Connect all of them.',p:[49,50]},
 {id:'batt',x:'batt',g:'rear',n:'V-mount battery plate',what:'The Blackmagic plate for V-mount batteries. It is sold separately.',use:'With this plate, the percentage is shown for Switronix Hypercore batteries.',k:'v-lock',p:[24,48]},

 {id:'mount',m:E,g:'front',n:'EF lens mount',what:'Takes EF lenses. The camera can control iris and focus of many of them.',pos:[['Attach','Line up the dots, press the lens on, turn it clockwise until it locks'],['Remove','Hold the locking button and turn the lens counterclockwise']],use:'The image stabilizer of the lens works too. On battery power it only runs while you record.',k:'canon lens',p:[7,24,38]},
 {id:'mount',m:P,g:'front',n:'PL lens mount',what:'Takes PL cinema lenses.',pos:[['Open','Turn the locking ring counterclockwise until it stops'],['Attach','Put a notch of the lens on the pin, then turn the ring clockwise']],use:'You can adjust the distance to the sensor with thin rings called shims. A 0.50 mm shim is fitted.',warn:'Keep the dust cap on when there is no lens. The glass over the sensor is exposed.',k:'cinema lens shim',p:[8,24,71,72]},
 {id:'turret',g:'front',n:'Lens turret',what:'The front part that holds the sensor and the mount. It can be replaced to change to another mount.',k:'sensor upgrade',p:24},

 {id:'handle',g:'top',n:'Top handle',what:'Slides onto the ridges and is screwed to one of the mounting points. Choose the point that balances the camera best.',p:7},
 {id:'ridges',g:'top',n:'Handle ridges',what:'The handle and the URSA Viewfinder slide along these ridges.',p:[7,42]},
 {id:'points',g:'top',n:'Mounting points',what:'For the handle, the viewfinder and other accessories.',spec:[['Thread','3/8 inch']],k:'screw hole',p:[7,25]},
 {id:'vents',g:'top',n:'Ventilation openings',what:'The drawing in the manual shows these openings. The text does not describe them.',k:'fan cooling',p:25},
 {id:'lws',g:'top',n:'15 mm rod mount',what:'Holds two 15 mm rods for accessories.',spec:[['Standard','15 mm LWS']],k:'rods matte box follow focus',p:25},
 {id:'vct',g:'top',n:'VCT-14 tripod support',what:'Fits a standard V-lock VCT-14 tripod plate.',k:'quick release',p:25},
 {id:'usb',g:'top',n:'USB port',label:'USB',what:'Connects to a computer to update the camera. The Camera Setup Utility also sets the clock.',spec:[['Connector','USB 2.0']],k:'firmware',p:[25,29]},
 {id:'tripod',g:'top',n:'Hole in the underside',what:'The drawing in the manual shows this hole. The text does not explain it.',p:25},

 {id:'vf',x:'vf',g:'vf',n:'URSA Viewfinder',what:'An electronic viewfinder for work on the shoulder or in bright light. It turns on together with the camera.',spec:[['Display','1080 HD color OLED'],['Mounting','3/8 inch thumbscrew']],warn:'Turn off the frame guides on the camera\'s 3G-SDI output, or you see them twice.',go:'ovf',k:'evf eyepiece',p:[42,43]},
 {id:'vfarm',x:'vf',g:'vf',n:'Viewfinder arm',what:'Slides left and right to suit your eye.',use:'Loosen the knob on the bottom of the arm first.',p:43},
 {id:'vfscrew',x:'vf',g:'vf',n:'Thumbscrew',what:'Fixes the viewfinder to one of the 3/8 inch mounting points.',p:42},
 {id:'vfzoom',x:'vf',g:'vf',n:'Viewfinder zoom button',label:'ZOOM F1',what:'Zooms in to check focus. It is also the menu button.',pos:[['Press','Zoom in or out. In the menu: confirm'],['Hold','Open the menu']],p:[43,44]},
 {id:'vfdisp',x:'vf',g:'vf',n:'Viewfinder display button',label:'DISP F2',what:'Shows the overlay.',pos:[['Press','Overlay. In the menu: up'],['Hold','Open the shortcuts menu']],p:[43,44]},
 {id:'vfpeak',x:'vf',g:'vf',n:'Viewfinder peak button',label:'PEAK F3',what:'Puts a green edge around the sharpest parts.',pos:[['Press','Peaking on or off. In the menu: down'],['Hold','Open the setup menu']],p:[43,44]},
 {id:'vfdiop',x:'vf',g:'vf',n:'Eyepiece focus',what:'Turn it until the focus chart is sharp for your eye.',use:'The focus chart is in the setup menu of the viewfinder.',k:'diopter glasses',p:46},
 {id:'vfcup',x:'vf',g:'vf',n:'Rubber eyepiece',what:'Can be taken off and adjusted for your left or right eye.',p:43},
 {id:'vfsens',x:'vf',g:'vf',n:'Eye sensor',what:'Turns the display on when you look into the viewfinder. It sits on the underside.',pos:[['Standby','Display off after 20 seconds'],['Recording','Display dims slowly after 5 minutes']],warn:'Do not cover it. The display then stays on, which wears it.',p:[46,47]},
 {id:'vftally',x:'vf',g:'vf',n:'Tally light',what:'The setup menu sets its brightness. The manual does not say when it lights up.',p:46},
 {id:'vfusb',x:'vf',g:'vf',n:'Viewfinder USB port',what:'For updating the viewfinder from a computer.',use:'Leave the viewfinder connected to the camera, and use external power.',p:47},
 {id:'vfcable',x:'vf',g:'vf',n:'Viewfinder cables',what:'Two attached cables for power and picture. They go to the 12V output and the 3G-SDI output.',p:43}
];
const X=[{id:'batt',n:'V-mount battery plate'},{id:'vf',n:'URSA Viewfinder'},{id:'card',n:'CFast card',on:true}];
/* jobs for the plain-words search, steps from the manual */
const tasks=[
 {n:'Format a CFast card',say:'erase card, clear card, kaart wissen, formatteren',steps:['Press DISP until the dashboard appears, then tap format card.','Tap the slot, then continue.','Choose HFS+ or exFAT.','Tap "yes, format my card". This erases the card.'],p:[11],c:['cf1','cf2']},
 {n:'Change the codec and resolution',say:'record format, prores, raw, opnameformaat',steps:['Press MENU and open the recording menu.','Tap the arrows of codec, then those of resolution.','Press MENU to leave.'],p:[15],go:'codec'},
 {n:'Record slow motion',say:'slow motion, high frame rate, vertraagd, slowmo',steps:['In the recording menu, set the project frame rate for normal playback.','Set the sensor frame rate higher than that.','For normal speed again, set the sensor frame rate to match.'],p:[33],go:'sfr'},
 {n:'Avoid flicker from 50 Hz lights',say:'flicker, banding, knipperen, led lights',steps:['Open the camera menu.','When you shoot at 24 frames per second, set the shutter angle to 172.8 degrees.'],p:[30],go:'shutter'},
 {n:'Use a microphone that needs 48V',say:'phantom power, 48v, condenser microphone, microfoon',steps:['Plug the microphone into an XLR input.','In the audio menu, set audio input to inputs.','Set the input level to mic low or mic high.','Set phantom power to on.'],p:[30, 31],c:['xlr1','xlr2'],go:'48v'},
 {n:'Record a time lapse',say:'timelapse, time lapse',steps:['In the recording menu, tap the arrows of time lapse interval to choose how often a frame is recorded.','Press REC.','Set it back to off to record at normal speed.'],p:[34, 35],c:['orec'],go:'lapse'},
 {n:'Check focus',say:'sharp, zoom, peaking, scherpstellen, scherpte',steps:['Press ZOOM on the monitor to see every pixel of the picture. Press again to go back.','Or press PEAK for a green edge around the sharpest parts. It is not recorded.'],p:[19, 20],c:['ezoom']}
];
Guide({
 tasks,
 title:'URSA',maker:'Blackmagic Design',example:'CFast, LANC, zebra',
 intro:'Pick your model, then turn the camera, open the monitor and tap a control to see what it does.',
 manual:{url:'https://documents.blackmagicdesign.com/UserManuals/BlackmagicURSAManual.pdf',name:'Blackmagic URSA manual (PDF)',date:'Blackmagic Design, August 2019'},
 dist:24,center:[0,.5,0],floor:-3.8,build,first:'erec',
 door:{open:'Open the monitor',close:'Close the monitor',set:o=>{hinge.rotation.y=-o*1.57}},
 views:{left:{n:'Operator side',az:-24,el:14,open:0},inside:{n:'Monitor open',az:20,el:12,d:33,t:[-1.6,.2,3],open:1},front:{n:'Front',az:-72,el:8,open:0},right:{n:'Assist side',az:196,el:10,open:0},rear:{n:'Rear',az:118,el:10,open:0},top:{n:'Top',az:-8,el:62,open:0},under:{n:'Underside',az:-8,el:-65,open:0}},
 extras:X,
 groups:[{id:'mon',n:'10 inch monitor',zoom:12,open:1},{id:'out',n:'Outside of the monitor',zoom:10,open:0},{id:'dop',n:'DOP station, operator side',zoom:12,open:1},{id:'ass',n:'Camera assist and audio station',zoom:11},{id:'con',n:'Connectors near the lens, assist side',zoom:9},{id:'rear',n:'Rear panel',zoom:12},{id:'front',n:'Front',zoom:13},{id:'top',n:'Top and underside',zoom:14},{id:'vf',n:'URSA Viewfinder',zoom:12}],
 controls:C,
 models:[{id:'ef',n:'URSA EF',over:{title:'Blackmagic URSA EF',intro:'The original URSA with a mount for EF lenses. Turn the camera, open the monitor and tap a control to see what it does.'}},
  {id:'pl',n:'URSA PL',over:{title:'Blackmagic URSA PL',intro:'The original URSA with a mount for PL cinema lenses. Turn the camera, open the monitor and tap a control to see what it does.'}}],
 menus:MENUS,
 modelNote:'The body is measured from the drawings of all six sides in the manual. The scale comes from the 60 mm distance between 15 mm rods. The viewfinder is measured from the maker\'s size drawing.',
 unsure:['Depths that the flat drawings do not show, such as how far the panels behind the monitor are recessed.','The exact shape of the V-mount battery plate. It is drawn after the picture on page 48.','The colors and markings on the lens mounts.'],
 gaps:['The manual refers to a section "upgrading the sensor turret" (page 24), but this edition does not contain that section.','The manual does not give the pin layout of the 4-pin XLR power connectors.',
  'The manual shows a small speaker volume setting, but not where the speaker or the built-in microphone sits. They are not on the 3D model.',
  'The controls on the outside of the monitor have no list of their own in the manual. Their names come from the drawing on page 19, and their explanations from the same buttons elsewhere.']
});
}

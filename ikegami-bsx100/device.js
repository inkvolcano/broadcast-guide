/* Ikegami BSX-100 base station, 4K standard and HD standard. p = printed page of the 4K manual (PDF page = printed + 12); the HD manual has the same text one page earlier. */
{
const c=(id,g,n,p,what,o={})=>({id,g,n,p:[].concat(p),what,...o}),BNC=['Connector','BNC'];
const C=[
c('cover','front','Front cover',[4,3],'Protects the front. Behind it sit the plug-in boards. Four screws at the corners hold it, and they stay in the cover.',{use:'Loosen the four corner screws to take it off. The button above the model opens it.',warn:'A cable joins the cover to the unit, so do not pull on it.'}),
c('id','front','ID display',3,'Shows the camera number and status information.',{label:'ID',use:'Set what it shows in CONFIGURATION, ID INDICATOR and PGM NO.',go:'6-2-0'}),
c('opt','front','Optical level lights',[3,38],'Show in ten steps how much light arrives through the fiber cable. CAM is the light at the camera, BS the light at the base station.',{label:'OPT RX LEVEL',pos:[['8 to 10, green','Good'],['5 to 7, yellow','Low. The picture still works, but clean the fiber connectors'],['2 to 4, red','Very low. Clean the fiber connectors at once'],['1 or none, red','No light. Clean the cable ends or replace the cable, which may be broken']]}),
c('genlock','front','GENLOCK light',3,'Green when the base station follows the external sync signal.',{label:'GENLOCK'}),
c('apc','front','APC light',3,'Green when the camera and the base station run in step.',{label:'APC'}),
c('sdil','front','SDI light',3,'Green when the picture data from the camera arrives properly.',{label:'SDI'}),
c('mode','front','4K and HD lights',3,'Green 4K light: the menu is set to a 4K camera. Yellow HD light: it is set to an HD camera. With AUTO the connected camera decides.',{label:'4K, HD',m:['4k'],go:'4-0-0'}),
c('modehd','front','4K and HD lights',3,'The HD manual shows these two lights but does not explain them.',{label:'4K, HD',m:['hd']}),
c('normal','front','NORMAL light',[3,11],'Green when the camera cable is in order. Only then does the camera get power.',{label:'NORMAL'}),
c('open','front','OPEN light',[3,38],'Red when the camera cable is broken or not connected.',{label:'OPEN',use:'Check the cable at both ends. Replace it if it is broken.'}),
c('short','front','SHORT light',[3,38],'Red when the power wires in the camera cable are damaged, or water in a connector shorts them.',{label:'SHORT',use:'Look for damage and moisture. Dry a wet connector, then clean the fiber ends.'}),
c('comm','front','COMM alarm',[3,38],'Red when control data between the camera and the base station fails.',{label:'COMM',use:'Check the connection to the camera.'}),
c('temp','front','TEMP alarm',[3,38],'Red when the base station is too hot inside.',{label:'TEMP',warn:'Stop using it at once. Check that the openings at the front and rear are free of dust and not covered.'}),
c('fanl','front','FAN alarm',[3,38],'Red when a cooling fan has stopped.',{label:'FAN',warn:'Stop at once and turn the power off. The menu page DIAGNOSIS, FAN CONDITION shows which fan it is.',go:'1-3-0'}),
c('tally','front','Tally lights',4,'Red, green and yellow lights that follow the tally signals on the rear COMMUNICATION connector. They also light while someone presses CALL on the camera or a control panel.',{label:'TALLY'}),
c('usb','front','USB connector',4,'For files on a USB stick, such as updates, logs and option keys.',{label:'USB',warn:'Connect nothing but a USB stick.',go:'6-8-0'}),
c('vent','front','Air intake fan cover',4,'Covers the front fan and its dust filter.',{use:'Loosen the left and right screws to open it and clean the filter.'}),
c('m4k','boards','4K PROC board',4,'Processes the 4K signal.',{label:'4K PROC',m:['4k'],use:'Take out the board holder at the bottom (two screws), lift both card pullers and pull them at the same time.',warn:'The fiber of the camera cable ends on this kind of board. Do not bend or pinch it.'}),
c('slot','boards','Available slot',4,'Free place for a board.',{m:['hd']}),
c('mhd','boards','HD PROC board',[4,1],'Processes the HD signal. In the 4K version it is an extra board that lets you connect HDK cameras.',{label:'HD PROC',m:['4k']}),
c('mhd2','boards','HD PROC board',4,'Processes the HD signal.',{label:'HD PROC',m:['hd']}),
c('mpu','boards','MPU board',[4,36],'Controls the base station. It holds a backup battery.',{label:'MPU'}),
c('pls','boards','PLS/AUX board',[4,34],'Handles sync, tally and other extra signals. Switches S6, S7 and S8 on it set how the red, green and yellow tally inputs work.',{label:'PLS AUX',pos:[['MAKE','The tally input is a contact closure (factory setting)'],['POWER','The tally input is a voltage']]}),
c('call','right','CALL switch',5,'Lights the red tally lights on the camera and the control panel while you press it. Equipment with a buzzer also sounds.',{label:'CALL'}),
c('init','right','INIT/PM switch',5,'Shows information on the picture monitor, such as the diagnosis, and goes to the next page.',{label:'INIT/PM',try:[['Press','diag']]}),
c('phone','right','PHONE volume knob',[5,10],'Sets the volume of the headset.',{label:'INCOM',warn:'Turn it to the lowest level before you connect a headset. A high level can damage your hearing.'}),
c('prv','right','PRV/COM switch',5,'Chooses who you talk to.',{label:'PRV, COM',pos:[['PRV','Only the camera operator'],['COM','Everyone on the intercom']]}),
c('mic','right','MIC switch',5,'Turns the headset microphone on or off each time you press it.',{label:'MIC',use:'The ON/OFF light beside it is lit when the microphone is on.',go:'5-6-13'}),
c('micl','right','Microphone ON/OFF light',5,'Lit when the headset microphone is on.',{label:'ON/OFF'}),
c('menu','right','MENU knob',[5,20,21],'Opens and works the base station menu on the picture monitor.',{label:'MENU',use:'Set the switch below it to OPE, then hold the knob for 3 seconds. Turn to move the cursor and press to choose.',pos:[['Hold 3 seconds','Opens the menu'],['Turn','Moves the cursor or changes a value'],['Press','Confirms']],try:[['Hold 3 s','main'],['Turn left','up'],['Turn right','down'],['Press','set']]}),
c('lock','right','OPE/LOCK switch',[5,20,21],'Allows or blocks use of the menu knob.',{label:'OPE, LOCK',pos:[['OPE','The menu knob works'],['LOCK','The menu closes and the knob is blocked']],try:[['LOCK','exit']]}),
c('pwrl','right','POWER lights',[5,11],'Show power to the camera (CAM) and to the base station (BS).',{label:'POWER',pos:[['Green','Power is on'],['CAM red','No camera is connected, or the camera is off']]}),
c('head','right','Intercom headset connector',5,'For an intercom headset. The type of connector depends on the region and the order.',{use:'Set the type of microphone in SYSTEM SETTINGS (2/2), INTERCOM SETTING.',go:'5-6-13'}),
c('main','right','Main power switch',[5,11,10],'Turns the base station and the camera on or off.',{pos:[['ON','Power for the base station and the camera'],['OFF','Both off']],warn:'Keep it off while you connect cables.'}),
c('fcam','right','Camera power fuse',[5,43],'Protects the power that goes to the camera.',{label:'CAM AC400V T5A',spec:[['Fuse','400 V, T5A (slow)']],use:'Turn the power off. Push the holder with a flat screwdriver and turn it counterclockwise.'}),
c('fbs','right','Base station fuse',[5,43],'Protects the mains input of the base station.',{label:'BS AC250V T10A',spec:[['Fuse','250 V, T10A (slow)']],use:'Turn the power off. Push the holder with a flat screwdriver and turn it counterclockwise.'}),
c('cam','rpower','CAMERA connector',[6,13,14,40],'One cable to the camera carries power, pictures and control data.',{spec:[['Contacts','2 fiber, 2 control, 2 power'],['Types','3K series or OPS series']],use:'Clean the fiber ends regularly if you often connect and disconnect the cable.',warn:'The two ends of the cable differ: one plug and one jack. Do not force or sharply bend the cable.'}),
c('fan','rpower','Rear fan',6,'Cools the inside of the base station.'),
c('ac','rpower','AC power input',[6,11,44],'Mains power, 100 to 120 V or 220 to 240 V.',{spec:[['Power use','100 VA for the base station alone']],use:'Connect the cable with the main power switch off.'}),
c('g12','rvideo','12G SDI outputs 1 to 4',[6,44],'Send 4K or HD video. One cable carries 4K, or four cables together do.',{label:'12G/3G/HD-SDI Quad OUTPUT',m:['4k'],spec:[BNC,['Signals','12G, 3G, HD-SDI']],go:'4-3-3'}),
c('gbe','rvideo','Gigabit Ethernet connector',[6,1],'Network connection for gigabit Ethernet. With the UHK-X700 the base station can carry network data to and from the camera.',{label:'GbE TRK',m:['4k'],spec:[['Connector','RJ45']]}),
c('optslot','rvideo','Option slot',[6,1],'Place for an optional board with 12G-SDI outputs or a video over network connection.',{m:['hd']}),
c('out14','rvideo','SDI outputs 1 to 4',[6,44],'Main outputs. They send HD, or 4K spread over all four cables.',{label:'3G/HD-SDI Quad OUTPUT',spec:[BNC,['Signals','3G, HD-SDI']],go:'4-4-0'}),
c('ref','rvideo','REFERENCE connectors',[6,8],'Input for the external sync signal. The second connector passes it on to the next unit.',{label:'REFERENCE',spec:[BNC,['Signals','HD tri-level sync or SD black burst']],warn:'Put a 75 ohm terminator on the last unit in the chain.'}),
c('out57','rvideo','SDI outputs 5 to 7',[6,44],'HD outputs. The menu chooses main picture, picture monitor or HD trunk for each.',{label:'5, 6, 7',spec:[BNC,['Signals','3G, HD-SDI']],go:'4-6-0'}),
c('mon','rvideo','Picture monitor output 8/MON',[6,20],'Shows the picture with the menu or the diagnosis on top. Connect a monitor here to use the menu.',{label:'8/MON',spec:[BNC],go:'4-7-0'}),
c('aes','rvideo','AES/SYNC OUT connector',[6,8],'Sends digital audio from the camera microphones, or a sync signal for other equipment. The menu chooses.',{label:'AES/SYNC OUT',spec:[BNC],go:'4-9-0'}),
c('lan','rvideo','LAN connector',6,'Connects a network control panel through a network switch.',{label:'LAN',spec:[['Connector','RJ45']],go:'6-0-3-0'}),
c('ret','rvideo','Return inputs 1 to 4',[6,30],'Return pictures for the camera operator.',{label:'3G/HD-SDI RETURN INPUT',spec:[BNC,['Signals','3G, HD-SDI, recognised by itself']],use:'With ACTIVE-THROUGH on, 1 and 3 are inputs, and 2 and 4 pass them on.',warn:'The pass-on outputs only work while the base station is on.',go:'5-2-0'}),
c('qtv','rvideo','HD QTV inputs 1 and 2',6,'Teleprompter picture for the camera. The second connector can pass on the first.',{label:'HD QTV IN',spec:[BNC,['Signal','HD-SDI']]}),
c('rem','rlow','REMOTE connector',[6,17],'Outside control of the microphone level of the camera.',{label:'REMOTE',spec:[['Connector','15-pin D-sub, female'],['Steps','+4 to -60 dB']],go:'5-5-0'}),
c('com','rlow','COMMUNICATION connector',[6,15],'Intercom, programme sound and tally signals.',{label:'COMMUNICATION',spec:[['Connector','25-pin D-sub, female'],['Intercom','Engineers and producers, in and out'],['Programme sound','3 inputs'],['Tally','Red, green and yellow inputs']]}),
c('leds','rlow','Slot marks',6,'Four small marks on each rear board. The manual draws them but does not explain them.'),
c('if','rctl','I/F connector',[6,19],'Second data line to the camera, outside control of the headset microphone, preview switch and more.',{label:'I/F',spec:[['Contacts','12, female']]}),
c('tout','rctl','TALLY OUT connector',[6,16],'Tally signals for other equipment.',{label:'TALLY OUT',spec:[['Contacts','5: red, yellow or common, ground, green, +12 V']],go:'6-9-0'}),
c('ocp','rctl','OCP connector',[6,18,13],'Connects a control panel for the camera and gives it power.',{label:'OCP',spec:[['Contacts','8, female'],['Cable','Up to 300 m when the panel has its own power']]}),
c('trk','rctl','DATA TRUNK connector',[6,16],'First data line (RS-422) to and from the camera.',{label:'DATA TRK-1',spec:[['Connector','9-pin D-sub, female']]}),
c('aud','rctl','AUDIO OUT connectors 1 and 2',[6,14],'Analog sound from microphone inputs 1 and 2 of the camera.',{label:'AUDIO OUT',spec:[['Connector','3-pin XLR, male or female by version']],go:'5-4-8'})
];
const pg=v=>c0=>({...c0,p:v=='4k'?c0.p:c0.p.map(n=>n-1)}),fix={slot:3,m4k:4,mhd:4};
const menus=v=>{const root=BSX_MENU(v);return {frame:'menu.html?m='+v,intro:'The manual pictures two screens, the main menu and the diagnosis page, and both work here. It lists all other settings in tables without showing their screens, so those are plain lists here.',tabs:TreeTabs(root)}};
const man=(v,name,date,size)=>({url:BSX_MANUAL[v],name,date,size,offset:12,note:`Page links open the PDF on the maker's site; it is about ${size}.`});
/* The two menus differ in a few places, so "go" is looked up by name for the HD version. */
const goHD={'4-0-0':null,'4-3-3':null,'4-4-0':'4-3-0','4-6-0':'4-5-0','4-7-0':'4-6-0','4-9-0':'4-8-0'};
const ctl=v=>C.filter(x=>!x.m||x.m.includes(v)).map(({m,...x})=>pg(v)(v=='hd'&&x.go in goHD?{...x,go:goHD[x.go]||undefined}:x));
let DOOR;
/* jobs, each with steps from the manual; printed pages of the 4K manual, the HD manual is one page lower */
const tasks=v=>[
{n:'Open the base station menu',say:'settings, setup, instellingen',steps:['Connect a monitor to the 8/MON output.','Set the switch below the MENU knob to OPE.','Hold the MENU knob for about 3 seconds.','Turn the knob to choose and press it to confirm.'],c:['mon','lock','menu'],p:[20,21]},
{n:'Turn on the base station and the camera',say:'power on, start, aanzetten',steps:['Connect the AC cable with the main power switch off.','Connect the camera cable to the CAMERA connector and to the camera.','Set the main power switch to ON.','Check that the NORMAL light is green and that the CAM power light turns from red to green.'],c:['ac','cam','main','normal','pwrl'],p:[11]},
{n:'Go back to the factory settings',say:'reset, initialize, fabrieksinstellingen',steps:['Choose PRESET FILE LOAD in the menu.','Set FILE SELECT to FACTORY.','Set LOAD START to START. This deletes the settings in use, video phase included.'],go:'2-0',p:[39]},
{n:'Fix a yellow or red optical level light',say:'fiber dirty, weak signal, opt rx level, no light',steps:['Clean the fiber connector on the unit or at the end of the cable.'],c:['opt','cam'],p:[38,40]},
{n:'Fix a red OPEN light',say:'camera cable broken, no camera, kabel',steps:['Check that the camera cable is properly connected.','Check the cable for a break. Replace it if it is broken.'],c:['open','cam'],p:[38]},
{n:'Fix a red SHORT light',say:'camera cable wet, water',steps:['Check the camera cable for damage and the connectors for water.','Dry a wet connector, then clean the fiber connector.'],c:['short','cam'],p:[38]},
{n:'Fix a FAN or TEMP alarm',say:'too hot, overheating, noise, te warm',steps:['Stop using the base station.','FAN: check the fan. DIAGNOSIS in the menu shows the state of each fan.','TEMP: check that the openings at the front and rear are not blocked or dusty, and that it does not stand in direct sunlight.'],c:['fanl','temp','vent'],go:'1-3-0',p:[38]},
{n:'Use an extra power supply for a long camera cable',say:'long distance, fiber single mode, 10 km',steps:['Set the outside power supply to +12 V (11 to 17 V) with its output off, and set the camera POWER switch to OFF.','Connect the supply to DC IN on the camera.','Turn on the base station and turn on FIBER SINGLE MODE in its menu.','Turn on the camera power switch on the base station, then the outside supply.','Set the camera POWER switch to EXT. In the engineer menu of the camera, turn on FIBER SINGLE MODE CONT.'],p:[12]},
].map(t=>({...t,m:[v],p:t.p.map(n=>v=='4k'?n:n-1)}));
Guide({tasks:[...tasks('4k'),...tasks('hd')],
title:'Ikegami BSX-100',maker:'Ikegami',example:'tally',
intro:'Base station that gives a camera power over its fiber cable and connects it to the rest of the studio.',
manual:man('4k','BSX-100 (4K Standard) Operation Manual (PDF)','April 2021, 1st edition','4.9 MB'),
sources:[{n:'BSX-100 (HD Standard) Operation Manual, 2012 VER1',url:BSX_MANUAL.hd},{n:'BSX-100 (4K Standard) Operation Manual, April 2021',url:BSX_MANUAL['4k']},{n:'Ikegami BSX-100 product page (colours and connector types)',url:'https://www.ikegami.com/broadcast/product/detail/776/'}],
models:[{id:'4k',n:'4K standard',over:{controls:ctl('4k'),menus:menus('4k')}},{id:'hd',n:'HD standard',over:{controls:ctl('hd'),menus:menus('hd'),manual:man('hd','BSX-100 (HD Standard) Operation Manual (PDF)','2012 VER1','3.9 MB')}}],
dist:26,center:[0,0,0],floor:-2.4,
views:{start:{n:'Overview',az:-32,el:24,d:31,t:[0,-1,0]},front:{n:'Front',az:0,el:3,d:20,t:[0,0,0]},left:{n:'Status lights',az:0,el:3,d:12,t:[-1.4,.7,6],open:0},right:{n:'Front controls',az:0,el:3,d:10,t:[2.8,0,6]},boards:{n:'Boards',az:14,el:8,d:16,t:[-1.4,0,5],open:1},top:{n:'Top',az:0,el:62,d:29,t:[0,-1,0]},rear:{n:'Rear',az:180,el:3,d:20,t:[0,0,0]},rvideo:{n:'Video connectors',az:180,el:3,d:11,t:[0,.3,-7]},rctl:{n:'Control connectors',az:180,el:3,d:10,t:[-3.2,0,-7]}},
groups:[{id:'front',n:'Front: status',zoom:9,open:0},{id:'right',n:'Front: controls',zoom:8},{id:'boards',n:'Behind the front cover',zoom:13,open:1},{id:'rpower',n:'Rear: camera and power',zoom:9},{id:'rvideo',n:'Rear: video and network',zoom:9},{id:'rctl',n:'Rear: control and audio',zoom:8},{id:'rlow',n:'Rear: remote and communication',zoom:9}],
controls:C.map(({m,...x})=>x),
menus:menus('4k'),
door:{open:'Open front cover',close:'Close front cover',set:t=>DOOR?.(t)},
unsure:['Depth and colour of the boards behind the front cover. The manual shows them only from the front.','The underside. A third foot-like part under the rear in the side drawing is left out, because no drawing shows where it sits.','Headset connector: drawn as the 5-pin XLR in Ikegami\'s photos. Audio outputs: drawn as the female version. Yours may differ.'],
gaps:['The manual pictures only the main menu and the diagnosis page. No other menu screen is drawn here: the settings are listed from the manual\'s tables. The lights and the ID display are drawn off, because what they show depends on your set-up.','The model is built in millimetres from the dimension drawings at the end of the manual: 216 x 123.6 x 407.2 mm. The front, rear and top were laid over those drawings to check them.','On the real unit the front cover comes off and stays joined by a cable. The model swings it aside so you can see the boards.','Contacts in the CAMERA, I/F, TALLY OUT and OCP connectors follow the manual\'s drawings; CAMERA is the 3K series type.','The protective caps, the power cord clamp and the maker logo in the photos are left off.'],
build(k,v){DOOR=BSX_BODY(k,v)}
});
}

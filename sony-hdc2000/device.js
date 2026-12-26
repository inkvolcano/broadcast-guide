/* Sony HDC-2000. Source: HD Color Camera HDC2000 Operation Manual, 1st edition (revised 5). Printed page = PDF page. */
{
const JN=['jn'],CE=['ce'],RET='When you press it again, the camera picture comes back.',OO=n=>[['ON',`sw:${n}:1`],['OFF',`sw:${n}:0`]],BNC=['Connector','BNC'];
const controls=[
/* control panel, video side */
{id:'power',n:'POWER indicator',label:'POWER',g:'panel',what:'Shows how the camera is powered.',pos:[['Green','The camera has power'],['Red','The camera is fed, but CAM PW on the remote panel or master setup unit is off'],['Yellow','The camera has power, but VF PW on the remote panel is off, so the viewfinder has none'],['Off','No power reaches the camera']],p:8,k:'light led'},
{id:'rgb',n:'R, G and B buttons',label:'R / G / B',g:'panel',what:'Choose which signal goes to the viewfinder. You can press them alone or together.',pos:[['One button','That signal'],['Two buttons','The two signals mixed'],['All three','The Y signal'],['None','Colour on a colour viewfinder, Y on a black and white one']],use:'A monitor on TEST OUT follows these buttons too, always in black and white. With VF OUT SW at FOCUS POSITION METER, they store focus marks 1, 2 and 3 instead.',p:[8,18,38],k:'video signal select viewfinder',try:[['Only R','sw:Video select:1'],['All three','sw:Video select:4'],['None','sw:Video select:0']],go:'12|0'},
...[1,2,3].flatMap(i=>[
{id:'ret'+i,n:`RET ${i} button`,label:'RET '+i,g:'panel',what:`Shows return video in the viewfinder: the picture you chose with the RET ${i} knob.`,use:RET+(i<3?' On the RETURN menu page you can make RET 1 and RET 2 together work as RET 3.':''),warn:'If you press more than one, RET 1 goes before RET 2, and RET 2 before RET 3.',p:10,k:'return video',go:'15|'+(i<3?3:2)},
{id:'retk'+i,n:`RET ${i} knob`,label:'1 / 2 / 3 / 4',g:'panel',what:`Chooses which of the four return pictures from the control unit the RET ${i} button shows.`,use:i==1?'The signal on TEST OUT switches with it.':'',p:[9,10],k:'return video select',go:'15|'+(i-1)}]),
{id:'usb',n:'USB connector',g:'panel',what:'Takes a USB drive for saving and loading camera settings. It is behind this cover.',spec:[['Type','USB 2.0 Type A'],['Format','FAT16 or FAT32']],warn:'USB drives that Sony does not recommend may not be recognised.',p:[8,57,58],go:'F01|1'},
{id:'filterlocal',n:'FILTER LOCAL button',label:'FILTER LOCAL',g:'panel',what:'Lets you choose filters on the camera. While it is lit, the ND and CC knobs work.',use:'Press it again to give the filters back to the remote panel or master setup unit.',p:8,k:'nd cc filter'},
{id:'nd',n:'ND knob',label:'ND, 1 to 5',g:'panel',what:'Chooses a grey filter that lets less light through.',pos:[['1','Clear'],['2','1/4 ND'],['3','1/8 ND'],['4','1/16 ND'],['5','1/64 ND']],use:'Works only while FILTER LOCAL is lit.',p:8,k:'neutral density filter',try:[['Show filter 3','sw:ND:2'],['Show filter 1','sw:ND:0']]},
{id:'cc',n:'CC knob',label:'CC, A to E',g:'panel',what:'Chooses a colour temperature filter for the light you work in.',pos:[['A','Cross filter'],['B','3200K (clear)'],['C','4300K'],['D','6300K'],['E','8000K']],use:'Works only while FILTER LOCAL is lit.',p:8,k:'colour temperature conversion filter cross star daylight',try:[['Show filter D','sw:CC:3'],['Show filter B','sw:CC:1']]},
{id:'ext',n:'EXT button',label:'EXT',g:'panel',what:'Turns the lens extender on or off.',p:9,k:'extender'},
{id:'assign',n:'ASSIGN button',label:'ASSIGN',g:'panel',what:'Does whatever you choose in the menu, such as 5600K or the digital extender.',use:'It is OFF from the factory. Set it with ASSIGNABLE on the SWITCH ASSIGN1 page.',p:[9,38],k:'assignable switch',go:'13|0'},
{id:'backtally',n:'Back tally lamp',g:'panel',what:'Shows the operator when the camera is on air.',pos:[['Red','A red tally signal arrives'],['Green','A green tally signal arrives'],['Left red, right green','Both arrive at the same time']],use:'It can also show the camera number that you choose in the menu. The 1 on the model is only an example.',p:9,k:'red light on air number',go:'M09|5'},
{id:'uptallysw',n:'UP TALLY switch',label:'UP TALLY',g:'panel',what:'Sets whether the up tally lamp and the tally lamp of the lens light when a red tally signal arrives.',pos:[['ON','The lamps can light'],['OFF','The lamps stay dark']],p:9,k:'red light on air'},
{id:'call',n:'CALL button',label:'CALL',g:'panel',what:'Calls the person at the control unit, master setup unit or remote panel.',use:'It lights up when someone there calls you.',p:9},
/* viewfinder controls */
{id:'display',n:'DISPLAY switch',label:'DISPLAY',g:'vfc',what:'Chooses which text appears in the viewfinder.',pos:[['ON','Settings and status'],['OFF','No status text'],['MENU','The camera menus']],use:'Hold the MENU SELECT switch at ENTER while you go from OFF to MENU, and TOP appears. From there you can reach every menu.',p:[9,21],try:[['ON','display'],['OFF','off'],['MENU','menu']]},
{id:'menusel',n:'MENU SELECT knob',label:'MENU SELECT',g:'vfc',what:'Turn it to move through the menus or to change a value.',use:'Turn it fast to change values fast.',p:[9,21,23],k:'menu',try:[['Open the menu','menu']]},
{id:'menuselsw',n:'MENU SELECT switch',label:'CANCEL / ENTER',g:'vfc',what:'Confirms or cancels what you do in the menus.',pos:[['ENTER','Opens the page or item, or saves the value. Hold it for 3 seconds to return an item to its standard value'],['CANCEL','Undoes a value, or goes back to the previous menu']],use:'With no menu open and no control unit connected, ENTER lets you change the ECS frequency when the shutter is in ECS mode. In other modes it adjusts VF DETAIL. With DISPLAY at ON, CANCEL shows the status screen.',p:[9,21,23],k:'menu enter status',try:[['Show the status screen','status']]},
{id:'marker',n:'MARKER switch',label:'MARKER',g:'vfc',what:'Shows or hides the markers in the viewfinder.',use:'Choose which markers appear on the VF MARKER page.',p:9,k:'safety zone centre marker',try:OO('MARKER'),go:'03|0'},
{id:'sizemarker',n:'SCREEN SIZE MARKER switch',label:'SCREEN SIZE MARKER',g:'vfc',what:'Shows where another picture shape, such as 4:3, would end.',pos:[['ON, upper','The picture outside that shape goes darker'],['ON, middle','White lines mark the shape'],['OFF','No marker']],use:'Choose the shape with ASPECT on the VF MARKER page.',p:9,k:'aspect ratio 4:3 14:9 mask',go:'03|5'},
{id:'mixvf',n:'MIX VF switch',label:'MIX VF',g:'vfc',what:'Mixes return video with the camera picture in the viewfinder.',use:'With this ON, press RET 1 or RET 2 to see the mix.',p:9,k:'return video overlay',try:OO('MIX VF'),go:'12|1'},
{id:'vfdetail',n:'VF DETAIL control',label:'VF DETAIL',g:'vfc',what:'Sets how strongly edges are sharpened in the viewfinder.',use:'It does not change the output of the camera.',p:[9,16],k:'peaking focus sharpness',go:'04|0'},
{id:'colordetail',n:'COLOR DETAIL switch',label:'COLOR DETAIL',g:'vfc',what:'Gives the sharp edges in the viewfinder a colour, so focus is easier to see.',p:[9,16],k:'peaking focus',try:OO('COLOR DETAIL'),go:'04|6'},
{id:'zoomlink',n:'ZOOM LINK switch',label:'ZOOM LINK',g:'vfc',what:'Lets the viewfinder detail level follow the zoom.',use:'The menu sets the level at full wide.',p:[9,16],k:'peaking focus',try:OO('ZOOM LINK'),go:'04|5'},
{id:'focusbar',n:'FOCUS ASSIST BAR switch',label:'FOCUS ASSIST BAR',g:'vfc',what:'Shows or hides the focus indicator in the viewfinder.',use:'Focus is best where the indicator is highest.',p:[9,16],k:'focus help level indicator',try:OO('FOCUS ASSIST BAR'),go:'07|0'},
{id:'vfassign',n:'VF ASSIGN button',label:'VF ASSIGN',g:'vfc',what:'Runs a function of the viewfinder, such as its magnifier, on a model like the HDVF-EL70.',use:'You choose the function in the menu.',p:[4,9],k:'viewfinder zoom magnify',go:'13|1'},
/* cursor */
{id:'on',n:'ON button',label:'ON',g:'cursor',what:'Shows the box cursor in the viewfinder. The button lights up. Press it again to hide the box.',use:'It can also switch to the cross cursor.',p:10,try:[['Box on','sw:CURSOR box ON:1'],['Box off','sw:CURSOR box ON:0']],go:'10|0'},
{id:'hposi',n:'H-POSI control',label:'H-POSI',g:'cursor',what:'Moves the box cursor left or right.',warn:'Does nothing while one of the CURSOR 1, 2 or 3 buttons is lit.',p:[9,10],k:'horizontal position'},
{id:'vposi',n:'V-POSI control',label:'V-POSI',g:'cursor',what:'Moves the box cursor up or down.',warn:'Does nothing while one of the CURSOR 1, 2 or 3 buttons is lit.',p:[9,10],k:'vertical position'},
{id:'width',n:'WIDTH control',label:'WIDTH',g:'cursor',what:'Makes the box cursor wider or narrower.',warn:'Does nothing while one of the CURSOR 1, 2 or 3 buttons is lit.',p:[9,10]},
{id:'height',n:'HEIGHT control',label:'HEIGHT',g:'cursor',what:'Makes the box cursor higher or lower.',warn:'Does nothing while one of the CURSOR 1, 2 or 3 buttons is lit.',p:[9,10]},
{id:'store',n:'STORE button',label:'STORE',g:'cursor',what:'Stores the size and place of the box cursor in memory.',warn:'Nothing is stored while the ON button is not lit. The cross cursor cannot be stored.',p:10},
{id:'cursormem',n:'CURSOR 1, 2 and 3 buttons',label:'CURSOR 1 / 2 / 3',g:'cursor',what:'Keep three box cursors in memory. Press one to show that box.',p:9,k:'cursor memory',go:'10|7'},
/* intercom */
{id:'intercom1',n:'INTERCOM 1 connector',label:'INTERCOM 1',g:'inter',what:'Takes a headset for talking to the crew.',spec:[['Connector','XLR 5-pin, female']],use:'It still works on the engineer line when the control unit switches the camera off and POWER is red. Match your headset on the HEADSET MIC page.',p:[10,11,40,58],go:'16|0'},
{id:'intercom2',n:'INTERCOM 2 connector',label:'INTERCOM 2',g:'inter',what:'Takes a second headset.',spec:[['Connector','XLR 5-pin, female']],use:'Match your headset on the HEADSET MIC page.',p:[10,11,40,58],go:'16|4'},
...[1,2].flatMap(i=>[
{id:'line'+i,n:`ENG/PROD switch, intercom ${i}`,label:'ENG / PROD',g:'inter',m:JN,what:`Chooses the line for intercom ${i}.`,pos:[['ENG','Engineer line'],['PROD','Producer line']],p:10,k:'producer engineer'},
{id:'levelmic'+i,n:`MIC switch, intercom ${i}`,label:'PTT / OFF / ON',g:'inter',m:JN,what:`Turns the headset microphone of intercom ${i} on or off.`,pos:[['PTT','On while you hold the switch there'],['OFF','Off'],['ON','On']],p:10,k:'push to talk'},
{id:'incomlevel'+i,n:`INTERCOM control, intercom ${i}`,label:'INTERCOM',g:'inter',m:JN,what:`Volume of intercom ${i}.`,p:10},
{id:'pgm1-'+i,n:`PGM1 control, intercom ${i}`,label:'PGM1',g:'inter',m:JN,what:`Volume of program sound 1 in intercom ${i}.`,p:10},
{id:'pgm2-'+i,n:`PGM2 control, intercom ${i}`,label:'PGM2',g:'inter',m:JN,what:`Volume of program sound 2 in intercom ${i}.`,p:10},
{id:'micline'+i,n:`MIC${i} switch`,label:'MIC'+i,g:'inter',m:CE,what:`Chooses who hears you on intercom ${i}.`,pos:[['ENG','The engineer line'],['OFF','Microphone off'],['PROD','The producer line']],p:11}]),
{id:'eng',n:'ENG control',label:'ENG',g:'inter',m:CE,what:'Volume of the engineer line.',p:11},
{id:'prod',n:'PROD control',label:'PROD',g:'inter',m:CE,what:'Volume of the producer line.',p:11},
{id:'pgm1',n:'PGM1 control',label:'PGM1',g:'inter',m:CE,what:'Volume of program sound 1.',p:11},
{id:'trackerlevel',n:'TRACKER control',label:'TRACKER',g:'inter',m:CE,what:'Volume of the TRACKER connector, when you use that connector for intercom.',p:11},
{id:'pgm2',n:'PGM2 control',label:'PGM2',g:'inter',m:CE,what:'Volume of program sound 2.',p:11},
/* outputs */
{id:'sdi1',n:'SDI 1 connector',label:'SDI 1',g:'out',what:'Digital video output: 3G-SDI, HD-SDI or HD prompter.',spec:[BNC],use:'Choose the signal on the SDI OUT page.',warn:'With CAM MODE at 4K/HDR MODE it sends out only the HD prompter picture.',p:[7,20,50],go:'M12|0'},
{id:'sdi2',n:'SDI 2 connector',label:'SDI 2',g:'out',what:'HD-SDI output, or the input for an HD trunk signal.',spec:[BNC],use:'Without a control unit it can also take in an HD-SDI return picture. You see it in the viewfinder when RET is at 1.',warn:'It does not work with CAM MODE at 4K/HDR MODE.',p:[7,20,50],go:'M12|1'},
{id:'sdimoni',n:'SDI MONI connector',label:'SDI MONI',g:'out',what:'HD-SDI or SD-SDI output for a monitor.',spec:[BNC],use:'From the factory it shows the viewfinder picture. Choose the camera picture or return video on the SDI OUT page.',p:[7,19,50],go:'M12|3'},
{id:'testout',n:'TEST OUT connector',label:'TEST OUT',g:'out',what:'Analog output: VBS video, a picture close to the viewfinder signal, HD sync or SD sync.',spec:[['Connector','BNC, 1 Vp-p, 75 ohms']],use:'Choose the signal on the TEST OUT page.',p:[7,19,50,58],go:'M11|0'},
{id:'nettrunk',n:'NETWORK TRUNK connector',label:'NETWORK TRUNK',g:'out',what:'Connects a network device to the NETWORK TRUNK connector of the control unit.',spec:[['Connector','RJ-45, 8-pin'],['Speed','Up to 1 Gbps, depending on the video format']],use:'It is behind this cover. The model keeps the cover closed, because the manual does not draw the socket.',warn:'Jumbo frames do not work.',p:[4,7,58],k:'lan ethernet',go:'M13|3'},
{id:'prompter1',n:'PROMPTER 1 connector',label:'PROMPTER 1',g:'out',what:'Sends out the prompter picture that goes into the control unit.',spec:[['Connector','BNC, 1 Vp-p, 75 ohms']],use:'Without a control unit it is the genlock input. With a control unit that has two prompter inputs, this is prompter 1.',p:[7,50,58],k:'genlock sync autocue',go:'M14|1'},
{id:'prompter2',n:'PROMPTER 2 connector',label:'PROMPTER 2',g:'out',what:'Sends out the second prompter picture.',spec:[['Connector','BNC, 1 Vp-p, 75 ohms']],use:'Without a control unit it is the input for a VBS return picture.',warn:'Works only with a control unit that has a PROMPTER 2 input.',p:[7,58],k:'autocue return'},
{id:'remote',n:'REMOTE connector',label:'REMOTE',g:'out',what:'Takes a remote panel or master setup unit directly, with a CCA cable.',spec:[['Connector','8-pin']],warn:'Do not connect anything here while the camera is connected to a control unit.',p:7,k:'rcp msu rm'},
{id:'crane',n:'CRANE connector',label:'CRANE',g:'out',what:'Links the viewfinder signal or external data to outside equipment.',spec:[['Connector','12-pin']],p:7},
{id:'tracker',n:'TRACKER connector',label:'TRACKER',g:'out',what:'Lets the camera operator talk with the tracker, and links intercom 1 and 2.',spec:[['Connector','10-pin']],use:'It also carries the up tally signal and program sound.',p:[7,41],go:'19|0'},
{id:'retctrl',n:'RET CONTROL connector',label:'RET CONTROL',g:'out',what:'Takes a CAC-6 return video selector.',spec:[['Connector','6-pin']],use:'You can choose what each pin does on the EXT SWITCH page.',p:[7,39],go:'14|0'},
{id:'dcout',n:'DC OUT connector',label:'DC OUT',g:'out',what:'Powers the script light of a BKP-7911 script holder.',spec:[['Connector','4-pin'],['Output','10.5 to 17 V, up to 1.5 A']],warn:'The current can be less, depending on the load and the input.',p:[7,58]},
/* audio, power and camera cable */
...[1,2].flatMap(i=>[
{id:'audio'+i,n:`AUDIO IN ${i} connector`,label:'AUDIO IN '+i,g:'aud',what:`Takes a microphone or line signal${i==2?', or digital audio':''}.`,spec:[['Connector','XLR 3-pin, female'],['Microphone','-60 dBu, can be set up to -20 dBu'],['Line','0 dBu']],p:[7,58],k:'sound xlr'},
{id:`aud${i}sw`,n:`AUDIO IN ${i} switch`,label:i==1?'MIC / LINE':'MIC / LINE / AES/EBU',g:'aud',what:`Tells the camera what is connected to AUDIO IN ${i}.`,pos:i==1?[['MIC','A microphone'],['LINE','Line level, 0 dBu']]:[['MIC','A microphone'],['LINE','Line level, 0 dBu'],['AES/EBU','Digital audio, in sync with the camera']],p:6}]),
{id:'micpower',n:'Microphone power switches',label:'+48V / OFF',g:'aud',what:'Send 48 V power to a microphone on AUDIO IN 1 or 2. Each connector has its own switch.',pos:[['+48V','Power on'],['OFF','No power'],['Uppermost position','No function, no power']],p:6,k:'phantom'},
{id:'dcin',n:'DC IN connector',label:'DC IN',g:'aud',what:'Powers the camera when no control unit is connected.',spec:[['Connector','XLR 4-pin'],['Input','10.5 to 17 V DC']],warn:'Without a control unit the camera passes on at most 6.5 A. Check what the connected devices use.',p:[7,58],k:'battery power supply'},
{id:'ccu',n:'CCU connector',g:'aud',what:'The main cable to an HDCU2000 or HDCU2500 control unit. It carries pictures, sound, control and power.',spec:[['Connector','Optical and electrical multi-connector']],p:[7,58],k:'fibre fiber camera cable'},
/* front */
{id:'mount',n:'Lens mount',g:'front',what:'The light enters the camera here. The lens itself hangs on the projection above and locks at the bottom.',spec:[['Sensor','Three 2/3-type progressive CCDs, 1920 x 1080']],warn:'Some lenses have a pin on their mount. Remove that pin before you attach the lens. If it cannot be removed, ask Sony.',p:[6,13,58]},
{id:'projection',n:'Lens projection',g:'front',what:'The lens hangs on this bar. Hook the edge of the lens over it.',use:'Use a hanger-mount lens that Sony recommends.',p:13,k:'hook hanger'},
{id:'notch',n:'U-shaped notch',g:'front',what:'Line up the pin of the lens with this notch when you attach the lens.',p:13},
{id:'lenslock',n:'Lens lock',g:'front',what:'Locks the bottom of the lens to the camera.',pos:[['Upright','Lens locked'],['Flat','You can attach or remove the lens']],p:[6,13]},
{id:'lockknob',n:'Lens-lock knob',g:'front',what:'Turns and tightens the lens lock.',pos:[['Clockwise','Locks the lens'],['Counterclockwise','Frees the lens']],warn:'Fix the pan and tilt locks of the tripod before you attach or remove a lens.',p:[6,13]},
{id:'lensconn',n:'Lens connector',g:'front',what:'Links the camera and the lens.',spec:[['Connector','36-pin']],p:58},
/* body */
{id:'uptally',n:'Up tally lamp',g:'body',what:'Lights when the camera receives a red tally signal, so everyone can see it is on air.',use:'When someone presses CALL on the remote panel, it changes: off if it was lit, on if it was dark. You can put a supplied number plate on it or choose a number in the menu. The 1 on the model is only an example.',warn:'It stays dark with the UP TALLY switch at OFF.',p:6,k:'red light number',go:'M09|2'},
{id:'numplate',n:'Camera number plate',g:'body',what:'Shows which camera this is. Attach one of the supplied number plates, one on each side.',use:'The 1 on the model is only an example.',p:[6,58]},
{id:'safety',n:'Safety lock',g:'body',what:'Stops the side panel from opening by accident.',use:'Loosen the side panel lock screws first, then slide this towards the lens and open the panel. It locks by itself when you close the panel.',p:6},
{id:'panelscrew',n:'Side panel lock screws',g:'body',what:'Hold the side panel shut, two on each side.',use:'Turn them clockwise until they are tight.',p:6},
{id:'handle',n:'Carrying handle',g:'body',what:'Hold the camera by the handles on both sides when you put it on the tripod.',spec:[['Weight','About 21 kg, without lens and viewfinder']],p:[12,58]},
{id:'clamp',n:'Cable clamps',g:'body',what:'Hold the fibre camera cable. There is one on each side at the front.',p:6},
{id:'bracket',n:'Accessory brackets',g:'body',what:'Hold extras such as the BKP-7911 script holder.',p:7},
{id:'memoclip',n:'Memo clip',g:'body',x:'memo',what:'Holds your notes.',use:'Use the Memo clip button at the top of the model to show it. It covers part of the control panel, so the model starts without it.',p:8,k:'paper script'},
/* viewfinder mount */
{id:'vfconn',n:'VF connector',g:'vfm',what:'Connects to the CAMERA connector of the viewfinder.',spec:[['Connector','D-sub 25-pin']],p:[10,14,58]},
{id:'panplate',n:'Panning base mounting plate',g:'vfm',what:'Holds the viewfinder. Slide the mounting wedge of the viewfinder into the V-shaped recess.',use:'Turn the plate fully to the right first. See "Attach the viewfinder" under How to.',warn:'Pull the viewfinder by its handle to check that it is locked.',p:14,k:'attach viewfinder'},
{id:'panfriction',n:'Pan-friction screw',g:'vfm',what:'Sits under the viewfinder mount. The manual names it but does not explain it.',p:14}
];
const MN={OPERATION:'Operation',PAINT:'Paint',MAINTENANCE:'Maintenance',FILE:'File',DIAGNOSIS:'Diagnosis'};
const MW={OPERATION:['For the camera operator: viewfinder, intercom and switch settings.',22],PAINT:['Fine picture adjustments, made while watching a waveform monitor. Usually a job for a video engineer.',22],MAINTENANCE:['System settings and picture settings that rarely change.',22],FILE:['Saves and loads settings. There are files for the operator, scenes, the reference, lenses, the optical block, the matrix and the box cursor.',[22,52]],DIAGNOSIS:['Shows the condition of the camera. You cannot change settings here.',55]};
const how=(n,what,p,x={})=>({n,what,p,...x});
const tabs=[
{n:'How to',items:[
 how('Open the menu','Move the DISPLAY switch from OFF to MENU. The page you used last appears.',21,{go:'act:menu'}),
 how('Reach every menu (TOP)','Hold the MENU SELECT switch at ENTER while you move DISPLAY from OFF to MENU. "TOP" appears at the top right. Turn the knob to put the arrow on TOP, then push the switch to ENTER. To hide TOP again, do the same with the switch at CANCEL, or turn the power off and on.',21,{go:'act:top'}),
 how('Go to another page','Put the arrow left of the page number and push ENTER. The arrow becomes a flashing "?". Turn the knob to the page you want, then push ENTER again.',22),
 how('Change a setting','Turn the knob to the item and push ENTER, so the "?" flashes. Turn to change the value. Push ENTER to save.',23),
 how('Undo a change','Push the MENU SELECT switch to CANCEL before you push ENTER.',23),
 how('Return an item to standard','With the arrow on the item, hold the switch at ENTER for 3 seconds. If 10 SEC CLEAR is on, holding it for another 10 seconds brings back the factory value.',23),
 how('Type a name','Push ENTER on the item, choose a position, push ENTER, choose a character, push ENTER. INS adds a space, DEL deletes, END saves and ESC restores the old name.',23),
 how('Build your own USER menu','Open TOP, then USER MENU CUSTOMIZE. Pages USER 1 EDIT to USER 19 EDIT start empty and hold up to 10 lines each. Push ENTER on a line, choose INSERT, then pick the page and item to add. MOVE, DELETE and BLANK work the same way.',[23,24,25,26]),
 how('Mount the camera on a tripod','Screw the V-wedge shoe of the tripod to the bottom of the camera with its two screws. Check the pan and tilt locks. Lift the camera on by both handles, then lock it with the stopper on the tripod. If the feet of the camera are in the way, take them off.',12),
 how('Attach the lens','Loosen the lens-lock knob and turn the lens lock flat. Line up the pin of the lens with the notch, hook the edge of the lens over the projection and push the lens against the camera. Turn the lens lock upright and tighten the knob.',13,{warn:'Lock the pan and tilt of the tripod first.'}),
 how('Attach the viewfinder','Turn the mounting plate fully to the right. Hold the viewfinder at a right angle to the control panel and slide its wedge into the V-shaped recess. Push the base in fully, then turn the viewfinder to the position you like.',14,{warn:'Pull the handle of the viewfinder to check that it is locked. It can fall and hurt someone.'}),
 how('Take off the viewfinder','Bring the screen back to its standard position and lock it with the tilt and lift knobs. Turn the viewfinder fully clockwise. The slide-lock knob, the slide position knob and the lever that you use next are on the viewfinder and its base. Follow the drawings on page 15.',[14,15]),
 how('Choose a filter','Press FILTER LOCAL so that it lights up. Choose the ND filter and the CC filter with the two knobs. Press FILTER LOCAL again to give control back to the remote panel.',8),
 how('Store a box cursor','Press ON. Set the box with H-POSI, V-POSI, WIDTH and HEIGHT. Then store it with STORE. The CURSOR 1, 2 and 3 buttons bring the stored boxes back.',[9,10],{go:'10|0'}),
 how('Store a focus mark','Turn on FOCUS POSITION METER, focus on the subject, then store the mark with MKR1 REG. Later, turn focus until the pointer meets the mark.',[17,18],{go:'06|4'}),
 how('Send a picture to a monitor','For HD, set SDI-MONI OUT to MAIN (camera), RET (return) or VF (viewfinder). For SD, choose SD-SDI and pick the picture under DOWN CONVERTER SELECT. For analog, set TEST OUT to VBS.',[19,20],{go:'M12|3',warn:'The viewfinder picture always comes out as 1080i, even when the camera format is 720P.'}),
 how('Send 1080P from the SDI connectors','On the OUTPUT FORMAT page, choose 1080 lines and 59.94P or 50P. On the SDI OUT page, set SDI-1 OUT to 3G-SDI. Or use two cables: MAIN/LINK-A on SDI 1 and MAIN/LINK-B on SDI 2.',20,{go:'M12|0',warn:'This does not work in the 4K/HDR format.'}),
 how('Save settings to USB','Plug a FAT16 or FAT32 drive into the USB connector and use WRITE on the matching FILE page. READ brings the settings back.',[52,57],{go:'F01|1'})]},
{n:'Viewfinder text',what:'What the status texts mean when DISPLAY is at ON, and after you push CANCEL.',p:[20,21],items:[
 how('Z55','Zoom position, from 0 (wide) to 99 (telephoto).',20,{go:'act:display'}),how('EX and D.EXT','EX means a lens extender is in use. D.EXT means the digital extender is in use.',20),
 how('TALK','Your intercom microphone is on.',20),how('5600K','5600K mode is on.',20),how('1A','The number is the ND filter, 1 to 5. The letter is the CC filter, A to E.',20),
 how('0dB and 1/125','Video gain, then the shutter or ECS setting. No shutter text means the shutter is off.',[20,21]),
 how('F5.6','Iris of the lens.',21),how('F255','Focus position, 0 to 255, where 255 is infinity. Only with a lens that sends serial data.',20),how('12.5V','Input voltage.',20),how('DOOR No1','An example of a name you gave to a mark on the focus position meter.',21,{go:'06|7'}),
 how('OPAC','Optical axis compensation is on.',21),how('ASSIGNABLE','On the status screen: what the ASSIGN button does.',21,{go:'act:status'}),
 how('! lines','Settings that differ from what you marked as normal on the "!" IND page.',[21,34],{go:'02|0'}),
 how('OPT LV','Light level on the fibre: at the CCU connector of the camera, and at the CAMERA connector of the control unit. Only correct with an HDCU2000 or HDCU2500.',21,{go:'act:status'})]},
{n:'Error messages',what:'These appear only when the DISPLAY switch is at ON.',p:56,items:[
 how('TEMP WARNING','The camera is too hot inside.',56),how('FAN STOP','The fan is not turning properly.',56),how('SET CORRECT SYSTEM DATE','The clock has not been set. Use the DATE page.',[50,56],{go:'M15|0'}),how('OHB BLOCK NG!','There is a fault in the optical block.',56),
 how('NO USB FLASH DRIVE','You tried to use a USB drive, but none is connected.',56),how('USB FLASH DRIVE ERROR','Something went wrong while using the USB drive.',56),how('FORMAT ERROR!','The USB drive has not been formatted.',56),how('WRITE PROTECTED','The USB drive is write-protected.',56),how('FILE ERROR','The camera could not read a file from the USB drive.',56),how("OTHER MODEL'S FILE",'The file comes from a different, incompatible camera model.',56),how('FILE NOT FOUND','The file is not on the USB drive.',56),
 how('MSU RPN BUSY','Someone tried RPN compensation in the camera menu while an outside device was using it. Ask Sony service.',56),how('VF RPN BUSY','An outside device tried RPN compensation while it was running in the camera menu. Ask Sony service.',56)]},
...Object.keys(MENU).map(m=>({n:MN[m],what:MW[m][0],p:MW[m][1],items:MENU[m].map(g=>({n:g.t,at:`Page ${g.no}${g.u?', also '+g.u+' in the USER menu':''}`,what:g.what,p:g.p,go:g.no+'|0',opts:g.items.map((i,j,a)=>{const o=optText(i),q=x=>x&&optText(x).replace(/ \(factory.*?\)/g,'');return i.n+': '+(o.length>120&&a.slice(0,j).some(x=>q(x)==q(i))?`same choices${i.f[0].d>=0?` (factory ${i.f[0].o[i.f[0].d]})`:''}`:o)}).join('. ')}))}))];
/* ---------- model. Scale: 1 unit = 45 mm. Sizes come from the drawings on p. 60 (442 mm long base, 392, 381 high, 260 and 368 wide, lens axis at 200).
   x = mm behind the front face, h = mm above the base plate, z = mm out from the middle to the side with the outputs (negative: side with the audio inputs). ---------- */
const SC=45,A=Math.PI,mm=m=>m/SC,X=m=>(m-200)/SC,H=m=>m/SC-4,Z=m=>m/SC,LC=200;
function build(k,id){
 const T=k.T,add=k.put,P=k.part,sc=k.scene,M=(c,r,m=.1,o={})=>k.mat(c,{roughness:r,metalness:m,...o});
 const W=id!='b',BODY=W?M('#a7a290',.62,.02):M('#2a2c2e',.7,.05),TRIM=W?M('#989382',.66,.02):M('#232527',.7,.05),PIT=W?M('#7d7a6c',.8,0):M('#17181a',.85,0),BASE=M('#26282b',.7,.08),DARK=M('#101112',.75),SAT=M('#1b1d1f',.5,.2),RUB=M('#0d0e0f',.92,0),BLK=M('#08090a',.6),HOLE=M('#020203',.95,0),LEV=M('#2b2d30',.48,.2),SIL=M('#b4b6b5',.3,.9),DSIL=M('#7a7d7e',.4,.8),GOLD=M('#d6b257',.3,.9),WHT=M('#e4e6e4',.6,0),GLOSS=M('#0c0d0f',.28,.3),KEY=M('#eceae2',.5,0),RED=M('#8f2024',.5,.05);
 const INK=W?'#1c1d1e':'#e2e5e6';
 const YEL='#e0a02a',dim='#e2e5e6';
 const rs=(pts,r0=0,C=T.Shape)=>{/* holes run counterclockwise, or their walls face the wrong way */if(C==T.Path&&pts.reduce((v,p,i)=>{const q=pts[(i+1)%pts.length];return v+p[0]*q[1]-q[0]*p[1]},0)<0)pts=[...pts].reverse();const s=new C,n=pts.length,V=i=>new T.Vector2(pts[(i+n)%n][0],pts[(i+n)%n][1]);for(let i=0;i<n;i++){const p=V(i),a=V(i-1),b=V(i+1),r=Math.min(pts[i][2]??r0,p.distanceTo(a)*.48,p.distanceTo(b)*.48),u=p.clone().add(a.clone().sub(p).setLength(r)),v=p.clone().add(b.clone().sub(p).setLength(r));r?0:(u.copy(p),v.copy(p));i?s.lineTo(u.x,u.y):s.moveTo(u.x,u.y);if(r)s.quadraticCurveTo(p.x,p.y,v.x,v.y)}s.closePath();return s};
 const plane=(o,x,n,par=null)=>{const z=new T.Vector3(...n).normalize(),a=new T.Vector3(...x);a.addScaledVector(z,-a.dot(z)).normalize();const y=z.clone().cross(a),g=k.group(par,...o);g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(a,y,z));return g};
 const tube=(pts,r,m,c)=>k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)),!!c,'catmullrom',.02),pts.length*4,r,8,!!c),m);
 const mesh=(pos,idx,m)=>{const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();const o=k.mesh(g,m.clone());o.material.side=T.DoubleSide;return o};
 /* slab: side outline [x mm, h mm, corner mm] from z0 to z1 mm */
 const slab=(pts,z0,z1,m,b=.04,hole,par=sc)=>{const f=a=>a.map(([x,y,r])=>[X(x),H(y),(r||0)/SC]),s=rs(f(pts));if(hole)(Array.isArray(hole[0][0])?hole:[hole]).forEach(q=>s.holes.push(rs(f(q),0,T.Path)));return add(par,k.ext(s,mm(z1-z0),m,b),0,0,Z(z0))};
 /* loft: solid between rings of [x,h,z] mm with flat faces and closed ends */
 const loft=(R,m,ends=3,par=sc)=>{const v=[],q=(...a)=>a.forEach(p=>v.push(X(p[0]),H(p[1]),Z(p[2]))),n=R[0].length;for(let r=0;r<R.length-1;r++)for(let i=0;i<n;i++){const j=(i+1)%n;q(R[r][i],R[r][j],R[r+1][i]);q(R[r][j],R[r+1][j],R[r+1][i])}
  [R[0],R.at(-1)].forEach((r,e)=>{if(!(ends>>e&1))return;const sx=Math.max(...r.map(p=>p[0]))-Math.min(...r.map(p=>p[0])),sz=Math.max(...r.map(p=>p[2]))-Math.min(...r.map(p=>p[2])),u=sx>sz?0:2;T.ShapeUtils.triangulateShape(r.map(p=>new T.Vector2(p[u],p[1])),[]).forEach(t=>q(...t.map(i=>r[i])))});return add(par,mesh(v,[...Array(v.length/3).keys()],m))};
 const RG=k.face(null,'rear',0,0,0),FF=k.face(null,'front',0,0,0),LF=k.face(null,'left',0,0,0),RS=k.face(null,'right',0,0,0);
 /* fr, barm: outline [out from the lens axis, height, corner] in mm, seen from the front or the rear, carried from x0 to x1 */
 const fr=(pts,x0,x1,m,b=.05,par=FF,hole)=>{const f=a=>a.map(([z,h,r])=>[Z(z),H(h),(r||0)/SC]),s=rs(f(pts));if(hole)s.holes.push(rs(f(hole),0,T.Path));return add(par,k.ext(s,mm(x1-x0),m,b),0,0,-X(x1))};
 /* pr: solid from rings [z mm, [[x,h],...]] with flat faces */
 const pr=(R,m)=>{const v=[],q=(...a)=>a.forEach(p=>v.push(...p)),P=R.map(([z,p])=>p.map(([x,h])=>[X(x),H(h),Z(z)])),n=P[0].length;for(let r=0;r<P.length-1;r++)for(let i=0;i<n;i++){const j=(i+1)%n;q(P[r][i],P[r][j],P[r+1][i]);q(P[r][j],P[r+1][j],P[r+1][i])}for(const r of[P[0],P.at(-1)])T.ShapeUtils.triangulateShape(r.map(p=>new T.Vector2(p[0],p[1])),[]).forEach(t=>q(...t.map(i=>r[i])));return add(sc,mesh(v,[...Array(v.length/3).keys()],m))};
 /* open: wall between rings, without end caps */
 const open=(R,m)=>{const v=[],n=R[0].pts.length,q=(r,i)=>[r.x,...r.pts[i%n]];for(let r=0;r<R.length-1;r++)for(let i=0;i<n;i++){const a=q(R[r],i),b=q(R[r],i+1),c=q(R[r+1],i),d=q(R[r+1],i+1);v.push(...a,...c,...b,...b,...c,...d)}return mesh(v,[...Array(v.length/3).keys()],m)};
 /* vext: outline seen from the top [x mm, z mm, corner mm], from height h0 to h1 */
 const vext=(pts,h0,h1,m,b=.04,par=sc,hole)=>{const g=plane([0,0,0],[1,0,0],[0,1,0],par),f=a=>a.map(([x,z,r])=>[X(x),-Z(z),(r||0)/SC]),s=rs(f(pts));if(hole)s.holes.push(rs(f(hole),0,T.Path));return add(g,k.ext(s,mm(h1-h0),m,b),0,0,H(h0))};
 /* skin: smooth surface through sections [x mm, [[z,h],...]] */
 const skin=(S,m,nr=72,nx=48)=>{const C=S.map(([x,p])=>new T.CatmullRomCurve3(p.map(([z,h])=>new T.Vector3(x,h,z)),true,'catmullrom',.45).getPoints(nr).slice(0,-1)),pos=[],idx=[],L=[];
  for(let j=0;j<nr;j++)L.push(new T.CatmullRomCurve3(C.map(c=>c[j]),false,'catmullrom',.4).getPoints(nx));
  for(let i=0;i<=nx;i++)for(let j=0;j<nr;j++){const p=L[j][i];pos.push(X(p.x),H(p.y),Z(p.z))}
  for(let i=0;i<nx;i++)for(let j=0;j<nr;j++){const a=i*nr+j,b=i*nr+(j+1)%nr;idx.push(a,b,a+nr,b,b+nr,a+nr)}
  for(const [i,f] of[[0,0],[nx,1]]){const c=pos.length/3,s=i*nr;let q=[0,0,0];for(let j=0;j<nr;j++)for(let v=0;v<3;v++)q[v]+=pos[(s+j)*3+v]/nr;pos.push(...q);for(let j=0;j<nr;j++){const a=s+j,b=s+(j+1)%nr;f?idx.push(c,a,b):idx.push(c,b,a)}}
  return add(sc,mesh(pos,idx,m))};
 /* put something on a surface: shoot a ray from o (x mm, h mm, z mm) */
 const RC=new T.Raycaster;
 const hit=(objs,o,d)=>{objs=[objs].flat();sc.updateMatrixWorld(true);RC.set(new T.Vector3(X(o[0]),H(o[1]),Z(o[2])),new T.Vector3(...d).normalize());const h=RC.intersectObjects(objs,true)[0];if(!h)throw Error('no surface at '+o);const n=h.face.normal.clone().transformDirection(h.object.matrixWorld);if(n.dot(RC.ray.direction)>0)n.negate();return{p:h.point,n}};
 const on=(objs,o,d,ax,obj,up=0,n)=>{const h=hit(objs,o,d),g=plane(h.p.toArray(),ax,n||h.n.toArray());add(g,obj,0,0,up);return g};
 const lathe=(pr,m,seg=96)=>{const g=new T.LatheGeometry(pr.map(([x,r])=>new T.Vector2(mm(r),X(x))),seg);g.rotateZ(-A/2);const o=k.mesh(g,m.clone());o.material.side=T.DoubleSide;return add(sc,o,0,H(LC),0)};
 /* small parts */
 const pb=(r,o={})=>{const g=new T.Group,m=o.m||SAT;g.add(k.ring(r*1.22,r,.03,o.e||BLK));g.add(k.cyl(r*.96,.05,m,{top:r*.88}));if(o.s)add(g,k.text(o.s,{h:o.h||r*.8}),0,0,.054);if(o.dot)add(g,k.cyl(r*.18,.01,WHT),0,0,.05);return g};
 const oval=(w,h,s,o={})=>{const g=new T.Group;g.add(k.frame(w+.05,h+.05,.03,.03,(h+.05)/2,BLK));g.add(k.rbox(w,h,.055,h/2,SAT,.012));if(s)add(g,k.text(s,{h:o.h||.055}),0,0,.058);return g};
 const pill=(w,h,at=0,hor=1,m=LEV)=>{const g=new T.Group,L=hor?w:h,S=hor?h:w,r=S/2,q=(L-S*.95)/2*at;g.add(k.rbox(w,h,.02,r,HOLE,0));g.add(k.frame(w+.045,h+.045,.035,.026,r+.022,SAT));const n=new T.Group;n.add(hor?k.rbox(S*.95,h*.82,.09,.04,m,.015):k.rbox(w*.82,S*.95,.09,.04,m,.015));add(n,hor?k.box(.014,h*.55,.006,WHT):k.box(w*.55,.014,.006,WHT),0,0,.09);add(g,n,hor?q:0,hor?0:q,.012);if(!hor){g.userData.nub=n;g.userData.h=(L-S*.95)/2*.9}return g};
 const scr=(r=.055,m=BLK)=>{const g=new T.Group;g.add(k.cyl(r,.02,m,{seg:20}));add(g,k.cyl(r*.5,.006,HOLE,{seg:6}),0,0,.017);return g};
 const thread=(r,d=.02)=>{const g=new T.Group;g.add(k.cyl(r*.98,.01,HOLE));g.add(k.ring(r*1.3,r,d,DSIL));add(g,k.ring(r*.98,r*.82,.008,DSIL),0,0,.008);return g};
 const stick=(r)=>{const g=new T.Group;g.add(k.ring(r*1.25,r,.04,BLK));g.add(k.cyl(r*.92,.05,SAT,{top:r*.86}));add(g,k.cyl(r*.5,.05,RUB,{top:r*.56}),0,0,.05);add(g,k.ring(r*.56,r*.4,.012,SAT),0,0,.1);return g};
 const rec=(r)=>{const g=new T.Group;g.add(k.ring(r*1.55,r*1.05,.05,SAT));const l=new T.Group;add(l,k.rbox(r*.7,r*.55,.07,.03,LEV,.015),r*1.55,0,0);for(let i=-1;i<2;i++)add(l,k.box(.012,r*.4,.01,BLK),r*1.55+i*r*.16,0,.07);g.add(l);g.add(k.cyl(r*.98,.075,SAT,{top:r*.9}));add(g,k.cyl(r*.2,.008,M('#c22a33',.45,.1)),0,0,.075);return g};
 const doors=[];
 const TG=plane([0,0,0],[0,0,-1],[0,1,0]),D=(x,z,h,o)=>add(TG,o,-Z(z),-X(x),H(h)),L=(x,h,z,o)=>add(LF,o,X(x),H(h),Z(z)),Q=(x,h,z,o)=>add(RS,o,-X(x),H(h),Z(z)),RP=(z,h,x,o)=>add(RG,o,-Z(z),H(h),X(x)),F=(z,h,x,o)=>add(FF,o,Z(z),H(h),-X(x));
 const LS=(x,h,R,obj,s=1)=>{const a=Math.asin((h-LC)/R);return add(plane([X(x),H(LC)+Math.sin(a)*mm(R),s*Math.cos(a)*mm(R)],[s,0,0],[0,Math.sin(a),s*Math.cos(a)]),obj)};
 const ribs=(g,x,w,r,n,d,m,f=.6)=>{for(let i=0;i<n;i++){const a=i/n*2*A,b=k.box(mm(w),mm(2*A*r/n*f),d,m);b.position.set(X(x),H(LC)+Math.sin(a)*mm(r),Math.cos(a)*mm(r));b.rotation.x=-a;g.add(b)}};
 /* small silver-centred button, as on the camcorder */
 const bt=(r=.085)=>{const g=new T.Group;g.add(k.ring(r*1.35,r*1.02,.03,BLK));g.add(k.cyl(r,.05,DSIL,{top:r*.9}));return g},dk=(r=.11)=>{const g=new T.Group;g.add(k.ring(r*1.2,r,.02,BLK));g.add(k.cyl(r*.97,.04,SAT,{top:r*.9}));return g};
 /* ---------- body: outline O at the edge of the slope, outline I of the side panel, joined by a soft edge. All from the side drawing on p. 6. ---------- */
 const lerp=(T0,h)=>{for(let i=1;i<T0.length;i++)if(h<=T0[i][0]||i==T0.length-1){const[a,b]=[T0[i-1],T0[i]],t=Math.max(0,Math.min(1,(h-a[0])/(b[0]-a[0])));return a[1]+(b[1]-a[1])*t}};
 const w=h=>lerp([[64,113],[73,119],[82,122.5],[95,127],[108,129.5],[140,130],[212,130],[230,128.5],[300,120.5],[320,116.5],[328,112]],h);
 const zO=h=>lerp([[64,108],[80,110],[230,110],[328,97]],h);
 const PO=[[382,64.5,356,64.5],[391,70,361,78],[397,85,364.5,90],[399,100,366,102],[396,120,364.6,120],[393,140,362.8,142],[390,160,359.5,160],[387,180,357,177],[380,192,351,184],[367,198,341,186],[340,199,320,186.7],[300,200.2,285,187.8],[260,201.5,245,189],[213,203,213,190.3],[200,206,197,192.6],[185,214,182,201],[172,232,166,219],[160,252,152,243],[148,272,140,263.5],[136,292,127,285.5],[125,310,113,308],[118,318,104,317],[110,324,95,321.6],[103,328,86,323]];
 {/* denser lists, so that the side can bend smoothly */const D2=[];PO.forEach((p,i)=>{const q=PO[i+1];D2.push(p);if(q)for(let j=1;j<4;j++)D2.push(p.map((v,n)=>v+(q[n]-v)*j/4))});PO.length=0;PO.push(...D2)}
 const XO=PO.map(p=>[p[1],p[0]]).sort((a,b)=>a[0]-b[0]),XI=PO.map(p=>[p[3],p[2]]).sort((a,b)=>a[0]-b[0]),xI=h=>lerp(XI,h);
 const TOPX=PO.filter(p=>p[1]>197.9).map(p=>[p[0],p[1]]).sort((a,b)=>a[0]-b[0]),hS=x=>lerp(TOPX,x);
 const V=(x,h,z)=>[X(x),H(h),Z(z)],body=new T.Group;sc.add(body);
 const grid=(R,m,par=body)=>{const n=R[0].length,p=R.flat(2),ix=[];for(let r=0;r<R.length-1;r++)for(let i=0;i<n-1;i++){const a=r*n+i;ix.push(a,a+1,a+n,a+1,a+n+1,a+n)}return add(par,mesh(p,ix,m))};
 const both=f=>{f(1);f(-1)};
 /* hand space behind the handle, with the cooling grille */
 const RO=[[78,142],[78,196],[82,204],[90,210.5],[139,239],[146,240.5],[152,238],[166,216],[180,199.5],[198,189.5],[213,187.5],[288,185],[291.5,182],[291.5,142],[287,128],[275,119],[262,118],[110,118],[95,120],[82,129]],
       RI=[[98,146],[98,193],[100,199],[106,203.5],[146,227],[151,227],[155,224],[166,206],[178,193],[194,184],[212,181.5],[268,180],[273,177],[273,146],[270,136],[263,130],[254,128.5],[116,128.5],[107,130],[100,137]];
 const cross=(P,h)=>{const x=[];P.forEach((a,i)=>{const b=P[(i+1)%P.length];if((a[1]-h)*(b[1]-h)<=0&&a[1]!=b[1])x.push(a[0]+(b[0]-a[0])*(h-a[1])/(b[1]-a[1]))});return[Math.min(...x),Math.max(...x)]};
 both(s=>{
  const hs=[...new Set([...PO.map(p=>p[3]),...RO.map(p=>p[1]),...Array.from({length:60},(_,i)=>119+i*2)])].filter(h=>h<=323).sort((a,b)=>a-b),FX=10,at=(x,h,d=0)=>V(x,h,s*(w(h)-d));
  const rows=(a,l,r)=>grid(a.map(h=>{const x0=l(h),x1=Math.max(x0+.01,r(h));return Array.from({length:13},(_,i)=>at(x0+(x1-x0)*i/12,h))}),BODY);
  rows(hs.filter(h=>h<=118),()=>FX,xI);rows(hs.filter(h=>h>=240.5),()=>FX,xI);
  const mid=hs.filter(h=>h>=118&&h<=240.5);rows(mid,()=>FX,h=>cross(RO,h)[0]);rows(mid,h=>Math.min(cross(RO,h)[1],xI(h)),xI);
  /* soft edge to the slope, deck and rear */
  const N=8;grid(Array.from({length:N+1},(_,j)=>{const a=j/N*A/2;return PO.map(([ox,oh,ix,ih])=>{const t=Math.sin(a),c=Math.cos(a),x=ix+(ox-ix)*t,h=ih+(oh-ih)*t;return V(x,h,s*(zO(oh)+(w(ih)-zO(oh))*(.35*c+.65*(1-t))))})}),BODY);
  /* front edge and top edge */
  grid([0,1,2,3,4].map(j=>{const a=j/4*A/2;return hs.map(h=>V(FX*(1-Math.sin(a)),h,s*(w(h)-9*(1-Math.cos(a)))))}),BODY);
  grid([0,1,2,3,4,5].map(j=>{const a=j/5*A/2;return [10,25,45,65,86].map((x,i)=>V(x+(i==4?17:i==0?5:0)*Math.sin(a),323+5*Math.sin(a),s*(w(323)-(w(323)-zO(328))*(1-Math.cos(a)))))}),BODY);
  /* recess wall and floor */
  const D=11;grid([0,1,2,3,4,5].map(j=>{const t=j/5,e=t*t*(3-2*t);return[...RO.keys(),0].map(i=>{const h=RO[i][1]+(RI[i][1]-RO[i][1])*t;return V(RO[i][0]+(RI[i][0]-RO[i][0])*t,h,s*(w(h)-D*e))})}),BODY);
  const fl=new T.Group;add(body,fl,0,0,s*Z(w(150)-D-1.4));const q=k.ext(rs(RI.map(([x,h])=>[X(x),H(h)])),mm(1.6),BODY,0);add(fl,q);
  /* grille: three slots at 30 degrees */
  const u=[Math.cos(A/6),Math.sin(A/6)],n=[-u[1],u[0]],g=plane([X(134),H(196),s*Z(w(150)-D+(s>0?.35:.35))],[u[0],u[1],0],[0,0,s]);
  const GF=k.frame(mm(60),mm(29),mm(1),mm(1.2),mm(3),TRIM);if(s<0)GF.scale.x=-1;
  add(g,GF);for(const r of[8.6,0,-8.6]){add(g,k.rbox(mm(54),mm(5.2),mm(.7),mm(2.4),HOLE,0),0,mm(r),mm(.1))}
 });
 /* slope, deck and rear between the two edges, with the round space for the viewfinder */
 const R0=124,CX=239,zc=x=>x<=115||x>330?0:x<172?Math.sqrt(Math.max(0,R0*R0-(CX-x)**2)):x<187?104-16*((x-172)/15)**.8:x<322?88:88-8*(1-Math.sqrt(Math.max(0,1-((x-322)/8)**2))),fl=x=>x<213?212-(x-115)*8/98:hS(x)-1.2;
 {const xs=[...new Set([...TOPX.map(p=>p[0]),115,115.2,115.5,116,117,118.5,120.5,123,...Array.from({length:42},(_,i)=>125+i*1.5),...Array.from({length:9},(_,i)=>322+i)])].sort((a,b)=>a-b);
  both(s=>grid(xs.filter(x=>x<=330).map(x=>[...Array(7)].map((_,i)=>{const h=hS(x),b=zc(x);return V(x,h,s*(b+(zO(h)-b)*i/6))})),BODY));
  const lo=PO.filter(p=>p[0]>=330).concat([]).sort((a,b)=>a[1]-b[1]);grid([...lo.map(p=>[p[0],p[1]]),[330,hS(330)]].sort((a,b)=>a[1]-b[1]).map(([x,h])=>[-1,-.72,.72,1].map(t=>V(x,h,t*zO(h)))),BODY);
  const rx=xs.filter(x=>x>=115&&x<=330);both(s=>grid(rx.map(x=>[0,1,2,3].map(i=>V(x,fl(x)+(hS(x)-fl(x))*i/3,s*zc(x)))),BODY));
  grid(rx.map(x=>[-1,-.5,0,.5,1].map(t=>V(x,fl(x),t*Math.max(.01,zc(x))))),TRIM)}
 /* top behind the tally housing and the stepped front edge */
 grid([[2,323],[10,323],[15,328],[40,328],[70,328],[103,328]].map(([x,h])=>[-1,-.5,0,.5,1].map(t=>V(x,h,t*zO(328)))),BODY);
 {/* lip over the front: 5 mm step */const g=fr([[-100,305],[100,305],[100,331.5,3],[-100,331.5,3]],2.5,14,BODY,.03)}
 /* front plate with its pockets, p. 60 (centre mount) */
 {const o=[];const hh=[66,73,82,95,108,140,212,230,260,300,318];hh.forEach(h=>o.push([w(h)-8,h]));o.push([108,325,6]);const pts=[...o,...o.slice().reverse().map(([z,h,r])=>[-z,h,r])];
  const e=([z,y,r])=>[(z+3)*.985,(y+7)*.979,r||0],m=a=>a.map(e);
  const pk=[m([[-79,133,5],[79,133,5],[79,284,5],[-79,284,5]]),m([[-116,129,5],[-89,129,5],[-89,283,7],[-101,283,7],[-101,245,5],[-116,245,5]]),m([[86,129,5],[112,129,5],[112,245,5],[98,245,5],[98,270,6],[86,270,6]]),m([[94,279,6],[110,279,6],[110,305,6],[98,313,6],[94,312,4]]),
   m([[-115,71,7],[-22,71,4],[-20,76,4],[-25,92,8],[-18,106,8],[-10,115,4],[-12,122,4],[-115,122,7]]),m([[113,71,7],[20,71,4],[18,76,4],[23,92,8],[16,106,8],[8,115,4],[10,122,4],[113,122,7]])];
  const s=rs(pts.map(([z,h,r])=>[Z(z),H(h),(r||0)/SC]));pk.forEach(q=>s.holes.push(rs(q.map(([z,h,r])=>[Z(z),H(h),r/SC]),0,T.Path)));add(FF,k.ext(s,mm(9),BODY,.02),0,0,-X(9));
  fr(pts,9,11,PIT,0)}
 /* ---------- up tally housing ---------- */
 {const S=[[[30,336.5],[103,328],[30,328]]],sec=(h)=>{const xf=lerp([[326,27],[336,30],[376,36],[381,44]],h),xr=lerp([[326,105],[330,101.5],[375,75.5],[381,68]],h),z=lerp([[326,57],[338,55.5],[375,48.5],[381,43]],h),r=lerp([[326,9],[376,7],[381,6]],h);return[xf,xr,z,r]};
  const H0=[326,330,338,350,362,372,376,379,381],ring=h=>{const[a,b,z,r]=sec(h),p=[];for(const[cx,cz,a0]of[[b-r,z-r,0],[a+r,z-r,1],[a+r,r-z,2],[b-r,r-z,3]])for(let i=0;i<=5;i++){const t=(a0+i/5)*A/2;p.push([cx+r*Math.cos(t),cz+r*Math.sin(t)])}return p};
  grid(H0.map(h=>{const p=ring(h);return[...p,p[0]].map(([x,z])=>V(x,h,z))}),BODY);vext(ring(381),380.2,381.1,BODY,0);
  /* window: front with number, wraps to both sides (p. 6, item 1) */
  const g=new T.Group,WIN=M('#e9e4e0',.35,0,{transparent:true,opacity:.96}),sl=(37.6-31.5)/39;
  const f=plane(V(33.2,357.5,0),[0,0,1],[-1,sl,0]);add(g,k.text('1',{h:.62,color:'#c9c4bf'}),0,0,.014);g.add(k.rbox(mm(36),mm(38),mm(.6),mm(4),WIN,0));g.add(k.frame(mm(37),mm(39),mm(.8),mm(.7),mm(4),PIT));add(f,g);P('uptally',g,{zoom:9,n:[0,0,1]});
  both(s=>{const a=lerp([[338,55.5],[375,48.5]],357),v=(a-54.5);const q=plane(V(43,357.5,s*52.1),[s,0,0],[0,(55.5-48.5)/37,s]),p=[[32,337.5],[45,337.5],[50,341],[51.5,375],[41,376],[38,372]].map(([x,h])=>[s*mm(x-43),mm((h-357.5)*1.02)]);const o=k.ext(rs(s>0?p:p.reverse(),mm(2)),mm(.7),WIN,0);add(q,o,0,0,mm(.2));P('uptally',o,{zoom:9,n:[0,0,1]})});
  /* two bars at the back of the housing */
  const bk=plane(V(84.4,360,0),[0,0,-1],[1,.58,0]);add(bk,k.frame(mm(73),mm(23),mm(1),mm(1),mm(4),TRIM),0,0,0);add(bk,k.rbox(mm(71),mm(21),mm(.4),mm(3),TRIM,0));for(const s of[-1,1]){add(bk,k.rbox(mm(32),mm(10.5),mm(1),mm(2.5),HOLE,0),s*mm(17.2),0,mm(.2));add(bk,k.box(mm(30),mm(1),mm(.6),DSIL),s*mm(17.2),mm(1),mm(1.2))}}
 /* ---------- base with the connector panels ---------- */
 const NB=[[6,2,2],[374,2,2],[382,64.5],[6,64.5]];
 slab(NB,-70,104,BASE,.02);
 for(const p of[[[6,2,2],[60,2],[60,42,4],[139,42,4],[139,2],[374,2,2],[382,64.5],[6,64.5]]])slab(p,-105,-69,BASE,.02);
 slab([[60,2],[139,2],[139,6],[60,6]],-105,-69,DARK,0);
 slab([[6,2,4],[25,2],[25,25],[48,25],[48,33,4],[52,37,4],[320,37,4],[326,32,4],[326,25],[346,25],[346,2],[374,2,2],[382,64.5],[6,64.5]],103,115.5,BASE,.03);
 slab([[6,2,4],[374,2,2],[382,64.5],[6,64.5]],-115.5,-104,BASE,.03,[[[146,6,4],[314,6,4],[314,50],[146,50]],[[60,5,3],[139,5,6],[139,42,5],[60,42]]]);
 slab([[0,0],[376,0],[376,3],[0,3]],-110,110,DARK,.01);
 for(const x of[-54.5,360.5])for(const s of[-1,1]){const q=plane(V(x,2,s*109),[1,0,0],[0,-1,0]);add(q,k.cyl(mm(5.6),mm(16),RUB,{top:mm(5)}))}
 /* seam */
 slab([[4,63.6],[381,63.6],[381,65],[4,65]],-112,112,HOLE,0);
 /* ---------- placing on the side panels, along their curve ---------- */
 const SD=(x,h,s,o,up=0)=>{const d=(w(h+2)-w(h-2))/4,g=plane(V(x,h,s*w(h)),[s,0,0],[0,-d,s]);return add(g,o,0,0,mm(up))};
 const line=(P,s,t=.7,m=HOLE,d=.12)=>{const R=[];P.forEach((p,i)=>{const q=P[i+1];if(!q)return;const n=Math.max(1,Math.ceil(Math.hypot(q[0]-p[0],q[1]-p[1])/6));for(let j=0;j<n;j++)R.push(p.map((v,c)=>v+(q[c]-v)*j/n))});R.push(P.at(-1));const v=R.map((p,i)=>{const a=R[Math.max(0,i-1)],b=R[Math.min(R.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,n=[-(b[1]-a[1])/l*t/2,(b[0]-a[0])/l*t/2];return[1,-1].map(e=>{const h=p[1]+n[1]*e;return V(p[0]+n[0]*e,h,s*(w(h)+d))})});return grid(v,m)};
 both(s=>{
  const arc=(cx,cy,r,a,b)=>Array.from({length:13},(_,i)=>{const t=(a+(b-a)*i/12)*A/180;return[cx+r*Math.cos(t),cy+r*Math.sin(t)]});
  line([[25,322],[25,192],[22,185],[13,180]],s);line([[13,152],[21,146],[25,139],[25,66]],s);line(arc(15,166,16.5,75,-75),s);
  const n=new T.Group;n.add(k.rbox(mm(38),mm(38),mm(1),mm(3),WHT,.01));n.add(k.frame(mm(39),mm(39),mm(.8),mm(.8),mm(3.5),TRIM));add(n,k.text('1',{h:.78,color:'#17181a',w:800}),0,0,mm(1.1));P('numplate',SD(73,244,s,n,.1),{zoom:9});
  const l=new T.Group;l.add(k.frame(mm(19),mm(20),mm(.6),mm(.8),mm(4),HOLE));l.add(k.ext(rs([[-9,-9.5],[4,-9.5,5],[9,-5,5],[9,5,5],[4,9.5,5],[-9,9.5]].map(([x,y,r])=>[mm(x*s),mm(y),mm(r||0)]).reverse()),mm(1.6),TRIM,.008));add(l,k.box(mm(1),mm(18),mm(.5),HOLE),-s*mm(3.6),0,mm(1.6));for(const i of[0,1,2])add(l,k.box(mm(.8),mm(12),mm(.9),TRIM),s*mm(1+i*2.2),0,mm(1.6));P('safety',SD(22.5,266.5,s,l,.1),{zoom:9});
  const sw=(h)=>{const g=new T.Group;g.add(k.cyl(mm(13),mm(h),DSIL,{seg:48}));add(g,k.cyl(mm(12.4),mm(1),SIL,{top:mm(11.6),seg:48}),0,0,mm(h));add(g,k.ring(mm(9.2),mm(8.7),mm(.3),DSIL),0,0,mm(h+1));add(g,k.box(mm(13.5),mm(2.2),mm(.5),HOLE),0,0,mm(h+.9));return g};
  {const g=plane(V(15,166,s*130),[s,0,0],[0,0,s]);add(g,sw(13));P('panelscrew',g,{zoom:9})}
  {const g=plane(V(371,166,s*108),[s,0,0],[0,0,s]);const q=new T.Group;q.add(k.cyl(mm(13),mm(13),SAT,{seg:48}));add(q,k.knob(mm(13),mm(12),{mark:0,n:44,m:SIL}),0,0,mm(13));add(q,k.box(mm(13.5),mm(2.2),mm(.5),HOLE),0,0,mm(24.8));g.add(q);P('panelscrew',g,{zoom:9})}
  /* handle: two arms and a bar, 184 mm out */
  const oc=(a,b,c,d,r=4)=>[[a+r,c],[b-r,c],[b,c+r],[b,d-r],[b-r,d],[a+r,d],[a,d-r],[a,c+r]],H1=new T.Group,U=[[128,27,60,141,192,7],[134,28.5,58,146,187,6],[142,31,55,150.5,182.5,5],[154,33.5,53,153,180,4],[170,34,53,153,180,4]],U2=[[128,300,358,140,190,8],[134,306,355,147,185,6],[142,312,350,151,182,5],[154,320,346,153,180,4],[170,322,346,153,180,4]];
  for(const u of[U,U2]){const o=pr((s>0?u:u.slice().reverse()).map(([z,...a])=>[s*z,oc(...a)]),BODY);H1.add(o)}
  const b=slab([[34,153,5],[346,153,5],[346,180,5],[34,180,5]],s>0?158:-184,s>0?184:-158,BODY,.09);H1.add(b);
  for(const h of[160,173])H1.add(slab([[48,h-.3],[322,h-.3],[322,h+.3],[48,h+.3]],s>0?183.9:-184.15,s>0?184.15:-183.9,HOLE,0));
  for(const x of[48,322])H1.add(slab([[x-.4,154.5],[x+.4,154.5],[x+.4,178.5],[x-.4,178.5]],s>0?183.9:-184.15,s>0?184.15:-183.9,HOLE,0));
  {const e=k.cyl(mm(8.2),mm(.3),TRIM);e.scale.x=.32;add(plane(V(336,167,s*184),[s,0,0],[0,0,s]),e);H1.add(e.parent)}
  sc.add(H1);P('handle',H1,{zoom:14,at:[X(190),H(167),s*Z(184)],n:[0,0,s]});
 });
 for(let i=0;i<9;i++)SD(84.5+i*15,68.7,1,k.rbox(mm(9.5),mm(2.3),mm(.3),mm(1.1),HOLE,0));
 /* ---------- output side: connector panel ---------- */
 const OP=(x,h,o,z=106)=>L(x,h,z,o),AP=(x,h,o,z=106)=>Q(x,h,z,o),TX=(s,h=3,o={})=>k.text(s,{h:mm(h)*1.25,color:dim,...o});
 OP(186.5,19.5,k.rbox(mm(277),mm(34),mm(2),mm(2),DARK,0),103.8);
 for(const[a,b]of[[50,137],[141,323]])OP((a+b)/2,19,k.frame(mm(b-a),mm(32),mm(.25),mm(.4),mm(4),WHT),105.8);
 const bnc=()=>{const g=new T.Group;g.add(k.cyl(.3,.06,DSIL,{seg:6}));g.add(k.ring(.2,.15,.42,SIL));add(g,k.cyl(.15,.2,BLK),0,0,.06);add(g,k.cyl(.075,.3,WHT),0,0,.06);add(g,k.cyl(.035,.33,GOLD),0,0,.06);for(const s of[-1,1])add(g,k.box(.09,.07,.07,SIL),s*.22,0,.3);return g};
 const lab=(x,h,s,z=3)=>OP(x,h,TX(s,z),106);
 lab(92,32.4,'OUTPUT',3.6);[['sdi1',61,'SDI 1'],['sdi2',82,'SDI 2'],['sdimoni',103.2,'SDI MONI'],['testout',124.5,'TEST OUT']].forEach(([id,x,t])=>{const g=new T.Group,b=bnc();b.scale.setScalar(.66);g.add(k.ring(mm(9),mm(8.6),mm(.4),DSIL));g.add(b);P(id,OP(x,20,g),{zoom:6});lab(x,6.8,t,2.9)});
 lab(185.5,32,'PROMPTER');[['prompter1',175.5,'1'],['prompter2',196.5,'2']].forEach(([id,x,t])=>{const g=new T.Group,b=bnc();b.scale.setScalar(.66);g.add(k.ring(mm(9),mm(8.6),mm(.4),DSIL));g.add(b);P(id,OP(x,15.5,g),{zoom:6});lab(x,27.6,t,2.8)});
 {const g=new T.Group;g.add(k.frame(mm(17),mm(24.5),mm(5),mm(1.6),mm(2),SAT));g.add(k.rbox(mm(14),mm(21.5),mm(3.6),mm(1),RUB,.01));add(g,TX('NETWORK\nTRUNK',2.2),0,0,mm(3.7));add(g,k.rbox(mm(2.4),mm(13.5),mm(4),mm(.8),RUB,.01),mm(9),0,0);P('nettrunk',OP(154,18.6,g),{zoom:6})}
 const rc=(r,pins,o={})=>{const g=new T.Group,R=mm(r);if(o.fl)g.add(k.ring(mm(o.fl),R,mm(1.2),SAT));g.add(k.ring(R,R*.84,mm(6),o.m||DSIL));g.add(k.cyl(R*.84,mm(3),BLK));pins.forEach(([x,y])=>add(g,o.sq?k.box(mm(1.3),mm(.9),mm(.4),GOLD):k.cyl(mm(.62),mm(.3),GOLD,{seg:12}),mm(x),mm(y),mm(3)));if(o.key)add(g,k.box(mm(1.5),mm(1),mm(2),DSIL),0,R*.72,mm(3));return g};
 lab(218,32,'REMOTE',3);P('remote',OP(218,16.5,rc(6.8,[[-2.2,1.4],[-0,2.6],[2.2,1.4],[-2.6,-.6],[0,0],[2.6,-.6],[-1.4,-2.6],[1.4,-2.6]],{key:0})),{zoom:5});
 lab(240,32,'CRANE',3);P('crane',OP(240.5,14,rc(7,[[-1.4,3.4],[1.4,3.4],[-3.4,1.6],[3.4,1.6],[-3.8,-.6],[-1.2,-.4],[1.2,-.4],[3.8,-.6],[-2.6,-2.9],[2.6,-2.9],[0,-3.9],[0,1.5]],{fl:9})),{zoom:5});
 lab(263.5,32,'TRACKER',3);P('tracker',OP(263.5,15,rc(8.2,[[-1.4,3.2],[1.4,3.2],[-3.4,1.2],[3.4,1.2],[-1.4,-.2],[1.4,-.2],[-3.4,-1.6],[3.4,-1.6],[-1.4,-3.6],[1.4,-3.6]],{sq:1})),{zoom:5});
 lab(289,29.5,'RET\nCONTROL',2.9);P('retctrl',OP(289,16,rc(7.2,[[0,3.8],[-3.2,1.8],[3.2,1.8],[-3.2,-1.8],[3.2,-1.8],[0,-3.8]],{sq:1})),{zoom:5});
 lab(311,29.5,'DC\nOUT',2.9);P('dcout',OP(311,16.2,rc(7.2,[[-2.4,2.4],[2.4,2.4],[-2.4,-2.2],[2.4,-2.2]],{sq:1})),{zoom:5});
 /* ---------- audio side ---------- */
 AP(230,28,k.rbox(mm(169),mm(45),mm(2),mm(3),DARK,0),103.8);
 {const F2=(a,b,c,d)=>AP((a+b)/2,(c+d)/2,k.frame(mm(b-a),mm(d-c),mm(.25),mm(.4),mm(4),WHT),105.8);F2(263.5,307,10,45);F2(220,263,10,45);F2(184.6,218,13,40.5)}
 const box=(x,h,ww,hh)=>AP(x,h,k.rbox(mm(ww),mm(hh),mm(.5),.001,DARK,0),105.7);
 box(285,45.6,33,3);box(243,45.6,33,3);AP(285,45.6,TX('AUDIO IN 1',4.2),106.3);AP(243,45.6,TX('AUDIO IN 2',4.2),106.3);AP(201,44,TX('DC IN',4.2),106);
 const xl=(n,o={})=>{const g=new T.Group;g.add(k.ring(mm(11.4),mm(9.5),mm(1.4),SAT));const x=k.xlr(n,{r:mm(9.6),m:DSIL,...o});g.add(x);if(o.tab){add(g,k.rbox(mm(10.6),mm(6),mm(3.4),mm(1.2),SIL,.01),0,mm(14.6),0);add(g,k.box(mm(5),mm(2),mm(1.6),SAT),0,mm(11.4),0)}return g};
 P('audio1',AP(294.5,24,xl(3,{tab:1,a:A/6})),{zoom:6});P('audio2',AP(232.5,24,xl(3,{tab:1,a:A/6})),{zoom:6});P('dcin',AP(201,26.5,xl(4,{male:1,a:A/4})),{zoom:6});
 const sw3=(at)=>{const g=new T.Group;g.add(k.rbox(mm(5),mm(8.6),mm(.6),mm(.8),HOLE,0));g.add(k.frame(mm(5.8),mm(9.4),mm(1),mm(.5),mm(1.1),DSIL));const n=k.rbox(mm(4),mm(3),mm(3),mm(.5),WHT,.01);add(g,n,0,mm(at*2.7),mm(.4));return g};
 const at=(x,h,s,z=2.6)=>AP(x,h,TX(s,z),106);
 [['aud1sw',276.5,1],['micpower',268.7,-1],['aud2sw',258.4,1],['micpower',249.6,-1]].forEach(([id,x,a])=>P(id,AP(x,26,sw3(a)),{zoom:5}));
 for(const x of[276.8,258.4])at(x,32.6,'MIC');for(const x of[268.7,249.6])AP(x,32.8,k.cyl(mm(.9),mm(.3),WHT),105.9);at(277.4,19.2,'LINE');at(268.6,19.2,'+48V');at(258.8,19.2,'LINE');at(249.8,19.2,'+48V');at(265,15.4,'OFF');at(245.5,15.4,'OFF');at(254.8,12.6,'AES/EBU');
 AP(166,28,k.rbox(mm(30),mm(40),mm(1.4),mm(.6),SAT,.005));for(const[a,b]of[[-13,18],[13,18],[-13,-18],[13,-18]])AP(166+a,28+b,scr(mm(1.4),DSIL),107.4);
 /* camera cable connector: an angled block in its recess, open to the front */
 {const g=k.group(sc,X(88),H(22),Z(-88)),q=new T.Group;q.rotation.y=.30;q.rotation.z=.05;g.add(q);const bl=k.rbox(mm(31),mm(32),mm(26),mm(3),SAT,.03);add(q,bl,0,0,-mm(13));
  const f=k.face(q,'front',-mm(15.5),0,0);add(f,k.ring(mm(12.4),mm(10.4),mm(7),DSIL));add(f,k.cyl(mm(10.4),mm(1),HOLE));add(f,k.cyl(mm(8.4),mm(3.5),RUB));for(const[x,y,r]of[[0,4.6,1.5],[-4.4,-1.8,1.5],[4.4,-1.8,1.5],[0,-.4,1.1]])add(f,k.cyl(mm(r),mm(1),BLK),mm(x),mm(y),mm(3.5));
  const b=k.face(q,'rear',mm(15.5),0,0);add(b,k.cyl(mm(12),mm(18),BASE,{top:mm(9)}));P('ccu',g,{zoom:8,az:-.5,at:[0,0,-mm(14)],n:[-.5,0,-1]})}
 /* ---------- front parts ---------- */
 const zf=x=>(x+3)*.985,hf=y=>(y+7)*.979,SF=(pts,x0,x1,m,b=.02,hole)=>fr(pts.map(([z,y,r])=>[z*.985,hf(y),r||0]),x0,x1,m,b,FF,hole&&hole.map(([z,y,r])=>[z*.985,hf(y),r||0]));
 {const g=k.group(FF),o=SF([[-114,286],[74,286],[74,304],[4.5,304],[4.5,300,3],[3,297,3],[-3,297,3],[-4.5,300,3],[-4.5,304],[-114,304]],-9,1,DSIL,.015);g.add(o);for(const x of[-107.5,-72,32.5,65.5])g.add(F(zf(x-3),hf(293),-9,scr(mm(3.8),SIL)));P('projection',g,{zoom:12,at:[Z(-20),H(hf(295)),-X(-9)]});
  const n=SF([[-7.5,304],[-7.5,313,5],[0,319,7],[7.5,313,5],[7.5,304]],1.2,2.8,PIT,.0);P('notch',F(0,hf(301),-3,k.rbox(mm(6),mm(7),mm(.4),mm(3),HOLE,0)),{zoom:6});P('notch',n,{zoom:6,at:[0,H(hf(302)),mm(9)]})}
 SF([[-59,157,6],[-50,157],[-50,144,4],[57,144],[57,271],[50,281,3],[-50,281,3],[-59,271]],-3.5,10,DSIL,.02,[[-22,200],[0,222,16],[22,200],[0,178,16]]);
 SF([[34,238],[75,238,4],[75,136.5,4],[67,136.5],[67,144,3],[20,144,3],[20,136.5],[12.5,136.5],[12.5,165,5],[33,185,4]],-5,-3,SAT,.01);
 for(const[z,y,r]of[[-33.5,273,5],[33,273,5],[-33.5,154,5],[65,226,5.4]])F(z*.985,hf(y),z>60?-5:-3.5,scr(mm(r),SIL));
 {const g=new T.Group;g.add(k.cyl(mm(36.6),mm(5),SIL,{seg:80}));add(g,k.ring(mm(36.6),mm(28.4),mm(6),SIL),0,0,mm(5));add(g,k.cyl(mm(28.4),mm(.6),SAT,{seg:64}),0,0,mm(5));add(g,k.ring(mm(28.4),mm(26.5),mm(4),DSIL),0,0,mm(5));for(const a of[90,-30,210]){const s=new T.Shape,c=a*A/180;s.absarc(0,0,mm(26.6),c-.4,c+.4);s.absarc(0,0,mm(22.5),c+.4,c-.4,true);add(g,k.ext(s,mm(2),SIL,.005),0,0,mm(8.6))}add(g,k.ring(mm(22),mm(17.6),mm(3),SAT),0,0,mm(5.4));add(g,k.cyl(mm(17.6),mm(.4),k.mat('#0a1416',{roughness:.08,metalness:.3})),0,0,mm(5.6));P('mount',F(0,LC,-3.5,g),{zoom:9})}
 SF([[-10,144],[-7,144],[-10.5,160],[-10.5,174],[10,174],[10,160],[6,144]],-13,-3.5,SAT,.01);for(const z of[-6,5.5])F(z,hf(166),-13,k.cyl(mm(2),mm(.4),SIL));
 F(zf(-99),hf(156),9,(()=>{const g=new T.Group;g.add(k.cyl(mm(8.3),mm(5),DSIL));const b=k.box(mm(15),mm(2),mm(.4),HOLE);b.rotation.z=-.75;add(g,b,0,0,mm(4.9));return g})());
 {const g=new T.Group;g.add(k.rbox(mm(65),mm(26),mm(3),mm(3),DSIL,.02));add(g,k.dsub(mm(47),mm(12),36),0,0,mm(3));P('lensconn',F(zf(-82),hf(100),9,g),{zoom:7})}
 {const g=new T.Group;g.add(k.cyl(mm(19.6),mm(9),DSIL,{seg:64}));add(g,k.ring(mm(19.6),mm(10),mm(2.4),SIL),0,0,mm(9));add(g,k.cyl(mm(10),mm(.4),HOLE),0,0,mm(9));for(const c of[90,-22,202]){const s=new T.Shape,a=c*A/180;s.absarc(0,0,mm(16.8),a-.45,a+.45);s.absarc(0,0,mm(14.4),a+.45,a-.45,true);add(g,k.ext(s,mm(.4),HOLE,0),0,0,mm(11.3))}for(const x of[-1,1])add(g,k.cyl(mm(2.4),mm(.5),HOLE),x*mm(12.2),mm(7),mm(11.2));F(0,hf(92),9,g)}
 SF([[-34,66,5],[-24,16,9],[34,16,9],[46,62,8],[34,70],[-30,70]],-1,8,BASE,.03);SF([[-12,62,8],[-12,50,8],[19,50,8],[19,68,8],[-12,68,8]],-1.6,0,HOLE,0);
 {const g=new T.Group,q=slab([[-19,21.5],[0,21.5],[0,44.5],[-8.5,44.5],[-8.5,57.6],[-16.5,57.6],[-19,49.5]],-10,10,DSIL,.02);g.add(q);sc.add(g);P('lenslock',g,{zoom:7,at:[X(-19),H(50),0],n:[-1,.15,.7]});const n=new T.Group;add(n,k.cyl(mm(9),mm(4),SIL));add(n,k.knob(mm(12.4),mm(19),{mark:0,n:40,m:SAT}),0,0,mm(4));add(n,k.cyl(mm(11),mm(.6),SAT),0,0,mm(23));P('lockknob',F(0,34.5,-19,n),{zoom:7,turn:1})}
 both(s=>{const g=new T.Group,z=s*106,c=(a,b,m,y0=95,y1=115,bv=.02,h)=>g.add(slab(a,s>0?y0:-y1,s>0?y1:-y0,m,bv,h));
  c([[-28,17],[6,19.5],[6,2],[-34,2],[-34,14]],0,BASE);
  c([[-85,25],[-85,29],[-46,29,3],[-26,15,2],[-26,1.5],[-34,1.5],[-34,14],[-46,25]],0,SAT);
  c([[-81,0],[-35,0],[-35,9],[-41,12],[-41,16],[-37,22],[-42,24.5],[-44,18,2],[-50,18,2],[-54,24.5],[-57,24.5],[-60,18,4],[-68,16.5,4],[-74,19,4],[-76,24.5],[-80,24.5],[-78,17],[-81,11]],0,SAT);
  for(const x of[-64,-44]){const q=plane(V(x,6.8,s*115),[s,0,0],[0,0,s]);add(q,k.ring(mm(5.4),mm(2.6),mm(1.2),DSIL));add(q,k.cyl(mm(2.6),mm(.8),HOLE));g.add(q)}
  {const t=k.cyl(mm(1.8),mm(9),DSIL),q=plane(V(-85,27,z),[0,0,1],[-1,0,0]);add(q,t);add(q,k.cyl(mm(3.6),mm(5.4),DSIL),0,0,mm(6));g.add(q)}
  {const q=plane(V(-77,33.5,s*97),[1,0,0],[0,0,1]);add(q,k.cyl(mm(3.4),mm(18),DSIL),0,0,s>0?0:-mm(18));g.add(q)}
  sc.add(g);P('clamp',g,{zoom:8,at:[X(-55),H(20),Z(s*115)],n:[-.5,.2,s]})});
 /* ---------- rear: control panel follows the bend of the rear at h = 100 ---------- */
 const PA=plane(V(399.8,100,0),[0,0,-1],[60,9,0]),PB=plane(V(399.8,100,0),[0,0,-1],[15,-2.0,0]),ca=Math.hypot(9,60)/60;
 const PX=px=>(-89+(px-72)/1713*178)*1.017,PH=py=>(185-(py-58)/977*109)*1.023;
 const RN=(px,py,o,up=2)=>{const h=PH(py),B=h<100;return add(B?PB:PA,o,mm(PX(px)),mm((h-100)*(B?1.01:ca)),mm(up))};
 const LT=(px,py,s,h=30,o={})=>RN(px,py,k.text(s,{h:mm(h*.104)*1.12,color:INK,...o}),2.02);
 {const W2=90.5,q=(a)=>a.map(([x,y,r])=>[mm(x),mm(y),mm(r||0)]);
  add(PA,k.ext(rs(q([[-W2,0],[W2,0],[W2,89.8*ca,5],[-W2,89.8*ca,5]])),mm(2),BODY,0));add(PB,k.ext(rs(q([[-W2,0],[-W2,-22,5],[W2,-22,5],[W2,0]].reverse())),mm(2),BODY,0));
  const fr2=(p)=>{const o=rs(q(p));return o};
  /* panel outline */
  for(const s of[-1,1]){add(PA,k.box(mm(.5),mm(84),mm(.4),HOLE),s*mm(W2),mm(42),mm(2));add(PB,k.box(mm(.5),mm(17),mm(.4),HOLE),s*mm(W2),-mm(8.5),mm(2))}add(PA,k.box(mm(171),mm(.5),mm(.4),HOLE),0,mm(89.8*ca),mm(2));add(PB,k.box(mm(171),mm(.5),mm(.4),HOLE),0,-mm(22),mm(2))}
 const kk=.1057,pw=v=>mm(v*kk);
 const key=(ww,hh,s,m=KEY,o={})=>{const g=new T.Group;if(o.f)g.add(k.frame(pw(ww+22),pw(hh+22),mm(.5),mm(.5),mm(1.4),m==RED?RED:SAT));g.add(k.rbox(pw(ww+5),pw(hh+5),mm(.3),mm(1.2),HOLE,0));g.add(k.rbox(pw(ww),pw(hh),mm(3),mm(1),m,.012));if(s)add(g,k.text(s,{h:pw(o.h||46)*1.2,color:o.c||'#17181a'}),0,0,mm(3.05));return g};
 const Kn=(r=46,o={})=>{const g=new T.Group;g.add(k.cyl(pw(r+3),mm(.6),HOLE));const n=new T.Group;n.add(k.cyl(pw(r),mm(7),SAT,{top:pw(r*.93),seg:40}));for(let i=0;i<24;i++){const a=i/24*2*A,b=k.box(mm(.5),mm(.35),mm(5.6),RUB);b.position.set(Math.cos(a)*pw(r*.98),Math.sin(a)*pw(r*.98),mm(3.2));b.rotation.z=a;n.add(b)}add(n,k.cyl(pw(r*.74),mm(.4),SAT),0,0,mm(7));add(n,k.cyl(mm(.75),mm(.3),WHT),0,pw(r*.58),mm(7.3));g.add(n);return g};
 const sl=(at,hor)=>{const g=new T.Group;g.add(k.rbox(pw(hor?76:38),pw(hor?38:76),mm(.5),pw(19),HOLE,0));g.add(k.frame(pw(hor?82:44),pw(hor?44:82),mm(1),mm(.5),pw(22),SAT));add(g,k.cyl(mm(1.45),mm(6.5),SIL,{top:mm(1.8)}),hor?at*pw(18):0,hor?0:at*pw(18),mm(.4));return g};
 const tick=(px,py,r,as,m)=>as.forEach(a=>{const t=a*A/180,b=k.box(mm(.75),mm(1.7),mm(.25),M(INK,.6));b.rotation.z=t-A/2;RN(px+Math.cos(t)*r,py-Math.sin(t)*r,b,2)});
 const OV=[56,-56];
 ['R','G','B'].forEach((s,i)=>P('rgb',RN([395,587,779][i],168,key(163,78,s)),{zoom:5,press:1,at:[0,0,0]}));
 [1,2,3].forEach(i=>{const x=[1037,1239,1441][i-1],kx=[1051,1244,1434][i-1];P('ret'+i,RN(x,169,key(163,78,'RET '+i,KEY,{h:42})),{zoom:5,press:1});P('retk'+i,RN(kx,319,Kn()),{zoom:5,turn:1});tick(kx,319,58,[150,120,90,60]);[['1',-66,-38],['2',-39,-67],['3',0,-76],['4',40,-65]].forEach(([t,dx,dy])=>LT(kx+dx,319+dy,t,27))});
 LT(197,160,'POWER',28);{const g=new T.Group;g.add(k.ring(mm(2.6),mm(2),mm(.8),SIL));add(g,k.cyl(mm(2),mm(1.2),M('#3f8f4f',.3,.1),{top:mm(1.5)}));P('power',RN(197,209,g),{zoom:4})}
 {const g=new T.Group;g.add(k.rbox(pw(213),pw(280),mm(1.6),mm(2),BODY,.01));g.add(k.frame(pw(218),pw(285),mm(1),mm(.45),mm(2.2),HOLE));add(g,k.box(mm(.4),pw(270),mm(.3),HOLE),-pw(50),0,mm(1.6));for(const y of[75,0])add(g,k.box(pw(26),pw(11),mm(.4),PIT),-pw(80),pw(38)-pw(75-y),mm(1.6));
  const u=new T.Group,ub=(a,b,x,y,r=0)=>{const o=k.box(pw(a),pw(b),mm(.3),M(INK,.6));o.rotation.z=r;add(u,o,x*pw(1),y*pw(1),0)};ub(60,4,0,0);ub(22,4,-4,9,.75);ub(20,4,12,9);ub(22,4,4,-9,-.75);ub(16,4,20,-10+2-2);add(u,k.cyl(pw(6),mm(.3),M(INK,.6)),-pw(30),0);add(u,k.cyl(pw(5),mm(.3),M(INK,.6)),pw(22),pw(10));add(u,k.box(pw(9),pw(9),mm(.3),M(INK,.6)),pw(28),-pw(10));add(g,u,pw(60),pw(102),mm(1.6));P('usb',RN(193,401,g),{zoom:5})}
 /* printed frames */
 const box2=(a,b,c,d)=>{const g=k.frame(pw(b-a),pw(d-c),mm(.2),mm(.35),mm(2),M(INK,.6));return RN((a+b)/2,(c+d)/2,g,1.95)};
 const ln=(pts)=>pts.forEach((p,i)=>{const q=pts[i+1];if(!q)return;const hz=p[1]==q[1];RN((p[0]+q[0])/2,(p[1]+q[1])/2,k.box(hz?pw(Math.abs(q[0]-p[0])):mm(.35),hz?mm(.35):pw(Math.abs(q[1]-p[1])),mm(.2),M(INK,.6)),1.95)});
 ln([[327,387],[510,387],[510,774],[168,774],[168,588],[327,588],[327,387]]);ln([[527,387],[1490,387],[1490,553],[995,553],[995,774],[527,774],[527,387]]);
 LT(359,556,'ND',32);LT(359,749,'CC',32);LT(257,618,'FILTER LOCAL',26);
 P('nd',RN(422,496,Kn()),{zoom:5,turn:1});tick(422,496,58,[150,120,90,60,30]);[['1',-66,-38],['2',-39,-67],['3',0,-76],['4',40,-65],['5',66,-38]].forEach(([t,dx,dy])=>LT(422+dx,496+dy,t,27));
 P('cc',RN(422,701,Kn()),{zoom:5,turn:1});tick(422,701,58,[150,120,90,60,30]);[['A',-68,-38],['B',-39,-65],['C',0,-77],['D',40,-65],['E',67,-38]].forEach(([t,dx,dy])=>LT(422+dx,701+dy,t,27));
 P('filterlocal',RN(257,694,key(94,94,'',KEY,{f:1})),{zoom:5,press:1});
 [['hposi',584,496,'H-POSI',416],['vposi',745,496,'V-POSI',416],['width',584,701,'WIDTH',619],['height',745,701,'HEIGHT',619]].forEach(([id,x,y,s,ly])=>{P(id,RN(x,y,Kn()),{zoom:5,turn:1});LT(x,ly,s,27);tick(x,y,56,[90,-55,-125])});
 LT(906,419,'STORE',28);P('store',RN(906,499,key(94,94,'',KEY,{f:1})),{zoom:5,press:1});P('on',RN(906,697,key(92,92,'ON',KEY,{h:50})),{zoom:5,press:1});
 LT(1237,412,'CURSOR',38);[1,2,3].forEach(i=>P('cursormem',RN([1081,1235,1388][i-1],496,key(92,92,''+i,KEY,{h:40})),{zoom:5,press:1}));
 LT(1082,642,'ASSIGN',26);P('assign',RN(1082,709,key(92,92,'',SAT)),{zoom:5,press:1});
 {const a=RN(1324,787,k.frame(pw(333),pw(410),mm(.2),mm(.35),mm(2),M(INK,.6)),1.95);a.visible=false;ln([[1157,574],[1490,574],[1490,984],[1157,984],[1157,574]])}
 [['colordetail',1205,'COLOR\nDETAIL'],['zoomlink',1310,'ZOOM\nLINK'],['focusbar',1415,'FOCUS\nASSIST BAR']].forEach(([id,x,s])=>{P(id,RN(x,709,sl(-1)),{zoom:5});LT(x,608,s,23);LT(x,653,'ON',22);LT(x,768,'OFF',22)});
 LT(1317,811,'VF DETAIL',32);
 {const g=new T.Group;g.add(k.frame(pw(190),pw(190),mm(1.4),mm(1),mm(1.6),SAT));g.add(k.rbox(pw(178),pw(178),mm(.8),mm(1),GLOSS,0));add(g,k.text('1',{h:mm(12),color:'#8d8f8f',w:800}),0,0,mm(.85));P('backtally',RN(1630,703,g),{zoom:5})}
 [['uptallysw',171,-1,'UP TALLY',820,171],['sizemarker',294,-1,'SCREEN SIZE\nMARKER',832,291],['marker',405,-1,'MARKER',820,421],['mixvf',518,-1,'MIX VF',820,518],['display',630,1,'DISPLAY',820,628]].forEach(([id,x,a,s,ly,lx])=>{P(id,RN(x,906,sl(a)),{zoom:5});LT(lx,ly,s,23);if(id!='sizemarker')LT(x,849,'ON',22);if(id!='display')LT(x,965,'OFF',22)});
 LT(578,902,'OFF',22);LT(628,965,'MENU',22);LT(228,894,'ON',22);for(const y of[877,910,943])RN(255,y,k.cyl(mm(.55),mm(.2),M(INK,.6)),2);RN(255,893,k.box(mm(.3),pw(33),mm(.2),M(INK,.6)),2);
 RN(333,874,k.frame(pw(20),pw(14),mm(.2),mm(.35),mm(.1),M(INK,.6)),2);for(const s of[-1,1])RN(333+s*8,874,k.box(pw(5),pw(14),mm(.2),M(INK,.6)),2);RN(333,906,k.frame(pw(20),pw(14),mm(.2),mm(.35),mm(.1),M(INK,.6)),2);for(const s of[-1,1])RN(333+s*4,906,k.box(mm(.3),pw(14),mm(.2),M(INK,.6)),2);
 ln([[684,830],[738,830]]);ln([[932,830],[994,830],[994,984],[684,984],[684,830]]);LT(836,829,'MENU SELECT',28);LT(732,945,'CANCEL',23);LT(838,945,'ENTER',23);
 P('menuselsw',RN(777,904,sl(0,1)),{zoom:5});P('menusel',RN(926,906,Kn(54)),{zoom:5,turn:1});
 LT(1082,834,'EXT',28);P('ext',RN(1082,914,key(94,94,'',SAT,{f:1})),{zoom:5,press:1});
 P('vfdetail',RN(1234,912,Kn()),{zoom:5,turn:1});tick(1234,912,58,[90,-55,-125]);LT(1387,853,'VF ASSIGN',23);P('vfassign',RN(1385,918,key(92,92,'',SAT)),{zoom:5,press:1});
 P('call',RN(1608,914,key(94,94,'CALL',RED,{f:1,h:36,c:'#f4e9e6'})),{zoom:5,press:1});
 /* memo clip and memo plate: covers part of the panel when folded in (p. 6, p. 8). The clip is an extra, so the controls below stay visible */
 {const g=new T.Group,q=new T.Group;const pl=[[-88,130,3],[-85,133],[-66,133,3],[-64.5,152,3],[-60,157],[0,157],[7,146,3],[8,140],[8,78],[-9,78],[-10,85],[-64,85],[-65,78],[-80,78],[-80,86],[-86,92,3],[-86,130]];
  const a=k.ext(rs([[-85.5,131,4],[-65,131,4],[-64,149,3],[-58,155],[0,155],[7,145,3],[8,102],[-85.5,102]].map(([x,h,r])=>[mm(x*1.017),mm((h*1.023-100)*ca),mm(r||0)])),mm(1.5),TRIM,.01);add(q,a,0,0,mm(9.5));
  const b=k.ext(rs([[-85.5,103],[8,103],[8,79,2],[-9.5,79],[-9.5,85],[-63.5,85],[-63.5,79],[-79,79],[-79,88,2],[-85.5,93,3]].map(([x,h,r])=>[mm(x*1.017),mm((h*1.023-100)*1.01),mm(r||0)])),mm(1.5),TRIM,.01);const pb=plane(V(399.8,100,0),[0,0,-1],[15,-2,0],g);add(pb,b,0,0,mm(9.5));
  const pa=plane(V(399.8,100,0),[0,0,-1],[60,9,0],g);pa.add(q);
  /* the spring clip */
  const c=k.rbox(mm(60),mm(27),mm(1.6),mm(3),BLK,.02),cg=k.group(pa,mm(-30),mm((142*1.023-100)*ca-4),mm(12));cg.rotation.x=-.12;cg.add(c);for(let i=0;i<7;i++)add(cg,k.box(mm(52),mm(.7),mm(.6),SAT),0,mm(12.4+i*1.2-1),mm(1.4));add(cg,k.rbox(mm(60),mm(11),mm(3.4),mm(3),BLK,.03),0,mm(15),mm(.8));for(const s of[-1,1]){add(cg,k.cyl(mm(3),mm(1),DSIL),s*mm(23.6),mm(16),mm(3.8));add(cg,k.cyl(mm(3.8),mm(.6),SAT),s*mm(12.2),-mm(1),mm(1.6))}
  sc.add(g);k.extra('memo',g);P('memoclip',g,{zoom:9,at:[X(408),H(135),Z(30)],n:[1,.1,0]})}
 {const g=new T.Group;g.add(k.rbox(pw(392),pw(102),mm(1.5),mm(1.2),TRIM,.01));g.add(k.frame(pw(396),pw(106),mm(1),mm(.35),mm(1.4),HOLE));for(const[x,y]of[[-67,21],[67,21],[-67,-22],[67,-22]])add(g,k.box(pw(96),pw(17),mm(.4),HOLE),pw(x),pw(y),mm(1.5));P('memoclip',RN(656,311,g),{zoom:6})}
 /* pan-friction screw */
 {const g=new T.Group;g.add(k.cyl(mm(7),mm(3),SAT));g.add(k.ring(mm(7.6),mm(7),mm(2),HOLE));const b=k.box(mm(12),mm(1.8),mm(.4),HOLE);b.rotation.z=.6;add(g,b,0,0,mm(2.8));P('panfriction',add(PA,g,0,mm(89.3*ca),mm(1.6)),{zoom:6,turn:1})}
 /* ---------- viewfinder space: connector and turning plate ---------- */
 {const x=CX-Math.sqrt(R0*R0-30*30),g=new T.Group;g.add(k.rbox(mm(61),mm(16),mm(9),mm(.6),SAT,.01));add(g,k.dsub(mm(38),mm(9.6),25),0,0,mm(9));P('vfconn',add(plane(V(x-4,220.5,0),[0,0,-1],[1,0,0]),g),{zoom:7,n:[0,0,1],az:.35});}
 {const g=plane(V(239,202.2,0),[0,0,-1],[0,1,0]),q=new T.Group;g.add(q);q.add(k.cyl(mm(59),mm(5),SAT,{seg:80}));add(q,k.ring(mm(59),mm(55),mm(2),BLK),0,0,mm(5));add(q,k.cyl(mm(8),mm(1.5),DSIL),0,0,mm(5));
  /* V-shaped recess: two rails, wider at the opening */
  for(const s of[-1,1]){const r=k.ext(rs([[mm(-40),s*mm(21)],[mm(40),s*mm(12)],[mm(40),s*mm(29),.05],[mm(-40),s*mm(35),.05]].sort(()=>0)),mm(9),DSIL,.02);add(q,r,0,0,mm(5));for(const x of[-28,28])add(q,scr(mm(2.6),SIL),mm(x),s*mm(x<0?27:22),mm(14))}
  const l=new T.Group;add(l,k.rbox(mm(34),mm(9),mm(4),mm(3),SAT,.02),mm(12),0,0);add(l,k.rbox(mm(12),mm(11),mm(6),mm(3),RUB,.02),mm(27),0,0);l.rotation.z=.25;add(q,l,mm(12),-mm(58),mm(3));
  P('panplate',g,{zoom:10,at:[0,0,mm(14)],n:[0,.35,1]})}
 /* ---------- intercom panel in the rear of the base ---------- */
 const PI=plane(V(378,32.2,0),[0,0,-1],[64.5,-8,0]),ip=(xr,yr,o,up=1.6)=>add(PI,o,mm(xr*1.017),mm(yr*1.023-32.2),mm(up)),it=(x,y,s,h=2.6)=>ip(x,y,TX(s,h));
 ip(0,43.7,k.rbox(mm(179),mm(37),mm(1.6),mm(2.5),DARK,.005),0);
 for(const s of[-1,1]){ip(s*96.5,42,k.rbox(mm(11),mm(35),mm(.5),mm(2.5),HOLE,0),0);ip(s*109,s<0?38:58,k.cyl(mm(5.6),mm(1.4),SAT),0)}
 const IK=(id,x,y,s,ly)=>{const g=Kn(46);P(id,ip(x,y,g),{zoom:5,turn:1});it(x,ly??y+8.6,s);for(const a of[-55,-125,90]){const t=a*A/180,b=k.box(mm(.6),mm(1.4),mm(.2),WHT);b.rotation.z=t-A/2;ip(x+Math.cos(t)*5.7,y+Math.sin(t)*5.7,b)}};
 const IS=(id,x,y,p)=>P(id,ip(x,y,sl(p,1)),{zoom:5});
 const ix=(id,x,f)=>{const g=new T.Group,r=k.xlr(5,{r:mm(9.6),m:DSIL,a:f>0?A/5:A-A/5});g.add(k.cyl(mm(10),mm(1),SAT));g.add(r);for(const s of[-1,1]){const e=k.cyl(mm(3),mm(1.2),DSIL);add(g,e,-s*f*mm(11)*-1*-1,s*mm(8)*1,0);add(g,k.cyl(mm(1.6),mm(.3),HOLE),-s*f*mm(11),s*mm(8),mm(1.2))}add(g,k.rbox(mm(5.6),mm(10),mm(3),mm(1),SIL,.01),f*mm(14),0,0);add(g,k.box(mm(3),mm(5),mm(1.6),SAT),f*mm(11),0,0);P(id,ip(x,42,g),{zoom:6});it(x,28.6,id=='intercom1'?'INTERCOM 1':'INTERCOM 2',3)};
 ix('intercom1',-61,-1);ix('intercom2',62.5,1);
 if(id=='ce'){
  [['eng',-40.2,'ENG'],['prod',-10,'PROD'],['pgm1',11.7,'PGM1'],['pgm2',41.4,'PGM2']].forEach(([i,x,s])=>IK(i,x,34,s,42.4));IK('trackerlevel',26.6,49.5,'TRACKER',58.4);
  IS('micline1',-8.6,50.2,0);IS('micline2',41.4,50.2,0);it(-8.6,59.6,'MIC1',2.8);it(41.4,59.6,'MIC2',2.8);for(const x of[-8.6,41.4])it(x,56,'ENG  OFF  PROD',2.3)}
 else{
  [[1,-40.2,-25,-10],[2,11.7,26.6,41.4]].forEach(([n,a,b,c])=>{IK('pgm1-'+n,a,34,'PGM1',42.4);IK('incomlevel'+n,b,49.5,'INTERCOM',40.8);IK('pgm2-'+n,c,34,'PGM2',42.4);IS('line'+n,a,50.2,-1);IS('levelmic'+n,c,50.2,0);it(a,55.8,'ENG  PROD',2.3);it(c,59.4,'MIC',2.8);it(c,55.8,'PTT  OFF  ON',2.3)});ip(0,44,k.box(mm(.35),mm(33),mm(.2),WHT))}
 /* rear bar with its two arms, and the accessory bracket discs */
 both(s=>{const z0=93.5,z1=103.5,a=slab([[366,0],[434,.4,2],[444,4,5],[446.5,13,6],[443,22,5],[434,25.5,5],[424,23,3],[417,24.5,3],[390,37.5,3],[381,46,3],[379,58],[366,58]],s>0?z0:-z1,s>0?z1:-z0,BASE,.02,[...Array(20)].map((_,i)=>[434+7*Math.cos(i/10*A),13+7*Math.sin(i/10*A)]));
  const q=plane(V(434,13,s*z1),[s,0,0],[0,0,s]);add(q,k.cyl(mm(6.8),mm(.4),DSIL),0,0,-mm(2));
  const g=plane(V(395,16,s*103),[s,0,0],[0,0,s]);g.add(k.cyl(mm(15),mm(16),SAT,{seg:56}));add(g,k.cyl(mm(12),mm(.5),BASE,{seg:48}),0,0,mm(15.7));for(const[x,h]of[[0,9],[-7,-6],[7,-6]])add(g,k.cyl(mm(2.6),mm(.4),HOLE),s*mm(x),mm(h),mm(16.1));add(g,k.cyl(mm(4.8),mm(1),DSIL),-s*mm(5.7),mm(1),mm(16));P('bracket',g,{zoom:7,at:[0,0,mm(16)]});
  slab([[405,5],[418,5,4],[424,11,5],[420,18,4],[407,24]],s>0?103:-107,s>0?107:-103,BASE,.02)});
 {const g=plane(V(434,13,-95),[1,0,0],[0,0,1]);g.add(k.cyl(mm(12.3),mm(190),SAT,{seg:40}));for(let i=0;i<26;i++){const a=i/26*2*A,b=k.box(mm(1),mm(1.1),mm(184),RUB);b.position.set(mm(12.4)*Math.cos(a),mm(12.4)*Math.sin(a),mm(95));b.rotation.z=a;g.add(b)}}
}
const url='https://www.adorama.com/col/productManuals/SOHDC2000B.pdf';
const INT='Studio camera for large hanger-mount lenses. Click any part to see what it does.';
Guide({title:'Sony HDC-2000',maker:'Sony',intro:INT,example:'filter',
 manual:{name:'HDC2000 operation manual (PDF)',url,date:'Sony, 1st edition, revised 5',note:'This copy is not on Sony\'s own site. The product pictures were used only to check colours and the shape of the 3D model.'},
 models:[{id:'jn',n:'JN intercom panel',over:{intro:INT+' Shown with the intercom panel for the USA, Canada and other countries.'}},{id:'ce',n:'CE intercom panel',over:{intro:INT+' Shown with the intercom panel for Europe, which has one set of volume controls for both headsets.'}}],
 groups:[{id:'panel',n:'Control panel: picture, filters, tally',zoom:8},{id:'vfc',n:'Control panel: viewfinder and menu',zoom:8},{id:'cursor',n:'Control panel: box cursor',zoom:7},{id:'inter',n:'Intercom panel',zoom:8},{id:'out',n:'Side with the video connectors',zoom:9},{id:'aud',n:'Side with the audio connectors',zoom:9},{id:'front',n:'Lens and front',zoom:10},{id:'vfm',n:'Viewfinder mount',zoom:10},{id:'body',n:'Body and accessories',zoom:14}],
 extras:[{id:'memo',n:'Memo clip',on:0}],
 views:{three:{n:'Overview',az:36,el:18,d:24,t:[0,-.2,0]},panel:{n:'Control panel',az:90,el:6,d:10,t:[4,-1.1,0]},side:{n:'Video side',az:0,el:3,d:25,t:[0,-.2,0]},front:{n:'Front',az:-90,el:4,d:24,t:[0,0,0]},rear:{n:'Rear',az:90,el:5,d:23,t:[0,0,0]},right:{n:'Audio side',az:180,el:4,d:25,t:[0,-.2,0]},top:{n:'Top',az:20,el:60,d:25}},
 center:[0,-.2,0],floor:-4.35,dist:25,controls,build:(k,id)=>build(k,id),start:{n:'Pick a control',what:'Drag to turn the camera. Click a button, switch or connector to read what it does, or start with the buttons below the camera.'},
 tasks:[
 {n:'Use the ND filter in bright light',say:'nd, neutral density, grey filter, sun, too bright, grijsfilter',steps:['Press FILTER LOCAL so that it lights up.','Turn the ND knob: 1 is clear, 2 is 1/4, 3 is 1/8, 4 is 1/16 and 5 is 1/64 ND.','The number appears at the bottom left of the viewfinder.'],c:['filterlocal','nd'],p:[8,20]},
 {n:'Change the colour temperature filter',say:'cc filter, 3200k, 4300k, 6300k, 8000k, daylight filter, cross filter, star filter, kleurfilter',steps:['Press FILTER LOCAL so that it lights up.','Turn the CC knob: A cross filter, B 3200K, C 4300K, D 6300K, E 8000K.'],c:['filterlocal','cc'],p:8},
 {n:'See better if the picture is sharp',say:'focus assist, peaking, blurry, focus help, scherpstellen',steps:['Turn up VF DETAIL. Focus is best where the edges are strongest.','Set COLOR DETAIL to ON to give the edges a colour.','Set FOCUS ASSIST BAR to ON to see a level indicator. Focus is best at its highest level.'],c:['vfdetail','colordetail','focusbar'],go:'04|0',p:[9,15,16]},
 {n:'Check focus in a flat or very bright picture',say:'vf dynamic contrast, hazy, fog, low contrast, bright area',steps:['Open OPERATION > VF DYNAMIC CONTRAST. The page is there only when CAM MODE is 4K/HDR MODE.','Set DYNAMIC CONTRAST to ON and set the GAIN.','Choose HIGHLIGHT for bright areas, or FOGGY for a hazy picture. Only the viewfinder changes.'],go:'08|0',p:[18,36]},
 {n:'Show the return picture in the viewfinder',say:'return video, ret, program, terugbeeld',steps:['Choose the return picture with the RET 1, 2 or 3 knob.','Press the RET button above it. Press it again to go back to the camera picture.'],c:['retk1','ret1'],go:'15|0',p:10},
 {n:'Mix the return picture with my own',say:'mix vf, overlay, line up shot, mengen',steps:['Set MIX VF to ON.','Press RET 1 or RET 2.','Set how it mixes on the VF OUT page.'],c:['mixvf','ret1'],go:'12|1',p:[9,38]},
 {n:'Show markers for 4:3 or another shape',say:'aspect ratio, screen size, safe area, 14:9, beeldverhouding, kader',steps:['Choose the shape with ASPECT on the VF MARKER page.','Set SCREEN SIZE MARKER to the middle position for lines, or to the upper one to darken the rest.'],c:['sizemarker','marker'],go:'03|5',p:[9,34]},
 {n:'Put a box in the viewfinder',say:'cursor, frame a graphic, logo position, kader',steps:['Press the ON button of the cursor.','Set the box with H-POSI, V-POSI, WIDTH and HEIGHT.','Press STORE to keep it in memory, and use CURSOR 1, 2 and 3 to bring boxes back.'],c:['on','hposi','store','cursormem'],go:'10|0',p:[9,10]},
 {n:'Show zebra stripes',say:'zebra, overexposed, highlights, too bright, exposure help',steps:['Open OPERATION > ZEBRA in the menu.','Set ZEBRA to ON and choose 1, 2 or both.','Set the video level where the stripes start.'],go:'09|0',p:37},
 {n:'Talk to the crew',say:'intercom, headset, talkback, engineer, producer, spreken',steps:['Connect the headset to INTERCOM 1 or 2.','Choose the type of headset on the HEADSET MIC page.','Choose the producer or engineer line on the intercom panel.','Turn the microphone on there.'],c:['intercom1','line1','levelmic1','micline1'],go:'16|0',p:[10,11,40]},
 {n:'Change what a button does',say:'assign button, custom button, assignable, knop instellen, 5600k',steps:['Open OPERATION > SWITCH ASSIGN1.','Choose a function for the ASSIGN button under ASSIGNABLE.','VF ASSIGN sets the button of that name.'],c:['assign','vfassign'],go:'13|0',p:38},
 {n:'Send the camera picture to a monitor',say:'monitor output, sdi, test out, clean feed, beeld naar monitor',steps:['Connect the monitor to SDI MONI.','Open MAINTENANCE > SDI OUT and set SDI-MONI OUT to MAIN.','For an analog monitor use TEST OUT with OUTPUT at VBS.'],c:['sdimoni','testout'],go:'M12|3',p:19},
 {n:'Save a look and use it again',say:'scene file, store, recall, preset, instelling opslaan',steps:['Open PAINT > SCENE FILE.','Choose a file number and run STORE.','To use a look, only choose its number. STANDARD brings back the standard picture.'],go:'P20|0',p:46},
 {n:'Open all the menus',say:'top menu, paint menu missing, maintenance menu, alle menus',steps:['Hold the MENU SELECT switch at ENTER and set DISPLAY from OFF to MENU.','Move the arrow to TOP and push ENTER.','Choose OPERATION, PAINT, MAINTENANCE, FILE or DIAGNOSIS.'],c:['menuselsw','display'],go:'act:top',p:21},
 {n:'Remove the text from the viewfinder',say:'hide text, status off, clean viewfinder, tekst uit',steps:['Set the DISPLAY switch to OFF.','To hide only some texts, use the VF DISPLAY page.'],c:['display'],go:'01|0',p:[9,33]},
 {n:'Turn the tally lamp off',say:'red light, on air light, tally lamp uit',steps:['Set UP TALLY to OFF. The up tally lamp and the tally lamp of the lens stay dark.'],c:['uptallysw','uptally'],p:[6,9]},
 {n:'Attach the lens',say:'mount lens, box lens, hanger mount, lens plaatsen',steps:['Lock the pan and tilt of the tripod.','Loosen the lens-lock knob and turn the lens lock flat.','Line up the pin with the notch, hook the lens over the projection and push it against the camera.','Turn the lens lock upright and tighten the knob.'],c:['projection','notch','lenslock','lockknob'],p:13}],
 menus:{frame:'menu.html',title:'Viewfinder menus',intro:'Practise the menus here before you touch a real camera. Turn the knob and push the switch as you would on the camera, or choose a page from the list. The list covers all 73 menu pages. Pages that the manual does not draw are a plain text list.',tabs},
 modelNote:'The 3D model follows Sony\'s drawings on pages 6, 8, 10, 11 and 60: the base is 442 mm long, the camera 381 mm high and 368 mm wide over the handles, with the lens axis 200 mm above the base. Sony names the sides as seen from the front: its "right side" has the video connectors.',
 unsure:['The mounting plate for the viewfinder. The manual draws it only small and at an angle, so its size and its lever are estimated.','How deep the pockets in the front, the hand space behind the handles and the space for the viewfinder are.','The camera cable connector: the manual draws its block from the side only. The contacts inside are not drawn.','The underside. The manual does not show it from below, so the two holes for the V-wedge shoe are left out.'],
 gaps:['The model shows the centre mount. In the offset mount, which the manual also draws on page 60, the lens axis is 15 mm to one side and the front looks a little different.',
 'The product pictures show a light and a dark version. The model has the light one.',
 'The viewfinder is sold separately and has its own manual, so it is not on the model.',
 'The two bars at the back of the up tally housing, the round socket and the lever plate below the lens mount are in Sony\'s drawings, but the manual does not name them. They are on the model, but you cannot select them.',
 'The number 1 on the lamps and the plates is only an example.',
 'The manual does not say what the STORE button and the CURSOR 1, 2 and 3 buttons need in which order when you store a box.',
 'The manual lists many picture settings without explaining them. The practice menu tells you when that is the case.','The manual draws only these menu pages: 04, 05, 07, 08 and P01, the TOP menu, the list of USER menus to edit, and the contents of the OPERATION menu. The practice menu follows those drawings. The other pages are a plain text list from the tables, marked as not pictured in the manual. Values that depend on your camera are left empty.','The manual does not draw the character entry screen, so the practice menu does not open it.','The viewfinder markers are described in the manual, but not drawn, so they are not shown.','How the control unit and remote panels work is in their own manuals.'],
 sources:[{n:'Sony product pictures of the HDC2000, light version (hosted by Adorama)',url:'https://www.adorama.com/sohdc2000w.html'}]});
}

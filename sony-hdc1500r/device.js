/* Sony HDC1500R, HDC1400R, HDC1550R and HDC1450R. Source: Operation Manual in French, 4-148-706-02(1). Printed page = PDF page. */
{
const RETN='You can give this button another job in the menu.',SY=['1500','1400','1550','1450'],CE=['ce'],FIB=['1500','ce'],STD='Works only without a control unit or remote panel.';
const controls=[
/* handle */
{id:'incom1',n:'INCOM button',g:'handle',what:'Turns on your intercom 1 microphone while you hold it, so you can talk to the crew.',use:RETN,p:12,go:'10|4'},
{id:'ret1-handle',n:'RET 1 button on the handle',g:'handle',what:'Shows return video 1 from the camera control unit in your viewfinder while you press it.',use:'It does the same as RET 1 at the side and on the rear panel. '+RETN,p:12,k:'return video',go:'10|3'},
{id:'shoe',n:'Accessory shoe',g:'handle',what:'Holds an accessory with a 1/4-inch screw.',p:11},
{id:'tally',n:'Tally lamp and switch',g:'handle',what:'Lights when the control unit receives a tally signal.',pos:[['ON','The lamp can light'],['OFF','The lamp stays dark']],use:'It also lights when CALL is pressed. The CALL/TALLY menu page sets which calls light it.',p:[15,55],go:'M08|0',k:'red light on air'},
{id:'vfconn',n:'VF connector',g:'handle',what:'Takes the viewfinder cable.',spec:[['Connector','20-pin']],p:[11,64],k:'viewfinder'},
{id:'vfring',n:'Viewfinder left-right ring',g:'handle',what:'Loosen it to slide the viewfinder left or right, then tighten it again.',use:'You also loosen it when you attach or remove the viewfinder.',warn:'Do not leave the camera with the eyepiece facing the sun. Sunlight focused in the viewfinder can start a fire.',p:[11,21]},
{id:'vflever',n:'Viewfinder front-rear lever and lock knob',g:'handle',what:'Loosen both to slide the viewfinder forward or back. Tighten both when the position is right.',use:'The lever is on the operator\'s side and the lock knob is on the other side.',p:[11,21]},
{id:'strap',n:'Shoulder strap posts',g:'handle',what:'Clip one end of a shoulder strap to each post. One is on the front leg of the handle, the other at the rear of the body.',p:[11,15]},
/* lens and front */
{id:'mount',n:'Lens mount',g:'front',what:'Where the lens attaches. Line up the pin on the lens with the notch at the top of the mount.',spec:[['Sensor','Three 2/3-type progressive CCDs, 1920 x 1080']],use:'After changing a lens, check the flange focal length. See "Set the back focus" under How to.',p:[11,20,63]},
{id:'lenslever',n:'Lens fixing lever',g:'front',what:'Locks the lens in the mount.',pos:[['Push up','Frees the lens or the mount cap'],['Push down','Locks the lens']],warn:'Support the lens with your hand until the lever is down.',p:[11,20]},
{id:'cap',n:'Lens mount cap',g:'front',what:'Covers the mount when no lens is fitted. Lift the lens fixing lever to take it off.',warn:'Always fit the cap when there is no lens.',p:11},
{id:'lensclamp',n:'Lens cable clamp',g:'front',what:'Holds the lens cable in place.',p:[11,20]},
{id:'lensconn',n:'LENS connector',label:'LENS',g:'front',what:'Takes the lens cable, which lets the camera control the lens.',spec:[['Connector','12-pin']],p:[12,64]},
{id:'awb',n:'AUTO W/B BAL switch',label:'AUTO W/B BAL, WHT / BLK',g:'front',what:'Runs automatic white or black balance. The switch springs back to the centre.',pos:[['WHT','Push up and release to set white balance'],['BLK','Push down to set black balance']],use:'The viewfinder shows OK when it worked, or NG if it failed. For white, set WHITE BAL to A or B first.',warn:STD+' During black balance the iris closes and the picture flickers, which is normal.',p:[13,26,27],k:'white balance black balance',try:[['Try white balance','off','awb'],['Try black balance','off','abb']]},
{id:'menusel',n:'MENU SEL knob and ENTER button',g:'front',what:'Moves through the viewfinder menus.',pos:[['Turn','Moves the arrow, or changes a value'],['Push','Selects, or confirms'],['Hold 3 seconds','Returns an item to its standard value']],use:'You can reverse the turning direction with RE.ROTATION on the SWITCH ASSIGN1 page.',p:[13,34,35,45],k:'menu',try:[['Open the menu','menu']]},
{id:'shutter',n:'SHUTTER switch',label:'OFF / ON / SEL',g:'front',what:'Controls the electronic shutter when no control unit is connected.',pos:[['OFF','No electronic shutter'],['ON','Shutter on'],['SEL','Each push moves to the next speed or mode']],use:'Speeds at 59.94i are 1/100, 1/125, 1/250, 1/500, 1/1000 and 1/2000, then ECS, which removes stripes when you film a monitor.',warn:'Under fluorescent or mercury lamps a shutter can make flicker worse. With 50 Hz power, 1/100 reduces it.',p:[14,28],try:[['Step the shutter','off','sel']]},
{id:'incomlevel',n:'INTERCOM LEVEL control',label:'INTERCOM LEVEL',g:'front',what:'Sets the volume in your intercom headset or earphones.',warn:'It works only when the level switch on the rear operation panel is at its front position (FRONT or FRT).',p:14},
{id:'ret2-front',n:'RET 2 button',label:'RET 2',g:'front',what:'Shows the return picture you chose with the RET 2 select switch on the rear panel.',use:RETN,p:14,k:'return video',go:'10|2'},
{id:'mic1',n:'MIC 1 IN connector',g:'front',what:'Input for a microphone on the camera.',spec:[['Connector','XLR 3-pin, female']],warn:'It shares channel 1 with AUDIO IN CH1 at the rear. Set the CH1 switch to FRONT MIC to use this one.',p:[14,19,64]},
{id:'micpower',n:'MIC power switch',g:'front',what:'Sends 48 V power to the microphone on MIC 1 IN.',pos:[['+48V','Power on'],['OFF','No power']],p:14,k:'phantom'},
/* operator's side */
{id:'filterlocal',n:'FILTER LOCAL button',g:'side',what:'Hold it down to unlock the two filter select buttons behind it.',use:'Hold it, press a filter select button until you have the filter you want, then let go.',p:[13,26],k:'nd cc filter'},
{id:'filt1',n:'Left filter select button',g:'side',what:'Hold FILTER LOCAL and press it to change the filter.',pos:[['HDC1500R and HDC1550R','Next ND filter: 1 clear, 2 1/4 ND, 3 1/8 ND, 4 1/16 ND, 5 1/64 ND'],['HDC1400R and HDC1450R','Filter select DOWN']],use:'Choose the filter before you set white balance. Its number appears in the viewfinder.',p:[13,26,27,63],k:'nd neutral density filter'},
{id:'filt2',n:'Right filter select button',g:'side',what:'Hold FILTER LOCAL and press it to change the filter.',pos:[['HDC1500R and HDC1550R','Next CC filter: A cross, B 3200K (clear), C 4300K, D 6300K, E 8000K'],['HDC1400R and HDC1450R','Filter select UP']],use:'The HDC1400R and HDC1450R have one filter wheel: 1 clear, 2 1/4 ND, 3 1/16 ND, 4 1/64 ND and 5 cross filter. Both buttons step through it.',p:[13,26,27,64],k:'cc colour temperature filter cross star'},
{id:'assign',n:'Assignable switch',g:'side',what:'Does whatever you choose in the menu, such as VF DETAIL, 5600K or return video.',use:'Set it on the SWITCH ASSIGN1 page. It is OFF from the factory.',p:[12,45],go:'09|3'},
{id:'gain',n:'GAIN switch',g:'side',what:'Brightens the picture electronically when there is not enough light.',pos:[['L','0 dB'],['M','6 dB'],['H','12 dB']],use:'Those are the factory values. You can change each one on the SWITCH ASSIGN1 page.',warn:STD,p:[13,45],go:'09|0'},
{id:'output',n:'OUTPUT / AUTO KNEE switch',g:'side',what:'Chooses colour bars or the camera picture, and turns auto knee on or off.',pos:[['BARS / OFF','Colour bars'],['CAM / OFF','Camera picture, auto knee off'],['CAM / ON','Camera picture, auto knee on']],warn:STD,p:13,k:'color bars colour bars'},
{id:'whitebal',n:'WHITE BAL switch',g:'side',what:'Chooses which white balance the camera uses.',pos:[['PRST','Preset for 3200K'],['A','Memory A'],['B','Memory B']],use:'Memories A and B are kept when the power is off. Each can hold five values.',warn:STD,p:[13,26,28]},
{id:'display',n:'DISPLAY switch',g:'side',what:'Chooses what text appears in the viewfinder.',pos:[['ON','Settings and status'],['OFF','No status text'],['MENU','The camera menus']],use:'To reach the TOP menu, hold the MENU SEL knob down while you switch from OFF to MENU.',p:[13,34],try:[['ON','display'],['OFF','off'],['MENU','menu']]},
{id:'status',n:'CANCEL/STATUS switch',g:'side',what:'Shows the camera status, or cancels a menu change.',pos:[['STATUS','With no menu open, shows the status screen'],['CANCEL','In a menu, undoes a change or goes back']],p:[13,34,36],try:[['Show status','off','status']]},
{id:'memstick',n:'Memory Stick section',g:'side',what:'Takes a Memory Stick for saving and loading camera settings. The slot and its access lamp are behind this door.',spec:[['Types','Memory Stick, MagicGate Memory Stick, Memory Stick PRO'],['Duo sizes','Only with an adaptor']],use:'Push it in with the label up until it clicks and the lamp lights red. The model keeps the door closed.',warn:'Do not take the stick out or switch the camera off while the lamp is lit or flashing.',p:[13,62,63],go:'F01|1',k:'memory card save settings'},
{id:'campower',n:'CAMERA POWER switch',g:'side',what:'Chooses where the camera gets its power.',pos:[['CCU','From the camera control unit'],['EXT','From the DC IN connector']],p:15},
{id:'call',n:'CALL button',g:'side',what:'Calls the person at the remote panel. The red tally on their RCP or MSU lights.',p:15},
/* right side and base */
{id:'ret1-side',n:'RET 1 button on the side',g:'right',what:'Shows return video 1 in your viewfinder while you press it.',use:'It does the same as RET 1 on the handle and on the rear panel. '+RETN,p:14,k:'return video',go:'10|1'},
{id:'ccu',n:'Camera cable connector (CCU or HDCU/HDFX)',g:'right',what:'The main cable to the camera control unit. It carries pictures, sound, control and power.',spec:[['HDC1500R and HDC1400R','CCU connector, optical/electrical multi cable'],['HDC1550R and HDC1450R','HDCU/HDFX triax connector, to an HDFX100 adaptor']],use:'Pick a model above to see its connector. The HDFX100 links a triax camera to the control unit. The supplied belt holds the cable against the camera.',p:[4,8,15,22,23,64,65],k:'fibre fiber triax'},
{id:'sdi1',n:'SDI 1 connector',g:'right',m:FIB,what:'HD-SDI video output, on the HDC1500R only.',spec:[['Connector','BNC']],use:'For 1080/59.94P or 1080/50P you use two cables: SDI 1 carries link A and SDI 2 carries link B.',warn:'Dual link does not work with a control unit connected.',p:[15,32,64],go:'M12|0'},
{id:'prompter2',n:'PROMPTER2 connector',g:'right',m:FIB,what:'Sends out the second prompter picture, on the HDC1500R only.',spec:[['Connector','BNC, 1 Vp-p, 75 ohms']],warn:'It works only with a control unit that has a prompter 2 input.',p:[15,64]},
{id:'pad',n:'Shoulder pad',g:'right',what:'Slides to balance the camera on your shoulder.',pos:[['Back','Up to 10 mm'],['Forward','Up to 25 mm']],use:'Raise the lever in the middle of the pad, slide it, then lower the lever to lock it.',p:[12,23,24]},
{id:'tripod',n:'Tripod mount',g:'right',what:'Attaches to a VCT-14 tripod attachment.',warn:'Pick a hole in the attachment that suits the weight, and check that it fits the tripod screw. Otherwise the camera can fall.',p:[12,24,25]},
/* operation panel */
...[1,2].flatMap(i=>[
{id:'opret'+i,n:`RET ${i} button on the rear panel`,label:'RET'+i,g:'op',what:`Shows the return picture you chose with the switch next to it, while you press it.`,use:i==1?'If you press both RET buttons, RET 1 wins.':'Use it if you have a second return picture. If you press both RET buttons, RET 1 wins.',p:[16,17],k:'return video'},
{id:'opsel'+i,n:`RET ${i} select switch`,label:'1 / 2 / 3 / 4',g:'op',what:`Chooses which of the four return pictures the RET ${i} button shows.`,p:[16,17],k:'return video'}]),
{id:'light',n:'LIGHT switch',label:'LIGHT',g:'op',what:'Lights up the operation panel.',pos:[['ON','Light on'],['OFF','Light off']],p:[16,17]},
...[1,2].flatMap(i=>[
{id:'pgm1-'+i,n:`PGM1 control, intercom ${i}`,label:'PGM1',g:'op',m:SY,what:`Volume of program sound 1 in intercom ${i}.`,p:16},
{id:'pgm2-'+i,n:`PGM2 control, intercom ${i}`,label:'PGM2',g:'op',m:SY,what:`Volume of program sound 2 in intercom ${i}.`,p:16},
{id:'levelmic'+i,n:`LEVEL/MIC switch, intercom ${i}`,label:'LEVEL / MIC',g:'op',m:SY,what:`Turns the headset microphone of intercom ${i} on or off, and chooses which knobs set the volume.`,pos:[['REAR / ON','Microphone on, volume with INCOM here'],['REAR / OFF','Microphone off, volume with INCOM here'],['FRONT / OFF','Microphone off, volume with INCOM here and INTERCOM LEVEL at the front']],p:16},
{id:'incomlevel'+i,n:`INCOM control, intercom ${i}`,label:'INCOM',g:'op',m:SY,what:`Volume of intercom ${i}.`,p:16},
{id:'line'+i,n:`Line select switch, intercom ${i}`,label:'PROD / ENG',g:'op',m:SY,what:`Chooses the line for intercom ${i}.`,pos:[['PROD','Producer line'],['ENG','Engineer line']],p:16,k:'producer engineer'}]),
{id:'eng',n:'ENG control',label:'ENG',g:'op',m:CE,what:'Volume of the engineer line, for both intercoms.',p:17},
{id:'prod',n:'PROD control',label:'PROD',g:'op',m:CE,what:'Volume of the producer line, for both intercoms.',p:17},
{id:'pgm1',n:'PGM1 control',label:'PGM1',g:'op',m:CE,what:'Volume of program sound 1.',p:17},
{id:'pgm2',n:'PGM2 control',label:'PGM2',g:'op',m:CE,what:'Volume of program sound 2.',p:17},
...[1,2].map(i=>({id:'micline'+i,n:`MIC LINE${i} switch`,label:'MIC LINE'+i,g:'op',m:CE,what:`Chooses who hears you on intercom ${i}.`,pos:[['PROD','The producer line'],['OFF','Microphone off'],['ENG','The engineer line']],p:17})),
{id:'trackerlevel',n:'TRACKER control',label:'TRACKER',g:'op',m:CE,what:'Volume of an intercom connected to the TRACKER connector.',p:17},
{id:'levelsw',n:'LEVEL switch',label:'LEVEL',g:'op',m:CE,what:'Chooses which knobs set your intercom volume.',pos:[['REAR','The knobs on this panel'],['FRONT','The INTERCOM LEVEL control at the front']],p:17},
/* connector panel */
{id:'intercom1',n:'INTERCOM 1 connector',g:'conn',what:'Takes a headset for talking to the crew.',spec:[['Connector','XLR 5-pin, female']],use:'It still works on the engineer line with the camera off, as long as the power LED is red. Match your headset on the HEAD SET page.',p:[18,47,64],go:'11|0'},
{id:'intercom2',n:'INTERCOM 2 connector',g:'conn',what:'Takes a second headset, with its own settings.',spec:[['Connector','XLR 5-pin, female']],use:'Match your headset on the HEAD SET page.',p:[18,47,64],go:'11|4'},
{id:'earphone',n:'EARPHONE jack',label:'EARPHONE',g:'conn',what:'Takes an earphone or headset so you can hear the intercom.',spec:[['Connector','Stereo mini jack']],p:[18,48,64],go:'16|0'},
{id:'tracker',n:'TRACKER connector',label:'TRACKER',g:'conn',what:'Links intercom, tally and similar signals to outside equipment.',spec:[['Connector','10-pin']],p:[18,48,64],go:'15|0'},
{id:'crane',n:'CRANE connector',label:'CRANE',g:'conn',what:'Links viewfinder signals to outside equipment. On the HDC1500R and HDC1400R it also carries external data.',spec:[['Connector','12-pin']],p:[18,64]},
{id:'retctrl',n:'RET CTRL connector',label:'RET CTRL',g:'conn',what:'Takes a CAC-6 return video selector.',spec:[['Connector','6-pin']],p:[18,64]},
{id:'dcin',n:'DC IN connector',label:'DC IN 10.5-17V',g:'conn',what:'Powers the camera from an AC-DN10 adaptor when no control unit is connected.',spec:[['Connector','XLR 4-pin'],['Input','10.5 to 17 V DC']],use:'Set CAMERA POWER to EXT.',p:[15,18,64]},
{id:'dcout4',n:'DC OUT connector, 4-pin',label:'DC OUT',g:'conn',what:'Powers a small accessory, such as a wireless receiver.',spec:[['Connector','4-pin'],['Output','10.5 to 17 V, up to 0.5 A']],p:[18,64]},
{id:'remote',n:'REMOTE connector',label:'REMOTE',g:'conn',what:'Takes an RM-B150 or RM-B750 remote unit, an RCP-700/900 series panel or an MSU-900/950 directly.',spec:[['Connector','8-pin']],warn:'Do not connect a remote panel here while the camera is connected to a control unit.',p:[18,64]},
{id:'prompter',n:'GENLOCK IN/RET IN/PROMPTER connector',g:'conn',what:'Does the job you choose with the switch next to it.',pos:[['GENLOCK IN','Takes in a sync signal, VBS or 3-level. Only without a CCU'],['RET IN','Takes in an analog HD return picture in 1080i. Only without a CCU'],['PROMPTER','Sends out the prompter 1 picture. Only with a CCU']],spec:[['Connector','BNC, 1 Vp-p, 75 ohms']],warn:'SDI signals and 720P do not work for return video here. A picture from RET IN cannot be sent on through TEST OUT or SDI OUT.',p:[18,19,56,64],go:'M15|0',k:'gen lock'},
{id:'gensel',n:'GENLOCK IN/RET IN/PROMPTER switch',label:'GENLOCK IN / RET IN / PROMPTER',g:'conn',what:'Tells the camera what the connector next to it is used for.',pos:[['GENLOCK IN','Sync signal in'],['RET IN','Return picture in'],['PROMPTER','Prompter 1 picture out']],p:[18,19]},
{id:'testout',n:'TEST OUT connector',label:'TEST OUT',g:'conn',what:'Analog output: VBS video, a picture close to the viewfinder signal, HD sync or SD sync.',spec:[['Connector','BNC']],use:'Choose the signal on the TEST OUT page. VBS also needs DOWN CONVERTER at ACTIVE on the POWER SAVE page.',p:[19,31,56],go:'M11|0'},
{id:'sdimoni',n:'SDI 2 or SDI connector',label:'SDI 2 (HDC1500R) / SDI',g:'conn',what:'HD-SDI or SD-SDI output for a monitor.',spec:[['Connector','BNC'],['HDC1500R','Called SDI 2, and also carries link B'],['Other models','Called SDI']],use:'It is off from the factory. Set it to ACTIVE on the POWER SAVE page first, then choose the picture on the SDI-2 OUT or SDI OUT page.',p:[19,31,32,56],go:'M13|0',k:'sdi moni monitor'},
{id:'ch1',n:'AUDIO IN CH1 connector',label:'AUDIO IN CH1',g:'conn',what:'Sound input for channel 1.',spec:[['Connector','XLR 3-pin, female']],p:[19,64]},
{id:'ch1sel',n:'CH1 audio input switch',label:'LINE / FRONT MIC / MIC',g:'conn',what:'Tells the camera what is feeding channel 1.',pos:[['LINE','Line level, 0 dBu'],['FRONT MIC','The microphone on MIC 1 IN'],['MIC','A microphone on AUDIO IN CH1']],p:19},
{id:'ch2',n:'AUDIO IN CH2 connector',label:'AUDIO IN CH2',g:'conn',what:'Sound input for channel 2.',spec:[['Connector','XLR 3-pin, female']],p:[19,64]},
{id:'ch2sel',n:'CH2 audio input switch',label:'LINE / AES/EBU / MIC',g:'conn',what:'Tells the camera what is feeding channel 2.',pos:[['LINE','Line level, 0 dBu'],['AES/EBU','Digital audio, in sync with the camera output. HDC1500R and HDC1400R only'],['MIC','A microphone on AUDIO IN CH2']],warn:'On the HDC1550R and HDC1450R the AES/EBU position does nothing.',p:19},
{id:'chpower',n:'Microphone power switches',label:'+48V / OFF',g:'conn',what:'Send 48 V power to a microphone on AUDIO IN CH1 or CH2. Each channel has its own switch.',pos:[['+48V','Power on'],['OFF','No power'],['Lowest position','No function, no power']],warn:'For +12 V power the camera must be modified.',p:19,k:'phantom'}
];

/* ---------- menu reference: one entry per menu page, plus procedures ---------- */
const MN={OPERATION:'Operation',PAINT:'Paint',MAINTENANCE:'Maintenance',FILE:'File',DIAGNOSIS:'Diagnosis'};
const MW={OPERATION:['For the camera operator: viewfinder, intercom and switch settings.',35],PAINT:['Fine picture adjustments, made while watching a waveform monitor. Usually a video engineer\'s job, and normally done from a remote panel.',35],MAINTENANCE:['System settings and picture settings that rarely change.',35],FILE:['Saves and loads settings. There are five kinds of file: operator, scene, reference, lens and optical block.',[35,58]],DIAGNOSIS:['Shows the condition of the camera. You cannot change camera settings here.',60]};
const how=(n,what,p,x={})=>({n,what,p,...x});
const tabs=[
{n:'How to',items:[
 how('Open the menu','Move the DISPLAY switch from OFF to MENU. The page you used last appears.',34,{go:'act:menu'}),
 how('Reach every menu (TOP)','Hold the MENU SEL knob down while you move DISPLAY from OFF to MENU. "TOP" appears at the top right. Turn the knob to put the arrow on TOP, then push.',[34,36],{go:'act:top'}),
 how('Go to another page','Put the arrow left of the page number and push. The arrow becomes a flashing "?". Turn to the page you want, then push again.',[35,36]),
 how('Change a setting','Turn to the item and push, so the "?" flashes. Turn to change the value; turning faster changes it faster. Push to save.',36),
 how('Undo a change','Push CANCEL/STATUS to CANCEL before you push the knob to save.',36),
 how('Return an item to standard','With the arrow on the item, hold the knob for 3 seconds. If 10 SEC CLEAR is on, holding for another 10 seconds brings back the factory value.',37),
 how('Type a name','Push on the item, choose a position, push, choose a character, push. INS adds a space, DEL deletes, END saves and ESC restores the old name.',[36,37]),
 how('Build your own USER menu','Open TOP, then USER MENU CUSTOMIZE. Pages USER 1 EDIT to USER 19 EDIT start empty and hold up to 10 lines each. Push on a line, choose INSERT, then pick the page and item to add. MOVE, DELETE and BLANK work the same way.',[37,38,39,40]),
 how('Attach a lens','Push the fixing lever up and take off the cap. Line up the lens pin with the notch, insert the lens, and push the lever down while you support the lens. Connect the lens cable and clamp it.',20),
 how('Set the back focus','Open the iris fully and aim at a flange focal length chart about 3 metres away. Loosen the Ff ring screw. Zoom in and focus with the focus ring. Zoom out and focus with the Ff ring only. Repeat until both ends are sharp, then tighten the screw.',20,{k:'flange focal length'}),
 how('Choose a filter','Hold FILTER LOCAL. Press the left select button for the ND filter or the right one for the CC filter. Each press moves to the next filter. On the HDC1400R and HDC1450R the left button is DOWN and the right one is UP, for one filter wheel.',[13,26,27]),
 how('Set black balance','Push AUTO W/B BAL down to BLK and wait for "ABB: OK". Do this on first use, after long storage, after a big temperature change, or after changing gain values in the menu.',[25,26],{go:'act:abb'}),
 how('Set white balance','Set WHITE BAL to A or B and choose the ND and CC filters. Fill the centre of the picture with something white in the same light as your subject. Set the iris, push AUTO W/B BAL to WHT and release. Wait for "AWB: OK".',[26,27],{go:'act:awb',warn:'White must cover more than 10% of the screen, inside a centred rectangle at least 70% as wide and high as the picture. Avoid bright spots.'}),
 how('Set the shutter','Push SHUTTER from ON to SEL to see the current setting for about three seconds. Push SEL again before it disappears to step to the next one.',28,{go:'act:sel'}),
 how('Send a picture to a monitor','On the POWER SAVE page, set SDI-2 OUT (SDI OUT on the other models) to ACTIVE. For HD, set OUTPUT on the SDI-2 OUT page to MAIN (camera), RET (return) or VF (viewfinder). For SD, choose SD-SDI and pick the picture on the DOWN CONVERTER page. For analog, set TEST OUT to VBS.',[31,32],{go:'M13|0',warn:'The viewfinder picture always comes out as 1080i, even when the camera format is 720P.'}),
 how('Send 1080P over two cables','HDC1500R only. On the OUTPUT FORMAT page, choose 1080 lines and 59.94P or 50P. On the POWER SAVE page set SDI-2 OUT to ACTIVE, and on the SDI-2 OUT page set OUTPUT to LINK-B. SDI 1 carries link A and SDI 2 carries link B.',32,{go:'M12|0',warn:'It does not work with a control unit connected.'}),
 how('Slide the viewfinder','For left and right, loosen the big ring at the front, slide, and tighten it. For forward and back, loosen the lever on one side and the lock knob on the other, slide, and tighten both.',21),
 how('Take off the viewfinder','Loosen the left-right ring, pull the viewfinder stopper, and slide the viewfinder out.',22),
 how('Tie the camera cable to the side','Take two +B3x5 screws and a blind screw out of the camera. Fix the belt with the two supplied +B3x8 screws. Bundle the cable with the belt, lock the buckle and pull the belt tight.',[22,23]),
 how('Save settings to a Memory Stick','Put the stick in the slot at the side, label up, until it clicks. Use WRITE on the matching FILE page. READ brings the settings back.',[58,59,62],{go:'F01|1',warn:'With the stick\'s write-protect tab at LOCK you cannot save.'}),
 how('Move the shoulder pad','Raise the lever in the middle of the pad, slide it up to 10 mm back or 25 mm forward, then lower the lever.',[23,24]),
 how('Put the camera on a tripod','Fix a VCT-14 to the tripod. Put the camera on it and slide it forward along the groove. To take it off, hold the red button and pull the lever.',[24,25])]},
{n:'Viewfinder text',what:'What the status texts mean when DISPLAY is at ON or you push STATUS.',p:[33,34],items:[
 how('Z55','Zoom position, from 0 (wide) to 99 (telephoto).',33,{go:'act:display'}),how('EX and D.EXT','EX means a lens extender is in use. D.EXT means the digital extender is in use.',33),
 how('TALK','Your intercom microphone is on.',33),how('5600','5600K mode is on.',33),
 how('1A W:A','The number is the ND filter, 1 to 5. The letter after it is the CC filter, A to E, on the HDC1500R and HDC1550R only. W:A, W:B or W:P is the white balance, where P means PRST, the preset.',33),
 how('0dB and 1/125','Video gain, then the shutter or ECS setting. No shutter text means the shutter is off.',33),
 how('F5.6','Iris of the lens.',33),how('F255','Focus position, 0 to 255, where 255 is infinity. Only with a serial lens.',[33,41]),how('12.5V','Input voltage.',33),
 how('ASSIGNABLE','On the status screen: what the assignable switch does.',34,{go:'act:status'}),
 how('! lines','Settings that differ from what you marked as normal on the "!" IND page.',[34,42],{go:'02|0'}),
 how('OPT LV','Light level on the fibre. CAM is what the camera receives, CCU is what the control unit receives. HDC1500R and HDC1400R only, and it can be wrong with a control unit other than the HDCU1000 or HDCU1500.',34,{go:'act:status'})]},
{n:'Messages',what:'Messages the camera shows in the viewfinder during automatic balance.',p:[26,27],items:[
 how('ABB: OK or AWB: OK','The balance worked and is stored.',[26,27]),
 how('ABB: NG or AWB: NG','Automatic black or white balance failed. The message stays for about three seconds. Try again. If it keeps failing, the camera needs an internal inspection.',[26,27,28])]},
...Object.keys(MENU).map(m=>({n:MN[m],what:MW[m][0],p:MW[m][1],items:MENU[m].map(g=>({n:g.t,at:`Page ${g.no}${g.u?', also '+g.u+' in the USER menu':''}`,what:g.what,p:g.p,go:g.no+'|0',opts:g.items.map((i,j,a)=>{const o=optText(i),q=x=>x&&optText(x).replace(/ \(factory.*?\)/g,'');return i.n+': '+(o.length>120&&a.slice(0,j).some(x=>q(x)==q(i))?`same choices${i.f[0].d>=0?` (factory ${i.f[0].o[i.f[0].d]})`:''}`:o)}).join('. ')}))}))];


const U=30,X=m=>(m-181)/U,Y=m=>(m-120)/U,Z=m=>m/U,A=Math.PI;
const sx=q=>X((q-61)/4.416),sy=q=>Y((1253-q)/4.416); /* pixels on the side drawing, page 77 */
const gz=q=>Z((q-671)/6.64),gy=q=>Y(105-(q-1173)/6.7); /* pixels on the front drawing, lens centre 671,1173 */
/* the side covers are narrower at the front edge, as in the front drawing: mm left out at world x */
const taper=(x,d)=>{const t=Math.min(1,Math.max(0,(x*U+181-4)/150));return d*(1-t*t*(3-2*t))};
function build(k,ver){
 const T=k.T,add=k.put,P=k.part,sc=k.scene;
 const M=(c,r,m=.1)=>k.mat(c,{roughness:r,metalness:m});
 const BODY=M('#1c1d20',.62),COV=M('#202124',.58),PAN=M('#17181b',.72),RUB=M('#121314',.9,0),BLK=M('#08090a',.6),SAT=M('#26282b',.46,.25),SIL=M('#a6a8a5',.36,.85),DSIL=M('#6d7070',.4,.8),LEV=M('#3b3e41',.4,.3),GOLD=M('#d6b257',.3,.9),HOLE=M('#020203',.95,0),WH=M('#e4e6e4',.6,0);
 /* rounded outline: [x,y,r] corners */
 const rs=(pts,r0=0)=>{const s=new T.Shape,n=pts.length,V=i=>new T.Vector2(pts[(i+n)%n][0],pts[(i+n)%n][1]);for(let i=0;i<n;i++){const p=V(i),a=V(i-1),b=V(i+1),r=Math.min(pts[i][2]??r0,p.distanceTo(a)*.48,p.distanceTo(b)*.48),u=p.clone().add(a.clone().sub(p).setLength(r)),v=p.clone().add(b.clone().sub(p).setLength(r));r?0:(u.copy(p),v.copy(p));i?s.lineTo(u.x,u.y):s.moveTo(u.x,u.y);if(r)s.quadraticCurveTo(p.x,p.y,v.x,v.y)}s.closePath();return s};
 const SP=a=>a.map(([x,y,r])=>[sx(x),sy(y),(r||0)/123]); /* side drawing pixels, radius in pixels too */
 const slab=(pts,z0,z1,m,b=.04,r0=0)=>add(sc,k.ext(rs(SP(pts),r0),Z(z1)-Z(z0),m,b),0,0,Z(z0));
 const tube=(pts,r,m,closed)=>k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)),!!closed,'catmullrom',.02),pts.length*8,r,8,!!closed),m);
 const plane=(o,x,n)=>{const z=new T.Vector3(...n).normalize(),a=new T.Vector3(...x).normalize(),y=z.clone().cross(a),g=k.group(null,...o);g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(a,y,z));return g};
 const scr=(r=.055,m=BLK)=>{const g=new T.Group;g.add(k.cyl(r,.025,m,{seg:20}));add(g,k.box(r*1.1,r*.26,.006,HOLE),0,0,.026);add(g,k.box(r*.26,r*1.1,.006,HOLE),0,0,.026);return g};
 /* Domed side cover: outline from the side drawing, depth from the front view profile [[y mm, z mm]...] */
 const cover=(pts,prof,zb,m,cut=0,tp=0)=>{const s=rs(SP(pts)).getPoints(10),ys=s.map(p=>p.y),y0=Math.min(...ys)+1e-4,y1=Math.max(...ys)-1e-4,NY=60,E=[0,.004,.012,.024,.045],pos=[],idx=[],sg=Math.sign(zb);
  const zy=y=>{const v=y*U+120;for(let i=1;i<prof.length;i++)if(v>=prof[i][0]){const[a,b]=[prof[i-1],prof[i]];let t=(v-b[0])/(a[0]-b[0]);return (b[1]+(a[1]-b[1])*Math.min(1,Math.max(0,t)))/U}return prof.at(-1)[1]/U};
  let W=0;for(let j=0;j<=NY;j++){const y=y0+(y1-y0)*j/NY,h=[];for(let i=0;i<s.length;i++){const a=s[i],b=s[(i+1)%s.length];if((a.y-y)*(b.y-y)<=0&&a.y!=b.y)h.push(a.x+(b.x-a.x)*(y-a.y)/(b.y-a.y))}
   const a=Math.min(...h),b=Math.max(...h),w=b-a,cols=[...E.map(e=>[a+Math.min(e*3,w/2),e]),...Array.from({length:13},(_,i)=>{const p=Math.min(.135,w/2);return[a+p+(w-2*p)*(i+1)/14,.045]}),...E.slice().reverse().map(e=>[b-Math.min(e*3,w/2),e])],f=Math.sin(Math.min(1,Math.min(cut==2?99:NY-j,cut==1?99:j)/4)*A/2);
   W=cols.length;for(const[x,e]of cols){const q=e==0?0:Math.sin(Math.min(1,e/.045)*A/2);pos.push(x,y,Z(zb)+(zy(y)-sg*taper(x,tp)/U-Z(zb))*Math.min(q,Math.max(f,.0)))}}
  for(let j=0;j<NY;j++)for(let i=0;i<W-1;i++){const a=j*W+i,b=a+1,c=a+W,d=c+1;sg>0?idx.push(a,b,c,b,d,c):idx.push(a,c,b,b,c,d)}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();return add(sc,k.mesh(g,m))};
 const right=k.face(null,'right',0,0,0),lf=k.face(null,'left',0,0,0),top=k.face(null,'top',0,0,0),R=(x,y,z,o)=>add(right,o,-x,y,-z),L=(x,y,z,o)=>add(lf,o,x,y,z);
 /* round push button as drawn: outer ring, dark cap, small pin mark in the middle */
 const rb=(r=.177)=>{const g=new T.Group;g.add(k.ring(r,r*.8,.03,SAT));g.add(k.cyl(r*.8,.012,HOLE));g.add(k.cyl(r*.62,.07,RUB,{top:r*.55}));add(g,k.cyl(r*.18,.03,SAT),0,0,.065);return g};

 /* ===== main body ===== */
 slab([[76,470,14],[122,407,10],[140,407],[500,432,60],[830,384,60],[1040,378,16],[1098,427,20],[1560,428],[1560,725],[1475,815],[1475,1000],[390,1000],[85,1000],[76,990]],-45,45,BODY,.05);
 /* front leg, rear foot */
 slab([[85,885],[440,885],[400,1000],[345,1115,60],[310,1195,10],[85,1195]],-52,55,BODY,.06);
 slab([[1040,900],[1475,830],[1475,1195,10],[1465,1218],[1106,1218,10],[1104,1150,12],[915,1000,6],[905,975]],-49,56,BODY,.05);
 slab([[1058,1120],[1104,1150],[1104,1218],[1058,1218]],-40,40,SAT,.02);
 slab([[790,1015],[850,1017,30],[880,1030,10],[1058,1184],[1058,1100],[920,995]],-40,48,BODY,.03);
 /* left cover, its shoulder line and the crease above the belly */
 /* the panel stands about 2.5 mm above the cover, as the front drawing shows */
 const OL=[[232,500],[237,540,20],[300,652,60],[352,716,60],[430,783,80],[520,801,40],[1100,801,40],[1305,783],[1250,592,60],[1200,441,30],[1043,436,10],[1015,391,14],[830,399,60],[500,444,60]];
 const PL=[[199,46],[192,46],[190,54],[180,58],[165,60],[150,61],[120,62.5],[60,63]],PB=[[199,44],[190,51.5],[180,55.5],[165,57.5],[150,58.5],[120,60],[99,60.5],[90,59],[80,55],[60,54]];
 cover([[82,492,20],[100,474,10],[230,472],[500,444,60],[830,399,60],[1015,391,14],[1043,436,10],[1200,441,30],[1250,592,60],[1312,842,24],[1300,861,16],[985,979,30],[410,982,20],[432,908,10],[360,890,20],[82,890]],PB,44,COV,0,6);
 cover(OL,PL,46,COV,0,6);
 /* upper rear frame with the cable plate */
 slab([[1040,432],[1500,432],[1500,775],[1440,830],[1040,900]],-49,52,BODY,.05);
 /* lower rear housing, raised in soft steps as drawn */
 {const arc=(p,yb,z0,z1,bv)=>{const c=new T.CatmullRomCurve3(p.map(([x,y])=>new T.Vector3(x,1253-(1257-y)*1.008,0)),false,'centripetal').getPoints(60).map(v=>[v.x,v.y]);slab([...c,[1470,1253-(1257-yb)*1.008]],z0,z1,BODY,bv)};
  arc([[1470,917],[1400,927],[1330,947],[1260,978],[1205,1018],[1168,1065],[1152,1115],[1160,1160],[1190,1195],[1250,1217]],1217,50,57.5,.05);
  arc([[1470,935],[1400,946],[1330,967],[1270,997],[1215,1037],[1180,1083],[1172,1115],[1180,1152],[1210,1185],[1258,1200]],1200,52,60,.07);
  arc([[1470,981],[1400,992],[1330,1012],[1265,1042],[1215,1080],[1195,1117],[1205,1150],[1235,1173],[1268,1182]],1182,55,62,.06)}
 L(sx(1145),sy(1177),Z(56)+.02,scr(.11));

 /* ===== right side ===== */
 const W3=!!ver.triax,TP=W3?16:9,PR=W3?[[193,-50],[181,-60],[177,-79],[160,-80],[103,-82.5],[66,-81],[60,-75],[54,-56]]:[[193,-50],[184,-52],[181,-68],[170,-70],[150,-72],[115,-73.2],[100,-72],[77,-71],[70,-66],[62,-57]];
 const at=(y)=>{for(let i=1;i<PR.length;i++)if(y>=PR[i][0]){const[a,b]=[PR[i-1],PR[i]],t=(y-b[0])/(a[0]-b[0]);return b[1]+(a[1]-b[1])*Math.min(1,t)}return PR.at(-1)[1]};
 slab([[104,520,20],[112,462,10],[500,436,60],[830,396,60],[1022,396,14],[1085,438,20],[1195,440],[1195,700],[104,700]],-50,-44,BODY,.05);
 {const b=W3?1014:979;cover([[104,500,20],[116,466,14],[500,452,60],[830,444,60],[1195,444,24],[1250,592,60],[1312,842,24],[1312,b,20],[104,b]],PR,-44,COV,0,TP);
  /* five groups of three small openings along the top edge and three long slots, as drawn on page 14 */
  const o=(x,y,w,hh)=>{const q=k.rbox(w/U,hh/U,.012,.03,HOLE,0);R(X(x),Y(y),Z(at(y))+taper(X(x),TP)/U-.012,q).rotation.x=y>172?.1:0};
  for(let i=0;i<5;i++)for(const d of[-6,0,6])o(113+i*28+d,175.5,4.6,5);
  o(208,157,114,2.4);o(221,148,87,2.4);o(235,139,60,2.4);
  /* blank name plate and series badge */
  R(X(43),Y(97),Z(at(97))+taper(X(43),TP)/U-.02,k.frame(36/U,13/U,.012,.02,.05,BLK));R(X(72),Y(100),Z(at(100))+taper(X(72),TP)/U-.02,k.frame(12/U,18/U,.012,.02,.05,BLK));R(X(72),Y(101),Z(at(100))+taper(X(72),TP)/U-.03,k.text('R',{h:.32,color:'#c9ccca'}))}
 slab([[104,696],[620,696],[640,1026],[104,1026]],-57,-44,BODY,.02);
 slab([[82,470],[112,470],[112,1010],[82,1010]],-51.5,-44,SAT,.03);
 /* lower rear housing on the right */
 const zl=W3?-81:-70;
 slab([[1470,850],[1346,890,40],[1200,985,40],[1090,1030,40],[1100,1165,30],[1190,1214,20],[1468,1214,10]],zl,-44,BODY,W3?.2:.14);
 /* the HDC1500R has no camera number window */
 P('ret1-side',R(X(24),Y(42),Z(-52)-.03,rb(.19)),{press:1,zoom:6});R(X(16),Y(22),Z(-52)-.03,scr(.09));

 /* CCU connector at the upper rear corner. Fibre and triax versions differ. */
 {const dz=W3?-58:-54,dir=W3?[.25,-.968]:[.2,-.98],c=[X(309),Y(151)],zo=W3?-90:-86;
  const ax=new T.Vector3(dir[0],dir[1],0),hs=k.group(sc,c[0],c[1],0);hs.rotation.z=Math.atan2(dir[1],dir[0])+A/2;
  const Zd=Z(zo),Zi=Z(-48),dep=Zi-Zd;
  add(hs,k.cyl(17/U,dep*.86,SAT,{seg:60}),0,0,Zd+dep*.14).rotation.set(0,0,0);
  {const s=new T.Shape;s.absarc(0,0,17/U,0,A);s.lineTo(-17/U,-19/U);s.lineTo(17/U,-19/U);s.closePath();add(hs,k.ext(s,dep*.8,SAT,.05),0,0,Zd+dep*.08)}
  {const s=new T.Shape;s.absarc(0,0,14/U,A*.02,A*.98);s.closePath();const m=k.ext(s,.05,BLK,.02);add(hs,m,0,.05,Zd+dep*.04-.0)}
  {const s=rs([[-17.5,-19],[-15,-34,2],[15,-34,2],[17.5,-19]].map(([x,y])=>[x/U,y/U]));add(hs,k.ext(s,dep*.72,BODY,.05),0,0,Zd+dep*.12)}
  for(let i=0;i<3;i++)add(hs,k.box(30.6/U,.035,dep*.76,HOLE),0,(-22.5-i*3.6)/U,Zd+dep*.5);
  const g=plane([c[0]+dir[0]*34/U,c[1]+dir[1]*34/U,(Zd+Zi)/2-.12],[0,0,-1],[dir[0],dir[1],0]),q=new T.Group;
  if(W3){add(q,k.cyl(.47,.34,SIL,{seg:48}),0,0,0);for(const h of[.1,.2])add(q,k.ring(.48,.45,.02,DSIL),0,0,h);add(q,k.ring(.36,.3,1.2,SIL),0,0,.3);add(q,k.cyl(.3,.32,HOLE),0,0,.34);add(q,k.ring(.17,.13,.72,DSIL),0,0,.34);add(q,k.cyl(.045,.8,GOLD),0,0,.34)}
  else{add(q,k.ring(.4,.33,.62,SIL),0,0,0);add(q,k.ring(.43,.4,.06,DSIL),0,0,.12);add(q,k.cyl(.33,.1,HOLE),0,0,.0);add(q,k.cyl(.27,.3,BLK),0,0,.04);for(const[x,y,r,m]of[[-.09,.09,.04,WH],[.09,.09,.04,WH],[-.13,-.06,.028,GOLD],[.13,-.06,.028,GOLD]])add(q,k.cyl(r,.33,m),x,y,.04)}
  P('ccu',add(g,q),{zoom:9,n:[.65,-.15,-.75]})}

 /* ===== front plate ===== */
 const fr=k.face(null,'front',X(3.4),0,0),F=(q,r,z,o)=>add(fr,o,gz(q),gy(r),z),FS=(pts,d,m,b)=>k.ext(rs(pts.map(([x,y,r])=>[gz(x),gy(y),(r||0)/200])),d,m,b);
 add(fr,FS([[370,600,10],[440,590],[905,590],[975,600,10],[975,1505,10],[352,1505,20],[322,1308],[318,800,20],[340,710,16],[370,708]],.1,BODY,.025),0,0,-.03);
 const f0=.075;
 /* fins and name plate above the mount */
 for(const x of[548,797])add(fr,FS([[x-7,648],[x+7,648],[x+7,x<600?938:932],[x-7,x<600?944:926]],.1,SAT,.008),0,0,f0);
 for(let i=0;i<7;i++){const x=[577,608,640,671,703,734,766][i]+.0;add(fr,FS([[x-9,646],[x+9,646],[x+9,744],[x-9,744]],.09,SAT,.006),0,0,f0);add(fr,FS([[x-9,836],[x+9,836],[x+9,914],[x-9,914]],.09,SAT,.006),0,0,f0)}
 add(fr,k.rbox(177/6.64/U,82/6.7/U,.09,.03,PAN,.008),gz(671),gy(791),f0);add(fr,k.text('HD  R',{h:.15,color:'#d9dbd8'}),gz(671),gy(783),f0+.094);add(fr,k.text('MULTI FORMAT SERIES',{h:.05,color:'#c9c9c3'}),gz(671),gy(815),f0+.094);
 for(const[x,y,r,s]of[[513,677,19],[831,677,19],[416,895,12],[921,986,12],[416,1305,12],[921,1395,12],[495,1453,19],[933,1453,19]])add(fr,scr(r/6.64/U,BLK),gz(x),gy(y),f0-.005);
 add(fr,k.cyl(27/6.64/U,.04,DSIL),gz(427),gy(994),f0);
 for(const[x,y,r]of[[822,935,27],[827,1409,27]]){const g=new T.Group;g.add(k.cyl(r/6.64/U,.05,SAT));add(g,k.cyl(r*.52/6.64/U,.08,SIL),0,0,.03);add(fr,g,gz(x),gy(y),f0)}
 add(fr,tube([[gz(405),gy(1312),f0],[gz(440),gy(1345),f0],[gz(530),gy(1437),f0],[gz(565),gy(1442),f0],[gz(586),gy(1465),f0],[gz(588),gy(1502),f0]],.012,HOLE));
 /* lens mount: ring with four screw ears, silver bayonet, key plate, sensor opening */
 {const g=new T.Group,r=q=>q/U;g.add(k.cyl(r(38.2),.2,SAT,{seg:80}));for(const[x,y]of[[-27.2,27],[27.2,27],[-27.2,-27],[27.2,-27]]){add(g,k.cyl(r(5),.2,SAT),r(x),r(y),0);add(g,scr(r(3.1),SIL),r(x),r(y),.2)}
  for(let i=0;i<72;i++){const a=i/72*2*A,q=k.box(.03,.035,.12,BODY);q.position.set(Math.cos(a)*r(38.3),Math.sin(a)*r(38.3),.12);q.rotation.z=a;g.add(q)}
  add(g,k.ring(r(34.6),r(33),.03,BLK),0,0,.2);add(g,k.ring(r(33),r(29.4),.1,SAT),0,0,.2);add(g,k.ring(r(29.4),r(21.3),.02,BLK),0,0,.2);
  for(const c of[A/2,-A/6,A+A/6]){const s=new T.Shape;s.absarc(0,0,r(30.4),c-.46,c+.46);s.absarc(0,0,r(26.6),c+.46,c-.46,true);add(g,k.ext(s,.06,SIL,.006),0,0,.24)}
  add(g,k.ring(r(21.3),r(16),.1,SAT),0,0,.2);add(g,k.ring(r(16),r(15),.05,BLK),0,0,.2);add(g,k.cyl(r(15.4),.01,k.mat('#0f4f50',{roughness:.06,metalness:.7})),0,0,.2);
  P('mount',add(fr,g,gz(671),gy(1173),f0),{zoom:11})}
 {const g=new T.Group,c=[888,1286],s=rs([[858,1210,3],[912,1242,3],[972,1310,14],[945,1362,14],[850,1340,6],[800,1312,3]].map(([x,y,r])=>[(x-c[0])/6.64/U,-(y-c[1])/6.7/U,r/200]));g.add(k.ext(s,.09,SAT,.012));for(const[x,y]of[[870,1246],[837,1304]])add(g,scr(14/6.64/U,DSIL),(x-c[0])/6.64/U,-(y-c[1])/6.7/U,.09);P('lenslever',add(fr,g,gz(c[0]),gy(c[1]),f0+.3),{zoom:7})}
 {const g=new T.Group;for(const s of[-1,1]){add(g,k.rbox(.27,.48,.2,.03,SAT,.01),s*.18,0,0);for(const i of[-1,1])add(g,k.box(.014,.46,.012,HOLE),s*.18+i*.07,0,.2)}add(g,k.box(.09,.46,.08,BLK),0,0,0);add(g,k.cyl(.062,.02,SIL),0,.0,.08);P('lensclamp',F(415,793,f0,g),{zoom:7})}
 /* front control block */
 const zb=.36,FT=(s,q,r,h,o)=>F(q,r,zb+.008,k.text(s,{h,...o}));
 slab([[34,1012,16],[88,1006],[88,1194],[38,1194,14],[30,1100,40]],Z(0),Z(0)+.001,BLK,0);
 add(fr,FS([[497,1625],[605,1512],[948,1508,20],[962,1520,10],[962,1787,6],[522,1787,30],[497,1760,20]],zb,PAN,.035),0,0,0);
 add(fr,FS([[270,1600,16],[322,1565,10],[322,1523],[430,1523,40],[497,1590,40],[497,1735],[467,1755,10],[467,1800],[370,1800],[330,1760,20],[275,1728,16]],.2,BODY,.035),0,0,0);
 {const g=plane([X(3.4)-.3,gy(1556),gz(541)],[-.0,.68,.74],[-.5,.64,-.58]),q=hir(.2,'12');P('lensconn',add(g,q,0,0,.0),{zoom:6,az:-.5});FT('LENS',572,1604,.05)}
 {const g=new T.Group;g.add(k.rbox(.42,1.0,.04,.03,HOLE));add(g,k.cyl(.065,.05,SIL),0,.5,.01);add(g,k.box(.4,.13,.06,SAT),0,.42,.02);const c=k.rbox(.4,.52,.13,.03,k.mat('#dfe8ea',{transparent:true,opacity:.2,roughness:.05}),.01);for(const s of[-1,1]){add(g,k.box(.012,.7,.13,DSIL),s*.2,-.02,.03);add(g,k.cyl(.045,.02,SIL),s*.145,.02,.06)}add(g,c,0,.02,.04);add(g,k.rbox(.14,.32,.012,.07,BLK,0),0,.02,.04);const n=k.cyl(.05,.13,LEV);add(n,k.cyl(.028,.006,WH),0,.13,0).rotation.x=-A/2;add(g,n,0,.02,.04);g.userData.nub=n;g.userData.h=.08;for(let i=0;i<3;i++)add(g,k.box(.36,.02,.07,DSIL),0,-.3-i*.045,.05);P('shutter',F(659,1638,zb,g),{zoom:6});
  FT('OFF •',585,1610,.042);FT('ON •',590,1636,.042);FT('SEL •',586,1664,.042)}
 {const g=new T.Group;g.add(k.rbox(.46,.42,.012,.05,HOLE,0));add(g,k.rbox(.13,.32,.02,.065,BLK,0),-.07,0,.0);const l=k.cyl(.05,.17,LEV,{top:.055});add(l,k.cyl(.03,.006,WH),0,.17,0).rotation.x=-A/2;add(g,l,-.07,0,0);g.userData.lever=l;P('awb',F(913,1580,zb,g),{zoom:6});FT('WHT',816,1566,.042);FT('BLK',818,1596,.042);FT('AUTO W/B BAL',826,1625,.045)}
 {const g=new T.Group;g.add(k.cyl(.32,.05,SAT));g.add(k.knob(.265,.3,{mark:0,n:34,m:RUB}));add(g,k.cyl(.18,.05,SAT,{top:.16}),0,0,.29);P('menusel',F(900,1696,zb,g),{zoom:6,turn:1})}
 {const g=new T.Group;g.add(k.rbox(.72,.2,.006,.03,HOLE,0));add(g,k.cyl(.05,.02,SIL),-.24,0,0);const w=k.group(g,.18,.02,-.08);w.add(k.knob(.23,.07,{mark:0,n:26,m:LEV}));w.rotation.x=-1.2;P('incomlevel',F(725,1764,zb-.004,g),{zoom:6});FT('INTERCOM LEVEL',735,1728,.042)}
 {const g=new T.Group;g.add(k.cyl(.25,.05,SAT));g.add(k.cyl(.2,.15,RUB,{top:.17}));add(g,k.cyl(.1,.01,BLK),0,0,.15);P('ret2-front',F(552,1724,zb,g),{press:1,zoom:6});FT('RET 2',545,1662,.055)}
 F(835,1539,zb,scr(.06));
 {const g=xlrF(.36,3);g.rotation.z=A/2;P('mic1',F(393,1662,.2,g),{zoom:6});for(const[x,y]of[[466,1609],[319,1715]])F(x,y,.2,scr(.055))}
 {const g=sl(.13,.3,1,LEV);P('micpower',add(k.face(null,'right',0,0,0),g,-(X(3.4)-.29),gy(1690),-gz(497)+.036),{zoom:6,az:.7})}
 /* wedge plate under the front */
 P('tripod',(()=>{const g=new T.Group;for(const z of[-26.5,26.5])add(g,k.ext(rs(SP([[96,1195],[298,1195],[298,1236,4],[282,1252],[96,1252]])),7/U,SAT,.015),0,0,Z(z)-3.5/U);add(g,k.ext(rs(SP([[96,1195],[298,1195],[298,1232],[96,1232]])),Z(62),SAT,.02),0,0,Z(-31));
  for(const[z,s]of[[-14.5,1],[14.5,-1]]){const sh=new T.Shape;sh.moveTo(0,0);sh.lineTo(-s*3.6/U,-6.5/U);sh.lineTo(s*7.2/U,-6.5/U);sh.lineTo(s*10.8/U,0);sh.closePath();const m=k.ext(sh,(282-96)/4.416/U,DSIL,.01);m.rotation.y=-A/2;add(g,m,sx(282),Y(7),Z(z)*1.0)}return add(sc,g)})(),{zoom:9,n:[-1,-.35,.5]});

 /* ===== handle and viewfinder bracket ===== */
 slab([[135,470],[135,350],[330,350,40],[400,364,40],[500,413,20],[512,445],[500,470]],-31,31,BODY,.09);
 slab([[495,440],[500,416],[560,411,30],[665,395,40],[752,356,10],[985,358],[985,384],[1040,400],[1040,440]],-17,17,BODY,.05);
 slab([[815,357],[982,357],[982,368],[815,368]],-16,16,SAT,.01);
 /* clamp body with the two rod holes */
 {const g=new T.Group;g.add(FS([[447,470,20],[455,440,16],[560,392,20],[600,350,20],[745,350,20],[785,392,20],[890,440,16],[897,470,20],[860,519,10],[484,519,10]],26/4.416/U,BODY,.03));for(const x of[499,846]){add(g,k.cyl(7.8/U,.23,BODY,{seg:40}),gz(x),gy(466),0);add(g,k.ring(5.4/U,4.9/U,.012,HOLE),gz(x),gy(466),.23);add(g,k.cyl(4.9/U,.24,SAT),gz(x),gy(466),0);add(g,k.cyl(2/U,.006,HOLE),gz(x),gy(466),.242)}g.rotation.y=-A/2;add(sc,g,sx(138),0,0)}
 for(const s of[-1,1]){const zz=s*Z(26.2);slab([[137,283,3],[237,283,3],[237,355,3],[137,355,3]],s*26.2-8,s*26.2+8,BODY,.03);const f=k.face(null,'rear',sx(237),0,0),y=sy(315);add(f,k.cyl(7.4/U,.2,SAT),-zz,y,0);add(f,k.ring(4.6/U,3.4/U,(438-237)/4.416/U,DSIL),-zz,y,0);add(f,k.cyl(3.4/U,(425-237)/4.416/U,BLK),-zz,y,0);add(f,k.ring(5.7/U,3.4/U,10/4.416/U,SAT),-zz,y,(428-237)/4.416/U)}
 {const g=new T.Group;g.add(k.cyl(7.5/U,.12,SAT));add(g,k.cyl(3/U,.28,DSIL),0,0,0);const s=[[-9,-1.7],[7,-1.7],[10,-3.6],[23,-3.6],[25,-1.6],[25,3.6],[23,5.5],[13,5.5],[9,3.6],[-9,3.6]];const m=k.ext(rs(s.map(([x,y])=>[x/U,y/U,.05])),4.6/U,SAT,.02);m.rotation.z=-A/2;add(g,m,0,0,.18);
  const t=new T.Group;add(t,g,X(29),-Z(24),sy(283));const b=new T.Group;b.add(k.cyl(4.4/U,.1,SAT));b.add(k.knob(9.3/U,11/U,{mark:0,n:30,m:RUB}));add(t,b,X(29),0,0);b.position.set(X(29),Z(34),Y(211));b.rotation.x=-A/2;P('vflever',add(top,t,0,0,0),{zoom:9,at:[X(29),-Z(37),sy(283)+.34],n:[-.4,-1,.8]})}
 const H=[[38,107,6],[50,91],[138,91],[305,91,12],[338,79,12],[540,74,40],[757,81,40],[812,107,40],[970,329,8],[975,361],[895,361],[895,306],[785,306],[768,203,30],[755,177,30],[718,169,20],[480,185,60],[280,176],[250,202,20],[250,281],[146,281],[146,190,40],[128,168,24],[105,156,8],[45,146,8],[38,138]];
 add(sc,k.ext(rs(SP(H)),Z(28),SAT,.1),0,0,Z(-14));
 slab([[267,126,6],[480,114],[695,117,6],[694,172,6],[590,182],[480,188,60],[385,186],[276,178,6]],-15,15,RUB,.06);


 {const g=new T.Group;g.add(k.knob(11.3/U,8.2/U,{mark:0,n:44,m:RUB}));for(const h of[2,4.1,6.2])add(g,k.ring(11.45/U,11/U,.012,HOLE),0,0,h/U);add(g,k.cyl(9.6/U,11.2/U,SAT),0,0,0);add(top,g,sx(843),0,sy(355))}
 const hY=sy(91),tT=(s,x,z,h)=>{const t=add(top,k.text(s,{h}),x,z,hY+.012);t.rotation.z=A/2;return t};
 P('incom1',add(top,rb(.17),sx(280),0,hY),{press:1,zoom:6});P('ret1-handle',add(top,rb(.17),sx(212),0,hY),{press:1,zoom:6});tT('INCOM',sx(250),0,.07);tT('RET 1',sx(180),0,.07);
 {const g=new T.Group;g.add(k.ring(.16,.1,.02,DSIL));g.add(k.cyl(.1,.012,HOLE));for(const s of[-1,1])add(g,k.cyl(.025,.012,HOLE),.3,s*.22,0);P('shoe',add(top,g,sx(98),0,hY),{zoom:6})}
 {const g=plane([sx(852),sy(147.5),0],[0,0,-1],[.83,.56,0]),q=new T.Group;add(q,k.rbox(.56,.17,.05,.04,k.mat('#d9dcda',{roughness:.25})),0,.16,.0);{const s=new T.Shape;s.absarc(0,0,.27,A,2*A);s.closePath();add(q,k.ext(s,.03,BLK,.01),0,.04,0)}const l=k.cyl(.035,.11,WH);add(q,k.ring(.08,.05,.02,DSIL),0,-.06,.03);add(q,l,0,-.06,.02);q.userData.lever=l;P('tally',add(g,q,0,0,.0),{zoom:6});add(g,scr(.07),0,-1.45,.0)}
 {const g=new T.Group;g.add(k.cyl(.3,.05,BLK));add(g,k.ring(.27,.215,.2,SAT),0,0,.02);add(g,k.ring(.215,.19,.17,DSIL),0,0,.02);add(g,k.cyl(.19,.05,HOLE),0,0,.02);for(let i=0;i<20;i++){const o=i<13,a=(o?i/13:(i-13)/7)*2*A,r=o?.14:.07;add(g,k.cyl(.012,.03,GOLD,{seg:8}),Math.cos(a)*r,Math.sin(a)*r,.06)}P('vfconn',R(X(57),Y(193.6),Z(-31),g),{zoom:6,el:-.25})}
 {const g=new T.Group;g.add(k.knob(18/U,78/4.416/U,{mark:0,n:60,m:SAT}));add(g,k.cyl(15.5/U,.03,BLK),0,0,78/4.416/U);const z1=78/4.416/U+.03;for(const s of[-1,1]){const p=k.rbox(.45,.76,.16,.02,SIL,.01);add(g,p,s*.235,s*.03,z1);add(g,k.ring(.12,.07,.03,DSIL),s*.225,.0,z1+.16);add(g,k.cyl(.07,.035,HOLE),s*.225,0,z1+.16);add(g,k.cyl(.04,.01,HOLE),s*.225,-.24,z1+.16)}P('vfring',add(k.face(null,'front',sx(105),sy(288),0),g),{zoom:8})}
 add(k.face(null,'front',sx(150),sy(288),0),k.cyl(.36,.34,SAT));
 {const post=(l=.3)=>{const g=new T.Group;g.add(k.cyl(.23,.08,SAT));g.add(k.cyl(.1,l,DSIL));add(g,k.cyl(.22,.09,SIL),0,0,l);add(g,k.ring(.22,.15,.02,DSIL),0,0,l+.09);return g};P('strap',L(sx(1500),sy(480),Z(52),post(.3)),{zoom:6});P('strap',R(sx(200),sy(150),Z(-14),post(.3)))}

 /* ===== left side ===== */
 for(const[id,q]of[['filterlocal',194],['filt1',261],['filt2',323],['assign',393]])P(id,L(sx(q),sy(412),Z(31),rb(q>390?.2:.185)),{press:1,zoom:6});
 L(sx(393),sy(377),Z(31),k.rbox(40/4.416/U,.11,.012,.01,BLK,0));
 L(sx(283),sy(512),Z(59.6)-taper(sx(283),6)/U,scr(.17,HOLE));
 L(sx(187),sy(693),Z(59.6)-taper(sx(187),6)/U,k.rbox(111/4.416/U,155/4.416/U,.03,.06,SAT,.008));
 /* switch pod: three switches under a flap, two in the recess below */
 {const x0=sx(112),x1=sx(385),W=x1-x0,pr=[[50,81],[56,79],[72.5,67],[62,46.5],[61.5,17],[50,8]],s=new T.Shape;pr.forEach(([z,y],i)=>i?s.lineTo(-Z(z),Y(y)):s.moveTo(-Z(z),Y(y)));const b=k.ext(s,sx(330)-x0,BODY,.03);b.rotation.y=A/2;add(sc,b,x0,0,0);
  const s2=new T.Shape;pr.slice(0,4).concat([[50,46.5]]).forEach(([z,y],i)=>i?s2.lineTo(-Z(z),Y(y)):s2.moveTo(-Z(z),Y(y)));const b2=k.ext(s2,sx(385)-sx(325),BODY,.03);b2.rotation.y=A/2;add(sc,b2,sx(325),0,0);
  const nu=[12,16.5],nl=[20.5,-10.5],hi=plane([sx(248),Y(73),Z(64.2)],[1,0,0],[0,nu[1],nu[0]]),lo=plane([sx(243),Y(56.8),Z(67.3)],[1,0,0],[0,nl[1],nl[0]]);
  const tg=(g,id,x,y,h=.2)=>{const q=new T.Group;q.add(k.rbox(.17,.34,.012,.085,HOLE,0));const l=k.cyl(.045,h,LEV,{top:.05});q.add(l);q.userData.lever=l;P(id,add(g,q,x,y,.0),{zoom:5.5})};
  add(hi,k.rbox(1.84,.5,.012,.08,PAN,0),0,0,.03);const h2=k.group(hi,0,0,.04);tg(h2,'gain',-.6,0);tg(h2,'output',0,0);tg(h2,'whitebal',.6,0);
  add(lo,k.rbox(166/4.416/U,.46,.012,.08,PAN,0),0,0,.03);const l2=k.group(lo,0,0,.04);tg(l2,'status',sx(207)-sx(243),0,.13);tg(l2,'display',sx(281)-sx(243),0,.13);
  /* Memory Stick door, closed */
  {const q=new T.Group;q.add(k.rbox(1.02,.5,.02,.03,PAN,.004));for(let i=0;i<4;i++)add(q,k.box(.18,.02,.012,HOLE),-.33+i*.22,.25,.014);add(q,k.text('MEMORY STICK',{h:.06}),-.18,-.02,.024);P('memstick',L(sx(238),sy(1098),Z(61.7),q),{zoom:6})}
  /* the flap, drawn open as in the manual */
  add(sc,k.ext(rs(SP([[125,955,8],[131,918,10],[165,904],[345,904,10],[385,935,10],[378,960,6]])),.05,SAT,.015),0,Y(84)-sy(960),Z(62))}
 L(sx(260),sy(1160),Z(61.5)+.02,scr(.11));
 {const g=new T.Group;g.add(k.frame(.68,.83,.03,.05,.12,SAT));add(g,k.rbox(.6,.75,.008,.08,HOLE,0),0,0,0);add(g,k.rbox(.5,.15,.05,.03,SAT),0,.24,0);add(g,k.rbox(.5,.13,.03,.02,SAT),0,.07,0);const n=k.rbox(.13,.13,.12,.05,WH,.01);add(g,k.rbox(.3,.16,.01,.08,BLK,0),0,-.17,.0);const nh=k.group(g,-.07,-.17,0);nh.add(n);g.userData.nub=n;g.userData.h=.02;P('campower',L(sx(1298),sy(1110),Z(62)+.02,g),{zoom:7})}
 P('call',L(sx(1383),sy(890),Z(56)+.01,rb(.25)),{press:1,zoom:6});
 L(sx(1440),sy(474),Z(52),scr(.1));

 /* ===== top ===== */
 {const yt=sy(428)+.0;for(let i=0;i<9;i++)add(top,k.box(sx(1540)-sx(1130),.035,.012,HOLE),(sx(1540)+sx(1130))/2,Z(-28+i*7),yt);for(const[x,z]of[[1180,-36],[1180,36],[1360,-36],[1360,36],[1530,-20],[1530,20]])add(top,scr(.1),sx(x),Z(z),yt)}
 {const g=add(top,k.rbox(.42,.62,.03,.06,SAT),sx(1050),0,sy(392));g.rotation.y=.45}

 /* ===== rear ===== */
 /* side frames of the panel with their three-part slots */
 const CH=[[1440,430],[1590,430,34],[1657,642,22],[1475,830,10],[1440,830]];
 slab(CH,42,53,BODY,.05);slab(CH,-50,-41,BODY,.05);
 for(const s of[1,-1])for(const[x,y]of[[1572,478],[1580,512],[1589,547],[1598,582],[1607,617]]){const q=k.rbox(.24,.225,.012,.03,HOLE,0);const g=s>0?L(sx(x),sy(y),Z(53)+.045,q):R(sx(x),sy(y),Z(-50)-.045,q);g.rotation.z=.31*s}
 slab([[1440,436],[1572,436],[1640,640],[1475,816],[1440,816]],-41.5,42.5,BODY,0);
 /* vent above the panel */
 {const g=plane([sx(1583),sy(436),0],[0,0,-1],[.6,.8,0]);add(g,k.rbox(Z(58),.2,.02,.03,PAN),0,0,-.02);for(let i=0;i<14;i++)add(g,k.rbox(.07,.15,.006,.02,HOLE,0),-.85+i*.131,0,.002)}
 /* operation panel */
 const pa=[sx(1590),sy(442)],pb=[sx(1649),sy(638)],op=plane([(pa[0]+pb[0])/2-.07,(pa[1]+pb[1])/2,0],[0,0,-1],[pa[1]-pb[1],pb[0]-pa[0],0]),CE=ver.op=='ce',cx=CE?940:288,cy=CE?461:511;
 const px=q=>(q-cx)*.01028,py=q=>(cy-q)*.0088,O=(id,q,r,o,x={})=>P(id,add(op,o,px(q),py(r),.05),{zoom:6,...x}),W=(s,q,r,h=.06,o={})=>add(op,k.text(s,{h,...o}),px(q),py(r),.056);
 const ln=(g,z,a,b,w=.012)=>{const dx=b[0]-a[0],dy=b[1]-a[1],m=new T.Mesh(new T.PlaneGeometry(Math.hypot(dx,dy)+w,w),new T.MeshBasicMaterial({color:'#dfe3e1'}));m.userData.ink=1;m.position.set((a[0]+b[0])/2,(a[1]+b[1])/2,z);m.rotation.z=Math.atan2(dy,dx);g.add(m)},BX=(...p)=>p.forEach((a,i)=>i&&ln(op,.055,[px(p[i-1][0]),py(p[i-1][1])],[px(a[0]),py(a[1])]));
 add(op,k.rbox(2.6,1.66,.05,.04,PAN,.01),0,0,0);
 const kn=()=>{const g=new T.Group;g.add(k.cyl(.155,.04,SAT));g.add(k.knob(.13,.12,{mark:0,n:20,m:RUB}));add(g,k.cyl(.13,.17,RUB,{top:.095}),0,0,.11);add(g,k.cyl(.016,.01,WH),0,.075,.275);return g},rt=()=>{const g=new T.Group;g.add(k.cyl(.155,.04,SAT));g.add(k.knob(.14,.16,{mark:1,n:20,m:RUB}));add(g,k.cyl(.12,.06,RUB,{top:.1}),0,0,.15);return g};
 const tog=()=>{const g=new T.Group;g.add(k.cyl(.095,.05,SAT,{seg:6}));g.add(k.cyl(.065,.09,LEV));const l=k.cyl(.032,.28,BLK,{top:.055});g.add(l);g.userData.lever=l;return g};
 {const y=CE?407:455,b=CE?[858,905,958,1006,1040]:[206,253,305,353,387];
  [1,2].forEach((n,i)=>{O('opret'+n,b[i*2],y,rb(.165),{press:1});O('opsel'+n,b[i*2+1],y,rt(),{turn:1});W('RET'+n,b[i*2]+8,y-25,.055);const K=b[i*2+1];for(const[t,dx,dy]of[['1',-23,-15],['2',-9,-26],['3',8,-26],['4',21,-15]]){W(t,K+dx,y+dy,.05);ln(op,.055,[px(K+dx*.68),py(y+dy*.68)],[px(K+dx*.8),py(y+dy*.8)])}});
  O('light',b[4],y+5,sl(.12,.22,1));W('LIGHT\nON',b[4]+6,y-13,.036);W('OFF',b[4]+13,y+22,.036)}
 if(CE){
  for(const[id,t,x]of[['eng','ENG',852],['prod','PROD',912],['pgm1','PGM1',974],['pgm2','PGM2',1034]]){O(id,x,466,kn(),{turn:1});W(t,x,443,.055)}
  for(const[id,t,x]of[['micline1','LINE1',842],['micline2','LINE2',962]]){O(id,x,515,tog());W('MIC\n'+t,x-13,494,.036);W('PROD',x+16,496,.036);W('OFF',x+17,511,.036);W('ENG',x+13,527,.036)}
  O('trackerlevel',1004,517,kn(),{turn:1});O('levelsw',1042,513,sl(.12,.22,1));W('TRACKER',1010,495,.038);W('LEVEL\nREAR',1046,493,.034);W('FRONT',1026,529,.036);
  BX([820,437],[1062,437],[1062,533],[820,533],[820,437]);BX([862,533],[868,549],[1012,549],[1018,533]);BX([938,533],[938,549]);W('INTERCOM 1',896,541,.042);W('INTERCOM 2',983,541,.042)}
 else{for(const[n,e]of[[1,0],[2,123]]){O('pgm1-'+n,199+e,513,kn(),{turn:1});O('pgm2-'+n,260+e,513,kn(),{turn:1});W('PGM1',199+e,491,.055);W('PGM2',260+e,491,.055);
   O('levelmic'+n,187+e,562,tog());O('incomlevel'+n,230+e,562,kn(),{turn:1});O('line'+n,268+e,560,sl(.12,.22,-1));
   W('LEVEL\nREAR',177+e,540,.034);W('MIC\nON',204+e,540,.034);W('FRONT',179+e,577,.034);W('OFF',204+e,577,.034);W('INCOM',242+e,542,.036);W('PROD',267+e,539,.034);W('ENG',257+e,577,.034)}
  BX([165,484],[283,484],[283,583],[165,583],[165,484]);BX([288,484],[411,484],[411,583],[288,583],[288,484]);BX([204,583],[208,599],[283,599],[283,583]);BX([288,583],[288,599],[366,599],[370,583]);W('INTERCOM 1',244,591,.042);W('INTERCOM 2',330,591,.042)}
 {const h=-.79;add(op,tube([[-.85,h,.02],[-.85,h,.16],[-.82,h,.2],[-.76,h,.21],[0,h,.21],[.76,h,.21],[.82,h,.2],[.85,h,.16],[.85,h,.02]],.035,DSIL))}
 /* sloping face: intercom sockets and air vent */
 const qa=[sx(1655),sy(650)],qb=[sx(1476),sy(830)],ul=Math.hypot(qa[0]-qb[0],qa[1]-qb[1]),un=plane([(qa[0]+qb[0])/2,(qa[1]+qb[1])/2,0],[0,0,-1],[qa[1]-qb[1],-(qa[0]-qb[0]),0]),ex=q=>(q-762)/7/U;
 add(un,k.rbox(Z(83),ul-.1,.03,.03,PAN,.005),0,0,-.01);
 P('intercom1',add(un,xlrF(.33,5),ex(652),-.17,.02),{zoom:6.5,el:-.05});P('intercom2',add(un,xlrF(.33,5),ex(853),-.17,.02),{zoom:6.5,el:-.05});

 for(const[x,y]of[[545,-.62],[980,-.62]])add(un,scr(.045),ex(x),y,.02);
 /* connector panel */
 const cr=k.face(null,'rear',sx(1476),0,0),ay=q=>Y(96-(q-1280)/7.2),AK=(id,q,r,o,x={})=>P(id,add(cr,o,ex(q),ay(r),.03),{zoom:6,...x}),AV=(s,q,r,h=.05,o={})=>add(cr,k.text(s,{h,...o}),ex(q),ay(r),.036);
 slab([[1440,830],[1474,830],[1474,1195],[1440,1195]],-50,60,PAN,.02);
 add(cr,k.ext(rs([[ex(350),ay(1862),.1],[ex(1070),ay(1862),.04],[ex(1070),ay(1288),.04],[ex(415),ay(1288),.06],[ex(350),ay(1352),.12]]),.03,PAN,.008),0,0,-.005);
 for(const[x,y]of[[640,1340],[850,1335],[905,1335],[600,1425],[1010,1440],[640,1455],[800,1530],[470,1500],[905,1575],[700,1600],[515,1815],[1010,1660],[430,1850],[1000,1850]])add(cr,scr(.035),ex(x),ay(y),.03);
 AK('retctrl',550,1364,hir(.19,'6'));AV('RET CTRL',551,1313);
 {const g=new T.Group;g.add(k.ring(.12,.06,.04,SAT));g.add(k.cyl(.06,.006,HOLE));AK('earphone',745,1351,g);AV('EARPHONE',745,1313)}
 AK('remote',962,1369,hir(.18,'8'));AV('REMOTE',984,1321);AK('tracker',561,1486,hir(.225,'10'));AV('TRACKER',551,1426);AK('crane',746,1486,hir(.24,'12'));AV('CRANE',745,1426);
 AK('gensel',853,1471,sl(.17,.31,-1));AV('RET IN',831,1408,.036);AV('GENLOCK IN',862,1427,.036);AV('PROMPTER',846,1518,.036);for(const y of[1457,1472,1488])add(cr,k.cyl(.013,.004,WH),ex(824),ay(y),.032);ln(cr,.036,[ex(824),ay(1457)],[ex(824),ay(1436)],.01);ln(cr,.036,[ex(824),ay(1472)],[ex(814),ay(1472)],.01);ln(cr,.036,[ex(814),ay(1472)],[ex(814),ay(1417)],.01);ln(cr,.036,[ex(824),ay(1488)],[ex(824),ay(1508)],.01);ln(cr,.036,[ex(877),ay(1471)],[ex(916),ay(1471)],.008);
 AK('dcout4',446,1561,hir(.18,'4'));AV('DC OUT',446,1611);
 for(const[id,y]of[['prompter',1498],['testout',1630],['sdimoni',1760]])AK(id,963,y,bnc(.29));AV('TEST\nOUT',1018,1583,.042);AV(ver.one?'SDI':'SDI 2',1021,1724,.042);
 add(cr,k.frame(155/7/U,164/7.2/U,.01,.012,.03,BLK),ex(467),ay(1728),.03);
 {const g=new T.Group;g.add(k.ring(.35,.27,.1,SIL));g.add(k.cyl(.27,.012,HOLE));add(g,k.box(.09,.05,.05,HOLE),.17,.19,.0);for(const[x,y]of[[-.4,.03],[-.18,-.35],[.24,-.29],[.36,.12]])add(g,k.cyl(.028,.12,SIL),x*.33,y*.33,.01);AK('dcin',468,1728,g);AV('DC IN 10.5-17V',464,1634,.045)}
 for(const[i,x,sw,pw]of[[1,637,557,657],[2,807,761,861]]){AK('ch'+i,x,1728,xlrF(.335,3));
  const g=new T.Group;g.add(k.rbox(.28,.17,.02,.02,SAT));add(g,k.box(.24,.13,.008,HOLE),0,0,.018);const n=k.rbox(.11,.14,.07,.015,k.mat('#a9aca6',{roughness:.6}),.008);add(g,n,.06,0,.02);AK('ch'+i+'sel',sw,1584,g);AK('chpower',pw,1584,sl(.1,.19,0,LEV));
  AV('LINE',sw-40,1557,.036);AV('•   •   •',sw-2,1557,.045);AV('MIC',sw+34,1557,.036);AV('+48V •',pw-36,1568,.032);AV('OFF •',pw-33,1584,.032);AV('•',pw-19,1601,.032)}
 AV('CH1',691,1642,.042);AV('CH2',863,1642,.042);AV('FRONT MIC',628,1543,.036);ln(cr,.036,[ex(555),ay(1553)],[ex(555),ay(1543)],.01);ln(cr,.036,[ex(555),ay(1543)],[ex(590),ay(1543)],.01);add(cr,k.frame(.3,.09,.004,.008,.01,WH),ex(839),ay(1542),.031);AV('AES/EBU',839,1542,.036);ln(cr,.036,[ex(759),ay(1553)],[ex(759),ay(1543)],.01);ln(cr,.036,[ex(759),ay(1543)],[ex(806),ay(1543)],.01);AV('AUDIO IN',721,1621,.042);
 /* side connectors facing the rear */
 {const g=k.face(null,'rear',sx(1470),0,0),z=W3?-64:-60,list=ver.one?[]:[['sdi1',54],['prompter2',35]];
  if(list.length)add(g,k.rbox(.54,1.35,.02,.08,BLK,0),-Z(z),Y(44.5),.0);for(const[id,y]of list)P(id,add(g,bnc(.27),-Z(z),Y(y),.02),{zoom:6})}
 /* rear foot and lip */
 slab([[1104,1214],[1328,1214],[1328,1236,4],[1104,1236,4]],-24,24,DSIL,.02);slab([[1380,1212],[1468,1212],[1475,1196],[1520,1205,8],[1523,1222,8],[1380,1222]],-19.5,19.5,BODY,.03);

 /* shoulder pad: moulded rubber saddle */
 {const g=new T.Group,s=rs(SP([[303,1186,14],[383,997,10],[775,997,20],[967,1158,14],[967,1208,14],[950,1221,8],[805,1221,12],[735,1150,80],[570,1078,150],[430,1135,80],[362,1204,12],[318,1204,14]]));add(g,k.ext(s,Z(92),RUB,.13),0,0,Z(-46));P('pad',add(sc,g),{zoom:13,n:[0,-.25,1]})}
 {const g=new T.Group;g.add(k.cyl(1.0,.1,SAT,{seg:64}));add(g,k.ring(1.0,.84,.05,BLK),0,0,.1);add(g,k.cyl(.17,.12,SAT),0,0,.1);for(const a of[1.35,3.45,5.55]){const t=k.rbox(.4,.2,.1,.04,SAT);t.position.set(Math.cos(a)*1.06,Math.sin(a)*1.06,0);t.rotation.z=a+A/2;g.add(t)}P('cap',add(top,g,X(-52),Z(30),-4),{zoom:11})}

 /* ---------- connector types ---------- */
 function sl(w,h,at,m=WH){const g=new T.Group;g.add(k.frame(w,h,.025,.018,w/2,DSIL));g.add(k.rbox(w-.03,h-.03,.008,w/2,HOLE,0));const n=k.rbox(w*.55,h*.42,.09,w*.25,m,.01);add(g,n,0,at*h*.22,.005);g.userData.nub=n;g.userData.h=h*.22;return g}
 function hir(r,n){const g=new T.Group;g.add(k.ring(r,r*.72,.07,SIL));g.add(k.cyl(r*.72,.012,HOLE));add(g,k.ring(r*.66,r*.58,.05,DSIL),0,0,.005);for(const a of[.5,1.57,2.64,3.9,5.5])add(g,k.box(r*.16,r*.1,.05,DSIL),Math.cos(a)*r*.66,Math.sin(a)*r*.66,.03).rotation.z=a;add(g,k.cyl(r*.52,.03,BLK),0,0,.005);
  const u=r*.2,L4={'12':[[-.5,1.5],[.5,1.5],[-1.5,.5],[-.5,.5],[.5,.5],[1.5,.5],[-1.5,-.5],[-.5,-.5],[.5,-.5],[1.5,-.5],[-.5,-1.5],[.5,-1.5]],'6':[[-.6,1],[.6,1],[-1.4,0],[1.4,0],[-.6,-1],[.6,-1]],'4':[[-.7,.7],[.7,.7],[-.7,-.7],[.7,-.7]],'10':[[-1,1.4],[0,1.4],[1,1.4],[-1.5,0],[-.5,0],[.5,0],[1.5,0],[-1,-1.4],[0,-1.4],[1,-1.4]],'8':[[0,0],...Array.from({length:7},(_,i)=>[Math.sin(i/7*2*A)*1.7,Math.cos(i/7*2*A)*1.7])]}[n];
  for(const[x,y]of L4)add(g,n=='8'?k.cyl(u*.3,.01,GOLD,{seg:10}):k.box(u*.55,u*.55,.01,GOLD),x*u,y*u,.035);return g}
 function xlrF(r,n){const g=new T.Group;g.add(k.ring(r,r*.8,.07,SIL));g.add(k.cyl(r*.8,.02,BLK));add(g,k.cyl(r*.68,.05,SAT),0,0,.0);const l=k.rbox(r*.95,r*.52,.08,.04,SIL,.015);add(g,l,0,r*1.36,.03);add(g,k.box(r*.62,r*.24,.05,DSIL),0,r*1.02,.01);add(g,k.ring(r*1.05,r*.99,.02,HOLE),0,0,0);
  const p=n==5?[[-.42,.12],[-.32,-.22],[0,-.4],[.32,-.22],[.42,.12]]:[[-.37,0],[.37,0],[0,-.43]];for(const[x,y]of p)add(g,k.cyl(r*(n==5?.08:.115),.008,HOLE,{seg:18}),x*r,y*r,.05);add(g,k.box(r*.16,r*.1,.01,HOLE),0,r*.52,.05);return g}
 function bnc(r=.31){const g=new T.Group;g.add(k.cyl(r,.1,SIL,{seg:48,top:r*.93}));add(g,k.ring(r*.86,r*.62,.012,DSIL),0,0,.1);g.add(k.cyl(r*.56,.36,DSIL,{seg:36}));add(g,k.ring(r*.56,r*.47,.05,SIL),0,0,.33);for(const s of[-1,1]){const l=k.cyl(r*.1,.08,SIL,{seg:12});l.rotation.x=-s*A/2;add(g,l,0,s*r*.52,.27)}add(g,k.cyl(r*.46,.012,HOLE),0,0,.352);add(g,k.ring(r*.33,r*.17,.012,M('#b9b5a6',.7,0)),0,0,.36);add(g,k.cyl(r*.08,.02,GOLD,{seg:12}),0,0,.36);return g}
}

const url='https://www.avbroadcast.fr/media/productfile/s/o/sony-hdc-1400r-1500r-manual.pdf';
const VER={1500:{},1400:{one:1},1550:{triax:1,one:1},1450:{triax:1,one:1},ce:{op:'ce'}},INT='Studio and outside-broadcast cameras: HDC1500R, HDC1400R, HDC1550R and HDC1450R. ';
Guide({title:'Sony HDC-1500R family',maker:'Sony',intro:INT+'Click any part to see what it does.',example:'white balance',
 manual:{name:'HDC1500R, HDC1400R, HDC1550R and HDC1450R operation manual, in French (PDF)',url,date:'Sony, 2009, 4-148-706-02(1). This copy is hosted by AV Broadcast',note:'One manual covers all four cameras. We found no complete English copy, so the links open the French one.'},
 models:[{id:'1500',n:'HDC1500R',over:{intro:INT+'Fibre camera with separate ND and CC filters, two SDI outputs and two prompter outputs. Shown with the rear panel for the USA, Canada, East Asia and other countries. Click any part to see what it does.'}},{id:'1400',n:'HDC1400R',over:{intro:INT+'Fibre camera with one filter wheel for ND and cross filters, and one SDI output. Shown with the rear panel for the USA, Canada, East Asia and other countries. Click any part to see what it does.'}},{id:'1550',n:'HDC1550R',over:{intro:INT+'Triax camera with separate ND and CC filters and one SDI output. Shown with the rear panel for the USA, Canada, East Asia and other countries. Click any part to see what it does.'}},{id:'1450',n:'HDC1450R',over:{intro:INT+'Triax camera with one filter wheel for ND and cross filters, and one SDI output. Shown with the rear panel for the USA, Canada, East Asia and other countries. Click any part to see what it does.'}},{id:'ce',n:'European rear panel',over:{intro:INT+'The rear operation panel for Europe, China and South Asia, shown on an HDC1500R. It has one set of volume controls for both intercoms. Click any part to see what it does.'}}],
 groups:[{id:'side',n:'Operator\'s side',zoom:8},{id:'front',n:'Lens and front',zoom:8},{id:'handle',n:'Handle and viewfinder',zoom:8},{id:'op',n:'Rear operation panel',zoom:7},{id:'conn',n:'Rear connector panel',zoom:7},{id:'right',n:'Right side and base',zoom:9}],
 views:{three:{n:'Overview',az:-42,el:17,d:25,t:[-.3,-.5,0]},side:{n:'Operator\'s side',az:0,el:5,d:25,t:[-.2,-.2,0]},front:{n:'Front',az:-88,el:6,d:22,t:[-5,.4,0]},rear:{n:'Rear',az:90,el:6,d:19,t:[4,-.2,0]},right:{n:'Right side',az:180,el:6,d:25,t:[-.2,-.2,0]},top:{n:'Top',az:0,el:78,d:25}},
 center:[-.2,.2,0],floor:Y(0)-.02,dist:28,controls,build:(k,id)=>build(k,VER[id]||VER[1500]),start:{n:'Pick a control',what:'Drag to turn the camera. Click a button, switch or connector to read what it does, or start with the buttons below the camera.'},
 tasks:[
 {n:'Make the picture brighter or darker with gain',say:'raise gain, lower gain, less gain, more gain, too dark, noisy, versterking',steps:['With a control unit or remote panel connected, change the gain there. The switch on the camera then does nothing.','Without one, set the GAIN switch to M or H for a brighter picture. Set it to L for a darker one.','You can change the value of each position on the SWITCH ASSIGN1 page.'],c:['gain'],go:'09|0',p:[13,45]},
 {n:'Set the white balance',say:'awb, colours look wrong, blue picture, orange picture, witbalans',steps:['Set WHITE BAL to A or B, and choose the filters for the light.','Zoom in on something white in the same light, without bright spots, and set the iris.','Push AUTO W/B BAL up to WHT and let go. The viewfinder shows AWB: OK when it worked.','WHITE BAL at PRST uses the preset for 3200K instead.'],c:['whitebal','filt2','awb'],go:'act:awb',p:[26,27,28]},
 {n:'Set the black balance',say:'abb, black level, coloured shadows, zwartbalans',steps:['Push AUTO W/B BAL down to BLK.','Wait until the viewfinder shows ABB: OK. The iris closes and the picture flickers a few times, which is normal.'],c:['awb'],go:'act:abb',p:26},
 {n:'Use the ND filter in bright light',say:'nd, neutral density, grey filter, sun, too bright, grijsfilter',steps:['Hold the FILTER LOCAL button.','HDC1500R and HDC1550R: press the left filter button. Each press goes from clear to 1/4, 1/8, 1/16 and 1/64 ND.','HDC1400R and HDC1450R: press either filter button to step through clear, 1/4, 1/16, 1/64 ND and cross.','Set the white balance again.'],c:['filterlocal','filt1'],p:[13,26,27]},
 {n:'Change the colour temperature filter',say:'cc filter, 3200k, 4300k, 6300k, 8000k, daylight filter, cross filter, star filter, kleurfilter',steps:['Hold the FILTER LOCAL button.','Press the right filter button. Each press goes to the next filter: cross, 3200K, 4300K, 6300K and 8000K.','Set the white balance again.','The HDC1400R and HDC1450R have no such filters. All models have an electric 5600K mode that you can put on the assignable switch.'],c:['filterlocal','filt2'],p:[4,13,26]},
 {n:'Change the shutter speed',say:'shutter, motion blur, sluitertijd, fast movement',steps:['Without a control unit, set SHUTTER to ON.','Push it to SEL. The viewfinder shows the setting for about three seconds.','Push it to SEL again within that time for the next speed.'],c:['shutter'],go:'act:sel',p:28},
 {n:'Film a screen without stripes',say:'monitor stripes, banding, ecs, clear scan, flicker, strepen',steps:['Push SHUTTER to SEL until the viewfinder shows ECS.','Open PAINT > SHUTTER and change ECS FREQ until the stripes are gone.'],c:['shutter','menusel'],go:'P14|1',p:[28,52]},
 {n:'See better if the picture is sharp',say:'focus assist, peaking, blurry, focus help, scherpstellen',steps:['Open the menu and go to OPERATION > VF DETAIL.','Set VF DETAIL to ON and raise the percentage. Focus is best where the edges are strongest.','Set COLOR DETAIL to ON to give the edges a colour.','FOCUS ASSIST adds a level indicator.'],c:['menusel','display'],go:'04|0',p:[29,30]},
 {n:'Show zebra stripes',say:'zebra, overexposed, highlights, too bright, exposure help',steps:['Open OPERATION > ZEBRA in the menu.','Set ZEBRA to ON and choose 1, 2 or both.','Set the video level where the stripes start.'],go:'06|0',p:44},
 {n:'Show the return picture in the viewfinder',say:'return video, ret, program, terugbeeld, mix',steps:['On the rear panel, choose the return picture with the switch next to RET1 or RET2.','Hold RET 1 or RET 2, on the camera or on the rear panel.'],c:['opsel1','opret1','ret1-side','ret2-front'],p:[14,16,17]},
 {n:'Talk to the crew',say:'intercom, headset, talkback, engineer, producer, spreken',steps:['Connect the headset to INTERCOM 1 or 2 at the rear.','Choose the type of headset on the HEAD SET page.','Choose the producer or engineer line on the operation panel.','Turn the microphone on there, or hold INCOM on the handle while you talk.'],c:['intercom1','incom1','levelmic1','line1','micline1'],go:'11|0',p:[12,16,18,47]},
 {n:'Change what a button does',say:'assign button, custom button, assignable, knop instellen',steps:['Open OPERATION > SWITCH ASSIGN1 for the assignable switch on the side.','Open SWITCH ASSIGN2 for the RET buttons, the handle buttons and the VTR button on the lens.'],c:['assign','incom1'],go:'09|3',p:[45,46]},
 {n:'Send the camera picture to a monitor',say:'monitor output, sdi, test out, clean feed, beeld naar monitor',steps:['Connect the monitor to SDI 2 on the HDC1500R, or SDI on the other models.','Open MAINTENANCE > POWER SAVE and set SDI-2 OUT (or SDI OUT) to ACTIVE.','On the SDI-2 OUT (or SDI OUT) page, set OUTPUT to MAIN.','For an analog monitor use TEST OUT with OUTPUT at VBS.'],c:['sdimoni','testout'],go:'M13|0',p:31},
 {n:'Save a look and use it again',say:'scene file, store, recall, preset, instelling opslaan',steps:['Open PAINT > SCENE FILE.','Choose a file number and run STORE.','To use a look, only choose its number. STANDARD brings back the standard picture.'],go:'P16|0',p:53},
 {n:'Open all the menus',say:'top menu, paint menu missing, maintenance menu, alle menus',steps:['Hold the MENU SEL knob in and set DISPLAY from OFF to MENU.','Move the arrow to TOP and push the knob.','Choose OPERATION, PAINT, MAINTENANCE, FILE or DIAGNOSIS.'],c:['menusel','display'],go:'act:top',p:[34,35]},
 {n:'Remove the text from the viewfinder',say:'hide text, status off, clean viewfinder, tekst uit',steps:['Set the DISPLAY switch to OFF.','To hide only some texts, use the VF DISPLAY page.'],c:['display'],go:'01|0',p:[13,41]},
 {n:'Show colour bars',say:'bars, test signal, kleurenbalk',steps:['Without a control unit, set OUTPUT to BARS.','Set it to CAM to see the picture again.'],c:['output'],p:13},
 {n:'Turn the tally lamp off',say:'red light, on air light, tally lamp uit',steps:['Set the switch below the tally lamp to OFF.'],c:['tally'],go:'M08|0',p:15}],
 menus:{frame:'menu.html',title:'Viewfinder menus',intro:'Practise the menus here before you touch a real camera. Turn and push the knob as you would on the camera, or choose a page from the list. The list covers all 65 menu pages.',tabs},
 modelNote:'The 3D model follows Sony\'s dimension drawings (pages 67 and 68): 362 mm long and 268 mm high, with the lens centre 105 mm above the base. The operator\'s side and the front follow those drawings. The right side and the rear follow the drawings on pages 14 to 18.',
 unsure:['The surface of the top, the right side and the underside. Sony shows them only at an angle, so shapes and depths there are estimated.','The exact place of SDI 1, PROMPTER2 and RET 1 on the side. The manual draws them only at an angle.','The triax connector and its housing. The manual draws only the fibre version from behind, so the model uses the shape of Sony\'s later HDC2570.','The colours. The manual has only line drawings and we used no photo.','The contacts inside the VF, LENS and camera cable connectors.'],
 gaps:['Sony gives widths of 135 mm for the fibre cameras and 156 mm for the triax cameras. The triax drawing itself is narrower than its label says. The model follows the drawing.',
 'The manual gives no printed text for the four round buttons on the operator\'s side and the two on the handle top. The names on the handle are ours.',
 'The Memory Stick slot and its lamp are behind a door. The model keeps the door closed.',
 'This is the manual of the R models. The first HDC1500 and HDC1550 have their own manual, which we did not find.',
 'The manual lists many picture settings without explaining them. The practice menu tells you when that is the case.','The manual draws only a few menu pages. Values that depend on your camera are left empty.','The manual does not draw the character entry screen, so the practice menu does not open it.','The practice menu holds the pages of all four cameras. Its notes say when a setting is only on some of them.','The viewfinder markers are described in the manual, but not drawn, so they are not shown.','How the control unit and remote panels work is in their own manuals.'],
 sources:[]});
}

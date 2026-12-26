/* Sony HXC-FZ90. Source: Operating Instructions 5-055-461-11 (1), 2023, camera and HXCU-FZ90 control unit. Printed page = PDF page. */
{
const OVER='With a control unit or remote panel connected, this is set there and the switch on the camera does nothing.';
const controls=[
/* handle and viewfinder */
{id:'shoe',n:'Slide-type accessory shoe',g:'handle',what:'Holds an accessory with a shoe foot.',p:[9,10]},
{id:'shoe14',n:'1/4-inch accessory shoe',g:'handle',what:'Holds an accessory with a 1/4-inch screw.',p:9},
{id:'strap',n:'Shoulder strap fittings',g:'handle',what:'Take the clips of the optional shoulder strap. There is one on each side of the handle.',use:'Fit the clip and pull the strap up. To remove it, press the clip and pull.',spec:[['Strap','Part number A-6772-374-E']],p:[9,11,25]},
{id:'vfring',n:'Viewfinder left-right ring',g:'handle',what:'Loosen it to slide the viewfinder left or right, then tighten it again.',use:'You also loosen it when you attach or remove the viewfinder.',p:[9,18]},
{id:'vfshoe',n:'Viewfinder shoe',g:'handle',what:'The viewfinder slides on here.',spec:[['Viewfinder in the manual','HDVF-L10, optional']],use:'To take the viewfinder off, lift the slide stopper on the viewfinder.',warn:'Do not leave the camera with the eyepiece facing the sun. Focused sunlight can start a fire.',p:[10,17,18]},
{id:'vflever',n:'Viewfinder front-back lever',g:'handle',what:'Loosen it to move the viewfinder forward or back.',use:'Loosen the lock knob on the other side too. Tighten both afterwards.',p:[10,18]},
{id:'vfknob',n:'Viewfinder front-back lock knob',g:'handle',what:'Locks the front-back position of the viewfinder.',use:'It works together with the lever on the operator’s side.',p:[9,18]},
{id:'vfconn',n:'VF connector',g:'handle',what:'Takes the viewfinder cable.',spec:[['Connector','Round, 20-pin'],['Power','10.5 to 17 V DC, 20 W']],warn:'Turn the camera off before you connect the viewfinder, and push the plug all the way in.',p:[9,17,74],k:'viewfinder'},
{id:'tally',n:'TALLY indicator',g:'handle',what:'Lights red or green when the control unit receives a tally signal, or for a call.',use:'It lights only while the TALLY switch is ON.',p:13,go:'M09|0',k:'on air light red green'},
{id:'tallysw',n:'TALLY switch',label:'TALLY',g:'handle',what:'Turns the tally indicator on the handle on or off.',pos:[['ON','The indicator can light'],['Other position','The indicator stays dark']],p:13},
{id:'usb',n:'USB connector',g:'handle',what:'Takes a USB drive for saving and loading camera settings.',spec:[['Type','USB 2.0 Type A'],['Drive format','FAT16 or FAT32']],warn:'USB drives that Sony does not recommend may not be recognised.',p:[9,73,74],go:'24|0'},
{id:'vwedge',n:'V-wedge shoe attachment point',g:'handle',what:'Screw the V-wedge shoe attachment on here to mount a large viewfinder, such as the HDVF-EL75.',use:'Take out the four plastic caps, then fasten the attachment with the hex wrench and four 4×12 bolts.',p:[9,21]},
{id:'michold',n:'Microphone holder attachment',g:'handle',what:'The CAC-12 microphone holder goes here, under the cover.',spec:[['Screws','Two +B4×8']],p:[9,24]},
{id:'clampatt',n:'Cable clamp belt attachment',g:'handle',what:'The supplied belt for the camera cable goes here, under the cover.',spec:[['Screws','Two +B3×10']],p:[9,16]},
/* front */
{id:'mount',n:'Lens mount',g:'front',what:'Takes a 2/3-inch bayonet lens. The image sensor sits behind it.',spec:[['Sensor','One 2/3-inch 4K CMOS, 3840 × 2160']],use:'Put the pin on the lens in the slot at the top, then push the locking lever down.',warn:'Turn the camera off before you attach a lens.',p:[10,22,74,75]},
{id:'lenslever',n:'Lens locking lever',g:'front',what:'Turns the ring that locks the lens. Up is open, down is locked.',warn:'A lens that is not locked can fall off. Fit the securing rubber as well.',p:[10,22]},
{id:'rubber',n:'Lens mount securing rubber',g:'front',what:'Keeps the lens lock from coming loose.',use:'After locking the lens, fit it over the lower of the two projections.',p:[10,22]},
{id:'cap',n:'Lens mount cap',g:'front',what:'Keeps dust out while no lens is on the camera.',use:'Push the locking lever up to take it off.',p:10},
{id:'filter',n:'FILTER knob',label:'FILTER',g:'front',what:'Puts an ND filter in the light path, so you can keep the iris open in bright light.',pos:[['1','Clear'],['2','1/4 ND'],['3','1/16 ND'],['4','1/64 ND']],use:'The viewfinder shows the filter for about three seconds. TALLY GUARD on the CALL/TALLY page can block filter changes while you are on air.',p:[11,26],go:'P21|0',k:'nd neutral density grey'},
{id:'cableclamp',n:'Cable clamp',g:'front',what:'Holds the lens cable and the microphone cable.',p:[9,22]},
{id:'lensconn',n:'LENS connector',label:'LENS',g:'front',what:'Takes the lens cable, which lets the camera power and control the lens.',spec:[['Connector','12-pin'],['Power','10.5 to 17 V DC, 17 W together with REMOTE']],p:[10,74,77]},
{id:'shutter',n:'SHUTTER switch',label:'SHUTTER',g:'front',what:'Turns the electronic shutter on and steps through the settings.',pos:[['ON','Shutter on'],['SEL','Push for the next speed or mode']],use:'The first push on SEL shows the current setting for about three seconds. Push again in that time for the next one. '+OVER,p:[11,28,29],go:'act:sel'},
{id:'awb',n:'WHT/BLK switch',label:'WHT / BLK',g:'front',what:'Sets the white balance or black balance automatically.',pos:[['WHT','White balance, stored in memory A or B'],['BLK','Black set and black balance']],use:'Push it the same way again to stop. With WHITE BAL at PRST, the white side does nothing. '+OVER,p:[12,27,28],go:'act:awb'},
{id:'ret',n:'RET button',label:'RET',g:'front',what:'Shows the return picture in the viewfinder while you hold it.',use:'You can give it another job with FRONT RET on the SWITCH ASSIGN2 page.',p:12,go:'16|0',k:'return video program'},
{id:'menusel',n:'Menu control knob',g:'front',what:'Turn it to move through the menus and press it to confirm.',use:'Hold it while you set DISPLAY/MENU to MENU to reach every menu. Hold it 3 seconds on an item to go back to the standard value.',p:[12,32,33,34],go:'act:menu'},
{id:'incomlevel',n:'INTERCOM LEVEL knob',label:'INTERCOM LEVEL',g:'front',what:'With a control unit, sets the volume of your headset. In standalone use, sets the gain of the microphones.',use:'Choose another job with FRONT VOLUME on the VOLUME ASSIGN page.',p:[12,31,51],go:'18|0'},
{id:'audio1',n:'AUDIO IN CH1 connector',label:'AUDIO IN CH1',g:'front',what:'Sound input 1, for a microphone on the camera or other audio equipment.',spec:[['Connector','XLR 3-pin, female'],['MIC','-60 dBu, up to -20 dBu'],['LINE','0 dBu']],use:'With a control unit, the sound comes out at AUDIO OUT CH1 on the HXCU-FZ90.',p:[10,23,74,76],go:'M08|0',k:'xlr mic'},
{id:'audio1sel',n:'Audio input 1 switch',label:'LINE / MIC / +48V',g:'front',what:'Tells the camera what is connected to AUDIO IN CH1.',pos:[['+48V','Microphone that needs phantom power'],['MIC','Microphone level'],['LINE','Line level, 0 dBu']],p:[10,23],k:'phantom'},
{id:'tripod',n:'Tripod mount',g:'front',what:'Slides into the optional VCT-14 tripod adaptor.',use:'Slide the camera forward until it clicks, then move it back and forth to check that it is locked.',p:[10,24]},
/* operator's side */
{id:'assign',n:'ASSIGN 1, 2 and 3 buttons',label:'ASSIGN',g:'side',what:'Do whatever you choose in the menu, such as the digital extender, TLCS or focus assist.',use:'Set them on the SWITCH ASSIGN1 page. They do nothing from the factory.',p:[11,50,55],go:'15|4',k:'custom button'},
{id:'colortemp',n:'COLOR TEMP. button',label:'COLOR TEMP.',g:'side',what:'Switches the 5600K mode on and off, for daylight.',use:'You can give it another job, such as stepping through 3200K, 4300K and 6300K, on the SWITCH ASSIGN1 page.',p:[11,26,28],go:'15|3',k:'colour temperature daylight 5600'},
{id:'gain',n:'GAIN switch',label:'GAIN',g:'side',what:'Brightens the picture electronically when there is not enough light.',pos:[['L','0 dB'],['M','6 dB'],['H','12 dB']],use:'Those are the factory values. You can change them on the SWITCH ASSIGN1 page. '+OVER,p:[12,50],go:'15|0'},
{id:'output',n:'OUTPUT/AUTO KNEE switch',label:'OUTPUT / AUTO KNEE',g:'side',what:'Chooses colour bars or the camera picture, and turns auto knee on or off.',pos:[['BARS','Colour bars'],['CAM','Camera picture, with auto knee on or off']],use:'Auto knee keeps detail in very bright backgrounds, such as a window behind a person. '+OVER,p:[11,12]},
{id:'whitebal',n:'WHITE BAL switch',label:'WHITE BAL',g:'side',what:'Chooses which white balance the camera uses.',pos:[['PRST','Preset, 3200K from the factory'],['A','Memory A'],['B','Memory B']],use:'The memories are kept when the power is off. '+OVER,p:[12,28],go:'act:display'},
{id:'status',n:'STATUS/CANCEL switch',label:'STATUS / CANCEL',g:'side',what:'Shows the camera status, or cancels a menu change.',pos:[['STATUS','Shows the status screen, with DISPLAY/MENU at DISPLAY'],['CANCEL','In a menu, undoes a change or goes back']],p:[12,32,33,34],go:'act:status'},
{id:'display',n:'DISPLAY/MENU switch',label:'DISPLAY / MENU',g:'side',what:'Chooses what the viewfinder shows over the picture.',pos:[['DISPLAY','Settings, messages and markers'],['OFF','Only the picture'],['MENU','The camera menus']],p:[12,32,33],go:'act:menu'},
{id:'campower',n:'CAMERA POWER switch and lamp',label:'CAMERA POWER',g:'side',what:'Chooses where the camera gets its power. The lamp is green while it works.',pos:[['CCU','From the camera control unit'],['EXT','From DC IN or the AC adaptor on the rear']],p:12,k:'power on off'},
/* rear controls */
{id:'pgmlevel',n:'PGM LEVEL knob and button',label:'PGM LEVEL',g:'rear',what:'Sets the volume of the program sound in your headset. The knob is also a button that you can give a job.',use:'In standalone use it sets the level of the sound in the signal on SDI I/O. The button does nothing from the factory. Set it with REAR ENC SW on the SWITCH ASSIGN2 page.',p:[13,50],go:'16|1'},
{id:'ret2',n:'RET2 switch',label:'RET2',g:'rear',what:'Chooses which return picture the "return video 2" buttons show: 2, 3 or 4.',p:13},
{id:'ret1',n:'RET1 button',label:'RET1',g:'rear',what:'Shows return picture 1 in the viewfinder while you hold it.',p:13,k:'return video'},
{id:'incom',n:'INTERCOM knob',label:'INTERCOM',g:'rear',what:'Sets the volume of the headset on the INTERCOM connector.',use:'Choose another job with REAR VOLUME on the VOLUME ASSIGN page.',p:[13,51],go:'18|1'},
{id:'incommic',n:'INTERCOM MIC switch',label:'INTERCOM MIC',g:'rear',what:'Chooses who hears you on the intercom.',pos:[['PROD','CE: you talk on the producer line. UCJ: producer line, microphone off'],['OFF','CE: microphone off. UCJ: engineer line, microphone off'],['ENG','You talk on the engineer line']],use:'CE and UCJ are the two choices for INTERCOM TYPE on the INTERCOM page. The factory setting is CE.',p:[13,53],go:'21|8',k:'talk engineer producer'},
{id:'call',n:'CALL button',label:'CALL',g:'rear',what:'Calls the person at the control unit or remote panel. The red tally there lights up.',p:13},
{id:'release',n:'Rear cover release button',g:'rear',what:'Hold it in and pull the rear cover up to take it off.',p:17},
{id:'rearcover',n:'Rear cover',g:'rear',m:['cover'],what:'Covers the mount for the AC adaptor.',use:'To put it back, line up the guide on the inside with the mount and slide it in. Switch to "Rear cover off" to see what is behind it.',p:17},
{id:'adaptor',n:'Camera adaptor attachment',g:'rear',m:['open'],what:'The optional AC-DN10A AC adaptor clicks on here, to use the camera without a control unit.',spec:[['Adaptor','AC-DN10A, up to 100 W']],warn:'Sony says to use only this adaptor.',p:[13,17]},
/* connector panel */
{id:'earphone',n:'Earphone jack',g:'conn',what:'Takes earphones, or earphones with a microphone to use as an intercom headset.',spec:[['Connector','Stereo mini jack, 4-pole']],use:'Choose what you hear on the EARPHONE page.',p:[13,54,74],go:'22|0'},
{id:'audio2sel',n:'Audio input 2 switch',label:'LINE / MIC / +48V',g:'conn',what:'Tells the camera what is connected to AUDIO IN CH2.',pos:[['LINE','Line level, 0 dBu'],['MIC','Microphone level'],['+48V','Microphone that needs phantom power']],p:[13,23],k:'phantom'},
{id:'remote',n:'REMOTE connector',label:'REMOTE',g:'conn',what:'Takes a remote control unit for this camera.',spec:[['Connector','8-pin'],['Power','10.5 to 17 V DC, 17 W together with LENS']],warn:'Turn the camera off before you connect or disconnect a remote control.',p:[14,74,77]},
{id:'syncout',n:'SYNC OUT connector',label:'SYNC OUT',g:'conn',what:'Sends out an analog sync signal, HD or SD.',spec:[['Connector','BNC']],p:14,go:'M11|0'},
{id:'sdiout',n:'SDI OUT connector',label:'SDI OUT',g:'conn',what:'Main picture output, from SD up to 12G-SDI.',spec:[['Connector','BNC'],['Signals','12G, 6G, 3G, HD and SD-SDI']],use:'Choose the picture and format on the SDI OUT page. 4K needs the HZC-UHD9 software and works only without a control unit.',p:[14,31,75,78],go:'M12|0'},
{id:'dcin',n:'DC IN connector',label:'DC IN',g:'conn',what:'Powers the camera when no control unit does.',spec:[['Connector','XLR 4-pin, male'],['Input','10.5 to 17 V DC']],use:'Set CAMERA POWER to EXT.',p:[14,17,74,76]},
{id:'intercom',n:'INTERCOM connector',label:'INTERCOM',g:'conn',what:'Takes a headset for talking to the crew.',spec:[['Connector','XLR 5-pin, female']],use:'Match your headset on the HEADSET MIC page.',p:[14,52,76],go:'20|0'},
{id:'audio2',n:'AUDIO IN CH2 connector',label:'AUDIO IN CH2',g:'conn',what:'Sound input 2, for a microphone or other audio equipment.',spec:[['Connector','XLR 3-pin, female'],['MIC','-60 dBu, up to -20 dBu'],['LINE','0 dBu']],use:'With a control unit, the sound comes out at AUDIO OUT CH2 on the HXCU-FZ90.',p:[14,23,74,76],go:'M08|1'},
{id:'dcout',n:'DC OUT connector',label:'DC OUT',g:'conn',what:'Powers a script light or other small device.',spec:[['Connector','4-pin, female'],['Output','10.5 to 17 V DC, up to 1.5 A']],use:'Pin 2 can be a switch input or a tally output. Set it on the PIN ASSIGN page.',p:[14,52,74,76],go:'19|0'},
{id:'prompter',n:'PROMPTER/GENLOCK connector',label:'PROMPTER/GENLOCK',g:'conn',what:'Does one of two jobs, depending on how the camera is used.',pos:[['With a CCU','Sends out the prompter picture'],['Without a CCU','Takes in a sync signal, black burst or tri-level']],spec:[['Connector','BNC']],p:[14,31],go:'M15|0'},
{id:'sdiio',n:'SDI I/O connector',label:'SDI I/O',g:'conn',what:'An SDI connector that you can use as an output or an input.',pos:[['Factory setting','Sends out the viewfinder picture in HD'],['With a CCU','Can send out the HD prompter or take in an HD trunk signal'],['Without a CCU','Can take in return video']],spec:[['Connector','BNC']],p:[14,66,78],go:'M12|4'},
{id:'tailguard',n:'Tail guard',g:'conn',what:'Protects the cables on the rear panel.',p:14},
/* other side and base */
{id:'ccu',n:'CCU connector',g:'right',what:'The main cable to the HXCU-FZ90 control unit. One cable carries power, control, picture and sound.',spec:[['Hybrid fibre cable','About 300 m'],['Hybrid cable, camera on its own power','About 2 km'],['Pair of single-mode fibres','About 10 km, but no power']],use:'Single-mode fibre needs the Neutrik version of the camera. There is also a version with a LEMO connector.',p:[6,7,8,10,75],k:'camera cable fibre'},
{id:'nettrunk',n:'NETWORK TRUNK connector',g:'right',what:'Links network equipment at the camera with equipment at the control unit.',spec:[['Connector','RJ-45, up to 1000Base-T']],p:[10,75],go:'M14|0'},
{id:'pad',n:'Shoulder pad',g:'right',what:'Rests on your shoulder. Slide it to balance the camera.',spec:[['Range','40 mm']],use:'Raise the lever in the middle of the pad, slide it, then lower the lever.',p:[10,25]}
];

/* ---------- menu reference: one entry per menu page, plus procedures ---------- */
const MN={OPERATION:'Operation',PAINT:'Paint',MAINTENANCE:'Maintenance',FILE:'File',DIAGNOSIS:'Diagnosis'};
const MW={OPERATION:['For the camera operator: viewfinder, intercom and switch settings.',[33,44]],PAINT:['Fine picture adjustments, made while watching a waveform monitor. This is usually a video engineer’s job.',[33,57]],MAINTENANCE:['Camera maintenance, output settings and picture settings that rarely change.',[33,64]],FILE:['Saves, loads and clears files with settings.',[33,68]],DIAGNOSIS:['Shows the condition of the camera.',[33,71]]};
const how=(n,what,p,x={})=>({n,what,p,...x});
const tabs=[
{n:'How to',items:[
 how('Open the menu','Set the DISPLAY/MENU switch to MENU. The page you used last appears. The first time, you see the contents of the USER menu.',33,{go:'act:menu'}),
 how('Reach every menu (TOP)','Hold the menu control knob down while you set DISPLAY/MENU to MENU. "TOP" appears at the top right. Turn the knob to put the arrow on TOP, then push.',33,{go:'act:top'}),
 how('Go to another page','Put the arrow left of the page number and push. The arrow becomes a flashing "?". Turn to the page you want, then push again.',34),
 how('Change a setting','Turn to the item and push, so the "?" flashes. Turn to change the value. Turning faster changes it faster. Push to save.',34),
 how('Undo a change','Push STATUS/CANCEL to CANCEL before you push the knob to save.',34),
 how('Return an item to standard','With the arrow on the item, hold the knob for 3 seconds. The value from the reference file comes back.',34,{go:'act:std'}),
 how('Type a name','Push on the item, choose a position, push, choose a character, push. INS adds a space, DEL deletes, END saves and ESC restores the old name.',34),
 how('Build your own USER menu','Open TOP, then USER MENU CUSTOMIZE. Pages USER 1 EDIT to USER 19 EDIT start empty and hold up to 10 items each. Push on a line, choose INSERT, then pick the page and item. MOVE, DELETE and BLANK work the same way.',[34,35,36]),
 how('Hide the TOP menu','Set TOP MENU LOCK on the OTHERS page to LOCK, then turn the camera off and on. To show it again, hold the knob, push STATUS/CANCEL to STATUS and set DISPLAY/MENU to MENU.',37,{go:'M18|5'}),
 how('Use the camera for the first time','Turn the camera on and set the clock on the DATE page of the MAINTENANCE menu.',[21,22],{go:'M16|0'}),
 how('Use the camera without a control unit','Take off the rear cover and click on the AC-DN10A adaptor, or connect the adaptor to DC IN with a DC cord. Set CAMERA POWER to EXT.',[12,17]),
 how('Attach a lens','Turn the camera off. Push the locking lever up and take off the cap. Line up the lens pin with the slot, insert the lens and push the lever down. Fit the securing rubber, connect the lens cable and clamp it.',22),
 how('Set the back focus','Open the iris fully and aim at the supplied chart about 3 metres away. Loosen the F.B. ring. Zoom in and focus with the focus ring. Zoom out and focus with the F.B. ring only. Repeat until both ends are sharp, then tighten the screw.',[22,23],{k:'flange focal length'}),
 how('Attach a viewfinder','Turn the camera off. Loosen the left-right ring, slide the viewfinder on the shoe and tighten the ring. Push the viewfinder plug all the way into VF.',[17,18]),
 how('Attach the V-wedge shoe','Take out the four plastic caps on top. Fasten the attachment with the hex wrench and four 4×12 bolts. Push the viewfinder in until it clicks.',21),
 how('Connect a microphone','Put it in the holder, plug it into AUDIO IN CH1 and clamp the cable. Set the switch next to the connector to MIC, or to +48V if the microphone needs power.',23),
 how('Set the microphone level','Without a control unit, turn INTERCOM LEVEL at the front. Each step is 10 dB, from 20 to 60 dB. With a control unit, set it on the remote panel or control unit. A line signal has a fixed level.',31,{go:'18|0'}),
 how('Set black balance','Set OUTPUT to CAM. Push WHT/BLK to BLK, let go and wait for "ABB: OK". Do this on first use, after long storage or after a big temperature change.',27,{go:'act:abb'}),
 how('Set white balance','Set GAIN to L, OUTPUT to CAM and WHITE BAL to A or B. Choose the filter. Zoom in on something white in the same light. Set the iris, push WHT/BLK to WHT and let go. Wait for "AWB: OK".',[27,28],{go:'act:awb',warn:'White must cover at least 10% of the screen, inside a centred rectangle 70% as wide and high as the picture. Avoid bright spots.'}),
 how('Set the shutter','Push SHUTTER from ON to SEL to see the current setting for about three seconds. Push SEL again before it disappears to step to the next one.',29,{go:'act:sel'}),
 how('Use ECS or the slow shutter','Step to ECS or SLS with the SHUTTER switch. Then change ECS FREQ or SLS FRAME in the menu. Slow shutter adds 2 to 8 frames together.',[28,29],{go:'P17|2',warn:'In slow shutter mode, some automatic functions do not work. Page 29 lists them.'}),
 how('Let the camera set the exposure','TLCS controls the iris, shutter and gain together. Give the TLCS function to an ASSIGN button, then set the range on the TLCS page.',29,{go:'23|0',k:'auto exposure'}),
 how('Magnify the picture','Give D.EXTENDER×2 or ×4 to an ASSIGN button. Press it to enlarge the centre of the picture, and again to go back.',31,{go:'15|4',warn:'It does not work in 4K formats. After the first use, the output runs 1 field late until you turn the camera off.'}),
 how('Change the video format','Open OUTPUT FORMAT in the MAINTENANCE menu and choose RESOLUTION and FREQUENCY.',27,{go:'M10|1'}),
 how('Send a picture to a monitor','On the SDI OUT page, choose MAIN for the camera, RET for return video or VF for the same picture as the viewfinder.',31,{go:'M12|0'}),
 how('Tie up the camera cable','Take the cover off at the top rear. Fasten the belt with the two supplied +B3×10 screws. Bundle the cable with the belt, lock the buckle and pull the end to set the length.',[16,17]),
 how('Save settings to USB','Plug a FAT16 or FAT32 drive into the USB connector and use EXPORT TO USB on the matching FILE page. IMPORT FROM USB brings the settings back.',[68,73],{go:'F01|1'})]},
{n:'Viewfinder text',what:'What the status texts mean when DISPLAY/MENU is at DISPLAY or you push STATUS.',p:[32,33],items:[
 how('Z99','Zoom position, from 0 (wide) to 99 (telephoto).',32,{go:'act:display'}),how('EX and D.EX','EX means a lens extender is in use. D.EX means the digital extender is in use.',32),
 how('TALK','Your intercom microphone is on.',32),how('CAM?','Place where the camera shows self-diagnosis information.',32),how('F255','Focus position, 0 to 255, where 255 is infinity.',32),how('12.0V','Voltage supplied to the camera.',32),how('5600K','5600K mode is on.',32),
 how('1 B','The number is the ND filter, 1 to 4. The letter is the electrical colour filter, A to D.',32),
 how('W:A, W:B or W:P','White balance memory A, memory B or the preset. Not shown with a control unit.',32),
 how('12dB and 1/2000','Video gain, then the shutter or ECS setting. No shutter text means the shutter is off.',32),
 how('Dots with 1 or 2','Sound level of AUDIO IN CH1 and CH2.',32),how('RET1','Shown while you press a RET button.',32),how('CL or an F number','Opening of the iris.',32),
 how('ASSIGN1 to 3 and COLOR TEMP.','On the status screen: what these buttons do.',33,{go:'act:status'}),
 how('! lines','On the status screen: settings that differ from what you marked as normal on the "!" IND page.',[33,45],{go:'02|0'}),
 how('OPT LV','On the status screen: light level on the fibre. CAM is what the camera receives, CCU is what the control unit receives.',33,{go:'act:status'})]},
{n:'Error messages',what:'These appear only when the DISPLAY/MENU switch is at DISPLAY or MENU.',p:73,items:[
 how('TEMP WARNING','The camera is far too hot inside.',73),how('FAN STOP','The fan is not turning properly.',73),how('SET CORRECT SYSTEM DATE','The clock has not been set. Use the DATE page.',[73,21],{go:'M16|0'}),
 how('NO USB FLASH DRIVE','You tried to use a USB drive, but none is connected.',73),how('USB FLASH DRIVE ERROR','Something went wrong while using the USB drive.',73),how('FORMAT ERROR!','The USB drive has not been formatted.',73),how('WRITE PROTECTED','The USB drive is write-protected.',73),how('FILE ERROR','Something went wrong while reading a file from the USB drive.',73),how('OTHER MODEL’S FILE','The file comes from a different, incompatible camera model.',73),how('FILE NOT FOUND','The file is not on the USB drive.',73),
 how('ZOOM/FOCUS CONTROL:RCP/MSU','A remote panel controls zoom and focus, so the controls on the lens demand do nothing.',73),
 how('An error after ABB or AWB','Automatic black or white balance failed. Try again. If it keeps failing, contact a Sony dealer.',[27,28])]},
{n:'Supplied lens (FZ90S)',what:'The HXC-FZ90S comes with this lens: 20× zoom, 8.2 to 164 mm. The model shows the camera without it.',p:[14,15,74],items:[
 how('Zoom see-saw switch','Push W for wide or T for telephoto. Push deeper to zoom faster. It works with the zoom selector at SERVO.',14),how('RET button','Shows return video in the viewfinder while you hold it.',14),
 how('Iris selector A / M','A sets the iris automatically. M lets you use the iris ring.',[14,15],{warn:'Set it to M before you turn the iris ring.'}),how('Iris one-push auto switch','In M, sets the iris automatically while you press it.',15),how('Iris gain trimmer','Sets how strongly the auto iris reacts. It is under a rubber cap. Clockwise is more.',15),
 how('F.B. ring and lock screw','Set the back focus.',15),how('Macro button and ring','Hold the button and turn the ring to focus from 10 mm.',15),how('Zoom selector SERVO / MANU','SERVO zooms with the motor. MANU zooms with the ring or lever.',15),how('Focus ring and iris ring','Turn them to focus and to set the iris by hand.',15),
 how('VTR button','Does what you choose on the LENS SWITCH page.',15,{go:'17|0'}),how('Zoom remote connector','Takes an optional zoom controller.',15)]},
{n:'HDVF-L10 viewfinder',what:'The optional viewfinder that the manual describes. The model shows the camera without it.',p:[15,16,20],items:[
 how('PEAKING, CONTRAST and BRIGHT knobs','Change only the picture in the viewfinder, not the camera output.',[15,16]),how('TALLY switch','HIGH is a bright tally light, LOW a dim one, OFF none.',16),how('ZEBRA switch','Turns the zebra stripes on or off.',16),how('DISPLAY switch','Shows or hides the text. Flip it quickly, ON OFF ON OFF, to switch between a full-screen and a smaller picture.',[16,20]),
 how('MIRROR switch','L/R flips the picture sideways, B/T flips it upside down. Use it when you raise or turn the viewfinder.',[16,18,19]),how('Diopter ring','Turn it until the viewfinder picture is sharp for your eye.',[15,20]),how('Raise the barrel','Push the clip at the bottom and flip the barrel up to see the screen directly.',19),
 how('Tally light flashes','Something is wrong with the camera.',15),how('BATT light','Flashing means the voltage is getting low. Lit means it is very low.',20),how('! light','A setting is not standard. See the "!" IND page.',20,{go:'02|0'})]},
...Object.keys(MENU).map(m=>({n:MN[m],what:MW[m][0],p:MW[m][1],items:MENU[m].map(g=>({n:g.t,at:`Page ${g.no}${g.u?', also '+g.u+' in the USER menu':''}`,what:g.what,p:g.p,go:g.no+'|0',opts:g.items.map((i,j,a)=>{const o=optText(i),q=x=>x&&optText(x).replace(/ \(factory.*?\)/g,'');return i.n+': '+(o.length>120&&a.slice(0,j).some(x=>q(x)==q(i))?`same choices${i.f[0].d>=0?` (factory ${i.f[0].o[i.f[0].d]})`:''}`:o)}).join('. ')}))}))];


const U=30,X=m=>(m-170)/U,Y=m=>(m-130)/U,Z=m=>m/U,A=Math.PI;
const sx=q=>X((q-8.5)/3.514),sy=q=>Y((1126-q)/3.504); /* pixels on the side dimension drawing, manual page 74 */
const fz=g=>Z((g-14)*1.0145),fy=g=>Y(g*1.0145); /* grid on the front dimension drawing, lens axis at 14 */
const rx=q=>((q-390.5)/3.076+5.8)/U,ry=q=>Y((1200-q)/3.076+2.5); /* pixels on the connector panel drawing, manual page 13 */
function build(k,ver){
 const T=k.T,add=k.put,P=k.part,sc=k.scene,open=ver!='cover';
 const M=(c,r,m=.1)=>k.mat(c,{roughness:r,metalness:m});
 const BODY=M('#1c1d20',.62),COV=M('#212226',.56),PAN=M('#17181b',.72),RUB=M('#121314',.9,0),BLK=M('#08090a',.6),SAT=M('#26282b',.46,.25),SIL=M('#a6a8a5',.36,.85),DSIL=M('#6d7070',.4,.8),LEV=M('#4a4d50',.4,.3),GOLD=M('#d6b257',.3,.9),HOLE=M('#020203',.95,0),WH=M('#e4e6e4',.6,0);
 const rs=(pts,r0=0)=>{const s=new T.Shape,n=pts.length,V=i=>new T.Vector2(pts[(i+n)%n][0],pts[(i+n)%n][1]);for(let i=0;i<n;i++){const p=V(i),a=V(i-1),b=V(i+1),r=Math.min(pts[i][2]??r0,p.distanceTo(a)*.48,p.distanceTo(b)*.48),u=p.clone().add(a.clone().sub(p).setLength(r)),v=p.clone().add(b.clone().sub(p).setLength(r));r?0:(u.copy(p),v.copy(p));i?s.lineTo(u.x,u.y):s.moveTo(u.x,u.y);if(r)s.quadraticCurveTo(p.x,p.y,v.x,v.y)}s.closePath();return s};
 const SP=a=>a.map(([x,y,r])=>[sx(x),sy(y),(r||0)/105.4]);
 const slab=(pts,z0,z1,m,b=.04)=>add(sc,k.ext(rs(SP(pts)),Z(z1)-Z(z0),m,b),0,0,Z(z0));
 const tube=(pts,r,m,closed)=>k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)),!!closed,'catmullrom',.02),pts.length*8,r,8,!!closed),m);
 const plane=(o,x,n)=>{const z=new T.Vector3(...n).normalize(),a=new T.Vector3(...x).normalize(),y=z.clone().cross(a),g=k.group(null,...o);g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(a,y,z));return g};
 const scr=(r=.055,m=BLK)=>{const g=new T.Group;g.add(k.cyl(r,.025,m,{seg:20}));add(g,k.box(r*1.1,r*.26,.006,HOLE),0,0,.026);add(g,k.box(r*.26,r*1.1,.006,HOLE),0,0,.026);return g};
 const hole=(r=.1)=>{const g=new T.Group;g.add(k.ring(r,r*.62,.02,DSIL));g.add(k.cyl(r*.62,.006,HOLE));return g};
 const right=k.face(null,'right',0,0,0),lf=k.face(null,'left',0,0,0),top=k.face(null,'top',0,0,0),fr=k.face(null,'front',X(26),0,0),R=(x,y,z,o)=>add(right,o,-x,y,-z),L=(x,y,z,o)=>add(lf,o,x,y,z),F=(q,r,z,o)=>add(fr,o,fz(q),fy(r),z),FS=(pts,d,m,b)=>k.ext(rs(pts.map(([x,y,r])=>[fz(x),fy(y),(r||0)/U])),d,m,b);
 const line=(pts,z,m=HOLE,w=.011)=>L(0,0,z,tube(pts.map(([x,y])=>[sx(x),sy(y),0]),w,m));

 /* ===== main shell ===== */
 const smooth=(q,n=7)=>new T.CatmullRomCurve3(q.map(([x,y])=>new T.Vector3(x,y,0)),false,'centripetal').getPoints((q.length-1)*n).map(v=>[v.x,v.y]);
 const TOP=[[97,524,10],...smooth([[140,512],[300,498],[420,478],[560,430],[700,400],[960,374]]),[1012,370,20],[1046,400,20]];
 slab([...TOP,[1056,470],[1103,935],[1103,1112,6],[985,1118],[870,1118,8],[865,1022],[768,938,30],[740,930,20],[330,930,14],[272,1076,20],[245,1087],[98,1087]],-58,56,BODY,.05);
 /* operator's side: front panel, shoulder arch and rear frame, with the large cover set into it */
 slab([[112,528,14],[262,520],[350,755,40],[420,806,40],[755,806,60],[880,880,30],[940,888],[1052,892],[1090,905],[1096,1108,20],[990,1112],[892,1020],[768,938,30],[740,930,20],[330,930,14],[300,900],[112,846]],54,62,BODY,.12);
 slab([[268,524],...smooth([[340,512],[440,492],[570,444],[700,416],[942,390]]),[1002,888],[930,872,40],[790,775,60],[450,772,50],[398,740,30],[332,548,16]],52,61.5,COV,.12);
 line([[136,846],[136,566],[148,553],[262,536],[300,532],[330,545],[345,580],[398,730],[420,757],[450,768],[775,768],[812,778],[910,855],[945,869],[1000,870]],Z(65.65),HOLE,.008);
 L(sx(172),sy(595.5),Z(65.8),k.frame(.76,.44,.02,.02,.03,SAT));L(sx(172),sy(595.5),Z(65.8),k.rbox(.72,.4,.008,.02,BLK,0));
 const rb=(r=.23)=>{const g=new T.Group;g.add(k.ring(r,r*.76,.03,SAT));g.add(k.cyl(r*.76,.012,HOLE));g.add(k.cyl(r*.7,.06,RUB,{top:r*.64}));add(g,k.ring(r*.2,r*.1,.012,SAT),0,0,.06);return g};
 P('colortemp',L(sx(248),sy(594),Z(65.8),rb()),{press:1,zoom:6});
 {const g=new T.Group;for(const[x,y]of[[160,674],[209,730],[160,785]])add(g,rb(),sx(x)-sx(180),sy(y)-sy(730),0);P('assign',L(sx(180),sy(730),Z(65.8),g),{press:1,zoom:7})}
 /* camera power: small window with lamp, and the switch under it */
 {const g=new T.Group;add(g,k.rbox(.5,.2,.012,.05,PAN,0),0,sy(904)-sy(945),0);add(g,k.cyl(.045,.012,k.mat('#39d353',{emissive:'#1c7a30',emissiveIntensity:.7})),0,sy(904)-sy(945),.012);g.add(k.frame(.52,.45,.03,.03,.05,SAT));add(g,k.rbox(.46,.39,.008,.04,HOLE,0));const n=k.rbox(.4,.28,.06,.03,LEV,.01);add(g,n,0,.03,0);add(n,k.rbox(.26,.05,.02,.02,SAT),0,-.1,.06);g.userData.nub=n;g.userData.h=.05;P('campower',L(sx(895),sy(945),Z(66),g),{zoom:7})}
 L(sx(892),sy(1030),Z(66),k.ring(.12,.1,.01,HOLE));
 line([[1033,916],[1030,930],[1018,938],[950,942],[903,995],[898,1010],[904,1028]],Z(65.65),HOLE,.008);line([[1074,964],[1015,964],[995,970],[966,1015],[972,1027],[1035,1082],[1050,1088],[1076,1088]],Z(65.65),HOLE,.008);
 /* switch pod: upper row on a slope that faces up, lower row on a slope that faces down */
 {const x0=sx(118),x1=sx(312),W=x1-x0,g2z=g=>(g-14)*1.0145,pr=[[66,77],[78,69],[87,60.5],[79,46],[62,18],[62,77]],s=new T.Shape;pr.forEach(([z,y],i)=>{const a=-Z(g2z(z)),b=fy(y);i?s.lineTo(a,b):s.moveTo(a,b)});const b=k.ext(s,W,BODY,.03);b.rotation.y=A/2;add(sc,b,x0,0,0);
  const mid=(a,b)=>[(x0+x1)/2,(fy(a[1])+fy(b[1]))/2,(Z(g2z(a[0]))+Z(g2z(b[0])))/2],nrm=(a,b)=>{const dz=b[0]-a[0],dy=b[1]-a[1];return[0,dz,-dy]};
  const up=plane(mid([68,76],[86,61.5]),[1,0,0],nrm([68,76],[87,60.5])),lo=plane(mid([83,53.5],[65,25]),[1,0,0],[0,-(83-65)*.85,(53.5-25)*.85]);
  const o=.045,tg=(g,id,x,y,h)=>{const q=new T.Group;q.add(k.rbox(.2,.32,.012,.1,HOLE,0));q.add(k.frame(.24,.36,.02,.02,.12,SAT));const l=k.cyl(.045,h,LEV,{top:.05});q.add(l);q.userData.lever=l;P(id,add(g,q,x,y,o),{zoom:5.5})},cx=(x0+x1)/2;
  add(up,k.rbox(1.62,.46,.012,.08,PAN,0),sx(217)-cx,0,o-.01);tg(up,'gain',sx(151)-cx,0,.17);tg(up,'output',sx(215)-cx,0,.17);tg(up,'whitebal',sx(276)-cx,0,.17);
  add(lo,k.rbox(1.34,.98,.012,.07,PAN,0),sx(205)-cx,-.02,o-.02);add(lo,k.box(1.3,.012,.008,HOLE),sx(205)-cx,.1,o-.005);add(lo,k.rbox(.36,.26,.01,.05,BLK,0),sx(160)-cx,-.12,o-.008);
  tg(lo,'status',sx(181)-cx,.29,.12);tg(lo,'display',sx(242)-cx,.29,.12)}

 /* ===== right side ===== */
 const SD=z=>-(14-z)*1.0145;
 slab([[165,526,12],...smooth([[300,506],[440,486],[570,440],[700,410],[975,384]]),[1000,382,24],[1040,410],[1070,700],[1080,860],[185,860,10]],SD(-49),-56,COV,.09);
 slab([[185,866,8],[1082,866],[1100,1000],[1100,1108,16],[960,1114],[870,1114,8],[862,1024],[768,944,30],[740,936,20],[185,936,12]],SD(-51),-56,BODY,.08);
 slab([[860,960,60],[960,905,40],[1100,900],[1102,1112,16],[960,1116],[872,1116,10],[865,1022]],SD(-62),-60,BODY,.12);
 /* louvre behind the front edge */
 {const a=[X(27),0,SD(-32)/U],b=[X(42),0,SD(-45)/U],w=Math.hypot(b[0]-a[0],b[2]-a[2]),dir=[(a[0]-b[0])/w,0,(a[2]-b[2])/w],g=plane([(a[0]+b[0])/2-.03,fy(110),(a[2]+b[2])/2-.03],[...dir].map(v=>v),[-(-dir[2])*-1,0,-dir[0]]);
  const nx=dir[2],nz=-dir[0],h=plane([(a[0]+b[0])/2-.02*Math.sign(1),fy(110),(a[2]+b[2])/2-.02],[-nz*-1,0,nx*-1].map((v,i)=>[-nz,0,nx][i]),[-Math.abs(nx),0,-Math.abs(nz)]);
  add(h,k.rbox(w,fy(163)-fy(56),.05,.03,HOLE,0),0,0,-.03);for(let i=0;i<16;i++)add(h,k.rbox(w-.04,.07,.1,.02,SAT),0,(i-7.5)*.225,.0).rotation.x=.5;sc.remove(g)}
 /* network trunk socket in its recess, door open to the side as drawn */
 {const g=new T.Group;g.add(k.ext(rs([[-.72,.34,.05],[.74,.34,.05],[.62,-.38,.05],[-.6,-.38,.05]]),.012,HOLE,0));add(g,k.rbox(.6,.56,.06,.03,SAT),-.02,-.02,0);add(g,k.rbox(.42,.36,.07,.01,BLK),-.02,-.03,0);add(g,k.box(.36,.22,.02,HOLE),-.02,-.06,.062);add(g,k.box(.14,.1,.02,HOLE),-.02,.08,.062);for(let i=0;i<8;i++)add(g,k.box(.014,.05,.012,GOLD),-.02-.11+i*.0315,-.14,.076);
  add(g,k.cyl(.07,.05,SAT),.42,0,0);add(g,k.rbox(.13,.58,.05,.03,SAT),-.5,-.02,0);P('nettrunk',R(X(165),Y(64),SD(-51.5)/U-.09,g),{zoom:6.5})}
 /* CCU connector housing at the upper rear corner */
 {const pts=[[238,170,8],[262,203,8],[318,201,10],[322,150,6],[310,131,6],[282,128,8]].map(([x,y,r])=>[X(x),Y(y),r/U]);add(sc,k.ext(rs(pts),Z(22),SAT,.16),0,0,Z(-80));add(sc,k.ext(rs(pts.map(([x,y,r])=>[x,y,r])),Z(12),COV,.05),0,0,Z(-66));
  const g=plane([X(299),Y(128.5),Z(-71)],[0,0,-1],[.26,-.93,-.12]),q=new T.Group;add(q,k.rbox(.8,.8,.07,.06,SIL),0,0,-.05);for(const a of[-1,1])for(const b of[-1,1])add(q,scr(.045,DSIL),a*.33,b*.33,.02);add(q,k.ring(.36,.29,.34,SIL),0,0,.02);add(q,k.cyl(.29,.12,HOLE),0,0,.02);
  add(q,k.cyl(.22,.3,DSIL),0,0,.03);add(q,k.cyl(.185,.305,BLK),0,0,.03);const N=[[-.07,.07,.036,WH],[.07,.07,.036,WH],[-.1,-.05,.024,GOLD],[.1,-.05,.024,GOLD],[-.04,-.11,.024,GOLD],[.04,-.11,.024,GOLD]];for(const[x,y,r,m]of N)add(q,k.cyl(r,.32,m),x,y,.03);
  P('ccu',add(g,q),{zoom:8,n:[0,-.5,.4],el:-.2})}

 /* ===== front ===== */
 add(fr,FS([[-32,8,2],[58,8,2],[58,212,3],[-32,212,3]],.13,BODY,.03),0,0,0);
 /* chamfer between the front plate and the operator's side */
 {const s=rs([[X(24),-Z(44)],[X(24),-Z(53),.05],[X(30),-Z(64),.1],[X(42),-Z(64)],[X(42),-Z(40)]]),g=k.ext(s,fy(171)-fy(78),BODY,.02);g.rotation.x=-A/2;add(sc,g,0,fy(78),0)}
 const f0=.15;
 for(let i=0;i<7;i++)add(fr,k.rbox(.05,1.02,.05,.02,SAT),fz(1.5+i*4.2),fy(153),f0);
 add(fr,k.cyl(.12,.16,DSIL),fz(14),fy(155),f0);for(const[x,y]of[[-23,185],[50,175],[-22,72]])add(fr,scr(.13,SAT),fz(x),fy(y),f0);
 F(-22,62,f0,k.cyl(.13,.015,HOLE));
 /* lens mount: flange with four screw ears, turning ring, bayonet with three gaps, sensor opening */
 {const g=new T.Group,r=q=>q*1.0145/U;g.add(k.cyl(r(38),.12,SAT,{seg:80}));for(const s of[-1,1])for(const t of[-1,1]){add(g,k.cyl(r(5),.12,SAT),r(27*s),r(27*t),0);add(g,scr(r(3),SIL),r(27*s),r(27*t),.12)}
  add(g,k.ring(r(32.5),r(27.6),.32,SAT),0,0,.1);for(let i=0;i<72;i++){const a=i/72*2*A;add(g,k.box(.05,.045,.22,BLK),Math.cos(a)*r(32.5),Math.sin(a)*r(32.5),.24).rotation.z=a}
  add(g,k.ring(r(27.6),r(21),.03,BLK),0,0,.1);for(const c of[A/2,-A/6,A+A/6]){const s=new T.Shape;s.absarc(0,0,r(27.6),c-.52,c+.52);s.absarc(0,0,r(23.5),c+.52,c-.52,true);add(g,k.ext(s,.06,SIL,.006),0,0,.34)}
  add(g,k.ring(r(21),r(19),.12,SAT),0,0,.1);add(g,k.box(.1,.16,.08,HOLE),0,r(25.5),.35);
  const op=o=>{const s=new T.Shape,a0=Math.asin(12/14.2);s.absarc(0,0,r(14.2)*o,-a0,a0);s.absarc(0,0,r(14.2)*o,A-a0,A+a0);s.closePath();return s};add(g,k.cyl(r(19),.02,BLK),0,0,.1);add(g,k.ext(op(1),.012,k.mat('#0f4f50',{roughness:.06,metalness:.7}),0),0,0,.12);add(g,k.ext(op(.6),.004,k.mat('#071314',{roughness:.05,metalness:.6}),0),0,0,.133);
  P('mount',add(fr,g,fz(14),fy(104.5),f0),{zoom:11})}
 {const g=new T.Group,q=(x,y)=>[(x-16)*1.0145/U,(y-143)*1.0145/U],bar=(a,b,w,d,m)=>{const p=q(...a),e=q(...b),o=k.rbox(Math.hypot(e[0]-p[0],e[1]-p[1]),w,d,.03,m);o.position.set((p[0]+e[0])/2,(p[1]+e[1])/2,.1);o.rotation.z=Math.atan2(e[1]-p[1],e[0]-p[0]);g.add(o)};add(g,k.ext(rs([q(8,134),q(9,141),[...q(12,149),.1],[...q(20,149),.1],q(23,141),q(24,134)]),.2,SAT,.02));bar([14,145],[-3,153],.11,.1,DSIL);bar([18,144],[27,146],.17,.1,SAT);add(g,k.cyl(.11,.13,DSIL),...q(-4,153),.09);add(g,k.cyl(.12,.24,SAT),0,0,0);add(g,scr(.075,DSIL),0,0,.24);P('lenslever',add(fr,g,fz(16),fy(143),f0+.24),{zoom:7})}
 {const g=new T.Group;add(g,k.rbox(.3,.17,.14,.04,RUB));add(g,k.rbox(.13,.13,.1,.03,RUB),-.2,0,0);g.rotation.z=-.5;P('rubber',F(48.5,85,f0+.16,g),{zoom:7})}
 {const g=new T.Group;add(g,k.rbox(.38,.46,.12,.03,SAT),-.1,0,0);for(const s of[-1,1])add(g,k.rbox(.07,.42,.2,.02,BLK),.02+s*.12,0,.1);add(g,k.rbox(.06,.42,.05,.02,BLK),-.2,0,.12);add(g,k.box(.16,.44,.02,HOLE),.02,0,.11);P('cableclamp',F(-25,148,f0,g),{zoom:7})}
 {const g=new T.Group,s=rs([[-.36,.18],[-.18,.36],[.18,.36],[.36,.18],[.36,-.18],[.18,-.36],[-.18,-.36],[-.36,-.18]]);g.add(k.ext(s,.14,SAT,.015));add(g,k.knob(.25,.4,{mark:0,n:30,m:RUB}),0,0,.14);P('filter',F(46,153,f0,g),{zoom:6,turn:1})}
 F(-23.5,186,f0,k.rbox(.27,.34,.02,.06,BLK,0));
 /* control block under the lens */
 const zb=.42;add(fr,FS([[-12,10,2],[57,10,2],[57,54,2],[5,54,3],[-13,33,3]],zb,PAN,.05));
 {const g=new T.Group;g.add(k.frame(.4,.55,.03,.02,.06,SAT));g.add(k.rbox(.36,.5,.012,.05,HOLE,0));add(g,k.rbox(.19,.32,.02,.09,SAT),0,.02,0);const l=k.cyl(.05,.15,LEV,{top:.055});add(g,l,0,.05,0);g.userData.lever=l;P('shutter',F(18,38.5,zb,g),{zoom:6})}
 {const g=new T.Group;g.add(k.frame(.4,.55,.03,.02,.06,SAT));g.add(k.rbox(.36,.5,.012,.05,HOLE,0));add(g,k.rbox(.19,.32,.02,.09,SAT),0,.02,0);const l=k.cyl(.05,.15,LEV,{top:.055});add(g,l,0,.05,0);g.userData.lever=l;P('awb',F(46,39.5,zb,g),{zoom:6})}
 {const g=new T.Group;g.add(k.cyl(.26,.04,SAT));g.add(k.ring(.22,.17,.07,DSIL));g.add(k.cyl(.17,.09,RUB));add(g,k.cyl(.1,.02,SAT),0,0,.09);P('ret',F(-.5,20,zb-.02,g),{press:1,zoom:6})}
 {const g=new T.Group;g.add(k.cyl(.26,.05,SAT));g.add(k.knob(.225,.24,{mark:0,n:30,m:RUB}));add(g,k.ring(.17,.14,.02,DSIL),0,0,.24);P('menusel',F(49,21,zb-.02,g),{zoom:6,turn:1})}
 {const g=new T.Group;g.add(k.ext(rs([[-.42,-.2],[-.17,.16,.05],[.2,.16,.05],[.42,-.2]]),.012,HOLE,0));const w=k.cyl(.27,.1,LEV,{seg:40});w.rotation.x=-A/2;add(g,w,0,-.1,-.05);P('incomlevel',F(28,13.5,zb+.03,g),{zoom:6})}
 {const g=plane([X(26)-zb+.15,fy(46),fz(-6)],[-.55,0,.83],[-.72,-.3,-.62]),q=hir(.24,'12');add(q,k.rbox(.62,.62,.12,.08,SAT),0,0,-.1);P('lensconn',add(g,q,0,0,.05),{zoom:6})}
 /* pod with the microphone input */
 add(fr,FS([[-46,18,4],[-34,8,2],[-13,8,2],[-13,42,6],[-20,52,6],[-40,53,4],[-47,44,4]],.3,BODY,.06),0,0,0);
 {const g=xlrF(.34,3);g.rotation.z=A/2;P('audio1',F(-28,30,.33,g),{zoom:6});for(const[x,y]of[[-19,40],[-37,21]]){const e=k.rbox(.24,.17,.05,.07,SAT);e.rotation.z=.8;F(x,y,.31,e)}}
 {const g=sl(.13,.3,1,LEV);P('audio1sel',R(X(26)-.38,fy(33),fz(-13)-.045,g),{zoom:6,az:.7})}
 /* tripod wedge and front feet */
 P('tripod',(()=>{const g=new T.Group;for(const z of[-13,45.5])add(g,k.ext(rs(SP([[100,1080],[266,1080,4],[262,1116,8],[245,1123,8],[106,1123,8]])),.16,SAT,.02),0,0,fz(z)-.08);add(g,k.ext(rs(SP([[104,1082],[262,1082],[262,1112,4],[104,1112,4]])),fz(43)-fz(-10),SAT,.03),0,0,fz(-10));add(g,k.ext(rs(SP([[104,1104],[262,1104],[250,1125,4],[108,1125,4]])),fz(34)-fz(-2),DSIL,.02),0,0,fz(-2));return add(sc,g)})(),{zoom:9,n:[-1,-.35,.5]});
 {const g=new T.Group;g.add(k.cyl(1.0,.1,SAT,{seg:64}));add(g,k.ring(1.0,.84,.05,BLK),0,0,.1);add(g,k.cyl(.27,.3,SAT),0,0,.1);add(g,k.ring(.05,.03,.02,DSIL),0,.92,.15);for(const a of[A/2,A/2+2*A/3,A/2-2*A/3]){const t=k.rbox(.62,.16,.1,.04,SAT);t.position.set(Math.cos(a)*1.02,Math.sin(a)*1.02,0);t.rotation.z=a+A/2;g.add(t)}P('cap',add(top,g,X(-42),Z(38),Y(0)),{zoom:11})}

 /* ===== viewfinder base, bracket and handle ===== */
 slab([[96,524,6],[96,440,10],[108,428],[276,428],[300,480,8],[312,500],[200,508]],-34,34,BODY,.05);
 add(fr,FS([[-19,170,2],[48,170,2],[47,190,4],[35,196,3],[-7,196,3],[-19,190,4]],.1,BODY,.02),0,0,.02);
 {const g=new T.Group;g.add(k.cyl(.39,.05,BLK));add(g,k.ring(.385,.29,.1,SAT),0,0,.02);add(g,k.cyl(.28,.05,HOLE),0,0,.02);for(let i=0;i<20;i++){const o=i<13,a=(o?i/13:(i-13)/7)*2*A,r=o?.2:.1;add(g,k.cyl(.014,.03,GOLD,{seg:8}),Math.cos(a)*r,Math.sin(a)*r,.05)}P('vfconn',F(14,183,.13,g),{zoom:6})}
 {const g=new T.Group;add(g,k.frame(.6,.3,.02,.02,.02,DSIL));add(g,k.rbox(.56,.26,.008,.01,HOLE,0));add(g,k.box(.44,.05,.05,WH),0,.03,.0);P('usb',R(sx(215),sy(478),Z(-34),g),{zoom:6})}
 /* bracket: two rods with clamps, a plate between them and the round clamp for the viewfinder shoe */
 const vx=q=>q; {const xf=sx(100);
  for(const g0 of[-12,40]){const rod=k.cyl(.12,sx(312)-sx(126),SAT,{seg:28});rod.rotation.y=A/2;add(sc,rod,sx(126),fy(203),fz(g0));const e=k.cyl(.19,.1,SAT);e.rotation.y=A/2;add(sc,e,sx(308),fy(203),fz(g0));const c=k.cyl(.27,sx(178)-sx(108),BODY,{seg:36});c.rotation.y=A/2;add(sc,c,sx(108),fy(203),fz(g0));const fc=k.face(null,'front',sx(108),fy(203),fz(g0));fc.add(hole(.19));add(sc,k.rbox(1.0,.34,.34,.05,BODY),sx(190),fy(199),fz(g0)-.17)}
  const pl=k.face(null,'front',sx(133),0,0);add(pl,k.ext(rs([[fz(-16),fy(196),.2],[fz(-16),fy(209),.2],[fz(0),fy(222),.2],[fz(28),fy(222),.2],[fz(44),fy(209),.2],[fz(44),fy(196),.2],[fz(26),fy(200),.2],[fz(2),fy(200),.2]]),.22,BODY,.03),0,0,0)}
 {const cx=(262-0),g=new T.Group,vy=fy(217);g.add(k.cyl(17.9/U,sx(104)-sx(36),SAT,{seg:72}));for(let i=0;i<48;i++){const a=i/48*2*A;add(g,k.box(.03,.035,sx(96)-sx(58),BLK),Math.cos(a)*17.9/U,Math.sin(a)*17.9/U,.32*(sx(104)-sx(36))+.1).rotation.z=a}
  add(k.face(null,'front',sx(104),vy,fz(14)),g);const st=k.cyl(.17,.34,SAT);const b=k.face(null,'right',sx(66),fy(221),fz(-2));b.add(st);add(b,k.knob(.19,.13,{mark:0,n:20,m:RUB}),0,0,.24);P('vfring',g,{zoom:8,at:[0,17.9/U,.32],n:[-.6,1,.5]});
  const h=new T.Group,D=sx(36)-sx(10);for(const s of[-1,1]){const p=k.rbox(.36,.68,D,.02,SIL,.012);add(h,p,s*.215,0,0);add(h,k.rbox(.31,.6,.012,.01,DSIL,0),s*.215,0,D);add(h,hole(.11),s*.225,.02,D+.01)}P('vfshoe',add(k.face(null,'front',sx(36),vy,fz(14)),h),{zoom:7,at:[.215,-.15,D+.02]})}
 /* lever on the operator's side, lock knob on the other side */
 {const g=new T.Group;g.add(k.cyl(.295,.26,SAT,{seg:44}));add(g,k.cyl(.25,.02,BLK),0,0,.26);const l=k.rbox(.62,.17,.12,.07,LEV);l.position.set(.44,.02,.1);g.add(l);P('vflever',L(sx(174),sy(403),fz(48),g),{zoom:6})}
 {const g=new T.Group;g.add(k.cyl(.12,.1,SAT));add(g,k.knob(.29,.3,{mark:0,n:28,m:RUB}),0,0,.08);P('vfknob',R(sx(174),sy(403),fz(-20),g),{zoom:6,turn:1})}
 slab([[57,212,6],[230,216],[250,208,10],[410,203],[575,197,20],[612,218,20],[652,264],[664,272],[752,380],[762,400],[700,402],[690,350],[617,345,60],[565,276,60],[530,280],[430,297],[340,303],[245,299,30],[210,330,20],[238,400],[262,428],[128,428],[134,342],[156,342],[156,300,30],[120,266,20],[70,260,10],[57,250,6]],-13.5,13.5,BODY,.08);
 slab([[614,235],[660,275],[762,398],[720,410],[560,436],[430,474],[312,486],[290,440],[232,400],[300,470],[420,462],[530,430],[610,385,30],[634,345,40]],-11,11,BODY,.06);
 slab([[246,236],[522,224],[534,276],[430,292],[340,298],[246,294]],-14.8,14.8,RUB,.05);
 {const g=new T.Group,w=.62;add(g,k.rbox(.78,.86,.05,.02,SAT));for(const s of[-1,1])add(g,k.rbox(.78,.12,.1,.02,SAT),0,s*.36,.05);add(g,k.box(.78,.34,.012,DSIL),0,0,.05);add(g,k.rbox(.08,.8,.07,.02,SAT),.38,0,.04);P('shoe',add(top,g,sx(102),0,sy(212)-.03),{zoom:6})}
 {const g=new T.Group;add(g,k.rbox(.52,.58,.1,.06,SAT));add(g,hole(.13),0,0,.1);P('shoe14',add(top,g,sx(191),0,sy(212)-.04),{zoom:6})}
 {const post=()=>{const g=new T.Group;g.add(k.cyl(.21,.1,SAT));g.add(k.cyl(.09,.24,DSIL));add(g,k.cyl(.17,.12,SIL),0,0,.22);return g};P('strap',L(sx(175),sy(281),Z(15),post()),{zoom:6});P('strap',R(sx(684),sy(330),Z(-13.5),post()))}
 /* tally lamp and switch on the rear slope of the handle */
 {const g=plane([sx(634),sy(236),0],[0,0,-1],[.74,.62,0]);add(g,k.rbox(.62,.66,.05,.06,PAN),0,-.12,.03);const l=k.rbox(.46,.17,.08,.05,k.mat('#a3252a',{roughness:.3,emissive:'#5c0d10',emissiveIntensity:.5}),.02);P('tally',add(g,l,0,.03,.07),{zoom:6,n:[1,.3,0]});const s=sl(.17,.24,1,LEV);s.rotation.z=A/2;P('tallysw',add(g,s,0,-.25,.08),{zoom:6,n:[1,.3,0]})}

 /* ===== top ===== */
 const tY=q=>{const t=[[300,498],[420,478],[560,430],[700,400],[960,374]];for(let i=1;i<t.length;i++)if(q<=t[i][0]){const[a,b]=[t[i-1],t[i]];return sy(a[1]+(b[1]-a[1])*(q-a[0])/(b[0]-a[0]))}return sy(374)};
 slab([[776,398],[777,371,6],[952,371,6],[958,380]],-29,29,SAT,.03);
 {const g=new T.Group,c=sx(866);for(const x of[800,932])for(const s of[-1,1])add(g,hole(.11),sx(x)-c,s*.72,0);add(g,hole(.15),0,0,0);for(const x of[845,887])for(const s of[-1,1])add(g,hole(.06),sx(x)-c,s*.24,0);P('vwedge',add(top,g,c,0,sy(371)+.035),{zoom:9})}
 for(const z of[-46,-24,0,24,46]){const r=slab([[962,382],[962,358,6],[1003,354,6],[1008,378]],z-6,z+6,SAT,.03);add(top,hole(.08),sx(984),-Z(z),sy(356)+.035)}
 for(let i=0;i<9;i++)for(const s of[-1,1])slab([[790+i*18,392],[794+i*18,376],[800+i*18,376],[802+i*18,392]],s*33-3,s*33+3,BODY,.01);
 for(const[id,q]of[['clampatt',742],['michold',560]]){const g=new T.Group;g.add(k.rbox(1.0,.24,.05,.11,SAT));for(const s of[-1,1])add(g,hole(.06),s*.35,0,.05);const sl0=plane([sx(q),tY(q)+.055,Z(-46)],[1,(tY(q+30)-tY(q-30))/(sx(q+30)-sx(q-30)),0],[-(tY(q+30)-tY(q-30))/(sx(q+30)-sx(q-30)),1,0]);P(id,add(sl0,g),{zoom:7,n:[0,1,.8]})}

 /* ===== rear ===== */
 /* slanted strip with the operator's knobs, at 45 degrees between the side and the rear */
 {const a=[sx(1004),sy(410)],b=[sx(1048),sy(880)],len=Math.hypot(b[0]-a[0],b[1]-a[1]),up=new T.Vector3(a[0]-b[0],a[1]-b[1],0).normalize(),n=new T.Vector3(.7,0,.714);n.sub(up.clone().multiplyScalar(n.dot(up))).normalize();const xa=up.clone().cross(n),g=plane([(a[0]+b[0])/2,(a[1]+b[1])/2,Z(57.5)],xa.toArray(),n.toArray());
  add(g,k.rbox(.62,len+.1,.06,.1,PAN,.01),0,0,-.02);
  const at=(id,py,o,x={})=>{const y=(sy(py)-(a[1]+b[1])/2)/up.y;return P(id,add(g,o,0,y,.045),{zoom:6,...x})},pl=(py,w,h)=>add(g,k.rbox(w,h,.006,.03,BLK,0),0,(sy(py)-(a[1]+b[1])/2)/up.y,.042);
  const kn=()=>{const q=new T.Group;q.add(k.cyl(.25,.04,SAT));q.add(k.knob(.21,.26,{mark:0,n:26,m:RUB}));add(q,k.box(.03,.12,.01,WH),0,.12,.26);return q};
  at('pgmlevel',475,kn(),{turn:1});pl(551,.38,.52);at('ret2',551,(()=>{const q=new T.Group;q.add(k.rbox(.15,.27,.012,.07,HOLE,0));const l=k.cyl(.04,.17,LEV);q.add(l);q.userData.lever=l;return q})());pl(604,.26,.13);at('ret1',636,rb(.15),{press:1});at('incom',700,kn(),{turn:1});pl(771,.38,.52);at('incommic',771,(()=>{const q=new T.Group;q.add(k.rbox(.15,.27,.012,.07,HOLE,0));const l=k.cyl(.04,.17,LEV);q.add(l);q.userData.lever=l;return q})());pl(823,.26,.13);at('call',855,rb(.15),{press:1})}
 /* slanted plate for the adaptor or the rear cover */
 const pa=[sx(1052),sy(405)],pb=[sx(1106),sy(930)],H=Math.hypot(pa[0]-pb[0],pa[1]-pb[1]),bp=plane([(pa[0]+pb[0])/2,(pa[1]+pb[1])/2,Z(-5)],[0,0,-1],[pa[1]-pb[1],pb[0]-pa[0],0]),W=3.0,u=v=>(v-.5)*W,v=q=>(.5-q)*H;
 add(bp,k.rbox(W,H,.1,.06,BODY,.02),0,0,-.05);
 {const g=new T.Group;add(g,k.rbox(.24,.34,.5,.05,SAT),0,0,0);add(g,k.ext(rs([[-.05,-.05],[.06,0],[-.05,.05]]),.006,WH,0),0,0,.5);P('release',add(k.face(null,'left',sx(1078),sy(622),Z(43)),g),{zoom:6,press:1})}
 if(open){
  for(const s of[0,1])for(const q of[.06,.24,.62,.8])add(bp,k.rbox(.16,.5,.1,.04,SAT),u(s?.96:.04),v(q+.05),.04);
  add(bp,k.rbox(u(.8)-u(.09),v(.08)-v(.41),.06,.05,PAN,.01),u(.445),v(.245),.05);for(const s of[.17,.73])add(bp,k.cyl(.08,.012,SAT),u(s),v(.38),.11);
  for(let i=0;i<7;i++)add(bp,k.box(.03,.24,.05,SAT),u(.22+i*.07),v(.045),.05);
  const g=new T.Group,w=u(.88)-u(.42),h=v(.43)-v(.66);g.add(k.rbox(w,h,.08,.04,SAT));for(const s of[-1,1])add(g,k.ext(rs([[s*w*.5,h*.46],[s*w*.34,h*.46],[s*w*.12,-h*.44],[s*w*.5,-h*.44]].slice(0,s<0?4:4)),.1,PAN,.015),0,0,.07);add(g,k.cyl(.11,.02,HOLE),0,h*.42,.08);for(const s of[-1,1])add(g,k.rbox(.22,.2,.14,.03,SAT),s*w*.42,-h*.44,.08);P('adaptor',add(bp,g,u(.65),v(.545),.05),{zoom:7});
  add(bp,k.rbox(u(.45)-u(-.02),.2,.1,.03,SAT),u(.2),v(.5),.05);
  const t=new T.Group;t.add(k.rbox(1.55,.34,.3,.04,BLK));for(let i=0;i<5;i++){const c=k.cyl(.05,.02,GOLD);c.rotation.x=-A/2;add(t,c,-.56+i*.28,.17,.17)}for(const s of[-1,1])add(t,k.rbox(.16,.44,.1,.06,SAT),s*.72,.12,0);add(bp,t,u(.6),v(.9),.05)}
 else{const g=new T.Group;g.add(k.rbox(W-.1,H-.06,.36,.12,COV,.04));add(g,k.frame(W-.5,H-.5,.08,.03,.08,SAT),0,0,.36);for(const y of[-.36,-.16,.17,.4])for(const s of[-1,1])add(g,k.box(.08,.16,.36,HOLE),s*(W/2-.06),y*H,.01);P('rearcover',add(bp,g,0,0,.07),{zoom:10})}
 /* connector block */
 const x9=sx(1100),BO=[[170,1098,10],[190,1066,8],[262,1048,6],[332,1040,6],[350,1046,4],[520,1046,6],[600,1052,12],[611,1068,8],[611,1172,10],[560,1195,6],[222,1196,6],[170,1174,10]].map(([x,y,r])=>[rx(x),ry(y),r/3.076/U]),cr=k.face(null,'rear',x9,0,0);
 add(cr,k.ext(rs(BO),.62,BODY,.05),0,0,-.55);add(cr,k.ext(rs(BO.map(([x,y,r])=>[(x-rx(390))*.95+rx(390),(y-ry(1122))*.9+ry(1122),r])),.03,PAN,.006),0,0,.1);
 const K=(id,q,r,o,x={})=>P(id,add(cr,o,rx(q),ry(r),.13),{zoom:6,...x}),VT=(s,q,r,h=.075,o={})=>add(cr,k.text(s,{h,...o}),rx(q),ry(r),.139);
 {const g=new T.Group;g.add(k.ring(.38,.31,.02,HOLE));g.add(k.ring(.3,.22,.1,SIL));g.add(k.cyl(.22,.012,HOLE));for(const[x,y]of[[-.1,.02],[.1,.02],[-.06,-.08],[.06,-.08]])add(g,k.cyl(.026,.1,SIL),x,y,.01);K('dcin',231,1124,g);VT('DC IN',228,1169)}
 {const g=new T.Group;g.add(k.ring(.15,.1,.05,SIL));g.add(k.ring(.1,.055,.03,BLK));g.add(k.cyl(.055,.006,HOLE));K('earphone',279,1065,g);
  const s=(x,y,a,b)=>add(cr,tube(Array.from({length:9},(_,i)=>{const t=a+(b-a)*i/8;return[rx(x)+Math.cos(t)*.07,ry(y)+Math.sin(t)*.07,.138]}),.007,WH));s(312,1068,0,A);for(const e of[-1,1])add(cr,k.box(.022,.06,.004,WH),rx(312)+e*.065,ry(1069)-.02,.137);add(cr,k.cyl(.016,.004,WH),rx(313),ry(1075.5),.137)}
 K('intercom',307,1129,xlrF(.33,5));VT('INTERCOM',306,1175.5);K('audio2',381,1129,xlrF(.33,3));VT('AUDIO IN CH2',381,1176.5);
 {const g=new T.Group;g.add(k.rbox(.28,.17,.012,.01,BLK,0));add(g,k.frame(.12,.17,.02,.015,.01,SAT));const n=k.rbox(.06,.08,.06,.01,WH,.008);add(g,n,0,-.015,.01);g.userData.nub=n;g.userData.h=.03;K('audio2sel',379,1068,g);VT('LINE MIC +48V',376,1055.5,.06)}
 K('remote',456,1094,hir(.23,'8'));VT('REMOTE',446,1123,.065);K('dcout',452,1145,hir(.17,'4'));VT('DC OUT',454,1174.5);
 for(const[id,x,y]of[['syncout',512,1086],['prompter',512,1141],['sdiout',567,1086],['sdiio',567,1143]])K(id,x,y,bnc(.22));
 VT('SYNC\nOUT',488,1115.5,.062);VT('SDI OUT',560,1114.5);VT('PROMPTER/\nGENLOCK',507,1174,.062);VT('SDI I/O',567,1172.5);
 {const g=k.rbox((487-290)/3.076/U,.16,.3,.05,DSIL);P('tailguard',add(cr,g,rx(388.5),ry(1197),.02),{zoom:7})}
 slab([[1030,1112],[1095,1112],[1095,1124,4],[1030,1124,4]],-38,26,SAT,.01);

 /* shoulder pad with its lever underneath */
 {const g=new T.Group,s=rs(SP([[328,1078,10],[388,934,6],[700,934,8],[813,1028,14],[813,1106,16],[722,1106,16],[640,1042,60],[540,1020,90],[440,1040,60],[375,1091,14],[338,1091,14]]));add(g,k.ext(s,Z(96),RUB,.12),0,0,Z(-52));
  const b=k.face(null,'bottom',0,0,0);sc.remove(b);g.add(b);add(b,k.rbox(1.15,.34,.02,.17,BLK,0),sx(545),Z(4)*0,-sy(1021)+.125);const l=k.rbox(.46,.18,.06,.05,DSIL);add(b,l,sx(545),0,-sy(1021)+.15);P('pad',add(sc,g),{zoom:13,n:[0,-.25,1]})}

 /* ---------- connector types ---------- */
 function sl(w,h,at,m=WH){const g=new T.Group;g.add(k.frame(w,h,.025,.018,w/2,DSIL));g.add(k.rbox(w-.03,h-.03,.008,w/2,HOLE,0));const n=k.rbox(w*.55,h*.42,.09,w*.25,m,.01);add(g,n,0,at*h*.22,.005);g.userData.nub=n;g.userData.h=h*.22;return g}
 function hir(r,n){const g=new T.Group;g.add(k.ring(r,r*.72,.07,SIL));g.add(k.cyl(r*.72,.012,HOLE));add(g,k.ring(r*.66,r*.58,.05,DSIL),0,0,.005);for(const a of[.5,1.57,2.64,3.9,5.5])add(g,k.box(r*.16,r*.1,.05,DSIL),Math.cos(a)*r*.66,Math.sin(a)*r*.66,.03).rotation.z=a;add(g,k.cyl(r*.52,.03,BLK),0,0,.005);
  const u=r*.2,L4={'12':[...Array.from({length:9},(_,i)=>[Math.sin((i*40+20)/180*A)*2.1,Math.cos((i*40+20)/180*A)*2.1]),...[0,1,2].map(i=>[Math.sin(i/3*2*A)*.85,Math.cos(i/3*2*A)*.85])],'6':[[-.6,1],[.6,1],[-1.4,0],[1.4,0],[-.6,-1],[.6,-1]],'4':[[-.7,.7],[.7,.7],[-.7,-.7],[.7,-.7]],'8':[[0,0],...Array.from({length:7},(_,i)=>[Math.sin(i/7*2*A)*1.7,Math.cos(i/7*2*A)*1.7])]}[n];
  for(const[x,y]of L4)add(g,n=='8'?k.cyl(u*.3,.01,GOLD,{seg:10}):k.box(u*.55,u*.55,.01,GOLD),x*u,y*u,.035);return g}
 function xlrF(r,n){const g=new T.Group;g.add(k.ring(r,r*.8,.07,SIL));g.add(k.cyl(r*.8,.02,BLK));add(g,k.cyl(r*.68,.05,SAT),0,0,.0);const l=k.rbox(r*.95,r*.52,.08,.04,SIL,.015);add(g,l,0,r*1.36,.03);add(g,k.box(r*.62,r*.24,.05,DSIL),0,r*1.02,.01);add(g,k.ring(r*1.05,r*.99,.02,HOLE),0,0,0);
  const p=n==5?[[-.42,.12],[-.32,-.22],[0,-.4],[.32,-.22],[.42,.12]]:[[-.37,0],[.37,0],[0,-.43]];for(const[x,y]of p)add(g,k.cyl(r*(n==5?.08:.115),.008,HOLE,{seg:18}),x*r,y*r,.05);add(g,k.box(r*.16,r*.1,.01,HOLE),0,r*.52,.05);return g}
 function bnc(r=.31){const g=new T.Group;g.add(k.cyl(r,.1,SIL,{seg:48,top:r*.93}));add(g,k.ring(r*.86,r*.62,.012,DSIL),0,0,.1);g.add(k.cyl(r*.56,.36,DSIL,{seg:36}));add(g,k.ring(r*.56,r*.47,.05,SIL),0,0,.33);for(const s of[-1,1]){const l=k.cyl(r*.1,.08,SIL,{seg:12});l.rotation.x=-s*A/2;add(g,l,0,s*r*.52,.27)}add(g,k.cyl(r*.46,.012,HOLE),0,0,.352);add(g,k.ring(r*.33,r*.17,.012,M('#b9b5a6',.7,0)),0,0,.36);add(g,k.cyl(r*.08,.02,GOLD,{seg:12}),0,0,.36);return g}
}

const url='https://www.adorama.com/col/productManuals/SOHXCUFZ90L.pdf';
Guide({title:'Sony HXC-FZ90',maker:'Sony',intro:'A 4K and HD studio camera. Click any part to see what it does.',example:'white balance',
 manual:{name:'HXC-FZ90 and HXCU-FZ90 operating instructions (PDF)',url,date:'Sony, 2023, document 5-055-461-11 (1). This copy is hosted by Adorama',note:'Page links open a copy of the PDF that Adorama hosts. The manual also covers the HXCU-FZ90 control unit. This guide covers the camera.'},
 models:[{id:'cover',n:'Rear cover on',over:{intro:'A 4K and HD studio camera, here with its rear cover on. Click any part to see what it does.'}},{id:'open',n:'Rear cover off',over:{intro:'A 4K and HD studio camera, here with the rear cover off, ready for the AC adaptor. Click any part to see what it does.'}}],
 groups:[{id:'side',n:'Operator’s side',zoom:8},{id:'front',n:'Lens and front',zoom:8},{id:'handle',n:'Handle, viewfinder and top',zoom:8},{id:'rear',n:'Rear controls',zoom:7},{id:'conn',n:'Rear connectors',zoom:7},{id:'right',n:'Right side and base',zoom:9}],
 views:{three:{n:'Overview',az:-42,el:17,d:24,t:[-.3,-.2,0]},side:{n:'Operator’s side',az:0,el:4,d:24,t:[-.3,0,0]},front:{n:'Front',az:-88,el:5,d:20,t:[-4,.2,0]},rear:{n:'Rear',az:88,el:5,d:20,t:[4,.2,0]},right:{n:'Right side',az:180,el:5,d:24,t:[-.3,0,0]},top:{n:'Top',az:0,el:78,d:24}},
 center:[-.2,.2,0],floor:Y(0)-.02,dist:27,controls,build:(k,id)=>build(k,id||'cover'),start:{n:'Pick a control',what:'Drag to turn the camera. Click a button, switch or connector to read what it does, or start with the buttons below the camera.'},
 tasks:[
 {n:'Make the picture brighter or darker with gain',say:'raise gain, lower gain, less gain, more gain, too dark, noisy, versterking',steps:['With a control unit or remote panel connected, change the gain there. The switch on the camera then does nothing.','Without one, set the GAIN switch to M or H for a brighter picture. Set it to L for a darker one.','You can change the value of each position on the SWITCH ASSIGN1 page.'],c:['gain'],go:'15|0',p:[11,12,50]},
 {n:'Set the white balance',say:'awb, colours look wrong, blue picture, orange picture, witbalans',steps:['Set GAIN to L, OUTPUT to CAM and WHITE BAL to A or B. Choose the filter for the light.','Zoom in on something white in the same light, without bright spots, and set the iris.','Push WHT/BLK to WHT and let go. The viewfinder shows AWB: OK when it worked.','No time? Set WHITE BAL to PRST.'],c:['whitebal','awb','filter'],go:'act:awb',p:[27,28]},
 {n:'Set the black balance',say:'abb, black level, coloured shadows, zwartbalans',steps:['Set OUTPUT to CAM.','Push WHT/BLK to BLK and let go.','Wait until the viewfinder shows ABB: OK. The iris closes and the picture may flicker, which is normal.'],c:['awb'],go:'act:abb',p:27},
 {n:'Use the ND filter in bright light',say:'nd, neutral density, grey filter, sun, too bright, grijsfilter',steps:['Turn the FILTER knob: 1 is clear, 2 is 1/4, 3 is 1/16 and 4 is 1/64.','Sony advises an iris between F4 and F8 for a good picture. Choose the filter that brings you there.','Set the white balance again if the light changed.'],c:['filter'],go:'P21|0',p:[11,26]},
 {n:'Switch to daylight colours',say:'5600k, 3200k, 4300k, 6300k, colour temperature, cc filter, outdoor, daglicht, kleurtemperatuur',steps:['Press COLOR TEMP. to turn 5600K on for daylight. Press it again for indoor light.','For 3200K, 4300K and 6300K, give ELECTRICAL CC to a button on the SWITCH ASSIGN1 page. Each press goes to the next one.'],c:['colortemp','assign'],go:'15|3',p:[11,26,28]},
 {n:'Change the shutter speed',say:'shutter, motion blur, sluitertijd, fast movement',steps:['Without a control unit, set SHUTTER to ON.','Push it to SEL. The viewfinder shows the setting for about three seconds.','Push it to SEL again within that time for the next speed.'],c:['shutter'],go:'act:sel',p:[28,29]},
 {n:'Film a screen without stripes',say:'monitor stripes, banding, ecs, clear scan, flicker, strepen, led wall',steps:['Push SHUTTER to SEL until the viewfinder shows ECS.','Open PAINT > SHUTTER in the menu.','Change ECS FREQ until the stripes are gone.'],c:['shutter','menusel'],go:'P17|1',p:[28,29]},
 {n:'See better if the picture is sharp',say:'focus assist, peaking, blurry, focus help, scherpstellen',steps:['Open OPERATION > VF DETAIL in the menu.','Set VF DETAIL to ON and raise the percentage. Focus is best where the edges are strongest.','Set COLOR DETAIL to ON to give the edges a colour.','INDICATOR on the FOCUS ASSIST page adds a level bar. Focus is best where the bar is highest.'],c:['menusel','display'],go:'04|0',p:[30,31]},
 {n:'Show zebra stripes',say:'zebra, overexposed, highlights, too bright, exposure help',steps:['Open OPERATION > ZEBRA in the menu.','Set ZEBRA to ON and choose 1, 2 or both.','Set the video level where the stripes start.'],go:'09|0',p:47},
 {n:'Let the camera set the iris',say:'auto iris, exposure, automatic, belichting',steps:['Set the iris switch on the lens to automatic.','Open MAINTENANCE > AUTO IRIS and set AUTO IRIS to ON.','Change OVERRIDE for a brighter or darker picture. It goes back when you turn the camera off.'],go:'M05|0',p:[14,29]},
 {n:'Show the return picture in the viewfinder',say:'return video, ret, program, terugbeeld, mix',steps:['Hold RET at the front or RET1 at the rear.','RET2 at the rear chooses what the "return video 2" buttons show: 2, 3 or 4.'],c:['ret','ret1','ret2'],go:'16|0',p:[12,13]},
 {n:'Talk to the crew',say:'intercom, headset, talkback, engineer, producer, spreken',steps:['Connect the headset to INTERCOM at the rear.','Choose the type of headset on the HEADSET MIC page.','Set INTERCOM MIC to PROD for the producer or ENG for the engineer. OFF turns the microphone off.','Set the volume with the INTERCOM knob.'],c:['intercom','incommic','incom'],go:'20|0',p:[13,14,52]},
 {n:'Connect a microphone',say:'mic, xlr, phantom power, 48v, sound, audio, geluid',steps:['Plug it into AUDIO IN CH1 at the front.','Set the switch next to it to MIC, or to +48V if the microphone needs power.','Without a control unit, set the level with INTERCOM LEVEL at the front. The meters are in the viewfinder.'],c:['audio1','audio1sel','incomlevel'],go:'M08|0',p:[23,31]},
 {n:'Change what a button does',say:'assign button, custom button, assignable, knop instellen',steps:['Open OPERATION > SWITCH ASSIGN1 for ASSIGN 1 to 3 and COLOR TEMP.','Open SWITCH ASSIGN2 for the front RET button and the button in the PGM LEVEL knob.','LENS SWITCH is for the buttons on the lens.'],c:['assign','colortemp'],go:'15|4',p:[50,55]},
 {n:'Use the camera without a control unit',say:'standalone, no ccu, ac adaptor, battery, power, los gebruiken',steps:['Hold the release button and pull the rear cover up.','Click the AC-DN10A adaptor on the camera, or connect it to DC IN.','Set CAMERA POWER to EXT.'],c:['release','rearcover','campower','dcin'],p:[12,17]},
 {n:'Change the video format',say:'4k, uhd, 1080p, 1080i, 720p, frame rate, resolution, resolutie',steps:['Open MAINTENANCE > OUTPUT FORMAT.','Choose RESOLUTION and FREQUENCY.','With a control unit, this page only shows the format.','4K needs the HZC-UHD9 software.'],go:'M10|1',p:[27,65,75]},
 {n:'Save a look and use it again',say:'scene file, store, recall, preset, instelling opslaan',steps:['Open PAINT > SCENE FILE.','Use STORE to save the look. The camera holds 32 of them.','Choose its number again to use the look. STANDARD brings back the standard picture.'],go:'P22|0',p:[63]},
 {n:'Open all the menus',say:'top menu, paint menu missing, maintenance menu, alle menus',steps:['Hold the menu control knob in and set DISPLAY/MENU to MENU.','Move the arrow to TOP and push the knob.','Choose OPERATION, PAINT, MAINTENANCE, FILE or DIAGNOSIS.'],c:['menusel','display'],go:'act:top',p:33},
 {n:'Remove the text from the viewfinder',say:'hide text, status off, clean viewfinder, tekst uit',steps:['Set the DISPLAY/MENU switch to OFF.','To hide only some texts, use the VF DISPLAY page.'],c:['display'],go:'01|0',p:[12,44]},
 {n:'Show colour bars',say:'bars, test signal, kleurenbalk',steps:['Without a control unit, set OUTPUT/AUTO KNEE to BARS.','Set it to CAM to see the picture again.'],c:['output'],p:12},
 {n:'Turn the tally lamp off',say:'red light, on air light, tally lamp uit',steps:['Set the TALLY switch below the lamp on the handle away from ON.'],c:['tallysw','tally'],p:13}],
 menus:{frame:'menu.html',title:'Viewfinder menus',intro:'Practise the menus here before you touch a real camera. Turn and push the knob as you would on the camera, or choose a page from the list. The list covers all 78 menu pages. Pages that the manual does not draw are a plain text list.',tabs},
 modelNote:'The 3D model is built to the sizes in Sony’s dimension drawing (page 74): 160 mm wide, 266 mm high and 326 mm long. The left side and front follow that drawing. The other sides follow the drawings on pages 9 to 25.',
 unsure:['The right side, the top and the underside. The manual shows them only at an angle, so sizes there are estimated.','The heights of knobs and switches, and the depth of recesses.','The colours. The manual has only line drawings.'],
 gaps:['The model shows the camera head without a lens or viewfinder. The supplied lens of the HXC-FZ90S and the HDVF-L10 viewfinder are described in the list below the practice menu.',
 'The CCU connector exists as a Neutrik and a LEMO version. The model shows the Neutrik pin layout from page 75.',
 'The manual does not name the four small raised blocks and other mounting points on the top rear, the small windows on the operator’s side or the pin above the lens. They are on the model, but you cannot select them.',
 'The manual contradicts itself on four menu points. VF DETAIL has a factory value of 25% on page 45 and 8% on page 30. ZOOM LINK has 50% on page 45 and 100% on page 30. The second choice of TOP MENU LOCK is ON on page 67 and LOCK on page 37. The second item of the DATE page is DATE FORMAT on page 67 and FILE TIMESTAMP FORMAT on page 21. The practice menu follows the menu tables, with LOCK for the third.',
 'The manual draws only these menu pages: 04, 08, P04 and M16, the TOP menu, the list of USER menus to edit, and the contents of the PAINT and MAINTENANCE menus. The practice menu follows those drawings. The other pages are a plain text list from the tables, marked as not pictured in the manual.',
 'The practice menu does not open the character entry screen or the USER menu editor. Values that depend on your camera are left empty.',
 'The practice menu shows the shutter speeds for 59.94 Hz. Page 28 lists the speeds for the other frequencies.',
 'The markers, zebra and focus assist bars are not drawn in the practice viewfinder.']});
}

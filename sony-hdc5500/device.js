/* Sony HDC-5500. Source: Operating Instructions 5-006-578-11 (1), 2019. Printed page = PDF page. */
{
const RETN='You can give this button another job in the menu.';
const controls=[
/* handle */
{id:'incom1',n:'INCOM1 button',g:'handle',what:'Turns on your intercom 1 microphone while you hold it, so you can talk to the crew.',use:RETN,p:6,go:'15|4'},
{id:'ret1-handle',n:'RET 1 button on the handle',g:'handle',what:'Shows return video 1 from the camera control unit in your viewfinder while you hold it.',use:'It does the same as RET 1 on the side and button A on the rear panel. '+RETN,p:6,k:'return video',go:'15|3'},
{id:'shoe',n:'Accessory shoe',g:'handle',what:'Holds an accessory with a 1/4-inch screw.',p:5},
{id:'tally',n:'Tally lamp and switch',g:'handle',what:'Lights when the control unit receives a tally signal, or when someone presses a CALL button.',pos:[['ON','The lamp can light'],['OFF','The lamp stays dark']],use:'The CALL/TALLY menu page sets which calls light the tally.',p:[7,53],go:'M10|0'},
{id:'vfconn',n:'VF connector',g:'handle',what:'Takes the viewfinder cable.',spec:[['Connector','20-pin']],p:[5,62],k:'viewfinder'},
{id:'vfring',n:'Viewfinder left-right ring',g:'handle',what:'Loosen it to slide the viewfinder left or right, then tighten it again.',use:'You also loosen it when you attach or remove the viewfinder.',warn:'Do not leave the camera with the eyepiece facing the sun. Sunlight focused in the viewfinder can start a fire.',p:[5,10,11]},
{id:'vflever',n:'Viewfinder front-rear lever',g:'handle',what:'Unlock it to slide the viewfinder forward or back. Lock it when the position is right.',p:[5,11]},
{id:'vwedge',n:'V-wedge shoe attachment points',g:'handle',what:'Mounting holes for the V-wedge shoe that carries a larger viewfinder, such as the HDVF-EL75, L750 or L770.',use:'Use either the front set or the rear set.',warn:'With the front set, the viewfinder may not tilt or pan as far.',p:5},
{id:'michold',n:'Microphone holder attachment',g:'handle',what:'Mounting point for a CAC-12 microphone holder.',p:5},
{id:'strap',n:'Shoulder strap posts',g:'handle',what:'Clip one end of a shoulder strap to each post. There is one at the front of the handle and one at the rear of the body.',p:[5,7]},
/* lens and front */
{id:'mount',n:'Lens mount',g:'front',what:'Where the lens attaches. Line up the pin on the lens with the notch at the top of the mount.',spec:[['Sensor','Three 2/3-inch CMOS, global shutter']],use:'After changing a lens, check the flange focal length. See "Set the back focus" under How to.',p:[5,10,62]},
{id:'lenslever',n:'Lens fixing lever',g:'front',what:'Locks the lens in the mount.',pos:[['Push up','Frees the lens or the mount cap'],['Push down','Locks the lens']],warn:'Support the lens with your hand until the lever is down.',p:[5,10]},
{id:'cap',n:'Lens mount cap',g:'front',what:'Covers the mount when no lens is fitted. Lift the lens fixing lever to take it off.',warn:'Always fit the cap when there is no lens.',p:5},
{id:'lensclamp',n:'Lens cable clamp',g:'front',what:'Holds the lens cable in place.',p:[5,10]},
{id:'lensconn',n:'LENS connector',label:'LENS',g:'front',what:'Takes the lens cable, which lets the camera control the lens.',spec:[['Connector','12-pin']],p:[5,62]},
{id:'awb',n:'AUTO W/B BAL switch',label:'AUTO W/B BAL, WHT / BLK',g:'front',what:'Runs automatic white or black balance. The switch springs back to the centre.',pos:[['WHT','Push up and release to set white balance'],['BLK','Push down to set black balance']],use:'The viewfinder shows OK when it worked, or NG if it failed. For white, set WHITE BAL to A or B first.',warn:'Works only without a control unit or remote panel. During black balance the iris closes and the picture flickers, which is normal.',p:[6,15,16,17],k:'white balance black balance',try:[['Try white balance','off','awb'],['Try black balance','off','abb']]},
{id:'menusel',n:'MENU SEL knob and ENTER button',g:'front',what:'Moves through the viewfinder menus.',pos:[['Turn','Moves the arrow, or changes a value'],['Push','Selects, or confirms'],['Hold 3 seconds','Returns an item to its standard value']],use:'With no menu open and no control unit connected, push it to change the ECS frequency when the shutter is in ECS mode. In other modes it adjusts VF DETAIL.',p:[6,23,24,25],k:'menu',try:[['Open the menu','menu']]},
{id:'shutter',n:'SHUTTER switch',label:'OFF / ON / SEL',g:'front',what:'Controls the electronic shutter when no control unit is connected.',pos:[['OFF','No electronic shutter'],['ON','Shutter on'],['SEL','Each push moves to the next speed or mode']],use:'Speeds at 59.94i are 1/100, 1/125, 1/250, 1/500, 1/1000 and 1/2000, then ECS, which removes stripes when you film a monitor.',warn:'Under fluorescent or mercury lamps a fast shutter can make flicker worse. With 50 Hz power, 1/100 reduces it.',p:[7,17],try:[['Step the shutter','off','sel']]},
{id:'incomlevel',n:'INTERCOM LEVEL control',label:'INTERCOM LEVEL',g:'front',what:'Sets the volume in your intercom headset or earphones.',warn:'It works only when the level switch on the rear operation panel is at its front position (FRONT or FRT).',p:7},
{id:'ret2-front',n:'RET 2 button',label:'RET 2',g:'front',what:'Shows the return picture you chose with rear buttons A, B or C, or in the menu.',use:RETN,p:7,k:'return video',go:'15|2'},
{id:'mic1',n:'MIC 1 IN connector',g:'front',what:'Input for a microphone on the camera.',spec:[['Connector','XLR 3-pin, female']],warn:'It shares channel 1 with AUDIO IN CH1 at the rear. Set the CH1 switch to FRONT MIC to use this one.',p:[7,9,62]},
{id:'micpower',n:'MIC power switch',g:'front',what:'Sends 48 V power to the microphone on MIC 1 IN.',pos:[['+48V','Power on'],['OFF','No power']],p:7,k:'phantom'},
/* operator's side */
{id:'filterlocal',n:'FILTER LOCAL button',g:'side',what:'Hold it down to unlock the two filter select buttons next to it.',use:'Hold it, press ND or CC filter select until you have the filter you want, then let go.',p:[6,16],k:'nd cc filter'},
{id:'nd',n:'ND filter select button',g:'side',what:'Steps through the built-in grey filters while you hold FILTER LOCAL.',pos:[['1','Clear'],['2','1/4 ND'],['3','1/8 ND'],['4','1/16 ND'],['5','1/64 ND']],use:'Choose the filter before you set white balance. Its number appears in the viewfinder.',p:[6,16,22,62],k:'neutral density filter'},
{id:'cc',n:'CC filter select button',g:'side',what:'Steps through the built-in colour temperature filters while you hold FILTER LOCAL.',pos:[['A','Cross filter'],['B','3200K, which is clear'],['C','4300K'],['D','6300K']],use:'Its letter appears next to the ND number in the viewfinder.',p:[6,16,22,62],k:'colour temperature filter cross star'},
{id:'assign',n:'Assignable switch',g:'side',what:'Does whatever you choose in the menu, such as VF DETAIL, 5600K or return video.',use:'Set it on the SWITCH ASSIGN1 page. It is OFF from the factory. Labels are supplied so you can mark what it does.',p:[6,22,38],go:'14|3'},
{id:'gain',n:'GAIN switch',g:'side',what:'Brightens the picture electronically when there is not enough light.',pos:[['L','0 dB'],['M','6 dB'],['H','12 dB']],use:'Those are the factory values. You can change each one on the SWITCH ASSIGN1 page.',warn:'Works only without a control unit or remote panel.',p:[6,38],go:'14|0'},
{id:'output',n:'OUTPUT / AUTO KNEE switch',g:'side',what:'Chooses colour bars or the camera picture, and turns auto knee on or off.',pos:[['BARS / OFF','Colour bars'],['CAM / OFF','Camera picture, auto knee off'],['CAM / ON','Camera picture, auto knee on']],warn:'Works only without a control unit or remote panel.',p:6,k:'color bars colour bars'},
{id:'whitebal',n:'WHITE BAL switch',g:'side',what:'Chooses which white balance the camera uses.',pos:[['PRST','Preset for 3200K'],['A','Memory A'],['B','Memory B']],use:'No time to balance? Use PRST. Memories A and B are kept when the power is off.',warn:'Works only without a control unit or remote panel.',p:[6,16,17]},
{id:'display',n:'DISPLAY switch',g:'side',what:'Chooses what text appears in the viewfinder.',pos:[['DISPLAY','Settings and status'],['OFF','No status text'],['MENU','The camera menus']],use:'To reach the TOP menu, hold the MENU SEL knob down while you switch from OFF to MENU.',p:[6,23],try:[['DISPLAY','display'],['OFF','off'],['MENU','menu']]},
{id:'status',n:'STATUS/CANCEL switch',g:'side',what:'Shows the camera status, or cancels a menu change.',pos:[['STATUS','With no menu open, shows the status screen'],['CANCEL','In a menu, undoes a change or goes back']],p:[6,22,24],try:[['Show status','off','status']]},
{id:'campower',n:'CAMERA POWER switch',g:'side',what:'Chooses where the camera gets its power.',pos:[['CCU','From the camera control unit'],['EXT','From the DC IN connector']],p:7},
{id:'ret12',n:'RET 1/2 buttons at the rear',g:'side',what:'Show the return picture you chose on the rear panel or in the menu.',use:RETN,p:[7,39],k:'return video',go:'14|6'},
{id:'call',n:'CALL button',g:'side',what:'Calls the person at the remote panel. The red tally on their RCP or MSU lights.',use:RETN,p:[8,39],go:'14|8'},
/* right side and base */
{id:'camnumber',n:'Camera number display',g:'right',what:'Shows which camera this is, on electronic paper. You set the number in the menu.',use:'On the CAMERA NUMBER page, turn on OUTSIDE CAMERA NUMBER. You can also show a logo behind it.',warn:'It works between 0 and 45 °C. Outside that range you may not be able to change it.',p:[5,53],go:'M09|0'},
{id:'ledbar',n:'LED lamp',g:'right',what:'A light strip that you can use as a tally.',use:'OUTSIDE LED MODE on the CALL/TALLY page sets it to TALLY, LIGHT or OFF. TALLY is the factory setting.',p:[5,53],go:'M10|5',k:'tally light'},
{id:'nettrunk',n:'NETWORK TRUNK connector',g:'right',what:'Connects a network device to the NETWORK TRUNK connector of the control unit.',spec:[['Connector','RJ-45, 8-pin']],use:'It is behind this cover. The model keeps the cover closed, because the manual does not draw the socket.',p:[7,62],k:'lan ethernet',go:'M14|3'},
{id:'dcout2',n:'DC power out, 2-pin',g:'right',what:'Powers an accessory from the camera.',spec:[['Connector','2-pin'],['Output','10.5 to 17 V, up to 2.5 A']],use:'It is behind this cover. The model keeps the cover closed, because the manual does not draw the socket.',p:[7,62]},
{id:'ret1-side',n:'RET 1 button on the side',g:'right',what:'Shows return video 1 in your viewfinder while you press it.',use:'It does the same as RET 1 on the handle and button A on the rear panel. '+RETN,p:7,k:'return video',go:'15|1'},
{id:'ccu',n:'CCU connector',g:'right',what:'The main cable to the camera control unit. It carries pictures, sound, control and power.',spec:[['Cable','Optical/electrical multi cable, up to 2 km']],use:'Real distance depends on the cable and the system. The supplied belt holds the cable against the camera body. The control unit for this camera is the HDCU5500.',p:[3,4,7,13,62],k:'fibre fiber'},
{id:'sdi1',n:'SDI 1 connector',label:'SDI 1',g:'right',what:'Digital video output: 12G, 6G, 3G or HD SDI, or a prompter picture.',spec:[['Connector','BNC'],['Prompter signals','HD and UHD']],use:'Choose the signal on the SDI OUT page. It is OFF from the factory. 4K needs the HZC-UHD50 software option.',p:[3,7,54,55],go:'M13|0',k:'4k uhd 12g'},
{id:'sdi2',n:'SDI 2 connector',label:'SDI 2',g:'right',what:'Digital video output, or the input for an HD or UHD trunk signal.',spec:[['Connector','BNC'],['Out','12G, 6G, 3G or HD SDI'],['In','HD trunk or UHD trunk']],use:'Without a control unit it can also take in an HD SDI return picture, which you see in the viewfinder on return 1.',p:[7,54,55],go:'M13|1',k:'4k uhd 12g'},
{id:'sdi3',n:'SDI 3 connector',label:'SDI 3',g:'right',what:'Sends out an HD prompter picture.',spec:[['Connector','BNC']],warn:'Works only with a control unit that has an HD prompter input.',p:[8,54,62],go:'M13|2',k:'prompter'},
{id:'pad',n:'Shoulder pad',g:'right',what:'Slides to balance the camera on your shoulder.',pos:[['Back','Up to 10 mm'],['Forward','Up to 25 mm']],use:'Raise the lever in the middle of the pad, slide it, then lower the lever to lock it.',p:[5,14]},
{id:'tripod',n:'Tripod mount',g:'right',what:'Attaches to a VCT-14 tripod attachment.',warn:'After it clicks in, move the camera back and forth to check that it is locked.',p:[5,14,15]},
/* operation panel */
{id:'light',n:'LIGHT switch',label:'LIGHT',g:'op',what:'Lights up the operation panel.',pos:[['ON','Light on'],['OFF','Light off']],p:8},
{id:'btna',n:'RET/ASSIGNABLE button A',label:'A',g:'op',what:'From the factory, press and hold to see return video 1. Turn it to change the return channel.',use:'Give it other jobs on the REAR FUNCTION ASSIGN page.',p:[8,41],go:'16|0'},
{id:'btnb',n:'RET/ASSIGNABLE button B',label:'B',g:'op',what:'From the factory, press and hold to see return video 2. Turn it to change the return channel.',use:'Give it other jobs on the REAR FUNCTION ASSIGN page.',p:[8,41],go:'16|1'},
{id:'btnc',n:'RET/ASSIGNABLE button C',label:'C',g:'op',what:'From the factory, press and hold to see return video 3. Turn it to change the return channel.',use:'When the DISP/MENU switch is at MENU, this button works the menus instead: turn to move, press to select.',p:[8,41],go:'16|2'},
{id:'dispmenu',n:'DISP/MENU switch',label:'DISP / MENU',g:'op',what:'Opens the viewfinder menu from the rear of the camera.',pos:[['MENU','Shows the menu, which you control with button C']],p:[8,23],try:[['Open the menu','menu']]},
...[1,2].flatMap(i=>[
{id:'pgm1-'+i,n:`PGM1 control, intercom ${i}`,label:'PGM1',g:'op',what:`Volume of program sound 1 in intercom ${i}.`,p:8},
{id:'pgm2-'+i,n:`PGM2 control, intercom ${i}`,label:'PGM2',g:'op',what:`Volume of program sound 2 in intercom ${i}.`,p:8},
{id:'levelmic'+i,n:`LEVEL/MIC switch, intercom ${i}`,label:'LEVEL / MIC',g:'op',what:`Turns the headset microphone of intercom ${i} on or off, and chooses which knobs set the volume.`,pos:[['REAR / ON','Microphone on, volume with INCOM here'],['REAR / OFF','Microphone off, volume with INCOM here'],['FRONT / OFF','Microphone off, volume with INCOM here and INTERCOM LEVEL at the front']],p:8},
{id:'incomlevel'+i,n:`INCOM control, intercom ${i}`,label:'INCOM',g:'op',what:`Volume of intercom ${i}.`,p:8},
{id:'line'+i,n:`Line switch, intercom ${i}`,label:'PROD / MIX / ENG',g:'op',what:`Chooses the line for intercom ${i}.`,pos:[['PROD','Producer line'],['MIX','You hear both lines. The menu sets which one you talk on'],['ENG','Engineer line']],use:'With MIX, you talk on the engineer line unless you change it with MIX TALK in the menu.',p:[8,43],go:(19+i)+'|10',k:'producer engineer'}]),
/* connector panel */
{id:'intercom1',n:'INTERCOM 1 connector',g:'conn',what:'Takes a headset for talking to the crew.',spec:[['Connector','XLR 5-pin, female']],use:'It still works on the engineer line with the camera off, as long as the power LED is red. Match your headset on the HEADSET MIC page.',p:[9,43,62],go:'19|0'},
{id:'intercom2',n:'INTERCOM 2 connector',g:'conn',what:'Takes a second headset, with its own settings.',spec:[['Connector','XLR 5-pin, female']],use:'Match your headset on the HEADSET MIC page.',p:[9,43,62],go:'19|5'},
{id:'earphone',n:'EARPHONE jack',label:'EARPHONE',g:'conn',what:'Takes a headset, or earphones with a microphone, for the intercom.',spec:[['Connector','4-pole mini jack']],use:'A 4-pole earphone follows the INTERCOM 1 settings.',warn:'The microphone is off from the factory. Turn it on under HEADSET MIC in the menu.',p:[8,9,43,62],go:'19|10'},
{id:'usb',n:'USB connector',g:'conn',what:'Takes a USB drive for saving and loading camera settings.',spec:[['Type','USB 2.0 Type A'],['Format','FAT16 or FAT32']],warn:'USB drives that Sony does not recommend may not be recognised.',p:[9,61,62],go:'F01|1'},
{id:'tracker',n:'TRACKER connector',label:'TRACKER',g:'conn',what:'Links intercom, tally and similar signals to outside equipment.',spec:[['Connector','12-pin']],p:[9,44,62],go:'22|0'},
{id:'crane',n:'CRANE connector',label:'CRANE',g:'conn',what:'Links viewfinder and external data signals to outside equipment.',spec:[['Connector','12-pin']],p:[9,62]},
{id:'retctrl',n:'RET CTRL connector',label:'RET CTRL',g:'conn',what:'Takes a CAC-6 return video selector.',spec:[['Connector','6-pin']],use:'You can choose what each pin does on the EXT SWITCH page.',p:[9,42,62],go:'17|0'},
{id:'dcin',n:'DC IN connector',label:'DC IN 10.5-17V',g:'conn',what:'Powers the camera from an AC-DN10 adaptor when no control unit is connected.',spec:[['Connector','XLR 4-pin'],['Input','10.5 to 17 V DC']],use:'Set CAMERA POWER to EXT.',p:[7,9,62]},
{id:'dcout4',n:'DC OUT connector, 4-pin',label:'DC OUT',g:'conn',what:'Powers a small accessory, such as a wireless receiver.',spec:[['Connector','4-pin'],['Output','10.5 to 17 V, up to 0.5 A']],p:[9,62]},
{id:'remote',n:'REMOTE connector',label:'REMOTE',g:'conn',what:'Takes an RCP remote panel or an MSU master setup unit directly.',spec:[['Connector','8-pin']],warn:'Do not connect a remote panel here while the camera is connected to a control unit.',p:[9,62]},
{id:'prompter',n:'PROMPTER/GENLOCK connector',label:'PROMPTER /GEN LOCK',g:'conn',what:'Does one of two jobs, depending on how the camera is used.',pos:[['With a CCU','Sends out the prompter 1 picture'],['Without a CCU','Takes in an external sync signal']],spec:[['Connector','BNC']],p:[9,54,62],go:'M15|0'},
{id:'testout',n:'TEST OUT connector',label:'TEST OUT',g:'conn',what:'Analog output. Choose VBS video, HD sync or SD sync in the menu.',spec:[['Connector','BNC']],p:[9,21,54],go:'M12|0'},
{id:'sdimoni',n:'SDI MONI connector',label:'SDI MONI',g:'conn',what:'HD-SDI or SD-SDI output for a monitor.',spec:[['Connector','BNC']],use:'From the factory it shows the viewfinder picture. Choose the camera picture or return video on the SDI OUT page.',p:[9,21,54],go:'M13|3'},
{id:'ch1',n:'AUDIO IN CH1 connector',label:'AUDIO IN CH1',g:'conn',what:'Sound input for channel 1.',spec:[['Connector','XLR 3-pin, female']],p:[9,62]},
{id:'ch1sel',n:'CH1 audio input switch',label:'LINE / FRONT MIC / MIC',g:'conn',what:'Tells the camera what is feeding channel 1.',pos:[['LINE','Line level, 0 dBu'],['FRONT MIC','The microphone on MIC 1 IN'],['MIC','A microphone on AUDIO IN CH1']],p:9},
{id:'ch2',n:'AUDIO IN CH2 connector',label:'AUDIO IN CH2',g:'conn',what:'Sound input for channel 2.',spec:[['Connector','XLR 3-pin, female']],p:[9,62]},
{id:'ch2sel',n:'CH2 audio input switch',label:'LINE / AES/EBU / MIC',g:'conn',what:'Tells the camera what is feeding channel 2.',pos:[['LINE','Line level, 0 dBu'],['AES/EBU','Digital audio, in sync with the camera output'],['MIC','A microphone on AUDIO IN CH2']],p:9},
{id:'chpower',n:'Microphone power switches',label:'+48V / OFF',g:'conn',what:'Send 48 V power to a microphone on AUDIO IN CH1 or CH2. Each channel has its own switch.',pos:[['+48V','Power on'],['OFF','No power'],['Lowest position','No function, no power']],p:9,k:'phantom'}
];

/* ---------- menu reference: one entry per menu page, plus procedures ---------- */
const MN={OPERATION:'Operation',PAINT:'Paint',MAINTENANCE:'Maintenance',FILE:'File',DIAGNOSIS:'Diagnosis'};
const MW={OPERATION:['For the camera operator: viewfinder, intercom and switch settings.',23],PAINT:['Fine picture adjustments, made while watching a waveform monitor. Usually a video engineer\'s job, and normally done from a remote panel.',23],MAINTENANCE:['System settings and picture settings that rarely change.',23],FILE:['Saves and loads settings. There are files for the operator, scenes, the reference, lenses, the optical block, the matrix and the box cursor, and for your own gamma curves.',[23,57]],DIAGNOSIS:['Shows the condition of the camera. You cannot change camera settings here.',59]};
const how=(n,what,p,x={})=>({n,what,p,...x});
const tabs=[
{n:'How to',items:[
 how('Open the menu','Move the DISPLAY switch from OFF to MENU. The page you used last appears.',23,{go:'act:menu'}),
 how('Reach every menu (TOP)','Hold the MENU SEL knob down while you move DISPLAY from OFF to MENU. "TOP" appears at the top right. Turn the knob to put the arrow on TOP, then push.',23,{go:'act:top'}),
 how('Go to another page','Put the arrow left of the page number and push. The arrow becomes a flashing "?". Turn to the page you want, then push again.',24),
 how('Change a setting','Turn to the item and push, so the "?" flashes. Turn to change the value; turning faster changes it faster. Push to save.',24),
 how('Undo a change','Push STATUS/CANCEL to CANCEL before you push the knob to save.',24),
 how('Return an item to standard','With the arrow on the item, hold the knob for 3 seconds. If 10 SEC CLEAR is on, holding for another 10 seconds brings back the factory value.',25),
 how('Type a name','Push on the item, choose a position, push, choose a character, push. INS adds a space, DEL deletes, END saves and ESC restores the old name.',[24,25]),
 how('Build your own USER menu','Open TOP, then USER MENU CUSTOMIZE. Pages USER 1 EDIT to USER 19 EDIT start empty and hold up to 10 lines each. Push on a line, choose INSERT, then pick the page and item to add. MOVE, DELETE and BLANK work the same way.',[25,26,27]),
 how('Attach a lens','Push the fixing lever up and take off the cap. Line up the lens pin with the notch, insert the lens, and push the lever down while you support the lens. Connect the lens cable and clamp it.',10),
 how('Set the back focus','Open the iris fully and aim at a flange focal length chart about 3 metres away. Loosen the Ff ring screw. Zoom in and focus with the focus ring. Zoom out and focus with the Ff ring only. Repeat until both ends are sharp, then tighten the screw.',10,{k:'flange focal length'}),
 how('Choose a filter','Hold FILTER LOCAL. Press the left select button for the ND filter or the right one for the CC filter. Each press moves to the next filter.',[6,16]),
 how('Set black balance','Push AUTO W/B BAL down to BLK and wait for "ABB: OK". Do this on first use, after long storage, after a big temperature change, or after changing gain values in the menu.',[15,16],{go:'act:abb'}),
 how('Set white balance','Set WHITE BAL to A or B and choose the ND and CC filters. Fill the centre of the picture with something white in the same light as your subject. Set the iris, push AUTO W/B BAL to WHT and release. Wait for "AWB: OK".',[16,17],{go:'act:awb',warn:'White must cover more than 10% of the screen, inside a centred rectangle at least 70% as wide and high as the picture. Avoid bright spots.'}),
 how('Set the shutter','Push SHUTTER from ON to SEL to see the current setting for about three seconds. Push SEL again before it disappears to step to the next one.',[17,18],{go:'act:sel'}),
 how('Store a focus mark','Turn on FOCUS POSITION METER, focus on the subject, then store the mark with MKR1 REG or a rear button assigned to it. Later, turn focus until the pointer meets the mark.',[19,20],{go:'07|4'}),
 how('Send a picture to a monitor','For HD, set SDI-MONI OUT to MAIN (camera), RET (return) or VF (viewfinder). For SD, choose SD-SDI and pick the picture under DOWN CONVERTER SELECT. For analog, set TEST OUT to VBS.',21,{go:'M13|3',warn:'These outputs are 1080i even when the camera format is 720P.'}),
 how('Send 4K from SDI 1 and SDI 2','On the OUTPUT FORMAT page, set RESOLUTION to 3840x2160 and choose the frequency. On the SDI OUT page, set SDI-1 or SDI-2 to 4K/12G/SDR. For HDR, choose an OETF other than SDR first, then 4K/12G/HDR.',[53,54,55],{go:'M11|1',warn:'This needs the HZC-UHD50 software option.'}),
 how('Send 3G SDI from SDI 1 and SDI 2','Set RESOLUTION to 1920x1080 on the OUTPUT FORMAT page. On the SDI OUT page, set SDI-1 or SDI-2 to HD/3G-A/SDR or HD/3G-B/SDR, for level A or level B.',[21,54,55],{go:'M13|0'}),
 how('Judge focus for 4K','Turn on DYNAMIC FOCUS. It marks sharp edges found in the 4K signal. Set FREQUENCY and CRISP until only the sharp parts are marked, and choose a PEAK COLOR.',35,{go:'05|0'}),
 how('Reduce flicker from lamps','On the FLICKER REDUCTION page, set POWER LINE FREQUENCY to the mains frequency of the lamps and turn REDUCTION on. Try MODE ACM if STANDARD is not enough.',49,{go:'P18|0'}),
 how('Tie the camera cable to the side','Fix the belt to the camera with the two supplied +B3x8 screws, under the cover seal. Bundle the cable with the belt and lock the buckle.',13),
 how('Save settings to USB','Plug a FAT16 or FAT32 drive into the USB connector and use WRITE on the matching FILE page. READ brings the settings back.',[57,61],{go:'F01|1'})]},
{n:'Viewfinder text',what:'What the status texts mean when DISPLAY is at DISPLAY or you push STATUS.',p:22,items:[
 how('Z55','Zoom position, from 0 (wide) to 99 (telephoto).',22,{go:'act:display'}),how('EX and D.EXT','EX means a lens extender is in use. D.EXT means the digital extender is in use.',22),
 how('TALK','Your intercom microphone is on.',22),how('5600K','5600K mode is on.',22),
 how('1A W:A','The number is the ND filter, 1 to 5. The letter after it is the CC filter, A to D. W:A, W:B or W:P is the white balance, where P means preset.',22),
 how('0dB and 1/125','Video gain, then the shutter or ECS setting. No shutter text means the shutter is off.',22),
 how('F5.6','Iris of the lens.',22),how('F255','Focus position, 0 to 255, where 255 is infinity. Only with a serial lens.',22),how('12.5V','Input voltage.',22),how('DOOR No1','An example of a name you gave to a mark on the focus position meter.',[20,22],{go:'07|7'}),
 how('ASSIGNABLE','On the status screen: what the assignable switch does.',22,{go:'act:status'}),
 how('! lines','Settings that differ from what you marked as normal on the "!" IND page.',[22,34],{go:'02|0'}),
 how('OPT LV','Light level on the fibre. CAM is what the camera receives, CCU is what the control unit receives.',22,{go:'act:status'})]},
{n:'Error messages',what:'These appear only when the DISPLAY switch is at DISPLAY or MENU.',p:60,items:[
 how('TEMP WARNING','The camera is too hot inside.',60),how('FAN STOP','The fan is not turning properly.',60),how('SET CORRECT SYSTEM DATE','The clock has not been set. Use the DATE page.',[54,60],{go:'M16|0'}),how('OHB BLOCK NG!','There is a fault in the optical block.',60),
 how('NO USB FLASH DRIVE','You tried to use a USB drive, but none is connected.',60),how('USB FLASH DRIVE ERROR','Something went wrong while using the USB drive.',60),how('FORMAT ERROR!','The USB drive has not been formatted.',60),how('WRITE PROTECTED','The USB drive is write-protected.',60),how('FILE ERROR','The camera could not read the file properly.',60),how("OTHER MODEL'S FILE",'The file comes from a different, incompatible camera model.',60),how('FILE NOT FOUND','The file is not on the USB drive.',60),
 how('ABB: NG or AWB: NG','Automatic black or white balance failed. Try again. If it keeps failing, the camera needs an internal inspection.',[16,17])]},
...Object.keys(MENU).map(m=>({n:MN[m],what:MW[m][0],p:MW[m][1],items:MENU[m].map(g=>({n:g.t,at:`Page ${g.no}${g.u?', also '+g.u+' in the USER menu':''}`,what:g.what,p:g.p,go:g.no+'|0',opts:g.items.map((i,j,a)=>{const o=optText(i),q=x=>x&&optText(x).replace(/ \(factory.*?\)/g,'');return i.n+': '+(o.length>120&&a.slice(0,j).some(x=>q(x)==q(i))?`same choices${i.f[0].d>=0?` (factory ${i.f[0].o[i.f[0].d]})`:''}`:o)}).join('. ')}))}))];

const U=30,X=m=>(m-181)/U,Y=m=>(m-120)/U,Z=m=>m/U,A=Math.PI;
const sx=q=>X((q-105)/4.1),sy=q=>Y((1140-q)/4.09); /* pixels on the side drawing */
const fz=q=>Z((q-441)/3.35),fy=q=>Y(105-(q-543)/3.35); /* pixels on the front photo, lens centre 441,543 */
const rx=q=>(q-400)/3.35/U,ry=q=>Y((898-q)/3.35); /* pixels on the rear photo, centre line 400 */
const gz=q=>Z((q-650)/5.5),gy=q=>Y(105-(q-1100)/5.47); /* pixels on the front dimension drawing, lens centre 650,1100 */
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
 const cover=(pts,prof,zb,m)=>{const s=rs(SP(pts)).getPoints(10),ys=s.map(p=>p.y),y0=Math.min(...ys)+1e-4,y1=Math.max(...ys)-1e-4,NY=60,E=[0,.004,.012,.024,.045],pos=[],idx=[],sg=Math.sign(zb);
  const zy=y=>{const v=y*U+120;for(let i=1;i<prof.length;i++)if(v>=prof[i][0]){const[a,b]=[prof[i-1],prof[i]];let t=(v-b[0])/(a[0]-b[0]);return (b[1]+(a[1]-b[1])*Math.min(1,Math.max(0,t)))/U}return prof.at(-1)[1]/U};
  let W=0;for(let j=0;j<=NY;j++){const y=y0+(y1-y0)*j/NY,h=[];for(let i=0;i<s.length;i++){const a=s[i],b=s[(i+1)%s.length];if((a.y-y)*(b.y-y)<=0&&a.y!=b.y)h.push(a.x+(b.x-a.x)*(y-a.y)/(b.y-a.y))}
   const a=Math.min(...h),b=Math.max(...h),w=b-a,cols=[...E.map(e=>[a+Math.min(e*3,w/2),e]),...E.slice().reverse().map(e=>[b-Math.min(e*3,w/2),e])],f=Math.min(1,Math.sin(Math.min(1,Math.min(j,NY-j)/4)*A/2)+(.0));
   W=cols.length;for(const[x,e]of cols){const q=e==0?0:Math.sin(Math.min(1,e/.045)*A/2);pos.push(x,y,Z(zb)+(zy(y)-Z(zb))*Math.min(q,Math.max(f,.0)))}}
  for(let j=0;j<NY;j++)for(let i=0;i<W-1;i++){const a=j*W+i,b=a+1,c=a+W,d=c+1;sg>0?idx.push(a,b,c,b,d,c):idx.push(a,c,b,b,c,d)}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();return add(sc,k.mesh(g,m))};
 const right=k.face(null,'right',0,0,0),lf=k.face(null,'left',0,0,0),top=k.face(null,'top',0,0,0),R=(x,y,z,o)=>add(right,o,-x,y,-z),L=(x,y,z,o)=>add(lf,o,x,y,z);
 /* round push button as drawn: outer ring, dark cap, small pin mark in the middle */
 const rb=(r=.177)=>{const g=new T.Group;g.add(k.ring(r,r*.8,.03,SAT));g.add(k.cyl(r*.8,.012,HOLE));g.add(k.cyl(r*.62,.07,RUB,{top:r*.55}));add(g,k.cyl(r*.18,.03,SAT),0,0,.065);return g};

 /* ===== main body ===== */
 slab([[122,402,30],[162,380,40],[1400,380],[1400,800],[1400,1090],[1100,1108,30],[925,945,60],[800,912,90],[515,912,60],[455,945,40],[326,1092,30],[122,1097]],-53,52,BODY,.05);
 /* top plate with its seam */
 {const w=X(326)-X(8),g=add(top,k.rbox(w,Z(94),.03,.08,SAT),(X(326)+X(8))/2,0,Y(186)-.01)}
 /* left cover, its seams and the rounded inner panel */
 const PL=[[177,52.7],[172,57],[166,60.5],[158,63],[133,64],[103,63.3],[90,61],[82,57.5],[78,53]];
 cover([[148,420,14],[1130,420,40],[1196,745,26],[1010,819,60],[148,819]],PL,50,COV);
 slab([[150,1092],[322,1092,20],[455,935,40],[520,858,60],[800,858,120],[945,925,60],[1165,1100,30],[1395,1108,24],[1412,1085,10],[1412,790,30],[1240,770],[1190,775,20],[1010,838,40],[150,838]],50,60,BODY,.09);
 slab([[1135,424,30],[1430,424],[1430,470],[1440,486],[1505,490,8],[1548,625,40],[1420,760,30],[1412,790],[1215,790],[1196,745,20]],50,57,BODY,.05);
 /* right cover (deeper at the front), its long recess, the number window and the ribs at the front edge */
 const PR=[[178,-50],[175.5,-60],[172.5,-66.5],[168,-69.5],[155,-72.4],[130,-74],[105,-74],[96.5,-72.8],[70,-66.7]];
 cover([[207,420,4],[1070,420,10],[1165,770,10],[950,854,50],[207,854]],PR,-52,COV);
 cover([[1078,420,10],[1192,420,14],[1278,768,14],[1180,802,10],[1172,770,6]],PR.map(([y,z])=>[y,z+.8]),-52,SAT);
 slab([[122,866],[960,866,50],[1250,790,30],[1330,752,30],[1412,740,10],[1412,1085,24],[1395,1108,24],[1165,1100,30],[945,925,60],[800,870,120],[520,870,60],[455,940,40],[326,1092,30],[122,1092,14]],-68.5,-50,BODY,.11);
 /* front strip with its grooves, and the vent fins in front of the CCU connector */
 slab([[128,424,10],[200,424],[200,866],[128,866]],-67,-50,BODY,.05);for(const q of[142,152,162])slab([[q,440],[q+4,440],[q+4,850],[q,850]],-68.4,-66,SAT,.005);R(X(20),Y(170),Z(-68.8),scr(.085));
 for(let i=0;i<10;i++){const y=[168,161.5,154.5,147,140.5,134.5,127.7,121,114,108.4][i],x1=268+(168-y)*.27;slab([[105+4.1*x1,1138.5-4.09*y],[1424,1138.5-4.09*y],[1424,1141.5-4.09*y],[105+4.1*x1,1141.5-4.09*y]],-61,-52,SAT,.004)}
 for(let i=0;i<5;i++)R(X(312),Y(131-i*6.6),Z(-57.6),k.box(.5,.1,.012,HOLE));
 slab([[1160,424],[1400,424,20],[1400,745],[1290,760]],-57,-50,BLK,.01);R(X(245),Y(172.6),Z(-67.5),k.rbox(.95,.16,.02,.08,SAT));
 /* front plate */
 const fr=k.face(null,'front',X(4),0,0),F=(q,r,z,o)=>add(fr,o,fz(q),fy(r),z),FS=(pts,d,m,b)=>k.ext(rs(pts.map(([x,y,r])=>[fz(x),fy(y),(r||0)/100])),d,m,b);
 add(fr,FS([[248,330,6],[300,275,8],[590,275,8],[628,330,6],[628,850,10],[248,850,10]],.12,BODY,.03),0,0,-.02);
 const f0=.1;
 /* round plate around the mount: 108 mm across, cut off at both sides */
 {const arc=(a,b,n=26)=>Array.from({length:n+1},(_,i)=>[gz(650)+Math.cos(a+(b-a)*i/n)*54/U,gy(1100)+Math.sin(a+(b-a)*i/n)*54/U,f0]);add(fr,tube([[gz(373),gy(1170),f0],...arc(A-.37,.37),[gz(927),gy(1170),f0],...arc(-.37,-1.2,12)],.012,HOLE));
  add(fr,tube([[gz(323),gy(1146),f0],[gz(590),gy(1366),f0],[gz(612),gy(1378),f0],[gz(937),gy(1378),f0]],.012,HOLE))}
 for(const[x,y,r]of[[446,948,26],[435,1205,15],[848,1347,18],[534,1347,18],[435,864,12],[854,941,12],[853,1284,15]])add(fr,scr(r/5.5/U,r>20?DSIL:BLK),gz(x),gy(y),f0-.005);
 for(const[x,y,r]of[[777,898,27],[777,1294,22]]){const g=new T.Group;g.add(k.cyl(r/5.5/U,.04,SAT));add(g,k.cyl(r*.4/5.5/U,.07,SIL),0,0,.03);add(fr,g,gz(x),gy(y),f0)}
 add(fr,k.rbox(1.0,.17,.02,.02,M('#2b2b29',.5,.4),.005),gz(650),Y(169),f0);add(fr,k.text('4K 3CMOS',{h:.1,color:'#c9c9c3'}),gz(650),Y(169),f0+.022);
 /* lens mount: ring with four screw ears, silver bayonet with three gaps, key plate, sensor opening */
 {const g=new T.Group,r=q=>q/U;g.add(k.cyl(r(38.2),.2,SAT,{seg:80}));for(const[x,y]of[[-27.2,27.9],[27.1,27.9],[-27.2,-26.6],[27.1,-26.6]]){add(g,k.cyl(r(4.4),.2,SAT),r(x),r(y),0);add(g,scr(r(3.1),SIL),r(x),r(y),.2)}
  add(g,k.ring(r(35.6),r(34.2),.03,BLK),0,0,.2);add(g,k.ring(r(34.2),r(29),.1,SAT),0,0,.2);add(g,k.ring(r(29),r(23),.02,BLK),0,0,.2);
  for(const c of[A/2,-A/6,A+A/6]){const s=new T.Shape;s.absarc(0,0,r(29.3),c-.45,c+.45);s.absarc(0,0,r(26.6),c+.45,c-.45,true);add(g,k.ext(s,.06,SIL,.006),0,0,.24)}
  add(g,k.ring(r(23),r(20.8),.1,SAT),0,0,.2);add(g,k.ring(r(20.8),r(19.2),.05,BLK),0,0,.2);
  const hole=o=>{const s=new T.Shape,a0=-Math.asin(13.9/19.2);s.absarc(0,0,r(19.2)*o,a0,A-a0);s.closePath();return s};add(g,k.ext(hole(1),.01,k.mat('#0f4f50',{roughness:.06,metalness:.7}),0),0,0,.2);add(g,k.ext(hole(.62),.004,k.mat('#071314',{roughness:.05,metalness:.6}),0),0,0,.212);
  {const q=new T.Group;q.add(k.rbox(r(13.2),r(5),.05,.03,SIL));for(const s of[-1,1])add(q,k.cyl(r(.9),.01,HOLE),s*r(4.2),r(1),.05);add(q,k.cyl(r(2.4),.012,HOLE),0,0,.045);add(g,q,0,r(24.6),.22)}
  add(g,scr(r(1.9),DSIL),0,r(-30.8),.3);P('mount',add(fr,g,gz(650),gy(1100),f0),{zoom:11})}
 {const g=new T.Group,c=[831,1190],s=rs([[797,1123,3],[850,1155,3],[905,1213,14],[881,1258,14],[822,1240,6],[750,1210,3]].map(([x,y,r])=>[(x-c[0])/5.5/U,-(y-c[1])/5.47/U,r/165]));g.add(k.ext(s,.09,SAT,.012));for(const[x,y]of[[812,1158],[785,1206]])add(g,scr(13/5.5/U,DSIL),(x-c[0])/5.5/U,-(y-c[1])/5.47/U,.09);P('lenslever',add(fr,g,gz(c[0]),gy(c[1]),f0+.3),{zoom:7})}
 {const g=new T.Group;add(g,k.rbox(.36,.44,.1,.03,SAT),-.1,0,0);add(g,k.rbox(.26,.46,.16,.03,BLK),.04,0,.1);add(g,k.box(.1,.48,.12,HOLE),.04,0,.17);add(g,k.ring(.08,.045,.03,GOLD),.06,.04,.24);add(g,k.rbox(.18,.38,.06,.02,SAT),-.33,0,.02);P('lensclamp',F(296,355,f0,g),{zoom:7})}
 /* front control block */
 const zb=.36,blk=add(fr,FS([[352,800,12],[395,724,6],[596,724,8],[596,855,8],[352,855,8]],zb,PAN,.04),0,0,0),FT=(s,q,r,h,o)=>F(q,r,zb+.006,k.text(s,{h,...o}));
 {const g=plane([X(4)-zb+.16,fy(757),fz(369)],[-.86,0,.3],[-.28,.56,-.78]),q=hir(.2,'12');P('lensconn',add(g,q,0,0,.02),{zoom:6});FT('LENS ▲',383,768,.055).rotation.z=.95}
 {const g=new T.Group;g.add(k.rbox(.4,.92,.04,.03,HOLE));add(g,k.box(.36,.045,.07,SIL),0,.34,.05);add(g,k.box(.3,.08,.05,BLK),0,.42,.05);const c=k.rbox(.34,.44,.12,.03,k.mat('#dfe8ea',{transparent:true,opacity:.2,roughness:.05}),.01);for(const s of[-1,1])add(g,k.box(.012,.44,.13,DSIL),s*.17,-.02,.04);add(g,c,0,-.02,.04);const n=k.rbox(.1,.15,.09,.02,LEV,.01);add(g,n,0,-.02,.03);add(n,k.cyl(.03,.006,WH),0,.02,.09);g.userData.nub=n;g.userData.h=.07;add(g,k.box(.36,.03,.05,DSIL),0,-.3,.06);P('shutter',F(435,775,zb,g),{zoom:6});
  FT('OFF •',402,773,.042);FT('ON •',404,785,.042);FT('SEL •',402,797,.042)}
 {const g=new T.Group;g.add(k.rbox(.3,.42,.012,.05,HOLE,0));g.add(k.frame(.32,.44,.03,.025,.05,SAT));const l=k.cyl(.05,.17,LEV,{top:.055});add(l,k.cyl(.03,.006,WH),0,.17,0).rotation.x=-A/2;g.add(l);g.userData.lever=l;P('awb',F(560,753,zb,g),{zoom:6});FT('WHT ▴',522,747,.045);FT('BLK ▾',522,763,.045);FT('AUTO W/B BAL',503,777,.052)}
 {const g=new T.Group;g.add(k.cyl(.3,.05,SAT));g.add(k.knob(.265,.3,{mark:0,n:34,m:RUB}));add(g,k.cyl(.2,.05,SAT,{top:.17}),0,0,.29);P('menusel',F(558,815,zb,g),{zoom:6,turn:1})}
 {const g=new T.Group;g.add(k.rbox(.5,.34,.006,.06,HOLE,0));add(g,k.knob(.185,.07,{mark:0,n:20,m:LEV}),0,-.04,0);P('incomlevel',F(490,846,zb-.004,g),{zoom:6,turn:1});FT('INTERCOM\nLEVEL',491,820,.045)}
 {const g=new T.Group;g.add(k.cyl(.25,.05,SAT));g.add(k.cyl(.2,.15,RUB,{top:.17}));P('ret2-front',F(380,824,zb,g),{press:1,zoom:6});FT('RET 2',377,792,.055)}
 F(527,733,zb,scr(.06));F(455,848,zb,scr(.045));
 {const g=xlrF(.33,3);g.rotation.z=A/2;P('mic1',F(305,790,f0,g),{zoom:6});for(const[x,y]of[[338,765],[270,815]])F(x,y,f0,scr(.055))}
 {const g=sl(.13,.3,1,LEV);P('micpower',R(X(-3),fy(812),fz(352)-.01,g),{zoom:6,az:.7})}
 /* legs and wedge under the front */
 P('tripod',(()=>{const g=new T.Group;for(const z of[-30,33])add(g,k.ext(rs(SP([[138,1092],[330,1092,6],[325,1138,10],[140,1138,10]])),.13,SAT,.02),0,0,Z(z)-.065);add(g,k.ext(rs(SP([[150,1090],[325,1090],[318,1118,6],[150,1118,6]])),Z(38),SAT,.04),0,0,Z(-19));add(g,k.ext(rs(SP([[142,1096],[322,1096],[314,1126,6],[146,1126,6]])),Z(17),DSIL,.03),0,0,Z(-8.5));return add(sc,g)})(),{zoom:9,n:[-1,-.35,.5]});

 /* ===== handle and viewfinder bracket ===== */
 slab([[122,384],[122,330,10],[240,333,6],[522,333,10],[548,384]],-40,40,BODY,.05);
 slab([[150,336],[150,306,20],[182,238,14],[322,238,36],[378,262,24],[420,336]],-25,25,BODY,.07);
 /* front flange of the bracket with its four screws */
 {const g=new T.Group;for(const x of[323,558])add(g,k.cyl(.27,.19,BODY,{seg:40}),fz(x),fy(258),0);g.add(FS([[296,250,16],[306,234,14],[350,210,16],[364,166,14],[395,156,20],[487,156,20],[518,166,14],[532,210,16],[575,234,14],[585,250,16],[585,268,16],[564,285,14],[540,285,14],[526,278,8],[356,278,8],[342,285,14],[317,285,14],[296,268,16]],.16,BODY,.03));for(const x of[323,558])add(g,scr(.2,SIL),fz(x),fy(258),.19);for(const x of[390,492])add(g,scr(.11),fz(x),fy(243),.2);add(fr,g,0,0,0)}
 const H=[[110,60,8],[110,96,10],[166,112,20],[188,146,24],[188,250],[290,250],[290,160,16],[312,147,8],[705,145,10],[748,150,24],[794,299],[886,299,6],[886,347],[970,347],[970,306,30],[838,124,20],[782,64,40],[720,44,30],[378,44,6],[362,57,6],[125,57,6]];
 slab([[786,347],[970,347],[970,384],[786,384]],-14.5,14.5,SAT,.02);
 {const g=new T.Group;g.add(k.knob(10.9/U,8.2/U,{mark:0,n:40,m:RUB}));for(const h of[2,4.1,6.2])add(g,k.ring(11.05/U,10.6/U,.012,HOLE),0,0,h/U);add(top,g,X(179.8),0,Y(193.4));add(top,k.cyl(9.4/U,5/U,BLK),X(179.8),0,Y(201.4))}
 /* thin plate in front of the handle foot, with the ribbed drum showing through its window */
 slab([[535,361],[786,361],[786,382],[535,382]],-14.5,14.5,SAT,.02);add(top,k.rbox(Z(23),Z(19),.012,.05,HOLE,0),X(149),0,Y(190.4)+.03);
 {const c=k.cyl(12/U,Z(17),RUB,{seg:44});c.position.z=-Z(8.5);const g=new T.Group;g.add(c);add(sc,g,X(149),Y(179.6),0)}
 add(sc,k.ext(rs(SP(H)),Z(29),SAT,.1),0,0,Z(-14.5));
 slab([[312,74,10],[706,74,10],[706,145,12],[500,160,60],[312,147,12]],-16.5,16.5,RUB,.1);
 for(let i=0;i<18;i++)for(const s of[-1,1])add(sc,k.box(.035,.24,.03,SAT),sx(340+i*20),sy(120),s*Z(16.6));
 for(let i=0;i<18;i++)add(sc,k.box(.035,.04,Z(26),SAT),sx(340+i*20),sy(153+Math.sin(i/17*A)*3),0);
 const hY=sy(56),tT=(s,x,z,h)=>{const t=add(top,k.text(s,{h}),x,z,hY+.012);t.rotation.z=A/2;return t};
 P('incom1',add(top,rb(.165),sx(318),0,sy(57)),{press:1,zoom:6});P('ret1-handle',add(top,rb(.165),sx(238),0,sy(57)),{press:1,zoom:6});
 for(const q of[198,278,356])add(top,k.box(.045,.55,.012,DSIL),sx(q),0,hY);
 {const g=new T.Group;add(g,k.box(.5,.62,.05,DSIL),0,0,0);for(const s of[-1,1])add(g,k.box(.5,.08,.09,DSIL),0,s*.32,.0);for(const[x,y]of[[-.13,.13],[-.13,-.13],[.13,.13],[.13,-.13]])add(g,k.cyl(.035,.01,HOLE),x,y,.05);add(g,k.cyl(.075,.012,HOLE),-.02,0,.05);P('shoe',add(top,g,sx(152),0,hY-.03),{zoom:6})}
 {const g=plane([sx(812),sy(94),0],[0,0,-1],[.64,.77,0]),q=new T.Group;add(q,k.rbox(.68,.5,.03,.05,BLK),0,-.12,-.01);add(q,k.rbox(.58,.12,.05,.04,k.mat('#d9dcda',{roughness:.25})),0,.08,.0);const l=k.cyl(.035,.13,WH);add(q,k.ring(.08,.05,.03,DSIL),0,-.2,.01);add(q,l,0,-.2,0);q.userData.lever=l;P('tally',add(g,q,0,.05,.03),{zoom:6})}
 {const g=plane([sx(940),sy(262),0],[0,0,-1],[.85,.53,0]);add(g,scr(.06),0,-.1,.02)}
 {const g=new T.Group;g.add(k.cyl(.34,.05,BLK));add(g,k.ring(.31,.235,.22,SAT),0,0,.02);add(g,k.ring(.235,.21,.18,DSIL),0,0,.02);add(g,k.cyl(.21,.05,HOLE),0,0,.02);for(let i=0;i<20;i++){const o=i<13,a=(o?i/13:(i-13)/7)*2*A,r=o?.155:.08;add(g,k.cyl(.013,.03,GOLD,{seg:8}),Math.cos(a)*r,Math.sin(a)*r,.06)}P('vfconn',R(sx(330),sy(290),Z(-25),g),{zoom:6})}
 {const g=new T.Group;g.add(k.knob(17.5/U,.5,{mark:0,n:52,m:SAT}));add(g,k.cyl(15/U,.03,BLK),0,0,.5);for(const s of[-1,1]){const p=k.rbox(.44,.72,.13,.02,SIL,.01);add(g,p,s*.225,0,.53);add(g,scr(.085,DSIL),s*.21,-.02,.66);add(g,k.cyl(.05,.01,HOLE),s*(s>0?.13:.3),s>0?.16:-.16,.66);add(g,k.rbox(.26,.07,.01,.03,HOLE,0),s*.21,.28,.66)}P('vfring',add(k.face(null,'front',sx(152),sy(243),0),g),{zoom:8,turn:0})}
 add(k.face(null,'front',sx(182),sy(243),0),k.cyl(.3,.26,SAT));
 {const g=new T.Group;add(g,k.rbox(.98,.4,.02,.08,HOLE,0),.44,0,-.005);add(g,k.rbox(.74,.26,.22,.05,SAT),0,0,.02);for(let i=0;i<6;i++)add(g,k.box(.025,.22,.02,DSIL),-.3+i*.05,0,.24);P('vflever',L(sx(210),sy(267),Z(25),g),{zoom:6})}
 {const post=(l=.3)=>{const g=new T.Group;g.add(k.cyl(.2,.1,SAT));add(g,k.ring(.17,.09,.05,DSIL),0,0,.1);g.add(k.cyl(.085,l,DSIL));add(g,k.cyl(.15,.09,SIL),0,0,l);return g};P('strap',L(sx(1462),sy(452),Z(52),post(.34)),{zoom:6});P('strap',R(sx(236),sy(160),Z(-14.5),post(.24)))}
 /* mounting holes on top: positions solved from the drawing on page 8 */
 const hole=(r=.1)=>{const g=new T.Group;g.add(k.ring(r,r*.72,.02,DSIL));g.add(k.cyl(r*.72,.006,HOLE));return g};
 {const g=new T.Group;for(const[x,z]of[[312,17],[297,28],[260,28],[224,28]])for(const s of[-1,1])add(g,hole(),X(x),s*Z(z),0);for(const s of[-1,1])add(g,hole(.055),X(285),s*Z(28),0);P('vwedge',add(top,g,0,0,Y(186)+.02),{zoom:12})}
 {const g=new T.Group;add(g,hole(),X(143),Z(28),0);add(g,hole(.055),X(131),Z(28),0);P('michold',add(top,g,0,0,Y(186)+.02),{zoom:6})}
 add(top,hole(.055),X(118),-Z(38),Y(186)+.02);
 {const g=new T.Group;g.add(k.cyl(1.0,.1,SAT,{seg:64}));add(g,k.ring(1.0,.84,.05,BLK),0,0,.1);add(g,k.cyl(.17,.12,SAT),0,0,.1);for(const a of[1.35,3.45,5.55]){const t=k.rbox(.4,.2,.1,.04,SAT);t.position.set(Math.cos(a)*1.06,Math.sin(a)*1.06,0);t.rotation.z=a+A/2;g.add(t)}P('cap',add(top,g,X(-52),Z(30),-4),{zoom:11})}

 /* ===== left side ===== */
 const zc=Z(62.6);
 for(const[id,q]of[['filterlocal',258],['nd',318],['cc',371],['assign',441]]){const g=rb(.18);P(id,L(sx(q),sy(480),zc,g),{press:1,zoom:6});L(sx(q),sy(445),zc,k.rbox(.32,.1,.012,.03,BLK,0))}L(sx(200),sy(480),zc,k.rbox(.44,.2,.012,.03,BLK,0));
 L(0,0,zc+.012,tube([[sx(152),sy(516),0],[sx(498),sy(516),0],[sx(526),sy(500),0],[sx(560),sy(432),-.05]],.011,HOLE));
 L(sx(245),sy(628),Z(63.4),k.rbox(.94,1.25,.03,.12,SAT,.008));
 /* folding switch pod: upper row under a flap, lower row in a recess */
 {const x0=sx(172),x1=sx(424),W=x1-x0,pr=[[52,80],[73,66],[57,31],[50,31]],s=new T.Shape;pr.forEach(([z,y],i)=>i?s.lineTo(-Z(z),Y(y)):s.moveTo(-Z(z),Y(y)));const b=k.ext(s,W,BODY,.03);b.rotation.y=A/2;add(sc,b,x0,0,0);
  const nu=[14,21],nl=[35,-16],hi=plane([(x0+x1)/2,Y(73),Z(62.5)],[1,0,0],[0,nu[1],nu[0]]),lo=plane([(x0+x1)/2,Y(48.5),Z(65)],[1,0,0],[0,nl[1],nl[0]]);
  const tg=(g,id,x,y,h=.2)=>{const q=new T.Group;q.add(k.rbox(.2,.36,.012,.1,HOLE,0));const l=k.cyl(.05,h,LEV,{top:.055});q.add(l);q.userData.lever=l;P(id,add(g,q,x,y,.0),{zoom:5.5})};
  add(hi,k.rbox(W-.12,.56,.012,.08,PAN,0),0,0,0);tg(hi,'gain',-.6,0);tg(hi,'output',0,0);tg(hi,'whitebal',.6,0);
  add(lo,k.rbox(1.32,.42,.012,.08,PAN,0),sx(273)-(x0+x1)/2,0,0);tg(lo,'status',sx(240)-(x0+x1)/2,0,.13);tg(lo,'display',sx(307)-(x0+x1)/2,0,.13);
  /* the flap, drawn open as in the manual */
  const lid=add(sc,k.ext(rs(SP([[172,828,6],[180,790,14],[362,790,10],[424,828,14]])),.05,SAT,.015),0,Y(76)-sy(838),Z(56));lid.rotation.x=0;lid.position.set(0,.12,Z(64))}
 {const g=new T.Group;g.add(k.frame(.64,.82,.03,.05,.12,SAT));add(g,k.rbox(.56,.74,.008,.08,HOLE,0),0,0,0);add(g,k.rbox(.52,.32,.05,.03,SAT),0,-.17,0);const n=k.rbox(.2,.14,.12,.03,WH,.01);add(g,n,.02,-.02,.0);g.userData.nub=n;g.userData.h=.09;add(g,k.rbox(.14,.07,.02,.03,DSIL,0),0,.27,0);P('campower',L(sx(1260),sy(1015),Z(60),g),{zoom:7})}
 {const g=new T.Group;add(g,rb(.23),sx(1431),sy(533),0);add(g,rb(.23),sx(1456),sy(612),0);P('ret12',L(0,0,Z(57),g),{press:1,zoom:6});P('call',L(sx(1359),sy(664),Z(57),rb(.23)),{press:1,zoom:6});const e=L(sx(1444),sy(573),Z(57),k.rbox(.4,.09,.012,.04,SAT,0));e.rotation.z=.3}
 L(0,0,Z(57)+.004,tube([[sx(1190),sy(476),0],[sx(1425),sy(474),0],[sx(1474),sy(500),0],[sx(1510),sy(626),0],[sx(1390),sy(709),0],[sx(1242),sy(709),0],[sx(1178),sy(490),0]],.011,HOLE,1));
 for(const[x,y,z]of[[1375,452,57],[1178,1070,60],[310,1053,60]])L(sx(x),sy(y),Z(z)-.01,scr(.1));

 /* ===== right side ===== */
 {const g=new T.Group;g.add(k.frame(2.0,1.34,.035,.05,.12,SAT));add(g,k.rbox(1.92,1.26,.012,.09,BLK,0),0,0,0);const e=k.rbox(.92,.93,.03,.02,k.mat('#3c403e',{roughness:.85}),.004);add(g,e,-.187,0,.01);P('camnumber',R(X(55.5),Y(124),Z(-74.2),g),{zoom:8});
  const t=k.text('1',{h:.6,color:'#e9ecea'});add(g,t,-.187,-.05,.046)}
 {const g=new T.Group;g.add(k.rbox(.07,.95,.03,.03,k.mat('#c9cdc9',{roughness:.25,transparent:true,opacity:.9}),.005));P('ledbar',R(X(36.7),Y(124),Z(-74.2)-.012,g),{zoom:6})}
 {const zz=Z(-68.6),LT=(s,x,y,h,o)=>R(X(x),Y(y),zz-.004,k.text(s,{h,color:'#7d8285',...o})),door=(id,pts,cx,cy,tag,lx,ly,tx,ty,ln)=>{const g=new T.Group,q=pts.map(([x,y,r])=>[-(x-cx)/U,(y-cy)/U,r/U]);g.add(k.ext(rs(q.map(([x,y,r])=>[x*1.02,y*1.02,r])),.004,HOLE,0));add(g,k.ext(rs(q),.028,COV,.006),0,0,0);add(g,k.rbox(.13,.36,.05,.02,SAT),-(lx-cx)/U,(ly-cy)/U,.02);add(g,k.text(tag,{h:.085*(ln||1),color:'#8a8f92'}),-(tx-cx)/U,(ty-cy)/U,.041);P(id,R(X(cx),Y(cy),zz,g),{zoom:6.5})};
  door('nettrunk',[[281,31,3],[281,63.5,3],[252,63.5,1.5],[252,31,1.5]],266.5,47.2,'NETWORK\nTRUNK',278.6,47,264,47);
  door('dcout2',[[250,31,1.5],[250,63.5,1.5],[224,63.5,3],[213.6,51.5,3],[237.6,31,3]],235,47.2,'DC OUT',247.5,47,232,47);
  for(const[t,y]of[[ver.s1,70.6],[ver.s2,47],[ver.s3,22.8]]){R(X(296),Y(y),zz,k.rbox(.62,.17,.008,.02,BLK,0));LT(t,298,y,.075,{color:'#b9bdbf'}).position.z=-zz+.012}
  if(ver.sm)R(X(254),Y(70.8),zz-.004,k.text('SUPER MOTION',{h:.12,color:'#e4e6e4'}))}
 {const g=new T.Group;add(g,k.frame(1.12,.47,.02,.03,.22,HOLE),.38,0,0);add(g,rb(.18),0,0,.005);add(g,k.text('RET 1',{h:.075,color:'#8a8f92'}),.5,0,.012);P('ret1-side',add(R(X(51.7),Y(56.7),Z(-68.6),new T.Group),g).parent,{press:1,zoom:6})}
 R(X(68.7),Y(56.7),Z(-68.6)+.0,scr(.1));R(X(38),Y(30),Z(-68.6),k.rbox(1.0,.76,.02,.1,COV,.008));
 /* CCU connector: housing at the rear corner, socket pointing down and slightly back */
 {const xx=q=>X(q),hs=k.ext(rs([[X(292),Y(172),.2],[X(330),Y(175),.3],[X(350),Y(158),.3],[X(352),Y(134),.1],[X(324),Y(126),.1],[X(292),Y(142),.3]]),Z(32),SAT,.14);add(sc,hs,0,0,Z(-88));
  add(sc,k.ext(rs([[X(285),Y(168),.2],[X(328),Y(170),.2],[X(338),Y(150),.2],[X(320),Y(134),.2],[X(285),Y(140),.2]]),Z(12),BODY,.05),0,0,Z(-60));
  R(X(318),Y(153),Z(-88),k.cyl(.44,.05,SAT));R(X(318),Y(153),Z(-88)+.0,k.ring(.5,.46,.03,BLK));
  const g=plane([X(339),Y(131),Z(-74)],[0,0,-1],[.29,-.95,-.07]),q=new T.Group;add(q,k.rbox(.92,.92,.08,.06,SIL),0,0,-.06);for(const a of[-1,1])for(const b of[-1,1])add(q,scr(.05,DSIL),a*.38,b*.38,.02);add(q,k.ring(.44,.36,.82,SIL),0,0,.02);add(q,k.ring(.46,.44,.06,DSIL),0,0,.3);add(q,k.cyl(.36,.18,HOLE),0,0,.02);
  add(q,k.cyl(.27,.42,DSIL),0,0,.05);add(q,k.cyl(.23,.425,BLK),0,0,.05);for(const[x,y,r,m]of[[-.09,.09,.045,WH],[.09,.09,.045,WH],[-.13,-.06,.03,GOLD],[.13,-.06,.03,GOLD],[0,-.13,.03,GOLD],[0,0,.03,GOLD]])add(q,k.cyl(r,.44,m),x,y,.05);
  const d=k.cyl(.045,.012,k.mat('#c22a22',{roughness:.5}));d.rotation.x=-A/2;add(q,d,0,.44,.5);P('ccu',add(g,q),{zoom:8,n:[0,-.5,.4],el:-.2})}

 /* ===== rear ===== */
 /* cheeks: the two side frames of the panel, with their long slots */
 const CH=[[1370,382],[1500,380,46],[1548,420,40],[1594,600,50],[1572,652,30],[1440,750,30],[1418,790,24],[1418,820],[1370,820]];
 slab(CH,45,56.5,BODY,.05);slab(CH,-55,-46,BODY,.05);
 for(const[s,z]of[[1,56.5],[-1,-55]]){const q=k.rbox(.13,1.38,.012,.065,HOLE,0);q.rotation.z=.28*1;const g=s>0?L(sx(1541),sy(512),Z(z),q):R(sx(1541),sy(512),Z(z),q);g.rotation.z=.27*s}
 slab([[1370,384],[1478,384],[1490,392],[1562,628],[1552,640],[1418,752],[1405,752],[1370,752]],-46.5,45.5,BODY,.0);
 slab([[1370,740],[1415,740],[1415,1095],[1370,1095]],-52,61,PAN,.02);
 {const g=plane([sx(1478),sy(386),0],[0,0,-1],[.45,.89,0]);add(g,k.rbox(Z(92),.12,.03,.02,SAT),0,-.02,0)}
 /* operation panel */
 const pa=[sx(1490),sy(392)],pb=[sx(1562),sy(628)],op=plane([(pa[0]+pb[0])/2,(pa[1]+pb[1])/2,0],[0,0,-1],[pa[1]-pb[1],pb[0]-pa[0],0]);
 const oy=q=>(396-q)/3.49*1.05/U,px=q=>(q-625)/603*3,py=q=>.98-(q-340)/397*1.96,O=(id,q,r,o,x={})=>P(id,add(op,o,px(q),py(r),.05),{zoom:6,...x}),W=(s,q,r,h=.06,o={})=>add(op,k.text(s,{h,...o}),px(q),py(r),.056),BX=(...p)=>p.forEach((a,i)=>i&&ln(op,.055,[px(p[i-1][0]),py(p[i-1][1])],[px(a[0]),py(a[1])]));
 add(op,k.rbox(Z(90),1.96,.05,.05,PAN,.01),rx(401),0,0);
 const ln=(g,z,a,b,w=.012)=>{const dx=b[0]-a[0],dy=b[1]-a[1],m=new T.Mesh(new T.PlaneGeometry(Math.hypot(dx,dy)+w,w),new T.MeshBasicMaterial({color:'#dfe3e1'}));m.userData.ink=1;m.position.set((a[0]+b[0])/2,(a[1]+b[1])/2,z);m.rotation.z=Math.atan2(dy,dx);g.add(m)};
 for(const[x,y]of[[273,316],[531,318],[266,489],[538,489]])add(op,scr(.075),rx(x),oy(y),.05);
 const kn=()=>{const g=new T.Group;g.add(k.cyl(.2,.05,SAT));g.add(k.knob(.165,.14,{mark:0,n:20,m:RUB}));add(g,k.cyl(.165,.2,RUB,{top:.12}),0,0,.13);add(g,k.cyl(.018,.01,WH),0,.095,.325);return g},pk=()=>{const g=new T.Group;g.add(k.cyl(.19,.05,SAT));g.add(k.knob(.155,.16,{mark:0,n:20,m:RUB}));add(g,k.cyl(.155,.1,RUB,{top:.13}),0,0,.15);add(g,k.cyl(.09,.03,SAT),0,0,.235);return g};
 const tog=()=>{const g=new T.Group;g.add(k.cyl(.105,.05,SAT,{seg:6}));g.add(k.cyl(.075,.09,LEV));const l=k.cyl(.035,.32,BLK,{top:.06});g.add(l);g.userData.lever=l;return g};
 /* top row is the same on both panels */
 const row=(ox,oy2,lx,ly,dx,dy,cs)=>{const C=ver.op=='ce';O('light',lx,ly,sl(.16,.27,1));cs.forEach((q,i)=>{O('btn'+'abc'[i],q,oy2,pk(),{press:1});add(op,k.rbox(.13,.13,.004,.02,WH,0),px(q),py(oy2-55),.05);add(op,k.text('ABC'[i],{h:.085,color:'#0c0d0e'}),px(q),py(oy2-55),.058)});O('dispmenu',dx,dy,tog());
  W('LIGHT\nON',lx+18,ly-44,.045);W('OFF',lx+34,ly+20,.045);W('RET/ASSIGNABLE',cs[1],oy2-76,.055);BX([cs[0],oy2-76],[cs[1]-70,oy2-76]);BX([cs[1]+70,oy2-76],[cs[2],oy2-76]);W('DISP',dx,dy-45,.045);W('MENU',dx,dy+43,.045);BX([dx-40,dy-4],[dx-40,dy+43],[dx-24,dy+43])};
 if(ver.op=='ce'){const D=(x,y)=>[x-48,y-127];
  row(0,428,386,448,840,433,[470,610,750]);
  for(const[id,t,x]of[['eng','ENG',459],['prod','PROD',593],['pgm1','PGM1',749],['pgm2','PGM2',883]]){O(id,x-48,551,kn(),{turn:1});W(t,x-48,500,.055)}
  for(const[id,t,x]of[['micline1','LINE1',446],['micline2','LINE2',732]]){O(id,x-48,658,tog());W('MIC\n'+t,x-86,628,.042);W('PROD',x-6,628,.042);W('OFF',x-86,692,.042);W('ENG',x-6,692,.042)}
  O('trackerlevel',782,656,kn(),{turn:1});O('levelsw',866,660,sl(.16,.27,1));W('TRACKER',782,609,.042);W('LEVEL\nREAR',872,618,.04);W('FRT',884,694,.042);
  BX([345,484],[907,484],[907,709],[345,709],[345,484]);BX([470,709],[470,730],[781,730],[781,709]);BX([625,709],[625,730]);W('INTERCOM 1',548,720,.045);W('INTERCOM 2',703,720,.045)}
 else{row(0,428,384,448,838,432,[468,608,748]);
  for(const[n,d]of[[1,0],[2,286+4*0]]){const p1=n==1?412:702,p2=n==1?546:836,e=n==1?0:286;O('pgm1-'+n,p1,546,kn(),{turn:1});O('pgm2-'+n,p2,546,kn(),{turn:1});W('PGM1',p1,498,.055);W('PGM2',p2,498,.055);
   O('levelmic'+n,399+e,655,tog());O('incomlevel'+n,497+e,652,kn(),{turn:1});O('line'+n,581+e,655,sl(.16,.27,0));
   W('LEVEL\nREAR',368+e,615,.038);W('MIC\nON',428+e,615,.038);W('FRONT',370+e,697,.038);W('OFF',424+e,697,.038);W('INCOM',530+e,607,.042);W('PROD',594+e,613,.04);W('MIX',546+e,690,.04);W('ENG',596+e,697,.04)}
  BX([343,484],[620,484],[620,709],[343,709],[343,484]);BX([629,484],[906,484],[906,709],[629,709],[629,484]);BX([469,709],[469,730],[620,730],[620,709]);BX([629,709],[629,730],[780,730],[780,709]);W('INTERCOM 1',545,720,.045);W('INTERCOM 2',704,720,.045)}
 add(op,tube([[rx(300),oy(486),.02],[rx(300),oy(486),.2],[rx(303),oy(486),.24],[rx(308),oy(486),.25],[rx(400),oy(486),.25],[rx(495),oy(486),.25],[rx(501),oy(486),.24],[rx(504),oy(486),.2],[rx(504),oy(486),.02]],.045,DSIL));
 /* sloping face: intercom socket and air vents */
 const qa=[sx(1552),sy(640)],qb=[sx(1418),sy(752)],un=plane([(qa[0]+qb[0])/2,(qa[1]+qb[1])/2,0],[0,0,-1],[qa[1]-qb[1],-(qa[0]-qb[0]),0]),uy=q=>(537-q)/75*Math.hypot(qa[0]-qb[0],qa[1]-qb[1]);
 add(un,k.rbox(Z(90),1.36,.03,.03,PAN,.005),rx(401),0,-.01);
 const ux=q=>rx(360+(q-577)/2.1);P('intercom1',add(un,xlrF(.35,5),ux(492),-.12,.02),{zoom:6.5,el:-.05});P('intercom2',add(un,xlrF(.35,5),ux(663),-.12,.02),{zoom:6.5,el:-.05});
 add(un,k.rbox(.62,.13,.004,.02,BLK,0),ux(492),.6,.02);add(un,k.rbox(.62,.13,.004,.02,BLK,0),ux(663),.6,.02);
 for(let i=0;i<5;i++)add(un,k.rbox((938-757)/2.1/3.35/U,.12,.006,.02,HOLE,0),ux(847),.42-i*.21,.02);
 for(const[x,y]of[[455,.32],[535,-.56],[625,.32],[706,-.56]])add(un,scr(.05),ux(x),y,.02);
 /* connector panel */
 const cr=k.face(null,'rear',sx(1415),0,0),K=(id,q,r,o,x={})=>P(id,add(cr,o,rx(q),ry(r),.03),{zoom:6,...x}),V=(s,q,r,h=.055,o={})=>add(cr,k.text(s,{h,...o}),rx(q),ry(r),.036);
 add(cr,k.ext(rs([[rx(194),ry(870),.08],[rx(570),ry(870),.08],[rx(570),ry(584),.12],[rx(222),ry(584),.1],[rx(194),ry(620),.2]]),.035,PAN,.01),0,0,-.005);
 const ax=q=>rx(360+(q-577)/2.1),ay=q=>ry(620+(q-340)/2.127),AK=(id,q,r,o,x={})=>P(id,add(cr,o,ax(q),ay(r),.03),{zoom:6,...x}),AV=(s,q,r,h=.05,o={})=>add(cr,k.text(s,{h,...o}),ax(q),ay(r),.036);
 for(const[x,y]of[[280,860],[960,860],[325,372],[830,300],[965,300],[845,425],[950,610],[950,420],[520,440],[690,440],[395,640],[700,640],[395,830],[490,830],[610,830],[665,830],[795,830]])add(cr,scr(.04),ax(x),ay(y),.03);
 {const g=new T.Group;g.add(k.ring(.13,.065,.04,SAT));g.add(k.cyl(.065,.006,HOLE));AK('earphone',577,340,g);AV('EARPHONE',577,290)}
 AK('dcout4',765,349,hir(.19,'4'));AV('DC OUT',765,290);AK('remote',899,357,hir(.18,'8'));AV('REMOTE',912,290);
 {const g=new T.Group;g.add(k.rbox(.25,.52,.03,.05,SAT));g.add(k.frame(.17,.44,.05,.02,.02,SIL));add(g,k.box(.13,.4,.01,HOLE),0,0,.03);add(g,k.box(.045,.36,.04,WH),-.025,0,.015);AK('usb',325,428,g);{const u=(x,y)=>[ax(271)+x*.05,ay(432)+y*.05],n=(a,b)=>ln(cr,.036,u(...a),u(...b),.011);n([0,-2],[0,2]);n([0,-1],[-.9,-.1]);n([-.9,-.1],[-.9,.7]);n([0,-.5],[.9,.4]);n([.9,.4],[.9,1.1]);const c=(q,r,s)=>{const m=k.cyl(r,.003,WH,{seg:s});m.userData.ink=1;add(cr,m,...u(...q),.034)};c([0,-2],.032,16);c([0,2.1],.03,3);c([-.9,.8],.022,14);c([.9,1.2],.022,4)}}
 AK('tracker',577,474,hir(.26,'12'));AV('TRACKER',577,410);AK('crane',756,474,hir(.29,'12'));AV('CRANE',756,402);AK('retctrl',325,561,hir(.2,'6'));AV('RET CTRL',325,505);
 for(const[id,y]of[['prompter',496],['testout',636],['sdimoni',776]])AK(id,900,y,bnc());AV('PROMPTER\n/GEN\nLOCK',958,440,.034);AV('TEST\nOUT',972,580,.042);AV('SDI\nMONI',972,718,.042);
 {const g=new T.Group;g.add(k.ring(.35,.27,.1,SIL));g.add(k.cyl(.27,.012,HOLE));add(g,k.box(.09,.05,.05,HOLE),0,.24,.0);for(const[x,y]of[[-.4,-.03],[-.18,-.35],[.2,-.33],[.4,.02]])add(g,k.cyl(.028,.12,SIL),x*.33,y*.33,.01);AK('dcin',373,733,g);AV('DC IN 10.5-17V',405,650,.045);const q=(a,b,y)=>ln(cr,.036,[ax(a),ay(y)],[ax(b),ay(y)]);q(348,380,628);for(const x of[348,360,372])q(x,x+8,635)}
 for(const[i,x,sw,pw]of[[1,547,442,546],[2,723,655,768]]){AK('ch'+i,x,733,xlrF(.345,3));
  const g=new T.Group;g.add(k.rbox(.31,.17,.02,.02,SAT));add(g,k.box(.27,.13,.008,HOLE),0,0,.018);const n=k.rbox(.12,.12,.07,.015,k.mat('#a9aca6',{roughness:.6}),.008);add(g,n,0,0,.02);AK('ch'+i+'sel',sw,582,g);AK('chpower',pw,577,sl(.1,.2,0,LEV));
  AV('LINE',sw-40,553,.04);AV('• • •',sw,553,.05);AV('MIC',sw+38,553,.04);AV('+48V •',pw-40,562,.036);AV('OFF •',pw-36,579,.036);AV('•',pw-20,596,.036);ln(cr,.036,[ax(sw+54),ay(553)],[ax(pw),ay(553)],.01);ln(cr,.036,[ax(pw),ay(553)],[ax(pw),ay(556)],.01);AV('CH'+i,x+62,652,.045)}
 AV('FRONT MIC',442,530,.04);add(cr,k.rbox(.31,.08,.004,.01,WH,0),ax(655),ay(530),.031);AV('AES/EBU',655,530,.045,{color:'#0c0d0e'}).position.z=.04;AV('AUDIO IN',635,622,.045);
 /* lower right block at the rear with SDI 1 in its recess */
 {const g=k.face(null,'rear',sx(1412),0,0);add(g,k.rbox(.5,2.57,.02,.1,BLK,0),rx(599),Y(50.5),.0);[['sdi1',70],['sdi2',46.5],[ver.id3,23]].forEach(([id,y])=>{P(id,add(g,bnc(.27),rx(597),Y(y),.02),{zoom:6});add(g,scr(.045),rx(577),Y(y+10.5),.02)})}
 /* rear foot and lip */
 slab([[1035,1060],[1100,1112],[1404,1112],[1404,1118],[1035,1118]],-46,46,BODY,.02);slab([[1072,1116],[1272,1116],[1272,1135,4],[1072,1135,4]],-26,26,DSIL,.01);
 {const q=k.rbox(1.48,.62,.1,.12,BODY,.03);add(k.face(null,'bottom',sx(1420),Y(8),0),q,0,0,0).rotation.z=A/2;const e=k.rbox(.9,.12,.01,.05,HOLE,0);add(top,e,sx(1455),0,Y(8)+.004).rotation.z=A/2}
 /* shoulder pad: moulded rubber saddle, about 104 mm wide, with the lock lever underneath */
 {const g=new T.Group,s=rs(SP([[403,1078,20],[466,922,10],[860,928,10],[972,1030,20],[972,1112,20],[865,1118,20],[790,1052,60],[650,1012,90],[545,1040,60],[458,1100,14],[412,1101,14]]));add(g,k.ext(s,Z(100),RUB,.13),0,0,Z(-50));
  const b=k.face(null,'bottom',0,0,0);sc.remove(b);g.add(b);add(b,k.rbox(1.35,.36,.02,.18,BLK,0),sx(660),0,-sy(1015)+.13);add(b,k.rbox(.5,.18,.06,.05,DSIL),sx(640),0,-sy(1015)+.15);for(const x of[590,730])add(b,scr(.07,DSIL),sx(x),0,-sy(1015)+.14);P('pad',add(sc,g),{zoom:13,n:[0,-.25,1]})}

 /* ---------- connector types ---------- */
 function sl(w,h,at,m=WH){const g=new T.Group;g.add(k.frame(w,h,.025,.018,w/2,DSIL));g.add(k.rbox(w-.03,h-.03,.008,w/2,HOLE,0));const n=k.rbox(w*.55,h*.42,.09,w*.25,m,.01);add(g,n,0,at*h*.22,.005);g.userData.nub=n;g.userData.h=h*.22;return g}
 function hir(r,n){const g=new T.Group;g.add(k.ring(r,r*.72,.07,SIL));g.add(k.cyl(r*.72,.012,HOLE));add(g,k.ring(r*.66,r*.58,.05,DSIL),0,0,.005);for(const a of[.5,1.57,2.64,3.9,5.5])add(g,k.box(r*.16,r*.1,.05,DSIL),Math.cos(a)*r*.66,Math.sin(a)*r*.66,.03).rotation.z=a;add(g,k.cyl(r*.52,.03,BLK),0,0,.005);
  const u=r*.2,L4={'12':[[-.5,1.5],[.5,1.5],[-1.5,.5],[-.5,.5],[.5,.5],[1.5,.5],[-1.5,-.5],[-.5,-.5],[.5,-.5],[1.5,-.5],[-.5,-1.5],[.5,-1.5]],'6':[[-.6,1],[.6,1],[-1.4,0],[1.4,0],[-.6,-1],[.6,-1]],'4':[[-.7,.7],[.7,.7],[-.7,-.7],[.7,-.7]],'8':[[0,0],...Array.from({length:7},(_,i)=>[Math.sin(i/7*2*A)*1.7,Math.cos(i/7*2*A)*1.7])]}[n];
  for(const[x,y]of L4)add(g,n=='8'?k.cyl(u*.3,.01,GOLD,{seg:10}):k.box(u*.55,u*.55,.01,GOLD),x*u,y*u,.035);return g}
 function xlrF(r,n){const g=new T.Group;g.add(k.ring(r,r*.8,.07,SIL));g.add(k.cyl(r*.8,.02,BLK));add(g,k.cyl(r*.68,.05,SAT),0,0,.0);const l=k.rbox(r*.95,r*.52,.08,.04,SIL,.015);add(g,l,0,r*1.36,.03);add(g,k.box(r*.62,r*.24,.05,DSIL),0,r*1.02,.01);add(g,k.ring(r*1.05,r*.99,.02,HOLE),0,0,0);
  const p=n==5?[[-.42,.12],[-.32,-.22],[0,-.4],[.32,-.22],[.42,.12]]:[[-.37,0],[.37,0],[0,-.43]];for(const[x,y]of p)add(g,k.cyl(r*(n==5?.08:.115),.008,HOLE,{seg:18}),x*r,y*r,.05);add(g,k.box(r*.16,r*.1,.01,HOLE),0,r*.52,.05);return g}
 function bnc(r=.31){const g=new T.Group;g.add(k.cyl(r,.1,SIL,{seg:48,top:r*.93}));add(g,k.ring(r*.86,r*.62,.012,DSIL),0,0,.1);g.add(k.cyl(r*.56,.36,DSIL,{seg:36}));add(g,k.ring(r*.56,r*.47,.05,SIL),0,0,.33);for(const s of[-1,1]){const l=k.cyl(r*.1,.08,SIL,{seg:12});l.rotation.x=-s*A/2;add(g,l,0,s*r*.52,.27)}add(g,k.cyl(r*.46,.012,HOLE),0,0,.352);add(g,k.ring(r*.33,r*.17,.012,M('#b9b5a6',.7,0)),0,0,.36);add(g,k.cyl(r*.08,.02,GOLD,{seg:12}),0,0,.36);return g}
}
const url='https://www.avbroadcast.fr/media/productfile/s/o/sony-hdc-5500-camera-manuel.pdf';
const VER={op:'ucj',s1:'SDI 1',s2:'SDI 2',s3:'SDI 3',id3:'sdi3',sm:1};
Guide({title:'Sony HDC-5500',maker:'Sony',intro:'A 4K studio and outside-broadcast camera. Click any part to see what it does.',example:'white balance',
 manual:{name:'HDC-5500 operating instructions (PDF)',url,date:'Sony, 2019, document 5-006-578-11 (1). This copy is hosted by AVBroadcast',note:'Page links open a copy of the PDF that AVBroadcast hosts. The product pictures were used only to check the shape of the 3D model.'},
 groups:[{id:'side',n:'Operator\'s side',zoom:8},{id:'front',n:'Lens and front',zoom:8},{id:'handle',n:'Handle and viewfinder',zoom:8},{id:'op',n:'Rear operation panel',zoom:7},{id:'conn',n:'Rear connector panel',zoom:7},{id:'right',n:'Right side and base',zoom:9}],
 views:{three:{n:'Overview',az:-42,el:17,d:25,t:[-.3,-.5,0]},side:{n:'Operator\'s side',az:0,el:5,d:25,t:[-.2,-.4,0]},front:{n:'Front',az:-88,el:6,d:22,t:[-5,.4,0]},rear:{n:'Rear',az:90,el:6,d:19,t:[4,-.2,0]},right:{n:'Right side',az:180,el:6,d:25,t:[-.2,-.4,0]},top:{n:'Top',az:0,el:78,d:25}},
 center:[-.2,.2,0],floor:Y(0)-.02,dist:28,controls,build:k=>build(k,VER),start:{n:'Pick a control',what:'Drag to turn the camera. Click a button, switch or connector to read what it does, or start with the buttons below the camera.'},
 tasks:[
 {n:'Make the picture brighter or darker with gain',say:'raise gain, lower gain, less gain, more gain, too dark, noisy, versterking',steps:['With a control unit or remote panel connected, change the gain there. The switch on the camera then does nothing.','Without one, set the GAIN switch to M or H for a brighter picture. Set it to L for a darker one.','You can change the value of each position on the SWITCH ASSIGN1 page.'],c:['gain'],go:'14|0',p:[6,38]},
 {n:'Set the white balance',say:'awb, colours look wrong, blue picture, orange picture, witbalans',steps:['Set WHITE BAL to A or B, and choose the filters for the light.','Zoom in on something white in the same light, without bright spots, and set the iris.','Push AUTO W/B BAL up to WHT and let go. The viewfinder shows AWB: OK when it worked.','No time? Set WHITE BAL to PRST.'],c:['whitebal','cc','awb'],go:'act:awb',p:[16,17]},
 {n:'Set the black balance',say:'abb, black level, coloured shadows, zwartbalans',steps:['Push AUTO W/B BAL down to BLK.','Wait until the viewfinder shows ABB: OK. The iris closes and the picture flickers a few times, which is normal.'],c:['awb'],go:'act:abb',p:[15,16]},
 {n:'Use the ND filter in bright light',say:'nd, neutral density, grey filter, sun, too bright, grijsfilter',steps:['Hold the FILTER LOCAL button.','Press the ND filter select button. Each press goes from clear to 1/4, 1/8, 1/16 and 1/64 ND.','Set the white balance again.'],c:['filterlocal','nd'],p:[6,16]},
 {n:'Change the colour temperature filter',say:'cc filter, 3200k, 4300k, 6300k, daylight filter, cross filter, star filter, kleurfilter',steps:['Hold the FILTER LOCAL button.','Press the CC filter select button. Each press goes to the next filter: cross, 3200K, 4300K and 6300K.','Set the white balance again.'],c:['filterlocal','cc'],p:[6,16]},
 {n:'Change the shutter speed',say:'shutter, motion blur, sluitertijd, fast movement',steps:['Without a control unit, set SHUTTER to ON.','Push it to SEL. The viewfinder shows the setting for about three seconds.','Push it to SEL again within that time for the next speed.'],c:['shutter'],go:'act:sel',p:[17,18]},
 {n:'Film a screen without stripes',say:'monitor stripes, banding, ecs, clear scan, strepen',steps:['Push SHUTTER to SEL until the viewfinder shows ECS.','With no menu open, push the MENU SEL knob to change the frequency until the stripes are gone.'],c:['shutter','menusel'],go:'P16|1',p:[6,17,49]},
 {n:'Reduce flicker from lamps',say:'flicker, led lamps, fluorescent, tl, flikkeren, flickering light, 50 hz',steps:['Open PAINT > FLICKER REDUCTION in the menu.','Set POWER LINE FREQUENCY to the mains frequency of the lamps, 50 or 60.','Set REDUCTION to ON. A little noise at that moment is normal.','Not enough? Set MODE to ACM, which adds pictures together.'],go:'P18|0',p:49},
 {n:'See better if the picture is sharp',say:'focus assist, peaking, blurry, focus help, scherpstellen',steps:['Open the menu and go to OPERATION > VF DETAIL.','Set VF DETAIL to ON and raise the percentage. Focus is best where the edges are strongest.','Set COLOR DETAIL to ON to give the edges a colour.','For 4K, DYNAMIC FOCUS marks sharp edges found in the 4K signal. FOCUS ASSIST adds a level indicator.'],c:['menusel','display'],go:'04|0',p:[18,19,35]},
 {n:'Send out a 4K picture',say:'4k, uhd, 12g, 2160p, ultra hd',steps:['Check that the HZC-UHD50 software option is installed.','Open MAINTENANCE > OUTPUT FORMAT and set RESOLUTION to 3840x2160.','Open SDI OUT and set SDI-1 or SDI-2 to 4K/12G/SDR.'],c:['sdi1','sdi2'],go:'M11|1',p:[3,53,54,55]},
 {n:'Work in HDR',say:'hdr, hlg, s-log3, high dynamic range, live hdr',steps:['Open MAINTENANCE > OUTPUT FORMAT and set OETF to S-Log3, HLG_Live or HLG_BT.2100.','Set COLOR to the colour range you need.','The HDR OPERATION page holds the other HDR settings. Most of them work only when LIVE HDR is chosen on the control unit.'],go:'M11|3',p:[49,53]},
 {n:'Show zebra stripes',say:'zebra, overexposed, highlights, too bright, exposure help',steps:['Open OPERATION > ZEBRA in the menu.','Set ZEBRA to ON and choose 1, 2 or both.','Set the video level where the stripes start.'],go:'09|0',p:37},
 {n:'Show the return picture in the viewfinder',say:'return video, ret, program, terugbeeld, mix',steps:['Hold RET 1 or RET 2.','Which picture you see is set on the RETURN page.'],c:['ret1-side','ret2-front'],go:'18|0',p:[7,43]},
 {n:'Talk to the crew',say:'intercom, headset, talkback, engineer, producer, spreken',steps:['Connect the headset to INTERCOM 1 or 2 at the rear.','Choose the type of headset on the HEADSET MIC page.','Choose the producer or engineer line on the operation panel.','Turn the microphone on there, or hold INCOM1 on the handle while you talk.'],c:['intercom1','incom1','levelmic1','line1'],go:'19|0',p:[6,8,9,43]},
 {n:'Change what a button does',say:'assign button, custom button, assignable, knop instellen',steps:['Open OPERATION > SWITCH ASSIGN1 for the assignable switch on the side, and for the RET 1/2 and CALL buttons at the rear of the side.','Open SWITCH ASSIGN2 for the front RET buttons, the handle buttons and the VTR button on the lens.','REAR FUNCTION ASSIGN is for buttons A, B and C on the rear.'],c:['assign','btna','ret12','call'],go:'14|3',p:[38,39,40,41]},
 {n:'Set the camera number',say:'camera number, e-ink, electronic paper, cameranummer',steps:['Open MAINTENANCE > CAMERA NUMBER.','Set CAMERA NUMBER.','Set OUTSIDE CAMERA NUMBER to ON, so the number appears on the side of the camera.'],c:['camnumber'],go:'M09|0',p:[5,53]},
 {n:'Save a look and use it again',say:'scene file, store, recall, preset, instelling opslaan',steps:['Open PAINT > SCENE FILE.','Choose a file number and run STORE.','To use a look, only choose its number. STANDARD brings back the standard picture.'],go:'P20|0',p:50},
 {n:'Open all the menus',say:'top menu, paint menu missing, maintenance menu, alle menus',steps:['Hold the MENU SEL knob in and set DISPLAY from OFF to MENU.','Move the arrow to TOP and push the knob.','Choose OPERATION, PAINT, MAINTENANCE, FILE or DIAGNOSIS.'],c:['menusel','display'],go:'act:top',p:23},
 {n:'Remove the text from the viewfinder',say:'hide text, status off, clean viewfinder, tekst uit',steps:['Set the DISPLAY switch to OFF.','To hide only some texts, use the VF DISPLAY page.'],c:['display'],go:'01|0',p:[6,34]},
 {n:'Show colour bars',say:'bars, test signal, kleurenbalk',steps:['Without a control unit, set OUTPUT to BARS.','Set it to CAM to see the picture again.'],c:['output'],p:6},
 {n:'Turn the tally lamp off',say:'red light, on air light, tally lamp uit',steps:['Set the switch next to the tally lamp to OFF.','For the light strip on the right side, set OUTSIDE LED MODE to OFF on the CALL/TALLY page.'],c:['tally','ledbar'],go:'M10|5',p:[7,53]}],
 menus:{frame:'menu.html',title:'Viewfinder menus',intro:'Practise the menus here before you touch a real camera. Turn and push the knob as you would on the camera, or choose a page from the list. The list covers all 76 menu pages. Pages that the manual does not draw are a plain text list.',tabs},
 modelNote:'The 3D model is built to the size in Sony\'s dimension drawing (page 63): 138 mm wide, 268 mm high and 363 mm long, not counting the parts that stick out. The left side and front follow that drawing. The rear and right side were compared with Sony\'s product pictures.',
 unsure:['The surface of the top and the underside. Sony shows them only at an angle, so shapes and depths there are estimated. The controls on them are in Sony\'s drawings.','The contacts inside the VF, LENS and CCU connectors.'],
 gaps:['The NETWORK TRUNK and 2-pin DC OUT connectors stay behind their covers, because the manual does not draw them.',
 'Page 3 of the manual names three optional adaptors that limit some formats, but the manual does not show or explain them. The model shows the camera with its fibre connector.',
 'Page 3 lists 1080 59.94P and 50P as standard formats, and also as formats that need option software. Check with Sony which is right for your camera.',
 'The manual does not explain the ribbed ring under the rear leg of the handle, or the ribbed drum in the plate in front of it. They are on the model, but you cannot select them.',
 'The manual names the four round buttons on the operator\'s side, but gives no printed text for them. Their label strips are blank on the model.',
 'The number 1 on the camera number display is only an example.',
 'The choices for SDI-1 and SDI-2 change with the video format. The practice menu shows the list for 1080 59.94P and 50P in SDR. Pages 55 and 56 of the manual have the lists for every other format.',
 'The example screens on pages 18 to 20 of the manual use page numbers that do not match its own menu list. This guide follows the menu list.',
 'The manual lists many picture settings without explaining them. The practice menu tells you when that is the case.','The manual draws only these menu pages: 04, 06, 08 and P01, the TOP menu, the list of USER menus to edit, and the contents of the OPERATION menu. The practice menu follows those drawings. The other pages are a plain text list from the tables, marked as not pictured in the manual.','The manual does not draw the character entry screen, so the practice menu does not open it. Values that depend on your camera are left empty.','The viewfinder markers are described in the manual, but not drawn, so they are not shown.','How the control unit and remote panels work is in their own manuals.',
 'The contacts inside the viewfinder, lens and control unit connectors are only indicated, because the manual does not show their layout closely enough to copy.',
 'The small markings beside the switches on the folding switch panel and the buttons on the handle could not be read in Sony\'s pictures, so they are left blank on the model.'],
 sources:[{n:'Sony product pictures of the HDC-5500 (hosted by AVBroadcast)',url:'https://www.avbroadcast.fr/sony-hdc-5500-camera-plateau-4k.html'},{n:'Sony rear picture of the HDC-3500. It has the same body and rear panels (hosted by AVBroadcast)',url:'https://www.avbroadcast.fr/sony-hdc-3500-bundle-base.html'}]});
}

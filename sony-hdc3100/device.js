/* Sony HDC-3100 / HDC-3170. Source: Operating Instructions 4-745-633-11 (1), 2018. Printed page = PDF page. */
{
const RETN='You can give this button another job in the menu.';
const controls=[
/* front, operator's left of the lens and handle */
{id:'incom1',n:'INCOM1 button',g:'handle',what:'Turns on your intercom 1 microphone while you hold it, so you can talk to the crew.',use:RETN,p:7},
{id:'ret1-handle',n:'RET 1 button on the handle',g:'handle',what:'Shows return video 1 from the camera control unit in your viewfinder while you hold it.',use:'It does the same as RET 1 on the side and button A on the rear panel. '+RETN,p:7,k:'return video'},
{id:'shoe',n:'Accessory shoe',g:'handle',what:'Holds an accessory with a 1/4-inch screw.',p:6},
{id:'tally',n:'Tally lamp and switch',g:'handle',what:'Lights when the control unit receives a tally signal, or when someone presses a CALL button.',pos:[['ON','The lamp can light'],['OFF','The lamp stays dark']],use:'The CALL/TALLY menu page sets which calls light the tally.',p:[8,45],go:'M10|0'},
{id:'vfconn',n:'VF connector',g:'handle',what:'Takes the viewfinder cable.',spec:[['Connector','20-pin']],p:[6,53],k:'viewfinder'},
{id:'vfring',n:'Viewfinder left-right ring',g:'handle',what:'Loosen it to slide the viewfinder left or right, then tighten it again.',use:'You also loosen it when you attach or remove the viewfinder.',warn:'Do not leave the camera with the eyepiece facing the sun. Sunlight focused in the viewfinder can start a fire.',p:[6,11,12]},
{id:'vflever',n:'Viewfinder front-rear lever',g:'handle',what:'Unlock it to slide the viewfinder forward or back. Lock it when the position is right.',p:[6,12]},
{id:'vwedge',n:'V-wedge shoe attachment points',g:'handle',what:'Mounting holes for the V-wedge shoe that carries a larger viewfinder, such as the HDVF-EL75, L750 or L770.',use:'Use either the front set or the rear set.',warn:'With the front set, the viewfinder may not tilt or pan as far.',p:6},
{id:'michold',n:'Microphone holder attachment',g:'handle',what:'Mounting point for a CAC-12 microphone holder.',p:6},
{id:'strap',n:'Shoulder strap posts',g:'handle',what:'Clip one end of a shoulder strap to each post. There is one at the front of the handle and one at the rear of the body.',p:[6,8]},
/* lens and front */
{id:'mount',n:'Lens mount',g:'front',what:'Where the lens attaches. Line up the pin on the lens with the notch at the top of the mount.',spec:[['Sensor','Three 2/3-inch CMOS, global shutter']],use:'After changing a lens, check the flange focal length. See "Set the back focus" under How to.',p:[6,11,53]},
{id:'lenslever',n:'Lens fixing lever',g:'front',what:'Locks the lens in the mount.',pos:[['Push up','Frees the lens or the mount cap'],['Push down','Locks the lens']],warn:'Support the lens with your hand until the lever is down.',p:[6,11]},
{id:'cap',n:'Lens mount cap',g:'front',what:'Covers the mount when no lens is fitted. Lift the lens fixing lever to take it off.',warn:'Always fit the cap when there is no lens.',p:6},
{id:'lensclamp',n:'Lens cable clamp',g:'front',what:'Holds the lens cable in place.',p:[6,11]},
{id:'lensconn',n:'LENS connector',label:'LENS',g:'front',what:'Takes the lens cable, which lets the camera control the lens.',spec:[['Connector','12-pin']],p:[6,53]},
{id:'filter',n:'Filter select control',g:'front',what:'Turns the built-in filters into place behind the lens.',pos:[['1','Clear'],['2','1/4 ND'],['3','1/16 ND'],['4','1/64 ND']],use:'Choose the filter before you set white balance. The number appears in the viewfinder.',p:[7,15,20,53],k:'nd neutral density'},
{id:'awb',n:'AUTO W/B BAL switch',label:'AUTO W/B BAL, WHT / BLK',g:'front',what:'Runs automatic white or black balance. The switch springs back to the centre.',pos:[['WHT','Push up and release to set white balance'],['BLK','Push down to set black balance']],use:'The viewfinder shows OK when it worked, or NG if it failed. For white, set WHITE BAL to A or B first.',warn:'Works only without a control unit or remote panel. During black balance the iris closes and the picture flickers, which is normal.',p:[7,14,15],k:'white balance black balance',try:[['Try white balance','off','awb'],['Try black balance','off','abb']]},
{id:'menusel',n:'MENU SEL knob and ENTER button',g:'front',what:'Moves through the viewfinder menus.',pos:[['Turn','Moves the arrow, or changes a value'],['Push','Selects, or confirms'],['Hold 3 seconds','Returns an item to its standard value']],use:'With no menu open and no control unit connected, push it to change the ECS frequency when the shutter is in ECS mode. In other modes it adjusts VF DETAIL.',p:[7,22,23],k:'menu',try:[['Open the menu','menu']]},
{id:'shutter',n:'SHUTTER switch',label:'OFF / ON / SEL',g:'front',what:'Controls the electronic shutter when no control unit is connected.',pos:[['OFF','No electronic shutter'],['ON','Shutter on'],['SEL','Each push moves to the next speed or mode']],use:'Speeds at 59.94i are 1/100, 1/125, 1/250, 1/500, 1/1000 and 1/2000, then ECS, which removes stripes when you film a monitor.',warn:'Under fluorescent or mercury lamps a fast shutter can make flicker worse. With 50 Hz power, 1/100 reduces it.',p:[8,16],try:[['Step the shutter','off','sel']]},
{id:'incomlevel',n:'INTERCOM LEVEL control',label:'INTERCOM LEVEL',g:'front',what:'Sets the volume in your intercom headset or earphones.',warn:'It works only when the LEVEL switch on the rear panel is at FNT.',p:8},
{id:'ret2-front',n:'RET 2 button',label:'RET 2',g:'front',what:'Shows the return picture you chose with rear buttons A, B or C, or in the menu.',use:RETN,p:8,k:'return video'},
{id:'mic1',n:'MIC 1 IN connector',g:'front',what:'Input for a microphone on the camera.',spec:[['Connector','XLR 3-pin, female']],warn:'It shares channel 1 with AUDIO IN CH1 at the rear. Set the CH1 switch to FRONT MIC to use this one.',p:[8,10,53]},
{id:'micpower',n:'MIC power switch',g:'front',what:'Sends 48 V power to the microphone on MIC 1 IN.',pos:[['+48V','Power on'],['OFF','No power']],p:8,k:'phantom'},
{id:'ret1-side',n:'RET 1 button on the side',g:'front',what:'Shows return video 1 in your viewfinder while you press it.',use:'It does the same as RET 1 on the handle and button A on the rear panel. '+RETN,p:8,k:'return video'},
/* side */
{id:'assign',n:'ASSIGN A, B, C and D switches',g:'side',what:'Four buttons that do whatever you choose in the menu, such as VF DETAIL, 5600K or return video.',use:'Set them on the SWITCH ASSIGN1 page. All four are OFF from the factory. Labels are supplied so you can mark what each one does.',p:[7,36],go:'13|3'},
{id:'gain',n:'GAIN switch',g:'side',what:'Brightens the picture electronically when there is not enough light.',pos:[['L','0 dB'],['M','6 dB'],['H','12 dB']],use:'Those are the factory values. You can change each one on the SWITCH ASSIGN1 page.',warn:'Works only without a control unit or remote panel.',p:[7,36],go:'13|0'},
{id:'output',n:'OUTPUT / AUTO KNEE switch',g:'side',what:'Chooses colour bars or the camera picture, and turns auto knee on or off.',pos:[['BARS / OFF','Colour bars'],['CAM / OFF','Camera picture, auto knee off'],['CAM / ON','Camera picture, auto knee on']],warn:'Works only without a control unit or remote panel.',p:7,k:'color bars colour bars'},
{id:'whitebal',n:'WHITE BAL switch',g:'side',what:'Chooses which white balance the camera uses.',pos:[['PRST','Preset for 3200K'],['A','Memory A'],['B','Memory B']],use:'No time to balance? Use PRST. Memories A and B are kept when the power is off.',warn:'Works only without a control unit or remote panel.',p:[7,15,16]},
{id:'display',n:'DISPLAY switch',g:'side',what:'Chooses what text appears in the viewfinder.',pos:[['DISPLAY','Settings and status'],['OFF','No status text'],['MENU','The camera menus']],use:'To reach the TOP menu, hold the MENU SEL knob down while you switch from OFF to MENU.',p:[7,21],try:[['DISPLAY','display'],['OFF','off'],['MENU','menu']]},
{id:'status',n:'STATUS/CANCEL switch',g:'side',what:'Shows the camera status, or cancels a menu change.',pos:[['STATUS','With no menu open, shows the status screen'],['CANCEL','In a menu, undoes a change or goes back']],p:[7,21,23],try:[['Show status','off','status']]},
{id:'campower',n:'CAMERA POWER switch',g:'side',what:'Chooses where the camera gets its power.',pos:[['CCU','From the camera control unit'],['EXT','From the DC IN connector']],p:8},
{id:'ret12',n:'RET 1/2 buttons at the rear',g:'side',what:'Show the return picture you chose on the rear panel or in the menu.',p:8,k:'return video'},
{id:'call',n:'CALL button',g:'side',what:'Calls the person at the remote panel. The red tally on their RCP or MSU lights.',p:8},
{id:'camnumber',n:'Camera number',g:'right',what:'Slide in a number label so everyone can see which camera this is.',p:6},
{id:'dcout2',n:'DC power out, 2-pin',g:'right',what:'Powers an accessory from the camera.',spec:[['Connector','2-pin'],['Output','10.5 to 17 V, up to 2.5 A']],p:[8,53]},
{id:'ccu',n:'CCU connector',g:'right',what:'The main cable to the camera control unit. It carries pictures, sound, control and power.',spec:[['HDC-3100','Optical/electrical multi cable, up to 2 km'],['HDC-3170','Triax cable, up to 1.8 km']],use:'Real distance depends on the cable and the system. The supplied belt holds the cable against the camera body.',p:[4,5,8,12],k:'fibre fiber triax'},
{id:'sdi1',n:'SDI 1 connector',g:'right',what:'Digital video output: 3G SDI, HD SDI or HD prompter.',spec:[['Connector','BNC']],use:'On the HDC-3100 it can also take an HD trunk input. Choose the signal on the SDI OUT page. 3G needs the HZC-PRV50 software option.',p:[8,20,46],go:'M13|0'},
{id:'pad',n:'Shoulder pad',g:'right',what:'Slides to balance the camera on your shoulder.',pos:[['Back','Up to 10 mm'],['Forward','Up to 25 mm']],use:'Raise the lever in the middle of the pad, slide it, then lower the lever to lock it.',p:[6,13]},
{id:'tripod',n:'Tripod mount',g:'right',what:'Attaches to a VCT-14 tripod attachment.',warn:'After it clicks in, move the camera back and forth to check that it is locked.',p:[6,13,14]},
/* operation panel */
{id:'light',n:'LIGHT switch',label:'LIGHT',g:'op',what:'Lights up the operation panel.',pos:[['ON','Light on'],['OFF','Light off']],p:9},
{id:'btna',n:'RET/ASSIGNABLE button A',label:'A',g:'op',what:'From the factory, press and hold to see return video 1. Turn it to change the return channel.',use:'Give it other jobs on the REAR FUNCTION ASSIGN page.',p:[9,37],go:'15|0'},
{id:'btnb',n:'RET/ASSIGNABLE button B',label:'B',g:'op',what:'From the factory, press and hold to see return video 2. Turn it to change the return channel.',use:'Give it other jobs on the REAR FUNCTION ASSIGN page.',p:[9,37],go:'15|1'},
{id:'btnc',n:'RET/ASSIGNABLE button C',label:'C',g:'op',what:'From the factory, press and hold to see return video 3. Turn it to change the return channel.',use:'When the DISP/MENU switch is at MENU, this button works the menus instead: turn to move, press to select.',p:[9,37],go:'15|2'},
{id:'dispmenu',n:'DISP/MENU switch',label:'DISP / MENU',g:'op',what:'Opens the viewfinder menu from the rear of the camera.',pos:[['MENU','Shows the menu, which you control with button C']],p:[9,21],try:[['Open the menu','menu']]},
{id:'eng',n:'ENG control',label:'ENG',g:'op',what:'Volume of the engineer line in your intercom.',p:9},
{id:'prod',n:'PROD control',label:'PROD',g:'op',what:'Volume of the producer line in your intercom.',p:9},
{id:'pgm1',n:'PGM1 control',label:'PGM1',g:'op',what:'Volume of program sound 1.',p:9},
{id:'pgm2',n:'PGM2 control',label:'PGM2',g:'op',what:'Volume of program sound 2.',p:9},
{id:'micline',n:'MIC LINE switch',label:'MIC LINE',g:'op',what:'Chooses who hears your intercom microphone.',pos:[['PROD','The producer line'],['OFF','Microphone off'],['ENG','The engineer line']],p:9},
{id:'trackerlevel',n:'TRACKER control',label:'TRACKER',g:'op',what:'Volume of an intercom connected to the TRACKER connector.',p:9},
{id:'levelsw',n:'LEVEL switch',label:'LEVEL',g:'op',what:'Chooses which knobs set your intercom volume.',pos:[['REAR','The knobs on this panel'],['FNT','The INTERCOM LEVEL control at the front']],p:9},
/* connector panel */
{id:'intercom',n:'INTERCOM connector',g:'conn',what:'Takes a headset for talking to the crew.',spec:[['Connector','XLR 5-pin, female']],use:'It still works on the engineer line with the camera off, as long as the power LED is red. Match your headset on the HEADSET MIC page.',p:[10,38,53],go:'18|0'},
{id:'earphone',n:'EARPHONE jack',label:'EARPHONE',g:'conn',what:'Takes a headset, or earphones with a microphone, for the intercom.',spec:[['Connector','4-pole mini jack']],warn:'The microphone is off from the factory. Turn it on under HEADSET MIC in the menu.',p:[9,38,53],go:'18|5'},
{id:'usb',n:'USB connector',g:'conn',what:'Takes a USB drive for saving and loading camera settings.',spec:[['Type','USB 2.0 Type A'],['Format','FAT16 or FAT32']],warn:'USB drives that Sony does not recommend may not be recognised.',p:[10,52,53],go:'F01|1'},
{id:'tracker',n:'TRACKER connector',label:'TRACKER',g:'conn',what:'Links intercom, tally and similar signals to outside equipment.',spec:[['Connector','12-pin']],p:[10,39,53],go:'20|0'},
{id:'retctrl',n:'RET CTRL connector',label:'RET CTRL',g:'conn',what:'Takes a CAC-6 return video selector.',spec:[['Connector','6-pin']],use:'You can choose what each pin does on the EXT SWITCH page.',p:[10,38,53],go:'16|0'},
{id:'dcin',n:'DC IN connector',label:'DC IN 10.5-17V',g:'conn',what:'Powers the camera from an AC-DN10 adaptor when no control unit is connected.',spec:[['Connector','XLR 4-pin'],['Input','10.5 to 17 V DC']],use:'Set CAMERA POWER to EXT.',p:[8,10,53]},
{id:'dcout4',n:'DC OUT connector, 4-pin',label:'DC OUT',g:'conn',what:'Powers a small accessory, such as a wireless receiver.',spec:[['Connector','4-pin'],['Output','10.5 to 17 V, up to 0.5 A']],p:[10,53]},
{id:'remote',n:'REMOTE connector',label:'REMOTE',g:'conn',what:'Takes an RCP remote panel or an MSU master setup unit directly.',spec:[['Connector','8-pin']],warn:'Do not connect a remote panel here while the camera is connected to a control unit.',p:[10,53]},
{id:'prompter',n:'PROMPTER/GENLOCK connector',label:'PROMPTER /GEN LOCK',g:'conn',what:'Does one of two jobs, depending on how the camera is used.',pos:[['With a CCU','Sends out the prompter 1 picture'],['Without a CCU','Takes in an external sync signal']],spec:[['Connector','BNC']],p:[10,53],go:'M15|0'},
{id:'testout',n:'TEST OUT connector',label:'TEST OUT',g:'conn',what:'Analog output. Choose VBS video, HD sync or SD sync in the menu.',spec:[['Connector','BNC']],p:[10,45],go:'M12|0'},
{id:'sdimoni',n:'SDI MONI connector',label:'SDI MONI',g:'conn',what:'HD-SDI or SD-SDI output for a monitor.',spec:[['Connector','BNC']],use:'From the factory it shows the viewfinder picture. Choose the camera picture or return video on the SDI OUT page.',p:[10,19,20,46],go:'M13|2'},
{id:'ch1',n:'AUDIO IN CH1 connector',label:'AUDIO IN CH1',g:'conn',what:'Sound input for channel 1.',spec:[['Connector','XLR 3-pin, female']],p:[10,53]},
{id:'ch1sel',n:'CH1 audio input switch',label:'LINE / FRONT MIC / MIC',g:'conn',what:'Tells the camera what is feeding channel 1.',pos:[['LINE','Line level, 0 dBu'],['FRONT MIC','The microphone on MIC 1 IN'],['MIC','A microphone on AUDIO IN CH1']],p:10},
{id:'ch2',n:'AUDIO IN CH2 connector',label:'AUDIO IN CH2',g:'conn',what:'Sound input for channel 2.',spec:[['Connector','XLR 3-pin, female']],p:[10,53]},
{id:'ch2sel',n:'CH2 audio input switch',label:'LINE / AES/EBU / MIC',g:'conn',what:'Tells the camera what is feeding channel 2.',pos:[['LINE','Line level, 0 dBu'],['AES/EBU','Digital audio, in sync with the camera output'],['MIC','A microphone on AUDIO IN CH2']],p:10},
{id:'chpower',n:'Microphone power switches',label:'+48V / OFF',g:'conn',what:'Send 48 V power to a microphone on AUDIO IN CH1 or CH2. Each channel has its own switch.',pos:[['+48V','Power on'],['OFF','No power'],['Lowest position','No function, no power']],p:10,k:'phantom'}
];

/* ---------- menu reference: one entry per menu page, plus procedures ---------- */
const MN={OPERATION:'Operation',PAINT:'Paint',MAINTENANCE:'Maintenance',FILE:'File',DIAGNOSIS:'Diagnosis'};
const MW={OPERATION:['For the camera operator: viewfinder, intercom and switch settings.',22],PAINT:['Fine picture adjustments, made while watching a waveform monitor. Usually a video engineer\'s job, and normally done from a remote panel.',22],MAINTENANCE:['System settings and picture settings that rarely change.',22],FILE:['Saves and loads settings. There are files for the operator, the reference, scenes, the optical block and lenses.',[22,46]],DIAGNOSIS:['Shows the condition of the camera. You cannot change camera settings here.',48]};
const how=(n,what,p,x={})=>({n,what,p,...x});
const tabs=[
{n:'How to',items:[
 how('Open the menu','Move the DISPLAY switch from OFF to MENU. The page you used last appears.',21,{go:'act:menu'}),
 how('Reach every menu (TOP)','Hold the MENU SEL knob down while you move DISPLAY from OFF to MENU. "TOP" appears at the top right. Turn the knob to put the arrow on TOP, then push.',[21,22],{go:'act:top'}),
 how('Go to another page','Put the arrow left of the page number and push. The arrow becomes a flashing "?". Turn to the page you want, then push again.',22),
 how('Change a setting','Turn to the item and push, so the "?" flashes. Turn to change the value; turning faster changes it faster. Push to save.',23),
 how('Undo a change','Push STATUS/CANCEL to CANCEL before you push the knob to save.',23),
 how('Return an item to standard','With the arrow on the item, hold the knob for 3 seconds. If 10 SEC CLEAR is on, holding for another 10 seconds brings back the factory value.',23),
 how('Type a name','Push on the item, choose a position, push, choose a character, push. INS adds a space, DEL deletes, END saves and ESC restores the old name.',23),
 how('Build your own USER menu','Open TOP, then USER MENU CUSTOMIZE. Pages USER 1 EDIT to USER 19 EDIT start empty and hold up to 10 lines each. Push on a line, choose INSERT, then pick the page and item to add. MOVE, DELETE and BLANK work the same way.',[23,24,25,26]),
 how('Attach a lens','Push the fixing lever up and take off the cap. Line up the lens pin with the notch, insert the lens, and push the lever down while you support the lens. Connect the lens cable and clamp it.',11),
 how('Set the back focus','Open the iris fully and aim at a flange focal length chart about 3 metres away. Loosen the Ff ring screw. Zoom in and focus with the focus ring. Zoom out and focus with the Ff ring only. Repeat until both ends are sharp, then tighten the screw.',11,{k:'flange focal length'}),
 how('Set black balance','Push AUTO W/B BAL down to BLK and wait for "ABB: OK". Do this on first use, after long storage, after a big temperature change, or after changing gain values in the menu.',[14,15],{go:'act:abb'}),
 how('Set white balance','Set WHITE BAL to A or B and choose the filter. Fill the centre of the picture with something white in the same light as your subject. Set the iris, push AUTO W/B BAL to WHT and release. Wait for "AWB: OK".',[15,16],{go:'act:awb',warn:'White must cover more than 10% of the screen, inside a centred rectangle at least 70% as wide and high as the picture. Avoid bright spots.'}),
 how('Set the shutter','Push SHUTTER from ON to SEL to see the current setting for about three seconds. Push SEL again before it disappears to step to the next one.',16,{go:'act:sel'}),
 how('Store a focus mark','Turn on FOCUS POSITION METER, focus on the subject, then store the mark with MKR1 REG or a rear button assigned to it. Later, turn focus until the pointer meets the mark.',[18,19],{go:'06|4'}),
 how('Send a picture to a monitor','For HD, set SDI-MONI OUT to MAIN (camera), RET (return) or VF (viewfinder). For SD, choose SD-SDI and pick the picture under DOWN CONVERTER SELECT. For analog, set TEST OUT to VBS.',[19,20],{go:'M13|2',warn:'These outputs are 1080i even when the camera format is 720P.'}),
 how('Save settings to USB','Plug a FAT16 or FAT32 drive into the USB connector and use WRITE on the matching FILE page. READ brings the settings back.',[47,52],{go:'F01|1'})]},
{n:'Viewfinder text',what:'What the status texts mean when DISPLAY is at DISPLAY or you push STATUS.',p:20,items:[
 how('Z55','Zoom position, from 0 (wide) to 99 (telephoto).',20,{go:'act:display'}),how('EX and D.EXT','EX means a lens extender is in use. D.EXT means the digital extender is in use.',20),
 how('TALK','Your intercom microphone is on.',20),how('5600K','5600K mode is on.',20),
 how('1 W:A','The number is the filter, 1 to 4. The letters are the white balance: W:A, W:B, or W:P for preset.',20),
 how('0dB and 1/125','Video gain, then the shutter or ECS setting. No shutter text means the shutter is off.',[20,21]),
 how('F5.6','Iris of the lens.',21),how('F255','Focus position, 0 to 255, where 255 is infinity. Only with a serial lens.',[20,21]),how('12.5V','Input voltage.',21),
 how('! lines','Settings that differ from what you marked as normal on the "!" IND page.',[21,32],{go:'02|0'}),
 how('OPT LV','Light level on the fibre. CAM is what the camera receives, CCU is what the control unit receives.',21,{go:'act:status'})]},
{n:'Error messages',what:'These appear only when the DISPLAY switch is at DISPLAY or MENU.',p:51,items:[
 how('TEMP WARNING','The camera is too hot inside.',51),how('FAN STOP','The fan is not turning properly.',51),how('SET CORRECT SYSTEM DATE','The clock has not been set. Use the DATE page.',[51,46],{go:'M16|0'}),how('OHB BLOCK NG!','There is a fault in the optical block.',51),
 how('NO USB FLASH DRIVE','You tried to use a USB drive, but none is connected.',51),how('USB FLASH DRIVE ERROR','Something went wrong while using the USB drive.',51),how('FORMAT ERROR!','The USB drive has not been formatted.',51),how('WRITE PROTECTED','The USB drive is write-protected.',51),how('FILE ERROR','The camera could not read the file properly.',51),how("OTHER MODEL'S FILE",'The file comes from a different, incompatible camera model.',51),how('FILE NOT FOUND','The file is not on the USB drive.',51),
 how('ABB: NG or AWB: NG','Automatic black or white balance failed. Try again. If it keeps failing, the camera needs an internal inspection.',[15,16])]},
...Object.keys(MENU).map(m=>({n:MN[m],what:MW[m][0],p:MW[m][1],items:MENU[m].map(g=>({n:g.t,at:`Page ${g.no}${g.u?', also '+g.u+' in the USER menu':''}`,what:g.what,p:g.p,go:g.no+'|0',opts:g.items.map((i,j,a)=>{const o=optText(i),q=x=>x&&optText(x).replace(/ \(factory.*?\)/g,'');return i.n+': '+(o.length>120&&a.slice(0,j).some(x=>q(x)==q(i))?`same choices${i.f[0].d>=0?` (factory ${i.f[0].o[i.f[0].d]})`:''}`:o)}).join('. ')}))}))];

/* ---------- model. Scale: 1 unit = 30 mm. Real size 363 x 268 x 138 mm (manual p. 55).
   Outline and side controls: measured on the dimension drawing (p. 55). Front and rear: measured on Sony's square-on product photos.
   Top, bottom and right side: worked out from the drawings on p. 6, 8, 12 and 13. ---------- */
const U=30,X=m=>(m-181)/U,Y=m=>(m-120)/U,Z=m=>m/U,A=Math.PI;
const sx=q=>X((q-105)/4.1),sy=q=>Y((1140-q)/4.09); /* pixels on the side drawing */
const fz=q=>Z((q-441)/3.35),fy=q=>Y(105-(q-543)/3.35); /* pixels on the front photo, lens centre 441,543 */
const rx=q=>(q-400)/3.35/U,ry=q=>Y((898-q)/3.35); /* pixels on the rear photo, centre line 400 */
function build(k){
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
 const PR=[[177,-50],[173,-64],[167,-69.5],[150,-72.5],[116,-74],[95,-72.5],[80,-69.5],[72,-66]];
 cover([[165,420,14],[1150,420,60],[1260,520,40],[1330,665,40],[1010,775,80],[165,846,10]],PR,-52,COV);
 slab([[122,860],[1010,792,50],[1330,682,30],[1412,650,30],[1412,1085,24],[1395,1108,24],[1165,1100,30],[945,925,60],[800,870,120],[520,870,60],[455,940,40],[326,1092,30],[122,1092,14]],-68.5,-50,BODY,.11);
 for(let i=0;i<15;i++){const y=Y(166-i*6.1);const q=add(sc,k.box(.15,.09,.47,SAT),X(10),y,Z(-63-2.5*Math.sin(i/14*A)));q.rotation.z=.5}
 slab([[118,428],[150,428],[150,850],[118,850]],-57,-50,BLK,.01);
 /* closed front edge of the right cover, in front of the ribs */
 {const s=rs([[Z(50),Y(173),.1],[Z(63),Y(172),.25],[Z(69.5),Y(150),.4],[Z(71),Y(116),.4],[Z(69.5),Y(94),.3],[Z(64),Y(76),.2],[Z(50),Y(74),.05]]);add(k.face(null,'front',X(6.5),0,0),k.ext((()=>{const q=new T.Shape;s.getPoints(12).reverse().forEach((p,i)=>i?q.lineTo(-p.x,p.y):q.moveTo(-p.x,p.y));return q})(),.07,COV,.02),0,0,0)}
 R(X(262),Y(176.5),Z(-55),k.rbox(1.0,.16,.03,.08,SAT));
 /* front plate */
 const fr=k.face(null,'front',X(4),0,0),F=(q,r,z,o)=>add(fr,o,fz(q),fy(r),z),FS=(pts,d,m,b)=>k.ext(rs(pts.map(([x,y,r])=>[fz(x),fy(y),(r||0)/100])),d,m,b);
 add(fr,FS([[248,330,6],[300,275,8],[590,275,8],[628,330,6],[628,850,10],[248,850,10]],.12,BODY,.03),0,0,-.02);
 const f0=.1;
 {const t=k.mesh(new T.TorusGeometry(51/U,.012,6,90,A*1.21),HOLE);t.rotation.z=-A*.1;add(fr,t,0,fy(543),f0);
  add(fr,tube([[fz(280),fy(603),f0],[fz(372),fy(690),f0],[fz(392),fy(712),f0],[fz(600),fy(712),f0],[fz(622),fy(690),f0]],.012,HOLE))}
 for(const[x,y]of[[370,697],[563,697]])F(x,y,f0-.01,scr(.1));
 F(442,332,f0,k.rbox(1.15,.21,.02,.02,M('#3d3c37',.5,.4),.005));F(442,332,f0+.022,k.text('HDC3100',{h:.125,color:'#e2e2dc'}));
 /* lens mount: black flange, silver bayonet with three gaps, key plate, prism window */
 {const g=new T.Group;g.add(k.cyl(34.5/U,.2,SAT,{seg:72}));add(g,k.ring(33.6/U,30/U,.05,BLK),0,0,.2);add(g,k.ring(30/U,22/U,.12,SAT),0,0,.2);add(g,k.cyl(22/U,.03,HOLE,{seg:60}),0,0,.2);
  add(g,k.ring(32.8/U,32.3/U,.012,DSIL),0,0,.25);add(g,k.ring(23.4/U,22.2/U,.06,SIL),0,0,.29);
  /* three bayonet lugs, 120 degrees apart, the top one behind the key plate */
  for(const c of[A/2,-.52,A+.52]){const s=new T.Shape;s.absarc(0,0,22/U,c-.36,c+.36);s.absarc(0,0,19.7/U,c+.36,c-.36,true);add(g,k.ext(s,.05,SIL,.006),0,0,.24)}
  for(let i=0;i<12;i++){const c=i/12*A*2+.13,q=k.box(2.4/U,.02,.05,DSIL);q.position.set(Math.cos(c)*20.8/U,Math.sin(c)*20.8/U,.23);q.rotation.z=c;g.add(q)}
  add(g,k.ring(19.4/U,18.7/U,.05,DSIL),0,0,.22);add(g,k.ring(18.7/U,13.8/U,.03,BLK),0,0,.22);
  add(g,k.rbox(26.5/U,23/U,.012,.24,k.mat('#0f4f50',{roughness:.06,metalness:.7}),.003),0,0,.235);add(g,k.rbox(11/U,8.5/U,.006,.02,k.mat('#071314',{roughness:.05,metalness:.6}),0),0,0,.248);
  {const q=new T.Group;q.add(k.rbox(.5,.2,.05,.05,SIL));for(const s of[-1,1])add(q,k.cyl(.06,.02,HOLE),s*.13,0,.05);add(q,k.box(.07,.14,.03,HOLE),0,-.03,.04);add(g,q,0,25/U,.28)}
  for(const[x,y]of[[-27.5,27.8],[28,27.8],[-28,-27.5],[27.5,-27.5]]){add(g,k.cyl(.17,.22,SAT),x/U,y/U,0);add(g,scr(.1,SIL),x/U,y/U,.22)}
  add(g,scr(.045,DSIL),0,-29/U,.24);P('mount',F(441,543,f0,g),{zoom:11})}
 {const g=new T.Group,s=k.cyl(.075,.44,SAT);s.rotation.y=A/2;s.rotation.x=0;const q=k.knob(.1,.24,{mark:0,n:14,m:SAT});q.rotation.y=A/2;q.position.x=.3;g.add(s,q);g.rotation.z=.56;P('lenslever',add(fr,g,fz(441)+Z(29),fy(543)+Z(18),f0+.24),{zoom:7})}
 {const g=new T.Group;add(g,k.rbox(.36,.44,.1,.03,SAT),-.1,0,0);add(g,k.rbox(.26,.46,.16,.03,BLK),.04,0,.1);add(g,k.box(.1,.48,.12,HOLE),.04,0,.17);add(g,k.ring(.08,.045,.03,GOLD),.06,.04,.24);add(g,k.rbox(.18,.38,.06,.02,SAT),-.33,0,.02);P('lensclamp',F(296,355,f0,g),{zoom:7})}
 /* filter knob in its recessed track */
 {add(fr,FS([[503,322,48],[624,322,6],[624,424,6],[503,424,48]],.012,BLK,.002),0,0,f0-.004);for(const y of[327,421])F(588,y,f0,k.box(.6,.05,.02,y<400?HOLE:SAT));const g=new T.Group;g.add(k.cyl(12.5/U,.06,SAT));g.add(k.knob(10.5/U,.34,{mark:0,n:32,m:RUB}));add(g,k.cyl(8/U,.16,SAT,{top:7.4/U}),0,0,.33);P('filter',F(556,372,f0,g),{zoom:8,turn:1});F(604,372,f0+.012,k.box(.13,.025,.006,WH))}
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
 P('tripod',(()=>{const g=new T.Group;for(const z of[-30,33])add(g,k.ext(rs(SP([[138,1092],[330,1092,6],[325,1138,10],[140,1138,10]])),.13,SAT,.02),0,0,Z(z)-.065);add(g,k.ext(rs(SP([[150,1090],[325,1090],[318,1118,6],[150,1118,6]])),Z(38),SAT,.04),0,0,Z(-19));add(g,k.ext(rs(SP([[142,1096],[322,1096],[314,1126,6],[146,1126,6]])),Z(17),DSIL,.03),0,0,Z(-8.5));return add(sc,g)})(),{zoom:10,n:[-.2,0,1]});

 /* ===== handle and viewfinder bracket ===== */
 slab([[122,384],[122,330,10],[240,333,6],[522,333,10],[548,384]],-40,40,BODY,.05);
 slab([[150,336],[150,306,20],[182,238,14],[322,238,36],[378,262,24],[420,336]],-25,25,BODY,.07);
 /* front flange of the bracket with its four screws */
 {const g=new T.Group;for(const x of[323,558])add(g,k.cyl(.27,.19,BODY,{seg:40}),fz(x),fy(258),0);g.add(FS([[296,250,16],[306,234,14],[350,210,16],[364,166,14],[395,156,20],[487,156,20],[518,166,14],[532,210,16],[575,234,14],[585,250,16],[585,268,16],[564,285,14],[540,285,14],[526,278,8],[356,278,8],[342,285,14],[317,285,14],[296,268,16]],.16,BODY,.03));for(const x of[323,558])add(g,scr(.2,SIL),fz(x),fy(258),.19);for(const x of[390,492])add(g,scr(.11),fz(x),fy(243),.2);add(fr,g,0,0,0)}
 const H=[[110,60,8],[110,96,10],[166,112,20],[188,146,24],[188,250],[290,250],[290,160,16],[312,147,8],[705,145,10],[748,150,24],[798,312,60],[772,362,50],[548,366],[556,384],[972,384],[970,306,30],[838,124,20],[782,64,40],[720,44,30],[378,44,6],[362,57,6],[125,57,6]];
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
 {const g=new T.Group;for(const q of[258,318,371,441])add(g,rb(.18),sx(q),0,0);P('assign',L(0,sy(480),zc,g),{press:1,zoom:7});for(const q of[258,318,371,441])L(sx(q),sy(445),zc-.0,k.rbox(.32,.1,.012,.03,BLK,0));L(sx(200),sy(480),zc,k.rbox(.44,.2,.012,.03,BLK,0))}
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
 {const g=new T.Group;add(g,k.frame(1.32,1.3,.05,.09,.12,SAT),0,0,0);add(g,k.rbox(1.15,1.13,.02,.05,BLK),0,0,0);add(g,k.text('1',{h:.62,color:'#e9ecea'}),.05,0,.024);add(g,k.rbox(.5,1.22,.05,.04,BODY),.9,0,0);P('camnumber',R(X(47),Y(113),Z(-73.4),g),{zoom:8})}
 {const g=new T.Group,s=rs([[-.75,.62,.08],[.2,.3,.1],[.62,-.18,.1],[.1,-.45,.14],[-.75,-.45,.08]]);g.add(k.ext(s,.02,BLK,0));add(g,k.ring(.24,.17,.12,SAT),-.12,-.04,.01);add(g,k.cyl(.17,.02,HOLE),-.12,-.04,.02);for(const i of[-1,1])add(g,k.cyl(.035,.09,GOLD),-.12+i*.07,-.04,.02);P('dcout2',R(X(266),Y(52),Z(-68.6),g),{zoom:6.5})}
 {const g=new T.Group;g.add(k.rbox(.95,.5,.012,.1,BLK,0));add(g,rb(.18),.1,.02,.005);P('ret1-side',R(X(26),Y(50),Z(-68.6),g),{press:1,zoom:6})}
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
 const oy=q=>(396-q)/3.49*1.05/U,O=(id,q,r,o,x={})=>P(id,add(op,o,rx(q),oy(r),.05),{zoom:6,...x}),W=(s,q,r,h=.06,o={})=>add(op,k.text(s,{h,...o}),rx(q),oy(r),.056);
 add(op,k.rbox(Z(90),1.96,.05,.05,PAN,.01),rx(401),0,0);
 const ln=(g,z,a,b,w=.012)=>{const dx=b[0]-a[0],dy=b[1]-a[1],m=new T.Mesh(new T.PlaneGeometry(Math.hypot(dx,dy)+w,w),new T.MeshBasicMaterial({color:'#dfe3e1'}));m.userData.ink=1;m.position.set((a[0]+b[0])/2,(a[1]+b[1])/2,z);m.rotation.z=Math.atan2(dy,dx);g.add(m)};
 {const q=(a,b)=>ln(op,.055,[rx(a[0]),oy(a[1])],[rx(b[0]),oy(b[1])]);q([263,367],[541,367]);q([263,367],[263,484]);q([541,367],[541,484]);q([263,484],[541,484]);q([322,301],[358,301]);q([430,301],[466,301]);q([484,344],[490,344]);q([490,344],[490,362]);q([490,362],[496,362]);q([412,452],[418,452]);q([412,452],[412,462])}
 for(const[x,y]of[[273,316],[531,318],[266,489],[538,489]])add(op,scr(.075),rx(x),oy(y),.05);
 const kn=()=>{const g=new T.Group;g.add(k.cyl(.2,.05,SAT));g.add(k.knob(.165,.14,{mark:0,n:20,m:RUB}));add(g,k.cyl(.165,.2,RUB,{top:.12}),0,0,.13);add(g,k.cyl(.018,.01,WH),0,.095,.325);return g},pk=()=>{const g=new T.Group;g.add(k.cyl(.19,.05,SAT));g.add(k.knob(.155,.16,{mark:0,n:20,m:RUB}));add(g,k.cyl(.155,.1,RUB,{top:.13}),0,0,.15);add(g,k.cyl(.09,.03,SAT),0,0,.235);return g};
 const tog=()=>{const g=new T.Group;g.add(k.cyl(.105,.05,SAT,{seg:6}));g.add(k.cyl(.075,.09,LEV));const l=k.cyl(.035,.32,LEV,{top:.06});g.add(l);g.userData.lever=l;return g};
 O('light',285,347,sl(.16,.27,1));O('btna',325,338,pk(),{press:1});O('btnb',394,338,pk(),{press:1});O('btnc',462,338,pk(),{press:1});O('dispmenu',508,340,tog());
 W('LIGHT',290,319,.05);W('ON',302,328,.045);W('OFF',304,361,.045);W('RET/ASSIGNABLE',394,301,.05);for(const[t,q]of[['A',325],['B',394],['C',462]]){add(op,k.rbox(.11,.11,.004,.02,WH,0),rx(q),oy(313),.05);add(op,k.text(t,{h:.075,color:'#0c0d0e'}),rx(q),oy(313),.058)}W('DISP',508,322,.045);W('MENU',510,362,.045);
 O('eng',298,398,kn(),{turn:1});O('prod',363,398,kn(),{turn:1});O('pgm1',440,398,kn(),{turn:1});O('pgm2',507,398,kn(),{turn:1});W('ENG',298,374,.055);W('PROD',363,374,.055);W('PGM1',440,374,.055);W('PGM2',507,374,.055);
 O('micline',430,452,tog());O('trackerlevel',480,449,kn(),{turn:1});O('levelsw',522,450,sl(.16,.27,1));
 W('MIC\nLINE',414,432,.045);W('PROD',450,434,.042);W('OFF',413,471,.042);W('ENG',447,471,.042);W('TRACKER',500,425,.042);W('LEVEL\nREAR',529,425,.038);W('FNT',529,475,.042);
 add(op,tube([[rx(300),oy(486),.02],[rx(300),oy(486),.2],[rx(303),oy(486),.24],[rx(308),oy(486),.25],[rx(400),oy(486),.25],[rx(495),oy(486),.25],[rx(501),oy(486),.24],[rx(504),oy(486),.2],[rx(504),oy(486),.02]],.045,DSIL));
 /* sloping face: intercom socket and air vents */
 const qa=[sx(1552),sy(640)],qb=[sx(1418),sy(752)],un=plane([(qa[0]+qb[0])/2,(qa[1]+qb[1])/2,0],[0,0,-1],[qa[1]-qb[1],-(qa[0]-qb[0]),0]),uy=q=>(537-q)/75*Math.hypot(qa[0]-qb[0],qa[1]-qb[1]);
 add(un,k.rbox(Z(90),1.36,.03,.03,PAN,.005),rx(401),0,-.01);
 P('intercom',add(un,xlrF(.35,5),rx(318),uy(545),.02),{zoom:6.5,el:-.05});
 for(let i=0;i<5;i++)add(un,k.rbox(i==4?.7:.84,.13,.006,.02,HOLE,0),rx(i==4?486:491),uy(517)-i*.215,.02);
 for(const[x,y]of[[268,573],[527,573],[268,506],[533,506]])add(un,scr(.05),rx(x),uy(y),.02);
 /* connector panel */
 const cr=k.face(null,'rear',sx(1415),0,0),K=(id,q,r,o,x={})=>P(id,add(cr,o,rx(q),ry(r),.03),{zoom:6,...x}),V=(s,q,r,h=.055,o={})=>add(cr,k.text(s,{h,...o}),rx(q),ry(r),.036);
 add(cr,k.ext(rs([[rx(194),ry(870),.08],[rx(570),ry(870),.08],[rx(570),ry(584),.12],[rx(222),ry(584),.1],[rx(194),ry(620),.2]]),.035,PAN,.01),0,0,-.005);
 for(const[x,y]of[[186,640],[221,640],[322,650],[213,863],[551,594],[497,604],[288,628],[482,650],[204,768],[290,845],[318,768],[374,845],[402,768],[458,845],[492,660],[492,727],[492,793],[238,622],[262,745]])if(x>200)add(cr,scr(.04),rx(x),ry(y),.03);
 {const g=new T.Group;g.add(k.ring(.13,.065,.04,SAT));g.add(k.cyl(.065,.006,HOLE));K('earphone',360,620,g);V('EARPHONE',360,598)}
 K('dcout4',451,624,hir(.19,'4'));V('DC OUT',450,598);K('remote',515,628,hir(.18,'8'));V('REMOTE',523,595);
 {const g=new T.Group;g.add(k.rbox(.25,.52,.03,.05,SAT));g.add(k.frame(.17,.44,.05,.02,.02,SIL));add(g,k.box(.13,.4,.01,HOLE),0,0,.03);add(g,k.box(.045,.36,.04,WH),-.025,0,.015);K('usb',239,660,g);{const u=(x,y)=>[rx(213)+x*.05,ry(662)+y*.05],n=(a,b)=>ln(cr,.036,u(...a),u(...b),.011);n([0,-2],[0,2]);n([0,-1],[-.9,-.1]);n([-.9,-.1],[-.9,.7]);n([0,-.5],[.9,.4]);n([.9,.4],[.9,1.1]);const c=(q,r,s)=>{const m=k.cyl(r,.003,WH,{seg:s});m.userData.ink=1;add(cr,m,...u(...q),.034)};c([0,-2],.032,16);c([0,2.1],.03,3);c([-.9,.8],.022,14);c([.9,1.2],.022,4)}}
 K('tracker',360,685,hir(.26,'12'));V('TRACKER',360,653);K('retctrl',240,726,hir(.2,'6'));V('RET CTRL',240,699);
 for(const[id,y]of[['prompter',692],['testout',759],['sdimoni',825]])K(id,514,y,bnc());V('PROMPTER\n/GEN\nLOCK',553,669,.038);V('TEST\nOUT',552,730,.045);V('SDI\nMONI',553,797,.045);
 {const g=new T.Group;g.add(k.ring(.35,.27,.1,SIL));g.add(k.cyl(.27,.012,HOLE));add(g,k.box(.09,.05,.05,HOLE),0,.24,.0);for(const[x,y]of[[-.4,-.03],[-.18,-.35],[.2,-.33],[.4,.02]])add(g,k.cyl(.028,.12,SIL),x*.33,y*.33,.01);K('dcin',262,807,g);V('DC IN 10.5-17V',282,764,.048);const q=(a,b)=>ln(cr,.036,[rx(a),ry(752)],[rx(b),ry(752)]);q(252,268);for(const x of[252,258,264])ln(cr,.036,[rx(x),ry(755.5)],[rx(x+4),ry(755.5)])}
 for(const[i,x,sw,pw]of[[1,346,297,346],[2,430,392,449]]){K('ch'+i,x,812,xlrF(.345,3));
  const g=new T.Group;g.add(k.rbox(.31,.17,.02,.02,SAT));add(g,k.box(.27,.13,.008,HOLE),0,0,.018);const n=k.rbox(.12,.12,.07,.015,k.mat('#a9aca6',{roughness:.6}),.008);add(g,n,0,0,.02);K('ch'+i+'sel',sw,735,g);K('chpower',pw,732,sl(.1,.2,0,LEV));
  V(i==1?'FRONT MIC':'',292,709,.04);V('LINE',sw-20,721,.04);V('• • •',sw,721,.05);V('MIC',sw+20,721,.04);V('+48V •',pw-19,725,.038);V('OFF •',pw-17,733,.038);V('•',pw-10,741,.038);ln(cr,.036,[rx(sw+27),ry(721)],[rx(pw),ry(721)],.01);ln(cr,.036,[rx(pw),ry(721)],[rx(pw),ry(725)],.01);V('CH'+i,x+28,769,.048)}
 add(cr,k.rbox(.31,.08,.004,.01,WH,0),rx(395),ry(709),.031);V('AES/EBU',395,709,.045,{color:'#0c0d0e'}).position.z=.04;V('AUDIO IN',386,756,.048);
 /* lower right block at the rear with SDI 1 in its recess */
 {const g=k.face(null,'rear',sx(1412),0,0);add(g,k.rbox(.5,.86,.02,.1,BLK,0),rx(599),ry(815),.0);P('sdi1',add(g,bnc(.27),rx(597),ry(812),.02),{zoom:6});add(g,scr(.045),rx(577),ry(780),.02)}
 /* rear foot and lip */
 slab([[1035,1060],[1100,1112],[1404,1112],[1404,1118],[1035,1118]],-46,46,BODY,.02);slab([[1072,1116],[1272,1116],[1272,1135,4],[1072,1135,4]],-26,26,DSIL,.01);
 {const q=k.rbox(1.48,.62,.1,.12,BODY,.03);add(k.face(null,'bottom',sx(1420),Y(8),0),q,0,0,0).rotation.z=A/2;const e=k.rbox(.9,.12,.01,.05,HOLE,0);add(top,e,sx(1455),0,Y(8)+.004).rotation.z=A/2}
 /* shoulder pad: moulded rubber saddle, about 104 mm wide, with the lock lever underneath */
 {const g=new T.Group,s=rs(SP([[403,1078,20],[466,922,10],[860,928,10],[972,1030,20],[972,1112,20],[865,1118,20],[790,1052,60],[650,1012,90],[545,1040,60],[458,1100,14],[412,1101,14]]));add(g,k.ext(s,Z(100),RUB,.13),0,0,Z(-50));
  const b=k.face(null,'bottom',0,0,0);sc.remove(b);g.add(b);add(b,k.rbox(1.35,.36,.02,.18,BLK,0),sx(660),0,-sy(1015)+.13);add(b,k.rbox(.5,.18,.06,.05,DSIL),sx(640),0,-sy(1015)+.15);for(const x of[590,730])add(b,scr(.07,DSIL),sx(x),0,-sy(1015)+.14);P('pad',add(sc,g),{zoom:13,n:[0,-.25,1]})}

 /* ---------- connector types ---------- */
 function sl(w,h,at,m=WH){const g=new T.Group;g.add(k.frame(w,h,.025,.018,w/2,DSIL));g.add(k.rbox(w-.03,h-.03,.008,w/2,HOLE,0));const n=k.rbox(w*.55,h*.42,.09,w*.25,m,.01);add(g,n,0,at*h*.22,.005);g.userData.nub=n;g.userData.h=h*.22;return g}
 function hir(r,n){const g=new T.Group;g.add(k.ring(r,r*.72,.07,n=='8'?SAT:SIL));g.add(k.cyl(r*.72,.012,HOLE));add(g,k.ring(r*.66,r*.58,.05,DSIL),0,0,.005);for(const a of[.5,1.57,2.64,3.9,5.5])add(g,k.box(r*.16,r*.1,.05,DSIL),Math.cos(a)*r*.66,Math.sin(a)*r*.66,.03).rotation.z=a;add(g,k.cyl(r*.52,.03,BLK),0,0,.005);
  const u=r*.2,L4={'12':[[-.5,1.5],[.5,1.5],[-1.5,.5],[-.5,.5],[.5,.5],[1.5,.5],[-1.5,-.5],[-.5,-.5],[.5,-.5],[1.5,-.5],[-.5,-1.5],[.5,-1.5]],'6':[[-.6,1],[.6,1],[-1.4,0],[1.4,0],[-.6,-1],[.6,-1]],'4':[[-.7,.7],[.7,.7],[-.7,-.7],[.7,-.7]],'8':[[0,0],...Array.from({length:7},(_,i)=>[Math.sin(i/7*2*A)*1.7,Math.cos(i/7*2*A)*1.7])]}[n];
  for(const[x,y]of L4)add(g,n=='8'?k.cyl(u*.3,.01,GOLD,{seg:10}):k.box(u*.55,u*.55,.01,GOLD),x*u,y*u,.035);return g}
 function xlrF(r,n){const g=new T.Group;g.add(k.ring(r,r*.8,.07,SIL));g.add(k.cyl(r*.8,.02,BLK));add(g,k.cyl(r*.68,.05,SAT),0,0,.0);const l=k.rbox(r*.95,r*.52,.08,.04,SIL,.015);add(g,l,0,r*1.36,.03);add(g,k.box(r*.62,r*.24,.05,DSIL),0,r*1.02,.01);add(g,k.ring(r*1.05,r*.99,.02,HOLE),0,0,0);
  const p=n==5?[[-.42,.12],[-.32,-.22],[0,-.4],[.32,-.22],[.42,.12]]:[[-.37,0],[.37,0],[0,-.43]];for(const[x,y]of p)add(g,k.cyl(r*(n==5?.08:.115),.008,HOLE,{seg:18}),x*r,y*r,.05);add(g,k.box(r*.16,r*.1,.01,HOLE),0,r*.52,.05);return g}
 function bnc(r=.31){const g=new T.Group;g.add(k.cyl(r,.1,SIL,{seg:48,top:r*.93}));add(g,k.ring(r*.86,r*.62,.012,DSIL),0,0,.1);g.add(k.cyl(r*.56,.36,DSIL,{seg:36}));add(g,k.ring(r*.56,r*.47,.05,SIL),0,0,.33);for(const s of[-1,1]){const l=k.cyl(r*.1,.08,SIL,{seg:12});l.rotation.x=-s*A/2;add(g,l,0,s*r*.52,.27)}add(g,k.cyl(r*.46,.012,HOLE),0,0,.352);add(g,k.ring(r*.33,r*.17,.012,M('#b9b5a6',.7,0)),0,0,.36);add(g,k.cyl(r*.08,.02,GOLD,{seg:12}),0,0,.36);return g}
}
const url='https://www.adorama.com/col/productManuals/SOHDC3170.pdf';
Guide({title:'Sony HDC-3100',maker:'Sony',intro:'A studio and outside-broadcast camera. Click any part to see what it does.',example:'white balance',
 manual:{name:'HDC-3100/HDC-3170 operating instructions (PDF)',url,date:'Sony, 2018, document 4-745-633-11 (1). This copy is hosted by the dealer Adorama',note:'Page links open a copy of the PDF that the dealer Adorama hosts. The product pictures were used only to check the shape of the 3D model.'},
 groups:[{id:'side',n:'Operator\'s side',zoom:8},{id:'front',n:'Lens and front',zoom:8},{id:'handle',n:'Handle and viewfinder',zoom:8},{id:'op',n:'Rear operation panel',zoom:7},{id:'conn',n:'Rear connector panel',zoom:7},{id:'right',n:'Right side and base',zoom:9}],
 views:{three:{n:'Overview',az:-42,el:17,d:25,t:[-.3,-.5,0]},side:{n:'Operator\'s side',az:0,el:5,d:25,t:[-.2,-.4,0]},front:{n:'Front',az:-88,el:6,d:22,t:[-5,.4,0]},rear:{n:'Rear',az:90,el:6,d:19,t:[4,-.2,0]},right:{n:'Right side',az:180,el:6,d:25,t:[-.2,-.4,0]},top:{n:'Top',az:0,el:78,d:25}},
 center:[-.2,.2,0],floor:Y(0)-.02,dist:28,controls,build,start:{n:'Pick a control',what:'Drag to turn the camera. Click a button, switch or connector to read what it does, or start with the buttons below the camera.'},
 tasks:[
 {n:'Make the picture brighter or darker with gain',say:'raise gain, lower gain, less gain, more gain, too dark, noisy, versterking',steps:['With a control unit or remote panel connected, change the gain there. The switch on the camera then does nothing.','Without one, set the GAIN switch to M or H for a brighter picture. Set it to L for a darker one.','You can change the value of each position on the SWITCH ASSIGN1 page.'],c:['gain'],go:'13|0',p:[7,14,36]},
 {n:'Set the white balance',say:'awb, colours look wrong, blue picture, orange picture, witbalans',steps:['Set WHITE BAL to A or B, and choose the filter for the light.','Zoom in on something white in the same light, without bright spots, and set the iris.','Push AUTO W/B BAL up to WHT and let go. The viewfinder shows AWB: OK when it worked.','No time? Set WHITE BAL to PRST.'],c:['whitebal','filter','awb'],go:'act:awb',p:[15,16]},
 {n:'Set the black balance',say:'abb, black level, coloured shadows, zwartbalans',steps:['Push AUTO W/B BAL down to BLK.','Wait until the viewfinder shows ABB: OK. The iris closes and the picture flickers a few times, which is normal.'],c:['awb'],go:'act:abb',p:[14,15]},
 {n:'Use the ND filter in bright light',say:'nd, neutral density, grey filter, sun, too bright, grijsfilter',steps:['Turn the filter select control from 1 (clear) to 2, 3 or 4. 4 is the darkest.','Set the white balance again.'],c:['filter'],p:[7,15]},
 {n:'Change the shutter speed',say:'shutter, motion blur, sluitertijd, fast movement',steps:['Without a control unit, set SHUTTER to ON.','Push it to SEL. The viewfinder shows the setting for about three seconds.','Push it to SEL again within that time for the next speed.'],c:['shutter'],go:'act:sel',p:16},
 {n:'Film a screen without stripes',say:'monitor stripes, banding, ecs, clear scan, flicker, strepen',steps:['Push SHUTTER to SEL until the viewfinder shows ECS.','With no menu open, push the MENU SEL knob to change the frequency until the stripes are gone.'],c:['shutter','menusel'],go:'P14|1',p:[7,16,42]},
 {n:'See better if the picture is sharp',say:'focus assist, peaking, blurry, focus help, scherpstellen',steps:['Open the menu and go to OPERATION > VF DETAIL.','Set VF DETAIL to ON and raise the percentage. Focus is best where the edges are strongest.','Set COLOR DETAIL to ON to give the edges a colour.','FOCUS ASSIST adds a level indicator.'],c:['menusel','display'],go:'04|0',p:[16,17]},
 {n:'Show zebra stripes',say:'zebra, overexposed, highlights, too bright, exposure help',steps:['Open OPERATION > ZEBRA in the menu.','Set ZEBRA to ON and choose 1, 2 or both.','Set the video level where the stripes start.'],go:'08|0',p:34},
 {n:'Show the return picture in the viewfinder',say:'return video, ret, program, terugbeeld, mix',steps:['Hold RET 1 or RET 2.','Which picture you see is set on the RETURN page.'],c:['ret1-side','ret2-front'],go:'17|0',p:[7,38]},
 {n:'Talk to the crew',say:'intercom, headset, talkback, engineer, producer, spreken',steps:['Connect the headset to INTERCOM.','Choose the type of headset on the HEADSET MIC page.','Hold INCOM1 while you talk. ENG and PROD on the rear set how loud you hear the others.'],c:['intercom','incom1','eng','prod'],go:'18|0',p:[7,9,38]},
 {n:'Change what a button does',say:'assign button, custom button, assignable, knop instellen',steps:['Open OPERATION > SWITCH ASSIGN1 for the ASSIGN A, B, C and D switches.','Open SWITCH ASSIGN2 for the RET buttons, the handle buttons and the VTR button on the lens.','REAR FUNCTION ASSIGN is for buttons A, B and C on the rear.'],c:['assign','btna'],go:'13|3',p:[36,37]},
 {n:'Save a look and use it again',say:'scene file, store, recall, preset, instelling opslaan',steps:['Open PAINT > SCENE FILE.','Choose a file number and run STORE.','To use a look, only choose its number. STANDARD brings back the standard picture.'],go:'P17|0',p:43},
 {n:'Open all the menus',say:'top menu, paint menu missing, maintenance menu, alle menus',steps:['Hold the MENU SEL knob in and set DISPLAY from OFF to MENU.','Move the arrow to TOP and push the knob.','Choose OPERATION, PAINT, MAINTENANCE, FILE or DIAGNOSIS.'],c:['menusel','display'],go:'act:top',p:21},
 {n:'Remove the text from the viewfinder',say:'hide text, status off, clean viewfinder, tekst uit',steps:['Set the DISPLAY switch to OFF.','To hide only some texts, use the VF DISPLAY page.'],c:['display'],go:'01|0',p:[7,32]},
 {n:'Show colour bars',say:'bars, test signal, kleurenbalk',steps:['Without a control unit, set OUTPUT to BARS.','Set it to CAM to see the picture again.'],c:['output'],p:7},
 {n:'Turn the tally lamp off',say:'red light, on air light, tally lamp uit',steps:['Set the switch next to the tally lamp to OFF.','The CALL/TALLY page sets which calls light the tally.'],c:['tally'],go:'M10|0',p:[8,45]}],
 menus:{frame:'menu.html',title:'Viewfinder menus',intro:'Practise the menus here before you touch a real camera. Turn and push the knob as you would on the camera, or choose a page from the list. The list covers all 70 menu pages. Pages that the manual does not draw are a plain text list.',tabs},
 modelNote:'The 3D model is built to the size in Sony\'s dimension drawing (page 55): 138 mm wide, 268 mm high and 363 mm long, not counting the parts that stick out. The left, front and rear were compared with Sony\'s drawing and pictures. The surface of the right side, top and underside is estimated.',
 unsure:['The surface of the right side, the top and the underside. Sony shows them only at an angle, so shapes and depths there are estimated. The controls and connectors on them are in Sony\'s drawings.','The contacts inside the VF, LENS and CCU connectors.'],
 gaps:['The HDC-3100 uses a fibre cable to the control unit, and the HDC-3170 uses triax. The controls are the same, and differences are noted.','The manual lists many picture settings without explaining them. The practice menu tells you when that is the case.','The manual draws only these menu pages: 04, 05, 07 and P01, the TOP menu, the list of USER menus to edit, and the contents of the OPERATION menu. The practice menu follows those drawings. The other pages are a plain text list from the tables, marked as not pictured in the manual.','The manual does not draw the character entry screen, so the practice menu does not open it. Values that depend on your camera are left empty.','The viewfinder markers are described in the manual, but not drawn, so they are not shown.','Page 20 also asks you to set an "SDI-2" output, but the manual shows no SDI 2 connector or menu item for these cameras.','The manual does not say which of the four ASSIGN buttons is A, B, C or D in its drawing, so they are one part here.','How the control unit and remote panels work is in their own manuals.',
 'Sony publishes no square-on picture of the right side, the top or the underside. Those are worked out from the angled drawings in the manual, so positions and depths there can be a few millimetres off.',
 'The model shows the HDC-3100. The HDC-3170 looks different at the rear, where its triax connector housing makes it wider.',
 'The contacts inside the viewfinder, lens and control unit connectors are only indicated, because the manual does not show their layout closely enough to copy.',
 'The small markings beside the buttons on the side, the handle and the folding switch panel could not be read in Sony\'s pictures, so they are left blank on the model.'],
 sources:[{n:'Sony product picture, front (hosted by Adorama)',url:'https://www.adorama.com/images/Large/sohdc3100l_1.jpg'},{n:'Sony product picture, rear (hosted by Adorama)',url:'https://www.adorama.com/images/Large/sohdc3100l_2.jpg'},{n:'Sony product picture, angled (hosted by Adorama)',url:'https://www.adorama.com/images/Large/sohdc3100l.jpg'}]});
}

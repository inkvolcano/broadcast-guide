/* Sony BRC-X1000. Source: Operating Instructions C-455-100-12(1), software version 2.00, © 2016 Sony. Printed page = PDF page. */
{
/* links to a setting by name, so they keep working when menus.js changes */
const G=(t,n)=>{const i=n?MENU[t].i.findIndex(i=>(i.k||i.n)==n):0;if(i<0)throw Error('No item '+n);return t+'|'+i};
const controls=[
/* front and head */
{id:'head',n:'Camera head',g:'front',what:'The part that tilts. The image sensor and the zoom lens are inside.',spec:[['Pan','170° to each side'],['Tilt','90° up and 30° down'],['Speed','0.3 to 60° per second, for pan and for tilt'],['Image sensor','1.0-type CMOS, about 14.2 megapixels']],warn:'Do not hold the camera by the head when you carry it, and do not turn the head by hand.',p:[15,60],k:'ptz movement',go:G('PAN TILT/ZOOM','PAN'),try:[['Move the camera','move']]},
{id:'lens',n:'Zoom lens',g:'front',what:'The built-in lens. You cannot change it.',spec:[['Optical zoom','12×'],['Focal length','9.3 to 111.6 mm, like 29 to 348 mm on a 35 mm camera'],['Iris','F2.8 to F4.5 when fully open'],['With Clear Image Zoom','18× in 4K, 24× in HD'],['Filter thread','62 mm. You cannot use wide or tele converters'],['Closest subject','80 mm at wide, 1 m at tele']],warn:'Do not touch the area around the lens while the camera has power.',p:[7,60],k:'zoom iris 12x focus filter',go:G('PAN TILT/ZOOM','CLEAR IMAGE ZOOM'),try:[['Zoom in','zoom']]},
{id:'tally',n:'Tally lamp, front',g:'front',what:'Lights up red when a switcher or controller says that this camera is on air or selected.',pos:[['TALLY MODE: HIGH','Bright'],['LOW','Dim. This is the factory setting'],['OFF','Never lights up']],p:[7,41],k:'on air program light led red',go:G('SYSTEM','TALLY MODE'),try:[['Turn the tally on','tally']]},
{id:'tallyrear',n:'Tally lamp, back',g:'front',what:'The same signal for people behind the camera. It is always equally bright.',use:'It stays dark when TALLY MODE is OFF. When it blinks, something is wrong. Turn the camera off and contact Sony service.',p:[7,41,53],k:'on air program light led red operator blinking',go:G('SYSTEM','TALLY MODE'),try:[['Turn the tally on','tally']]},
{id:'power',n:'POWER lamp',label:'POWER',g:'front',what:'Shows the state of the camera.',pos:[['Green','On'],['Blinking green','Starting up, or a command from the remote arrives'],['Orange','Standby'],['Blinking yellow','Updating the software'],['Blinking orange','Something is wrong']],use:'When POWER and NETWORK blink together, open the menu. The main menu shows the error.',p:[7,53],k:'led status light on off'},
{id:'network',n:'NETWORK lamp',label:'NETWORK',g:'front',what:'Shows whether the camera has a network connection.',pos:[['On','Connected'],['Off','Not connected, or updating the software'],['Blinking','Starting up on power from the network cable, or something is wrong']],p:[7,24,53],k:'led status light ethernet poe'},
{id:'irfront',n:'Infrared sensors, front and side',g:'front',what:'Receive the infrared remote control. There is one at each end of the front window and one on top of the left cheek.',p:7,k:'ir remote receiver',go:G('SYSTEM','IR RECEIVE')},
{id:'plate',n:'Nameplates',label:'4K',g:'front',what:'Two plates that you can pull out and turn upside down, so that they read correctly when the camera hangs from a ceiling.',use:'The upper plate has the maker\'s name, which we left out. The BRC-H800 has HD where this camera has 4K.',p:[7,19],k:'logo badge'},
/* rear */
{id:'system',n:'SYSTEM SELECT switch',label:'SYSTEM SELECT',g:'conn',what:'Chooses the video format on HDMI and SDI. Turn it with a Phillips screwdriver.',pos:[['0','2160/29.97p'],['1','1080/59.94p'],['2','1080/59.94i'],['4','720/59.94p'],['7','720/59.94p on SDI, and 640×480 on HDMI'],['8','2160/25p'],['9','1080/50p'],['A','1080/50i'],['C','720/50p'],['E','2160/23.98p'],['F','1080/23.98p'],['3, 5, 6, B, D','No output']],use:'Set it before you turn the camera on.',p:[8,63],k:'resolution frame rate 4k hd output format rotary',go:G('VIDEO OUT','VIDEO MODE'),try:[['Try another position','ss']]},
{id:'clamper',n:'Cord clamper',g:'conn',what:'Holds the cord of the power adapter, so that the plug cannot slip out.',use:'Unlock it, lay the cord in it, and lock it again.',p:[8,23],k:'cable power cord strain relief'},
{id:'irselect',n:'IR SELECT switch',label:'IR SELECT',g:'conn',what:'Gives this camera a number for the infrared remote.',pos:[['1, 2 or 3','The camera listens when you press the same number under CAMERA SELECT']],p:[8,46],k:'camera number id several cameras',try:[['Try it','cam']]},
{id:'irrear',n:'Infrared sensor, rear',g:'conn',what:'A sensor for the infrared remote, for when you stand behind the camera.',p:8,k:'ir remote receiver'},
{id:'reset',n:'Network reset switch',g:'conn',what:'Puts the network settings back to the factory values and restarts the camera. Press it for 5 seconds with the point of a pen.',spec:[['IP address','192.168.0.100'],['Mask','255.255.255.0'],['Gateway','0.0.0.0'],['Name','CAM1'],['User and password','admin and Admin_1234']],warn:'Only the network settings are reset, not the picture settings.',p:8,k:'factory default password forgotten ip',go:G('NETWORK')},
{id:'setup',n:'CAMERA SETUP switches',label:'CAMERA SETUP',g:'conn',what:'Eight small switches for the connections.',pos:[['1 ON','SDI at Level B, for 1080/59.94p and 1080/50p'],['1 OFF','SDI at Level A'],['4 ON','VISCA at 38400 bps'],['4 OFF','VISCA at 9600 bps'],['5, 6, 7 all OFF','VISCA address by itself'],['5, 6, 7: ON OFF OFF','Address 1'],['OFF ON OFF','Address 2'],['ON ON OFF','Address 3'],['OFF OFF ON','Address 4'],['ON OFF ON','Address 5'],['OFF ON ON','Address 6'],['ON ON ON','Address 7'],['2, 3 and 8','Not for use']],use:'A change works after you turn the camera off and on.',p:[8,9],k:'dip switch baud rate level a b visca address'},
{id:'ground',n:'Earth terminal',g:'conn',what:'Screw for an earth wire.',use:'Sony says to connect the earth wire when the camera gets its power over the network cable.',p:[9,24],k:'ground'},
{id:'viscain',n:'VISCA RS-422 IN connector',label:'IN',g:'conn',what:'Connects a remote controller, or the OUT connector of the camera before this one.',spec:[['Connector','RJ-45, for VISCA RS-422'],['Cable','Straight network cable, up to 1.2 km'],['Cameras in a chain','Up to 7'],['Pins 1 and 2','TX− and TX+'],['Pins 3 and 6','RX− and RX+'],['Pins 4 and 5','Ground'],['Pins 7 and 8','Not used']],use:'Set the same speed on the controller and with switch 4 of CAMERA SETUP.',p:[9,14,25,26,63],k:'serial control rm-ip500 rm-ip10 joystick controller rj45 daisy chain'},
{id:'viscaout',n:'VISCA RS-422 OUT connector',label:'OUT',g:'conn',what:'Goes to the IN connector of the next camera, when one controller works several cameras.',spec:[['Pins 1 and 2','RX− and RX+'],['Pins 3 and 6','TX− and TX+'],['Pins 4 and 5','Ground'],['Pins 7 and 8','Not used']],p:[9,26,63],k:'serial control daisy chain rj45'},
{id:'osd',n:'OSD switch',label:'OSD',g:'conn',what:'Shows or hides the menu on HDMI OUT and MONITOR OUT. LINE OUT never shows the menu.',pos:[['ON','The menu appears in the picture'],['OFF','No menu on any output']],p:[9,10,29],k:'on screen display menu overlay not visible',try:[['Turn it off','osd']]},
{id:'lan',n:'LAN connector',label:'LAN',g:'conn',what:'Connects the camera to the network, for controllers and the web browser. It can also power the camera.',spec:[['Connector','RJ-45'],['Cable','Category 5e or better, shielded'],['Power over the cable','PoE+, IEEE 802.3at, 25.5 W'],['Factory address','192.168.0.100']],use:'When the adapter and PoE+ are both connected, the camera uses the adapter.',warn:'With power from a device that is not PoE+, the camera does not start and both front lamps blink.',p:[10,24,60],k:'ethernet network poe power rj45 ip address password',go:G('NETWORK')},
{id:'dcin',n:'12 V connector',label:'12V',g:'conn',what:'Takes the plug of a power adapter.',spec:[['Voltage','12 V DC'],['Power','21.5 W'],['Connector','IEC 60130-10 (JEITA RC-5320A) type 4']],warn:'The adapter is not in the box. Only use the one that Sony recommends (AC-UES1230 series).',p:[10,23,60,61],k:'power supply dc mains'},
{id:'hdmi',n:'HDMI OUT connector',label:'HDMI OUT',g:'conn',what:'Video out, with the menu when OSD is ON.',spec:[['Connector','HDMI type A'],['Sizes','4K, HD or 640×480. SYSTEM SELECT and VIDEO MODE decide']],p:[9,40,57,60],k:'video output monitor 4k',go:G('VIDEO OUT','VIDEO MODE')},
{id:'hdmiscrew',n:'Screw for the HDMI cable plate',g:'conn',what:'Here you fix the supplied HDMI cable plate, with this same black M2.6 × 6 screw. Tie the cable to it with a cable tie, so that it cannot come out.',use:'Do not leave the HDMI cable connected when you do not use it.',p:19,k:'cable strain relief lock'},
{id:'monitor',n:'MONITOR OUT connectors',label:'MONITOR OUT SDI 1, SDI 2',g:'conn',what:'Video out for the operator, with the menu when OSD is ON.',spec:[['Connectors','Two BNC, 3G-SDI'],['In 4K','You need both cables together'],['In HD','Both give the same picture, so one is enough']],p:[9,24,25,60],k:'video output bnc 3g sdi menu preview'},
{id:'line',n:'LINE OUT connectors',label:'LINE OUT SDI 1, SDI 2',g:'conn',what:'Video out for the switcher or recorder. It never shows the menu.',spec:[['Connectors','Two BNC, 3G-SDI'],['In 4K','You need both cables together'],['In HD','Both give the same picture, so one is enough']],p:[10,24,25,60],k:'video output bnc 3g sdi clean program switcher recorder'},
{id:'sync',n:'EXT SYNC IN connector',label:'EXT SYNC IN',g:'conn',what:'Takes a sync signal, so that several cameras run in step.',spec:[['For 2160/29.97p and 1080/59.94','1080/59.94i or NTSC'],['For 720/59.94p','1080/59.94i, 720/59.94p or NTSC'],['For 2160/25p and 1080/50','1080/50i or PAL'],['For 720/50p','1080/50i, 720/50p or PAL'],['For 23.98p','1080/47.95i (23.98PsF)']],p:[10,28],k:'genlock reference black burst tri-level',go:G('VIDEO OUT','H PHASE')},
{id:'term',n:'TERMINATION switch',label:'TERMINATION',g:'conn',what:'Ends the sync line in this camera.',pos:[['ON','For one camera on a sync generator, as Sony draws it'],['OFF','No termination']],p:[10,28],k:'75 ohm genlock sync'},
/* underside */
{id:'m3',n:'Ceiling bracket holes',g:'base',what:'Four holes for the supplied ceiling bracket. The feet are screwed in them, so take those off first.',spec:[['Screws','M3 × 8, supplied'],['Distance','102 mm at the front, 98 mm at the back, 149 mm from front to back']],use:'Turn on SYSTEM > IMG FLIP before you hang the camera.',p:[10,16,62],k:'ceiling mount hang upside down screw',go:G('SYSTEM','IMG FLIP')},
{id:'tripod',n:'Tripod holes',g:'base',what:'Two holes for a tripod on a flat floor.',spec:[['Screw','1/4-20 UNC'],['Length','4.5 to 7 mm'],['Distance','58 mm']],warn:'Do not use these holes to hang the camera from a ceiling or put it on a high shelf.',p:[10,15,62]},
{id:'label',n:'Rating label',g:'base',what:'Shows the name and the electric rating of the camera.',p:10,k:'model serial type'},
{id:'feet',n:'Feet',g:'base',what:'The four feet the camera stands on.',use:'Put the camera on a flat surface. It must lean less than 15°. For a ceiling mount, loosen the screws and take the feet off.',p:[15,16]},
/* remote */
{id:'r-power',n:'POWER button',label:'POWER',g:'remote',what:'Turns the camera on, or puts it in standby.',use:'After standby, wait at least 10 seconds before you turn it on again.',p:[11,45],k:'on off standby',try:[['Press it','power']]},
{id:'r-cam',n:'CAMERA SELECT buttons',label:'CAMERA SELECT 1, 2, 3',g:'remote',what:'Choose which camera listens to this remote. The button lights up each time you use the remote.',use:'Press the number that is set with IR SELECT on the back of the camera.',p:[11,46],k:'several cameras id number',try:[['Show them','cam']]},
{id:'r-focus',n:'FOCUS buttons',label:'AUTO, FAR, NEAR, MANUAL',g:'remote',what:'Set the focus.',pos:[['AUTO','The camera focuses on what is in the centre'],['MANUAL','You focus with FAR and NEAR'],['FAR','Focuses farther away'],['NEAR','Focuses closer']],p:[11,47],k:'sharp blurry',go:G('FOCUS','MODE'),try:[['Press MANUAL','manual'],['Press AUTO','auto']]},
{id:'r-data',n:'DATA SCREEN button',label:'DATA SCREEN',g:'remote',what:'Opens the menu. Press it again to go back, and once more to close it.',warn:'You cannot move or zoom the camera while the menu is open.',p:[11,31],k:'menu osd settings',try:[['Open the menu','menu']]},
{id:'r-back',n:'BACK LIGHT button',label:'BACK LIGHT',g:'remote',what:'Makes a subject brighter that has a light behind it. Press it again to turn it off.',use:'It does not work when EXPOSURE > MODE is MANUAL.',p:[11,47],k:'dark face window silhouette',go:G('EXPOSURE','BACK LIGHT'),try:[['Press it','backlight']]},
{id:'r-pos',n:'POSITION buttons 1 to 6',label:'1 to 6',g:'remote',what:'Go to a saved position.',pos:[['Press 1 to 6','Goes to that position'],['1 with L/R DIRECTION SET','STD: normal direction'],['2 with L/R DIRECTION SET','REV: reversed direction']],use:'With SYSTEM > PRESET MODE at TRACE, they record and play movements. The camera has 100 positions, but this remote reaches only 6.',p:[11,46,48,49],k:'preset recall shot memory',go:G('SYSTEM','PRESET MODE'),try:[['Save a position','save']]},
{id:'r-preset',n:'PRESET button',label:'PRESET',g:'remote',what:'Hold it and press 1 to 6 to save the position, zoom, focus and picture settings.',use:'Position 1 is also what the camera uses when it starts.',p:[11,48],k:'store save shot memory',try:[['Hold it','save']]},
{id:'r-reset',n:'RESET button',label:'RESET',g:'remote',what:'Hold it and press 1 to 6 to erase that position.',p:[11,48],k:'clear delete preset',try:[['Hold it','clear']]},
{id:'r-pt',n:'PAN-TILT arrow buttons',label:'PAN-TILT',g:'remote',what:'Turn the camera. In the menu, up and down choose an item, and left and right change its value.',pos:[['Short press','A small move'],['Hold','A large move'],['Hold left or right and press up or down','Moves diagonally']],p:[11,45],k:'move turn direction joystick cursor',try:[['Move the camera','move']]},
{id:'r-home',n:'HOME button',label:'HOME',g:'remote',what:'Makes the camera look straight ahead. In the menu it opens or confirms an item.',p:[11,29,45],k:'enter centre front ok',try:[['Press it','home']]},
{id:'r-ptreset',n:'PAN-TILT RESET button',label:'PAN-TILT RESET',g:'remote',what:'Lets the camera find its zero position again.',use:'Press it after someone turned the head by hand, or when the menu shows PAN-TILT ERROR!',p:[11,45,46],k:'calibrate stuck',try:[['Press it','ptreset']]},
{id:'r-zoom',n:'ZOOM buttons',label:'SLOW, FAST: T, W',g:'remote',what:'Zoom in and out.',pos:[['T','Zooms in'],['W','Zooms out'],['SLOW, on the left','Slowly'],['FAST, on the right','Quickly']],p:[11,46],k:'closer wider telephoto wide',go:G('PAN TILT/ZOOM','CLEAR IMAGE ZOOM'),try:[['Zoom in','zoom']]},
{id:'r-lr',n:'L/R DIRECTION SET button',label:'L/R DIRECTION SET',g:'remote',what:'Hold it and press 2 (REV) to reverse the left and right arrows. Hold it and press 1 (STD) to go back to normal.',use:'Only the remote remembers this, so do it on each remote you use.',p:[11,46],k:'wrong direction mirror invert',try:[['Hold it','rev']]}
];
const how=(n,what,p,x={})=>({n,what,p,...x}),pg=t=>({n:t,what:'On-screen menu. '+MENU[t].w,p:MENU[t].p,items:MENU[t].i.map((i,x)=>i.n?{n:(i.k?i.k:i.n),at:'On-screen menu, '+t,what:i.w,p:i.p,go:t+'|'+x,opts:optText(i)}:0).filter(Boolean)}),web=(n,p,...items)=>({n:'Web: '+n,what:'Only in a web browser. The manual has almost no pictures of these pages, so they are listed as text.',p,items:items.map(([n,what,p])=>({n,at:'Web browser menu',what,p}))});
const tabs=[
{n:'How to',items:[
 how('Turn the camera on','Connect the recommended power adapter, or a network cable from a PoE+ device. The POWER lamp turns green, the camera turns by itself and stops at position 1. Then turn on the other equipment.',45,{go:'act:power'}),
 how('Put batteries in the remote','It takes two AA (R6) batteries, manganese or alkaline. They are not in the box.',12,{k:'battery'}),
 how('Work several cameras with one remote','Set IR SELECT on the back of each camera to 1, 2 or 3. On the remote, press the same number under CAMERA SELECT.',46,{go:'act:cam'}),
 how('Reverse left and right','Hold L/R DIRECTION SET and press 2 (REV). To go back, hold it and press 1 (STD). Do it on each remote.',46,{go:'act:rev'}),
 how('Keep your settings after a restart','Save them in position 1. The camera starts with the settings of position 1.',[48,58,59],{go:'act:save'}),
 how('Start in the same position every time','Turn the camera to that position, hold PRESET and press 1. The camera takes about 2 seconds longer to save this one.',48,{go:'act:save'}),
 how('Load a ready-made look','Open PICTURE PROFILE, choose PP1 to PP6, move to RECALL:EXECUTE and press HOME. Save it in position 1 to start with it.',42,{go:G('PICTURE PROFILE')}),
 how('Limit how far the camera turns','Open PAN TILT/ZOOM. Under LIMIT, set PAN or TILT to ON and choose the angles. Do this before you save positions.',[38,39],{go:G('PAN TILT/ZOOM','PAN')}),
 how('Hang the camera on a ceiling','Turn on SYSTEM > IMG FLIP. Take off the feet and use the supplied brackets, screws and wire rope. Let a professional do it. The fixing must be able to hold 60 kg. Turn the nameplates over.',[16,17,18,19,40],{go:G('SYSTEM','IMG FLIP')}),
 how('Get a 4K picture','Set SYSTEM SELECT to 0, 8 or E before you turn the camera on. Use HDMI OUT, or both SDI cables of MONITOR OUT or LINE OUT together.',[9,10,24,63],{go:'act:ss'}),
 how('Give a clean picture to the switcher','Use LINE OUT, which never shows the menu. Watch the menu yourself on HDMI OUT or MONITOR OUT, with OSD at ON.',[10,27],{go:'act:osd',k:'clean feed program'}),
 how('Open the camera in a web browser','Type its address, 192.168.0.100 from the factory. Log in as admin with Admin_1234. You must then make your own password. Sony names Windows 8.1 and 10 with Internet Explorer 11.',[8,50],{go:G('NETWORK'),k:'ip address password browser web'}),
 how('Change the IP address','Use the program RM-IP Setup Tool or RM-IP10 Setup Tool on a computer.',41,{go:G('NETWORK'),k:'network'}),
 how('Reset the network settings','Press the network reset switch on the back for 5 seconds with the point of a pen. The camera restarts.',8,{k:'password forgotten factory'}),
 how('Connect a controller over RS-422','Use a cable to VISCA RS-422 IN, made as the pin list shows. Set the same speed on both, with switch 4 of CAMERA SETUP on the camera. You can chain up to 7 cameras with straight network cables.',[14,25,26,63],{k:'rm-ip500 rm-ip10 joystick'}),
 how('Connect a controller over the network','Connect LAN to the controller through a switching hub. For one camera directly on one controller, use a cross cable.',25,{k:'rm-ip500 rm-ip10 visca ip'}),
 how('Synchronise the camera','Connect the sync signal to EXT SYNC IN and set TERMINATION to ON. Line up the picture with H PHASE.',[28,40],{go:G('VIDEO OUT','H PHASE'),k:'genlock'}),
 how('Move a movement to a button','Set SYSTEM > PRESET MODE to TRACE. The buttons 1 to 6 then record and play a movement without the menu.',49,{go:'act:trace'})]},
{n:'Problems',what:'What Sony says to check, and the messages in the main menu.',p:[53,54],items:[
 how('FAN STOP! (BASE)','Turn the camera off and contact Sony service.',53),how('PAN-TILT ERROR!','Something stopped the movement. Press PAN-TILT RESET, or turn the camera off and on.',[46,53],{go:'act:ptreset'}),how('PAN-TILT FAULT!, FPGA FAULT! or CAMERA FAULT!','Turn the camera off and contact Sony service.',53),
 how('The tally lamp at the back blinks','Turn the camera off and contact Sony service.',53),
 how('It does not turn on','Push the plugs of the adapter, the power cord or the network cable all the way in. A network device must support PoE+.',54),
 how('The remote does nothing','Press the CAMERA SELECT number that matches IR SELECT on the camera. Check that IR RECEIVE is ON. If it is off, turn it on with a controller.',54,{go:'act:cam'}),
 how('The menu does not appear','Set the OSD switch on the back to ON, and watch HDMI OUT or MONITOR OUT. LINE OUT never shows the menu.',[9,10,29],{go:'act:osd'}),
 how('There is no picture','Check the video cable and the exposure settings.',54,{go:G('EXPOSURE','MODE')}),
 how('I cannot pan, tilt or zoom','The menu is open. Close it with DATA SCREEN.',54,{go:'act:menu'}),
 how('The POSITION buttons do not do what I want','Check SYSTEM > PRESET MODE. MODE1 and MODE2 are for positions, TRACE is for movements.',54,{go:G('SYSTEM','PRESET MODE')}),
 how('The controller does not work','Check the RS-422 cable. Choose the same camera number on the controller as the address on CAMERA SETUP. Set the same speed as switch 4.',54),
 how('Nothing helps','Take the plug out of the wall, wait a while and put it back in.',54)]},
...PAGES.map(pg),
web('Settings',[50,51],['CNS','Connects a remote control panel (RCP) or master setup unit (MSU). Bridge is for one RCP, MCS for a system with several cameras.',51],['Firmware update','Shows the model, the camera name and the software version. Choose the file with Browse and press Send. It takes about 10 minutes. Do not turn the camera off.',51],['Password','Make a new password of 8 to 32 letters and numbers, with at least one of each. You can also use - and _. The user name stays admin.',[51,52]])];
/* ---------- model. Scale: 1 unit = 30 mm. Seen from the front: x to the right, y up, z towards you. The pan axis is x = z = 0 and the tilt axis is 189.8 mm above the underside.
   Sizes from the dimension drawing on p. 62; places of the parts from the drawings on p. 7 to 11 and Sony's product pictures.
   L turns millimetres into units and H turns a height in millimetres into y. ---------- */
const A=Math.PI,L=m=>m/30,AX=189.8,H=m=>m/30-4.35,lerp=(a,b,t)=>a+(b-a)*t;
/* value from a table of [position, value] */
const tab=(t,x)=>{if(x<=t[0][0])return t[0][1];for(let i=1;i<t.length;i++)if(x<=t[i][0])return lerp(t[i-1][1],t[i][1],(x-t[i-1][0])/(t[i][0]-t[i-1][0]));return t[t.length-1][1]};
function build(k){
 const T=k.T,add=k.put,P=k.part,M=(c,r,m=.1,o={})=>k.mat(c,{roughness:r,metalness:m,...o});
 const BODY=M('#101112',.58),DARK=M('#090a0b',.74),SAT=M('#2a2c2f',.46,.25),RUB=M('#141516',.92,0),BLK=M('#08090a',.5),HOLE=M('#020203',.95,0),SIL=M('#c3c4c0',.3,.8),DSIL=M('#777a7a',.4,.75),GOLD=M('#d6b257',.3,.9),WHT=M('#e8eae8',.55,0),SEAM=M('#070808',.85),LAB=M('#b4b7b8',.55,.2);
 const base=k.group(null,0,0,0),pan=k.group(null,0,0,0),tilt=k.group(pan,0,H(AX),0),t0=k.group(tilt,0,-H(AX),0);
 /* rounded outline from corner points [x, y, radius], in units */
 const rs=(pts,C=T.Shape)=>{const s=new C,n=pts.length,V=i=>new T.Vector2(pts[(i+n)%n][0],pts[(i+n)%n][1]);for(let i=0;i<n;i++){const p=V(i),a=V(i-1),b=V(i+1),r=Math.min(pts[i][2]||0,p.distanceTo(a)*.48,p.distanceTo(b)*.48),u=p.clone().add(a.clone().sub(p).setLength(r)),v=p.clone().add(b.clone().sub(p).setLength(r));r?0:(u.copy(p),v.copy(p));i?s.lineTo(u.x,u.y):s.moveTo(u.x,u.y);if(r)s.quadraticCurveTo(p.x,p.y,v.x,v.y)}s.closePath();return s};
 /* surface through rows of points in mm [x, height, z]; skip(i,j) leaves a cell open; nv tells which way is out */
 const grid=(rows,m,par,nv,skip)=>{const pos=[],idx=[],n=rows[0].length;rows.forEach(r=>r.forEach(p=>pos.push(L(p[0]),H(p[1]),L(p[2]))));for(let i=0;i<rows.length-1;i++)for(let j=0;j<n-1;j++){if(skip?.(i,j))continue;const a=i*n+j;idx.push(a,a+1,a+n,a+1,a+n+1,a+n)}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();
  const N=g.attributes.normal;let q=0;for(let i=0;i<N.count;i++){const d=nv(pos[i*3],pos[i*3+1],pos[i*3+2]);q+=N.getX(i)*d[0]+N.getY(i)*d[1]+N.getZ(i)*d[2]}if(q<0){for(let i=0;i<idx.length;i+=3){const t=idx[i];idx[i]=idx[i+1];idx[i+1]=t}g.setIndex(idx);g.computeVertexNormals()}
  /* every surface is the same left and right, so on the centre line it looks straight ahead */
  {const n=g.attributes.normal;for(let i=0;i<n.count;i++)if(Math.abs(pos[i*3])<1e-4){const y=n.getY(i),z=n.getZ(i),l=Math.hypot(y,z);if(l>.1)n.setXYZ(i,0,y/l,z/l)}}
  const o=k.mesh(g,m.clone());o.material.side=T.DoubleSide;par.add(o);return o};
 const outw=(x,y,z)=>[x,0,z],upw=()=>[0,1,0];
 /* turned about the pan axis: [radius mm, height mm] */
 const turn=(pr,m,par,nv=outw,seg=144)=>grid(pr.map(([r,h])=>[...Array(seg+1)].map((_,i)=>{const a=i/seg*2*A;return [Math.sin(a)*r,h,Math.cos(a)*r]})),m,par,nv);
 const F=(p,s)=>k.face(p,s,0,0,0),at=(f,o,x,h,z)=>add(f,o,L(x),H(h),L(z)),txt=(s,h,c,al)=>k.text(s,{h:L(h),color:c||'#d9dcdc',align:al});
 const scr=(r=.055,m=SAT)=>{const g=new T.Group;g.add(k.cyl(r,.025,m,{seg:20,top:r*.85}));for(const a of[0,A/2]){const b=k.box(r*1.2,r*.26,.006,HOLE);b.rotation.z=a+.4;add(g,b,0,0,.026)}return g};
 const hole=(r,o=1.35)=>{const g=new T.Group;g.add(k.cyl(r*.98,.008,HOLE));g.add(k.ring(r*o,r,.016,DSIL));return g};


 /* ===== base, p. 62: circle of 198 mm in front, box with the connectors behind ===== */
 const ZR=h=>134.7-.0625*h,plan=(d,h)=>{const p=[],r=99-d,w=89-d,a0=Math.asin(w/r),z0=-Math.cos(a0)*r,zr=-ZR(h),c=4;/* from the right side over the front to the left side, then round the back */
  for(let i=0;i<=100;i++){const a=lerp(A-a0,-A+a0,i/100);p.push([Math.sin(a)*r,Math.cos(a)*r])}
  for(let i=1;i<=22;i++)p.push([-w,lerp(z0,zr+c,i/22)]);for(let i=1;i<=6;i++){const a=i/6*A/2;p.push([-w+c-Math.cos(a)*c,zr+c-Math.sin(a)*c])}
  for(let i=1;i<=12;i++)p.push([lerp(-w+c,w-c,i/12),zr]);for(let i=1;i<=6;i++){const a=i/6*A/2;p.push([w-c+Math.sin(a)*c,zr+c-Math.cos(a)*c])}for(let i=1;i<=22;i++)p.push([w,lerp(zr+c,z0,i/22)]);return p};
 const top=z=>tab([[-74.5,87.8],[-71,86.6],[-68,84],[-57,69.5],[-51,61.5],[-46,57.2],[-40,55.8],[-34,55.6]],z),rise=z=>(top(z)-55.6)/32.2;
 grid([[1,0],[0,1],[.2,15],[.5,30],[.6,44.7]].map(([d,h])=>plan(d,h).map(([x,z])=>[x,h,z])),BODY,base,outw);
 {const P0=plan(.6,45),g=[P0.map(([x,z])=>[x,44.7,z])],ins=(d,dz)=>P0.map(([x,z],j)=>{const q=rise(z),h=top(z)-lerp(dz[0],dz[1],q),[X,Z]=plan(.6+lerp(d[0],d[1],q),h)[j];return [X,h,Z]});g.push(ins([4.4,3.4],[2,20]),ins([4.7,6.8],[1.2,4]),ins([5.2,8.3],[.3,1.1]));grid(g,BODY,base,outw);
  const e=ins([5.4,10],[0,0]),ri=z=>tab([[-46,100.8],[-34,90]],z),inn=e.map(([x,h,z])=>{const r=Math.hypot(x,z),q=Math.min(r,ri(z));return [x/r*q,h,z/r*q]});grid([g[3],e],BODY,base,(x,y,z)=>[x,3,z]);grid([e,...[.3,.6,1].map(t=>e.map((p,j)=>p.map((v,c)=>lerp(v,inn[j][c],t))))],BODY,base,upw);
  grid([inn,inn.map(([x,h,z])=>[x,55.4,z])],DARK,base,(x,y,z)=>[-x,0,-z]);grid([inn,inn.map(p=>p.map(v=>v*.7))].map(r=>r.map(([x,h,z])=>[x,55.4,z])),DARK,base,upw);
  /* edge line round the base, p. 62 */
  const s0=plan(.5,45);grid([s0.map(([x,z])=>[x,44.6,z]),s0.map(([x,z])=>[x,45.1,z])],SEAM,base,outw)}
turn([[84,55.5],[84,58]],SEAM,base);
 {const g=new T.ShapeGeometry(k.shape(plan(2.4,0).slice(0,-1).map(([x,z])=>[L(x),L(z)])));g.rotateX(A/2);add(base,k.mesh(g,DARK),0,H(.2),0)}
 /* lids that stick out over and under the connectors, side drawing p. 62 */
 const strip=(pts,x)=>{const m=k.ext(rs(pts.map(([z,h,r])=>[-L(z),H(h),L(r||0)])),L(2*x),BODY,.01);m.rotation.y=A/2;return add(base,m,-L(x),0,0)};
 strip([[-126,86.1],[-126,87.7],[-136,87.7,1.4],[-138,86.1]],78);for(const x of[-78,78]){const m=k.ext(rs([[126,80.2],[126,87.6],[135,87.6],[138,82],[138,80.2]].map(([z,h])=>[L(z),H(h),L(1)])),L(2.4),BODY,.006);m.rotation.y=A/2;add(base,m,L(x-1.2),0,0)}strip([[-130,.3],[-130,4.6],[-138,4.6,.6],[-138,.3]],76);
 const bb=F(base,'bottom');
 /* front window, bent round the front: 107 x 11.6 mm */
 const RW=h=>99-tab([[0,.2],[15,.2],[30,.5],[45,.6]],h)+.25,cur=(o,x,h,up=0)=>{const r=RW(h),a=Math.asin(x/r),g=k.group(base,Math.sin(a)*L(r+up),H(h),Math.cos(a)*L(r+up));g.rotation.y=a;g.add(o);return g};
 {const W=53.4,hh=5.8,c=18.5,rows=[];for(let i=0;i<=72;i++){const x=-W*Math.cos(i/72*A),e=Math.max(0,Math.abs(x)-(W-hh)),y=Math.sqrt(Math.max(0,hh*hh-e*e));rows.push([-1,-.5,0,.5,1].map(f=>{const h=c+f*y,r=RW(h);return [x,h,Math.sqrt(r*r-x*x)]}))}
  const g=new T.Group;base.add(g);grid(rows,M('#060708',.16,.35),g,()=>[0,0,1]);P('irfront',g,{zoom:7,n:[.45,0,.9],at:[L(46),H(18.5),L(87.8)]})}
 const lamp=c=>{const g=new T.Group;g.add(k.ring(.062,.04,.012,BLK));g.add(k.cyl(.04,.014,k.mat(c,{emissive:c,emissiveIntensity:.8,roughness:.3})));return g};
 P('power',cur(lamp('#3bd16f'),-26,20.7,.2),{zoom:6});cur(txt('POWER',2.3),-26,16,.2);P('network',cur(lamp('#3bd16f'),26,20.7,.2),{zoom:6});cur(txt('NETWORK',2.3),26,16,.2);
 const irm=()=>{const s=new T.Group;s.add(k.rbox(L(3.2),L(3.2),.006,.01,WHT,0));add(s,k.text('IR',{h:L(1.8),color:'#101112'}),0,0,.01);return s};;cur(irm(),-46.5,18.5,.2);cur(irm(),46.5,18.5,.2);
 {const g=new T.Group;g.add(k.rbox(L(30.8),L(12),L(1),L(1),SAT,.008));add(g,k.frame(L(30.4),L(11.6),.012,L(.6),L(.7),LAB),0,0,L(1));add(g,k.text('4K',{h:L(7.2),color:'#dfe2e2'}),0,0,L(1)+.014);cur(g,0,36.4,-.6);P('plate',g,{zoom:7,at:[0,0,L(1)]})}

 /* ===== turning part, p. 62: round foot, and a shell with a cheek on each side and a wall behind ===== */
 turn([[88.7,57.6],[88.7,64.6],[88.2,65.2]],BODY,pan);turn([[88.7,57.6],[60,57.6]],DARK,pan,()=>[0,-1,0]);turn([[88.2,65.2],[86,69.5],[78.2,86.4],[77.2,87.4]],BODY,pan,(x,y,z)=>[x,1,z]);
 turn([[77.2,87.4],[75.5,87.8],[70,90],[64,94.5],[59,99],[56.5,100.2],[.1,100.2]],BODY,pan,upw);turn([[27,100.35],[26.4,100.35]],SEAM,pan,upw);
 {const g=k.group(pan,0,H(77),L(82.9));g.rotation.x=-.43;add(g,k.rbox(L(44),L(10),L(.8),L(.8),LAB,.006));add(g,k.rbox(L(42),L(8.2),.01,L(.6),SAT,0),0,0,L(.8));P('plate',g,{zoom:7,at:[0,0,L(1)]})}
 const R0=h=>tab([[65,93.7],[82.7,99.5],[120,99.6],[160,99.4],[190,99],[205,98.2],[214,97.4],[226,95.8],[234,94.6],[241,93],[245,91.8],[247,91]],h),zf=h=>tab([[65,45],[80,59],[83,60.6],[150,60.6],[162,60.3],[175,59.5],[185,58.6],[193,57.6],[204,55.2],[214,52],[224,46.5],[232,40],[238,34],[243,26.5],[246,19.5],[247,14]],h),
  ht=z=>tab([[-99,230],[-95,231],[-64,238.6],[-34,244.6],[-3,247],[15,247]],z);
 for(const s of[-1,1]){const n=70,hs=[65,68,75,80,82.7,85,100,120,140,155,165,175,185,193,200,206,211,216,221,226,230,234,237,240,242,244,245,246,247].map(h=>(h-65)/182);
  const th=(t,h)=>{const a=Math.acos(zf(h)/R0(h));return a+(A-a)*t},pt=(t,h)=>[s*Math.sin(th(t,h))*R0(h),h,Math.cos(th(t,h))*R0(h)],
   Ht=t=>{let h=247;for(let i=0;i<4;i++)h=ht(pt(t,h)[2]);return h},ts=[...Array(n+1)].map((_,i)=>(i/n)**1.25);
  grid(hs.map(u=>ts.map(t=>pt(t,65+(Ht(t)-65)*u))),BODY,pan,outw);
  /* front of the cheek: a narrow flat edge and a slope to the inside */
  const f3=h=>{const[x,,z]=pt(0,h);return[[x,h,z],[x-s*2,h-.2,z+.4],[x-s*9,h-.6*Math.max(0,(h-225)/22),z+.4],[s*54.7,h-3*Math.max(0,(h-215)/32),z-24]]};
  {const r=hs.map(u=>f3(65+182*u));grid(r.map(q=>[q[0],q[1]]),BODY,pan,()=>[0,0,1]);grid(r.map(q=>[q[1],q[2]]),BODY,pan,()=>[0,0,1]);grid(r.map(q=>[q[2],q[3]]),BODY,pan,()=>[-s,0,1])}
  /* top, inside and the wall behind */
  const qs=ts.map(t=>{const p=pt(t,Ht(t)),x=Math.abs(p[0]);if(t==0)return f3(247)[3];return p[2]>-75.8?[s*54.7,p[1]-3,Math.min(-10,Math.max(-72.5,p[2]))]:[s*Math.min(54.7,x*.955),p[1]-3,p[2]*.955]});
  const os=ts.map(t=>pt(t,Ht(t)));grid([0,.12,.25,.5,.88,1].map(f=>os.map((p,j)=>{const q=qs[j],a=[lerp(p[0],q[0],f),lerp(p[1],q[1],f)+(f>0&&f<1?.9:0),lerp(p[2],q[2],f)],c=f3(247),v=Math.max(0,1-j/9);/* the first line follows the front of the cheek */if(!v)return a;const b=f<=.25?c[0].map((n,i)=>lerp(n,c[2][i],f/.25)):c[2].map((n,i)=>lerp(n,c[3][i],(f-.25)/.75));return a.map((n,i)=>lerp(n,b[i],v))})),BODY,pan,upw);
  const ii=[...Array(31)].map((_,i)=>i/30),hi=z=>ht(z)-3;grid(hs.map(u=>ii.map(t=>{const h0=65+182*u,z=lerp(f3(h0)[3][2],-72.5,t);return[s*54.7,65+(Math.min(f3(247)[3][1],hi(z))-65)*u,z]})),DARK,pan,()=>[-s,0,0]);
  const bk=qs.filter(q=>q[2]<-72.51);bk.unshift([s*54.7,bk[0][1],-72.5]);grid([65,150,1].map(h=>bk.map(q=>[q[0],h==1?q[1]:h,q[2]])),DARK,pan,()=>[0,0,1]);
  grid([ts.map(t=>pt(t,65)),ts.map(t=>{const p=pt(t,65);return[p[0]*.8,65,p[2]*.8]})],DARK,pan,()=>[0,-1,0]);
  /* small oval in the slope below the cheek, side drawing p. 62 */
  {const h=73,r=R0(h)+.15,z=-44,x=Math.sqrt(r*r-z*z),g=k.group(pan,s*L(x),H(h),L(z));g.rotation.y=s*(A/2+Math.asin(44/r));const o=k.rbox(L(12),L(10),.014,L(4.8),SEAM,0);o.rotation.x=.32;g.add(o)}}
 /* three slots in the wall behind the lens, front drawing p. 62 */
 for(const[z,ry]of[[-90.4,0],[-99.8,A]])for(const y of[426.5,440,454]){const o=k.rbox(L(16.2),L(4.8),.012,L(.6),HOLE,0);o.rotation.y=ry;add(pan,o,0,H((664-y)/1.975),L(z))}
 add(pan,k.rbox(L(12.2),L(12.7),L(9),L(1),BODY,.01),L(47.6),H(106.5),L(-20));
 {const g=k.group(pan,-L(69),H(ht(0)-1.7),0);g.rotation.x=-A/2;const m=new T.Group;m.rotation.y=.08;m.add(k.rbox(L(16),L(10),L(1.1),L(1.6),M('#060708',.16,.35),.004));g.add(m);P('irfront',g,{zoom:7,at:[0,0,L(1)]})}

 /* ===== camera head, tilts about x ===== */
 {const hd=new T.Group;t0.add(hd);
  const sec=(z,t,b,w,rt,rb)=>{const p=[],n=8,c=[[w-rt,t-rt,rt,A/2],[-w+rt,t-rt,rt,A],[-w+rb,b+rb,rb,A*1.5],[w-rb,b+rb,rb,2*A]];p.push([0,t,z]);for(const[x,y,r,a]of[[-w+rt,t-rt,rt,A/2],[-w+rb,b+rb,rb,A],[w-rb,b+rb,rb,A*1.5],[w-rt,t-rt,rt,2*A]])for(let i=0;i<=n;i++){const q=a+i/n*A/2;p.push([x+Math.cos(q)*r,y+Math.sin(q)*r,z])}p.push([0,t,z]);return p};
  const S=[[76.6,236.2,125.2,50,11,9],[76,237.8,124.2,51,12,10],[74.5,243.2,123.6,51.5,12,10],[72.6,250.6,123.5,51.6,12,10],[71.2,256.0,123.5,51.6,12,10],[69.6,257.8,123.5,51.6,12,10],[66,258.4,123.5,51.6,12,10],[54.8,258.6,123.5,51.6,12,10],[54.6,258.3,123.8,51.3,12,10],[54.2,258.3,123.8,51.3,12,10],[54,258.6,123.5,51.6,12,10],[10,258.6,123.5,51.6,12,10],[-55,258.6,123.5,51.6,12,10],[-59,257.6,123.8,51.6,12,10],[-63,254.0,129,51.6,12,10],[-70,246.2,147,50.4,12,10],[-77,236.6,155,43,12,10],[-79,232.2,158,38,12,10]].map(a=>sec(...a));
  grid(S,BODY,hd,(x,y,z)=>[x,y-H(AX),z*.2]);for(const[q,d]of[[S[0],1],[S[S.length-1],-1]]){const c=[0,185,q[0][2]];grid([q,q.map(()=>c)],BODY,hd,()=>[0,0,d])}
  for(const s of[-1,1]){const g=k.rbox(L(39),L(32),L(2.6),L(4),BODY,.012);g.rotation.y=s*A/2;add(hd,g,s*L(51.5),H(156),L(60))}
  P('head',hd,{zoom:10,at:[L(20),H(258.6),L(-10)],n:[0,.9,.4]})}
 const ft=F(t0,'left');
 {const g=new T.Group;at(ft,g,0,AX,0);const z=m=>L(m),pr=(p,m)=>{const q=new T.LatheGeometry(p.map(([r,y])=>new T.Vector2(L(r),L(y))),96);q.rotateX(A/2);const o=k.mesh(q,m.clone());o.material.side=T.DoubleSide;g.add(o);return o};
  pr([[49.6,76],[49.6,92.6],[48.8,94.4],[47.4,95],[44.4,95],[43.6,94.2]],SAT);pr([[43.6,94.2],[43.2,92.4],[42.6,91.6],[35.4,91.2],[34.8,90.6]],DARK);pr([[34.8,90.6],[34.4,88.6],[33.2,88.2],[32.4,87.4]],SAT);
  pr([[32.4,87.4],[31.8,85],[29.6,84.4],[29,82.6],[27,82],[25.8,80.6],[25.6,77]],BLK);for(let i=0;i<4;i++)add(g,k.ring(L(48.2-.1*i),L(47.9-.1*i),L(.3),BLK),0,0,z(94.9));
  /* the notches in the ring, front drawing p. 62 */
  for(const a of[.95,2.2,4.08,5.33])for(let i=0;i<5;i++){const q=a+i*.075-.15,b=k.box(L(2),L(2.6),L(.8),SAT);b.rotation.z=q;add(g,b,Math.cos(q)*L(33.8),Math.sin(q)*L(33.8),z(88.4))}
  add(g,k.cyl(L(25.8),L(1),BLK),0,0,z(72));
  const gl=new T.Mesh(new T.SphereGeometry(L(40),48,24,0,2*A,0,.7),new T.MeshPhysicalMaterial({color:'#010304',roughness:.12,metalness:0,clearcoat:.5,reflectivity:.35}));gl.rotation.x=A/2;add(g,gl,0,0,z(82-40));
  for(const[r,c,d]of[[17,'#123c3a',78.6],[11,'#1d4a2c',80.8],[5,'#06080a',82]]){const o=k.cyl(L(r),.004,k.mat(c,{roughness:.12,metalness:.5,transparent:true,opacity:.4}));add(g,o,0,0,z(d))}
  P('lens',g,{zoom:9,at:[L(30),L(30),z(95)]})}
 /* tally lamps: the front one folds over the top edge */
 const TL=()=>k.mat('#e8eae8',{roughness:.35});let tf=TL(),tb=TL();
 {const g=new T.Group;t0.add(g);const w=z=>z>73?12.6:11.4,rows=[[78.4,245.6,10.4],[77.4,250.2,11],[76,254.8,11.9],[74.2,258.4,12.5],[72.6,259.8,12.7],[69,260.0,12.4],[56,259.8,11.2],[46,258.4,10.6]].map(([z,h,x])=>[-1,-.96,0,.96,1].map((f,i)=>[f*x,h-(i%4?0:1.4),z-(i%4?0:z>74?1.4:0)]));
  grid(rows,tf,g,(x,y,z)=>[0,1,.6]);P('tally',g,{zoom:7,at:[0,H(259.4),L(74)],n:[0,.6,.8]});tf=g.children[0].material}
 {const g=k.group(t0,0,H(250),L(-66.6));g.rotation.set(0,A,0);const q=k.group(g,0,0,0);q.rotation.x=-.69;q.add(k.rbox(L(6),L(7),L(.5),L(.8),BLK,.004));const m=add(q,k.rbox(L(4),L(5),L(.9),L(.5),tb,.004));P('tallyrear',g,{zoom:7,n:[0,.6,-.8]});tb=m.material}

 /* ===== back, p. 8 to 10. px, py are positions in that drawing ===== */
 const br=new T.Group;{const f=k.group(base,0,H(0),-L(134.7));f.rotation.y=A;br.rotation.x=-.0624;f.add(br)}
 const X=px=>(px-763.5)/6.89,Y=py=>(900-py)/6.89,R=(o,px,py,z=0)=>add(br,o,L(X(px)),L(Y(py)),L(z)),w=v=>L(v/6.89);
 {const s=rs([[156,893,3],[156,583,2],[212,356,3],[1315,356,3],[1371,583,2],[1371,893,3]].map(([x,y,r])=>[L(X(x)),L(Y(y)),L(r)]));add(br,k.ext(s,.02,DARK,.006),0,0,L(-.35))}
 {const s=rs([[222,352,1],[228,314,2],[1299,314,2],[1305,352,1]].map(([x,y,r])=>[L(X(x)),L(Y(y)),L(r)]));add(br,k.ext(s,.02,DARK,.006),0,0,L(-.35))}
 /* box round a connector: thin silver line, with a silver strip for the name on top */
 const box=(x0,y0,x1,y1,cut,names,h=2.3)=>{const cx=(x0+x1)/2,cy=(y0+y1)/2;R(k.frame(w(x1-x0),w(y1-y0),L(.35),.006,L(1),LAB),cx,cy,.5);R(k.rbox(w(x1-x0-4),w(cut-y0-3),.006,L(.8),LAB,0),cx,(y0+cut)/2,.5);for(const[s,x,y,q]of names)R(txt(s,q||h,'#17181a'),x,y||(y0+cut)/2,.8)};
 const op=(q,o)=>k.ext(rs(q.map(([x,y])=>[w(x),-w(y)])),o||.012,HOLE,0);
 /* cord clamper */
 {const g=new T.Group;add(g,k.rbox(w(39),w(136),L(2.2),.02,WHT,.008));for(const y of[-56,56])add(g,k.rbox(w(39),w(22),L(5),.015,WHT,.008),0,w(y));add(g,k.rbox(w(39),w(136),L(1.2),.02,WHT,.006),0,0,L(4.6));R(g,348.5,377,.4);P('clamper',g,{zoom:6,at:[0,0,L(6)]})}
 box(539,309,668,433,345,[['IR SELECT',603,0,2.5]]);
 {const g=new T.Group;g.add(k.rbox(w(66),w(28),.012,.01,HOLE,0));add(g,k.rbox(w(24),w(23),.06,.01,SAT,.008),w(17),0,.005);for(const x of[12,17,22])add(g,k.box(w(2),w(20),.004,HOLE),w(x),0,.066);R(g,603,409,.5);['1','2','3'].forEach((t,i)=>R(txt(t,2.7),571+i*32,370,.75));P('irselect',g,{zoom:6})}
 {const g=new T.Group;g.add(k.rbox(w(96),w(69),.02,.03,M('#0c0b0d',.12,.4),.004));g.add(k.frame(w(101),w(74),.012,.014,.035,SEAM));R(g,745,387,.5);R(irm(),744,329,.5);P('irrear',g,{zoom:6})}
 {const g=hole(w(9),1.5);R(g,841,396,.4);P('reset',g,{zoom:6})}
 box(880,309,1090,433,345,[['CAMERA SETUP',985,0,2.6]]);
 {const g=new T.Group;g.add(k.rbox(w(182),w(74),.04,.008,BLK,.003));add(g,k.rbox(w(166),w(12),.02,.006,SAT,0),0,w(23),.04);for(let i=0;i<8;i++){const x=-70+i*20.6;add(g,k.box(w(12),w(25),.004,HOLE),w(x),w(-1),.041);add(g,k.box(w(11),w(12),.035,WHT),w(x),w(-7),.041);add(g,k.text(String(i+1),{h:w(11)}),w(x),w(-27),.046)}const t=k.text('ON',{h:w(9)});t.rotation.z=A/2;add(g,t,w(-84),w(3),.046);R(g,985,389,.4);P('setup',g,{zoom:5})}
 {const g=new T.Group;g.add(k.cyl(w(48),.05,SIL,{top:w(46)}));add(g,k.ring(w(25),w(22),.02,DSIL),0,0,.05);add(g,scr(w(22),SIL),0,0,.05);R(g,1188,365,.4);P('ground',g,{zoom:6});const q=new T.Group;for(const[x,y,a,b,r]of[[0,.055,.01,.09,0],[0,.008,.12,.01,0],[-.065,-.025,.01,.07,-.35],[-.012,-.025,.01,.07,-.35],[.042,-.025,.01,.07,-.35]]){const m=k.box(a,b,.003,WHT);m.rotation.z=r;add(q,m,x,y)}R(q,1268,362,.5)}
 box(204,440,316,608,501,[['SYSTEM\nSELECT',260,0,2.3]]);
 {const g=new T.Group;g.add(k.cyl(w(40),.03,M('#26292b',.5,.1)));g.add(k.ring(w(42),w(39),.036,SAT));g.add(k.cyl(w(20),.05,WHT));for(const a of[0,A/2]){const b=k.box(w(25),w(6),.004,BLK);b.rotation.z=a;add(g,b,0,0,.05)}add(g,k.mesh(new T.ShapeGeometry(k.shape([[-w(6),w(9)],[0,w(17)],[w(6),w(9)]])),BLK),0,0,.055);for(let i=0;i<16;i++){const a=i/16*2*A,t=k.text('0123456789ABCDEF'[i],{h:w(8),color:'#eef4f7'});add(g,t,Math.sin(a)*w(30),Math.cos(a)*w(30),.034);t.rotation.z=-a}R(g,260,554,.4);P('system',g,{zoom:5})}
 box(339,440,697,608,476,[['IN',389,0,2.5],['VISCA RS-422',508,0,2.5],['OUT',640,0,2.5]]);
 /* an RJ-45 jack: wide opening with the latch on top, two windows beside it and eight contacts below */
 const jack=(W,V)=>{const g=new T.Group;g.add(k.rbox(w(W),w(V),.06,.01,SIL,.004));add(g,op([[-50,-37],[-17,-37],[-17,-46],[17,-46],[17,-37],[50,-37],[50,38],[-50,38]]),0,0,.06);for(let i=0;i<8;i++)add(g,k.box(w(4),w(32),.01,GOLD),w(-29+i*8.3),w(-20),.073);return g};
 for(const[id,x]of[['viscain',421.5],['viscaout',615.5]]){const g=jack(140,116);for(const s of[-1,1])add(g,k.box(w(32),w(13),.012,DSIL),w(s*42),w(33),.06);R(g,x,541,.45);P(id,g,{zoom:5,at:[0,0,.07]})}
 box(906,440,1069,608,476,[['LAN',1012,0,2.6]]);{const s=new T.Group;for(const[x,y]of[[0,.03],[-.06,-.035],[.06,-.035]])add(s,k.box(.042,.032,.003,BLK),x,y);add(s,k.box(.14,.008,.003,BLK));R(s,958,458,.8)}
 {const g=jack(138,116);for(const[x,c]of[[-42,'#c9b23a'],[42,'#2fa860']])add(g,k.box(w(32),w(13),.012,k.mat(c,{roughness:.4})),w(x),w(33),.06);R(g,987,541,.45);P('lan',g,{zoom:5,at:[0,0,.07]})}
 const sw=(on,x,y)=>{const g=new T.Group;g.add(k.rbox(w(55),w(28),.012,.01,HOLE,0));add(g,k.rbox(w(21),w(23),.06,.01,SAT,.008),w(on?-9:9),0,.005);for(const q of[-5,0,5])add(g,k.box(w(2),w(20),.004,HOLE),w((on?-9:9)+q),0,.066);R(g,x,y,.5);return g};
 box(783,492,884,608,527,[['OSD',835,0,2.6]]);{R(txt('ON',2.1),811,545,.75);R(txt('OFF',2.1),857,545,.75);P('osd',sw(true,833,575),{zoom:6})}
 /* line from the OSD switch to HDMI OUT and MONITOR OUT */
 {const ln=(x0,y0,x1,y1)=>R(k.box(w(Math.abs(x1-x0)+4),w(Math.abs(y1-y0)+4),.003,LAB),(x0+x1)/2,(y0+y1)/2,.55);ln(740,567,774,567);ln(740,567,740,624);ln(300,624,740,624);ln(300,624,300,648);ln(579,624,579,648)}
 {const g=new T.Group;g.add(k.ring(w(35),w(24),.09,M('#141516',.5,.1)));g.add(k.cyl(w(25),.008,HOLE));g.add(k.ring(w(13),w(6.5),.07,SIL));g.add(k.cyl(w(6),.03,HOLE));R(g,1237,541,.4);P('dcin',g,{zoom:6});R(txt('12V',2.8),1167,437,.5);const s=new T.Group;add(s,k.box(w(32),.01,.003,WHT),0,.014);for(const x of[-12,0,12])add(s,k.box(w(8),.01,.003,WHT),w(x),-.012);R(s,1124,439,.5);
  const q=new T.Group;for(const x of[-28,28]){const d=k.frame(w(15),w(15),.01,.003,.002,WHT);d.rotation.z=A/4;add(q,d,w(x));add(q,k.box(w(7),.008,.003,WHT),w(x));if(x>0)add(q,k.box(.008,w(7),.003,WHT),w(x))}add(q,k.box(w(36),.008,.003,WHT));add(q,k.ring(w(10),w(7),.004,WHT));add(q,k.cyl(w(4),.005,WHT));R(q,1147,466,.5);R(k.box(w(38),.01,.003,WHT),1219,453,.5);R(k.box(.01,w(37),.003,WHT),1237,471,.5)}
 box(179,658,421,872,692,[['HDMI OUT',298,0,2.6]]);
 {const g=new T.Group;g.add(k.ring(w(32),w(27),.014,LAB));g.add(scr(w(26),M('#1a1b1d',.4,.5)));R(g,300,735,.55);P('hdmiscrew',g,{zoom:6});R(k.box(w(20),w(30),.006,HOLE),235,730,.5);R(scr(w(23),SAT),397,730,.55)}
 {const g=new T.Group,q=[[-8.6,3.5],[8.6,3.5],[8.6,-.7],[6.4,-3.5],[-6.4,-3.5],[-8.6,-.7]],o=rs(q.map(([x,y])=>[L(x),L(y),.02]));o.holes.push(rs(q.map(([x,y])=>[L(x*.89),L(y*.74),.01]).reverse(),T.Path));g.add(k.ext(o,.05,DSIL,.006));add(g,k.box(L(14.4),L(4.2),.01,HOLE));add(g,k.box(L(12),L(1.1),.04,SAT),0,L(.3),.01);R(g,300.5,807,.4);P('hdmi',g,{zoom:6})}
 const bnc=()=>{const g=new T.Group;g.add(k.cyl(.215,.03,DSIL,{seg:6}));g.add(k.ring(.19,.14,.3,SIL));add(g,k.ring(.205,.14,.05,SIL),0,0,.03);g.add(k.cyl(.14,.1,HOLE));g.add(k.ring(.075,.048,.26,WHT));g.add(k.cyl(.018,.25,GOLD));for(const s of[-1,1]){const p=k.cyl(.026,.05,SIL,{seg:12});p.rotation.y=s*A/2;add(g,p,s*.18,0,.22)}return g};

 box(438,658,720,872,718,[['MONITOR OUT',581,677,2.6],['SDI 1',502,704,2.4],['SDI 2',653,704,2.4]]);box(745,658,1027,872,718,[['LINE OUT',885,677,2.6],['SDI 1',809,704,2.4],['SDI 2',960,704,2.4]]);box(1035,658,1196,872,720,[['EXT SYNC IN',1115,690,2.4]]);
 for(const[id,x]of[['monitor',503],['monitor',656],['line',809],['line',962],['sync',1117]]){const g=bnc();R(g,x,795,.4);P(id,g,{zoom:6,at:[0,0,.3]});R(scr(w(22),SAT),x+56,762,.55)}
 box(1206,703,1327,872,766,[['TERMI-\nNATION',1268,0,2.3]]);{R(txt('ON',2.1),1244,783,.75);R(txt('OFF',2.1),1290,783,.75);P('term',sw(true,1267,813),{zoom:6})}

 /* ===== underside, p. 62; the front is at the top of that drawing ===== */
 const U=(o,px,py,z=0)=>add(bb,o,L((px-1423)/1.975),L((605-py)/1.975),-H(0)+z);
 for(const[x,z]of[[-51,51],[51,51],[-49,-98],[49,-98]]){const g=new T.Group;g.add(k.cyl(L(12),L(2),RUB));add(g,k.ring(L(9.7),L(5),L(3),RUB),0,0,L(2));U(g,1423+x*1.975,605-z*1.975);P('feet',g,{zoom:10,at:[L(8),0,L(5)]});const m=scr(L(3),DSIL);U(m,1423+x*1.975,605-z*1.975,L(2.2));P('m3',m,{zoom:10})}
 for(const y of[545,660]){const g=hole(L(3.1),1.35);U(g,1423,y);P('tripod',g,{zoom:10})}
 for(const[x,y]of[[1302,480],[1544,480],[1270,803],[1576,803]])U(hole(L(3),1.35),x,y);
 U(k.frame(L(23),L(35),.012,L(1),L(7),SAT),1572,618.5);U(k.rbox(L(14),L(25),.008,L(2.5),HOLE,0),1572,618.5);
 {const g=new T.Group;g.add(k.rbox(L(90),L(45),.006,L(2),M('#9da1a2',.6,.1),0));U(g,1423,724.5);P('label',g,{zoom:10})}

 /* ===== infrared remote control, p. 11, 56 x 26 x 210 mm (p. 60). Drawn 48 mm wide here and scaled up ===== */
 const RM=k.group(null,L(178),H(5),L(165)),q=(x,y)=>[(x-610.5)/5.02,(1039-y)/5.02];RM.rotation.set(-.12,-.2,0);RM.scale.set(56/48,210/174.7,56/48);const RD=22.3;
 {const o=(d,m,z0,z1,b)=>{const W=24-d,t=174.7-d,s=new T.Shape;s.moveTo(L(-W),L(16));s.lineTo(L(-W),L(t-6));s.quadraticCurveTo(L(-W),L(t),L(-W+6),L(t));s.lineTo(L(W-6),L(t));s.quadraticCurveTo(L(W),L(t),L(W),L(t-6));s.lineTo(L(W),L(16));s.bezierCurveTo(L(W),L(5+d),L(12),L(d),0,L(d));s.bezierCurveTo(L(-12),L(d),L(-W),L(5+d),L(-W),L(16));return add(RM,k.ext(s,L(z1-z0),m,b),0,0,L(z0))};o(0,BODY,0,RD-1.6,.03);o(3.1,M('#26282b',.6,.15),RD-2,RD,.012);
  add(RM,k.rbox(L(30),L(4.2),L(14),L(1.4),M('#140a10',.12,.3),.01),0,L(172.3),L(4))}
 const Q=(o,x,y,z=0)=>{const[a,c]=q(x,y);return add(RM,o,L(a),L(c),L(RD)+z)},QT=(s,x,y,h=1.7,c)=>Q(txt(s,h,c),x,y,.02),GR=M('#7d8385',.55,.05),rr=(W,V,r,m,d,b=.006)=>{const s=new T.Shape,x=W/2-r-b,y=V/2-r-b;s.absarc(x,y,r,0,A/2,false);s.absarc(-x,y,r,A/2,A,false);s.absarc(-x,-y,r,A,A*1.5,false);s.absarc(x,-y,r,A*1.5,A*2,false);return k.ext(s,d,m,b)},pil=(W,V)=>rr(L(W/5.02),L(V/5.02),L(V/5.02)/2-.007,GR,.064);
 const B=(id,x,y,o,x0={})=>{const g=new T.Group;g.add(o);Q(g,x,y,['r-pt','r-home','r-zoom'].includes(id)?.045:0);P(id,g,{press:1,zoom:6.5,at:[0,0,.08],...x0});return g};
 QT('POWER',673,205);B('r-power',681,231,k.cyl(L(3),.07,M('#3f9e63',.45,0)));Q(k.ring(L(3.8),L(3.4),.012,SAT),681,231);
 QT('CAMERA SELECT',632,274);[583,632,682].forEach((x,i)=>{const g=B('r-cam',x,298,pil(37,15));add(g,k.text(String(i+1),{h:L(1.7),color:'#111'}),0,0,.075)});
 QT('FOCUS',610,332);QT('AUTO',539,344);QT('MANUAL',681,344);QT('FAR',587,355);QT('NEAR',634,355);Q(k.box(L(9.6),.006,.003,WHT),610,344,.01);[539,587,634,681].forEach(x=>B('r-focus',x,372,k.cyl(L(2.4),.07,GR)));
 QT('DATA SCREEN',543,396);B('r-data',540,411,pil(37,15));QT('BACK LIGHT',682,396);B('r-back',681,411,pil(37,15));
 for(const y of[457,597])Q(k.box(L(41),.006,.003,SEAM),610,y,.008);
 QT('STD',561,465);QT('REV',610,465);[[561,488],[610,488],[660,488],[561,528],[610,528],[660,528]].forEach(([x,y],i)=>{const g=B('r-pos',x,y,k.cyl(L(3.1),.07,GR));add(g,k.text(String(i+1),{h:L(2.6),color:'#111'}),0,0,.075)});
 QT('PRESET',561,552);QT('RESET',660,552);QT('POSITION',610,571);B('r-preset',561,571,k.cyl(L(2.4),.07,GR));B('r-reset',660,571,k.cyl(L(2.4),.07,GR));
 QT('PAN-TILT',610,607);{const g=new T.Group;g.add(k.rbox(L(26.2),L(18.6),.03,L(9),SEAM,.01));Q(g,611,661);const e=(sx,sy,a0,a1)=>{const s=new T.Shape,pt=(r,a)=>[L(Math.cos(a)*12.4*r+Math.sign(Math.cos(a))*0),L(Math.sin(a)*8.6*r)],n=12;for(let i=0;i<=n;i++){const[x,y]=pt(1,a0+(a1-a0)*i/n);i?s.lineTo(x,y):s.moveTo(x,y)}for(let i=n;i>=0;i--){const[x,y]=pt(.62,a0+(a1-a0)*i/n);s.lineTo(x,y)}return k.ext(s,.06,GR,.008)};
  [[A/2,0,1],[0,1,0],[-A/2,0,-1],[A,-1,0]].forEach(([a,x,y])=>{const g=B('r-pt',611,661,e(0,0,a-.62,a+.62),{at:[L(x*10),L(y*7),.08]}),m=k.mesh(new T.ShapeGeometry(k.shape([[-.035,0],[0,.04],[.035,0],[.012,0],[.012,-.035],[-.012,-.035],[-.012,0]])),BLK);m.rotation.z=a-A/2;add(g,m,L(x*10),L(y*7),.075)})}
 {const g=B('r-home',611,661,rr(L(12.4),L(6.6),L(3.3)-.007,GR,.074));add(g,k.text('HOME',{h:L(1.7),color:'#111'}),0,0,.09)}
 QT('PAN-TILT\nRESET',686,697,1.6);B('r-ptreset',682,716,pil(37,15));
 QT('SLOW • ZOOM • FAST',609,736,1.9);for(const x of[576,645])Q(k.rbox(L(9.8),L(20.6),.02,L(4.7),SEAM,.006),x,794);
 for(const[x,s]of[[576,0],[645,1]])for(const[y,l]of[[770,'T'],[819,'W']]){const g=B('r-zoom',x,y,s?k.cyl(L(4.1),.07,GR):rr(L(8),L(7),L(2.8),GR,.064));add(g,k.text(l,{h:L(3.4),color:'#111'}),0,0,.08);if(s)add(g,k.cyl(L(.45),.02,GR),0,L(l=='T'?3.4:-3.4),.065)}
 QT('L/R\nDIRECTION SET',542,851,1.6);B('r-lr',536,868,pil(31,12));


 /* the menu copy moves the model: pan, tilt and the tally lamps */
 k.screens.push(s=>{pan.rotation.y=-(s.pan||0)*A/180;tilt.rotation.x=-(s.tilt||0)*A/180;const f=(m,on,e)=>{m.color.set(on?'#ff2b22':'#e8eae8').convertSRGBToLinear();m.emissive.set(e)};f(tf,s.tally,s.tally>1?'#ff2a20':s.tally?'#8a1010':'#000000');f(tb,s.tally,s.tally?'#d02018':'#000000')});
}
const url='https://www.adorama.com/col/productManuals/SOBRCX1000.pdf',img=n=>'https://www.adorama.com/images/Large/sobrcx1000'+n+'.jpg';
Guide({title:'Sony BRC-X1000',maker:'Sony',intro:'A 4K camera with a large 1.0-type sensor and a built-in 12× zoom lens, that pans and tilts by itself. You control it with the small infrared remote and a menu in the picture, or with a remote controller. Click any part to see what it does.',example:'preset',
 manual:{name:'BRC-X1000 Operating Instructions (PDF)',url,date:'Sony, document C-455-100-12(1), software version 2.00',note:'The dealer Adorama hosts this copy of Sony\'s manual. The same manual covers the BRC-H800, which has HD only, and one connector each for MONITOR OUT and LINE OUT. This guide is about the BRC-X1000. Sony\'s product pictures were used only to check the shape of the 3D model.'},
 groups:[{id:'front',n:'Front and head',zoom:10},{id:'conn',n:'Rear panel',zoom:7},{id:'base',n:'Underside',zoom:11},{id:'remote',n:'Infrared remote control',zoom:8}],
 views:{three:{n:'Overview',az:-28,el:14,d:27,t:[2.6,-.2,.6]},front:{n:'Front',az:0,el:2,d:24,t:[0,0,0]},rear:{n:'Rear',az:180,el:3,d:24,t:[0,0,0]},panel:{n:'Rear panel',az:180,el:3,d:13,t:[0,-2.8,-4]},left:{n:'Left side',az:-90,el:3,d:25,t:[0,0,-.7]},right:{n:'Right side',az:90,el:3,d:25,t:[0,0,-.7]},top:{n:'Top',az:0,el:80,d:25},under:{n:'Underside',az:0,el:-75,d:23},rem:{n:'Remote control',az:-11,el:6,d:14,t:[5.9,-.5,5.5]}},
 center:[0,0,0],floor:H(-5)-.02,dist:27,controls,build,start:{n:'Pick a control',what:'Drag to turn the camera. Click a button, connector or lamp to read what it does, or start with the buttons below the model. Press the arrows on the remote further down, and this model pans and tilts too.'},
 tasks:[
 {n:'Make the picture brighter or darker with gain',say:'raise gain, lower gain, less gain, more gain, too dark, noisy, versterking',steps:['Press DATA SCREEN on the remote and open EXPOSURE with HOME.','Set MODE to GAIN Pri, and the camera sets iris and shutter. With MANUAL you set them all.','Move down to GAIN. The right arrow raises it and the picture gets brighter. The left arrow lowers it.'],c:['r-data','r-pt'],go:G('EXPOSURE','GAIN'),p:31},
 {n:'Set the iris by hand',say:'aperture, depth of field, diafragma, f-stop, brighter, darker',steps:['Open EXPOSURE in the menu.','Set MODE to IRIS Pri. The camera then sets gain and shutter. With MANUAL you set them all.','Move to IRIS and choose a value from F2.8, fully open, to F11.'],c:['r-data'],go:G('EXPOSURE','IRIS'),p:[31,32]},
 {n:'Set the shutter speed by hand',say:'shutter, motion blur, sluitertijd, flicker',steps:['Open EXPOSURE in the menu.','Set MODE to SHUTTER Pri.','Move to SPEED and choose a value.'],go:G('EXPOSURE','SPEED'),p:[31,32]},
 {n:'Use the ND filter in bright light',say:'nd, neutral density, grey filter, sun, too bright, grijsfilter',steps:['Open PICTURE/OPTICAL FILTER in the menu.','Set ND FILTER to 1/4, 1/16 or 1/64. 1/64 is the darkest.','Set it to OFF when it gets darker.'],go:G('PICTURE/OPTICAL FILTER','ND FILTER'),p:38},
 {n:'Set the white balance on something white',say:'awb, colours look wrong, colour temperature, witbalans, one push',steps:['Open COLOR in the menu and set WHITE BALANCE MODE to ONE PUSH.','Let the camera look at something large and white. Close the menu to move, and open it again.','Press HOME.'],c:['r-home'],go:G('COLOR','WHITE BALANCE MODE'),p:33},
 {n:'Fix a dark face in front of a window',say:'backlight, against the light, silhouette, tegenlicht, too dark',steps:['Press BACK LIGHT on the remote.','Press it again to turn it off.','Nothing happens? Set EXPOSURE > MODE to something other than MANUAL.'],c:['r-back'],go:'act:backlight',p:47},
 {n:'Turn and zoom the camera',say:'pan, tilt, move, zoom in, zoom out, draaien',steps:['Close the menu if it is open.','Press an arrow button. A short press is a small move. Hold it for a large one.','Press T to zoom in and W to zoom out. The left pair is slow, the right pair is fast.','Press HOME to look straight ahead again.'],c:['r-pt','r-zoom','r-home'],go:'act:move',p:[45,46]},
 {n:'Save a camera position and go back to it',say:'preset, store shot, recall shot, positie opslaan',steps:['Press PAN-TILT RESET.','Set the position, zoom and focus.','Hold PRESET and press 1 to 6.','Press that number to go back to it. Hold RESET and press the number to erase it.'],c:['r-preset','r-pos','r-reset'],go:'act:save',p:48},
 {n:'Record a camera move and play it again',say:'ptz trace, repeat movement, record pan tilt, beweging opnemen',steps:['Set SYSTEM > PRESET MODE to TRACE and close the menu.','Turn the camera to the start position. Hold PRESET and press 1 to 6. The recording starts.','Pan, tilt or zoom, for up to 180 seconds.','Hold PRESET and press the same number to stop.','Press the number once to go to the start, and again to play.'],c:['r-preset','r-pos'],go:'act:trace',p:49},
 {n:'Focus by hand',say:'manual focus, blurry, not sharp, scherpstellen',steps:['Press MANUAL under FOCUS on the remote.','Press FAR for something farther away, or NEAR for something closer.','Press AUTO to let the camera focus again.'],c:['r-focus'],go:'act:manual',p:47},
 {n:'Change the video format',say:'resolution, 4k, 1080p, 50 hz, frame rate, no picture, beeldformaat',steps:['Turn the camera off.','Turn SYSTEM SELECT on the back to the format you want, with a Phillips screwdriver.','Turn the camera on. For 4K over SDI, connect both cables.'],c:['system','line'],go:'act:ss',p:[10,63]},
 {n:'Remove the menu from the picture',say:'osd off, clean feed, text in picture, hide menu, menu in beeld',steps:['Press DATA SCREEN until the menu closes.','Set the OSD switch on the back to OFF, and the menu never shows on any output.','Or take the picture from LINE OUT, which never has the menu.'],c:['osd','line'],go:'act:osd',p:[9,10,31]},
 {n:'Turn the picture over for a ceiling mount',say:'upside down, flip image, invert, ondersteboven',steps:['Open SYSTEM in the menu and set IMG FLIP to ON. This erases all positions and recorded movements.','Turn the camera off and on again.','Now save your positions.'],c:['m3'],go:G('SYSTEM','IMG FLIP'),p:[16,40]},
 {n:'Change the brightness of the tally lamp',say:'tally off, on air light, red light, tally lamp uit',steps:['Open SYSTEM in the menu.','Set TALLY MODE to HIGH, LOW or OFF. OFF also turns the lamp at the back off.'],c:['tally','tallyrear'],go:G('SYSTEM','TALLY MODE'),p:41}],
 menus:{frame:'menu.html',title:'Remote control and on-screen menu',intro:'This is a working copy of the remote and of the menu that the camera shows in the picture. Move the camera, save positions, record a movement, and go through all 13 menu pages with the choices and factory values from the manual.',tabs},
 modelNote:'Size and outline of the camera follow the dimension drawing on page 62, and the size of the remote is from page 60. The places of the parts follow the drawings on pages 7 to 11 and Sony\'s product pictures. No maker logos are shown.',
 unsure:['The back of the turning part and of the head. No drawing or picture shows them. That there is a wall with three slots behind the lens comes from the front drawing and a picture.','How far back the small block below the lens stands. Only the front drawing and pictures show it.','The recess and four small holes on the underside. Sony draws them but does not describe them.','The colours of the infrared remote control.','How deep the lens front is, and the contacts inside the connectors.'],
 gaps:['The black camera is shown. Product pictures also show a white one.',
 'The ceiling brackets, the wire rope and the HDMI cable plate are not on the model.',
 'The upper nameplate is empty here, because we do not show maker logos.',
 'The web browser menu is listed as text. The manual shows almost no pictures of it.',
 'The manual draws most menu pages for one choice only. For other choices we show the same page without the items that the manual says are not there.',
 'The manual gives no factory value for the pan and tilt limits, the profile number and the trace number, and no values for the picture profiles. Those stay empty.',
 'The manual does not say how the pan and tilt limits read when the camera hangs upside down. The copy counts them from the camera itself.',
 'Page 32 says that POINT POSITION cannot be lower than GAIN. The copy follows that, although GAIN LIMIT may be meant.',
 'The manual does not say if a left limit may pass a right one. The copy does not allow it.',
 'The picture in the copy is our own test picture. The speeds are not the real ones.'],
 sources:[['black, front',''],['black, upside down','_1'],['black, three-quarter front','_2'],['white, three-quarter front','w'],['white, upside down','w_1']].map(([n,i])=>({n:'Sony product picture, '+n+' (hosted by Adorama)',url:img(i)}))});
}

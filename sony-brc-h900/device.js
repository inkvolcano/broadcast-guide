/* Sony BRC-H900. Source: Operating Instructions, © 2012 Sony. Printed page = PDF page. */
{
/* links to a setting by name, so they keep working when menus.js changes */
const G=(t,n)=>{const i=n?MENU[t].i.findIndex(i=>i.n==n):0;if(i<0)throw Error('No item '+n);return t+'|'+i},CAM={m:['cam']},CRD={m:['cards']};
const controls=[
/* front and head */
{id:'head',n:'Camera head',g:'front',what:'The part that tilts. The image sensors and the zoom lens are inside.',spec:[['Pan','170° to each side'],['Tilt','90° up and 30° down'],['Speed','0.22 to 60° per second, for pan and for tilt'],['Image sensors','Three 1/2-type CMOS, about 2.07 million pixels used of 3.01 million'],['Weight','About 5 kg for the whole camera']],warn:'Do not hold the camera by the head when you carry it, and do not turn the head by hand.',p:[57,81],k:'ptz movement cmos',go:G('PAN TILT','PAN'),try:[['Move the camera','move']]},
{id:'lens',n:'Zoom lens',g:'front',what:'The built-in lens. You cannot change it.',spec:[['Optical zoom','14×'],['Focal length','5.8 to 81.2 mm, like 31.4 to 439 mm on a 35 mm camera'],['Iris','F1.9 to F16'],['Filter thread','77 mm. You cannot use wide or tele converters'],['Closest subject','800 mm']],warn:'Do not touch the lens area or the ring around it while the camera has power.',p:[18,81],k:'zoom iris 14x focus filter',go:G('FOCUS','MODE'),try:[['Zoom in','zoom']]},
{id:'tally',n:'Tally lamp, front',g:'front',what:'Lights up red when a controller says that this camera is on air or selected.',pos:[['TALLY MODE: HIGH','Bright'],['LOW','Dim. This is the factory setting'],['OFF','Never lights up']],p:[18,41],k:'on air program light led red',go:G('SYSTEM','TALLY MODE'),try:[['Turn the tally on','tally']]},
{id:'tallyrear',n:'Tally lamp, back',g:'front',what:'The same signal for people behind the camera. Its brightness is always the same.',pos:[['Blinks about every 0.7 seconds','The fan is too slow or has stopped. Turn the camera off and ask your Sony dealer']],p:[18,41,73],k:'on air light led fan warning flashing',go:G('SYSTEM','TALLY MODE'),try:[['Turn the tally on','tally']]},
{id:'power',n:'POWER lamp',label:'POWER',g:'front',what:'On when the camera has power from its adapter.',pos:[['Flashes green','The camera receives a command from the infrared remote'],['Goes out, and STANDBY lights','The camera is turned off with a remote']],p:[18,49],k:'led status light',try:[['Turn it off and on','power']]},
{id:'standby',n:'STANDBY lamp',label:'STANDBY',g:'front',what:'On when the camera is turned off with a remote.',pos:[['Flashes','The camera lost its position, for example because someone turned the head by hand. Press PAN-TILT RESET']],p:[18,46,73],k:'led status light off blinking',try:[['Turn it off and on','power']]},
{id:'irfront',n:'Infrared sensors, front and top',g:'front',what:'Receive the infrared remote control. There is one at each end of the front window and one on top of the left cheek.',use:'The sensor on top is for a camera that hangs upside down. It works when SYSTEM > IMG FLIP is ON.',p:18,k:'ir remote receiver sensor',go:G('SYSTEM','IR RECEIVE')},
{id:'plate',n:'Nameplates',label:'HD',g:'front',what:'Two plates that you can pull out and turn upside down, so that they read correctly when the camera hangs from a ceiling.',use:'The upper plate has the maker\'s name, which we left out.',p:[18,60],k:'logo badge'},
{id:'vent',n:'Air slot',g:'conn',what:'A slot in the back of the turning part. The camera has a fan inside.',warn:'If the fan stops, the menu shows FAN STOP! and the back tally lamp blinks. Turn the camera off and ask your Sony dealer.',p:[18,73],k:'cooling fan ventilation heat'},
/* rear */
{id:'rs422',n:'VISCA RS-422 connector',label:'VISCA RS-422',g:'conn',what:'Connects a remote controller over a long cable, or the next camera.',spec:[['Connector','9 screw terminals on a supplied plug, for wires of AWG 28 to 18'],['Distance','Up to about 1.2 km'],['Cameras in a chain','Up to 7'],['Pins 1 and 2','RXD OUT− and RXD OUT+'],['Pins 3 and 4','TXD OUT− and TXD OUT+'],['Pin 5','Ground'],['Pins 6 and 7','RXD IN− and RXD IN+'],['Pins 8 and 9','TXD IN− and TXD IN+']],use:'Set switch 3 of the upper BOTTOM switch to ON for RS-422.',warn:'Do not connect RS-422 and RS-232C at the same time. The camera may then not work properly.',p:[18,65,67,86,89,90],k:'serial control rm-br300 joystick controller daisy chain terminal'},
{id:'irselect',n:'IR SELECT switch',label:'IR SELECT',g:'conn',what:'Gives this camera a number for the infrared remote.',pos:[['1, 2 or 3','The camera listens when you press the same number under CAMERA SELECT']],p:[18,46],k:'camera number id several cameras',try:[['Try it','cam']]},
{id:'term',n:'75-ohm termination switch',label:'75Ω OFF ON',g:'conn',what:'Ends the sync line in this camera.',pos:[['ON','This camera is the last one on the sync line, or nothing is connected to EXT SYNC IN'],['OFF','This camera is in the middle of a line of cameras']],p:[18,71,72],k:'genlock sync 75 ohm'},
{id:'irrear',n:'Infrared sensor, rear',g:'conn',what:'A sensor for the infrared remote, for when you stand behind the camera.',use:'It does not work when SYSTEM > IMG FLIP is ON.',p:19,k:'ir remote receiver'},
{id:'hdsd',n:'HD/SD select switch',label:'HD SD',g:'conn',what:'Chooses the signal on SDI OUT.',pos:[['HD','HD-SDI'],['SD','SD-SDI']],use:'Set it before you turn the camera on.',p:[19,68,69],k:'sdi output format'},
{id:'rgb',n:'RGB/COMPONENT connector',label:'RGB/COMPONENT',g:'conn',what:'Analog HD video out, as YPbPr or RGB.',spec:[['Connector','D-sub, 15 pins'],['Pins 1, 2, 3','Pr, Y, Pb, or R, G, B'],['Pin 13','HD sync'],['Pin 14','Tri-level sync or bi-level VD'],['Pins 4 to 8, 10, 11','Ground'],['Pins 9, 12, 15','Not used']],p:[19,42,81,86],k:'video output analog monitor vga',go:G('VIDEO OUT','FORMAT')},
{id:'viscain',n:'VISCA RS-232C IN connector',label:'IN VISCA RS-232',g:'conn',what:'Connects the RM-BR300 controller or a computer, or the OUT connector of the camera before this one.',spec:[['Connector','Mini DIN, 8 pins'],['Speed','9600 or 38400 bps, set with a BOTTOM switch'],['Pin 1, 2','DTR IN, DSR IN'],['Pin 3, 5','TXD IN, RXD IN'],['Pin 4, 6','Ground'],['Pin 7','Infrared signal out, when that BOTTOM switch is ON'],['Pin 8','Not used']],p:[19,65,66,86],k:'serial control rm-br300 joystick controller computer'},
{id:'viscaout',n:'VISCA RS-232C OUT connector',label:'RS-232 OUT',g:'conn',what:'Goes to the IN connector of the next camera, when one controller works several cameras.',spec:[['Connector','Mini DIN, 8 pins'],['Pin 1, 2','DTR OUT, DSR OUT'],['Pin 3, 5','TXD OUT, RXD OUT'],['Pin 4, 6','Ground'],['Pin 7, 8','Not used']],p:[19,66,86],k:'serial control daisy chain'},
{id:'sync',n:'EXT SYNC IN connector',label:'EXT SYNC IN',g:'conn',what:'Takes a sync signal, so that several cameras run in step.',use:'Choose with SYNC MASTER which output follows it, and set the 75-ohm switch.',p:[19,41,71],k:'genlock reference black burst tri-level',go:G('SYSTEM','SYNC MASTER')},
{id:'video',n:'VIDEO connector',label:'VIDEO',g:'conn',what:'Composite video out, in SD.',spec:[['Connector','BNC'],['Level','1 Vp-p, 75 ohm']],p:[19,68,81],k:'composite cvbs sd output',go:G('VIDEO OUT','IMG SIZE')},
{id:'svideo',n:'S VIDEO connector',label:'S VIDEO',g:'conn',what:'S-Video out, in SD.',spec:[['Connector','Mini DIN, 4 pins']],p:[19,68,81],k:'y/c sd output',go:G('VIDEO OUT','IMG SIZE')},
{id:'sdi',n:'SDI OUT connector',label:'SDI OUT',g:'conn',what:'Digital video out, as HD-SDI or SD-SDI. The switch above it chooses.',spec:[['Connector','BNC'],['HD','SMPTE 292'],['SD','SMPTE 259M']],p:[19,68,69,81],k:'video output bnc hd-sdi sd-sdi switcher recorder'},
{id:'dcin',n:'DC IN 12V connector',label:'DC IN 12V',g:'conn',what:'Takes the plug of the supplied power adapter.',spec:[['Voltage','12 V DC (10.8 to 13.2 V)'],['Power','28.8 W at most, without a card'],['Connector','JEITA type 4']],p:[19,64,81],k:'power supply dc mains adapter'},
{id:'cordscrew',n:'Screw for the DC cord holder',g:'conn',what:'Here you fix the supplied holder for the power cord, so that the plug cannot slip out.',use:'Take this screw out, put the holder over the cord, and fix it with the same screw (M3 × 6).',warn:'Only use a screw of this size, or you may damage the inside of the camera.',p:[64,65],k:'cable strain relief clamp lock'},
{id:'slot',n:'Card slot',g:'conn',what:'For one optional card. From the factory there is a cover on it.',pos:[['BRBK-HSD2','Extra HD-SDI or SD-SDI outputs'],['BRBK-SA1','Extra analog SD outputs'],['BRBK-SF1','Optical fibre to a BRU-SF10 unit, up to 2 km away']],use:'Loosen the two screws, take the cover off, slide the card in all the way and tighten its two screws. Click "Option cards" at the top of the page to see the cards.',p:[19,27,28,56,69],k:'interface board option expansion fibre'},
/* underside */
{id:'dip1',n:'BOTTOM switches, first block',label:'1 2 3 4',g:'base',what:'Four small switches for the video format and the controller connection.',pos:[['1 OFF, 2 OFF','1080/59.94i'],['1 ON, 2 OFF','1080/50i'],['1 OFF, 2 ON','720/59.94p'],['1 ON, 2 ON','720/50p'],['3 ON','VISCA over RS-422'],['3 OFF','VISCA over RS-232C'],['4 ON','38400 bps'],['4 OFF','9600 bps']],use:'Set them before you turn the camera on.',p:[19,20],k:'dip switch resolution frame rate format baud rate',try:[['Try another format','ss']]},
{id:'dip2',n:'BOTTOM switches, second block',label:'1 2 3 4',g:'base',what:'Four small switches for the camera address and the infrared output.',pos:[['1, 2, 3 all OFF','Address 0. The RM-BR300 gives the addresses itself'],['ON OFF OFF','Address 1'],['OFF ON OFF','Address 2'],['ON ON OFF','Address 3'],['OFF OFF ON','Address 4'],['ON OFF ON','Address 5'],['OFF ON ON','Address 6'],['ON ON ON','Address 7'],['4 ON','The infrared signal also goes out on pin 7 of VISCA RS-232C IN'],['4 OFF','No infrared signal out']],use:'Set the address before you turn the camera on. Switch 4 works right away.',p:[19,20,86],k:'dip switch visca address camera number sircs infrared output'},
{id:'m3',n:'Ceiling bracket holes',g:'base',what:'Four holes for the supplied ceiling bracket. The feet are screwed in them, so take those off first.',spec:[['Screws','M3 × 8, supplied'],['Distance','102 mm at the front, 98 mm at the back, 149 mm from front to back']],use:'Turn on SYSTEM > IMG FLIP before you hang the camera.',warn:'Only use the supplied screws. Others may damage the camera.',p:[19,58,83],k:'ceiling mount hang upside down screw',go:G('SYSTEM','IMG FLIP')},
{id:'tripod',n:'Tripod holes',g:'base',what:'Two holes for a tripod on a flat floor.',spec:[['Screw','1/4-20 UNC'],['Length','4.5 to 7 mm'],['Distance','58 mm']],warn:'Do not use these holes to hang the camera from a ceiling or put it on a high shelf.',p:[19,57,83]},
{id:'feet',n:'Feet',g:'base',what:'The four feet the camera stands on.',use:'Put the camera on a flat surface. It must lean less than 15°. For a ceiling mount, loosen the screws and take the feet off.',p:[19,57,58]},
/* remote */
{id:'r-power',n:'POWER button',label:'POWER',g:'remote',what:'Turns the camera on or off, when it is connected to the mains.',p:[21,45],k:'on off standby',try:[['Press it','power']]},
{id:'r-cam',n:'CAMERA SELECT buttons',label:'CAMERA SELECT 1, 2, 3',g:'remote',what:'Choose which camera listens to this remote. The button lights up each time you use the remote.',use:'Press the number that is set with IR SELECT on the back of the camera. Cameras with the same number all react.',p:[20,46],k:'several cameras id number',try:[['Show them','cam']]},
{id:'r-focus',n:'FOCUS buttons',label:'AUTO, FAR, NEAR, MANUAL',g:'remote',what:'Set the focus.',pos:[['AUTO','The camera focuses on what is in the centre'],['MANUAL','You focus with FAR and NEAR'],['FAR','Focuses farther away'],['NEAR','Focuses closer']],p:[20,47],k:'sharp blurry',go:G('FOCUS','MODE'),try:[['Press MANUAL','manual'],['Press AUTO','auto']]},
{id:'r-data',n:'DATA SCREEN button',label:'DATA SCREEN',g:'remote',what:'Opens the menu. Press it again to go back, and once more to close it.',warn:'You cannot move or zoom the camera while the menu is open.',p:[21,30],k:'menu osd settings',try:[['Open the menu','menu']]},
{id:'r-back',n:'BACK LIGHT button',label:'BACK LIGHT',g:'remote',what:'Makes a subject brighter that has a light behind it. Press it again to turn it off.',use:'It only works when EXPOSURE > MODE is FULL AUTO or BACK LIGHT.',p:[21,47],k:'dark face window silhouette',go:G('EXPOSURE','MODE'),try:[['Press it','backlight']]},
{id:'r-pos',n:'POSITION buttons 1 to 6',label:'1 to 6',g:'remote',what:'Go to a saved position.',pos:[['Press 1 to 6','Goes to that position'],['1 with L/R DIRECTION SET','STD: normal direction'],['2 with L/R DIRECTION SET','REV: reversed direction']],use:'The camera has 16 positions, but this remote reaches only 6. The RM-BR300 controller reaches them all.',p:[21,46,48],k:'preset recall shot memory',go:G('SYSTEM','PRESET MODE'),try:[['Save a position','save']]},
{id:'r-preset',n:'PRESET button',label:'PRESET',g:'remote',what:'Hold it and press 1 to 6 to save the position, zoom, focus and picture settings.',use:'Position 1 is also what the camera uses when it starts.',p:[21,48],k:'store save shot memory',try:[['Hold it','save']]},
{id:'r-reset',n:'RESET button',label:'RESET',g:'remote',what:'Hold it and press 1 to 6 to erase that position.',use:'Settings that share one memory for all positions stay. The list is on page 79 of the manual.',p:[21,48,79],k:'clear delete preset',try:[['Hold it','clear']]},
{id:'r-pt',n:'PAN-TILT arrow buttons',label:'PAN-TILT',g:'remote',what:'Turn the camera. In the menu, up and down choose an item, and left and right change its value.',p:[21,30,45],k:'move turn direction joystick cursor',try:[['Move the camera','move']]},
{id:'r-home',n:'HOME button',label:'HOME',g:'remote',what:'Makes the camera look straight ahead. In the menu it opens or confirms an item.',p:[21,30,33],k:'enter centre front ok',try:[['Press it','home']]},
{id:'r-ptreset',n:'PAN-TILT RESET button',label:'PAN-TILT RESET',g:'remote',what:'Lets the camera find its zero position again.',use:'Press it after someone turned the head by hand, or when the STANDBY lamp flashes.',p:[21,46],k:'calibrate stuck',try:[['Press it','ptreset']]},
{id:'r-zoom',n:'ZOOM buttons',label:'SLOW, FAST: T, W',g:'remote',what:'Zoom in and out.',pos:[['T','Zooms in'],['W','Zooms out'],['SLOW, on the left','Slowly'],['FAST, on the right','Quickly']],p:[21,46],k:'closer wider telephoto wide',try:[['Zoom in','zoom']]},
{id:'r-lr',n:'L/R DIRECTION SET button',label:'L/R DIRECTION SET',g:'remote',what:'Hold it and press 2 (REV) to reverse the left and right arrows. Hold it and press 1 (STD) to go back to normal.',use:'Only the remote remembers this, so do it on each remote you use.',p:[21,45,46],k:'wrong direction mirror invert',try:[['Hold it','rev']]},
...[
/* option cards */
{id:'sfcard',n:'BRBK-SF1 HD Optical Multiplex Card',label:'BRBK-SF1',g:'sf',what:'Connects the camera to a BRU-SF10 unit with one optical fibre cable, up to 2 km away. Video, sound, sync, control and the power command go over it.',use:'With this card the VISCA connectors on the camera do not work. Connect the controller to the BRU-SF10.',p:[27,69,70],k:'fiber glass long distance'},
{id:'sfaudio',n:'AUDIO IN jacks',label:'AUDIO IN R, L',g:'sf',what:'Two phono jacks for stereo sound. It comes out of AUDIO OUT on the BRU-SF10.',warn:'Only for line level. A microphone needs an amplifier in between.',p:27,k:'sound rca cinch'},
{id:'sfopt',n:'Optical connector',label:'BRU',g:'sf',what:'For the CCFC-S200 optical fibre cable to the BRU-SF10.',warn:'Keep the dust cap on when no cable is connected. Do not bend the cable tighter than a radius of 40 mm.',p:[27,69,70],k:'fibre lc cable'},
{id:'hsdcard',n:'BRBK-HSD2 HD/SD-SDI Output Card',label:'BRBK-HSD2',g:'hsd',what:'Adds three SDI outputs. All give HD-SDI, or all give SD-SDI.',p:[27,43],k:'extra outputs sdi',go:G('SD-SDI','IMG SIZE')},
{id:'hsdmon',n:'MONITOR connector',label:'MONITOR',g:'hsd',what:'SDI out for the operator. The menu always shows here when you open it.',spec:[['Connector','BNC'],['Signals','HD-SDI (SMPTE 292) or SD-SDI (SMPTE 259M)']],p:27,k:'bnc sdi output'},
{id:'hsdsdi',n:'SDI OUT 1 and 2 connectors',label:'SDI OUT 1, 2',g:'hsd',what:'SDI out for the switcher or recorder. The switch next to them can keep the menu out of the picture.',spec:[['Connectors','Two BNC'],['Signals','HD-SDI (SMPTE 292) or SD-SDI (SMPTE 259M)']],p:27,k:'bnc sdi output clean'},
{id:'hsdsw',n:'Panel switch',label:'HD ON, HD OFF, SD',g:'hsd',what:'Chooses HD or SD, and if the menu shows on SDI OUT 1 and 2.',pos:[['Left, HD ON','HD-SDI. The menu shows on all three outputs'],['Middle, HD OFF','HD-SDI. The menu shows on MONITOR only'],['Right, SD','SD-SDI. The menu shows on all three outputs']],use:'Set it before you turn the camera on.',warn:'Do not push it hard with a screwdriver.',p:27,k:'data mix clean feed menu',go:G('SD-SDI','IMG SIZE')},
{id:'sacard',n:'BRBK-SA1 Analog SD Output Card',label:'BRBK-SA1',g:'sa',what:'Adds three analog SD outputs. The menu shows on all of them when you open it.',p:[28,44],k:'extra outputs analog',go:G('SD','D-SUB OUTPUT1')},
{id:'savideo',n:'VIDEO connector',label:'VIDEO',g:'sa',what:'Composite video out.',spec:[['Connector','BNC']],p:28,k:'cvbs composite',go:G('SD','IMG SIZE')},
{id:'sasv',n:'S-VIDEO connector',label:'S-VIDEO',g:'sa',what:'S-Video out.',spec:[['Connector','Mini DIN, 4 pins']],p:28,k:'y/c',go:G('SD','IMG SIZE')},
{id:'sargb',n:'RGB/SYNC connector',label:'RGB/SYNC',g:'sa',what:'Component, RGB, composite or S-Video out. You choose it in the SD menu.',spec:[['Connector','D-sub, 9 pins']],p:[28,44],k:'component ycbcr d-sub',go:G('SD','D-SUB OUTPUT1')}
].map(c=>({...c,...CRD}))
].map(c=>c.m?c:{...c,...CAM});
const how=(n,what,p,x={})=>({n,what,p,...x}),pg=t=>({n:t,what:'On-screen menu. '+MENU[t].w,p:MENU[t].p,items:MENU[t].i.map((i,x)=>i.n?{n:i.n,at:'On-screen menu, '+t,what:i.w,p:i.p,go:t+'|'+x,opts:optText(i)}:0).filter(Boolean)});
const tabs=[
{n:'How to',items:[
 how('Turn the camera on','Connect the supplied adapter. The POWER lamp lights, the camera turns by itself and stops at position 1. Then turn on the other equipment. With an RM-BR300, turn the camera on first, or the controller does not find it.',[45,49],{go:'act:power'}),
 how('Put batteries in the remote','It takes two AA (R6) batteries, manganese or alkaline. They are not in the box.',21,{k:'battery'}),
 how('Work several cameras with one remote','Set IR SELECT on the back of each camera to 1, 2 or 3. On the remote, press the same number under CAMERA SELECT.',46,{go:'act:cam'}),
 how('Reverse left and right','Hold L/R DIRECTION SET and press 2 (REV). To go back, hold it and press 1 (STD). Do it on each remote.',[45,46],{go:'act:rev'}),
 how('Keep your settings after a restart','Save them in position 1. The camera starts with the settings of position 1. Saving there takes about 2 seconds longer.',[48,79],{go:'act:save'}),
 how('Limit how far the camera turns','Open PAN TILT. Under LIMIT, set PAN or TILT to ON and choose the angles. Do this before you save positions.',39,{go:G('PAN TILT','PAN')}),
 how('Hang the camera on a ceiling','Turn on SYSTEM > IMG FLIP. Take off the feet and use the supplied brackets, screws and wire rope. Let a professional do it. The fixing must be able to hold 60 kg. Turn the nameplates over, and check it at least once a year.',[57,58,59,60],{go:G('SYSTEM','IMG FLIP')}),
 how('Put in an option card','Loosen the two screws of the slot cover and take it off. Slide the card along the guides until it stops. Tighten the two screws on the card.',56,{go:'act:card',k:'brbk-hsd2 brbk-sa1 brbk-sf1'}),
 how('Give a picture without the menu to the switcher','The outputs of the camera itself show the menu when it is open. With a BRBK-HSD2 card and its switch in the middle (HD, OFF), the menu shows on MONITOR only, not on SDI OUT 1 and 2.',27,{k:'clean feed program osd'}),
 how('Connect an RM-BR300 with the short cable','Use the RS-232C cable that comes with it, from VISCA RS-232C on the controller to VISCA RS-232C IN. Set switch 3 of the first BOTTOM block to OFF, and the switch under the controller to RS-232C too.',[20,65],{k:'joystick controller'}),
 how('Connect an RM-BR300 over a long distance','Make a cable for VISCA RS-422, up to 1.2 km, with the screw plugs that come with the camera and controller. Set switch 3 of the first BOTTOM block to ON, and the controller to RS-422 too.',[20,65,89,90],{k:'joystick controller'}),
 how('Give up to 7 cameras an address','Leave the address of all cameras at 0. Turn on the cameras and the RM-BR300. Hold RESET on it and press POWER. It numbers the cameras in the order of the cables.',[49,50],{k:'visca several cameras rm-br300'}),
 how('Set the maximum speed on the RM-BR300','Hold SHIFT and press PAN-TILT RESET for more than a second. Then press CAMERA 1 to 7: 3.5, 6.4, 11, 18.3, 29, 43 or 60° per second.',[50,51],{k:'joystick slow'}),
 how('Set the speed to a saved position on the RM-BR300','Hold the POSITION button for more than a second. Then press CAMERA 1 to 7: 1, 2.2, 4.8, 11, 23.3, 43 or 60° per second. 60 is the factory setting.',55,{k:'preset recall speed'}),
 how('Synchronise the camera','Connect the sync signal to EXT SYNC IN. With one camera, set the 75-ohm switch to ON. Choose SYNC MASTER and line up the picture with HPHASE.',[41,71],{go:G('SYSTEM','HPHASE'),k:'genlock'}),
 how('Synchronise several cameras','Up to 7 cameras can share the sync line. Set the 75-ohm switch to ON on the last camera only.',[18,72],{k:'genlock termination'}),
 how('Adjust the focus over the whole zoom range','Use FB ADJUST in the FOCUS menu, with a test chart at about 3 m.',38,{go:G('FOCUS','FB ADJUST'),k:'flange back not sharp zoomed out'})]},
{n:'Problems',what:'What Sony says to check, and the messages in the picture.',p:[73,74,75],items:[
 how('Please restart system!','You changed IMG FLIP. Turn the camera off and on.',73,{go:G('SYSTEM','IMG FLIP')}),
 how('FAN STOP! or CAUTION COOLING FAN STOPPED!','Turn the camera off and ask your Sony dealer.',73),
 how('PRESET (xx) OUT OF RANGE','The camera stands outside the limits of the PAN TILT menu, so the position is not saved. Move it inside the limits and save again.',73,{go:G('PAN TILT','PAN')}),
 how('The STANDBY lamp flashes','Something stopped the movement. Press PAN-TILT RESET, or turn the camera off and on.',[46,73],{go:'act:ptreset'}),
 how('The tally lamp at the back blinks','Turn the camera off and ask your Sony dealer.',73),
 how('It does not turn on','Push the plugs of the adapter and the power cord all the way in. With a BRBK-SF1 card but no fibre unit, take the card out.',74),
 how('The remote does nothing','Press the CAMERA SELECT number that matches IR SELECT on the camera. Check that IR RECEIVE is ON. If it is off, turn it on with an RM-BR300.',74,{go:'act:cam'}),
 how('There is no picture','Check the video cable and the exposure settings.',74,{go:G('EXPOSURE','MODE')}),
 how('I cannot pan, tilt or zoom','The menu is open. Close it with DATA SCREEN.',74,{go:'act:menu'}),
 how('It does not pan or tilt far enough','Change the limits in the PAN TILT menu.',74,{go:G('PAN TILT','PAN')}),
 how('The RM-BR300 does not work','Check the cable. Choose the same camera number on the controller as the address of the camera. Set RS-232C or RS-422 and the speed the same on both.',75),
 how('Nothing helps','Take the plug out of the wall, wait a while and put it back in.',75)]},
...PAGES.map(pg)];
/* ---------- model. Scale: 1 unit = 30 mm. Seen from the front: x to the right, y up, z towards you. The pan axis is x = z = 0 and the tilt axis is 189.8 mm above the underside.
   Sizes from the dimension drawing on p. 83; places of the parts from the drawings on p. 18 to 20 and Sony's product pictures.
   L turns millimetres into units and H turns a height in millimetres into y. ---------- */
const A=Math.PI,L=m=>m/30,AX=189.8,H=m=>m/30-4.35,lerp=(a,b,t)=>a+(b-a)*t;
/* value from a table of [position, value] */
const tab=(t,x)=>{if(x<=t[0][0])return t[0][1];for(let i=1;i<t.length;i++)if(x<=t[i][0])return lerp(t[i-1][1],t[i][1],(x-t[i-1][0])/(t[i][0]-t[i-1][0]));return t[t.length-1][1]};
function build(k,ver){
 const T=k.T;
 /* extruded shapes without double points: they give spikes on rounded corners */
 {const ext=k.ext,cl=(o,C)=>{const q=[];for(const v of o.getPoints(8)){const l=q[q.length-1];if(!l||l.distanceTo(v)>1e-5)q.push(v)}while(q.length>3&&q[0].distanceTo(q[q.length-1])<1e-5)q.pop();const s=new C;q.forEach((v,i)=>i?s.lineTo(v.x,v.y):s.moveTo(v.x,v.y));s.closePath();return s};
  k.ext=(s,...a)=>{const n=cl(s,T.Shape);n.holes=(s.holes||[]).map(h=>cl(h,T.Path));return ext(n,...a)}}
 const add=k.put,P=k.part,M=(c,r,m=.1,o={})=>k.mat(c,{roughness:r,metalness:m,...o});
 const BODY=M('#17181c',.6,.08),SH=M('#55565a',.45,.4),BLACK=M('#101112',.58),DARK=M('#1c1d20',.7),SAT=M('#2a2c2f',.46,.25),RUB=M('#141516',.92,0),BLK=M('#08090a',.5),HOLE=M('#020203',.95,0),SIL=M('#c3c4c0',.3,.8),DSIL=M('#777a7a',.4,.75),GOLD=M('#d6b257',.3,.9),WHT=M('#e8eae8',.55,0),SEAM=M('#070808',.85),LAB=M('#b4b7b8',.55,.2);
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


 /* ===== option cards, drawings on p. 27 and 28. Panel 132 mm wide: the width of the slot cover in the drawing on p. 18 ===== */
 if(ver=='cards'){const q=1/22,CP=M('#17181a',.6,.1),S=132/1265;/* mm per pixel of the enlarged drawings */
  const card=(cy,cx,py,id,name,nx,ny,scs,s)=>{const g=k.group(null,0,cy,0),at=(o,px,y,z=0)=>add(g,o,(px-cx)*s*q,(py-y)*s*q,.04+z),pn=new T.Group;pn.add(k.rbox(132*q,24.2*q,.08,.03,CP,.01));g.add(pn);pn.position.z=-.04;P(id,pn,{zoom:7,at:[(nx-cx)*s*q,(py-ny)*s*q,.09]});for(const[x,y]of scs)at(scr(2.7*q,SAT),x,y);at(k.text(name,{h:2.1*q}),nx,ny,.006);return at},
   tx=(at,s,x,y,h=2)=>at(k.text(s,{h:h*q}),x,y,.006),
   BN=()=>{const g=new T.Group;g.add(k.cyl(7.2*q,.04,DSIL,{seg:6}));g.add(k.ring(6*q,4.6*q,10*q,SIL));add(g,k.ring(6.6*q,4.6*q,1.6*q,SIL),0,0,.04);g.add(k.cyl(4.6*q,3*q,HOLE));g.add(k.ring(2.4*q,1.6*q,8.6*q,WHT));g.add(k.cyl(.6*q,8.2*q,GOLD));for(const s of[-1,1]){const p=k.cyl(.9*q,1.7*q,SIL,{seg:12});p.rotation.y=s*A/2;add(g,p,s*5.8*q,0,7.4*q)}g.scale.setScalar(.88);const w=new T.Group;w.add(g);return w};
  {const s=132/1435,at=card(1.6,701,258,'sfcard','BRBK-SF1',168,176,[[60,254],[1342,254]],s);
   for(const[x,c,t]of[[354,'#b3262b','R'],[536,'#e8eae8','L']]){const g=new T.Group;g.add(k.ring(4.1*q,2.9*q,6*q,SIL));g.add(k.ring(2.9*q,1.7*q,5.6*q,M(c,.5,0)));g.add(k.cyl(1.7*q,.6*q,HOLE));g.add(k.ring(5.2*q,4*q,.8*q,DSIL));at(g,x,201);P('sfaudio',g,{zoom:5,at:[0,0,6*q]});tx(at,t,x,300)}tx(at,'AUDIO IN',440,349);
   const g=new T.Group;g.add(k.rbox(160*s*q,130*s*q,2*q,.02,M('#2a2c2f',.5,.2),.01));add(g,k.rbox(120*s*q,92*s*q,.01,.01,HOLE,0),0,0,2*q);add(g,k.rbox(104*s*q,76*s*q,2.4*q,.02,M('#1a1b1d',.7,0),.01),0,0,2*q);at(g,1076,248);P('sfopt',g,{zoom:5,at:[0,0,4*q]});tx(at,'BRU',1076,349)}
  {const at=card(0,706,512,'hsdcard','BRBK-HSD2',190,438,[[86,508],[1323,508]],132/1400);for(const[id,x,t]of[['hsdmon',375,'MONITOR'],['hsdsdi',576,'1'],['hsdsdi',778,'2']]){const g=BN();at(g,x,520);P(id,g,{zoom:5,at:[0,0,10*q]});tx(at,t,x,421)}tx(at,'SDI OUT',677,597);
   const g=new T.Group,s=132/1400;g.add(k.rbox(80*s*q,50*s*q,.012,.01,HOLE,0));add(g,k.frame(86*s*q,56*s*q,.012,.02,.02,DSIL));add(g,k.rbox(26*s*q,44*s*q,1.6*q,.01,SAT,.008),-26*s*q);at(g,1041,531);P('hsdsw',g,{zoom:4,at:[0,0,1.6*q]});tx(at,'ON',965,472,1.8);tx(at,'OFF',1038,443,1.8);tx(at,'HD',965,594,1.8);tx(at,'SD',1115,594,1.8)}
  {const s=132/1400,at=card(-1.6,704,871,'sacard','BRBK-SA1',192,796,[[85,866],[1322,866]],s);const g=BN();at(g,340,860);P('savideo',g,{zoom:5,at:[0,0,10*q]});tx(at,'VIDEO',340,952);
   {const r=5.6*q,g=new T.Group;g.add(k.ring(r,r*.8,1.6*q,M('#1b1c1e',.45,.2)));g.add(k.ring(r*.8,r*.68,1.4*q,SIL));g.add(k.cyl(r*.69,.5*q,M('#0d0e0f',.7)));for(const[x,y]of[[-.36,.1],[.36,.1],[-.2,.42],[.2,.42]])add(g,k.cyl(r*.06,.006,HOLE,{seg:10}),x*r,y*r,.5*q);add(g,k.box(r*.3,r*.13,.006,HOLE),0,-r*.36,.5*q);at(g,569,860);P('sasv',g,{zoom:5,at:[0,0,1.6*q]});tx(at,'S-VIDEO',569,952)}
   {const g=new T.Group,sh=f=>[[-95,44],[95,44],[80,-44],[-80,-44]].map(([x,y])=>[x*s*q*f,y*s*q*f,1.2*q]),o=rs(sh(1));g.add(k.rbox(330*s*q,112*s*q,.8*q,.02,M('#a9a99c',.35,.6),.006));o.holes.push(rs(sh(.92).reverse(),T.Path));add(g,k.ext(o,5*q,SIL,.004),0,0,.8*q);add(g,k.ext(rs(sh(.92)),2.4*q,M('#15161a',.6),0),0,0,.8*q);for(const[n,y,m]of[[5,17,0],[4,-15,0]])for(let i=0;i<n;i++)add(g,k.cyl(.45*q,.006,HOLE,{seg:12}),(i-(n-1)/2)*2.76*q,y*s*q,3.2*q);for(const e of[-1,1]){add(g,k.cyl(2.4*q,3.6*q,SIL,{seg:6}),e*133*s*q,0,.8*q);add(g,k.cyl(1.2*q,.006,HOLE,{seg:14}),e*133*s*q,0,4.4*q)}at(g,929,862);P('sargb',g,{zoom:5,at:[0,0,5*q]});tx(at,'RGB/SYNC',929,952)}}
  return}
 const base=k.group(null,0,0,0),pan=k.group(null,0,0,0),tilt=k.group(pan,0,H(AX),0),t0=k.group(tilt,0,-H(AX),0);
 /* ===== base, p. 83: circle of 198 mm in front, box with the connectors behind ===== */
 const ZR=h=>134.7-.0625*h,plan=(d,h)=>{const p=[],r=99-d,w=89-d,a0=Math.asin(w/r),z0=-Math.cos(a0)*r,zr=-ZR(h),c=4;/* from the right side over the front to the left side, then round the back */
  for(let i=0;i<=100;i++){const a=lerp(A-a0,-A+a0,i/100);p.push([Math.sin(a)*r,Math.cos(a)*r])}
  for(let i=1;i<=22;i++)p.push([-w,lerp(z0,zr+c,i/22)]);for(let i=1;i<=6;i++){const a=i/6*A/2;p.push([-w+c-Math.cos(a)*c,zr+c-Math.sin(a)*c])}
  for(let i=1;i<=12;i++)p.push([lerp(-w+c,w-c,i/12),zr]);for(let i=1;i<=6;i++){const a=i/6*A/2;p.push([w-c+Math.sin(a)*c,zr+c-Math.cos(a)*c])}for(let i=1;i<=22;i++)p.push([w,lerp(zr+c,z0,i/22)]);return p};
 const top=z=>tab([[-74.5,87.8],[-71,86.6],[-68,84],[-57,69.5],[-51,61.5],[-46,57.2],[-40,55.8],[-34,55.6]],z),rise=z=>(top(z)-55.6)/32.2;
 grid([[1,0],[0,1],[.2,15],[.5,30],[.6,44.7]].map(([d,h])=>plan(d,h).map(([x,z])=>[x,h,z])),SH,base,outw);
 {const P0=plan(.6,45),g=[P0.map(([x,z])=>[x,44.7,z])],ins=(d,dz)=>P0.map(([x,z],j)=>{const q=rise(z),h=top(z)-lerp(dz[0],dz[1],q),[X,Z]=plan(.6+lerp(d[0],d[1],q),h)[j];return [X,h,Z]});g.push(ins([4.4,3.4],[2,20]),ins([4.7,6.8],[1.2,4]),ins([5.2,8.3],[.3,1.1]));grid(g,SH,base,outw);
  const e=ins([5.4,10],[0,0]),ri=z=>tab([[-46,100.8],[-34,90]],z),inn=e.map(([x,h,z])=>{const r=Math.hypot(x,z),q=Math.min(r,ri(z));return [x/r*q,h,z/r*q]});grid([g[3],e],SH,base,(x,y,z)=>[x,3,z]);grid([e,...[.3,.6,1].map(t=>e.map((p,j)=>p.map((v,c)=>lerp(v,inn[j][c],t))))],SH,base,upw);
  grid([inn,inn.map(([x,h,z])=>[x,55.4,z])],DARK,base,(x,y,z)=>[-x,0,-z]);grid([inn,inn.map(p=>p.map(v=>v*.7))].map(r=>r.map(([x,h,z])=>[x,55.4,z])),DARK,base,upw);
  /* edge line round the base, p. 83 */
  const s0=plan(.5,45);grid([s0.map(([x,z])=>[x,44.6,z]),s0.map(([x,z])=>[x,45.1,z])],SEAM,base,outw)}
turn([[84,55.5],[84,58]],SEAM,base);
 {const g=new T.ShapeGeometry(k.shape(plan(2.4,0).slice(0,-1).map(([x,z])=>[L(x),L(z)])));g.rotateX(A/2);add(base,k.mesh(g,DARK),0,H(.2),0)}
 /* lids that stick out over and under the connectors, side drawing p. 83 */
 const strip=(pts,x)=>{const m=k.ext(rs(pts.map(([z,h,r])=>[-L(z),H(h),L(r||0)])),L(2*x),SH,.01);m.rotation.y=A/2;return add(base,m,-L(x),0,0)};
 strip([[-126,86.1],[-126,87.7],[-136,87.7,1.4],[-138,86.1]],78);for(const x of[-78,78]){const m=k.ext(rs([[126,80.2],[126,87.6],[135,87.6],[138,82],[138,80.2]].map(([z,h])=>[L(z),H(h),L(1)])),L(2.4),SH,.006);m.rotation.y=A/2;add(base,m,L(x-1.2),0,0)}strip([[-130,.3],[-130,4.6],[-138,4.6,.6],[-138,.3]],76);
 const bb=F(base,'bottom');
 /* front window, bent round the front: 107 x 11.6 mm */
 const RW=h=>99-tab([[0,.2],[15,.2],[30,.5],[45,.6]],h)+.25,cur=(o,x,h,up=0)=>{const r=RW(h),a=Math.asin(x/r),g=k.group(base,Math.sin(a)*L(r+up),H(h),Math.cos(a)*L(r+up));g.rotation.y=a;g.add(o);return g};
 {const W=53.4,hh=5.8,c=18.5,rows=[];for(let i=0;i<=72;i++){const x=-W*Math.cos(i/72*A),e=Math.max(0,Math.abs(x)-(W-hh)),y=Math.sqrt(Math.max(0,hh*hh-e*e));rows.push([-1,-.5,0,.5,1].map(f=>{const h=c+f*y,r=RW(h);return [x,h,Math.sqrt(r*r-x*x)]}))}
  const g=new T.Group;base.add(g);grid(rows,M('#060708',.16,.35),g,()=>[0,0,1]);P('irfront',g,{zoom:7,n:[.45,0,.9],at:[L(46),H(18.5),L(87.8)]})}
 let PL,SL;const lamp=c=>{const g=new T.Group;g.add(k.ring(.062,.04,.012,BLK));const m=k.cyl(.04,.014,k.mat(c,{roughness:.3}));g.add(m);PL?SL=m:PL=m;return g};
 P('power',cur(lamp('#3bd16f'),-26,20.7,.2),{zoom:6});cur(txt('POWER',2.3),-26,16,.2);P('standby',cur(lamp('#5a5c60'),26,20.7,.2),{zoom:6});cur(txt('STANDBY',2.3),26,16,.2);
 const irm=()=>{const s=new T.Group;s.add(k.rbox(L(3.2),L(3.2),.006,.01,WHT,0));add(s,k.text('IR',{h:L(1.8),color:'#101112'}),0,0,.01);return s};;cur(irm(),-46.5,18.5,.2);cur(irm(),46.5,18.5,.2);
 {const g=new T.Group;g.add(k.rbox(L(33.5),L(12.6),L(1),L(1),M('#1b1c1f',.45,.2),.008));for(const[s,d]of[['HD',0]])add(g,k.text(s,{h:L(10.4),color:'#eef0f0'}),0,0,L(1)+.012);cur(g,0,36.6,-.6);P('plate',g,{zoom:7,at:[0,0,L(1)]})}

 /* ===== turning part, p. 83: round foot, and a shell with a cheek on each side and a wall behind ===== */
 turn([[88.7,57.6],[88.7,64.6],[88.2,65.2]],BODY,pan);turn([[88.7,57.6],[60,57.6]],DARK,pan,()=>[0,-1,0]);turn([[88.2,65.2],[86,69.5],[78.2,86.4],[77.2,87.4]],BODY,pan,(x,y,z)=>[x,1,z]);
 turn([[77.2,87.4],[75.5,87.8],[70,90],[64,94.5],[59,99],[56.5,100.2],[.1,100.2]],BODY,pan,upw);turn([[27,100.35],[26.4,100.35]],SEAM,pan,upw);
 {const g=k.group(pan,0,H(77),L(82.9));g.rotation.x=-.43;add(g,k.rbox(L(44),L(10),L(.8),L(.8),LAB,.006));add(g,k.rbox(L(42),L(8.2),.01,L(.6),SAT,0),0,0,L(.8));P('plate',g,{zoom:7,at:[0,0,L(1)]})}
 const R0=h=>tab([[65,93.7],[82.7,99.5],[120,99.6],[160,99.4],[190,99],[205,98.2],[214,97.4],[226,95.8],[234,94.6],[241,93],[245,91.8],[247,91]],h),zf=h=>tab([[65,45],[80,59],[83,60.6],[150,60.6],[162,60.3],[175,59.5],[185,58.6],[193,57.6],[204,55.2],[214,52],[224,46.5],[232,40],[238,34],[243,26.5],[246,19.5],[247,14]],h),
  ht=z=>tab([[-99,230],[-95,231],[-64,238.6],[-34,244.6],[-3,247],[15,247]],z);
 for(const s of[-1,1]){const n=70,hs=[65,68,75,80,82.7,85,100,120,140,155,165,175,185,193,200,206,211,216,221,226,230,234,237,240,242,244,245,246,247].map(h=>(h-65)/182);
  const th=(t,h)=>{const a=Math.acos(zf(h)/R0(h));return a+(A-a)*t},pt=(t,h)=>[s*Math.sin(th(t,h))*R0(h),h,Math.cos(th(t,h))*R0(h)],
   Ht=t=>{let h=247;for(let i=0;i<4;i++)h=ht(pt(t,h)[2]);return h},ts=[...Array(n+1)].map((_,i)=>(i/n)**1.25);
  {const rw=u=>ts.map(t=>pt(t,65+(Ht(t)-65)*u)),i=hs.findIndex(u=>u*182+65>82.6);grid(hs.slice(0,i+1).map(rw),BODY,pan,outw);grid(hs.slice(i).map(rw),SH,pan,outw)}
  /* front of the cheek: a narrow flat edge and a slope to the inside */
  const f3=h=>{const[x,,z]=pt(0,h);return[[x,h,z],[x-s*2,h-.2,z+.4],[x-s*9,h-.6*Math.max(0,(h-225)/22),z+.4],[s*54.7,h-3*Math.max(0,(h-215)/32),z-24]]};
  {const r=hs.map(u=>f3(65+182*u));{const i=hs.findIndex(u=>u*182+65>82.6);grid(r.slice(0,i+1).map(q=>[q[0],q[1]]),BODY,pan,()=>[0,0,1]);grid(r.slice(i).map(q=>[q[0],q[1]]),SH,pan,()=>[0,0,1])};grid(r.map(q=>[q[1],q[2]]),BODY,pan,()=>[0,0,1]);grid(r.map(q=>[q[2],q[3]]),BODY,pan,()=>[-s,0,1])}
  /* top, inside and the wall behind */
  const qs=ts.map(t=>{const p=pt(t,Ht(t)),x=Math.abs(p[0]);if(t==0)return f3(247)[3];return p[2]>-75.8?[s*54.7,p[1]-3,Math.min(-10,Math.max(-72.5,p[2]))]:[s*Math.min(54.7,x*.955),p[1]-3,p[2]*.955]});
  const os=ts.map(t=>pt(t,Ht(t)));grid([0,.12,.25,.5,.88,1].map(f=>os.map((p,j)=>{const q=qs[j],a=[lerp(p[0],q[0],f),lerp(p[1],q[1],f)+(f>0&&f<1?.9:0),lerp(p[2],q[2],f)],c=f3(247),v=Math.max(0,1-j/9);/* the first line follows the front of the cheek */if(!v)return a;const b=f<=.25?c[0].map((n,i)=>lerp(n,c[2][i],f/.25)):c[2].map((n,i)=>lerp(n,c[3][i],(f-.25)/.75));return a.map((n,i)=>lerp(n,b[i],v))})),BODY,pan,upw);
  const ii=[...Array(31)].map((_,i)=>i/30),hi=z=>ht(z)-3;grid(hs.map(u=>ii.map(t=>{const h0=65+182*u,z=lerp(f3(h0)[3][2],-72.5,t);return[s*54.7,65+(Math.min(f3(247)[3][1],hi(z))-65)*u,z]})),DARK,pan,()=>[-s,0,0]);
  const bk=qs.filter(q=>q[2]<-72.51);bk.unshift([s*54.7,bk[0][1],-72.5]);grid([65,150,1].map(h=>bk.map(q=>[q[0],h==1?q[1]:h,q[2]])),DARK,pan,()=>[0,0,1]);
  grid([ts.map(t=>pt(t,65)),ts.map(t=>{const p=pt(t,65);return[p[0]*.8,65,p[2]*.8]})],DARK,pan,()=>[0,-1,0]);
  /* small oval in the slope below the cheek, side drawing p. 83 */
  {const h=73,r=R0(h)+.15,z=-44,x=Math.sqrt(r*r-z*z),g=k.group(pan,s*L(x),H(h),L(z));g.rotation.y=s*(A/2+Math.asin(44/r));const o=k.rbox(L(12),L(10),.014,L(4.8),SEAM,0);o.rotation.x=.32;g.add(o)}}
 /* three slots in the wall behind the lens, front drawing p. 83 */
 for(const[z,ry]of[[-90.4,0],[-99.8,A]])for(const y of[426.5,440,454]){const o=k.rbox(L(16.2),L(4.8),.012,L(.6),HOLE,0);o.rotation.y=ry;add(pan,o,0,H((664-y)/1.975),L(z))}
 add(pan,k.rbox(L(12.2),L(12.7),L(9),L(1),BODY,.01),L(47.6),H(106.5),L(-20));
 {const g=k.group(pan,-L(69),H(ht(0)-1.7),0);g.rotation.x=-A/2;const m=new T.Group;m.rotation.y=.08;m.add(k.rbox(L(16),L(10),L(1.1),L(1.6),M('#060708',.16,.35),.004));g.add(m);P('irfront',g,{zoom:7,at:[0,0,L(1)]})}

 /* slot in the back of the shell, with a seam above and below it; heights from Sony's picture of the back */
 {const g=new T.Group;pan.add(g);const hy=y=>230-(y-170)/6.585,st=(y0,y1,w,d,m)=>{const a=[...Array(9)].map((_,i)=>hy(lerp(y0,y1,i/8)));grid(a.map(h=>[...Array(7)].map((_,j)=>{const x=lerp(-w,w,j/6),r=R0(h)+d;return[x,h,-Math.sqrt(r*r-x*x)]})),m,g,()=>[0,0,-1])};
  st(173,304,.25,.12,SEAM);st(1116,1140,.25,.12,SEAM);st(303,1117,8.9,.1,SEAM);st(306,1114,8.4,.2,BODY);st(585,795,8.4,.3,HOLE);st(865,1045,8.4,.3,HOLE);
  for(const y of[345,390,437,480,515])st(y,y+3,8.4,.32,SEAM);for(const y of[614,663,711,761,904,951,999])st(y,y+4,8.4,.42,M('#4a4b50',.55,.1));
  P('vent',g,{zoom:9,at:[0,H(150),-L(99)],n:[0,0,-1]})}

 /* ===== camera head, tilts about x ===== */
 {const hd=new T.Group;t0.add(hd);
  const sec=(z,t,b,w,rt,rb)=>{const p=[],n=8,c=[[w-rt,t-rt,rt,A/2],[-w+rt,t-rt,rt,A],[-w+rb,b+rb,rb,A*1.5],[w-rb,b+rb,rb,2*A]];p.push([0,t,z]);for(const[x,y,r,a]of[[-w+rt,t-rt,rt,A/2],[-w+rb,b+rb,rb,A],[w-rb,b+rb,rb,A*1.5],[w-rt,t-rt,rt,2*A]])for(let i=0;i<=n;i++){const q=a+i/n*A/2;p.push([x+Math.cos(q)*r,y+Math.sin(q)*r,z])}p.push([0,t,z]);return p};
  const S=[[76.6,236.2,125.2,50,11,9],[76,237.8,124.2,51,12,10],[74.5,243.2,123.6,51.5,12,10],[72.6,250.6,123.5,51.6,12,10],[71.2,256.0,123.5,51.6,12,10],[69.6,257.8,123.5,51.6,12,10],[66,258.4,123.5,51.6,12,10],[54.8,258.6,123.5,51.6,12,10],[54.6,258.3,123.8,51.3,12,10],[54.2,258.3,123.8,51.3,12,10],[54,258.6,123.5,51.6,12,10],[10,258.6,123.5,51.6,12,10],[-55,258.6,123.5,51.6,12,10],[-59,257.6,123.8,51.6,12,10],[-63,254.0,129,51.6,12,10],[-70,246.2,147,50.4,12,10],[-77,236.6,155,43,12,10],[-79,232.2,158,38,12,10]].map(a=>sec(...a));
  grid(S,BODY,hd,(x,y,z)=>[x,y-H(AX),z*.2]);for(const[q,d]of[[S[0],1],[S[S.length-1],-1]]){const c=[0,185,q[0][2]];grid([q,q.map(()=>c)],BODY,hd,()=>[0,0,d])}
  for(const s of[-1,1]){const g=k.rbox(L(39),L(32),L(2.6),L(4),BODY,.012);g.rotation.y=s*A/2;add(hd,g,s*L(51.5),H(156),L(60))}
  P('head',hd,{zoom:10,at:[L(20),H(258.6),L(-10)],n:[0,.9,.4]})}
 const ft=F(t0,'left');
 {const g=new T.Group;at(ft,g,0,AX,0);const z=m=>L(m),pr=(p,m)=>{const q=new T.LatheGeometry(p.map(([r,y])=>new T.Vector2(L(r),L(y))),96);q.rotateX(A/2);const o=k.mesh(q,m.clone());o.material.side=T.DoubleSide;g.add(o);return o};
  pr([[49.4,74],[49.4,77.3],[46.2,77.6],[46.2,79.8],[47.4,80.6],[47.4,89.6],[46.3,91.2],[44.6,92.3],[44.6,95.8],[46.6,96.6],[47,97.6],[47,104.6],[46,106],[42.5,106.2]],BLACK);pr([[42.5,106.2],[42.5,110],[40.6,110.2],[39.6,109.6],[38.9,107.4],[38.6,101]],BLACK);pr([[38.6,101],[34.4,99.6],[33.2,98.8],[32.4,97.6],[31.4,97]],BLK);
  for(let i=0;i<24;i++){const a=i/24*2*A,b=k.box(L(3.2),L(1.2),L(8.4),BLK);b.rotation.z=a;add(g,b,Math.cos(a)*L(46.9),Math.sin(a)*L(46.9),z(81))}
  /* the notches in the ring, front drawing p. 83 */
  for(const a of[.62,2.52,3.76,5.66]){const b=k.box(L(2.4),L(6),L(3),BLACK);b.rotation.z=a;add(g,b,Math.cos(a)*L(43.4),Math.sin(a)*L(43.4),z(106.2))}
  add(g,k.cyl(L(31.6),L(1),BLK),0,0,z(76));
  const gl=new T.Mesh(new T.SphereGeometry(L(52),48,24,0,2*A,0,.65),new T.MeshPhysicalMaterial({color:'#070201',roughness:.16,metalness:0,clearcoat:.5,reflectivity:.35}));gl.rotation.x=A/2;add(g,gl,0,0,z(98-52));
  for(const[r,c,d]of[[24,'#3a1409',92.4],[17,'#5c2212',95.3],[10,'#32160c',97.2],[4,'#0a0809',98]]){const o=k.cyl(L(r),.004,k.mat(c,{roughness:.12,metalness:.5,transparent:true,opacity:.34}));add(g,o,0,0,z(d))}
  P('lens',g,{zoom:9,at:[L(30),L(30),z(107)]})}
 /* tally lamps: the front one folds over the top edge */
 const TL=()=>k.mat('#e8eae8',{roughness:.35});let tf=TL(),tb=TL();
 {const g=new T.Group;t0.add(g);const w=z=>z>73?12.6:11.4,rows=[[78.4,245.6,10.4],[77.4,250.2,11],[76,254.8,11.9],[74.2,258.4,12.5],[72.6,259.8,12.7],[69,260.0,12.4],[56,259.8,11.2],[46,258.4,10.6]].map(([z,h,x])=>[-1,-.96,0,.96,1].map((f,i)=>[f*x,h-(i%4?0:1.4),z-(i%4?0:z>74?1.4:0)]));
  grid(rows,tf,g,(x,y,z)=>[0,1,.6]);P('tally',g,{zoom:7,at:[0,H(259.4),L(74)],n:[0,.6,.8]});tf=g.children[0].material}
 {const g=k.group(t0,0,H(250),L(-66.6));g.rotation.set(0,A,0);const q=k.group(g,0,0,0);q.rotation.x=-.69;q.add(k.rbox(L(6),L(7),L(.5),L(.8),BLK,.004));const m=add(q,k.rbox(L(4),L(5),L(.9),L(.5),tb,.004));P('tallyrear',g,{zoom:7,n:[0,.6,-.8]});tb=m.material}

 /* ===== back, p. 18. px, py are positions in that drawing ===== */
 const br=new T.Group;{const f=k.group(base,0,H(0),-L(134.7));f.rotation.y=A;br.rotation.x=-.0624;f.add(br)}
 const X=px=>(px-762.5)/7.42,Y=py=>(655-py)/7.42,R=(o,px,py,z=0)=>add(br,o,L(X(px)),L(Y(py)),L(z)),w=v=>L(v/7.42),PAN=M('#17181a',.62,.1),PR=(s,x,y,h=2.1)=>R(txt(s,h),x,y,.42),ln=(...p)=>{for(let i=2;i<p.length;i+=2){const[a,b,c,d]=p.slice(i-2,i+2);R(k.box(w(Math.abs(c-a)+3),w(Math.abs(d-b)+3),.004,WHT),(a+c)/2,(b+d)/2,.42)}};
 {const s=rs([[206,620,2],[212,330,20],[262,85,5],[290,68,3],[1228,68,3],[1262,88,5],[1313,330,20],[1322,620,2]].map(([x,y,r])=>[L(X(x)),L(Y(y)),L(r)]));add(br,k.ext(s,.02,PAN,.004),0,0,L(-.35))}
 R(k.box(w(1096),.008,.004,SEAM),764,619,.42);
 const sw=(on,x,y,W=73,V=31)=>{const g=new T.Group;g.add(k.rbox(w(W),w(V),.012,.01,HOLE,0));add(g,k.rbox(w(W*.42),w(V-5),.06,.01,SAT,.008),w(on*W*.24),0,.005);for(const q of[-6,0,6])add(g,k.box(w(2),w(V-9),.004,HOLE),w(on*W*.24+q),0,.066);add(g,k.frame(w(W+4),w(V+4),.01,.01,.012,DSIL));R(g,x,y,.4);return g};
 /* RS-422 socket for a green plug with nine screw terminals */
 {const g=new T.Group,GRN=M('#3a9a5c',.55,.02),GD=M('#1f5c36',.7,.02);g.add(k.rbox(w(243),w(59),.16,.01,GRN,.008));add(g,k.rbox(w(234),w(48),.012,.006,GD,0),0,w(-1),.16);for(let i=0;i<9;i++){const x=w((i-4)*25.5);add(g,k.rbox(w(20),w(36),.014,.004,HOLE,0),x,w(-3),.164);add(g,k.box(w(4),w(16),.05,SIL),x,w(-3),.172)}for(let i=0;i<10;i++)add(g,k.box(w(3),w(46),.03,GRN),w((i-4.5)*25.5),w(-1),.164);R(g,453,153.5,.4);P('rs422',g,{zoom:6,at:[0,0,.18]});for(let i=0;i<9;i++)PR(String(i+1),351+25.5*i,105,2.1);PR('VISCA RS-422',450,201)}
 P('irselect',sw(0,657,118.5,80),{zoom:6});['1','2','3'].forEach((t,i)=>PR(t,628+i*28,88,2));PR('IR SELECT',659,150);
 {const g=new T.Group;g.add(k.cyl(w(37),.03,M('#0c0b0d',.12,.4),{top:w(34)}));g.add(k.ring(w(41),w(37),.012,SEAM));R(g,791,146,.4);P('irrear',g,{zoom:6});const s=new T.Group;s.add(k.rbox(L(2.6),L(2.6),.006,.01,WHT,0));add(s,k.text('R',{h:L(1.8),color:'#101112'}),0,0,.01);R(s,790,96,.42)}
 /* 15-pin D-sub on a silver plate */
 {const g=new T.Group,q=[[-60,31],[60,31],[52,-31],[-52,-31]],sh=f=>q.map(([x,y])=>[w(x*f),w(y*f),w(9)]);g.add(k.rbox(w(228),w(94),.03,.01,M('#a9a99c',.35,.6),.004));const o=rs(sh(1));o.holes.push(rs(sh(.93).reverse(),T.Path));add(g,k.ext(o,.16,SIL,.004),0,w(1),.03);add(g,k.ext(rs(sh(.93)),.06,M('#15161a',.6),0),0,w(1),.03);
  for(const[y,n,o]of[[15,5,0],[0,5,-10],[-15,5,0]])for(let i=0;i<n;i++)add(g,k.cyl(w(3.4),.004,HOLE,{seg:12}),w((i-2)*20+o*.5),w(y+1),.094);
  for(const s of[-1,1]){add(g,k.cyl(w(13),.12,SIL,{seg:6}),w(s*91.5),0,.03);add(g,k.cyl(w(6.5),.006,HOLE,{seg:14}),w(s*91.5),0,.15)}R(g,1050,154,.4);P('rgb',g,{zoom:6,at:[0,0,.12]});PR('RGB/COMPONENT',1068,216)}
 P('term',sw(1,645.5,201,55),{zoom:6});PR('OFF',592,203);PR('ON',694,203);PR('75Ω',653,233);ln(622,233,571,233,571,249);
 P('hdsd',sw(-1,872,201,56),{zoom:6});PR('HD',825,203);PR('SD',915,203);ln(872,221,872,234,987,234,987,249);
 /* mini DIN sockets; the pins are seen from outside, p. 86 */
 const din=(r,pins,key)=>{const g=new T.Group;g.add(k.ring(r,r*.8,.12,M('#1b1c1e',.45,.2)));g.add(k.ring(r*.8,r*.68,.1,SIL));g.add(k.cyl(r*.69,.03,M('#0d0e0f',.7)));for(const[x,y]of pins)add(g,k.cyl(r*.055,.006,HOLE,{seg:10}),x*r,y*r,.03);add(g,k.box(r*.3,r*.13,.006,HOLE),0,r*key,.03);return g};
 const P8=[[-.36,.3],[0,.36],[.36,.3],[-.44,0],[-.12,-.02],[.44,0],[-.22,-.34],[.22,-.34]],P4=[[-.36,.1],[.36,.1],[-.2,.42],[.2,.42]];
 for(const[id,x,t]of[['viscain',301,'IN'],['viscaout',433,'OUT']]){const g=din(w(54),P8,-.12);R(g,x,296,.4);P(id,g,{zoom:6,at:[0,0,.12]});PR(t,x==301?288:446,367)}PR('VISCA RS-232',367,367);
 {const g=din(w(54),P4,-.36);R(g,848,296,.4);P('svideo',g,{zoom:6,at:[0,0,.12]})}
 const bnc=()=>{const g=new T.Group;g.add(k.cyl(.215,.03,DSIL,{seg:6}));g.add(k.ring(.19,.14,.3,SIL));add(g,k.ring(.205,.14,.05,SIL),0,0,.03);g.add(k.cyl(.14,.1,HOLE));g.add(k.ring(.075,.048,.26,WHT));g.add(k.cyl(.018,.25,GOLD));for(const s of[-1,1]){const p=k.cyl(.026,.05,SIL,{seg:12});p.rotation.y=s*A/2;add(g,p,s*.18,0,.22)}return g};
 for(const[id,x,t]of[['sync',571,'EXT SYNC IN'],['video',711,'VIDEO'],['sdi',987,'SDI OUT']]){const g=bnc();R(g,x,296,.4);P(id,g,{zoom:6,at:[0,0,.3]});PR(t,x,367)}PR('S VIDEO',848,367);
 {const g=new T.Group;g.add(k.ring(w(38),w(29),.05,BLK));g.add(k.ring(w(30),w(18),.06,M('#e2b41c',.45,0)));g.add(k.cyl(w(18),.01,HOLE));g.add(k.cyl(w(5),.05,SIL));R(g,1134,270,.4);P('dcin',g,{zoom:6,at:[0,0,.06]});PR('DC IN 12V',1134,354);
  for(const x of[-30,30]){R(k.ring(w(8),w(6),.004,WHT),1134+x,331,.42);R(k.box(w(7),.007,.004,WHT),1134+x,331,.42)}R(k.box(.007,w(7),.004,WHT),1164,331,.42);R(k.ring(w(9),w(7),.004,WHT),1134,331,.42);R(k.cyl(w(4),.005,WHT),1134,331,.42);R(k.box(w(44),.007,.004,WHT),1134,331,.41)}
 {const g=scr(w(22),SAT);R(g,1235,289,.4);P('cordscrew',g,{zoom:6})}
 /* cover of the card slot */
 {const g=new T.Group,W=w(995),V=w(209);g.add(k.rbox(W,V,.03,.02,M('#101113',.6,.1),.006));add(g,k.frame(W-.02,V-.02,.008,.006,.02,LAB),0,0,.03);for(const x of[-444.5,446.5])add(g,scr(w(22),SAT),w(x),0,.03);R(g,738.5,498.5,.3);P('slot',g,{zoom:7,at:[0,0,.04]})}

 /* ===== underside, p. 19 and 83; the front is at the top of that drawing ===== */
 const U=(o,px,py,z=0)=>add(bb,o,L((px-1423)/1.975),L((605-py)/1.975),-H(0)+z);
 for(const[x,z]of[[-51,51],[51,51],[-49,-98],[49,-98]]){const g=new T.Group;g.add(k.cyl(L(12),L(2),RUB));add(g,k.ring(L(9.7),L(5),L(3),RUB),0,0,L(2));U(g,1423+x*1.975,605-z*1.975);P('feet',g,{zoom:10,at:[L(8),0,L(5)]});const m=scr(L(3),DSIL);U(m,1423+x*1.975,605-z*1.975,L(2.2));P('m3',m,{zoom:10})}
 for(const y of[545,660]){const g=hole(L(3.1),1.35);U(g,1423,y);P('tripod',g,{zoom:10})}
 for(const[x,y]of[[1302,480],[1544,480],[1270,803],[1576,803]])U(hole(L(3),1.35),x,y);
 U(k.frame(L(24),L(35.5),.012,L(1),L(7),SAT),1571.5,616.3);U(k.rbox(L(23),L(34.5),.006,L(6),HOLE,0),1571.5,616.3);
 [['dip1',0],['dip2',-12]].forEach(([id,d])=>{const g=new T.Group;g.add(k.rbox(L(9),L(8),.05,.006,M('#3a3c40',.6,.05),.004));for(let i=0;i<4;i++){const y=L(2.7-i*1.8);add(g,k.box(L(4),L(1.1),.004,HOLE),0,y,.051);add(g,k.box(L(1.5),L(.95),.03,WHT),L(-1.1),y,.05);add(g,k.text(String(i+1),{h:L(1.1)}),L(-3.4),y,.056)}add(g,k.text('ON',{h:L(1)}),L(3.4),L(2.7),.056);U(g,1571.5,605-d*1.975,.006);P(id,g,{zoom:4,at:[0,0,.06]})});
 {const g=new T.Group;g.add(k.rbox(L(90),L(45),.006,L(2),M('#9da1a2',.6,.1),0));U(g,1423,724.5)}

 /* ===== infrared remote control, p. 20, 56 x 26 x 210 mm (p. 81). Drawn 48 mm wide here and scaled up ===== */
 const RM=k.group(null,L(178),H(5),L(165)),q=(x,y)=>[(x-610.5)/5.02,(1039-y)/5.02];RM.rotation.set(-.12,-.2,0);RM.scale.set(56/48,210/174.7,56/48);const RD=22.3;
 {const o=(d,m,z0,z1,b)=>{const W=24-d,t=174.7-d,s=new T.Shape;s.moveTo(L(-W),L(16));s.lineTo(L(-W),L(t-6));s.quadraticCurveTo(L(-W),L(t),L(-W+6),L(t));s.lineTo(L(W-6),L(t));s.quadraticCurveTo(L(W),L(t),L(W),L(t-6));s.lineTo(L(W),L(16));s.bezierCurveTo(L(W),L(5+d),L(12),L(d),0,L(d));s.bezierCurveTo(L(-12),L(d),L(-W),L(5+d),L(-W),L(16));return add(RM,k.ext(s,L(z1-z0),m,b),0,0,L(z0))};o(0,BLACK,0,RD-1.6,.03);o(3.1,M('#26282b',.6,.15),RD-2,RD,.012);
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


 /* the menu copy moves the model: pan, tilt and the lamps */
 k.screens.push(s=>{pan.rotation.y=-(s.pan||0)*A/180;tilt.rotation.x=-(s.tilt||0)*A/180;const f=(m,on,e)=>{m.color.set(on?'#ff2b22':'#e8eae8').convertSRGBToLinear();m.emissive.set(e)};f(tf,s.tally,s.tally>1?'#ff2a20':s.tally?'#8a1010':'#000000');f(tb,s.tally,s.tally?'#d02018':'#000000');const e=(m,c,on)=>{m=m.material;m.color.set(on?c:'#5a5c60').convertSRGBToLinear();m.emissive.set(on?c:'#000000')};e(PL,'#3bd16f',s.power!==false&&!s.standby);e(SL,'#d8dada',s.standby)});
}
const url='https://www.adorama.com/col/productManuals/SOBRCH900.pdf',img=n=>'https://www.adorama.com/images/Large/sobrch900'+n+'.jpg';
Guide({title:'Sony BRC-H900',maker:'Sony',example:'preset',
 manual:{name:'BRC-H900 Operating Instructions (PDF)',url,date:'Sony. This copy is hosted by Adorama, a dealer',note:'Sony\'s product pictures were used only to check the shape and colours of the 3D model.'},
 models:[{id:'cam',n:'Camera and remote',over:{intro:'An HD camera with three 1/2-type sensors and a built-in 14× zoom lens, that pans and tilts by itself. You control it with the small infrared remote and a menu in the picture, or with a remote controller. Click any part to see what it does.'}},
  {id:'cards',n:'Option cards',over:{example:'sdi',intro:'The three cards that fit in the slot at the back of the camera. From top to bottom: BRBK-SF1, BRBK-HSD2 and BRBK-SA1. Click a connector or switch to see what it does.',floor:-3.1,dist:9,views:{three:{n:'Overview',az:-22,el:14,d:10.5,t:[0,0,0]},front:{n:'Front',az:0,el:0,d:9,t:[0,0,0]}},start:{n:'Pick a connector',what:'Drag to turn the cards. Only the front of each card is shown, because the manual does not draw the rest.'}}}],
 groups:[{id:'front',n:'Front and head',zoom:10,...CAM},{id:'conn',n:'Rear panel',zoom:7,...CAM},{id:'base',n:'Underside',zoom:11,...CAM},{id:'remote',n:'Infrared remote control',zoom:8,...CAM},{id:'sf',n:'BRBK-SF1 optical card',zoom:5,...CRD},{id:'hsd',n:'BRBK-HSD2 SDI card',zoom:5,...CRD},{id:'sa',n:'BRBK-SA1 analog card',zoom:5,...CRD}],
 views:{three:{n:'Overview',az:-28,el:14,d:27,t:[2.6,-.2,.6]},front:{n:'Front',az:0,el:2,d:24,t:[0,0,0]},rear:{n:'Rear',az:180,el:3,d:24,t:[0,0,0]},panel:{n:'Rear panel',az:180,el:3,d:13,t:[0,-2.8,-4]},left:{n:'Left side',az:-90,el:3,d:25,t:[0,0,-.7]},right:{n:'Right side',az:90,el:3,d:25,t:[0,0,-.7]},top:{n:'Top',az:0,el:80,d:25},under:{n:'Underside',az:0,el:-75,d:23},rem:{n:'Remote control',az:-11,el:6,d:14,t:[5.9,-.5,5.5]}},
 center:[0,0,0],floor:H(-5)-.02,dist:27,controls,build,start:{n:'Pick a control',what:'Drag to turn the camera. Click a button, connector or lamp to read what it does, or start with the buttons below the model. Press the arrows on the remote further down, and this model pans and tilts too.'},
 tasks:[
 {n:'Make the picture brighter or darker with gain',say:'raise gain, lower gain, less gain, more gain, too dark, noisy, versterking',steps:['Press DATA SCREEN on the remote and open EXPOSURE with HOME.','Set MODE to MANUAL. You then also set the iris and shutter speed.','Move down to GAIN. The right arrow raises it and the picture gets brighter. The left arrow lowers it.'],c:['r-data','r-pt'],go:G('EXPOSURE','GAIN'),p:32},
 {n:'Let the camera raise the gain when it gets dark',say:'agc, automatic gain, dark scene, night, noise limit, automatische versterking',steps:['Open EXPOSURE and set AGC to ON. It is OFF from the factory.','Set AGC LIMIT to the most gain you accept. Less gain gives less noise.'],c:['r-data'],go:G('EXPOSURE','AGC'),p:32},
 {n:'Set the iris by hand',say:'aperture, depth of field, diafragma, f-stop, brighter, darker',steps:['Open EXPOSURE in the menu.','Set MODE to IRIS Pri. The camera then sets the shutter and gain. With MANUAL you set them all.','Move to IRIS and choose a value from F1.9, fully open, to F16.'],c:['r-data'],go:G('EXPOSURE','IRIS'),p:32},
 {n:'Set the shutter speed by hand',say:'shutter, motion blur, sluitertijd, flicker',steps:['Open EXPOSURE in the menu.','Set MODE to SHUTTER Pri.','Move to SPEED and choose a value.'],go:G('EXPOSURE','SPEED'),p:32},
 {n:'Set the white balance on something white',say:'awb, colours look wrong, colour temperature, witbalans, one push',steps:['Open COLOR in the menu and set WHITE BALANCE to ONE PUSH.','Zoom in on something white in the centre. Close the menu to move, and open it again.','Press HOME.'],c:['r-home'],go:G('COLOR','WHITE BALANCE'),p:33},
 {n:'Fix a dark face in front of a window',say:'backlight, against the light, silhouette, tegenlicht, too dark',steps:['Press BACK LIGHT on the remote.','Press it again to turn it off.','Nothing happens? Set EXPOSURE > MODE to FULL AUTO.'],c:['r-back'],go:'act:backlight',p:47},
 {n:'Stop a face in a spotlight from being too bright',say:'spotlight, theatre, stage, overexposed, white face, overbelicht',steps:['Open EXPOSURE in the menu.','Set MODE to SPOT LIGHT.'],go:G('EXPOSURE','MODE'),p:32},
 {n:'Turn and zoom the camera',say:'pan, tilt, move, zoom in, zoom out, draaien',steps:['Close the menu if it is open.','Press an arrow button.','Press T to zoom in and W to zoom out. The left pair is slow, the right pair is fast.','Press HOME to look straight ahead again.'],c:['r-pt','r-zoom','r-home'],go:'act:move',p:[45,46]},
 {n:'Save a camera position and go back to it',say:'preset, store shot, recall shot, positie opslaan',steps:['Press PAN-TILT RESET.','Set the position, zoom, focus and back light.','Hold PRESET and press 1 to 6.','Press that number to go back to it. Hold RESET and press the number to erase it.'],c:['r-preset','r-pos','r-reset'],go:'act:save',p:48},
 {n:'Keep picture settings the same when you recall a position',say:'preset changes exposure, preset changes colour, only position, kleur verandert',steps:['Open SYSTEM in the menu.','Set PRESET MODE to MODE2. New positions then save only pan, tilt and zoom, and the focus when you focus by hand.','Save your positions again.'],go:G('SYSTEM','PRESET MODE'),p:[41,80]},
 {n:'Focus by hand',say:'manual focus, blurry, not sharp, scherpstellen',steps:['Press MANUAL under FOCUS on the remote.','Press FAR for something farther away, or NEAR for something closer.','Press AUTO to let the camera focus again.'],c:['r-focus'],go:'act:manual',p:47},
 {n:'Change the video format',say:'resolution, 1080i, 720p, 50 hz, frame rate, no picture, beeldformaat',steps:['Turn the camera off.','Set switches 1 and 2 of the first BOTTOM block on the underside.','Turn the camera on.'],c:['dip1'],go:'act:ss',p:20},
 {n:'Send out HD or SD over SDI',say:'hd-sdi, sd-sdi, no picture on sdi, wrong format',steps:['Turn the camera off.','Set the HD/SD switch above SDI OUT.','Turn the camera on.'],c:['hdsd','sdi'],p:[19,68,69]},
 {n:'Fit the wide picture on a 4:3 screen',say:'letterbox, crop, squeeze, aspect ratio, black bars, beeldverhouding',steps:['Open VIDEO OUT in the menu.','Set IMG SIZE to 16:9[LETTER], 4:3[CROP] or 4:3[SQUEEZE].'],c:['video','svideo'],go:G('VIDEO OUT','IMG SIZE'),p:42},
 {n:'Remove flicker from lamps',say:'flicker, tl light, fluorescent, led screen, banding, knipperen',steps:['Open FLICKER CANCEL and set MODE to ON.','Set FREQUENCY to the frequency of the mains, 50Hz or 60Hz.','If it does not help, change the shutter speed.'],go:G('FLICKER CANCEL','MODE'),p:37},
 {n:'Show colour bars',say:'bars, test signal, test picture, kleurenbalk',steps:['Open SYSTEM in the menu.','Set COLOR BAR to ON. Set it to OFF to see the camera again.'],go:G('SYSTEM','COLOR BAR'),p:41},
 {n:'Turn the picture over for a ceiling mount',say:'upside down, flip image, invert, ondersteboven',steps:['Open SYSTEM in the menu and set IMG FLIP to ON. This resets the pan and tilt limits.','Turn the camera off and on again.','From now on, point the remote at the sensor on top of the camera or at the front. The one at the back is off.'],c:['m3','irfront'],go:G('SYSTEM','IMG FLIP'),p:[18,19,40]},
 {n:'Change the brightness of the tally lamp',say:'tally off, on air light, red light, tally lamp uit',steps:['Open SYSTEM in the menu.','Set TALLY MODE to HIGH, LOW or OFF. OFF also turns the lamp at the back off.'],c:['tally','tallyrear'],go:G('SYSTEM','TALLY MODE'),p:41}].map(t=>({...t,...CAM})),
 menus:{frame:'menu.html',title:'Remote control and on-screen menu',intro:'This is a working copy of the remote and of the menu that the camera shows in the picture. Move the camera, save positions, and go through all 13 menu pages with the choices and factory values from the manual.',tabs},
 modelNote:'Size and outline of the camera follow the dimension drawing on page 83, and the size of the remote is from page 81. The places of the parts follow the drawings on pages 18 to 20, 27 and 28, and Sony\'s product pictures. The BRC-X1000 has the same housing, so parts of its model are used here. No maker logos are shown.',
 unsure:['How deep the slot in the back of the turning part is, and how far back the small block below the lens stands.','The colours of the underside and its switches, and four small holes there. Sony draws the holes but does not describe them.','The colour of the STANDBY lamp, of the infrared remote and of the option cards. The cards have no sizes in the manual, so they are as wide as the cover of the slot.','How deep the lens front is, and the contacts inside the connectors.'],
 gaps:[{t:'The ceiling brackets, the wire rope and the power cord holder are not on the model.',...CAM},
 {t:'The upper nameplate is empty here, because we do not show maker logos.',...CAM},
 'The manual also describes two optional devices: the RM-BR300 controller and the BRU-SF10 fibre unit. They are not on the model.',
 'The manual draws each menu page for one choice only. Items that it calls "not available" for other choices are hidden in the copy. The real camera may show them in another way.',
 'The manual says that the main menu shows the name of the card in the slot, but it draws only "CARD OPT". The copy shows that when you choose a card.',
 'Some values in the drawn menu pages differ from the list of factory values on pages 76 to 78, such as AGC and SHUTTER LIMIT. The copy starts with the list.',
 'The manual gives no factory value for the shutter speed. It stays empty until you choose one.',
 'The manual does not say if the POSITION buttons work while the menu is open. In the copy they do not.',
 'The picture in the copy is our own test picture. The speeds are not the real ones.'],
 sources:[['three-quarter front',''],['front','_1'],['rear','_2'],['upside down','_3'],['rear panel','_4']].map(([n,i])=>({n:'Sony product picture, '+n+' (hosted by Adorama)',url:img(i)}))});
}

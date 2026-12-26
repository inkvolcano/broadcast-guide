/* Sony VENICE (MPC-3610). Source: MPC-3610 Operating Instructions 4-735-109-14 (1), software version 4.0, Sony. Printed page = PDF page. */
{
/* link to a menu setting by its names, so it keeps working when menus.js is made again */
const G=(t,n)=>{for(const m in MENU)for(const p of MENU[m])if(p.t==t){const i=n?p.i.findIndex(i=>i.n==n):0;if(i<0)throw Error('No item '+n);return t+'|'+i}throw Error('No menu page '+t)};
const AB='Assignable Button',FF='You can give it another job in the menu. Press it to turn the function on or off.',CO='Use a 75 ohm coaxial cable.',V24='24 V, at most 1.0 A, with an 11 to 17 V supply. With 22 to 32 V, the same voltage as the supply, at most 2.0 A',LK='The light behind it is orange when the lock is on.';
const controls=[
/* operator side */
{id:'inlet',n:'Air inlet',g:'op',what:'The camera takes in cool air here.',use:'Keep it clear.',p:8,k:'fan ventilation heat',go:G('System Configuration','Fan Control')},
{id:'asg1',n:'ASSIGN button 1',label:'1',g:'op',what:'A button that you give a function yourself.',use:FF,p:[8,39,40],k:'user button custom shortcut',go:G(AB,'<1>'),try:[['Choose its function','uedit']]},
{id:'asg2',n:'ASSIGN button 2',label:'2',g:'op',what:'A button that you give a function yourself.',use:FF,p:[8,39,40],k:'user button custom shortcut',go:G(AB,'<2>'),try:[['Choose its function','uedit']]},
{id:'asgl',n:'ASSIGN lamps 1 and 2',g:'op',what:'Orange while the function of that button is on.',p:[8,39],k:'led light'},
{id:'mitem',n:'Mini display ITEM keys 1 to 3',g:'op',what:'Work the mini display.',pos:[['Up and down','Move the cursor or go through the values'],['● in the middle','Open the choices, and confirm']],p:[8,76,77],k:'arrow keys select',go:'act:mini',try:[['Show the cursor','mini']]},
{id:'mini',n:'Mini display',g:'op',what:'Shows frame rate, shutter, ND filter, exposure index and white balance. You can change them here too.',use:'After CLIPS it shows the clip that you play.',p:[8,76,77,78],k:'screen lcd operator',go:'act:mini'},
{id:'phi',n:'Image sensor mark (φ)',label:'φ',g:'op',what:'Sits level with the image sensor. Measure the distance to your subject from here.',p:8,k:'focus distance film plane tape measure'},
{id:'lockO',n:'LOCK switch, operator side',label:'LOCK',g:'op',what:'Locks the buttons on this side.',use:LK+' You choose which buttons it locks in the menu.',p:[8,68],k:'hold buttons do nothing',go:G('Switch & Rec Light','Lock Operator Side')},
{id:'homeO',n:'HOME button, operator side',label:'HOME',g:'op',what:'Goes back to the Home screen of the mini display.',use:'During playback, it takes the camera back to shooting.',p:[8,76],k:'back exit',try:[['Press it','mhome']]},
{id:'clipsO',n:'CLIPS button, operator side',label:'CLIPS',g:'op',what:'Shows your clips, so you can play them.',use:'The mini display shows one clip. The sub display shows the list. Press HOME to go back to shooting.',p:[8,78],k:'playback play review',go:'act:clips',try:[['Press it','clips']]},
{id:'recO',n:'REC button and lamp, operator side',label:'REC',g:'op',what:'Starts and stops recording. The lamp is lit while the camera records.',use:'The lamp flashes when there is an error or a warning.',p:[8,83,105],k:'record start stop tally',go:'act:rec',try:[['Press it','rec']]},
{id:'ractO',n:'REC ACTIVE lamp, operator side',g:'op',what:'Green when the REC button is enabled.',p:8,k:'led ready'},
{id:'asgl3',n:'ASSIGN lamp 3',label:'3',g:'op',what:'Orange while the function of ASSIGN button 3 is on. That button is on the front.',p:[8,39],k:'led light'},
{id:'power',n:'Power switch',label:'I / ⏻',g:'op',what:'Turns the camera on (I) and off (⏻).',use:'Turn it off before you take off the battery or the DC cable. Off, it still uses a little power, so remove the battery when you store the camera.',p:8,k:'on off start shutdown'},
{id:'phones',n:'Headphones connector',label:'∩',g:'op',what:'For headphones. The speaker goes quiet when you plug them in.',spec:[['Connector','Stereo mini jack']],p:[8,75,115],k:'audio monitor earphones',go:G('Audio Monitor','Monitor Level')},
{id:'speaker',n:'Built-in speaker',g:'op',what:'Plays the sound while you record or play, and gives the alarm sound with a warning.',p:[8,75,105],k:'buzzer beep audio',go:G('Audio Configuration','Alarm Level')},
{id:'net',n:'Network connector',label:'LAN',g:'cards',open:1,what:'For a network cable, so you can control the camera from a web browser.',spec:[['Connector','RJ-45']],use:'Set Network to LAN in the menu first. Then open http://, the IP address of the camera and /rm.html in the browser.',p:[8,79,81,115],k:'ethernet remote control lan ip',go:G('Network','Setting')},
{id:'netcover',n:'Network connector cover',g:'cards',what:'Protects the network connector. It folds down.',p:8,k:'door lid'},
/* cards */
{id:'cover',n:'Card cover',label:'PULL',g:'op',what:'Covers the SxS card slots. Pull it at the PULL mark.',p:[8,9,24],k:'door lid'},
{id:'access',n:'ACCESS lamps A and B',label:'A / B',g:'op',what:'Show what each SxS slot is doing.',pos:[['Red','The camera is reading or writing. Leave the card in and the power on'],['Green','Ready to record or play with this card'],['Off','No card, a card that does not work, or the other slot is chosen']],p:[8,24],k:'media led light'},
{id:'slots',n:'SxS memory card slots A and B',label:'A / B',g:'cards',open:1,what:'For SxS cards. Put the card in with its label to the right. Pull it out to remove it.',spec:[['Slot type','ExpressCard/34, two'],['All formats','SxS PRO+'],['MPEG 1080i and ProRes only','SxS PRO, SxS-1, XQD with the adaptor QDA-EX1'],['Clips per card','about 600']],use:'When one card is full, the camera goes on with the other.',p:[9,24,25,115],k:'media memory record card full',go:G('Format Media','SxS Slot A')},
{id:'caltermi',n:'Manufacturer calibration terminal',g:'cards',open:1,what:'Only for Sony service. Do not use it.',p:9},
{id:'slotsel',n:'SLOT SELECT button',label:'SLOT SEL',g:'cards',what:'Chooses which SxS card records or plays.',use:'It does nothing during recording or playback.',p:[9,24,75],k:'change card a b'},
/* assistant side */
{id:'sub',n:'Sub display',g:'as',what:'The main screen of the camera. It shows the settings and the state of the camera, and the menus.',use:'To change the brightness of both displays, hold BACK on the Home screen and turn the SEL/SET dial.',p:[9,30,31,32],k:'lcd screen brightness',go:'act:home',try:[['Show Home','home']]},
{id:'items',n:'Sub display ITEM keys 1 to 6',g:'as',what:'Each key does what the screen shows next to it.',pos:[['1','FPS'],['2','Exposure index (EI)'],['3','Shutter'],['4','ND filter'],['5','LUT'],['6','White balance']],use:'These are the jobs on the Home screen.',p:[9,33,43],k:'soft keys select',go:'act:fps',try:[['Key 1: FPS','fps'],['Key 2: EI','ei'],['Key 4: ND','nd'],['Key 6: WB','wb']]},
{id:'homeA',n:'HOME button, assistant side',label:'HOME',g:'as',what:'Goes back to the Home screen of the sub display.',use:'During playback, it takes the camera back to shooting.',p:[9,33],k:'back exit',try:[['Press it','home']]},
{id:'menu',n:'MENU button',label:'MENU / FULL MENU',g:'as',what:'Opens the menu.',pos:[['Press','Menu with the settings that you need most'],['Hold for 2 seconds','Full menu with all settings']],use:'Press it again to go back.',p:[9,43,54],k:'settings setup',go:'act:menu',try:[['Press it','menu'],['Hold it','full']]},
{id:'user',n:'USER button',label:'USER',g:'as',what:'Shows your own five functions on ITEM keys 1 to 5.',use:'ITEM key 6 (Edit) lets you choose the functions, also for the ASSIGN buttons.',p:[10,39],k:'custom shortcut favourites',go:'act:user',try:[['Press it','user']]},
{id:'clipsA',n:'CLIPS button, assistant side',label:'CLIPS',g:'as',what:'Shows the list of clips, so you can play them.',use:'Press HOME to go back to shooting.',p:[10,73,75],k:'playback play review thumbnail',go:'act:clips',try:[['Press it','clips']]},
{id:'selset',n:'SEL/SET dial (MENU dial)',label:'SEL/SET',g:'as',what:'Turn it to move through a list or change a value. Press it to choose.',p:[9,33,43,54],k:'wheel jog enter',go:'act:menu'},
{id:'back',n:'BACK button',label:'BACK',g:'as',what:'Goes one level up in the menu, or cancels a setting or a process.',use:'Hold it on the Home screen and turn the dial for the display brightness.',p:[9,10],k:'cancel return'},
{id:'lockA',n:'LOCK switch, assistant side',label:'LOCK',g:'as',what:'Locks the buttons on this side.',use:LK+' You choose which buttons it locks in the menu.',p:[10,68],k:'hold buttons do nothing',go:G('Switch & Rec Light','Lock Assistant Side')},
{id:'recA',n:'REC button and lamp, assistant side',label:'REC',g:'as',what:'Starts and stops recording. The lamp is lit while the camera records.',use:'The lamp flashes when there is an error or a warning.',p:[10,83,105],k:'record start stop tally',go:'act:rec',try:[['Press it','rec']]},
{id:'ractA',n:'REC ACTIVE lamp, assistant side',g:'as',what:'Green when the REC button is enabled.',p:10,k:'led ready'},
{id:'asg4',n:'ASSIGN button 4',label:'4',g:'as',what:'A button that you give a function yourself.',use:FF,p:[9,39,40],k:'user button custom shortcut',go:G(AB,'<4>'),try:[['Choose its function','uedit']]},
{id:'asgl4',n:'ASSIGN lamp 4',g:'as',what:'Orange while the function of ASSIGN button 4 is on.',p:[9,39],k:'led light'},
{id:'sdacc',n:'SD card ACCESS lamp',label:'SD',g:'as',what:'Shows what the SD card slot is doing. The slot is on the underside.',pos:[['Red','The camera is reading or writing. Leave the card in'],['Green','The card is ready'],['Off','No card, or a card that does not work']],p:[10,26],k:'led light'},
{id:'audiosw',n:'AUDIO IN switch',label:'LINE / AES/EBU / MIC',g:'as',what:'Matches AUDIO IN to what you connect.',pos:[['LINE','Analogue sound equipment'],['AES/EBU','Digital sound equipment'],['MIC','Microphone']],p:9,k:'sound input select',go:'act:audio'},
{id:'p48',n:'+48V lamp',label:'48V',g:'as',what:'Green when the switch is at MIC and AUDIO IN supplies 48 V.',use:'You turn 48 V on or off in the menu.',p:[9,67],k:'phantom power led',go:G('Audio Configuration','Phantom Power +48V')},
{id:'audioin',n:'AUDIO IN connector',g:'as',what:'For sound, two channels in one plug.',spec:[['Connector','XLR, 5 pins, female'],['LINE or MIC','CH-1 and CH-2'],['AES/EBU','CH-1/2 and CH-3/4']],p:[10,115],k:'xlr microphone mic sound',go:G('Audio Input','CH-1 Audio Select')},
{id:'hook',n:'Tape measure hook',label:'φ',g:'as',what:'Hook a tape measure on it. It sits level with the image sensor, so you measure the exact distance to your subject.',p:9,k:'focus distance film plane'},
/* front */
{id:'pl',n:'PL lens mount adaptor',g:'front',what:'Holds PL lenses. Take it off to use E-mount lenses.',spec:[['Flange focal length','52 mm'],['Screws','six hex, 2.5 mm, 0.8 N·m']],use:'Switch the camera off, take off the battery and put the camera on its back. Use the switch below the model to see what is behind it.',p:[10,19,20,114],k:'lens attach change remove',go:G('Lens Configuration','PL-Mt Interface Position')},
{id:'pllever',n:'PL mount lever',g:'front',what:'Turn it clockwise to lock the lens, and counterclockwise to release it.',use:'Hold the lens with your other hand. Do not turn the lens itself.',p:19,k:'lens lock remove'},
{id:'emount',off:'pl',n:'E-mount',g:'front',what:'Takes E-mount lenses, once the PL adaptor is off. Line up the white marks and push the lens in.',spec:[['Flange focal length','18 mm']],p:[21,114],k:'lens attach alpha',go:G('Lens Configuration','E-Mount Shading Comp.')},
{id:'elever',off:'pl',n:'E-mount lever',g:'front',what:'Turn it counterclockwise to lock the lens.',use:'To release it, push the lock switch up and turn the lever clockwise. The lock switch is not on the model.',p:21,k:'lens lock remove'},
{id:'sensor',off:'pl',n:'Image sensor',g:'front',what:'A full-frame sensor. The menu chooses how much of it you use.',spec:[['Size','35 mm full size'],['Pixels','24.8 million in total'],['Base ISO','500 and 2500'],['Latitude','15+ stops']],use:'Clean only the filter in front of it, after you take off the adaptor.',p:[20,38,114],k:'full frame imager cmos',go:G('Basic Setting','Imager Mode')},
{id:'asg3',n:'ASSIGN button 3',label:'3',g:'front',what:'A button that you give a function yourself. Its lamp is on the operator side.',use:FF,p:[10,39,40],k:'user button custom shortcut',go:G(AB,'<3>'),try:[['Choose its function','uedit']]},
{id:'vf',n:'VF connector',label:'VF',g:'front',what:'For the cable of the viewfinder DVF-EL200 or DVF-L700.',spec:[['Connector','LEMO, 26 pins']],use:'Connect it with the camera off. Line up the red marks. The DVF-L700 needs a different cable.',p:[10,22,115],k:'viewfinder eyepiece cable',go:G('VF Display')},
{id:'lens',n:'LENS connector',label:'LENS',g:'front',what:'For the cable of a lens, so a computer, phone or tablet can control iris, focus and zoom.',spec:[['Connector','12 pins'],['Needs','software 4.0 or later']],use:'Sony does not promise that it works together with an E-mount lens.',p:[10,21],k:'servo motor control',go:G('Lens Configuration','Lens 12pin')},
{id:'v24f',n:'24V OUT connector, front',label:'24V OUT',g:'front',what:'Gives power to an accessory. It can also start a recording and show that the camera records.',spec:[['Connector','Fischer, 3 pins'],['Power',V24],['Pins','1 GND, 2 24 V, 3 REC tally and trigger']],use:'The maximum is for both 24V OUT connectors together.',p:[10,90,114],k:'power supply accessory tally'},
/* rear connectors */
{id:'v24r',n:'24V OUT connector, rear',label:'24V OUT',g:'conn',what:'Gives power to an accessory. It can also start a recording and show that the camera records.',spec:[['Connector','Fischer, 3 pins'],['Power',V24],['Pins','1 GND, 2 24 V, 3 REC tally and trigger']],use:'The maximum is for both 24V OUT connectors together.',p:[11,90,114],k:'power supply accessory tally'},
{id:'hdmi',n:'HDMI OUT connector',label:'HDMI',g:'conn',what:'Sends the picture to a monitor or TV.',spec:[['Connector','HDMI type A']],p:[11,90,115],k:'video output',go:G('Output Format','HDMI')},
{id:'sdi',n:'SDI OUT 1 to 4 connectors',label:'SDI OUT',g:'conn',what:'Send the picture to monitors or recorders. You set 1 and 2 as a pair, and 3 and 4 as a pair.',spec:[['Connector','BNC'],['Signal','HD SDI and 3G-SDI (Level B)']],use:CO+' An external recorder can start together with the camera.',p:[11,90,115],k:'video output monitor recorder',go:G('Output Format','SDI 1/2')},
{id:'dcin',n:'12V/24V DC input connector',label:'12V 24V',g:'conn',what:'For an external power supply. It goes before the battery.',spec:[['Connector','XLR, 4 pins, male'],['Voltage','11 to 17 V or 22 to 32 V DC'],['Pins','1 GND, 4 DC IN']],use:'Set the power switch to off before you connect a 22 to 32 V supply. Do not change directly between the two voltages.',p:[11,16,114],k:'power supply mains adaptor',go:G('DC Voltage Alarm')},
{id:'v12',n:'12V OUT connector',label:'12V OUT',g:'conn',what:'Gives power to an accessory. It can also start a recording and show that the camera records.',spec:[['Connector','Hirose, 4 pins'],['With an 11 to 17 V supply','the same voltage, at most 1.0 A'],['With a 22 to 32 V supply','15 V, at most 0.8 A'],['Pins','1 GND, 2 REC tally, 3 REC trigger, 4 +12 V']],p:[11,90,114],k:'power supply accessory tally'},
{id:'monitor',n:'MONITOR OUT connector',label:'MONITOR OUT',g:'conn',what:'Sends an HD picture to a monitor.',spec:[['Connector','BNC'],['Signal','HD SDI, no sound and no timecode']],use:CO,p:[11,90,115],k:'video output sdi',go:G('Output Format','Monitor')},
{id:'genlock',n:'GENLOCK connector',label:'GENLOCK',g:'conn',what:'Takes a reference signal, so several cameras run in step.',spec:[['Connector','BNC'],['Signal','HD-SDI 1.5G (interlaced or PsF), HD Y or SD VBS']],p:[11,92,115],k:'sync reference multicam',go:G('Genlock','Input Source')},
{id:'tc',n:'TC IN connector',label:'TC IN',g:'conn',what:'Takes the timecode of another device.',spec:[['Connector','BNC']],use:'Set the timecode mode to Preset F-Run (Ext-Lk) and give the camera a reference on GENLOCK too.',p:[11,92,115],k:'timecode sync',go:G('Timecode','Mode')},
{id:'aux',n:'AUX connector',label:'AUX',g:'conn',what:'Sends the timecode to another device.',spec:[['Connector','LEMO, 5 pins'],['Pins','4 TC OUT, 5 GND (1 is for the factory)']],p:[11,91,115],k:'timecode output'},
{id:'remote',n:'REMOTE connector',label:'REMOTE',g:'conn',what:'For a remote control unit, such as the RM-B170 or RCP-1500.',spec:[['Connector','8 pins']],use:'With RM/RCP Paint Control on, you set exposure and colours on the remote only.',p:[11,68,115],k:'paint control rcp rm',go:G('System Configuration','RM/RCP Paint Control')},
/* rear */
{id:'battmount',n:'Battery pack mount',g:'rear',what:'Holds a BP-FL75 or BP-FLX75 battery. Push it in and slide it down until it locks.',spec:[['Working time','about 60 minutes with a BP-FLX75']],p:[11,16,114],k:'power accu v-mount',go:G('Battery','Near End:Info Battery')},
{id:'battterm',n:'Battery attachment terminal',g:'rear',what:'Connects the battery to the camera.',p:[11,16],k:'contacts'},
{id:'battrel',n:'Battery release lever',g:'rear',what:'Press it and slide the battery up to take it off.',p:[11,16],k:'remove unlock'},
/* top */
{id:'handle',n:'Handle',g:'top',what:'For carrying the camera. It slides on the mount, and you can turn it around.',spec:[['Length','165 mm'],['Holes','1/4-20, 3/8-16 and M3']],p:[18,115,116],k:'grip carry'},
{id:'hlock',n:'Lock lever of the handle',g:'top',what:'Locks the handle on the camera.',use:'Check that it is tight before you lift the camera. You can add a lock screw with a 5 mm hex wrench. To take the handle off, loosen the lever, press the release button and slide it off.',p:18,k:'loose remove'},
{id:'release',n:'Release button',g:'top',what:'Press it to slide the handle or the VF attachment off the mount.',use:'Loosen the lock lever first.',p:[12,18],k:'remove take off'},
{id:'topmount',off:'handle',n:'Handle/VF attachment mount',g:'top',what:'Rail for the handle and the viewfinder attachment.',p:[12,18],k:'rail slide'},
{id:'topholes',n:'Accessory mounting screw holes',g:'top',what:'For accessories.',spec:[['3/8-16 UNC','10 holes'],['1/4-20 UNC','8 holes'],['Screw goes in','10 mm or less']],p:[12,116],k:'thread rig cage'},
{id:'usb',n:'External device connector',g:'top',what:'For the wireless adaptor CBK-WA02, or a USB stick that updates the AXS-R7 recorder.',spec:[['Connector','USB type A']],use:'Turn the camera off before you connect the adaptor.',p:[12,29,79,115],k:'usb wifi wireless lan update',go:G('Network','Setting')},
{id:'usbcover',n:'Cover of the external device connector',g:'top',what:'Moves to the side to open. It is open here.',p:12,k:'lid door'},
{id:'vfatt',n:'VF attachment',g:'vf',what:'Holds a viewfinder next to the camera. You can move it to the front, rear, left or right.',p:[18,22,23],k:'viewfinder arm rods'},
{id:'vfmount',n:'Viewfinder mount',g:'vf',what:'The shoe of the viewfinder goes into this groove.',use:'Lock it with the lever on the viewfinder. The viewfinder is sold separately.',p:22,k:'dvf-el200 dvf-l700 eyepiece'},
{id:'vfrod',n:'Front/rear rod lock levers',g:'vf',what:'Loosen them to move the viewfinder forward or back. Then tighten them.',use:'Pull a lever out to turn it to a handier position.',p:22,k:'adjust slide'},
{id:'vflock',n:'Rod lock lever at the front',g:'vf',what:'Loosen it to move the viewfinder left or right, or up and down.',use:'If the viewfinder falls when you loosen the lever, tighten the lock screw next to it (3 mm hex).',p:23,k:'adjust height tilt'},
{id:'clamper',n:'Clamper',g:'vf',what:'Keeps the viewfinder cable in place.',p:22,k:'cable clip strain relief'},
/* underside */
{id:'tripod',n:'Tripod plate attachment holes',g:'base',what:'For a tripod plate.',spec:[['3/8-16 UNC','4 holes'],['1/4-20 UNC','2 holes'],['Screw goes in','9 mm or less']],p:[12,116],k:'thread mount'},
{id:'botcover',n:'Bottom cover',g:'base',what:'Remove its four hex screws to take it off.',p:12,k:'plate'},
{id:'sd',n:'SD card slot',label:'SD',g:'base',what:'For an SD card with settings, looks and updates. It does not record video.',spec:[['Cards','SDHC up to 32 GB, SD up to 2 GB']],use:'Press the card in lightly to take it out.',p:[12,26],k:'memory setup file lut',go:G('All File','Save SD Card')},
{id:'vent',n:'Air vent',g:'base',what:'Warm air leaves the camera here.',use:'Keep it clear.',p:12,k:'fan heat exhaust hot',go:G('System Configuration','Fan Control')}];
const how=(n,what,p,x={})=>({n,what,p,...x}),W=(n,what,p=105)=>({n,what,p});
const tabs=[
{n:'How to',items:[
 how('Set the clock','The first time you turn the camera on, it asks for the date and time. Later, use Clock Set in the Maintenance menu.',17,{go:G('Clock Set','Date')}),
 how('Choose the recording format','Press MENU and open Project. Choose Imager Mode and Project Frame Rate first. The formats that you can choose depend on them.',[44,48,49],{go:G('Basic Setting','SxS Rec Format')}),
 how('Use the whole sensor','6K and 5.7K need the Full Frame license. Without it, the camera uses the 4K and 3.8K areas.',[38,58,72],{go:G('Basic Setting','Imager Mode')}),
 how('Record a second, smaller file','Choose XAVC for the SxS card and then a Sub Rec Format. Both files go on the same card.',[51,84],{go:G('Basic Setting','Sub Rec Format')}),
 how('Record RAW or X-OCN','This needs the AXS-R7 recorder (option) on the back of the camera. Then choose an AXS Rec Format.',[27,28],{go:G('Basic Setting','AXS Rec Format')}),
 how('Keep the seconds before you press REC','Turn Cache Rec Select on. The camera then keeps up to 30 seconds.',[59,84],{go:G('Special Recording','Cache Rec Select')}),
 how('Change the base ISO','Press ITEM key 2, then ITEM key 4 (Change Base), then keys 1 and 3 together.',34,{go:'act:base'}),
 how('Show the look on one monitor and Log on another','Press ITEM key 5 on the Home screen and choose for each output.',34,{go:'act:lut'}),
 how('Load your own LUT','Put the .cube file in the folder PRIVATE\\SONY\\PRO\\LUT on an SD card. It needs 17 or 33 points.',[35,57,85],{go:G('Look File','Load User 3D LUT')}),
 how('Load an ASC CDL','Put the .cdl file in the folder PRIVATE\\SONY\\PRO\\CDL on an SD card.',[35,57,85],{go:G('Look File','Load ASC CDL')}),
 how('Check the exposure with false colour','Give VF False Color or Monitor False Color to a button. Each colour stands for a range of brightness.',[65,85],{go:G('False Color')}),
 how('See less flicker in the viewfinder','Turn Double Speed Scan on when you shoot at 23.98 to 29.97 frames. The shutter then stays at 180 degrees or less.',[66,85],{go:G('VF Function','Double Speed Scan')}),
 how('Give a button a function','Press USER, then ITEM key 6 (Edit). Choose the button and then the function.',39,{go:'act:uedit'}),
 how('Play a clip','Press CLIPS, choose a clip with the dial and press ITEM key 3 (Play).',[73,74,75],{go:'act:clips'}),
 how('Watch the last clip','Give Rec Review to one of ASSIGN buttons 1 to 4 and press it after you stop.',84,{go:G('Assignable Button','<1>')}),
 how('Control the camera from a phone or computer','Connect it to the network and open http://, the IP address and /rm.html. Sign in with the name and password from Authentication.',[79,80,81,82],{go:G('Network','Setting')}),
 how('Save all settings','Put an SD card in the camera and choose Save SD Card.',59,{go:G('All File','Save SD Card')}),
 how('Repair bad pixels','Run APR. The camera asks for it when it has not been done for some time.',[70,105],{go:G('APR','APR')}),
 how('Put everything back to the factory settings','Use Reset to Default in the Maintenance menu.',72,{go:G('Reset to Default','Reset')})]},
{n:'Versions and licenses',items:[
 W('This guide','Follows the manual for software version 4.0.',1),W('Full Frame license','Adds the 6K and 5.7K imager modes.',[38,72]),W('Anamorphic license','Adds 4K 6:5, 4K 4:3 and 4K 4:3 Surround View, and de-squeeze.',[38,59,72]),W('High Frame Rate license','Adds more than 60 frames per second and 4K 2.39:1 at 120.',[55,72]),W('AXS-R7','Recorder for RAW and X-OCN. Its software must fit the software of the camera. Camera 4.0 needs AXS-R7 4.0.',27),W('VENICE 2 (MPC-3628)','A different, later camera. This guide is not for it.',1)]},
{n:'Warnings',what:'Messages on the sub display. The REC lamp flashes.',p:105,items:[
 W('E and a code','The camera may be broken. Turn it off and check the equipment, cables and cards. If it comes back, ask Sony service.'),W('Media Full','The SxS card is full. Change it now.'),W('Battery End','The battery is empty. You cannot record. Charge it.'),W('Insufficient Voltage','The voltage of the power supply is too low. You cannot record. Use another one.'),W('Temperature High','The camera is hot. Turn it off and let it cool down.'),W('AXS Recorder Temp. High','The AXS-R7 is hot. Turn the camera off and let it cool down.'),W('AXS Firmware Mismatch','Update the software of the AXS-R7.'),W('EXT. I/F Signal Error','Check the connection to the AXS-R7.'),W('Lens Signal Error','Check the connection to the lens.'),
 W('Battery Error, Please Change Battery','The battery has a fault. Use another one.'),W('Backup Battery End','The backup battery is nearly empty and must be replaced.'),W('Cannot Use SxS(A), Please Change','The card has partitions or too many clips. Use another card.'),W('Unsupported File System','Format the card in this camera, or use another card.',106),W('SxS(A) Needs to be Restored','Restore the card. The camera asks if it should do this.',[25,106]),W('Recording Stopped','The card gave an error. If it happens again, replace the card.',106),W('Fan Stopped','The fan does not work. Turn the camera off and ask Sony service.',106),W('Input AES/EBU is not Pro Use','Connect a professional AES/EBU signal.',106),W('Abnormal Lens Communication','Check PL-Mt Interface Position in the menu.',106),W('Please Execute APR','Press the dial to repair the bad pixels.',106),W('License days remaining','A license stops after that number of days.',106)]}];
/* ---------- model. Scale: 1 unit = 30 mm. All sizes come from the dimension drawing on p. 116, measured with a millimetre grid; the assistant's side comes from p. 9 and the connectors from p. 11, scaled to the same body.
   x = mm behind the front plate, h = mm above the lens axis, z = mm out from the lens axis to the operator's side (assistant's side is negative). ---------- */
const A=Math.PI,mm=m=>m/30,X=m=>(m-70)/30,H=m=>m/30-1.3,Z=m=>m/30,LC=0;
function build(k,id){
 const T=k.T,add=k.put,P=k.part,sc=k.scene,M=(c,r,m=.1,o={})=>k.mat(c,{roughness:r,metalness:m,...o});
 const BODY=M('#303236',.82,.06),HAN=M('#111315',.55,.12),DARK=M('#101112',.75),SAT=M('#1b1d1f',.5,.2),RUB=M('#0d0e0f',.92,0),BLK=M('#08090a',.6),HOLE=M('#020203',.95,0),LEV=M('#2b2d30',.48,.2),SIL=M('#a3a5a4',.3,.9),DSIL=M('#7a7d7e',.4,.8),GOLD=M('#d6b257',.3,.9),WHT=M('#e4e6e4',.6,0),GLOSS=M('#0c0d0f',.28,.3);
 const YEL='#e0a02a',dim='#e2e5e6';
 const rs=(pts,r0=0,C=T.Shape)=>{/* holes run counterclockwise, or their walls face the wrong way */if(C==T.Path&&pts.reduce((v,p,i)=>{const q=pts[(i+1)%pts.length];return v+p[0]*q[1]-q[0]*p[1]},0)<0)pts=[...pts].reverse();const s=new C,n=pts.length,V=i=>new T.Vector2(pts[(i+n)%n][0],pts[(i+n)%n][1]);for(let i=0;i<n;i++){const p=V(i),a=V(i-1),b=V(i+1),r=Math.min(pts[i][2]??r0,p.distanceTo(a)*.48,p.distanceTo(b)*.48),u=p.clone().add(a.clone().sub(p).setLength(r)),v=p.clone().add(b.clone().sub(p).setLength(r));r?0:(u.copy(p),v.copy(p));i?s.lineTo(u.x,u.y):s.moveTo(u.x,u.y);if(r)s.quadraticCurveTo(p.x,p.y,v.x,v.y)}s.closePath();return s};
 const plane=(o,x,n,par=null)=>{const z=new T.Vector3(...n).normalize(),a=new T.Vector3(...x);a.addScaledVector(z,-a.dot(z)).normalize();const y=z.clone().cross(a),g=k.group(par,...o);g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(a,y,z));return g};
 const tube=(pts,r,m,c)=>k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)),!!c,'catmullrom',.02),pts.length*4,r,8,!!c),m);
 const mesh=(pos,idx,m)=>{const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();const o=k.mesh(g,m.clone());o.material.side=T.DoubleSide;return o};
 /* slab: side outline [x mm, h mm, corner mm] from z0 to z1 mm */
 const slab=(pts,z0,z1,m,b=.04,hole,par=sc)=>{const f=a=>a.map(([x,y,r])=>[X(x),H(y),(r||0)/30]),s=rs(f(pts));if(hole)(Array.isArray(hole[0][0])?hole:[hole]).forEach(q=>s.holes.push(rs(f(q),0,T.Path)));return add(par,k.ext(s,mm(z1-z0),m,b),0,0,Z(z0))};
 /* loft: solid between rings of [x,h,z] mm with flat faces and closed ends */
 const loft=(R,m,ends=3,par=sc)=>{const v=[],q=(...a)=>a.forEach(p=>v.push(X(p[0]),H(p[1]),Z(p[2]))),n=R[0].length;for(let r=0;r<R.length-1;r++)for(let i=0;i<n;i++){const j=(i+1)%n;q(R[r][i],R[r][j],R[r+1][i]);q(R[r][j],R[r+1][j],R[r+1][i])}
  [R[0],R.at(-1)].forEach((r,e)=>{if(!(ends>>e&1))return;const sx=Math.max(...r.map(p=>p[0]))-Math.min(...r.map(p=>p[0])),sz=Math.max(...r.map(p=>p[2]))-Math.min(...r.map(p=>p[2])),u=sx>sz?0:2;T.ShapeUtils.triangulateShape(r.map(p=>new T.Vector2(p[u],p[1])),[]).forEach(t=>q(...t.map(i=>r[i])))});return add(par,mesh(v,[...Array(v.length/3).keys()],m))};
 const RG=k.face(null,'rear',0,0,0),FF=k.face(null,'front',0,0,0),LF=k.face(null,'left',0,0,0),RS=k.face(null,'right',0,0,0);
 /* fr, barm: outline [out from the lens axis, height, corner] in mm, seen from the front or the rear, carried from x0 to x1 */
 const fr=(pts,x0,x1,m,b=.05,par=FF,hole)=>{const f=a=>a.map(([z,h,r])=>[Z(z),H(h),(r||0)/30]),s=rs(f(pts));if(hole)s.holes.push(rs(f(hole),0,T.Path));return add(par,k.ext(s,mm(x1-x0),m,b),0,0,-X(x1))};
 /* pr: solid from rings [z mm, [[x,h],...]] with flat faces */
 const pr=(R,m)=>{const v=[],q=(...a)=>a.forEach(p=>v.push(...p)),P=R.map(([z,p])=>p.map(([x,h])=>[X(x),H(h),Z(z)])),n=P[0].length;for(let r=0;r<P.length-1;r++)for(let i=0;i<n;i++){const j=(i+1)%n;q(P[r][i],P[r][j],P[r+1][i]);q(P[r][j],P[r+1][j],P[r+1][i])}for(const r of[P[0],P.at(-1)])T.ShapeUtils.triangulateShape(r.map(p=>new T.Vector2(p[0],p[1])),[]).forEach(t=>q(...t.map(i=>r[i])));return add(sc,mesh(v,[...Array(v.length/3).keys()],m))};
 /* open: wall between rings, without end caps */
 const open=(R,m)=>{const v=[],n=R[0].pts.length,q=(r,i)=>[r.x,...r.pts[i%n]];for(let r=0;r<R.length-1;r++)for(let i=0;i<n;i++){const a=q(R[r],i),b=q(R[r],i+1),c=q(R[r+1],i),d=q(R[r+1],i+1);v.push(...a,...c,...b,...b,...c,...d)}return mesh(v,[...Array(v.length/3).keys()],m)};
 /* vext: outline seen from the top [x mm, z mm, corner mm], from height h0 to h1 */
 const vext=(pts,h0,h1,m,b=.04,par=sc,hole)=>{const g=plane([0,0,0],[1,0,0],[0,1,0],par),f=a=>a.map(([x,z,r])=>[X(x),-Z(z),(r||0)/30]),s=rs(f(pts));if(hole)s.holes.push(rs(f(hole),0,T.Path));return add(g,k.ext(s,mm(h1-h0),m,b),0,0,H(h0))};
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
 {
 const bx=(x0,x1,z0,z1,h0,h1,m=BODY,b=.03,par=sc)=>add(par,k.rbox(mm(x1-x0),mm(h1-h0),mm(z1-z0),Math.max(.02,b*1.3),m,b),X((x0+x1)/2),H((h0+h1)/2),Z(z0));
 const FC=[sc,TG,LF,RS,FF,RG],XT={},wrap=(id,fn)=>{const had=FC.map(f=>new Set(f.children));fn();XT[id]=FC.map((f,i)=>{const n=f.children.filter(c=>!had[i].has(c)),g=k.group();n.forEach(c=>g.add(c));f.add(g);return g})};
 const tl=(x,h,t,s=.075,c=dim)=>L(x,h,57.62,k.text(t,{h:s,color:c})),tr=(x,h,t,s=.075,c=dim)=>Q(x,h,76.12,k.text(t,{h:s,color:c}));
 const lampM=(c='#33251a')=>M(c,.35,.05),led=(r,c)=>{const g=new T.Group;g.add(k.ring(r*1.25,r,.012,BLK));g.add(k.cyl(r,.016,lampM(c),{seg:24}));return g};
 const btn=(r,s,o={})=>{const g=new T.Group;g.add(k.ring(r*(o.o||1.3),r*1.03,.02,SAT));g.add(k.cyl(r,.05,BLK,{top:r*.92}));if(o.dot)add(g,k.cyl(r*.24,.006,WHT,{seg:24}),0,0,.05);else if(s)add(g,k.text(s,{h:o.h||r*.95,color:o.c||'#e8eaea'}),0,0,.056);return g};
 const cap=(w,h,s)=>{const g=new T.Group;g.add(k.frame(mm(w+4.2),mm(h+4.2),.02,mm(1.9),mm(h/2+2.1),SAT));g.add(k.rbox(mm(w),mm(h),.05,mm(h/2-.01),BLK,.015));add(g,k.text(s,{h:.088,color:'#e8eaea'}),0,0,.056);return g};
 /* ===== body ===== */
 const top=(z0,z1,r0=14,r1=14)=>[[z0,60],[z1,60],[z1,79.6,r1],[z0,79.6,r0]];
 fr([[-57.5,-73,14],[57,-73,14],[57,79.6,14],[-57.5,79.6,14]],0,15.4,BODY,.04);
 fr([[-57.5,-72.6,13],[57,-72.6,13],[57,79.6,14],[-57.5,79.6,14]],15.7,50,BODY,.02);
 bx(15.2,15.9,-56.8,56.4,-66,66,DARK,0);
 fr(top(-57.5,57),49.8,138,BODY,.01);fr(top(-46.5,57,8),137.8,167.6,BODY,.01);fr([[-46.5,-55.4,5],[57,-55.4,5],[57,79.6,14],[-46.5,79.6,8]],168,174.6,BODY,.04);bx(167.4,168.2,-45,56,-54,70,DARK,0);
 /* core and the assistant's lower side with its slope */
 fr([[-57.5,62],[-57.5,-36],[-50,-36],[-38,-51],[-38,-55.2],[36,-55.2],[36,62]],49.8,122.6,BODY,.01);
 fr([[-57.5,62],[-57.5,-55.2],[36,-55.2],[36,62]],122.4,138,BODY,.01);fr([[-46.5,62],[-46.5,-55.2],[36,-55.2],[36,62]],137.8,168,BODY,.01);
 bx(113,162.5,35.5,36.6,-31.5,56.3,HOLE,0);
 /* operator's skin with the card block and the network recess cut out */
 slab([[49.8,62],[49.8,-72.4],[50.3,-72.4],[61.5,-55.2],[167.8,-55.2],[167.8,62]],35.8,56.7,BODY,.012,[[[113,56.3],[162.5,56.3],[162.5,-31.5],[113,-31.5]],[[126.6,-37.8],[150.4,-37.8],[150.4,-54.6],[126.6,-54.6]]]);
 slab([[49.8,-54],[49.8,-72.4],[50.3,-72.4],[62,-54]],-42,36,BODY,.01);
 bx(126,151,36,37,-55,-37,HOLE,0);
 /* flare below the REC button, p. 116 */
 LF.add(tube([[X(62),H(-55),Z(57)],[X(68),H(-43.8),Z(57)],[X(71),H(-40.5),Z(57)],[X(77),H(-37.6),Z(57)]],.012,DARK));
 /* lower box and its plates */
 slab([[47.6,-54],[150.6,-54],[150.6,-57.6,2],[142,-73,6],[47.6,-73]],-36,36,DARK,.04);
 /* ===== assistant's module ===== */
 const MO=[[4,-50],[4,-76,3],[125,-76,20],[134,-78,20],[148.6,-85.6,1],[156.5,-70.5],[162.6,-47],[150,-44]];
 vext(MO,-36,65.4,BODY,.035);
 vext([[122.6,-36],[122.6,-76,3],[128,-76.5,8],[147.4,-85,1],[155.6,-69.8],[161.5,-46],[150,-36]],-53.6,-35.6,BODY,.03);
 vext([[149,-44],[166.8,-47],[168,-49,1],[163,-73,1],[158,-72],[150,-70]],-57,63.6,BODY,.03);
 vext([[137.6,-40],[137.6,-57.2],[142,-58],[151.6,-61.2,2],[160,-46.6],[163,-36]],62,78.4,BODY,.03);
 {const r=(x,b,s)=>[[x,-35,-76],[x,b,-76],[x,s,-52],[x,-35,-52]];loft([r(4,-58,-71.4),r(38,-58,-71.4),r(50,-49.4,-52),r(57,-40.6,-41.4),r(64,-36.2,-36.4)],BODY)}
 vext([[105.4,-74],[105.4,-79.6,2],[129,-79.6,2],[131,-74]],-8,-.1+30,BODY,.03).visible=false;
 /* ===== top plate: two rails with threads, ribs between them ===== */
 {const g=new T.Group;for(const s of[-1,1]){vext(s<0?[[4.4,-32.6,3],[142.4,-32.6,3],[142.4,-11.6],[4.4,-11.6]]:[[4.4,11.6],[142.4,11.6],[142.4,32.6,3],[4.4,32.6,3]],79.4,85.5,BODY,.05)}
  g.add(k.rbox(mm(22.6),mm(138),mm(1.4),.01,SAT,0));for(let i=0;i<9;i++)add(g,k.box(mm(.9),mm(138),mm(.8),DSIL),mm(-9.6+i*2.4),0,mm(1.4));P('topmount',D(73.4,0,79.5,g),{zoom:10,n:[0,-.4,1],at:[0,-mm(40),mm(2)]});
  const h=new T.Group;for(const z of[-25,25]){for(const x of[31,55.5,80,104.5,129])add(h,thread(mm(4.3)),-mm(z),-X(x),0);for(const x of[43,67.6,92,116.6])add(h,thread(mm(3)),-mm(z),-X(x),0)}P('topholes',add(TG,h,0,0,H(85.55)),{zoom:10,at:[-mm(25),-X(104.5),0]});
  for(const z of[-37,37])for(const x of[24.6,86.4,148])D(x,z,79.62,scr(mm(3.4),DARK))}
 {const g=new T.Group;g.add(k.ring(mm(4.4),mm(3.3),mm(.7),SAT));g.add(k.cyl(mm(3.2),mm(4),SAT,{top:mm(2.9)}));P('release',D(150,19.8,79.6,g),{press:1,zoom:7});D(148.4,12.6,79.6,k.cyl(mm(1.4),.006,HOLE))}
 /* external device connector with its sliding cover, open as on p. 12 */
 {vext([[155.6,-17.6,2],[168,-17.6,2],[168,54,3],[155.6,54,3]],79.4,80.3,SAT,.01);const g=new T.Group;g.add(k.rbox(mm(10.4),mm(21.8),.02,mm(3.6),SAT,.006));add(g,k.rbox(mm(6.7),mm(14.2),.02,.01,DSIL,0),0,0,.012);add(g,k.rbox(mm(5),mm(12.3),.012,0.01,HOLE,0),0,0,.024);add(g,k.box(mm(1.8),mm(11.4),.02,WHT),-mm(1),0,.03);g.rotation.z=A/2;P('usb',D(161.8,0,80.3,g),{zoom:7});
  const c=new T.Group;c.add(k.rbox(mm(22.5),mm(10.6),mm(2.4),mm(4),SAT,.03));for(let i=-1;i<2;i++)add(c,k.box(mm(1.2),mm(7.4),.02,BLK),mm(i*5.5),0,mm(2.4));P('usbcover',D(161.8,39.6,80.3,c),{zoom:7});bx(156.6,164.6,15,24,80.2,81.2,SAT,.01)}

 /* ===== operator's side ===== */
 {const g=new T.Group;for(const h of[53.7,47,40.3,33.4]){const q=new T.Group;q.add(k.rbox(mm(61.2),mm(4.6),.006,mm(1),HOLE,0));q.add(k.frame(mm(61.8),mm(5.2),.02,.012,mm(1.2),SAT));for(let i=0;i<20;i++)add(q,k.box(.01,mm(4.4),.008,SAT),mm(-29+i*3.05),0,.004);add(g,q,0,mm(h-43.5),0)}P('inlet',L(74.6,43.5,57.05,g),{zoom:9})}
 L(29.8,43.9,57.04,k.frame(mm(20.2),mm(16.4),.01,.01,.03,DARK));
 {const g=new T.Group;g.add(k.rbox(mm(6.6),mm(8),.018,.01,SAT,0));L(26.2,12.9,57.02,g);P('asg1',L(26.2,20.9,57.04,btn(mm(4.7),'1',{o:1.42})),{press:1,zoom:6});P('asg2',L(26.2,4.8,57.04,btn(mm(4.7),'2',{o:1.42})),{press:1,zoom:6});
  const q=new T.Group;add(q,led(mm(1.2),'#4a2f12'),0,mm(8.05),0);add(q,led(mm(1.2),'#4a2f12'),0,-mm(8.05),0);P('asgl',L(37.1,12.85,57.04,q),{zoom:6,at:[0,mm(8.05),0]})}
 L(74.6,6.9,57.03,k.frame(mm(61.4),mm(43),.012,.012,mm(3),DARK));
 {const g=new T.Group;['↑','●','↓'].forEach((s,i)=>add(g,btn(mm(4.8),s,{dot:i==1,o:1.24,h:mm(6.2)}),0,mm((1-i)*13.85),0));P('mitem',L(59.4,7.05,57.04,g),{press:1,zoom:7})}
 {const g=new T.Group;g.add(k.rbox(mm(29.4),mm(29.4),.012,.03,GLOSS,0));add(g,k.screen(mm(27),mm(27),360,(x,w,h,s)=>build.mini(x,w,h,s)),0,0,.016);P('mini',L(84.5,7.1,57.03,g),{zoom:7})}
 const phi=()=>{const g=new T.Group;g.add(k.ring(mm(1.75),mm(1.25),.006,WHT));g.add(k.box(mm(.45),mm(5.8),.006,WHT));return g};
 {const g=new T.Group;g.add(k.cyl(mm(4.7),.012,SAT));add(g,phi(),0,0,.013);P('phi',L(17.5,-13.4,57.03,g),{zoom:6})}
 const lock=()=>{const g=new T.Group;g.add(k.ring(mm(6.4),mm(4.9),.02,SAT));g.add(k.rbox(mm(8.4),mm(4.8),.008,mm(2.3),HOLE,0));const n=new T.Group;n.add(k.cyl(mm(2.1),.06,LEV,{top:mm(1.9)}));for(let i=-1;i<2;i++)add(n,k.box(.01,mm(2.6),.008,BLK),mm(i*.9),0,.06);add(g,n,-mm(1.7),0,.008);return g};
 P('lockO',L(59.5,-24.7,57.04,lock()),{zoom:6});tl(49.6,-18.4,'LOCK',.08);tl(49.8,-21.7,'▬►',.045);
 bx(85.6,89.8,57,57.4,-28,-21.4,SAT,0);P('homeO',L(77.2,-24.7,57.04,cap(14.2,7.1,'HOME')),{press:1,zoom:6});P('clipsO',L(97.2,-24.7,57.04,cap(14.2,7.1,'CLIPS')),{press:1,zoom:6});
 const recb=(a,b,c,d)=>{const g=new T.Group;g.add(k.ring(mm(a),mm(b),mm(1.6),BODY));g.add(k.ring(mm(b),mm(c),mm(2.8),SAT));g.add(k.cyl(mm(c),.02,HOLE));g.add(k.cyl(mm(d),mm(2.4),BLK,{top:mm(d*.95)}));add(g,k.text('REC',{h:.13,color:'#c8493f'}),0,0,mm(2.4)+.008);return g};
 P('recO',L(34.5,-38.9,57,recb(14.6,12.6,8.6,7.3)),{press:1,zoom:7});P('ractO',L(49.9,-47.7,57.04,led(mm(1.2),'#1d3a22')),{zoom:5});
 {const g=new T.Group;g.add(k.rbox(mm(9),mm(3.4),.01,mm(1.6),SAT,0));add(g,led(mm(1.1),'#4a2f12'),mm(2.8),0,.01);P('asgl3',L(4.6,-57.2,57.03,g),{zoom:5});tl(10.9,-57.2,'3',.09)}
 {const g=new T.Group;g.add(k.frame(mm(25.2),mm(11),.03,mm(1.2),mm(5),SAT));g.add(k.rbox(mm(20.4),mm(8.4),.01,mm(3.8),DARK,0));add(g,k.rbox(mm(12.4),mm(4.8),.01,mm(2.3),HOLE,0),-mm(.2),mm(2),.01);const n=k.rbox(mm(4),mm(5.4),.09,mm(1.6),LEV,.02);add(g,n,-mm(3.6),mm(1.4),.012);P('power',L(97.2,-47.3,57.03,g),{zoom:6});tl(88.2,-39.4,'I',.1);tl(107.2,-39.4,'⏻',.1);for(const x of[93.8,100.4])L(x,-39.6,57.05,k.cyl(mm(.6),.004,WHT,{seg:16}))}
 /* headphones on the slope, speaker near it */
 {const n=[.835,-.55,0],e=plane([X(55.6),H(-63.9),Z(44.5)],[0,0,-1],n),g=new T.Group;g.add(k.ring(mm(6.2),mm(2.6),.03,SAT));g.add(k.ring(mm(2.6),mm(1.75),.045,DSIL));g.add(k.cyl(mm(1.8),.006,HOLE));P('phones',add(e,g,0,0,.02),{zoom:6});const s=k.rbox(mm(6),mm(6),.004,mm(1),BODY,0);P('speaker',L(46.6,-67.4,57.02,s),{zoom:6});L(51,-60.4,57.04,k.text('∩',{h:.1,color:dim}))}

 /* ===== SxS card block ===== */
 {const lf=(x,h,z,o)=>L(x,h,z,o),z=43;bx(113.2,162.3,36.4,z,-31.3,56.1,SAT,.01);
  const sl=new T.Group;for(const[c,t]of[[30.6,'A'],[-8.6,'B']]){const q=new T.Group;q.add(k.cyl(mm(17),.012,DARK,{seg:48}));add(q,k.rbox(mm(8.4),mm(38),.05,.03,LEV,.015),-mm(4.6),0,0);add(q,k.rbox(mm(6.4),mm(35.4),.012,.01,HOLE,0),-mm(4.6),0,.05);add(q,k.text(t,{h:.12,color:dim}),mm(6),0,.02);add(sl,q,0,mm(c-11),0)}P('slots',lf(140.3,11,z+.05,sl),{zoom:8,at:[-mm(4.6),mm(19.6),.05]});
  const c=new T.Group;c.add(k.rbox(mm(16),mm(13.4),.03,mm(2),SAT,.01));add(c,k.ring(mm(2.2),mm(1.3),.04,DSIL),mm(3.3),0,.03);P('caltermi',lf(149,10.6,z+.7,c),{zoom:6});for(const h of[49.8,-26])lf(151.5,h,z+.1,scr(mm(1.6)));
  /* cover, hinged at its front edge */
  const g=k.group(sc,X(113.4),0,Z(55.4)),f=k.face(g,'left',0,0,0),b=k.face(g,'right',0,0,0),x=v=>mm(v-113.4);
  add(f,k.rbox(mm(48.4),mm(87.2),mm(1.6),.05,BODY,.03),x(137.8),H(12.4),0);add(f,k.frame(mm(47.6),mm(86),.012,.012,.05,DARK),x(137.8),H(12.4),mm(1.6)-.004);
  add(f,k.rbox(mm(26.4),mm(24.8),.012,mm(2),SAT,0),x(148.2),H(12.4),mm(1.6));const pt=new T.Group;pt.add(k.rbox(mm(15),mm(23),mm(2.2),mm(1),BODY,.02));const pl=k.text('PULL',{h:.13,color:dim});pl.rotation.z=A/2;add(pt,pl,-mm(4.4),0,mm(2.2)+.01);add(f,pt,x(154.4),H(12.4),mm(1.7));
  add(b,k.rbox(mm(42),mm(80),mm(1.4),.05,SAT,.02),-x(138),H(12.4),0);add(b,k.rbox(mm(12),mm(70),mm(1),.04,DARK,.02),-x(132),H(12.4),mm(1.4));
  P('cover',g,{zoom:9,n:[0,0,1],at:[x(138),H(12.4),mm(2)]});
  for(const[h,t]of[[35.9,'A'],[-11.7,'B']]){const q=new T.Group;q.add(k.rbox(mm(23.6),mm(6.8),.014,mm(3.3),BLK,0));add(q,k.rbox(mm(8.2),mm(6),.016,.02,lampM('#1f3424'),0),-mm(.3),0,.006);add(q,k.text(t,{h:.11,color:'#e8eaea'}),-mm(7.8),0,.018);add(f,q,x(138.5),H(h),mm(1.6));P('access',q,{zoom:7})}
  let a=0;doors.push(o=>{g.rotation.y=o?-2.05:0});
  /* PULL side: network cover, folds down */
  const nb=new T.Group;nb.add(k.rbox(mm(17),mm(11.4),.02,.02,DARK,0));const r=k.rj45();r.scale.set(.82,.7,.8);add(nb,r,0,0,.02);P('net',L(138.4,-46.6,37.4,nb),{zoom:6});
  const n=k.group(sc,X(138.5),H(-54.4),Z(54.8)),nf=k.face(n,'left',0,0,0);add(nf,k.rbox(mm(23.2),mm(16.4),mm(2),mm(1.6),BODY,.025),0,mm(8.3),0);add(nf,k.rbox(mm(18.6),mm(4.8),mm(1),.03,BODY,.02),0,mm(12.2),mm(2));P('netcover',n,{zoom:6,n:[0,0,1],at:[0,mm(8),mm(2)]});doors.push(o=>{n.rotation.x=o?2.75:0});
  tl(149,-34.2,'SLOTSEL',.066);P('slotsel',L(158,-37.7,57.04,btn(mm(3.5),'',{o:1.4})),{press:1,zoom:5})}
 /* ===== assistant's side ===== */
 {const S=(x,h,o,up=0)=>Q(x,h,76.04+up,o);
  P('asg4',S(120,49,btn(mm(4.8),'4',{o:1.32})),{press:1,zoom:6});P('asgl4',S(120,57.5,led(mm(1.1),'#4a2f12')),{zoom:5});
  P('user',S(119.7,32,cap(14.4,7,'USER')),{press:1,zoom:6});P('clipsA',S(119.7,8.3,cap(14.4,7,'CLIPS')),{press:1,zoom:6});
  S(71.8,20.3,k.frame(mm(74.4),mm(45.8),.02,mm(1.8),mm(2),SAT));
  const g=new T.Group;for(const[i,x]of[95,72.1,49.3].entries())for(const h of[49,-8.7]){const q=new T.Group;q.add(k.rbox(mm(14.2),mm(13.6),.016,mm(3),SAT,.004));add(q,btn(mm(4.75),'',{dot:1,o:1.12}),0,0,.014);add(g,q,-mm(x-72.1),mm(h-20.1),0)}P('items',S(72.1,20.1,g),{press:1,zoom:8,at:[0,mm(28.9),.05]});
  const d=new T.Group;d.add(k.rbox(mm(69.4),mm(40.6),.014,.03,GLOSS,0));add(d,k.screen(mm(68),mm(38.7),960,(x,w,h,s)=>build.scr(x,w,h,s)),0,0,.018);P('sub',S(72.1,20.1,d,.2),{zoom:9});
  {const h=cap(14,7,'HOME');add(h,k.frame(mm(22),mm(14.6),.012,mm(1.2),mm(7.2),SAT),0,0,0);P('homeA',S(22.5,32,h),{press:1,zoom:6})}P('menu',S(22.5,8.3,cap(14,7,'MENU')),{press:1,zoom:6});tr(22,.3,'▬ FULL MENU',.075);
  {const q=new T.Group;q.add(k.ring(mm(3.2),mm(2.4),.012,SAT));q.add(k.cyl(mm(2.4),.01,HOLE));add(q,k.ring(mm(1.6),mm(1),.012,DSIL),0,0,0);S(22,-10.2,q)}
  {const q=new T.Group;q.add(k.ring(mm(16.8),mm(14.8),.05,BODY));q.add(k.cyl(mm(14.8),.01,DARK));const w=new T.Group;w.add(k.cyl(mm(14.4),mm(5),SAT,{top:mm(10)}));w.add(k.cyl(mm(8),mm(8),RUB,{top:mm(7.4)}));for(let i=0;i<28;i++){const a=i*A/14,b=k.box(mm(.6),mm(1.2),mm(6),LEV);b.position.set(Math.cos(a)*mm(7.8),Math.sin(a)*mm(7.8),mm(4.6));b.rotation.z=a+A/2;w.add(b)}add(w,k.cyl(mm(5.4),.02,SAT),0,0,mm(8));add(w,k.cyl(mm(4),.03,RUB),0,0,mm(8));q.add(w);P('selset',S(29.4,-33,q,-1),{turn:1,zoom:7})}
  P('recA',S(120,-21,recb(12.7,10.7,8.5,7.2)),{press:1,zoom:7});P('ractA',S(105.4,-26.8,led(mm(1.2),'#1d3a22')),{zoom:5});P('sdacc',S(95.3,-32.6,led(mm(1.1),'#1d3a22')),{zoom:5});tr(95.2,-27.7,'SD ▤',.075);
  {const q=lock();q.rotation.z=0;P('lockA',S(72.1,-26.9,q),{zoom:6});tr(82.4,-24,'LOCK',.075);tr(82,-27.6,'▬►',.045)}
  P('back',S(53.7,-26.9,btn(mm(4.8),'BACK',{o:1.3,h:.078})),{press:1,zoom:6});
  add(RS,phi(),-X(17.4),H(49),Z(76.08));
  /* AUDIO IN switch on the slanted lower face */
  tr(40.5,-52.4,'LINE',.062);tr(29.8,-52.4,'AES/EBU',.062);tr(19.6,-52.4,'MIC',.062);tr(20,-55.6,'48V',.062);for(const x of[34.6,29.6,24.7])S(x,-55.8,k.cyl(mm(.5),.004,WHT,{seg:14}));
  const sl=plane([X(28.8),H(-64.6),Z(-64.2)],[-1,0,0],[0,-24,-13.4]),w=new T.Group;w.add(k.frame(mm(19.6),mm(12),.03,.03,mm(2),SAT));w.add(k.rbox(mm(18.6),mm(11),.01,mm(1.8),DARK,0));add(w,k.rbox(mm(12.6),mm(5),.012,mm(2.4),HOLE,0),-mm(1.4),0,.01);const n=k.rbox(mm(5),mm(6),.08,.04,LEV,.02);for(let i=-1;i<2;i++)add(n,k.box(.012,mm(4.6),.01,BLK),i*.045,0,.08);add(w,n,-mm(1.3),0,.014);P('audiosw',add(sl,w,0,0,.03),{zoom:6});P('p48',add(sl,led(mm(1),'#1d3a22'),mm(6.2),0,.045),{zoom:5});
  /* AUDIO IN, 5-pin XLR on the rear face of the front block */
  const xp=plane([X(53),H(-52.6),Z(-58)],[0,0,-1],[.86,-.5,0]),xl=k.xlr(5,{r:mm(9.2),m:DSIL});P('audioin',add(xp,xl,0,0,.02),{zoom:6,n:[0,-.25,1]});
  /* air vent on the slope below, SD slot on the underside of the panel */
  const vp=plane([X(85.3),H(-43.8),Z(-44.2)],[-1,0,0],[0,-12,-15]),v=new T.Group;v.add(k.rbox(mm(60),mm(17),.012,mm(1.6),HOLE,0));v.add(k.frame(mm(61),mm(18),.03,.03,mm(1.8),SAT));for(const x of[62.4,69.8,78.6,87.4,95.4,104.2])add(v,k.box(mm(2.2),mm(16.6),.04,SAT),-mm(x-85.3),0,0);P('vent',add(vp,v,0,0,.012),{zoom:8});add(vp,scr(mm(2)),-mm(120.6-85.3),-mm(2),.01);
  const up=plane([X(95.6),H(-36.05),Z(-59.4)],[1,0,0],[0,-1,0]),sd=new T.Group;sd.add(k.rbox(mm(33),mm(14.6),mm(1),mm(1.4),SAT,.015));add(sd,k.rbox(mm(24.6),mm(3),.012,.02,HOLE,0),0,-mm(1.6),mm(1));add(sd,k.rbox(mm(18),mm(4.4),mm(1.2),mm(1.6),SAT,.02),0,-mm(8.4),0);P('sd',add(up,sd,0,0,0),{zoom:7,n:[0,-1,.45]})}
 /* tape measure hook */
 {const g=new T.Group,c=(r0,r1,a,b,m=DSIL)=>add(g,k.cyl(mm(r0),mm(b-a),m,{top:mm(r1),seg:32}),0,0,mm(a));c(3.6,3.6,0,5.6,SAT);c(2.8,2.8,5.6,10);c(2.8,1.5,10,12);c(1.5,2.8,12,14.2);c(2.8,2.2,14.2,16.2);add(g,phi(),0,0,mm(16.2));P('hook',D(17.2,-66.6,65.5,g),{zoom:6,n:[.7,.3,.5],at:[0,0,mm(9)]})}

 /* ===== front ===== */
 {const N=64,cl=(r,c)=>Array.from({length:N},(_,i)=>{const a=i/N*2*A;return[Math.max(-c,Math.min(c,Math.cos(a)*r)),Math.sin(a)*r]});
  for(const z of[-45,45])F(z,68,0,scr(mm(4.2),SAT));for(const z of[-28.8,28.8])F(z,-63,0,scr(mm(4.2),SAT));
  fr(cl(60,54),-8.4,-.2,DARK,.03,FF,cl(31,54).map(p=>p));
  for(let i=0;i<6;i++){const a=A/6+i*A/3;F(Math.cos(a)*53.6,Math.sin(a)*53.6,-8.4,scr(mm(2.4)))}
  /* E-mount behind the adaptor, from Sony's front picture */
  const e=new T.Group;add(e,k.ring(mm(30.6),mm(23.1),mm(2),SIL),0,0,-mm(1.4));for(const a of[.78,2.36,3.93,5.5])add(e,scr(mm(1.2),DSIL),Math.cos(a)*mm(27),Math.sin(a)*mm(27),mm(.6));add(e,k.cyl(mm(.9),.01,WHT),-mm(23.2)*1.0,-mm(13.6),mm(.6));
  for(let i=0;i<10;i++){const a=-A/2-.42+i*.094;add(e,k.cyl(mm(.6),mm(1),GOLD,{seg:12}),Math.cos(a)*mm(21),Math.sin(a)*mm(21),-mm(3.4))}add(e,k.ring(mm(22.9),mm(19.2),mm(1),BLK),0,0,-mm(4.4));P('emount',F(0,0,-8.4,e),{zoom:8,off:0,n:[.3,.1,1],at:[mm(27),0,mm(1)]});
  const lv=new T.Group,ls=new T.Shape;{const pt=[],R=(r,a)=>pt.push([Math.cos(a)*r,Math.sin(a)*r]);for(let i=0;i<=16;i++)R(40,-.35+i/16*(A-.35+.35+.05));for(let i=16;i>=0;i--)R(33,-.35+i/16*(A+.05));lv.add(k.ext(rs(pt.map(([x,y])=>[mm(x),mm(y)])),mm(2.4),SAT,.02))}
  for(const[a,s]of[[1.02,1],[2.62,1]]){const t=k.ext(rs([[-.22,0,.03],[.2,0,.03],[.1,.36,.05],[-.06,.36,.05]]),mm(4.6),SAT,.03);t.rotation.z=a-A/2;add(lv,t,Math.cos(a)*mm(37),Math.sin(a)*mm(37),0)}P('elever',F(0,0,-8.4,lv),{zoom:8,at:[Math.cos(1.02)*mm(42),Math.sin(1.02)*mm(42),mm(4)]});
  F(45.6,0,-8.4,k.cyl(mm(1.3),.01,WHT));for(const z of[-8.3,8.3])for(let i=0;i<7;i++)F(z+(i<4?(i-1.5)*2.5:(i-5)*2.5),-(i<4?44.6:46.9),-8.4,k.cyl(mm(.95),.012,GOLD,{seg:14}));
  const t=new T.Mesh(new T.CylinderGeometry(mm(23),mm(22),mm(14),64,1,true),M('#0a0b0c',.7).clone());t.material.side=T.DoubleSide;t.rotation.x=A/2;t.position.set(0,H(0),X(0)*-1-mm(1));FF.add(t);
  F(0,0,-0.4,k.cyl(mm(30.8),.01,HOLE));const sg=new T.Group;sg.add(k.rbox(mm(41),mm(29),mm(.8),.02,BLK,0));add(sg,k.rbox(mm(38.7),mm(25.7),.01,.01,M('#322a72',.18,.5),0),0,0,mm(.8));P('sensor',F(0,0,-.8,sg),{zoom:7,off:0});
  /* the PL-mount adaptor */
  wrap('pl',()=>{
   const nt=(s=1)=>{const o=[];for(let i=0;i<6;i++){const c=A/6+i*A/3,q=(r,d)=>o.push([Math.cos(c+d)*r*s,Math.sin(c+d)*r*s,1.2]);q(52.4,-.2);q(48.4,-.1);q(48.4,.1);q(52.4,.2);for(const d of[.32,.44,.56,.68,.8])o.push([Math.cos(c+d)*52.4*s,Math.sin(c+d)*52.4*s,0])}return o.sort?o:o},g=new T.Group;sc.add(g);const gf=k.face(g,'front',0,0,0),cr=r=>Array.from({length:48},(_,i)=>[Math.cos(i/24*A)*r,Math.sin(i/24*A)*r]);
   fr(nt(),-11.4,-8.6,HAN,.02,gf,cr(30));for(let i=0;i<8;i++){fr(nt(.984),-12-i*2,-11.3-i*2,HAN,0,gf,cr(30));fr(nt(),-13.3-i*2,-11.95-i*2,HAN,.01,gf,cr(30))}fr(nt(.99),-28.6,-27.2,HAN,.03,gf,cr(30));
   add(gf,k.ring(mm(43.6),mm(30),mm(8),SIL),0,H(0),-X(-28.4));add(gf,k.ring(mm(37),mm(27.2),mm(1.6),SIL),0,H(0),-X(-34.6));add(gf,k.ring(mm(30),mm(27),mm(6),SIL),0,H(0),-X(-28.6));
   for(const a of[1.36,-.2,-1.8,2.92])add(gf,k.rbox(mm(12),mm(5),mm(2.2),mm(1),SIL,.01),Math.cos(a+.2)*mm(30.6),H(0)+Math.sin(a+.2)*mm(30.6),-X(-36.4)).rotation.z=a+.2-A/2;
   const tb=new T.Mesh(new T.CylinderGeometry(mm(27.2),mm(23),mm(28),64,1,true),M('#0a0b0c',.7).clone());tb.material.side=T.DoubleSide;tb.rotation.x=A/2;tb.position.set(0,H(0),-X(-22));gf.add(tb);
   P('pl',g,{zoom:10,n:[-.5,.25,1],at:[X(-20),H(38),Z(38)]});
   const l=new T.Group,Lf=[];{const tip=[1.94,.045,3.18],o=[];for(let i=0;i<120;i++){const a=i/120*2*A;let r=43;for(const t of tip){let d=Math.abs(((a-t+3*A)%(2*A))-A);if(d<.34)r=Math.max(r,43+14.5*Math.max(0,1-d/.34)**1.25)}o.push([Math.cos(a)*r,Math.sin(a)*r])}
    const s=rs(o.map(([x,y])=>[mm(x),mm(y)]));s.holes.push(rs(cr(36.8).map(([x,y])=>[mm(x),mm(y)]),0,T.Path));add(l,k.ext(s,mm(6),HAN,.05),0,0,0);for(const t of tip){const q=k.rbox(mm(8),mm(9),mm(5.4),.06,HAN,.05);q.rotation.z=t-A/2;add(l,q,Math.cos(t)*mm(51.6),Math.sin(t)*mm(51.6),mm(6));}}
   P('pllever',add(FF,l,0,H(0),-X(-36.6)),{zoom:9,at:[Math.cos(1.94)*mm(50),Math.sin(1.94)*mm(50),mm(8)]});
   const pn=k.cyl(mm(1.4),mm(2),DSIL,{seg:18});add(FF,pn,Math.cos(.78)*mm(33),H(0)+Math.sin(.78)*mm(33),-X(-36.2))})}
 const con=(r,ri,len,n,o={})=>{const g=new T.Group,m=o.m||SIL;if(o.f)g.add(k.cyl(mm(o.f),mm(1.2),SAT));g.add(k.ring(mm(r),mm(ri),mm(len),m));g.add(k.cyl(mm(ri),mm(len*.35),HOLE));if(o.in)add(g,k.cyl(mm(o.in),mm(len*.7),BLK),0,0,0);const P2=n==26?[[1,1],[8,.45],[17,.8]].flatMap(([c,q])=>Array.from({length:c},(_,i)=>[i/c*2*A,c==1?0:q])):n==12?[[4,.36],[8,.76]].flatMap(([c,q])=>Array.from({length:c},(_,i)=>[i/c*2*A,q])):Array.from({length:n},(_,i)=>[A/2+i/n*2*A,n>7&&!i?0:.6]);for(const[a,q]of P2)add(g,k.cyl(mm(n>10?.42:.65),mm(.6),GOLD,{seg:12}),Math.cos(a)*mm((o.in||ri)*q),Math.sin(a)*mm((o.in||ri)*q),mm(o.in?len*.7:len*.35));if(o.kn)for(let i=0;i<30;i++){const a=i*A/15,b=k.box(mm(.7),mm(.9),mm(len*.6),m);b.position.set(Math.cos(a)*mm(r),Math.sin(a)*mm(r),mm(len*.4));b.rotation.z=a;g.add(b)}return g};
 vext([[4.5,-58],[.4,-59.6],[2,-71.4],[4.5,-72]],-48,-8,BODY,.02);
 {const p=(h,o,u=0)=>add(plane([X(1.1),H(h),Z(-65.6)],[.13,0,1],[-1,0,.13]),o,0,0,u);P('v24f',p(-17,con(5.4,4.2,5,3,{f:7,in:3.2})),{zoom:6});P('lens',p(-39,con(6.6,5,5.4,12,{f:7.4,in:4.6})),{zoom:6});p(-9.4,k.text('24V OUT',{h:.058,color:dim}),.03);p(-29,k.text('LENS',{h:.062,color:dim}),.03)}
 F(-57,-47.4,0,k.text('VF',{h:.07,color:dim}));P('vf',F(-45,-58,0,con(9.4,6.4,6.6,26,{f:10.3,in:5.6})),{zoom:6});
 {const g=new T.Group;g.add(k.ring(mm(10.2),mm(7.6),.02,SAT));g.add(btn(mm(4.7),'3',{o:1.6}));P('asg3',F(44,-58,0,g),{press:1,zoom:6});F(53.8,-58,0,k.rbox(mm(5),mm(3),.008,.01,SAT,0))}

 /* ===== connectors at the rear of the assistant's side ===== */
 {const a1=plane([X(165.5),H(0),Z(-61)],[-.204,0,-.979],[.979,0,-.204]),a2=plane([X(152.75),H(0),Z(-78)],[-.447,0,-.894],[.894,0,-.447]),a3=plane([X(157.6),H(0),Z(-51.4)],[-.47,0,-.88],[.88,0,-.47]);
  const p1=(r,h,o,u=.03)=>add(a1,o,mm(r-63.5),mm(h),u),p2=(r,h,o,u=.03)=>add(a2,o,mm((r-82.5)*.88),mm(h),u),t=(s,z=.058)=>k.text(s,{h:z,color:dim});
  {const g=new T.Group;[39.5,20.5,1.7,-17.2].forEach((h,i)=>{add(g,k.bnc(),0,mm(h-11.2),0);add(g,t(''+(i+1),.08),-mm(9),mm(h-11.2+6.4),0)});P('sdi',p1(66.4,11.2,g),{zoom:9,at:[0,mm(28.3),.4]});const s=t('SDI OUT',.08);s.rotation.z=A/2;p1(54,11,s)}
  {const g=new T.Group;g.add(k.rbox(mm(24.6),mm(14.4),mm(3.4),mm(2.6),SAT,.03));const f=new T.Shape;[[-6.6,-2.6],[6.6,-2.6],[6.6,1],[4.6,2.7],[-4.6,2.7],[-6.6,1]].forEach(([x,y],i)=>i?f.lineTo(mm(x),mm(y)):f.moveTo(mm(x),mm(y)));f.closePath();add(g,k.ext(f,.03,DSIL,0),0,0,mm(3.4));const q=f.clone();const o=k.ext(q,.006,HOLE,0);o.scale.set(.86,.78,1);add(g,o,0,0,mm(3.4)+.03);add(g,k.box(mm(8.6),mm(1.2),.02,DSIL),0,0,mm(3.4)+.034);P('hdmi',p1(65.2,56.4,g,0),{zoom:6})}
  p1(64.4,-29.4,t('⎓ 12V24V',.085));{const g=new T.Group;g.add(k.rbox(mm(21.6),mm(23.4),mm(1.6),mm(1),DSIL,.02));add(g,k.xlr(4,{r:mm(9.4),male:1,a:-2.6,m:SAT}),-mm(.6),mm(.2),mm(1.4));add(g,scr(mm(1.9),SIL),mm(8.3),mm(9.4),mm(1.6));add(g,scr(mm(1.9),SIL),-mm(8),-mm(9),mm(1.6));P('dcin',p1(64.3,-45,g,0),{zoom:6})}
  P('v24r',add(a3,con(5.6,4.4,8,3,{f:7,in:3.4,kn:1}),0,mm(70.6),0),{zoom:6});
  P('v12',p2(84,52.7,con(4.4,3.4,7,4,{f:6,in:3})),{zoom:6});for(const[id,h]of[['monitor',34.5],['genlock',16.5],['tc',-1.4]]){const q=k.bnc();q.remove(q.children[0]);add(q,k.ring(mm(7.2),mm(5.8),mm(1.6),SIL),0,0,0);P(id,p2(82.5,h,q),{zoom:6})}
  P('aux',p2(83.5,-21.6,con(6.4,4.4,8,5,{f:8,in:3.6,kn:1})),{zoom:6});P('remote',add(a2,con(5,4,7,8,{f:6,in:3.6}),-mm(2),mm(-43.4),-mm(.6)),{zoom:6});
  const lt=(x,h,s)=>Q(x,h,h<-36?76.7:77.6,t(s,.07));lt(139.6,53,'12V OUT');lt(139,56.6,'⎓');lt(141.4,38.8,'MONITOR');lt(144.6,34.8,'OUT');lt(140.6,18.6,'GENLOCK');lt(144,.6,'TC IN');lt(145,-19,'AUX');lt(141,-41.2,'REMOTE');}

 /* ===== rear ===== */
 {const R=(z,h,x,o)=>RP(z,h,x,o),lob=(d=0)=>[[-34,66],[-46,77,6],[-51.6,70,5],[-51,60,6],[-40.6,42,6],[-40.6,-25,8],[-51,-42,6],[-51.6,-50,5],[-42,-55.4,6],[-34,-54,6],[-20,-45.6,6],[20,-45.6,6],[34,-54,6],[42,-55.4,6],[51.6,-50,5],[51,-42,6],[40.6,-25,8],[40.6,42,6],[51,60,6],[51.6,70,5],[46,77,6],[34,74,6],[20,66.6,6],[-20,66.6,6],[-34,74,6]].slice(1).map(([a,b,r])=>[-a*(1-d),10.5+(b-10.5)*(1-d),r]);
  fr(lob(),174.4,176.4,SAT,.02);fr(lob(.03),176.2,177.4,DARK,.02);
  for(const z of[-42.4,42.4])for(const h of[68,-46.6]){const g=new T.Group;g.add(k.cyl(mm(4.6),mm(1.4),SAT));add(g,k.ring(mm(4.4),mm(2.4),.02,DSIL),0,0,mm(1.4));add(g,k.cyl(mm(2.3),.01,HOLE,{seg:6}),0,0,mm(1.4));R(z,h,177.4,g)}
  fr([[-34.4,63.4,6],[34.4,63.4,6],[34.4,-41.4,6],[-34.4,-41.4,6]],177.2,178,SAT,.01);
  for(const z of[-38,38])R(z,-6.4,176.6,k.rbox(mm(4),mm(19),mm(4.6),mm(1.9),SAT,.03));
  for(const[z,h]of[[-20,60],[20,60],[-28.6,-24.4],[28.6,-24.4]])R(z,h,178,(()=>{const g=new T.Group;g.add(k.ring(mm(2.4),mm(1.5),.02,DSIL));g.add(k.cyl(mm(1.5),.006,HOLE));return g})());
  /* battery mount: the V-shaped lock */
  const m=new T.Group;m.add(k.rbox(mm(39.6),mm(36.4),mm(2.4),.03,SAT,.02));const v=new T.Shape;[[-13.6,17.8],[13.6,17.8],[5,-14.2],[5,-18],[-5,-18],[-5,-14.2]].forEach(([x,y],i)=>i?v.lineTo(mm(x),mm(y)):v.moveTo(mm(x),mm(y)));v.closePath();add(m,k.ext(v,.02,BLK,0),0,0,mm(2.4));add(m,scr(mm(3.2),DSIL),0,mm(14),mm(2.5));for(const s of[-1,1])add(m,scr(mm(2.2),DSIL),s*mm(16.4),-mm(14),mm(2.4));P('battmount',R(0,33.8,178,m),{zoom:8});
  /* battery terminal */
  const b=new T.Group;b.add(k.rbox(mm(40),mm(18.6),mm(8),.04,SAT,.04));add(b,k.rbox(mm(38),mm(8.4),.02,.03,BLK,0),0,mm(3.4),mm(8));for(let i=0;i<5;i++)add(b,k.box(mm(1.4),mm(5.4),.02,GOLD),mm(-16+i*8),mm(3.6),mm(8)+.018);P('battterm',R(0,-37,177.6,b),{zoom:7});for(const z of[-24,24])R(z,-37.4,178,scr(mm(2.2),DSIL));for(const z of[-16.6,16.6])R(z,-24.4,178,scr(mm(2.2),DSIL));
  /* release lever at the operator's edge */
  const l=new T.Group;l.add(k.rbox(mm(7.4),mm(15),mm(17),mm(2.4),SAT,.03));add(l,k.text('▷',{h:.11,color:dim}),mm(1),mm(.6),mm(17)+.004);P('battrel',R(53.4,48.4,170,l),{press:0,zoom:6});R(34.6,45.2,177.6,k.rbox(mm(26),mm(7),mm(2),.02,SAT,.02));const c=new T.Group;c.add(k.rbox(mm(6),mm(22),mm(4.6),mm(1),SAT,.03));for(const s of[-1,1])add(c,scr(mm(2.2),DSIL),0,s*mm(7.4),mm(4.6));R(34.6,42.4,177.8,c);
  for(const h of[22,2.2])R(46.4,h,174.8,scr(mm(3.8),SAT));R(46.4,8.7,174.8,k.rbox(mm(7.6),mm(1.2),.008,.01,HOLE,0))}

 /* ===== handle and VF attachment ===== */
 wrap('handle',()=>{const g=new T.Group;sc.add(g);const e=g;
  const B=(p,z0,z1,m=HAN,b=.05)=>slab(p,z0,z1,m,b,null,g);
  {const f=k.face(g,'front',0,0,0),o=[[-14.4,162.4,4],[14.4,162.4,4],[14.4,147,6],[10.4,139.6,6],[-10.4,139.6,6],[-14.4,147,6]],s=rs(o.map(([z,h,r])=>[Z(z),H(h),r/30]));add(f,k.ext(s,mm(163.6),HAN,.05),0,0,-X(156));
   B([[-7.6,150],[-7.6,137.4,4],[44,137.4],[50,139.4,4],[58,139.4],[128,139.4,4],[137,139,6],[142,134,4],[156,134,2],[156,150]],-10.4,10.4);for(let j=0;j<3;j++)for(let i=0;i<4;i++)bx(59.6+j*25+i*4,62.6+j*25+i*4,-10.6,10.6,138.4,140,HAN,.02,g);
   for(const[sd,s]of[['left',1],['right',-1]]){const q=k.face(g,sd,0,0,0);for(const x of[17,66,90.6,115.4,140])add(q,thread(mm(3.3),.012),s*X(x),H(153),Z(14.44));for(const x of[53.6,78.4,103,127.6])add(q,k.cyl(mm(1.3),.012,DSIL,{seg:18}),s*X(x),H(153),Z(14.44))}
   const h=new T.Group;for(const x of[9,126.6])add(h,thread(mm(3.2)),0,-X(x),0);for(const x of[53.6,77.8,102])add(h,thread(mm(4.3)),0,-X(x),0);for(const x of[26.6,38])for(const z of[-5.4,5.4])add(h,scr(mm(2.6),DSIL),z/30,-X(x),0);const tg=plane([0,0,0],[0,0,-1],[0,1,0],g);add(tg,h,0,0,H(162.45));add(f,thread(mm(4.4)),0,H(153),-X(-7.7));for(const z of[-8.3,8.3])add(f,k.cyl(mm(1.5),.012,DSIL,{seg:18}),Z(z),H(153),-X(-7.7))}
  B([[22,140],[44,140],[44,118,1],[50,111],[62,104,8],[67,100,3],[86,100,3],[94.4,92,2],[94.4,86],[22,86]],-11,11);B([[24,96],[92,90],[92,81.4],[24,81.4]],-10.6,10.6,DARK,.03);
  P('handle',g,{zoom:12,n:[.2,.3,1],at:[X(90),H(154),Z(14)]});
  {const ll=new T.Group;ll.add(k.rbox(mm(26),mm(6),mm(4.6),mm(2.4),HAN,.04));add(ll,k.cyl(mm(4.6),mm(5.4),HAN),mm(8),0,0);add(ll,scr(mm(2.4),DSIL),mm(8),0,mm(5.4));const tg=plane([0,0,0],[0,0,-1],[0,1,0],g);P('hlock',add(tg,ll,-mm(6),-X(84),H(100)),{zoom:7,n:[0,-.8,.7]})}
 });
 wrap('vfatt',()=>{const g=new T.Group;sc.add(g);const f=k.face(g,'front',0,0,0),l=k.face(g,'left',0,0,0),r=k.face(g,'right',0,0,0),B=(...a)=>bx(...a,HAN,.05,g);
  for(const z of[-30.6,30.6]){add(f,k.ring(mm(7.5),mm(5.1),mm(111),HAN),Z(z),H(104.4),-X(63));add(f,k.cyl(mm(5.1),.01,HOLE),Z(z),H(104.4),-X(-40));}
  /* front block with the cross tube */
  const s=rs([[-23.2,97,2],[-23.2,135.4,1],[-8.4,135.4,1],[-8.4,127.4,2],[8.6,127.4,2],[8.6,135.4,1],[23.2,135.4,1],[23.2,97,2]].map(([z,h,q])=>[Z(z),H(h),q/30]));s.holes.push(rs([[-7.6,122.4,2.6],[8.4,122.4,2.6],[8.4,117,2.6],[-7.6,117,2.6]].map(([z,h,q])=>[Z(z),H(h),q/30]),0,T.Path));add(f,k.ext(s,mm(20),HAN,.04),0,0,-X(-31));
  for(const z of[-30.6,30.6])add(f,k.ring(mm(9.8),mm(7.6),mm(22),HAN),Z(z),H(104.4),-X(-29));
  add(l,k.ring(mm(9.7),mm(7.2),mm(28),HAN),X(-40),H(124),Z(-51));add(l,k.cyl(mm(9.6),mm(22),HAN),X(-40),H(124),Z(22.6));add(r,k.cyl(mm(9.7),mm(.6),SAT),-X(-40),H(124),Z(51));for(let i=0;i<8;i++){const a=i*A/4;add(r,k.cyl(mm(1.4),.006,HOLE,{seg:16}),-X(-40)+Math.cos(a)*mm(6.6),H(124)+Math.sin(a)*mm(6.6),Z(51.6))}add(r,k.cyl(mm(2.6),.008,HOLE),-X(-40),H(124),Z(51.6));
  add(f,scr(mm(3.2),DSIL),mm(14.6),H(111.2),-X(-51.2));
  /* base block on the camera's rail */
  B(7.6,38.4,-40.4,40.4,94.4,104);for(const z of[-30.6,30.6])add(f,k.ring(mm(9.8),mm(7.6),mm(30),HAN),Z(z),H(104.4),-X(38));B(6,40,-40.4,40.4,87.4,96);B(8,38,-26,11,80.6,88);
  P('vfatt',g,{zoom:11,n:[-.7,.3,.6],at:[X(-30),H(132),Z(20)]});
  /* levers */
  const lev=(o,x,h,z,a,p='left')=>{const q=new T.Group;q.add(k.cyl(mm(7.8),mm(7),HAN,{top:mm(7.2)}));add(q,k.cyl(mm(6),.02,SAT),0,0,mm(7));add(q,scr(mm(2),DSIL),0,0,mm(7)+.01);const b=add(q,k.rbox(mm(5.6),mm(21),mm(4.6),mm(2.4),HAN,.04),0,-mm(10),mm(1.6));const w=new T.Group;w.add(q);q.rotation.z=a;return add(p=='left'?l:r,w,p=='left'?X(x):-X(x),H(h),Z(z))};
  P('vfrod',lev(0,-40,95,40.6,-.95),{zoom:7});P('vfrod',lev(0,27.6,95.4,40.6,.75),{zoom:7});P('vfrod',lev(0,-40,95,40.6,1.2,'right'),{zoom:7});P('vfrod',lev(0,27.6,95.4,40.6,1.35,'right'),{zoom:7});
  {const q=new T.Group;q.add(k.cyl(mm(5),mm(5),HAN));add(q,k.rbox(mm(17),mm(4.4),mm(3.6),mm(2),HAN,.03),-mm(8),0,mm(1));add(q,scr(mm(2.2),DSIL),0,0,mm(5));P('vflock',F(0,111.2,-51.2,q),{zoom:6});g.add(q);q.rotation.y=-A/2;q.position.set(X(-51.2),H(111.2),0)}
  /* viewfinder mount: disc with a groove */
  {const m=new T.Group;add(l,m,0,0,0);const d=k.ext(rs([...Array.from({length:40},(_,i)=>{const a=-2.35+i/39*4.7;return[X(10.3)+Math.cos(a)*mm(25),H(124.2)+Math.sin(a)*mm(25)]}),[X(-20),H(134),.3],[X(-40),H(134)],[X(-47),H(131),.1],[X(-49.8),H(124),.1],[X(-47),H(117),.1],[X(-40),H(114.4)],[X(-20),H(114.4),.3]]),mm(16.4),HAN,.05);add(m,d,0,0,Z(43.8));add(m,k.ring(mm(22),mm(21),.012,SAT),X(10.3),H(124.2),Z(60.2));add(m,k.ring(mm(22),mm(8.2),mm(3.4),HAN),X(10.3),H(124.2),Z(60.2));add(m,k.rbox(mm(16.4),mm(36),.02,mm(1.6),BLK,0),X(10.3),H(127.6),Z(60.2)+mm(3.4)-.008);add(m,k.text('▽',{h:.16,color:dim}),X(10.3),H(142),Z(63.8));add(m,k.cyl(mm(7.4),.012,SAT),X(-40),H(124),Z(60.2));P('vfmount',m,{zoom:8,at:[X(10.3),H(124.2),Z(63.7)]})}
  /* clamper for the cable */
  {const q=new T.Group;q.add(k.rbox(mm(21),mm(10.6),mm(12),mm(2),HAN,.05));add(q,k.box(mm(7.4),mm(12),mm(8),HAN),mm(4.6),-mm(9),mm(2));P('clamper',add(l,q,X(39.6),H(147.8),Z(44.6)),{zoom:7});add(l,k.box(mm(8),mm(26),mm(8),HAN),X(40),H(125),Z(46))}
 });
 for(const id in XT)XT[id].forEach(g=>k.extra(id,g));

 /* ===== underside ===== */
 {const G=plane([0,H(-73.05),0],[1,0,0],[0,-1,0]),U=(x,z,o,up=0)=>add(G,o,X(x),Z(z),up);
  U(25.7,0,k.rbox(mm(44.6),mm(78),mm(1.4),mm(4),DARK,.02));for(let i=0;i<7;i++)for(const s of[-1,1]){const w=i==2||i==4?26:34;U(43-w/2,s*(8+i*4.35),k.rbox(mm(w),mm(1.9),.01,mm(.9),HOLE,0),mm(1.4))}for(const[x,z]of[[11.6,21],[11.6,-21],[48,12.8],[48,-12.8]])U(x,z,k.cyl(mm(4.1),mm(.8),RUB),mm(1.4));
  U(53.5,0,k.rbox(mm(11.4),mm(39.4),mm(1.4),.02,DARK,0));const t=new T.Group;for(const x of[16.8,41.2,65.8,90.4])add(t,thread(mm(4.7)),mm(x-53.5),0,0);for(const x of[29,78])add(t,thread(mm(3.2)),mm(x-53.5),0,0);add(t,k.ring(mm(3.6),mm(2.6),.012,DSIL),0,0,0);add(t,k.cyl(mm(2.6),.008,HOLE),0,0,0);P('tripod',U(53.5,0,t,mm(1.7)),{zoom:9});
  const c=new T.Group;c.add(k.rbox(mm(66),mm(39.4),mm(1.4),mm(4.6),SAT,.02));for(const s of[-1,1])for(let i=0;i<3;i++)add(c,k.rbox(mm(31),mm(1.9),.01,mm(.9),HOLE,0),mm(1.6),s*mm(8.4+i*4.3),mm(1.4));for(const x of[-20.2,23])for(const z of[-12.8,12.8])add(c,scr(mm(3.8),DSIL),mm(x),mm(z),mm(1.4));P('botcover',U(92,0,c),{zoom:9,at:[mm(23),mm(12.8),mm(1.4)]})}
 }
 build.set=f=>doors.forEach(d=>d(f));
}
build.on=(i,s)=>/^rec[OA]$/.test(i)?!!s.rec:/^ract/.test(i)?true:false;
const ST=s=>(s&&s.mini)||['24','180.0','Clear','500','3200K+00'];
build.mini=(x,w,h,s)=>{const v=ST(s),u=w/360;x.fillStyle='#000';x.fillRect(0,0,w,h);x.fillStyle='#fff';x.textBaseline='middle';['FPS','⊿','ND','EI','WB'].forEach((t,i)=>{const y=(38+i*70)*u;x.textAlign='left';x.font='600 '+42*u+'px Barlow, Arial, sans-serif';x.fillText(t,12*u,y);x.textAlign='right';x.font='600 '+54*u+'px Barlow, Arial, sans-serif';x.fillText(v[i].replace('K',' '),350*u,y,236*u)})};
build.scr=(x,w,h,s)=>{const r=!!(s&&s.rec),v=ST(s),u=w/960,OR='#e0a12f',R=(a,b,c,d,f)=>{x.fillStyle=f;x.fillRect(a*u,b*u,c*u,d*u)},t=(q,a,b,z,c='#fff',al='center',m)=>{x.fillStyle=c;x.font='600 '+z*u+'px Barlow, Arial, sans-serif';x.textAlign=al;x.textBaseline='middle';x.fillText(q,a*u,b*u,m?m*u:undefined)};R(0,0,960,546,'#000');for(const a of[0,322,642])for(const b of[0,394])R(a,b,316,152,'#212425');
 t('FPS',158,32,32,'#c6c9c9');t(v[0],158,104,70,OR,'center',290);t('EI',480,32,32,'#c6c9c9');t(v[3],480,104,70,OR);t('Shutter',800,32,32,'#c6c9c9');t(v[1],800,104,70,OR,'center',290);t('TCG',68,196,32,'#c6c9c9','left');t('00:00:00:00',146,195,46,'#fff','left');t('23.98fps',464,195,34,'#d5d8d8','left');t('4K 17:9',850,195,32,'#d5d8d8','right');t(r?'● Rec':'Stby',78,248,34,r?'#e0353a':'#1fa04b','left');t('DC IN  15.0V',242,248,32,'#fff','left');t('Reel A001  Shot C004',464,248,32,'#d5d8d8','left',390);t('SxS A   120 min',126,302,34,'#fff','left');t('SxS B   180 min',126,356,34,'#fff','left');
 t(v[2],158,452,60,OR,'center',290);t('ND',158,518,32,'#c6c9c9');t('SDI 3/4: Look',480,440,34,OR);t('SxS: Log',480,500,34);t(v[4].replace('K',' '),800,452,58,OR,'center',290);t('WB',800,518,32,'#c6c9c9')};
const url='https://www.adorama.com/col/productManuals/SOMPC36101.pdf',img=n=>'https://www.adorama.com/images/xlarge/sompc36101'+n+'.jpg';
Guide({title:'Sony VENICE',maker:'Sony',intro:'The first VENICE (MPC-3610), a full-frame cinema camera with a PL mount, an E-mount behind it and eight ND filters. Click any part to see what it does.',example:'timecode',
 manual:{name:'MPC-3610 Operating Instructions (PDF)',url,date:'Sony, document 4-735-109-14 (1), software 4.0',note:'Hosted by the dealer Adorama. The product pictures there were used only to check the shape and the colours of the 3D model.'},
 door:{open:'Open the card and network covers',close:'Close the covers',set:f=>build.set?.(f)},
 extras:[{id:'pl',n:'PL adaptor',on:true},{id:'handle',n:'Handle',on:true},{id:'vfatt',n:'VF attachment',on:true}],
 groups:[{id:'as',n:'Assistant side',zoom:10},{id:'op',n:'Operator side',zoom:10},{id:'cards',n:'Behind the covers',zoom:8,open:1},{id:'front',n:'Lens mount and front',zoom:9},{id:'conn',n:'Rear connectors',zoom:9},{id:'rear',n:'Battery',zoom:9},{id:'top',n:'Top and handle',zoom:10},{id:'vf',n:'Viewfinder attachment',zoom:9},{id:'base',n:'Underside',zoom:9}],
 views:{three:{n:'Overview',az:-142,el:16,d:17,t:[-.2,.5,0]},side:{n:'Operator side',az:0,el:4,d:17,t:[-.2,.5,0]},right:{n:'Assistant side',az:180,el:4,d:17,t:[-.2,.5,0]},front:{n:'Front',az:-90,el:3,d:15,t:[-2,.5,-.4]},rear:{n:'Rear',az:90,el:4,d:15,t:[2.6,.5,-.4]},top:{n:'Top',az:0,el:80,d:17,t:[-.2,1,-.2]},under:{n:'Underside',az:0,el:-70,d:16,t:[0,-1,0]}},
 center:[0,0,0],floor:-3.86,dist:17,controls,build,start:{n:'Pick a control',what:'Drag to turn the camera. Click a button, switch or connector to read what it does, or start with the buttons below the model.'},
 tasks:[
 {n:'Make the picture brighter or darker with EI or ISO',say:'raise gain, lower gain, less gain, more gain, iso, exposure index, too dark, noisy, versterking, sensitivity',steps:['Press HOME on the assistant side.','Press ITEM key 2 (EI).','Turn the dial to a value and press ITEM key 3 (Set).','For dark scenes, change the base ISO to 2500: press key 4 (Change Base), then keys 1 and 3 together.','EI does not change a Log recording. It changes the picture with a look.'],c:['homeA','items','selset'],go:'act:ei',p:[33,34,55]},
 {n:'Darken a bright scene with the ND filter',say:'too bright, overexposed, neutral density, te licht, nd filter',steps:['Press HOME.','Press ITEM key 4 (ND).','Choose a value and press Set. 0.3 lets half of the light through. 2.4 lets 1/256 through.'],c:['items','mitem'],go:'act:nd',p:[33,55]},
 {n:'Change the shutter speed or angle',say:'motion blur, flicker, banding, shutter angle, sluitertijd',steps:['Press HOME.','Press ITEM key 3 (Shutter).','Choose a value and press Set.','Shutter Mode in the menu chooses between angle and speed.'],c:['items'],go:'act:sh',p:[33,55,68]},
 {n:'Record in slow motion',say:'slow motion, high frame rate, 120 frames, fps, vertraagd, time lapse',steps:['Press HOME, then ITEM key 1 (FPS).','Press ITEM key 4 so that Variable is on.','Choose the frame rate and press Set.','More than 60 frames needs the High Frame Rate license. No sound is recorded.'],c:['items'],go:'act:fps',p:[33,55]},
 {n:'Set the white balance with a white chart',say:'awb, colours look wrong, colour temperature, witbalans, white paper, tint',steps:['Point the camera at a white chart in the light of your scene.','Press HOME, then ITEM key 6 (WB).','Press ITEM key 1 (Auto White Bal.).'],c:['items'],go:'act:wb',p:[33,34,56]},
 {n:'Set the white balance by number',say:'kelvin, 3200, 5600, tint, daylight, tungsten, kleurtemperatuur',steps:['Press HOME, then ITEM key 6 (WB).','Choose 3200K, 4300K or 5500K and press Set.','Press Step Edit to make your own value.'],c:['items','selset'],go:'act:wb',p:[33,34,56]},
 {n:'Change the look of the picture',say:'lut, s709, log, flat picture, grey picture, kleuren',steps:['Press HOME, then ITEM key 5 (LUT).','Press the key of an output to choose Log or a look.','Press ITEM key 4 (Edit Look) to choose another look.'],c:['items'],go:'act:lut',p:[34,35,36]},
 {n:'Set the sound level by hand',say:'audio too loud, too quiet, volume, geluid, agc',steps:['Press MENU, then ITEM key 4 (Audio).','Set CH-1 Audio Level to Manual.','Set the level with the dial.'],c:['menu','selset'],go:G('Audio Input','CH-1 Audio Level'),p:[46,67]},
 {n:'Connect a microphone that needs 48 V',say:'phantom power, xlr mic, fantoomvoeding',steps:['Check that the microphone needs 48 V.','Plug it into AUDIO IN (5-pin XLR).','Set the AUDIO IN switch to MIC.','Turn Phantom Power +48V on in the menu. The +48V lamp turns green.'],c:['audioin','audiosw','p48'],go:G('Audio Configuration','Phantom Power +48V'),p:[9,67]},
 {n:'Send the picture to a monitor',say:'sdi out, hdmi out, external monitor, no picture on tv',steps:['Connect the monitor to SDI OUT, MONITOR OUT or HDMI OUT.','Choose the signal under Output Format.','Choose Log or a look for that output under LUT Select.'],c:['sdi','monitor','hdmi'],go:G('Output Format','SDI 1/2'),p:[63,90]},
 {n:'Give several cameras the same timecode',say:'timecode in, sync, multicam, jam sync, genlock',steps:['Set Timecode Mode to Preset F-Run (Ext-Lk).','Connect the reference signal to GENLOCK and the timecode to TC IN.','Wait about ten seconds. Ext-Lk is on the screen.'],c:['tc','genlock'],go:G('Timecode','Mode'),p:92},
 {n:'Format a card',say:'erase card, empty card, wipe, kaart wissen',steps:['Press MENU, then ITEM key 2 (TC/Media).','Choose Format Media and the card.','Hold ITEM keys 1 and 3 for 3 seconds. This erases everything on the card.'],c:['menu','items','slots'],go:G('Format Media','SxS Slot A'),p:25},
 {n:'Fit an E-mount lens',say:'change lens, e-mount, remove pl mount, lens wisselen',steps:['Turn the camera off, take off the battery and put the camera on its back.','Loosen the six hex screws (2.5 mm) and take off the PL adaptor.','Push the lock switch up and turn the mount lever clockwise.','Line up the white marks, push the lens in and turn the lever counterclockwise.'],c:['pl','elever','emount'],p:[20,21]},
 {n:'Unlock the buttons',say:'buttons do nothing, locked, hold, knoppen werken niet',steps:['Look at the LOCK switch on that side. Orange light means that the buttons are locked.','Move the switch back.','If RM/RCP Paint Control is on, EI, shutter, white balance and looks can only be changed on the remote.'],c:['lockA','lockO'],go:G('Switch & Rec Light','Lock Assistant Side'),p:[8,10,68]}],
 menus:{frame:'menu.html',title:'Displays and menus',intro:'A working copy of the sub display, the mini display and the menus, so you can practise before you touch a real one. It has all 45 pages of the full menu with their choices, and the factory values where Sony gives them.',tabs},
 modelNote:'Drawn from Sony\'s dimension drawing on page 116 and the parts drawings on pages 8 to 12. The colours come from Sony\'s product pictures. No maker logos are shown. The handle and the VF attachment can slide, so their place here is one of many.',
 unsure:['The speaker. The manual points to this spot but draws no opening there.','How deep the card slots are, and the surface behind the battery.','The angle of the two rear connector panels. It was measured in the top view.','The E-mount, its lever and the sensor were measured in Sony\'s front picture, because the manual has no size drawing of them.','The contacts inside the connectors.','The colour of the bare metal parts, the lenses of the lamps and the underside.'],
 gaps:['The viewfinder, a lens and the AXS-R7 recorder are options and not on the model.','The hinges of the covers are simplified. The manual shows the covers open, but not how the hinges work.','The lock switch of the E-mount lever is not on the model.','The manual does not draw the choices of the full menu, the LUT choices, page 2 of the LUT screen, the ND filter choices, the Monitoring and Audio pages of the quick menu or the Info pages. The simulator shows those as plain lists.','Where the manual gives no factory value or step size, the simulator leaves it out.','This is the manual for software 4.0. Functions that came later are not in this guide.'],
 sources:[['assistant side','_1'],['front, without the PL adaptor','_2'],['three-quarter front','_3']].map(([n,i])=>({n:'Sony product picture, '+n+' (hosted by Adorama)',url:img(i)}))});
}

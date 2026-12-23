/* Sony ILME-FR7 / FR7K. Source: Help Guide 5-041-957-15(1), Sony. Printed page = PDF page. */
{
/* links to a setting by name, so they keep working when menus.js is made again. G: camera menu, WG: web menu */
const find=(X,t,n)=>{for(const m in X)for(const p of X[m])if(p.t==t){const i=n?p.i.findIndex(i=>i.n==n):0;if(i<0)throw Error('No item '+n);return t+'|'+i}throw Error('No menu page '+t)},G=(t,n)=>find(MENU,t,n),WG=(t,n)=>'W:'+find(WEB,t,n);
const controls=[
/* camera head */
{id:'head',n:'Camera head',g:'head',what:'The camera itself: sensor, ND filter and lens mount. It slides on the slide base so that you can balance the lens.',warn:'Do not let it take strong knocks.',p:[22,100]},
{id:'sensor',n:'Image sensor',g:'head',what:'Turns the light into the picture. It is a full-frame sensor.',warn:'Never touch it.',p:[22,23],k:'ff s35'},
{id:'mount',n:'Lens mount',g:'head',what:'Takes E-mount lenses. A-mount lenses need an optional adapter.',use:'Line up the white marks on the lens and the mount, then turn the lens clockwise until it clicks.',warn:'With an A-mount lens you set iris and focus by hand.',p:[97,99],k:'attach lens e-mount'},
{id:'lensrel',n:'Lens release button',g:'head',what:'Lets the lens come off.',use:'Lock the pan and tilt first. Hold the button, turn the lens counterclockwise and pull it out toward the front.',p:[23,104],k:'remove lens'},
{id:'contacts',n:'Lens signal contacts',g:'head',what:'Connect the camera with the electronics in the lens.',warn:'Do not touch them.',p:23},
{id:'topscrew',n:'Screw holes on top',g:'head',what:'Two holes for other equipment, for 1/4-20 UNC tripod screws.',spec:[['Longest screw','6 mm']],p:33,k:'thread accessory'},
{id:'imager',n:'Imager mark',label:'ɸ',g:'head',what:'Shows where the image sensor sits inside. Measure from here when you need the exact distance to your subject.',p:33,k:'focal plane focus distance'},
{id:'headlock',n:'Camera head lock lever',label:'LOCK',g:'head',what:'Locks the camera head so that it cannot slide forward or back.',use:'Unlock it only to change or balance a lens.',warn:'Lock the pan and tilt before you use this lever, or your fingers can get trapped. For transport, take the lens off and lock the head.',p:[25,98,99]},
{id:'slide',n:'Slide base',g:'head',what:'The camera head slides on this plate. Move the head until the lens is in balance.',pos:[['SELP28135G, SEL70200GM2','About 3.0 on the scale'],['SELP18110G','About 3.5'],['SELC1635G','About 3.6'],['SEL70200GM','About 1.7'],['SELP1635G, SEL1635GM, SEL1224GM, SELP18105G, SELP1020G','5.0 or higher']],use:'The scale only gives a rough position. Fine-tune it so that the head does not tip forward or back.',p:[25,31,100,101],k:'balance scale'},
{id:'cable',n:'Camera head cable',g:'head',what:'The cable between the camera head and the tilting arm. Sony draws it but does not describe it.',p:25},
{id:'rods',n:'Lens support rods',g:'support',what:'Two rods that carry the lens support. You can also mount other accessories made for 15 mm rods.',p:36,k:'15mm rods matte box'},
{id:'support',n:'Lens support unit',g:'support',what:'Holds a long or heavy lens from below. It slides along the rods and then locks.',use:'When you do not use it, push it against the camera head so that it cannot hit anything during a tilt.',warn:'Take it off when you use the SELC1635G.',p:[37,101,102]},
{id:'pedscrew',n:'Lens support screw',g:'support',what:'Screws into the foot of the lens. It moves up and down to match the height of the lens.',use:'When you do not use it, set it as high as it goes.',p:[37,102]},
{id:'pedlever',n:'Clamp lever for the support screw',g:'support',what:'Holds the support screw at its height.',pos:[['Clockwise','Tightens'],['Counterclockwise','Loosens']],use:'Is the lever in the way? Release it and turn it to a better angle.',p:[37,102]},
{id:'clamplever',n:'Clamp levers for the rods',g:'support',what:'One lever on each side. They hold the lens support in place on the rods.',pos:[['Clockwise','Tightens'],['Counterclockwise','Loosens']],p:[37,101,102]},
/* arm and front */
{id:'tally',n:'Recording/tally lamp',g:'front',what:'A lamp on the top of each arm. It shows that the camera records, or that a switcher has it on air.',pos:[['Red, as recording lamp','Recording to a card'],['Blinking, as recording lamp','The card is almost full, or there is an error'],['Red or green, as tally lamp','Follows the tally signal from outside']],use:'Choose which with Technical > Tally > Tally Control.',p:[22,23,488],k:'on air program preview light',go:G('Tally','Tally Control'),try:[['Start or stop recording','rec']]},
{id:'ptlock',n:'Pan/tilt lock lever',label:'UNLOCK / LOCK',g:'front',what:'Locks the arm and the head so that they cannot turn.',pos:[['UNLOCK','The camera can pan and tilt'],['LOCK','Pan and tilt are locked']],use:'Lock it before transport, before you change a lens, before you connect power, and for lenses that do not support pan and tilt. If it does not catch, move the head by hand until it does.',p:[31,32,97,108]},
{id:'power',n:'POWER lamp',label:'POWER',g:'front',what:'Shows the state of the camera, together with the NETWORK lamp.',pos:[['Green','On'],['Blinking green','Starting up'],['Orange','Standby'],['Blinking yellow','Updating the software'],['Blinking orange, slowly','It cannot work normally. Look at the system log, and restart it'],['Blinking orange, fast (four times a second)','There is a fault. Contact Sony service']],p:[23,24,518],k:'led status light',go:WG('System Log')},
{id:'network',n:'NETWORK lamp',label:'NETWORK',g:'front',what:'Shows whether the camera has a network connection.',pos:[['Green','Connected'],['Off','Not connected, starting up, or in standby'],['Blinking green, together with a blinking orange POWER lamp','There is a problem']],use:'It also blinks green when the camera gets a command from the infrared remote control.',p:[23,24],k:'led status light ethernet',go:G('Wired LAN')},
{id:'irfront',n:'Infrared sensor, front',g:'front',what:'Receives the infrared remote control. Point the remote at this window.',p:24,k:'ir remote',go:WG('IR Remote')},
{id:'airin',n:'Air inlet',g:'front',what:'Takes in air to cool the camera.',warn:'Do not block it.',p:24,k:'fan cooling'},
/* cards and sides */
{id:'cover',n:'Card cover',g:'cards',what:'Covers the two card slots. The QR code for the network connection is on the inside.',p:[31,130]},
{id:'slota',n:'Card slot A',label:'SLOT A',g:'cards',what:'Takes a CFexpress Type A card or an SD card.',use:'A CFexpress card goes in with the label up, an SD card with the label down. When the camera hangs from the ceiling it is the other way round. Press the card in lightly to take it out.',p:[32,130,132],k:'memory card media record'},
{id:'slotb',n:'Card slot B',label:'SLOT B',g:'cards',what:'The second slot, for the same cards as slot A. When the first card is full, recording goes on here.',p:[32,130,139],k:'memory card media record'},
{id:'acca',n:'Access lamp A',g:'cards',what:'Shows what the card in slot A is doing.',pos:[['Red','Working. Do not take the card out'],['Green','Ready to use'],['Blinks red and does not turn green','Turn the camera off, take the card out and put it in again']],p:[32,130,132],k:'led'},
{id:'accb',n:'Access lamp B',g:'cards',what:'The same for the card in slot B.',warn:'Only take a card out when the lamp is green or off.',p:[32,130,132],k:'led'},
{id:'qr',n:'QR code and web address',g:'cards',what:'Scan the code with a tablet to open the camera in the browser. The web address for a computer is printed there too.',p:[32,114,115],k:'network connect web app url',go:'act:live'},
{id:'m3',n:'M3 screw holes',g:'cards',what:'Four holes for other equipment, two on each side.',spec:[['Screws','M3, up to 6 mm long']],warn:'Longer screws can damage the camera.',p:32,k:'thread accessory'},
/* connector block */
{id:'dcin',n:'DC IN connector',label:'19.5V',g:'conn',what:'Power from the AC adapter that comes with the camera.',warn:'Only use the supplied adapter. Another one can cause a fire or a fault.',p:[26,108],k:'power supply mains'},
{id:'lan',n:'LAN connector',label:'LAN',g:'conn',what:'Connects the camera to the network. It can also power the camera.',pos:[['Speed lamp off','10 or 100 Mbps'],['Speed lamp orange','1000 Mbps'],['Link lamp green','Connected'],['Link lamp blinking','Data is moving']],spec:[['Connector','RJ-45'],['Cable','Category 5e or better'],['Power over the cable','PoE++, IEEE 802.3bt Type 4 Class 8']],use:'With PoE++ you cannot record and use auto framing at the same time.',warn:'Put a router or firewall between the camera and the internet.',p:[26,27,111,112],k:'ethernet network poe power',go:G('Wired LAN')},
{id:'tcin',n:'TC IN connector',label:'TC IN',g:'conn',what:'Takes timecode from another device, so that several cameras have the same time.',spec:[['Connector','BNC']],p:27,k:'timecode sync jam',go:G('Timecode')},
{id:'hdmi',n:'HDMI connector',label:'HDMI',g:'conn',what:'Sends the picture to a monitor or recorder.',spec:[['Connector','Type A']],use:'Auto framing needs an HDMI output of 1920x1080 or lower.',p:[27,181],k:'video output monitor',go:G('Output Format','HDMI')},
{id:'hdmiscrew',n:'HDMI cable plate screw',g:'conn',what:'Holds the supplied plate that keeps the HDMI cable from falling out. Fix the cable to the plate with a cable tie.',spec:[['Screw','M2.6 x 6 mm, black']],p:[27,105]},
{id:'option',n:'OPTION connector',label:'OPTION',g:'conn',what:'For a tally signal from a switcher, or for a lens controller.',spec:[['Pin 1','RS-232C TX, for the lens controller'],['Pin 2','RS-232C RX, for the lens controller'],['Pin 3','Green tally out'],['Pins 4 and 5','Ground'],['Pin 6','Red tally out'],['Pin 7','Green tally in: connect to ground to light it'],['Pin 8','Red tally in: connect to ground to light it']],warn:'It looks like a network socket. A network cable goes in LAN, not here. Do not put a voltage on pins 7 and 8.',p:[27,488,489,504],k:'tally gpi rj45',go:G('Tally','Tally Control')},
{id:'ground',n:'Ground terminal',g:'conn',what:'Connects the camera to earth.',use:'Always connect it when you power the camera over the network cable.',p:[26,112],k:'earth'},
{id:'optical',n:'OPTICAL connector',label:'OPTICAL',g:'conn',what:'Sends the SDI signal over optical fibre. It needs an optional SFP+ module.',p:[27,505],k:'fibre fiber sfp'},
{id:'sdi',n:'SDI OUT connector',label:'SDI OUT',g:'conn',what:'Sends the picture to a switcher, monitor or recorder. It can also send RAW.',spec:[['Connector','BNC'],['Signal','12G, 6G, 3G or HD-SDI']],p:29,k:'video output monitor raw 12g',go:G('Output Format','SDI')},
{id:'audioin',n:'AUDIO IN connector',label:'AUDIO IN',g:'conn',what:'For a microphone or a mixer. One connector carries two channels.',spec:[['Connector','XLR, 5-pin'],['Channels','CH-1 and CH-2']],use:'Set SETUP switch 2 for 48 V, and choose the kind of device under Audio > Audio Input > AUDIO IN Select.',p:[29,249],k:'microphone sound xlr phantom',go:G('Audio Input','AUDIO IN Select')},
{id:'genlock',n:'GENLOCK connector',label:'GENLOCK',g:'conn',what:'Takes a sync signal, so that this camera runs in step with the others.',spec:[['Connector','BNC']],p:29,k:'sync reference',go:G('Genlock')},
{id:'setup',n:'SETUP switches 1 to 4',label:'SETUP',g:'conn',what:'Four small switches. All are OFF from the factory.',pos:[['1, what RESET clears','OFF: only the network, security and user settings. ON: everything'],['2, 48 V for the microphone','OFF: no 48 V. ON: 48 V on AUDIO IN. It works at once, with AUDIO IN Select at MIC'],['3, VISCA over IP','OFF: does not answer. ON: answers, for the RM-IP500 remote controller. Restart the camera after a change'],['4, fixed IP address','OFF: you set the address. ON: 192.168.0.100 at start-up']],warn:'48 V can damage a microphone that is not made for it. Before software 3.0, switch 4 set the pan and tilt speed of the infrared remote control.',p:[28,29],k:'phantom power dip switch ip address visca'},
{id:'reset',n:'RESET switch',label:'RESET',g:'conn',what:'Puts settings back to the factory values. Press it with the tip of a pen for at least 5 seconds.',use:'SETUP switch 1 decides whether it clears only the network settings or everything.',p:27,k:'factory default password forgotten',go:WG('Reset')},
{id:'clamper',n:'Cord clamper',g:'conn',what:'Holds the cord of the AC adapter so that it cannot be pulled out.',use:'Open it, lay the cord in it and close it.',p:[27,108,109]},
{id:'irrear',n:'Infrared sensor, rear',g:'conn',what:'A second sensor for the infrared remote control, for when you stand behind the camera.',p:29,k:'ir remote',go:WG('IR Remote')},
{id:'fan',n:'Fan and air outlet',g:'conn',what:'Blows the warm air out.',warn:'Do not cover it. The area around it can get hot.',p:29,k:'cooling noise'},
/* underside */
{id:'tripod',n:'Tripod screw holes',g:'base',what:'Two holes for a tripod.',spec:[['Screws','1/4-20 UNC, up to 5.5 mm long']],warn:'Longer screws can damage the camera.',p:[34,35]},
{id:'bracket',n:'Ceiling bracket holes',g:'base',what:'Six holes for the optional bracket that holds the camera on a ceiling or a high shelf.',spec:[['Thread depth','5.5 mm']],use:'After you hang it upside down, turn on Pan-Tilt > P/T Direction > Ceiling in the web menu.',p:[34,425],k:'ceiling mount hang upside down',go:WG('P/T Direction','Ceiling')},
{id:'feet',n:'Feet',g:'base',what:'The round feet the camera stands on. Sony draws them but does not describe them.',p:34},
/* remote */
{id:'r-power',n:'Power button',g:'remote',what:'Turns the camera on, or puts it in standby.',p:[39,137],k:'on off standby',try:[['Press it','power']]},
{id:'r-rec',n:'REC button',label:'REC',g:'remote',what:'Starts and stops recording.',p:[38,137],k:'record start stop',try:[['Press it','rec']]},
{id:'r-menu',n:'MENU button',label:'MENU',g:'remote',what:'Opens and closes the camera menu.',p:38,try:[['Press it','menu']]},
{id:'r-gui',n:'Arrow and SET buttons',label:'SET',g:'remote',what:'Move through the menu and press SET to choose.',p:38,k:'cursor navigate'},
{id:'r-back',n:'CANC./BACK button',label:'CANC. /BACK',g:'remote',what:'Cancels, or goes back one screen in the menu.',p:38,k:'cancel return'},
{id:'r-thumb',n:'THUMBNAIL button',label:'THUMB NAIL',g:'remote',what:'Shows the clips on the card. Choose and play them with the arrow buttons and SET.',p:[39,307],k:'playback play clips',try:[['Press it','thumb']]},
{id:'r-slot',n:'SLOT SEL button',label:'SLOT SEL',g:'remote',what:'Switches between card A and card B.',p:[39,139],k:'memory card'},
{id:'r-pt',n:'Pan and tilt buttons, HOME',label:'PAN-TILT, HOME',g:'remote',what:'Turn the camera. HOME makes it look straight ahead again.',pos:[['Short press','A small move'],['Hold','A large move'],['Up or down together with left or right','Moves diagonally']],use:'Too slow? Set Technical > IR Remote > Pan-Tilt Speed to Max in the web menu.',p:[39,152,505],k:'move turn direction',go:WG('IR Remote','Pan-Tilt Speed'),try:[['Press HOME','home']]},
{id:'r-preset',n:'PRESET and 1 to 3 buttons',label:'PRESET, 1, 2, 3',g:'remote',what:'Save and recall three camera positions, with zoom and focus.',pos:[['Hold PRESET and press 1, 2 or 3','Saves the position'],['Press 1, 2 or 3','Goes to the saved position']],p:39,k:'store recall position shot memory',try:[['Show the presets','presets']]},
{id:'r-ptreset',n:'P/T RESET button',label:'P/T RESET',g:'remote',what:'Lets the camera find its zero position for pan and tilt again.',use:'Press it when the POWER and NETWORK lamps blink at the same time, or when the browser asks for a pan/tilt reset.',warn:'The head and the lens turn. Make sure that nothing is in the way.',p:[39,113],k:'calibrate home',try:[['Show it in the browser','ptreset']]},
{id:'r-focus',n:'FOCUS buttons',label:'FOCUS F / N, AF, MF',g:'remote',what:'Set the focus.',pos:[['AF','The camera focuses by itself'],['MF','You focus with F and N'],['F','Focuses farther away'],['N','Focuses closer']],p:[39,200,206],k:'sharp blurry manual auto',go:'act:focus'},
{id:'r-zoom',n:'ZOOM button',label:'ZOOM T / W',g:'remote',what:'Zooms a power zoom lens, or uses Clear Image Zoom.',pos:[['T','Zooms in'],['W','Zooms out']],p:[39,153,156],k:'closer wider telephoto',go:G('Zoom','Zoom Type'),try:[['Press T','zoom']]},
{id:'r-assign',n:'ASSIGN 1 to 3 buttons',label:'ASSIGN 1, 2, 3',g:'remote',what:'Three buttons you can give a job in the camera menu.',use:'Give one of them Direct Menu, and you can set exposure and white balance with the arrow buttons.',p:39,k:'custom user button',go:G('Assignable Button','<1>'),try:[['Press 1','as0'],['Press 2','as1'],['Press 3','as2']]}
];
const how=(n,what,p,x={})=>({n,what,p,...x}),W=(n,what,p=519)=>({n,what,p}),opt=i=>{const o=i.o&&i.o.length>12?i.o.length+' choices'+(i.d>=0?', '+i.o[i.d]+' (factory)':''):optText(i);return i.n+(o?': '+o:'')},pg=(X,m,at,pre)=>X[m].map(g=>({n:g.t,at:at+m,what:g.w,p:g.p,go:pre+g.t+(g.i.length?'|0':''),opts:g.i.slice(0,24).map(opt).join('. ')}));
const tabs=[
{n:'How to',items:[
 how('Open the camera in a browser','Connect it to your network. Scan the QR code inside the card cover with a tablet, or type http:// and the IP address of the camera in a browser.',[106,114,115],{go:'act:live'}),
 how('Set it up the first time','The browser asks for a name and password. The user name is admin and the password is empty. Then make your own password: 8 to 64 characters, with at least one capital, one small letter and one number. After that you choose language and clock.',[116,117],{go:WG('User')}),
 how('Go to a fixed network address','Take the power off, set SETUP switch 4 to ON and power it up again. The camera is now at 192.168.0.100. Give your computer another address in the same network, such as 192.168.0.200.',106),
 how('Power the camera','Lock the pan and tilt. Connect the AC adapter, or a network cable from a PoE++ device. Wait until the POWER lamp is green and does not blink. Unlock the pan and tilt, and do a pan/tilt reset.',[108,109,111,112]),
 how('Put on a lens','Lock the pan and tilt. Slide the head to the front and lock it. Line up the white marks and turn the lens until it clicks. Then slide the head until the lens is in balance, and lock it.',[97,98,99,100,101]),
 how('Calibrate a power zoom lens','Run Technical > Lens > Lens Calibration, so that saved positions come back with the right zoom. The camera remembers five lenses.',157,{go:G('Lens','Lens Calibration')}),
 how('Move smoothly or fast','A higher value under Pan-Tilt > P/T Acceleration > Ramp Curve speeds up faster. Use 7 to 9 for quick moves, and 1 to 6 to stop exactly on a saved position.',150,{go:G('P/T Acceleration','Ramp Curve')}),
 how('Go to a saved position at your own speed','Choose the position, open its menu and press Edit. Set the speed for pan and tilt, zoom and focus. First set Pan-Tilt Speed Setting Way to Separate.',166,{go:WG('P/T Preset','Pan-Tilt Speed Setting Way')}),
 how('Let the camera follow a person','Auto framing recognises people and moves the camera. Set Speed Step to Extended and Ramp Curve to 7 to 9 first. Follow the setup pages, then tap a person in the picture.',[180,181],{go:'act:afr',k:'auto tracking framing'}),
 how('Choose the look of the picture','Press Scene File at the bottom of the screen. With Custom and SDR there are five ready-made looks, such as S-Cinetone and ITU709.',268,{go:'act:pScene',k:'colour look s-cinetone'}),
 how('Record slow or fast motion','Turn on Shooting > S&Q Motion and choose the frame rate. No sound is recorded.',255,{go:G('S&Q Motion')}),
 how('Go on recording when a card is full','Put a card in both slots. Recording moves to the second card by itself.',139),
 how('Stream over the network','For RTMP and SRT-Caller, press Stream now on the stream tab. For RTSP, SRT-Listener and NDI|HX the camera waits until someone asks for the stream.',306,{go:'act:stream',k:'live stream youtube rtmp srt'}),
 how('Watch recorded clips','Open the playback screen and press Thumbnail. Only clips in the recording format you use now are shown.',307,{go:'act:play'}),
 how('Update the software','Choose the file under Maintenance > Information > Camera > Version Up in the web menu. The camera restarts.',463,{go:WG('Information'),k:'firmware'})]},
{n:'Warnings',what:'Messages in the picture. The POWER, NETWORK and recording lamps blink too.',p:518,items:[
 W('E and an error code','Something is wrong and recording stops. Turn the camera off and check the connected equipment, cables and cards. If it returns, contact Sony service.',518),
 W('Temperature High','The camera is too warm. Turn it off and let it cool down.'),W('Media Temperature High','The CFexpress card is too warm. Change it, or let it cool down.'),W('Voltage Low','The voltage on DC IN is low. Check the power supply.'),W('Insufficient Voltage','The voltage on DC IN is too low to record. Use another power source.'),
 W('Media Near Full','Card space is getting low. Change the card soon.'),W('Media Full','The card is full. Change it now.'),W('Clips Near Full','Only a few more clips fit on the card.'),W('Clips Full','The card holds the largest number of clips it can. Change it now.'),W('Last Clip Recording','No more clips fit after this one. Get another card ready.'),W('Media Life Near End','The card is wearing out. Change it soon.'),W('Media Life End','The card is worn out. Change it now.'),
 W('Backup Battery End','The backup battery is empty. Leave the camera on power for at least 24 hours.',520),W('Unknown Media','The card is partitioned or holds too many clips. Use another one.',520),W('Unsupported File System','The card is not formatted, or uses another file system. Format it in this camera or use another card.',520),W('Needs to be Restored','Something went wrong on the card. Let the camera restore it.',520),W('Cannot Record to Media','The card may be damaged. It still plays, so make a copy and use another card.',520),W('Recording Halted, Playback Halted','An error on the card stopped it. If it happens again, change the card.',520),W('Media Reached Rewriting Limit','The card is worn out. Copy what is on it and change it now.',520),
 W('Lens I/F Error','The camera cannot talk to the lens. Check how the lens is attached. If it stays, contact Sony service with the code between the brackets.',520),W('Fan Stopped','The fan does not turn. Remove dust. If that does not help, contact Sony service.',521),
 W('RTMP code 1002 or 1004','The camera cannot reach the streaming server. Check the server URL and the network.',521),W('SRT code 5005','The connection failed. Check the destination.',522),W('SRT code 5006','There is a problem with the encryption. Check that setting.',522)]},
{n:'Problems',what:'What Sony says to check first.',p:504,items:[
 how('It does not turn on','Push the power cord and the DC plug in firmly. With PoE++, check that the cable is in LAN and not in OPTION, that it is Category 5e or better, and that the power device supports PoE++ Type 4 Class 8.',504),
 how('There is no picture at all','Finish the first setup in the browser, and check the cables.',504),
 how('There is no picture on HDMI','Choose an output format that the monitor supports, and use a cable that supports it too.',504,{go:G('Output Format','HDMI')}),
 how('There is no picture on SDI','Check the cable and the monitor. Do not use a RAW recording format, and do not set HDMI to SD.',505,{go:G('Output Format','SDI')}),
 how('There is noise in the sound','Connect the camera and the equipment around it to earth. Keep away from strong radio or magnetic fields.',505),
 how('The remote control does nothing','Finish the first setup in the browser. Then check Technical > IR Remote > Setting in the web menu, and the batteries. Stay close to the sensor.',505,{go:WG('IR Remote','Setting')}),
 how('The remote moves another camera too','Turn IR Remote off in the web menu of the camera that should not move.',506,{go:WG('IR Remote','Setting')}),
 how('The RM-IP500 controller does not work','Set SETUP switch 3 to ON and restart the camera. Check the IP address, and finish the first setup.',506),
 how('The browser cannot find the camera','Check that the link lamp on LAN is on. Do a network reset, or use the fixed address with SETUP switch 4.',507)]},
...Object.keys(MENU).map(m=>({n:m,what:'Camera menu. You open it with MENU on the remote control or with the Menu button in the browser.',p:MENU[m][0].p,items:pg(MENU,m,'Camera menu, ','')})),
...Object.keys(WEB).map(m=>({n:'Web: '+m,what:'Web menu. You only find it in the browser, under Settings.',p:WEB[m][0].p,items:pg(WEB,m,'Web menu, ','W:')}))];
/* ---------- model. Scale: 1 unit = 30 mm. Seen from the front: x to the right, y up, z towards you. The pan axis is x = z = 0 and the tilt axis is 228 mm high.
   Sizes from the dimension drawing on p. 541; places of the parts from the drawings on p. 22 to 38 and Sony's product pictures.
   L turns millimetres into units and H turns a height in millimetres into y. ---------- */
const A=Math.PI,L=m=>m/30,H=m=>m/30-4.8;
function build(k){
 const T=k.T,add=k.put,P=k.part,sc=k.scene,M=(c,r,m=.1,o={})=>k.mat(c,{roughness:r,metalness:m,...o});
 const BODY=M('#17181a',.6),DARK=M('#131416',.7),SAT=M('#26282b',.46,.25),RUB=M('#141516',.92,0),BLK=M('#08090a',.6),HOLE=M('#020203',.95,0),LEV=M('#34373a',.45,.25),SIL=M('#b9bab6',.3,.85),DSIL=M('#6d7070',.4,.8),GOLD=M('#d6b257',.3,.9),WHT=M('#e4e6e4',.6,0),GREY=M('#4b4d51',.52,.3),SEAM=M('#0b0c0d',.8),TAL=M('#8d9192',.35,.1);
 const base=k.group(null,0,0,0),pan=k.group(null,0,0,0),tilt=k.group(pan,0,H(228),0),t0=k.group(tilt,0,-H(228),0);
 /* rounded outline from corner points [x, y, radius], in units */
 const rs=(pts,C=T.Shape)=>{const s=new C,n=pts.length,V=i=>new T.Vector2(pts[(i+n)%n][0],pts[(i+n)%n][1]);for(let i=0;i<n;i++){const p=V(i),a=V(i-1),b=V(i+1),r=Math.min(pts[i][2]||0,p.distanceTo(a)*.48,p.distanceTo(b)*.48),u=p.clone().add(a.clone().sub(p).setLength(r)),v=p.clone().add(b.clone().sub(p).setLength(r));r?0:(u.copy(p),v.copy(p));i?s.lineTo(u.x,u.y):s.moveTo(u.x,u.y);if(r)s.quadraticCurveTo(p.x,p.y,v.x,v.y)}s.closePath();return s};
 /* surface through rows of points in mm [x, height, z]; skip(i,j) leaves a cell open */
 const grid=(rows,m,par,skip,nv)=>{const pos=[],idx=[],n=rows[0].length;rows.forEach(r=>r.forEach(p=>pos.push(L(p[0]),H(p[1]),L(p[2]))));for(let i=0;i<rows.length-1;i++)for(let j=0;j<n-1;j++){if(skip?.(i,j))continue;const a=i*n+j;idx.push(a,a+1,a+n,a+1,a+n+1,a+n)}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();
  {/* make the outside face out, so that light and shadow are right */const N=g.attributes.normal,b=new T.Box3().setFromBufferAttribute(g.attributes.position),c=b.getCenter(new T.Vector3),z=b.getSize(new T.Vector3),flat=Math.min(z.x,z.y,z.z)<.02,e=flat?new T.Vector3(0,H(150),0):c;let q=0;for(let i=0;i<N.count;i++){const p=[pos[i*3],pos[i*3+1],pos[i*3+2]],d=nv?nv(...p):[p[0]-e.x,p[1]-e.y,p[2]-e.z];q+=N.getX(i)*d[0]+N.getY(i)*d[1]+N.getZ(i)*d[2]}if(q<0){for(let i=0;i<idx.length;i+=3){const t=idx[i];idx[i]=idx[i+1];idx[i+1]=t}g.setIndex(idx);g.computeVertexNormals()}}const o=k.mesh(g,m.clone());o.material.side=T.DoubleSide;par.add(o);return o};
 /* turned about the tilt axis: [x mm, radius mm] */
 const lathe=(pr,m,par,seg=96)=>{const g=new T.LatheGeometry(pr.map(([x,r])=>new T.Vector2(L(r),L(x))),seg);g.rotateZ(-A/2);const o=k.mesh(g,m.clone());o.material.side=T.DoubleSide;return add(par,o,0,H(228),0)};
 const tube=(pts,r,m,par)=>add(par,k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(L(p[0]),H(p[1]),L(p[2]))),false,'catmullrom',.3),pts.length*10,L(r),12),m));
 /* flat plate with an outline in mm, on a face */
 const plate=(f,pts,z0,z1,m,b=.03,hole)=>{const q=a=>rs(a.map(([x,y,r])=>[L(x),H(y),L(r||0)]),T.Shape),s=q(pts);if(hole)s.holes.push(new T.Path(q(hole).getPoints(8)));return add(f,k.ext(s,L(z1-z0),m,b),0,0,L(z0))};
 const F=(p,side)=>k.face(p,side,0,0,0),at=(f,o,x,h,z)=>add(f,o,L(x),H(h),L(z)),txt=(s,h,c,al)=>k.text(s,{h:L(h),color:c||'#d9dcdc',align:al});
 const scr=(r=.055,m=SAT)=>{const g=new T.Group;g.add(k.cyl(r,.025,m,{seg:20,top:r*.85}));for(const a of[0,A/2]){const b=k.box(r*1.2,r*.26,.006,HOLE);b.rotation.z=a+.4;add(g,b,0,0,.026)}return g};
 const thread=r=>{const g=new T.Group;g.add(k.cyl(r*.98,.008,HOLE));g.add(k.ring(r*1.35,r,.016,DSIL));return g};

 /* ===== base: a round body, 198 mm, that joins a box 188 mm wide ===== */
 const plan=d=>{const R=99-d,w=94-d,zb=-133.9+d*.55,a0=Math.asin(-31/99),a1=A-a0,p=[],r=4;for(let i=0;i<=72;i++){const a=a0+(a1-a0)*i/72,x=Math.cos(a)*R;p.push([i==0?w:i==72?-w:Math.abs(x)>w&&Math.sin(a)<0?Math.sign(x)*Math.max(w,Math.abs(x)):x,Math.sin(a)*R])}
  for(const [cx,s] of[[-w+r,0],[w-r,1]])for(let i=0;i<=5;i++){const a=(s?A*1.5:A)+i/5*A/2;p.push([cx+Math.cos(a)*r,zb+r+Math.sin(a)*r])}p.push(p[0]);return p};
 const lvl=(d,h)=>plan(d).map(([x,z])=>[x,h,z]),cap=(d,h,m,up)=>{const s=k.shape(plan(d).slice(0,-1).map(([x,z])=>[L(x),L(up?-z:z)])),g=new T.ShapeGeometry(s);g.rotateX(up?-A/2:A/2);return add(base,k.mesh(g,m),0,H(h),0)};
 grid([lvl(7,1),lvl(0,8.5)],DARK,base);{/* the wall behind the card cover is left open */
  const B=[lvl(0,8.5),lvl(0,65.6)],n=B[0].findIndex((p,j)=>j&&Math.abs(p[0]-94)<.01&&Math.abs(B[0][j+1]?.[0]-94)<.01&&Math.abs(p[2]-B[0][j+1][2])>50);grid(B,BODY,base,(i,j)=>j==n);
  const z0=Math.max(B[0][n][2],B[0][n+1][2]),z1=Math.min(B[0][n][2],B[0][n+1][2]),q=(z,h,x=94)=>[x,h,z],W=(z2,z3,h0,h1)=>grid([[q(z2,h0),q(z3,h0)],[q(z2,h1),q(z3,h1)]],BODY,base);
  W(z0,-44,8.5,65.6);W(-104,z1,8.5,65.6);W(-44,-104,28.5,65.6);grid([[q(-44,8.5),q(-104,8.5)],[q(-44,8.5,86),q(-104,8.5,86)]],DARK,base);grid([[q(-44,28.5),q(-104,28.5)],[q(-44,28.5,86),q(-104,28.5,86)]],DARK,base);for(const z of[-44,-104])grid([[q(z,8.5),q(z,28.5)],[q(z,8.5,86),q(z,28.5,86)]],DARK,base);grid([[q(-44,8.5,86),q(-104,8.5,86)],[q(-44,28.5,86),q(-104,28.5,86)]],BLK,base)}grid([lvl(0,65.6),lvl(.6,66.2)],BODY,base);cap(.6,66.2,BODY,1);cap(7,1,DARK,0);
 {const d=(r0,r1,h0,h1)=>[r0,r1].map((r,i)=>[...Array(97)].map((_,j)=>[Math.cos(j/48*A)*r,i?h1:h0,Math.sin(j/48*A)*r]));grid(d(98.9,98.9,64,72.6),BODY,base);grid(d(98.9,97.6,72.6,74),BODY,base);const t=k.cyl(L(97.6),.004,BODY,{seg:96});t.rotation.x=-A/2;add(base,t,0,H(74)-.004,0)}
 for(const s of[-1,1]){const b=k.box(.012,L(57),.012,HOLE);add(base,b,L(s*94.1),H(37),L(-31.6))}
 const bf=F(base,'left'),br=F(base,'right'),bl=F(base,'front'),bs=F(base,'rear'),bb=F(base,'bottom');
 /* on the round front: x mm from the middle, height */
 const cur=(o,x,h,up=0)=>{const a=Math.asin(x/99),g=k.group(base,Math.sin(a)*L(99+up),H(h),Math.cos(a)*L(99+up));g.rotation.y=a;g.add(o);return g};
 const lamp=c=>{const g=new T.Group;g.add(k.ring(.05,.032,.01,BLK));g.add(k.cyl(.032,.012,k.mat(c,{emissive:c,emissiveIntensity:.8,roughness:.3})));return g};
 P('power',cur(lamp('#3bd16f'),-30.6,28),{zoom:6});cur(txt('POWER',2.1),-41,28,.2);P('network',cur(lamp('#3bd16f'),30,28),{zoom:6});cur(txt('NETWORK',2.1),43,28,.2);
 {const g=new T.Group,rows=[];const s=[-10.8,10.8],o=[];for(let j=0;j<=1;j++)rows.push([...Array(17)].map((_,i)=>{const x=-10.8+21.6*i/16,a=Math.asin(x/99),e=Math.max(0,Math.abs(x)-6.55),w=Math.sqrt(Math.max(0,4.25**2-e*e));return [Math.sin(a)*99.25,28+(j?w:-w),Math.cos(a)*99.25]}));grid(rows,M('#050507',.12,.4),g);base.add(g);P('irfront',g,{zoom:6,at:[0,H(28),L(99.2)]})}
 {const g=new T.Group;base.add(g);const seg=(a0,a1,zb)=>{const n=20,q=(d,h,o)=>[...Array(n+1)].map((_,i)=>{const a=a0+(a1-a0)*i/n;return [Math.sin(a)*(99-d+o),h,Math.cos(a)*(99-d+o)]});grid([q(5.2,2.9,.35),q(1,7.4,.35)],HOLE,g);for(let i=0;i<=n;i+=2){const a=a0+(a1-a0)*i/n,b=k.box(.014,L(5.6),.03,DARK);b.position.set(Math.sin(a)*L(96.2),H(5.1),Math.cos(a)*L(96.2));b.rotation.set(0,a,0);b.rotation.order='YXZ';b.rotation.x=.74;g.add(b)}};seg(-.31,.31);seg(.72,1.25);seg(-1.25,-.72);P('airin',g,{zoom:9,at:[0,H(5),L(96)],el:-.1})}
 /* sides: M3 holes, card cover */
 for(const [f,s] of[[bl,-1],[bs,1]])for(const h of[17.2,54.5]){const g=k.group(f,L(s*115.8),H(h),L(94));g.add(k.cyl(.052,.01,HOLE));g.add(k.ring(.075,.052,.012,SAT));P('m3',g,{zoom:7,n:[0,0,1]})}
 {/* card slots, behind the cover. On this face x is minus z */
  const w=(p,z0,z1,m,b,h)=>plate(bs,p,z0,z1,m,b,h);
  const cx=74,g=k.group(bs,0,0,0);
  
  const slot=(x,id,led)=>{const q=new T.Group,s=rs([[-13,3.2],[13,3.2],[13,-1],[11.4,-1],[11.4,-3.2],[-11.4,-3.2],[-11.4,-1],[-13,-1]].map(p=>p.map(L)));q.add(k.ext(s,.018,DSIL,0));const i=k.rbox(L(21.6),L(3.4),.012,.01,HOLE,0);add(q,i,0,.01,.012);add(q,k.box(L(20),L(.8),.01,GOLD),0,-.012,.024);add(g,q,L(x),H(17.5),L(86)+.01);P(id,q,{zoom:6,az:.3});const l=k.rbox(L(2),L(1.8),.02,.02,M('#c9402f',.4,0,{emissive:new T.Color('#5a120c')}),0);add(g,l,L(x+led),H(24),L(86)+.01);P(id=='slota'?'acca':'accb',l,{zoom:6,az:.3})};
  slot(cx-15.6,'slota',2);slot(cx+16.6,'slotb',-2);
  const hinge=k.group(bs,L(cx),H(5.4),L(94)-.02),cov=new T.Group;hinge.add(cov);
  cov.add(k.rbox(L(60),L(25),.03,.03,BODY,.008));add(cov,k.frame(L(60.6),L(25.6),.006,.015,.03,HOLE),0,0,.02);cov.position.set(0,L(10.6),0);
  const tab=k.rbox(L(19),L(5),.07,.03,SAT,.015);add(cov,tab,L(20.4),L(9),.02);add(cov,k.box(L(19),.012,.008,HOLE),L(20.4),L(6.1),.03);
  P('cover',cov,{zoom:7,at:[0,0,.04]});
  /* inside of the cover: labels as drawn on p. 31. The square stands for the QR code */
  const ins=k.group(cov,0,0,-.004);ins.rotation.x=A;add(ins,k.rbox(L(56),L(21),.006,.03,DARK,0));const lab=(s,h,x,y)=>add(ins,txt(s,h),L(x),L(y),.012);lab('SLOT A',1.8,-16,-7.5);lab('SLOT B',1.8,16.5,-7.5);lab('CFexpress A / SD',1.5,-16,-5);lab('CFexpress A / SD',1.5,16.5,-5);
  const q=add(ins,k.box(L(13),L(13),.008,WHT),L(0),L(-2.5),.006);for(let i=0;i<64;i++){if((i*i*7+i*3)%5<2)add(ins,k.box(L(1.2),L(1.2),.003,HOLE),L(-4.9+(i%8)*1.4),L(-7.4+(i>>3)*1.4),.012)}P('qr',q,{zoom:6,n:[0,-1,.7],at:[0,0,.01]});
  build.set=f=>{hinge.rotation.x=f*1.72}}
 /* underside, p. 34 and 541 */
 const U=(o,px,py,z=0)=>add(bb,o,L((px-454)/3.88),L((489-py)/3.88),-H(1)+z);
 for(const[x,y]of[[454,150],[171,489],[737,489],[171,928],[737,928]]){const g=new T.Group;g.add(k.cyl(L(4.4),L(1),RUB));U(g,x,y);P('feet',g,{zoom:9})}
 for(const[x,y]of[[279,193],[628,193],[121,415],[786,415],[132,641],[776,641],[132,965],[298,965],[609,965],[776,965]])U(scr(.11),x,y);
 for(const x of[201,706])for(const y of[340,640,883]){const g=thread(.05);U(g,x,y);P('bracket',g,{zoom:10})}
 for(const y of[420,561]){const g=thread(.105);U(g,454,y);P('tripod',g,{zoom:9})}for(const y of[365,615])U(scr(.07),454,y);
 U(k.ext(rs([[219,657,15],[689,657,15],[689,925],[672,942],[219,942,15]].map(([x,y,r])=>[(x-454)/3.88/30,(799.5-y)/3.88/30,(r||0)/116])),.012,SAT,0),454,799.5);

 /* ===== connector block, p. 26 ===== */
 const R=(o,px,py,z=0)=>at(br,o,(px-1497.5)/4.367,(537-py)/4.367,133.9+z),RT=(s,px,py,h=1.9,al)=>R(txt(s,h,null,al),px,py,.75);
 plate(br,[[-85.5,60.7,1],[85.5,60.7,1],[85.5,5.6,1],[-85.5,5.6,1]],133.7,134.5,DARK,.008);
 for(const[x,y]of[[1150,292],[1518,292],[1842,292],[1150,489],[1842,489]])R(scr(.09),x,y,.5);
 {const g=new T.Group;g.add(k.ring(.165,.125,.05,DSIL));g.add(k.cyl(.125,.03,BLK));add(g,k.cyl(.075,.05,DSIL),0,0,0);add(g,k.ring(.075,.03,.06,BLK));add(g,k.cyl(.02,.07,GOLD));R(g,1212,328,.6);P('dcin',g,{zoom:6});RT('19.5V',1212,285)}
 const rj=(w,h,led)=>{const g=new T.Group;g.add(k.frame(L(w),L(h),.07,.05,.02,SIL));g.add(k.box(L(w-2),L(h-2),.01,HOLE));const s=k.ext(rs([[-6,4.6],[-3.6,4.6],[-3.6,6],[3.6,6],[3.6,4.6],[6,4.6],[6,-5.4],[-6,-5.4]].map(p=>p.map(L)).map(([x,y])=>[x,y*.92])),.012,M('#17191a',.8),0);add(g,s,0,0,.01);for(let i=0;i<8;i++)add(g,k.box(.018,.12,.012,GOLD),-.1225+i*.035,-.1,.022);if(led)for(const[x,c]of[[-5.8,'#d98a2e'],[5.8,'#3bd16f']])add(g,k.box(L(3),L(2),.02,k.mat(c,{roughness:.4})),L(x),L(5.4),.04);return g};
 {const g=rj(17.2,14,1);R(g,1303,328,.6);P('lan',g,{zoom:6})}RT('LAN',1313,290);
 const bnc=(r=1)=>{const g=new T.Group;g.add(k.cyl(.215*r,.05,DSIL,{seg:r>1?6:24}));g.add(k.ring(.165,.125,.32,SIL));add(g,k.ring(.18,.12,.06,SIL),0,0,.05);g.add(k.cyl(.125,.12,HOLE));g.add(k.ring(.07,.045,.28,WHT));g.add(k.cyl(.016,.27,GOLD));for(const s of[-1,1]){const p=k.cyl(.025,.05,SIL,{seg:12});p.rotation.y=s*A/2;add(g,p,s*.16,0,.24)}return g};
 {const g=bnc();R(g,1380,336,.6);P('tcin',g,{zoom:6});RT('TC IN',1380,303);R(scr(.06),1410,319,.6)}
 {const g=bnc(1.25);R(g,1340,398,.6);P('sdi',g,{zoom:6});RT('SDI\nOUT',1381,398,1.9,'left')}
 {const g=bnc();R(g,1645,460,.6);P('genlock',g,{zoom:6});RT('GENLOCK',1643,427);R(scr(.06),1675,443,.6)}
 {const g=new T.Group;g.add(k.ring(.115,.09,.03,DSIL));add(g,k.cyl(.085,.05,SIL),0,0,0);for(const a of[0,A/2]){const b=k.box(.11,.018,.006,BLK);b.rotation.z=a;add(g,b,0,0,.05)}R(g,1204,386,.6);P('ground',g,{zoom:6});const s=new T.Group;for(const[x,y,w,h]of[[0,0,.1,.012],[-.045,-.035,.012,.07],[0,-.035,.012,.07],[.045,-.035,.012,.07],[0,.03,.012,.06]])add(s,k.box(w,h,.003,WHT),x,y);R(s,1192,362,.75)}
 {const g=new T.Group;g.add(k.frame(L(15.2),L(10.6),.08,.035,.02,SIL));g.add(k.box(L(13.6),L(9),.01,HOLE));for(const x of[-3.2,3.2])add(g,k.box(L(2.8),L(2.6),.03,DSIL),L(x),L(1.7),.01);add(g,k.box(L(10),L(2.4),.03,M('#1b1d1f',.7)),0,L(-2),.01);R(g,1263,403,.6);P('optical',g,{zoom:6})}RT('OPTICAL',1263,374);
 {const g=new T.Group,q=[[-7.6,3.1],[7.6,3.1],[7.6,-.6],[5.6,-3.1],[-5.6,-3.1],[-7.6,-.6]],o=rs(q.map(([x,y])=>[L(x),L(y),.02]));o.holes.push(rs(q.map(([x,y])=>[L(x*.88),L(y*.72),.01]).reverse(),T.Path));g.add(k.ext(o,.07,SIL,.008));add(g,k.box(L(12.5),L(3.6),.01,HOLE));add(g,k.box(L(10.4),L(1),.05,BLK),0,L(.3),.01);R(g,1656,342,.6);P('hdmi',g,{zoom:6});RT('HDMI',1599,338,2.3)}
 R(k.rbox(L(2.6),L(2.6),.012,.02,HOLE,0),1622,299,.6);R(scr(.08),1655,303,.6);{const g=scr(.075,DSIL);R(g,1706,299,.6);P('hdmiscrew',g,{zoom:6})}
 {const g=rj(17,13.4,0);R(g,1768,329,.6);P('option',g,{zoom:6});for(const s of[-1,1])add(g,k.box(.03,L(12),.09,SIL),s*L(9),0,0)}RT('OPTION',1768,290);
 {const g=new T.Group,r=L(10.8);g.add(k.ring(r,r*.84,.09,DSIL));g.add(k.cyl(r*.84,.04,BLK));g.add(k.ring(r*.9,r*.8,.1,BLK));const c=k.rbox(L(9),L(6),.07,.05,SAT,.02);add(g,c,0,L(12.6),0);add(g,k.rbox(L(6.5),L(3.2),.03,.03,SIL,.01),0,L(12.8),.07);for(let i=0;i<5;i++){const a=-A/2+(i-2)*A/3.05;const h=new T.Group;h.add(k.ring(.045,.03,.012,SAT));h.add(k.cyl(.03,.006,HOLE));add(g,h,Math.cos(a)*r*.46,Math.sin(a)*r*.46,.04)}R(g,1761,429,.6);P('audioin',g,{zoom:6,at:[0,0,.05]});RT('AUDIO\nIN',1813,430,1.9,'left');R(scr(.09),1719,385,.6);R(scr(.09),1802,469,.6)}
 {const g=new T.Group,q=k.rbox(L(19.5),L(6.6),.05,.02,BLK,.01);g.add(q);add(g,k.frame(L(15),L(4.6),.3,.03,.03,SAT),L(-.8),0,.05);add(g,k.box(L(13),L(.8),.05,BLK),L(-.8),0,.3);add(g,k.rbox(L(3),L(5.2),.36,.02,SAT,.01),L(9),L(.4),.02);R(g,1210,450,.6);P('clamper',g,{zoom:6})}
 {const g=new T.Group;g.add(k.ring(.04,.025,.01,SAT));g.add(k.cyl(.025,.006,HOLE));R(g,1251,467,.6);P('reset',g,{zoom:5,el:-.12});RT('RESET',1251,480)}
 {const g=new T.Group;g.add(k.rbox(L(12),L(6.4),.06,.01,M('#2a2d30',.6),.005));for(let i=0;i<4;i++){const x=-4.2+i*2.8;add(g,k.box(L(1.7),L(3.6),.004,HOLE),L(x),L(.8),.061);add(g,k.box(L(1.3),L(1.5),.03,WHT),L(x),L(-.1),.061);add(g,k.text(String(i+1),{h:L(1.2)}),L(x),L(-2.2),.064)}R(g,1303,461,.6);P('setup',g,{zoom:5});RT('SETUP',1303,440)}
 {const g=k.rbox(L(11.6),L(8.4),.02,.03,M('#0c0b0d',.12,.4),.004);R(g,1398,458,.6);P('irrear',g,{zoom:6});R(k.rbox(L(2.6),L(2.4),.006,.01,WHT,0),1398,430,.6)}
 {const g=new T.Group,seg=(r0,r1,a0,a1)=>{const s=new T.Shape;s.absarc(0,0,L(r1),a0,a1);s.absarc(0,0,L(r0),a1,a0,true);return add(g,k.mesh(new T.ShapeGeometry(s,6),HOLE),0,0,.006)};for(const[r0,r1]of[[11.3,13.6],[14.8,18.4]])for(let i=0;i<14;i++){const a=-A/2+.36+i*(2*A-.72)/14;seg(r0,r1,a+.03,a+(2*A-.72)/14-.03)}R(g,1518,403,.6);P('fan',g,{zoom:8,at:[0,L(15),0]})}
 {const g=k.group(bl,0,0,0)}
 /* ===== yoke: arms 80 mm deep with round tops, joined by a bar at the bottom ===== */
 const YK=k.group(pan,0,0,0),RD=Math.sqrt,dome=z=>(RD(104*104-z*z)-96)/8,ZS=[...Array(17)].map((_,i)=>-40+5*i);
 {const sil=[[-113.6,102],[-113,95],[-110.2,87.5],[-106.6,80.5],[-101.5,75],[-97,73.5],[-88,73.5],[-78,73.5],[-68,73.5],[-57.5,73.5]],SC=new T.CatmullRomCurve3(sil.map(p=>new T.Vector3(p[0],p[1],0)),false,'centripetal'),NS=36,rows=[];
  const row=(I,C,O,D,ci)=>rows.push({I,C,O,D,ci});
  for(const h of[202,170,140,120,102])row([-72.5,h],[-89.4,h],[-105,h],[-113.6,h],25);
  for(let i=1;i<=NS;i++){const v=SC.getPoint(i/NS),d=[v.x,Math.max(73.5,v.y)],q=i/NS*A/2;row([-57.5-15*Math.cos(q),102-14.8*Math.sin(q)],[-57.5-31.9*Math.cos(q),102-22*Math.sin(q)],[Math.max(-105,d[0]),d[1]+Math.max(0,-105-d[0])*.35*Math.min(1,i/14)],d,25)}
  row([-20,87.2],[-20,80],[-20,73.5],[-20,73.5],25);
  const all=[...rows,...rows.slice().reverse().map(r=>({...r,I:[-r.I[0],r.I[1]],C:[-r.C[0],r.C[1]],O:[-r.O[0],r.O[1]],D:[-r.D[0],r.D[1]]}))];
  grid(all.map(r=>[-25,-8,8,25].map(z=>[...r.I,z])),DARK,YK,null,(x,y)=>[-x,H(200)-y,0]);
  for(const s of[-1,1]){grid(all.map(r=>[[...r.I,25*s],[...r.C,40*s]]),DARK,YK,null,()=>[0,0,s]);grid(all.map(r=>[[...r.C,40*s],[...r.O,40*s]]),BODY,YK,null,()=>[0,0,s])}
  grid(all.map(r=>ZS.map(z=>{const w=dome(z);return [r.O[0]+(r.D[0]-r.O[0])*w,r.O[1]+(r.D[1]-r.O[1])*w,z]})),BODY,YK)}
 for(const s of[-1,1]){/* round tops */
  const U=(x,r,n=36)=>[[s*x,202,-r],...[...Array(n+1)].map((_,i)=>[s*x,228+Math.sin(i/n*A)*r,-Math.cos(i/n*A)*r]),[s*x,202,r]];
  grid([U(113.6,.01),...[8,16,24,32,37].map(r=>U(105+8.6*dome(r)*.975,r)),U(105,40)],BODY,YK);
  grid([U(105,40),U(89.4,40)],BODY,YK);grid([U(89.4,40),U(72.5,25)],DARK,YK);grid([U(72.5,25),U(72.5,.5)],DARK,YK);
  /* seam near the foot */
  const e=k.box(L(14),.008,L(80.3),SEAM);add(YK,e,L(s*98),H(98),0);
  /* lamp strip over the top */
  const g=new T.Group,a=1.07,row=(x,r)=>[...Array(41)].map((_,i)=>{const q=-a+2*a*i/40;return [s*x,228+Math.cos(q)*r,Math.sin(q)*r]});grid([row(104.8,40),row(104.6,40.9),row(102,40.9),row(101.8,40)],TAL,g);YK.add(g);P('tally',g,{zoom:8,n:[0,.35,1],at:[L(s*103.3),H(262),L(23)]})}
 {const g=k.group(YK,0,0,0);/* thicker foot inside the arm on the right */grid([[58.9,87],[58.9,136.5],[72.6,142]].map(([x,h])=>[[x,h,-24.8],[x,h,24.8]]),DARK,g);for(const z of[-24.8,24.8]){const s=k.shape([[58.9,87],[73,87],[73,142],[58.9,136.5]].map(([x,h])=>[L(x),H(h)]));const o=k.mesh(new T.ShapeGeometry(s),DARK.clone());o.material.side=T.DoubleSide;add(g,o,0,0,L(z))}}
 for(const s of[-1,1]){const f=F(YK,'right');at(f,scr(.07),s*64,78.6,38.4)}
 /* round housing on the arm, 120 mm */
 lathe([[69.9,20],[69.9,38],[89.7,59.2],[90.6,60],[96.6,60],[98,58.8],[98,30]],BODY,YK);lathe([[89.9,59.6],[90.2,60.3],[90.8,60.3],[91,59.9]],SEAM,YK);
 /* pan/tilt lock lever, on the rear edge of the arm. Its marks are on the side */
 {const f=F(YK,'right'),g=k.group(f,L(100.2),H(189),L(40));g.add(k.rbox(L(13),L(58),.012,.05,SEAM,0));g.add(k.frame(L(13.6),L(58.6),.02,.02,.06,SAT));add(g,k.rbox(L(11.4),L(27),.02,.03,SAT,.005),0,L(-14),.006);
  const v=k.group(g,0,L(8.7),0);v.add(k.rbox(L(12.4),L(4.4),L(11.5),.03,LEV,.02));add(v,k.box(L(7),.014,.004,WHT),0,0,L(11.5)+.001);P('ptlock',g,{zoom:7,n:[.35,0,1]});
  const q=F(YK,'front');for(const[s,h]of[['UNLOCK',197.7],['LOCK',180.7]]){at(q,k.cyl(.012,.004,WHT),-37.4,h,105.9);const t=txt(s,2.2,null,'left');at(q,t,-35.4,h,107.4);t.rotation.y=-.32}}

 /* ===== cradle that tilts ===== */
 {const f=F(t0,'left'),s=rs([[-69.4,228],[-69.4,147,3],[-49,138,8],[-25,133.4,30],[0,132,60],[25,133.4,30],[49,138,8],[69.2,147,3],[69.2,228],[58.6,228],[58.6,161,10],[50.5,152.5],[-50.5,152.5],[-58.6,161,10],[-58.6,228]].map(([x,y,r])=>[L(x),H(y),L(r||0)]));
  add(f,k.ext(s,L(46),DARK,.05),0,0,L(-23));lathe([[-72.3,8],[-72.3,25],[-59.4,25],[-58.6,24.2],[-58.6,8]],DARK,t0);lathe([[58.6,8],[58.6,26],[59.2,26.6],[69.4,37.6],[69.4,8]],DARK,t0);
  for(const x of[-58.4,58.4]){const g=k.group(t0,L(x),H(228),0);const c=k.cyl(L(9),.03,SAT);c.rotation.y=x<0?A/2:-A/2;g.add(c)}}
 /* slide base */
 {const g=new T.Group;t0.add(g);const xs=[...Array(13)].map((_,i)=>-51+92*i/12),b=x=>-105.5-5.5*(1-((x+5)/46)**2);
  const pr=x=>[[x,134.4,24],[x,151.8,24],[x,151.8,b(x)],[x,149.6,b(x)-.6],[x,134.4,b(x)+12.6],[x,134.4,24]];for(let j=0;j<5;j++)grid(xs.map(x=>pr(x).slice(j,j+2)),j==1?BODY:DARK,g);
  for(const x of[-51,41]){const s=k.shape(pr(x).slice(0,-1).map(p=>[L(p[2]),H(p[1])])),o=k.mesh(new T.ShapeGeometry(s),DARK.clone());o.material.side=T.DoubleSide;const q=F(t0,'front');t0.remove(q);g.add(q);add(q,o,0,0,L(-x)+(x<0?.002:-.002))}
  for(const x of[-25,15])add(g,k.box(.03,.008,L(120),SEAM),L(x),H(151.9),L(-42));
  const q=F(t0,'front');t0.remove(q);g.add(q);/* scale in centimetres, 0 to 3 as in the side picture */
  for(let i=0;i<=34;i++){const l=i%10==0?3.2:i%5==0?2.4:1.5;at(q,k.box(.008,L(l),.003,WHT),-75.5+i,150.6-l/2,51.2);if(i%10==0)at(q,txt(String(i/10),2),-75.5+i,145,51.2)}
  const r=F(t0,'rear');t0.remove(r);g.add(r);at(r,txt('Cinema Line FR7',3.1),75,143,41.2);P('slide',g,{zoom:9,n:[-.3,.5,-1],at:[L(-20),H(151.6),L(-95)]})}

 /* ===== camera head ===== */
 {const g=new T.Group;t0.add(g);const N=24,YS=[283.5,283,281.6,279,275,271,262,253,241,229,215,200,188,176],g0=y=>{const q=[[283.5,0],[281.6,2.2],[270,6],[255,10.5],[241,13.2],[229,14.4],[215,14.6],[200,13],[176,8.4],[165,1.5],[153,-8]];for(let i=1;i<q.length;i++)if(y>=q[i][0]){const t=(y-q[i][0])/(q[i-1][0]-q[i][0]);return q[i][1]+(q[i-1][1]-q[i][1])*t}return-8};
  const w=(y,r=11)=>{const d=y>283.5-r?y-(283.5-r):y<153.5+r?153.5+r-y:0;return 51-r+RD(Math.max(0,r*r-d*d))},zb=(x,y)=>-(9.4+8.6*(1-(x/51)**2)+g0(y));
  const X=[-51,-49,-43,-36,-29,-23,-17,-10,-3,4,11,18,25,32,39,45,49,51];
  const back=(ys,m,skip)=>grid(ys.map(y=>X.map(x=>{const q=Math.max(-w(y),Math.min(w(y),x));return [q,y,zb(q,y)]})),m,g,skip);
  const side=(ys,s,m,zf,skip)=>grid(ys.map(y=>{const x=s*w(y);return [zf,s<0?-15:zf+(zb(x,y)-zf)*.5,zb(x,y)].map(z=>[x,y,Math.max(z,zb(x,y))])}),m,g,skip);
  const iy=y=>y<=253&&y>229;
  back(YS,GREY,(i,j)=>iy(YS[i])&&X[j]<-17);side(YS,-1,GREY,23.8,(i,j)=>iy(YS[i])&&j==1);side(YS,1,GREY,23.8);
  /* lower part at the back is black */
  const YB=[176,172,168,164.5,160,157,155,154,153.5];back(YB,DARK);const YG=YB;for(const s of[-1,1]){grid(YG.map(y=>[[s*w(y),y,23.8],[s*w(y),y,2-(176-y)*-.35]]),GREY,g);grid(YG.map(y=>{const x=s*w(y),z=2+(176-y)*.35;return [[x,y,z],[x,y,Math.min(z,zb(x,y))]]}),DARK,g)}
  grid([X.map(x=>[Math.max(-w(153.5),Math.min(w(153.5),x)),153.5,23.8]),X.map(x=>{const q=Math.max(-w(153.5),Math.min(w(153.5),x));return [q,153.5,zb(q,153.5)]})],DARK,g);
  const edge=grid([X.map(x=>[x,176,zb(x,176)-.12]),X.map(x=>[x,175.3,zb(x,175.3)-.12])],SEAM,g);
  /* top */
  const wt=w(283.5);grid([X.map(x=>[x*wt/51,283.5,23.8]),X.map(x=>[x*wt/51,283.5,zb(x*wt/51,283.5)])],GREY,g);
  const f=F(g,'left'),s=rs([[-51,153.5,11],[51,153.5,11],[51,283.5,11],[-51,283.5,11]].map(([x,y,r])=>[L(x),H(y),L(r)*1.35])),hc=new T.Path;hc.absarc(0,H(228),L(27.5),0,2*A);s.holes.push(hc);add(f,k.ext(s,L(3.6),GREY,.035),0,0,L(20.6));
  at(f,txt('Full-Frame',3.4),0,163.5,24.35);
  /* recess for the cable */
  {const q=[];const RZ=-13;grid([[-17,253],[-17,229]].map(([x,y])=>[[x,y,RZ],[x,y,zb(x,y)]]),DARK,g);for(const y of[253,229])grid([-51,-43,-36,-29,-23,-17].map(x=>[[x,y,RZ],[x,y,zb(x,y)]]),DARK,g);grid([[-51,253],[-51,229]].map(([x,y])=>[[x,y,RZ],[-17,y,RZ]]),BLK,g)}
  for(const[y,z]of[[270,6],[186,6],[205,14]])for(const s1 of[-1,1]){const q=F(g,s1<0?'front':'rear');at(q,scr(.05,GREY),s1<0?z:-z,y,51)}
  P('head',g,{zoom:12,n:[0,.1,1],at:[L(28),H(262),L(24.4)]})}
 {const f=F(t0,'left'),g=k.group(f,0,H(228),L(24.2));/* mount, p. 22 */
  g.add(k.ring(L(46),L(34.4),L(1),GREY));g.add(k.ring(L(45.4),L(34.4),L(1.5),GREY));
  const bump=k.ext(rs([[-34.4,-3,3],[-44.5,-13,4],[-42.5,-22,5],[-37,-25.4,4],[-30,-25.4,3],[-22,-27.4]].map(([x,y,r])=>[L(x),L(y),L(r||0)])),L(2),GREY,0);g.add(bump);
  g.add(k.ring(L(34.4),L(29.4),L(2),GREY));g.add(k.ring(L(46.35),L(45.9),L(1.05),SEAM));g.add(k.ring(L(34.7),L(34.4),L(1.95),SEAM));const mt=new T.Group;mt.add(k.ring(L(29.4),L(23.4),L(2.4),SIL));mt.add(k.ring(L(29.4),L(28.6),L(2.7),SIL));
  for(const[x,y]of[[-18.7,19],[18.7,19],[-26.3,0],[26.3,0],[-18.7,-19],[18.7,-19]])add(mt,scr(.052,DSIL),L(x),L(y),L(2.4));add(mt,k.cyl(.034,.008,WHT),L(15.6),L(22),L(2.4));add(mt,k.cyl(.035,.01,HOLE),L(-22.7),L(-14.5),L(2.4));
  add(mt,k.cyl(L(23.6),.01,BLK),0,0,L(-16.2));const tb=k.tube(L(23.6),L(23.6),L(23.2),L(18.6),BLK);add(mt,tb,0,0,L(-16.2));
  for(const[a0,a1]of[[2.15,3.1],[.28,1.1],[-2.05,-.7]]){const s=new T.Shape;s.absarc(0,0,L(23.5),a0,a1);s.absarc(0,0,L(21.7),a1,a0,true);add(mt,k.ext(s,L(1.2),SIL,0),0,0,L(.3))}
  g.add(mt);P('mount',mt,{zoom:7,at:[L(20),L(17),L(2.4)]});
  const se=new T.Group;se.add(k.rbox(L(41),L(30),.02,.02,BLK,0));const px=k.screen(L(38),L(26.4),64,(c,w,h)=>{const q=c.createLinearGradient(0,0,w,h);q.addColorStop(0,'#6a58d8');q.addColorStop(.55,'#4d3fb4');q.addColorStop(1,'#7a5fe0');c.fillStyle=q;c.fillRect(0,0,w,h)});add(se,px,0,0,.022);add(g,se,0,0,L(-15.9));P('sensor',se,{zoom:6,az:.05});
  const ct=new T.Group,s=new T.Shape;s.absarc(0,0,L(22.6),-2.35,-.79);s.absarc(0,0,L(18.4),-.79,-2.35,true);ct.add(k.ext(s,L(2),BLK,0));for(let i=0;i<10;i++){const a=-2.16+i*.198,c=k.cyl(.02,.02,GOLD,{seg:12});add(ct,c,Math.cos(a)*L(20.3),Math.sin(a)*L(20.3),L(2))}add(g,ct,0,0,L(-5));P('contacts',ct,{zoom:5,az:0,el:.05,at:[0,L(-20.3),L(2)]});
  const rb=new T.Group;rb.rotation.z=.28;rb.add(k.rbox(L(7.6),L(10),.05,L(3.8),SEAM,.01));rb.add(k.rbox(L(6),L(8.4),.1,L(3),SAT,.02));add(rb,k.rbox(L(3.4),L(5.4),.02,L(1.7),BLK,.005),0,0,.095);add(g,rb,L(-35),L(-16),L(2.2));P('lensrel',rb,{press:1,zoom:6})}
 {const f=F(t0,'top');for(const x of[-12.5,12.5]){const g=thread(.105);add(f,g,L(x),-L(8),H(283.6));P('topscrew',g,{zoom:7,n:[0,0,1]})}
  const g=new T.Group;g.add(k.ring(.04,.03,.004,WHT));add(g,k.box(.13,.01,.004,WHT));add(f,g,L(-34),-L(8),H(283.6));P('imager',g,{zoom:5})}
 /* head lock lever, rear p. 25 */
 {const f=F(t0,'right'),r=(x,y)=>[(x-506)/3.52,283.5-(y-44)/3.52],g=new T.Group;const o=(p,z0,z1,m)=>{const h=plate(f,p.map(([x,y,q])=>[...r(x,y),q]),z0,z1,m,.03);f.remove(h);g.add(h);return h};
  o([[349,461,1.5],[398,461,1.5],[422,490,2],[491,490],[491,504],[395,504,2]],15,29,LEV);o([[471,485],[541,485],[541,504],[471,504]],14,24,SAT);f.add(g);P('headlock',g,{zoom:7,at:[L(-32),H(159),L(29)]});
  const t=txt('LOCK',2.2);at(f,t,...r(379,440),27.4);t.rotation.x=.25;const s=k.box(L(6),.012,.003,WHT);at(f,s,...r(418,441),27.4)}
 /* cable from the head to the cradle, and the wire handle */
 {const g=new T.Group;t0.add(g);tube([[-25,241,-21],[-36,241,-22],[-46,240,-25],[-54,233,-33],[-58,218,-44],[-60.5,200,-52],[-63,186,-51],[-65,179,-42],[-66,180,-25]],3.9,RUB,g);const p=k.cyl(L(6.6),L(15),RUB,{top:L(5)});p.rotation.y=-A/2;add(g,p,L(-19),H(241),L(-21));P('cable',g,{zoom:9,n:[-.5,.1,-1],at:[L(-58),H(218),L(-48)]})}
 {const q=t0;tube([[-66,215,-20],[-66,215,-60],[-66,215,-84],[-66,213,-90.5],[-66,206,-92],[-66,188,-92],[-66,170,-92],[-66,163,-90.5],[-66,161,-84],[-66,161,-60],[-66,161,-20]],1.9,SAT,q)}

 /* ===== lens support, p. 36 ===== */
 {const f=F(t0,'left'),g=new T.Group;t0.add(g);const lf=F(g,'left');
  for(const s of[-1,1]){const x=s*29.8,r=k.tube(L(7.5),L(7.5),L(5.2),L(98),BODY),c=new T.Group;c.add(r);add(c,k.cyl(L(5.3),.01,HOLE),0,0,L(90));add(c,k.ring(L(7.6),L(6.6),.02,SAT),0,0,L(97.4));at(f,c,x,143.4,25);P('rods',c,{zoom:9,n:[0,.2,1],at:[0,L(7.4),L(80)]});
   at(lf,k.tube(L(9.2),L(9.2),L(7.4),L(13),SAT),x,143.4,24.5);at(lf,k.tube(L(9.4),L(9.4),L(7.4),L(15),BODY),x,143.4,38);plate(lf,[[x-8.6,142],[x+8.6,142],[x+8.6,128,2],[x-8.6,128,2]],38,53,BODY,.03,null)}
  plate(lf,[[-31,139,2],[-11,139,2],[-9,143,2],[9,143,2],[11,139,2],[31,139,2],[31,127,2],[-31,127,2]],36,50.5,BODY,.04);plate(lf,[[-30,128],[30,128],[29,120,3],[14,116.4,4],[-14,116.4,4],[-29,120,3]],30,47,BODY,.04);
  for(const x of[-25.3,24.7]){const q=new T.Group;q.add(k.cyl(.075,.02,SAT));add(q,k.cyl(.035,.004,HOLE,{seg:6}),0,0,.02);at(lf,q,x,123,47)}
  P('support',g,{zoom:8,at:[0,H(134),L(50.5)],n:[0,0,1]});
  /* the pedestal screw goes up and down through the block */
  const c=new T.Group,Y=k.group(c,0,0,0);Y.rotation.x=-A/2;Y.add(k.cyl(L(5.3),L(46),SAT));add(Y,k.cyl(L(3.2),L(56),DSIL));for(let i=0;i<5;i++)add(Y,k.ring(L(3.5),L(3),.02,DSIL),0,0,L(49+i*1.5));add(Y,k.cyl(L(7.6),L(2.4),SAT),0,0,L(45.6));const kn=k.knob(L(7),L(8),{m:SAT,mark:0,n:36});add(Y,kn,0,0,L(-1.6));add(t0,c,0,H(99.6),L(34));P('pedscrew',c,{zoom:7,n:[0,0,1],at:[0,L(3),L(7)]});
  const lv=new T.Group;lv.add(k.cyl(L(5.4),L(9),SAT));for(const a of[0,A/2]){const b=k.box(L(7),L(1),.006,DSIL);b.rotation.z=a+.35;add(lv,b,0,0,L(9))}const h=k.ext(rs([[-3.6,0],[3.6,0],[2.2,-17.5,2],[-2.2,-17.5,2]].map(([x,y,r])=>[L(x),L(y),L(r||0)])),L(4),SAT,.03);add(lv,h,0,0,L(3.5));at(f,lv,-9.4,132,50.5);P('pedlever',lv,{zoom:7,az:.1,el:.02,at:[0,0,L(9)]});
  /* clamp levers: the one on the left points forward, the one on the right hangs down */
  const cl=(s)=>{const g=new T.Group,b=k.cyl(L(2.6),L(5),DSIL);b.rotation.y=s*A/2;g.add(b);const c=k.cyl(L(5),L(9.5),SAT);c.rotation.y=s*A/2;add(g,c,s*L(3.4),0,0);const p=k.ext(rs([[-3.4,2],[3.4,2],[3.4,-18,2],[-3.4,-18,2]].map(([x,y,r])=>[L(x),L(y),L(r||0)])),L(8.4),SAT,.03);const q=k.group(g,s*L(4),0,0);q.rotation.y=s*A/2;add(q,p);if(s<0)q.rotation.x=-A/2,q.rotation.order='YXZ',q.rotation.set(0,0,0),q.children.length;return [g,q,p]};
  for(const s of[1,-1]){const[g,q,p]=cl(s);if(s<0){q.remove(p);q.rotation.set(0,0,0);const o=k.rbox(L(8.6),L(6.8),L(20),.05,SAT,.03);add(q,o,L(-4.2),0,L(-2))}at(f,g,s*39,132.4,46.5);P('clamplever',g,{zoom:7,n:[s*.4,0,1],at:[s*L(8),0,L(5)]})}}

 /* ===== infrared remote control RMT-RC1, p. 38. The help guide does not give its size: 50 mm wide is our choice ===== */
 {const RM=k.group(null,L(172),H(0),L(190)),s=5.76,q=(x,y)=>[(x-327)/s,(1197-y)/s];RM.rotation.set(-.12,-.18,0);const D=14;
  const b=k.rbox(L(50),L(205.4),L(D),L(5),BODY,.06);add(RM,b,0,L(102.7),0);add(RM,k.frame(L(46.6),L(202),.008,.008,L(4),SEAM),0,L(102.7),L(D));
  const Q=(o,x,y,z=0)=>{const[a,c]=q(x,y);return add(RM,o,L(a),L(c),L(D)+z)},QT=(t,x,y,h=2.4)=>Q(txt(t,h),x,y,.004);
  const bt=(id,x,y,w,h,t,o={})=>{const g=new T.Group;g.add(k.rbox(L((w+8)/s),L((h+8)/s),.012,L(1.6),SEAM,0));g.add(k.rbox(L(w/s),L(h/s),.07,L(1.4),o.m||LEV,.02));if(t)add(g,k.text(t,{h:L((o.h||1.9)*1.2),color:o.c}),0,0,.074);if(o.obj)add(g,o.obj,0,0,.074);Q(g,x,y);P(id,g,{press:1,zoom:7,az:.05});return g};
  const arw=a=>{const g=new T.Group,m=k.mesh(new T.ShapeGeometry(k.shape([[-.045,0],[0,.05],[.045,0],[.016,0],[.016,-.045],[-.016,-.045],[-.016,0]])),WHT);g.add(m);g.rotation.z=a;return g};
  QT('REC',246,45);bt('r-rec',246,89,54,54,'',{obj:k.cyl(.055,.004,M('#d6262c',.5,0))});
  bt('r-power',407,89,54,54,'',{m:M('#0f8a3d',.5,.1),obj:(()=>{const g=new T.Group;const r=k.mesh(new T.RingGeometry(.042,.055,24,1,A/2+.6,2*A-1.2),WHT);g.add(r);add(g,k.box(.013,.05,.002,WHT),0,.04,.001);return g})()});
  bt('r-menu',246,172,54,54,'MENU');bt('r-gui',327,172,54,54,'',{obj:arw(0)});bt('r-thumb',407,172,54,54,'THUMB\nNAIL',{h:1.5});
  bt('r-gui',246,240,54,54,'',{obj:arw(A/2)});bt('r-gui',327,240,54,54,'SET');bt('r-gui',407,240,54,54,'',{obj:arw(-A/2)});
  bt('r-back',246,307,54,54,'CANC.\n/BACK',{h:1.5});bt('r-gui',327,307,54,54,'',{obj:arw(A)});bt('r-slot',407,307,54,54,'SLOT\nSEL',{h:1.5});
  {const w=k.frame(L(240/s),L(205/s),.006,.008,L(2),DSIL);Q(w,327,462)}QT('PAN-TILT',413,373,1.9);
  bt('r-pt',327,395,54,46,'',{obj:arw(0)});bt('r-pt',252,460,54,46,'',{obj:arw(A/2)});bt('r-pt',327,460,54,46,'HOME',{h:1.7});bt('r-pt',402,460,54,46,'',{obj:arw(-A/2)});bt('r-pt',327,525,54,46,'',{obj:arw(A)});
  bt('r-preset',246,595,60,36,'PRESET',{h:1.7});bt('r-ptreset',407,595,60,36,'P/T\nRESET',{h:1.3});for(let i=0;i<3;i++)bt('r-preset',246+i*80.5,655,60,36,String(i+1));
  QT('FOCUS',246,708);QT('ZOOM',407,708);bt('r-focus',246,775,60,100,'F\n\nN',{h:1.9});bt('r-focus',327,738,60,26,'AF');bt('r-focus',327,811,60,26,'MF');bt('r-zoom',407,775,60,100,'T\n\nW',{h:1.9});
  QT('ASSIGN',327,852,2.2);for(const x of[250,404])Q(k.box(L(70/s),.008,.004,WHT),x,852);for(let i=0;i<3;i++)bt('r-assign',246+i*80.5,881,60,26,String(i+1));QT('RMT-RC1',322,1136,2.4)}

 /* the browser screen moves the model: pan, tilt and the red recording lamp */
 const lamps=k.parts.tally.map(p=>p.obj.children[0].material);let cp=0,ct=0;
 k.screens.push(s=>{const p=(s.pan||0),t=(s.tilt||0);pan.rotation.y=-p*A/180;tilt.rotation.x=-t*A/180;for(const m of lamps){m.color.set(s.rec?'#e02a2a':'#8d9192').convertSRGBToLinear();m.emissive.set(s.rec?'#d01818':'#000000')}});
}
const url='https://helpguide.sony.net/ilc/2240/v1/en/print.pdf',img=n=>'https://www.adorama.com/images/Large/soilmefr7'+n+'.jpg';
Guide({title:'Sony ILME-FR7',maker:'Sony',intro:'A full-frame camera with interchangeable lenses that pans and tilts by itself. You control it from a web browser, a remote controller or the small infrared remote. Click any part to see what it does.',example:'preset',
 manual:{name:'ILME-FR7 / ILME-FR7K Help Guide (PDF)',url,date:'Sony, document 5-041-957-15(1)',note:'Some product pictures, hosted by the dealer Adorama, were used only to check the shape of the 3D model.'},
 door:{open:'Open the card cover',close:'Close the card cover',set:f=>build.set?.(f)},
 groups:[{id:'front',n:'Front and arms',zoom:9},{id:'head',n:'Camera head',zoom:9},{id:'support',n:'Lens support',zoom:8},{id:'conn',n:'Connector block',zoom:7},{id:'cards',n:'Cards and sides',zoom:7,open:1},{id:'base',n:'Underside',zoom:10},{id:'remote',n:'Infrared remote control',zoom:8}],
 views:{three:{n:'Overview',az:-24,el:13,d:29,t:[2.3,-.4,1]},front:{n:'Front',az:0,el:2,d:22,t:[0,0,0]},rear:{n:'Rear',az:180,el:3,d:22,t:[0,0,0]},left:{n:'Lever side',az:-90,el:3,d:22,t:[0,0,0]},right:{n:'Card side',az:90,el:3,d:22,t:[0,0,0]},top:{n:'Top',az:0,el:80,d:23},under:{n:'Underside',az:0,el:-75,d:23},rem:{n:'Remote control',az:-10,el:6,d:12,t:[5.7,-1.4,6.4]}},
 center:[0,0,0],floor:-4.8,dist:25,controls,build,start:{n:'Pick a control',what:'Drag to turn the camera. Click a button, connector or lamp to read what it does, or start with the buttons below the model. Move the joystick in the browser screen further down, and this model pans and tilts too.'},
 tasks:[
 {n:'Make the picture brighter or darker with gain',say:'raise gain, lower gain, less gain, more gain, too dark, noisy, iso, versterking',steps:['Set Project > Base Setting > Shooting Mode to Custom.','Press ISO/Gain at the bottom of the live screen.','Slide the AGC switch to the left, so that the camera does not set the gain itself.','Move the ISO/Gain slider. A higher value is brighter and has more noise.'],go:'act:pGain',p:[232,324]},
 {n:'Set the iris by hand',say:'aperture, depth of field, diafragma, f-stop, brighter, darker',steps:['If the lens has an Auto Iris switch, set it to AUTO. At MANUAL the camera cannot move the iris.','Press Iris at the bottom of the live screen.','Slide the Auto switch to the left.','Move the Iris slider.'],go:'act:pIris',p:229},
 {n:'Set the white balance with white paper',say:'awb, colours look wrong, colour temperature, witbalans',steps:['Press White Balance at the bottom of the live screen.','Choose Memory A as the White Mode.','Put white paper in the same light as your subject and zoom in until you see only white.','Set the brightness with the iris.','Press WB SET. The value is stored in memory A.'],go:'act:pWB',p:246},
 {n:'Darken a bright scene with the ND filter',say:'too bright, overexposed, neutral density, te licht',steps:['Set Shooting > ND Filter > Mode to Variable in the camera menu.','Press ND Filter at the bottom of the live screen.','Choose Auto to let the camera do it, or Manual to use the slider.'],go:'act:pND',p:[239,240]},
 {n:'Turn the camera to your subject',say:'pan, tilt, move, joystick, draaien',steps:['Slide the pan/tilt lock lever to UNLOCK.','In the browser, drag the joystick. The farther you drag, the faster it moves.','On the infrared remote, use the PAN-TILT arrows. HOME makes it look straight ahead again.'],c:['ptlock','r-pt'],go:'act:joy',p:[31,148,152]},
 {n:'Save a camera position and go back to it',say:'preset, store shot, recall shot, positie opslaan',steps:['Set the list above the presets to Pos.','Point the camera and set the zoom.','Press + in the preset panel. The first one becomes Preset1. You can save 100.','With the infrared remote: hold PRESET and press 1, 2 or 3 to save, and press the number to go back.'],c:['r-preset'],go:'act:presets',p:[39,158]},
 {n:'Focus by hand',say:'manual focus, blurry, not sharp, scherpstellen',steps:['If the lens has a focus switch, set it to AF/MF or AF. At MF the camera cannot move the focus.','Open the focus tab and slide Auto Focus to the left.','Move the slider at the bottom of that tab.','On the infrared remote: press MF, then F for farther or N for closer.'],c:['r-focus'],go:'act:focus',p:[199,200]},
 {n:'Start and stop recording',say:'record, opnemen, rec',steps:['Put a card in slot A or B.','Press the record button in the browser, or REC on the infrared remote. The lamps on the arms turn on.','Press it again to stop.'],c:['r-rec','slota','tally'],go:'act:rec',p:[136,137]},
 {n:'Format a card',say:'erase card, empty card, wipe, kaart wissen',steps:['Open TC/Media > Format Media in the camera menu.','Choose Media(A) or Media(B), then Full Format or Quick Format.','Choose Execute. This erases everything on the card.'],c:['slota','slotb'],go:G('Format Media'),p:133},
 {n:'Connect a microphone that needs 48 V',say:'phantom power, xlr mic, fantoomvoeding',steps:['Check that the microphone is made for 48 V.','Plug it into AUDIO IN.','Set Audio > Audio Input > AUDIO IN Select to MIC.','Set SETUP switch 2 on the connector block to ON.'],c:['audioin','setup'],go:G('Audio Input','AUDIO IN Select'),p:[28,249]},
 {n:'Set the sound level by hand',say:'audio too loud, too quiet, volume, geluid harder zachter',steps:['Set Audio > Audio Input > CH1 Level Control to Manual. Do the same for the other channels you use.','Open the audio tab on the live screen.','Move the slider of the channel.'],go:'act:sound',p:251}],
 menus:{frame:'menu.html',title:'Browser screen and menus',intro:'You work this camera from a web browser. This is a working copy of that screen: move the camera, save positions, set the exposure, record, and open the camera menu and the web menu. It has all 112 menu pages, with the choices and factory values where Sony gives them.',tabs},
 modelNote:'Size and outline follow the dimension drawing on page 541. The places of the parts follow the drawings on pages 22 to 38 and Sony\'s product pictures. No maker logos are shown. The infrared remote control is not to scale with the camera.',
 unsure:['The size and thickness of the infrared remote control. The help guide only shows its front.','How deep the card slots are, and how the card cover hinges.','The hidden sides of the tilting cradle and the lens support.','The contacts inside the connectors, and the exact number of openings in the fan grille.','The path of the cable between the camera head and the arm when the head moves.'],
 gaps:['No lens is shown on the model. The FR7K is the same camera sold with a lens.',
 'The help guide draws the live screen, playback, the auto framing setup and one page of the web menu. The other web menu pages list the settings from the manual in the same style, and the manual does not show which kind of button each one has.',
 'The deeper levels of the camera menu are not drawn in the help guide. The simulator shows them as plain lists.',
 'The iris steps depend on the lens, and the manual gives no steps for the variable ND filter or the ECS frequency.',
 'The picture in the simulator is our own test picture. The pan, tilt and zoom speed on this page is not the real speed.',
 'The square inside the card cover only shows where the QR code is. It is not a real code.',
 'The black FR7 is shown. The camera head stands in the position of Sony\'s drawings.'],
 sources:[['three-quarter front',''],['underside','_1'],['front, green tally','_2'],['front, red tally','_3'],['front','_4'],['card side','_5'],['rear','_6'],['lever side','_7']].map(([n,i])=>({n:'Sony product picture, '+n+' (hosted by Adorama)',url:img(i)}))});
}

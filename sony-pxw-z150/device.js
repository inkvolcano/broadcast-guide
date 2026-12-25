/* Sony PXW-Z150. Source: PXW-Z150 Operating Guide 4-586-803-11(1), Sony, 2016. Printed page = PDF page. */
{
/* link to a menu setting by its names, so it keeps working when menus.js is made again */
const G=(t,n)=>{for(const m in MENU)for(const p of MENU[m])if(p.t==t){const i=n?p.i.findIndex(i=>i.n==n):0;if(i<0)throw Error('No item '+n);return t+'|'+i}throw Error('No menu page '+t)};
const AS=n=>G('ASSIGN BUTTON','ASSIGN'+n),ASG='You can give it another job with OTHERS > ASSIGN BUTTON.',MAN='Works only with FULL AUTO off.';
const controls=[
/* lens */
{id:'hood',n:'Lens cover with hood',g:'lens',what:'Keeps stray light off the lens and holds the lens cover. Line up the marks on the hood and the camcorder and turn the hood until it locks.',use:'Take it off to fit or remove a 62 mm filter.',p:[10,11],k:'sun shade cap'},
{id:'cover',n:'Lens cover',g:'lens',what:'Two flaps inside the hood that protect the lens. Open them before you record. The model shows them open.',p:[11,29],k:'cap shutter lens black picture'},
{id:'coverlever',n:'Lens cover lever',label:'OPEN / CLOSE',g:'lens',what:'Opens and closes the lens cover.',pos:[['OPEN','The lens is free'],['CLOSE','The lens is covered']],p:[11,14],k:'cap black picture'},
{id:'push',n:'PUSH (lens hood removal) button',label:'PUSH',g:'lens',what:'Hold it in while you turn the hood off the camcorder.',p:11,k:'release hood'},
{id:'lens',n:'Lens',g:'lens',what:'A fixed Sony G zoom lens. You cannot change it.',spec:[['Optical zoom','12x'],['Clear image zoom','18x in 4K, 24x in HD'],['Focal length','9.3 to 111.6 mm'],['Same view on a 35 mm camera','29.0 to 348.0 mm'],['Widest aperture','F2.8 to F4.5'],['Filter diameter','62 mm'],['Closest focus, wide','about 1 cm'],['Closest focus, telephoto','about 1 m']],p:[10,33,142,143],k:'filter thread aperture macro',go:G('STEADYSHOT')},
{id:'focusring',n:'Focus ring',g:'lens',what:'Sets the focus by hand, after you set FOCUS AUTO/MAN to manual.',use:'While you turn it, the screen shows the distance at which the picture is sharp.',p:[14,34],k:'sharp blurry manual',go:G('FOCUS DISPLAY')},
{id:'zoomring',n:'Zoom ring',g:'lens',what:'Zooms at the speed you turn it.',use:'Turn it at a moderate speed. If you turn too fast, the zoom may lag behind, or its sound may be recorded.',p:[14,33],k:'telephoto wide'},
{id:'irisring',n:'Iris ring',g:'lens',what:'Sets the iris when it is on manual. A lower F value opens the iris and gives a brighter picture.',use:'Turn FULL AUTO off and press IRIS AUTO/MAN first.',p:[14,40,41],k:'aperture exposure depth of field brighter darker'},
/* operator's side */
{id:'asg1',n:'ASSIGN1/WB SET button',label:'WB SET 1',g:'side',what:'Measures white and stores it in memory A or B, whichever is in use.',use:ASG,p:[10,44,62],k:'white balance user button',go:G('WB SET'),try:[['Press it','wbset']]},
{id:'asg2',n:'ASSIGN2/STATUS button',label:'STATUS 2',g:'side',what:'Shows the settings of the sound, outputs, buttons and camera, and the state of the cards and battery.',use:ASG,p:[10,62,69],k:'battery remaining card space user button',go:AS(2),try:[['Press it','status']]},
{id:'asg3',n:'ASSIGN3/S&Q button',label:'S&Q 3',g:'side',what:'Turns Slow & Quick Motion on and off.',pos:[['Press','Slow & Quick Motion on or off'],['Hold for 1 second','Change the frame rate']],use:ASG,p:[10,58,61],k:'slow motion time lapse user button',go:G('S&Q MOTION','REC MEDIA'),try:[['Press it','sq']]},
{id:'display',n:'DISPLAY button',label:'DISPLAY',g:'side',what:'Changes what the screen shows over the picture.',pos:[['When shooting','Detailed, simple, nothing'],['In playback','On, off']],p:[10,68],k:'indicators information overlay clean',try:[['Press it','display']]},
{id:'slotsel',n:'SLOT SEL button',label:'SLOT SEL',g:'side',what:'Chooses the memory card that records.',use:'You can only choose a slot with a card in it, and not during a recording.',p:[10,28],k:'media card a b',try:[['Press it','slot']]},
{id:'nd',n:'ND FILTER switch',label:'ND FILTER',g:'side',what:'Puts a grey filter in the light path when it is too bright.',pos:[['CLEAR','No filter'],['1','About 1/4 of the light'],['2','About 1/16 of the light'],['3','About 1/64 of the light']],use:'A flashing ND icon on the screen tells you which filter to use when the iris is on automatic. Changing the filter during a recording may spoil the picture and the sound.',p:[10,42,43],k:'neutral density darker overexposed'},
{id:'iris',n:'IRIS AUTO/MAN button',label:'IRIS',g:'side',what:'Switches the iris between automatic and manual. On manual you set it with the iris ring on the lens.',use:MAN,p:[10,40,41],k:'aperture exposure brighter darker depth of field',try:[['Press it','iris']]},
{id:'focus',n:'FOCUS AUTO/MAN button',label:'FOCUS',g:'side',what:'Switches the focus between automatic and manual. On manual you set it with the focus ring on the lens.',p:[10,34],k:'autofocus sharp blurry',go:G('FACE DETECTION'),try:[['Press it','af']]},
{id:'lever',n:'Manual lever',g:'side',what:'Changes the value that is highlighted on the screen: gain, shutter speed or white balance.',use:'Press GAIN, SHUTTER or WHT BAL first.',p:[14,41,42,44],k:'exposure adjust wheel dial'},
{id:'gain',n:'GAIN button',label:'GAIN',g:'side',what:'Highlights the gain, so you can set it with the manual lever. Press it again to return to automatic.',spec:[['Values','-3 to 33 dB in steps of 3 dB'],['Start value','0 dB']],use:MAN,p:[14,41,143],k:'agc sensitivity noise brighter iso',go:G('AGC LIMIT'),try:[['Press it','gain']]},
{id:'wb',n:'WHT BAL button',label:'WHT BAL',g:'side',what:'Highlights the white balance. Then choose PRESET, A or B with the manual lever. Press it again to return to automatic.',use:MAN,p:[14,43,44],k:'awb colour temperature kelvin',go:G('WB PRESET'),try:[['Press it','wb']]},
{id:'shutter',n:'SHUTTER button',label:'SHUTTER',g:'side',what:'Highlights the shutter speed, so you can set it with the manual lever. Press it again to return to automatic.',spec:[['With 60i','1/8 to 1/10000 (1/6 to 1/10000 at 24p)'],['With 50i','1/6 to 1/10000']],use:MAN+' Under lamps that flicker, try 1/50 with 50 Hz mains or 1/60 with 60 Hz.',p:[14,41,42],k:'motion blur flicker banding',go:G('SHUTTER DISPLAY'),try:[['Press it','shutter']]},
{id:'fullauto',n:'FULL AUTO button',label:'FULL AUTO',g:'side',what:'Gives the camcorder control of iris, gain, shutter speed and white balance. Its green lamp is lit while it is on.',use:'Turn it off to set any of them by hand. LOW LUX and NIGHTSHOT need it on. Slow & Quick Motion needs it off.',p:[14,40,48,49,61],k:'automatic exposure',go:G('AUTO MODE SET'),try:[['Press it','full']]},
{id:'power',n:'ON/STANDBY switch',label:'I / ⏻',g:'side',what:'Turns the camcorder on and off.',pos:[['I','On'],['⏻','Standby. The battery charges only here']],p:[14,21,23],k:'power button'},
/* rear */
{id:'battrel',n:'BATT RELEASE button',label:'BATT RELEASE',g:'rear',what:'Hold it in and slide the battery up and out. Turn the camcorder off first.',p:[14,21],k:'remove battery'},
{id:'battery',n:'Battery pack',g:'rear',what:'Push the battery in and slide it down.',spec:[['Supplied','NP-F770'],['Also fits','NP-F970'],['Full charge, NP-F770','420 minutes'],['Full charge, NP-F970','600 minutes'],['Recording with NP-F770, XAVC HD','260 minutes without a break']],p:[14,20,21,126,137],k:'power accu infolithium',go:G('STATUS CHECK')},
{id:'startstop',n:'START/STOP button',label:'START/STOP',g:'rear',what:'Starts and stops recording.',use:'With simultaneous recording, REC BUTTON SETTING can give each record button its own card.',p:[12,29,30,32],k:'rec record',go:G('REC SET','REC BUTTON SETTING'),try:[['Press it','rec']]},
{id:'lamp',n:'POWER/CHG lamp',label:'POWER/CHG',g:'rear',what:'Lights while the battery charges and goes off when it is full.',use:'It flashes when the battery is damaged, worn out or not fitted correctly. It also flashes while the camcorder stores its settings.',p:[12,21,22,30],k:'charging led'},
{id:'vf',n:'Viewfinder',g:'rear',what:'A small screen for your eye. You can change its angle.',spec:[['Size','0.39 inch OLED'],['Dots','about 1.44 million']],use:'The screen and the viewfinder do not work at the same time.',p:[14,24,25,144],k:'evf eyepiece',go:G('VF COLOR TEMP.')},
{id:'eye',n:'Eye sensor',g:'rear',what:'Notices your eye. The picture then moves from the screen to the viewfinder.',use:'It also reacts to anything else in front of it.',p:[14,24,26],k:'screen dark black',go:G('VF/LCD PANEL')},
{id:'asg6',n:'ASSIGN6/VF/LCD PANEL button',label:'VF/LCD PANEL 6',g:'rear',what:'Chooses if the picture may move to the viewfinder by itself.',pos:[['AUTO','The eye sensor decides'],['LCD PANEL','The picture stays on the screen']],use:ASG,p:[10,26,62],k:'viewfinder screen dark user button',go:G('VF/LCD PANEL'),try:[['Press it','vf']]},
{id:'diopter',n:'Diopter adjustment dial',g:'rear',what:'Makes the viewfinder sharp for your eye.',p:25,k:'viewfinder blurry glasses'},
{id:'eyecup',n:'Large eyecup',g:'rear',what:'Keeps light away from the viewfinder. Stretch it a little and fit it over the groove of the small eyecup. It can face left or right.',use:'Leave the small eyecup on the camcorder.',p:[14,25],k:'rubber'},
/* cards */
{id:'slota',n:'Memory card slot A',label:'A',g:'cards',what:'Takes a Memory Stick PRO Duo or an SD card. Push the card lightly to take it out.',p:[15,27,28],k:'media sd card',go:G('MEDIA FORMAT')},
{id:'acca',n:'Access lamp of slot A',g:'cards',what:'Lit or flashing red: the camcorder is reading or writing. Do not take out the card or the battery, and do not turn the camcorder off.',p:[15,30],k:'media led'},
{id:'slotb',n:'Memory card slot B',label:'B',g:'cards',what:'Takes SD cards only. Push the card lightly to take it out.',p:[15,27,28],k:'media sd card',go:G('REC SET','SIMUL/RELAY REC')},
{id:'accb',n:'Access lamp of slot B',g:'cards',what:'Lit or flashing red: the camcorder is reading or writing. Do not take out the card or the battery, and do not turn the camcorder off.',p:[15,30],k:'media led'},
{id:'carddoor',n:'Memory card cover',g:'cards',what:'Covers both card slots.',p:28,k:'door lid'},
/* connectors */
{id:'sdi',n:'SDI OUT jack',label:'SDI OUT',g:'conn',what:'Sends the picture to a monitor or recorder. The highest output is 1080p. 4K comes out of HDMI only.',spec:[['Connector','BNC']],use:'Only one of the outputs gives a picture at a time. Choose it with OUTPUT SELECT.',p:[12,70,71,72,143],k:'video output monitor',go:G('VIDEO OUT','OUTPUT SELECT: OUTPUT SELECT')},
{id:'vout',n:'VIDEO OUT jack',label:'VIDEO OUT',g:'conn',what:'Sends an analogue picture to an older monitor.',spec:[['Connector','Pin jack (yellow)'],['Signal','Composite, 1.0 Vp-p, 75 ohm'],['Picture','480i with 60i, 576i with 50i']],p:[12,70,143],k:'composite cvbs rca',go:G('VIDEO OUT','OUTPUT SELECT: OUTPUT SELECT')},
{id:'aout',n:'AUDIO OUT jack',label:'AUDIO OUT',g:'conn',what:'Sends analogue sound to a monitor or TV.',spec:[['Connector','Pin jack, mono']],p:[12,70,143],k:'sound rca'},
{id:'hdmi',n:'HDMI OUT jack',label:'HDMI OUT',g:'conn',what:'Sends picture and sound to a TV or monitor. It can give 4K when you record in XAVC QFHD.',spec:[['Connector','HDMI type A']],use:'It gives no signal while the USB jack is connected.',p:[12,70,72,120,143],k:'video output monitor tv 4k',go:G('VIDEO OUT','SDI/HDMI')},
{id:'usb',n:'Multi/Micro USB jack',label:'MULTI',g:'conn',what:'One jack for USB and for analogue picture and sound.',spec:[['Picture and sound','With an AV cable such as the VMC-15MR2 (sold separately)'],['Picture','Always 480i with 60i']],p:[12,70,75,143],k:'usb computer composite av network lan',go:G('USB CONNECT')},
{id:'dcin',n:'DC IN jack',label:'DC IN',g:'conn',what:'For the AC adaptor. It powers the camcorder and charges the battery.',spec:[['Power','8.4 V DC']],p:[12,20,21,142],k:'power supply charge'},
{id:'phones',n:'Headphones jack',g:'conn',what:'For headphones, so you can hear the sound while you record.',spec:[['Connector','3.5 mm stereo mini jack']],use:'With the internal microphone on both channels, the stereo effect on the headphones is weaker than in the recording.',p:[15,45,47,143],k:'headphone audio monitor',go:G('HEADPHONE OUT')},
{id:'remote',n:'REMOTE jack',label:'REMOTE',g:'conn',what:'For a video deck or another device that controls playback.',spec:[['Connector','2.5 mm stereo minimini jack']],p:[15,113,116,143],k:'lanc wired remote'},
{id:'cov1',n:'Cover of SDI OUT and A/V OUT',label:'SDI OUT, A/V OUT',g:'covers',what:'Protects the SDI OUT, VIDEO OUT and AUDIO OUT jacks.',p:12,k:'door cap'},
{id:'cov2',n:'Cover of HDMI OUT',label:'HDMI',g:'covers',what:'Protects the HDMI OUT jack.',p:12,k:'door cap'},
{id:'cov3',n:'Cover of MULTI and DC IN',label:'MULTI, DC IN',g:'covers',what:'Protects the USB jack and the power jack.',p:12,k:'door cap'},
{id:'jackcover',n:'Cover of the headphones and REMOTE jacks',g:'covers',what:'Protects both jacks.',p:15,k:'door cap'},
{id:'audiocover',n:'Cover of the sound controls',g:'sound',what:'A clear cover over the switches and dials, so you do not change them by accident. It folds down.',p:10,k:'door window'},
/* sound */
{id:'input1',n:'INPUT1 jack',label:'INPUT1',g:'sound',what:'For a microphone or line source. Use it for the left channel of a stereo microphone with two plugs.',spec:[['Connector','XLR, 3 pins, female']],p:[9,12,45,46,143],k:'xlr audio',go:G('XLR SET','INPUT CH SELECT')},
{id:'input2',n:'INPUT2 jack',label:'INPUT2',g:'sound',what:'For a microphone or line source. Use it for the right channel of a stereo microphone with two plugs.',spec:[['Connector','XLR, 3 pins, female']],p:[9,12,45,46,143],k:'xlr audio',go:G('XLR SET','INPUT CH SELECT')},
...[1,2].flatMap(i=>[
{id:'in'+i,n:'INPUT'+i+' (LINE/MIC/MIC+48V) switch',label:'INPUT'+i,g:'sound',what:'Matches INPUT'+i+' to what you connect.',pos:[['LINE','Mixer or other line source'],['MIC','Dynamic microphone, or one with its own battery'],['MIC+48V','Microphone that needs 48 V power']],use:'48 V can damage equipment that is not made for it. Set LINE when nothing is connected, to avoid noise.',p:[10,45,46],k:'phantom power',go:G('XLR SET','INPUT'+i+' TRIM')},
{id:'ch'+i,n:'CH-'+i+' (INT MIC/EXT/MI SHOE) switch',label:'INT MIC / EXT / MI SHOE',g:'sound',what:'Chooses the sound for channel '+i+'.',pos:[['INT MIC','Internal microphone'],['EXT','INPUT1 and INPUT2'],['MI SHOE','Microphone on the Multi Interface Shoe']],p:[10,45,46,47],k:'source channel routing no sound',go:G('XLR SET','INPUT CH SELECT')},
{id:'am'+i,n:'AUTO/MAN (CH-'+i+') switch',label:'AUTO / MAN',g:'sound',what:'Chooses how the level of channel '+i+' is set.'+(i==1?' With INT MIC on both channels it works for both.':''),pos:[['AUTO','Automatic'],['MAN','With the AUDIO LEVEL dial']],p:[10,45,47],k:'audio agc volume',go:G('AUDIO LIMIT')},
{id:'lvl'+i,n:'AUDIO LEVEL (CH-'+i+') dial',label:'CH-'+i,g:'sound',what:'Sets the level of channel '+i+' when its switch is at MAN.'+(i==1?' With INT MIC on both channels it works for both.':''),use:'Listen on headphones or watch the level meter.',p:[10,45,47],k:'volume gain loud quiet',go:G('AUDIO LEVEL DISPLAY')}]),
{id:'intmic',n:'Internal microphone',g:'sound',what:'Records stereo sound. Set the CH-1 and CH-2 switches to INT MIC to use it.',p:[10,45],k:'mic built-in',go:G('INT MIC SET','INT MIC SENS')},
{id:'micholder',n:'Microphone holder',g:'sound',what:'Holds a separate microphone.',p:[8,9],k:'mic mount shotgun'},
{id:'micclamp',n:'Clamp of the microphone holder',g:'sound',what:'Closes the ring around the microphone.',p:9,k:'mic mount latch'},
{id:'cablehold',n:'Microphone cable holder',g:'sound',what:'Holds the microphone cable. Put the cable in the outer holder.',p:9,k:'mic cable clip'},
/* handle */
{id:'lcd',n:'LCD screen',g:'top',what:'Shows the picture and the menu.',spec:[['Size','3.5 inch'],['Dots','about 1.56 million'],['Opens','180 degrees'],['Turns','90 degrees one way, 180 degrees the other way']],p:[15,24,143],k:'monitor display',go:G('LCD BRIGHT')},
{id:'handle',n:'Handle',g:'top',what:'For carrying the camcorder and filming from a low position. It has its own zoom lever and record button.',p:[8,12],k:'top handle'},
{id:'hzoom',n:'Handle zoom lever',label:'T / W',g:'top',what:'Zooms from the handle. You can turn it off and set its speed in the menu.',p:[12,33,100,117],k:'telephoto wide rocker',go:G('ZOOM SET','HANDLE ZOOM: ZOOM OPERATION')},
{id:'hrec',n:'Handle record button',label:'REC START/STOP',g:'top',what:'Starts and stops recording, like START/STOP.',p:[12,29,30,32],k:'rec record',go:G('REC SET','REC BUTTON SETTING'),try:[['Press it','rec']]},
{id:'mishoe',n:'Multi Interface Shoe',g:'top',what:'For a microphone or video light made for this shoe. Set the CH switches to MI SHOE to record from the microphone.',p:[8,46,47,101],k:'accessory hot shoe mic light',go:G('VIDEO LIGHT')},
{id:'accshoe',n:'Accessory shoe mount',g:'top',what:'Place for the supplied accessory shoe. It fits with four screws.',p:[8,22],k:'cold shoe light'},
{id:'hook1',n:'Hook for shoulder strap, front',g:'top',what:'For fastening a shoulder strap.',p:14},
{id:'hook2',n:'Hook for shoulder strap, rear',g:'top',what:'For fastening a shoulder strap.',p:8},
/* under the screen */
{id:'menu',n:'MENU button',label:'MENU',g:'under',what:'Opens and closes the menu. In standby it also ends Slow & Quick Motion.',p:[15,61,98],go:'act:menu',try:[['Press it','menu']]},
{id:'dpad',n:'Direction / SET buttons',label:'SET',g:'under',what:'Move through the menu and choose.',use:'With the focus magnifier on, they move the enlarged area, and SET brings it back to the centre. With face detection on, they choose the face.',p:[15,35,98],k:'joystick multi selector arrows',go:'act:menu'},
{id:'thumb',n:'THUMBNAIL button',label:'THUMBNAIL',g:'under',what:'Shows your recordings as small pictures. Press it again to go back to shooting.',p:[15,64,65,67],k:'playback play clips review',try:[['Press it','thumb']]},
/* front */
{id:'irsensor',n:'Remote control sensor',g:'front',what:'Receives the signal of the wireless remote. Aim the remote at it.',use:'Keep strong light away from the sensor.',p:[10,16,116],k:'infrared',go:G('REMOTE CONTROL')},
{id:'reclamp',n:'Recording lamp',g:'front',what:'Lights during recording. It flashes when the card is nearly full or the battery is low.',p:[10,30,113],k:'tally',go:G('REC LAMP')},
{id:'nightshot',n:'NIGHTSHOT light emitter',g:'front',what:'Sends out infrared light in NIGHTSHOT, so you can film in the dark. Do not cover it with your finger.',p:[10,49],k:'infrared night vision',go:G('NIGHTSHOT LIGHT')},
/* grip */
{id:'zoomlever',n:'Power zoom lever',label:'W / T',g:'grip',what:'Zooms. Press lightly to go slowly and further to go faster.',use:'Keep your finger on it. Letting go may be heard in the recording.',p:[8,33],k:'telephoto wide rocker',go:G('ZOOM SET','ZOOM TYPE')},
{id:'asg4',n:'ASSIGN4/LAST SCENE button',label:'LAST SCENE 4',g:'grip',what:'Plays the last recorded scene once, after you stop recording. Press it again to stop.',use:ASG,p:[8,61,62],k:'review playback user button',go:AS(4),try:[['Press it','last']]},
{id:'asg5',n:'ASSIGN5/FOCUS MAG button',label:'FOCUS MAG 5',g:'grip',what:'Enlarges the middle of the picture on the screen, so you can check the focus. The recording is not enlarged.',use:ASG,p:[8,34,35],k:'sharp zoom in magnifier user button',go:G('FOCUS MAG RATIO'),try:[['Press it','mag']]},
{id:'nmark',n:'N mark',g:'grip',what:'Touch it with an NFC phone to connect the phone to the camcorder.',p:[79,80],k:'nfc smartphone wireless',go:G('CTRL W/SMARTPHONE')},
{id:'belt',n:'Grip belt',g:'grip',what:'Holds your hand against the grip.',p:12,k:'hand strap'},
{id:'belt1',n:'Grip belt attachment, rear',g:'grip',what:'Holds the rear end of the grip belt.',p:8},
{id:'belt2',n:'Grip belt attachment, front',g:'grip',what:'Holds the front end of the grip belt.',p:8},
{id:'clamper',n:'Cable clamper / loop clamper',g:'grip',what:'Holds the power, HDMI and other cables, so they are not pulled out. Tie cables that do not fit to the loop at the bottom.',use:'Use it only for cables, never for a strap.',p:[12,13],k:'cable strain relief'},
{id:'vent',n:'Air vent, upper',g:'grip',what:'Lets heat out. Do not cover it while you shoot. It may get warm.',p:12,k:'cooling fan hot'},
{id:'vent2',n:'Air vent, lower',g:'grip',what:'Lets heat out. Do not cover it while you shoot. It may get warm.',p:12,k:'cooling fan hot'},
{id:'tripod',n:'Tripod receptacles',g:'grip',what:'Two holes for a tripod plate.',spec:[['Threads','1/4-20 UNC and 3/8-16 UNC'],['Screw length','5.5 mm or shorter']],p:12,k:'mount plate'}];
const how=(n,what,p,x={})=>({n,what,p,...x}),W=(n,what,p=122)=>({n,what,p});
const tabs=[
{n:'How to',items:[
 how('Set the clock','Open OTHERS > CLOCK SET. The camcorder asks for it the first time you turn it on.',23,{go:G('CLOCK SET')}),
 how('Choose the recording format','Open REC/OUT SET > REC SET. Choose FILE FORMAT first, then REC FORMAT.',37,{go:G('REC SET')}),
 how('Choose the right card','4K at 100 Mbps, slow motion and most proxy recordings need an SDXC card with the U3 mark. Other XAVC and MPEG HD recordings need SDXC, Class 10 or U1.',27),
 how('Record on two cards at the same time','Set SIMUL/RELAY REC to SIMULTANEOUS REC.',32,{go:G('REC SET','SIMUL/RELAY REC')}),
 how('Go on recording when a card is full','Put a card in both slots and set SIMUL/RELAY REC to RELAY REC. Swap the full card when its access lamp is off.',31,{go:G('REC SET','SIMUL/RELAY REC')}),
 how('Give each record button its own card','Use REC BUTTON SETTING. START/STOP can record on one card and the handle button on the other.',32,{go:G('REC SET','REC BUTTON SETTING')}),
 how('Record a small proxy file too','Set PROXY REC MODE to ON and choose its size. It does not work with AVCHD.',[39,40],{go:G('REC SET','PROXY REC MODE: ON/OFF')}),
 how('See 4K on an external monitor while recording','Set QFHD REC OUTPUT to EXTERNAL OUTPUT. The camcorder screen then shows no picture.',38,{go:G('VIDEO OUT','OUTPUT SELECT: QFHD REC OUTPUT')}),
 how('Let the camcorder focus on a face','Set FACE DETECTION to ON. It needs automatic focus. Choose the most important face with the direction buttons.',35,{go:G('FACE DETECTION')}),
 how('Zoom further than the lens','Change ZOOM TYPE.',100,{go:G('ZOOM SET','ZOOM TYPE')}),
 how('Get a brighter picture in low light','Turn FULL AUTO on, with AUTO MODE SET at AUTO. Give LOW LUX to an ASSIGN button and press that button.',49,{go:G('ASSIGN BUTTON')}),
 how('Let the camcorder recognise the scene','Turn FULL AUTO on and set AUTO MODE SET to INTELLIGENT AUTO. It does not work in XAVC QFHD.',48,{go:G('AUTO MODE SET')}),
 how('Choose a picture profile','Open CAMERA SET > PICTURE PROFILE and choose PP1 to PP6.',50,{go:'act:pp'}),
 how('Record at 100 or 120 frames per second','With XAVC HD, set HIGH FRAME RATE to ON. It records at 120 frames with 60i and at 100 with 50i, without sound.',58,{go:G('S&Q MOTION','HIGH FRAME RATE')}),
 how('Set or reset the timecode','Open TC/UB SET > TC PRESET. TC RESET on the wireless remote also sets it to zero.',57,{go:G('TC PRESET')}),
 how('Check a finished recording','Press ASSIGN4/LAST SCENE after you stop recording.',61,{go:'act:last'}),
 how('Play a recording','Press THUMBNAIL. Choose the card and the format, then the picture, and press SET.',[65,66],{go:'act:thumb'}),
 how('Connect a phone','Install Content Browser Mobile on the phone. Touch the N mark with an NFC phone, or use CTRL W/SMARTPHONE.',[78,79,80,81],{go:G('CTRL W/SMARTPHONE')}),
 how('Start a live stream','Set the receiver under STREAMING, open STREAMING > EXECUTE and choose the connection. Then press THUMBNAIL to start and press it again to stop.',[87,88],{go:G('STREAMING','EXECUTE')}),
 how('Send clips to an FTP server','Register a server under FTP TRANSFER and choose it. Press THUMBNAIL, open FTP TRANSFER > EXECUTE and pick the clips.',[89,90],{go:G('FTP TRANSFER')}),
 how('Protect or delete recordings','Press THUMBNAIL, then MENU, and open EDIT. You can pick up to 100 at a time.',[94,95],{go:G('PROTECT')}),
 how('Split a recording','Play it, press MENU and open EDIT > DIVIDE. This works only with AVCHD, and you cannot undo it.',94,{go:G('DIVIDE')}),
 how('Save your settings on a card','Use CAMERA PROFILE.',113,{go:G('CAMERA PROFILE')}),
 how('Put everything back to the factory settings','Open OTHERS > INITIALIZE. This also resets the date, time and area.',115,{go:G('INITIALIZE')})]},
{n:'Warnings',what:'Codes and messages on the screen.',p:122,items:[
 W('C:04','The battery is not an InfoLITHIUM battery. Use the right battery.'),W('C:06','The battery is too hot. Change it or let it cool down.'),W('C:13','Take out the memory cards and put them in again.'),W('C:32','Disconnect the power, connect it again and try once more.'),W('E and numbers','Disconnect the power for a minute. If it returns, initialise the camcorder. After that, ask Sony service.',[115,122]),
 W('Battery symbol','The battery is nearly empty. It may also flash with about 10% left.'),W('Card symbol, slow flashing','The card is nearly full, or no card is inserted.'),W('Card symbol, fast flashing','There is not enough space left, or the image database file may be damaged.',[122,97]),W('Card not supported','The camcorder cannot use this card. See the list of cards.',[27,122]),W('Card write-protected','The lock switch on the card is on, or another device locked the card.',123),
 W('Inconsistencies found in image database file','The camcorder can repair the file. Choose OK.',123),W('Buffer overflow','The card could not keep up. Copy your recordings and then empty the card with MEDIA FORMAT > Empty.',[96,123]),W('Recovering data','The camcorder is trying to save a recording that was not written properly.',123),W('Cannot recognize this memory card','Format it in the camcorder. This erases everything on it.',123),W('Do not eject the memory card during writing','Put the card back and follow the instructions on the screen.',124),W('Maximum number of images already selected','You can choose 100 at a time.',124),
 W('No registered access point','Register one under Wi-Fi SET > ACCESS POINT SET.',124),W('Connection to the access point failed','Enter the password again.',124),W('Failed to acquire an IP address','Set the IP address by hand.',125),W('Check the LAN cable connection','The camcorder found no network. Check the cable.',125),W('Failed to connect to an FTP server','Check the settings of the server.',125),W('Could not verify the certificate','The certificate of the FTP server is not valid.',125),W('Cannot upload to the FTP server','Check the directory in the camcorder and the settings of the server.',125)]},
{n:'Problems',what:'What Sony says to check first.',p:115,items:[
 how('It does not turn on, or turns off','Fit a charged battery, or connect the AC adaptor. If it is very hot, let it cool down.',115),how('It is on but does nothing','Take the power away for a minute. If that does not help, use INITIALIZE.',115,{go:G('INITIALIZE')}),how('It gets warm','That is normal.',115),
 how('The battery empties very fast','It may be too hot or too cold, or not fully charged. If it stays like this, the battery may be worn out.',116),how('There is no picture in the viewfinder','Set VF/LCD PANEL to AUTO.',116,{go:G('VF/LCD PANEL')}),how('The picture in the viewfinder is not sharp','Turn the diopter adjustment dial.',116),how('The wireless remote does not work','Turn REMOTE CONTROL on, keep strong light away from the sensor, and check the battery of the remote.',116,{go:G('REMOTE CONTROL')}),
 how('It does not start recording','You may be in playback, the card may be full, or the camcorder is too hot or too cold.',117),how('A card does not work','Format it in this camcorder. Which cards you can use depends on the file format.',[27,117],{go:G('MEDIA FORMAT')}),how('You cannot delete a recording','It is protected, or you chose more than 100.',117,{go:G('PROTECT')}),
 how('The handle zoom does not work','Set HANDLE ZOOM > ZOOM OPERATION to ON.',117,{go:G('ZOOM SET','HANDLE ZOOM: ZOOM OPERATION')}),how('Auto focus does not work','Press FOCUS AUTO/MAN. For some scenes, focus by hand.',118),how('Settings are lost','The power was cut while the camcorder was on. Turn it off first and wait until the access lamp is off.',118),
 how('A menu item is grey','It does not work together with another setting. The manual has a list.',[118,129]),how('You cannot set iris, gain, shutter or white balance','Turn FULL AUTO off.',118,{go:'act:full'}),how('Stripes or flicker under lamps','Change the shutter speed.',[42,119]),how('The colours are wrong or the picture is far too bright','Turn NIGHTSHOT off.',119),
 how('There is no sound in a slow motion recording','That is how it works. Slow & Quick Motion records no sound.',61),how('A TV on HDMI stays black','Disconnect the USB jack. Plug the HDMI cable in again, or turn the camcorder off and on.',120,{go:G('VIDEO OUT','OUTPUT SELECT: OUTPUT SELECT')}),how('Text shows on the connected monitor','Set DISPLAY OUTPUT to LCD PANEL.',121,{go:G('DISPLAY OUTPUT')}),how('The computer does not see the camcorder','Unplug the cable and plug it in again. If that does not help, restart the computer.',121,{go:G('USB CONNECT')})]},
{n:'Wireless remote',what:'The supplied RMT-845. It is not on the model. Aim it at the sensor on the front.',p:16,items:[['DATA CODE','Shows the date, time and camera settings during playback.',68],['TC RESET','Sets the timecode to zero.',57],['SCAN/SLOW','Fast or slow playback.',64],['PREV/NEXT','Goes to the recording before or after.',64],['PLAY, PAUSE, STOP','Control playback.',64],['DISPLAY','Changes what the screen shows.',68],['START/STOP','Starts and stops recording.',29],['Power zoom lever','Zooms.'],['Arrows and ENTER','Move and choose.'],['Battery','Replace it with a CR2025 lithium battery.']].map(([n,w,p])=>({n,what:w,p:p?[16,p]:16}))},
...Object.entries({'CAMERA SET':'Exposure, colour, focus and motion.','REC/OUT SET':'Recording formats and outputs.','AUDIO SET':'Sound.','DISPLAY SET':'What the screen shows.','TC/UB SET':'Timecode and user bits.','NETWORK SET':'Phone, streaming, FTP and Wi-Fi.',OTHERS:'Buttons, clock, cards and reset.',EDIT:'Protect, divide and delete recordings.','PICTURE PROFILE':'Settings for the look of the picture.'}).map(([m,w])=>({n:m,what:w,p:MENU[m][0].p,items:MENU[m].map(g=>({n:g.t,at:m+' menu',what:g.w,p:g.p,go:g.t+'|0',opts:g.i.map(i=>{const o=i.o&&i.o.length>12?i.o.length+' choices'+(i.d>=0?', '+i.o[i.d]+' (factory)':''):optText(i);return(g.i.length>1?i.n:'')+(o?(g.i.length>1?': ':'')+o:'')}).filter(Boolean).join('. ')}))}))];
/* ---------- model. Scale: 1 unit = 30 mm. The manual has no dimension drawing. Size on p. 142: 171.3 x 187.8 x 371.3 mm with hood, large eyecup and battery, without the grip belt.
   The shape is measured from Sony's square-on pictures, scaled to those sizes.
   X, H and Z turn millimetres from the front of the hood, above the base and out from the lens axis into model units.
   ox, oh: picture of the operator's side. gx, gh: grip side. rz, rh: rear. ux, uz: top, for parts at the height of the handle. nx, nh: close-up of the operator's side. ---------- */
const A=Math.PI,mm=m=>m/30,X=m=>(m-180)/30,H=m=>m/30-3.1,Z=m=>m/30,LC=60.8;
const ox=q=>(q-14)/3.157,oh=q=>(943-q)/3.157,gx=q=>(1188-q)/3.178,gh=q=>(893-q)/3.178,rz=q=>(483-q)/5.4,rh=q=>(1046-q)/5.4,ux=q=>185.65+(q-585)/3.4,uz=q=>(550-q)/3.4,cx=q=>ox(480+q/3),ch=q=>oh(590+q/3),nx=q=>cx(152+(q-335)*.7425),nh=q=>ch(250+(q-413)*.741),fz=q=>(q-688)/6.05,fh=q=>LC+(816-q)/6.05;
function build(k,id){
 const T=k.T,add=k.put,P=k.part,sc=k.scene,M=(c,r,m=.1,o={})=>k.mat(c,{roughness:r,metalness:m,...o});
 /* extruded shapes without double points: where a line meets an arc those can give spikes in the bevel */
 {const ext=k.ext,cl=(o,C)=>{const q=[];for(const v of o.getPoints(8)){const l=q[q.length-1];if(!l||l.distanceTo(v)>1e-5)q.push(v)}while(q.length>3&&q[0].distanceTo(q[q.length-1])<1e-5)q.pop();const s=new C;q.forEach((v,i)=>i?s.lineTo(v.x,v.y):s.moveTo(v.x,v.y));s.closePath();return s};
  k.ext=(s,...a)=>{const n=cl(s,T.Shape);n.holes=(s.holes||[]).map(h=>cl(h,T.Path));return ext(n,...a)}}
 const BODY=M('#1b1c1e',.62),DARK=M('#121315',.7),SAT=M('#26282b',.46,.25),RUB=M('#141516',.92,0),BLK=M('#08090a',.6),HOLE=M('#020203',.95,0),LEV=M('#3c3f42',.45,.25),SIL=M('#b3b4b0',.32,.85),DSIL=M('#6d7070',.4,.8),GOLD=M('#d6b257',.3,.9),WHT=M('#e4e6e4',.6,0),ORG=M('#d9782a',.5,.1),GLOSS=M('#0c0d0f',.28,.3);
 const YEL='#e0b03a';
 const rs=(pts,r0=0,C=T.Shape)=>{/* holes run counterclockwise, or their walls face the wrong way */if(C==T.Path&&pts.reduce((v,p,i)=>{const q=pts[(i+1)%pts.length];return v+p[0]*q[1]-q[0]*p[1]},0)<0)pts=[...pts].reverse();const s=new C,n=pts.length,V=i=>new T.Vector2(pts[(i+n)%n][0],pts[(i+n)%n][1]);for(let i=0;i<n;i++){const p=V(i),a=V(i-1),b=V(i+1),r=Math.min(pts[i][2]??r0,p.distanceTo(a)*.48,p.distanceTo(b)*.48),u=p.clone().add(a.clone().sub(p).setLength(r)),v=p.clone().add(b.clone().sub(p).setLength(r));r?0:(u.copy(p),v.copy(p));i?s.lineTo(u.x,u.y):s.moveTo(u.x,u.y);if(r)s.quadraticCurveTo(p.x,p.y,v.x,v.y)}s.closePath();return s};
 const plane=(o,x,n,par=null)=>{const z=new T.Vector3(...n).normalize(),a=new T.Vector3(...x);a.addScaledVector(z,-a.dot(z)).normalize();const y=z.clone().cross(a),g=k.group(par,...o);g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(a,y,z));return g};
 const tube=(pts,r,m,c)=>k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)),!!c,'catmullrom',.02),pts.length*4,r,8,!!c),m);
 const mesh=(pos,idx,m)=>{const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();const o=k.mesh(g,m.clone());o.material.side=T.DoubleSide;return o};
 /* slab: side outline in pixels of the operator's side picture, from z0 to z1 mm */
 const slab=(pts,z0,z1,m,b=.04,hole,par=sc)=>{const f=a=>a.map(([x,y,r])=>[X(ox(x)),H(oh(y)),(r||0)/120]),s=rs(f(pts));if(hole)s.holes.push(rs(f(hole),0,T.Path));return add(par,k.ext(s,mm(z1-z0),m,b),0,0,Z(z0))};
 const RG=k.face(null,'rear',0,0,0),FF=k.face(null,'front',0,0,0),LF=k.face(null,'left',0,0,0),RS=k.face(null,'right',0,0,0);
 /* fr, barm: outline [out from the lens axis, height, corner] in mm, seen from the front or the rear, carried from x0 to x1 */
 const fr=(pts,x0,x1,m,b=.05,par=FF,hole)=>{const f=a=>a.map(([z,h,r])=>[Z(z),H(h),(r||0)/30]),s=rs(f(pts));if(hole)s.holes.push(rs(f(hole),0,T.Path));return add(par,k.ext(s,mm(x1-x0),m,b),0,0,-X(x1))};
 /* pr: solid from rings [z mm, [[x,h],...]] with flat faces */
 const pr=(R,m)=>{const v=[],q=(...a)=>a.forEach(p=>v.push(...p)),P=R.map(([z,p])=>p.map(([x,h])=>[X(x),H(h),Z(z)])),n=P[0].length;for(let r=0;r<P.length-1;r++)for(let i=0;i<n;i++){const j=(i+1)%n;q(P[r][i],P[r][j],P[r+1][i]);q(P[r][j],P[r+1][j],P[r+1][i])}for(const r of[P[0],P.at(-1)])T.ShapeUtils.triangulateShape(r.map(p=>new T.Vector2(p[0],p[1])),[]).forEach(t=>q(...t.map(i=>r[i])));return add(sc,mesh(v,[...Array(v.length/3).keys()],m))};
 /* open: wall between rings, without end caps */
 const open=(R,m)=>{const v=[],n=R[0].pts.length,q=(r,i)=>[r.x,...r.pts[i%n]];for(let r=0;r<R.length-1;r++)for(let i=0;i<n;i++){const a=q(R[r],i),b=q(R[r],i+1),c=q(R[r+1],i),d=q(R[r+1],i+1);v.push(...a,...c,...b,...b,...c,...d)}return mesh(v,[...Array(v.length/3).keys()],m)};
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
 const TG=plane([0,0,0],[0,0,-1],[0,1,0]),D=(x,z,h,o)=>add(TG,o,-Z(z),-X(x),H(h)),L=(x,h,z,o)=>add(LF,o,X(x),H(h),Z(z)),Q=(x,h,z,o)=>add(RS,o,-X(x),H(h),Z(-z)),RP=(z,h,x,o)=>add(RG,o,-Z(z),H(h),X(x)),F=(z,h,x,o)=>add(FF,o,Z(z),H(h),-X(x));
 const LS=(x,h,R,obj,s=1)=>{const a=Math.asin((h-LC)/R);return add(plane([X(x),H(LC)+Math.sin(a)*mm(R),s*Math.cos(a)*mm(R)],[s,0,0],[0,Math.sin(a),s*Math.cos(a)]),obj)};
 const ribs=(g,x,w,r,n,d,m,f=.6)=>{for(let i=0;i<n;i++){const a=i/n*2*A,b=k.box(mm(w),mm(2*A*r/n*f),d,m);b.position.set(X(x),H(LC)+Math.sin(a)*mm(r),Math.cos(a)*mm(r));b.rotation.x=-a;g.add(b)}};
 /* small silver-centred button, as on the camcorder */
 const bt=(r=.085)=>{const g=new T.Group;g.add(k.ring(r*1.35,r*1.02,.03,BLK));g.add(k.cyl(r,.05,DSIL,{top:r*.9}));return g},dk=(r=.11)=>{const g=new T.Group;g.add(k.ring(r*1.2,r,.02,BLK));g.add(k.cyl(r*.97,.04,SAT,{top:r*.9}));return g};
 /* bar: outline [z, h, corner] in mm carried from x0 to x1. top outline helper: tp(pts [x,z,corner], h0, h1) */
 const tp=(pts,h0,h1,m,b=.04,par=sc)=>{const g=k.face(par,'top',0,0,0);return add(g,k.ext(rs(pts.map(([x,z,r])=>[X(x),-Z(z),(r||0)/30])),mm(h1-h0),m,b),0,0,H(h0))};
 /* ===== lens barrel: all round parts turn about the lens axis ===== */
 {const g=new T.Group;sc.add(g);g.add(lathe([[63,0],[63,17],[58,18.5],[55,22],[52,24.5],[50,27.5],[48,29.5],[47.4,31],[44,31.2],[44,33.6],[43.2,34.4],[43.2,36],[60,36.4]],DARK));const s=new T.SphereGeometry(mm(34),48,24,0,2*A,0,.7);s.rotateZ(A/2);const o=k.mesh(s,M('#12302c',.05,.6));o.position.set(X(52)+mm(34),H(LC),0);g.add(o);for(const[r,x]of[[18.6,57.6],[21.8,54.6],[24.8,51.8],[27.8,49.6]])g.add(lathe([[x,r],[x-.7,r+.4],[x-.7,r+1],[x,r+1.5],[x+1.4,r+2]],GLOSS));P('lens',g,{zoom:9,az:.35,el:.12,at:[X(52),H(LC),0],n:[-1,0,0]})}
 lathe([[58,36],[58,44],[60,46.4],[69,46.8],[69.6,46]],DARK);lathe([[69.6,46],[98.6,46],[98.6,46.6],[114.6,46.2],[114.6,45],[132.6,45],[132.6,45.4],[137.4,45],[137.4,43.6],[143.6,43.6],[143.6,45],[156,44.4],[156,0]],DARK);
 for(const x of[100,103.6,112.6,134.6])lathe([[x,46.4],[x,46.8],[x+.8,46.8],[x+.8,46.2]],BLK);
 {const g=new T.Group;sc.add(g);g.add(lathe([[69.8,45],[69.8,46.4],[70.6,47],[97.4,47],[98.2,46.4],[98.2,45]],RUB));for(let i=0;i<9;i++)ribs(g,71.9+i*3.02,2.3,47,64,.05,RUB,.72);P('focusring',g,{zoom:9,at:[X(84),H(LC)+mm(12),mm(46)],n:[0,.2,1]})}
 {const g=new T.Group;sc.add(g);g.add(lathe([[114.8,44],[114.8,45.6],[115.6,46.2],[131.6,46.2],[132.4,45.6],[132.4,44]],RUB));ribs(g,123.6,15.6,46.2,72,.055,RUB,.62);P('zoomring',g,{zoom:9,at:[X(123.6),H(LC)+mm(8),mm(46)],n:[0,.15,1]})}
 {const g=new T.Group;sc.add(g);g.add(lathe([[137.6,43],[137.6,45.4],[138.2,46],[142.8,46],[143.4,45.4],[143.4,43]],SAT));ribs(g,140.5,5,46,132,.045,LEV,.5);P('irisring',g,{zoom:8,at:[X(140.5),H(LC)+mm(8),mm(46)],n:[0,.15,1]})}
 {const w=(t,x,h,s,r)=>{const o=k.text(t,{h:s});if(r)o.rotation.z=r;return LS(x,h,46.75,o)};w('18x',107.6,81,.13);w('CLEAR\nIMAGE\nZOOM',107.6,75,.052)}
 LS(108,62,46.6,k.frame(.2,.2,.012,.012,.03,SIL));
 /* ===== lens cover with hood ===== */
 {const g=new T.Group;sc.add(g);const oc=(w,h,c)=>[[w-c,h],[w,h-c],[w,-h+c],[w-c,-h],[-w+c,-h],[-w,-h+c],[-w,h-c],[-w+c,h]].map(([z,y])=>[z,LC+y]),n=160,A0=[72,55.6,17],
  pt=(a,w,h,c)=>{const ca=Math.cos(a),sa=Math.sin(a),e=1.0,t=Math.min(w/Math.max(1e-6,Math.abs(ca)),h/Math.max(1e-6,Math.abs(sa)),(w+h-c)/(Math.abs(ca)+Math.abs(sa)));return[ca*t,sa*t]},sm=(a,w,h,c)=>{let z=0,y=0;for(let i=-3;i<=3;i++){const q=pt(a+i*.022,w,h,c);z+=q[0]/7;y+=q[1]/7}return[z,y]},
  ring=(x,w,h,c)=>Array.from({length:n},(_,i)=>{const[z,y]=sm(i/n*2*A,w,h,c);return[X(x),H(LC+y),Z(z)]}),circ=(x,r)=>Array.from({length:n},(_,i)=>{const a=i/n*2*A;return[X(x),H(LC+Math.sin(a)*r),Z(Math.cos(a)*r)]}),
  sh=(R,m)=>{const pos=[],idx=[];R.forEach(r=>r.forEach(p=>pos.push(...p)));for(let r=0;r<R.length-1;r++)for(let i=0;i<n;i++){const a=r*n+i,b=r*n+(i+1)%n;idx.push(a,b,a+n,b,b+n,a+n)}return mesh(pos,idx,m)};
  g.add(sh([ring(1.6,66.4,50,15),ring(.4,68.6,52.4,16),ring(.4,70.4,54.4,17),ring(2,72,55.8,17),ring(23,69.2,55,17),ring(23.6,68.4,54.4,17)],BODY));g.add(sh([ring(23.6,68.4,54.4,17),ring(25,68,54.2,17),ring(40,63.4,52.8,17),ring(52,60,51,18),ring(57,56,48.6,20),circ(59.4,46.8)],BODY));
  /* front frame with the square opening, and the dark well behind it */
  const fg=k.face(g,'front',0,0,0),f2=a=>a.map(([z,h,r])=>[Z(z),H(h),(r||0)/30]),fr0=rs(f2(oc(66.6,50.2,15)));fr0.holes.push(rs(f2([[-62.6,LC-38,3],[62.6,LC-38,3],[62.6,LC+38,3],[-62.6,LC+38,3]]),0,T.Path));add(fg,k.ext(fr0,mm(2),BODY,.01),0,0,-X(3.6));
  for(const s of[-1,1])for(const t of[-1,1])add(fg,scr(.075),Z(s*47.6),H(LC+t*44.6),-X(1.4));
  const wl=(a,b)=>{const q=(x,w,h)=>[[-w,-h],[w,-h],[w,h],[-w,h]].map(([z,y])=>[X(x),H(LC+y),Z(z)]);const P0=q(3.4,62.6,38),P1=q(40,49,27),v=[];for(let i=0;i<4;i++){const j=(i+1)%4;v.push(...P0[i],...P0[j],...P1[i],...P0[j],...P1[j],...P1[i])}return mesh(v,[...Array(24).keys()],BLK)};g.add(wl());
  /* the two halves of the lens cover, open: they lie against the top and the bottom */
  const cv=new T.Group;for(const s of[-1,1]){const h=k.group(cv,X(8),H(LC+s*36.6),0),l=new T.Group;h.add(l);const p=k.box(mm(31),mm(1.2),mm(104),SAT);p.position.x=mm(15.5);l.add(p);l.rotation.z=-s*.24;for(const z of[-44,44]){const b=k.box(mm(20),mm(2.2),mm(3),BLK);b.position.set(mm(12),-s*mm(1.4),mm(z));l.add(b)}}g.add(cv);P('hood',g,{zoom:12,n:[-.6,.2,1],at:[X(16),H(LC+20),Z(70)]});P('cover',cv,{zoom:9,n:[-1,-.35,.15],at:[X(20),H(LC+34),0]});
  lathe([[40.6,37],[40.6,49],[41.4,49]],BLK)}
 /* lens cover lever, on the operator's side behind the hood */
 {const g=new T.Group;const s=rs([[-.16,-.3,.04],[.16,-.3,.04],[.16,.3,.04],[-.16,.3,.04]]);g.add(k.ext(s,mm(7),SAT,.02));add(g,k.rbox(.2,.34,.12,.04,LEV,.02),0,.02,mm(7));for(let i=-2;i<3;i++)add(g,k.box(.2,.014,.01,BLK),0,.02+i*.06,mm(7)+.12);L(61.6,66,45,g);P('coverlever',g,{zoom:7,n:[.2,.1,1]});const t=k.text('OPEN',{h:.055});L(62,79,46.4,t);L(62,54,46.6,k.text('CLOSE',{h:.055}))}
 {const g=new T.Group;add(g,k.rbox(mm(7.6),mm(9),mm(9),.05,SAT,.03));add(k.face(null,'bottom',0,0,0),g,X(33),0,-H(10.6));add(g,k.text('PUSH',{h:.05}),0,0,mm(9)+.002);P('push',g,{press:1,zoom:7,n:[-.2,.2,1]})}

 /* ===== body ===== */
 const XB=288,CS=[[44,3,3],[45.4,30],[45.4,92,3],[41,96.6,3],[21,103,4],[-19,103,4],[-32,99.6,4],[-49,96,5],[-52,88,3],[-52,3,3],[-49,.8,2],[41,.8,2]];
 const BD=fr(CS,154,246,BODY,.05);fr(CS.map(([z,h,r])=>[Math.sign(z)*(Math.abs(z)-1.6),Math.max(2,h-1.6),r]),150,155,DARK,.03);
 /* raised rear of the body under the handle, left pillar, top of the battery space, floor */
 fr([[45,30,2],[45.4,91,4],[41,98,4],[24,106,5],[-18,106,3],[-18,89,4],[19.8,89,2],[19.8,30]],245,XB-1,BODY,.05);
 slab([[840,642,4],[862,608,14],[898,594,14],[910,600,12],[916,642,6]],-18,24,BODY,.05);
 fr([[34,2,3],[34,30],[19.8,30],[19.8,2,2]],245,284,BODY,.05);fr([[20.4,.8,1],[20.4,9.4],[-20.6,9.4],[-20.6,.8,1]],245,281,DARK,.03);
 fr([[19.8,9],[19.8,89],[-20.6,89],[-20.6,9]],243.6,246.4,BLK,0);
 /* connector block on the right */
 fr([[-20.8,1.6,2],[-20.8,102,3],[-44,104,8],[-54,95,10],[-55,14,10],[-47,1.6,8]],206,289,BODY,.07);
 fr([[-22,96],[-44,104,8],[-53.6,96,8],[-53.6,80],[-22,80]],222,284,BODY,.08);
 /* front lower lip under the lens */
 tp([[108,30,8],[108,-30,8],[156,-34],[156,40]],6.4,12,BODY,.03);

 /* top print and screws */
 D(154+24,34,99.4,(()=>{const g=k.text('Exmor R',{h:.075,color:'#777c80'});return g})()).rotation.z=-A/2;
 const Tn=(x,z,o)=>{on([BD],[x,150,z],[0,-1,0],[1,0,0],o);return o};
 for(const x of[166,220])Tn(x,-25,scr(.045));

 /* ----- operator's side ----- */
 const SZ=45.5,Lb=(x,h,o,up=0)=>L(x,h,SZ+up,o),TX=(t,x,h,s=.062,up=.1,o)=>Lb(x,h,k.text(t,{h:s,...o}),up);
 const rb=(r=.125,m=SAT)=>{const g=new T.Group;g.add(k.ring(r*1.22,r*.98,.025,BLK));const s=k.cyl(r*.95,.055,m,{top:r*.72});g.add(s);return g};
 for(const[id,q,t,n]of[['asg1',335,'WB SET','1'],['asg2',511,'STATUS','2'],['asg3',688,'S&Q','3'],['display',862,'DISPLAY','']]){const b=rb();if(n=='2')add(b,k.cyl(.02,.02,LEV),0,0,.05);P(id,Lb(nx(q),nh(413),b),{press:1,zoom:7});TX(t,nx(q),nh(351));if(n)TX(n,nx(q-64),nh(445),.075)}
 {const b=rb();add(b,k.cyl(.02,.02,LEV),0,0,.05);P('slotsel',Lb(nx(1201),nh(413),b),{press:1,zoom:7});TX('SLOT\nSEL',nx(1198),nh(338))}
 /* raised field with ND FILTER, IRIS and FOCUS */
 const bx=(q0,y0,q1,y1,t,m,r=.04,b=.02)=>{const w=mm(nx(q1)-nx(q0)),h=mm(nh(y0)-nh(y1));return Lb((nx(q0)+nx(q1))/2,(nh(y0)+nh(y1))/2,k.rbox(w,h,mm(t),r,m,b))};
 bx(150,488,606,950,2,SAT,.05);bx(606,488,1366,956,.9,DARK,.08);
 {const g=new T.Group,w=mm(nx(336)-nx(254)),h=mm(nh(574)-nh(858));g.add(k.rbox(w,h,.012,.05,HOLE,0));g.add(k.frame(w+.05,h+.05,.03,.025,.07,SAT));const n=new T.Group,hh=mm(nh(686)-nh(780));n.add(k.rbox(w*.92,hh,.12,.03,LEV,.02));add(n,k.box(w*.8,.035,.02,SIL),0,hh*.2,.115);for(let i=0;i<4;i++)add(n,k.box(w*.8,.014,.014,BLK),0,-hh*.02-i*.045,.115);add(g,n,0,-h*.2,.01);Lb(nx(295),nh(716),g,2.05);P('nd',g,{zoom:7});TX('ND FILTER',nx(304),nh(541),.066,2.1);TX('3',nx(227),nh(656),.062,2.1);TX('2',nx(227),nh(697),.062,2.1);TX('1',nx(227),nh(739),.062,2.1);Lb(nx(227),nh(822),k.box(.012,.2,.004,WHT),2.1);TX('CLEAR',nx(268),nh(890),.062,2.1)}
 for(const[id,y,t]of[['iris',643,'IRIS'],['focus',827,'FOCUS']]){const g=new T.Group,w=mm(nx(526)-nx(416)),h=mm(nh(0)-nh(50));g.add(k.frame(w+.05,h+.05,.03,.025,(h+.05)/2,BLK));g.add(k.rbox(w,h,.06,h/2,SAT,.015));P(id,Lb(nx(471),nh(y),g,2.02),{press:1,zoom:7});TX(t,nx(466),nh(y-59),.062,2.1);TX('AUTO/MAN',nx(468),nh(y+58),.058,2.1)}
 /* sound switches and dials */
 const sw=(q,y,h,at)=>{const g=new T.Group,w=mm(nx(772)-nx(718)),l=mm(nh(0)-nh(h));g.add(k.rbox(w,l,.012,.015,HOLE,0));g.add(k.frame(w+.02,l+.02,.018,.012,.02,SAT));const n=new T.Group;n.add(k.rbox(w*.86,.085,.06,.012,LEV,.01));add(n,k.box(w*.6,.018,.004,WHT),0,0,.062);add(g,n,0,at*(l-.09)/2,.01);return Lb(nx(q),nh(y),g,.92)};
 for(const[c,y]of[[1,0],[2,228]]){P('in'+c,sw(744,595+y,96,-1),{zoom:6});P('ch'+c,sw(886,595+y,96,1),{zoom:6});P('am'+c,sw(1030,595+y,70,1),{zoom:6});
  const tx=(t,q,yy,h=.05)=>TX(t,nx(q),nh(yy+y),h,.96),li=(q0,y0,q1,y1)=>Lb((nx(q0)+nx(q1))/2,(nh(y0+y)+nh(y1+y))/2,k.box(Math.max(.01,mm(Math.abs(nx(q1)-nx(q0)))),Math.max(.01,mm(Math.abs(nh(y1)-nh(y0)))),.004,WHT),.95);
  tx('INPUT'+c,714,497);tx('LINE',676,530);tx('MIC',670,595);tx('MIC +48V',716,661);tx('INT MIC',866,500);tx('EXT',925,530);tx('MI SHOE',907,661);tx('AUTO',1051,543);tx('MAN',1048,659);li(704,548,704,572);li(700,595,712,595);li(704,622,704,640);li(846,520,846,570);li(932,548,932,600);li(930,616,930,640);li(1072,562,1072,582);li(1072,602,1072,626);li(1022,680,1082,680);
  const g=new T.Group,r=mm(nx(1205+82)-nx(1205));g.add(k.ring(r*1.16,r*1.03,.015,BLK));g.add(k.knob(r,.09,{mark:0,n:30,m:SAT}));for(let i=0;i<11;i++){const a=A/2-(i-5)*.47,b=k.box(.03,.01,.004,WHT);b.position.set(Math.cos(a)*r*.74,Math.sin(a)*r*.74,.093);b.rotation.z=a;g.add(b)}for(const[t,a]of[['0',A/2-2.0],['5',A/2],['10',A/2+2.0]])add(g,k.text(t,{h:.05}),Math.cos(a)*r*.48,Math.sin(a)*r*.48,.093);P('lvl'+c,Lb(nx(1205),nh(612+y),g,.92),{turn:0,zoom:6});li(1200,512+(c-1)*-10,1206,520+(c-1)*-10);tx('CH-'+c,1306,c==1?686:664)}
 TX('AUDIO LEVEL',nx(1222),nh(931),.05,.96);
 {const cg=k.group(sc,X(nx(985)),H(nh(934)),Z(SZ+1.2)),cv=new T.Group;cg.add(cv);const p=k.rbox(mm(nx(1358)-nx(614)),mm(nh(490)-nh(934)),.03,.1,M('#aab4b8',.1,.1,{transparent:true,opacity:.12,depthWrite:false}),0);add(cv,p,0,mm(nh(490)-nh(934))/2,.1);const c=k.cyl(mm(1.1),mm(nx(1140)-nx(664)),DSIL);c.rotation.y=A/2;add(cg,c,X(nx(664))-X(nx(985)),0,.02);const c2=k.cyl(mm(1.5),mm(nx(1056)-nx(758)),SAT);c2.rotation.y=A/2;add(cg,c2,X(nx(758))-X(nx(985)),0,.02);p.raycast=()=>{};P('audiocover',cg,{zoom:7,n:[0,.1,1],at:[X(nx(900)),H(nh(934)),Z(SZ+2)]});doors.push(f=>cv.rotation.x=f*2.1)}
 TX('3:1/64ND\n2:1/16ND\n1:1/4ND',cx(130),ch(706),.045,.02);
 /* groove and lower control strip */
 slab([[500,844],[838,844],[850,834],[916,834],[916,840],[854,840],[841,850],[500,850]],SZ-.4,SZ+.5,BLK,0);
 {const f=(p,z0,z1,m,b)=>slab(p,z0,z1,m,b);f([[502,862,8],[835,862,8],[858,872,10],[822,943,6],[506,943,8]],40,48,SAT,.05)}
 const LZ=48.05,Ls=(x,h,o,up=0)=>L(x,h,LZ+up,o);
 {const g=new T.Group;g.add(k.rbox(.32,.32,.03,.05,HOLE,.005));g.add(k.frame(.42,.4,.05,.05,.07,SAT));const w=new T.Group,c=k.cyl(.13,.22,LEV);c.rotation.y=A/2;add(w,c,-.11,0,.05);for(let i=-2;i<3;i++){const b=k.box(.2,.02,.02,i?BLK:SIL);const a=i*.42;b.position.set(0,Math.sin(a)*.13,.05+Math.cos(a)*.13);b.rotation.x=-a;w.add(b)}g.add(w);Ls(cx(145),ch(903),g);P('lever',g,{zoom:7})}
 for(const[id,q,t]of[['gain',297,'GAIN'],['wb',427,'WHT BAL'],['shutter',555,'SHUTTER'],['fullauto',716,'FULL AUTO']]){const b=rb(.12);if(id=='fullauto')add(b,k.cyl(.035,.008,M('#3f7f56',.4,.1)),0,0,.055);P(id,Ls(cx(q),ch(915),b),{press:1,zoom:7});L(cx(q),ch(866),LZ+.02,k.text(t,{h:.058}))}
 {const w=mm(cx(1036)-cx(868)),h=mm(ch(880)-ch(955)),g=new T.Group;g.add(k.rbox(w,h,.012,h/2,HOLE,0));g.add(k.frame(w+.05,h+.05,.035,.03,(h+.05)/2,SAT));const n=new T.Group;n.add(k.rbox(w*.62,h*.72,.09,.07,LEV,.02));for(let i=-2;i<3;i++)add(n,k.box(.014,h*.5,.012,BLK),i*.055,0,.09);add(g,n,-.02,0,.01);Ls(cx(952),ch(915),g);P('power',g,{zoom:7});L(cx(958),ch(861),LZ+.02,k.text('I ◂▸ ⏻',{h:.055}))}
 /* cover of the headphones and REMOTE jacks */
 const JC=new T.Group,JH=k.group(sc,X(284),H(2.4),Z(30));JH.add(JC);{const s=rs([[822,943,5],[858,880,14],[944,872,8],[942,943,5]].map(([x,y,r])=>[X(ox(x))-X(284),H(oh(y))-H(2.4),r/100])),e=k.ext(s,mm(3),SAT,.05);add(JC,e,0,0,Z(46)-Z(30));const b=k.rbox(mm(25),mm(24),mm(3),.12,SAT,.03);b.rotation.y=A/2;b.position.set(X(285.6)-X(284),mm(12.6),mm(4));JC.add(b);P('jackcover',JH,{zoom:7,n:[1,.1,.7],at:[X(286),H(14),Z(38)]});doors.push(f=>{JC.rotation.z=-f*2.6})}

 /* ----- rear, operator's half ----- */
 const R=(z,h,x,o)=>RP(z,h,x,o),XR=XB-.9;
 {const g=new T.Group;g.add(k.ring(.255,.215,.05,BLK));g.add(k.cyl(.21,.09,SAT,{top:.2}));add(g,k.text('BATT\nRELEASE',{h:.07}),0,0,.094);R(9.8,98.2,XR,g);P('battrel',g,{press:1,zoom:7})}
 R(rz(346),rh(557),XR,scr(.06));
 /* card slots: A higher and at the left, B lower and at the right */
 {const g0=(q0,y0,q1,y1,d,m,up=0)=>R((rz(q0)+rz(q1))/2,(rh(y0)+rh(y1))/2,XR+up,k.rbox(mm(rz(q0)-rz(q1)),mm(rh(y0)-rh(y1)),d,.03,m,.004));g0(278,578,372,856,.012,HOLE);g0(284,596,366,672,.05,SAT);g0(284,672,336,762,.04,DARK);g0(284,762,366,832,.05,SAT);
  const slot=(q,y0,y1)=>{const l=mm(rh(y0)-rh(y1)),s=new T.Group;s.add(k.rbox(mm(3.6),l,.06,.02,HOLE,0));s.add(k.frame(mm(4.4),l+.03,.075,.014,.03,DSIL));add(s,k.box(mm(.8),l*.9,.065,DSIL),mm(.6),0,0);return R(rz(q),(rh(y0)+rh(y1))/2,XR+.2,s)};
  P('slota',slot(326,612,745),{zoom:6});P('slotb',slot(347,682,818),{zoom:6});
  const lamp=()=>k.rbox(.035,.07,.02,.01,k.mat('#c8453a',{emissive:'#6a1510',emissiveIntensity:.5}),.003);P('acca',R(rz(354),rh(640),XR+1.7,lamp()),{zoom:6});P('accb',R(rz(322),rh(796),XR+1.7,lamp()),{zoom:6});
  for(const[t,y]of[['A',694],['B',726]])R(rz(298),rh(y),XR+1.4,k.text(t,{h:.075}));R(rz(298),rh(800),XR+1.72,k.text('SD\nONLY',{h:.045}));for(const y of[608,818])R(rz(293),rh(y),XR+1.7,scr(.045));
  const g=new T.Group,hg=k.group(g,X(287.4),H(rh(718)),Z(44.6)),l=new T.Group;hg.add(l);sc.add(g);const f=k.face(l,'rear');add(f,k.rbox(mm(25.6),mm(54),mm(4),.1,SAT,.05),mm(12.4),0,0);add(l,k.rbox(mm(12),mm(54),mm(2.4),.1,SAT,.04),-mm(6.4),0,mm(-.6));add(f,k.rbox(mm(3),mm(12),mm(1.4),.03,LEV,.01),mm(23),0,mm(3.8));const sv=(t,y)=>{const o=k.text(t,{h:.06});o.rotation.z=A/2;add(f,o,mm(4.6),mm(y),mm(4)+.004)};sv('A',21);sv('B',-21);P('carddoor',g,{zoom:7,n:[.8,0,.6],at:[X(290),H(60),Z(36)]});doors.push(f=>hg.rotation.y=f*2)}
 /* headphones and REMOTE jacks */
 for(const[id,y,m,r]of[['phones',935,M('#2c9a72',.35,.4),.1],['remote',992,DSIL,.075]]){const g=new T.Group;g.add(k.cyl(.17,.02,DARK));add(g,k.ring(r,r*.55,.04,m),0,0,.01);add(g,k.cyl(r*.55,.012,HOLE),0,0,.018);R(rz(333),rh(y),284.1,g);P(id,g,{zoom:6})}
 {const t=k.text('REMOTE',{h:.045});R(rz(333),rh(966),284.1,t)}
 /* battery NP-F770 */
 {const g=new T.Group;sc.add(g);const s=rs([[-19.2,10,2],[19.2,10,2],[19.2,80.8,2],[-19.2,80.8,2]].map(([z,h,r])=>[-Z(z),H(h),r/30])),fg=k.face(g,'rear',0,0,0);add(fg,k.ext(s,mm(37),M('#232427',.6,.1),.04),0,0,X(246.4));add(fg,k.rbox(mm(38),mm(6.6),mm(33),.02,DARK,.01),0,H(84.4),X(246.4));add(fg,k.rbox(mm(3.6),mm(52),.006,.03,HOLE,0),-Z(rz(487)),H(rh(830)),X(283.5));for(const s of[-1,1])add(fg,k.box(.014,mm(52),.02,SAT),-Z(rz(487))+s*mm(1.9),H(rh(830)),X(283.5));add(fg,k.cyl(.03,.012,DSIL),-Z(rz(487)),H(rh(797)),X(283.6));add(fg,k.text('NP-F770',{h:.075,color:'#5d6266'}),0,H(rh(678)),X(283.5)+.002);const t=k.text('InfoLITHIUM L',{h:.13,color:'#c9a24e'});t.rotation.z=A/2;add(fg,t,-Z(rz(452)),H(rh(880)),X(283.5)+.002);add(fg,k.text('▼',{h:.1,color:'#6d7276'}),-Z(rz(530)),H(rh(950)),X(283.5)+.002);P('battery',g,{zoom:8,n:[1,0,.05],at:[X(284),H(46),0]});doors.push(f=>0)}
 R(rz(405),rh(1015),281.1,scr(.05));

 /* ----- connector field ----- */
 const XC=289.1;R(-38.6,52,XC-.1,k.rbox(mm(27),mm(97),.012,.18,DARK,0));
 const pin=(c)=>{const g=new T.Group;g.add(k.cyl(.17,.03,SAT));add(g,k.cyl(.13,.16,DSIL),0,0,.03);add(g,k.ring(.135,.08,.012,M(c,.45,.1)),0,0,.19);add(g,k.cyl(.075,.01,HOLE),0,0,.192);add(g,k.cyl(.035,.006,DSIL),0,0,.2);return g};
 {const g=new T.Group;g.add(k.cyl(.2,.05,DSIL,{seg:6}));add(g,k.cyl(.16,.3,SIL),0,0,.04);for(const s of[-1,1]){const p=k.cyl(.026,.06,SIL,{seg:12});p.rotation.y=s*A/2;add(g,p,s*.15,0,.26)}add(g,k.cyl(.127,.01,HOLE),0,0,.335);add(g,k.ring(.1,.05,.012,WHT),0,0,.34);add(g,k.cyl(.022,.02,GOLD,{seg:12}),0,0,.34);R(rz(685),rh(553),XC,g);P('sdi',g,{zoom:6,az:.2})}
 P('vout',R(rz(692),rh(647),XC,pin('#d9b62a')),{zoom:6,az:.2});P('aout',R(rz(692),rh(722),XC,pin('#1c1d1f')),{zoom:6,az:.2});
 const vt=(t,q,y,s=.052)=>{const o=k.text(t,{h:s});o.rotation.z=A/2;R(rz(q),rh(y),XC+.4,o)};vt('SDI OUT',639,600);vt('VIDEO OUT',639,672,.045);vt('AUDIO OUT',650,752,.045);vt('HDMI OUT',639,865);vt('MULTI',642,972);vt('DC IN',752,962);
 {const g=new T.Group,t=rs([[-.25,-.1,.02],[.25,-.1,.02],[.25,.02,.03],[.2,.1,.04],[-.2,.1,.04],[-.25,.02,.03]]),t2=rs([[-.22,-.075,.02],[.22,-.075,.02],[.22,.015,.03],[.18,.075,.04],[-.18,.075,.04],[-.22,.015,.03]]);const h=new T.Group;h.add(k.ext(t,.05,SIL,.006));add(h,k.ext(t2,.004,HOLE,0),0,0,.051);add(h,k.box(.32,.026,.012,BLK),0,0,.053);h.rotation.z=A/2;g.add(h);for(const y of[.36,-.36])add(g,scr(.045),0,y,0);R(rz(680),rh(862),XC,g);P('hdmi',g,{zoom:6,az:.3})}
 {const g=new T.Group,q=rs([[-.13,-.045,.02],[.13,-.045,.02],[.1,.045,.03],[-.1,.045,.03]]),q2=rs([[-.11,-.03,.02],[.11,-.03,.02],[.085,.03,.02],[-.085,.03,.02]]);const h=new T.Group;h.add(k.ext(q,.04,SIL,.004));add(h,k.ext(q2,.004,HOLE,0),0,0,.041);add(h,k.box(.13,.012,.008,BLK),0,.006,.043);h.rotation.z=A/2;g.add(h);R(rz(667),rh(972),XC,g);P('usb',g,{zoom:6,az:.3})}
 {const g=new T.Group;g.add(k.frame(mm(6.4),mm(10),.04,.03,.03,SAT));add(g,k.rbox(mm(5.4),mm(9),.008,.02,HOLE,0));add(g,k.box(mm(2.6),mm(5),.05,LEV),0,mm(-.6),0);add(g,k.text('▸',{h:.05}),-mm(4.8),0,.03);R(rz(722),rh(962),XC,g);P('dcin',g,{zoom:6,az:.3})}
 for(const[q,y]of[[745,598],[745,798],[676,797],[676,920]])R(rz(q),rh(y),XC,scr(.05));
 /* three covers, hinged at the battery side */
 {const cv=(id,y0,y1,z0,z1,txt,hz)=>{const g=new T.Group,hg=k.group(g,X(XC),H((rh(y0)+rh(y1))/2),Z(hz)),l=new T.Group;hg.add(l);sc.add(g);const f=k.face(l,'rear'),w=mm(z0-z1),h=mm(rh(y0)-rh(y1))-.02,c=-Z((z0+z1)/2)+Z(hz);const cap=add(f,k.rbox(w,h,mm(5.6),.1,RUB,.05),c,0,mm(8));cap.position.z=mm(4.4);add(f,k.frame(w-.03,h-.03,mm(5),.06,.09,RUB),c,0,0);for(const[t,x,y,s]of txt){const o=k.text(t,{h:s||.075,color:'#6d7276'});o.rotation.z=A/2;add(f,o,x,y,mm(10)+.004)}P(id,g,{zoom:7,n:[1,.05,-.3],at:[X(XC+10),H((rh(y0)+rh(y1))/2),Z((z0+z1)/2)]});return[hg,f]};
  const hz=-22.4,[a,af]=cv('cov1',488,780,-23,-53.6,[['A/V OUT',.55,-.42]],hz);add(af,k.cyl(.26,.06,RUB,{top:.24}),.5,.52,mm(10));{const o=k.text('SDI\nOUT',{h:.07,color:'#6d7276'});o.rotation.z=A/2;add(af,o,.5,.52,mm(10)+.064)}doors.push(f=>a.rotation.y=-f*2.7);
  const[b]=cv('cov2',780,928,-23,-53.6,[['HDMI',.52,0,.09]],hz);doors.push(f=>b.rotation.y=-f*2.7);const[c]=cv('cov3',928,1036,-23,-53,[['MULTI',.24,0,.06],['DC IN',.74,0,.06]],hz);doors.push(f=>c.rotation.y=-f*2.7)}

 /* ----- grip side of the body: air vents, clamper ----- */
 const G1=(q,y,o,z=-55)=>Q(gx(q),gh(y),z,o);
 for(const[id,y]of[['vent',622],['vent2',827]]){const g=new T.Group;g.add(k.rbox(mm(27),mm(16),.012,.1,HOLE,0));g.add(k.frame(mm(28.4),mm(17.4),.045,.05,.12,SAT));for(let i=0;i<5;i++)add(g,k.box(mm(26),mm(1.5),.05,BODY),0,mm(-6.2+i*3.1),0);G1(346,y,g);if(id=='vent')P('vent',g,{zoom:7,at:[0,0,.05]});else P('vent2',g,{zoom:7,at:[0,0,.05]})}
 for(let i=0;i<5;i++){const b=k.box(mm(8.4),mm(1.6),.03,HOLE);b.rotation.z=.32;G1(424,602+i*10,b,-54.95)}
 {const g=new T.Group;add(g,k.rbox(mm(12),mm(28),.05,.04,SAT,.012),0,.02,0);for(const y of[.36,-.2]){const p=[];for(const[a,b]of[[-.17,.02],[-.17,.16],[-.12,.24],[.12,.24],[.17,.16],[.17,.06]])p.push([a,y,b]);const t=tube(p,.045,SAT);t.scale.y=1;const u=new T.Group;for(let i=-3;i<4;i++){const c=t.clone();c.position.y=i*.03;u.add(c)}g.add(u)}add(g,scr(.06),0,.09,.05);const lp=[[-.34,-.52,.06],[.34,-.52,.06],[.36,-.44,.06],[.34,-.36,.06],[-.34,-.36,.06],[-.36,-.44,.06]];g.add(tube(lp,.035,SAT,1));G1(322,722,g);P('clamper',g,{zoom:7,n:[.3,.1,1]})}
 /* ===== handle ===== */
 const HD=new T.Group;sc.add(HD);
 slab([[424,404,4],[470,404,20],[530,407,40],[640,409,20],[868,407,6],[878,470,20],[917,520,40],[922,604,4],[905,616,2],[512,616,2],[508,600,14],[430,492,14]],-13.4,13.4,BODY,.12,[[512,508,40],[508,480,20],[532,460,24],[840,458,30],[860,500,40],[846,596,20],[600,606,60],[566,604,40]],HD);
 tp([[122,24,3],[122,-24,3],[134,-23,14],[166,-13.6,30],[272,-13.6,4],[272,13.6,4],[166,13.6,30],[134,23,14]],166.6,171.2,BODY,.05,HD);
 {slab([[556,452,4],[576,470,20],[600,488,24],[640,495,24],[772,495,20],[806,478,30],[846,452,4]],-11.6,11.6,RUB,.1,null,HD);for(let i=0;i<14;i++){const c=k.cyl(mm(1.6),mm(23),BLK,{seg:16});add(HD,c,X(ox(590+i*14)),H(oh(494))+.03,Z(-11.5))}}
 slab([[498,615,6],[498,602,16],[540,602,20],[890,602,20],[920,612,4],[920,618,2],[498,618,2]],-15,15,SAT,.05,null,HD);
 P('handle',HD,{zoom:14,n:[0,.5,1],at:[X(200),H(169),Z(14)]});
 for(const q of[533,692])D(ux(q),0,171.2,scr(.05));
 /* zoom rocker and record button, turned to the operator behind the camcorder */
 {const g=new T.Group,s=rs([[-.3,0],[.3,0],[.3,.12,.03],[.1,.05,.1],[-.1,.05,.1],[-.3,.12,.03]]),e=k.ext(s,.22,LEV,.02);g.add(k.rbox(.28,.66,.02,.05,HOLE,0));g.add(k.frame(.33,.71,.04,.03,.06,SAT));e.rotation.set(A/2,A/2,0);e.position.set(-.11,0,.02);g.add(e);for(const[t,y]of[['T',.19],['W',-.19]])add(g,k.text(t,{h:.075,color:'#8d9296'}),0,y,.095);D(ux(435),uz(529),171.2,g);P('hzoom',g,{zoom:7});for(let i=0;i<5;i++)D(ux(411+i*8.4),uz(501),171.2,k.box(.19,.012,.006,LEV))}
 {const g=new T.Group;g.add(k.ring(.25,.17,.05,SAT));g.add(k.cyl(.16,.07,SAT,{top:.15}));add(g,k.cyl(.045,.008,M('#d8332f',.45,.1)),0,0,.07);D(ux(428),uz(584),171.2,g);P('hrec',g,{press:1,zoom:7});D(ux(396),uz(584),171.3,k.text('REC\nSTART/STOP',{h:.055}))}
 /* accessory shoe mount */
 {const g=new T.Group;g.add(k.rbox(mm(13),mm(19),.02,.1,DARK,.004));add(g,k.ring(.16,.1,.02,DSIL),0,0,.02);add(g,k.cyl(.1,.006,HOLE),0,0,.022);for(const[a,b]of[[-.16,.2],[.16,.2],[-.16,-.22],[.16,-.22],[0,.26]])add(g,k.cyl(.035,.008,HOLE,{seg:16}),a,b,.02);D(234,0,171.2,g);P('accshoe',g,{zoom:7})}
 /* strap hooks */
 {const g=new T.Group,p=[[X(126),H(168),Z(22)],[X(131),H(170.4),Z(27.6)],[X(144),H(170.4),Z(25.4)],[X(147),H(168),Z(19)]];g.add(tube(p,.05,SAT));sc.add(g);P('hook1',g,{zoom:7,n:[.1,1,.6],at:[X(137),H(170),Z(27)]});const h=new T.Group,x=gx(350);h.add(tube([[X(x-9),H(114),Z(-14)],[X(x-8),H(115),Z(-21)],[X(x+8),H(115),Z(-21)],[X(x+9),H(114),Z(-14)]],.05,SAT));add(h,k.rbox(mm(20),mm(7),mm(2),.03,DARK,.01),X(x),H(114),Z(-14.6));sc.add(h);P('hook2',h,{zoom:7,n:[0,.4,-1],at:[X(x),H(115),Z(-21)]})}

 /* ===== head: arm across the top with microphone, XLR and screen ===== */
 const HE=new T.Group;sc.add(HE);const hf=k.face(HE,'front',0,0,0);
 fr([[-61.6,157,3],[-46.6,165,2],[56,165,1],[56,178,2],[70,178.4,4],[72.6,174,4],[72.6,163,10],[65,151.6,12],[32,146,20],[-11,132,10],[-46,121.4,3],[-50,121.6,3]],72,125,BODY,.07,hf);
 fr([[-44,130,4],[-44,164],[46,164],[46,152,6],[20,146,10],[-10,134,10],[-36,127,4]],62,73,DARK,.03,hf);
 /* microphone block with the Multi Interface Shoe on top */
 {const oc=(w,h,c=8)=>rs([[-w,-h,c*.8],[w,-h,c*.8],[w,h,c*.6],[-w,h,c*.6]].map(([z,y,r])=>[Z(z),H(164.4+y),r/30])),g=new T.Group,f=k.face(g,'front',0,0,0);sc.add(g);
  add(f,k.ext(oc(28.4,15.6),mm(35),BODY,.12),0,0,-X(70));add(f,k.ext(oc(27.4,14.6),mm(4.6),SAT,.1),0,0,-X(36));
  add(f,k.rbox(mm(51),mm(16),mm(2.6),.16,DARK,.05),0,H(161),-X(31.6));for(let i=0;i<34;i++)for(let j=0;j<9;j++)add(f,k.cyl(.013,.006,HOLE,{seg:8}),mm(-23.4+i*1.42+(j%2)*.7),H(161)+mm(-5.4+j*1.36),-X(28.95));
  slab([[118,362,3],[124,355,6],[196,355,6],[204,362,3],[236,364,3],[236,372],[118,372]],-15,15,BODY,.05,null,g);P('intmic',g,{zoom:8,n:[-1,.15,.3],at:[X(29),H(161),0]});
  P('irsensor',F(-21.4,174.4,31.2,k.rbox(.12,.1,.02,.02,M('#120b0d',.12,.4),.004)),{zoom:7});P('reclamp',F(0,173.4,31,k.cyl(.03,.02,k.mat('#c8453a',{emissive:'#6a1510',emissiveIntensity:.5}))),{zoom:7});
  P('nightshot',F(21.4,174.4,31.2,k.rbox(.12,.1,.02,.02,M('#160c0e',.14,.4),.004)),{zoom:7})}
 {const g=new T.Group,w=mm(18.6);g.add(k.rbox(mm(23),mm(22),.03,.03,DARK,.01));add(g,k.box(w,mm(20),.012,DSIL),0,0,.03);for(const s of[-1,1]){add(g,k.box(mm(2.2),mm(20),.16,SAT),s*(w/2+mm(1)),0,0);add(g,k.box(mm(4.2),mm(20),.03,SIL),s*(w/2-mm(1)),0,.14)}add(g,k.box(w,mm(2),.1,SAT),0,-mm(10),0);add(g,k.box(w,.05,.1,SAT),0,mm(10),0);for(let i=-4;i<5;i++)add(g,k.box(.022,.09,.004,GOLD),i*.045,mm(6),.043);add(g,k.ring(.1,.07,.03,SIL),0,0,.04);D(46.6,0,185.6,g);P('mishoe',g,{zoom:7});add(g,scr(.05),0,-mm(14.4),0)}
 /* operating surface under the screen */
 const T0=165.06;D(98,6,T0,k.rbox(mm(92),mm(50),.012,.04,SAT,0));
 {const g=new T.Group;for(let i=0;i<4;i++){const a0=i*A/2+A/4+.16,a1=(i+1)*A/2+A/4-.16,s=new T.Shape;s.absarc(0,0,.34,a0,a1,false);s.absarc(0,0,.21,a1-.06,a0+.06,true);s.closePath();g.add(k.ext(s,.05,SAT,.015))}g.add(k.ring(.365,.345,.02,BLK));g.add(k.cyl(.15,.06,SAT,{top:.14}));add(g,k.text('SET',{h:.05}),0,0,.062);for(const[t,x,y]of[['▲',0,.275],['▼',0,-.275],['◀',-.275,0],['▶',.275,0]])add(g,k.text(t,{h:.045}),x,y,.07);D(92,0,T0,g);P('dpad',g,{press:1,zoom:7})}
 for(const[id,z,t]of[['menu',16.5,'MENU'],['thumb',-16.5,'THUMBNAIL']]){const g=new T.Group;g.add(k.frame(.37,.25,.03,.025,.12,BLK));g.add(k.rbox(.32,.2,.06,.1,SAT,.015));D(105,z,T0,g);P(id,g,{press:1,zoom:7});D(100,z,T0+.4,k.text(t,{h:.06}))}
 for(const[x,z]of[[74,-37],[115,-37],[118.6,16],[118.6,-16]])D(x,z,T0+.2,scr(.05));
 /* screen: turns over about the hinge at the operator's side */
 {const w=new T.Group;sc.add(w);const hg=k.group(w,X(95),H(171.4),Z(60.7)),g=new T.Group;hg.add(g);const f=k.face(g,'top');
  add(f,k.rbox(mm(53),mm(93),mm(11),.09,BODY,.06),0,mm(57.2),-mm(4.2));add(g,k.rbox(mm(49),mm(9),mm(16),.05,DARK,.03),0,0,-mm(10));for(let i=-2;i<3;i++)add(f,k.rbox(mm(.8),mm(12),.02,.01,BLK,0),mm(i*5),mm(7),mm(6.6));
  const c=k.cyl(mm(6.2),mm(27),SAT);c.rotation.y=A/2;add(g,c,-mm(13.5),0,0);
  const b=k.face(g,'bottom');add(b,k.rbox(mm(49),mm(88),.012,.05,GLOSS,.002),0,-mm(57.6),mm(4.3));const S=new T.Group;add(S,k.rbox(mm(43.6),mm(77.5),.004,.01,M('#0d0f12',.6,0),0),0,0,0);add(b,S,0,-mm(57.6),mm(4.3)+.014);add(f,k.rbox(mm(4),mm(12),.02,.03,BLK,0),mm(26.4),mm(56),mm(3));
  P('lcd',w,{zoom:12,n:[0,1,.2],at:[X(95),H(178.4),0]});doors.push(f=>hg.rotation.x=f*A)}

 /* INPUT1 and INPUT2 on the grip side */
 {const a=[-61.6,157],b=[-50,121.6],dz=b[0]-a[0],dh=b[1]-a[1],l=Math.hypot(dz,dh),n=[0,-dz/l,dh/l],pl=plane([X(93.6),H(133),Z(a[0]+dz*(157-133)/35.4)-mm(.9)],[-1,0,0],n),at=(x,h,o,u=0)=>add(pl,o,-(x-93.6)/30,(h-133)/30/(-dh/l),u);
  at(93.6,137.6,k.rbox(mm(50),mm(34),.03,.12,SAT,.01));for(const[c,x]of[[2,gx(930)],[1,gx(848)]]){const g=new T.Group;g.add(k.ring(.4,.34,.06,SIL));g.add(k.cyl(.34,.02,BLK));g.add(k.cyl(.28,.05,SAT));for(const[p,q]of[[-.12,.03],[.12,.03],[0,-.12]])add(g,k.cyl(.032,.006,HOLE,{seg:18}),p,q,.05);const t=new T.Group;add(t,k.rbox(.3,.16,.08,.07,SIL,.02),0,.46,0);g.add(t);at(x,133,g,.03);P('input'+c,g,{zoom:7});at(x,gh(511)+.4,k.text('INPUT'+c,{h:.058}),.034);
   const hg=k.group(g,0,-.4,.03),L1=new T.Group;hg.add(L1);add(L1,k.cyl(.385,.08,RUB,{seg:48}),0,.4,.03);add(L1,k.ring(.26,.2,.02,RUB),0,.4,.11);add(L1,k.rbox(.16,.14,.05,.04,RUB,.01),0,0,.02);doors.push(f=>hg.rotation.x=f*2.4)}
  for(const[x,y]of[[gx(817),433],[gx(899),433],[gx(964),495]])at(x,gh(y),scr(.05),.03)}
 /* cable holder: three spring hooks under the XLR box */
 {const g=new T.Group,f=k.face(g,'rear');sc.add(g);add(f,k.box(mm(16),mm(1.8),mm(14),SAT),-Z(-42),H(121.6),X(97));for(const[z,s]of[[-36,-1],[-40.4,-1],[-46.6,1]]){const q=rs([[-.02,0],[.02,0],[.07,-.17,.03],[.03,-.3],[.0,-.29],[.03,-.18,.03],[-.02,-.06]]);const e=k.ext(q,mm(11),SAT,.004);const w=new T.Group;w.add(e);w.scale.x=s;add(f,w,-Z(z),H(121),X(100.5))}P('cablehold',g,{zoom:7,n:[.5,-.25,-1],at:[X(106),H(116.5),Z(-46)]})}
 /* microphone holder with its clamp */
 {const C=[-79.6,175.4],h0=[-50.6,174.4],R=17,ri=12.6,V=(q,t)=>[-Z(C[0])+mm(q)*Math.cos(t),H(C[1])+mm(q)*Math.sin(t)],x0=79,x1=119,g=new T.Group,cl=new T.Group;for(const w of[g,cl])w.add(k.face(null,'rear',0,0,0));sc.add(g,cl);const G0=g.children[0],G1=cl.children[0];
  const arc=(ro,rn,a,b,m,xa,xb,par)=>{const p=[],q=[];for(let i=0;i<=30;i++){p.push(V(ro,a+(b-a)*i/30));q.push(V(rn,b-(b-a)*i/30))}add(par,k.ext(new T.Shape([...p,...q].map(([x,y])=>new T.Vector2(x,y))),mm(xb-xa),m,.015),0,0,X(xa))};
  arc(R-1.2,ri,A,2*A,BODY,x0,x1,G0);arc(R-1.2,ri,0,A,BODY,x0,x1,G0);const hp=[-Z(h0[0]),H(h0[1])],e=V(R-1.2,2.0);
  add(G0,k.ext(rs([[hp[0]-.02,hp[1]+.1,.05],[e[0],e[1],.05],V(R-1.2,1.75),V(ri+.6,1.9),V(ri+.6,2.6),V(ri+.6,3.05),[hp[0]-.02,hp[1]-.02]]),mm(x1-x0),BODY,.02),0,0,X(x0));
  add(G0,k.ext(rs([[hp[0]+.02,hp[1]-.04],V(ri+.6,3.2),V(ri+.6,3.8),V(R-1.2,4.1),[-Z(-61),H(157.4)],[-Z(-47),H(164.6)]]),mm(x1-x0-4),SAT,.02),0,0,X(x0+2));add(G0,k.cyl(.06,mm(x1-x0+1),DSIL,{seg:16}),hp[0],hp[1]+.02,X(x0-.5));
  for(const t of[.75,2.36,3.93,5.5]){const p=V(ri-.6,t);for(const x of[x0+2,x1-11]){const b=k.rbox(.18,.13,mm(9),.04,RUB,.01);b.rotation.z=t-A/2;add(G0,b,p[0],p[1],X(x))}}
  P('micholder',g,{zoom:9,n:[.6,.8,-.2],at:[X(108),H(190),Z(-72)]});arc(R+.8,R-1.4,-1.15,1.2,SAT,91,107,G1);arc(R+2.4,R,-1.3,-.6,LEV,93,105,G1);P('micclamp',cl,{zoom:8,n:[0,.1,-1],at:[X(99),H(175),Z(-97.4)]})}

 /* ===== viewfinder and eyecup ===== */
 const VC=155.4,VZ=0;
 {const g=new T.Group;sc.add(g);const sup=(x,a,b,p,c=VC)=>({x:X(x),pts:Array.from({length:48},(_,i)=>{const t=i/48*2*A,q=v=>Math.sign(v)*Math.abs(v)**(2/p);return[H(c+b*q(Math.sin(t))),Z(a*q(Math.cos(t)))]})});
  g.add(k.loft([sup(273,13.6,13,6,157.6),sup(277,13.8,14,6,156.6),sup(290,16,15,4.4,155.4),sup(300,18.6,15.4,3.6),sup(308,19.4,15.4,3.4),sup(325,19.4,15.6,3.4)],BODY));g.add(k.loft([sup(325,20,16,3.2),sup(326,21.4,17.2,3),sup(330,21.4,17.2,3)],RUB));
  const f=k.face(g,'rear',X(332),H(VC-.5),0);add(f,k.rbox(mm(33),mm(23),.03,.3,DARK,.01),0,0,-.02);add(f,k.frame(mm(35),mm(25),.09,.06,.32,RUB),0,0,-.03);add(f,k.frame(mm(15.4),mm(11.6),.03,.04,.04,SAT),mm(-1),0,.012);add(f,k.rbox(mm(12.6),mm(8.8),.014,.02,GLOSS,0),mm(-1),0,.012);add(f,k.rbox(mm(10.4),mm(6.4),.004,.01,M('#13294a',.12,.4),0),mm(-1),0,.028);P('vf',g,{zoom:9,n:[.3,.3,1],at:[X(306),H(VC+4),Z(19.4)]});P('eye',add(f,k.rbox(mm(4.6),mm(8.4),.02,.07,M('#050608',.12,.4),.006),-mm(12.4),0,.012),{zoom:7,n:[0,0,1]})}
 {const b=new T.Group;b.add(k.frame(.24,.17,.03,.025,.08,BLK));b.add(k.rbox(.19,.12,.05,.06,SAT,.012));L(ox(1030),oh(453),19.4,b);P('asg6',b,{press:1,zoom:7});L(ox(1031),oh(438),19.5,k.text('VF/LCD PANEL',{h:.05}));L(ox(1016),oh(460),19.5,k.text('6',{h:.07}))}
 {const g=new T.Group;g.add(k.rbox(mm(27),mm(9),.05,.14,SAT,.02));const w=k.wheel(.17,.13,{m:LEV});w.rotation.z=A/2;w.position.set(-mm(11),0,-.06);g.add(w);g.userData.turn=w.userData.turn;Q(311,gh(425),-19.4,g);P('diopter',g,{turn:1,zoom:8,n:[.7,.1,1],at:[-mm(11),0,.1]})}
 {const g=new T.Group;sc.add(g);const n=80,xs=[[48,337],[40,337.4],[17,340],[-11,346],[-34,356],[-50,366.4],[-58,370.4]],xz=z=>{for(let i=0;i<6;i++){const[a,x]=xs[i],[b,y]=xs[i+1];if(z<=a&&z>=b)return x+(y-x)*(a-z)/(a-b)}return z>0?337:370.4},
   Rr=(fx,az,ah,p,q,e=0)=>Array.from({length:n},(_,i)=>{const t=i/n*2*A,c=Math.cos(t),s=Math.sin(t),f=v=>Math.sign(v)*Math.abs(v)**(2/p),z=q+az*f(c);return[X(fx(z)),H(VC+ah*f(s)*(1-e*f(c))),Z(z)]}),b=322,at=t=>z=>b+4+(xz(z)-b-4)*t;
  const L1=[Rr(()=>b,20,16,3.2,0),Rr(()=>b,24,19,3,0),Rr(()=>b+4,24.6,19.6,2.8,0),Rr(at(.34),33,26,2.4,-1,.03),Rr(at(.72),43.6,32.4,2.15,-3,.07),Rr(xz,51,35.4,2.05,-5.4,.1),Rr(z=>xz(z)-.6,49.6,34.2,2.05,-5.4,.1),Rr(at(.62),38,27,2.2,-2.4,.06),Rr(at(.3),25,18,2.8,-.6),Rr(()=>b+7,19,14.6,3.2,0)];
  const pos=[],idx=[];L1.forEach(r=>r.forEach(p=>pos.push(...p)));for(let r=0;r<L1.length-1;r++)for(let i=0;i<n;i++){const a=r*n+i,c=r*n+(i+1)%n;idx.push(a,c,a+n,c,c+n,a+n)}g.add(mesh(pos,idx,RUB));P('eyecup',g,{zoom:11,n:[.3,.1,-1],at:[X(350),H(VC),Z(-46)]})}

 /* ===== grip housing ===== */
 const GR=skin([[86,[[-38,32],[-50,32],[-54,34],[-57,40],[-60,50],[-60,60],[-58,68],[-55,73],[-50,76],[-38,77]]],[90,[[-38,31],[-51,31],[-55,33],[-59,39],[-62,50],[-62,61],[-60,69],[-56,75],[-51,78],[-38,79]]],[120,[[-38,32],[-54,34],[-59,37],[-63.6,42],[-67.6,52],[-68,64],[-65,74],[-60,81],[-53,86],[-38,89]]],[150,[[-38,34],[-56,37],[-64,42],[-71,44],[-77,53],[-78.6,67],[-74,77],[-65,87],[-56,92],[-38,94]]],[178,[[-38,37],[-58,41],[-67,47],[-78,46.4],[-86,54],[-89.6,70],[-82.6,80.4],[-70,91],[-58,96.6],[-38,98]]],[194,[[-38,39],[-57,42],[-65,49],[-77,48],[-88,55],[-92,72],[-84,82],[-71,92],[-58,98],[-38,99]]],[198,[[-38,40],[-56.6,43],[-65,50],[-76.6,49],[-87,56],[-91,72],[-83,81],[-70.4,91],[-57.6,97],[-38,98]]]],SAT,120,110);
 const GB=(z,h,o,up=0)=>{on([GR],[262,h,z],[-1,0,0],[0,0,-1],o,up,[1,0,0]);return o},GT=(x,z,o,ax=[0,0,-1])=>{on(GR,[x,170,z],[0,-1,0],ax,o);return o},GS=(x,h,o)=>{on(GR,[x,h,-160],[0,0,1],[-1,0,0],o);return o};
 P('nmark',GS(gx(823),gh(693),(()=>{const g=new T.Group;add(g,k.rbox(.14,.14,.02,.02,WHT,0));add(g,k.text('N',{h:.1,color:'#17191b',w:800}),0,0,.024);return g})()),{zoom:7});
 const kx=q=>185.65+(q-585)/3.25,kz=q=>(550-q)/3.25;
 {const g=new T.Group,s=rs([[-.56,0,.03],[-.56,.14,.06],[-.4,.17,.08],[-.13,.05,.2],[.13,.05,.2],[.4,.17,.08],[.56,.14,.06],[.56,0,.03]]),e=k.ext(s,.24,LEV,.03);g.add(k.rbox(.34,1.2,.02,.1,HOLE,0));g.add(k.frame(.4,1.26,.035,.03,.12,SAT));e.rotation.set(A/2,A/2,0);e.position.set(-.12,0,.02);g.add(e);for(const s1 of[-1,1])for(let i=0;i<3;i++)add(g,k.box(.2,.014,.012,BLK),0,s1*(.4+i*.05),.18);for(const[t,y]of[['T',.22],['W',-.22]])add(g,k.text(t,{h:.09,color:'#8d9296'}),0,y,.13);GT(kx(475),kz(730),g);P('zoomlever',g,{zoom:8,n:[1.1,0,1]})}
 {const g=new T.Group;g.add(k.frame(.2,.36,.03,.025,.1,BLK));g.add(k.rbox(.14,.3,.06,.07,SAT,.015));GT(kx(562),kz(692),g);P('asg4',g,{press:1,zoom:7});const t=k.text('LAST SCENE',{h:.045});GT(kx(562),kz(677),t,[-1,0,0]);GT(kx(540),kz(700),k.text('4',{h:.07}))}
 {const g=rb(.115);GT(kx(571),kz(734),g);P('asg5',g,{press:1,zoom:7});const t=k.text('FOCUS MAG',{h:.045});GT(kx(571),kz(714),t,[-1,0,0]);GT(kx(553),kz(746),k.text('5',{h:.07}))}
 {const g=new T.Group;g.add(k.ring(.27,.19,.05,SAT));g.add(k.cyl(.18,.05,SAT,{top:.165}));add(g,k.cyl(.04,.008,M('#d8332f',.45,.1)),0,0,.05);GB(rz(832),rh(642),g);P('startstop',g,{press:1,zoom:7,n:[.7,0,1]});GB(rz(832),rh(590),k.text('START/STOP',{h:.062}));GB(rz(822),rh(560),k.text('POWER/\nCHG',{h:.055}));P('lamp',GB(rz(845),rh(566),k.cyl(.022,.012,k.mat('#4fd06a',{emissive:'#1f8a3a',emissiveIntensity:.8}))),{zoom:7})}

 /* ===== grip belt ===== */
 {const strip=(P0,w,th,m,v0,n=70)=>{const c=new T.CatmullRomCurve3(P0.map(p=>new T.Vector3(X(p[0]),H(p[1]),Z(p[2]))),false,'catmullrom',.5),v=new T.Vector3(...v0).normalize(),pos=[],idx=[];for(let i=0;i<=n;i++){const t=i/n,p=c.getPointAt(t),g=c.getTangentAt(t),u=v.clone().addScaledVector(g,-v.dot(g)).normalize(),o=u.clone().cross(g).normalize(),W=typeof w=='function'?w(t):w;for(const[a,b]of[[-.5,-.6],[-.5,.6],[-.46,1],[.46,1],[.5,.6],[.5,-.6]]){const r=p.clone().addScaledVector(u,a*mm(W)).addScaledVector(o,b*th/2);pos.push(r.x,r.y,r.z)}}for(let i=0;i<n;i++)for(let j=0;j<6;j++){const a=i*6+j,b=i*6+(j+1)%6;idx.push(a,a+6,b,b,a+6,b+6)}for(const s of[0,n*6])for(let j=1;j<5;j++)idx.push(s,s+j,s+j+1);const o=mesh([...pos],[...idx],m);o.geometry=o.geometry.toNonIndexed();o.geometry.computeVertexNormals();return o},g=new T.Group,V0=[-.12,.83,-.5];
  g.add(strip([[204,52,-56],[207,46,-72],[200,39,-86],[172,34,-94],[142,29,-88],[114,23,-76],[97,18.4,-65],[90,22,-60],[87,32,-53]],18,.05,RUB,V0));
  const cp=[[203,41,-84],[194,38,-90],[172,34,-95],[142,29,-89],[114,23,-77],[98,18.6,-66]],E=(t,a)=>Math.min(1,a+Math.sqrt(Math.max(0,1-(2*t-1)**2))*.5);g.add(strip(cp,t=>(62-t*20)*E(t,.6),.13,RUB,V0));g.add(strip([[190,38,-92.6],[172,34,-97],[142,29,-91],[114,23,-79]],t=>(54-t*17)*E(t,.72),.14,SAT,V0));
  sc.add(g);P('belt',g,{zoom:11,n:[0,.1,-1],at:[X(150),H(30),Z(-95)]});
  for(const[id,p,s]of[['belt1',[204.6,49,-62],.37],['belt2',[90,22,-60],.37]]){const w=new T.Group,a=[];const pl=plane([X(p[0]),H(p[1]),Z(p[2])],[0,.86,-.5],[id=='belt1'?.9:-.9,0,-.45]);for(const[u,v]of[[-1,-.35],[1,-.35],[1,.35],[-1,.35]])a.push([u*s,v*s*.8,.02]);pl.add(tube(a,.03,DSIL,1));sc.updateMatrixWorld(true);const e=pl.localToWorld(new T.Vector3(s,0,.02)).toArray();w.attach(pl);sc.add(w);P(id,w,{zoom:7,n:[id=='belt1'?1:-1,.5,-1],at:e})}}

 /* ===== underside, from the drawing on p. 12 ===== */
 const BU=k.face(null,'bottom',0,0,0),Ub=(x,z,h,o)=>add(BU,o,X(x),Z(z),-H(h));
 {const g=new T.Group;g.add(k.rbox(mm(46),mm(34),.014,.06,DARK,.004));for(const[x,r]of[[-.42,.158],[.36,.105]]){add(g,k.ring(r*1.35,r,.012,DSIL),x,0,.014);add(g,k.cyl(r,.006,HOLE),x,0,.014)}add(g,k.cyl(.06,.008,HOLE),0,0,.014);for(const x of[-1,1])for(const y of[-1,1])add(g,scr(.05),x*.64,y*.44,.014);Ub(186,0,.8,g);P('tripod',g,{zoom:7,n:[0,0,1]})}
 build.set=f=>doors.forEach(d=>d(f));
}
const url='https://www.adorama.com/col/productManuals/SOPXWZ150.pdf',img=n=>'https://www.adorama.com/images/xlarge/'+n+'.jpg';
Guide({title:'Sony PXW-Z150',maker:'Sony',intro:'A handheld 4K camcorder with a 12x zoom lens and a 1.0-inch sensor. Click any part to see what it does.',example:'gain',
 manual:{name:'PXW-Z150 Operating Guide (PDF)',url,date:'Sony, 2016, document 4-586-803-11(1)',note:'Hosted by the dealer Adorama. The product pictures there and on Sony\'s Japanese site were used only to check the shape of the 3D model.'},
 door:{open:'Open the screen and covers',close:'Close the screen and covers',set:f=>build.set?.(f)},
 groups:[{id:'side',n:'Operator\'s side',zoom:8},{id:'lens',n:'Lens',zoom:9},{id:'sound',n:'Sound',zoom:8},{id:'top',n:'Handle and screen',zoom:9},{id:'under',n:'Under the screen',zoom:7,open:1},{id:'rear',n:'Rear and viewfinder',zoom:8,open:0},{id:'cards',n:'Memory cards',zoom:6,open:1},{id:'conn',n:'Connectors',zoom:7,open:1},{id:'covers',n:'Connector covers',zoom:8,open:0},{id:'grip',n:'Grip side and underside',zoom:9},{id:'front',n:'Front',zoom:8}],
 views:{three:{n:'Overview',az:-38,el:16,d:24,t:[0,0,0]},side:{n:'Operator\'s side',az:0,el:3,d:22,t:[0,0,0]},front:{n:'Front',az:-90,el:3,d:20,t:[-4,0,0]},rear:{n:'Rear',az:90,el:4,d:20,t:[4,0,0]},right:{n:'Grip side',az:180,el:5,d:22,t:[0,0,0]},top:{n:'Top',az:0,el:80,d:24},under:{n:'Underside',az:0,el:-70,d:24}},
 center:[0,0,0],floor:-3.15,dist:25,controls,build,start:{n:'Pick a control',what:'Drag to turn the camcorder. Click a button, switch or connector to read what it does, or start with the buttons below the model.'},
 tasks:[
 {n:'Make the picture brighter or darker with gain',say:'raise gain, lower gain, less gain, more gain, iso, too dark, noisy, versterking',steps:['Press FULL AUTO until its lamp is off.','Press GAIN. The value is highlighted.','Turn the manual lever.','Press GAIN again to go back to automatic.'],c:['fullauto','gain','lever'],go:'act:gain',p:41},
 {n:'Limit automatic gain',say:'agc limit, too much noise, grainy, ruis',steps:['Open CAMERA SET > AGC LIMIT and choose the highest gain you accept.'],c:['menu'],go:G('AGC LIMIT'),p:99},
 {n:'Set the white balance with a white card',say:'awb, colours look wrong, colour temperature, witbalans',steps:['Press FULL AUTO until its lamp is off.','Press WHT BAL and choose A or B with the manual lever.','Fill the picture with white paper in the same light as your subject.','Press ASSIGN1/WB SET.'],c:['fullauto','wb','lever','asg1'],go:G('WB SET'),p:44},
 {n:'Darken a bright scene with the ND filter',say:'too bright, overexposed, neutral density, te licht',steps:['Move the ND FILTER switch to 1, 2 or 3. They let through about 1/4, 1/16 and 1/64 of the light.','Set it back to CLEAR when it gets darker.'],c:['nd'],p:42},
 {n:'Set the iris by hand',say:'aperture, depth of field, diafragma',steps:['Press FULL AUTO until its lamp is off.','Press IRIS AUTO/MAN.','Turn the iris ring on the lens. A lower F value gives a brighter picture.'],c:['fullauto','iris','irisring'],go:'act:iris',p:[40,41]},
 {n:'Change the shutter speed',say:'motion blur, flicker, banding, sluitertijd',steps:['Press FULL AUTO until its lamp is off.','Press SHUTTER. The value is highlighted.','Turn the manual lever.'],c:['fullauto','shutter','lever'],go:'act:shutter',p:[41,42]},
 {n:'Focus by hand',say:'manual focus, blurry, not sharp, scherpstellen',steps:['Press FOCUS AUTO/MAN.','Turn the focus ring.','Press ASSIGN5/FOCUS MAG to enlarge the picture while you focus.'],c:['focus','focusring','asg5'],go:'act:af',p:[34,35]},
 {n:'Record in slow motion',say:'slow motion, high frame rate, s&q, vertraagd',steps:['Turn FULL AUTO off.','Set the format and the frame rate under CAMERA SET > S&Q MOTION.','Press ASSIGN3/S&Q.','Press START/STOP. No sound is recorded.'],c:['fullauto','menu','asg3','startstop'],go:G('S&Q MOTION','REC MEDIA'),p:[60,61]},
 {n:'Film in the dark',say:'night shot, infrared, night vision, donker',steps:['Turn FULL AUTO on.','Give NIGHTSHOT to an ASSIGN button.','Press that button. Press it again to stop.'],c:['fullauto','nightshot'],go:G('ASSIGN BUTTON'),p:49},
 {n:'Set the sound level by hand',say:'audio too loud, too quiet, volume, geluid',steps:['Set the AUTO/MAN switch of the channel to MAN.','Turn its AUDIO LEVEL dial.','With the internal microphone on both channels, use the CH-1 controls for both.'],c:['am1','lvl1','am2','lvl2'],go:G('AUDIO LIMIT'),p:47},
 {n:'Connect a microphone that needs 48 V',say:'phantom power, xlr mic, fantoomvoeding',steps:['Check that the microphone is made for 48 V.','Plug it into INPUT1 or INPUT2.','Set the switch of that input to MIC+48V.','Set the CH-1 and CH-2 switches to EXT.'],c:['input1','in1','ch1','ch2'],go:G('XLR SET','INPUT CH SELECT'),p:46},
 {n:'Send the picture to a monitor',say:'sdi out, hdmi out, external monitor, no picture on tv',steps:['Connect the monitor to SDI OUT, HDMI OUT or VIDEO OUT.','Choose the same jack under VIDEO OUT > OUTPUT SELECT.'],c:['sdi','hdmi','vout'],go:G('VIDEO OUT','OUTPUT SELECT: OUTPUT SELECT'),p:[70,71]},
 {n:'Format a card',say:'erase card, empty card, wipe, kaart wissen',steps:['Connect the AC adaptor.','Open OTHERS > MEDIA FORMAT.','Choose the card and confirm. This erases everything on it, also protected movies.'],c:['menu','slota','slotb'],go:G('MEDIA FORMAT'),p:96}],
 menus:{frame:'menu.html',title:'Screen and menus',intro:'A working copy of the camcorder screen and menus, so you can practise before you touch a real one. It has all 92 pages of the menu with their choices, and the factory values where Sony gives them.',tabs},
 modelNote:'The manual gives the outside size but no dimension drawing. The shape is measured from Sony\'s square-on pictures and scaled to that size. The underside follows the drawing on page 12. No maker logos are shown.',
 unsure:['The curve of the grip and the belt. The pictures show them only from the outside.','How deep the battery space and the card slots are.','Which spot on the front is the remote sensor and which is the NIGHTSHOT light. The manual points at the front of the microphone block with lines close together.','How far the covers open, and the inside of the lens hood with its two flaps.','The contacts inside the shoe and the connectors.','The underside. The manual shows only a part of it, with the two tripod holes.'],
 gaps:['The manual describes the shooting, thumbnail and playback screens with drawings. It does not draw the menu. The simulator shows that as a plain list with the names and choices from the manual.','Where the manual gives no factory value or step size, the simulator leaves it out. It also gives no list of the shutter speeds.','The manual lists a speaker but does not show where it is.','The wireless remote RMT-845 is not on the model. Its buttons are in the list below the screen.','The model shows the screen closed or fully open, and the large eyecup in the direction of Sony\'s pictures.'],
 sources:[...[['three-quarter front','pxwz150'],['front','pxwz150_4'],['rear with open covers','pxwz150_5'],['three-quarter rear, screen open','pxwz150_6'],['three-quarter rear','pxwz150_7'],['grip side','pxwz150_8'],['operator\'s side','pxwz150_9'],['top, screen open','pxwz150_10'],['top','pxwz150_11']].map(([n,i])=>({n:'Sony product picture, '+n+' (hosted by Adorama)',url:img(i)})),{n:'Sony product picture, HXR-NX100 from above (same body, hosted by Adorama)',url:img('hxrnx100_8')},{n:'Sony Japan, close-up of the lens rings',url:'https://www.sony.jp/products/picture/PXW-Z150_003.jpg'},{n:'Sony Japan, close-up of the connectors',url:'https://www.sony.jp/products/picture/PXW-Z150_008.jpg'},{n:'Sony Japan, close-up of the controls of the HXR-NX100 (same body)',url:'https://www.sony.jp/products/picture/HXR-NX100_004.jpg'}]});
}

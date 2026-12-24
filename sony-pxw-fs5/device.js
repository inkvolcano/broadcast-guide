/* Sony PXW-FS5. Source: PXW-FS5/FS5M2/FS5M2K Operating Guide 4-581-849-13(1), Sony. Printed page = PDF page. */
{
/* link to a menu setting by its names, so it keeps working when menus.js is made again */
const G=(t,n)=>{for(const m in MENU)for(const p of MENU[m])if(p.t==t){const i=n?p.i.findIndex(i=>i.n==n):0;if(i<0)throw Error('No item '+n);return t+'|'+i}throw Error('No menu page '+t)};
const AS=n=>G('ASSIGN BUTTON','ASSIGN'+n),ASG='You can give it another job with SYSTEM > ASSIGN BUTTON.',FA='Turn FULL AUTO off first.';
const controls=[
/* control side, front */
{id:'nd',n:'ND FILTER dial',label:'ND FILTER',g:'side',what:'Puts a grey filter in front of the sensor when the scene is too bright.',pos:[['CLEAR','No filter'],['1','1/4 of the light'],['2','1/16 of the light'],['3','1/64 of the light']],use:'These are the factory values for PRESET. You can change them in the menu. In VARIABLE, positions 1, 2 and 3 all do the same. Turning the dial while you record may spoil the picture or the sound.',p:[7,53],k:'neutral density overexposed too bright',go:G('ND FILTER','PRESET1'),try:[['Turn it','nd']]},
{id:'ndsw',n:'PRESET/VARIABLE switch',label:'PRESET / VARIABLE',g:'side',what:'Chooses how the ND filter works.',pos:[['PRESET','Fixed steps with the ND FILTER dial'],['VARIABLE','Any value from 1/4 to 1/128 with the ND/IRIS dial']],p:[7,53],k:'neutral density electronic',go:G('ND FILTER','AUTO ND FILTER'),try:[['Move it','ndvar']]},
{id:'ndiris',n:'ND/IRIS switch',label:'ND / IRIS',g:'side',what:'Chooses what the dial next to it changes.',pos:[['ND','Density of the ND filter, with PRESET/VARIABLE at VARIABLE'],['IRIS','Iris, when automatic iris is off']],p:[7,50,53],k:'aperture neutral density'},
{id:'dial',n:'ND/IRIS dial',g:'side',what:'Sets the ND filter or the iris, whichever the ND/IRIS switch points to.',use:'You can reverse its direction in the menu.',p:[7,50,53],k:'wheel aperture brighter darker depth of field',go:G('ND/IRIS DIAL DIRECTION')},
{id:'asg3',n:'ASSIGN3/STATUS button',label:'STATUS',g:'side',what:'Shows the settings of the sound, outputs, buttons and camera, and the state of the cards and the battery.',use:'Turn the SEL/SET dial to go to the next page. '+ASG,p:[7,85,123],k:'battery remaining card space user button info',go:AS(3),try:[['Press it','status']]},
{id:'iris',n:'IRIS button',label:'IRIS',g:'side',what:'Switches between automatic and manual iris.',use:FA+' For manual, set the ND/IRIS switch to IRIS and turn the dial. A lower F value gives a brighter picture.',p:[7,50],k:'aperture exposure depth of field',try:[['Press it','iris']]},
{id:'pushiris',n:'IRIS PUSH AUTO button',label:'PUSH AUTO',g:'side',what:'Sets the iris automatically for as long as you hold it.',p:[7,50],k:'aperture exposure'},
{id:'asg1',n:'ASSIGN1/S&Q button',label:'S&Q',g:'side',what:'Turns Slow & Quick Motion on and off.',pos:[['Press','Slow & Quick Motion on or off'],['Hold, in standby','Change the frame rate with the SEL/SET dial']],use:ASG,p:[8,63,64,85],k:'slow motion time lapse user button',go:G('S&Q BUTTON SETTING'),try:[['Press it','sq']]},
{id:'asg2',n:'ASSIGN2/P PROFILE button',label:'P PROFILE',g:'side',what:'Opens the picture profiles PP1 to PP10. Each is a set of picture settings.',use:ASG,p:[8,85,103],k:'gamma look s-log hlg hdr user button',go:AS(2),try:[['Press it','pp']]},
{id:'focussw',n:'FOCUS (AUTO/MAN) switch',label:'FOCUS',g:'side',what:'Chooses auto focus or manual focus.',pos:[['AUTO','The camcorder focuses'],['MAN','You turn the focus ring on the lens']],p:[8,44,45],k:'af mf autofocus sharp blurry',go:G('FOCUS DISPLAY'),try:[['Move it','af']]},
{id:'pushaf',n:'FOCUS PUSH AUTO button',label:'PUSH AUTO',g:'side',what:'In manual focus, it focuses automatically while you hold it. In auto focus, it holds the focus where it is.',p:[8,45,46],k:'af mf autofocus focus hold'},
{id:'gain',n:'ISO/GAIN button',label:'ISO/GAIN',g:'side',what:'Switches between automatic and manual gain.',use:FA+' With automatic off, the L/M/H switch chooses the value. ISO/GAIN SEL chooses between ISO and dB.',p:[7,51],k:'agc sensitivity noise brighter',go:G('ISO/GAIN SEL'),try:[['Press it','gain']]},
{id:'gainsw',n:'L/M/H switch',label:'L M H',g:'side',what:'Chooses one of three ISO or gain values.',use:'You set the value of L, M and H in the menu.',p:[7,51,148],k:'gain select sensitivity low medium high',go:G('GAIN SET','L')},
{id:'wb',n:'WHT BAL button',label:'WHT BAL',g:'side',what:'Switches between automatic and manual white balance.',use:FA+' With automatic off, the B/A/PRESET switch chooses the value.',p:[7,55,56],k:'awb white balance colour temperature kelvin',go:G('WB PRESET'),try:[['Press it','wb']]},
{id:'wbsw',n:'B/A/PRESET switch',label:'B A PRESET',g:'side',what:'Chooses the white balance.',pos:[['B','The value stored in memory B'],['A','The value stored in memory A'],['PRESET','Outdoor, indoor or a colour temperature that you choose in the menu']],p:[7,55],k:'white balance memory',go:G('WB PRESET')},
{id:'shutter',n:'SHUTTER button',label:'SHUTTER',g:'side',what:'Highlights the shutter speed. Turn the SEL/SET dial to change it and press the dial to confirm. Press the button twice for automatic.',spec:[['With 60i','1/8 to 1/10000 (1/6 to 1/10000 at 24p)'],['With 50i','1/6 to 1/10000']],use:FA+' Under lamps that flicker, use 1/50 with 50 Hz mains or 1/60 with 60 Hz.',p:[7,51,52],k:'motion blur flicker banding speed',go:G('SHUTTER DISPLAY'),try:[['Press it','shutter']]},
/* control side, rear */
{id:'rec',n:'START/STOP button',label:'START/STOP',g:'side2',what:'Starts and stops recording.',use:'With simultaneous recording, this button and the one on the handle can each have their own card.',p:[7,40,42],k:'record rec',go:G('REC SET','REC BUTTON SETTING'),try:[['Press it','rec']]},
{id:'hold',n:'HOLD switch',label:'HOLD',g:'side2',what:'Locks the buttons, so you cannot change something by accident. The lock is on when you see yellow.',use:'These still work: the power switch, the ND FILTER dial, the AUDIO LEVEL dials and the switches for focus, gain, white balance, ND filter and the inputs.',p:[7,113],k:'lock buttons do nothing',go:G('HOLD SW SET','W/REC BUTTON')},
{id:'full',n:'FULL AUTO button',label:'FULL AUTO',g:'side2',what:'Sets iris, gain, shutter and white balance automatically, all together. Its light is on while this is on.',use:'Turn it off to set one of them by hand.',p:[7,50],k:'automatic easy exposure',try:[['Press it','full']]},
{id:'power',n:'ON/STANDBY switch',g:'side2',what:'Turns the camcorder on (I) and off (standby).',use:'Turn it off here before you change the battery. The camcorder saves its settings at that moment.',p:[8,33,40],k:'power on off start'},
{id:'ch1am',n:'AUTO/MAN (CH-1) switch',label:'AUTO / MAN CH-1',g:'side2',what:'Chooses who sets the sound level of channel 1.',pos:[['AUTO','The camcorder'],['MAN','You, with the AUDIO LEVEL dial']],p:[8,84],k:'audio agc volume'},
{id:'lvl1',n:'AUDIO LEVEL (CH-1) dial',label:'CH-1',g:'side2',what:'Sets the sound level of channel 1 when its switch is at MAN.',use:'With the internal microphone on both channels, this dial sets both.',p:[8,84],k:'volume gain loud quiet',go:G('AUDIO LEVEL DISPLAY')},
{id:'ch2am',n:'AUTO/MAN (CH-2) switch',label:'AUTO / MAN CH-2',g:'side2',what:'Chooses who sets the sound level of channel 2.',pos:[['AUTO','The camcorder'],['MAN','You, with the AUDIO LEVEL dial']],p:[8,84],k:'audio agc volume'},
{id:'lvl2',n:'AUDIO LEVEL (CH-2) dial',label:'CH-2',g:'side2',what:'Sets the sound level of channel 2 when its switch is at MAN.',p:[8,84],k:'volume gain loud quiet',go:G('AUDIO LEVEL DISPLAY')},
{id:'audiocover',n:'Frame around the audio controls',g:'side2',what:'The manual draws this frame around the sound controls but does not name it.',p:8,k:'lid door cover'},
{id:'display',n:'DISPLAY button',label:'DISPLAY',g:'side2',what:'Changes how much information you see over the picture.',p:[7,122],k:'indicators overlay clean',try:[['Press it','display']]},
{id:'menu',n:'MENU button',label:'MENU',g:'side2',what:'Opens and closes the menu.',p:[7,139],go:'act:menu',try:[['Press it','menu']]},
{id:'selset',n:'SEL/SET dial',label:'SEL/SET',g:'side2',what:'Turn it to move through a list or change a value. Press it to choose.',p:[7,139],k:'wheel jog enter',go:'act:menu'},
{id:'thumb',n:'THUMBNAIL button',label:'THUMBNAIL',g:'side2',what:'Shows your recordings as small pictures, so you can play them.',p:[7,119],k:'playback play clips review',try:[['Press it','thumb']]},
{id:'slotsel',n:'SLOT SEL button',label:'SLOT SEL',g:'side2',what:'Chooses the memory card that records.',use:'You can only choose a slot with a card in it, and not during a recording.',p:[7,39],k:'media card a b select',try:[['Press it','slot']]},
{id:'strapL',n:'Attachment point for shoulder strap',g:'side2',what:'One of two points for a shoulder strap. The other is on the grip side.',p:8},
{id:'phones',n:'Headphones jack',g:'side2',what:'For headphones, behind a cover.',spec:[['Connector','3.5 mm stereo mini jack']],p:[8,84,192],k:'headphone audio monitor',go:G('HEADPHONE OUT')},
{id:'dcin',n:'DC IN jack',label:'DC IN',g:'side2',what:'For the AC adaptor, behind a cover. It powers the camcorder but does not charge the battery in it.',spec:[['Power','12.0 V DC']],p:[8,22,191],k:'power supply mains charge'},
/* front */
{id:'mount',n:'E-mount',g:'front',what:'Holds an E-mount lens. An A-mount lens needs a mount adaptor that you buy separately.',use:'Line up the white marks, push the lens in lightly and turn it clockwise until it clicks. Do not press the release button while you do this.',p:[23,25],k:'lens attach change bayonet',go:G('LENS COMPENSATION')},
{id:'index',n:'Mounting index',g:'front',what:'White mark. Line it up with the white mark on the lens.',p:[6,23]},
{id:'contacts',n:'Lens contacts',g:'front',what:'Connect the camcorder to the lens electrically.',p:6,k:'electronic pins'},
{id:'pin',n:'Lens lock pin',g:'front',what:'Belongs to the lock of the lens mount.',p:6},
{id:'release',off:'grip',n:'Lens release button',g:'front',what:'Hold it all the way in and turn the lens counterclockwise to take the lens off.',p:[6,23],k:'remove lens change'},
{id:'wbset',n:'WB SET button',label:'WB SET',g:'front',what:'Measures the white balance.',use:'Turn WHT BAL to manual, choose A or B, fill the picture with something white in the same light, and press it. With a preset, it lets you change the preset with the SEL/SET dial.',p:[6,56],k:'white balance awb card',go:G('WB TEMP SET'),try:[['Press it','wbset']]},
{id:'lampF',off:'handle',n:'Recording lamp (front)',g:'front',what:'Lights during recording. It flashes when the card is nearly full or the battery is low.',p:[6,40,166],k:'tally red light',go:G('REC LAMP[F]')},
{id:'tape',n:'Tape measure hook',g:'front',what:'Sits level with the image sensor. Hook a tape measure on it to measure the distance to your subject.',p:[6,45],k:'focus distance film plane'},
{id:'sensorpos',n:'Image sensor position mark',g:'front',what:'Shows where the image sensor sits, for measuring the distance to your subject.',p:[6,45],k:'focus distance film plane'},
/* cards */
{id:'door',n:'Memory card cover',g:'cards',what:'Covers both card slots and the multi/micro USB jack. The cover moves sideways to open.',p:[9,39],k:'door lid'},
{id:'slotA',n:'Memory card slot A',label:'A',g:'cards',open:1,what:'Takes an SD card or a Memory Stick PRO Duo. Push the card lightly once to take it out.',p:[9,38,39],k:'media sd card',go:G('MEDIA FORMAT')},
{id:'lampA',n:'Access lamp of slot A',g:'cards',open:1,what:'Lit or flashing: the camcorder is reading or writing. Do not take out the card or the battery.',p:[9,40,136],k:'media led'},
{id:'slotB',n:'Memory card slot B',label:'B',g:'cards',open:1,what:'Takes SD cards only. Push the card lightly once to take it out.',p:[9,38,39],k:'media sd card',go:G('REC SET','SIMUL/RELAY REC')},
{id:'lampB',n:'Access lamp of slot B',g:'cards',open:1,what:'Lit or flashing: the camcorder is reading or writing. Do not take out the card or the battery.',p:[9,40,136],k:'media led'},
{id:'usb',n:'Multi/Micro USB jack',label:'MULTI',g:'cards',open:1,what:'One jack for USB and for analogue picture and sound.',spec:[['Picture','Composite, 1.0 Vp-p, 75 ohm'],['Sound','Yes, through an AV cable (sold separately)']],p:[9,125,192],k:'usb computer composite av video out',go:G('USB CONNECT')},
/* rear */
{id:'vf',n:'Viewfinder',g:'rear',what:'A small screen for your eye.',spec:[['Size','1.0 cm (0.39 inch)'],['Dots','about 1.44 million']],use:'It does not work at the same time as the LCD screen. You can tilt it.',p:[9,34,35,192],k:'evf eyepiece',go:G('VF/LCD PANEL')},
{id:'eyesensor',n:'Eye sensor',g:'rear',what:'Notices your eye, so the picture can move from the LCD screen to the viewfinder.',use:'This needs VF/LCD PANEL at AUTO. From the factory it is at LCD PANEL.',p:[9,34],k:'screen dark black switch',go:G('VF/LCD PANEL')},
{id:'diopter',n:'Diopter adjustment dial',g:'rear',what:'Makes the viewfinder sharp for your eye.',p:[9,35],k:'viewfinder blurry glasses'},
{id:'batrel',n:'BATT RELEASE button',label:'BATT RELEASE',g:'rear',what:'Hold it and slide the battery up and out.',use:'Turn the camcorder off first.',p:[9,21],k:'remove battery'},
{id:'battery',n:'Battery',g:'rear',what:'Push it in and slide it down into place.',spec:[['Fits','BP-U30, BP-U60, BP-U60T, BP-U90'],['Recording with a BP-U30','about 2 hours 10 minutes'],['Recording with a BP-U60','about 4 hours 15 minutes (60i)'],['Recording with a BP-U90','about 6 hours 40 minutes (60i)']],use:'The model shows a BP-U30. Charge it in the BC-U1A charger, not in the camcorder.',p:[9,21,22,192],k:'power accu',go:'act:status'},
{id:'lampR',n:'Recording lamp (rear)',g:'rear',what:'Lights during recording. It flashes when the card is nearly full or the battery is low.',p:[8,40,166],k:'tally red light',go:G('REC LAMP[R]')},
{id:'sensor',n:'Remote control sensor',g:'rear',what:'Receives the signal of the wireless remote. Aim the remote at it and keep strong light away.',p:[8,11],k:'infrared',go:G('REMOTE CONTROL')},
/* connectors */
{id:'sdi',n:'SDI OUT jack',label:'SDI OUT',g:'conn',what:'Sends picture and sound to a monitor or recorder. It also sends the RAW signal.',spec:[['Connector','BNC, 75 ohm'],['Signal','SD, HD or 3G (Level B)']],use:'Choose the jack with OUTPUT SELECT. RAW needs an upgrade licence on the PXW-FS5 and is built in on the FS5M2.',p:[5,9,70,125,192],k:'video output monitor raw recorder',go:G('VIDEO OUT','OUTPUT SELECT: OUTPUT SELECT')},
{id:'hdmi',n:'HDMI OUT jack',label:'HDMI',g:'conn',what:'Sends picture and sound to a TV or monitor.',spec:[['Connector','HDMI type A']],p:[9,125,192],k:'video output monitor tv',go:G('VIDEO OUT','SDI/HDMI')},
{id:'lan',n:'Wired LAN jack',g:'conn',what:'Connects the camcorder to a network with a cable, for streaming and FTP transfer.',spec:[['Standard','100BASE-TX/10BASE-T']],p:[9,92,192],k:'ethernet network rj45',go:G('WIRED LAN SET','IP ADDRESS SET')},
{id:'input1',n:'INPUT 1 jack',label:'INPUT 1',g:'conn',what:'For a microphone or line source, behind a cover.',spec:[['Connector','XLR, 3 pins, female']],use:'Choose INPUT1 under CH1 INPUT SELECT.',p:[9,82,83,192],k:'xlr audio mic',go:G('CH1 INPUT SELECT')},
{id:'in1sw',n:'INPUT 1 (LINE/MIC/MIC+48V) switch',label:'INPUT 1',g:'conn',what:'Matches INPUT 1 to what you connect.',pos:[['LINE','Mixer or other line source'],['MIC','Dynamic microphone, or one with its own battery'],['MIC+48V','Microphone that needs 48 V power']],use:'48 V can damage equipment that is not made for it. Set LINE when nothing is connected, to avoid noise.',p:[6,83],k:'phantom power',go:G('XLR SET','INPUT1 TRIM')},
{id:'lcdjack',off:'handle',n:'LCD screen connection jack',label:'LCD',g:'conn',what:'For the cable of the LCD screen. Line up the marks when you plug it in.',use:'To take the cable out, press both sides of the plug.',p:[6,30],k:'monitor cable'},
{id:'remote',off:'grip',n:'REMOTE jack',label:'REMOTE',g:'conn',what:'For the cable of the grip.',spec:[['Connector','2.5 mm stereo mini-mini jack']],p:[6,31,192],k:'lanc grip buttons do nothing'},
{id:'gripmount',off:'grip',n:'Grip attachment point',g:'conn',what:'Holds the grip. Line up the white marks and turn the grip until it clicks.',use:'Rosettes to mount something else are sold separately.',p:[6,31,32],k:'rosette arm'},
{id:'griprel',off:'grip',n:'Grip release button',label:'GRIP RELEASE',g:'conn',what:'Hold it and turn the grip clockwise to take the grip off.',use:'First unplug the cable of the grip and put the camcorder on a table.',p:[6,32],k:'remove detach'},
{id:'nmark',n:'N mark',label:'N',g:'conn',what:'Touch it with an NFC phone to connect the phone to the camcorder.',p:[87,88],k:'nfc smartphone wireless wifi',go:G('CTRL W/SMARTPHONE')},
{id:'strapR',off:'grip',n:'Attachment point for shoulder strap',g:'conn',what:'One of two points for a shoulder strap. The other is on the control side.',p:6},
{id:'airup',off:'grip',n:'Upper grille',g:'conn',what:'The manual draws these slots but does not name them.',p:6,k:'fan vent air hot'},
{id:'airlow',off:'grip',n:'Lower grille',g:'conn',what:'The manual draws these slots but does not name them.',p:6,k:'fan vent air hot'},
/* handle */
{id:'handle',n:'XLR handle',g:'handle',what:'A handle with a record button, a zoom lever, a microphone, an XLR input and two shoes. You can take it off.',use:'The GPS receiver is in the handle, so GPS does not work without it.',p:[6,26,27,115],k:'top handle grip gps',go:G('GPS SETTING')},
{id:'hscrews',n:'Handle screws',g:'handle',what:'Fasten the handle. Press each one down and turn it clockwise.',use:'Tighten both well. A loose handle can come off, and the camcorder can fall.',p:[26,27],k:'remove detach knob'},
{id:'hrec',n:'Handle record button',g:'handle',what:'Starts and stops recording. The HOLD lever around it locks the button.',p:[6,40,42],k:'record rec lock',go:G('REC SET','REC BUTTON SETTING'),try:[['Press it','rec']]},
{id:'hzoom',n:'Handle zoom lever',g:'handle',what:'Zooms a power zoom lens. Press lightly to go slowly and further to go faster.',use:'Set how it works under HANDLE ZOOM.',p:[6,43,150],k:'telephoto wide servo',go:G('ZOOM SET','HANDLE ZOOM: ZOOM SPEED TYPE')},
{id:'mishoe',n:'Multi-Interface Shoe',g:'handle',what:'For Sony accessories that connect through the shoe, such as a shoe microphone.',use:'For a shoe microphone, choose MI SHOE MIC as the input.',p:[6,83],k:'hot shoe wireless audio',go:G('CH1 INPUT SELECT')},
{id:'intmic',n:'Internal microphone',g:'handle',what:'Records stereo sound.',use:'Choose INT MIC for both channels. It sits in the handle, so it is gone when the handle is off.',p:[6,82,192],k:'mic built-in',go:G('INT MIC SET','INT MIC SENS')},
{id:'accshoe',n:'Accessory shoe',g:'handle',what:'Holds an accessory, such as a lamp. You fix it with four screws.',p:[6,27],k:'cold shoe light mount'},
{id:'lcdpoint',n:'LCD attachment point / mounting hole',g:'handle',what:'The LCD screen can also go here, at the rear of the handle. There is one on each side. In the middle is a 1/4 inch hole for accessories.',spec:[['Screw length','6.5 mm or shorter']],p:[8,31],k:'rosette arm mount monitor'},
{id:'topholes',off:'handle',n:'Mounting holes on the top',g:'handle',what:'1/4 inch holes for accessories. There are eight. Two of them are under the handle.',spec:[['Screw length','6.5 mm or shorter']],use:'Longer screws may damage the camcorder.',p:8,k:'thread rig cage'},
{id:'clamps',n:'Cable clampers',g:'handle',what:'Three clips that hold cables out of the way.',p:[6,28],k:'cable strain relief clip'},
{id:'micholder',n:'Microphone holder',g:'handle',what:'Holds a separate microphone.',use:'If the microphone sits loose, use the spacer that came with it.',p:[6,28],k:'mic mount shotgun'},
{id:'input2',n:'INPUT 2 jack',label:'INPUT 2',g:'handle',what:'For a microphone or line source.',spec:[['Connector','XLR, 3 pins, female']],use:'Choose INPUT2 under CH2 INPUT SELECT.',p:[6,82,83,192],k:'xlr audio mic',go:G('CH2 INPUT SELECT')},
{id:'in2sw',n:'INPUT 2 (LINE/MIC/MIC+48V) switch',label:'INPUT 2',g:'handle',what:'Matches INPUT 2 to what you connect.',pos:[['LINE','Mixer or other line source'],['MIC','Dynamic microphone, or one with its own battery'],['MIC+48V','Microphone that needs 48 V power']],use:'48 V can damage equipment that is not made for it. Set LINE when nothing is connected, to avoid noise.',p:[6,83],k:'phantom power',go:G('XLR SET','INPUT2 TRIM')},
/* LCD */
{id:'lcd',n:'LCD screen',g:'lcd',what:'Shows the picture and the menu.',spec:[['Size','8.8 cm (3.5 inch)'],['Dots','about 1.56 million']],p:[10,29,34,35,192],k:'monitor display',go:G('LCD BRIGHT')},
{id:'lcdsw',n:'LCD ON/OFF switch',label:'LCD',g:'lcd',what:'Turns the LCD screen on or off. When it is off, the picture is in the viewfinder.',p:[10,34,35],k:'screen dark black',go:G('VF/LCD PANEL')},
{id:'mirror',n:'MIRROR switch',label:'MIRROR',g:'lcd',what:'Turns the picture for when you turn the screen around.',pos:[['OFF','Normal'],['B/T','Picture upside down, information turned around'],['ROTATE','Picture and information turned around']],use:'It changes only this screen, not the recording.',p:[10,114],k:'flip invert selfie upside down'},
{id:'lcdclamp',n:'LCD lock knob',g:'lcd',what:'Turn it clockwise to lock the screen on its mounting clamp.',use:'Tighten it well, or the screen can fall off.',p:[10,29,30],k:'arm loose'},
{id:'lcdcable',n:'LCD cable',g:'lcd',what:'Connects the screen to the LCD jack on the grip side.',p:30,k:'monitor cord'},
/* grip */
{id:'gripbody',n:'Grip',g:'grip',what:'Holds a record button, a zoom lever and other controls. You can change its angle or take it off.',use:'Its cable goes in the REMOTE jack.',p:[10,31,36,37],k:'hand grip remote'},
{id:'gzoom',n:'Grip zoom lever',g:'grip',what:'Zooms a power zoom lens. Press lightly to go slowly and further to go faster.',use:'Keep your finger on it. Letting go may be heard in the recording.',p:[10,37,43],k:'telephoto wide rocker servo',go:G('ZOOM SET','ZOOM TYPE')},
{id:'asg4',n:'ASSIGN4/FOCUS MAG button',label:'4',g:'grip',what:'Enlarges part of the picture on the screen, so you can check the focus. The recording is not enlarged.',use:'Move the enlarged part with the multi-selector. '+ASG,p:[10,46,85],k:'sharp zoom in user button magnifier',go:G('FOCUS MAG RATIO')},
{id:'gdial',n:'ASSIGN dial',g:'grip',what:'Changes the iris, from the factory.',use:'You can choose another job, such as ND filter, gain or focus.',p:[10,85,86],k:'wheel aperture user',go:G('ASSIGN DIAL')},
{id:'asg6',n:'ASSIGN6 button',label:'6',g:'grip',what:'Has no function from the factory. You can give it one.',p:[10,85],k:'user button',go:AS(6)},
{id:'grotate',n:'Grip rotate lever',g:'grip',what:'Press it to turn the grip to another angle. Let go and turn the grip slightly until it clicks.',p:[10,37],k:'angle position'},
{id:'gstart',n:'Grip START/STOP button',label:'START/STOP',g:'grip',what:'Starts and stops recording.',p:[10,40,42],k:'record rec',go:G('REC SET','REC BUTTON SETTING'),try:[['Press it','rec']]},
{id:'gmulti',n:'Multi-selector',g:'grip',what:'Move it to choose something and press it to confirm. It works in the Direct Menu and moves the enlarged part of the focus magnifier.',p:[10,46,61],k:'joystick direction arrows',go:'act:direct'},
{id:'asg5',n:'ASSIGN5/Fn button',label:'Fn',g:'grip',what:'Opens the Direct Menu. With it you change focus, iris, gain, shutter, ND filter or white balance from the grip.',use:ASG,p:[10,61,62,85],k:'function user button quick menu',go:AS(5),try:[['Press it','direct']]},
{id:'strap',n:'Grip belt',g:'grip',what:'Holds your hand against the grip.',p:[10,36],k:'hand strap'},
{id:'belt',n:'Grip belt attachment points',g:'grip',what:'The belt is fixed here. It is already on when you buy the camcorder.',p:[10,11],k:'hand strap loops'},
/* underside */
{id:'tripod',n:'Tripod receptacles',g:'base',what:'For a tripod with a 1/4 inch or a 3/8 inch screw.',spec:[['Threads','1/4-20 UNC and 3/8-16 UNC'],['Screw length','5.5 mm or shorter']],p:8,k:'mount plate'}];
const how=(n,what,p,x={})=>({n,what,p,...x}),W=(n,what,p=176)=>({n,what,p});
const tabs=[
{n:'How to',items:[
 how('Set the clock','Press MENU and open SYSTEM > CLOCK SET. The camcorder asks for it the first time you turn it on.',33,{go:G('CLOCK SET')}),
 how('Choose the recording format','Open REC/OUT SET > REC SET. Choose FILE FORMAT first, then REC FORMAT.',48,{go:G('REC SET')}),
 how('Record on two cards at the same time','Set SIMUL/RELAY REC to SIMULTANEOUS REC.',42,{go:G('REC SET','SIMUL/RELAY REC')}),
 how('Go on recording when a card is full','Put a card in both slots and set SIMUL/RELAY REC to RELAY REC. Swap the full card when its access lamp is off.',41,{go:G('REC SET','SIMUL/RELAY REC')}),
 how('Record a small copy at the same time','Turn PROXY REC MODE on and choose the size. It works with XAVC QFHD and XAVC HD.',49,{go:G('REC SET','PROXY REC MODE: ON/OFF')}),
 how('Let the ND filter follow the light','Set the switch to VARIABLE, turn the ND FILTER dial to 1, 2 or 3 and set AUTO ND FILTER to ON.',54,{go:G('ND FILTER','AUTO ND FILTER')}),
 how('Set the black balance','Put the cap on the lens and choose BLACK BALANCE. Sony advises this after you change the lens.',56,{go:G('BLACK BALANCE')}),
 how('Focus on faces','Set FACE DETECTION to ON and the FOCUS switch to AUTO.',47,{go:G('FACE DETECTION')}),
 how('Zoom with a lens without zoom','Set ZOOM TYPE to ON[CLEAR IMAGE ZOOM] and use a zoom lever.',43,{go:G('ZOOM SET','ZOOM TYPE')}),
 how('Use the Direct Menu','Press ASSIGN5 on the grip. Move the multi-selector left or right to pick a value, press it, move it up or down, and press it again.',[61,62],{go:'act:direct'}),
 how('Record in super slow motion','Choose the frame rate and the timing under SUPER SLOW MOTION. It records a few seconds, without sound. FULL AUTO must be off.',[65,66,67],{go:G('SLOW & QUICK','SUPER SLOW MOTION: FRAME RATE')}),
 how('Record at 100 or 120 frames per second','With XAVC HD, set HIGH FRAME RATE to ON. The PXW-FS5 needs the paid option CBKZ-FS5HFR.',[5,68],{go:G('SLOW & QUICK','S&Q MOTION: HIGH FRAME RATE')}),
 how('Record RAW on another recorder','The signal goes out of SDI OUT to a recorder that you buy separately. The PXW-FS5 needs the paid option CBKZ-FS5RIF.',[5,70],{go:G('REC SET','RAW OUTPUT FORMAT')}),
 how('Shoot in HDR','Choose picture profile PP10. Turn on GAMMA DISP ASSIST to judge the picture on the screen.',[57,58],{go:G('GAMMA DISP ASSIST','ON/OFF')}),
 how('Play a recording','Press THUMBNAIL, choose the card and the mode, and choose the picture.',119,{go:'act:thumb'}),
 how('Watch the last recording','Give LAST SCENE REVIEW to an ASSIGN button. Press that button after you stop recording.',113,{go:G('ASSIGN BUTTON')}),
 how('Connect a phone','Install Content Browser Mobile on the phone. Touch the N mark with an NFC phone, or use CTRL W/SMARTPHONE.',[87,88,89],{go:G('CTRL W/SMARTPHONE')}),
 how('Start a live stream','Fill in STREAMING under a preset first. Then open STREAMING > EXECUTE. Press THUMBNAIL to stop.',[97,98,99],{go:G('STREAMING','EXECUTE')}),
 how('Send clips to an FTP server','Register a server under FTP TRANSFER, choose it, and then choose the clips.',99,{go:G('FTP TRANSFER')}),
 how('Record your position','The GPS receiver is in the handle. GPS SETTING is on from the factory.',115,{go:G('GPS SETTING')}),
 how('Protect or delete recordings','Press THUMBNAIL, then MENU, and open EDIT.',[134,135],{go:G('PROTECT')}),
 how('Turn the grip','Press the grip rotate lever, turn the grip, let go and move it until it clicks.',37),
 how('Put everything back to the factory settings','Open SYSTEM > INITIALIZE.',168,{go:G('INITIALIZE')})]},
{n:'Models and versions',items:[
 W('PXW-FS5','Some functions need newer software or a paid licence.',5),W('PXW-FS5M2','The later version. RAW output and high frame rate are built in.',5),W('PXW-FS5M2K','The PXW-FS5M2 with the lens SELP18105G and its hood.',[5,20,23]),
 W('From software 1.1 (FS5)','External output and face detection while you record XAVC QFHD.',[5,133]),W('From software 2.0 (FS5)','Auto ND filter, Zebra 1 and 2, choice of the headphone sound and GPS.',5),W('From software 3.0 (FS5)','MPEG HD recording, with the paid option CBKZ-SLMP. The FS5M2 needs that option too.',5),W('From software 4.0 (FS5)','HDR, more ISO and gain values, and high frame rate with the paid option CBKZ-FS5HFR.',5),W('RAW (FS5)','Needs the paid option CBKZ-FS5RIF and software 2.0 or later.',[5,70])]},
{n:'Warnings',what:'Codes and messages on the screen.',p:176,items:[
 W('C:06','The battery is too hot. Change it or let it cool down.'),W('C:13','Take out the memory cards and put them in again.'),W('C:32','Disconnect the power, connect it again and try once more.'),W('E and numbers','Follow the steps on page 168. If it stays, ask Sony service.',[168,176]),
 W('Battery symbol','The battery is nearly empty. It may also flash with about 10% left.'),W('Card symbol, slow flashing','The card is nearly full, or no card is inserted.'),W('Card symbol, fast flashing','There is no space left, or the image database file may be damaged.',[138,176]),W('Card not compatible','The camcorder cannot use this card. See the list of cards.',[38,176]),W('Card write-protected','The lock switch on the card is on, or another device locked the card.'),
 W('No registered access point','Add an access point under Wi-Fi SET.',177),W('Check the LAN cable connection','The camcorder found no network on the cable.',177),W('Unable to access the media','The card could not be loaded. It may be damaged.',177),
 W('The ND filter does not move','You can move it to CLEAR with a small screwdriver. Follow the steps on page 174.',174)]}];
/* ---------- model. Scale: 1 unit = 30 mm. The manual has sizes (p. 191) but no dimension drawing. The scale of the side picture fits those sizes: 172.4 mm from the lens mount to the eyepiece, 128.7 mm high.
   x = mm behind the front plate, h = mm above the base, z = mm out from the lens axis to the operator's side.
   S5, K4 and K7 turn a point in the square-on product pictures into mm. Depths come from a camera fit to the front picture (24 points) and from the top view on p. 8. ---------- */
const A=Math.PI,mm=m=>m/30,X=m=>(m-70)/30,H=m=>m/30-4,Z=m=>m/30,LC=63.6;
function build(k,id){
 const T=k.T,add=k.put,P=k.part,sc=k.scene,M=(c,r,m=.1,o={})=>k.mat(c,{roughness:r,metalness:m,...o});
 const BODY=M('#2c2e30',.74,.08),HAN=M('#131415',.7),DARK=M('#0b0c0d',.72),SAT=M('#191a1c',.5,.2),RUB=M('#0d0e0f',.92,0),BLK=M('#08090a',.6),HOLE=M('#020203',.95,0),LEV=M('#282a2d',.48,.2),SIL=M('#b3b4b0',.32,.85),DSIL=M('#6d7070',.4,.8),GOLD=M('#d6b257',.3,.9),WHT=M('#e4e6e4',.6,0),ORG=M('#b8321a',.5,.1),GLOSS=M('#0c0d0f',.28,.3);
 const YEL='#e0a02a',dim='#cfd3d4';
 const rs=(pts,r0=0,C=T.Shape)=>{/* holes run counterclockwise, or their walls face the wrong way */if(C==T.Path&&pts.reduce((v,p,i)=>{const q=pts[(i+1)%pts.length];return v+p[0]*q[1]-q[0]*p[1]},0)<0)pts=[...pts].reverse();const s=new C,n=pts.length,V=i=>new T.Vector2(pts[(i+n)%n][0],pts[(i+n)%n][1]);for(let i=0;i<n;i++){const p=V(i),a=V(i-1),b=V(i+1),r=Math.min(pts[i][2]??r0,p.distanceTo(a)*.48,p.distanceTo(b)*.48),u=p.clone().add(a.clone().sub(p).setLength(r)),v=p.clone().add(b.clone().sub(p).setLength(r));r?0:(u.copy(p),v.copy(p));i?s.lineTo(u.x,u.y):s.moveTo(u.x,u.y);if(r)s.quadraticCurveTo(p.x,p.y,v.x,v.y)}s.closePath();return s};
 const plane=(o,x,n,par=null)=>{const z=new T.Vector3(...n).normalize(),a=new T.Vector3(...x);a.addScaledVector(z,-a.dot(z)).normalize();const y=z.clone().cross(a),g=k.group(par,...o);g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(a,y,z));return g};
 const tube=(pts,r,m,c)=>k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)),!!c,'catmullrom',.02),pts.length*4,r,8,!!c),m);
 const mesh=(pos,idx,m)=>{const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();const o=k.mesh(g,m.clone());o.material.side=T.DoubleSide;return o};
 /* slab: side outline [x mm, h mm, corner mm] from z0 to z1 mm */
 const slab=(pts,z0,z1,m,b=.04,hole,par=sc)=>{const f=a=>a.map(([x,y,r])=>[X(x),H(y),(r||0)/30]),s=rs(f(pts));if(hole)s.holes.push(rs(f(hole),0,T.Path));return add(par,k.ext(s,mm(z1-z0),m,b),0,0,Z(z0))};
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
 const lab=(x,h,t,z,s=.07,c=dim)=>L(x,h,z+.05,k.text(t,{h:s,color:c}));
 const bx=(x0,x1,z0,z1,h0,h1,m=BODY,b=.03,par=sc)=>add(par,k.rbox(mm(x1-x0),mm(h1-h0),mm(z1-z0),.03,m,b),X((x0+x1)/2),H((h0+h1)/2),Z(z0));
 const S5=(u,v)=>[(u-90)*.158,(1012-v)*.158],K7=(u,v)=>[211.5-.3445*u,225-.3445*v];
 const TOP=M('#3b3e41',.66,.12);
 /* rear outline of the body, side picture */
 const O=[[145,121.5],[150,108],[152.5,92],[153.7,68],[152.5,49],[150,42],[143.8,29],[134,17],[122.5,4.3],[120,.4]];
 /* ===== core ===== */
 slab([[20,121.5],[20,.6],[102,.6],[102,121.5]],-30,22,BODY,.01);
 fr([[-26,4.4],[22,.6],[22,121.5],[-26,121.5]],3.4,20.2,BODY,.01,FF,Array.from({length:60},(_,i)=>[Math.cos(i/30*A)*21.9,LC+Math.sin(i/30*A)*21.9]));bx(5,21,-30,-25.8,.6,121.5);
 slab([[100,121.5],[100,99],[146,99],[151.4,99],[150,108],[145,121.5]],-22,22,BODY,.01);
 slab([[100,.6],[120,.4],[122.5,4.3],[124,6],[100,6]],-22,22,DARK,.01);
 bx(101,102.4,-21,22,6,99,HOLE,0);
 /* top plate with ribs, p. 8 */
 {const g=new T.Group;add(TG,g,0,0,H(121.5));for(const s of[-1,1])for(let i=0;i<5;i++)add(g,k.box(mm(1),mm(90),.02,SAT),-s*mm(18.5+i*3),-X(58),0);for(let i=0;i<9;i++)add(g,k.box(mm(31),mm(.9),.02,SAT),0,-X(93+i*1.7),0)}
 {const g=new T.Group;add(TG,g,0,0,H(121.7));for(const z of[-25,25])for(const x of[30.8,56.7,82.4]){add(g,k.ring(mm(4.3),mm(3.1),.03,DSIL),-Z(z),-X(x),0);add(g,k.cyl(mm(3.1),.012,HOLE),-Z(z),-X(x),0)}for(const x of[23.7,64.4]){add(g,k.ring(mm(4.3),mm(3.1),.03,DSIL),0,-X(x),0);add(g,k.cyl(mm(3.1),.012,HOLE),0,-X(x),0)}add(g,k.rbox(mm(28),mm(13.6),.03,.06,SAT,.01),0,-X(79),0);add(g,k.rbox(mm(19),mm(4.6),.012,.02,HOLE,0),0,-X(78.4),.03);add(g,k.frame(mm(32.4),mm(88),.012,.02,.1,SAT),0,-X(48),0);P('topholes',g,{zoom:8,n:[0,0,1],at:[-Z(25),-X(82.4),0]})}
 for(const z of[-21.5,21.5])for(const x of[19,101])D(x,z,121.6,scr(.055));
 /* ===== operator's half: slope, panel, bottom slope, round rear end ===== */
 const ins=(p,d)=>p.map(([x,h])=>{const a=Math.atan2(h-62,x-96);return[x-Math.cos(a)*d,h-Math.sin(a)*d]});
 {const R=(z,top,bot,d)=>{const q=ins(O,d).map(([x,h],i)=>i==0?[145-d*.8,top]:[x,Math.min(top,Math.max(bot,h))]);return[z,[[4,top],...q,[4,bot]]]};
  const op=pr([R(22,121.5,.4,0),R(28,121.5,.4,0),R(39,113.7,.8,.6),R(46,108.8,7.6,2),R(50,106,12,7)],BODY);op.name='op'}
 /* sloping top strip in a lighter finish */
 {const e=plane([X(74),H(113.75),Z(39)],[1,0,0],[0,22,15.5]),s=rs([[mm(-68),mm(-13.2)],[mm(66),mm(-13.2)],[mm(70),mm(-4)],[mm(70.6),mm(13.2)],[mm(-68),mm(13.2)]]);add(e,k.ext(s,.012,TOP,0),0,0,0);
  const at=(x,o,y=0,up=.014)=>add(e,o,mm(x-74),mm(y),up);
  const ob=(m)=>{const g=new T.Group;g.add(k.ring(mm(5.6),mm(4.3),.035,SAT));g.add(k.cyl(mm(4.1),.045,m,{top:mm(3.7)}));return g};
  P('rec',at(19,ob(M('#c9cbca',.25,.85))),{press:1,zoom:7});P('full',at(57.2,ob(DSIL)),{press:1,zoom:7});
  {const g=new T.Group;g.add(k.ring(mm(5.6),mm(4.5),.035,SAT));g.add(k.rbox(mm(8),mm(5),.012,mm(2.4),HOLE,0));add(g,k.rbox(mm(4),mm(4),.07,mm(1.8),LEV,.02),-mm(1.6),0,.01);P('hold',at(41.2,g),{zoom:7})}
  at(19,k.text('START/STOP',{h:.058,color:dim}),8);at(14.4,k.cyl(.02,.004,M('#c22a33',.45)),10.6);at(20,k.text('REC',{h:.055,color:'#c8574f'}),10.6);at(41,k.text('HOLD',{h:.058,color:dim}),8);at(57.2,k.text('FULL AUTO',{h:.058,color:dim}),8)}
 /* ===== front ===== */
 fr([[-27,8],[-20,4.4],[31,5],[31.4,111.7],[-26.6,112.3]],0,4,BODY,.03,FF,Array.from({length:60},(_,i)=>[Math.cos(i/30*A)*23.1,LC+Math.sin(i/30*A)*23.1]));
 {const c=(r,x0,x1,m,ri)=>add(FF,k.ring(mm(r),mm(ri),mm(x1-x0),m),0,H(LC),-X(x1));
  add(FF,k.ring(mm(37.6),mm(31),mm(3.4),BODY),0,H(LC),-X(1));add(FF,k.ring(mm(33.4),mm(30.8),mm(1.4),BLK),0,H(LC),-X(-2.4));
  const m=new T.Group;add(m,k.ring(mm(30.6),mm(23.05),mm(3.4),SIL),0,0,0);for(const a of[.72,2.42,-.72,-2.42,-1.95])add(m,scr(.05,DSIL),Math.cos(a)*mm(27),Math.sin(a)*mm(27),mm(3.4));
  for(let i=0;i<3;i++){const q=k.ring(mm(23.2),mm(21.4),mm(1.4),SIL,{});q.geometry=q.geometry.clone();const a0=.2+i*2*A/3,s=new T.Shape;s.absarc(0,0,mm(23.2),a0,a0+.95,false);s.absarc(0,0,mm(21.3),a0+.95,a0,true);add(m,k.ext(s,mm(1.2),SIL,.004),0,0,mm(.8))}
  P('mount',add(FF,m,0,H(LC),-X(0)),{zoom:9,n:[.35,.1,1],at:[mm(27),0,mm(3.4)]});
  const ix=k.cyl(mm(1.35),.012,WHT);P('index',add(FF,ix,Math.cos(1.05)*mm(26.6),H(LC)+Math.sin(1.05)*mm(26.6),-X(-3.5)),{zoom:6});
  add(FF,k.ring(mm(21.8),mm(19.6),mm(1),BLK),0,H(LC),-X(17));const t=new T.Mesh(new T.CylinderGeometry(mm(21.8),mm(20.6),mm(17),64,1,true),M('#0a0b0c',.7).clone());t.material.side=T.DoubleSide;t.rotation.x=A/2;t.position.set(0,H(LC),-X(8.4));FF.add(t);
  add(FF,k.cyl(mm(22),mm(1),HOLE),0,H(LC),-X(18.6));const sg=new T.Group;sg.add(k.rbox(mm(29),mm(20),mm(.6),.02,BLK,0));add(sg,k.rbox(mm(24.8),mm(14.5),.01,.01,M('#4a2c5c',.18,.45),0),0,0,mm(.6));add(FF,sg,0,H(LC),-X(17.6));
  const con=new T.Group;for(let i=0;i<10;i++){const a=-A/2-.52+i*.115;add(con,k.cyl(mm(.75),mm(1.2),GOLD,{seg:14}),Math.cos(a)*mm(20.6),Math.sin(a)*mm(20.6),mm(1.4))}{const s=new T.Shape;s.absarc(0,0,mm(22.4),-A/2-.66,-A/2+.66,false);s.absarc(0,0,mm(18.8),-A/2+.66,-A/2-.66,true);con.add(k.ext(s,mm(1.4),BLK,.004))}P('contacts',add(FF,con,0,H(LC),-X(8)),{zoom:7,n:[0,.35,1],at:[0,-mm(20.6),mm(2.4)]});
  /* release button and lock pin, front picture */
  const rl=new T.Group;rl.add(k.rbox(mm(9),mm(15),mm(5),mm(4),SAT,.05));for(const q of[-3,0,3])add(rl,k.cyl(mm(.7),.012,DSIL,{seg:14}),0,mm(q),mm(5.1));rl.rotation.z=.35;P('release',add(FF,rl,-mm(32),H(44),-X(1)),{press:1,zoom:6});
  const pin=k.cyl(mm(1.3),mm(1.6),SIL,{seg:20});P('pin',add(FF,pin,Math.cos(-2.5)*mm(26.6),H(LC)+Math.sin(-2.5)*mm(26.6),-X(-3.4)),{zoom:5});
  const lp=new T.Group;lp.add(k.rbox(mm(6.4),mm(4),mm(1.6),.02,M('#d9dcdb',.35,0),.01));P('lampF',add(FF,lp,mm(4),H(111),-X(0)),{zoom:6})}
 /* front corner below: WB SET */
 {const g=new T.Group;g.add(k.ring(mm(5.8),mm(4.3),.05,SAT));g.add(k.cyl(mm(4.2),.06,BLK,{top:mm(3.6)}));bx(1.6,5,31,50,6,43,BODY,.05);P('wbset',F(43,18,1.5,g),{press:1,zoom:7});F(43,27,1.5,k.text('WB SET',{h:.075,color:dim}))}
 F(38.6,78,2,scr(.06));
 /* ===== front block with the chamfer that faces the rear ===== */
 loft([[2,104,51],[4,105,57],[50,105,57],[60.5,106,50.6],[64,106,49]].map(([x,t,z])=>[[x,Math.min(t+4,121-(z-28)*.7),z-9],[x,t-4,z],[x,50,z],[x,43.5,z-7],[x,43.5,30],[x,t+4>108?108:t,30]]),BODY);
 /* ----- ND FILTER dial and its housing ----- */
 add(FF,k.cyl(mm(9.6),mm(31),BODY,{seg:56}),Z(48.4),H(96.5),-X(31));add(sc,(()=>{const s=new T.Mesh(new T.SphereGeometry(mm(9.6),40,24),BODY);return s})(),X(31),H(96.5),Z(48.4));
 {const g=new T.Group;g.add(k.cyl(mm(8.6),mm(12.6),M('#c3c5c4',.3,.75),{seg:60}));for(let i=0;i<40;i++){const a=i*A/20;for(let j=0;j<5;j++){const b=k.box(.03,.03,.03,M('#a9abaa',.3,.8));b.position.set(Math.cos(a+j%2*.08)*mm(8.6),Math.sin(a+j%2*.08)*mm(8.6),mm(2+j*2.1));b.rotation.z=a+A/4;g.add(b)}}add(g,k.ring(mm(8.3),mm(5.4),.02,M('#8f9190',.3,.8)),0,0,mm(12.6));add(g,k.cyl(mm(5.3),.008,M('#777a79',.35,.7)),0,0,mm(12.6));P('nd',add(FF,g,Z(48.4),H(96.5),-X(3)),{turn:1,zoom:7,n:[1,0,.45],el:.02});lab(14,86.2,'ND FILTER',57,.07)}
 const zf=57,B=(x,h,o,z=zf)=>L(x,h,z,o),p5=(u,v,o,z=zf)=>{const[x,h]=S5(u,v);return L(x,h,z,o)},t5=(u,v,t,z=zf,s=.062)=>p5(u,v,k.text(t,{h:s,color:dim}),z+.06);
 const rb=(r,o=1.28)=>{const g=new T.Group;g.add(k.ring(r*o,r*1.04,.035,SAT));g.add(k.cyl(r,.055,BLK,{top:r*.9}));return g},nb=(r,s)=>{const g=rb(r,1.36);add(g,k.ring(r*.98,r*.86,.006,LEV),0,0,.055);add(g,k.text(s,{h:r*.95}),0,0,.062);return g};
 {const g=new T.Group;g.add(k.frame(mm(11),mm(15.6),.02,.02,.05,SAT));g.add(k.rbox(mm(6.6),mm(9.6),.008,.03,HOLE,0));const n=new T.Group;n.add(k.rbox(mm(6),mm(5),.08,.02,LEV,.01));for(let i=-1;i<2;i++)add(n,k.box(mm(5.4),.012,.012,BLK),0,i*.045,.08);add(g,n,0,mm(1.8),.008);P('ndsw',p5(237,493,g),{zoom:6});t5(237,443,'PRESET');t5(262,555,'VARIABLE')}
 P('asg3',p5(355,475,nb(mm(4),'3')),{press:1,zoom:6});t5(355,429,'STATUS');
 {const g=new T.Group;g.add(k.frame(mm(25),mm(23.6),.035,.03,.1,SAT));add(g,k.rbox(mm(12),mm(16),.012,.03,HOLE,0),mm(5),0,0);const w=k.wheel(mm(8.4),mm(10.6),{m:BLK});w.position.set(mm(5.4),0,-mm(3.4));g.add(w);g.userData.turn=w.userData.turn;P('dial',p5(229,645,g),{turn:1,zoom:6,at:[mm(5.4),0,mm(5)]});
  const s=new T.Group;s.add(k.rbox(mm(6.6),mm(6.6),.01,.02,HOLE,0));add(s,k.rbox(mm(6),mm(3),.07,.015,LEV,.01),0,-mm(1.4),.008);P('ndiris',p5(181,645,s,zf+.4),{zoom:6});t5(181,615,'ND',zf+.4);t5(181,680,'IRIS',zf+.4)}
 {p5(354,639,k.frame(mm(8.4),mm(20.4),.02,.012,mm(3.4),SAT));P('iris',p5(354,598,rb(mm(3))),{press:1,zoom:6});P('pushiris',p5(354,680,rb(mm(3))),{press:1,zoom:6});t5(354,555,'IRIS');t5(354,639,'PUSH\nAUTO',zf,.05)}
 {/* chamfer: 1, 2, FOCUS, PUSH AUTO */
  const n=[6.4,0,10.5],CO=(v,o,t=.5)=>{const h=S5(0,v)[1];return add(plane([X(50+10.5*t),H(h),Z(57-6.4*t)],[10.5,0,-6.4],n),o,0,0,.005)};
  P('asg1',CO(436,nb(mm(4),'1')),{press:1,zoom:6});P('asg2',CO(524,nb(mm(4),'2')),{press:1,zoom:6});CO(400,k.text('S&Q',{h:.06,color:dim}));CO(484,k.text('P PROFILE',{h:.056,color:dim}));CO(578,k.text('FOCUS',{h:.056,color:dim}));
  {const g=new T.Group;g.add(k.frame(mm(5.2),mm(9.6),.03,.02,mm(2.5),SAT));g.add(k.rbox(mm(4.4),mm(8.8),.01,mm(2.1),HOLE,0));add(g,k.cyl(mm(1.9),.09,LEV,{top:mm(1.6)}),0,mm(1.9),.01);P('focussw',CO(620,g,.38),{zoom:6});CO(606,k.text('AUTO',{h:.045,color:dim}),.84);CO(645,k.text('MAN',{h:.045,color:dim}),.84)}
  P('pushaf',CO(700,rb(mm(3)),.38),{press:1,zoom:6});CO(703,k.text('PUSH\nAUTO',{h:.045,color:dim}),.84)}
 /* ===== flat panel ===== */
 const zp=50;
 {const g=new T.Group,W=mm(33),HH=mm(42.8);g.add(k.frame(W,HH,.02,.012,.05,BLK));add(g,k.rbox(mm(30.6),mm(3),.03,.02,SAT,.01),0,-mm(20.4),.0);add(g,k.rbox(mm(12),mm(3.6),.04,.05,SAT,.015),mm(6),mm(21.4),0);P('audiocover',p5(642,539,g,zp),{zoom:7,at:[mm(6),mm(21.4),.04]})}
 {const g=new T.Group;g.add(k.frame(mm(14),mm(2.6),.02,.012,.03,SAT));g.add(k.rbox(mm(13),mm(1.6),.006,.02,HOLE,0));p5(583,377,g,zp)}
 for(const[i,v]of[[1,488],[2,590]]){const g=new T.Group;g.add(k.ring(mm(6.6),mm(6),.04,SAT));g.add(k.cyl(mm(5.8),.08,BLK,{top:mm(5.4)}));for(let q=0;q<11;q++){const a=-2.2-q*.42,b=k.box(mm(1.2),.012,.004,WHT);b.position.set(Math.cos(a)*mm(4.3),Math.sin(a)*mm(4.3),.08);b.rotation.z=a;g.add(b)}add(g,k.cyl(mm(1.8),.012,SAT),0,0,.08);P('lvl'+i,p5(657,v,g,zp),{turn:1,zoom:6});
  const s=new T.Group;s.add(k.frame(mm(6.6),mm(5.8),.02,.018,.03,SAT));s.add(k.rbox(mm(5.8),mm(5),.008,.02,HOLE,0));add(s,k.rbox(mm(4.6),mm(1.9),.06,.02,LEV,.01),0,mm(1),.008);add(s,k.box(mm(3),.012,.004,WHT),0,mm(1),.068);P('ch'+i+'am',p5(581,v,s,zp),{zoom:6});t5(585,v-34,'AUTO',zp,.055);t5(583,v+34,'MAN',zp,.055);
  add(p5(716,v-39,k.rbox(mm(7),mm(3),.004,.02,WHT,0),zp),k.text('CH-'+i,{h:.058,color:'#111',w:800}),0,0,.008);const c=k.text('▼',{h:.04,color:dim});p5(657,v-51,c,zp+.05)}
 P('display',p5(572,742,rb(mm(3.6)),zp),{press:1,zoom:6});t5(572,705,'DISPLAY',zp);
 {const g=new T.Group;g.add(k.frame(mm(13.6),mm(6),.03,.02,.06,SAT));g.add(k.rbox(mm(12),mm(4.6),.055,.05,BLK,.015));add(g,k.rbox(mm(7),mm(.8),.006,.01,LEV,0),0,mm(.3),.055);P('menu',p5(690,736,g,zp),{press:1,zoom:6});t5(690,705,'MENU',zp)}
 {const g=new T.Group;g.add(k.frame(mm(11.6),mm(6.2),.03,.02,.03,SAT));g.add(k.rbox(mm(10),mm(4.8),.055,.03,BLK,.015));P('thumb',p5(571,834,g,zp),{press:1,zoom:6});t5(571,803,'THUMBNAIL',zp)}
 {const g=new T.Group;g.add(k.frame(mm(18),mm(14.6),.05,.06,.06,SAT));g.add(k.rbox(mm(8.4),mm(13),.01,.03,HOLE,0));const w=k.wheel(mm(7),mm(7),{m:BLK});w.position.z=-mm(2.8);g.add(w);g.userData.turn=w.userData.turn;P('selset',p5(690,857,g,zp),{turn:1,zoom:6});t5(688,803,'SEL/SET',zp)}
 {const s=rs([[-.2,.02],[-.2,-.13],[.36,-.13],[.36,-.115],[-.185,-.115],[-.185,.02]]);p5(571,840,k.ext(s,.003,M(dim,.6),0),zp)}
 P('slotsel',p5(799,808,rb(mm(2.9),1.34),zp),{press:1,zoom:6});t5(848,797,'SLOT\nSEL',zp,.058);
 {const g=new T.Group;g.add(k.frame(mm(20.4),mm(8),.035,.03,mm(3.6),SAT));g.add(k.rbox(mm(17),mm(5.2),.01,mm(2.4),HOLE,0));const n=new T.Group;n.add(k.rbox(mm(8),mm(4.8),.07,.05,LEV,.015));for(const q of[-.03,.03])add(n,k.box(.02,mm(4.2),.02,DSIL),q,0,.07);add(g,n,0,0,.01);P('power',p5(866,381,g,zp),{zoom:6});t5(798,357,'I',zp,.09);t5(868,350,'● ●',zp,.03);
  const o=new T.Group,r=k.ring(.05,.036,.004,WHT);o.add(r);add(o,k.box(.034,.05,.006,BODY),0,.045,.002);add(o,k.box(.012,.05,.006,WHT),0,.045,.004);p5(941,358,o,zp+.05)}
 /* key plate under the front block */
 {const c=S5(357,858);L(c[0],c[1],49.4,k.rbox(mm(48.2),mm(24.8),mm(2),.13,DARK,.04));const z=51.4;L(c[0],c[1],z,k.frame(mm(47),mm(23.6),.02,.02,.11,SAT));const w=S5(357,893);L(w[0],w[1],z,k.rbox(mm(43),mm(10),.015,.08,BLK,0));
  for(const[id,u,t]of[['gain',259,'ISO/GAIN'],['wb',355,'WHT BAL'],['shutter',451,'SHUTTER']]){const g=new T.Group;g.add(k.rbox(mm(12.2),mm(4.4),.06,.02,BLK,.015));if(id=='wb')add(g,k.cyl(.014,.004,WHT),0,0,.06);P(id,p5(u,827,g,z),{press:1,zoom:6});t5(u,801,t,z)}
  const tog=(q)=>{const g=new T.Group;g.add(k.rbox(mm(3.8),mm(7),.006,mm(1.8),HOLE,0));add(g,k.cyl(mm(1.5),.1,SIL,{top:mm(1.2),seg:24}),0,mm(q),.006);return g};
  P('gainsw',p5(283,898,tog(0),z+.5),{zoom:6});P('wbsw',p5(383,898,tog(-1.8),z+.5),{zoom:6});
  for(const[u,v,t]of[[316,884,'■ L'],[316,898,'■ M'],[316,912,'■ H'],[416,884,'■ B'],[416,898,'■ A'],[434,912,'■ PRESET']])t5(u,v,t,z+.9,.046)}
 {/* cable loop for the shoulder strap, side picture (820..930, 205..245) */
  const g=new T.Group,q=[[118,120],[119,125],[122,127],[129.6,127],[132,125],[133.4,120]].map(([x,h])=>[X(x),H(h),Z(26.6)]);g.add(tube(q,mm(1),DSIL));sc.add(g);P('strapL',g,{zoom:6,n:[0,.35,1],at:[X(125.6),H(127),Z(26.6)]})}
 /* ===== card door and card bay ===== */
 const BZ=[23.4,49];
 {const cut=(d,a,b)=>ins(O,d).slice(1,6);
  /* bay plate behind the door: drawn just outside the body so it can be seen */
  const rx=h=>Math.max(152.4,rx0(h)),rx0=h=>{for(let i=0;i<O.length-1;i++){const a=O[i],b=O[i+1];if(h<=a[1]&&h>=b[1])return a[0]+(b[0]-a[0])*(a[1]-h)/((a[1]-b[1])||1)}return 145};
  const bay=[[24,38.4],[24,93.6],[44,93.6],[44,38.4]];
  add(RG,k.rbox(mm(20.6),mm(55.2),.03,.05,DARK,.005),-Z(34),H(66),X(152.6));
  const bp=(z,h,o)=>RP(z,h,153.6,o);
  const sl=(l)=>{const g=new T.Group;g.add(k.rbox(mm(3),mm(l),.012,.02,HOLE,0));g.add(k.frame(mm(3.8),mm(l+.8),.03,.014,.03,SAT));return g};
  P('slotA',bp(33,79,sl(25.4)),{zoom:7});P('slotB',bp(38,63,sl(26.4)),{zoom:7});
  const la=()=>k.rbox(mm(1.4),mm(3.6),.03,.02,M('#8a8e90',.35,.1),.006);P('lampA',bp(28.8,72,la()),{zoom:5});P('lampB',bp(42.4,72,la()),{zoom:5});
  bp(28.8,67.6,k.text('A',{h:.09,color:dim}));bp(42.4,67.6,k.text('B',{h:.09,color:dim}));bp(38.6,90.6,k.text('SD/MS',{h:.075,color:dim}));bp(42.4,54,k.text('SD',{h:.075,color:dim}));for(const h of[88.6,54.6])bp(27.6,h,scr(.055,DSIL));
  {const g=new T.Group,s=rs([[-.05,.15],[.03,.15],[.06,.1],[.06,-.1],[.03,-.15],[-.05,-.15]]);s.holes.push(rs([[-.03,.13],[.02,.13],[.045,.09],[.045,-.09],[.02,-.13],[-.03,-.13]],0,T.Path));g.add(k.ext(s,.03,GOLD,.003));g.add(k.rbox(.08,.26,.008,.02,HOLE,0));add(g,k.box(.018,.18,.026,BLK),0,0,0);P('usb',bp(33,45,g),{zoom:5});bp(39.6,45.4,k.text('MULTI',{h:.07,color:dim}))}
  /* the door: outer shell of side and rear */
  const g=k.group(sc,0,0,0),hs=[93.8,92,80,68,56,49,42,38.2],ring=(d,z,f)=>[z,[[S5(778,0)[0]+f,93.8+0],...hs.map(h=>[rx(h)-d,h]),[S5(778,0)[0]+f,38.2]]];
  const sh=(x0,z0,x1,z1,m)=>{const R=hs.map(h=>[[x0(h),h,z0],[x1(h),h,z1]]);return R};
  {const v=[],id=[],sec=h=>{const r=rx(h);return[[109,50.2],[r-7.4,50.2],[r-1.6,47.4],[r+2.6,41.6],[r+3,23.2],[r+1.4,23.2],[r+1,41],[r-2.4,46.2],[r-7.6,48.8],[109,48.8]]},n=10;hs.forEach(h=>sec(h).forEach(([x,z])=>v.push(X(x),H(h),Z(z))));for(let j=0;j<hs.length-1;j++)for(let i=0;i<n;i++){const a=j*n+i,b=j*n+(i+1)%n;id.push(a,a+n,b,b,a+n,b+n)}for(const j of[0,hs.length-1])for(let i=0;i<n/2-1;i++){const a=j*n+i,b=a+1,c=j*n+n-1-i,d=c-1;id.push(a,b,c,b,d,c)}
   const gg=new T.BufferGeometry;gg.setAttribute('position',new T.Float32BufferAttribute(v,3));gg.setIndex(id);const o=gg.toNonIndexed();o.computeVertexNormals();const q=k.mesh(o,BODY.clone());q.material.side=T.DoubleSide;g.add(q)}
  const lf=k.face(g,'left',0,0,0),rg=k.face(g,'rear',0,0,0);
  for(const v of[415,765]){const a=S5(778,v);add(lf,k.box(mm(36),.012,.01,HOLE),X(127),H(a[1]>60?93.4:38.7),Z(50.2))}add(lf,k.box(.012,mm(54.6),.01,HOLE),X(109.4),H(66),Z(50.2));
  add(lf,k.text('4K',{h:.24,color:'#a9adb0'}),X(125.6),H(84.6),Z(50.2)+.012);
  /* window over the lamps, finger notch */
  add(rg,k.rbox(mm(13.6),mm(12.6),.02,.05,M('#565b60',.18,.3),.004),-Z(33),H(74.6),X(156.2));for(const[t,z]of[['B',36.4],['A',30]])add(rg,k.text(t,{h:.1,color:'#d8dcdc'}),-Z(z),H(77),X(156.2)+.026);
  add(rg,k.frame(mm(5),mm(19),.03,.02,mm(2.4),SAT),-Z(28),H(52),X(153.4));
  P('door',g,{zoom:9,n:[1,.15,.5],at:[X(155),H(60),Z(38)]});doors.push(f=>g.position.set(-f*mm(9),0,f*mm(30)))}
 /* ===== rear: lamp, sensor, release, battery ===== */
 {const s=plane([X(152),H(100.6),Z(37)],[0,0,-1],[1,.2,0]),g=new T.Group;add(g,k.rbox(mm(16.4),mm(9.4),.03,.05,M('#2a2c2f',.25,.2),.01));P('sensor',add(s,g,0,0,0),{zoom:6,at:[mm(4.6),0,.04]});const l=k.rbox(mm(3.4),mm(5),.03,.05,M('#d9dcdb',.35,0),.01);P('lampR',add(s,l,-mm(4),0,.03),{zoom:6})}
 {const g=new T.Group;g.add(k.rbox(mm(17),mm(11),mm(4),.06,SAT,.04));add(g,k.text('BATT\nRELEASE',{h:.075,color:'#6a6e70'}),0,0,mm(4)+.004);P('batrel',RP(13,95,142,g),{press:1,zoom:7});bx(100,143,4.5,21.5,89.6,100.4,BLK,.02)}
 {const g=new T.Group;sc.add(g);add(g,k.rbox(mm(33),mm(70),mm(40),.08,DARK,.04).translateZ(0),0,0,0);g.children[0].rotation.y=A/2;g.children[0].position.set(X(100),H(42.6),Z(8.6));const f=k.face(g,'rear',X(140),H(0),0);add(f,k.rbox(mm(22),mm(57),.008,.06,M('#17181a',.45),0),-Z(9.6),mm(47),0);add(f,k.cyl(mm(4),.012,BLK),-Z(12),mm(60),.008);add(f,k.cyl(mm(1.6),.018,WHT),-Z(12),mm(60),.008);const c=k.text('CHECK',{h:.08,color:dim});c.rotation.z=A/2;add(f,c,-Z(12),mm(49),.014);for(let i=0;i<4;i++)add(f,k.cyl(.02,.012,DSIL),-Z(12),mm(25+i*4.4),.008);add(f,k.frame(mm(3.6),mm(20),.012,.01,.02,DSIL),-Z(12),mm(31.6),.006);P('battery',g,{zoom:9,n:[1,.1,.15],at:[X(140),H(45),Z(8.6)]})}
 {/* covers of the headphone and DC IN jacks on the lower rear curve */
  const cv=(x,h,n,w,l,round)=>{const e=plane([X(x),H(h),Z(41)],[0,0,-1],n),g=new T.Group;g.add(k.rbox(mm(w),mm(l),mm(2.4),mm(round?w/2-.2:2),SAT,.03));add(e,g,0,0,mm(-.6));return[g,e]};
  const[a]=cv(145.4,28.6,[1,-.72,.1],11.4,11.4,1);add(a,k.ring(mm(3.6),mm(3.2),.008,LEV),0,0,mm(2.4));const t=k.rbox(mm(10),mm(5.4),mm(2),.05,SAT,.03);add(a,t,-mm(8),-mm(1),0);P('phones',a,{zoom:6,n:[-.3,-.2,1]});
  const[b]=cv(135.4,14.6,[1,-1.1,.05],16,10,0);add(b,k.rbox(mm(6),mm(8),mm(2.6),.04,SAT,.03),mm(6),mm(1),mm(1.6));P('dcin',b,{zoom:6,n:[-.3,-.1,1]});
  sc.add(tube([[X(124),H(9),Z(36)],[X(128),H(5.6),Z(36)],[X(132),H(7),Z(36)],[X(131),H(12),Z(36)]],mm(1.1),SAT))}

 /* ===== grip side ===== */
 slab([[100,121.5],[100,.6],...[...O].reverse(),[145,121.5]].slice(1),-30,-21,BODY,.02);
 {/* rear block with the NFC mark; sloping shoulder */
  const b=pr([[-29,[[132,121.5],[96,121.5],[94,112],[80,93],[92,64],[106,37],[132,37]]],[-31,[[132,121.5],[97,121.5],[95,112],[80.6,93],[92.4,64],[106.4,37],[132,37]]],[-53,[[131,104],[101,104],[98.6,103],[86,92],[99.5,65],[115,37],[131,37]]]],BODY);
  const n=k.group();n.add(k.rbox(.13,.16,.006,.02,M('#3a3d40',.6),0));add(n,k.text('N',{h:.11,color:'#c9cdce',w:800}),0,0,.01);const p=K7(292,393);P('nmark',Q(p[0],p[1],53,n),{zoom:6});
  add(plane([X(116),H(112.8),Z(-42)],[-1,0,0],[0,23,-17.5]),k.text('',{h:.05}),0,0,0)}
 {/* cheek with the three covers, turned to the rear */
  const ed=[[119,144],[108,149],[92,151],[68,151.6],[49,150],[37,147]];
  pr([[-22,[...ed.map(([h,x])=>[x,h]),[128,37],[128,119]]],[-29,[...ed.map(([h,x])=>[x-1.4,Math.min(h,118)]),[128,37],[128,118]]],[-52.6,[[131,104.2],[131.4,100],[131.6,92],[131.6,68],[131.6,49],[131,37],[128,37],[128,104.2]]]],BODY);
  const n=[23.6,0,-18.4].map(v=>v/30),CP=(h,o,up=.0)=>add(plane([X(140.8),H(h),Z(-40.8)],[-18.4,0,-23.6],n),o,0,0,up);
  const flap=(w,l,t)=>{const g=new T.Group;g.add(k.rbox(mm(w),mm(l),mm(2.2),.06,SAT,.035));g.add(add(g,k.rbox(mm(5),mm(l*.5),mm(3.2),.05,SAT,.03),mm(w/2-1.6),mm(1),0));return g};
  {const g=flap(26,22);add(g,k.ring(mm(7.4),mm(6.6),.02,BLK),-mm(2.4),0,mm(2.2));add(g,k.text('SDI\nOUT',{h:.09,color:'#878b8d'}),-mm(2.4),0,mm(2.2)+.01);P('sdi',CP(104,g),{zoom:6})}
  {const g=flap(27,28);add(g,k.frame(mm(12),mm(20),.02,.014,.05,BLK),-mm(3.4),0,mm(2.2));const t=k.text('HDMI',{h:.12,color:'#878b8d'});t.rotation.z=A/2;add(g,t,-mm(3.4),0,mm(2.2)+.01);P('hdmi',CP(76.6,g),{zoom:6})}
  {const g=flap(26,22);const q=new T.Group;for(const[x,y]of[[0,2.4],[-3,-2],[3,-2]])add(q,k.frame(mm(2.6),mm(2.2),.006,.012,.01,M('#878b8d',.6)),mm(x),mm(y),0);add(q,k.box(mm(6),.01,.006,M('#878b8d',.6)),0,0,0);add(q,k.box(.01,mm(1.4),.006,M('#878b8d',.6)),0,mm(.7),0);add(g,q,-mm(3),0,mm(2.2)+.004);P('lan',CP(50.6,g),{zoom:6})}}
 {/* INPUT 1 block: jack faces the rear */
  loft([[102,[-30,-49,-56,-56,-50,-30],[40,40,35,4,.6,.6]],[72,[-30,-49,-56,-56,-50,-30],[39,39,34,4,.6,.6]],[62,[-30,-43,-50,-50,-46,-30],[30,30,26,4,.6,.6]]].map(([x,z,h])=>z.map((q,i)=>[x,h[i],q])),BODY);
  slab([[101,39],[101,.6],[120,.6],[134,17],[142,29],[145,37],[101,37]],-31,-21,BODY,.02);
  const g=new T.Group;g.add(k.cyl(mm(12.4),mm(4),SAT,{seg:60}));add(g,k.cyl(mm(9.6),mm(1.4),SAT,{seg:60,top:mm(9)}),0,0,mm(4));add(g,k.rbox(mm(7),mm(12),mm(5),.05,SAT,.03),mm(11),0,0);add(RG,g,-Z(-42),H(21),X(102));P('input1',g,{zoom:7});
  const s=new T.Group;s.add(k.frame(mm(9.4),mm(5.4),.03,.02,mm(2.4),SAT));s.add(k.rbox(mm(8.6),mm(4.6),.01,mm(2.2),HOLE,0));add(s,k.cyl(mm(2),.07,LEV,{top:mm(1.8)}),0,0,.01);const e=plane([X(82.7),H(37),Z(-52.6)],[-1,0,0],[0,7,-5]);P('in1sw',add(e,s,0,0,0),{zoom:6});Q(82.7,31,56,k.text('LINE  MIC  MIC+48V',{h:.05,color:dim}));Q(86,19,56,k.text('● INPUT 1',{h:.062,color:dim}))}
 /* lower front with the air slots */
 loft([[62,-50],[30,-46],[8,-40],[3,-27]].map(([x,z])=>[[x,27,-28],[x,27,z+5],[x,23,z],[x,4,z],[x,.6,z+5],[x,.6,-28]]),BODY);
 {const g=new T.Group;sc.add(g);for(let i=0;i<6;i++){const s=k.box(mm(47),mm(1.5),mm(1.2),HOLE);s.position.set(X(36),H(7+i*2.9),Z(-46.4));s.rotation.y=-.135;g.add(s)}P('airlow',g,{zoom:8,n:[-.15,0,-1],at:[X(50),H(14),Z(-48)]})}
 {const g=new T.Group;sc.add(g);bx(30,67,-31.6,-30.5,89.4,108.6,HOLE,0,g);for(let i=0;i<7;i++){const s=k.box(mm(38),mm(1.4),mm(2.4),BODY);s.position.set(X(48.4),H(90.4+i*2.9),Z(-31.6));s.rotation.x=.3;g.add(s)}P('airup',g,{zoom:8,n:[0,0,-1],at:[X(52),H(100),Z(-32)]})}
 {/* cone of the grip mount and the arm towards the rear block */
  const c=(r,z)=>Array.from({length:40},(_,i)=>[31.3+Math.cos(i*A/20)*r,Math.min(62.5+Math.sin(i*A/20)*r,96)]);
  pr([[-28,c(43)],[-39.4,c(31)],[-40,c(30)]],BODY);
  pr([[-29,[[60,30],[104,30],[96,66],[60,96]]],[-39,[[56,42],[98,36],[88,58],[54,82]]]],BODY);
  const g=new T.Group;g.add(k.ring(mm(26.8),mm(19.6),mm(2.4),SAT));for(let i=0;i<8;i++){const a=i*A/4+.4;add(g,scr(.05),Math.cos(a)*mm(23.4),Math.sin(a)*mm(23.4),mm(2.4))}add(g,k.cyl(mm(1.4),.012,WHT),0,mm(23.4),mm(2.4));
  add(g,k.cyl(mm(19.4),mm(.6),BLK,{seg:60}));add(g,k.cyl(mm(14),mm(2),SAT,{seg:60}));for(let i=0;i<4;i++){const a=i*A/2+.3;add(g,k.ring(mm(1.9),mm(1.1),mm(.6),DSIL),Math.cos(a)*mm(9.6),Math.sin(a)*mm(9.6),mm(2));add(g,k.cyl(mm(1.1),mm(1.6),DSIL),Math.cos(a+.8)*mm(10.4),Math.sin(a+.8)*mm(10.4),mm(2))}add(g,k.ring(mm(4.4),mm(2.8),mm(1),DSIL),0,0,mm(2));for(let i=0;i<3;i++){const s=new T.Shape,a0=i*2*A/3;s.absarc(0,0,mm(19.8),a0,a0+.8,false);s.absarc(0,0,mm(17),a0+.8,a0,true);add(g,k.ext(s,mm(1),SIL,.004),0,0,mm(1.6))}
  P('gripmount',Q(31.3,62.5,40,g),{zoom:8,n:[.3,.2,1],at:[mm(23.4),0,mm(2.4)]});
  const l=new T.Group;l.add(k.rbox(mm(8.6),mm(5.6),mm(3.4),.06,SAT,.03));for(const q of[-2,0,2])add(l,k.cyl(mm(.55),.012,DSIL,{seg:12}),mm(q),0,mm(3.4));P('griprel',Q(35.8,30.4,38.6,l),{press:1,zoom:6});Q(49,28,46.8,k.text('GRIP\nRELEASE',{h:.05,color:dim}))}
 {/* LCD screen connection jack: slanted strip */
  const e=plane([X(86.4),H(98.6),Z(-37.4)],[-16.6,-19.6,0],[.35,.1,-1]),g=new T.Group;e.add(g);g.add(k.rbox(mm(25.6),mm(6.6),mm(3),.04,SAT,.03));add(g,k.rbox(mm(20),mm(3.2),.014,.03,HOLE,0),0,0,mm(3));add(g,k.rbox(mm(17),mm(1),mm(1.4),.008,BLK,0),0,0,mm(2.4));P('lcdjack',g,{zoom:6});bx(74,96,-36.4,-30,90,108,BODY,.06);const q=K7(374,360);Q(q[0]-2,q[1],33,k.text('LCD ▲',{h:.066,color:dim}))}
 {const g=new T.Group;g.add(k.ring(mm(4.6),mm(3),mm(1.6),SAT));g.add(k.cyl(mm(2.9),mm(1),BLK));add(g,k.ring(mm(2),mm(1.3),mm(.8),GOLD),0,0,mm(1));const e=plane([X(89),H(50.6),Z(-39.6)],[-1,0,0],[.1,.25,-1]);P('remote',add(e,g,0,0,0),{zoom:5});add(e,k.text('REMOTE',{h:.055,color:dim}),0,mm(6.6),.01)}
 {/* strap point, tape hook and sensor position mark, on their bracket */
  slab([[8,121.4],[8,107],[26,107],[42,110],[42,121.4]],-39,-29,BODY,.05);const g=new T.Group;g.add(k.frame(mm(14.6),mm(6.2),mm(2),mm(1.5),mm(3),SAT));g.add(k.rbox(mm(11),mm(3),.006,mm(1.4),HOLE,0));P('strapR',Q(31.4,115,38.8,g),{zoom:6});
  const h=new T.Group;h.add(k.cyl(mm(3.6),mm(2),SAT,{seg:32}));add(h,k.cyl(mm(2.6),mm(11),SIL,{seg:32}),0,0,mm(2));add(h,k.cyl(mm(1.9),mm(2.4),SIL,{seg:32}),0,0,mm(9));add(h,k.cyl(mm(3.2),mm(2),SIL,{seg:32}),0,0,mm(11));P('tape',D(17.5,-34,119.4,h),{zoom:6,n:[.7,.6,.35]});
  const m=new T.Group;m.add(k.ring(mm(1.7),mm(1.3),.004,WHT));m.add(k.box(.012,mm(5.4),.005,WHT));P('sensorpos',Q(17.5,113,39.05,m),{zoom:5})}
 }
 {
 const bx=(x0,x1,z0,z1,h0,h1,m=BODY,b=.03,par=sc)=>add(par,k.rbox(mm(x1-x0),mm(h1-h0),mm(z1-z0),Math.max(.03,b*1.4),m,b),X((x0+x1)/2),H((h0+h1)/2),Z(z0));
 const K4=(u,v,r)=>[.3221*u-167.8,305.7-.3234*v,...(r?[r]:[])];
 const GRY=M('#232527',.8,.04);
 /* skh: smooth body through level rings [h, cx, cz, rx, rz, power] */
 const skh=(S,m,nr=56,nh=36,par=sc)=>{const V=i=>S.map(s=>s[i]),L=(a,t)=>{const c=new T.CatmullRomCurve3(a.map(v=>new T.Vector3(v,0,0)),false,'catmullrom',.45);return c.getPoint(t).x},A6=[0,1,2,3,4,5].map(V),pos=[],idx=[];
  for(let i=0;i<=nh;i++){const [h,cx,cz,rx,rz,p]=A6.map(a=>L(a,i/nh));for(let j=0;j<nr;j++){const a=j/nr*2*A,c=Math.cos(a),s=Math.sin(a),q=2/p;pos.push(X(cx+Math.sign(c)*Math.abs(c)**q*rx),H(h),Z(cz+Math.sign(s)*Math.abs(s)**q*rz))}}
  for(let i=0;i<nh;i++)for(let j=0;j<nr;j++){const a=i*nr+j,b=i*nr+(j+1)%nr;idx.push(a,a+nr,b,b,a+nr,b+nr)}
  for(const i of[0,nh]){const c=pos.length/3,s=S[i?S.length-1:0];pos.push(X(s[1]),H(s[0]),Z(s[2]));for(let j=0;j<nr;j++){const a=i*nr+j,b=i*nr+(j+1)%nr;i?idx.push(c,b,a):idx.push(c,a,b)}}
  return add(par,mesh(pos,idx,m))};

 /* ===== viewfinder: base, tube, eyecup ===== */
 {const D=(w,b,t,f=1)=>[[-w+1,b,5],[w-1,b,5],[w,b+(t-b)*.55,8],[w*.5,t,9],[-w*.5,t,9],[-w,b+(t-b)*.55,8]];
  slab([[104,121],[106,127],[112,129.4],[128,129.4],[128,121]],-20,20,BODY,.06);
  fr(D(20,110,131.4),124,150,BODY,.05);const g=new T.Group;sc.add(g);const f=k.face(g,'front',0,0,0),r=k.face(g,'rear',0,0,0),ex=(p,x0,x1,m,b=.05)=>{const s=rs(p.map(([z,h,q])=>[Z(z),H(h),q/30]));add(f,k.ext(s,mm(x1-x0),m,b),0,0,-X(x1))};
  ex(D(21.5,107,132.6),148,161,SAT);ex(D(22.6,105.6,134),161.6,170,RUB,.1);
  const e=new T.Group;add(e,k.rbox(mm(36),mm(20),.02,.16,BLK,.01),0,0,0);add(e,k.frame(mm(20),mm(15.6),.03,.03,.1,SAT),0,0,.02);add(e,k.rbox(mm(16.4),mm(12),.04,.06,GLOSS,0),0,0,.01);const c=k.screen(mm(13.4),mm(9),640,(x,w,h)=>{x.fillStyle='#0a0f12';x.fillRect(0,0,w,h)});add(e,c,0,0,.054);
  add(r,e,0,H(119.4),X(170));P('vf',e,{zoom:8});const y=k.rbox(mm(4.6),mm(9.4),.03,mm(2.2),M('#1b1016',.15,.4),.01);P('eyesensor',add(r,y,-mm(14.6),H(119.4),X(170)+.02),{zoom:6});
  const lab=k.face(g,'right',0,0,0);const w=k.group();w.add(k.rbox(mm(4),mm(11),mm(1.6),.02,BLK,.01));for(let i=0;i<8;i++)add(w,k.box(mm(4),mm(.5),.02,LEV),0,mm(-4.6+i*1.3),mm(1.6));P('diopter',add(lab,w,-X(157),H(114.5),Z(21)),{turn:1,zoom:6});}

 /* things you can take off: collect what a block adds, so one switch can hide it. Parts keep their own face, so buttons still move the right way */
 const FC=[sc,TG,LF,RS,FF,RG],XT={},wrap=(id,fn)=>{const had=FC.map(f=>new Set(f.children));fn();XT[id]=FC.map((f,i)=>{const n=f.children.filter(c=>!had[i].has(c)),g=k.group();n.forEach(c=>g.add(c));f.add(g);return g})};
 wrap('handle',()=>{
 /* ===== handle: side outline from the picture ===== */
 {const g=new T.Group;sc.add(g);
  const OUT=[[430,360,4],[455,363],[700,363,2],[745,363,14],[768,388,10],[848,512,8],[853,530,4],[851,569,1],[535,569,2],[520,585,6],[500,584,6],[465,568,4],[425,540,14],[404,505,10],[398,460,6],[384,424,8],[358,414,4],[350,400,2],[352,384,2],[395,378]].map(p=>K4(...p)),
   IN=[[455,421,10],[482,427,10],[508,440,6],[560,437,20],[694,426,8],[722,427,10],[742,444,8],[795,540,6],[792,551,4],[522,551,10],[445,512,16],[430,478,8],[428,447,8]].map(p=>K4(...p));
  g.add(slab(OUT,-13,13,HAN,.1,IN));
  /* soft lower grip of the bar */
  g.add(slab([[420,440,3],[432,408,8],[456,393,6],[694,393,3],[694,426,2],[560,436,20],[508,439,6],[482,426,8],[456,420,8],[432,443,3]].map(p=>K4(...p)),-14.4,14.4,GRY,.07));
  for(const s of['left','right'])for(let i=0;i<6;i++){const f=k.face(g,s,0,0,0),a=K4(462,398+i*4),b=K4(690,398+i*4),q=k.box(mm(b[0]-a[0]),.012,.01,BLK);add(f,q,(s=='left'?1:-1)*X((a[0]+b[0])/2),H(a[1]),Z(14.5))}
  P('handle',g,{zoom:12,n:[.1,.3,1],at:[X(30),H(180),Z(14)]});
  /* wide head with the controls */
  const hd=vext([[-113.6,-16,10],[-113.6,16,10],[-106,22,8],[-52,22,6],[-34,18,6],[-26,12.6],[-26,-12.6],[-34,-18,6],[-52,-24,6],[-106,-22,8]],178,190.4,HAN,.12,g);
  slab([[-112,180],[-110,175.6,3],[-60,172,4],[-44,172,3],[-30,178],[-30,181],[-112,181]],-17,17,HAN,.08);
  add(LF,(()=>{const q=new T.Group;return q})(),0,0,0);
  const TP=(x,z,o,up=0)=>D(x,z,190.4+3.6*0+up,o);
  {const m=new T.Group;m.add(k.rbox(mm(31),mm(23),.03,mm(5),SAT,.02));for(let i=0;i<9;i++)for(let j=0;j<13;j++)add(m,k.cyl(.012,.004,HOLE,{seg:8}),mm(-12+j*2),mm(-8+i*2),.03);P('intmic',TP(-99,0,m,3),{zoom:7})}
  {const g=new T.Group;add(g,k.rbox(mm(26),mm(23),.03,.08,SAT,.01));add(g,k.rbox(mm(18.6),mm(18),.012,.02,HOLE,0),0,-mm(1),.03);for(const s of[-1,1]){add(g,k.box(mm(1.2),mm(18.6),mm(2),SIL),s*mm(10),-mm(1),.02);add(g,k.box(mm(3.2),mm(18.6),.02,SIL),s*mm(8.8),-mm(1),mm(2.4))}add(g,k.box(mm(21.2),mm(1.2),mm(2),SIL),0,mm(8.4),.02);add(g,k.cyl(mm(2.2),.02,DSIL,{seg:24}),0,-mm(2),.035);P('mishoe',TP(-74,0,g,3),{zoom:7})}
  {const g=new T.Group,r=mm(6);g.add(k.ring(r,r*.72,.09,SAT));const l=add(g,k.rbox(mm(5),mm(6),.08,.03,SAT,.02),-mm(5),-mm(4.6),0);l.rotation.z=-.8;g.add(k.cyl(r*.66,.1,BLK,{top:r*.6}));add(g,k.cyl(.035,.008,M('#c22a33',.45,.1)),0,0,.1);P('hrec',TP(-48,-12,g,3),{press:1,zoom:6})}
  {const g=new T.Group;g.add(k.frame(mm(10),mm(19),.03,.03,.08,SAT));g.add(k.rbox(mm(8.4),mm(17.4),.01,.07,HOLE,0));const s=rs([[-.28,0,.03],[-.27,.13,.05],[-.12,.06,.1],[.12,.06,.1],[.27,.13,.05],[.28,0,.03]]),e=k.ext(s,mm(7.4),LEV,.02);e.rotation.set(A/2,A/2,0);e.position.set(-mm(3.7),0,.02);g.add(e);P('hzoom',TP(-48,6,g,3),{zoom:6})}
  /* rosettes: LCD points at the rear (both sides) and at the front (operator's side) */
  const ro=(x,h,z,s)=>{const q=new T.Group;q.add(k.cyl(mm(8.4),mm(2),SAT,{seg:60}));for(let i=0;i<8;i++){const a=i*A/4;add(q,k.cyl(mm(1.5),.006,HOLE,{seg:18}),Math.cos(a)*mm(6.2),Math.sin(a)*mm(6.2),mm(2))}add(q,k.ring(mm(3.6),mm(2.9),.02,DSIL),0,0,mm(2));add(q,k.cyl(mm(2.9),.008,HOLE),0,0,mm(2));return add(k.face(g,s,0,0,0),q,(s=='left'?1:-1)*X(x),H(h),Z(z))};
  const c=K4(745,405);P('lcdpoint',ro(c[0],c[1],13,'left'),{zoom:6});ro(c[0],c[1],13,'right');
  /* feet: two knobs */
  const kn=new T.Group;for(const x of[25.4,65.1]){const q=new T.Group;q.add(k.cyl(mm(11.2),mm(6),SAT,{seg:60,top:mm(10.8)}));for(let i=0;i<20;i++){const a=i*A/10;const b=k.box(mm(1),mm(1.8),mm(5),BLK);b.position.set(Math.cos(a)*mm(11),Math.sin(a)*mm(11),mm(3));b.rotation.z=a;q.add(b)}add(q,k.cyl(mm(9.4),mm(1),SAT,{seg:60,top:mm(8.6)}),0,0,mm(6));kn.add(q);q.position.set(0,-X(x),H(127.6))}TG.add(kn);P('hscrews',kn,{turn:0,zoom:8,n:[-.6,-.4,1],at:[0,-X(65.1),H(134)]});
  {const s=vext([[-14,-17,8],[92,-17,6],[92,17,6],[-14,17,8]],121.7,124,HAN,.03,g)}
  /* accessory shoe */
  {const g=new T.Group;g.add(k.rbox(mm(20),mm(24),mm(1.6),.03,SAT,.01));for(const s of[-1,1]){add(g,k.box(mm(1.6),mm(24),mm(4.6),SAT),s*mm(9.4),0,mm(1.4));add(g,k.box(mm(4),mm(24),mm(1.4),SAT),s*mm(8),0,mm(4.8))}add(g,k.box(mm(11.6),mm(22),.02,DSIL),0,0,mm(1.6));add(g,k.text('↑',{h:.28,color:'#4a4d50'}),0,0,mm(1.6)+.024);P('accshoe',D(54,0,188.2,g),{zoom:7})}
  /* cable clampers: on the top edge, at the foot of the handle and under the INPUT 2 box */
  const cg=new T.Group;sc.add(cg);const cl=(x,h,z,ax,n)=>{const e=plane([X(x),H(h),Z(z)],ax,n,cg);e.add(k.rbox(mm(13),mm(6),mm(1.8),.03,SAT,.02));for(const s of[-1,1]){const q=k.mesh(new T.TorusGeometry(mm(2.6),mm(.8),10,24,A*1.35),SAT);q.position.set(0,s*mm(3.4),mm(4));q.scale.z=4.4;q.rotation.set(0,A/2,0);e.add(q)}};cl(47,121.6,-27,[1,0,0],[0,1,0]);const b=K4(470,572);cl(b[0],b[1]-1,-3,[0,0,1],[-.55,-1,0]);cl(-77,148.6,-30,[1,0,0],[0,-1,0]);P('clamps',cg,{zoom:7,n:[0,1,-.5],at:[X(47),H(124),Z(-27)]});
 }
 /* ===== INPUT 2 box and microphone holder ===== */
 {bx(-93.4,-52,-51,-16,148.6,183,HAN,.12);const xl=new T.Group,r=mm(10.4);xl.add(k.ring(r,r*.88,.09,SAT));xl.add(k.cyl(r*.9,.016,HOLE));add(xl,k.cyl(r*.78,.07,BLK),0,0,0);for(const q of[[-.42,0],[.18,.42],[.18,-.42]]){add(xl,k.cyl(r*.13,.012,HOLE,{seg:16}),q[0]*r,q[1]*r,.07);add(xl,k.ring(r*.17,r*.12,.012,GOLD),q[0]*r,q[1]*r,.07)}add(xl,k.rbox(mm(5),mm(9),.09,.04,SAT,.02),mm(12),0,0);P('input2',Q(-77.2,163,51,xl),{zoom:6});
  const s=new T.Group;s.add(k.rbox(mm(3.6),mm(10),.02,mm(1.7),HOLE,0));add(s,k.cyl(mm(1.5),.07,LEV,{top:mm(1.3)}),0,0,.02);P('in2sw',Q(-56.4,163.6,51,s),{zoom:6});Q(-64,173.4,51.1,k.text('INPUT 2',{h:.055,color:dim}));Q(-62,163.6,51.1,k.text('LINE\nMIC\nMIC\n+48V',{h:.045,color:dim}));
  const g=new T.Group;sc.add(g);const f=k.face(g,'front',0,0,0),cz=-60,ch=200.6;add(f,k.ring(mm(17.6),mm(14.4),mm(40),SAT),Z(cz),H(ch),-X(-54.6));for(const x of[-54,-91])add(f,k.ring(mm(14.6),mm(12.6),mm(3),RUB),Z(cz),H(ch),-X(x));
  const w=rs([[cz-3,ch+17.4],[cz+3,ch+17.4,3],[-28,ch+1,2],[-28,ch-4,2],[-40,183.6,2],[cz+3,ch-17.4],[cz+13.6,ch-8.6],[cz+15.4,ch],[cz+12,ch+9.4]].map(([z,h,r])=>[Z(z),H(h),(r||0)/30]));add(f,k.ext(w,mm(40),SAT,.03),0,0,-X(-54.6));
  bx(-93,-54,-30,-26,ch-6,ch+1,SAT,.05,g);const lv=k.rbox(mm(15),mm(12),mm(3),.05,SAT,.03);const e=plane([X(-75),H(ch-14.6),Z(cz-10.6)],[-1,0,0],[0,-.72,-.7],g);e.add(lv);add(e,k.rbox(mm(12),mm(3),mm(2),.03,LEV,.02),0,-mm(3),mm(3));
  P('micholder',g,{zoom:9,n:[-.3,.5,-1],at:[X(-75),H(208),Z(cz-16)]})}

 {
 /* ===== LCD screen on its clamp: place as in the square-on side picture ===== */
 {const a=new T.Group;sc.add(a);const lf=k.face(a,'left',0,0,0),up=plane([0,0,0],[1,0,0],[0,1,0],a);
  add(lf,k.cyl(mm(9.4),mm(10),SAT,{seg:60}),X(-62.8),H(186),Z(22));add(lf,k.cyl(mm(8.4),mm(3),SAT,{seg:60,top:mm(7.4)}),X(-62.8),H(186),Z(32));bx(-71,-54.6,23,33,186,213,SAT,.1,a);
  add(lf,k.cyl(mm(9.4),mm(26),SAT,{seg:60}),X(-76),H(204.4),Z(18));bx(-76,-54,20,36,205,214.6,SAT,.06,a);
  const kb=new T.Group;kb.add(k.cyl(mm(9),mm(17),SAT,{seg:60,top:mm(7)}));for(let i=0;i<18;i++){const q=i*A/9,b=k.box(mm(.8),mm(1.3),mm(15),BLK);b.position.set(Math.cos(q)*mm(8.1),Math.sin(q)*mm(8.1),mm(8.4));b.rotation.z=q;kb.add(b)}add(up,kb,X(-62.8),-Z(28),H(214.6));P('lcdclamp',kb,{turn:1,zoom:8,n:[.4,-.9,.5]});sc.add(a);
  bx(-72,-58,30,44,176,196,SAT,.1,a);
  /* screen, 117 x 66 mm: from the front picture; 25.7 mm deep: from the side picture */
  const V=k.group(sc,X(-72),H(159),Z(36+58.5)),f=k.face(V,'rear',0,0,0),b=k.face(V,'front',0,0,0),W=mm(117),HT=mm(66);
  f.add(k.rbox(W,HT,mm(12.4),.12,HAN,.05));b.add(k.rbox(W,HT,mm(12.6),.18,HAN,.08));add(f,k.frame(W-.1,HT-.1,.012,.03,.1,SAT),0,0,mm(12.4));
  const sg=new T.Group;add(sg,k.rbox(mm(104),mm(58),.012,.05,GLOSS,0));const c=k.screen(mm(77.5),mm(43.6),1280,(x,w,h)=>{x.fillStyle='#07090a';x.fillRect(0,0,w,h)});add(sg,c,0,0,.014);add(f,sg,0,0,mm(12.4));P('lcd',sg,{zoom:9});
  const t=plane([0,HT/2,mm(4)],[0,0,-1],[0,1,0],V),lsw=new T.Group;lsw.add(k.frame(mm(13),mm(5.4),.03,.02,mm(2),SAT));lsw.add(k.rbox(mm(12),mm(4.4),.01,mm(1.6),HOLE,0));add(lsw,k.rbox(mm(7),mm(4),.05,mm(1.4),LEV,.01),-mm(2),0,.01);P('lcdsw',add(t,lsw,0,0,0),{zoom:6});
  const u=plane([0,-HT/2,mm(8)],[0,0,1],[0,-1,0],V),ms=new T.Group;ms.add(k.frame(mm(11),mm(5.6),.03,.02,mm(2.6),SAT));ms.add(k.rbox(mm(10),mm(4.6),.01,mm(2.2),HOLE,0));add(ms,k.cyl(mm(2),.07,LEV,{top:mm(1.8)}),0,0,.01);P('mirror',add(u,ms,0,0,0),{zoom:6});
  const u2=plane([mm(-3),-HT/2,-mm(26)],[0,0,1],[-.1,-1,0],V);add(u2,k.rbox(mm(32),mm(12),mm(9),.08,SAT,.04),0,0,-mm(4));add(u2,k.cyl(mm(5),mm(11),RUB,{top:mm(3.4),seg:28}),mm(8),0,mm(4));
  const w=(x,h,z)=>[X(x),H(h),Z(z)],cb=tube([w(-76,112,77),w(-68,107,66),w(-46,104.4,40),w(-26,110,8),w(-15,121,-18),w(6,126,-30),w(34,125.6,-33),w(56,126,-34),w(73,122,-40),w(82,110,-50),w(85.6,101,-50)],mm(3),RUB);sc.add(cb);
  const j=plane([X(85.8),H(98.4),Z(-41)],[-16.6,-19.6,0],[.35,.1,-1]);j.add(k.rbox(mm(24),mm(9),mm(11),.06,SAT,.05));P('lcdcable',cb,{zoom:12,n:[-.6,.4,-1],at:w(6,126,-30)})}

 }});
 /* ===== grip ===== */
 wrap('grip',()=>{
 {const g=new T.Group;sc.add(g);const zc=-79;
  add(g,(()=>{const q=k.group();const r=k.face(q,'right',0,0,0);add(r,k.cyl(mm(28),mm(12),SAT,{seg:72,top:mm(26)}),-X(31.3),H(62.5),Z(42.6));return q})());
  const col=skh([[6,28,zc,22,17,3],[9,28,zc,25,19,3],[24,27,zc,24,18.6,2.7],[40,26,zc,22.6,18,2.5],[56,27,zc,24.6,18.4,2.5],[70,26,zc,22.6,18,2.5],[84,27,zc,23.6,19,2.7]],GRY);g.add(col);
  g.add(skh([[2.6,29,zc+3,24,18,3],[5,29,zc+3,28.6,22,3],[11,29,zc+3,28.4,22,3],[13,29,zc+3,27,21,3]],HAN,64,10));
  const cap=skh([[78,20,-74,36,27,3],[80,20,-74,38.6,29.6,3],[88,20,-74,38.4,29.6,2.9],[96,23,-72,34,27,2.8],[103,28,-68,27,22,2.7],[108,32,-65,18,15,2.4],[109.6,33,-64,8,7,2.2]],HAN,72,30);g.add(cap);
  /* fine ribs of the hand grip */
  for(let i=0;i<9;i++){const h=20+i*7,q=k.mesh(new T.TorusGeometry(1,.008,6,60),BLK);const s=h<24?24.2:h<40?23.4:h<56?23.8:h<70?23.8:23.2;q.rotation.x=A/2;q.position.set(X(26.6),H(h),Z(zc));q.scale.set(mm(s),mm(18.1),1);g.add(q)}
  const on2=(x,z,o,ax=[0,0,-1])=>on(cap,[x,170,z],[0,-1,0],ax,o,.0);
  const lev=(()=>{const q=new T.Group;q.add(k.frame(mm(11),mm(20),.03,.03,.1,SAT));const s=rs([[-.32,0,.03],[-.31,.16,.05],[-.12,.07,.12],[.12,.07,.12],[.31,.16,.05],[.32,0,.03]]),e=k.ext(s,mm(9),LEV,.02);e.rotation.set(A/2,A/2,0);e.position.set(-mm(4.5),0,.02);q.add(e);return q})();
  const zl=k.group();zl.add(lev);lev.rotation.z=A/2;P('gzoom',(on2(4,-66,zl),zl),{zoom:6});
  P('asg4',(q=>(on2(6,-83,q),q))(rb2(mm(3.6),'4')),{press:1,zoom:6});
  {const q=new T.Group;q.add(k.rbox(mm(12),mm(8),.02,.05,HOLE,0));const w=k.wheel(mm(4.4),mm(7),{m:BLK});w.rotation.z=A/2;w.position.z=-mm(1);q.add(w);q.userData.turn=w.userData.turn;const h=hit(cap,[-60,88,-84],[1,0,0]);const e=plane(h.p.toArray(),[0,0,1],h.n.toArray(),g);e.add(q);P('gdial',q,{turn:1,zoom:6})}
  {const q=rb2(mm(3.6),'6');const h=hit(col,[-60,66,-70],[1,0,0]),e=plane(h.p.toArray(),[0,0,1],h.n.toArray(),g);e.add(q);P('asg6',q,{press:1,zoom:6})}
  /* thumb side, towards the rear */
  P('gstart',(q=>(on2(43,-64,q),q))((()=>{const q=new T.Group,r=mm(4.6);q.add(k.ring(r*1.4,r*1.06,.05,SAT));q.add(k.cyl(r,.06,BLK,{top:r*.9}));add(q,k.cyl(r*.24,.008,M('#c22a33',.45,.1)),0,0,.06);return q})()),{press:1,zoom:6});
  P('grotate',(q=>(on2(32,-57,q),q))((()=>{const q=new T.Group;q.add(k.ring(mm(6.4),mm(5),.04,SAT));add(q,k.rbox(mm(8.4),mm(5.6),mm(4.6),.05,LEV,.04),0,0,0);return q})()),{press:1,zoom:6});
  P('gmulti',(q=>(on2(52,-71,q),q))(stick(mm(4.4))),{press:1,zoom:6});
  P('asg5',(q=>(on2(47,-79,q),q))(rb2(mm(3.6),'5')),{press:1,zoom:6});
  /* hand strap and its loops, on the outside */
  const st=new T.Group;g.add(st);{const w=mm(27),pts=[[9,-93],[20,-104],[44,-108],[66,-108],[82,-105.6],[94,-101]].map(([h,z])=>new T.Vector3(0,H(h),Z(z))),c=new T.CatmullRomCurve3(pts).getPoints(30),v=[],id=[];c.forEach(p=>{for(const[dx,dz]of[[-w/2,0],[w/2,0],[w/2,-.07],[-w/2,-.07]])v.push(X(27)+dx,p.y,p.z+dz)});for(let i=0;i<30;i++)for(let j=0;j<4;j++){const a=i*4+j,b=i*4+(j+1)%4;id.push(a,b,a+4,b,b+4,a+4)}st.add(mesh(v,id,RUB))}
  P('strap',st,{zoom:9,n:[0,0,-1],at:[X(27),H(56),Z(-109)]});
  const lp=new T.Group;g.add(lp);for(const[h,z]of[[95.4,-99.6],[7.6,-96]])lp.add(tube([[X(12),H(h),Z(z+3)],[X(12.6),H(h),Z(z-3)],[X(41.4),H(h),Z(z-3)],[X(42),H(h),Z(z+3)]],mm(1.2),DSIL));P('belt',lp,{zoom:8,n:[.4,.3,-1],at:[X(27),H(95.4),Z(-103)]});
  add(g,tube([[X(52),H(82),Z(-56)],[X(66),H(72),Z(-50)],[X(80),H(58),Z(-49)],[X(89),H(50.8),Z(-52)]],mm(1.8),RUB),0,0,0);const pl=plane([X(89),H(50.8),Z(-42)],[-1,0,0],[.1,.2,-1]);pl.add(k.cyl(mm(4),mm(11),SAT,{seg:32}));
  P('gripbody',cap,{zoom:11,n:[-.6,.4,-1],at:[X(10),H(92),Z(-100)]})}
 });
 for(const id in XT)XT[id].forEach(g=>k.extra(id,g));
 function rb2(r,s){const g=new T.Group;g.add(k.ring(r*1.36,r*1.04,.035,SAT));g.add(k.cyl(r,.055,BLK,{top:r*.9}));if(s)add(g,k.text(s,{h:r*.9,color:dim}),0,0,.062);return g}

 /* ===== underside: tripod sockets, p. 8 ===== */
 {const g=plane([X(56),H(-.2),Z(0)],[1,0,0],[0,-1,0]),q=new T.Group;g.add(q);for(let i=0;i<13;i++)add(g,k.box(mm(74),mm(.9),.012,SAT),mm(4),mm(-20+i*3.3),-.01);
  q.add(k.rbox(mm(56),mm(20),.03,mm(9),DSIL,.008));add(q,thread(mm(3.2)),-mm(17),0,.03);add(q,thread(mm(4.75)),mm(17),0,.03);add(q,k.cyl(mm(3),.004,HOLE),0,0,.03);add(q,scr(.06),-mm(22),mm(11),.0);P('tripod',q,{zoom:8})}
 }
 build.set=f=>doors.forEach(d=>d(f));
}
const url='https://www.lensrentals.com/product-assets/ad646725-bb54-49bc-acc1-c1486f25e3bc/PXW-FS5_FS5M2_FS5M2K.pdf',img=n=>'https://www.adorama.com/images/xlarge/sopxwfs5'+n+'.jpg';
Guide({title:'Sony PXW-FS5',maker:'Sony',intro:'A small Super 35 camcorder with an E-mount and an ND filter that you can change step by step or smoothly. Click any part to see what it does.',example:'gain',
 manual:{name:'PXW-FS5/FS5M2/FS5M2K Operating Guide (PDF)',url,date:'Sony, document 4-581-849-13(1)',note:'Hosted by the rental company Lensrentals. One guide for three models: the PXW-FS5, the later PXW-FS5M2 (FS5 II), and the PXW-FS5M2K, which is the FS5M2 with a lens.'},
 door:{open:'Open the card cover',close:'Close the card cover',set:f=>build.set?.(f)},
 groups:[{id:'side',n:'Control side, front half',zoom:9},{id:'side2',n:'Control side, rear half',zoom:9},{id:'front',n:'Lens mount and front',zoom:9},{id:'cards',n:'Cards',zoom:8,open:1},{id:'rear',n:'Viewfinder and battery',zoom:9},{id:'conn',n:'Grip side and connectors',zoom:9},{id:'handle',n:'Handle and top',x:'handle',zoom:10},{id:'lcd',n:'LCD screen',x:'handle',zoom:10},{id:'grip',n:'Grip',x:'grip',zoom:9},{id:'base',n:'Underside',zoom:10}],
 views:{three:{n:'Overview',az:-34,el:16,d:20,t:[-.2,-.2,.4]},side:{n:'Control side',az:0,el:3,d:20,t:[-.6,-.2,0]},front:{n:'Front',az:-90,el:3,d:18,t:[-3,-.2,0]},rear:{n:'Rear',az:90,el:4,d:18,t:[3,-.2,0]},right:{n:'Grip side',az:180,el:5,d:19,t:[-.6,-.2,0]},top:{n:'Top',az:0,el:80,d:23,t:[-.6,0,.2]},under:{n:'Underside',az:0,el:-70,d:20}},
 extras:[{id:'handle',n:'handle with LCD screen',on:true},{id:'grip',n:'grip',on:true}],
 center:[0,0,0],floor:-4.02,dist:22,controls,build,start:{n:'Pick a control',what:'Drag to turn the camcorder. Click a button, switch or connector to read what it does, or start with the buttons below the model.'},
 tasks:[
 {n:'Make the picture brighter or darker with gain',say:'raise gain, lower gain, less gain, more gain, iso, too dark, noisy, versterking',steps:['Press FULL AUTO if its light is on.','Press ISO/GAIN to turn automatic gain off.','Set the switch below it to L, M or H.','You choose the value of L, M and H in the menu.'],c:['full','gain','gainsw'],go:G('GAIN SET','L'),p:51},
 {n:'Let the camcorder set the gain',say:'automatic gain, agc, auto iso, agc limit',steps:['Press ISO/GAIN to turn automatic gain on.','AGC LIMIT in the menu sets how high it may go.'],c:['gain'],go:G('AGC LIMIT'),p:[51,148]},
 {n:'Set the white balance with something white',say:'awb, colours look wrong, colour temperature, witbalans',steps:['Press FULL AUTO if its light is on.','Press WHT BAL to turn automatic off.','Set the B/A/PRESET switch to A or B.','Fill the picture with white paper in the same light as your subject.','Press WB SET.'],c:['full','wb','wbsw','wbset'],go:'act:wbset',p:56},
 {n:'Choose a colour temperature yourself',say:'kelvin, 3200, 5600, wb preset, daylight, tungsten',steps:['Press WHT BAL to turn automatic off and set the switch to PRESET.','Set WB PRESET to MANU WB TEMP.','Set the value under WB TEMP SET, from 2300K to 15000K.'],c:['wb','wbsw'],go:G('WB TEMP SET'),p:[55,56]},
 {n:'Let the white balance follow the light',say:'automatic white balance, atw, auto wb',steps:['Press WHT BAL to turn automatic on.'],c:['wb'],go:'act:wb',p:56},
 {n:'Darken a bright scene with the ND filter',say:'too bright, overexposed, neutral density, te licht',steps:['Set the switch to PRESET.','Turn the ND FILTER dial from CLEAR to 1, 2 or 3.'],c:['ndsw','nd'],go:'act:nd',p:53},
 {n:'Change the ND filter smoothly',say:'variable nd, electronic nd, nd without steps, traploos',steps:['Set the switch to VARIABLE.','Turn the ND FILTER dial to 1, 2 or 3.','Set the ND/IRIS switch to ND.','Turn the dial next to it.'],c:['ndsw','nd','ndiris','dial'],go:'act:ndvar',p:53},
 {n:'Set the iris by hand',say:'aperture, depth of field, diafragma',steps:['Press FULL AUTO if its light is on.','Press IRIS to turn automatic iris off.','Set the ND/IRIS switch to IRIS and turn the dial.'],c:['full','iris','ndiris','dial'],go:'act:iris',p:50},
 {n:'Change the shutter speed',say:'motion blur, flicker, banding, sluitertijd',steps:['Press FULL AUTO if its light is on.','Press SHUTTER to highlight the value.','Turn the SEL/SET dial to a value and press it.'],c:['full','shutter','selset'],go:'act:shutter',p:[51,52]},
 {n:'Focus by hand',say:'manual focus, blurry, not sharp, scherpstellen, peaking',steps:['Set the FOCUS switch to MAN.','Turn the focus ring on the lens.','Press ASSIGN4 on the grip to enlarge the picture, or turn PEAKING on in the menu.'],c:['focussw','asg4'],go:G('PEAKING','ON/OFF'),p:[44,45,46,158]},
 {n:'Record in slow motion',say:'slow motion, time lapse, high frame rate, s&q, vertraagd',steps:['Set the frame rate under S&Q MOTION in the menu.','Press ASSIGN1 (S&Q).','Press START/STOP.'],c:['asg1','rec'],go:G('SLOW & QUICK','S&Q MOTION: FRAME RATE'),p:[63,64]},
 {n:'Set the sound level by hand',say:'audio too loud, too quiet, volume, geluid',steps:['Set the CH-1 or CH-2 switch to MAN.','Turn its AUDIO LEVEL dial.'],c:['ch1am','lvl1','ch2am','lvl2'],go:G('AUDIO LEVEL DISPLAY'),p:84},
 {n:'Connect a microphone that needs 48 V',say:'phantom power, xlr mic, fantoomvoeding',steps:['Plug the microphone into INPUT 1.','Set the INPUT 1 switch to MIC+48V.','Set CH1 INPUT SELECT to INPUT1.'],c:['input1','in1sw'],go:G('CH1 INPUT SELECT'),p:83},
 {n:'Send the picture to a monitor',say:'sdi out, hdmi out, external monitor, no picture on tv',steps:['Connect the monitor to SDI OUT or HDMI OUT.','Choose that jack with OUTPUT SELECT.','Choose the signal under SDI/HDMI.'],c:['sdi','hdmi'],go:G('VIDEO OUT','OUTPUT SELECT: OUTPUT SELECT'),p:125},
 {n:'Turn off all automatic settings',say:'full auto off, manual mode, settings change by themselves, handmatig',steps:['Press FULL AUTO so its light goes off.','Now set iris, gain, shutter and white balance one by one.'],c:['full'],go:'act:full',p:50},
 {n:'Format a card',say:'erase card, empty card, wipe, kaart wissen',steps:['Open SYSTEM > MEDIA FORMAT.','Choose the card and confirm. This erases everything on it, protected clips too.'],c:['menu','slotA','slotB'],go:G('MEDIA FORMAT'),p:136}],
 menus:{frame:'menu.html',title:'Screen and menus',intro:'A working copy of the screen and the menus, so you can practise before you touch a real one. It has all 110 pages of the menu with their choices, and the factory values where Sony gives them.',tabs},
 modelNote:'Drawn from Sony\'s square-on product pictures and the drawings on pages 6 to 10, because the manual has no dimension drawing. The scale fits the sizes on page 191. No maker logos are shown. The LCD screen is on a movable clamp, so its place here is one of many.',
 unsure:['All depths and heights. They were measured in pictures, so parts can be a few millimetres off.','The shape of the grip and the exact place of its buttons. The manual shows the grip only at an angle.','The card cover. The manual shows that it moves sideways, but not how its hinge works.','The surface behind the battery and under the handle.','The order of the slots, lamps and the USB jack follows page 9. Their depth is estimated.','The covers of SDI OUT, HDMI OUT, LAN, INPUT 1, headphones and DC IN are closed here, so you do not see the contacts.'],
 gaps:['The lens, the large eyecup, the wireless remote (RMT-845) and the battery charger are not on the model.','The slot in the grip for its cable (page 32) is not drawn.','Where the manual gives no factory value or step size, the simulator leaves it out.','The model shows the first PXW-FS5 with its silver ND FILTER dial. On Sony\'s pictures the FS5 II has a black one.'],
 sources:[['control side','_2'],['rear with the card cover open','_1'],['three-quarter front',''],['control side with handle and screen','k_4'],['grip side with handle','k_7'],['FS5 II','m2']].map(([n,i])=>({n:'Sony product picture, '+n+' (hosted by Adorama)',url:img(i)}))});
}

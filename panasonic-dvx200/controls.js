/* Panasonic AG-DVX200 controls. Source: official operating instructions SQT1051-4, volume 2. Pages are the printed manual pages.
   Figures under "spec" that the manual does not print come from the specifications in the maker's brochure. */
{const NL='(no label)',MAN='Works in manual mode, with the AUTO/MANU switch at MANU.';
const off=s=>`${MAN} At AUTO, the camera sets this itself while ${s} in the AUTO SW menu is ON.`;
const USR=(i,f)=>`Also USER button ${i}. You can give it another function in the USER SW menu. From the factory that is ${f}.`;
const ch=(i,s,w)=>[{id:'in'+i,n:`INPUT ${i} switch`,label:`INPUT ${i}`,g:'control',what:`Tells the camera what is connected to AUDIO INPUT ${i}.`,pos:[['LINE','Audio equipment'],['MIC','A microphone'],['+48V','A microphone that needs power from the camera']],use:'The exact input level is set in the AUDIO SETUP menu.',warn:'Do not use +48V with equipment that is not made for it. That can damage the camera or the equipment.',p:[10,67,68,69]},
 {id:'sel'+i,n:`CH${i} SELECT switch`,label:`CH${i} SELECT`,g:'control',what:`Chooses what is recorded on audio channel ${i}.`,pos:[[s,`The ${w} channel of the built-in microphone`],['INPUT1','AUDIO INPUT 1'],['INPUT2','AUDIO INPUT 2']],warn:'After you take off an external microphone, set the switch back to the built-in microphone. Otherwise there is no sound in the recording.',p:[10,67,68,69]},
 {id:'ch'+i,n:`CH${i} switch`,label:`CH ${i}`,g:'control',what:`Chooses who sets the recording level of audio channel ${i}.`,pos:[['AUTO','The camera'],['MANU',`You, with the AUDIO LEVEL CH${i} knob`]],p:[10,69]},
 {id:'lv'+i,n:`AUDIO LEVEL CH${i} knob`,label:NL,g:'control',what:`Sets the recording level of audio channel ${i} while the CH${i} switch is at MANU.`,use:'Watch the audio level meter on the screen while you turn it.',p:[10,69]}];
const XLR=[['Type','XLR, 3-pin'],['LINE','+4 dBu or 0 dBu, set in the menu'],['MIC','−40, −50 or −60 dB, set in the menu'],['Power','+48 V for a microphone, with the switch at +48V']];
const CARD=[['Cards','SDHC 4 to 32 GB, SDXC 48 to 128 GB'],['For 100 Mbps or more','UHS speed class 3'],['For UHD at 150 Mbps','SDXC card of 64 GB or more, UHS speed class 3']];
const col=(i,f,x)=>({id:'user'+i,n:`USER ${i} button`,label:`USER ${i}`,g:'control',what:`Runs the function that you gave it. From the factory that is ${f}`,use:'You can give it another function in the USER SW menu.',...x});
window.DVX200_CONTROLS=[
// ---------- lens
{id:'focusr',n:'Focus ring',label:NL,g:'control',what:'Turn it to focus by hand while the FOCUS switch is at M.',use:'FOCUS RING DRIVE in the SW SETUP menu sets how the ring reacts: to its speed, or to its position in a coarse or a fine way.',warn:off('AF'),p:[9,44,45]},
{id:'zoomr',n:'Zoom ring',label:NL,g:'control',what:'Turn it to zoom by hand. The ZOOM switch must be at MANU.',use:'The faster you turn, the faster it zooms.',spec:[['Zoom','13x optical, 12.8 to 167 mm'],['As 35 mm','28.0 to 365.3 mm in full HD, 37.2 to 485.1 mm in UHD at 59.94p, 29.5 to 384.9 mm in 4K']],p:[9,40,42]},
{id:'zpin',n:'Zoom ring pin',label:NL,g:'control',what:'A pin on the zoom ring that you can take out.',use:'Put it in the pin holder on the handle when you do not use it.',p:[8,9]},
{id:'irisr',n:'Iris ring',label:NL,g:'control',what:'Sets the iris by hand after you choose manual iris with the IRIS button.',use:'IRIS RING in the SW SETUP menu sets which way opens the iris.',spec:[['Range','CLOSE, F16 to F3.0, OPEN']],warn:off('A.IRIS'),p:[9,59]},
{id:'cover',n:'Lens cover lever',label:NL,g:'control',what:'Slide it to open or close the lens cover inside the hood.',use:'Open it before you switch the camera on. Close it to protect the lens.',warn:'Do not press hard on the lens cover.',p:[10,12,33]},
{id:'lens',n:'Lens',label:NL,g:'front',what:'The fixed zoom lens. You see it here when you remove the lens hood.',spec:[['Zoom','13x optical'],['Aperture','F2.8 to F4.5'],['Focal length','12.8 to 167 mm'],['Filter size','72 mm'],['Sensor','4/3-type MOS']],p:[10,40]},
// ---------- front panel
{id:'nd',n:'ND FILTER switch',label:'ND FILTER',g:'control',what:'Puts a grey filter in the light path when there is too much light.',pos:[['1/64','A sixty-fourth of the light'],['1/16','A sixteenth of the light'],['1/4','A quarter of the light'],['OFF','No filter']],use:'If another position suits the light better, the camera shows it on the screen for about five seconds.',p:[9,97]},
{id:'iris',n:'IRIS button',label:'IRIS',g:'control',what:'Switches between automatic and manual iris.',warn:off('A.IRIS'),p:[9,59]},
{id:'fassist',n:'FOCUS ASSIST button',label:'FOCUS ASSIST',g:'control',what:'Switches the focus help on or off: an enlarged picture, coloured edges on what is sharp, or both. You choose which with FOCUS ASSIST 1 in the menu.',warn:'Works while you focus by hand.',p:[9,48,49]},
{id:'focus',n:'FOCUS switch',label:'FOCUS',g:'control',what:'Chooses how the camera focuses.',pos:[['A','Autofocus'],['M','You focus with the focus ring'],['∞','Sets the focus to the far side, value MF95. The switch springs back to M']],warn:off('AF'),p:[9,44]},
{id:'pushaf',n:'PUSH AUTO button',label:'PUSH AUTO',g:'control',what:'Hold it during manual focus and the camera focuses by itself, until you let go.',use:'It focuses on the middle of the picture, or on the part that you touched when Area Mode is set to focus.',warn:'Does nothing while autofocus is on, or with a remote control connected.',p:[9,47,48]},
// ---------- USER column
col(1,'DRS, which keeps more detail in bright parts of the picture.',{p:[9,75,81]}),
col(2,'ATW, which lets the white balance follow the light.',{p:[9,75,79]}),
col(3,'BACKLIGHT, which makes a subject with light behind it brighter.',{p:[9,75,78]}),
col(4,'FOCUS MACRO, for subjects close to the lens.',{use:'With FOCUS MACRO on and the lens at its widest, the camera focuses from about 10 cm. With it off, from about 1 m.',p:[9,40,75,78]}),
{id:'zoomsw',n:'ZOOM switch',label:'ZOOM',g:'control',what:'Chooses what you zoom with.',pos:[['MANU','The zoom ring'],['SERVO','The zoom lever on the grip and the sub zoom lever on the handle']],p:[9,40]},
{id:'user7',n:'WFM button',label:'WFM',g:'control',what:'Shows or hides the waveform on the LCD monitor.',use:USR(7,'WFM'),warn:'Not shown in the viewfinder.',p:[9,75,87]},
{id:'user6',n:'ZEBRA button',label:'ZEBRA',g:'control',what:'Marks very bright areas with stripes. Each press goes on: zebra 1, zebra 2, marker, off.',use:USR(6,'ZEBRA'),p:[9,75,88]},
{id:'user5',n:'O.I.S. button',label:'O.I.S.',g:'control',what:'Switches the image stabiliser on or off.',use:USR(5,'O.I.S.')+' On a tripod, switch the stabiliser off.',p:[9,42,43,75]},
// ---------- cards
{id:'slotcov',n:'SD card slot cover',label:NL,g:'control',what:'Covers both card slots. Slide it towards the lens to open it.',use:'Close it well after you change a card.',p:[10,22]},
{id:'slot1',n:'Card slot 1',label:'1',g:'control',what:'For the first SD card.',use:'Push the card straight in as far as it goes. To take it out, press the middle of the card and pull it out.',spec:CARD,p:[10,21,22]},
{id:'slot2',n:'Card slot 2',label:'2',g:'control',what:'For the second SD card.',use:'2 SLOTS FUNC. in the RECORD SETUP menu uses both cards: one after the other, at the same time, in the background, or in two formats.',spec:CARD,p:[10,22,170]},
{id:'led1',n:'Access lamp, card 1',label:NL,g:'control',what:'Lit while the camera uses the card in slot 1.',warn:'While it is lit, do not take out the card, switch the camera off or pull the USB cable.',p:[10,22]},
{id:'led2',n:'Access lamp, card 2',label:NL,g:'control',what:'Lit while the camera uses the card in slot 2.',warn:'While it is lit, do not take out the card, switch the camera off or pull the USB cable.',p:[10,22]},
// ---------- audio
...ch(1,'INT(L)','left'),...ch(2,'INT(R)','right'),
// ---------- lower row
{id:'disp',n:'DISP/MODE CHK switch',label:'DISP/MODE CHK',g:'control',what:'Hides the information on the screen, shows it, or shows the camera settings.',pos:[['OFF','Hides most information. The counter, zebra, marker and safety zone stay'],['ON','Normal display'],['CHK','Each time you move it from ON to CHK you see the next of three pages with settings. The first lists the functions of the USER buttons']],p:[9,76,97,98]},
{id:'gain',n:'GAIN switch',label:'GAIN',g:'control',what:'Chooses one of three gain settings.',pos:[['L','LOW GAIN, 0 dB from the factory'],['M','MID GAIN, 6 dB from the factory'],['H','HIGH GAIN, 12 dB from the factory']],use:'Push and turn the jog dial for another value, from 0 to 24 dB. With EXTENDED SENSITIVITY on, it starts at −6 dB.',warn:off('AGC'),p:[9,61,62]},
{id:'wb',n:'WHITE BAL switch',label:'WHITE BAL',g:'control',what:'Chooses the white balance.',pos:[['B','Bch, a memory for a white balance that you measured'],['A','Ach, a second memory'],['PRST','A fixed value: 3200K, 5600K or VAR. You change it with AWB']],warn:off('ATW'),p:[9,55,56,58]},
{id:'dial',n:'Jog dial',label:'SEL/PUSH SET',g:'control',what:'Turn it to move the cursor in the menu. Push it to choose.',use:'While the recording picture is shown, it changes the gain, the shutter, the white balance VAR, the headphone volume and more.',p:[9,99,100]},
{id:'menu',n:'MENU button',label:'MENU',g:'control',what:'Opens and closes the menu.',p:[9,30]},
{id:'shutter',n:'SHUTTER button',label:'SHUTTER',g:'control',what:'Switches between automatic and manual shutter.',use:'Turn the jog dial to choose the speed, up to 1/8000. Push the jog dial at a speed with a decimal, such as 1/60.0, to set the synchro scan against flicker.',warn:off('AUTO SHUTTER'),p:[9,64,66]},
{id:'auto',n:'AUTO/MANU switch',label:'AUTO / MANU',g:'control',what:'Switches between auto mode and manual mode.',pos:[['AUTO','The camera sets what is ON in the AUTO SW menu: iris, gain, shutter, white balance and focus'],['MANU','You set them yourself']],p:[9,36,37]},
{id:'user9',n:'AWB button',label:'AWB',g:'front',what:'Measures the white balance and stores it in Ach or Bch. With PRST it goes to the next fixed value.',use:USR(9,'AWB')+' Hold it while the white balance is not at Ach or Bch and you are not recording, and the camera sets the black balance.',warn:'Point the camera at something white first.',p:[10,55,58,75]},
// ---------- grip
{id:'rec1',n:'REC button',label:NL,g:'grip',what:'Starts and stops recording.',use:'In playback mode, it goes back to recording mode and starts recording.',p:[8,23,33]},
{id:'power',n:'Power switch',label:'ON / OFF',g:'grip',what:'Switches the camera on and off. Hold the lock release button on the switch while you move it.',use:'The camera starts in recording mode. If it switched itself off to save power, set the switch to OFF and then to ON again.',p:[8,23]},
{id:'status',n:'Status indicator',label:NL,g:'grip',what:'Lit while the camera is on.',use:'Take the battery out only after this lamp is off.',p:[8,17,23]},
{id:'zoomg',n:'Zoom lever',label:'T / W',g:'grip',what:'Zooms in towards T and out towards W. The further you press, the faster it zooms. The ZOOM switch must be at SERVO.',use:'With FAST ZOOM on, pressing it fully gives a faster zoom. In playback it changes the volume, or the number of thumbnails on the screen.',p:[11,40,41,104]},
{id:'user8',n:'REC CHECK button',label:'REC CHECK',g:'grip',what:'Plays about the last two seconds of the last recording, so that you can check it.',use:USR(8,'REC CHECK'),warn:'Not with 2 SLOTS FUNC. at SIMULTANEOUS or BACKGROUND, or with OUTPUT BITS at 10 bit.',p:[11,75,80]},
{id:'belt',n:'Hand strap',label:NL,g:'grip',what:'Holds your hand against the grip.',use:'Open the buckle and pull the end of the belt to set the length.',p:[8,13]},
{id:'xlr2',n:'AUDIO INPUT 2',label:'AUDIO INPUT 2',g:'grip',what:'For a microphone or audio equipment.',use:'Press PUSH to take out the plug. Close it with the supplied cap when you do not use it.',spec:XLR,p:[8,14,68,69]},
{id:'dcin',n:'DC IN',label:'DC IN 12.0 V',g:'grip',what:'Power from the AC adaptor.',spec:[['Voltage','12 V, 11.4 to 12.6 V'],['Power use','21.7 W']],warn:'Use only the adaptor that came with the camera.',p:[8,20]},
{id:'phones',n:'Headphone jack',label:NL,g:'grip',what:'For headphones. The speaker is then silent.',use:'Change the volume with the jog dial.',spec:[['Plug','3.5 mm stereo mini']],p:[8,101,114]},
{id:'sdi',n:'SDI OUT',label:'SDI OUT',g:'grip',what:'Sends the picture to a monitor or recorder, with 8 or 10 bits per colour.',use:'Set OUTPUT SEL in the OUTPUT SETUP menu to SDI.',spec:[['Type','BNC, 0.8 V [p-p], 75 Ω'],['Signals','3G and 1.5G HD-SDI, SD-SDI']],p:[8,31,115,116]},
{id:'vout',n:'VIDEO OUT',label:'VIDEO OUT',g:'grip',what:'Sends the picture in standard quality to an older monitor.',use:'Set OUTPUT SEL to SDI+AV.',spec:[['Type','BNC, composite, 1.0 V [p-p], 75 Ω']],warn:'Not available with a 4K (4096 x 2160) recording format, or with OUTPUT BITS at 10 bit.',p:[8,115,116,117]},
{id:'aout',n:'AUDIO OUT',label:'AUDIO OUT',g:'grip',what:'Sends the sound to a monitor or other equipment.',spec:[['Plug','3.5 mm mini']],p:[8,115]},
{id:'focir',n:'FOCUS IRIS remote terminal',label:'CAM REMOTE FOCUS IRIS',g:'grip',what:'For a remote control for focus and iris.',spec:[['Plug','3.5 mm mini']],warn:'Connect only a remote control. While it is connected, the iris ring does not work.',p:[8,114]},
{id:'zoomss',n:'ZOOM S/S remote terminal',label:'CAM REMOTE ZOOM S/S',g:'grip',what:'For a remote control for zoom and for starting and stopping the recording.',spec:[['Plug','2.5 mm super-mini']],warn:'Connect only a remote control.',p:[8,114]},
{id:'tc',n:'TC PRESET IN/OUT',label:'TC PRESET IN/OUT',g:'grip',what:'Passes the time code from one camera to another. The same connector works as input and as output.',use:'EXT TC LINK in the RECORD SETUP menu makes this camera the master or the slave.',spec:[['Type','BNC'],['Input','1.0 to 4.0 V [p-p], 10 kΩ'],['Output','2.0 V ±0.5 V [p-p]']],p:[8,74,75]},
{id:'fanin',n:'Fan inlet',label:NL,g:'grip',what:'Air for the cooling fan goes in here.',warn:'Do not block it.',p:[8,31]},
{id:'fanout',n:'Fan outlet',label:NL,g:'front',what:'Warm air from the cooling fan comes out here.',warn:'Do not block it.',p:[10,31]},
{id:'xlr1',n:'AUDIO INPUT 1',label:'AUDIO INPUT 1',g:'grip',what:'For the front microphone, another microphone or audio equipment.',use:'Press PUSH to take out the plug. Close it with the supplied cap when you do not use it.',spec:XLR,p:[8,14,68,69]},
{id:'mholder',n:'Microphone holder mount',label:NL,g:'grip',what:'Two screws hold the microphone holder here.',spec:[['Holder','For a microphone of 21 mm']],p:[8,14]},
{id:'cclamp',n:'Microphone cable clamp',label:NL,g:'grip',what:'Keeps the cable of the front microphone in place.',p:14},
{id:'pinh',n:'Pin holder',label:NL,g:'grip',what:'Keeps the zoom ring pin after you took it off the ring.',p:8},
{id:'speaker',n:'Speaker',label:NL,g:'front',what:'Plays the sound of your recordings. It is silent while headphones are connected.',spec:[['Size','20 mm']],p:[8,104,114]},
{id:'strap',n:'Shoulder strap fixture',label:NL,g:'grip',what:'A loop for the shoulder strap. The manual shows a second one, number 64, on the control side of the handle.',use:'Let at least 20 mm of the strap stick out of the buckle.',p:[8,10,13]},
{id:'hoodrel',n:'Hood release button',label:NL,g:'grip',what:'Hold it and turn the lens hood to take the hood off.',p:[8,12]},
// ---------- front
{id:'hood',n:'Lens hood',label:NL,g:'front',what:'Keeps stray light off the lens. The lens cover is built into it.',use:'To put it on, line up the marks and turn it until it clicks.',p:[8,12]},
{id:'mic',n:'Built-in microphone',label:NL,g:'front',what:'Records the sound in two channels, left and right.',use:'Set CH1 SELECT to INT(L) and CH2 SELECT to INT(R).',p:[10,67]},
{id:'tallyf',n:'Front recording lamp',label:NL,g:'front',what:'Lit while the camera records. REC LAMP in the OTHER FUNCTION menu switches it on or off.',p:[10,188]},
// ---------- top
{id:'rec2',n:'Sub REC button',label:NL,g:'top',what:'Starts and stops recording, like the REC button on the grip. It is under a sliding cover.',use:'You can switch it off with SUB REC BUTTON in the SW SETUP menu.',p:[11,33,167]},
{id:'zoomh',n:'Sub zoom lever',label:'T / W',g:'top',what:'Zooms at a fixed speed. SUB ZOOM in the SW SETUP menu sets the speed. The ZOOM switch must be at SERVO.',use:'In playback it changes the volume, or the number of thumbnails.',p:[11,40,42,104,167]},
{id:'lid',n:'Cover of the four buttons',label:NL,g:'top',what:'A lid on the monitor housing. Lift it to reach THUMBNAIL, COUNTER, RESET/TC SET and BARS.',p:11},
{id:'thumb',n:'THUMBNAIL button',label:'THUMBNAIL',g:'top',what:'Switches between recording mode and playback mode.',p:[11,23]},
{id:'counter',n:'COUNTER button',label:'COUNTER',g:'top',what:'Each press goes to the next counter: time code, user information, recording counter, off.',use:'User information is only there with REC MODE at AVCHD.',p:[11,71]},
{id:'reset',n:'RESET/TC SET button',label:'RESET/TC SET',g:'top',what:'Sets the recording counter to zero. In the TC PRESET menu it sets the time code to zero.',use:'On a slave camera it copies the time code of the master.',p:[11,73,74,75]},
{id:'bars',n:'BARS button',label:'BARS',g:'top',what:'Shows colour bars to adjust a monitor. Press it again to stop.',use:'A test tone goes to the headphones and the outputs, not to the speaker. BARS TYPE and TEST TONE in the menu change them.',p:[11,96]},
{id:'tallyr',n:'Rear recording lamp',label:NL,g:'top',what:'Lit while the camera records. REC LAMP in the OTHER FUNCTION menu switches it on or off.',p:[10,188]},
{id:'ashoe',n:'Accessory shoe',label:NL,g:'top',what:'For an accessory.',p:11},
{id:'hholes',n:'Handle mounting holes',label:NL,g:'top',what:'Four threaded holes for accessories.',spec:[['Two','1/4-20 UNC'],['Two','3/8-16 UNC']],p:11},
{id:'lcd',n:'LCD monitor',label:NL,g:'top',what:'Touch screen with the picture, the information and the menu.',use:'Pull it out until it clicks, then turn it. It turns up to 270° towards the lens.',spec:[['Size','4.3 inch, about 2.76 million dots']],p:[10,24,25]},
{id:'lcdtab',n:'Monitor extract part',label:NL,g:'top',what:'Hold the monitor here to pull it out of the housing.',p:[10,24]},
// ---------- rear
{id:'vf',n:'Viewfinder',label:NL,g:'rear',what:'Shows the picture when you hold your eye to it. You can lift it up to about 90°.',spec:[['Type','0.39 inch OLED, about 2.36 million dots']],p:[10,24,27]},
{id:'eyes',n:'Eye sensor',label:NL,g:'rear',what:'Notices your eye, and switches from the monitor to the viewfinder.',use:'EYE SENSOR in the DISP SETUP menu sets how sensitive it is.',warn:'It cannot be set while LCD/EVF OUTPUT is at LCD.',p:[10,24,28]},
{id:'eyecup',n:'Eye cup',label:NL,g:'rear',what:'Keeps light out while you look into the viewfinder.',use:'Line up the marks and push it on.',p:[10,13]},
{id:'eyepiece',n:'Eye cup mount',label:NL,g:'rear',what:'The eye cup fits here. It has a mark and a notch.',p:[10,13]},
{id:'diop',n:'Eyepiece corrector lever',label:NL,g:'rear',what:'Makes the viewfinder sharp for your eye. It is under the viewfinder.',p:[9,27]},
{id:'battcov',n:'Battery cover',label:NL,g:'rear',what:'The battery sits inside, behind this cover.',use:'Slide OPEN and fold the cover down. Push the battery in until it clicks, and close the cover until it clicks.',spec:[['Batteries','VW-VBD58, AG-VBR59, AG-VBR89, AG-VBR118'],['Recording time','About 2 h 40 min with a 5900 mAh battery (PJ, PB and PX models)']],p:[10,15,17,18]},
{id:'battopen',n:'Battery cover lever',label:'OPEN',g:'rear',what:'Slide it to open the battery cover.',p:[10,17]},
{id:'battrel',n:'Battery release lever',label:'BATTERY',g:'rear',what:'Slide it to release the battery, after you opened the cover.',warn:'Switch the camera off and wait until the status indicator is off. Hold the battery so that it does not fall.',p:[10,17]},
{id:'usbhost',n:'USB HOST',label:'USB HOST',g:'rear',what:'For a USB hard disk or memory stick, to copy recordings from the cards. A wireless module for remote control from a tablet also goes in here.',spec:[['Type','USB 3.0, type A, 9-pin'],['Power','5 V, 0.9 A in playback mode, 0.5 A in recording mode'],['Size','32 GB to 2 TB'],['Format','exFAT, or FAT32']],warn:'Does not work through a USB hub.',p:[8,126,127,131]},
{id:'usbdev',n:'USB DEVICE',label:'USB DEVICE',g:'rear',what:'Connects the camera to a computer, to copy recordings from the cards.',use:'The computer can read the cards but not write to them.',spec:[['Type','USB 3.0, micro-B, 10-pin']],p:[8,123,124]},
{id:'hdmi',n:'HDMI OUT',label:'HDMI',g:'rear',what:'Sends the picture to a monitor or recorder, also in 4K.',use:'Set OUTPUT SEL in the OUTPUT SETUP menu to HDMI.',spec:[['Type','HDMI type A']],p:[8,31,115,116]},
{id:'tripod',n:'Tripod mounting holes',label:NL,g:'rear',what:'Threaded holes under the camera for a tripod plate.',spec:[['Sizes','1/4-20 UNC and 3/8-16 UNC']],warn:'Use a screw shorter than 5.5 mm.',p:[9,14]}
];
}

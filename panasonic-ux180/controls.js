/* Panasonic AG-UX180 controls. Source: official operating instructions DVQP1164. Pages are the printed manual pages. */
{const NL='(no label)',MAN='Works in manual mode, with the AUTO/MANU switch at MANU.';
const off=s=>`${MAN} At AUTO it does nothing while ${s} in the AUTO SW menu is ON.`;
const USR=(i,f)=>`Also USER button ${i}. You can give it another function in the USER SW menu. From the factory that is ${f}.`;
const ch=(i,s,w)=>[{id:'in'+i,n:`INPUT ${i} switch`,label:`INPUT ${i}`,g:'control',what:`Tells the camera what is connected to AUDIO INPUT ${i}.`,pos:[['LINE','Audio equipment'],['MIC','A microphone'],['+48V','A microphone that needs power from the camera']],use:'The input level is set in the AUDIO SETUP menu.',warn:'Do not use +48V with equipment that is not made for it. That can damage the camera or the equipment.',p:[18,75,76,77]},
 {id:'sel'+i,n:`CH${i} SELECT switch`,label:`CH${i} SELECT`,g:'control',what:`Chooses what is recorded on audio channel ${i}.`,pos:[[s,`The ${w} channel of the built-in microphone`],['INPUT1','AUDIO INPUT 1'],['INPUT2','AUDIO INPUT 2']],warn:'After you take off an external microphone, set the switch back to the built-in microphone. Otherwise there is no sound in the recording.',p:[18,75,76]},
 {id:'lv'+i,n:`AUDIO LEVEL CH${i} knob`,label:`AUDIO LEVEL CH ${i}`,g:'control',what:`Sets the recording level of audio channel ${i} while AUDIO LEVEL CH${i} in the menu is at MANUAL.`,use:'Watch the audio level meter on the screen while you turn it.',warn:'With AUDIO LEVEL CH'+i+' at AUTO the camera sets the level itself.',p:[18,77]}];
const XLR=[['Type','XLR, 3-pin'],['LINE','+4 dBu or 0 dBu, set in the menu'],['MIC','−40, −50 or −60 dBu, set in the menu'],['Power','+48 V for a microphone, with the switch at +48V']];
const CARD=[['Cards','SDHC 4 to 32 GB, SDXC 48 to 128 GB'],['For UHD at 150 Mbps','SDXC card of 64 GB or more, UHS speed class 3']];
window.UX180_CONTROLS=[
// ---------- lens
{id:'focusr',n:'Focus ring',label:NL,g:'control',what:'Turn it to focus by hand while the FOCUS switch is at M.',use:'FOCUS RING DRIVE in the SW SETUP menu sets how the ring reacts.',warn:off('AF'),p:[18,53,54]},
{id:'zoomr',n:'Zoom ring',label:NL,g:'control',what:'Turn it to zoom by hand. The faster you turn, the faster it zooms.',spec:[['Lens','20x optical zoom, F2.8 to F4.5, 8.8 to 176 mm'],['As 35 mm','25.4 to 508 mm, in 4K 24 to 480 mm'],['Filter size','67 mm']],p:[18,49,50,228]},
{id:'irisr',n:'Iris ring',label:NL,g:'control',what:'Sets the iris by hand after you choose manual iris with the IRIS button.',spec:[['Range','CLOSE, F11 to F3.0, OPEN']],warn:off('A.IRIS'),p:[18,68]},
{id:'cover',n:'Lens cover lever',label:'OPEN / CLOSE',g:'control',what:'Opens and closes the lens cover.',use:'Open it before you switch the camera on. Close it to protect the lens.',warn:'Do not press hard on the lens cover.',p:[19,21,43]},
{id:'lens',n:'Lens',label:NL,g:'front',what:'The zoom lens of the camera. You see it here when you remove the lens hood.',spec:[['Zoom','20x optical'],['Aperture','F2.8 to F4.5'],['Focal length','8.8 to 176 mm'],['Filter size','67 mm']],p:[19,49,228]},
// ---------- front panel
{id:'nd',n:'ND FILTER switch',label:'ND FILTER',g:'control',what:'Puts a grey filter in the light path when there is too much light.',pos:[['OFF','No filter'],['1/4','A quarter of the light'],['1/16','A sixteenth of the light'],['1/64','A sixty-fourth of the light']],use:'If another position suits the light better, the camera shows it on the screen for about five seconds.',p:[18,109]},
{id:'iris',n:'IRIS button',label:'IRIS',g:'control',what:'Switches between automatic and manual iris.',warn:off('A.IRIS'),p:[18,68]},
{id:'fassist',n:'FOCUS ASSIST button',label:'FOCUS ASSIST',g:'control',what:'Switches the focus help on or off: an enlarged picture, coloured edges on what is sharp, or both. You choose which with FOCUS ASSIST 1 in the menu.',warn:off('AF'),p:[18,57]},
{id:'focus',n:'FOCUS switch',label:'FOCUS',g:'control',what:'Chooses how the camera focuses.',pos:[['A','Autofocus'],['M','You focus with the focus ring'],['∞','Sets the focus to the far side, value MF95. The switch springs back to M']],warn:off('AF'),p:[18,53]},
{id:'pushaf',n:'PUSH AUTO button',label:'PUSH AUTO',g:'control',what:'Press it once during manual focus and the camera focuses quickly, then goes back to manual. Hold it and autofocus stays on until you let go.',warn:'Does nothing while autofocus is on.',p:[18,56,57]},
// ---------- USER column
{id:'user1',n:'USER 1 button',label:'USER 1',g:'control',what:'Runs the function that you gave it. From the factory that is AREA, which lets you point at a part of the picture on the screen.',use:'You can give it another function in the USER SW menu.',p:[18,84,85,92]},
{id:'user2',n:'USER 2 button',label:'USER 2',g:'control',what:'Runs the function that you gave it. From the factory that is FOCUS MACRO, for subjects close to the lens.',use:'With FOCUS MACRO on and the lens at its widest, the camera focuses from about 10 cm. With it off, from about 1 m.',p:[18,49,84,104]},
{id:'user3',n:'USER 3 button',label:'USER 3',g:'control',what:'Runs the function that you gave it. From the factory that is SLOT SEL, which chooses the card to record on.',use:'You can give it another function in the USER SW menu.',p:[18,42,84,85]},
{id:'disp',n:'DISP/MODE CHK button',label:'DISP/MODE CHK',g:'control',what:'Hides the information on the screen, or shows it again.',use:'Hold it to see the camera settings. Each press then shows the next of five pages. The first page lists the functions of the USER buttons.',p:[18,85,110]},
{id:'user4',n:'WFM button',label:'WFM',g:'control',what:'Shows or hides the waveform on the LCD monitor.',use:USR(4,'WFM'),p:[18,84,97]},
{id:'user5',n:'ZEBRA button',label:'ZEBRA',g:'control',what:'Marks bright areas with zebra stripes. Each press goes on: zebra 1, zebra 2, marker, off.',use:USR(5,'ZEBRA'),p:[18,84,99]},
{id:'user6',n:'O.I.S. button',label:'O.I.S.',g:'control',what:'Switches the image stabiliser on or off.',use:USR(6,'O.I.S.')+' On a tripod, switch the stabiliser off.',p:[18,51,84]},
{id:'user7',n:'LCD/EVF button',label:'LCD/EVF',g:'control',what:'Chooses how the monitor and the viewfinder switch on: AUTO follows your eye, LCD uses only the monitor.',use:USR(7,'LCD/EVF OUTPUT'),p:[18,33,84]},
// ---------- cards
{id:'slot1',n:'Card slot 1',label:'1',g:'control',what:'For the first SD card.',use:'Open the cover, push the card straight in, and close the cover. To take it out, press the middle of the card and pull it out.',spec:CARD,p:[18,30,31]},
{id:'slot2',n:'Card slot 2',label:'2',g:'control',what:'For the second SD card.',use:'2 SLOTS FUNC. in the RECORD SETUP menu uses both cards: one after the other, at the same time, in the background, or in two formats.',spec:CARD,p:[18,31,178]},
{id:'led1',n:'Access lamp, card 1',label:NL,g:'control',what:'Lit while the camera uses the card in slot 1.',warn:'While it is lit, do not take out the card, switch the camera off or pull the USB cable.',p:[18,31]},
{id:'led2',n:'Access lamp, card 2',label:NL,g:'control',what:'Lit while the camera uses the card in slot 2.',warn:'While it is lit, do not take out the card, switch the camera off or pull the USB cable.',p:[18,31]},
// ---------- audio
...ch(1,'INT(L)','left'),...ch(2,'INT(R)','right'),
// ---------- lower row
{id:'gain',n:'GAIN button',label:'GAIN',g:'control',what:'Each press goes to the next gain setting: LOW GAIN, MID GAIN, HIGH GAIN.',use:'Push and turn the jog dial to set another value, from 0 to 24 dB. The values of the three settings are in the SW SETUP menu.',warn:off('AGC'),p:[18,70]},
{id:'wb',n:'WHITE BAL button',label:'WHITE BAL',g:'control',what:'Each press goes to the next white balance: Ach, Bch, PRST.',pos:[['Ach, Bch','Two memories for a white balance that you measured'],['PRST','A fixed value: 3200K, 5600K or VAR. You change it with AWB']],warn:off('ATW'),p:[18,64,65]},
{id:'dial',n:'Jog dial',label:'SEL/PUSH SET',g:'control',what:'Turn it to move the cursor in the menu. Push it to choose.',use:'While the recording picture is shown, it changes the gain, the shutter, the white balance VAR, the headphone volume and more.',p:[18,112,113]},
{id:'menu',n:'MENU button',label:'MENU',g:'control',what:'Opens and closes the menu.',p:[18,41]},
{id:'shutter',n:'SHUTTER button',label:'SHUTTER',g:'control',what:'Switches between automatic and manual shutter.',use:'Turn the jog dial to choose the speed, up to 1/8000. Push the jog dial at a speed with a decimal, such as 1/60.0, to set the synchro scan against flicker.',warn:off('AUTO SHUTTER'),p:[18,72,74]},
{id:'auto',n:'AUTO/MANU switch',label:'AUTO / MANU',g:'control',what:'Switches between auto mode and manual mode.',pos:[['AUTO','The camera sets what is ON in the AUTO SW menu: iris, gain, shutter, white balance and focus'],['MANU','You set them yourself']],p:[18,45,46]},
{id:'user9',n:'AWB button',label:'AWB',g:'front',what:'Measures the white balance and stores it in Ach or Bch. With PRST it goes to the next fixed value.',use:USR(9,'AWB')+' Hold it while the white balance is not at Ach or Bch, and the camera sets the black balance.',warn:'Point the camera at something white first.',p:[19,64,67,84]},
// ---------- grip
{id:'rec1',n:'REC button',label:NL,g:'grip',what:'Starts and stops recording.',use:'In playback mode, it goes back to recording mode and starts recording.',p:[17,32,43]},
{id:'power',n:'Power switch',label:'ON / OFF',g:'grip',what:'Switches the camera on and off. Hold the lock release button on the switch while you move it.',use:'The camera starts in recording mode. If it switched itself off to save power, set the switch to OFF and then to ON again.',p:[17,32]},
{id:'status',n:'Status indicator',label:NL,g:'grip',what:'Lit while the camera is on.',use:'Take the battery out only after this lamp is off.',p:[17,26,32]},
{id:'zoomg',n:'Zoom lever',label:'T / W',g:'grip',what:'Zooms in towards T and out towards W. The further you press, the faster it zooms.',use:'With FAST ZOOM on, pressing it fully gives a faster zoom. In playback it changes the volume, or the number of thumbnails on the screen.',p:[20,49,50,117]},
{id:'user8',n:'REC CHECK button',label:'REC CHECK',g:'grip',what:'Plays about the last two seconds of the last recording, so that you can check it.',use:USR(8,'REC CHECK'),warn:'Not with 2 SLOTS FUNC. at SIMULTANEOUS or BACKGROUND.',p:[20,84,90]},
{id:'belt',n:'Hand strap',label:NL,g:'grip',what:'Holds your hand against the grip.',use:'Open the buckle and pull the end of the belt to set the length.',p:[17,22]},
{id:'xlr2',n:'AUDIO INPUT 2',label:'AUDIO INPUT 2',g:'grip',what:'For a microphone or audio equipment.',use:'Press PUSH to take out the plug.',spec:XLR,p:[17,75,76,227]},
{id:'dcin',n:'DC IN',label:'DC IN 12.0 V',g:'grip',what:'Power from the AC adaptor.',spec:[['Voltage','12 V, 11.4 to 12.6 V'],['Power use','19.7 W']],warn:'Use the adaptor that came with the camera.',p:[17,29,227]},
{id:'phones',n:'Headphone jack',label:NL,g:'grip',what:'For headphones. The speaker is then silent.',use:'To change the volume while recording, set VOLUME in the OUTPUT SETUP menu to ON and use the jog dial.',spec:[['Plug','3.5 mm stereo mini']],p:[17,114,127]},
{id:'sdi',n:'SDI OUT',label:'SDI OUT',g:'grip',what:'Sends the picture to a monitor or recorder.',use:'Set OUTPUT SEL in the OUTPUT SETUP menu to SDI.',spec:[['Type','BNC, 0.8 V [p-p], 75 Ω'],['Signals','3G and 1.5G HD-SDI, SD-SDI']],p:[17,128,130,227]},
{id:'avout',n:'AV OUT',label:'AV OUT',g:'grip',what:'Sends picture and sound in standard quality to an older monitor.',use:'Set OUTPUT SEL to AV.',spec:[['Plug','3.5 mm, 4-pole']],warn:'Not available with a 4K (4096 x 2160) recording format.',p:[17,128,130,227]},
{id:'focir',n:'FOCUS IRIS remote terminal',label:'CAM REMOTE FOCUS IRIS',g:'grip',what:'For a remote control for focus and iris.',spec:[['Plug','3.5 mm mini']],warn:'Connect only a remote control. While it is connected, the iris ring does not work.',p:[17,127,227]},
{id:'zoomss',n:'ZOOM S/S remote terminal',label:'CAM REMOTE ZOOM S/S',g:'grip',what:'For a remote control for zoom and for starting and stopping the recording.',spec:[['Plug','2.5 mm super-mini']],warn:'Connect only a remote control.',p:[17,127,227]},
{id:'tc',n:'TC PRESET IN/OUT',label:'TC PRESET IN/OUT',g:'grip',what:'Passes the time code from one camera to another. The same connector works as input and as output.',use:'EXT TC LINK in the RECORD SETUP menu makes this camera the master or the slave.',spec:[['Type','BNC'],['Input','1.0 to 4.0 V [p-p], 10 kΩ'],['Output','2.0 V ±0.5 V [p-p]']],p:[17,83,227]},
{id:'fanin2',n:'Fan inlet, side',label:NL,g:'grip',what:'Air for the cooling fan goes in here.',warn:'Do not block it.',p:[17,42]},
{id:'fanout',n:'Fan outlet',label:NL,g:'front',what:'Warm air from the cooling fan comes out here.',warn:'Do not block it.',p:[19,42]},
{id:'xlr1',n:'AUDIO INPUT 1',label:NL,g:'grip',what:'For the front microphone, another microphone or audio equipment.',use:'Press PUSH to take out the plug.',spec:XLR,p:[17,23,75,76,227]},
{id:'mholder',n:'Microphone holder mount',label:NL,g:'grip',what:'Two screws hold the microphone holder here.',spec:[['Holder','For a microphone of 21 mm']],p:[17,23]},
{id:'cclamp',n:'Microphone cable clamp',label:NL,g:'grip',what:'Keeps the cable of the front microphone in place.',p:[17,23]},
{id:'speaker',n:'Speaker',label:NL,g:'front',what:'Plays the sound of your recordings. It is silent while headphones are connected.',p:[17,117,127]},
{id:'strap',n:'Shoulder strap mounts',label:NL,g:'grip',what:'Two loops for a shoulder strap: one behind the monitor housing and one on the grip side.',p:[17,19]},
{id:'hoodrel',n:'Hood release button',label:NL,g:'grip',what:'Hold it and turn the lens hood to take the hood off.',p:[17,21]},
// ---------- front
{id:'hood',n:'Lens hood',label:NL,g:'front',what:'Keeps stray light off the lens. The lens cover is built into it.',use:'To put it on, line up the marks and turn it until it clicks.',p:[17,21]},
{id:'mic',n:'Built-in microphone',label:NL,g:'front',what:'Records the sound in two channels, left and right.',use:'Set CH1 SELECT to INT(L) and CH2 SELECT to INT(R).',p:[19,75]},
{id:'tallyf',n:'Front recording lamp',label:NL,g:'front',what:'Lit while the camera records. REC LAMP in the OTHER FUNCTION menu switches it on or off.',p:[19,197]},
// ---------- top
{id:'rec2',n:'Sub REC button',label:NL,g:'top',what:'Starts and stops recording, like the REC button on the grip. It is under a sliding cover.',use:'You can switch it off with SUB REC BUTTON in the SW SETUP menu.',p:[20,43,175]},
{id:'zoomh',n:'Sub zoom lever',label:'T / W',g:'top',what:'Zooms at a fixed speed. SUB ZOOM in the SW SETUP menu sets the speed, from 1 to 7.',use:'In playback it changes the volume.',p:[20,49,50,117,175]},
{id:'thumb',n:'THUMBNAIL button',label:'THUMBNAIL',g:'top',what:'Switches between recording mode and playback mode.',p:[20,32]},
{id:'counter',n:'COUNTER button',label:'COUNTER',g:'top',what:'Each press goes to the next counter: time code, user information, recording counter, off.',use:'User information is only there with REC MODE at AVCHD.',p:[20,79]},
{id:'reset',n:'RESET/TC SET button',label:'RESET/TC SET',g:'top',what:'Sets the recording counter to zero. In the TC PRESET menu it sets the time code to zero.',use:'On a slave camera it copies the time code of the master.',p:[20,81,82,83]},
{id:'bars',n:'BARS button',label:'BARS',g:'top',what:'Shows colour bars to adjust a monitor. Press it again to stop.',use:'A test tone goes to the headphones and the outputs, not to the speaker.',p:[20,108,109]},
{id:'tallyr',n:'Rear recording lamp',label:NL,g:'top',what:'Lit while the camera records. REC LAMP in the OTHER FUNCTION menu switches it on or off.',p:[19,197]},
{id:'ashoe',n:'Accessory shoe',label:NL,g:'top',what:'For an accessory.',p:20},
{id:'hholes',n:'Handle mounting holes',label:NL,g:'top',what:'Four threaded holes for accessories.',spec:[['Small, two','1/4-20 UNC'],['Large, two','3/8-16 UNC']],p:20},
{id:'focal',n:'Focal plane mark',label:NL,g:'top',what:'Shows where the sensor is, to measure the distance to the subject.',p:20},
{id:'usbhost',n:'USB HOST',label:'USB HOST',g:'top',what:'For a USB hard disk or memory stick, to copy recordings from the cards.',spec:[['Type','USB 3.0, type A'],['Power','5 V, 0.9 A'],['Size','32 GB to 2 TB'],['Format','exFAT, or FAT32']],warn:'Does not work through a USB hub.',p:[17,138,139,227]},
{id:'cable',n:'Cable holder',label:NL,g:'top',what:'Holds a cable. The manual only names it.',p:17},
{id:'lcd',n:'LCD monitor',label:NL,g:'top',what:'Touch screen with the picture, the information and the menu.',use:'Pull it out until it clicks, then turn it. It turns up to 270° towards the lens. Turn the screen down before you push it back in.',spec:[['Size','3.5 inch, about 1.15 million dots']],p:[19,34,227]},
{id:'lcdtab',n:'Monitor extract part',label:NL,g:'top',what:'Hold the monitor here to pull it out of the housing.',p:[19,34]},
// ---------- rear
{id:'vf',n:'Viewfinder',label:NL,g:'rear',what:'Shows the picture when you hold your eye to it. You can lift it up to about 90°.',spec:[['Type','0.39 inch OLED, about 2.36 million dots']],p:[19,37,227]},
{id:'eyes',n:'Eye sensor',label:NL,g:'rear',what:'Notices your eye, and switches from the monitor to the viewfinder.',use:'EYE SENSOR in the DISP SETUP menu sets how sensitive it is.',warn:'It works while LCD/EVF OUTPUT is at AUTO.',p:[19,33,38]},
{id:'eyecup',n:'Eye cup',label:NL,g:'rear',what:'Keeps light out while you look into the viewfinder.',use:'Line up the marks and push it on.',p:[19,22]},
{id:'eyepiece',n:'Eye cup mount',label:NL,g:'rear',what:'The eye cup fits here. It has a mark and a notch.',p:[19,22]},
{id:'diop',n:'Eyepiece corrector lever',label:NL,g:'rear',what:'Makes the viewfinder sharp for your eye. It is under the viewfinder.',p:[18,37]},
{id:'batt',n:'Battery holder',label:NL,g:'rear',what:'The battery goes in here. Push it in until it clicks.',spec:[['Supplied','AG-VBR59, 7.28 V, 5900 mAh'],['Also','AG-VBR89, AG-VBR118, VW-VBD58'],['Recording time','About 3 h 25 min with the supplied battery, at 59.94 Hz']],p:[19,26,27]},
{id:'battrel',n:'Battery release button',label:'PUSH',g:'rear',what:'Hold it to take the battery out.',warn:'Switch the camera off and wait until the status indicator is off. Hold the battery so that it does not fall.',p:[19,26]},
{id:'usbdev',n:'USB DEVICE',label:'USB DEVICE',g:'rear',what:'Connects the camera to a computer, to copy recordings from the cards.',use:'The computer can read the cards but not write to them.',spec:[['Type','USB 3.0, micro-B, 10-pin']],p:[17,134,135,227]},
{id:'hdmi',n:'HDMI',label:'HDMI',g:'rear',what:'Sends the picture to a monitor or recorder, also in 4K.',use:'Set OUTPUT SEL in the OUTPUT SETUP menu to HDMI.',spec:[['Type','HDMI type A']],p:[17,128,130,227]},
{id:'fanin1',n:'Fan inlet, rear',label:NL,g:'rear',what:'Air for the cooling fan goes in here.',warn:'Do not block it.',p:[17,42]},
{id:'tripod',n:'Tripod mounting holes',label:NL,g:'rear',what:'Threaded holes under the camera for a tripod plate.',spec:[['Sizes','1/4-20 UNC and 3/8-16 UNC']],warn:'Use a screw shorter than 5.5 mm.',p:18}
].map(({ref,...c})=>ref?{...c,ref}:c);
}

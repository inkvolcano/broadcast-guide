/* Panasonic AJ-PX800 controls. Source: official operating instructions VQT5L20A-8(E), chapters 2 to 9 and 13. Pages are the printed manual pages.
   Printed names were checked on the photographs in Panasonic's AJ-PX800G brochure.
   "Control side" is the side with the small LCD (SmartUI), "grip side" the other one. */
{const NL='(no label)',AS='AUDIO SETUP',OPT='On other SmartUI screens this button does what the text in square brackets next to it says.';
const user=(id,n,l,f,what,p)=>({id,n,label:l,g:'control',what,use:`From the factory it is ${f}. You can give it another function in USER SW in the menu.`,p:[19,64,...p]});
const LAMP=[['Green','Ready to record'],['Orange','The camera records to this card'],['Flashing orange','Reading or writing'],['Flashing orange, fast','The camera is recognising the card'],['Flashing green, slowly','Cannot record: full, protected or not suitable'],['Off','No card, or a card that is not authenticated']];
const lamp=(i,n)=>({id:'lamp'+i,n,label:NL,g:'cards',x:'open',what:'Shows the state of the card in this slot.',pos:LAMP,use:'ACCESS LED in OTHER FUNCTIONS can keep it off.',warn:'Do not take the card out while the lamp flashes orange.',p:[21,46,47]});
const p2=(i,n,x)=>({id:'slot'+i,n,label:NL,g:'cards',x:'open',what:'For a P2 memory card.'+x,use:'Push the card in with its logo up, until the eject button comes out. Then press the eject button to the right.',p:[21,46]});
const ej=(i,n)=>({id:'eject'+i,n,label:NL,g:'cards',x:'open',what:'Takes the P2 card out.',use:'Lift the button first, then press it in.',p:46});
const xin=(c,i,a,b)=>({id:'xlr'+i,n:`AUDIO IN CH${c} connector`,label:`AUDIO IN CH${c}`,g:'rear',what:`Takes in sound for audio channels ${a} and ${b}, from a microphone or an audio device.`,use:'Set the LINE/MIC switch to match. Choose REAR for the channel on the SmartUI screen AUD02:INPUT.',spec:[['Type','XLR, 3-pin'],['Pins','1 GND, 2 hot, 3 cold'],['LINE','0 dBu'],['MIC','−50 or −60 dBu, set in the menu']],p:[17,37,216,218]});
const lm=(c,i)=>({id:'lm'+i,n:`LINE/MIC switch, CH${c}`,label:'LINE, MIC',g:'rear',what:`Tells the camera what is connected to AUDIO IN CH${c}.`,pos:[['LINE','An audio device with line level'],['MIC','A microphone']],p:[17,37,44]});
const pw=(c,i)=>({id:'pw'+i,n:`Microphone power, CH${c}`,label:'+48V, OFF',g:'rear',what:`Switches the 48 V supply for a microphone on AUDIO IN CH${c}.`,pos:[['+48V','Power to the microphone'],['OFF','No power']],warn:'With +48V on and no microphone connected, you may hear low-frequency noise.',p:[17,44]});
const TOT=['Current','DC OUT, REMOTE, VF and LENS together at most 2.5 A'];
const ui=(id,n,l,what,x={})=>({id,n,label:l,g:'ui',what,use:OPT,p:21,...x});
const strap=(id,n,g)=>({id,n,label:NL,g,what:'Holds one end of the shoulder strap.',use:'Press the hook of the strap open to take it off again. Check that the strap is secure.',p:[15,38]});
const cable=(id,n)=>({id,n,label:NL,g:'top',what:'Holds the cable of a light or a microphone in place.',p:15});
const clamp=(id,n,g)=>({id,n,label:NL,g,what:'Holds the cables of the lens and the microphone.',p:[15,30]});
window.PX800_CONTROLS=[
// ---------- control side: camera
{id:'power',n:'POWER switch',label:'POWER ON, OFF',g:'control',what:'Switches the camcorder on or off.',pos:[['ON','On'],['OFF','Off']],p:[15,52]},
{id:'focal',n:'Focal plane mark',label:'focal plane symbol',g:'control',what:'Marks where the sensor is, to measure the exact distance to the subject.',p:20},
{id:'faudio',n:'F.AUDIO LEVEL dial',label:'F.AUDIO LEVEL',g:'control',what:'Sets the recording level from the front of the camera, for channels that are at MANU on the SmartUI screen AUD02:INPUT.',use:`FRONT VR CH1 to CH4 in ${AS}, RECORDING CH SETTING, say for which input it works. At position 10 the level is the one you set on the SmartUI screen AUD01:LEVEL.`,p:[17,66]},
{id:'focus',n:'FOCUS ASSIST button',label:'FOCUS ASSIST',g:'control',what:'Helps you to focus: it enlarges the middle of the picture about three times, or puts red edges around everything that is sharp.',use:'Choose EXPAND or IN RED in SW MODE, FOCUS ASSIST MODE. You only see it in the viewfinder.',p:[20,56]},
{id:'monitor',n:'MONITOR dial',label:'MONITOR',g:'control',what:'Sets the volume of the speaker and the earphones.',p:18},
user('usermain','USER MAIN button','USER MAIN','Y GET','Shows how bright the frame in the middle of the picture is, in per cent. Useful to set the aperture.',[52,58]),
user('user1','USER 1 button','1','TEXT MEMO','Puts a marker at this moment in the clip, so that you can jump to it later.',[75]),
user('user2','USER 2 button','2','LEVEL GAUGE','Shows in the viewfinder how far the camera leans to the side and forwards. The lines turn green when it is almost level.',[57]),
{id:'disp',n:'DISP/MODE CHK switch',label:'DISP/MODE CHK, OFF, CHK',g:'control',what:'Clears the text in the viewfinder, or shows the settings of the camera. It springs back.',pos:[['OFF','Hides everything except operation status, frames, counter, marker and safety zone'],['CHK','Shows the settings and the functions of the USER buttons. Each push gives the next page']],use:'The information disappears after about three seconds.',p:[19,104]},
{id:'gain',n:'GAIN switch',label:'GAIN L, M, H',g:'control',what:'Makes the picture brighter in the dark.',pos:[['L','0 dB from the factory'],['M','6 dB from the factory'],['H','12 dB from the factory']],use:'You can change these values in SW MODE, with LOW, MID and HIGH GAIN.',p:[19,58]},
{id:'output',n:'OUTPUT/AUTO KNEE switch',label:'OUTPUT, AUTO KNEE',g:'control',what:'Chooses between the camera picture and colour bars, and switches auto knee, which keeps detail in a very bright background.',pos:[['CAM, ON','Camera picture with auto knee'],['CAM, OFF','Camera picture without auto knee'],['BARS, OFF','Colour bars']],use:'AUTO KNEE SW in SW MODE can put the dynamic range stretcher (DRS) in the place of auto knee.',p:19},
{id:'wbal',n:'WHITE BAL switch',label:'WHITE BAL PRST, A, B',g:'control',what:'Chooses the white balance.',pos:[['PRST','A fixed value, 3200 K from the factory'],['A','The value stored in memory A'],['B','The value stored in memory B, or automatic tracking if you set that in the menu']],use:'At PRST, push AUTO W/B BAL to AWB, and again while the colour temperature is shown, to change between 3200 K, 5600 K and your own value.',p:[20,58,59]},
{id:'speaker',n:'Speaker',label:NL,g:'control',what:'Plays the sound during recording and playback. It is silent while earphones are connected.',spec:[['Size','20 mm, round']],p:[18,217]},
strap('strap2','Strap fitting, control side','control'),
// ---------- SmartUI
{id:'lcd',n:'SmartUI display',label:NL,g:'ui',what:'Shows the time code, audio levels, space on the cards and battery. With the buttons around it you set the sound, the time code, the scene file and the monitor outputs.',use:'The HOME screen comes on when you switch the camera on. You can try all its screens in the menu below.',p:[25,152]},
ui('hold','HOLD button','HOLD','Freezes the time shown in the display, to read the time code of a scene. The time code itself runs on. Press again to release it.',{p:23}),
ui('counter','COUNTER button','COUNTER','Changes the time shown: counter, time code, user bits or VITC user bits.',{p:[23,98]}),
ui('reset','RESET button','RESET','Sets the counter back to zero.',{p:23}),
ui('monsel','MONITOR SEL button','MONITOR SEL','Chooses the sound you hear in the speaker, the earphones and on AUDIO OUT: channels 1 and 2, or 3 and 4. The level meter changes with it.'),
{id:'light',n:'LIGHT button',label:'LIGHT',g:'ui',what:'Switches the light of the display on or off. It also works while KEY LOCK is on.',p:[21,152]},
{id:'cam',n:'CAM button',label:'CAM',g:'ui',what:'Opens the camera screens: the state of the camera, then the scene files.',use:'Each press gives the next screen.',p:[21,152,155]},
{id:'audio',n:'AUDIO button',label:'AUDIO',g:'ui',what:'Opens the sound screens: recording level, input, then what you hear.',use:'Each press gives the next screen.',p:[21,152,155]},
{id:'setup',n:'SETUP button',label:'SET UP',g:'ui',what:'Opens the set-up screens: time code, monitor format, monitor settings, then the display itself.',use:'Each press gives the next screen.',p:[21,152,157]},
{id:'home',n:'HOME button',label:'HOME',g:'ui',what:'Goes back to the HOME screen. On the HOME screen it changes the lower part: audio levels, inputs or level gauge.',p:[21,152]},
ui('rew','REW button','◀◀/REW','Plays backwards fast during a pause, or at four times the speed during playback.',{p:21}),
ui('stop','STOP button','STOP','Stops playback. Also ends interval and one-shot recording, and closes a one-clip recording when you hold it for about two seconds.',{p:[21,71,73]}),
ui('ff','FF button','FF/▶▶','Plays forwards fast during a pause, or at four times the speed during playback.',{p:21}),
ui('play','PLAY/PAUSE button','PLAY/PAUSE','Plays a clip. Press it again to pause.',{p:21}),
{id:'lock',n:'KEY LOCK switch',label:'KEY LOCK',g:'ui',what:'Locks the buttons of the display and the thumbnail buttons, so that you cannot press them by accident.',pos:[['Left','Not locked'],['Right','Locked. Only LIGHT works']],p:[21,152]},
{id:'warning',n:'WARNING lamp',label:'WARNING',g:'ui',what:'Lights or flashes when something is wrong with the memory.',p:[24,206]},
// ---------- cards
{id:'door',n:'Slot cover',label:NL,g:'cards',what:'Covers the card slots. Slide it up to open it.',warn:'Keep it closed, against dust, static electricity and cards that fall out.',p:46},
p2(1,'P2 card slot 1',' With two cards the camera starts with slot 1.'),p2(2,'P2 card slot 2',' When the card in slot 1 is full, the camera goes on with this one.'),ej(1,'Eject button, slot 1'),ej(2,'Eject button, slot 2'),lamp(1,'P2 card access lamp 1'),lamp(2,'P2 card access lamp 2'),
{id:'sd',n:'SD card slot',label:NL,g:'cards',x:'open',what:'For an SD, SDHC or SDXC card with settings, scene files, clip information or small proxy copies of the clips.',use:'Insert the card with its label up. To take it out, push it in and let go.',spec:[['Speed for proxies','class 2 or higher; class 4 for SHQ 2CH MOV and AVC-G6 2CH MOV'],['Not possible','MMC cards']],p:[21,88,89]},
{id:'busy',n:'Busy lamp',label:NL,g:'cards',x:'open',what:'Lights while the camera uses the SD card.',warn:'Do not insert or remove the SD card while it is lit.',p:[20,89]},
// ---------- menu and thumbnails
{id:'jog',n:'Jog dial',label:NL,g:'menu',what:'Turn it to move through the menu and press it to choose.',use:'It also changes the synchro scan speed and your own colour temperature while these are highlighted in the viewfinder. Turn it while pressing to go faster.',p:[22,59,62,125]},
{id:'menu',n:'MENU button',label:'MENU',g:'menu',what:'Press it for the USER MENU, or hold it for three seconds for the main menu. Press it again to leave.',warn:'Does not work during recording.',p:[22,125]},
{id:'thumb',n:'THUMBNAIL button',label:'THUMBNAIL',g:'menu',what:'Shows the recorded clips as small pictures in the viewfinder and on a connected monitor. Press again to go back.',warn:'Does not work during recording and playback.',p:[22,107]},
{id:'cup',n:'Cursor button up',label:'▲, TOP',g:'menu',what:'Moves up in the menu and in the thumbnails.',use:'With SHIFT it jumps to the first clip.',p:[22,109,125]},
{id:'cdown',n:'Cursor button down',label:'▼, BOTTOM',g:'menu',what:'Moves down in the menu and in the thumbnails.',use:'With SHIFT it jumps to the last clip.',p:[22,109,125]},
{id:'cleft',n:'Cursor button left',label:'◀',g:'menu',what:'Moves to the left. In the menu it goes back one level.',p:[22,125]},
{id:'cright',n:'Cursor button right',label:'▶',g:'menu',what:'Moves to the right. In the menu it opens the next level.',p:[22,125]},
{id:'set',n:'SET button',label:'SET, MULTI SEL',g:'menu',what:'Chooses a clip or confirms a setting.',use:'With SHIFT it selects all clips from the last chosen one up to the cursor.',p:[22,109,125]},
{id:'shift',n:'SHIFT button',label:'SHIFT',g:'menu',what:'Hold it together with another button for the second function, printed in orange below that button.',p:[22,109,125]},
{id:'exit',n:'EXIT/CANCEL button',label:'EXIT, CANCEL',g:'menu',what:'Goes back to the previous screen.',use:'With SHIFT it cancels: it deselects all clips at once, stops copying, or brings back the old value of a setting.',p:[22,109,126]},
{id:'menu2',n:'THUMBNAIL MENU button',label:'MENU',g:'menu',what:'Does the same as the MENU button near the jog dial.',warn:'Does not work during recording.',p:22},
{id:'usbdev',n:'USB2.0 connector (device)',label:'USB2.0 device',g:'menu',x:'flaps',what:'Connects the camera to a computer, which then sees the P2 card as a disk.',use:'Set USB MODE SELECT in NETWORK SETUP to DEVICE and USB MODE to ON.',spec:[['Type','USB 2.0, type B']],warn:'Recording and playback do not work meanwhile. The cable is not supplied.',p:[21,170,217]},
{id:'usbhost',n:'USB2.0 connector (host)',label:'USB2.0 host',g:'menu',x:'flaps',what:'For a hard disk or solid-state drive, to copy clips without a computer.',use:'Set USB MODE SELECT in NETWORK SETUP to STORAGE and USB MODE to ON.',spec:[['Type','USB 2.0, type A'],['Power','5 V, 0.5 A']],warn:'You cannot record meanwhile, and not play clips from the drive. Drives over 2 TB do not work.',p:[21,170,171,172,217]},
// ---------- front
{id:'mount',n:'Lens mount',label:NL,g:'front',x:'nocap',what:'For a lens with a 2/3 type bayonet.',use:'Line up the mark on the lens with the notch at the top of the mount.',p:[16,30]},
{id:'lever',n:'Lens lever',label:NL,g:'front',what:'Locks the lens. Raise it to change the lens, lower it to clamp the lens.',p:[16,30]},
{id:'cap',n:'Mount cap',label:NL,g:'front',what:'Protects the camera while no lens is on it.',use:'Raise the lens lever to take it off.',p:[16,30]},
{id:'nd',n:'ND FILTER dial',label:'ND FILTER 1 to 4',g:'front',what:'Puts a grey filter behind the lens, for bright light.',pos:[['1','CLEAR, no filter'],['2','1/4 of the light'],['3','1/16 of the light'],['4','1/64 of the light']],p:[19,53]},
{id:'rec',n:'REC button',label:'REC',g:'front',what:'Starts recording. Press it again to stop.',use:'The VTR button on the lens does the same.',p:[20,53]},
{id:'shutter',n:'SHUTTER switch',label:'SHUTTER OFF, ON, SEL',g:'front',what:'Switches the electronic shutter and chooses its speed.',pos:[['OFF','No electronic shutter'],['ON','Electronic shutter on'],['SEL','Next speed. The switch springs back to ON']],use:'The last step is synchro scan, shown as S/S, for filming screens.',p:[19,61,62]},
{id:'awb',n:'AUTO W/B BAL switch',label:'AUTO W/B BAL, AWB, ABB',g:'front',what:'Sets the white balance or the black balance automatically. It springs back.',pos:[['AWB','White balance, stored in memory A or B'],['ABB','Black balance']],warn:'Black balance does not work during recording.',p:[19,58,59]},
{id:'micin',n:'MIC IN connector',label:'MIC IN',g:'front',what:'For the microphone on the front of the camera.',use:`For a microphone that needs 48 V, set FRONT MIC POWER in ${AS}, INPUT SETTING to ON.`,spec:[['Type','XLR, 3-pin, 48 V possible'],['Pins','1 GND, 2 hot, 3 cold'],['Level','−40, −50 or −60 dBu, set in the menu']],warn:'With the 48 V on and no microphone connected, you may hear low-frequency noise.',p:[17,36,217,218]},
clamp('clamp1','Cable clamp 1','front'),
clamp('clamp2','Cable clamp 2','front'),
// ---------- top
{id:'shoe',n:'Light shoe',label:NL,g:'top',what:'For a video light.',spec:[['Thread','1/4-20 UNC, screw at most 6 mm long']],p:15},
{id:'vfring',n:'Viewfinder position ring',label:NL,g:'top',what:'Loosen it to slide the viewfinder to the left or right, and tighten it again.',p:15},
{id:'vfconn',n:'VF connector',label:'VF',g:'top',what:'For the viewfinder, for example the AG-CVF15G. It is sold separately.',spec:[['Type','20-pin'],TOT],p:[15,219]},
{id:'rec2',n:'REC button on the handle',label:NL,g:'top',what:'Starts and stops recording, like the REC button at the front.',use:'Easier when you film with the camera held low.',p:44},
{id:'acc',n:'Accessory holes',label:NL,g:'top',what:'Threaded holes for accessories.',spec:[['Threads','1/4-20 UNC and 3/8-16 UNC'],['Screw','at most 10 mm long']],p:15},
cable('cable1','Cable holder 1'),
cable('cable2','Cable holder 2'),
// ---------- rear
{id:'btally',n:'Back tally lamp',label:NL,g:'rear',what:'Lights in the same way as the front tally lamp on the viewfinder, while its switch is ON.',p:24},
{id:'tallysw',n:'Back tally switch',label:'ON, OFF',g:'rear',what:'Switches the back tally lamp and the rear tally lamp.',pos:[['ON','The lamps work'],['OFF','The lamps stay off']],p:24},
{id:'rtally',n:'Rear tally lamp',label:NL,g:'rear',what:'Does the same as the back tally lamp, lower on the rear of the camera.',p:24},
{id:'batt',n:'Battery holder',label:NL,g:'rear',what:'For an Anton/Bauer battery.',use:'Push the battery on and slide it. Set its type in BATTERY SETUP, BATTERY SELECT. For V-mount batteries you need another plate.',spec:[['Checked with','Anton/Bauer HYTRON140 and DIONIC HC, IDX ENDURA10, PAG L96e']],p:[15,27,28]},
{id:'battrel',n:'Battery release lever',label:NL,g:'rear',what:'Keep it completely down to slide the battery off.',p:[15,27]},
{id:'lightout',n:'Light output connector',label:NL,g:'rear',what:'Power for a video light, such as the Anton/Bauer Ultralight 2.',spec:[['Power','at most 50 W'],['Battery','90 Wh or more recommended']],warn:'A light empties the battery quickly.',p:[15,27]},
{id:'lightsw',n:'Light control switch',label:NL,g:'rear',what:'Belongs to the light output on the battery holder.',use:'The manual shows it, but does not explain its positions. It refers to Anton/Bauer for lights.',p:[15,27]},
{id:'phones',n:'PHONES connector',label:'PHONES',g:'rear',what:'For earphones. The speaker goes silent when you connect them.',spec:[['Type','3.5 mm stereo mini jack']],p:[18,217]},
xin('1/3',1,1,3),lm('1/3',1),pw('1/3',1),
xin('2/4',2,2,4),lm('2/4',2),pw('2/4',2),
{id:'dccover',n:'DC IN cover',label:NL,g:'rear',what:'Protects the DC IN connector.',p:28},
{id:'dcin',n:'DC IN connector',label:'DC IN',g:'rear',x:'flaps',what:'For a power supply in place of the battery.',spec:[['Type','XLR, 4-pin'],['Pins','1 GND, 4 +12 V'],['Voltage','12 V (11 to 17 V)']],use:'Choose a supply that can give twice the power of the camera and everything connected to it.',warn:'Check the polarity first. A wrong connection can cause fire or damage.',p:[15,28,217,218]},
{id:'dcout',n:'DC OUT connector',label:'DC OUT',g:'rear',what:'Gives 12 V to other equipment. You can also connect a recording switch and a tally lamp here.',spec:[['Type','4-pin'],['Pins','1 GND, 2 tally, 3 record switch, 4 +12 V'],['Current','at most 1.5 A'],TOT],warn:'Check the polarity before you connect something.',p:[15,40,217,218]},
{id:'remote',n:'REMOTE connector',label:'REMOTE',g:'rear',what:'For the remote control unit AJ-RC10G or the extension control unit AG-EC4G.',use:'With a remote on, SHUTTER, GAIN, OUTPUT, WHITE BAL, MENU, the jog dial and the USER buttons of the camera do not work.',spec:[['Type','10-pin'],['Current','at most 0.6 A'],TOT],p:[15,178,180,218]},
{id:'hdmi',n:'HDMI connector',label:'HDMI',g:'rear',what:'Gives the picture to a monitor.',use:'The format goes along with MON OUT, on the SmartUI screen SET02:MON/HDMI FORMAT.',spec:[['Type','HDMI type A']],p:[21,80,216]},
// ---------- grip side
{id:'sdi',n:'SDI OUT/IN (OP) connector',label:'SDI OUT/IN(OP)',g:'grip',what:'Gives the picture in the recording format, with sound.',use:'With the optional board AG-YA600G you can also record a signal that comes in here.',spec:[['Type','BNC, 75 Ω'],['Signals','HD SDI (1.5G), SD SDI'],['Level','0.8 V p-p']],p:[20,80,212,216]},
{id:'genlock',n:'GENLOCK IN connector',label:'GENLOCK IN',g:'grip',what:'Takes in a reference picture, so that the camera runs exactly in step with other equipment.',spec:[['Type','BNC, 75 Ω'],['Signal','HD Y or composite, 1.0 V p-p']],p:[23,100,217]},
{id:'tc',n:'TC IN/OUT connector',label:'TC IN/OUT',g:'grip',what:'Takes in time code from another device, or gives the time code of this camera.',use:'Choose with TC IN/OUT SEL in IN/OUT SEL.',spec:[['Type','BNC'],['Input','0.5 to 8.0 V p-p, 10 kΩ'],['Output','2.0 V ± 0.5 V p-p']],p:[23,100,101,217]},
{id:'monout',n:'MON OUT connector',label:'MON OUT',g:'grip',what:'Gives the picture to a monitor, separately from the SDI connector.',use:'Choose HD SDI, SD SDI or composite (VBS) on the SmartUI screen SET02:MON/HDMI FORMAT.',spec:[['Type','BNC, 75 Ω'],['SDI','HD SDI (1.5G) or SD SDI, 0.8 V p-p'],['Composite','1.0 V p-p']],p:[20,80,216]},
{id:'lan',n:'LAN connector',label:'LAN',g:'grip',what:'Connects the camera to a network, for example for streaming, for sending clips and for control from a computer or tablet.',spec:[['Type','100BASE-TX/10BASE-T'],['Cable','shielded']],p:[20,188,217]},
{id:'gripflap',n:'Cover at the grip side',label:NL,g:'grip',what:'Covers the USB connector for the wireless module.',p:[20,186]},
{id:'usbsub',n:'USB2.0 connector (sub-host)',label:'USB2.0',g:'grip',x:'flaps',what:'For the wireless module AJ-WM30 or AJ-WM50, or the extension cable of a 4G/LTE USB modem.',spec:[['Type','USB 2.0, type A']],warn:'A hard disk does not work here.',p:[20,171,186,187]},
{id:'aout',n:'AUDIO OUT connectors',label:'AUDIO OUT CH1, CH2',g:'grip',x:'flaps',what:'Give the sound of channels 1 and 2, or 3 and 4.',use:'Choose on the SmartUI screen AUD03:MONI.',spec:[['Type','2 pin jacks'],['Level','316 mV, 600 Ω']],p:[18,155,217]},
{id:'wireless',n:'Wireless slot',label:NL,g:'grip',what:'For the receiver of a wireless microphone (UniSlot type).',use:`Take off the cover, insert the receiver and fix it with the screws. Then choose W.L. for the channel on the SmartUI screen AUD02:INPUT. For a two-channel receiver set WIRELESS TYPE in ${AS}, INPUT SETTING to DUAL.`,spec:[['Connector','25-pin D-sub'],['Level','−40 dBu, 2 channels']],p:[17,36,217]},
{id:'lens',n:'LENS connector',label:'LENS',g:'grip',what:'For the cable of the lens. The camera then controls the aperture and knows the zoom.',spec:[['Type','12-pin'],['Current','at most 0.4 A'],TOT],p:[16,30,219]},
strap('strap1','Strap fitting, grip side','grip'),
// ---------- underside
{id:'tripod',n:'Tripod mount',label:NL,g:'bottom',est:'The manual does not show this side, so the model leaves it plain.',what:'Slides onto the tripod adaptor SHAN-TM700, which is sold separately.',use:'Slide the camera forward until you hear a click.',p:[16,38]}
];
}

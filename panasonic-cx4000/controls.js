/* Panasonic AJ-CX4000 controls. Source: official operating instructions DVQP2127TA, chapters 2 to 6 and 11. Pages are the printed manual pages.
   Printed names were checked on the drawing on page 235 and on the photograph in Panasonic's AJ-CX4000GJ catalogue.
   "Control side" is the side with the LCD monitor, "grip side" the other one. */
{const NL='(no label)',DOOR='It is behind a door on the control side.';
const user=(i,f,what,p)=>({id:'user'+i,n:`USER ${i} button`,label:String(i),g:'control',what,use:`This is a USER button. From the factory it is ${f}. You can give it another function in the menu.`,p:[25,136,...p]});
const ain=i=>({id:'ain'+i,n:`AUDIO IN CH${i} switch`,label:`AUDIO IN CH ${i}`,g:'panel',what:`Chooses what is recorded on audio channel ${i}.`,pos:[['FRONT','The microphone on MIC IN'],['W.L.','The wireless microphone receiver'],['REAR',`The connector AUDIO IN CH${i%2?'1/3':'2/4'} at the rear`]],p:[22,43,138]});
const sel=(c,a,b)=>({id:'asel'+a,n:`AUDIO SELECT CH${c} switch`,label:`AUDIO SELECT CH ${c}`,g:'panel',what:`Chooses how the recording level of audio channel ${a} or ${b} is set.`,pos:[['AUTO','The camera does it'],['MANU','You do it with the dial']],use:'VOL. SELECT in the AUDIO menu says which of the two channels it is. From the factory these are channels 1 and 2.',p:[22,138]});
const lev=(c,a,b)=>({id:'alev'+a,n:`AUDIO LEVEL CH${c} dial`,label:`AUDIO LEVEL CH${c}`,g:'control',what:`Sets the recording level of audio channel ${a} or ${b} while its AUDIO SELECT switch is at MANU.`,use:'Push the dial in and turn it. It is locked while you do not push. Keep the loudest sounds below 0 dB.',p:[22,138]});
const LAMP=[['Green','Ready to record'],['Orange','The camera records to this card'],['Flashing orange','Reading, writing or recognising the card'],['Flashing orange, fast','An error'],['Flashing green, slowly','Cannot record: full, protected, wrong slot or wrong format'],['Off','No card, or a card that the camera cannot use']];
const lamp=(i)=>({id:'lamp'+i,n:`Card access lamp ${i}`,label:String(i),g:'cards',what:`Shows the state of the card in slot ${i}.`,pos:LAMP,warn:'Do not take the card out while the lamp flashes orange.',p:[27,53]});
const xin=(c,a,b)=>({id:'xlr'+a,n:`AUDIO IN CH${c} connector`,label:`AUDIO IN CH ${c}`,g:'rear',what:`Takes in sound for audio channels ${a} and ${b}, from a microphone or an audio device.`,use:'Set the LINE/MIC switch above it to match. Set the AUDIO IN switch of the channel to REAR.',spec:[['Type','XLR, 3-pin'],['LINE','4, 0 or −3 dBu, set in the menu'],['MIC','−40, −50 or −60 dBu, set in the menu']],p:[22,43,238]});
const lm=(c,a)=>({id:'lm'+a,n:`LINE/MIC switch, CH${c}`,label:'LINE, MIC',g:'rear',what:`Tells the camera what is connected to AUDIO IN CH${c}.`,pos:[['LINE','An audio device with line level'],['MIC','A microphone']],p:22});
const p48=(c,a)=>({id:'pw'+a,n:`Microphone power switch, CH${c}`,label:'+48V, OFF',g:'rear',what:`Switches the 48 V supply for a microphone on AUDIO IN CH${c}.`,pos:[['+48V','Power to the microphone'],['OFF','No power']],use:'REAR MIC POWER in the AUDIO menu must be ON too. Without it there is no power, whatever the switch says.',warn:'With +48V on and no microphone connected, you may hear a low rumble.',p:22});
window.CX4000_CONTROLS=[
// ---------- control side: camera
{id:'scan1',n:'SYNCHRO SCAN − button',label:'SYNCHRO SCAN −',g:'control',what:'Makes the shutter speed slower in synchro scan mode.',use:'Use it when you film a computer screen, until the horizontal bar in the picture is least visible.',p:[25,132]},
{id:'scan2',n:'SYNCHRO SCAN + button',label:'SYNCHRO SCAN +',g:'control',what:'Makes the shutter speed faster in synchro scan mode.',use:'Use it when you film a computer screen, until the horizontal bar in the picture is least visible.',p:[25,132]},
{id:'table',n:'Filter table',label:'ND, CC',g:'control',what:'Reminds you what the numbers and letters on the filter dial mean.',spec:[['ND 1 to 4','CLEAR, 1/4ND, 1/16ND, 1/64ND'],['CC A to D','3200K, 4300K, 5600K, 6300K']],p:[25,235]},
{id:'focal',n:'Focal plane mark',label:'focal plane symbol',g:'control',what:'Marks where the sensor is, to measure the exact distance to the subject.',p:25},
user(1,'FOCUS ASSIST','Switches the focus help on or off: an enlarged picture, coloured edges or focus squares. You choose which in the menu.',[166]),
user(2,'S.GAIN','Switches super gain on, for a much brighter picture in the dark. AWB does not work meanwhile.',[64]),
user(3,'DS.GAIN','Switches digital super gain on, for a brighter picture in the dark. The shutter goes to OFF meanwhile.',[64]),
user(4,'Y GET','Shows the brightness in the centre of the picture as a number.',[167]),
user(5,'WFM','Shows or hides the waveform monitor.',[167]),
{id:'monsel',n:'MONITOR SELECT switch',label:'MONITOR SELECT',g:'control',what:'Chooses which sound you hear in the speaker and headphones, and on AUDIO OUT.',pos:[['CH1/3','Channel 1, or channel 3'],['ST','Two channels in stereo, or mixed if you set that in the menu'],['CH2/4','Channel 2, or channel 4']],use:'The switch below it chooses between channels 1/2 and 3/4.',p:24},
{id:'chsel',n:'Audio channel selector switch',label:'CH 1/2, CH 3/4',g:'control',what:'Chooses the pair of audio channels to listen to. The meters in the display window follow it.',pos:[['CH1/2','Channels 1 and 2'],['CH3/4','Channels 3 and 4']],p:[24,32]},
{id:'faudio',n:'F.AUDIO LEVEL dial',label:'F.AUDIO LEVEL',g:'control',what:'Sets the recording level from the front of the camera, while AUDIO SELECT is at MANU.',use:'In the menu, FRONT VOL. CH1 to CH4 say for which channels and inputs it works.',p:[22,138]},
{id:'alarm',n:'ALARM dial',label:'ALARM',g:'control',what:'Sets how loud the warning sound is in the speaker and headphones.',warn:'At the lowest position you do not hear the alarm.',p:24},
{id:'monitor',n:'MONITOR dial',label:'MONITOR',g:'control',what:'Sets the volume of the speaker and the headphones.',p:24},
{id:'marker',n:'MARKER SEL/MODE CHECK switch',label:'MARKER SEL, MODE CHECK',g:'control',what:'Changes the markers in the viewfinder, or shows the settings of the camera. It springs back.',pos:[['MKR','Marker A, marker B, no marker'],['MCK','STATUS, !LED, FUNCTION, AUDIO, CAC, SWITCH and NETWORK screens in turn, then the camera picture']],use:'A screen disappears after about five seconds. Hold the switch at MCK to keep it.',p:[26,161,165]},
{id:'gain',n:'GAIN switch',label:'GAIN',g:'control',what:'Makes the picture brighter in the dark.',pos:[['L','0 dB from the factory'],['M','6 dB from the factory'],['H','12 dB from the factory']],use:'You can change these values in the SCENE FILE menu, under LOW, MID and HIGH SETTING.',p:[26,128]},
{id:'output',n:'OUTPUT/AUTO KNEE switch',label:'OUTPUT, AUTO KNEE',g:'control',what:'Chooses between the camera picture and colour bars, and switches auto knee, which keeps detail in very bright parts.',pos:[['CAM, ON','Camera picture with auto knee'],['CAM, OFF','Camera picture without auto knee'],['BARS, OFF','Colour bars, from the factory with a test tone on all channels']],p:26},
{id:'wbal',n:'WHITE BAL switch',label:'WHITE BAL',g:'control',what:'Chooses the white balance.',pos:[['A','The value stored in memory A'],['B','The value stored in memory B'],['PRST','A fixed value, 3200 K from the factory']],p:[26,128,130]},
{id:'phones1',n:'PHONES connector, front',label:'PHONES',g:'control',what:'For headphones. It gives the same sound as the one at the rear.',use:'With headphones connected, the built-in speaker is silent.',spec:[['Type','3.5 mm stereo mini jack']],p:[24,239]},
{id:'power',n:'Power switch',label:'power symbols',g:'control',what:'Switches the camera on or to standby.',pos:[['I','Camera on'],['⏻','Camera in standby']],warn:'In standby the camera is not cut off from its power source.',p:20},
// ---------- control side: monitor and display
{id:'speaker',n:'Built-in speaker',label:NL,g:'control',what:'Plays the live sound while you record, the sound of a clip, and the alarm.',use:'It is silent while headphones are connected.',p:24},
{id:'lcd',n:'LCD monitor',label:NL,g:'control',what:'Folding touch screen for the picture, the menu and the thumbnails.',use:'It turns up to 180° toward the lens and 90° toward you.',spec:[['Type','3.5 inch, colour, touch']],p:[29,168,239]},
{id:'open',n:'OPEN button',label:'OPEN',g:'control',what:'Push it to the right to open the LCD monitor.',p:[29,168]},
{id:'hold',n:'HOLD button',label:'HOLD',g:'control',what:'Freezes the time code in the display window, for example to note the time of a scene. Press it again to go on.',use:'The time code itself keeps running.',p:30},
{id:'reset',n:'RESET button',label:'RESET',g:'control',what:'Puts the counter back to zero.',warn:'With the TCG switch at SET, it puts the time code and the user bits to zero.',p:30},
{id:'display',n:'DISPLAY switch',label:'DISPLAY',g:'control',what:'Chooses what the counter shows.',pos:[['COUNTER','The counter'],['TC','The time code'],['UB','The user bits']],p:30},
{id:'bright',n:'BRIGHT button',label:'BRIGHT',g:'control',what:'Switches the display window between two levels of brightness.',use:'After you switch the camera on, it always starts dark.',p:31},
{id:'window',n:'Display window',label:NL,g:'control',what:'Shows time code or counter, the space left on the card, the battery and the audio levels.',pos:[['MEDIA','Each of the seven blocks is about three minutes'],['BATT','With a battery that reports its percentage: all blocks from 70%, one less for each 10%'],['P-REC, i-REC','Pre-recording or interval recording is on'],['1 2, or 3 4','The two channels chosen with the channel selector switch']],spec:[['Type','2.4 inch, black and white OLED']],p:[32,239]},
{id:'warning',n:'WARNING lamp',label:'WARNING',g:'control',what:'Flashes or lights when something is wrong with the memory.',p:31},
{id:'streaming',n:'STREAMING lamp',label:'STREAMING',g:'control',what:'Lights orange while the camera is streaming.',p:31},
lev('1/3',1,3),lev('2/4',2,4),
// ---------- behind the rear door
{id:'thumb',n:'THUMBNAIL button',label:'THUMBNAIL',g:'panel',what:'Opens the overview of your clips. Press it again to go back.',p:[29,187]},
{id:'cup',n:'Up button',label:'▲',g:'panel',what:'Moves the cursor up in the menu, the thumbnails and the time code setting.',p:[29,59]},
{id:'shift',n:'SHIFT button',label:'SHIFT',g:'panel',what:'Gives other buttons a second function while you hold it.',use:'Hold it and press MENU to open the OPTION menu.',p:29},
{id:'cleft',n:'Left button',label:'◀',g:'panel',what:'Moves the cursor to the left.',p:[29,59]},
{id:'set',n:'SET button',label:'SET',g:'panel',what:'Confirms your choice in the menu and the thumbnail screen.',p:[29,59]},
{id:'cright',n:'Right button',label:'▶',g:'panel',what:'Moves the cursor to the right.',p:[29,59]},
{id:'menu2',n:'MENU button, behind the door',label:'MENU',g:'panel',what:'Opens and closes the menu, like the MENU button at the front.',use:'Press it while the thumbnails are shown for the clip functions.',p:[29,59]},
{id:'cdown',n:'Down button',label:'▼',g:'panel',what:'Moves the cursor down.',p:[29,59]},
{id:'exit',n:'EXIT button',label:'EXIT',g:'panel',what:'Goes one level back in the menu.',p:[29,59]},
{id:'rev',n:'REV button',label:'REV ◀◀',g:'panel',what:'Plays fast backward. While paused, it goes to the start of the clip.',warn:'Does nothing during recording.',p:[27,128]},
{id:'stop',n:'STOP button',label:'STOP ■',g:'panel',what:'Stops playback.',warn:'Does nothing during recording. Use REC to stop a recording.',p:[27,128]},
{id:'fwd',n:'FWD button',label:'FWD ▶▶',g:'panel',what:'Plays fast forward. While paused, it goes to the next clip.',warn:'Does nothing during recording.',p:[27,128]},
{id:'play',n:'PLAY/PAUSE button',label:'PLAY/PAUSE ▶/❚❚',g:'panel',what:'Plays a clip, or pauses it.',warn:'Does nothing during recording.',p:[27,128]},
{id:'tcg',n:'TCG switch',label:'TCG',g:'panel',what:'Chooses how the time code runs.',pos:[['F-RUN','Always, like a clock'],['SET','Stopped, to set the time code or the user bits'],['R-RUN','Only during recording']],p:[30,150,151]},
ain(1),ain(2),sel('1/3',1,3),
{id:'sdichar',n:'SDI OUT 2 CHARACTER switch',label:'SDI OUT 2 CHARACTER',g:'panel',what:'Puts the on-screen information in the picture of SDI OUT2, or leaves it out.',pos:[['ON','With characters'],['OFF','Clean picture']],use:'HDMI follows it as well when SIGNAL SEL is SDI OUT2.',p:27},
ain(3),ain(4),sel('2/4',2,4),
// ---------- card compartment
lamp(1),
{id:'slot1',n:'Card slot 1',label:'1',g:'cards',what:'For an expressP2 card only.',use:'Push the card in with its logo up, until the eject button comes out. Then press the eject button to the right.',warn:'Set REC MEDIA in the RECORDING menu to expressP2 to record on it. The factory setting is microP2/SD.',p:[27,52,98]},
{id:'eject',n:'Eject button',label:NL,g:'cards',what:'Takes the card out of slot 1.',use:'Lift the button first, then press it in.',p:52},
lamp(2),
{id:'slot2',n:'Card slot 2',label:'2',g:'cards',what:'For a microP2 or SD card.',use:'Insert the card with its label up. To take it out, press it in and let go.',p:[27,52,53]},
{id:'slot3',n:'Card slot 3',label:'3',g:'cards',what:'For a second microP2 or SD card. It takes over when card 2 is full, or records at the same time.',use:'Insert the card with its label up. To take it out, press it in and let go.',p:[27,52,140]},
lamp(3),
{id:'usbdev',n:'USB DEVICE connector',label:'USB DEVICE',g:'cards',what:'Connects the camera to a computer as a card reader.',use:'You cannot shoot or play back during this.',spec:[['Type','USB type C, USB 3.1 Gen 1'],['Power','The camera is not powered through it']],p:[27,196,239]},
// ---------- front
{id:'vfring',n:'Viewfinder left/right ring',label:NL,g:'front',what:'Loosen it to slide the viewfinder to the left or right, then turn it toward LOCK.',p:20},
{id:'vfconn',n:'VF connector',label:'VF',g:'front',what:'For the viewfinder.',spec:[['Type','20-pin'],['Viewfinders','AG-CVF15G, AJ-CVF50G and others, optional'],['Power','DC OUT, VF and LENS together at most 30 W']],p:[20,239,241]},
{id:'filter1',n:'CC FILTER dial',label:'A, B, C, D',g:'front',what:'The large dial. It matches the camera to the colour of the light.',pos:[['A','3200 K, studio lamps, sunrise and sunset'],['B','4300 K'],['C','5600 K, daylight'],['D','6300 K, cloudy or rain']],p:[25,128]},
{id:'filter2',n:'ND FILTER dial',label:'1, 2, 3, 4',g:'front',what:'The small dial. It takes away light with a grey filter.',pos:[['1','CLEAR, no filter'],['2','1/4 of the light'],['3','1/16 of the light, for snow or the seaside'],['4','1/64 of the light']],p:[25,128]},
{id:'mount',n:'Lens mount',label:NL,g:'front',what:'For a 2/3 inch bayonet lens.',use:'Line up the mark on the lens with the notch at the top of the mount.',p:[20,37]},
{id:'lever',n:'Lens lever',label:NL,g:'front',what:'Raise it to take a lens or the cap off. Lower it to clamp the lens.',p:[20,37]},
{id:'cap',n:'Mount cap',label:NL,g:'front',what:'Protects the inside of the camera when there is no lens on it.',p:[20,37]},
{id:'holder1',n:'Cable holder, upper',label:NL,g:'front',what:'Holds the cable of the lens or the microphone.',p:[20,37]},
{id:'holder2',n:'Cable holder, lower',label:NL,g:'front',what:'Holds the cable of the lens or the microphone.',p:[20,37]},
{id:'shutter',n:'SHUTTER switch',label:'SHUTTER',g:'front',what:'Switches the electronic shutter.',pos:[['OFF','No electronic shutter'],['ON','Electronic shutter'],['SEL','Next shutter speed. The switch springs back']],p:[25,132]},
{id:'awb',n:'AUTO W/B BAL switch',label:'AUTO W/B BAL',g:'front',what:'Measures the white or black balance. It springs back to the middle.',pos:[['AWB','White balance, stored in the memory chosen with WHITE BAL'],['ABB','Black balance']],warn:'AWB does nothing with WHITE BAL at PRST. ABB does not work during recording.',p:[26,129,131]},
{id:'menu',n:'MENU button, front',label:'MENU',g:'front',what:'Opens and closes the menu.',p:[29,59]},
{id:'jog',n:'Jog dial button',label:'SELECT',g:'front',what:'Turn it to move through the menu, press it to choose.',p:[29,59]},
{id:'rec',n:'REC button',label:'REC',g:'front',what:'Starts and stops recording, like the VTR button on the lens.',p:[27,128]},
{id:'micin',n:'MIC IN connector',label:'MIC IN',g:'front',what:'For the microphone on the camera.',use:'For a microphone that needs power, set FRONT MIC POWER in the AUDIO menu to ON.',spec:[['Type','XLR, 5-pin, stereo'],['Level','−40, −50 or −60 dBu, set in the menu']],p:[23,43,238]},
{id:'lens',n:'LENS connector',label:'LENS',g:'front',what:'For the cable of the lens.',spec:[['Type','12-pin']],p:[21,37,239,241]},
// ---------- top
{id:'vflever1',n:'Viewfinder front/back lever, control side',label:NL,g:'top',what:'Loosen it to slide the viewfinder forward or back, then turn it toward LOCK. There is one on both sides.',p:20},
{id:'vflever2',n:'Viewfinder front/back lever, grip side',label:NL,g:'top',what:'Loosen it to slide the viewfinder forward or back, then turn it toward LOCK. There is one on both sides.',p:20},
{id:'lightsw',n:'LIGHT switch',label:'LIGHT',g:'top',what:'Chooses what makes a light on the LIGHT connector go on and off. The switch of the light itself stays on.',pos:[['AUTO','Goes on when recording starts and off when it stops'],['MANUAL','The switch of the light itself']],p:20},
{id:'light',n:'LIGHT connector',label:'LIGHT',g:'top',what:'Power for a video light.',spec:[['Type','2-pin'],['Load','At most 50 W, 4.5 A']],warn:'Works only on battery power, not on DC IN. Use a battery of 90 Wh or more.',p:[21,34,36,239]},
{id:'shoe',n:'Light shoe',label:NL,g:'top',what:'For a video light.',spec:[['Thread','1/4-20 UNC'],['Screw length','At most 6 mm']],p:21},
{id:'acc',n:'Accessory mounting holes',label:NL,g:'top',what:'For accessories on the handle.',spec:[['Threads','1/4-20 UNC and 3/8-16 UNC'],['Screw length','At most 10 mm']],p:21},
{id:'strap1',n:'Shoulder strap mount, front',label:NL,g:'top',what:'For the supplied shoulder strap.',p:[20,44]},
{id:'strap2',n:'Shoulder strap mount, rear',label:NL,g:'top',what:'For the supplied shoulder strap.',p:[20,44]},
{id:'micmount',n:'Microphone holder mount',label:NL,g:'top',what:'The optional microphone holder AJ-MH800G goes here.',p:21},
{id:'cable2',n:'Cable holder on the handle foot',label:NL,g:'top',what:'Holds the cable of a light or microphone.',p:23},
{id:'tallysw',n:'Back tally switch',label:NL,g:'top',what:'Switches the two tally lamps at the back of the camera.',pos:[['ON','The back and rear tally lamps work'],['OFF','They stay off']],p:31},
{id:'btally',n:'Back tally lamp',label:NL,g:'top',what:'Lights like the tally lamp in the viewfinder, so that people behind the camera see that it records.',p:31},
{id:'wireless',n:'Wireless microphone slot',label:NL,g:'top',what:'For an optional UniSlot wireless microphone receiver.',use:'Take the cover off, insert the receiver and fix it with the screws. Then set the AUDIO IN switches to W.L.',spec:[['Connector','25-pin D-sub, two channels']],p:[22,43,238]},
// ---------- rear
{id:'battrel',n:'Battery release lever',label:NL,g:'rear',what:'Releases the battery.',use:'Keep the lever completely down and slide the battery the other way than when you put it on.',p:[20,34]},
{id:'batt',n:'Battery holder',label:NL,g:'rear',what:'For an Anton/Bauer battery.',use:'A holder for V-mount batteries is optional.',p:[20,34,35]},
{id:'dcin',n:'DC IN connector',label:'DC IN',g:'rear',what:'For an external power supply. It goes before the battery.',use:'The battery may be taken off meanwhile. Switch the supply on first, then the camera.',spec:[['Type','XLR, 4-pin'],['Supply','12 V (11 to 17 V)'],['Pins','1 GND, 4 +12 V, 2 and 3 not connected'],['Consumption','32 W, at most 72 W with everything connected']],p:[20,36,236,239,240]},
{id:'dcout',n:'DC OUT connector',label:'DC OUT 12V 1.5A',g:'rear',what:'Gives 12 V to an external device.',spec:[['Type','4-pin'],['Load','At most 1.5 A']],warn:'Check plus and minus before you connect something.',p:[20,239,241]},
{id:'phones2',n:'PHONES connector, rear',label:'PHONES',g:'rear',what:'For headphones. It gives the same sound as the one at the front.',spec:[['Type','3.5 mm stereo mini jack']],p:[24,239]},
{id:'rtally',n:'Rear tally lamp',label:NL,g:'rear',what:'Works together with the back tally lamp on the handle.',use:'The back tally switch turns both on or off.',p:31},
lm('1/3',1),p48('1/3',1),lm('2/4',2),p48('2/4',2),xin('1/3',1,3),xin('2/4',2,4),
{id:'aout',n:'AUDIO OUT connector',label:'AUDIO OUT',g:'rear',what:'Sends out the sound that you choose with MONITOR SELECT.',spec:[['Type','XLR, 5-pin'],['Level','4, 0 or −3 dBu, set in the menu']],p:[24,238]},
{id:'sdi1',n:'SDI OUT1 connector',label:'SDI OUT 1 (12G SDI)',g:'rear',what:'Sends picture and sound to a monitor, switcher or recorder, up to 4K.',spec:[['Type','BNC, 12G, 3G or HD-SDI']],p:[28,192,238]},
{id:'sdi2',n:'SDI OUT2 connector',label:'SDI OUT 2',g:'rear',what:'Sends the picture to a monitor, with or without characters.',spec:[['Type','BNC, 3G, HD or SD-SDI']],p:[28,192,238]},
// ---------- grip side
{id:'usbhost',n:'USB2.0 HOST connector',label:'USB2.0 HOST',g:'grip',what:'For the optional wireless module, or for a phone that shares its internet connection over USB.',spec:[['Type','USB type A, 5 V, 0.5 A']],p:[27,202,239]},
{id:'hdmi',n:'HDMI connector',label:'HDMI',g:'grip',what:'Sends the picture to a TV or monitor. In the menu you choose if it follows SDI OUT1 or SDI OUT2.',spec:[['Type','HDMI type A']],p:[27,193,238]},
{id:'lan',n:'LAN connector',label:'LAN',g:'grip',what:'For a network cable: streaming, remote control and uploading.',spec:[['Type','RJ-45 with XLR lock, up to 1000BASE-T'],['Cable','Category 7']],p:[27,239]},
{id:'holder3',n:'Cable holder, rear',label:NL,g:'grip',what:'Holds the HDMI cable and other cables.',p:22},
{id:'genlock',n:'GENLOCK IN connector',label:'GENLOCK IN',g:'grip',what:'Takes in a reference signal, so that the camera runs in step with others.',use:'Set GENLOCK in the OTHERS menu to GL IN.',spec:[['Type','BNC, 1.0 V, 75 Ω']],p:[30,149,239]},
{id:'tc',n:'TC IN/OUT connector',label:'TC IN/OUT',g:'grip',what:'Takes in or sends out time code. You choose which in the menu.',spec:[['Type','BNC'],['Input','0.5 to 8.0 V, 10 kΩ'],['Output','2.0 V, low impedance']],p:[30,152,239]},
// ---------- underside
{id:'tripod',n:'Tripod mount',label:NL,g:'bottom',est:'The manual does not show this side, so the model leaves it plain.',what:'Slides onto the optional tripod adaptor SHAN-TM700 until it clicks.',p:[20,44]}
];}

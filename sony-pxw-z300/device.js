/* Sony PXW-Z300. Source: PXW-Z300/PXW-Z380 Help Guide 5-071-525-12(1), Sony, 2025. Printed page = PDF page. */
{
/* link to a menu setting by its names, so it keeps working when menus.js is made again */
const G=(t,n)=>{for(const m in MENU)for(const p of MENU[m])if(p.t==t){const i=n?p.i.findIndex(i=>i.n==n):0;if(i<0)throw Error('No item '+n);return t+'|'+i}throw Error('No menu page '+t)};
const AB=n=>G('Assignable Button','<'+n+'>');
const ASG='Choose another job under Project > Assignable Button.';
const controls=[
/* lens */
{id:'hood',n:'Lens hood',g:'lens',what:'Keeps stray light off the lens. Line up the marks on the lens and the hood, then turn the hood to lock it.',p:[14,56]},
{id:'hoodshut',n:'Lens hood shutter',g:'lens',what:'Closes in front of the lens to protect it when you carry the camcorder.',use:'Press the open/close switch on the side of the hood down to close it.',p:[14,56],k:'lens cap'},
{id:'hoodsw',n:'Lens hood shutter open/close switch',g:'lens',what:'Opens and closes the shutter in the lens hood.',pos:[['Down','Closes the shutter']],p:[15,56],k:'lens cap'},
{id:'hoodrel',n:'Lens hood release button',g:'lens',what:'Hold it down and turn the hood the other way to take the hood off.',p:[23,56]},
{id:'focus',n:'Focus ring and Full MF switch',g:'lens',what:'Turn it to focus by hand. Slide it to change how focus works.',pos:[['Pulled back, toward the camcorder','Full MF: only the ring focuses, and the distance scale on the lens is correct'],['Pushed forward, toward the hood','The FOCUS switch decides: automatic or manual']],use:'In Full MF, auto focus and FOCUS PUSH AUTO do not work.',warn:'Do not force the ring at the end of its travel.',p:[15,85,90],k:'sharp manual focus',go:G('Focus')},
{id:'zoomring',n:'Zoom ring',g:'lens',what:'Zooms by hand when the zoom servo switch is at MANUAL.',spec:[['Focal length','5.6 to 95.2 mm'],['Optical zoom','17x']],warn:'Do not turn it while the zoom servo switch is at SERVO. That can damage the lens.',p:[15,84,315]},
{id:'irisring',n:'IRIS ring',g:'lens',what:'Sets the iris by hand when the IRIS switch is at MANUAL.',spec:[['Range','F1.9 to F16, and C for closed']],use:'A lower F-number opens the iris and gives a brighter picture. A higher one gives a darker picture.',p:[15,105,315],k:'aperture exposure brighter darker'},
{id:'steady',n:'STEADY SHOT button',label:'STEADY SHOT',g:'lens',what:'Turns image stabilisation on and off. The screen shows the setting.',use:'Turn it off when the camcorder is on a tripod.',p:[16,114],k:'shaky stabilizer'},
{id:'irissw',n:'IRIS switch',label:'MANUAL / AUTO',g:'lens',what:'Chooses who sets the iris.',pos:[['MANUAL','You, with the IRIS ring'],['AUTO','The camcorder. A remote control also needs this position']],p:[16,105],k:'aperture exposure',go:'act:status'},
{id:'macro',n:'MACRO switch',label:'OFF / ON',g:'lens',what:'Turns macro shooting on for very close subjects.',pos:[['OFF','Normal focus range'],['ON','Macro']],p:16},
{id:'focussw',n:'FOCUS switch',label:'MANUAL / AUTO',g:'lens',what:'Chooses auto focus or manual focus.',pos:[['MANUAL','You focus with the ring'],['AUTO','The camcorder focuses']],use:'It only works with the focus ring pushed forward.',p:[16,85,90],k:'af mf sharp',go:G('Focus','Focus Area')},
{id:'pushaf',n:'FOCUS PUSH AUTO button',label:'PUSH AUTO',g:'lens',what:'Swaps the focus mode for as long as you hold it.',pos:[['In manual focus','Auto focus while you hold it'],['In auto focus','Manual focus while you hold it']],p:[16,88],k:'af mf sharp'},
/* operator's side */
{id:'asg11',n:'ASSIGN 11 button',label:'11',g:'side',what:'A button you can give a job. It does nothing from the factory.',use:'If you turn on the screen magnifier, it gets that job. '+ASG,p:[16,120,207],go:AB(11)},
{id:'automan',n:'AUTO/MANUAL switch',label:'AUTO / MANUAL',g:'side',what:'Turns full automatic shooting on and off.',pos:[['AUTO','ND filter, iris, gain, shutter and white balance are all automatic'],['MANUAL','You set each of them yourself']],use:'The ND filter only joins in when ND is at VARIABLE and On.',p:[16,77],k:'automatic exposure full auto'},
{id:'ndpos',n:'ND FILTER POSITION + and - buttons',label:'+ / -',g:'side',what:'Choose the ND filter, which darkens a bright scene. The CLEAR lamp on the - button lights when no filter is used.',pos:[['ND at PRESET','Steps through Clear, 1, 2 and 3'],['ND at VARIABLE','Switches between Clear and On']],use:'From the factory, 1 lets 1/4 of the light through, 2 lets 1/16 through and 3 lets 1/64 through.',p:[16,109,211],k:'nd neutral density darker',try:[['Press +','ndup'],['Press -','nddn']],go:G('ND Filter')},
{id:'ndsw',n:'ND PRESET/VARIABLE switch',label:'ND PRESET / ND VARIABLE',g:'side',what:'Chooses how the ND filter works.',pos:[['PRESET (left)','Fixed steps'],['VARIABLE (right)','Any strength, by dial or automatic']],p:[16,109],k:'nd neutral density'},
{id:'ndauto',n:'ND AUTO button and lamp',label:'ND AUTO',g:'side',what:'Lets the camcorder set the ND filter by itself. It only works with ND at VARIABLE.',use:'Set the filter to On first, then hold the button until Auto is selected. Hold it again for Manual.',p:[16,109],k:'nd neutral density automatic exposure',try:[['Hold it','ndauto']]},
{id:'nddial',n:'ND VARIABLE dial',label:'ND VARIABLE',g:'side',what:'Sets how strong the ND filter is, when ND is at VARIABLE and not automatic.',use:'From the factory you can also turn it all the way to Clear and back.',p:[16,109,110],k:'nd neutral density darker brighter',go:G('ND Dial')},
{id:'dial',n:'Multi-function dial',g:'side',what:'The main menu control. Turn it to move, press it to choose.',pos:[['Press, with no menu open','Opens the direct menu, to change what you see on the screen'],['Turn, in a menu','Moves the cursor or changes the value'],['Press, in a menu','Applies the choice']],use:'With no menu open, it can also set gain, exposure level or sound level. From the factory it does nothing then.',p:[16,119,123],k:'wheel jog menu',go:G('Multi Function Dial')},
{id:'cancel',n:'CANCEL/BACK button',label:'CANCEL/BACK',g:'side',what:'Goes back one menu. A change you did not confirm is dropped.',p:16},
{id:'menu',n:'MENU button',label:'MENU',g:'side',what:'Opens the status screens or the full menu.',pos:[['Press','Status screens'],['Hold','Full menu']],p:[16,202],k:'settings',try:[['Press it','status'],['Hold it','menu']]},
{id:'asg7',n:'IRIS PUSH AUTO / ASSIGN 7 button',label:'7',g:'side',what:'Sets the iris automatically for as long as you hold it. Then the iris stays manual at your own value.',use:ASG,p:[16,105,120],k:'aperture exposure',go:AB(7)},
{id:'asg8',n:'ASSIGN 8 button',label:'8',g:'side',what:'A button you can give a job. It does nothing from the factory.',use:ASG,p:[16,120],go:AB(8)},
{id:'speaker',n:'Built-in speaker',g:'side',what:'Plays the sound of a clip. To hear sound while you record, use headphones.',p:[16,78],k:'audio'},
{id:'asg1',n:'ZEBRA / ASSIGN 1 button',label:'ZEBRA 1',g:'side',what:'Turns the zebra pattern on and off. It marks areas of a certain brightness.',use:ASG,p:[16,120,240],k:'overexposed',try:[['Press it','zebra']],go:G('Zebra')},
{id:'asg2',n:'PEAKING / ASSIGN 2 button',label:'PEAKING 2',g:'side',what:'Turns peaking on and off. It outlines what is in focus.',use:ASG,p:[16,120,239],k:'sharp focus',try:[['Press it','peaking']],go:G('Peaking')},
{id:'asg3',n:'VIDEO SIGNAL MONITOR / ASSIGN 3 button',label:'VIDEO SIGNAL MONITOR 3',g:'side',what:'Shows a video signal display, such as a waveform, on the screen.',use:ASG,p:[17,120],k:'waveform histogram vectorscope',try:[['Press it','vsm']],go:AB(3)},
{id:'network',n:'NETWORK button and lamp',label:'NETWORK',g:'side',what:'Opens the Network status screen.',pos:[['Lamp on','The network connection works'],['Lamp flashing','Press the button to see what is wrong']],use:'If the LCD monitor stays black, hold the button for 10 seconds. That turns on USB tethering so you can use the Monitor & Control app.',p:[17,286],k:'wifi lan internet',try:[['Press it','network']],go:G('Network Setup','NETWORK Lamp')},
{id:'shutter',n:'SHUTTER switch',label:'OFF / ON',g:'side',what:'Turns the electronic shutter on and off.',pos:[['OFF','The exposure time matches the frame rate'],['ON','Uses the shutter speed or angle you set']],use:'Set the speed in the direct menu: press the multi-function dial, choose the shutter value, press, and turn.',p:[17,108],k:'motion blur',go:G('Shutter')},
{id:'asg6',n:'ASSIGN 6 button',label:'6',g:'side',what:'A button you can give a job. It does nothing from the factory.',use:ASG,p:[17,120],go:AB(6)},
{id:'chauto',n:'AUTO/MAN switches, CH-1 to CH-4',label:'AUTO / MAN',g:'side',what:'Choose who sets the recording level of each channel.',pos:[['AUTO','The camcorder'],['MAN','You, with the AUDIO LEVEL dial of that channel']],p:[17,117,118],k:'sound volume agc',go:G('Audio Input')},
{id:'chlevel',n:'AUDIO LEVEL dials, CH-1 to CH-4',label:'CH-1 / CH-2 / CH-3 / CH-4',g:'side',what:'Set the recording level of each channel by hand. They work when the AUTO/MAN switch of that channel is at MAN.',use:'With the internal microphone on channels 1 and 2, the CH-1 dial sets both. For channels 3 and 4, the CH-3 dial sets both.',warn:'With a dial at its lowest, that channel records no sound.',p:[17,116,118,284],k:'sound volume loud quiet',go:G('Audio Input','CH1 Level')},
{id:'gain',n:'GAIN switch',label:'L / M / H',g:'side',what:'Chooses one of three gain values. More gain makes the picture brighter.',pos:[['L','0 dB from the factory, the least gain'],['M','9 dB from the factory'],['H','18 dB from the factory, the most gain']],use:'The switch only works while AGC, the automatic gain, is off.',p:[17,106,211],k:'iso sensitivity noise brighter darker',try:[['Move it','gain']],go:G('Gain','Gain<L>')},
{id:'whtbal',n:'WHT BAL switch',label:'B / A / PRESET',g:'side',what:'Chooses the white balance.',pos:[['B','The value stored in memory B'],['A','The value stored in memory A'],['PRESET','A fixed colour temperature, 3200K from the factory']],use:'To store a new value in A or B, use the WB SET button.',p:[17,112],k:'awb colour temperature kelvin',try:[['Move it','wbal']],go:G('White')},
{id:'powerlamp',n:'Power lamp',g:'side',what:'Lights when the camcorder is on. After you turn it off, wait until the lamp is out before you take away the power.',p:[17,46]},
{id:'power',n:'Power switch',g:'side',what:'Turns the camcorder on and off (standby).',use:'It still uses a little power when it is off. Take the battery off if you will not use it for a long time.',warn:'Do not remove the power while the switch is on. This can damage the camcorder or the cards.',p:[17,46]},
{id:'slotsel',n:'SLOT SELECT button',label:'SLOT SEL',g:'side',what:'Switches between card A and card B when both are in.',use:'It also works during a recording: the recording goes on, on the other card.',p:[17,77],k:'memory card'},
{id:'inletside',n:'Air inlet, side',g:'side',what:'Takes in air to cool the camcorder.',warn:'Do not cover it.',p:17},
{id:'wbset',n:'WB SET button',g:'side',what:'Sets the white balance automatically and stores it in memory A or B.',use:'Set WHT BAL to A or B first, and point the camcorder at something white in the same light as your subject. The button is on the front of the body, beside the lens.',p:[25,112,113],k:'awb white card',try:[['Press it','wbset']]},
/* top */
{id:'shoe',n:'Accessory shoe',g:'top',what:'Holds an accessory on the front of the handle.',p:22,k:'cold shoe light'},
{id:'rechandle',n:'REC START/STOP button and HOLD switch, handle',g:'top',what:'Starts recording and stops it. The button lights while you record.',pos:[['HOLD','The button is locked, so you cannot press it by accident']],use:'With simultaneous recording, this button can control one card and the grip button the other.',p:[22,131],k:'record',try:[['Press it','rec']],go:G('Simul Rec','Rec Button Set')},
{id:'handlezoom',n:'Handle zoom lever',g:'top',what:'Zooms with the motor. From the factory, pressing further zooms faster.',use:'Set the zoom servo switch under the lens to SERVO.',p:[22,80,83],go:G('Handle Zoom')},
{id:'asg9',n:'ASSIGN 9 button',g:'top',what:'A button you can give a job.',use:'From the factory it opens the direct menu, says page 120. Page 89 says it magnifies the picture for focusing. '+ASG,p:[22,89,120],go:AB(9)},
{id:'asg10',n:'ASSIGN 10 button',g:'top',what:'A button you can give a job.',use:'From the factory it magnifies the picture for focusing, says page 120. Page 89 gives that job to ASSIGN 9. '+ASG,p:[22,89,120],go:AB(10)},
{id:'multih',n:'Multi selector, handle',g:'top',what:'A small joystick for menus and auto focus. Push it in eight directions, and press it to choose.',use:'In the magnified view it moves the enlarged area.',p:[22,89,91],k:'joystick',go:G('Focus','Multi Selector Function')},
{id:'volume',n:'Volume buttons',g:'top',what:'Set the volume of the headphones and the built-in speaker.',p:22,k:'audio sound loud'},
{id:'display',n:'DISPLAY button',g:'top',what:'Shows or hides the information on the screen.',use:'If the LCD monitor stays black, hold the button for 10 seconds. The menu then also appears on the HDMI output.',p:[22,29,286],try:[['Press it','display']],go:G('Display On/Off')},
{id:'hole',n:'Accessory screw hole',g:'top',what:'Takes an accessory with a 1/4-inch screw.',spec:[['Thread','1/4-20 UNC'],['Screw length','6 mm at most']],warn:'A longer screw can damage the camcorder.',p:[22,23]},
{id:'plate',n:'Accessory shoe mount and screw hole',g:'top',what:'Takes a shoe or an accessory with a 1/4-inch screw.',spec:[['Thread','1/4-20 UNC'],['Screw length','6 mm at most']],warn:'A longer screw can damage the camcorder.',p:23},
{id:'thumb',n:'THUMBNAIL button',label:'THUMBNAIL',g:'top',what:'Shows your clips as small pictures. Press it again to go back to shooting.',p:23,k:'playback clips'},
{id:'lcdadj',n:'LCD ADJUST button',label:'LCD ADJUST',g:'top',what:'Shows a bar for the brightness of the LCD monitor. Change it with a multi selector or the multi-function dial.',use:'It does not change the recording.',p:[23,60],go:G('LCD Monitor Setting','Brightness')},
{id:'frev',n:'F REV button',label:'F REV',g:'top',what:'Plays backwards fast. Press again to go faster, in three steps.',p:23,k:'rewind'},
{id:'play',n:'PLAY/PAUSE button',label:'PLAY/PAUSE',g:'top',what:'Pauses playback. Press again to go on.',p:23},
{id:'ffwd',n:'F FWD button',label:'F FWD',g:'top',what:'Plays forwards fast. Press again to go faster, in three steps.',p:23},
{id:'prev',n:'PREV button',label:'PREV',g:'top',what:'Goes to the start of the clip. If you are already there, it goes to the clip before.',use:'Press F REV while you hold PREV to go to the first clip on the card.',p:23},
{id:'stop',n:'STOP/CAM button',label:'STOP/CAM',g:'top',what:'Stops playback.',p:23},
{id:'next',n:'NEXT button',label:'NEXT',g:'top',what:'Goes to the start of the next clip.',use:'Press F FWD while you hold NEXT to go to the end of the last clip on the card.',p:23},
{id:'phones',n:'Headphone jack',g:'top',what:'Takes headphones, to hear the sound you record or play. The warning sounds are also heard here.',spec:[['Connector','Stereo mini jack']],p:[16,78,287,315],k:'audio monitor',go:G('Audio Output','Monitor CH')},
/* sound and screen */
{id:'lcd',n:'LCD monitor and touch panel',g:'lcd',what:'Shows the picture, the information and the menus. You can touch it to set focus and settings.',spec:[['Size','3.5 inch (8.8 cm)'],['Dots','1280 x 720']],use:'Tilt the screen and its arm to where you want it.',p:[19,26,57,316],k:'viewfinder display',go:G('Touch Operation')},
{id:'lrrot',n:'L/R / ROTATE switch',label:'OFF / L/R / ROTATE',g:'lcd',what:'Turns the picture on the monitor round when you turn the monitor.',pos:[['OFF','Normal'],['L/R','Swaps left and right, for filming yourself'],['ROTATE','Turns the picture upside down']],p:[15,58,59],k:'mirror flip selfie'},
{id:'tally',n:'Recording/tally lamp, front',g:'lcd',what:'Lights while you record. It flashes when the card or battery is nearly empty.',p:14,go:G('Tally','Front Tally Lamp')},
{id:'intmic',n:'Handle internal microphone',g:'lcd',what:'The built-in microphone.',use:'Choose Internal MIC as the input of a channel to record it.',p:[14,116],k:'mic audio sound',go:G('Audio Input','CH1 Input Select')},
{id:'micholder',n:'Microphone holder',g:'lcd',what:'Holds an external microphone. Use the spacer that came with the microphone if it is loose.',p:[14,52,53]},
{id:'input',n:'INPUT 1 and INPUT 2 connectors',label:'INPUT 1 / 2',g:'lcd',what:'Take microphones or other sound equipment.',spec:[['Connector','XLR 3-pin, female']],use:'Set the switch under the connector to what you plugged in.',p:[14,52,116,315],k:'xlr mic audio sound',go:G('Audio Input','CH1 Input Select')},
{id:'inputsw',n:'INPUT 1 and INPUT 2 switches',label:'LINE / MIC / MIC+48V',g:'lcd',what:'Tell the camcorder what is on each INPUT connector.',pos:[['LINE','A mixer or other line signal. Also use this when nothing is plugged in and you hear noise'],['MIC','A dynamic microphone, or one with a battery'],['MIC+48V','A microphone that needs 48 V phantom power']],warn:'48 V can damage equipment that is not made for it. Check the switch before you plug in.',p:[14,116],k:'phantom power'},
{id:'cablehold',n:'Cable holder',g:'lcd',what:'Keeps the microphone cable in place.',p:52},
/* grip */
{id:'gripzoom',n:'Zoom lever, grip',g:'grip',what:'Zooms with the motor. Press further to zoom faster.',pos:[['W','Zooms out'],['T','Zooms in']],use:'Set the zoom servo switch under the lens to SERVO.',p:[23,80]},
{id:'asg5',n:'DIRECT MENU / ASSIGN 5 button',g:'grip',what:'Opens the direct menu, where you change the values you see on the screen. Press it again to leave.',use:ASG,p:[23,119,120],go:AB(5)},
{id:'asg4',n:'FOCUS MAG / ASSIGN 4 button',g:'grip',what:'Magnifies the picture about 3 times for focusing. Press again for about 6 times, and again for normal. The recording does not change.',use:ASG,p:[23,89,120],k:'sharp',go:AB(4)},
{id:'recgrip',n:'REC START/STOP button and HOLD switch, grip',g:'grip',what:'Starts recording and stops it. The button lights while you record.',pos:[['HOLD','The button is locked, so you cannot press it by accident']],p:[20,77],k:'record',try:[['Press it','rec']]},
{id:'multig',n:'Multi selector, grip',g:'grip',what:'A small joystick for menus and auto focus. Push it in eight directions, and press it to choose.',p:[20,91],k:'joystick'},
{id:'belt',n:'Grip belt',g:'grip',what:'Holds your hand against the grip.',p:14},
{id:'gripconn',n:'GRIP connector',g:'grip',what:'Takes the optional GP-VR100 grip remote control.',spec:[['Connector','3.5 mm, 4-pole']],use:'The grip remote cannot be fixed straight to the camcorder. Use a base plate.',p:[14,276,315],go:G('Assignable Dial')},
{id:'inletgrip',n:'Air inlet, grip side',g:'grip',what:'Takes in air to cool the camcorder.',warn:'Do not cover it.',p:14},
{id:'outlet',n:'Air outlet',g:'grip',what:'Lets warm air out.',warn:'Do not cover it. The area around it gets hot.',p:13},
/* cards and power */
{id:'carddoor',n:'Card slot cover',g:'cards',what:'Covers the two card slots. Push the lever in the middle to open it.',p:72},
{id:'slota',n:'Card slot A',g:'cards',what:'Takes a CFexpress Type A card or an SD card.',use:'The label of a CFexpress card faces left. The label of an SD card faces right, with the cut corner at the bottom. Press the card in lightly to take it out.',p:[20,72,74],k:'memory card',go:G('Format Media','Media(A)')},
{id:'slotb',n:'Card slot B',g:'cards',what:'Takes a second CFexpress Type A card or SD card. Recording moves to it when card A is full.',p:[20,72,77],k:'memory card relay backup',go:G('Format Media','Media(B)')},
{id:'acca',n:'Access indicator A',g:'cards',what:'Shows what card A is doing.',pos:[['Red','In use. Do not take the card out or turn off'],['Green','Ready'],['Flashes red without stopping','Turn off, then take the card out and put it back']],p:[20,73,74]},
{id:'accb',n:'Access indicator B',g:'cards',what:'Shows what card B is doing, in the same colours as indicator A.',p:[20,73,74]},
{id:'battery',n:'Battery compartment',g:'cards',what:'Push the battery in as far as it goes, then slide it down until it locks.',spec:[['Batteries','BP-U35, BP-U70 or BP-U100']],use:'Charge the battery in its own charger. The camcorder does not charge it.',p:[19,43,45,318],go:G('Camera Battery Alarm')},
{id:'battrel',n:'BATT RELEASE button',label:'BATT RELEASE',g:'cards',what:'Hold it down, slide the battery up and pull it out.',p:[19,43]},
{id:'usbpower',n:'USB-C power input',g:'cards',what:'Takes power from a USB charger. It does not carry data.',spec:[['Charger and cable','20 V / 5 A or higher']],use:'The screw hole beside it fits a cable with a screw lock.',warn:'Do not use the other ports of the charger at the same time.',p:[19,45,284],k:'dc in mains charger',go:G('Camera DC IN Alarm')},
/* connectors */
{id:'hdmi',n:'HDMI output',g:'conn',what:'Sends the picture to a monitor or recorder.',spec:[['Connector','Type A']],p:[19,271,315],go:G('Output On/Off','HDMI')},
{id:'sdi',n:'SDI OUT connector',g:'conn',what:'Sends picture and sound over one coaxial cable.',spec:[['Connector','BNC'],['Signal','12G, 6G, 3G or HD-SDI']],p:[20,270,315],go:G('Output On/Off','SDI')},
{id:'tc',n:'TC IN/OUT connector',g:'conn',what:'Takes timecode from other equipment, or sends the timecode of this camcorder.',spec:[['Connector','BNC']],use:'The REF/TC IN/OUT switch chooses the direction.',warn:'Only connect equipment that follows the SMPTE standard. Voltages outside 0.5 to 4.5 V can damage the camcorder.',p:[20,273],k:'time code sync',go:G('Timecode')},
{id:'ref',n:'GENLOCK IN/REF OUT connector',g:'conn',what:'Takes a reference signal, to keep several cameras in step, or sends one out.',spec:[['Connector','BNC']],use:'The REF/TC IN/OUT switch chooses the direction.',p:[20,273],k:'sync genlock',go:G('Output Format','REF')},
{id:'refsw',n:'REF/TC IN/OUT switch',g:'conn',what:'Sets the direction of the REF and TC connectors together.',pos:[['IN','They take signals from other equipment'],['OUT','They send signals to other equipment']],p:[13,20,273],k:'genlock timecode sync'},
{id:'usbdata',n:'USB-C data connector',g:'conn',what:'Connects a computer or phone: to copy clips, to stream, or for internet.',spec:[['Connector','USB Type-C'],['Speed','USB 3.2 Gen 1']],use:'The screw hole beside it fits a cable with a screw lock.',p:[20,279,281,315],k:'computer copy clips webcam',go:G('USB Stream')},
{id:'lan',n:'LAN connector',g:'conn',what:'Takes a network cable.',p:[20,315],k:'ethernet network internet',go:G('Wired LAN')},
{id:'remote',n:'REMOTE connector',g:'conn',what:'Takes a LANC remote control.',spec:[['Connector','2.5 mm jack, 3-pole']],p:[13,275,315],k:'lanc'},
{id:'mishoe',n:'Multi interface shoe',g:'conn',what:'Holds and connects Sony accessories, such as a wireless microphone receiver.',p:[19,116],k:'mi shoe wireless mic'},
{id:'wirescrew',n:'Accessory fall prevention wire screw',g:'conn',what:'Ties down the safety wire of an accessory. Also turn the knob of the accessory toward LOCK.',p:19},
{id:'connlids',n:'Connector covers',g:'conn',what:'Rubber covers over the HDMI, USB and LAN connectors. The button under the model opens them.',p:15},
/* base */
{id:'vmount',n:'V-shoe mount',g:'base',what:'Takes the supplied V-shoe, for a phone router, a wireless receiver or a power bank.',spec:[['Load','750 g at most']],p:13,k:'accessory'},
{id:'vrel',n:'V-shoe mount release lever',g:'base',what:'Frees the V-shoe from its mount.',p:13},
{id:'coldholes',n:'Cold shoe screw holes',g:'base',what:'Six holes to fix a cold shoe with four screws, at the top or the bottom. Take the V-shoe mount off first.',p:13},
{id:'inletrear',n:'Air inlet, rear',g:'base',what:'Takes in air to cool the camcorder.',warn:'Do not cover it.',p:19},
{id:'servo',n:'Zoom servo switch',g:'base',what:'Chooses how you zoom.',pos:[['SERVO','With a zoom lever and the motor'],['MANUAL','With the zoom ring']],p:[25,80,84]},
{id:'tripod',n:'Tripod screw holes',g:'base',what:'Fix the camcorder on a tripod.',spec:[['Threads','1/4-20 UNC and 3/8-16 UNC'],['Screw length','5.5 mm at most']],p:25}
];
const how=(n,what,p,x={})=>({n,what,p,...x}),W=(n,what,p=287)=>({n,what,p});
const tabs=[
{n:'How to',items:[
 how('Open the menus','Press MENU for the status screens. Hold MENU for the full menu.',[16,202],{go:'act:menu'}),
 how('Change what you see on the screen','Press the multi-function dial for the direct menu. Turn it to a value and press. Turn to the new value and press again. The menu closes after three seconds.',119),
 how('Start using the camcorder','Fit a battery or a USB charger, put in a card and turn the power on. Press REC START/STOP to record, and press it again to stop.',77,{go:'act:rec'}),
 how('Choose the recording format','On the Project status screen, set Frequency/Scan first, then Codec and Video Format. The camcorder can restart by itself.',51,{go:G('Rec Format')}),
 how('Format a card','Open the Media status screen, choose Format for card A or B, then Full Format or Quick Format, and OK. This erases everything on the card.',75,{go:G('Format Media')}),
 how('Record on two cards at the same time','Turn on Simul Rec on the Project status screen.',131,{go:G('Simul Rec')}),
 how('Go on recording when a card is full','Put a card in both slots. Recording moves to the second card by itself. Swap the full card when its access indicator is off.',77),
 how('Follow a person with auto focus','Push the focus ring forward and set FOCUS to AUTO. Tap the person on the screen. A white frame follows them.',[90,97,98],{go:G('Focus','Subject Recognition AF')}),
 how('Check the focus','Press ASSIGN 4 on the grip to magnify the picture. Move the enlarged area with the multi selector.',89),
 how('Correct the lens if zooming loses focus','Print the chart from Sony, put it 3 m away and follow the preparation steps in the manual. Then run Technical > Lens > Auto FB Adjust, and do not touch the camcorder until it is done.',[102,103],{go:G('Lens','Auto FB Adjust'),k:'back focus flange'}),
 how('Record slow or fast motion','Turn on S&Q Motion and choose the frame rate. No sound is recorded.',124,{go:G('S&Q Motion')}),
 how('Record the seconds before you press REC','Turn on Picture Cache Rec on the Project status screen and choose the cache size.',127,{go:G('Picture Cache Rec')}),
 how('Record one frame at a time for a time lapse','Set Rec Function to Interval Rec on the Project status screen, and set Number of Frames and Interval Time. No sound is recorded.',125,{go:G('Interval Rec')}),
 how('Watch the last recording','Give Rec Review to an assignable button. Press that button when you are not recording.',[78,79],{go:G('Assignable Button')}),
 how('Lock the menu','Hold the multi-function dial and MENU together. Choose Technical > Menu Settings > User Menu with Lock, turn it on and enter four digits.',204,{go:G('Menu Settings','User Menu with Lock')}),
 how('Keep several cameras in step','Set the REF/TC switch to IN and connect the reference signal to REF.',273),
 how('Use it as a webcam','Set IP/USB > Signal to USB Stream on the Monitoring status screen. Connect the USB-C data connector to the computer.',279,{go:G('USB Stream')}),
 how('Copy clips to a computer','Connect the USB-C data connector, choose Mass Storage (MSC) and Execute. Do not unplug while the access indicator is red.',281)]},
{n:'Warnings',what:'Messages on the LCD monitor. Most also make the tally lamp flash and sound a tone in the headphones.',p:287,items:[
 W('E and an error code','Something is wrong and recording stops. Turn the camcorder off and check the cables, connected equipment and cards. If it returns, contact Sony service.'),
 W('Battery Near End','The battery is getting low. Charge it soon.'),W('Battery End','The battery is empty and you cannot record. Change it.'),W('Temperature High','Turn the camcorder off and let it cool down.'),W('Media Temperature High','The CFexpress card is hot. Change it or let it cool down.'),
 W('Voltage Low','The voltage from the USB charger is low. Check the charger.'),W('Insufficient Voltage','The voltage from the USB charger is too low to record. Use another one.'),W('Media Near Full','Card space is getting low.'),W('Media Full','The card is full. Change it now.'),
 W('Clips Near Full','Only a few more clips fit on the card.',288),W('Clips Full','The card holds the largest number of clips it can. Change it now.',288),W('Last Clip Recording','No more clips fit after this one. Get another card ready.',288),W('Media Life Near End','The card is almost worn out. Change it soon.',288),W('Media Life End','The card is worn out. Copy what is on it and change it now.',[288,289]),W('Transfer Jobs Full','No more file transfers fit in the list. Delete the ones you do not need.',288,),
 W('Battery Error','There is a fault in the battery. Use another one.',288),W('Backup Battery End','The built-in backup battery is empty. Charge it.',288),W('Unknown Media','The card is partitioned or holds too many clips. Use another one.',288),W('Unsupported File System','The card is not formatted, or uses another file system. Format it or use another card.',289),W('Media Needs to be Restored','Something went wrong on the card. Let the camcorder restore it.',289),
 W('Media Error','The card may be damaged. If you can still play it, make a copy, then use another card.',289),W('Fan Stopped','The fan has stopped. Keep the camcorder out of the heat, disconnect the power and contact Sony service.',289),W('Authentication Failed','The network did not accept the password. Check it.',289),W('An IP address conflict has occurred','Two network connections use the same address. Change one of them, or change the router.',289)]},
{n:'Problems',what:'What Sony says to check first.',p:284,items:[
 how('It does not turn on','Fit a full battery, or a USB charger and cable for 20 V / 5 A or higher. On a charger with several ports, use one that gives 20 V / 5 A.',284),
 how('It turns off by itself','Use a full battery. With a USB charger, unplug everything else from the charger.',284),
 how('It does not start recording','The card may be full. Use one with space.',284),
 how('There is no sound','An AUDIO LEVEL dial may be at its lowest.',284),how('The sound is distorted','The level is too high. Turn the AUDIO LEVEL dial down.',284),how('The sound has a lot of noise','The level is too low. Turn the AUDIO LEVEL dial up. For an external microphone, also check INPUT1 or INPUT2 MIC Reference in the Audio menu.',284,{go:G('Audio Input','INPUT1 MIC Reference')}),
 how('The LCD monitor is black','Hold DISPLAY for 10 seconds to get the menu on the HDMI output. Or hold NETWORK for 10 seconds to use the Monitor & Control app over USB.',286),
 how('The computer does not see the camcorder','Turn USB tethering off, and unplug the cable and plug it in again. If that does not help, restart the computer or the camcorder and connect again.',285,{go:G('USB Tethering')}),
 how('A phone router makes noise in the sound','Move it away from the camcorder.',286)]},
...Object.entries({Shooting:'Exposure, colour, focus and motion.',Project:'Format, special recording and buttons.','Paint/Look':'Settings for the look of the picture.','TC/Media':'Timecode, clip names and cards.',Monitoring:'Outputs and what the screen shows.',Audio:'Sound in and out.',Thumbnail:'Work with recorded clips.',Technical:'Lamps, levers, alarms and lens.',Network:'Wired, wireless, streaming and file transfer.',Maintenance:'Clock, language, reset and version.'}).map(([m,w])=>({n:m,what:w,p:MENU[m][0].p,items:MENU[m].map(g=>({n:g.t,at:m+' menu',what:g.w,p:g.p,go:g.t+'|0',opts:g.i.slice(0,24).map(i=>{const o=i.o&&i.o.length>12?i.o.length+' choices'+(i.d>=0?', '+i.o[i.d]+' (factory)':''):optText(i);return i.n+(o?': '+o:'')}).join('. ')}))}))];
/* ---------- model. Scale: 1 unit = 30 mm. Real size with the screen folded in 182.5 x 201.9 x 333.9 mm (manual p. 314).
   Measured from Sony's drawings. sx, sy: side view (p. 314). F: front view (p. 314). R: rear view (p. 19). tx, tz: top view (p. 22). ux, uz: underside (p. 25).
   X, H and Z turn millimetres from the front of the hood, above the base and out from the lens axis into model units. ---------- */
const A=Math.PI,mm=m=>m/30,X=m=>(m-166.95)/30,H=m=>m/30-3.365,Z=m=>m/30,sm=q=>(q-48)/5.373,sx=q=>X(sm(q)),sh=q=>(1128-q)/5.373,sy=q=>H(sh(q));
const fz=q=>(q-677)/5.337,fh=q=>(1127-q)/5.337,rz=q=>(556-q)/7.78,rh=q=>(1618-q)/7.78,tx=q=>(q-18)/5.06,tz=q=>(412-q)/5.06,ux=q=>(q-162)/4.573,uz=q=>(903-q)/4.573;
function build(k){
 const T=k.T,add=k.put,P=k.part,sc=k.scene,M=(c,r,m=.1,o={})=>k.mat(c,{roughness:r,metalness:m,...o});
 const BODY=M('#1b1c1e',.62),DARK=M('#121315',.7),SAT=M('#26282b',.46,.25),RUB=M('#141516',.92,0),BLK=M('#08090a',.6),HOLE=M('#020203',.95,0),LEV=M('#3c3f42',.45,.25),SIL=M('#b3b4b0',.32,.85),DSIL=M('#6d7070',.4,.8),GOLD=M('#d6b257',.3,.9),WHT=M('#e4e6e4',.6,0),ORG=M('#d9782a',.5,.1),GLOSS=M('#0c0d0f',.28,.3);
 const YEL='#e0b03a';
 const rs=(pts,r0=0,C=T.Shape)=>{/* holes run counterclockwise, or their walls face the wrong way */if(C==T.Path&&pts.reduce((v,p,i)=>{const q=pts[(i+1)%pts.length];return v+p[0]*q[1]-q[0]*p[1]},0)<0)pts=[...pts].reverse();const s=new C,n=pts.length,V=i=>new T.Vector2(pts[(i+n)%n][0],pts[(i+n)%n][1]);for(let i=0;i<n;i++){const p=V(i),a=V(i-1),b=V(i+1),r=Math.min(pts[i][2]??r0,p.distanceTo(a)*.48,p.distanceTo(b)*.48),u=p.clone().add(a.clone().sub(p).setLength(r)),v=p.clone().add(b.clone().sub(p).setLength(r));r?0:(u.copy(p),v.copy(p));i?s.lineTo(u.x,u.y):s.moveTo(u.x,u.y);if(r)s.quadraticCurveTo(p.x,p.y,v.x,v.y)}s.closePath();return s};
 const plane=(o,x,n,par=null)=>{const z=new T.Vector3(...n).normalize(),a=new T.Vector3(...x);a.addScaledVector(z,-a.dot(z)).normalize();const y=z.clone().cross(a),g=k.group(par,...o);g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(a,y,z));return g};
 const tube=(pts,r,m,c)=>k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)),!!c,'catmullrom',.02),pts.length*4,r,8,!!c),m);
 const mesh=(pos,idx,m)=>{const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();const o=k.mesh(g,m.clone());o.material.side=T.DoubleSide;return o};
 /* slab: side outline in drawing pixels, from z0 to z1 mm */
 const slab=(pts,z0,z1,m,b=.04,hole,par=sc)=>{const f=a=>a.map(([x,y,r])=>[sx(x),sy(y),(r||0)/161]),s=rs(f(pts));if(hole)s.holes.push(rs(f(hole),0,T.Path));return add(par,k.ext(s,mm(z1-z0),m,b),0,0,Z(z0))};
 /* bar: rear outline in rear drawing pixels, from x0 to x1 mm */
 const RG=k.face(null,'rear',0,0,0),rp=a=>a.map(([x,y,r])=>[-Z(rz(x)),H(rh(y)),(r||0)/233]);
 const bar=(pts,x0,x1,m,b=.04,hole,par=RG)=>{const s=rs(rp(pts));if(hole)s.holes.push(rs(rp(hole),0,T.Path));return add(par,k.ext(s,mm(x1-x0),m,b),0,0,X(x0))};
 /* body: rear outline carried along x, with the lower corners rounded in the side view */
 const body=(pts,xs,lift,m)=>{const q=rs(rp(pts)).getPoints(6).slice(0,-1);return add(sc,k.loft(xs.map(x=>({x:X(x),pts:q.map(p=>[Math.max(p.y,H(lift(x))),-p.x])})),m))};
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
 const doors=[],LC=62.6;

 /* ===== lens, all round parts turn about the lens axis ===== */
 lathe([[46,0],[46,43],[50.3,43],[50.3,46.3],[61.8,46.3],[61.8,44.6],[63.7,44.6],[63.7,43],[82,43],[82,46.4],[98.6,46.4],[104.6,40.6],[104.6,38.8],[117.6,38.8],[117.6,39.2],[144.6,39.2],[144.6,38.6],[160,38.6],[160,0]],DARK);
 /* front glass, seen through the hood */
 {const g=new T.SphereGeometry(mm(78),48,24,0,2*A,0,.44);g.rotateZ(A/2);const o=k.mesh(g,M('#101a2c',.06,.6));add(sc,o,X(40)+mm(78),H(LC),0);lathe([[46,33.5],[36,36],[34,43],[46,43]],BLK);lathe([[45,31],[41,33.2],[41,34],[45,34]],GLOSS)}
 lathe([[61.9,44.7],[61.9,46.2],[63.4,46.2],[63.4,44.7]],ORG);
 const LS=(q,y,R,obj,d=0)=>{const a=Math.asin((sh(y)-LC)/R),g=plane([sx(q),H(LC)+Math.sin(a)*mm(R+d),Math.cos(a)*mm(R+d)],[1,0,0],[0,Math.sin(a),Math.cos(a)]);return add(g,obj)};
 const VT=(s,h,o={})=>{const t=k.text(s,{h,...o});t.rotation.z=A/2;return t};
 {const g=new T.Group;sc.add(g);const c=lathe([[64.2,43],[64.2,46.6],[65,47.4],[79.4,47.4],[80.2,46.6],[80.2,43]],RUB);g.add(c);for(let i=0;i<72;i++){const a=i/72*2*A,b=k.box(mm(9.6),mm(2.6),.05,RUB);b.position.set(X(73.3),H(LC)+Math.sin(a)*mm(47.6),Math.cos(a)*mm(47.6));b.rotation.x=-a;g.add(b)}P('focus',g,{zoom:8,at:[X(73.3),H(LC)+mm(14.6),mm(46.4)],n:[0,.2,1]})}
 LS(350,905,46.4,VT('AF/MF',.05),.1);LS(350,962,46.4,VT('FULL MF',.05),.1);
 {/* the scale follows the round lens */
  for(const[f,m,y]of[['7','2',655],['5','1.5',735],['4','1.2',800],['3.3','1',880]]){LS(536,y,46.4,VT(f,.07,{color:'#e0552f'}),.12);LS(558,y,46.4,VT(m,.07),.12)}LS(515,655,46.4,k.box(.12,.014,.004,WHT),.1)}
 LS(528,600,46.4,k.text('17x',{h:.12}),.15);
 {const g=new T.Group;sc.add(g);g.add(lathe([[105,38],[105,41.2],[105.8,41.9],[112.6,41.9],[113.4,41.2],[113.4,38]],RUB));for(let i=0;i<96;i++){const a=i/96*2*A,b=k.box(mm(7),mm(1.3),.04,RUB);b.position.set(X(109.2),H(LC)+Math.sin(a)*mm(42),Math.cos(a)*mm(42));b.rotation.x=-a;g.add(b)}
  const a=Math.asin((sh(655)-LC)/42),pin=plane([sx(635),H(LC)+Math.sin(a)*mm(41.5),Math.cos(a)*mm(41.5)],[1,0,0],[0,Math.sin(a),Math.cos(a)]);sc.remove(pin);g.add(pin);pin.add(k.rbox(.24,.4,.06,.05,SAT,.02));pin.add(k.cyl(.1,.32,SAT,{top:.09}));add(pin,k.cyl(.085,.02,LEV),0,0,.32);P('zoomring',g,{zoom:8,at:[X(109.2),H(LC)+mm(12.9),mm(41.1)],n:[0,.2,1]})}
 for(const[s,y]of[['15',698],['10',760],['5.6',858]])LS(676,y,39,VT(s,.07),.3);
 {const g=new T.Group;sc.add(g);g.add(lathe([[144.8,38],[144.8,40.4],[146.6,40.4],[146.8,39.4],[153.6,39.4],[153.8,38]],SAT));for(let i=0;i<110;i++){const a=i/110*2*A,b=k.box(mm(1.7),mm(1.1),.03,RUB);b.position.set(X(145.7),H(LC)+Math.sin(a)*mm(40.3),Math.cos(a)*mm(40.3));b.rotation.x=-a;g.add(b)}
  P('irisring',g,{zoom:8,at:[X(145.7),H(LC)+mm(12.4),mm(39.3)],n:[0,.2,1]});for(const[s,y]of[['2',618],['2.8',650],['4',682],['5.6',716],['8',752],['11',790],['16',830],['C',880]])LS(853,y,39.4,VT(s,.06),.12)}
 lathe([[153.8,38],[153.8,40.6],[160,40.6],[160,38]],DARK);
 P('steady',LS(748,613,39.2,oval(.36,.1)),{press:1,zoom:7});LS(748,592,39.2,k.text('STEADY SHOT',{h:.048}),.3);
 P('irissw',LS(748,690,39.2,pill(.5,.23,0)),{zoom:7});LS(748,656,39.2,k.text('IRIS',{h:.05}),.3);LS(748,727,39.2,k.text('MANUAL  ▪▪  AUTO',{h:.05}),.3);LS(692,690,39.2,k.box(.07,.012,.004,WHT),.1);LS(808,690,39.2,k.box(.07,.012,.004,WHT),.1);
 LS(748,752,39.2,k.text('MACRO',{h:.055}),.3);P('macro',LS(750,793,39.2,pill(.5,.23,0)),{zoom:7});LS(748,829,39.2,k.text('OFF  ▪▪  ON',{h:.05}),.3);
 LS(748,856,39.2,k.text('FOCUS',{h:.055}),.3);P('focussw',LS(748,897,39.2,pill(.5,.23,0)),{zoom:7});LS(748,932,39.2,k.text('MANUAL  ▪▪  AUTO',{h:.05}),.3);LS(748,951,39.2,k.text('PUSH AUTO',{h:.048}),.3);P('pushaf',LS(748,974,39.2,oval(.36,.1)),{press:1,zoom:7});

 /* ===== lens hood ===== */
 {const g=new T.Group;sc.add(g);const oct=(x,w0,w1,h0,h1,c)=>({x:X(x),pts:[[h0,-w0+c],[h0,w1-c],[h0+c*.8,w1],[h1-c*.8,w1],[h1,w1-c],[h1,-w0+c],[h1-c*.8,-w0],[h0+c*.8,-w0]].map(([h,z])=>[H(h),Z(z)])});
  g.add(open([oct(0,66.5,67,12.5,113.3,13),oct(13.4,66.5,67,13,112.2,13)],BODY));g.add(open([oct(13.4,66.2,66.7,13.2,112,13),oct(38,64.6,65,15.2,110,13),oct(46.5,58,58,16,109,18),oct(50.3,47,47,16.4,108.6,24)],BODY));
  const f=[[322,560],[405,522],[960,522],[1035,580],[1035,1000],[965,1056],[395,1056],[322,1000]].map(([x,y])=>[-Z(fz(x)),H(fh(y))]),hl=[[357,597],[1002,597],[1002,987],[357,987]].map(([x,y])=>[-Z(fz(x)),H(fh(y))]);const s=rs(f.map(([x,y])=>[-x,y]),.05);s.holes.push(rs(hl.map(([x,y])=>[-x,y]),.05,T.Path));
  const fr=k.face(null,'front',0,0,0);sc.remove(fr);g.add(fr);
  add(fr,k.ext(s,.07,DARK,.02),0,0,-X(0)-.07);
  /* funnel from the opening to the shutter window */
  const q=(x,a,b,c,d)=>({x:X(x),pts:[[fh(d),fz(a)],[fh(d),fz(b)],[fh(c),fz(b)],[fh(c),fz(a)]].map(([h,z])=>[H(h),Z(z)])});g.add(open([q(1.5,357,1002,597,987),q(27,452,903,632,985)],BLK));
  for(let i=1;i<6;i++)for(const s1 of[-1,1]){const t=i/6,z=s1>0?fz(1002)+(fz(903)-fz(1002))*t:fz(357)+(fz(452)-fz(357))*t,b=k.box(.012,mm(68),.012,SAT);b.position.set(X(1.5+25.5*t),H(60),Z(z));g.add(b)}
  add(g,k.ext(rs([[122,1050],[200,1050],[195,1112,20],[180,1127,20],[142,1127,20],[128,1112,20]].map(([x,y,r])=>[sx(x),sy(y),(r||0)/161])),mm(24),RUB,.05),0,0,Z(-12));
  for(const[x,y,z]of[[43,96,57],[43,28,57]])add(plane([X(x),H(y),Z(z+4)],[1,0,0],[.6,0,1]),k.cyl(.09,.04,BLK));sc.children.slice(-2).forEach(o=>g.add(o));P('hood',g,{zoom:14,n:[-.4,.2,1]})}
 {const fr=k.face(null,'front',0,0,0),g=new T.Group;const s=rs([[452,632],[903,632],[903,985],[452,985]].map(([x,y])=>[Z(fz(x)),H(fh(y))]));s.holes.push(rs([[510,634],[845,634],[877,680],[877,910],[845,948],[510,948],[477,910],[477,680]].map(([x,y])=>[Z(fz(x)),H(fh(y))]),0,T.Path));add(g,k.ext(s,.06,DARK,.01),0,0,-X(27)-.06);
  add(g,k.box(mm(84),mm(6),.05,SAT),0,H(fh(966)),-X(26));P('hoodshut',add(fr,g),{zoom:12,az:0,el:.02,at:[Z(41),H(88),-X(26)]})}
 {const g=plane([X(46.6),H(sh(795)),Z(56.5)],[1,0,0],[.75,0,1]);const q=new T.Group;q.add(k.rbox(.24,.9,.03,.05,HOLE,0));q.add(k.frame(.29,.95,.05,.03,.06,SAT));add(q,k.box(.03,.8,.03,LEV),0,0,0);const n=k.rbox(.3,.17,.17,.05,LEV,.03);add(q,n,.02,.2,.02);P('hoodsw',add(g,q),{zoom:7})}
 {const g=plane([X(54),H(58),Z(-47)],[1,0,0],[.35,0,-1]);const q=new T.Group;q.add(k.rbox(.42,.62,.12,.06,SAT,.03));add(q,k.rbox(.24,.36,.1,.05,LEV,.03),.02,0,.1);for(let i=-2;i<3;i++)add(q,k.box(.2,.018,.012,BLK),.02,i*.06,.2);P('hoodrel',add(g,q),{press:1,zoom:8})}

 /* ===== body ===== */
 const lift=x=>x<171.5?12.6*(1-Math.sqrt(Math.max(0,1-((171.5-x)/12.5)**2))):x>318?9*(1-Math.sqrt(Math.max(0,1-((x-318)/9.6)**2))):0,XS=(a,b)=>{const o=[];for(let x=a;x<172.4&&x<b;x+=1.1)o.push(x);for(const x of[175,200,230,260,290,300,312,317,320,323,325.5,b])if(x>a&&x<=b)o.push(x);return[...new Set(o)].sort((p,q)=>p-q)};
 const BO=body([[330,770],[330,795,20],[250,815,50],[188,880,60],[178,960,30],[178,1400,30],[196,1480,30],[250,1560,40],[332,1567],[340,1618,14],[434,1618],[434,770]],XS(166,316.5),lift,BODY);
 const BM=body([[324,790],[330,772,8],[770,772],[960,775,80],[960,1600,50],[935,1618,20],[345,1618,16],[324,1560]],XS(159,291),lift,BODY);
 const BR=body([[768,768],[985,768],[1052,775,90],[1052,1500],[1052,1605,80],[1025,1618,30],[768,1618]],XS(291,327.6),lift,BODY);
 /* battery compartment: roof, floor and back wall */
 bar([[430,768],[772,768],[772,815],[430,815]],290,315,BODY,.03);bar([[430,1512],[772,1512],[772,1618],[430,1618]],290,316,BODY,.03);
 slab([[1595,548],[1745,548],[1745,556],[1595,556]],-22,17,SAT,.01);
 const RP=(x,y,xm,o)=>add(RG,o,-Z(rz(x)),H(rh(y)),X(xm)),w7=w=>w/7.78/30;
 {const g=new T.Group;add(g,k.rbox(w7(330),w7(690),.02,.03,DARK,0),0,0,0);const L=(x,y,o)=>add(g,o,w7(x-600),w7(1160-y),.02);
  L(527,1185,k.box(w7(24),w7(450),.03,SAT));L(589,970,k.box(w7(18),w7(136),.05,SAT));L(667,1155,k.box(w7(20),w7(505),.03,SAT));L(527,925,k.box(w7(52),w7(46),.05,SAT));L(592,1172,k.cyl(w7(18),.03,SAT));
  for(const y of[1005,1290]){L(447,y,k.box(w7(30),w7(70),.32,SAT));L(747,y,k.box(w7(30),w7(70),.32,SAT));L(447,y+48,k.box(w7(24),w7(20),.45,SAT));L(747,y+48,k.box(w7(24),w7(20),.45,SAT))}L(747,1162,k.box(w7(30),w7(22),.3,SAT));
  L(600,1458,k.box(w7(330),w7(88),.55,DARK));for(const x of[505,578,627,687,731])L(x,1470,k.box(w7(18),w7(48),.57,HOLE));P('battery',RP(600,1160,291,g),{zoom:9})}
 {const g=new T.Group;g.add(k.rbox(w7(152),w7(74),.12,.03,SAT,.02));add(g,k.text('BATT\nRELEASE',{h:.075}),0,0,.123);P('battrel',RP(517,860,312,g),{press:1,zoom:7})}
 {const g=new T.Group;g.add(k.frame(w7(252),w7(92),.03,.03,.05,SAT));g.add(k.rbox(w7(206),w7(76),.012,.03,HOLE,0));for(let i=-2;i<3;i++)add(g,k.box(w7(200),.022,.03,SAT),0,i*w7(15),.004);P('inletrear',RP(593,1560,316,g),{zoom:7})}

 /* ----- operator's side ----- */
 const S=(x,y,o,up=0,b=BO)=>{const g=on(b,[sm(x),sh(y),90],[0,0,-1],[1,0,0],o,up);return o},St=(s,x,y,h=.06,o={})=>S(x,y,k.text(s,{h,...o}),.006,o.b||BO);
 P('asg11',S(1016,636,pb(.135,{s:'11'})),{press:1,zoom:6});P('automan',S(1127,636,pill(.42,.2,0)),{zoom:6});St('AUTO ▪▪ MANUAL',1127,608,.055);
 {const g=new T.Group;g.add(k.rbox(.27,.05,.01,.025,HOLE,0));g.add(k.frame(.31,.09,.02,.02,.045,SAT));P('speaker',S(1353,652,g),{zoom:7})}
 /* raised ND panel and the cover of the multi-function dial */
 const ND=slab([[907,674,20],[1165,672,25],[1190,697,20],[1190,914,20],[907,914]],40,56,BODY,.07);
 const N=(x,y,o,up=0)=>S(x,y,o,up,[ND]),Nt=(s,x,y,h,c)=>S(x,y,k.text(s,{h,color:c}),.006,[ND]);
 {const g=new T.Group;for(const[y,s,t]of[[724,'+',''],[774,'−','CLEAR']]){const q=new T.Group;q.add(k.rbox(.3,.26,.07,.04,SAT,.02));add(q,k.text(s,{h:.1,color:YEL}),0,t?.045:0,.073);if(t)add(q,k.text(t,{h:.045,color:YEL}),0,-.04,.073),add(q,k.cyl(.016,.006,k.mat('#e0412f',{emissive:'#a01c10',emissiveIntensity:.6})),0,-.095,.07);add(g,q,0,(749-y)/161,0)}add(g,k.frame(.4,.64,.02,.02,.05,DARK));P('ndpos',N(965,749,g),{press:1,zoom:6})}
 Nt('ND PRESET',958,690,.05,YEL);Nt('ND VARIABLE',1130,690,.05,YEL);Nt('ND AUTO',1037,753,.045,YEL);P('ndsw',N(1035,722,pill(.25,.21,-.6)),{zoom:6});P('ndauto',N(1037,778,(()=>{const g=k.btn(.3,.17,'',{d:.06,r:.04,m:SAT});g.add(k.frame(.36,.23,.02,.02,.05,DARK));return g})()),{press:1,zoom:6});
 {const g=new T.Group;g.add(k.rbox(.4,.62,.015,.04,HOLE,0));g.add(k.frame(.52,.66,.03,.05,.05,DARK));const w=k.wheel(.29,.36,{m:RUB});w.position.z=-.12;g.add(w);g.userData.turn=w.userData.turn;P('nddial',N(1130,748,g),{turn:1,zoom:6})}
 {const g=add(sc,new T.Group,sx(960),sy(861),Z(52)),r=.285,w=.4,i=new T.Group;g.add(i);const c=k.cyl(r,w,RUB,{seg:48});c.rotation.y=A/2;c.position.x=-w/2;i.add(c);for(let a=0;a<36;a++)for(let b=0;b<9;b++){const q=k.box(.03,.035,.02,SAT),t=a/36*2*A;q.position.set(-w/2+.03+b*.0425,Math.sin(t)*r,Math.cos(t)*r);q.rotation.x=-t;i.add(q)}g.userData.turn=i;P('dial',g,{turn:1,zoom:7,n:[0,.15,1]});
  const cv=k.cyl(.33,.72,BODY,{seg:48});cv.rotation.y=A/2;add(sc,cv,sx(1006),sy(861),Z(52));const c2=k.cyl(.335,.06,DARK,{seg:48});c2.rotation.y=A/2;add(sc,c2,sx(1003),sy(861),Z(52))}
 P('cancel',S(1027,950,oval(.34,.16)),{press:1,zoom:6});St('CANCEL/BACK',1027,927,.055);P('menu',S(1127,950,oval(.4,.2,'MENU',{h:.075})),{press:1,zoom:6});
 P('asg7',S(1025,1020,pb(.13,{s:'7'})),{press:1,zoom:6});St('IRIS',1025,975,.042);St('PUSH AUTO',1025,988,.042);P('asg8',S(1127,1020,pb(.13,{s:'8'})),{press:1,zoom:6});
 P('asg1',S(1237,722,pb(.13,{s:'1'})),{press:1,zoom:6});St('ZEBRA',1237,686,.055);P('asg2',S(1313,722,pb(.13,{s:'2'})),{press:1,zoom:6});St('PEAKING',1313,686,.055);
 P('asg3',S(1237,806,pb(.13,{s:'3'})),{press:1,zoom:6});St('VIDEO SIGNAL\nMONITOR',1237,766,.045);P('network',S(1313,806,pb(.13,{dot:1})),{press:1,zoom:6});St('NETWORK',1313,771,.05);
 St('SHUTTER\nOFF ▪▪ ON',1237,858,.045);P('shutter',S(1237,891,pill(.32,.17,-.5)),{zoom:6});P('asg6',S(1313,890,pb(.13,{s:'6'})),{press:1,zoom:6});
 /* sound panel */
 {const o=rs([[1355,692],[1652,692],[1652,915],[1355,915]].map(([x,y])=>[sx(x),sy(y),.1])).getPoints(8).slice(0,-1).map(p=>[p.x,p.y,Z(48.7)]);add(sc,tube(o,.012,BLK,1));S(1505,690,k.rbox(.5,.15,.05,.05,SAT,.02));S(1505,906,k.box(1.16,.03,.012,LEV));
  const d=new T.Group,w=new T.Group;sc.add(d,w);const at=new T.Vector3;
  for(const[id,x,y,sw,l]of[['CH-1',1457,750,1384,1],['CH-3',1552,750,1624,0],['CH-2',1457,847,1384,1],['CH-4',1552,847,1624,0]]){const q=new T.Group;q.add(k.ring(.27,.245,.03,BLK));q.add(k.knob(.225,.1,{mark:0,n:44,m:SAT}));q.add(k.cyl(.2,.115,SAT,{top:.185}));add(q,k.box(.02,.13,.008,WHT),0,.1,.115);S(x,y,q);d.attach(q);
   const t=new T.Group;for(let i=0;i<11;i++){const a=(-240+i*30)*A/180;add(t,k.cyl(.009,.004,WHT,{seg:8}),-Math.cos(a+A/2*0)*.0+Math.sin((i-5)*A/6)*.3,Math.cos((i-5)*A/6)*.3,0)}S(x,y,t,.004);
   const n=pill(.13,.23,.6,0,DARK);S(sw,y,n);w.attach(n);St('AUTO',sw+(l?-2:2),y-29,.042);St('MAN',sw+(l?-2:2),y+30,.042);const c=new T.Group;c.add(k.rbox(.19,.075,.006,.02,WHT,0));add(c,k.text(id,{h:.05,color:'#111'}),0,0,.009);S(l?1412:1598,y-46,c)}
  P('chlevel',d,{zoom:6.5,n:[0,0,1],at:[sx(1457),sy(750),Z(52)],turn:0});P('chauto',w,{zoom:6.5,n:[0,0,1],at:[sx(1384),sy(750),Z(50)]})}
 /* switch recess with the side air inlet under it */
 {const RCS=[[1180,962,14],[1562,962,14],[1570,1000,10],[1570,1098,8],[1177,1098,8],[1177,1000,10]],o=rs(RCS.map(([x,y,r])=>[sx(x),sy(y),(r||0)/161])).getPoints(6).slice(0,-1);
  /* a dark skin that follows the rounded body, with a raised rim */
  const pos=[],idx=[],nx=30,ny=14;for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const X0=1182+i/nx*383,Y0=966+j/ny*128,h=hit(BO,[sm(X0),sh(Y0),90],[0,0,-1]);pos.push(h.p.x,h.p.y,h.p.z+.008)}for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=j*(nx+1)+i;idx.push(a,a+nx+1,a+1,a+1,a+nx+1,a+nx+2)}sc.add(mesh(pos,idx,M('#0d0e10',.75)));
  add(sc,tube(o.map(p=>{const h=hit(BO,[p.x*30+166.95,(p.y+3.365)*30,90],[0,0,-1]);return[h.p.x,h.p.y,h.p.z+.01]}),.022,BODY,1));
  P('gain',S(1237,997,pill(.13,.25,.7,0),.01),{zoom:6});P('whtbal',S(1313,997,pill(.13,.25,.7,0),.01),{zoom:6});St('▪L\n▪M\n▪H',1257,999,.042,{align:'left'});St('▪B\n▪A\n▪PRESET',1333,999,.042,{align:'left'});St('GAIN',1237,948,.055);St('WHT BAL',1313,948,.055);
  P('power',S(1494,1003,pill(.46,.2,0),.01),{zoom:6});St('I  ▪▪  ⏻',1494,948,.065);P('powerlamp',S(1437,947,k.cyl(.02,.012,k.mat('#4fd06a',{emissive:'#1f8a3a',emissiveIntensity:.8}))),{zoom:6});
  const v=new T.Group;sc.add(v);for(const y of[1058,1071,1084]){const b=k.box(2.36,.03,.05,SAT);S(1373,y,b);v.attach(b)}for(const x of[1258,1330,1408,1488])for(const y of[1064,1077]){const b=k.box(.02,.05,.03,SAT);S(x,y,b);v.attach(b)}P('inletside',v,{zoom:7,n:[0,-.3,1],at:[sx(1373),sy(1071),Z(47)]})}
 St('SLOT SEL',1617,948,.055);P('slotsel',S(1617,983,pb(.125)),{press:1,zoom:6});
 P('wbset',(()=>{const f=k.face(null,'front',0,0,0),b=new T.Group;b.add(k.rbox(.18,.36,.07,.05,SAT,.02));b.add(k.frame(.25,.43,.03,.03,.08,BLK));return add(f,b,Z(38),H(22),-X(166))})(),{press:1,zoom:8,az:.8});
 /* volume and DISPLAY on the shoulder */
 {const D=(y,z,o)=>on(BO,[tx(y),140,z],[0,-1,0],[0,0,-1],o),v=new T.Group;sc.add(v);for(const[y,s]of[[952],[1028]]){const b=pb(.1);D(y,37,b);v.attach(b)}P('volume',v,{press:1,zoom:6,n:[0,1,.3],at:[X(192),H(108),Z(37)]});P('display',(()=>{const b=pb(.105);D(1097,37,b);return b})(),{press:1,zoom:6});D(1059,37,k.box(.13,.04,.008,WHT))}

 /* ----- card cover, slots and power input on the rear of the operator's section ----- */
 {const b=316.6,W=w7(178),g=new T.Group;RP(300,1138,b,k.rbox(w7(205),w7(455),.02,.05,DARK,0));
  const slot=(y,l)=>{const s=new T.Group;s.add(k.rbox(w7(62),w7(196),.016,.02,HOLE,0));s.add(k.frame(w7(74),w7(208),.05,.02,.03,SAT));add(s,k.box(w7(12),w7(176),.025,DSIL),-w7(10),0,.006);add(s,k.box(w7(10),w7(150),.03,SAT),w7(17),0,.006);return s};
  P('slota',RP(330,1026,b+.6,slot()),{zoom:6});P('slotb',RP(330,1250,b+.6,slot()),{zoom:6});
  const lamp=()=>k.rbox(.07,.07,.02,.015,k.mat('#4fd06a',{emissive:'#1f8a3a',emissiveIntensity:.7}),.004);P('acca',RP(272,1030,b+.6,lamp()),{zoom:6});P('accb',RP(272,1246,b+.6,lamp()),{zoom:6});
  /* the cover wraps the corner. It turns outward on the edge at the operator's side */
  const hx=302,hz=48.6,hg=k.group(null,X(hx),0,Z(hz)),c=new T.Group;hg.add(c);const s=rs([[0,.02,.02],[17.6,.02,3],[17.6,-29,1],[16,-29],[15.6,-3,2],[0,-1.4]].map(([x,z,r])=>[mm(x),mm(-z),(r||0)/30]));const e=k.ext(s,mm(60),BODY,.02);e.rotation.x=-A/2;add(c,e,0,H(31.8),0);
  const L=k.face(c,'rear',mm(17.6),0,0),q=(x,y,o,z=0)=>add(L,o,-Z(rz(x)-hz),H(rh(y)),z);q(291,1138,k.rbox(w7(100),w7(340),.012,.04,DARK,0));q(291,1138,k.frame(w7(106),w7(346),.02,.015,.05,SAT));q(291,1138,k.rbox(w7(96),w7(120),.02,.02,SAT,.005));q(268,1138,k.rbox(w7(22),w7(120),.07,.03,LEV,.015));
  P('carddoor',hg,{zoom:8,n:[1,0,.2],at:[mm(18),H(61),mm(-14)]});doors.push(f=>{hg.rotation.y=-f*A*.5})}
 {RP(300,1455,316.6,k.rbox(w7(195),w7(140),.02,.05,DARK,0));P('usbpower',RP(341,1440,317.2,(()=>{const u=k.usbc();u.rotation.z=A/2;const g=new T.Group;g.add(u);return g})()),{zoom:6});RP(289,1445,317.2,thread(.045))}

 /* ----- rear connectors ----- */
 const rr=327.6;
 P('hdmi',RP(886,833,rr,(()=>{const g=new T.Group,w=.46,h=.18,s=rs([[-w/2,h/2,.03],[w/2,h/2,.03],[w/2,-h*.1,.03],[w*.36,-h/2,.03],[-w*.36,-h/2,.03],[-w/2,-h*.1,.03]]);g.add(k.rbox(.62,.3,.02,.05,DARK,0));add(g,k.ext(s,.03,SIL,.008),0,0,.015);const t=rs([[-w/2+.03,h/2-.03],[w/2-.03,h/2-.03],[w/2-.03,-h*.05],[w*.32,-h/2+.03],[-w*.32,-h/2+.03],[-w/2+.03,-h*.05]]);add(g,k.ext(t,.006,HOLE,0),0,0,.045);add(g,k.box(w*.7,.03,.02,BLK),0,.01,.046);return g})()),{zoom:6});
 RP(930,1095,rr,k.rbox(w7(140),w7(420),.015,.1,DARK,0));
 const bnc=(r,l)=>{const g=new T.Group;g.add(k.cyl(r*1.35,.09,DSIL,{seg:6}));g.add(k.cyl(r,l,SIL,{seg:36}));add(g,k.ring(r*1.08,r*.95,.05,SIL),0,0,l*.3);for(const s of[-1,1]){const p=k.cyl(r*.16,.07,SIL,{seg:12});p.rotation.y=s*A/2;add(g,p,s*r*.95,0,l*.72)}add(g,k.cyl(r*.8,.01,HOLE),0,0,l);add(g,k.ring(r*.62,r*.3,.012,WHT),0,0,l+.004);add(g,k.cyl(r*.14,.02,GOLD,{seg:12}),0,0,l+.004);return g};
 P('sdi',RP(935,946,rr,bnc(.2,.48)),{zoom:6});P('tc',RP(935,1093,rr,bnc(.185,.48)),{zoom:6});P('ref',RP(935,1238,rr,bnc(.185,.48)),{zoom:6});
 P('usbdata',RP(902,1355,rr,(()=>{const u=k.usbc();u.rotation.z=A/2;const g=new T.Group;g.add(u);return g})()),{zoom:6});RP(955,1355,rr,thread(.045));P('lan',RP(950,1482,rr,k.rj45()),{zoom:6});
 {const g=new T.Group;RG.add(g);const C=(x,y,w,h)=>{const hg=k.group(g,-Z(rz(x+w/2)),H(rh(y)),X(rr)),c=new T.Group;hg.add(c);const b=k.rbox(w7(w),w7(h),mm(6.2),.06,RUB,.04);add(c,b,-w7(w/2),0,0);add(c,k.rbox(w7(w)*.6,.02,.01,.008,SAT,0),-w7(w/2),0,mm(6.2));doors.push(f=>hg.rotation.y=f*2.1)};C(890,833,190,90);C(925,1355,170,100);C(945,1482,180,140);P('connlids',g,{zoom:8,at:[-Z(rz(985))+.29,H(rh(833)),X(rr)+.3]})}

 /* ----- grip side of the connector block: V-shoe mount, switch, REMOTE ----- */
 const RS=k.face(null,'right',0,0,0),Q=(x,h,z,o)=>add(RS,o,-X(x),H(h),Z(-z));
 {Q(290,33,-52,k.rbox(mm(40),mm(56),mm(12.5),.05,DARK,.02));
  const g=new T.Group;g.add(k.rbox(mm(40),mm(38),mm(8),.06,SAT,.03));const v=rs([[-.42,.63],[.42,.63],[.2,-.63],[-.2,-.63]]);add(g,k.ext(v,.03,DARK,.008),0,0,mm(8));for(const s of[-1,1]){const b=k.box(.09,1.22,.09,SAT);b.rotation.z=s*.17;add(g,b,s*.37,0,mm(8)+.03)}add(g,k.cyl(.08,.03,BLK),0,.38,mm(8)+.02);P('vmount',Q(288,75,-63.5,g),{zoom:8,n:[0,0,1]});
  const l=new T.Group;l.add(k.rbox(mm(24),mm(8),mm(5),.05,LEV,.02));add(l,k.rbox(mm(5),mm(13),mm(7),.05,LEV,.02),-mm(11),-mm(2),0);P('vrel',Q(318,81,-64.5,l),{press:1,zoom:7,n:[0,0,1]});
  const c=new T.Group;for(const y of[43,30,17])for(const x of[297,291])add(c,thread(.055,.012),-X(x),H(y),0);for(const[y0]of[[39.5],[26]])for(const x of[300,288])add(c,k.cyl(.03,.008,HOLE),-X(x),H(y0),0);add(RS,c,0,0,mm(64.5));P('coldholes',c,{zoom:7,n:[0,0,1],at:[-X(294),H(30),0]});}
 P('refsw',Q(318.5,70.5,-63.6,pill(.15,.3,0,0)),{zoom:7,n:[0,0,1]});
 {const g=new T.Group;g.add(k.rbox(.27,.56,.02,.06,DARK,0));g.add(k.frame(.31,.6,.04,.02,.08,SAT));add(g,k.ring(.085,.045,.03,DSIL),0,.08,.02);add(g,k.cyl(.045,.006,HOLE),0,.08,.02);P('remote',Q(318.5,43,-63.6,g),{zoom:7,n:[0,0,1]});}
 for(const h of[25,18,11])for(const s of[1]){const r=k.mesh(new T.TorusGeometry(.1,.035,10,24,A*1.45),RUB);r.rotation.z=-A*.2;const g=new T.Group;for(const x of[-.12,.12]){const q=r.clone();q.rotation.set(0,A/2,0);q.rotateZ(-A*.72);add(g,q,x,0,.09)}Q(318.5,h,-63,g)}
 {const g=new T.Group;g.add(k.rbox(mm(38),mm(13),.02,.04,HOLE,0));for(let i=-3;i<4;i++)add(g,k.box(mm(37),.024,.05,SAT),0,i*.062,0);P('inletgrip',Q(242,17,-52,g),{zoom:7,n:[0,0,1]})}
 {const g=add(sc,k.ext(rs([[-.24,-.26,.1],[.24,-.26,.1],[.24,.2],[-.24,.2]]),mm(12),BODY,.03));g.rotation.x=A/2;g.position.set(X(261),H(42),Z(-54.5));const f=k.face(null,'bottom',X(261),H(30),Z(-55.6));const j=k.jack(.11);P('gripconn',add(f,j),{zoom:7,n:[0,-.85,.5]})}
 /* top deck behind the handle with the air outlet on its slope */
 const OUT=bar([[690,772],[690,640,8],[752,655,12],[806,772]],163,292,BODY,.03);
 {const g=new T.Group,n=[0,.42,-.9],o=plane([X(255),H(116.6),Z(-28.4)],[-1,0,0],n);g.add(k.rbox(mm(66),mm(13),.012,.04,HOLE,0));g.add(k.frame(mm(68),mm(15),.03,.03,.05,SAT));for(let i=-5;i<6;i++){const b=k.box(.035,mm(14),.03,SAT);b.rotation.z=.5;add(g,b,i*.19,0,.004)}P('outlet',add(o,g),{zoom:8})}

 /* ===== handle ===== */
 const HG=slab([[700,335],[700,238],[712,232],[718,170,8],[765,164],[880,186,30],[1465,187,60],[1535,215,40],[1700,470],[1722,490],[1722,560],[938,560],[938,512,20],[912,472],[815,370,60],[762,336,40]],-15.4,15.4,BODY,.14,[[900,350,60],[912,298,40],[955,284,30],[1000,298,30],[1055,322,30],[1200,313],[1345,296,20],[1440,294,30],[1475,310,20],[1508,365,30],[1508,405,30],[1480,430,30],[1250,512,60],[1130,519],[1112,494,8],[1015,490,14],[925,410,40]]);
 slab([[1560,470,20],[1690,470,10],[1722,545],[1440,548]],-18.8,17.2,BODY,.04);
 slab([[1378,199,4],[1457,199,4],[1457,232,4],[1378,232,4]],-15.6,15.6,HOLE,.01);
 {const l=slab([[870,322,8],[905,262,30],[965,240,30],[1350,240,6],[1350,292]],-15.55,15.55,DARK,.02)}
 const TG=plane([0,0,0],[0,0,-1],[0,1,0]),D=(x,y,h,o)=>add(TG,o,(x-412)/5.06/30,-X(tx(y)),H(h));
 const top=175.25;
 {const b=add(TG,k.ext(rs([[303,637],[537,637],[537,800,40],[500,900,40],[492,965],[336,965],[336,915,40],[303,830,40]].map(([x,y,q])=>[(x-412)/5.06/30,-X(tx(y)),(q||6)/152])),mm(19),BODY,.05),0,0,H(156.2));add(TG,k.ext(rs([[310,660],[530,660],[530,792],[310,792]].map(([x,y])=>[(x-412)/5.06/30,-X(tx(y)),.08])),mm(5),BODY,.04),0,0,H(174))}
 const ht=179;
 P('handlezoom',D(353,748,ht,(()=>{const g=new T.Group;g.add(k.rbox(.36,.7,.02,.06,HOLE,0));g.add(k.frame(.4,.74,.05,.03,.08,SAT));const l=k.rbox(.24,.56,.13,.05,LEV,.03);g.add(l);for(const s of[-1,1])for(let i=0;i<4;i++)add(g,k.box(.2,.014,.01,BLK),0,s*(.13+i*.035),.13);return g})()),{zoom:6});
 P('rechandle',D(450,737,ht,rec(.17)),{press:1,zoom:6});P('asg9',D(428,825,top,pb(.11)),{press:1,zoom:6});P('asg10',D(493,825,top,pb(.11)),{press:1,zoom:6});P('multih',D(437,897,top,stick(.155)),{press:1,zoom:6});
 for(let i=0;i<5;i++)for(let j=0;j<6;j++)if((i+j)%2==0)D(336+i*9,835+j*11,top,k.cyl(.012,.006,HOLE,{seg:10}));
 P('hole',D(412,1133,top,thread(.105)),{zoom:6});
 const slope=[Math.sin(.975),Math.cos(.975),0];/* rear slope of the handle, from the side drawing */
 const SL=(h,o,up=0)=>{const q=on(HG,[330,h,0],[-1,0,0],[0,0,-1],o,up);return q};
 {const g=new T.Group;g.add(k.rbox(w7(122),w7(150)*1.05,.05,.05,SAT,.015));for(const[x,y]of[[-28,43],[30,43],[-28,-54],[30,-54]])add(g,scr(.05),w7(x),w7(y),.045);add(g,thread(.075,.012),0,0,.05);SL(161,g);P('plate',g,{zoom:7})}
 {const g=new T.Group;g.add(k.rbox(w7(168),.95,.03,.04,DARK,.01));add(g,k.frame(w7(108),.6,.06,.04,.03,SIL),0,.12,.02);add(g,k.rbox(w7(90),.5,.012,.02,HOLE,0),0,.12,.03);add(g,k.box(w7(40),.3,.04,BLK),0,.05,.03);for(let i=-3;i<4;i++)add(g,k.box(.01,.12,.008,GOLD),i*.022,.0,.072);SL(133,g,-.0);P('mishoe',g,{zoom:7})}
 {const r=k.face(null,'rear',sx(1700),sy(508),0),g=new T.Group;g.add(k.cyl(.09,.12,DSIL));add(g,k.cyl(.17,.2,SIL,{seg:40}),0,0,.1);for(let i=0;i<30;i++){const a=i/30*2*A,b=k.box(.02,.014,.18,DSIL);b.rotation.z=a;add(g,b,Math.cos(a)*.17,Math.sin(a)*.17,.2)}add(g,k.box(.36,.05,.012,BLK),0,0,.295);P('wirescrew',add(r,g),{zoom:7})}
 {const l=k.face(null,'left',0,0,0),g=new T.Group;g.add(k.rbox(.72,.36,.09,.17,SAT,.04));add(g,k.ring(.12,.06,.03,DSIL),.19,0,.085);add(g,k.cyl(.06,.006,HOLE),.19,0,.09);P('phones',add(l,g,sx(1518),sy(495),Z(17.2)),{zoom:7})}

 /* ===== playback deck, front microphone block, monitor arm ===== */
 {const s=rs([[200,352],[655,350],[667,362],[667,618],[655,630],[215,630],[200,612]].map(([x,y])=>[(x-412)/5.06/30,-X(tx(y)),.05]));add(TG,k.ext(s,mm(12.5),BODY,.05),0,0,H(154));
  add(TG,k.ext(rs([[245,415],[556,415],[556,560],[245,560]].map(([x,y])=>[(x-412)/5.06/30,-X(tx(y)),.06])),.02,DARK,.004),0,0,H(166.5));
  const h=167.1,bt=(id,x,y,o)=>P(id,D(x,y,h,o),{press:1,zoom:6}),t=(s,x,y)=>D(x,y,h+.1,k.text(s,{h:.048}));
  D(433,457,h-.05,k.frame(1.18,.3,.018,.012,.15,SAT));D(433,529,h-.05,k.frame(1.18,.3,.018,.012,.15,SAT));
  bt('thumb',285,457,oval(.29,.2));bt('lcdadj',285,529,pb(.115));bt('frev',366,457,pb(.11,{s:'◀◀',h:.07}));bt('play',433,457,oval(.28,.21,'▶/❚❚',{h:.07}));bt('ffwd',500,457,pb(.11,{s:'▶▶',h:.07}));bt('prev',366,529,pb(.11,{s:'❙◀◀',h:.06}));bt('stop',433,529,pb(.11,{s:'■',h:.08}));bt('next',500,529,pb(.11,{s:'▶▶❙',h:.06}));
  t('THUMBNAIL',285,430);t('LCD ADJUST',285,501);t('F REV',366,430);t('PLAY/PAUSE',433,430);t('F FWD',500,430);t('PREV',366,501);t('STOP/CAM',433,501);t('NEXT',500,501);
  for(const[x,y]of[[238,407],[238,572],[634,378],[634,594]])D(x,y,166.5,scr(.06));D(634,490,166.5,k.rbox(.12,.6,.012,.06,HOLE,0));D(634,490,166.5,k.frame(.17,.65,.02,.025,.08,SAT));
  add(TG,k.rbox(mm(39),mm(6),.06,.02,DARK,.01),(420-412)/5.06/30,-X(tx(618)),H(166));}
 /* arm of the handle under the deck */
 slab([[398,335,20],[398,290],[720,290],[720,336]],-24,24,BODY,.05);
 const FF=k.face(null,'front',0,0,0),fr=(pts,x0,x1,m,b=.05)=>add(FF,k.ext(rs(pts.map(([x,y,r])=>[Z(fz(x)),H(fh(y)),(r||0)/160])),mm(x1-x0),m,b),0,0,-X(x1));
 fr([[545,160,55],[808,160,55],[808,330,45],[545,330,45]],20.4,66,BODY,.06);
 {const g=new T.Group;add(g,k.rbox(mm(46.5),mm(17),.03,.16,DARK,.01),0,0,0);for(let i=-9;i<10;i++)for(let j=-3;j<4;j++)add(g,k.cyl(.018,.005,HOLE,{seg:8}),i*.075+(j%2)*.037,j*.065,.03);P('intmic',add(FF,g,0,H(fh(281)),-X(20.4)),{zoom:8,az:0})}
 P('tally',add(FF,k.rbox(.13,.06,.025,.03,k.mat('#d8362c',{emissive:'#8a1510',emissiveIntensity:.6}),.006),Z(fz(677)),H(fh(187)),-X(20.4)),{zoom:7,az:0});
 {const g=new T.Group,w=mm(22);add(g,k.rbox(w,mm(26),.03,.02,SAT,.005));for(const s of[-1,1]){add(g,k.box(mm(3),mm(26),.09,SAT),s*(w/2-mm(1.5)),0,.03);add(g,k.box(mm(5),mm(26),.03,SAT),s*(w/2-mm(2.5)),0,.12)}add(g,k.box(w,mm(2),.12,SAT),0,-mm(14),0);add(g,k.text('↑',{h:.2}),0,.05,.034);P('shoe',D(412,247,180.6,g),{zoom:7})}
 /* pivot, corner and arm */
 fr([[800,138,20],[912,138],[912,302],[800,302,30]],24,64,BODY,.05);
 {const c=k.cyl(mm(14.6),mm(33),BODY,{seg:56});add(sc,c,X(35),H(168.6),Z(43.5));const c2=k.cyl(mm(13.4),mm(32),BODY,{seg:56});c2.rotation.y=A/2;add(sc,c2,X(33),H(169.4),Z(61.5));add(sc,k.cyl(mm(13.2),.02,DARK,{seg:56}),X(35),H(168.6),Z(76.4));for(const z of[43.2]){const r=k.ring(mm(14.8),mm(14.2),.03,BLK);add(sc,r,X(35),H(168.6),Z(z))}const r=k.ring(mm(13.6),mm(12.8),.03,BLK);r.rotation.y=A/2;add(sc,r,X(64.4),H(169.4),Z(61.5))}
 slab([[388,154,40],[655,154,30],[655,294,30],[388,294,40]],50,69.4,BODY,.07);
 {const g=add(sc,new T.Group,X(92),H(168),Z(69.4));const f=k.cyl(mm(13),mm(4),DARK,{seg:48});g.add(f);const m=new T.Group;add(g,m,0,mm(-3.5),mm(4));
  const W=mm(103),Hh=mm(57),r=k.face(m,'rear',0,0,W/2);const s=rs([[-W/2,Hh/2,.07],[W/2,Hh/2,.32],[W/2,-Hh/2,.32],[-W/2,-Hh/2,.07]]);add(r,k.ext(s,mm(13),BODY,.05),0,0,-mm(6.5));add(r,k.rbox(mm(91),mm(54.5),.012,.05,GLOSS,.002),-mm(5),0,mm(6.5));add(r,k.rbox(mm(6),mm(24),.02,.03,DARK,.004),mm(48),0,mm(6.5));
  /* what the shooting screen shows is copied from the drawing on p. 29 by the simulator, so the monitor itself stays blank */
  add(r,k.rbox(mm(77),mm(43.4),.004,.01,M('#16181b',.25,.2),0),-mm(2.4),0,mm(6.5)+.014);P('lcd',m,{zoom:11,n:[1,0,0],at:[mm(7),0,W/2]});
  const e=k.face(g,'left',0,mm(-3.5),mm(4)+W);const q=pill(.13,.3,0,0);P('lrrot',add(e,q),{zoom:7,n:[0,0,1]});const t=k.text('OFF    L/R    ROTATE',{h:.045});t.rotation.z=A/2;add(e,t,.13,0,.006)}

 /* ===== XLR box, microphone holder, cable holder ===== */
 bar([[640,316],[755,316],[965,316],[1086,333,16],[972,650,20],[690,543,10],[640,430]],65,120,BODY,.05);
 {const a=[1086,333],b=[972,650],c=[(a[0]+b[0])/2,(a[1]+b[1])/2+6],n=[0,-.351*1,-.937],g=plane([X(92.5),H(rh(c[1])),Z(rz(c[0]))],[-1,0,0],n),w=mm(52),h=mm(39);g.add(k.rbox(w,h,.03,.1,DARK,.01));const px=v=>(v-74)/148*w,py=v=>(49-v)/98*h,U=(x,y,o,z=.03)=>add(g,o,px(x),py(y),z);
  const xl=()=>{const q=new T.Group,r=.285;q.add(k.ring(r,r*.86,.06,DSIL));q.add(k.cyl(r*.86,.03,BLK));q.add(k.cyl(r*.76,.05,SAT));for(const[x,y]of[[-.13,.03],[.13,.03],[0,-.13]])add(q,k.cyl(.034,.006,HOLE,{seg:18}),x,y,.05);add(q,k.rbox(.27,.13,.09,.03,SAT,.02),0,r+.03,0);for(const s of[-1,1])add(q,scr(.06),s*.265,s*-.25,0);return q};
  const i=new T.Group;g.add(i);const s=new T.Group;g.add(s);for(const x of[44,106]){add(i,xl(),px(x),py(46),.03);const l=pill(.2,.1,0);add(s,l,px(x),py(84),.03);U(x-17,84,k.text('LINE',{h:.045}));U(x,93,k.text('MIC',{h:.045}));U(x+17,85,k.text('MIC\n+48V',{h:.04}));U(x,77,k.text('▪▪▪',{h:.02}))}U(24,76,k.text('1',{h:.08}));U(87,76,k.text('2',{h:.08}));U(131,12,k.text('INPUT',{h:.055}));
  P('input',i,{zoom:7,at:[px(44),py(46),.08]});P('inputsw',s,{zoom:6,at:[px(44),py(84),.1]})}
 {const g=new T.Group;RG.add(g);const C=[1207,183],h0=[1005,182],R=135,r=24,d=C[0]-h0[0],a=Math.acos((R-r)/d),s=new T.Shape,V=(c,q,t)=>[-Z(rz(c[0]+q*Math.cos(t))),H(rh(c[1]-q*Math.sin(t)))],pts=[];for(let i=0;i<=16;i++)pts.push(V(h0,r,A-a+i/16*2*a));for(let i=0;i<=48;i++)pts.push(V(C,R,A+a+i/48*(2*A-2*a)));pts.forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));const hl=new T.Path;Array.from({length:49},(_,i)=>V(C,107,i/48*2*A)).forEach(([x,y],i)=>i?hl.lineTo(x,y):hl.moveTo(x,y));s.holes.push(hl);
  add(g,k.ext(s,mm(40),SAT,.03),0,0,X(77));for(const t of[.7,2.44,3.84,5.58]){const p=V(C,101,t),b=k.cyl(.05,mm(38),RUB,{seg:12});add(g,b,p[0],p[1],X(78))}
  const p=V(h0,0,0);add(g,k.cyl(.05,mm(41),DSIL,{seg:16}),p[0],p[1],X(76.5));const arc=[];for(let i=0;i<=16;i++)arc.push(V(C,146,.75-i/16*1.9));const cs=new T.Shape(rs([...arc,...Array.from({length:17},(_,i)=>V(C,156,-1.15+i/16*1.9))]).getPoints(2));add(g,k.ext(cs,mm(12),LEV,.02),0,0,X(tx(488))-mm(6));
  add(g,k.box(.03,.03,mm(40),BLK),...V(C,136,1.571),X(97));bar([[988,226],[1082,254],[1056,330],[960,304]],82,111,SAT,.03,0,g);P('micholder',g,{zoom:9,n:[1,.3,.4]})}
 {const g=new T.Group;RG.add(g);bar([[868,610],[938,634],[934,652],[868,645]],87.5,100,SAT,.02,0,g);const r=k.mesh(new T.TorusGeometry(w7(30),.025,10,28,A*1.5),SAT);r.rotation.z=A*.65;for(const x of[90,97.5])add(g,r.clone(),-Z(rz(905)),H(rh(682)),X(x));P('cablehold',g,{zoom:7,n:[1,-.2,0],at:[-Z(rz(903)),H(rh(648)),X(94)]})}
 /* small clip on the top, beside the handle (drawn on p. 15 and p. 22) */
 {const g=new T.Group;g.add(k.rbox(.3,.42,.05,.03,SAT,.01));add(g,k.box(.26,.05,.16,SAT),0,-.16,.04);add(g,k.box(.26,.05,.16,SAT),0,.16,.04);add(g,k.cyl(.05,.02,DSIL),0,0,.05);D(561,944,124,g)}

 /* ===== grip ===== */
 const GR=skin([[83,[[-17,12],[-45,11.7],[-68,14],[-72,24],[-72.5,45],[-71,62],[-64,74],[-46,78],[-28,78],[-17,60]]],
  [104,[[-17,12],[-45,11.7],[-67,13],[-72,24],[-74,48],[-74,70],[-68,84],[-54,94],[-36,95],[-20,60]]],
  [128,[[-17,12],[-45,11.7],[-65,13],[-71,26],[-76,52],[-79,76],[-73,94],[-57,106],[-36,106],[-20,60]]],
  [155,[[-17,12],[-45,11.7],[-60,13],[-68,30],[-77,56],[-83,82],[-79,102],[-61,117],[-36,116],[-22,60]]],
  [182,[[-22,16],[-45,16],[-56,20],[-64,42],[-79,58],[-94,72],[-95,92],[-67,116],[-36,115],[-24,60]]],
  [203,[[-24,30],[-45,30],[-54,36],[-62,55],[-86,57],[-102,66],[-105.6,88],[-70,115],[-38,113],[-24,70]]],
  [216,[[-26,48],[-44,48],[-52,54],[-62,62],[-86,62],[-99,70],[-101,87],[-70,106],[-40,104],[-26,72]]]],BODY,96,72);
 const GT=(cx,cy,o,up=0)=>{on(GR,[tx(cy),160,tz(cx)],[0,-1,0],[0,0,-1],o,up);return o};
 {const g=new T.Group,s=rs([[-.72,0,.05],[-.6,.16,.1],[-.2,.1,.2],[.2,.1,.2],[.6,.16,.1],[.72,0,.05]]),e=k.ext(s,.36,LEV,.04);g.add(k.rbox(.44,1.5,.03,.12,HOLE,0));g.add(k.frame(.48,1.54,.05,.03,.14,SAT));e.rotation.set(A/2,A/2,0);e.position.set(-.18,0,.02);g.add(e);for(const s1 of[-1,1])for(let i=0;i<3;i++)add(g,k.box(.28,.016,.012,BLK),0,s1*(.42+i*.06),.175);GT(730,793,g);P('gripzoom',g,{zoom:7})}
 {const o=oval(.17,.42);GT(681,947,o);P('asg5',o,{press:1,zoom:7})}{const o=pb(.125);GT(751,967,o);P('asg4',o,{press:1,zoom:7})}
 const GB=(cx,cy,o)=>{on(GR,[260,rh(cy),rz(cx)],[-1,0,0],[0,0,-1],o);return o};
 {const o=rec(.16);GB(1085,850,o);P('recgrip',o,{press:1,zoom:7})}{const o=stick(.16);GB(1190,915,o);P('multig',o,{press:1,zoom:7,az:.75})}
 /* belt: a strap from the rear of the grip round the hand to the front, with a wide pad */
 {const strip=(P0,w,th,m,n=60)=>{const c=new T.CatmullRomCurve3(P0.map(p=>new T.Vector3(X(p[0]),H(p[1]),Z(p[2]))),false,'catmullrom',.5),v=new T.Vector3(.34,.92,-.2).normalize(),pos=[],idx=[];for(let i=0;i<=n;i++){const t=i/n,p=c.getPointAt(t),g=c.getTangentAt(t),u=v.clone().addScaledVector(g,-v.dot(g)).normalize(),o=u.clone().cross(g).normalize(),W=typeof w=='function'?w(t):w;for(const[a,b]of[[-.5,-1],[-.46,1],[.46,1],[.5,-1]]){const q=p.clone().addScaledVector(u,a*mm(W)).addScaledVector(o,b*th/2);pos.push(q.x,q.y,q.z)}}for(let i=0;i<n;i++)for(let j=0;j<4;j++){const a=i*4+j,b=i*4+(j+1)%4;idx.push(a,a+4,b,b,a+4,b+4)}const o=mesh([...pos],[...idx],m);o.geometry=o.geometry.toNonIndexed();o.geometry.computeVertexNormals();return o};
  const path=[[213,84,-98],[205,80,-105.8],[185,72,-107],[160,62,-106],[135,52,-101],[112,42,-90],[98,35,-76],[96,33,-70]],g=new T.Group;g.add(strip(path,24,.05,RUB));g.add(strip([[207,82,-104.5],[192,75,-107.4],[172,67,-107.7],[150,58,-105.7],[128,49,-99.5]],t=>47-12*Math.abs(t-.5)**2*4,.11,RUB));
  const lp=k.rbox(.18,1.0,.16,.05,LEV,.03),pl=plane([X(97),H(34),Z(-73)],[1,0,0],[-.3,0,-1]);lp.rotation.z=.35;pl.add(lp);g.attach(pl);sc.add(g);P('belt',g,{zoom:10,n:[0,.2,-1],at:[X(165),H(65),Z(-107)]})}

 /* ===== underside ===== */
 const BF=k.face(null,'bottom',0,0,0),B=(cx,cy,h,o)=>add(BF,o,X(ux(cx)),Z(uz(cy))*-1*-1,-H(h));
 {const g=new T.Group,U=(x,y,o,z=0)=>add(g,o,(x-1064)/4.573/30,(903-y)/4.573/30,z);g.add(k.rbox(218/137.2,157/137.2,.03,.05,SAT,.01));U(1000,903,thread(.105,.012),.03);U(1130,903,thread(.16,.012),.03);U(1064,903,(()=>{const q=k.cyl(.07,.006,HOLE);return q})(),.03);for(const[x,y]of[[968,867],[1158,867],[968,940],[1158,940]])U(x,y,k.cyl(.06,.006,HOLE),.03);for(const y of[845,960])U(1064,y,k.box(1.1,.02,.008,BLK),.03);P('tripod',B(1064,903,0,g),{zoom:7})}
 for(const[x,y]of[[985,796],[1441,796],[985,1080],[1441,1080]])B(x,y,0,k.rbox(.44,.15,.03,.07,RUB,.012));B(1302,896,0,k.rbox(1.25,.47,.008,.03,DARK,0));B(1326,1022,0,k.rbox(1.62,.8,.008,.05,DARK,0));B(1425,902,0,k.rbox(.18,.14,.006,.06,HOLE,0));
 {const g=new T.Group;g.add(k.rbox(1.1,.62,.02,.1,DARK,0));add(g,pill(.58,.22,0),0,.06,.02);on(GR,[ux(687),-20,uz(1043)],[0,1,0],[1,0,0],g,0,[0,-1,0]);P('servo',g,{zoom:7})}
 build.set=f=>doors.forEach(d=>d(f));
}
const url='https://helpguide.sony.net/pro/z300z380/v1/en/print.pdf',img=n=>'https://www.adorama.com/images/Large/sopxwz300'+n+'.jpg';
Guide({title:'Sony PXW-Z300',maker:'Sony',intro:'A 4K handheld camcorder with a 17x zoom lens. Click any part to see what it does.',example:'gain',
 manual:{name:'PXW-Z300/PXW-Z380 Help Guide (PDF)',url,date:'Sony, 2025, document 5-071-525-12(1)',note:'The product pictures, hosted by the dealer Adorama, were used only to check the shape of the 3D model.'},
 door:{open:'Open the covers',close:'Close the covers',set:f=>build.set?.(f)},
 groups:[{id:'side',n:'Operator\'s side',zoom:7},{id:'lens',n:'Lens',zoom:8},{id:'top',n:'Handle and playback',zoom:7},{id:'lcd',n:'Screen and sound inputs',zoom:8},{id:'grip',n:'Grip',zoom:7},{id:'cards',n:'Cards and power',zoom:7,open:1},{id:'conn',n:'Connectors',zoom:7,open:1},{id:'base',n:'Mounts and underside',zoom:8}],
 views:{three:{n:'Overview',az:38,el:18,d:24,t:[0,0,.6]},side:{n:'Operator\'s side',az:0,el:3,d:22,t:[0,0,0]},front:{n:'Front',az:-90,el:3,d:20,t:[-4,0,.5]},rear:{n:'Rear',az:90,el:4,d:19,t:[4,0,.8]},right:{n:'Grip side',az:180,el:5,d:22,t:[0,0,0]},top:{n:'Top',az:0,el:80,d:24},under:{n:'Underside',az:0,el:-70,d:24}},
 center:[0,0,.4],floor:-3.4,dist:25,controls,build,start:{n:'Pick a control',what:'Drag to turn the camcorder. Click a button, switch or connector to read what it does, or start with the buttons below the model.'},
 tasks:[
 {n:'Make the picture brighter or darker with gain',say:'raise gain, lower gain, less gain, more gain, too dark, noisy, versterking',steps:['Set AUTO/MANUAL to MANUAL, and AGC to Manual in the direct menu.','Move the GAIN switch to L, M or H. From the factory these are 0, 9 and 18 dB, so L is the least gain and H the most.','To change the values, open Shooting > Gain in the full menu.'],c:['gain','automan'],go:G('Gain','Gain<L>'),p:[106,211]},
 {n:'Set the white balance with a white card',say:'awb, colours look wrong, colour temperature, witbalans',steps:['Set WHT BAL to A or B.','Fill the screen with white paper in the same light as your subject.','Set the brightness with the iris, by hand.','Press WB SET. The value is stored in the memory you chose.'],c:['whtbal','irisring','wbset'],go:'act:wbset',p:[112,113]},
 {n:'Darken a bright scene with the ND filter',say:'too bright, overexposed, neutral density, te licht',steps:['Set the ND switch to PRESET.','Press + until the picture is right. From the factory, 1 lets through 1/4 of the light, 2 lets through 1/16 and 3 lets through 1/64.'],c:['ndsw','ndpos'],go:G('ND Filter'),p:[109,211]},
 {n:'Let the camcorder set the ND filter',say:'auto nd, automatic exposure, variable nd',steps:['Set the ND switch to VARIABLE.','Press + to turn the filter on.','Hold ND AUTO until Auto is selected.'],c:['ndsw','ndpos','ndauto'],go:'act:ndauto',p:109},
 {n:'Set the iris by hand',say:'aperture, depth of field, diafragma',steps:['Set AUTO/MANUAL to MANUAL.','Set the IRIS switch to MANUAL.','Turn the IRIS ring.'],c:['automan','irissw','irisring'],p:[77,105]},
 {n:'Focus by hand',say:'manual focus, blurry, not sharp, scherpstellen',steps:['Pull the focus ring back toward the camcorder for full manual focus.','Turn the ring while you watch the screen.','Press ASSIGN 4 on the grip to magnify the picture.'],c:['focus','asg4'],p:[85,89]},
 {n:'Change the shutter speed',say:'motion blur, flicker, sluitertijd',steps:['Set the SHUTTER switch to ON.','Press the multi-function dial and turn it to the shutter value. Press again.','Turn the dial to the speed you want.'],c:['shutter','dial'],go:G('Shutter'),p:108},
 {n:'Format a card',say:'erase card, empty card, wipe, kaart wissen',steps:['Open the Media status screen and choose Format for the card.','Choose Full Format or Quick Format.','Choose OK. This erases everything on the card.'],c:['menu','slota','slotb'],go:G('Format Media'),p:75},
 {n:'Set the sound level by hand',say:'audio too loud, too quiet, volume, geluid',steps:['Set the AUTO/MAN switch of the channel to MAN.','Turn the AUDIO LEVEL dial of that channel.'],c:['chauto','chlevel'],p:118},
 {n:'Connect a microphone that needs 48 V',say:'phantom power, xlr mic, fantoomvoeding',steps:['Put the microphone in the holder and plug its cable into INPUT 1 or INPUT 2.','Set the switch under that connector to MIC+48V.','Choose that input for the channel on the Audio status screen.'],c:['micholder','input','inputsw'],go:G('Audio Input','CH1 Input Select'),p:[52,116]}],
 menus:{frame:'menu.html',title:'Screen and menus',intro:'A working copy of the camcorder screen and menus, so you can practise before you touch a real one. Turn and press the dial, or choose a page from the list. It has all 97 pages of the full menu with their choices, and the factory values where Sony gives them.',tabs},
 modelNote:'The size, the operator\'s side and the front follow Sony\'s dimension drawing. The other sides follow the drawings in the manual. No maker logos are shown.',
 unsure:['The curved shape of the grip and the belt. Sony shows them only in line drawings.','How deep the battery compartment and the card slots are.','The height of the parts on the grip side: the V-shoe mount, its screw holes, REMOTE, the REF/TC switch, GRIP and the lens hood release button.','The contacts inside the connectors.'],
 gaps:['The manual covers the PXW-Z300 and the PXW-Z380. This guide is for the PXW-Z300.',
 'The manual does not draw the full menu, and draws only the shooting screen, the Index, Project and Audio status screens. The simulator shows the other pages as plain lists with the names and choices from the manual.',
 'Page 120 gives the factory job Direct Menu to ASSIGN 9 and Focus Magnifier to ASSIGN 10. Page 89 says ASSIGN 9 has the focus magnifier. The guide names both pages.',
 'Page 49 shows the Project status screen as number 4 of 10. The Index drawing on page 36 puts it third. The simulator follows the Index.',
 'Where the manual gives no factory value or step size, the simulator leaves it out.',
 'The manual does not say which way the L/R / ROTATE, REF/TC and zoom servo switches point for each position. The explanation gives the positions by name.',
 'The model shows the LCD monitor folded out to the side, as in the rear drawing on page 19. Sony\'s 182.5 mm width counts it folded in.',
 'No Sony source we found shows the small print beside the rear connectors, the card slots, REMOTE, the zoom servo switch and ASSIGN 4, 5, 9 and 10 clearly enough to read, so it is left off the model.',
 'Some numbers on the zoom scale of the lens cannot be read in Sony\'s pictures, so they are left off.',
 'The LCD hood, the V-shoe and a battery are not on the model.'],
 sources:[['three-quarter front',''],['operator\'s side','_2'],['rear, screen up','_3'],['rear, screen turned','_4'],['rear, screen positions','_5'],['rear, card cover open','_6']].map(([n,i])=>({n:'Sony product picture, '+n+' (hosted by Adorama)',url:img(i)}))});
}

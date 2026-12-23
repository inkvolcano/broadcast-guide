/* Sony PXW-Z190. Source: PXW-Z190V/Z190T Operating Instructions, Sony. Printed page = PDF page. */
{
/* link to a menu setting by its names, so it keeps working when menus.js is made again */
const G=(t,n)=>{for(const m in MENU)for(const p of MENU[m])if(p.t==t){const i=n?p.i.findIndex(i=>i.n==n):0;if(i<0)throw Error('No item '+n);return t+'|'+i}throw Error('No menu page '+t)};
const AB=n=>G('Assignable Button','<'+n+'>');
const ASG='Choose another job under System > Assignable Button.';
const LEVEL=(c,g,x)=>({id:'lev'+c,n:'AUDIO LEVEL (CH'+c+') dial',label:'CH-'+c,g:'side',what:'Sets the recording level of channel '+c+'.',pos:[['AUTO','The camcorder sets the level'],['0 to 10','You set the level. A higher number is louder']],use:x||undefined,p:[8,33,35],k:'audio volume sound level louder softer',go:G('Audio Input',g)});
const controls=[
/* lens */
{id:'hood',n:'Lens hood',g:'lens',what:'Keeps stray light off the lens. Line up the marks on the hood and the camcorder, then turn the hood until it locks.',use:'Take it off before you fit or remove an 82 mm filter.',p:[8,22]},
{id:'hoodshut',n:'Lens cover',g:'lens',what:'Flaps in the lens hood that protect the lens.',use:'Open and close them with the lens cover lever.',p:[8,10],k:'lens cap'},
{id:'hoodsw',n:'Lens cover lever',g:'lens',what:'Opens and closes the lens cover.',p:10,k:'lens cap'},
{id:'hoodrel',n:'PUSH button (lens hood release)',label:'PUSH',g:'lens',what:'Hold it down and turn the hood the other way to take the hood off.',p:22},
{id:'focus',n:'Focus ring and Full MF switch',g:'lens',what:'Turn it to focus by hand. Slide it to change how focus works.',pos:[['Pulled back, toward the camcorder','Full MF: only the ring focuses, and the distance marks are a guide'],['Pushed forward, toward the hood','The FOCUS switch decides: automatic or manual']],use:'In Full MF, auto focus and FOCUS PUSH AUTO do not work, and macro is off.',warn:'Do not force the ring at the end of its travel.',p:[10,28],k:'sharp manual focus',go:G('Focus')},
{id:'zoomring',n:'Zoom ring',g:'lens',what:'Zooms by hand, at any speed you like.',spec:[['Focal length','3.7 to 92.5 mm'],['Same view on 35 mm','28.8 to 720 mm'],['Optical zoom','25x']],p:[10,28,154]},
{id:'irisring',n:'Iris ring',g:'lens',what:'Sets the iris by hand when the IRIS switch is at MAN.',spec:[['Range','F1.6 to F11, and closed']],use:'A lower F-number opens the iris and gives a brighter picture. A higher one gives a darker picture.',p:[10,30,154],k:'aperture exposure brighter darker'},
/* operator's side */
{id:'ndsw',n:'ND FILTER switch',label:'ND FILTER',g:'side',what:'Puts a grey filter in front of the sensor when the scene is too bright.',pos:[['CLEAR','No filter'],['1','Lets through 1/4 of the light (factory value)'],['2','Lets through 1/16 (factory value)'],['3','Lets through 1/64, the darkest (factory value)']],use:'These values work with the mode switch at PRESET. At VARIABLE, positions 1, 2 and 3 all do the same.',p:[8,31],k:'neutral density darker too bright',go:G('ND Filter'),try:[['Next position','nd']]},
{id:'ndmode',n:'ND FILTER mode switch',label:'PRESET / VARIABLE',g:'side',what:'Chooses fixed ND steps or a sliding ND value.',pos:[['PRESET','Three fixed steps, set in the menu'],['VARIABLE','Any value from 1/4 to 1/128, with the ND control dial or automatically']],p:[8,31],k:'neutral density',go:G('Auto Exposure','Auto ND Filter'),try:[['Switch it','ndmode']]},
{id:'nddial',n:'ND control dial',g:'side',what:'Sets the strength of the ND filter, from 1/4 to 1/128.',use:'It works with the mode switch at VARIABLE and the ND FILTER switch at 1, 2 or 3.',p:[8,31],k:'neutral density darker'},
{id:'focussw',n:'FOCUS switch',label:'AUTO / MAN',g:'side',what:'Chooses auto focus or manual focus.',pos:[['AUTO','The camcorder focuses'],['MAN','You focus with the ring']],use:'It only works with the focus ring pushed forward.',p:[8,28],k:'af mf sharp',go:G('Focus')},
{id:'pushaf',n:'FOCUS PUSH AUTO/HOLD button',label:'PUSH AUTO / HOLD',g:'side',what:'Swaps the focus mode for as long as you hold it.',pos:[['In manual focus','Auto focus while you hold it'],['In auto focus','Manual focus while you hold it']],p:[8,28],k:'sharp'},
{id:'asg6',n:'ASSIGN 6 button',label:'6',g:'side',what:'A button you can give a job. From the factory it does nothing.',use:ASG,p:[8,39],go:AB(6)},
{id:'fullauto',n:'FULL AUTO button',label:'FULL AUTO',g:'side',what:'Makes everything automatic: ND filter, iris, gain, shutter and white balance. The light in the button is on when it is active.',p:[8,26],k:'exposure automatic',try:[['Press it','full']]},
{id:'asg1',n:'ASSIGN 1 / ZEBRA button',label:'ZEBRA 1',g:'side',what:'Shows stripes on the bright parts of the picture. They are not recorded.',use:ASG,p:[8,39],k:'exposure too bright',try:[['Press it','zebra']],go:AB(1)},
{id:'asg2',n:'ASSIGN 2 / PEAKING button',label:'PEAKING 2',g:'side',what:'Colours the edges of what is in focus.',use:ASG,p:[8,39],k:'sharp focus',try:[['Press it','peaking']],go:AB(2)},
{id:'asg3',n:'ASSIGN 3 / VIDEO SIGNAL MONITOR button',label:'VIDEO SIGNAL MONITOR 3',g:'side',what:'Shows a waveform, vectorscope or histogram on the screen.',use:ASG,p:[8,39],k:'exposure waveform histogram',try:[['Press it','vsm']],go:AB(3)},
{id:'asg4',n:'ASSIGN 4 button',label:'4',g:'side',what:'A button you can give a job. From the factory it does nothing. It has a raised ring around it.',use:ASG,p:[8,39],go:AB(4)},
{id:'asg5',n:'ASSIGN 5 button',label:'5',g:'side',what:'A button you can give a job. From the factory it does nothing.',use:ASG,p:[8,39],go:AB(5)},
{id:'shutter',n:'SHUTTER switch',label:'SHUTTER OFF / ON',g:'side',what:'Turns the fixed shutter speed on.',pos:[['OFF','No fixed shutter'],['ON','The shutter uses the speed or angle from the menu']],use:'It has no effect while auto shutter or full auto mode is on.',p:[8,30],k:'motion blur flicker speed angle',try:[['Switch it','shutter']],go:G('Shutter')},
{id:'input1sw',n:'INPUT1 switch',label:'LINE / MIC / MIC+48V',g:'side',what:'Tells the camcorder what is on the AUDIO INPUT1 connector.',pos:[['LINE','A mixer or other line signal. Also use this when nothing is plugged in and you hear noise'],['MIC','A microphone that needs no power'],['MIC+48V','A microphone that needs 48 V phantom power']],warn:'48 V can damage equipment that is not made for it. Check the switch before you plug in.',p:[8,33,34],k:'phantom power audio',go:G('Audio Input','INPUT1 MIC Reference')},
{id:'input2sw',n:'INPUT2 switch',label:'LINE / MIC / MIC+48V',g:'side',what:'Tells the camcorder what is on the AUDIO INPUT2 connector. The positions are the same as on the INPUT1 switch.',warn:'48 V can damage equipment that is not made for it. Check the switch before you plug in.',p:[8,33,34],k:'phantom power audio',go:G('Audio Input','INPUT2 MIC Reference')},
{id:'ch1sw',n:'CH1 (INT/EXT/MI SHOE) switch',label:'INT / EXT / MI SHOE',g:'side',what:'Chooses the sound for channel 1.',pos:[['INT','The internal microphone'],['EXT','The AUDIO INPUT1 connector'],['MI SHOE','A microphone on the multi interface shoe']],p:[8,33,34],k:'audio source microphone'},
{id:'ch2sw',n:'CH2 (INT/EXT/MI SHOE) switch',label:'INT / EXT / MI SHOE',g:'side',what:'Chooses the sound for channel 2.',pos:[['INT','The internal microphone'],['EXT','AUDIO INPUT1 or AUDIO INPUT2, as set in the menu. The factory choice is INPUT1'],['MI SHOE','A microphone on the multi interface shoe']],p:[8,33,34,96],k:'audio source microphone',go:G('Audio Input','CH2 EXT Input Select')},
LEVEL(1,'CH1&2 AGC Mode'),LEVEL(2,'CH1&2 AGC Mode'),
{id:'irissw',n:'IRIS switch',label:'AUTO / MAN',g:'side',what:'Chooses who sets the iris.',pos:[['AUTO','The camcorder'],['MAN','You, with the iris ring']],use:'In full auto mode the iris is always automatic.',p:[10,30],k:'aperture exposure'},
{id:'irispush',n:'IRIS PUSH AUTO button',label:'PUSH AUTO',g:'side',what:'Sets the iris automatically for as long as you hold it. Useful in manual iris mode.',p:[10,30],k:'aperture exposure'},
{id:'gain',n:'GAIN switch',label:'L / M / H',g:'side',what:'Makes the picture brighter electronically. More gain also gives more noise.',pos:[['L','Least gain: 0 dB from the factory'],['M','9 dB from the factory'],['H','Most gain: 18 dB from the factory']],use:'It has no effect while automatic gain (AGC) or full auto mode is on.',p:[10,30,88],k:'dark brighter exposure iso',go:G('Gain','Gain<L>'),try:[['Next position','gain']]},
{id:'whtbal',n:'WHT BAL switch',label:'B / A / PRESET',g:'side',what:'Chooses the white balance.',pos:[['B','Automatic (ATW) from the factory. You can change it to memory B'],['A','Memory A'],['PRESET','A fixed value: 3200K from the factory']],p:[10,32,92],k:'colour temperature awb',go:G('White'),try:[['Next position','wbal']]},
{id:'menu',n:'MENU button',label:'MENU',g:'side',what:'Opens and closes the setup menu. It has a small raised bar, so you can find it by touch.',p:[10,83],k:'settings',try:[['Press it','menu']]},
{id:'dial',n:'SEL/SET dial',label:'SEL/SET',g:'side',what:'Turn it to move the cursor or change a value. Press it to choose.',p:[10,83],k:'jog menu wheel',go:'act:open'},
{id:'cancel',n:'CANCEL/BACK button',label:'CANCEL/BACK',g:'side',what:'Goes back one step in the menu.',p:[10,83]},
{id:'inletside',n:'Air inlet, side',g:'side',what:'Takes in air to cool the camcorder.',warn:'Do not cover it.',p:11},
{id:'wbset',n:'WB SET button',label:'WB SET',g:'side',what:'Measures the white in the picture and stores the white balance in memory A or B.',use:'Set WHT BAL to A or B first. The button is low on the front of the body, beside the lens. It does nothing in PRESET.',p:[8,32,33],k:'awb white card',try:[['Press it','wbset']]},
/* handle */
{id:'shoe',n:'Multi interface shoe, front',g:'top',what:'Holds and connects Sony accessories, such as a microphone.',use:'Two microphones cannot work on both shoes at the same time. The one you connect first is used.',p:[7,34],k:'mi shoe wireless mic'},
{id:'mishoe',n:'Multi interface shoe, rear',g:'top',what:'A second shoe that holds and connects Sony accessories.',p:[7,34],k:'mi shoe wireless mic'},
{id:'rechandle',n:'Record button and HOLD lever, handle',g:'top',what:'Starts recording and stops it.',pos:[['HOLD','The button is locked, so you cannot press it by accident']],use:'With simultaneous recording, this button can control one card and the record button on the grip the other.',p:[9,26,43],k:'record start stop',try:[['Press it','rec']],go:G('Simul Rec','Rec Button Set')},
{id:'handlezoom',n:'Handle zoom lever',g:'top',what:'Zooms with the motor. From the factory, pressing further zooms faster.',p:[9,27],go:G('Handle Zoom')},
{id:'gps',n:'GPS antenna',g:'top',what:'Receives GPS, to store where you recorded. It sits inside the handle, behind the zoom lever.',p:[7,48],go:G('GPS')},
{id:'hookop',n:'Hook for shoulder strap, operator\'s side',g:'top',what:'The front hook for the shoulder strap.',p:10},
{id:'hookgrip',n:'Hook for shoulder strap, grip side',g:'top',what:'The rear hook for the shoulder strap.',p:[7,10]},
{id:'power',n:'ON/STANDBY switch',label:'I / ⏻',g:'top',what:'Turns the camcorder on and off (standby).',pos:[['I','On'],['⏻','Standby']],use:'It still uses a little power in standby. Take the battery off if you will not use it for a long time.',warn:'Wait until the power lamp is off before you take the battery off or unplug the adapter.',p:[9,21]},
{id:'powerlamp',n:'Power lamp',g:'top',what:'Is lit while the camcorder is on. It goes out when the camcorder has fully switched off.',p:[9,21]},
{id:'tallyrear',n:'Recording/tally lamp, rear',g:'top',what:'Lights while you record. It flashes when the card or battery is nearly empty.',p:[10,26],go:G('Tally','Rear')},
{id:'phones',n:'Headphone jack',g:'top',what:'Takes headphones, to hear the sound you record or play.',spec:[['Connector','Stereo mini jack']],use:'It is behind a cover. The built-in speaker is silent while you shoot, and when headphones are connected.',p:[10,29,72,155],k:'audio monitor',go:G('Audio Output','Monitor CH')},
/* screens and playback */
{id:'lcd',n:'LCD screen',g:'lcd',what:'Shows the picture, the information and the menus.',spec:[['Size','3.5 inch (8.8 cm)'],['Dots','About 1.56 million']],use:'Open it 180 degrees, then turn it to the best angle. It can face forward, for filming yourself. The recording stays normal.',p:[11,23,155],k:'monitor display',go:G('LCD Setting','Brightness')},
{id:'thumb',n:'THUMBNAIL button',label:'THUMBNAIL',g:'lcd',what:'Shows your clips as small pictures. Press it again to go back to the camera.',p:[11,71],k:'playback clips',try:[['Press it','thumb']]},
{id:'frev',n:'F REV button',label:'F REV',g:'lcd',what:'Plays backwards fast. Press PLAY/PAUSE to go back to normal speed.',p:[11,72],k:'rewind'},
{id:'play',n:'PLAY/PAUSE button',label:'PLAY/PAUSE',g:'lcd',what:'Starts playback, pauses it and goes on.',p:[11,72]},
{id:'ffwd',n:'F FWD button',label:'F FWD',g:'lcd',what:'Plays forwards fast. Press PLAY/PAUSE to go back to normal speed.',p:[11,72]},
{id:'lcdbright',n:'LCD BRIGHT button',label:'LCD BRIGHT',g:'lcd',what:'Switches the brightness of the backlight of the LCD screen.',p:[11,23]},
{id:'status',n:'STATUS CHECK button',label:'STATUS',g:'lcd',what:'Shows the status screens, where you can check the settings.',use:'Turn the SEL/SET dial for the next screen.',p:[11,15],try:[['Press it','status']]},
{id:'prev',n:'PREV button',label:'PREV',g:'lcd',what:'Goes to the clip before.',use:'Hold F REV and press PREV to go to the first clip.',p:[11,72]},
{id:'stop',n:'STOP/CAM button',label:'STOP/CAM',g:'lcd',what:'Stops playback or recording.',p:[11,72]},
{id:'next',n:'NEXT button',label:'NEXT',g:'lcd',what:'Goes to the next clip.',use:'Hold F FWD and press NEXT to go to the last clip.',p:[11,72]},
{id:'display',n:'DISPLAY button',label:'DISPLAY',g:'lcd',what:'Shows or hides the information on the screen.',p:[11,12],try:[['Press it','display']],go:G('Display On/Off')},
{id:'arrows',n:'Arrow and SET buttons',g:'lcd',what:'The arrows move the cursor in menus. SET in the middle chooses.',p:[11,83],k:'menu'},
{id:'menu2',n:'MENU button, under the LCD screen',label:'MENU',g:'lcd',what:'Opens and closes the setup menu, like the MENU button on the side.',p:[11,83],try:[['Press it','menu']]},
{id:'cancel2',n:'CANCEL button',label:'CANCEL',g:'lcd',what:'Goes back one step in the menu.',p:[11,83]},
{id:'volume',n:'VOLUME buttons',label:'VOLUME',g:'lcd',what:'Set the volume of the headphones and the built-in speaker.',p:[11,29,72],k:'audio sound loud'},
{id:'duration',n:'DURATION/TC/U-BIT button',label:'DURATION TC/U-BIT',g:'lcd',what:'Switches the time on the screen: timecode, user bits or recording time.',p:[11,35],go:G('Users Bit')},
{id:'vf',n:'Viewfinder',g:'lcd',what:'Shows the same picture and information as the LCD screen, for your eye.',spec:[['Size','0.39 inch (1.0 cm)'],['Dots','About 2.36 million']],use:'Close the LCD screen when you use it.',p:[11,23,155],go:G('VF Setting','Brightness')},
{id:'diopter',n:'Diopter adjustment dial',g:'lcd',what:'Makes the viewfinder sharp for your eye. Move it until you see the screen clearly.',p:[9,23],k:'glasses focus'},
{id:'eyecup',n:'Large eyecup',g:'lcd',what:'Keeps light out while you look in the viewfinder. Stretch it a little and fit it over the groove.',p:[11,22]},
/* sound and microphones */
{id:'intmic',n:'Internal microphone',g:'mic',what:'The built-in stereo microphone.',use:'Set the CH1 and CH2 switches to INT to record it on channels 1 and 2.',p:[8,33,155],k:'mic audio sound',go:G('Audio Input','Internal MIC Level')},
{id:'tally',n:'Recording/tally lamp, front',g:'mic',what:'Lights while you record. It flashes when the card or battery is nearly empty.',p:[8,26],go:G('Tally','Front')},
{id:'micholder',n:'Microphone holder and clamper',g:'mic',what:'Holds an external microphone. Pull the clamper up to open the holder, put the microphone in and close it.',p:[7,34]},
{id:'xlr1',n:'AUDIO INPUT1 connector',g:'mic',what:'Takes a microphone or other sound equipment.',spec:[['Connector','XLR 3-pin, female']],use:'For a stereo microphone, plug the left channel in here.',p:[9,33,34,154],k:'xlr mic audio sound'},
{id:'xlr2',n:'AUDIO INPUT2 connector',g:'mic',what:'Takes a second microphone or other sound equipment.',spec:[['Connector','XLR 3-pin, female']],use:'For a stereo microphone, plug the right channel in here. To record this connector on channel 2, set CH2 EXT Input Select to INPUT2.',p:[9,33,34,154],k:'xlr mic audio sound',go:G('Audio Input','CH2 EXT Input Select')},
{id:'cablehold',n:'Cable holder',g:'mic',what:'Keeps a microphone cable in place.',p:9},
/* grip */
{id:'gripzoom',n:'Power zoom lever',g:'grip',what:'Zooms with the motor. Press further to zoom faster.',pos:[['W','Wide view: zooms out'],['T','Close view: zooms in']],use:'Keep your finger on it. The sound of letting go may be recorded.',p:[7,27]},
{id:'asg7',n:'ASSIGN 7 / DIRECT MENU button',label:'DIRECT MENU 7',g:'grip',what:'Opens the direct menu, where you change the values you see on the screen. Press it again to leave.',use:'It does not work in full auto mode. '+ASG,p:[7,36,39],go:AB(7)},
{id:'asg8',n:'ASSIGN 8 / FOCUS MAG button',label:'FOCUS MAG 8',g:'grip',what:'Magnifies the picture on the screen for focusing. In QFHD it switches between 4 and 8 times, in other formats it is 2 times. The recording does not change.',use:ASG,p:[7,28,39],k:'sharp',go:AB(8)},
{id:'recgrip',n:'Record button, grip',g:'grip',what:'Starts recording and stops it.',p:[9,26],k:'record start stop',try:[['Press it','rec']]},
{id:'multig',n:'Multi selector, grip',g:'grip',what:'A small button for menus. Push it up, down, left or right, and press it to choose.',use:'In the magnified view it moves the enlarged area.',p:[9,29,83],k:'joystick'},
{id:'belt',n:'Grip belt',g:'grip',what:'Holds your hand against the grip.',p:9},
{id:'wifi',n:'Wi-Fi antenna',g:'grip',what:'Connects to a phone, tablet, computer or router. It is inside the front of the grip.',p:[7,51],k:'wireless lan',go:G('Wireless LAN')},
{id:'nfc',n:'N mark',g:'grip',what:'Hold a phone with NFC here to connect it over Wi-Fi.',use:'First turn on Network > Wireless LAN > NFC.',p:[7,52],k:'nfc phone',go:G('Wireless LAN')},
{id:'inletgrip',n:'Air inlet, grip side',g:'grip',what:'Takes in air to cool the camcorder.',warn:'Do not cover it.',p:9},
{id:'outlet',n:'Air outlet',g:'grip',what:'Lets warm air out.',warn:'Do not cover it. The area around it can get hot.',p:9},
/* cards and power */
{id:'slotsel',n:'SLOT SELECT button',label:'SLOT SELECT',g:'cards',what:'Switches between card A and card B when both are in.',use:'It does not work during playback.',p:[10,24],k:'memory card'},
{id:'carddoor',n:'Card slot cover',g:'cards',what:'Covers the two card slots.',p:24},
{id:'slota',n:'Memory card slot A',label:'A',g:'cards',what:'Takes an SDXC card, Class 10. For 3840x2160 it must be UHS-I U3. Put it in with the label facing right. To take it out, press it lightly so it pops out.',warn:'Pressing the card during recording stops the recording.',p:[10,24,125],k:'memory card sd eject',go:G('Format Media','Media(A)')},
{id:'slotb',n:'Memory card slot B',label:'B',g:'cards',what:'Takes a second SDXC card. Recording moves to it by itself when card A is full.',p:[10,24,26],k:'memory card relay backup sd eject',go:G('Format Media','Media(B)')},
{id:'acca',n:'Access lamp A',g:'cards',what:'Shows what card A is doing.',pos:[['Red','In use. Do not take the card out or turn off'],['Green','Ready']],p:[10,24]},
{id:'accb',n:'Access lamp B',g:'cards',what:'Shows what card B is doing, in the same colours as lamp A.',p:[10,24]},
{id:'battery',n:'Battery attachment',g:'cards',what:'Push the battery in as far as it goes, then slide it down until it locks.',spec:[['Batteries','BP-U30 (supplied), BP-U60, BP-U60T or BP-U90'],['Recording with a BP-U30','About 1 hour 5 minutes'],['With a BP-U60','About 2 hours 10 minutes'],['With a BP-U90','About 3 hours 15 minutes']],use:'The times are with the viewfinder on and the LCD screen off. A phone modem does not work with a BP-U30.',p:[9,20,56,152],go:G('Battery Alarm')},
{id:'battrel',n:'BATT RELEASE button',label:'BATT RELEASE',g:'cards',what:'Hold it down, slide the battery up and pull it out.',p:[9,20]},
{id:'dcin',n:'DC IN connector',g:'cards',what:'Takes the AC adapter. The adapter goes first, also when a battery is attached. It does not charge the battery on the camcorder.',spec:[['Voltage','12 V DC']],p:[10,20,21,152],k:'mains power supply charger',go:G('DC Voltage Alarm')},
/* connectors */
{id:'usbdev',n:'Multi/Micro USB connector',g:'conn',what:'Connects a computer, to copy clips. The memory cards appear as drives.',use:'It can also send two channels of sound through the VMC-15MR2 cable.',p:[9,77,78],k:'computer copy clips'},
{id:'usb3',n:'USB3.0 (HOST) connector',g:'conn',what:'Takes a hard disk or USB stick, to copy clips to. It also takes a modem, for internet.',spec:[['Connector','Type A']],p:[9,56,79,155],k:'disk copy backup modem',go:G('USB')},
{id:'usb2',n:'USB2.0 (HOST) connector',g:'conn',what:'Takes a modem, for internet. It also takes the CBK-DL1 USB hub for one or two modems.',spec:[['Connector','Type A']],use:'It is under the cover on top. Turn the camcorder off before you connect or remove a modem. Modems need the NETWORK upgrade license.',p:[9,56,57,155],k:'modem phone 4g',go:G('Modem')},
{id:'util',n:'UTILITY SD/MS slot',g:'conn',what:'Takes an SD card, for small proxy copies, for saving and loading settings, and for updates. A Memory Stick also works for settings.',p:[9,45,49],k:'memory card proxy',go:G('Proxy Rec')},
{id:'utillamp',n:'UTILITY SD/MS access lamp',g:'conn',what:'Shows that the card in the UTILITY slot is in use.',p:[9,49]},
{id:'hdmi',n:'HDMI OUT connector',g:'conn',what:'Sends the picture to a monitor or recorder.',spec:[['Connector','Type A']],p:[9,77,155],go:G('Output On/Off','HDMI')},
{id:'sdi',n:'SDI OUT connector',g:'conn',what:'Sends picture and sound over one 75-ohm coaxial cable.',spec:[['Connector','BNC'],['Signal','3G, HD or SD']],p:[9,77,154],go:G('Output On/Off','SDI')},
{id:'tc',n:'TC IN/OUT connector',g:'conn',what:'Takes timecode from other equipment, or sends the timecode of this camcorder.',spec:[['Connector','BNC'],['Input','0.5 V to 18 V'],['Output','1.0 V, 75 ohm']],use:'The IN/OUT switch chooses the direction.',p:[9,154,155],k:'time code sync',go:G('Timecode')},
{id:'inout',n:'IN/OUT switch',label:'TC IN / OUT',g:'conn',what:'Chooses if the TC connector takes timecode in or sends it out.',pos:[['IN','Takes timecode from other equipment'],['OUT','Sends timecode out']],p:[9,154,155],k:'timecode sync'},
{id:'lan',n:'Wired LAN connector',g:'conn',what:'Takes a network cable. It needs the NETWORK upgrade license.',spec:[['Connector','RJ-45'],['Speed','1000BASE-T, 100BASE-T or 10BASE-T']],p:[9,56,155],k:'ethernet network internet',go:G('Wired LAN')},
{id:'remote',n:'REMOTE connector',g:'conn',what:'Takes a remote control, for recording and other functions.',spec:[['Connector','2.5 mm stereo jack']],p:[9,155]},
{id:'clamper',n:'Cable clamper',g:'conn',what:'Holds a cable, so it cannot be pulled out.',warn:'Do not use it for anything else.',p:9},
{id:'connlids',n:'Connector covers',g:'conn',what:'Rubber covers over the connectors. The button under the model opens them.',p:9},
/* base */
{id:'tripod',n:'Tripod screw holes',g:'base',what:'Fix the camcorder on a tripod.',spec:[['Threads','1/4-20 UNC and 3/8-16 UNC'],['Screw length','5.5 mm at most']],p:11}
];
const how=(n,what,p,x={})=>({n,what,p,...x}),W=(n,what,p=146)=>({n,what,p});
const tabs=[
{n:'How to',items:[
 how('Start using the camcorder','Fit a battery or the AC adapter, put in a card and set the switch to ON. Press a record button to start, and press it again to stop.',26,{go:'act:rec'}),
 how('Set the date and time the first time','The camcorder asks for it when you turn it on. Set the time zone, date and time, then choose Finish.',22,{go:G('Clock Set')}),
 how('Open the menu','Press MENU. Turn the SEL/SET dial and press it to choose. CANCEL/BACK goes back.',83,{go:'act:menu'}),
 how('Change what you see on the screen','Press ASSIGN 7 for the direct menu. Choose a value with the SEL/SET dial and press. Choose the new value and press again. It closes after 3 seconds.',37),
 how('Choose the recording format','Open System > Rec Format. Set Frequency first, then Codec and Video Format. The camcorder restarts after a change of frequency.',[29,114],{go:G('Rec Format')}),
 how('Format a card','Choose Media > Format Media, then card A or B, then Execute. This erases everything on the card.',24,{go:G('Format Media')}),
 how('Record on two cards at the same time','Turn on Recording > Simul Rec.',[42,43],{go:G('Simul Rec')}),
 how('Go on recording when a card is full','Put a card in both slots. Recording moves to the second card by itself. Swap the full card when its access lamp is off.',26),
 how('Let the camcorder focus on faces','Push the focus ring forward and set FOCUS to AUTO. Face Priority AF is on from the factory. To follow one person, move the orange line to their face and press SET.',37,{go:G('Focus')}),
 how('Film very close to the lens','Turn on Camera > Focus > Focus Macro. It does not work in Full MF mode.',[28,88],{go:G('Focus','Focus Macro'),k:'macro close-up'}),
 how('Steady a shaky picture','Set Camera > SteadyShot to Standard, or to Active for walking. Set it to Off on a tripod.',35,{go:G('SteadyShot'),k:'stabilizer'}),
 how('Record slow or fast motion','Turn on Recording > S&Q Motion and choose the frame rate. No sound is recorded.',[35,42],{go:G('S&Q Motion')}),
 how('Record the seconds before you press REC','Turn on Recording > Picture Cache Rec.',41,{go:G('Picture Cache Rec')}),
 how('Record one frame at a time for a time lapse','Turn on Recording > Interval Rec and set Number of Frames and Interval Time. No sound is recorded.',[35,39,40],{go:G('Interval Rec')}),
 how('Watch the last recording','Give Rec Review to an assignable button. Press that button when you are not recording.',38,{go:G('Rec Review')}),
 how('Send colour bars','Set Camera > Color Bars > Setting to On.',38,{go:G('Color Bars')}),
 how('Copy clips to a hard disk','Connect the disk to the USB3.0 connector. Choose the folder under Media > USB > Select Folder, then Copy to USB.',79,{go:G('USB')}),
 how('Copy clips to a computer','Connect the Multi/Micro USB connector to the computer and turn the camcorder on. Agree to the message about the USB connection. Do not unplug while the access lamp is red.',78),
 how('Start a recorder together with the camcorder','Connect the recorder to SDI OUT and set Video > SDI/HDMI Rec Control to On. The recorder must support this signal.',77,{go:G('SDI/HDMI Rec Control')}),
 how('Connect a phone with one touch','Turn on Network > Wireless LAN > NFC. Hold the phone against the N mark.',52,{go:G('Wireless LAN')})]},
{n:'Warnings',what:'Messages on the screen. Many also make the tally lamp flash and sound a tone.',p:146,items:[
 W('E and an error code','Something is wrong and recording stops. Turn the camcorder off and check the cables, connected equipment and cards. If it returns, contact Sony service.'),
 W('Battery Near End','The battery is getting low. Charge it soon.'),W('Battery End','The battery is empty and you cannot record. Change it.'),W('Temperature High','Turn the camcorder off and let it cool down.'),
 W('Voltage Low','The voltage on DC IN is low. Check the power supply.'),W('Insufficient Voltage','The voltage on DC IN is too low to record. Use another power source.'),W('Media Near Full','Card space is getting low. Change the card soon.'),W('Media Full','The card is full. Change it now.'),
 W('Clips Near Full','Only a few more clips fit on the card.',147),W('Clips Full','The card holds the largest number of clips it can. Change it now.',147),W('Last Clip Recording','No more clips fit after this one. Get another card ready.',147),
 W('Battery Error','There is a fault in the battery. Use another one.',147),W('Unknown Media','The card is partitioned or holds too many clips. Use another one.',147),W('Unsupported File System','The card is not formatted, or uses another file system. Format it or use another card.',147),W('Needs to be Restored','Something went wrong on the card. Let the camcorder restore it.',147),
 W('Cannot Record to Media','The card may be damaged. If you can still play it, make a copy, then use another card.',147),W('Recording Halted, Playback Halted','An error on the card stopped it. If it happens again, change the card.',147),W('Media Reached Rewriting Limit','The card is worn out. Copy what is on it and change it now.',147),
 W('Copy All Sub Clips NG','The copy failed. There are too many clips, a file with that name already exists, or there is not enough space.',148),W('Cannot add auto upload job','The list of file transfers is full. Clear jobs you do not need, and check the auto upload server.',148),W('Authentication Failed','The network did not accept the password. Check it.',148),W('An IP address conflict has occurred','Two network connections use the same address. Change one of them, or change the router.',148)]},
{n:'Problems',what:'What Sony says to check first.',p:144,items:[
 how('It does not turn on','Fit a full battery, or connect the AC adapter.',144),
 how('It turns off by itself','Use a full battery.',144),
 how('The battery is empty very quickly','It may be cold or not fully charged. If it goes on after a full charge, the battery is worn out.',144),
 how('It does not start recording','The card may be locked, full or need restoring.',144),
 how('There is no sound','The recording level may be at its lowest.',144),how('The sound is distorted','The level is too high. Turn the AUDIO LEVEL dial down.',144),how('The sound has a lot of noise','The level is too low. Turn the AUDIO LEVEL dial up. For an external microphone, also check the MIC Reference in the Audio menu.',144,{go:G('Audio Input','INPUT1 MIC Reference')}),
 how('A clip does not show or play','The thumbnail screen only shows clips in the recording format you use now. Clips from another device, or with changed names, may not play.',[71,144]),
 how('The computer does not see the camcorder','Unplug the USB cable and plug it in again. If that does not help, restart the computer.',145),
 how('A phone or tablet cannot reach the camcorder','Check the wireless connection, the IP address, and the user name and password. Move the devices closer together.',145),
 how('The date and time are gone','The built-in battery is empty, which takes about 3 months without use. Connect the AC adapter or fit a battery to charge it, then set the clock again.',[22,121],{go:G('Clock Set')})]},
...Object.entries({Camera:'Settings for shooting.',Paint:'The look of the picture.',Audio:'Sound in and out.',Video:'Video outputs.','LCD/VF':'What the screens show.','TC/UB':'Timecode and user bits.',Recording:'Special ways to record.',Thumbnail:'Work with recorded clips.',Media:'Cards, copying and clip names.',File:'Save and load settings.',Network:'Wired, wireless, streaming and file transfer.',System:'Format, buttons, clock and reset.'}).map(([m,w])=>({n:m,what:w,p:MENU[m][0].p,items:MENU[m].map(g=>({n:g.t,at:m+' menu',what:g.w,p:g.p,go:g.t+'|0',opts:g.i.slice(0,24).map(i=>{const o=i.o&&i.o.length>12?i.o.length+' choices'+(i.d>=0?', '+i.o[i.d]+' (factory)':''):optText(i);return i.n+(o?': '+o:'')}).join('. ')}))}))];
/* ---------- model. Scale: 1 unit = 30 mm. Real size 190.0 x 202.0 x 419.7 mm (manual p. 152), from the front of the hood to the end of the eyecup.
   The manual has no dimension drawing, so the shape is measured from Sony's square-on product pictures and set to that size.
   sm, sh: operator's side picture. gm, gh: grip side picture. fz, fh: front picture. rz, rh: rear picture. X, H and Z turn millimetres into model units. ---------- */
const A=Math.PI,mm=m=>m/30,X=m=>(m-205)/30,H=m=>m/30-3.3,Z=m=>m/30,sm=q=>(q-17)/2.797,sx=q=>X(sm(q)),sh=q=>(899-q)/2.83,sy=q=>H(sh(q));
const gm=q=>(1190-q)/2.807,gh=q=>(885-q)/2.83,fz=q=>(q-652)/6.02,fh=q=>63+(820-q)/6.02,rz=q=>-(q-474)/5.95,rh=q=>2.5+(1183-q)/5.76;
function build(k){
 const T=k.T,add=k.put,P=k.part,sc=k.scene,M=(c,r,m=.1,o={})=>k.mat(c,{roughness:r,metalness:m,...o});
 const BODY=M('#101113',.66),DARK=M('#0b0c0d',.72),SAT=M('#191a1c',.5,.2),RUB=M('#0d0e0f',.92,0),BLK=M('#08090a',.6),HOLE=M('#020203',.95,0),LEV=M('#282a2d',.48,.2),SIL=M('#b3b4b0',.32,.85),DSIL=M('#6d7070',.4,.8),GOLD=M('#d6b257',.3,.9),WHT=M('#e4e6e4',.6,0),ORG=M('#b8321a',.5,.1),GLOSS=M('#0c0d0f',.28,.3);
 const YEL='#e0b03a';
 const rs=(pts,r0=0,C=T.Shape)=>{/* holes run counterclockwise, or their walls face the wrong way */if(C==T.Path&&pts.reduce((v,p,i)=>{const q=pts[(i+1)%pts.length];return v+p[0]*q[1]-q[0]*p[1]},0)<0)pts=[...pts].reverse();const s=new C,n=pts.length,V=i=>new T.Vector2(pts[(i+n)%n][0],pts[(i+n)%n][1]);for(let i=0;i<n;i++){const p=V(i),a=V(i-1),b=V(i+1),r=Math.min(pts[i][2]??r0,p.distanceTo(a)*.48,p.distanceTo(b)*.48),u=p.clone().add(a.clone().sub(p).setLength(r)),v=p.clone().add(b.clone().sub(p).setLength(r));r?0:(u.copy(p),v.copy(p));i?s.lineTo(u.x,u.y):s.moveTo(u.x,u.y);if(r)s.quadraticCurveTo(p.x,p.y,v.x,v.y)}s.closePath();return s};
 const plane=(o,x,n,par=null)=>{const z=new T.Vector3(...n).normalize(),a=new T.Vector3(...x);a.addScaledVector(z,-a.dot(z)).normalize();const y=z.clone().cross(a),g=k.group(par,...o);g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(a,y,z));return g};
 const tube=(pts,r,m,c)=>k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)),!!c,'catmullrom',.02),pts.length*4,r,8,!!c),m);
 const mesh=(pos,idx,m)=>{const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();const o=k.mesh(g,m.clone());o.material.side=T.DoubleSide;return o};
 /* slab: side outline in drawing pixels, from z0 to z1 mm */
 const slab=(pts,z0,z1,m,b=.04,hole,par=sc)=>{const f=a=>a.map(([x,y,r])=>[sx(x),sy(y),(r||0)/84]),s=rs(f(pts));if(hole)s.holes.push(rs(f(hole),0,T.Path));return add(par,k.ext(s,mm(z1-z0),m,b),0,0,Z(z0))};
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
 const doors=[],LC=63;

 const w1=w=>w/14.2/30,sec=p=>p.map(([z,h,r])=>[-Z(z),H(h),(r||0)/30]);
 /* bodies are made from cross-sections in mm: [out from the lens axis, height, corner radius] */
 const solid=(pts,xs,lo,hi,m)=>{const q=rs(sec(pts)).getPoints(6).slice(0,-1);return add(sc,k.loft(xs.map(x=>({x:X(x),pts:q.map(p=>[Math.min(Math.max(p.y,H(lo(x))),H(hi(x))),-p.x])})),m))};
 const barm=(pts,x0,x1,m,b=.04,hole,par=RG)=>{const s=rs(sec(pts));if(hole)s.holes.push(rs(sec(hole),0,T.Path));return add(par,k.ext(s,mm(x1-x0),m,b),0,0,X(x0))};

 /* ===== lens, all round parts turn about the lens axis ===== */
 lathe([[54,0],[54,43],[62,45],[66,45],[66,50],[74,50.6],[84,50.8],[84,50],[88,50],[88,49],[103,49],[104,49.6],[111,49.6],[111.8,49.2],[112.4,49.2],[113,49.6],[129,48.8],[129.6,46],[139,46],[139,46.8],[146,46],[146.4,45.2],[154,45],[154.6,45.6],[166,45.2],[166,0]],DARK);
 {const g=new T.SphereGeometry(mm(70),48,24,0,2*A,0,.45);g.rotateZ(A/2);const o=k.mesh(g,M('#0f2220',.06,.6));add(sc,o,X(50)+mm(70),H(LC),0);lathe([[54,30],[46,33],[44,40],[54,40]],BLK);lathe([[53,29],[49,30.4],[49,31.2],[53,31.2]],GLOSS);for(const r of[42,46,50])lathe([[52-(r-42)*.3,r],[51-(r-42)*.3,r+.6],[51-(r-42)*.3,r+1.6],[52-(r-42)*.3,r+2.2]],SAT)}
 lathe([[84,50.6],[84,51.2],[85.4,51.2],[85.4,50.6]],ORG);
 const LS=(q,y,R,obj,d=0)=>{const a=Math.asin((sh(y)-LC)/R),g=plane([sx(q),H(LC)+Math.sin(a)*mm(R+d),Math.cos(a)*mm(R+d)],[1,0,0],[0,Math.sin(a),Math.cos(a)]);return add(g,obj)};
 const ribs=(g,x,w,r,n,d,m,f=.6)=>{for(let i=0;i<n;i++){const a=i/n*2*A,b=k.box(mm(w),mm(2*A*r/n*f),d,m);b.position.set(X(x),H(LC)+Math.sin(a)*mm(r),Math.cos(a)*mm(r));b.rotation.x=-a;g.add(b)}};
 {const g=new T.Group;sc.add(g);g.add(lathe([[88.2,48],[88.2,51],[89,51.5],[102,51.5],[102.8,51],[102.8,48]],RUB));ribs(g,95.5,8.6,51.6,58,.05,RUB);ribs(g,90,1.6,51.6,58,.04,RUB);ribs(g,101.2,1.6,51.6,58,.04,RUB);P('focus',g,{zoom:8,at:[X(95.5),H(LC)+mm(14.6),mm(50)],n:[0,.2,1]})}
 /* distance marks: orange in feet, white in metres */
 const LT=(s,q,y,c,h=.1)=>{const t=k.text(s,{h,color:c||'#e4e6e4'});t.rotation.z=A/2;LS(q,y,49.6,t,.12)};
 [['15','5',589],['10','3',606],['7','2',642],['5','1.5',680],['4','1.2',719],['3.3','1',752],['2.7','0.8',791]].forEach(([f,m,y])=>{LT(f,314,y,'#d9883a',.085);LT(m,326,y,0,.085)});
 LS(346,644.5,49.4,k.box(.34,.028,.004,WHT),.1);LS(351,684,49.3,k.text('25x',{h:.17}),.2);LS(350,704,49.3,k.text('OPTICAL\nZOOM',{h:.045}),.2);
 {const g=new T.Group;sc.add(g);g.add(lathe([[130.4,46],[130.4,48],[131,48.5],[137.6,48.5],[138.2,48],[138.2,46]],RUB));ribs(g,134.3,6.6,48.7,64,.05,RUB);P('zoomring',g,{zoom:8,at:[X(134.3),H(LC)+mm(13),mm(47)],n:[0,.2,1]})}
 {const g=new T.Group;sc.add(g);g.add(lathe([[148,45],[148,46.4],[152.4,46.4],[152.4,45]],SAT));ribs(g,150.2,3.4,46.8,130,.05,RUB,.5);P('irisring',g,{zoom:8,at:[X(150.2),H(LC)+mm(12.6),mm(45.4)],n:[0,.2,1]})}

 /* ===== lens hood ===== */
 {const g=new T.Group;sc.add(g);const oct=(x,w,h0,h1,c)=>({x:X(x),pts:[[h0,-w+c],[h0,w-c],[h0+c*.85,w],[h1-c*.85,w],[h1,w-c],[h1,-w+c],[h1-c*.85,-w],[h0+c*.85,-w]].map(([h,z])=>[H(h),Z(z)])});
  g.add(open([oct(1,85,2,121.4,22),oct(10,85,2,121.4,22)],BODY));g.add(open([oct(10,84.4,2.4,121,22),oct(45,83.4,3,120,22),oct(52,80,3.4,119,24),oct(60,70,4.4,117.6,28),oct(67,60,7,115.6,32),oct(69,56,10,113,32)],BODY));
  const ff=a=>a.map(([x,y,r])=>[Z(fz(x)),H(fh(y)),(r||0)/180]);
  const s=rs(ff([[144,578,30],[166,530,20],[280,466,30],[1025,466,30],[1140,530,20],[1163,578,30],[1163,1078,30],[1135,1126,20],[1030,1182,30],[280,1182,30],[170,1128,20],[144,1078,30]]));s.holes.push(rs(ff([[195,553],[1112,553],[1112,1088],[195,1088]]),.08,T.Path));
  const fr=k.face(null,'front',0,0,0);sc.remove(fr);g.add(fr);add(fr,k.ext(s,.08,DARK,.02),0,0,-X(1)-.08);
  const lip=rs(ff([[165,582,26],[180,545,20],[290,484,26],[1015,484,26],[1126,545,20],[1143,582,26],[1143,1072,26],[1120,1112,20],[1020,1165,26],[290,1165,26],[186,1112,20],[165,1072,26]]));lip.holes.push(rs(ff([[173,584,26],[186,549,20],[292,491,26],[1013,491,26],[1120,549,20],[1135,584,26],[1135,1070,26],[1114,1108,20],[1018,1158,26],[292,1158,26],[192,1108,20],[173,1070,26]]),0,T.Path));add(fr,k.ext(lip,.012,BLK,0),0,0,-X(1)+.02);
  for(const[x,y]of[[332,521],[970,518],[337,1122],[974,1117]])add(fr,scr(.075),Z(fz(x)),H(fh(y)),-X(1)+.02);
  const q=(x,a,b,c,d)=>({x:X(x),pts:[[fh(d),fz(a)],[fh(d),fz(b)],[fh(c),fz(b)],[fh(c),fz(a)]].map(([h,z])=>[H(h),Z(z)])});g.add(open([q(2.5,195,1112,553,1088),q(42,333,972,565,1000)],BLK));
  for(let i=1;i<13;i++)for(const s1 of[-1,1]){const t=i/13,z=s1>0?fz(1112)+(fz(972)-fz(1112))*t:fz(195)+(fz(333)-fz(195))*t,b=k.box(.014,mm(88-16*t),.014,SAT);b.position.set(X(2.5+39.5*t),H((fh(553)+fh(1088)+t*(fh(565)-fh(553)+fh(1000)-fh(1088)))/2),Z(z));g.add(b)}
  add(fr,(()=>{const o=rs(oct(68,58,9,114,32).pts.map(([h,z])=>[z,h]));const h=new T.Path;h.absarc(0,H(LC),mm(50.8),0,2*A,true);o.holes.push(h);return k.ext(o,.05,BODY,0)})(),0,0,-X(69));
  P('hood',g,{zoom:15,n:[-.4,.2,1],at:[X(22),H(50),Z(84)]})}
 {const fr=k.face(null,'front',0,0,0),g=new T.Group,s=rs([[333,572],[972,572],[972,1000],[333,1000]].map(([x,y])=>[Z(fz(x)),H(fh(y))]));
  s.holes.push(rs([[385,656,10],[935,656,10],[935,984,10],[385,984,10]].map(([x,y,r])=>[Z(fz(x)),H(fh(y)),r/180]),0,T.Path));add(g,k.ext(s,.06,DARK,.01),0,0,-X(43)-.06);
  const flap=(y0,y1,t)=>{const w=mm(105),h=mm((y1-y0)/6.02)*1.02,p=new T.Group;p.add(k.box(w,h,.05,SAT));for(let i=0;i<9;i++)add(p,k.box(w*.985,.012,.012,BLK),0,h*(-.42+i*.105),.05);for(const s1 of[-1,1])add(p,k.box(.13,.13,.09,BLK),s1*(w/2-.16),t*h*.3,.05);p.rotation.x=t*.32;add(g,p,0,H(fh((y0+y1)/2)),-X(38))};flap(574,650,1);{const w=mm(105),h=mm(39),p=new T.Group;p.add(k.box(w,h,.05,SAT));for(let i=0;i<13;i++)add(p,k.box(w*.985,.012,.012,BLK),0,h*(-.46+i*.077),.05);for(const s1 of[-1,1])add(p,k.box(.13,.13,.09,BLK),s1*(w/2-.16),-h*.38,.05);p.rotation.x=-1.176;add(g,p,0,H(fh(1037)+1.2),-X(24))}
  P('hoodshut',add(fr,g),{zoom:13,az:0,el:.02,at:[Z(34),H(fh(610)),-X(37)]})}
 {const n=[.52,0,.85],g=plane([X(62.5),H(70),Z(67)],[1,0,0],n),q=new T.Group;q.add(k.rbox(.62,1.34,.04,.08,SAT,.01));add(q,k.rbox(.4,1.0,.012,.05,HOLE,0),0,0,.04);const l=k.rbox(.42,.3,.2,.05,LEV,.03);add(q,l,.0,.2,.05);for(let i=-1;i<2;i++)add(q,k.box(.38,.02,.01,BLK),0,.2+i*.07,.25);P('hoodsw',add(g,q),{zoom:8})}
 {const n=[.52,0,-.85],g=plane([X(62.5),H(70),Z(-67)],[1,0,0],n),q=new T.Group;q.add(k.rbox(.46,.8,.05,.12,SAT,.03));add(q,k.rbox(.24,.44,.09,.05,LEV,.03),0,0,.04);P('hoodrel',add(g,q),{press:1,zoom:8})}

 /* ===== body ===== */
 const no=()=>400,lo0=x=>x<171?5.5*(1-Math.sqrt(Math.max(0,1-((171-x)/7)**2))):0,lo=x=>x<303?0:68*((x-303)/23)**2.2,hiO=x=>x<302?400:114-38*((x-302)/24)**1.8;
 const BF=solid([[-46,0,6],[36,0,3],[51,15,4],[52.5,17,3],[52.5,34.5,2],[50.6,36.4,2],[51.4,64,30],[49.5,86,20],[40,108,14],[30,113.5,4],[-36,113.5,6],[-46,104,10]],[165,166,168,171,190,214.6],lo0,no,BODY);
 const BO=solid([[17,0],[36,0,3],[51,15,4],[53,17,3],[53,34.5,2],[50.8,36.6,2],[50.8,60],[50.8,80],[50.8,94,5],[45.5,102],[39,111,6],[33,113.5],[17,113.5]],[214.6,240,270,300,303,305,307,309,311,313,315,316],lo,hiO,BODY);
 const BM=solid([[-51,0,4],[18,0],[18,113.5],[-14,113.5],[-46,93,4],[-51,87,4]],[214.6,250,292,298],()=>0,no,BODY);
 barm([[19,0],[-26,0],[-26,13.6],[19,13.6]],297,322,BODY,.03);barm([[19,107.4],[-26,107.4],[-26,113.4],[19,113.4]],297,322,BODY,.03);
 {const g=add(RG,new T.Group,-Z(-3),H(7),X(322));g.add(k.rbox(mm(31),mm(9.6),.012,.04,HOLE,0));g.add(k.frame(mm(33),mm(11.6),.03,.035,.05,SAT));for(let i=-1;i<2;i++)add(g,k.box(mm(30),.03,.03,SAT),0,i*.09,0);add(g,k.box(.04,mm(9.6),.03,SAT))}
 const RP=(z,h,xm,o)=>add(RG,o,-Z(z),H(h),X(xm)),RQ=(x,y,xm,o)=>RP(rz(x),rh(y),xm,o);
 /* battery attachment */
 {const g=new T.Group;g.add(k.rbox(mm(43.4),mm(93),.02,.02,DARK,0));const L=(x,h,o)=>add(g,o,mm(x),mm(h),.02);
  for(const x of[-17,17]){L(x,0,k.box(.07,1.6,.05,SAT));for(const h of[-26,4]){L(x,h,k.box(.09,.26,.3,SAT));L(x,h+4,k.box(.08,.08,.4,SAT))}}L(0,-32,k.box(mm(24),mm(9),.34,DARK));for(let i=-2;i<3;i++)L(i*3.6,-32,k.box(.05,.16,.36,HOLE));for(const x of[-14.5,14.5])L(x,38,scr(.07));
  P('battery',RP(-3.4,60.5,298.2,g),{zoom:9})}
 {const g=new T.Group;RP(-3.4,102,298,k.box(mm(43),mm(10.6),mm(18),DARK));g.add(k.rbox(mm(18.6),mm(8),.12,.03,SAT,.02));add(g,k.text('BATT\nRELEASE',{h:.07}),0,0,.123);P('battrel',RQ(422,609,316,g),{press:1,zoom:7});RQ(545,612,316,k.rbox(mm(19.4),mm(7.6),.1,.03,SAT,.02))}

 /* ----- operator's side ----- */
 const S=(x,y,o,up=0,b=[BO,BF])=>{on(b,[sm(x),sh(y),90],[0,0,-1],[1,0,0],o,up);return o},St=(s,x,y,h=.06,o={})=>S(x,y,k.text(s,{h,...o}),.006);
 P('asg6',S(656,618,pb(.125)),{press:1,zoom:6});St('6',656,604,.09);P('fullauto',S(701,618,pb(.11,{dot:1})),{press:1,zoom:6});St('FULL AUTO',702,603.5,.06);
 for(const x of[568,588])S(x,624,k.rbox(.18,.05,.012,.022,HOLE,0));
 S(615.8,720,k.box(.015,1.86,.008,BLK),0,[BF]);
 /* ND filter and focus controls */
 const N1=slab([[470,651,2],[514,651,2],[514,800,2],[470,800,2]],44,53,BODY,.05),N2=slab([[513,654,3],[565,654,14],[576,668,10],[576,786,10],[565,799,14],[513,799,3]],44,56.6,BODY,.09),NB=[N1,N2],N=(x,y,o,up=0)=>S(x,y,o,up,NB),Nt=(s,x,y,h,o={})=>S(x,y,k.text(s,{h,...o}),.006,NB);
 Nt('ND\nFILTER',485,668,.06);P('ndsw',N(487.6,722,(()=>{const g=new T.Group,n=new T.Group;g.add(k.rbox(.24,1.02,.02,.06,HOLE,0));g.add(k.frame(.29,1.07,.04,.028,.08,SAT));n.add(k.rbox(.2,.27,.1,.05,LEV,.02));for(let i=-1;i<2;i++)add(n,k.box(.17,.014,.008,BLK),0,i*.06,.1);add(g,n,0,-.34,.012);return g})()),{zoom:7});
 for(const[t,y]of[['3',697],['2',714],['1',732]])Nt('▪'+t,506,y,.08);Nt('CLEAR',490,779,.06);
 Nt('PRESET',539,668.5,.05);N(539,689.5,k.rbox(.5,.26,.012,.02,HOLE,0));P('ndmode',N(539,689.5,(()=>{const g=new T.Group;add(g,k.rbox(.18,.22,.1,.03,LEV,.015),-.03,0,.012);add(g,k.box(.014,.16,.006,WHT),-.03,0,.112);return g})()),{zoom:6});Nt('VARIABLE',541,706,.05);
 {const g=new T.Group;g.add(k.rbox(.42,.84,.015,.04,HOLE,0));g.add(k.frame(.5,.92,.03,.04,.06,DARK));const w=k.wheel(.42,.36,{m:RUB});w.position.z=-.2;g.add(w);g.userData.turn=w.userData.turn;P('nddial',N(542,747,g),{turn:1,zoom:6})}
 St('FOCUS',595,674.5,.055);St('AUTO',595,685,.055);P('focussw',S(594,704,pill(.17,.33,0,0)),{zoom:7});St('MAN',593,727,.055);St('PUSH\nAUTO',594,741,.05);P('pushaf',S(595,761,pb(.115)),{press:1,zoom:7});St('HOLD',597,776,.05);
 /* assignable buttons */
 P('asg1',S(658.7,674.4,pb(.13)),{press:1,zoom:6});St('ZEBRA',656.6,658.5,.06);St('1',673,666,.09);P('asg2',S(701.3,674.4,pb(.13)),{press:1,zoom:6});St('PEAKING',702,657.5,.06);St('2',718,665,.09);
 P('asg3',S(658,719.4,pb(.13,{dot:1})),{press:1,zoom:6});St('VIDEO SIGNAL\nMONITOR',656,699,.05);St('3',674,707,.09);P('asg4',S(702,719.4,(()=>{const g=pb(.13);g.add(k.frame(.42,.42,.07,.045,.21,SAT));return g})()),{press:1,zoom:6});St('4',719,706,.09);
 St('SHUTTER\nOFF ▪▪ ON',657,749.5,.052);P('shutter',S(658,765,pill(.36,.17,-1)),{zoom:6});P('asg5',S(702.6,763,pb(.13)),{press:1,zoom:6});St('5',719,754,.09);
 /* sound panel */
 {const o=rs([[733,654],[861,654],[861,777],[733,777]].map(([x,y])=>[sx(x),sy(y),.06])).getPoints(8).slice(0,-1).map(p=>[p.x,p.y,Z(50.85)]);add(sc,tube(o,.01,BLK,1));S(799.6,658.5,k.rbox(.42,.1,.05,.03,SAT,.02));S(797,772,k.box(1.46,.05,.014,LEV));for(const x of[765,831])S(x,772,k.box(.012,.05,.02,BLK));
  for(const[a,y]of[[1,690],[2,741.5]]){St('INPUT'+a,754,y-21,.055);St('LINE MIC',752,y-13.5,.04);St('MIC+48V',754,y+13.5,.042);St('INT  EXT',785,y-13.5,.04);St('MI SHOE',785,y+13.5,.042);
   P('input'+a+'sw',S(754,y,pill(.13,.2,1,0,LEV)),{zoom:6});P('ch'+a+'sw',S(785,y,pill(.13,.2,1,0,LEV)),{zoom:6});
   const q=new T.Group;q.add(k.ring(.245,.22,.02,BLK));const n=k.knob(.21,.11,{mark:0,n:36,m:SAT});q.add(n);const tp=new T.Group;tp.add(k.text('AUTO',{h:.055,color:'#4fc79a'}));add(tp,k.box(.02,.075,.006,M('#4fc79a',.5,0)),0,.135,0);for(let i=1;i<10;i++){const t=-(i*30+20)*A/180+A/2;add(tp,k.cyl(.008,.004,WHT,{seg:8}),Math.cos(t)*.15,Math.sin(t)*.15,0)}for(const[d,t]of[['0',125],['5',243],['10',0]])add(tp,k.text(d,{h:.04}),Math.cos(t*A/180)*.108,Math.sin(t*A/180)*.108,.002);add(q,tp,0,0,.112);
   P('lev'+a,S(821.7,y,q),{zoom:6,turn:0});S(821.7,y-23,k.cyl(.016,.006,WHT));const l=new T.Group;l.add(k.rbox(.22,.09,.006,.02,WHT,0));add(l,k.text('CH-'+a,{h:.062,color:'#111'}),0,0,.009);S(845,y-20,l)}}
 /* lower strip */
 S(559,833,k.frame(1.02,.42,.02,.02,.1,SAT));St('IRIS',558,811,.055);St('AUTO▪▪MAN',538,823.5,.05);P('irissw',S(538,837.5,pill(.3,.16,-1)),{zoom:6});St('PUSH\nAUTO',567,836,.045);P('irispush',S(586,834,pb(.105)),{press:1,zoom:6});
 S(615.8,832,k.box(.015,.72,.008,BLK),0,[BF,BO]);S(678.5,829,k.rbox(1.12,.36,.012,.04,DARK,0));S(678.5,829,k.frame(1.16,.4,.03,.02,.06,SAT));
 P('gain',S(646,829,pill(.13,.27,1,0),.012),{zoom:6});S(658,829.5,k.text('▪L\n▪M\n▪H',{h:.055}),.02);P('whtbal',S(690,829,pill(.13,.27,-1,0),.012),{zoom:6});S(709,829.5,k.text('▪B      \n▪A      \n▪PRESET',{h:.052}),.02);St('GAIN',649,808.5,.055);St('WHT BAL',692,808.5,.055);
 S(795,834,k.frame(1.42,.32,.03,.025,.1,SAT));P('menu',S(755,834.5,k.btn(.33,.17,'',{d:.05,r:.035,m:SAT})),{press:1,zoom:6});S(755,834.5,k.box(.15,.02,.075,LEV));St('MENU',754,816,.06);
 {const g=new T.Group;g.add(k.rbox(.21,.46,.012,.03,HOLE,0));const w=k.wheel(.25,.16,{m:RUB});w.position.z=-.09;g.add(w);g.userData.turn=w.userData.turn;P('dial',S(794,834,g),{turn:1,zoom:6})}St('SEL/SET',793,808,.052);
 P('cancel',S(831,834.5,k.btn(.35,.17,'',{d:.05,r:.035,m:SAT})),{press:1,zoom:6});St('CANCEL/\nBACK',830,810.5,.048);
 {const v=new T.Group;sc.add(v);for(const y of[869,878.5,888]){const b=k.rbox(3.0,.055,.02,.02,HOLE,0);S(727,y,b);v.attach(b);const e=k.box(3.0,.03,.06,SAT);S(727,y+4.6,e);v.attach(e)}P('inletside',v,{zoom:8,n:[0,-.3,1],at:[sx(727),sy(878),Z(45)]})}
 {const f=k.face(null,'front',0,0,0),b=pb(.15);for(const[z,h]of[[0,9],[0,4.6]])for(let i=-1;i<2;i++)add(f,k.rbox(mm(17),mm(2.6),.015,.03,HOLE,0),Z(-8+i*19),H(h),-X(164.95));P('wbset',add(f,b,Z(42.5),H(20.5),-X(165)),{press:1,zoom:8,az:.8});add(f,k.text('WB\nSET',{h:.07}),Z(43.5),H(29.5),-X(164.9))}

 /* ----- cards, SLOT SELECT and DC IN on the rear of the operator's section ----- */
 P('slotsel',(()=>{const b=pb(.12);on(BO,[360,101,32],[-1,0,0],[0,0,-1],b);return b})(),{press:1,zoom:6});on(BO,[360,101,42],[-1,0,0],[0,0,-1],k.text('SLOT\nSELECT',{h:.055}),.006);
 {const b=316,cz=p=>rz(p/1.7+40),ch=y=>rh(y/1.7+480),u=p=>p/1.7/5.95/30,v=p=>p/1.7/5.76/30;RP(cz(386),ch(572),b,k.rbox(u(268),v(510),.02,.03,DARK,0));
  for(const y of[400,722])RP(cz(300),ch(y),b+.6,scr(.075));for(const y of[535,592])RP(cz(385),ch(y),b+.5,k.box(u(262),v(8),.03,SAT));
  for(const y of[405,708])RP(cz(406),ch(y),b+.6,k.frame(u(146),v(120),.02,.012,.06,SAT));
  const lamp=()=>k.rbox(.075,.075,.02,.02,k.mat('#4fd06a',{emissive:'#1f8a3a',emissiveIntensity:.7}),.004),sl=()=>{const s=new T.Group;s.add(k.rbox(u(30),v(262),.012,.02,HOLE,0));s.add(k.frame(u(38),v(270),.022,.012,.025,SAT));add(s,k.box(u(8),v(236),.018,DSIL),-u(6),0,.004);return s};
  P('slota',RP(cz(397),ch(493),b+.7,sl()),{zoom:6});P('slotb',RP(cz(440),ch(618),b+.7,sl()),{zoom:6});
  RP(cz(430),ch(386),b+.8,k.text('A',{h:.09}));P('acca',RP(cz(456),ch(386),b+.7,lamp()),{zoom:6});RP(cz(407),ch(733),b+.8,k.text('B',{h:.09}));P('accb',RP(cz(382),ch(733),b+.7,lamp()),{zoom:6});
  /* cover: a curved shell with its hinge at the operator's side. It opens to that side, as in the rear picture */
  const c=new T.Group,hg=new T.Group;sc.add(c);hg.position.set(X(316.6),0,Z(50.6));c.add(hg);const o=[[317.6,93.6],[321.6,87.5],[324.8,79],[326.2,68],[325,54.5],[321,43.5],[317.6,39.4]],ins=o.slice().reverse().map(([x,h])=>[Math.max(317,x-2.2),66.5+(h-66.5)*.95]),e=k.ext(rs([...o,...ins].map(([x,h])=>[X(x),H(h)])),mm(30.6),BODY,.02);
  add(hg,e,-X(316.6),0,Z(20)-Z(50.6));add(hg,k.box(mm(7),mm(54),.05,BODY),-mm(.6),H(66.5),-.02);
  const tile=(h,w,hh,m,n)=>{const g=on(e,[400,h,34.5],[-1,0,0],[0,0,-1],n||k.rbox(w,hh,.02,.04,m,0));hg.attach(g)};tile(81,.42,.36,GLOSS);tile(53,.42,.36,GLOSS);tile(67,0,0,0,(()=>{const g=new T.Group;g.add(k.frame(.52,.36,.03,.03,.05,SAT));add(g,k.rbox(.3,.26,.05,.03,LEV,.015),.05,0,0);return g})());
  P('carddoor',c,{zoom:8,n:[1,0,.4],at:[X(326),H(66),Z(36)]});doors.push(f=>hg.rotation.y=-f*1.95)}
 {const h=hit(BO,[360,26.5,36.3],[-1,0,0]),g=plane([h.p.x-.02,h.p.y,h.p.z],[0,0,-1],[1,0,0]);g.add(k.cyl(.34,.14,BODY));const j=new T.Group;j.add(k.cyl(.17,.02,BLK));add(j,k.ring(.165,.1,.05,M('#d8b23a',.4,.3)),0,0,.0);add(j,k.cyl(.035,.05,DSIL),0,0,.0);P('dcin',add(g,j,0,0,.14),{zoom:6});add(g,scr(.055),.12,.24,.135);
  const hg=k.group(g,0,-.33,.15),l=new T.Group;hg.add(l);add(l,k.cyl(.33,.07,RUB),0,.33,0);add(l,k.box(.2,.03,.03,SAT),0,.56,.07);doors.push(f=>hg.rotation.x=f*2.2)}

 /* ===== connector block ===== */
 const rr=347;
 {const o=[[-25.7,113.3],[-68,113.3,3],[-74,107,3],[-74,15,4],[-67,2.5,4],[-25.7,2.5]],q=rs(sec(o)).getPoints(6).slice(0,-1);
  add(sc,k.loft([[287,1],[345,1],[346.4,.992],[rr,.978]].map(([x,f])=>({x:X(x),pts:q.map(p=>[H(58)+(p.y-H(58))*f,(-p.x-Z(-50))*f+Z(-50)])})),BODY));barm([[-30,3],[-66,3],[-66,-.4,1.5],[-30,-.4,1.5]],300,rr,DARK,.03)}
 RQ(755,865,rr,k.box(.014,3.5,.006,BLK));{const g=new T.Group;g.add(k.rbox(mm(20),mm(60),.012,.2,DARK,0));RP(-61,62,rr,g)}
 for(const[x,y]of[[661,574],[658,1157],[844,1018]])RQ(x,y,rr,scr(.06));for(const[x,y]of[[663,614],[646,936],[717,1138],[786,1104]])RQ(x,y,rr,k.cyl(.045,.006,HOLE));
 const trap=(w,h,c=.18)=>rs([[-w/2,h/2,.02],[w/2,h/2,.02],[w/2,-h*c,.03],[w*.38,-h/2,.03],[-w*.38,-h/2,.03],[-w/2,-h*c,.03]]);
 P('usbdev',RQ(697,621,rr,(()=>{const g=new T.Group,q=new T.Group;g.add(k.rbox(w1(95),w1(150),.012,.05,DARK,0));q.add(k.ext(trap(.26,.1),.02,SIL,.004));add(q,k.ext(trap(.22,.07),.004,HOLE,0),0,0,.021);add(q,k.box(.13,.018,.012,BLK),0,.008,.022);q.rotation.z=A/2;add(g,q,0,0,.012);return g})()),{zoom:6});
 P('usb3',RQ(678,715,rr,(()=>{const g=new T.Group,q=new T.Group;g.add(k.rbox(w1(118),w1(196),.012,.05,DARK,0));q.add(k.rbox(.44,.19,.02,.01,SIL,0));add(q,k.rbox(.4,.15,.004,.005,HOLE,0),0,0,.02);add(q,k.box(.36,.06,.02,M('#2b62b8',.5)),0,.025,.021);for(let i=-1.5;i<2;i++)add(q,k.box(.04,.05,.004,GOLD),i*.085,-.01,.03);q.rotation.z=A/2;add(g,q,0,0,.012);return g})()),{zoom:6});
 P('util',RQ(691,871,rr,(()=>{const g=new T.Group;add(g,k.rbox(w1(134),w1(390),.012,.03,DARK,0),-w1(13),0,0);add(g,k.rbox(w1(62),w1(342),.006,.02,HOLE,0),0,0,.013);add(g,k.frame(w1(72),w1(352),.025,.015,.03,SAT),0,0,.012);return g})()),{zoom:6});
 P('utillamp',RQ(731,803,rr,k.rbox(.07,.07,.012,.01,k.mat('#c9453b',{emissive:'#5a120c',emissiveIntensity:.5}),.003)),{zoom:6});
 P('hdmi',RQ(682,1048,rr,(()=>{const g=new T.Group,q=new T.Group;g.add(k.rbox(w1(138),w1(265),.012,.06,DARK,0));q.add(k.ext(trap(.47,.17),.03,SIL,.008));add(q,k.ext(trap(.42,.12),.004,HOLE,0),0,0,.032);add(q,k.box(.32,.03,.014,BLK),0,.015,.033);q.rotation.z=-A/2;add(g,q,0,0,.012);return g})()),{zoom:6});RQ(684,980,rr,thread(.05));RQ(682,1122,rr,scr(.055));
 const bnc=(r,l)=>{const g=new T.Group;g.add(k.cyl(r*1.35,.09,DSIL,{seg:6}));g.add(k.cyl(r,l,SIL,{seg:36}));add(g,k.ring(r*1.08,r*.95,.05,SIL),0,0,l*.3);for(const s of[-1,1]){const p=k.cyl(r*.16,.07,SIL,{seg:12});p.rotation.x=-s*A/2;add(g,p,0,s*r*.95,l*.72)}add(g,k.cyl(r*.8,.01,HOLE),0,0,l);add(g,k.ring(r*.62,r*.3,.012,WHT),0,0,l+.004);add(g,k.cyl(r*.14,.02,GOLD,{seg:12}),0,0,l+.004);return g};
 P('sdi',RQ(834,733,rr,bnc(.17,.42)),{zoom:6});P('tc',RQ(834,873,rr,bnc(.17,.42)),{zoom:6});RQ(846,777,rr,scr(.055));RQ(849,923,rr,scr(.055));
 P('lan',RQ(844,1100,rr,(()=>{const g=new T.Group,q=k.rj45();q.rotation.z=A/2;g.add(k.rbox(w1(198),w1(258),.012,.03,DARK,0));add(g,q,0,0,.012);return g})()),{zoom:6});
 {const g=new T.Group;RG.add(g);const C=(x0,x1,y0,y1,dot)=>{const w=mm((x1-x0)/5.95),h=mm((y1-y0)/5.76);const hg=k.group(g,-Z(rz(x0)),H(rh((y0+y1)/2)),X(rr)),c=new T.Group;hg.add(c);add(c,k.rbox(w,h,mm(4.4),.06,RUB,.03),w/2,0,.05);add(c,k.box(w*.6,.018,.01,SAT),w/2,h*.36,mm(4.4)+.055);doors.push(f=>hg.rotation.y=-f*2.3)};
  C(642,745,588,772);C(642,745,778,966);C(642,745,972,1172);const h2=k.group(g,-Z(rz(906)),H(rh(1100)),X(rr)),c=new T.Group;h2.add(c);add(c,k.rbox(mm(20.6),mm(24),mm(5),.06,RUB,.03),-mm(10.3),0,.05);doors.push(f=>h2.rotation.y=f*2.2);
  P('connlids',g,{zoom:9,at:[-Z(rz(694)),H(rh(880)),X(rr)+.2]})}
 /* grip side of the block */
 const RS=k.face(null,'right',0,0,0),Q=(x,h,z,o)=>add(RS,o,-X(x),H(h),Z(-z));
 P('inout',Q(315,53.5,-74,pill(.27,.15,1)),{zoom:7});const Qt=(t,x,h,z=.075)=>Q(x,h,-74.05,k.text(t,{h:z}));Qt('SDI OUT',338,76.5);Qt('TC',343,53.5);Q(334,53.5,-74.05,k.box(.32,.014,.004,WHT));Qt('IN  ▪\nOUT▪',324,53.7,.07);Qt('REMOTE',300,60.5,.07);for(const[x,h]of[[334,63]])Q(x,h,-74,scr(.05));
 {const g=new T.Group;g.add(k.rbox(.24,.62,.02,.05,DARK,0));g.add(k.frame(.28,.66,.03,.02,.06,SAT));add(g,k.ring(.085,.045,.03,DSIL),0,.02,.02);add(g,k.cyl(.045,.006,HOLE),0,.02,.02);P('remote',Q(300,48,-74,g),{zoom:7});
  const hg=k.group(g,0,-.31,.02),l=new T.Group;hg.add(l);add(l,k.rbox(.23,.6,.05,.05,RUB,.02),0,.3,0);add(l,k.box(.2,.02,.01,SAT),0,.42,.05);doors.push(f=>hg.rotation.x=f*2.3)}
 {const g=new T.Group;g.add(k.ext(rs([[-.2,-.5,.05],[.2,-.5,.05],[.2,.22,.05],[-.02,.5,.05],[-.2,.5,.05]]),.05,SAT,.015));const b=k.ext(rs([[-.17,.0],[-.17,.3,.05],[-.07,.3,.03],[-.05,.14,.05],[.05,.14,.05],[.07,.3,.03],[.17,.3,.05],[.17,.0]]),.045,SAT,.012);add(g,b,0,.0,.16);add(g,k.box(.34,.05,.15,SAT),0,.03,.05);add(g,k.rbox(.32,.3,.16,.05,SAT,.03),0,-.29,.05);P('clamper',Q(329,22,-74,g),{zoom:7})}
 P('nfc',Q(309,76,-74.05,(()=>{const g=new T.Group;g.add(k.frame(.4,.4,.006,.02,.06,WHT));add(g,k.text('N',{h:.24}),0,0,.004);return g})()),{zoom:7});
 {const F=k.face(null,'top',0,0,0),g=new T.Group,hg=k.group(g,.42,0,0),l=new T.Group;add(g,(()=>{const q=new T.Group;q.add(k.rbox(.62,.7,.01,.05,DARK,0));add(q,k.rbox(.19,.44,.02,.01,SIL,0),0,0,.01);add(q,k.rbox(.15,.4,.004,.005,HOLE,0),0,0,.03);add(q,k.box(.06,.36,.015,BLK),.02,0,.032);return q})(),0,0,0);
  const o=plane([X(318),H(113.3),Z(-61)],[0,0,-1],[0,1,0]);add(o,g);hg.add(l);add(l,k.rbox(.86,.94,.1,.1,RUB,.04),-.42,0,0);add(l,k.rbox(.1,.94,.72,.06,RUB,.03),.02,0,-.66);P('usb2',g,{zoom:7,n:[0,0,1]});doors.push(f=>hg.rotation.y=f*2.9);sc.remove(F)}

 /* ===== air outlet, side wall details under the handle ===== */
 barm([[14,113],[-13,113],[-13,120,2],[-17,121,2],[-47.5,96,2],[-46,92],[14,92]],238,290,BODY,.05);
 {const n=[0,.775,-.632],o=plane([X(262),H(109.4),Z(-33)],[-1,0,0],n),g=new T.Group,w=mm(43),h=mm(27);g.add(k.rbox(w,h,.012,.05,HOLE,0));g.add(k.frame(w+.1,h+.1,.05,.04,.06,SAT));for(let i=-3;i<4;i++){const t=.3,c=i*mm(6),f=y=>(c-y)/t,a=Math.max(-w/2,Math.min(w/2,f(h/2))),b=Math.max(-w/2,Math.min(w/2,f(-h/2)));if(b-a<.1)continue;const s=k.box((b-a)*Math.hypot(1,t),.05,.05,SAT);s.rotation.z=-Math.atan(t);add(g,s,(a+b)/2,c-t*(a+b)/2,.004)}P('outlet',add(o,g),{zoom:8})}
 {const g=new T.Group;g.add(k.rbox(mm(37),mm(8),.02,.04,HOLE,0));for(const y of[-1,0,1])add(g,k.box(mm(37),.04,.05,SAT),0,y*.12,0);P('inletgrip',Q(244,8.5,-51,g),{zoom:7})}

 /* ===== handle ===== */
 const HG=slab([[362,394],[395,393,4],[415,399,8],[440,401,8],[793,401,7],[804,417,3],[838,508,3],[868,592],[488,592],[478,572,6],[450,532,30],[420,497,25],[395,481,14],[362,481]],-13.5,13.5,BODY,.1,[[474,485,10],[482,466,12],[500,459,12],[527,463,6],[545,471,6],[592,471,6],[712,461,6],[735,461,14],[757,472,16],[773,492,14],[772,516,14],[757,534,14],[700,556,20],[655,568,8],[545,571,6],[512,538,10],[482,507,10]]);
 slab([[482,584,3],[862,584,3],[868,597],[478,597]],-16,17,BODY,.04);
 const TG=plane([0,0,0],[0,0,-1],[0,1,0]),D=(x,z,h,o)=>add(TG,o,-Z(z),-X(x),H(h));
 {const s=rs([[113,24.5],[156,24.5,3],[168,14,4],[168,-14,4],[156,-24.5,3],[113,-24.5]].map(([x,z,r])=>[-Z(z),-X(x),(r||0)/30]));add(TG,k.ext(s,mm(15.9),BODY,.05),0,0,H(163))}
 const top=178.9;
 P('handlezoom',D(151,5.5,top,(()=>{const g=new T.Group;g.add(k.rbox(.32,.78,.02,.06,HOLE,0));g.add(k.frame(.36,.82,.05,.03,.07,SAT));add(g,k.rbox(.22,.62,.07,.04,LEV,.02),0,0,.02);for(const s of[-1,1]){const w=k.rbox(.22,.2,.09,.04,LEV,.02);w.rotation.x=s*.35;add(g,w,0,s*.19,.06)}return g})()),{zoom:6});
 P('rechandle',D(148,-11.5,top,(()=>{const g=rec(.16);return g})()),{press:1,zoom:6});D(136,-11.5,top+.1,k.text('REC\nSTART/STOP',{h:.05}));D(159.5,-11.5,top+.1,k.text('HOLD',{h:.05}));
 for(const x of[152.5,155.5])D(x,16,top,k.box(.24,.02,.012,WHT));
 D(229,0,175.9,k.rbox(mm(21),mm(51),.03,.05,DARK,.01));for(let i=0;i<6;i++)D(233,-7+i*2.8,176.9,k.box(.035,1.3,.02,BLK));D(216,0,177,(()=>{const g=thread(.1);g.add(k.cyl(.17,.015,DARK));return g})());P('gps',D(186,0,175.95,k.rbox(.6,.95,.012,.06,DARK,0)),{zoom:7});
 const shoe=()=>{const g=new T.Group,w=mm(20);g.add(k.rbox(w,mm(19),.03,.02,SIL,.005));for(const s of[-1,1]){add(g,k.box(mm(2.5),mm(19),.08,SAT),s*(w/2+mm(.6)),0,0);add(g,k.box(mm(4),mm(19),.03,SAT),s*(w/2-mm(.8)),0,.08)}add(g,k.box(w,mm(2.4),.1,SAT),0,-mm(10.4),0);add(g,k.rbox(mm(9),mm(8),.02,.02,HOLE,0),0,-mm(3),.03);for(let i=-3;i<4;i++)add(g,k.box(.012,.12,.006,GOLD),i*.03,-mm(3),.051);return g};
 D(265,0,175.6,k.rbox(mm(24),mm(30),.06,.05,DARK,.02));P('mishoe',D(264,0,177.2,shoe()),{zoom:7});
 {const L=k.face(null,'left',0,0,0),loop=()=>{const g=new T.Group,s=rs([[-.33,-.1,.08],[.33,-.1,.08],[.33,.1,.08],[-.33,.1,.08]]);s.holes.push(rs([[-.22,-.035,.03],[.22,-.035,.03],[.22,.035,.03],[-.22,.035,.03]],0,T.Path));const e=k.ext(s,.09,SAT,.015);return e};
  const a=plane([X(137),H(168.5),Z(24.5)],[1,0,0],[0,1,0]),q=loop();q.rotation.x=0;add(a,q,0,-.1,0);P('hookop',q,{zoom:7,n:[0,-.8,.35]});sc.remove(L);
  const b=plane([X(272),H(126.5),Z(-13.5)],[-1,0,0],[0,1,0]),q2=loop();add(b,q2,0,-.13,0);P('hookgrip',q2,{zoom:7,n:[0,-.8,.35]});
  const o=k.face(null,'left',0,0,0),g=new T.Group;g.add(k.rbox(mm(23),mm(11),.08,.17,SAT,.04));add(g,k.ring(.1,.055,.03,DSIL),.2,0,.075);add(g,k.cyl(.055,.006,HOLE),.2,0,.08);add(o,g,sx(791),sy(570),Z(13.6));P('phones',g,{zoom:7});
  const hg=k.group(g,-.38,0,.08),l=new T.Group;hg.add(l);add(l,k.rbox(mm(22),mm(10),.05,.15,RUB,.02),.38,0,0);doors.push(f=>hg.rotation.y=-f*2.2);
  P('tallyrear',add(k.face(null,'left',0,0,0),k.rbox(.3,.05,.02,.02,k.mat('#d8362c',{emissive:'#8a1510',emissiveIntensity:.6}),.005),X(289.5),H(131),Z(13.6)),{zoom:7});
  const SL=(h,o)=>{on(HG,[330,h,0],[-1,0,0],[0,0,-1],o);return o};P('powerlamp',SL(132.5,k.rbox(.05,.14,.02,.02,k.mat('#4fd06a',{emissive:'#1f8a3a',emissiveIntensity:.8}),.005)),{zoom:7,az:.75,el:-.12});SL(127,k.text('I   ▪▪   ⏻',{h:.09}));P('power',SL(119,pill(.46,.24,-1)),{zoom:7,az:.7,el:-.1})}

 /* ===== viewfinder and eyecup ===== */
 const sup=(x,a,h0,h1,p=4)=>({x:X(x),pts:Array.from({length:48},(_,i)=>{const t=i/48*2*A,c=Math.cos(t),s=Math.sin(t),f=q=>Math.sign(q)*Math.abs(q)**(2/p);return[H((h0+h1)/2+(h1-h0)/2*f(s)),Z(a*f(c))]})});
 {const g=new T.Group;sc.add(g);g.add(k.loft([sup(279,14,138,172,6),sup(284,24.6,137,172.4,6),sup(306,24.6,137,172.4,6),sup(311,23.6,137.6,171.8,5),sup(315,23.2,137.8,171,4.4),sup(366,23.2,137,171,4)],BODY));add(g,k.box(.03,mm(28),.02,BLK),X(311),H(154.5),Z(23.9));
  const f=k.face(g,'rear',X(376),H(154),0);add(f,k.rbox(mm(42),mm(31),.05,.42,BLK,.02),0,0,-.05);add(f,k.frame(mm(39),mm(25),.09,.05,.36,SAT),0,0,0);add(f,k.rbox(mm(37),mm(23),.012,.34,DARK,0));add(f,k.rbox(mm(13.6),mm(11),.012,.02,GLOSS,0),0,0,.014);add(f,k.rbox(mm(11.4),mm(8.6),.004,.01,M('#0f2a2c',.15,.4),0),0,0,.028);add(f,k.rbox(mm(6),mm(9),.02,.02,SAT,0),-mm(15),0,.012);P('vf',g,{zoom:11,n:[.75,.1,.6],at:[X(341),H(156),Z(12)]})}
 {const g=new T.Group;sc.add(g);const n=72,xs=[[43,381],[4,382.5],[-11,388],[-21,394],[-29,400],[-35,406],[-41,412],[-46.6,419.7]],xz=z=>{for(let i=0;i<7;i++){const[a,x]=xs[i],[b,y]=xs[i+1];if(z<=a&&z>=b){const t=(a-z)/(a-b);return x+(y-x)*t}}return z>0?381:419.7},R=(fx,az,ah,p,q)=>Array.from({length:n},(_,i)=>{const t=i/n*2*A,c=Math.cos(t),s=Math.sin(t),f=v=>Math.sign(v)*Math.abs(v)**(2/p),z=q+az*f(c);return[X(fx(z)),H(154+ah*f(s)),Z(z)]}),L=[R(()=>363,23.4,17.8,4,0),R(()=>364.5,26.5,19.6,3.6,0),R(()=>373,28,21.8,3.2,0),R(z=>373+(xz(z)-373)*.42,34.5,28,2.4,-.8),R(z=>373+(xz(z)-373)*.8,41.5,34,2.1,-1.5),R(xz,45,36.6,2,-2),R(z=>xz(z)-1.2,43.6,35.2,2,-2),R(z=>373+(xz(z)-373)*.5,33,27,2.2,-1),R(()=>375,21,16.5,3,0)];
  const pos=[],idx=[];L.forEach(r=>r.forEach(p=>pos.push(...p)));for(let r=0;r<L.length-1;r++)for(let i=0;i<n;i++){const a=r*n+i,b=r*n+(i+1)%n;idx.push(a,b,a+n,b,b+n,a+n)}g.add(mesh(pos,idx,RUB));P('eyecup',g,{zoom:12,n:[.8,.1,.6],at:[X(384),H(154),Z(38)]})}
 {const g=new T.Group;g.add(k.rbox(.24,.78,.03,.08,SAT,.01));add(g,k.rbox(.14,.66,.008,.05,HOLE,0),0,0,.03);const w=k.wheel(.32,.12,{m:LEV});w.position.z=-.21;g.add(w);g.userData.turn=w.userData.turn;P('diopter',Q(359,150,-23.3,g),{turn:1,zoom:8})}

 /* ===== playback deck, front microphone, screen ===== */
 const FF=k.face(null,'front',0,0,0),fr=(pts,x0,x1,m,b=.05,par=FF)=>add(par,k.ext(rs(pts.map(([z,h,r])=>[Z(z),H(h),(r||0)/30])),mm(x1-x0),m,b),0,0,-X(x1));
 fr([[-46,152,3],[52,152,3],[52,166.6,2],[-46,166.6,2]],64,114,BODY,.05);fr([[-15,152],[15,152],[15,167],[-15,167]],112,130,BODY,.04);
 D(89,3,166.6,k.rbox(mm(58),mm(48.6),.01,.05,DARK,0));
 {const u=px=>3-(px-365.5)/5.2,v=py=>89+(py-336.5)/5.2,h=166.9,B=(id,x,y,o)=>P(id,D(v(y),u(x),h,o),{press:1,zoom:5}),t=(s,x,y,z=.044)=>D(v(y),u(x),h+.1,k.text(s,{h:z})),r=.07,o3=()=>k.rbox(.24,.15,.04,.07,SAT,.01),b3=s=>{const g=new T.Group;g.add(k.ring(r*1.25,r,.02,BLK));g.add(k.cyl(r*.96,.04,SAT,{top:r*.88}));if(s)add(g,k.text(s,{h:.06}),0,0,.043);return g};
  B('thumb',258,263,o3());B('frev',316,263,b3());B('play',364,263,o3());B('ffwd',412,263,b3());B('lcdbright',473,263,b3());B('status',267,312,b3());B('prev',316,312,b3());B('stop',364,312,b3());B('next',412,312,b3());B('display',473,312,b3());B('menu2',258,431,o3());B('cancel2',416,431,o3());B('duration',473,431,b3());
  t('THUMBNAIL',256,240);t('F REV',314,240);t('PLAY/PAUSE',364,240,.04);t('F FWD',416,240);t('LCD BRIGHT',476,240,.04);t('STATUS',267,289);t('PREV',314,289);t('STOP/CAM',364,289,.04);t('NEXT',412,289);t('DISPLAY',473,289);t('MENU',259,408);t('CANCEL',417,408);t('DURATION\nTC/U-BIT',472,403,.038);t('VOLUME',448,343);D(v(361),u(448),h,k.frame(.57,.33,.012,.01,.03,SAT));
  const w=new T.Group;D(v(366),u(448),h,w);add(w,b3('−'),-.157,0,0);add(w,b3('+'),.157,0,0);P('volume',w,{press:1,zoom:5});
  const a=new T.Group;D(v(391),u(339),h,a);a.scale.set(1.2,1.2,1);a.add(k.ring(.28,.262,.012,SAT));for(let i=0;i<4;i++){const s=new T.Shape,t0=A/2+i*A/2,q=.56,r0=.155,r1=.232;s.absarc(0,0,r1,t0-q,t0+q,false);s.absarc(0,0,r0,t0+q*.8,t0-q*.8,true);s.closePath();a.add(k.ext(s,.035,SAT,.008));const x=k.text('▲',{h:.05});x.rotation.z=i*A/2;add(a,x,Math.cos(t0)*.195,Math.sin(t0)*.195,.045)}a.add(k.ring(.105,.085,.02,BLK));a.add(k.cyl(.081,.04,SAT,{top:.075}));P('arrows',a,{press:1,zoom:5})}
 /* front block with microphone and shoe */
 fr([[-27,148,15],[27,148,15],[27,179.6,15],[-27,179.6,15]],26,62,BODY,.07);fr([[-21,152,5],[22,152,5],[22,174,5],[-21,174,5]],61,65,BODY,.03);
 {const g=new T.Group;add(g,k.rbox(mm(47),mm(19),.03,.24,DARK,.01),0,0,0);for(let i=-11;i<12;i++)for(let j=-4;j<5;j++){const x=i*.064+(j%2)*.032;if(Math.abs(x)+Math.max(0,Math.abs(j)*.064-.06)*.6<.72)add(g,k.cyl(.02,.005,HOLE,{seg:6}),x,j*.064,.03)}P('intmic',add(FF,g,0,H(161),-X(26)),{zoom:8,az:0})}
 P('tally',add(FF,k.rbox(.05,.13,.03,.02,k.mat('#d8362c',{emissive:'#8a1510',emissiveIntensity:.6}),.006),0,H(176.8),-X(26)),{zoom:7,az:0});
 {const s=k.loft([[178.8,16.5],[182,14],[184.6,13.2]].map(([h,w])=>({x:H(h),pts:[[X(44-w*.95),-Z(w)],[X(44+w*.95),-Z(w)],[X(44+w*.95),Z(w)],[X(44-w*.95),Z(w)]]})),BODY);s.rotation.z=A/2;s.scale.y=-1;add(sc,s,0,0,0);P('shoe',D(44,0,184.6,shoe()),{zoom:7})}
 /* hinge and screen, opened to the side and facing the rear */
 fr([[52,151.5,3],[70,154,5],[72,180,6],[56,182.5,3],[52,182.5]],64,114,BODY,.06);{const c=k.cyl(mm(9),mm(36),SAT,{seg:48});add(FF,c,Z(62),H(174.5),-X(107));const z=k.cyl(mm(11.5),mm(3.5),DARK,{seg:48});add(sc,z,X(95),H(167),Z(71))}
 {const g=add(sc,new T.Group,X(95),H(177),Z(75)),W=mm(97),Hh=mm(59),r=k.face(g,'rear',0,0,W/2);add(g,k.box(mm(10),mm(34),.05,DARK),0,-mm(5),0);add(r,k.ext(rs([[-W/2,Hh/2,.12],[W/2,Hh/2,.05],[W/2,-Hh/2,.05],[-W/2,-Hh/2,.12]]),mm(14.5),BODY,.05),0,0,-mm(7.2));add(r,k.rbox(mm(86),mm(53),.012,.03,GLOSS,.002),-mm(1),0,mm(7.4));add(r,k.rbox(mm(77.5),mm(43.6),.004,.01,M('#16181b',.25,.2),0),-mm(1),0,mm(7.4)+.014);P('lcd',g,{zoom:11,n:[1,0,0],at:[mm(8),0,W/2]})}

 /* ===== XLR box, microphone holder, cable holder ===== */
 barm([[-60.8,155.5,3],[-48.6,124,4],[-37,126.5,6],[-3,143],[-3,154],[-46,160]],62,116.5,BODY,.05);barm([[-46,152],[-20,150],[-20,166],[-46,166]],64,114,BODY,.03);
 {const n=[0,-.363,-.932],g=plane([X(89),H(139.8),Z(-54.9)],[-1,0,0],n);add(g,k.rbox(mm(52),mm(31),.03,.14,DARK,.01),0,0,.03);
  const xl=()=>{const q=new T.Group,r=.31;q.add(k.ring(r,r*.88,.06,DSIL));q.add(k.cyl(r*.88,.03,BLK));q.add(k.cyl(r*.68,.05,SAT));for(const[x,y]of[[-.115,0],[.115,0],[0,-.11]])add(q,k.cyl(.034,.006,HOLE,{seg:18}),x,y,.05);add(q,k.rbox(.26,.15,.08,.05,SAT,.02),0,r+.04,0);for(const s of[-1,1])add(q,scr(.07),s*.27,s*-.27,0);return q};
  for(const[i,x]of[['1',-1],['2',1]]){P('xlr'+i,add(g,xl(),x*.433,.0,.06),{zoom:6});add(g,k.text('INPUT'+i,{h:.055}),x*.433,-.44,.065)}}
 {const g=new T.Group;RG.add(g);const C=[-81,182],h0=[-54.7,184.5],R=19.6,r=3.4,d=Math.hypot(26.3,2.5),tl=Math.atan2(2.5,26.3),a=Math.acos((R-r)/d),V=(c,q,t)=>[-Z(c[0])-mm(q)*Math.cos(t+tl),H(c[1])+mm(q)*Math.sin(t+tl)],s=new T.Shape,pts=[];
  /* from the rear the ring is to the right of its hinge */
  for(let i=0;i<=16;i++)pts.push(V(h0,r,-a+i/16*2*a));const q0=[];for(let i=0;i<=48;i++)q0.push(V(C,R,a+i/48*(2*A-2*a)));[...pts,...q0].forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));const hl=new T.Path;Array.from({length:49},(_,i)=>V(C,14.6,i/48*2*A)).reverse().forEach(([x,y],i)=>i?hl.lineTo(x,y):hl.moveTo(x,y));s.holes.push(hl);
  add(g,k.ext(s,mm(41),SAT,.03),0,0,X(73));for(const t of[.8,2.36,3.93,5.5]){const p=V(C,13.4,t);add(g,k.cyl(.075,mm(39),RUB,{seg:12}),p[0],p[1],X(74))}
  const p=V(h0,0,0);add(g,k.cyl(.05,mm(43),DSIL,{seg:16}),p[0],p[1],X(72));const arc=[];for(let i=0;i<=16;i++)arc.push(V(C,19.4,A-.9+i/16*2.2));const back=[];for(let i=0;i<=16;i++)back.push(V(C,21,A+1.3-i/16*2.2));const cs=new T.Shape([...arc,...back].map(([x,y])=>new T.Vector2(x,y)));add(g,k.ext(cs,mm(14),LEV,.02),0,0,X(87));
  barm([[-61,170],[-53,182],[-44,164],[-58,155.5]],76,111,SAT,.03,0,g);P('micholder',g,{zoom:9,n:[1,.3,.4],at:[-Z(-81),H(182),X(116)]})}
 {const g=new T.Group;RG.add(g);barm([[-46,126],[-36,128],[-36,124.5],[-45,121.5]],96,106,SAT,.02,0,g);const cs=new T.Shape,cx=-Z(-41),cy=H(118.2),t0=A*.62,t1=A*2.35;cs.absarc(cx,cy,mm(4.4),t0,t1,false);cs.absarc(cx,cy,mm(3),t1,t0,true);cs.closePath();add(g,k.ext(cs,mm(9),SAT,.01),0,0,X(96.5));P('cablehold',g,{zoom:7,n:[1,-.2,0],at:[-Z(-41),H(118),X(106)]})}

 /* ===== grip ===== */
 const GR=skin([[98,[[-50,16],[-55,12],[-62,11],[-69,16],[-71,42],[-70.5,68],[-67,86],[-59,92],[-51,88],[-53,63]]],[101,[[-46,12],[-54,9.5],[-63,9.5],[-71.5,16],[-73,42],[-72.5,69],[-68.5,89],[-59,94],[-48,92],[-53,63]]],
  [120,[[-42,10],[-52,9],[-64,9.5],[-72,18],[-74,44],[-74,72],[-70,92],[-59,97],[-45,95],[-50.5,63]]],
  [148,[[-40,10],[-50,9],[-63,11],[-71,24],[-75,48],[-77,76],[-73,96],[-60,102],[-43,101],[-46,63]]],
  [172,[[-38,10],[-48,10],[-60,13],[-68,30],[-77,54],[-82,80],[-78,103],[-62,114],[-44,113],[-42,63]]],
  [198,[[-38,14],[-48,14],[-57,20],[-65,42],[-80,57],[-93,72],[-95,94],[-70,117],[-44,116],[-40,66]]],
  [222,[[-38,34],[-48,34],[-56,40],[-64,56],[-86,57],[-100,68],[-104,92],[-74,116.5],[-46,115],[-40,72]]],
  [236,[[-38,54],[-48,54],[-54,58],[-64,63],[-85,62],[-98,68],[-101,90],[-74,108],[-47,106],[-40,76]]]],BODY,96,80);
 const GT=(x,z,o)=>{on(GR,[x,160,z],[0,-1,0],[0,0,-1],o);return o};
 {const g=new T.Group,s=rs([[-.75,0,.05],[-.75,.17,.08],[-.5,.2,.08],[-.15,.07,.3],[.15,.07,.3],[.5,.2,.08],[.75,.17,.08],[.75,0,.05]]),e=k.ext(s,.36,LEV,.04);g.add(k.rbox(.46,1.62,.03,.12,HOLE,0));g.add(k.frame(.5,1.66,.05,.03,.14,SAT));e.rotation.set(A/2,A/2,0);e.position.set(-.18,0,.03);g.add(e);for(const s1 of[-1,1])for(let i=0;i<3;i++)add(g,k.box(.28,.016,.012,BLK),0,s1*(.5+i*.07),.23);GT(181,-63,g);P('gripzoom',g,{zoom:7})}
 {const o=oval(.19,.4);GT(209,-52.5,o);P('asg7',o,{press:1,zoom:7})}{const o=pb(.12);GT(213,-67,o);P('asg8',o,{press:1,zoom:7})}
 GT(136,-57,k.rbox(.62,.9,.01,.1,DARK,0));GT(219,-52.5,k.text('DIRECT\nMENU 7',{h:.05}));GT(222,-67,k.text('FOCUS\nMAG 8',{h:.05}));
 const GB=(z,h,o)=>{on(GR,[285,h,z],[-1,0,0],[0,0,-1],o);return o};
 {const g=new T.Group,r=.17;g.add(k.ring(r*1.5,r*1.05,.05,SAT));g.add(k.cyl(r*.98,.075,SAT,{top:r*.9}));add(g,k.cyl(r*.2,.008,M('#c22a33',.45,.1)),0,0,.075);GB(-62,93,g);P('recgrip',g,{press:1,zoom:7,az:.5,at:[.12,.05,.06]})}
 {const g=stick(.15);for(let i=0;i<4;i++){const t=k.text('▲',{h:.035});t.rotation.z=i*A/2;add(g,t,-Math.sin(i*A/2)*.112,Math.cos(i*A/2)*.112,.055)}GB(-78.5,91,g);P('multig',g,{press:1,zoom:7,az:.75})}
 P('wifi',add(FF,k.rbox(mm(12),mm(52),.012,.12,DARK,0),Z(-62.5),H(48),-X(97.9)),{zoom:8,az:-.9});
 /* belt: a strap from the rear of the grip round the hand to the front, with a wide pad */
 {const strip=(P0,w,th,m,n=60)=>{const c=new T.CatmullRomCurve3(P0.map(p=>new T.Vector3(X(p[0]),H(p[1]),Z(p[2]))),false,'catmullrom',.5),v=new T.Vector3(-.34,.92,-.12).normalize(),pos=[],idx=[];for(let i=0;i<=n;i++){const t=i/n,p=c.getPointAt(t),g=c.getTangentAt(t),u=v.clone().addScaledVector(g,-v.dot(g)).normalize(),o=u.clone().cross(g).normalize(),W=typeof w=='function'?w(t):w;for(const[a,b]of[[-.5,-1],[-.46,1],[.46,1],[.5,-1]]){const q=p.clone().addScaledVector(u,a*mm(W)).addScaledVector(o,b*th/2);pos.push(q.x,q.y,q.z)}}for(let i=0;i<n;i++)for(let j=0;j<4;j++){const a=i*4+j,b=i*4+(j+1)%4;idx.push(a,a+4,b,b,a+4,b+4)}const o=mesh([...pos],[...idx],m);o.geometry=o.geometry.toNonIndexed();o.geometry.computeVertexNormals();return o};
  const path=[[234,66,-97],[238,64,-106],[230,60,-114],[212,53,-119],[190,44,-119],[166,35,-113],[145,27,-101],[129,21,-83],[126,20,-72]],g=new T.Group;g.add(strip(path,24,.05,RUB));g.add(strip([[230,59,-115.5],[213,53,-120.5],[191,44,-120.5],[168,35,-114.5],[151,29,-105.5]],t=>49-6*Math.abs(t-.5)**2*4,.12,RUB));
  const lp=k.rbox(.18,1.0,.16,.05,LEV,.03),pl=plane([X(126),H(20),Z(-73)],[1,0,0],[-.2,0,-1]);lp.rotation.z=-.35;pl.add(lp);g.attach(pl);sc.add(g);P('belt',g,{zoom:10,n:[0,.2,-1],at:[X(190),H(46),Z(-121)]})}

 /* ===== underside. bx, bz: drawing on p. 11 ===== */
 const BU=k.face(null,'bottom',0,0,0),bx=q=>204+(q-914)/4.12,bz=q=>(846-q)/4.12,U=(x,y,h,o)=>add(BU,o,X(bx(x)),Z(bz(y)),-H(h)),bm=v=>v/12.7/30;
 {const g=new T.Group,V=(x,y,o,z=.03)=>add(g,o,bm(x-600),bm(435-y),z);g.add(k.rbox(bm(642),bm(460),.03,.06,SAT,.01));V(406,435,(()=>{const q=thread(.1,.014);q.add(k.rbox(bm(118),bm(116),.012,.06,DARK,0));return q})());V(781,435,(()=>{const q=thread(.155,.014);q.add(k.rbox(bm(176),bm(174),.012,.08,DARK,0));return q})());V(593,435,k.cyl(.055,.006,HOLE));V(593,435,k.ring(.1,.09,.01,BLK));
  for(const[x,y]of[[317,329],[876,329],[317,543],[876,543]])V(x,y,scr(.075));V(409,552,k.cyl(.12,.012,DARK));for(const y of[250,320,550,622])for(const x of[495,690])V(x,y,k.rbox(.4,.09,.006,.02,DARK,0));P('tripod',U(914,846,0,g),{zoom:7,n:[0,0,1]})}
 for(const[x,y]of[[889,744],[790,904],[823,988],[1014,1007]])U(x,y,0,scr(.055));U(829,1015,0,k.rbox(mm(13.6),mm(4.4),.03,.07,RUB,.012));U(1080,840,0,k.rbox(mm(11.6),mm(16),.006,.06,DARK,0));
 build.set=f=>doors.forEach(d=>d(f));
}

const url='https://www.adorama.com/col/productManuals/SOPXWZ190.pdf',img=n=>'https://www.adorama.com/images/xlarge/sopxwz190'+n+'.jpg';
Guide({title:'Sony PXW-Z190',maker:'Sony',intro:'A 4K handheld camcorder with a 25x zoom lens, a viewfinder and two SD card slots. Click any part to see what it does.',example:'gain',
 manual:{name:'PXW-Z190V/PXW-Z190T Operating Instructions (PDF)',url,date:'Sony, 2018, software version 2.0, document 4-740-700-12(1), hosted by the dealer Adorama',note:'The product pictures, hosted by Adorama, were used only to check the shape of the 3D model.'},
 door:{open:'Open the covers',close:'Close the covers',set:f=>build.set?.(f)},
 groups:[{id:'side',n:'Operator\'s side',zoom:7},{id:'lens',n:'Lens',zoom:8},{id:'lcd',n:'Screens and playback',zoom:7},{id:'top',n:'Handle',zoom:7},{id:'mic',n:'Microphones',zoom:7},{id:'grip',n:'Grip',zoom:7},{id:'cards',n:'Cards and power',zoom:7,open:1},{id:'conn',n:'Connectors',zoom:7,open:1},{id:'base',n:'Underside',zoom:8}],
 views:{three:{n:'Overview',az:-38,el:18,d:26,t:[0,0,.6]},side:{n:'Operator\'s side',az:0,el:3,d:24,t:[0,0,0]},front:{n:'Front',az:-90,el:3,d:20,t:[-4,0,.5]},rear:{n:'Rear',az:90,el:4,d:21,t:[4,0,.8]},right:{n:'Grip side',az:180,el:5,d:24,t:[0,0,0]},top:{n:'Top',az:0,el:80,d:26},under:{n:'Underside',az:0,el:-70,d:26}},
 center:[0,0,.4],floor:-3.35,dist:27,controls,build,start:{n:'Pick a control',what:'Drag to turn the camcorder. Click a button, switch or connector to read what it does, or start with the buttons below the model.'},
 tasks:[
 {n:'Make the picture brighter or darker with gain',say:'raise gain, lower gain, less gain, more gain, too dark, noisy, iso, versterking',steps:['Turn full auto mode off, and set Camera > Auto Exposure > AGC to Off.','Move the GAIN switch to L, M or H. From the factory these are 0, 9 and 18 dB, so L is the least gain and H the most.','To change the values, open Camera > Gain in the menu.'],c:['gain','fullauto'],go:G('Gain','Gain<L>'),p:[30,88]},
 {n:'Set the white balance with a white card',say:'awb, colours look wrong, colour temperature, witbalans',steps:['Set WHT BAL to A. Position B is automatic from the factory.','Put white paper in the same light as your subject and zoom in until it fills the screen.','Set the brightness with the iris, by hand.','Press WB SET. The value is stored in memory A.'],c:['whtbal','irisring','wbset'],go:'act:wbset',p:[32,33]},
 {n:'Darken a bright scene with the ND filter',say:'too bright, overexposed, neutral density, te licht',steps:['Set the ND FILTER mode switch to PRESET.','Move the ND FILTER switch from CLEAR to 1, 2 or 3 until the picture is right. From the factory these let through 1/4, 1/16 and 1/64 of the light, so 3 is the darkest.'],c:['ndmode','ndsw'],go:G('ND Filter'),p:31},
 {n:'Let the camcorder set the ND filter',say:'auto nd, automatic exposure, variable nd',steps:['Set the ND FILTER mode switch to VARIABLE.','Set the ND FILTER switch to 1, 2 or 3.','Set Camera > Auto Exposure > Auto ND Filter to On.'],c:['ndmode','ndsw'],go:G('Auto Exposure','Auto ND Filter'),p:[31,89]},
 {n:'Set the iris by hand',say:'aperture, depth of field, diafragma, f-stop',steps:['Turn full auto mode off.','Set the IRIS switch to MAN.','Turn the iris ring. A lower F-number is brighter.'],c:['fullauto','irissw','irisring'],p:30},
 {n:'Focus by hand',say:'manual focus, blurry, not sharp, scherpstellen',steps:['Pull the focus ring back toward the camcorder for full manual focus.','Turn the ring while you watch the screen.','Press ASSIGN 8 on the grip to magnify the picture.'],c:['focus','asg8'],p:[28,29]},
 {n:'Change the shutter speed',say:'motion blur, flicker, sluitertijd',steps:['Turn full auto mode off, and set Camera > Auto Exposure > Auto Shutter to Off.','Set the SHUTTER switch to ON.','Set the speed or angle under Camera > Shutter.'],c:['shutter','menu'],go:G('Shutter','Shutter Speed'),p:[30,31,89]},
 {n:'Format a card',say:'erase card, empty card, wipe, kaart wissen',steps:['Press MENU and choose Media > Format Media.','Choose Media(A) or Media(B), then Execute. This erases everything on the card.'],c:['menu','slota','slotb'],go:G('Format Media'),p:[24,105]},
 {n:'Set the sound level by hand',say:'audio too loud, too quiet, volume, geluid harder zachter',steps:['Turn the AUDIO LEVEL dial of the channel away from AUTO, to a value from 0 to 10. A higher number is louder.'],c:['lev1','lev2'],p:35},
 {n:'Connect a microphone that needs 48 V',say:'phantom power, xlr mic, fantoomvoeding',steps:['Set the CH1 switch to EXT.','Set the INPUT1 switch to MIC+48V.','Put the microphone in the holder and plug its cable into AUDIO INPUT1.'],c:['ch1sw','input1sw','micholder','xlr1'],p:34},
 {n:'Record on two cards at once',say:'backup, simul, dual record, twee kaarten',steps:['Put a card in slot A and slot B.','Set Recording > Simul Rec > Setting to On. It does not work in 3840x2160.','Press a record button.'],c:['slota','slotb','recgrip'],go:G('Simul Rec'),p:[42,43]},
 {n:'Film without shaking',say:'stabilizer, steady, shaky, trillend beeld',steps:['Set Camera > SteadyShot > Setting to Standard, or to Active while you walk.','Set it to Off when the camcorder is on a tripod.'],c:['menu'],go:G('SteadyShot'),p:35}],
 menus:{frame:'menu.html',title:'Screen and menus',intro:'A working copy of the shooting screen and menus, so you can practise before you touch a real one. Turn and press the dial, or choose a page from the list. It has all 93 pages of the setup menu with their choices, and the factory values where Sony gives them.',tabs},
 modelNote:'The manual has no dimension drawing. The shape is measured from Sony\'s square-on product pictures of all sides and set to the size in the manual. The parts on the grip and the underside follow the drawings on pages 7, 9 and 11. No maker logos are shown.',
 unsure:['The width of the grip and the belt. Sony\'s top, front and rear pictures do not agree to the millimetre. The 190 mm width in the manual fits the hood and grip without the belt.','How deep the battery attachment is. Every picture of it has a battery on it.','How the card slot cover looks on the inside.','The contacts inside the connectors and shoes, and the PUSH button on the lens hood.','The place of the diopter dial on the side of the viewfinder. Only two small drawings show it.'],
 gaps:['The manual covers the PXW-Z190V and the PXW-Z190T.',
 'The manual does not draw the setup menu or the status screens. It draws the shooting screen, the thumbnail screen and Clip Properties. The simulator shows the other pages as plain lists with the names and choices from the manual.',
 'Where the manual gives no factory value or step size, the simulator leaves it out.',
 'The PUSH AUTO/HOLD button for focus is printed with a line to HOLD. The manual only explains what happens while you press it.',
 'For the sliding ND filter, page 31 says once to set the mode switch to PRESET. The lines around it, and the switch itself, say VARIABLE. This guide uses VARIABLE.',
 'The manual does not say which way the IN/OUT switch points for each position.',
 'The model shows the LCD screen opened to the side and facing the rear, as on page 11. Sony\'s 190 mm width counts it closed.',
 'A battery, memory cards and the shoulder strap are not on the model.'],
 sources:[['three-quarter front',''],['grip side','_1'],['operator\'s side','_2'],['top','_3'],['front','_4'],['rear','_5'],['three-quarter rear','_6']].map(([n,i])=>({n:'Sony product picture, '+n+' (hosted by Adorama)',url:img(i)}))});
}

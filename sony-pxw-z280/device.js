/* Sony PXW-Z280. Source: PXW-Z280V/Z280T Operating Instructions, Sony. Printed page = PDF page. */
{
/* link to a menu setting by its names, so it keeps working when menus.js is made again */
const G=(t,n)=>{for(const m in MENU)for(const p of MENU[m])if(p.t==t){const i=n?p.i.findIndex(i=>i.n==n):0;if(i<0)throw Error('No item '+n);return t+'|'+i}throw Error('No menu page '+t)};
const AB=n=>G('Assignable Button','<'+n+'>');
const ASG='Choose another job under System > Assignable Button.';
const LEVEL=(c,g,x)=>({id:'lev'+c,n:'AUDIO LEVEL (CH'+c+') dial',label:'CH-'+c,g:'side',what:'Sets the recording level of channel '+c+'.',pos:[['AUTO','The camcorder sets the level'],['0 to 10','You set the level. A higher number is louder']],use:x||undefined,p:[9,38,40],k:'audio volume sound level louder softer',go:G('Audio Input',g)});
const controls=[
/* lens */
{id:'hood',n:'Lens hood',g:'lens',what:'Keeps stray light off the lens. Line up the marks on the hood and the camcorder, then turn the hood until it locks.',use:'Take it off before you fit or remove a 77 mm filter.',p:[9,24]},
{id:'hoodshut',n:'Lens cover',g:'lens',what:'Two flaps in the lens hood that protect the lens.',use:'Open and close them with the lens cover lever.',p:[9,11],k:'lens cap'},
{id:'hoodsw',n:'Lens cover lever',g:'lens',what:'Opens and closes the lens cover.',p:11,k:'lens cap'},
{id:'hoodrel',n:'PUSH button (lens hood release)',label:'PUSH',g:'lens',what:'Hold it down and turn the hood the other way to take the hood off.',p:24},
{id:'focus',n:'Focus ring and Full MF switch',g:'lens',what:'Turn it to focus by hand. Slide it to change how focus works.',pos:[['Pulled back, toward the camcorder','Full MF: only the ring focuses, and the distance marks are a guide'],['Pushed forward, toward the hood','The FOCUS switch decides: automatic or manual']],use:'In Full MF, auto focus and FOCUS PUSH AUTO do not work, and macro is off.',warn:'Do not force the ring at the end of its travel.',p:[11,33],k:'sharp manual focus',go:G('Focus')},
{id:'zoomring',n:'Zoom ring',g:'lens',what:'Zooms by hand when the ZOOM switch under the camcorder is at MANUAL.',spec:[['Focal length','5.6 to 95.2 mm'],['Optical zoom','17x']],warn:'After you turn the power on, wait until the lens has finished starting up before you turn it. Focus will not be right otherwise.',p:[11,33,184]},
{id:'irisring',n:'Iris ring',g:'lens',what:'Sets the iris by hand when the IRIS switch is at MANUAL.',use:'A lower F-number opens the iris and gives a brighter picture. A higher one gives a darker picture.',p:[11,35],k:'aperture exposure brighter darker'},
{id:'steady',n:'STEADY SHOT button',label:'STEADY SHOT',g:'lens',what:'Turns image stabilisation on and off. The screen shows the setting.',use:'Turn it off when the camcorder is on a tripod.',p:[11,40],k:'shaky stabilizer'},
{id:'irissw',n:'IRIS switch',label:'MANUAL / AUTO',g:'lens',what:'Chooses who sets the iris.',pos:[['MANUAL','You, with the iris ring'],['AUTO','The camcorder']],use:'In full auto mode the iris is always automatic.',p:[11,35],k:'aperture exposure'},
{id:'macro',n:'MACRO switch',label:'OFF / ON',g:'lens',what:'Turns macro on for very close subjects.',pos:[['OFF','Normal focus range'],['ON','The focus range includes very close subjects']],use:'It does nothing in Full MF mode.',p:[11,33]},
{id:'focussw',n:'FOCUS switch',label:'MANUAL / AUTO',g:'lens',what:'Chooses auto focus or manual focus.',pos:[['MANUAL','You focus with the ring'],['AUTO','The camcorder focuses']],use:'It only works with the focus ring pushed forward.',p:[11,33],k:'af mf sharp',go:G('Focus')},
{id:'pushaf',n:'FOCUS PUSH AUTO button',label:'PUSH AUTO',g:'lens',what:'Swaps the focus mode for as long as you hold it.',pos:[['In manual focus','Auto focus while you hold it'],['In auto focus','Manual focus while you hold it']],p:[11,33],k:'sharp'},
/* operator's side */
{id:'ndsw',n:'ND FILTER switch',label:'ND FILTER',g:'side',what:'Puts a grey filter in front of the sensor when the scene is too bright.',pos:[['CLEAR','No filter'],['1','Lets through 1/4 of the light (factory value)'],['2','Lets through 1/16 (factory value)'],['3','Lets through 1/64, the darkest (factory value)']],use:'These values work with the mode switch at PRESET. At VARIABLE, positions 1, 2 and 3 all do the same.',p:[9,36],k:'neutral density darker too bright',go:G('ND Filter'),try:[['Next position','nd']]},
{id:'ndmode',n:'ND FILTER mode switch',label:'PRESET / VARIABLE',g:'side',what:'Chooses fixed ND steps or a sliding ND value.',pos:[['PRESET','Three fixed steps, set in the menu'],['VARIABLE','Any value from 1/4 to 1/128, with the ND control dial or automatically']],p:[9,36],k:'neutral density',go:G('Auto Exposure','Auto ND Filter'),try:[['Switch it','ndmode']]},
{id:'nddial',n:'ND control dial',g:'side',what:'Sets the strength of the ND filter, from 1/4 to 1/128.',use:'It works with the mode switch at VARIABLE and the ND FILTER switch at 1, 2 or 3.',p:[9,36],k:'neutral density darker'},
{id:'asg6',n:'ASSIGN 6 button',label:'6',g:'side',what:'A button you can give a job. From the factory it does nothing.',use:ASG,p:[9,44],go:AB(6)},
{id:'fullauto',n:'FULL AUTO button',label:'FULL AUTO',g:'side',what:'Makes everything automatic: ND filter, iris, gain, shutter and white balance. The light in the button is on when it is active.',use:'To block the button, set System > Switch Hold Setting > FULL AUTO Button to Hold(On).',p:[9,31],k:'exposure automatic',try:[['Press it','full']],go:G('Switch Hold Setting')},
{id:'asg1',n:'ASSIGN 1 / ZEBRA button',label:'ZEBRA 1',g:'side',what:'Shows stripes on the bright parts of the picture. They are not recorded.',use:ASG,p:[9,44],k:'exposure too bright',try:[['Press it','zebra']],go:AB(1)},
{id:'asg2',n:'ASSIGN 2 / PEAKING button',label:'PEAKING 2',g:'side',what:'Colours the edges of what is in focus. It is not recorded.',use:ASG,p:[9,44],k:'sharp focus',try:[['Press it','peaking']],go:AB(2)},
{id:'asg3',n:'ASSIGN 3 / VIDEO SIGNAL MONITOR button',label:'VIDEO SIGNAL MONITOR 3',g:'side',what:'Shows a waveform, vectorscope or histogram on the screen.',use:ASG,p:[9,44],k:'exposure waveform histogram',try:[['Press it','vsm']],go:AB(3)},
{id:'asg4',n:'ASSIGN 4 / ONLINE button',label:'ONLINE 4',g:'side',what:'Turns network client mode on and off, to work with a connection manager over the network.',use:ASG,p:[9,44,64],k:'streaming live',try:[['Press it','ncm']],go:AB(4)},
{id:'asg5',n:'ASSIGN 5 button',label:'5',g:'side',what:'A button you can give a job. From the factory it does nothing.',use:ASG,p:[9,44],go:AB(5)},
{id:'shutter',n:'SHUTTER switch',label:'SHUTTER OFF / ON',g:'side',what:'Turns the fixed shutter speed on.',pos:[['OFF','The shutter matches the frame rate'],['ON','The shutter uses the speed or angle from the menu']],use:'It has no effect while auto shutter or full auto mode is on.',p:[9,35],k:'motion blur flicker speed angle',try:[['Switch it','shutter']],go:G('Shutter')},
{id:'input1sw',n:'INPUT1 switch',label:'LINE / MIC / MIC+48V',g:'side',what:'Tells the camcorder what is on the AUDIO INPUT1 connector.',pos:[['LINE','A mixer or other line signal. Also use this when nothing is plugged in and you hear noise'],['MIC','A microphone that needs no power'],['MIC+48V','A microphone that needs 48 V phantom power']],warn:'48 V can damage equipment that is not made for it. Check the switch before you plug in.',p:[9,38,39],k:'phantom power audio',go:G('Audio Input','INPUT1 MIC Reference')},
{id:'input2sw',n:'INPUT2 switch',label:'LINE / MIC / MIC+48V',g:'side',what:'Tells the camcorder what is on the AUDIO INPUT2 connector. The positions are the same as on the INPUT1 switch.',warn:'48 V can damage equipment that is not made for it. Check the switch before you plug in.',p:[9,38,39],k:'phantom power audio',go:G('Audio Input','INPUT2 MIC Reference')},
{id:'ch1sw',n:'CH1 (INT/EXT/MI SHOE) switch',label:'INT / EXT / MI SHOE',g:'side',what:'Chooses the sound for channel 1.',pos:[['INT','The internal microphone'],['EXT','The AUDIO INPUT1 connector'],['MI SHOE','A microphone on the multi interface shoe']],p:[9,38,39],k:'audio source microphone'},
{id:'ch2sw',n:'CH2 (INT/EXT/MI SHOE) switch',label:'INT / EXT / MI SHOE',g:'side',what:'Chooses the sound for channel 2.',pos:[['INT','The internal microphone'],['EXT','AUDIO INPUT1 or AUDIO INPUT2, as set in the menu. The factory choice is INPUT1'],['MI SHOE','A microphone on the multi interface shoe']],p:[9,38,39,112],k:'audio source microphone',go:G('Audio Input','CH2 EXT Input Select')},
LEVEL(1,'CH1&2 AGC Mode','With the internal microphone on channels 1 and 2, this dial sets both.'),LEVEL(3,'CH3 Input Select','With the internal microphone on channels 3 and 4, this dial sets both.'),LEVEL(2,'CH1&2 AGC Mode'),LEVEL(4,'CH4 Input Select'),
{id:'asg9',n:'ASSIGN 9 button',label:'9',g:'side',what:'A button you can give a job. From the factory it does nothing.',use:ASG,p:[11,44],go:AB(9)},
{id:'asg10',n:'ASSIGN 10 / IRIS PUSH AUTO button',label:'10',g:'side',what:'Sets the iris automatically for as long as you hold it. Useful in manual iris mode.',use:ASG,p:[11,35,44],k:'aperture exposure',go:AB(10)},
{id:'gain',n:'GAIN switch',label:'L / M / H',g:'side',what:'Makes the picture brighter electronically. More gain also gives more noise.',pos:[['L','Least gain: 0 dB from the factory'],['M','9 dB from the factory'],['H','Most gain: 18 dB from the factory']],use:'It has no effect while automatic gain (AGC) or full auto mode is on.',p:[11,35,102],k:'dark brighter exposure iso',go:G('Gain','Gain<L>'),try:[['Next position','gain']]},
{id:'whtbal',n:'WHT BAL switch',label:'B / A / PRESET',g:'side',what:'Chooses the white balance.',pos:[['B','Automatic (ATW) from the factory. You can change it to memory B'],['A','Memory A'],['PRESET','A fixed value: 3200K from the factory']],p:[11,37,106],k:'colour temperature awb',go:G('White'),try:[['Next position','wbal']]},
{id:'menu',n:'MENU button',label:'MENU',g:'side',what:'Opens and closes the setup menu. It has a small raised bar, so you can find it by touch.',p:[11,97],k:'settings',try:[['Press it','menu']]},
{id:'dial',n:'SEL/SET dial',label:'SEL/SET',g:'side',what:'Turn it to move the cursor or change a value. Press it to choose.',p:[11,97],k:'jog menu wheel',go:'act:open'},
{id:'cancel',n:'CANCEL/BACK button',label:'CANCEL/BACK',g:'side',what:'Goes back one step in the menu.',p:[11,97]},
{id:'inletside',n:'Air inlet, side',g:'side',what:'Takes in air to cool the camcorder.',warn:'Do not cover it.',p:12},
{id:'wbset',n:'WB SET button',g:'side',what:'Measures the white in the picture and stores the white balance in memory A or B.',use:'Set WHT BAL to A or B first. The button is on the front of the body, beside the lens.',p:[9,37,38],k:'awb white card',try:[['Press it','wbset']]},
/* handle */
{id:'shoe',n:'Multi interface shoe, front',g:'top',what:'Holds and connects Sony accessories, such as a wireless microphone receiver.',use:'Two microphones cannot work on both shoes at the same time. The one you connect first is used.',warn:'Do not use accessories with a screw. They can damage the shoe.',p:[8,39],k:'mi shoe wireless mic'},
{id:'mishoe',n:'Multi interface shoe, rear',g:'top',what:'A second shoe that holds and connects Sony accessories.',warn:'Do not use accessories with a screw. They can damage the shoe.',p:[8,39],k:'mi shoe wireless mic'},
{id:'rechandle',n:'Record button and HOLD lever, handle',g:'top',what:'Starts recording and stops it.',pos:[['HOLD','The button is locked, so you cannot press it by accident']],use:'With simultaneous recording, this button can control one card and the record button on the grip the other.',p:[10,31,119],k:'record start stop',try:[['Press it','rec']],go:G('Simul Rec','Rec Button Set')},
{id:'handlezoom',n:'Handle zoom lever',g:'top',what:'Zooms with the motor. From the factory, pressing further zooms faster.',p:[10,32],go:G('Handle Zoom')},
{id:'gps',n:'GPS antenna',g:'top',what:'Receives GPS, to store where you recorded. It sits inside the handle, behind the zoom lever.',p:[8,51],go:G('GPS')},
{id:'hookop',n:'Hook for shoulder strap, operator\'s side',g:'top',what:'The front hook for the shoulder strap.',p:11},
{id:'hookgrip',n:'Hook for shoulder strap, grip side',g:'top',what:'The rear hook for the shoulder strap.',p:[8,11]},
{id:'power',n:'ON/STANDBY switch',label:'I / ⏻',g:'top',what:'Turns the camcorder on and off (standby).',pos:[['I','On'],['⏻','Standby']],use:'It still uses a little power in standby. Take the battery off if you will not use it for a long time.',warn:'Wait until the power lamp is off before you take the battery off or unplug the adapter.',p:[10,23]},
{id:'powerlamp',n:'Power lamp',g:'top',what:'Is lit while the camcorder is on. It goes out when the camcorder has fully switched off.',p:[10,23]},
{id:'tallyrear',n:'Recording/tally lamp, rear',g:'top',what:'Lights while you record. It flashes when the card or battery is nearly empty.',p:11,go:G('Tally','Rear')},
{id:'phones',n:'Headphone jack',g:'top',what:'Takes headphones, to hear the sound you record or play.',spec:[['Connector','Stereo mini jack']],use:'It is behind a cover. The built-in speaker is silent while you shoot, and when headphones are connected.',p:[11,34,83,185],k:'audio monitor',go:G('Audio Output','Monitor CH')},
/* screens and playback */
{id:'lcd',n:'LCD screen',g:'lcd',what:'Shows the picture, the information and the menus.',spec:[['Size','3.5 inch (8.8 cm)'],['Dots','About 1.56 million']],use:'Open it 180 degrees, then turn it to the best angle. It can face forward, for filming yourself. The recording stays normal.',p:[12,25,185],k:'monitor display',go:G('LCD Setting','Brightness')},
{id:'thumb',n:'THUMBNAIL button',label:'THUMBNAIL',g:'lcd',what:'Shows your clips as small pictures. Press it again to go back to the camera.',p:[12,82],k:'playback clips',try:[['Press it','thumb']]},
{id:'frev',n:'F REV button',label:'F REV',g:'lcd',what:'Plays backwards fast. Press PLAY/PAUSE to go back to normal speed.',p:[12,83],k:'rewind'},
{id:'play',n:'PLAY/PAUSE button',label:'PLAY/PAUSE',g:'lcd',what:'Starts playback, pauses it and goes on.',p:[12,83]},
{id:'ffwd',n:'F FWD button',label:'F FWD',g:'lcd',what:'Plays forwards fast. Press PLAY/PAUSE to go back to normal speed.',p:[12,83]},
{id:'lcdbright',n:'LCD BRIGHT button',label:'LCD BRIGHT',g:'lcd',what:'Switches the brightness of the backlight of the LCD screen.',p:[12,25]},
{id:'status',n:'STATUS CHECK button',label:'STATUS',g:'lcd',what:'Shows the status screens, where you can check the settings.',use:'Turn the SEL/SET dial for the next screen.',p:[12,16],try:[['Press it','status']]},
{id:'prev',n:'PREV button',label:'PREV',g:'lcd',what:'Goes to the start of the clip or to the clip before.',use:'Hold F REV and press PREV to go to the first clip.',p:[12,83]},
{id:'stop',n:'STOP button',label:'STOP/CAM',g:'lcd',what:'Stops playback.',p:[12,83]},
{id:'next',n:'NEXT button',label:'NEXT',g:'lcd',what:'Goes to the next clip.',use:'Hold F FWD and press NEXT to go to the last clip.',p:[12,83]},
{id:'display',n:'DISPLAY button',label:'DISPLAY',g:'lcd',what:'Shows or hides the information on the screen.',p:[12,13],try:[['Press it','display']],go:G('Display On/Off')},
{id:'arrows',n:'Arrow and SET buttons',g:'lcd',what:'The arrows move the cursor in menus. SET in the middle chooses.',p:[12,97],k:'menu'},
{id:'menu2',n:'MENU button, under the LCD screen',label:'MENU',g:'lcd',what:'Opens and closes the setup menu, like the MENU button on the side.',p:[12,97],try:[['Press it','menu']]},
{id:'cancel2',n:'CANCEL button',label:'CANCEL',g:'lcd',what:'Goes back one step in the menu.',p:[12,97]},
{id:'volume',n:'VOLUME buttons',label:'VOLUME',g:'lcd',what:'Set the volume of the headphones and the built-in speaker.',p:[12,34],k:'audio sound loud'},
{id:'duration',n:'DURATION/TC/U-BIT button',label:'DURATION TC/U-BIT',g:'lcd',what:'Switches the time on the screen: timecode, user bits or recording time.',p:[12,40],go:G('Users Bit')},
{id:'vf',n:'Viewfinder',g:'lcd',what:'Shows the same picture and information as the LCD screen, for your eye.',spec:[['Size','0.5 inch (1.3 cm)'],['Dots','About 2.36 million']],use:'Close the LCD screen when you use it.',warn:'Do not leave it in direct sunlight.',p:[12,25,145,185],go:G('VF Setting','Brightness')},
{id:'diopter',n:'Diopter adjustment dial',g:'lcd',what:'Makes the viewfinder sharp for your eye. Move it until you see the screen clearly.',p:[10,25],k:'glasses focus'},
{id:'eyecup',n:'Large eyecup',g:'lcd',what:'Keeps light out while you look in the viewfinder. Stretch it a little and fit it over the groove.',p:[12,24]},
/* sound and microphones */
{id:'intmic',n:'Internal microphone',g:'mic',what:'The built-in microphone.',use:'Set the CH1 and CH2 switches to INT to record it on channels 1 and 2.',p:[9,38],k:'mic audio sound',go:G('Audio Input','Internal MIC Level')},
{id:'tally',n:'Recording/tally lamp, front',g:'mic',what:'Lights while you record. It flashes when the card or battery is nearly empty.',p:9,go:G('Tally','Front')},
{id:'micholder',n:'Microphone holder and clamper',g:'mic',what:'Holds an external microphone. Pull the clamper up to open the holder, put the microphone in and close it.',p:[8,39]},
{id:'xlr1',n:'AUDIO INPUT1 connector',g:'mic',what:'Takes a microphone or other sound equipment.',spec:[['Connector','XLR 3-pin, female']],use:'For a stereo microphone, plug the left channel in here.',p:[10,38,39,184],k:'xlr mic audio sound'},
{id:'xlr2',n:'AUDIO INPUT2 connector',g:'mic',what:'Takes a second microphone or other sound equipment.',spec:[['Connector','XLR 3-pin, female']],use:'For a stereo microphone, plug the right channel in here. To record this connector on channel 2, set CH2 EXT Input Select to INPUT2.',p:[10,38,39,184],k:'xlr mic audio sound',go:G('Audio Input','CH2 EXT Input Select')},
{id:'cablehold',n:'Cable holder',g:'mic',what:'Keeps a microphone cable in place.',p:10},
/* grip */
{id:'gripzoom',n:'Power zoom lever',g:'grip',what:'Zooms with the motor. Press further to zoom faster.',pos:[['W','Wide view: zooms out'],['T','Close view: zooms in']],use:'Set the ZOOM switch under the camcorder to SERVO.',p:[8,32]},
{id:'asg7',n:'ASSIGN 7 / DIRECT MENU button',g:'grip',what:'Opens the direct menu, where you change the values you see on the screen. Press it again to leave.',use:'It does not work in full auto mode. '+ASG,p:[8,41,44],go:AB(7)},
{id:'asg8',n:'ASSIGN 8 / FOCUS MAG button',g:'grip',what:'Magnifies the picture on the screen for focusing. In QFHD it switches between 4 and 8 times, in other formats it is 2 times. The recording does not change.',use:ASG,p:[8,34,44],k:'sharp',go:AB(8)},
{id:'recgrip',n:'Record button, grip',g:'grip',what:'Starts recording and stops it.',p:[10,31],k:'record start stop',try:[['Press it','rec']]},
{id:'multig',n:'Multi selector, grip',g:'grip',what:'A small button for menus. Push it up, down, left or right, and press it to choose.',use:'In the magnified view it moves the enlarged area.',p:[10,34,97],k:'joystick'},
{id:'belt',n:'Grip belt',g:'grip',what:'Holds your hand against the grip.',p:10},
{id:'wifi',n:'Wi-Fi antenna',g:'grip',what:'Connects to a phone, tablet, computer or router. It is inside the front of the grip.',p:[8,58],k:'wireless lan',go:G('Wireless LAN')},
{id:'nfc',n:'N mark',g:'grip',what:'Hold a phone with NFC here to connect it over Wi-Fi.',use:'First turn on Network > Wireless LAN > NFC.',p:[8,58],k:'nfc phone',go:G('Wireless LAN')},
{id:'inletgrip',n:'Air inlet, grip side',g:'grip',what:'Takes in air to cool the camcorder.',warn:'Do not cover it.',p:10},
{id:'outlet',n:'Air outlet',g:'grip',what:'Lets warm air out.',warn:'Do not cover it. The area around it can get hot.',p:10},
/* cards and power */
{id:'slotsel',n:'SLOT SELECT button',label:'SLOT SELECT',g:'cards',what:'Switches between card A and card B when both are in.',use:'It does not work during playback.',p:[11,26],k:'memory card'},
{id:'carddoor',n:'Card slot cover',g:'cards',what:'Covers the two card slots.',p:26},
{id:'slota',n:'SxS card slot A',label:'A',g:'cards',what:'Takes an SxS memory card. Put it in with the SxS label facing right.',use:'For 3840x2160 in XAVC-I, use SxS PRO+ cards. An XQD card fits with the optional QDA-EX1 adapter.',p:[11,26,28],k:'memory card',go:G('Format Media','Media(A)')},
{id:'slotb',n:'SxS card slot B',label:'B',g:'cards',what:'Takes a second SxS card. Recording moves to it by itself when card A is full.',p:[11,26,31],k:'memory card relay backup',go:G('Format Media','Media(B)')},
{id:'acca',n:'Access lamp A',g:'cards',what:'Shows what card A is doing.',pos:[['Red','In use. Do not take the card out or turn off'],['Green','Ready']],p:[11,26]},
{id:'accb',n:'Access lamp B',g:'cards',what:'Shows what card B is doing, in the same colours as lamp A.',p:[11,26]},
{id:'ejecta',n:'EJECT button A',g:'cards',what:'Press it and the button pops out. Press it again to take the card out.',warn:'Pressing it during recording stops the recording.',p:[11,26]},
{id:'ejectb',n:'EJECT button B',g:'cards',what:'Press it and the button pops out. Press it again to take the card out.',warn:'Pressing it during recording stops the recording.',p:[11,26]},
{id:'battery',n:'Battery attachment',g:'cards',what:'Push the battery in as far as it goes, then slide it down until it locks.',spec:[['Batteries','BP-U series. A BP-U35 is supplied'],['Time with a BP-U35','About 1 hour 20 minutes, recording with the viewfinder']],use:'For a phone modem, use a BP-U60, BP-U60T or BP-U90.',p:[10,22,182],go:G('Battery Alarm')},
{id:'battrel',n:'BATT RELEASE button',label:'BATT RELEASE',g:'cards',what:'Hold it down, slide the battery up and pull it out.',p:[10,22]},
{id:'dcin',n:'DC IN connector',g:'cards',what:'Takes the AC adapter. The adapter goes first, also when a battery is attached. It does not charge the battery on the camcorder.',spec:[['Voltage','12 V DC']],p:[11,22,23,185],k:'mains power supply charger',go:G('DC Voltage Alarm')},
/* connectors */
{id:'usbdev',n:'Multi/Micro USB connector',g:'conn',what:'Connects a computer, to copy clips. The memory cards appear as drives.',use:'It can also send two channels of sound through the VMC-15MR2 cable.',p:[10,89,92],k:'computer copy clips'},
{id:'usb3',n:'USB3.0 (HOST) connector',g:'conn',what:'Takes a hard disk or USB stick, to copy clips to. It also takes a phone or modem, for internet.',spec:[['Connector','Type A']],p:[10,63,92,185],k:'disk copy backup modem',go:G('USB')},
{id:'usb2',n:'USB2.0 (HOST) connector',g:'conn',what:'Takes a phone or modem, for internet. It also takes the CBK-DL1 USB hub for two modems.',spec:[['Connector','Type A']],use:'It is under the cover on top. Turn the camcorder off before you connect or remove a modem or phone.',p:[10,63,185],k:'modem phone 4g',go:G('Modem')},
{id:'util',n:'UTILITY SD/MS slot',g:'conn',what:'Takes an SD card, for small proxy copies, for saving and loading settings, and for updates.',p:[10,55],k:'memory card proxy',go:G('Proxy Rec')},
{id:'utillamp',n:'UTILITY SD/MS access lamp',g:'conn',what:'Shows that the card in the UTILITY slot is in use.',p:[10,55]},
{id:'hdmi',n:'HDMI OUT connector',g:'conn',what:'Sends the picture to a monitor or recorder.',spec:[['Connector','Type A']],p:[10,89,185],go:G('Output On/Off','HDMI')},
{id:'sdi',n:'SDI OUT connector',g:'conn',what:'Sends picture and sound over one 75-ohm coaxial cable.',spec:[['Connector','BNC'],['Signal','12G, 3G, HD or SD']],p:[10,89,185],go:G('Output On/Off','SDI')},
{id:'tc',n:'TC IN/OUT connector',g:'conn',what:'Takes timecode from other equipment, or sends the timecode of this camcorder.',spec:[['Connector','BNC'],['Input','0.5 V to 18 V'],['Output','1.0 V, 75 ohm']],use:'The IN/OUT switch chooses the direction.',p:[10,90,91,185],k:'time code sync',go:G('Timecode')},
{id:'ref',n:'GENLOCK IN/VIDEO OUT connector',g:'conn',what:'Takes a reference signal, to keep several cameras in step, or sends a picture to a monitor.',spec:[['Connector','BNC'],['Input','1.0 V, 75 ohm']],use:'The IN/OUT switch chooses the direction.',p:[10,89,90,185],k:'sync genlock',go:G('Output Format','VIDEO')},
{id:'inout',n:'IN/OUT switch',label:'IN / OUT',g:'conn',what:'Chooses between input and output for the shared connectors.',pos:[['IN','They take signals from other equipment'],['OUT','They send signals out']],p:[10,91],k:'genlock timecode sync'},
{id:'lan',n:'Wired LAN connector',g:'conn',what:'Takes a network cable.',spec:[['Connector','RJ-45'],['Speed','1000BASE-T, 100BASE-T or 10BASE-T']],p:[10,185],k:'ethernet network internet',go:G('Wired LAN')},
{id:'remote',n:'REMOTE connector',g:'conn',what:'Takes a remote control, such as the RM-30BP, for recording and other functions.',spec:[['Connector','2.5 mm stereo jack']],p:[10,89,185]},
{id:'clamper',n:'Cable clamper',g:'conn',what:'Holds a cable, so it cannot be pulled out.',warn:'Do not use it for anything else.',p:10},
{id:'connlids',n:'Connector covers',g:'conn',what:'Rubber covers over the connectors. The button under the model opens them.',p:10},
/* base */
{id:'servo',n:'ZOOM switch',label:'SERVO / MANUAL',g:'base',what:'Chooses how you zoom.',pos:[['SERVO','With a zoom lever and the motor'],['MANUAL','With the zoom ring']],p:[8,32,33]},
{id:'tripod',n:'Tripod screw holes',g:'base',what:'Fix the camcorder on a tripod.',spec:[['Threads','1/4-20 UNC and 3/8-16 UNC'],['Screw length','5.5 mm at most']],p:12}
];
const how=(n,what,p,x={})=>({n,what,p,...x}),W=(n,what,p=175)=>({n,what,p});
const tabs=[
{n:'How to',items:[
 how('Start using the camcorder','Fit a battery or the AC adapter, put in a card and set the switch to ON. Press a record button to start, and press it again to stop.',31,{go:'act:rec'}),
 how('Open the menu','Press MENU. Turn the SEL/SET dial and press it to choose. CANCEL/BACK goes back.',97,{go:'act:menu'}),
 how('Change what you see on the screen','Press ASSIGN 7 for the direct menu. Choose a value with the SEL/SET dial and press. Choose the new value and press again. It closes after 3 seconds.',41),
 how('Choose the recording format','Open System > Rec Format. Set File System and Frequency first, then Codec and Video Format. The camcorder restarts after the first two.',[34,134],{go:G('Rec Format')}),
 how('Format a card','Choose Media > Format Media, then card A or B, then Execute twice. This erases everything on the card.',[26,27],{go:G('Format Media')}),
 how('Record on two cards at the same time','Turn on Recording > Simul Rec.',119,{go:G('Simul Rec')}),
 how('Go on recording when a card is full','Put a card in both slots. Recording moves to the second card by itself. Swap the full card when its access lamp is off.',31),
 how('Let the camcorder focus on faces','Push the focus ring forward and set FOCUS to AUTO. Face Priority AF is on from the factory. To follow one person, move the orange line to their face and press SET.',[41,42],{go:G('Focus')}),
 how('Correct the lens if zooming loses focus','Put a chart 3 m away and follow the preparation steps in the manual. Then run Camera > Auto FB Adjust, and do not touch the camcorder until it is done.',[50,51],{go:G('Auto FB Adjust'),k:'back focus flange'}),
 how('Record slow or fast motion','Turn on Recording > S&Q Motion and choose the frame rate. No sound is recorded.',[40,47],{go:G('S&Q Motion')}),
 how('Record the seconds before you press REC','Turn on Recording > Picture Cache Rec.',46,{go:G('Picture Cache Rec')}),
 how('Record one frame at a time for a time lapse','Turn on Recording > Interval Rec and set Number of Frames and Interval Time. No sound is recorded.',45,{go:G('Interval Rec')}),
 how('Watch the last recording','Give Rec Review to an assignable button. Press that button when you are not recording.',43,{go:G('Rec Review')}),
 how('Copy clips to a hard disk','Connect the disk to the USB3.0 connector. Choose the folder under Media > USB > Select Folder, then Copy to USB.',[92,93],{go:G('USB')}),
 how('Copy clips to a computer','Connect the Multi/Micro USB connector to the computer, turn the camcorder on and choose Execute. Do not unplug while the access lamp is red.',92),
 how('Keep several cameras in step','Set the IN/OUT switch to IN and connect the reference signal to GENLOCK IN.',[90,91]),
 how('Connect a phone with one touch','Turn on Network > Wireless LAN > NFC. Hold the phone against the N mark.',58,{go:G('Wireless LAN')})]},
{n:'Warnings',what:'Messages on the screen. Many also make the tally lamp flash and sound a tone.',p:175,items:[
 W('E and an error code','Something is wrong and recording stops. Turn the camcorder off and check the cables, connected equipment and cards. If it returns, contact Sony service.'),
 W('Battery Near End','The battery is getting low. Charge it soon.'),W('Battery End','The battery is empty and you cannot record. Change it.'),W('Temperature High','Turn the camcorder off and let it cool down.'),
 W('Voltage Low','The voltage on DC IN is low. Check the power supply.'),W('Insufficient Voltage','The voltage on DC IN is too low to record. Use another power source.'),W('Media Near Full','Card space is getting low. Change the card soon.'),W('Media Full','The card is full. Change it now.'),
 W('Clips Near Full','Only a few more clips fit on the card.',176),W('Clips Full','The card holds the largest number of clips it can. Change it now.',176),W('Last Clip Recording','No more clips fit after this one. Get another card ready.',176),W('Transfer Jobs Near Full','The list of file transfers is nearly full.',176),W('Transfer Jobs Full','No more file transfers fit in the list. Delete the ones you do not need.',176),
 W('Battery Error','There is a fault in the battery. Use another one.',176),W('Unknown Media','The card is partitioned or holds too many clips. Use another one.',176),W('Unsupported File System','The card is not formatted, or uses another file system. Format it or use another card.',176),W('Needs to be Restored','Something went wrong on the card. Let the camcorder restore it.',176),
 W('Media Error','The card may be damaged. If you can still play it, make a copy, then use another card.',176),W('Recording Halted, Playback Halted','An error on the card stopped it. If it happens again, change the card.',177),W('Media Reached Rewriting Limit','The card is worn out. Copy what is on it and change it now.',177),W('Accessing the memory card failed','You may not be able to use the UTILITY slot while you record XAVC-I 3840x2160 at 59.94P or 50P. Try again after recording.',177),W('Authentication Failed','The network did not accept the password. Check it.',177),W('An IP address conflict has occurred','Two network connections use the same address. Change one of them, or change the router.',177),W('Cannot Proceed','Another setting blocks what you want to do. The message names it on the next lines.',178)]},
{n:'Problems',what:'What Sony says to check first.',p:172,items:[
 how('It does not turn on','Fit a full battery, or connect the AC adapter.',172),
 how('It turns off by itself','Use a full battery.',172),
 how('The battery is empty very quickly','It may be cold or not fully charged. If it goes on after a full charge, the battery is worn out.',172),
 how('It does not start recording','The card may be locked, full or need restoring.',172),
 how('There is no sound','An AUDIO LEVEL dial may be at its lowest.',172),how('The sound is distorted','The level is too high. Turn the AUDIO LEVEL dial down.',172),how('The sound has a lot of noise','The level is too low. Turn the AUDIO LEVEL dial up. For an external microphone, also check the MIC Reference in the Audio menu.',172,{go:G('Audio Input','INPUT1 MIC Reference')}),
 how('A clip does not show or play','The thumbnail screen only shows clips in the recording format you use now. Clips from another device, or with changed names, may not play.',[82,172]),
 how('The computer does not see the camcorder','Unplug the USB cable and plug it in again. If that does not help, restart the computer.',173),
 how('The ND filter is stuck','There is a screw hole under a cap on the bottom. The manual explains how to turn the filter back to CLEAR by hand. Have the camcorder repaired after that.',174)]},
...Object.entries({Camera:'Settings for shooting.',Paint:'The look of the picture.',Audio:'Sound in and out.',Video:'Video outputs.','LCD/VF':'What the screens show.','TC/UB':'Timecode and user bits.',Recording:'Special ways to record.',Thumbnail:'Work with recorded clips.',Media:'Cards, copying and clip names.',File:'Save and load settings.',Network:'Wired, wireless, streaming and file transfer.',System:'Format, buttons, clock and reset.'}).map(([m,w])=>({n:m,what:w,p:MENU[m][0].p,items:MENU[m].map(g=>({n:g.t,at:m+' menu',what:g.w,p:g.p,go:g.t+'|0',opts:g.i.slice(0,24).map(i=>{const o=i.o&&i.o.length>12?i.o.length+' choices'+(i.d>=0?', '+i.o[i.d]+' (factory)':''):optText(i);return i.n+(o?': '+o:'')}).join('. ')}))}))];
/* ---------- model. Scale: 1 unit = 30 mm. Real size 178.4 x 202.0 x 426.3 mm (manual p. 182), from the front of the hood to the end of the eyecup.
   The manual has no dimension drawing, so the shape is measured from Sony's product pictures and set to that size.
   sm, sh: side picture. fz, fh: front picture. rz, rh: rear drawing on p. 10. X, H and Z turn millimetres into model units. ---------- */
const A=Math.PI,mm=m=>m/30,X=m=>(m-205)/30,H=m=>m/30-3.3,Z=m=>m/30,sm=q=>q/2.158,sx=q=>X(sm(q)),sh=q=>(688-q)/2.158,sy=q=>H(sh(q));
const fz=q=>(q-547)/5.07,fh=q=>63.7+(632-q)/5.07,rz=q=>-24-(q-708)/14.2,rh=q=>111-(q-135)/14.2;
function build(k){
 const T=k.T,add=k.put,P=k.part,sc=k.scene,M=(c,r,m=.1,o={})=>k.mat(c,{roughness:r,metalness:m,...o});
 const BODY=M('#1b1c1e',.62),DARK=M('#121315',.7),SAT=M('#26282b',.46,.25),RUB=M('#141516',.92,0),BLK=M('#08090a',.6),HOLE=M('#020203',.95,0),LEV=M('#3c3f42',.45,.25),SIL=M('#b3b4b0',.32,.85),DSIL=M('#6d7070',.4,.8),GOLD=M('#d6b257',.3,.9),WHT=M('#e4e6e4',.6,0),ORG=M('#d9782a',.5,.1),GLOSS=M('#0c0d0f',.28,.3);
 const YEL='#e0b03a';
 const rs=(pts,r0=0,C=T.Shape)=>{/* holes run counterclockwise, or their walls face the wrong way */if(C==T.Path&&pts.reduce((v,p,i)=>{const q=pts[(i+1)%pts.length];return v+p[0]*q[1]-q[0]*p[1]},0)<0)pts=[...pts].reverse();const s=new C,n=pts.length,V=i=>new T.Vector2(pts[(i+n)%n][0],pts[(i+n)%n][1]);for(let i=0;i<n;i++){const p=V(i),a=V(i-1),b=V(i+1),r=Math.min(pts[i][2]??r0,p.distanceTo(a)*.48,p.distanceTo(b)*.48),u=p.clone().add(a.clone().sub(p).setLength(r)),v=p.clone().add(b.clone().sub(p).setLength(r));r?0:(u.copy(p),v.copy(p));i?s.lineTo(u.x,u.y):s.moveTo(u.x,u.y);if(r)s.quadraticCurveTo(p.x,p.y,v.x,v.y)}s.closePath();return s};
 const plane=(o,x,n,par=null)=>{const z=new T.Vector3(...n).normalize(),a=new T.Vector3(...x);a.addScaledVector(z,-a.dot(z)).normalize();const y=z.clone().cross(a),g=k.group(par,...o);g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(a,y,z));return g};
 const tube=(pts,r,m,c)=>k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)),!!c,'catmullrom',.02),pts.length*4,r,8,!!c),m);
 const mesh=(pos,idx,m)=>{const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();const o=k.mesh(g,m.clone());o.material.side=T.DoubleSide;return o};
 /* slab: side outline in drawing pixels, from z0 to z1 mm */
 const slab=(pts,z0,z1,m,b=.04,hole,par=sc)=>{const f=a=>a.map(([x,y,r])=>[sx(x),sy(y),(r||0)/64.7]),s=rs(f(pts));if(hole)s.holes.push(rs(f(hole),0,T.Path));return add(par,k.ext(s,mm(z1-z0),m,b),0,0,Z(z0))};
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
 const doors=[],LC=63.7;

 const w1=w=>w/14.2/30,sec=p=>p.map(([z,h,r])=>[-Z(z),H(h),(r||0)/30]);
 /* bodies are made from cross-sections in mm: [out from the lens axis, height, corner radius] */
 const solid=(pts,xs,lo,hi,m)=>{const q=rs(sec(pts)).getPoints(6).slice(0,-1);return add(sc,k.loft(xs.map(x=>({x:X(x),pts:q.map(p=>[Math.min(Math.max(p.y,H(lo(x))),H(hi(x))),-p.x])})),m))};
 const barm=(pts,x0,x1,m,b=.04,hole,par=RG)=>{const s=rs(sec(pts));if(hole)s.holes.push(rs(sec(hole),0,T.Path));return add(par,k.ext(s,mm(x1-x0),m,b),0,0,X(x0))};

 /* ===== lens, all round parts turn about the lens axis ===== */
 lathe([[50,0],[50,40],[54,44],[59.3,45],[68,45],[68,43.6],[73.6,43.6],[73.6,41],[93,41],[93,44.7],[107,44.7],[111.5,42.5],[114.6,38.8],[115.6,38],[123.5,38],[124.5,38.4],[155.5,38.4],[155.5,37.6],[168,37.6],[168,0]],DARK);
 {const g=new T.SphereGeometry(mm(78),48,24,0,2*A,0,.44);g.rotateZ(A/2);const o=k.mesh(g,M('#101a2c',.06,.6));add(sc,o,X(44)+mm(78),H(LC),0);lathe([[50,33.5],[40,36],[38,42],[50,42]],BLK);lathe([[49,31],[45,33.2],[45,34],[49,34]],GLOSS)}
 lathe([[67.6,43.4],[67.6,45.5],[69.4,45.5],[69.4,43.4]],ORG);
 const LS=(q,y,R,obj,d=0)=>{const a=Math.asin((sh(y)-LC)/R),g=plane([sx(q),H(LC)+Math.sin(a)*mm(R+d),Math.cos(a)*mm(R+d)],[1,0,0],[0,Math.sin(a),Math.cos(a)]);return add(g,obj)};
 const ribs=(g,x,w,r,n,d,m)=>{for(let i=0;i<n;i++){const a=i/n*2*A,b=k.box(mm(w),mm(2*A*r/n*.55),d,m);b.position.set(X(x),H(LC)+Math.sin(a)*mm(r),Math.cos(a)*mm(r));b.rotation.x=-a;g.add(b)}};
 {const g=new T.Group;sc.add(g);g.add(lathe([[74,41],[74,44.4],[75,45.2],[91.2,45.2],[92.2,44.4],[92.2,41]],RUB));ribs(g,83.1,15,45.4,68,.05,RUB);P('focus',g,{zoom:8,at:[X(83),H(LC)+mm(14.6),mm(44.6)],n:[0,.2,1]})}
 LS(214,474,44.7,k.text('17x',{h:.13}),.15);LS(207,504,44.7,k.box(.14,.016,.004,WHT),.1);
 {const g=new T.Group;sc.add(g);g.add(lathe([[115.8,37],[115.8,39.8],[116.4,40.4],[122.2,40.4],[122.8,39.8],[122.8,37]],RUB));ribs(g,119.3,5.6,40.5,90,.04,RUB);
  const a=Math.asin((sh(558)-LC)/40),pin=plane([X(119.3),H(LC)+Math.sin(a)*mm(40),Math.cos(a)*mm(40)],[1,0,0],[0,Math.sin(a),Math.cos(a)]);sc.remove(pin);g.add(pin);pin.add(k.rbox(.22,.42,.07,.05,SAT,.02));pin.add(k.cyl(.095,.34,SAT,{top:.085}));add(pin,k.cyl(.08,.02,LEV),0,0,.34);P('zoomring',g,{zoom:8,at:[X(119.3),H(LC)+mm(12.9),mm(39)],n:[0,.2,1]})}
 {const g=new T.Group;sc.add(g);g.add(lathe([[155.6,37],[155.6,39.4],[161.6,39.4],[161.8,37]],SAT));ribs(g,157,1.6,39.3,110,.03,RUB);P('irisring',g,{zoom:8,at:[X(159),H(LC)+mm(12.4),mm(37.8)],n:[0,.2,1]})}
 lathe([[162.5,37],[162.5,42],[168.5,42],[168.5,37]],DARK);
 P('steady',LS(302,484,38.4,oval(.36,.13)),{press:1,zoom:7});LS(302,474.5,38.4,k.text('STEADY SHOT',{h:.048}),.012);
 LS(302,497,38.4,k.text('IRIS',{h:.055}),.3);P('irissw',LS(303,511,38.4,pill(.52,.22,-1)),{zoom:7});LS(301,531,38.4,k.text('MANUAL  ▪▪  AUTO',{h:.055}),.3);
 LS(301,541,38.4,k.text('MACRO',{h:.055}),.3);P('macro',LS(301,554.5,38.4,pill(.48,.2,-1)),{zoom:7});LS(301,568.5,38.4,k.text('OFF  ▪▪  ON',{h:.055}),.3);
 LS(301,581,38.4,k.text('FOCUS',{h:.055}),.3);P('focussw',LS(301,596,38.4,pill(.48,.2,-1)),{zoom:7});LS(300,611.5,38.4,k.text('MANUAL  ▪▪  AUTO',{h:.055}),.3);LS(300,619,38.4,k.text('PUSH AUTO',{h:.05}),.3);P('pushaf',LS(300,625.5,38.4,oval(.36,.1)),{press:1,zoom:7,el:-.3});

 /* ===== lens hood ===== */
 {const g=new T.Group;sc.add(g);const oct=(x,w,h0,h1,c)=>({x:X(x),pts:[[h0,-w+c],[h0,w-c],[h0+c*.8,w],[h1-c*.8,w],[h1,w-c],[h1,-w+c],[h1-c*.8,-w],[h0+c*.8,-w]].map(([h,z])=>[H(h),Z(z)])});
  g.add(open([oct(1,65.4,12.6,113.8,14),oct(20,65.4,12.2,113.4,14)],BODY));g.add(open([oct(20,65.1,12.4,113.2,14),oct(38,62.5,14,112.4,14),oct(47,58,16,111.4,18),oct(56,47,18,110,24)],BODY));
  const ff=a=>a.map(([x,y,r])=>[Z(fz(x)),H(fh(y)),(r||0)/152]);
  const s=rs(ff([[214,455],[296,384],[798,384],[878,455],[878,818],[795,888],[296,888],[214,818]]),.05);s.holes.push(rs(ff([[250,452],[840,455],[840,816],[250,816]]),.05,T.Path));
  const fr=k.face(null,'front',0,0,0);sc.remove(fr);g.add(fr);add(fr,k.ext(s,.07,DARK,.02),0,0,-X(1)-.07);
  for(const[x,y]of[[353,414],[740,416],[350,849],[737,851]])add(fr,scr(.06),Z(fz(x)),H(fh(y)),-X(1));
  const q=(x,a,b,c,d)=>({x:X(x),pts:[[fh(d),fz(a)],[fh(d),fz(b)],[fh(c),fz(b)],[fh(c),fz(a)]].map(([h,z])=>[H(h),Z(z)])});g.add(open([q(2.5,250,840,452,816),q(34,352,738,486,776)],BLK));
  for(let i=1;i<9;i++)for(const s1 of[-1,1]){const t=i/9,z=s1>0?fz(840)+(fz(738)-fz(840))*t:fz(250)+(fz(352)-fz(250))*t,b=k.box(.012,mm(66-8*t),.012,SAT);b.position.set(X(2.5+31.5*t),H(64),Z(z));g.add(b)}
  for(const s1 of[-1,1])for(let i=0;i<4;i++){const v=k.box(mm(9),.05,.02,HOLE),pg=plane([X(31),H(113.2-i*1.2)-.03*i*0,Z(s1*(43+i*3))],[1,0,0],[0,1,0]);sc.remove(pg);pg.add(v);g.add(pg)}
  P('hood',g,{zoom:14,n:[-.4,.2,1],at:[X(18),H(50),Z(65)]})}
 {const fr=k.face(null,'front',0,0,0),g=new T.Group,s=rs([[352,486],[738,486],[738,776],[352,776]].map(([x,y])=>[Z(fz(x)),H(fh(y))])),R=mm(34.6);
  /* round window with flat top and bottom */
  const hl=new T.Path,cy=H(fh(630)),y1=H(fh(494)),y0=H(fh(770));for(let i=0;i<=72;i++){const a=i/72*2*A,px=Math.cos(a)*R,py=Math.min(y1,Math.max(y0,cy+Math.sin(a)*R));i?hl.lineTo(px,py):hl.moveTo(px,py)}s.holes.push(hl);
  add(g,k.ext(s,.06,DARK,.01),0,0,-X(34)-.06);for(const[y,h]of[[482,9],[781,9]]){const b=k.box(mm(76),mm(h),.06,SAT);add(g,b,0,H(fh(y)),-X(31))}
  P('hoodshut',add(fr,g),{zoom:12,az:0,el:.02,at:[Z(28),H(fh(486)),-X(31)]})}
 {const g=plane([X(50),H(70),Z(56.5)],[1,0,0],[.7,0,1]);const q=new T.Group;q.add(k.rbox(.26,.92,.03,.05,HOLE,0));q.add(k.frame(.31,.97,.05,.03,.06,SAT));const n=k.rbox(.3,.17,.17,.05,LEV,.03);add(q,n,.02,.22,.02);P('hoodsw',add(g,q),{zoom:7})}
 {const g=plane([X(50),H(68),Z(-56.5)],[1,0,0],[.7,0,-1]);const q=new T.Group;q.add(k.rbox(.46,.8,.08,.12,SAT,.03));add(q,k.rbox(.22,.4,.09,.05,LEV,.03),0,0,.07);for(let i=-1;i<2;i++)add(q,k.cyl(.025,.012,BLK),0,i*.1,.16);P('hoodrel',add(g,q),{press:1,zoom:8})}

 /* ===== body ===== */
 const lo=x=>x<177?10*(1-Math.sqrt(Math.max(0,1-((177-x)/9.5)**2))):x>305?16*((x-305)/22)**2:0,no=()=>400,hiO=x=>x<=319?400:109-(x-319)**1.35*.9;
 const X1=[168,169,170.5,172,174,177,190,205,222],X2=[222,250,280,305,309,313,317,319,320,321,322,323,324,325,326,327];
 const BF=solid([[-46,0,6],[46,0,3],[49,14,3],[50.5,30,6],[50.5,78,20],[34,110,20],[-20,111,6],[-46,104,10]],X1,lo,no,BODY);
 const BO=solid([[17,0],[47,0,3],[51,14,3],[52,24,3],[52,90,1.5],[50.50,91.58],[49.00,93.17],[47.50,94.75],[46.00,96.33],[44.50,97.92],[43.00,99.50],[41.50,101.08],[40.00,102.67],[38.50,104.25],[37.00,105.83],[35.50,107.42],[34,109,1.5],[17,109.5]],X2,lo,hiO,BODY);
 const BM=solid([[-47,0,5],[18,0],[18,109.5],[-20,109.5],[-47,102,8]],[222,260,300,318,331],x=>x>305?6*((x-305)/26)**2:0,no,BODY);
 const RP=(z,h,xm,o)=>add(RG,o,-Z(z),H(h),X(xm)),RQ=(x,y,xm,o)=>RP(rz(x),rh(y),xm,o);
 /* wall between the cards and the battery */
 slab([[690,453,4],[712,468,20],[735,500,20],[742,545,30],[735,590,30],[718,625,20],[700,655,20],[690,655]],15,19.5,BODY,.03);
 /* battery attachment */
 {const g=new T.Group;add(g,k.rbox(w1(560),w1(1010),.02,.03,DARK,0),0,0,0);const L=(x,y,o)=>add(g,o,-w1(415-x),w1(890-y),.02);
  L(300,900,k.box(.07,1.6,.05,SAT));L(530,900,k.box(.07,1.6,.05,SAT));for(const y of[560,1010])for(const x of[200,630]){L(x,y,k.box(.09,.26,.3,SAT));L(x,y+70,k.box(.08,.08,.4,SAT))}L(415,1290,k.box(w1(330),w1(120),.34,DARK));for(const x of[315,365,415,465,515])L(x,1290,k.box(.05,.16,.36,HOLE));
  P('battery',RQ(415,890,331,g),{zoom:9})}
 {const g=new T.Group;g.add(k.rbox(w1(262),w1(115),.14,.04,SAT,.02));add(g,k.text('BATT\nRELEASE',{h:.085}),0,0,.143);P('battrel',RQ(270,298,331,g),{press:1,zoom:7})}
 barm([[13,5,4],[-19,5,4],[-19,17],[13,17]],331,347,BODY,.03);for(let i=0;i<4;i++)RP(-3,8+i*2.2,347,k.box(mm(24),.03,.02,HOLE));

 /* ----- operator's side ----- */
 const S=(x,y,o,up=0,b=[BO,BF])=>{on(b,[sm(x),sh(y),90],[0,0,-1],[1,0,0],o,up);return o},St=(s,x,y,h=.06,o={})=>S(x,y,k.text(s,{h,...o}),.006);
 P('asg6',S(508,470,pb(.13)),{press:1,zoom:6});St('6',508,457.5,.08);P('fullauto',S(543,469,pb(.12,{dot:1})),{press:1,zoom:6});St('FULL AUTO',543,456.5,.06);
 for(const x of[440,455])S(x,477,k.rbox(.18,.055,.012,.025,HOLE,0));
 const ND=slab([[362.5,498,2],[437,498,16],[448,510,16],[448,590,14],[438,600,14],[362.5,600,2]],42,53,BODY,.06),N=(x,y,o,up=0)=>S(x,y,o,up,[ND]),Nt=(s,x,y,h,o={})=>S(x,y,k.text(s,{h,...o}),.006,[ND]);
 N(400,549,k.box(.012,1.5,.006,BLK));Nt('ND\nFILTER',378,510,.062);
 P('ndsw',N(377.5,556,(()=>{const g=new T.Group,n=new T.Group;g.add(k.rbox(.27,1.06,.02,.07,HOLE,0));g.add(k.frame(.33,1.12,.04,.03,.09,SAT));n.add(k.rbox(.23,.32,.1,.05,LEV,.02));for(let i=-1;i<2;i++)add(n,k.box(.2,.014,.008,BLK),0,i*.07,.1);add(g,n,0,-.35,.012);return g})()),{zoom:7});
 for(const[t,y]of[['3',536],['2',547.5],['1',560.5]])Nt('▪ '+t,392,y,.08);Nt('CLEAR',381,596.3,.062);
 Nt('PRESET\n▪',415,507.5,.05);P('ndmode',N(417,519.5,pill(.42,.18,-1)),{zoom:6});Nt('▪\nVARIABLE',420,530.5,.05);
 {const g=new T.Group;g.add(k.rbox(.42,.78,.015,.05,HOLE,0));g.add(k.frame(.54,.9,.03,.05,.07,DARK));const w=k.wheel(.4,.36,{m:RUB});w.position.z=-.2;g.add(w);g.userData.turn=w.userData.turn;P('nddial',N(420,569,g),{turn:1,zoom:6})}
 P('asg1',S(510,516,pb(.14)),{press:1,zoom:6});St('ZEBRA',510,503.2,.065);St('1',521.5,509,.09);P('asg2',S(544,516,pb(.14)),{press:1,zoom:6});St('PEAKING',544,503.2,.065);St('2',556.5,509,.09);
 P('asg3',S(510,549.5,pb(.14,{dot:1})),{press:1,zoom:6});St('VIDEO SIGNAL\nMONITOR',510,534.5,.055);St('3',521.5,541.5,.09);P('asg4',S(544,549.5,(()=>{const g=pb(.15);g.add(k.frame(.44,.44,.06,.035,.22,SAT));return g})()),{press:1,zoom:6});St('ONLINE',544,531,.06);St('4',558,541,.09);
 St('SHUTTER\nOFF ▪▪ ON',510,572,.06);P('shutter',S(510,584.5,pill(.36,.18,-1)),{zoom:6});P('asg5',S(544,584,pb(.14)),{press:1,zoom:6});St('5',556.5,577,.09);
 /* sound panel */
 {const o=rs([[570,500],[697,500],[697,594],[570,594]].map(([x,y])=>[sx(x),sy(y),.08])).getPoints(8).slice(0,-1).map(p=>[p.x,p.y,Z(52.1)]);add(sc,tube(o,.012,BLK,1));S(633,500,k.rbox(.4,.12,.04,.04,SAT,.02));S(633,592,k.box(1.88,.05,.012,LEV));for(const x of[596,660])S(x,592,k.box(.012,.05,.02,BLK));
  for(const[a,b,y]of[[1,3,529],[2,4,568]]){St('INPUT'+a,584,y-18,.052);St('LINE  MIC',583,y-12.3,.042);St('MIC+48V',583,y+12,.042);St('INT  EXT',607,y-12.3,.042);St('MI SHOE',607,y+12,.042);
   P('input'+a+'sw',S(583,y,pill(.15,.27,1,0,LEV)),{zoom:6});P('ch'+a+'sw',S(606,y,pill(.15,.27,1,0,LEV)),{zoom:6});
   for(const[c,x]of[[a,636],[b,676.5]]){const q=new T.Group;q.add(k.ring(.235,.21,.02,BLK));const n=k.knob(.2,.11,{mark:0,n:36,m:SAT});q.add(n);const tp=new T.Group;tp.add(k.text('AUTO',{h:.05,color:'#7fd0a8'}));add(tp,k.box(.018,.07,.006,WHT),0,.13,0);for(let i=1;i<10;i++){const t=-(i*30+20)*A/180+A/2;add(tp,k.cyl(.007,.004,WHT,{seg:8}),Math.cos(t)*.14,Math.sin(t)*.14,0)}for(const[d,t]of[['0',125],['5',243],['10',0]])add(tp,k.text(d,{h:.036}),Math.cos(t*A/180)*.098,Math.sin(t*A/180)*.098,.002);add(q,tp,0,0,.112);
    P('lev'+c,S(x,y,q),{zoom:6,turn:0});S(x,y-17,k.cyl(.016,.006,WHT));const l=new T.Group;l.add(k.rbox(.21,.085,.006,.02,WHT,0));add(l,k.text('CH-'+c,{h:.058,color:'#111'}),0,0,.009);S(x+(b==c?13:15),y-17,l)}}}
 /* lower strip */
 P('asg9',S(418,639.5,pb(.14)),{press:1,zoom:6});St('9',431,632,.09);P('asg10',S(455,638.5,pb(.12,{dot:1})),{press:1,zoom:6});St('IRIS PUSH AUTO',455,625,.05);St('10',470,631,.09);
 {S(528,633,k.rbox(1.12,.4,.012,.05,DARK,0));S(528,633,k.frame(1.16,.44,.03,.02,.07,SAT));P('gain',S(503,633,pill(.14,.27,1,0),.012),{zoom:6});P('whtbal',S(536,633,pill(.14,.27,-1,0),.012),{zoom:6});S(511.5,633.5,k.text('▪L\n▪M\n▪H',{h:.052}),.02);S(551,633.5,k.text('▪ B      \n▪ A      \n▪ PRESET',{h:.052}),.02);St('GAIN',503,614.5,.06);St('WHT BAL',536,614.5,.06)}
 S(630,634,k.frame(1.72,.52,.03,.025,.1,SAT));P('menu',S(588,638,k.btn(.36,.16,'',{d:.05,r:.04,m:SAT})),{press:1,zoom:6});S(588,638,k.box(.16,.02,.075,LEV));St('MENU',587,625.5,.065);
 {const g=new T.Group;g.add(k.rbox(.19,.52,.012,.03,HOLE,0));const w=k.wheel(.27,.15,{m:RUB});w.position.z=-.1;g.add(w);g.userData.turn=w.userData.turn;P('dial',S(612.5,636,g),{turn:1,zoom:6})}St('SEL/SET',612.5,613.5,.055);
 P('cancel',S(643,638,k.btn(.4,.17,'',{d:.05,r:.04,m:SAT})),{press:1,zoom:6});St('CANCEL/\nBACK',643,623.5,.05);
 {const v=new T.Group;sc.add(v);S(560,671,k.rbox(3.1,.32,.01,.05,HOLE,0));for(const y of[665.5,671,676.5]){const b=k.box(3.04,.05,.07,SAT);S(560,y,b);v.attach(b)}P('inletside',v,{zoom:7,n:[0,-.3,1],at:[sx(560),sy(671),Z(51)]})}
 P('wbset',(()=>{const f=k.face(null,'front',0,0,0),b=pb(.16);return add(f,b,Z(38),H(20),-X(167.8))})(),{press:1,zoom:8,az:.8});

 /* ----- cards, SLOT SELECT and DC IN on the rear of the operator's section ----- */
 P('slotsel',(()=>{const b=pb(.11);on(BO,[360,103.5,33],[-1,0,0],[0,0,-1],b);return b})(),{press:1,zoom:6});
 {const b=327,cz=p=>50-(p-68)/22,ch=y=>95-(y-125)/24.2,u=p=>p/22/30,v=p=>p/24.2/30;RP(cz(410),ch(815),b,k.rbox(u(740),v(1370),.02,.03,DARK,0));
  for(const y of[168,1460])RP(cz(500),ch(y),b+.4,k.box(u(570),v(38),.03,SAT));for(const y of[481,1230])RP(cz(181),ch(y),b+.4,scr(.07));
  const lamp=()=>k.rbox(.08,.08,.02,.02,k.mat('#4fd06a',{emissive:'#1f8a3a',emissiveIntensity:.7}),.004);
  for(const[id,x]of[['a',403],['b',636]]){const L=id.toUpperCase();RP(cz(x),ch(695),b+.5,k.frame(u(222),v(960),.03,.015,.05,SAT));const s=new T.Group;s.add(k.rbox(u(158),v(815),.012,.04,HOLE,0));add(s,k.box(u(26),v(760),.02,DSIL),-u(45),0,.004);P('slot'+id,RP(cz(x),ch(768),b+.6,s),{zoom:6});
   RP(cz(x-56),ch(287),b+.7,k.text(L,{h:.1}));P('acc'+id,RP(cz(x),ch(287),b+.6,lamp()),{zoom:6});P('eject'+id,RP(cz(x),ch(1268),b+.6,k.btn(u(155),v(155),'',{d:.07,r:.04,m:LEV})),{press:1,zoom:6})}
  /* cover: the manual shows only its handle when it is open, at the left of slot A */
  const c=new T.Group,cv=new T.Group,f=k.face(c,'rear',0,0,0),lv=new T.Group;sc.add(c);cv.position.z=Z(51.6);c.add(cv);const p=rs([[326.5,95.5],[331,95,3],[338.5,82,10],[340.5,66,12],[338,50,10],[330,37.5,3],[326.5,37.5]].map(([x,h,r])=>[X(x),H(h),(r||0)/30])),e=k.ext(p,mm(31.5),BODY,.05);add(cv,e,0,0,Z(20)-Z(51.6));
  const w=k.face(cv,'rear',X(340.2),0,0);add(w,k.frame(.5,.55,.03,.03,.06,SAT),Z(17.6),H(79),-.06);const g1=k.rbox(.46,.51,.01,.05,GLOSS,0);g1.rotation.x=-.12;add(w,g1,Z(17.6),H(79),-.02);add(w,k.rbox(.34,.4,.02,.05,DARK,0),Z(16.6),H(58),0);
  lv.add(k.rbox(.18,.32,.09,.04,LEV,.015));const ar=k.text('▶',{h:.07});add(lv,ar,.02,0,.091);f.add(lv);const mv=f=>{cv.scale.z=1-f*.96;cv.visible=f<.95;lv.position.set(-Z(35+9*f),H(58+6*f),X(340.4-f*12.6))};mv(0);
  P('carddoor',c,{zoom:8,n:[1,0,.4],at:[X(340),H(64),Z(38)]});doors.push(mv)}
 {const h=hit(BO,[360,20,36],[-1,0,0]),g=plane(h.p.toArray(),[0,0,-1],h.n.toArray());g.add(k.rbox(.62,.62,.012,.1,DARK,0));const j=new T.Group;j.add(k.cyl(.2,.02,BLK));add(j,k.ring(.19,.12,.03,M('#d8b23a',.4,.3)),0,0,.01);add(j,k.cyl(.035,.03,DSIL),0,0,.01);P('dcin',add(g,j,0,0,.012),{zoom:6});
  const hg=k.group(g,0,-.33,.02),l=new T.Group;hg.add(l);add(l,k.rbox(.62,.66,.08,.12,RUB,.03),0,.33,0);doors.push(f=>hg.rotation.x=f*2.2);g.userData.lid=l;sc.userData.dc=l}

 /* ===== connector block ===== */
 const rr=352;
 {const o=[[-24,111],[-61,111,7],[-69.6,103,5],[-69.6,92.7],[-70.6,88],[-70.6,41],[-69.6,36],[-69.6,18,6],[-61,11.3,5],[-24,11.3]],q=rs(sec(o)).getPoints(6).slice(0,-1);
  add(sc,k.loft([[285,.93],[287,.98],[290,1],[349,1],[351,.985],[rr,.96]].map(([x,f])=>({x:X(x),pts:q.map(p=>[H(61)+(p.y-H(61))*f,(-p.x-Z(-47))*f+Z(-47)])})),BODY));barm([[-30,11.6],[-59.5,11.6],[-59.5,7.2,1.5],[-30,7.2,1.5]],296,rr,DARK,.03)}
 const BK=sc.children[sc.children.length-2];
 RQ(1010,840,rr,k.box(.012,3.1,.006,BLK));RQ(1185,800,rr,k.rbox(w1(260),w1(780),.012,.3,DARK,0));
 const trap=(w,h,c=.18)=>rs([[-w/2,h/2,.02],[w/2,h/2,.02],[w/2,-h*c,.03],[w*.38,-h/2,.03],[-w*.38,-h/2,.03],[-w/2,-h*c,.03]]);
 P('usbdev',RQ(872,313,rr,(()=>{const g=new T.Group,q=new T.Group;g.add(k.rbox(w1(95),w1(150),.012,.05,DARK,0));q.add(k.ext(trap(.26,.1),.02,SIL,.004));add(q,k.ext(trap(.22,.07),.004,HOLE,0),0,0,.021);add(q,k.box(.13,.018,.012,BLK),0,.008,.022);q.rotation.z=A/2;add(g,q,0,0,.012);return g})()),{zoom:6});
 P('usb3',RQ(842,517,rr,(()=>{const g=new T.Group,q=new T.Group;g.add(k.rbox(w1(118),w1(196),.012,.05,DARK,0));q.add(k.rbox(.44,.19,.02,.01,SIL,0));add(q,k.rbox(.4,.15,.004,.005,HOLE,0),0,0,.02);add(q,k.box(.36,.06,.02,M('#2b62b8',.5)),0,.025,.021);for(let i=-1.5;i<2;i++)add(q,k.box(.04,.05,.004,GOLD),i*.085,-.01,.03);q.rotation.z=A/2;add(g,q,0,0,.012);return g})()),{zoom:6});
 P('util',RQ(867,860,rr,(()=>{const g=new T.Group;add(g,k.rbox(w1(134),w1(390),.012,.03,DARK,0),-w1(13),0,0);add(g,k.rbox(w1(62),w1(342),.006,.02,HOLE,0),0,0,.013);add(g,k.frame(w1(72),w1(352),.025,.015,.03,SAT),0,0,.012);return g})()),{zoom:6});
 P('utillamp',RQ(948,714,rr,k.rbox(.07,.07,.012,.01,k.mat('#c9453b',{emissive:'#5a120c',emissiveIntensity:.5}),.003)),{zoom:6});
 P('hdmi',RQ(850,1258,rr,(()=>{const g=new T.Group,q=new T.Group;g.add(k.rbox(w1(138),w1(265),.012,.06,DARK,0));q.add(k.ext(trap(.47,.17),.03,SIL,.008));add(q,k.ext(trap(.42,.12),.004,HOLE,0),0,0,.032);add(q,k.box(.32,.03,.014,BLK),0,.015,.033);q.rotation.z=-A/2;add(g,q,0,0,.012);return g})()),{zoom:6});RQ(850,1103,rr,thread(.055));RQ(850,1412,rr,scr(.055));
 const bnc=(r,l)=>{const g=new T.Group;g.add(k.cyl(r*1.35,.09,DSIL,{seg:6}));g.add(k.cyl(r,l,SIL,{seg:36}));add(g,k.ring(r*1.08,r*.95,.05,SIL),0,0,l*.3);for(const s of[-1,1]){const p=k.cyl(r*.16,.07,SIL,{seg:12});p.rotation.x=-s*A/2;add(g,p,0,s*r*.95,l*.72)}add(g,k.cyl(r*.8,.01,HOLE),0,0,l);add(g,k.ring(r*.62,r*.3,.012,WHT),0,0,l+.004);add(g,k.cyl(r*.14,.02,GOLD,{seg:12}),0,0,l+.004);return g};
 P('sdi',RQ(1185,550,rr,bnc(.17,.42)),{zoom:6});P('tc',RQ(1185,862,rr,bnc(.17,.42)),{zoom:6});P('ref',RQ(1185,1078,rr,bnc(.17,.42)),{zoom:6});
 P('lan',RQ(1203,1362,rr,(()=>{const g=new T.Group,q=k.rj45();q.rotation.z=A/2;g.add(k.rbox(w1(198),w1(258),.012,.03,DARK,0));add(g,q,0,0,.012);return g})()),{zoom:6});
 {const g=new T.Group;RG.add(g);const C=(x0,x1,y0,y1)=>{const w=w1(x1-x0),h=w1(y1-y0),z=rz(x0);const hg=k.group(g,-Z(z),H(rh((y0+y1)/2)),X(rr)),c=new T.Group;hg.add(c);add(c,k.rbox(w,h,mm(4.4),.06,RUB,.03),w/2,0,.05);add(c,k.box(w*.6,.018,.01,SAT),w/2,h*.36,mm(4.4)+.055);doors.push(f=>hg.rotation.y=-f*2.3)};
  C(742,990,205,640);C(742,990,655,1060);C(742,990,1075,1470);const h2=k.group(g,-Z(rz(1310)),H(rh(1362)),X(rr)),c=new T.Group;h2.add(c);add(c,k.rbox(w1(225),w1(270),mm(5),.06,RUB,.03),-w1(112),0,.05);doors.push(f=>h2.rotation.y=f*2.2);
  P('connlids',g,{zoom:8,at:[-Z(rz(866)),H(rh(860)),X(rr)+.2]})}
 /* grip side of the block */
 const RS=k.face(null,'right',0,0,0),Q=(x,h,z,o)=>add(RS,o,-X(x),H(h),Z(-z));
 P('inout',Q(319,60,-70.5,pill(.15,.27,1,0)),{zoom:7});
 {const g=new T.Group;g.add(k.rbox(.24,.62,.02,.05,DARK,0));g.add(k.frame(.28,.66,.03,.02,.06,SAT));add(g,k.ring(.085,.045,.03,DSIL),0,.02,.02);add(g,k.cyl(.045,.006,HOLE),0,.02,.02);P('remote',Q(300,53,-70.5,g),{zoom:7});
  const hg=k.group(g,0,-.31,.02),l=new T.Group;hg.add(l);add(l,k.rbox(.23,.6,.05,.05,RUB,.02),0,.3,0);add(l,k.box(.2,.02,.01,SAT),0,.42,.05);doors.push(f=>hg.rotation.x=f*2.3)}
 {const g=new T.Group;g.add(k.ext(rs([[-.2,-.5,.05],[.2,-.5,.05],[.2,.22,.05],[-.02,.5,.05],[-.2,.5,.05]]),.05,SAT,.015));const b=k.ext(rs([[-.17,.0],[-.17,.3,.05],[-.07,.3,.03],[-.05,.14,.05],[.05,.14,.05],[.07,.3,.03],[.17,.3,.05],[.17,.0]]),.045,SAT,.012);add(g,b,0,.0,.16);add(g,k.box(.34,.05,.15,SAT),0,.03,.05);add(g,k.rbox(.32,.3,.16,.05,SAT,.03),0,-.29,.05);P('clamper',Q(332,29,-70,g),{zoom:7})}
 P('nfc',Q(312,82,-70.75,(()=>{const g=new T.Group;g.add(k.rbox(.5,.5,.012,.08,SAT,0));add(g,k.text('N',{h:.28}),0,0,.014);return g})()),{zoom:7});
 {const F=k.face(null,'top',0,0,0),g=new T.Group,hg=k.group(g,.42,0,0),l=new T.Group;add(g,(()=>{const q=new T.Group;q.add(k.rbox(.62,.7,.01,.05,DARK,0));add(q,k.rbox(.19,.44,.02,.01,SIL,0),0,0,.01);add(q,k.rbox(.15,.4,.004,.005,HOLE,0),0,0,.03);add(q,k.box(.06,.36,.015,BLK),.02,0,.032);return q})(),0,0,0);
  const o=plane([X(318),H(111),Z(-53)],[0,0,-1],[0,1,0]);add(o,g);hg.add(l);add(l,k.rbox(.86,.94,.1,.1,RUB,.04),-.42,0,0);add(l,k.rbox(.1,.94,.5,.06,RUB,.03),.02,0,-.44);P('usb2',g,{zoom:7,n:[0,0,1]});doors.push(f=>hg.rotation.y=f*2.0);sc.remove(F)}

 /* ===== air outlet, side wall details under the handle ===== */
 const OUT=barm([[14,109],[-13,109],[-13,124.5,2],[-17,125.5,2],[-47,103,2],[-46,100],[14,100]],207,287,BODY,.05);
 {const n=[0,.80,-.6],o=plane([X(247),H(114.6),Z(-32.2)],[-1,0,0],n),g=new T.Group;g.add(k.rbox(mm(72),mm(27),.012,.05,HOLE,0));g.add(k.frame(mm(75),mm(30),.05,.04,.06,SAT));for(let i=0;i<5;i++)add(g,k.box(mm(72),.06,.06,SAT),0,-mm(10)+i*mm(5),.004);P('outlet',add(o,g),{zoom:8})}
 {const g=new T.Group;g.add(k.rbox(mm(40),mm(12),.02,.05,HOLE,0));g.add(k.frame(mm(43),mm(14.5),.03,.04,.06,SAT));for(let i=-1;i<2;i++)add(g,k.box(mm(39),.045,.05,SAT),0,i*.13,0);P('inletgrip',Q(255,17,-47,g),{zoom:7})}
 {const g=new T.Group;g.add(k.rbox(.36,.46,.05,.04,SAT,.012));add(g,k.cyl(.06,.02,BLK),0,.08,.05);const o=plane([X(181),H(108.5),Z(-26)],[0,0,-1],[0,1,-.12]);add(o,g)}

 /* ===== handle ===== */
 const HG=slab([[282,340],[282,306],[362,304],[385,308,10],[612,306,6],[622,335],[636,385,8],[648,392],[668,452],[383,452],[383,440,10],[370,420],[345,395],[320,373,20],[300,366,10],[282,366]],-12.5,12.5,BODY,.12,[[371,378,8],[371,362,12],[381,349,8],[395,346,6],[410,352,8],[424,360,6],[440,360],[560,349,8],[577,353,10],[590,368,12],[602,388,10],[598,402,8],[588,410,6],[520,434,10],[418,436,3],[378,394,8]]);
 slab([[370,441,6],[668,436,2],[671,454],[368,454]],-15,17,BODY,.04);
 const TG=plane([0,0,0],[0,0,-1],[0,1,0]),D=(x,z,h,o)=>add(TG,o,-Z(z),-X(x),H(h));
 {const s=rs([[118,24],[156,24,3],[168,13.5,4],[168,-13.5,4],[156,-24,3],[118,-24]].map(([x,z,r])=>[-Z(z),-X(x),(r||0)/30]));add(TG,k.ext(s,mm(15),BODY,.05),0,0,H(164))}
 const top=179.1;
 P('handlezoom',D(151,4.5,top,(()=>{const g=new T.Group;g.add(k.rbox(.32,.78,.02,.06,HOLE,0));g.add(k.frame(.36,.82,.05,.03,.07,SAT));add(g,k.rbox(.22,.62,.07,.04,LEV,.02),0,0,.02);for(const s of[-1,1]){const w=k.rbox(.22,.2,.09,.04,LEV,.02);w.rotation.x=s*.35;add(g,w,0,s*.19,.06)}return g})()),{zoom:6});
 P('rechandle',D(148,-12.3,top,(()=>{const g=rec(.16);return g})()),{press:1,zoom:6});D(135,-12.3,top+.1,k.text('REC\nSTART/STOP',{h:.05}));D(159.5,-12.3,top+.1,k.text('HOLD',{h:.05}));
 for(let i=0;i<4;i++)D(144+i*4,16,top,k.box(.2,.02,.012,BLK));
 for(let i=0;i<7;i++)D(228,-7.5+i*2.5,176.9,k.box(.03,1.45,.02,BLK));D(218,0,177,(()=>{const g=thread(.1);g.add(k.cyl(.17,.015,DARK));return g})());P('gps',D(186,0,176.9,k.rbox(.6,.95,.012,.06,DARK,0)),{zoom:7});
 const shoe=()=>{const g=new T.Group,w=mm(20);g.add(k.rbox(w,mm(19),.03,.02,SIL,.005));for(const s of[-1,1]){add(g,k.box(mm(2.5),mm(19),.08,SAT),s*(w/2+mm(.6)),0,0);add(g,k.box(mm(4),mm(19),.03,SAT),s*(w/2-mm(.8)),0,.08)}add(g,k.box(w,mm(2.4),.1,SAT),0,-mm(10.4),0);add(g,k.rbox(mm(9),mm(8),.02,.02,HOLE,0),0,-mm(3),.03);for(let i=-3;i<4;i++)add(g,k.box(.012,.12,.006,GOLD),i*.03,-mm(3),.051);return g};
 D(262,0,176.4,k.rbox(mm(24),mm(30),.06,.05,DARK,.02));P('mishoe',D(261,0,177.9,shoe()),{zoom:7});
 {const L=k.face(null,'left',0,0,0),loop=()=>{const g=new T.Group,s=rs([[-.33,-.1,.08],[.33,-.1,.08],[.33,.1,.08],[-.33,.1,.08]]);s.holes.push(rs([[-.22,-.035,.03],[.22,-.035,.03],[.22,.035,.03],[-.22,.035,.03]],0,T.Path));const e=k.ext(s,.09,DSIL,.015);return e};
  const a=plane([X(143.5),H(167),Z(24)],[1,0,0],[0,1,0]),q=loop();q.rotation.x=0;add(a,q,0,-.1,0);P('hookop',q,{zoom:7,n:[0,-.8,.35]});sc.remove(L);
  const b=plane([X(291),H(122),Z(-12.5)],[-1,0,0],[0,1,0]),q2=loop();add(b,q2,0,-.13,0);P('hookgrip',q2,{zoom:7,n:[0,-.8,.35]});
  const o=k.face(null,'left',0,0,0),g=new T.Group;g.add(k.rbox(mm(23),mm(11),.08,.17,SAT,.04));add(g,k.ring(.1,.055,.03,DSIL),.2,0,.075);add(g,k.cyl(.055,.006,HOLE),.2,0,.08);add(o,g,sx(612),sy(437),Z(12.5));P('phones',g,{zoom:7});
  const hg=k.group(g,-.38,0,.08),l=new T.Group;hg.add(l);add(l,k.rbox(mm(22),mm(10),.05,.15,RUB,.02),.38,0,0);doors.push(f=>hg.rotation.y=-f*2.2);
  P('tallyrear',add(k.face(null,'left',0,0,0),k.rbox(.3,.05,.02,.02,k.mat('#d8362c',{emissive:'#8a1510',emissiveIntensity:.6}),.005),X(298.5),H(131.5),Z(12.5)),{zoom:7});
  const SL=(h,o)=>{on(HG,[345,h,0],[-1,0,0],[0,0,-1],o);return o};P('powerlamp',SL(135.3,k.rbox(.05,.14,.02,.02,k.mat('#4fd06a',{emissive:'#1f8a3a',emissiveIntensity:.8}),.005)),{zoom:7,az:.75,el:-.12});SL(129.6,k.text('I   ▪▪   ⏻',{h:.09}));P('power',SL(121,pill(.46,.24,-1)),{zoom:7,az:.7,el:-.1})}

 /* ===== viewfinder and eyecup ===== */
 const sup=(x,a,h0,h1,p=4)=>({x:X(x),pts:Array.from({length:48},(_,i)=>{const t=i/48*2*A,c=Math.cos(t),s=Math.sin(t),f=q=>Math.sign(q)*Math.abs(q)**(2/p);return[H((h0+h1)/2+(h1-h0)/2*f(s)),Z(a*f(c))]})});
 {const g=new T.Group;sc.add(g);g.add(k.loft([sup(284,12,150,170,6),sup(289,23.4,138,170.6,6),sup(314,23.4,138,170.6,6),sup(316,22.6,138.4,170.2,5),sup(320,22.4,138.2,170,4.4),sup(370,22.4,137,170.6,4)],BODY));add(g,k.box(.03,mm(28),.02,BLK),X(316),H(154),Z(23));
  const f=k.face(g,'rear',X(382),H(154),0);add(f,k.rbox(mm(38),mm(30),.05,.3,BLK,.02),0,0,-.05);add(f,k.frame(mm(33),mm(26),.08,.07,.22,SAT),0,0,0);add(f,k.rbox(mm(14),mm(11),.012,.02,GLOSS,0),0,0,.01);P('vf',g,{zoom:11,n:[.75,.1,.6],at:[X(345),H(156),Z(10)]})}
 {const g=new T.Group;sc.add(g);const n=72,xs=[[43,384],[-2,390],[-28,403],[-42,417],[-47,426]],xz=z=>{for(let i=0;i<4;i++){const[a,x]=xs[i],[b,y]=xs[i+1];if(z<=a&&z>=b){const t=(a-z)/(a-b);return x+(y-x)*t}}return z>0?384:426},R=(fx,az,ah,p,q)=>Array.from({length:n},(_,i)=>{const t=i/n*2*A,c=Math.cos(t),s=Math.sin(t),f=v=>Math.sign(v)*Math.abs(v)**(2/p),z=q+az*f(c);return[X(fx(z)),H(154+ah*f(s)),Z(z)]}),L=[R(()=>369,23.4,17.8,4,0),R(()=>370.5,26.5,19.6,3.6,0),R(()=>380.5,28,21.8,3.2,0),R(z=>380.5+(xz(z)-380.5)*.42,34.5,28,2.4,-.8),R(z=>380.5+(xz(z)-380.5)*.8,41.5,34,2.1,-1.5),R(xz,45,36.6,2,-2),R(z=>xz(z)-1.2,43.6,35.2,2,-2),R(z=>380.5+(xz(z)-380.5)*.5,33,27,2.2,-1),R(()=>382,21,16.5,3,0)];
  const pos=[],idx=[];L.forEach(r=>r.forEach(p=>pos.push(...p)));for(let r=0;r<L.length-1;r++)for(let i=0;i<n;i++){const a=r*n+i,b=r*n+(i+1)%n;idx.push(a,b,a+n,b,b+n,a+n)}g.add(mesh(pos,idx,RUB));P('eyecup',g,{zoom:12,n:[.8,.1,.6],at:[X(392),H(154),Z(38)]})}
 {const g=new T.Group;g.add(k.rbox(.24,.78,.03,.08,SAT,.01));add(g,k.rbox(.14,.66,.008,.05,HOLE,0),0,0,.03);const w=k.wheel(.32,.12,{m:LEV});w.position.z=-.21;g.add(w);g.userData.turn=w.userData.turn;P('diopter',Q(376,152,-28,g),{turn:1,zoom:8})}

 /* ===== playback deck, front microphone, screen ===== */
 const FF=k.face(null,'front',0,0,0),fr=(pts,x0,x1,m,b=.05,par=FF)=>add(par,k.ext(rs(pts.map(([z,h,r])=>[Z(z),H(h),(r||0)/30])),mm(x1-x0),m,b),0,0,-X(x1));
 fr([[-39,149,3],[46,149,3],[46,166,2],[-39,166,2]],78,119,BODY,.05);fr([[-15,148],[15,148],[15,166],[-15,166]],118,134,BODY,.04);
 D(97,3.5,166,k.rbox(mm(79),mm(38),.01,.05,DARK,0));
 {const u=px=>42-(px-12)/31.1,v=py=>79.5+(py-16)/31.1,h=166.3,B=(id,x,y,o)=>P(id,D(v(y),u(x),h,o),{press:1,zoom:5}),t=(s,x,y,z=.042)=>D(v(y),u(x),h+.1,k.text(s,{h:z})),r=.06,pr=(x,y,w)=>D(v(y),u(x),h,k.frame(w/31.1/30,.17,.012,.008,.08,SAT)),o3=()=>k.rbox(.2,.115,.04,.055,SAT,.01),b3=s=>{const g=new T.Group;g.add(k.ring(r*1.25,r,.02,BLK));g.add(k.cyl(r*.96,.04,SAT,{top:r*.88}));if(s)add(g,k.text(s,{h:.05}),0,0,.043);return g};
  pr(688,251,600);pr(688,479,600);B('thumb',203,251,o3());B('frev',467,251,b3());B('play',688,251,o3());B('ffwd',910,251,b3());B('lcdbright',1187,251,b3());B('status',243,479,b3());B('prev',467,479,b3());B('stop',688,479,b3());B('next',910,479,b3());B('display',1187,479,b3());B('menu2',203,1025,o3());B('cancel2',931,1025,o3());B('duration',1187,1025,b3());
  t('THUMBNAIL',190,146);t('F REV',450,146);t('PLAY/PAUSE',688,146);t('F FWD',929,146);t('LCD BRIGHT',1200,146);t('STATUS',243,374);t('PREV',456,374);t('STOP/CAM',688,374);t('NEXT',910,374);t('DISPLAY',1187,374);t('MENU',207,918);t('CANCEL',931,918);t('DURATION\nTC/U-BIT',1187,895);t('VOLUME',1075,622);D(v(704),u(1075),h,k.frame(.445,.255,.012,.01,.03,SAT));
  const w=new T.Group;D(v(725),u(1075),h,w);add(w,b3('−'),-.12,0,0);add(w,b3('+'),.12,0,0);P('volume',w,{press:1,zoom:5});
  const a=new T.Group;D(v(845),u(568),h,a);a.add(k.ring(.28,.262,.012,SAT));for(let i=0;i<4;i++){const s=new T.Shape,t0=A/2+i*A/2,q=.56,r0=.155,r1=.232;s.absarc(0,0,r1,t0-q,t0+q,false);s.absarc(0,0,r0,t0+q*.8,t0-q*.8,true);s.closePath();a.add(k.ext(s,.035,SAT,.008));const x=k.text('▲',{h:.05});x.rotation.z=i*A/2;add(a,x,Math.cos(t0)*.195,Math.sin(t0)*.195,.045)}a.add(k.ring(.105,.085,.02,BLK));a.add(k.cyl(.081,.04,SAT,{top:.075}));P('arrows',a,{press:1,zoom:5})}
 /* front block with microphone and shoe */
 fr([[-23.6,149.2,15],[23.6,149.2,15],[23.6,179,15],[-23.6,179,15]],34,70,BODY,.07);fr([[-19,152,5],[20,152,5],[20,172,5],[-19,172,5]],69,79,BODY,.03);
 {const g=new T.Group;add(g,k.rbox(mm(42),mm(17),.03,.24,DARK,.01),0,0,0);for(let i=-9;i<10;i++)for(let j=-3;j<4;j++){const x=i*.068+(j%2)*.034;if(Math.abs(x)+Math.max(0,Math.abs(j)*.07-.05)*.6<.66)add(g,k.cyl(.018,.005,HOLE,{seg:8}),x,j*.07,.03)}P('intmic',add(FF,g,0,H(160.5),-X(34)),{zoom:8,az:0})}
 P('tally',add(FF,k.rbox(.05,.13,.03,.02,k.mat('#d8362c',{emissive:'#8a1510',emissiveIntensity:.6}),.006),0,H(176.5),-X(34)),{zoom:7,az:0});
 {const s=k.loft([[178.4,16],[182,13.5],[184.4,12.6]].map(([h,w])=>({x:H(h),pts:[[X(47-w*.95),-Z(w)],[X(47+w*.95),-Z(w)],[X(47+w*.95),Z(w)],[X(47-w*.95),Z(w)]]})),BODY);s.rotation.z=A/2;s.scale.y=-1;add(sc,s,0,0,0);P('shoe',D(47,0,184.4,shoe()),{zoom:7})}
 /* hinge and screen, opened to the side and facing the rear */
 fr([[46,147.5,3],[64,150,5],[64,176,5],[48,177,3],[46,177]],82,115,BODY,.06);{const c=k.cyl(mm(8.5),mm(26),SAT,{seg:48});c.rotation.y=0;add(FF,c,Z(55),H(168.5),-X(111));const z=k.cyl(mm(11.5),mm(3.5),DARK,{seg:48});add(sc,z,X(96),H(165),Z(64))}
 {const g=add(sc,new T.Group,X(94),H(181),Z(67.4)),W=mm(97),Hh=mm(59),r=k.face(g,'rear',0,0,W/2);add(g,k.box(mm(10),mm(34),.05,DARK),0,-mm(5),0);add(r,k.ext(rs([[-W/2,Hh/2,.12],[W/2,Hh/2,.05],[W/2,-Hh/2,.05],[-W/2,-Hh/2,.12]]),mm(14.5),BODY,.05),0,0,-mm(7.2));add(r,k.rbox(mm(86),mm(53),.012,.03,GLOSS,.002),-mm(1),0,mm(7.4));add(r,k.rbox(mm(77.5),mm(43.6),.004,.01,M('#16181b',.25,.2),0),-mm(1),0,mm(7.4)+.014);P('lcd',g,{zoom:11,n:[1,0,0],at:[mm(8),0,W/2]})}

 /* ===== XLR box, microphone holder, cable holder ===== */
 barm([[-54.6,157],[-41.8,126.3],[-11,137],[-11,158],[-38,163],[-48,163]],78,131,BODY,.05);
 {const n=[0,-.385,-.923],g=plane([X(104.5),H(141.7),Z(-48.2)],[-1,0,0],n);add(g,k.rbox(mm(51),mm(31.5),.03,.14,DARK,.01),0,0,.03);
  const xl=()=>{const q=new T.Group,r=.31;q.add(k.ring(r,r*.88,.06,DSIL));q.add(k.cyl(r*.88,.03,BLK));q.add(k.cyl(r*.68,.05,SAT));for(const[x,y]of[[-.115,0],[.115,0],[0,-.11]])add(q,k.cyl(.034,.006,HOLE,{seg:18}),x,y,.05);add(q,k.rbox(.26,.15,.08,.05,SAT,.02),0,r+.04,0);for(const s of[-1,1])add(q,scr(.07),s*.27,s*-.27,0);return q};
  for(const[i,x]of[['1',-1],['2',1]]){P('xlr'+i,add(g,xl(),x*.385,.0,.06),{zoom:6});add(g,k.text('INPUT'+i,{h:.055}),x*.385,-.44,.065)}}
 {const g=new T.Group;RG.add(g);const C=[-69.4,180],h0=[-48.8,180],R=17,r=3,d=20.6,a=Math.acos((R-r)/d),V=(c,q,t)=>[-Z(c[0])-mm(q)*Math.cos(t),H(c[1])+mm(q)*Math.sin(t)],s=new T.Shape,pts=[];
  /* from the rear the ring is to the right of its hinge */
  for(let i=0;i<=16;i++)pts.push(V(h0,r,-a+i/16*2*a));const q0=[];for(let i=0;i<=48;i++)q0.push(V(C,R,a+i/48*(2*A-2*a)));[...pts,...q0].forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));const hl=new T.Path;Array.from({length:49},(_,i)=>V(C,13.2,i/48*2*A)).reverse().forEach(([x,y],i)=>i?hl.lineTo(x,y):hl.moveTo(x,y));s.holes.push(hl);
  add(g,k.ext(s,mm(33),SAT,.03),0,0,X(91));for(const t of[.8,2.36,3.93,5.5]){const p=V(C,12.4,t);add(g,k.cyl(.055,mm(31),RUB,{seg:12}),p[0],p[1],X(92))}
  const p=V(h0,0,0);add(g,k.cyl(.05,mm(34),DSIL,{seg:16}),p[0],p[1],X(90.5));const arc=[];for(let i=0;i<=16;i++)arc.push(V(C,17.8,A-.9+i/16*2.2));const back=[];for(let i=0;i<=16;i++)back.push(V(C,19.4,A+1.3-i/16*2.2));const cs=new T.Shape([...arc,...back].map(([x,y])=>new T.Vector2(x,y)));add(g,k.ext(cs,mm(12),LEV,.02),0,0,X(101));
  barm([[-55.5,172],[-48,177.5],[-41,163],[-49.5,161]],94,121,SAT,.03,0,g);P('micholder',g,{zoom:9,n:[1,.3,.4],at:[-Z(-69.4),H(180),X(124)]})}
 {const g=new T.Group;RG.add(g);barm([[-43.5,127],[-30,131],[-30,129],[-43,125]],109,121,SAT,.02,0,g);for(const z of[-40,-33]){const r=k.mesh(new T.TorusGeometry(mm(3.4),.028,10,28,A*1.35),SAT);r.rotation.z=A*.82;for(const x of[111,119])add(g,r.clone(),-Z(z),H(123),X(x));add(g,k.rbox(mm(7),.05,mm(8),.02,SAT,0),-Z(z),H(119.4),X(111))}P('cablehold',g,{zoom:7,n:[1,-.2,0],at:[-Z(-36.5),H(123),X(121)]})}

 /* ===== grip ===== */
 const GR=skin([[101,[[-30,10],[-48,10],[-66,11],[-71,20],[-72,42],[-71,64],[-64,79],[-54,83],[-47.6,72],[-47.6,35]]],[104,[[-30,9.5],[-48,9.5],[-67,10],[-72.5,20],[-73.5,42],[-72.5,65],[-65,81],[-54,85],[-47.6,74],[-47.6,35]]],
  [122,[[-30,10],[-48,10],[-66,11],[-72,22],[-74,46],[-74,70],[-67,89],[-56,98],[-47.6,86],[-47.6,35]]],
  [146,[[-30,10],[-46,10],[-64,12],[-70,26],[-75,50],[-78,76],[-72,96],[-58,109],[-46,105],[-44,40]]],
  [172,[[-30,10],[-45,11],[-60,13],[-68,30],[-77,56],[-83,82],[-79,102],[-61,117],[-42,117],[-36,60]]],
  [198,[[-30,14],[-45,14],[-56,20],[-64,42],[-79,58],[-94,72],[-95,92],[-67,117],[-42,117],[-34,60]]],
  [219,[[-30,28],[-45,30],[-54,36],[-62,55],[-86,57],[-100,66],[-104,88],[-72,115],[-43,113],[-34,70]]],
  [232,[[-32,48],[-44,48],[-52,54],[-62,62],[-86,62],[-99,70],[-101,87],[-72,105],[-44,103],[-34,72]]]],BODY,96,80);
 const GT=(x,z,o)=>{on(GR,[x,160,z],[0,-1,0],[0,0,-1],o);return o};
 {const g=new T.Group,s=rs([[-.75,0,.05],[-.75,.17,.08],[-.5,.2,.08],[-.15,.07,.3],[.15,.07,.3],[.5,.2,.08],[.75,.17,.08],[.75,0,.05]]),e=k.ext(s,.36,LEV,.04);g.add(k.rbox(.46,1.62,.03,.12,HOLE,0));g.add(k.frame(.5,1.66,.05,.03,.14,SAT));e.rotation.set(A/2,A/2,0);e.position.set(-.18,0,.03);g.add(e);for(const s1 of[-1,1])for(let i=0;i<3;i++)add(g,k.box(.28,.016,.012,BLK),0,s1*(.5+i*.07),.23);GT(177,-60,g);P('gripzoom',g,{zoom:7})}
 {const o=oval(.19,.4);GT(207,-53,o);P('asg7',o,{press:1,zoom:7})}{const o=pb(.12);GT(210,-66,o);P('asg8',o,{press:1,zoom:7})}
 GT(133,-55,k.rbox(.62,.8,.01,.1,DARK,0));
 const GB=(z,h,o)=>{on(GR,[290,h,z],[-1,0,0],[0,0,-1],o);return o};
 {const g=new T.Group,r=.17;g.add(k.ring(r*1.5,r*1.05,.05,SAT));g.add(k.cyl(r*.98,.075,SAT,{top:r*.9}));add(g,k.cyl(r*.2,.008,M('#c22a33',.45,.1)),0,0,.075);GB(-61,93,g);P('recgrip',g,{press:1,zoom:7,az:.5,at:[.12,.05,.06]})}
 {const g=stick(.15);for(let i=0;i<4;i++){const t=k.text('▲',{h:.035});t.rotation.z=i*A/2;add(g,t,-Math.sin(i*A/2)*.112,Math.cos(i*A/2)*.112,.055)}GB(-79,89,g);P('multig',g,{press:1,zoom:7,az:.75})}
 P('wifi',add(FF,k.rbox(mm(20),mm(52),.012,.12,DARK,0),Z(-60),H(45),-X(100.9)),{zoom:8,az:-.9});
 /* belt: a strap from the rear of the grip round the hand to the front, with a wide pad */
 {const strip=(P0,w,th,m,n=60)=>{const c=new T.CatmullRomCurve3(P0.map(p=>new T.Vector3(X(p[0]),H(p[1]),Z(p[2]))),false,'catmullrom',.5),v=new T.Vector3(.34,.92,-.2).normalize(),pos=[],idx=[];for(let i=0;i<=n;i++){const t=i/n,p=c.getPointAt(t),g=c.getTangentAt(t),u=v.clone().addScaledVector(g,-v.dot(g)).normalize(),o=u.clone().cross(g).normalize(),W=typeof w=='function'?w(t):w;for(const[a,b]of[[-.5,-1],[-.46,1],[.46,1],[.5,-1]]){const q=p.clone().addScaledVector(u,a*mm(W)).addScaledVector(o,b*th/2);pos.push(q.x,q.y,q.z)}}for(let i=0;i<n;i++)for(let j=0;j<4;j++){const a=i*4+j,b=i*4+(j+1)%4;idx.push(a,a+4,b,b,a+4,b+4)}const o=mesh([...pos],[...idx],m);o.geometry=o.geometry.toNonIndexed();o.geometry.computeVertexNormals();return o};
  const path=[[230,82,-98],[222,79,-107],[202,72,-111],[176,62,-110],[151,52,-104],[128,42,-92],[114,35,-78],[112,33,-72]],g=new T.Group;g.add(strip(path,24,.05,RUB));g.add(strip([[224,82,-106.5],[209,75,-111.5],[188,67,-112],[166,58,-109.5],[144,49,-102.5]],t=>49-12*Math.abs(t-.5)**2*4,.11,RUB));
  const lp=k.rbox(.18,1.0,.16,.05,LEV,.03),pl=plane([X(113),H(34),Z(-75)],[1,0,0],[-.3,0,-1]);lp.rotation.z=.35;pl.add(lp);g.attach(pl);sc.add(g);P('belt',g,{zoom:10,n:[0,.2,-1],at:[X(181),H(65),Z(-111)]})}

 /* ===== underside. bx, bz: drawing on p. 12 ===== */
 const BU=k.face(null,'bottom',0,0,0),bx=q=>191+(q-406)/12.7,bz=q=>(435-q)/12.7,U=(x,y,h,o)=>add(BU,o,X(bx(x)),Z(bz(y)),-H(h)),bm=v=>v/12.7/30;
 {const g=new T.Group,V=(x,y,o,z=.03)=>add(g,o,bm(x-600),bm(435-y),z);g.add(k.rbox(bm(642),bm(460),.03,.06,SAT,.01));V(406,435,(()=>{const q=thread(.1,.014);q.add(k.rbox(bm(118),bm(116),.012,.06,DARK,0));return q})());V(781,435,(()=>{const q=thread(.155,.014);q.add(k.rbox(bm(176),bm(174),.012,.08,DARK,0));return q})());V(593,435,k.cyl(.055,.006,HOLE));V(593,435,k.ring(.1,.09,.01,BLK));
  for(const[x,y]of[[317,329],[876,329],[317,543],[876,543]])V(x,y,scr(.075));V(409,552,k.cyl(.12,.012,DARK));for(const y of[250,320,550,622])for(const x of[495,690])V(x,y,k.rbox(.4,.09,.006,.02,DARK,0));P('tripod',U(600,435,0,g),{zoom:7,n:[0,0,1]})}
 for(const[x,y]of[[523,121],[216,614],[321,872],[905,929]])U(x,y,0,scr(.055));U(338,953,0,k.rbox(bm(172),bm(56),.03,.07,RUB,.012));U(1150,417,0,k.rbox(bm(226),bm(202),.006,.06,DARK,0));
 {const g=new T.Group;g.add(k.rbox(.95,.5,.02,.1,DARK,0));add(g,pill(.5,.2,-1),0,0,.02);on(GR,[116,-20,-49],[0,1,0],[1,0,0],g,0,[0,-1,0]);P('servo',g,{zoom:7})}
 build.set=f=>doors.forEach(d=>d(f));
}

const url='https://www.adorama.com/col/productManuals/SOPXWZ280.pdf',img=n=>'https://www.adorama.com/images/Large/sopxwz280'+n+'.jpg';
Guide({title:'Sony PXW-Z280',maker:'Sony',intro:'A 4K handheld camcorder with a 17x zoom lens, a viewfinder and two SxS card slots. Click any part to see what it does.',example:'gain',
 manual:{name:'PXW-Z280V/PXW-Z280T Operating Instructions (PDF)',url,date:'Sony, 2018, software version 6.0, document 4-740-705-18(1), hosted by the dealer Adorama',note:'The product pictures, hosted by Adorama, were used only to check the shape of the 3D model.'},
 door:{open:'Open the covers',close:'Close the covers',set:f=>build.set?.(f)},
 groups:[{id:'side',n:'Operator\'s side',zoom:7},{id:'lens',n:'Lens',zoom:8},{id:'lcd',n:'Screens and playback',zoom:7},{id:'top',n:'Handle',zoom:7},{id:'mic',n:'Microphones',zoom:7},{id:'grip',n:'Grip',zoom:7},{id:'cards',n:'Cards and power',zoom:7,open:1},{id:'conn',n:'Connectors',zoom:7,open:1},{id:'base',n:'Underside',zoom:8}],
 views:{three:{n:'Overview',az:-38,el:18,d:26,t:[0,0,.6]},side:{n:'Operator\'s side',az:0,el:3,d:24,t:[0,0,0]},front:{n:'Front',az:-90,el:3,d:20,t:[-4,0,.5]},rear:{n:'Rear',az:90,el:4,d:21,t:[4,0,.8]},right:{n:'Grip side',az:180,el:5,d:24,t:[0,0,0]},top:{n:'Top',az:0,el:80,d:26},under:{n:'Underside',az:0,el:-70,d:26}},
 center:[0,0,.4],floor:-3.35,dist:27,controls,build,start:{n:'Pick a control',what:'Drag to turn the camcorder. Click a button, switch or connector to read what it does, or start with the buttons below the model.'},
 tasks:[
 {n:'Make the picture brighter or darker with gain',say:'raise gain, lower gain, less gain, more gain, too dark, noisy, iso, versterking',steps:['Turn full auto mode off, and set Camera > Auto Exposure > AGC to Off.','Move the GAIN switch to L, M or H. From the factory these are 0, 9 and 18 dB, so L is the least gain and H the most.','To change the values, open Camera > Gain in the menu.'],c:['gain','fullauto'],go:G('Gain','Gain<L>'),p:[35,102]},
 {n:'Set the white balance with a white card',say:'awb, colours look wrong, colour temperature, witbalans',steps:['Set WHT BAL to A. Position B is automatic from the factory.','Put white paper in the same light as your subject and zoom in until it fills the screen.','Set the brightness with the iris, by hand.','Press WB SET. The value is stored in memory A.'],c:['whtbal','irisring','wbset'],go:'act:wbset',p:[37,38]},
 {n:'Darken a bright scene with the ND filter',say:'too bright, overexposed, neutral density, te licht',steps:['Set the ND FILTER mode switch to PRESET.','Move the ND FILTER switch from CLEAR to 1, 2 or 3 until the picture is right. From the factory these let through 1/4, 1/16 and 1/64 of the light, so 3 is the darkest.'],c:['ndmode','ndsw'],go:G('ND Filter'),p:36},
 {n:'Let the camcorder set the ND filter',say:'auto nd, automatic exposure, variable nd',steps:['Set the ND FILTER mode switch to VARIABLE.','Set the ND FILTER switch to 1, 2 or 3.','Set Camera > Auto Exposure > Auto ND Filter to On.'],c:['ndmode','ndsw'],go:G('Auto Exposure','Auto ND Filter'),p:[36,103]},
 {n:'Set the iris by hand',say:'aperture, depth of field, diafragma, f-stop',steps:['Turn full auto mode off.','Set the IRIS switch to MANUAL.','Turn the iris ring.'],c:['fullauto','irissw','irisring'],p:35},
 {n:'Focus by hand',say:'manual focus, blurry, not sharp, scherpstellen',steps:['Pull the focus ring back toward the camcorder for full manual focus.','Turn the ring while you watch the screen.','Press ASSIGN 8 on the grip to magnify the picture.'],c:['focus','asg8'],p:[33,34]},
 {n:'Change the shutter speed',say:'motion blur, flicker, sluitertijd',steps:['Turn full auto mode off, and set Camera > Auto Exposure > Auto Shutter to Off.','Set the SHUTTER switch to ON.','Set the speed or angle under Camera > Shutter.'],c:['shutter','menu'],go:G('Shutter','Shutter Speed'),p:[35,36,103]},
 {n:'Format a card',say:'erase card, empty card, wipe, kaart wissen',steps:['Press MENU and choose Media > Format Media.','Choose Media(A) or Media(B), then Execute.','Choose Execute again. This erases everything on the card.'],c:['menu','slota','slotb'],go:G('Format Media'),p:[26,27,122]},
 {n:'Set the sound level by hand',say:'audio too loud, too quiet, volume, geluid harder zachter',steps:['Turn the AUDIO LEVEL dial of the channel away from AUTO, to a value from 0 to 10. A higher number is louder.'],c:['lev1','lev2'],p:40},
 {n:'Connect a microphone that needs 48 V',say:'phantom power, xlr mic, fantoomvoeding',steps:['Set the CH1 switch to EXT.','Set the INPUT1 switch to MIC+48V.','Put the microphone in the holder and plug its cable into AUDIO INPUT1.'],c:['ch1sw','input1sw','micholder','xlr1'],p:39}],
 menus:{frame:'menu.html',title:'Screen and menus',intro:'A working copy of the shooting screen and menus, so you can practise before you touch a real one. Turn and press the dial, or choose a page from the list. It has all 107 pages of the setup menu with their choices, and the factory values where Sony gives them.',tabs},
 modelNote:'The manual has no dimension drawing. The shape is measured from Sony\'s product pictures from the side, front and top, and set to the size in the manual. The rear connectors and the underside follow the drawings on pages 10 and 12. No maker logos are shown.',
 unsure:['The curved shape of the grip and the belt. Sony shows them only in line drawings.','The size and height of the parts on the grip side: IN/OUT, REMOTE, the cable clamper and the air inlet.','How deep the battery attachment is, and how the card slot cover moves when it opens.','The exact place of the ZOOM switch. The manual only points to the bottom, at the front of the grip.','The contacts inside the connectors and shoes, and the PUSH button on the lens hood.'],
 gaps:['The manual covers the PXW-Z280V and the PXW-Z280T.',
 'The manual does not draw the setup menu or the status screens. It draws the shooting screen, the thumbnail screen and Clip Properties. The simulator shows the other pages as plain lists with the names and choices from the manual.',
 'Where the manual gives no factory value or step size, the simulator leaves it out.',
 'The numbers on the lens for iris, zoom and distance cannot be read in Sony\'s pictures, so they are left off.',
 'The manual does not say which way the IN/OUT and ZOOM switches point for each position.',
 'No Sony source we found shows the small print beside the rear connectors, or beside the buttons on the grip, clearly enough to read, so it is left off the model.',
 'The model shows the LCD screen opened to the side and facing the rear, as on page 12. Sony\'s 178.4 mm width counts it closed.',
 'A battery, memory cards and the shoulder strap are not on the model.'],
 sources:[['three-quarter front',''],['three-quarter rear','_1'],['operator\'s side','_2'],['top','_3'],['front','_4']].map(([n,i])=>({n:'Sony product picture, '+n+' (hosted by Adorama)',url:img(i)}))});
}

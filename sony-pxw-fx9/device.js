/* Sony PXW-FX9. Source: PXW-FX9V/PXW-FX9K Operation Manual 5-011-867-12(1), Sony, 2019. Printed page = PDF page. */
{
/* link to a menu setting by its names, so it keeps working when menus.js is made again */
const G=(t,n)=>{for(const m in MENU)for(const p of MENU[m])if(p.t==t){const i=n?p.i.findIndex(i=>i.n==n):0;if(i<0)throw Error('No item '+n);return t+'|'+i}throw Error('No menu page '+t)};
const ASG='You can give it another job with Project > Assignable Button.',MFD='turn the multi-function dial',PH='Press and hold it';
const as=(i,g,job,x={})=>({id:'asg'+i,n:'ASSIGN '+i+' button',label:String(i),g,what:job?job:'Has no function from the factory. You can give it one.',use:job?ASG:'Choose the job with Project > Assignable Button.',p:[x.pg||7,41],k:'user button custom '+(x.k||''),go:G('Assignable Button','<'+i+'>')});
const controls=[
/* control side, front */
{id:'rec',n:'Record START/STOP button',label:'REC',g:'side',what:'Starts and stops recording.',use:'The HOLD switch can lock it. With Simul Rec on, you can give this button and the button on the handle a card each.',p:[6,29,44],k:'record start stop',go:G('Simul Rec','Rec Button Set'),try:[['Press it','rec']]},
{id:'hold',n:'HOLD switch',label:'HOLD',g:'side',what:'Locks the controls, so you cannot change something by accident.',use:'You choose in the menu if it also locks the record button and the grip remote control.',p:[6,99],k:'lock buttons do nothing',go:G('HOLD Switch Setting')},
{id:'nmark',n:'N mark',label:'N',g:'side',what:'Touch it with an NFC phone to make a wireless connection. First start NFC in the menu.',p:[6,49],k:'nfc smartphone wifi',go:G('Wireless LAN','NFC')},
{id:'vol',n:'VOLUME buttons',label:'VOL − +',g:'side',what:'Set the volume of the speaker, the headphones and the warning sound.',p:[6,29],k:'loud quiet headphones speaker',go:G('Audio Output','Monitor CH')},
{id:'speaker',n:'Built-in speaker',g:'side',what:'Plays the sound during playback, and the warning sounds.',spec:[['Sound','Mono']],p:[6,29,139],k:'monitor audio',go:G('Audio Output','Alarm Level')},
{id:'ndpos',n:'ND FILTER POSITION up/down buttons',label:'ND + / −',g:'side',what:'Choose the ND filter, which darkens a scene that is too bright.',pos:[['PRESET mode','Clear, 1, 2 or 3. You set the strength of 1, 2 and 3 in the menu'],['VARIABLE mode','CLEAR or On']],use:'If you change to or from CLEAR while you record, the edge of the filter shows in the picture and its sound is recorded.',p:[6,37],k:'neutral density too bright overexposed',go:G('ND Filter'),try:[['Press it','nd']]},
{id:'ndled',n:'ND CLEAR LED',g:'side',what:'Belongs to the ND filter position CLEAR.',p:[6,37],k:'lamp neutral density'},
{id:'ndsw',n:'ND PRESET/VARIABLE switch',label:'PRESET / VARIABLE',g:'side',what:'Chooses how the ND filter works.',pos:[['PRESET','Three fixed strengths, 1 to 3'],['VARIABLE','Any strength from 1/4 to 1/128, with the ND VARIABLE dial or automatic']],p:[6,37,138],k:'neutral density',go:G('ND Filter'),try:[['Move it','ndmode']]},
{id:'ndauto',n:'ND VARIABLE AUTO button',label:'ND AUTO',g:'side',what:PH+' until Auto is selected. The ND filter then sets the brightness by itself. Hold it again to choose Manual.',use:'Set the switch to VARIABLE and turn the filter on with the + button first.',p:[6,37],k:'automatic exposure neutral density',try:[['Hold it','andf']]},
{id:'nddial',n:'ND VARIABLE dial',label:'ND VARIABLE',g:'side',what:'Sets the strength of the ND filter by hand in VARIABLE mode.',use:'If you turn it down from 1/4 the filter goes to CLEAR. You can switch that off in the menu.',p:[6,37],k:'neutral density brighter darker',go:G('ND Dial')},
{id:'status',n:'STATUS button',label:'STATUS',g:'side',what:'Shows the status screens in the viewfinder: camera, sound, project, outputs, buttons, battery, cards and network.',use:'It does not work while the focus magnifier is on.',p:[6,13,34],k:'info overview check',go:'act:status',try:[['Press it','status']]},
{id:'afled',n:'FOCUS AUTO LED',g:'side',what:'Lights when auto focus is on.',p:[6,31],k:'lamp autofocus'},
{id:'focussw',n:'FOCUS switch',label:'FOCUS',g:'side',what:'Chooses auto focus or manual focus.',pos:[['AUTO','Auto focus. Needs a lens that supports it'],['MAN','Focus with the lens ring']],use:'If the lens has its own focus switch, set that to AF/MF or AF.',p:[6,31],k:'af mf autofocus sharp blurry',go:G('Focus','Focus Area')},
{id:'pushaf',n:'PUSH AUTO FOCUS button',label:'PUSH AUTO',g:'side',what:'Works while you hold it. In manual focus it gives auto focus. In auto focus it gives manual focus.',use:'Push AF Mode in the menu chooses normal or single-shot auto focus.',p:[6,33,34],k:'af mf autofocus sharp',go:G('Focus','Push AF Mode')},
{id:'iris',n:'IRIS function button',label:'IRIS',g:'side',what:'Press it to set the iris: the value turns white and you '+MFD+'. Press and hold it to choose Auto or Manual.',use:'If the lens has an Auto Iris switch, that must be at AUTO.',p:[6,36],k:'aperture exposure depth of field brighter darker',go:'act:iris',try:[['Press it','iris']]},
{id:'pushiris',n:'PUSH AUTO IRIS button',label:'PUSH AUTO',g:'side',what:'Sets the iris automatically while you hold it. When you let go, the old value returns.',p:[6,36],k:'aperture exposure'},
{id:'gain',n:'ISO/GAIN function button',label:'ISO/GAIN',g:'side',what:'Press it to set the gain or ISO: the value turns white and you '+MFD+'. Press and hold it to choose Auto or Manual.',use:'In Cine EI mode it sets the exposure index, because the base sensitivity is fixed.',p:[6,36,37],k:'sensitivity agc ei noise brighter',go:G('ISO/Gain/EI'),try:[['Press it','gain'],['Hold it','agc']]},
{id:'wb',n:'WHT BAL function button',label:'WHT BAL',g:'side',what:'Press it to set the colour temperature with the multi-function dial. Press and hold it to choose ATW (automatic), Manual or a preset value.',spec:[['Presets, Custom mode','3200K, 4300K, 5600K, 6300K'],['Presets, Cine EI mode','3200K, 4300K, 5500K']],use:'ATW does not work in Cine EI mode.',p:[6,38],k:'white balance awb kelvin colour',go:G('White'),try:[['Press it','wbal'],['Hold it','atw']]},
{id:'shutter',n:'SHUTTER function button',label:'SHUTTER',g:'side',what:'Press it to set the shutter: the value turns white and you '+MFD+'. Press and hold it to choose Auto, Speed, Angle or Off.',spec:[['Speed at 23.98P','64F to 1/8000 second'],['Angle','5.6 to 360 degrees, 2 to 64 frames']],use:'Auto shutter does not work in Cine EI mode.',p:[6,37,138,139],k:'motion blur flicker banding',go:G('Shutter'),try:[['Hold it','ash']]},
{id:'gainsw',n:'ISO/GAIN switch',label:'L M H',g:'side',what:'Chooses one of three stored gain or ISO values. In Cine EI mode it chooses the exposure index.',pos:[['H','High value'],['M','Middle value'],['L','Low value']],p:[6,36,37],k:'gain select sensitivity',go:G('ISO/Gain/EI','ISO/Gain<H>')},
{id:'wbsw',n:'WHT BAL switch',label:'B A PRESET',g:'side',what:'Chooses the white balance memory.',pos:[['B','Memory B. Can also be set to ATW'],['A','Memory A'],['PRESET','A fixed value, 3200K from the factory']],p:[6,38],k:'white balance select',go:G('White Setting','White Switch<B>')},
as(9,'side','',{pg:6}),
{id:'airin',n:'Air inlet',g:'side',what:'Lets cooling air in. Do not cover it.',p:6,k:'fan hot ventilation',go:G('Fan Control')},
{id:'power',n:'POWER switch',label:'POWER',g:'side',what:'Turns the camcorder on and off.',use:'Set it to off before you connect a battery or the AC adaptor. If the camcorder does not start, take the power away, wait about 30 seconds and try again.',p:[6,16,29],k:'on off start'},
{id:'powerled',n:'POWER indicator',g:'side',what:'Lights when the camcorder is on.',p:[6,29],k:'lamp'},
/* control side, rear */
as(1,'side2','Turns Slow & Quick Motion on and off. Press and hold it to choose the frame rate.',{k:'slow motion s&q'}),as(2,'side2',''),as(3,'side2',''),
{id:'display',n:'DISPLAY button',label:'DISPLAY',g:'side2',what:'Shows or hides the information in the viewfinder.',use:'The focus area frame stays on.',p:[7,10,31],k:'hide text overlay',go:G('Display On/Off'),try:[['Press it','display']]},
as(7,'side2',''),as(8,'side2',''),
{id:'slotsel',n:'SLOT SELECT button',label:'SLOT SELECT',g:'side2',what:'Chooses the XQD card that records, A or B.',use:'It does not work during playback.',p:[7,29],k:'card media switch'},
...[1,2].flatMap(i=>[
{id:'ch'+i+'in',n:'CH'+i+' INPUT select switch',label:'EXT INT MI SHOE',g:'side2',what:'Chooses the sound for channel '+i+'.',pos:[['EXT',i==1?'The INPUT1 connector':'The INPUT2 connector. The menu can change this to INPUT1'],['MI SHOE','A microphone or adaptor on the Multi Interface Shoe'],['INT','The internal microphone']],p:[7,39,131],k:'audio source microphone xlr no sound',go:G('Audio Input','CH2 EXT Input Select')},
{id:'ch'+i+'am',n:'CH'+i+' (AUTO/MAN) switch',label:'AUTO / MAN',g:'side2',what:'Chooses how the level of channel '+i+' is set.',pos:[['AUTO','Automatic'],['MAN','With the AUDIO LEVEL dial']],use:i==2?'If one of the two INPUT select switches is at INT, channel 2 follows the switch and dial of channel 1.':'',p:[7,39],k:'audio agc volume'}]),
...[1,2,3,4].map(i=>({id:'lvl'+i,n:'AUDIO LEVEL (CH'+i+') dial',label:'CH-'+i,g:'side2',what:'Sets the recording level of channel '+i+' by hand, from 0 to 10.',use:i<3?'Set the CH'+i+' switch to MAN first.':'Set CH'+i+' Level Control in the Audio menu to Manual first.',p:[7,39,i<3?131:132],k:'volume gain loud quiet sound',go:i<3?G('Audio Input','CH'+i+' Level'):G('Audio Input','CH'+i+' Level Control'),try:[['See the sound status','audio']]})),
{id:'thumb',n:'THUMBNAIL button',label:'THUMBNAIL',g:'side2',what:'Shows the recordings as small pictures, to play or edit them.',p:[7,62],k:'playback play clips review',go:'act:thumb',try:[['Press it','thumb']]},
{id:'menu',n:'MENU button',label:'MENU',g:'side2',what:'Opens and closes the menu in the viewfinder.',use:'It does not work while the focus magnifier is on.',p:[7,34,65],k:'settings setup',go:'act:menu',try:[['Press it','menu']]},
{id:'dpad',n:'Arrow buttons and SET button',label:'SET',g:'side2',what:'Move through the menu, the thumbnails and the focus area. SET confirms.',use:'Press and hold SET to move the focus area back to the centre.',p:[7,31,63],k:'up down left right cursor navigate'},
{id:'cancel',n:'CANCEL/BACK button',label:'CANCEL/BACK',g:'side2',what:'Goes back, cancels, or stops playback of the last recording.',p:[7,30,63],k:'return exit'},
/* cards */
{id:'mediadoor',n:'Media cover',g:'cards',what:'Covers the card slots. Open it to put in or take out a card.',use:'While it is open, planning data cannot be sent over the network.',p:[25,26,46],k:'door lid slot'},
{id:'doorlatch',n:'Latch of the media cover',g:'cards',what:'Holds the media cover closed.',p:8,k:'open door'},
...['A','B'].flatMap(s=>[
{id:'xqd'+s,n:'XQD card slot '+s,label:s,g:'cards',open:1,what:'For an XQD memory card. Insert it with the XQD label facing left.',use:'To take the card out, press it in lightly. Use a G-series card for the heaviest formats. The manual has a table.',p:[8,25,26],k:'memory card media storage',go:G('Format Media','Media('+s+')')},
{id:'acc'+s,n:'Access indicator, slot '+s,g:'cards',open:1,what:'Shows what the card in slot '+s+' is doing.',pos:[['Red','Busy. Do not take the card out'],['Green','The card can be used'],['Off','Safe to take the card out']],p:[8,26,29],k:'lamp led'}]),
{id:'sdslot',n:'UTILITY SD/MS card slot',label:'UTILITY SD/MS',g:'cards',open:1,what:'For an SD card or a Memory Stick. It holds proxy recordings, your settings and software updates.',use:'Insert the card with the label facing right. Proxy recording needs an SD card.',p:[8,28,48],k:'proxy settings firmware update',go:G('Proxy Rec')},
{id:'accSD',n:'SD card access indicator',g:'cards',open:1,what:'Red means that the card is being read or written. Take it out only when the light is off.',p:[8,28],k:'lamp led'},
/* front */
{id:'mount',n:'E-mount',g:'front',what:'Holds an E-mount lens. An A-mount lens fits with an adaptor that you buy separately.',use:'Turn the camcorder off before you change the lens. Line up the white marks, put the lens in and turn the lens lock ring counterclockwise.',p:[4,20,21,138],k:'lens attach change bayonet'},
{id:'lockring',n:'Lens lock ring',label:'LOCK',g:'front',what:'Locks the lens. Turn it counterclockwise to lock and clockwise to release.',p:[4,20,21],k:'lens attach remove lever'},
{id:'stopper',n:'Lens lock ring stopper',label:'RELEASE',g:'front',what:'Stops the lock ring from turning by accident. Release it before you turn the ring.',use:'If it does not go back by itself after you fit a lens, move it to the lock position by hand.',p:[4,20,21],k:'lens remove'},
{id:'lockpin',n:'Lens lock pin',g:'front',what:'Belongs to the lock of the lens mount.',p:[4,20]},
{id:'sensor',n:'Image sensor',g:'front',what:'Full-frame CMOS sensor. It can also use a smaller part of its surface, set with Imager Scan Mode.',spec:[['Size','35 mm full frame'],['Pixels','20.5 million in total'],['Base ISO, Cine EI mode','800 and 4000'],['Latitude','15+ stops']],use:'Do not point the camcorder at the sun without a cap.',p:[4,20,138],k:'imager crop super 35',go:G('Rec Format','Imager Scan Mode')},
{id:'contacts',n:'Lens signal contacts',g:'front',what:'Carry the signals between the camcorder and the lens.',p:4,k:'electronic pins lens not recognised'},
{id:'mfdial',n:'Multi-function dial',g:'front',what:'Turn it to choose and press it to confirm, in the menu and in the direct menu.',use:'With no menu open, press it for the direct menu. You can also give it a job of its own, such as iris. From the factory it has none.',p:[4,36,41],k:'wheel jog knob',go:G('Multi Function Dial'),try:[['Press it','direct']]},
{id:'wbset',n:'WB SET button',label:'WB SET',g:'front',what:'Measures the white balance.',use:'Choose memory A or B, fill the picture with something white in the same light, set the brightness and press it. The value goes into that memory.',p:[4,38],k:'white balance awb auto white',go:G('White'),try:[['Press it','wbset']]},
{id:'tallyf',n:'Recording/tally lamp, front',g:'front',what:'Lights while you record. It flashes when the card or the battery is nearly empty.',p:[4,29,118],k:'red light on air',go:G('Tally','Front')},
{id:'tape',n:'Tape measure hook',g:'front',what:'Sits exactly level with the image sensor. Hook a tape measure on it to measure the distance to your subject.',p:4,k:'focus distance film plane'},
/* handle */
{id:'handle',n:'Handle',g:'handle',what:'For carrying the camcorder. The GPS receiver, a record button and a zoom lever are built into it.',use:'You can take it off by removing the four screws. Then cover the handle connector on the body with the supplied cap.',p:[4,5,45],k:'grip top carry'},
{id:'hscrews',n:'Handle screws',g:'handle',what:'Four screws that hold the handle. Remove them to take the handle off.',p:5,k:'remove detach'},
{id:'hrec',n:'Handle record START/STOP button',label:'HOLD',g:'handle',what:'Starts and stops recording. The lever around it locks the button.',p:[4,44],k:'record lock lever',go:G('Simul Rec','Rec Button Set'),try:[['Press it','rec']]},
{id:'hzoom',n:'Handle zoom lever',g:'handle',what:'Zooms the lens. You choose the speed in the menu: Low, High or Variable.',p:[4,99],k:'power zoom servo tele wide',go:G('Handle Zoom')},
{id:'mishoe',n:'Multi Interface Shoe',g:'handle',what:'For a shoe microphone, a wireless microphone receiver, or an XLR adaptor for two more channels.',use:'Set the CH INPUT switch to MI SHOE. For the XLR-K2M and XLR-K3M, take the microphone holder off first.',spec:[['Contacts','21 pins']],p:[4,39,40,139],k:'hot shoe uwp wireless audio',go:G('Audio Input','CH3 Input Select')},
{id:'accshoe',n:'Accessory shoe',g:'handle',what:'Holds an accessory, such as a lamp.',use:'It comes off after you slide out the spring and remove four screws.',p:[4,5],k:'cold shoe light mount'},
{id:'gps',n:'GPS module antenna',label:'GPS',g:'handle',what:'Receives the GPS signal, so the place is stored with each recording.',use:'Keep your hand off it if the position is not found. GPS works only with the handle fitted, and it is on from the factory.',p:[4,45,99],k:'location position',go:G('GPS')},
{id:'topholes',n:'Extension screw holes',g:'handle',what:'For accessories on top of the body.',spec:[['1/4-20 UNC','6 holes, screw 7.0 mm or shorter'],['3/8-16 UNC','2 holes, screw 10.0 mm or shorter']],use:'With the handle on, only two of the 1/4 inch holes are free. The others are under the handle or hold its screws.',p:5,k:'thread mount rig cage'},
{id:'topclamp',n:'Cable clamper for the viewfinder cable',g:'handle',what:'Keeps the viewfinder cable in place.',p:18,k:'cable holder'},
{id:'hooks',n:'Strap loop',g:'handle',what:'A loop at the rear of the handle. The manual draws it but does not name it. "Strap loop" is our name.',p:[4,8],k:'belt'},
/* viewfinder, microphone holder */
{id:'vf',n:'Viewfinder',g:'vf',what:'Shows the picture, the information and the menu.',spec:[['Screen','LCD, 8.8 cm (3.5 inch), 16:9'],['Pixels','1280 x 720']],use:'Turn the camcorder off before you fit or remove it. The supplied eyepiece clips onto it.',p:[8,18,19,20,139],k:'screen monitor lcd display eyepiece loupe',go:G('VF Setting')},
{id:'peaking',n:'PEAKING button',label:'PEAKING',g:'vf',what:'Marks the sharp edges in the viewfinder, to help you focus.',p:[8,94],k:'focus assist sharp',go:G('Peaking'),try:[['Press it','peaking']]},
{id:'zebra',n:'ZEBRA button',label:'ZEBRA',g:'vf',what:'Shows stripes on parts of the picture with a chosen brightness.',p:[8,94],k:'exposure overexposed stripes',go:G('Zebra'),try:[['Press it','zebra']]},
as(10,'vf','Turns the focus magnifier on: 3 times larger, then 6 times, then off.',{pg:8,k:'zoom in sharp focus'}),
{id:'mirror',n:'MIRROR switch',label:'MIRROR',g:'vf',what:'Flips the picture in the viewfinder. The recording does not change.',pos:[['B/T','For a viewfinder that faces the subject: left and right are swapped'],['ROT','For a viewfinder turned 180 degrees: picture and text are upside down']],p:[8,19],k:'selfie rotate flip upside down'},
{id:'vfhooks',n:'Eyepiece attachment hooks',g:'vf',what:'Hold the supplied eyepiece. Hook it on at the top, clip it at the bottom, and push the lock plate.',p:[8,20],k:'loupe eyecup'},
{id:'vfarm',n:'Viewfinder clamps and arm',g:'vf',what:'Hold the viewfinder on the microphone rod. Loosen the clamp levers to move it and tighten them again.',use:'If a lever is in the way, pull it off, turn it and put it back. Check that everything is tight.',p:[18,19],k:'mount bracket rod lever position'},
{id:'vfcable',n:'Viewfinder cable',g:'vf',what:'Goes from the viewfinder to the viewfinder connector on the body.',p:18,k:'no picture'},
{id:'rod',n:'Microphone rod',g:'vf',what:'Carries the microphone holder on one side and the viewfinder on the other.',use:'Loosen the screw to pull the rod out. Turn the camcorder off and put the body cap on first.',p:18,k:'15 mm bar tube'},
{id:'micholder',n:'Microphone holder',g:'vf',what:'Holds a microphone.',p:18,k:'shotgun mic mount clamp'},
{id:'miclever',n:'Clamp lever of the microphone holder',g:'vf',what:'Loosen it to turn the holder forward or backward.',p:18,k:'tighten'},
/* grip side */
{id:'wifi',n:'Wi-Fi antenna',g:'grip',what:'Behind the surface of the body here. Used for the wireless connection.',p:[4,49],k:'wireless lan network',go:G('Wireless LAN')},
{id:'airout',n:'Air outlet',g:'grip',what:'Lets warm air out. Do not cover it.',p:4,k:'fan hot ventilation',go:G('Fan Control')},
{id:'vfconn',n:'Viewfinder connector',g:'grip',what:'For the cable of the viewfinder.',spec:[['Connector','40 pins']],use:'If you pull the cable out while the camcorder is on, it restarts.',p:[4,18,139],k:'vf no picture'},
{id:'remote',n:'REMOTE connector',label:'REMOTE',g:'grip',what:'For a remote control that uses LANC.',spec:[['Connector','2.5 mm, 3-pole']],p:[4,139],k:'lanc zoom focus control'},
{id:'usb',n:'USB/multi connector',label:'MULTI',g:'grip',what:'For the cable of the grip remote control, or for a USB cable to a computer.',spec:[['Type','USB 2.0, micro B'],['Use with a computer','Shows the XQD cards as a drive']],p:[4,21,112,139],k:'pc mac mass storage grip'},
{id:'clamps',n:'Cable clamper',g:'grip',what:'Holds the cable of the grip remote control, so nobody pulls it out of the connector.',p:21,k:'cable holder'},
...[1,2].map(i=>({id:'input'+i,n:'INPUT'+i+' connector',label:'INPUT '+i,g:'grip',what:'Sound input for a microphone or a mixer.',spec:[['Connector','XLR, 3-pin, female'],['Level in the MIC positions','-30 to -80 dBu']],use:'Set the INPUT'+i+' switch to match what you connect.',p:[8,39,139],k:'audio xlr mic phantom sound in',go:G('Audio Input','INPUT'+i+' MIC Reference')})),
...[1,2].map(i=>({id:'in'+i+'sw',n:'INPUT'+i+' (LINE/MIC/MIC+48V) switch',label:'LINE MIC +48V',g:'grip',what:'Tells the camcorder what is connected to INPUT'+i+'.',pos:[['LINE','A mixer or another line source. Also use this when nothing is connected'],['MIC','A dynamic microphone, or one with its own battery'],['MIC+48V','A microphone that needs phantom power']],use:'48 V can damage a device that is not made for it. Check before you connect.',p:[4,39],k:'phantom power microphone hum noise'})),
{id:'intmic',n:'Internal microphone',g:'grip',what:'Records the sound around you, for a voice note or to match recordings from other devices.',spec:[['Sound','Mono']],p:[8,39,139],k:'mic built-in narration'},
{id:'iosw',n:'IN/OUT select switch',label:'IN / OUT',g:'grip',what:'Turns the TC and GENLOCK connectors into inputs or outputs.',pos:[['IN','TC IN and GENLOCK IN'],['OUT','TC OUT and REF OUT']],p:[8,111],k:'timecode sync jam'},
{id:'rosette',n:'Grip attachment',g:'grip',what:'For the arm of the grip remote control. Tighten the screw well.',use:'Do not carry the camcorder by the grip alone.',p:[4,21,22],k:'rosette arm handgrip'},
/* rear */
{id:'battery',n:'Battery pack',g:'rear',what:'Push it in as far as it goes, then slide it down until it locks. The model shows the BP-U35.',spec:[['Types','BP-U35, BP-U60, BP-U70, BP-U90'],['Running time with the BP-U35','about 54 minutes']],use:'The camcorder does not charge it. Use the BC-U1A or BC-U2A charger. The time is for recording 4K at 59.94P with a lens and the viewfinder.',p:[8,16,17,138],k:'power accu charge',go:G('Camera Battery Alarm')},
{id:'battrel',n:'BATT RELEASE button',label:'BATT RELEASE',g:'rear',what:'Press and hold it, slide the battery up and pull it out.',use:'Turn the camcorder off first.',p:[8,16],k:'remove battery'},
{id:'battatt',n:'Battery pack attachment',g:'rear',what:'The grooves and contacts that hold the battery.',p:[8,16],k:'battery slot'},
{id:'dcin',n:'DC IN connector',label:'19.5V',g:'rear',open:1,what:'For the supplied AC adaptor. It is behind a cover.',spec:[['Voltage','19.5 V DC (18.0 to 20.5 V)'],['Power use','about 35.2 W, or 36.8 W with SDI and HDMI in use']],use:'You can connect it while the camcorder runs on the battery.',p:[8,16,17,138,139],k:'mains power supply',go:G('Camera DC IN Alarm')},
{id:'tallyr',n:'Recording/tally lamp, rear',g:'rear',what:'Lights while you record. It flashes with a warning.',p:[8,29,118],k:'red light',go:G('Tally','Rear')},
{id:'airrear',n:'Air inlet, rear',g:'rear',what:'Lets cooling air in. Do not cover it.',p:8,k:'fan hot'},
{id:'extcon',n:'Cover of the extension unit connector',g:'rear',what:'Under this cover is the connector for the optional XDCA-FX9 extension unit. Remove two screws to take it off.',spec:[['Connector','144 pins']],use:'With the XDCA-FX9 on, you cannot use the battery of the camcorder.',p:[8,23,139],k:'xdca v-mount battery extension'},
{id:'sdi1',n:'SDI OUT 1 connector',label:'SDI OUT 1',g:'rear',what:'Sends the picture to a monitor or recorder.',spec:[['Connector','BNC, 75 ohm'],['Signal','12G-SDI, 3G-SDI (Level A/B), HD-SDI']],use:'If the camcorder is on, connect the cable to the other device first.',p:[8,110,115,139],k:'video output monitor 4k',go:G('Output Format','SDI1')},
{id:'sdi2',n:'SDI OUT 2 connector',label:'SDI OUT 2',g:'rear',what:'A second output for a monitor or recorder.',spec:[['Connector','BNC, 75 ohm'],['Signal','3G-SDI (Level A/B), HD-SDI']],p:[8,110,115,139],k:'video output monitor',go:G('Output Format','SDI2')},
{id:'tc',n:'TC IN/TC OUT connector',label:'TC',g:'rear',what:'Timecode in or out. The IN/OUT switch chooses.',spec:[['Connector','BNC']],use:'To follow another device, set Timecode to Preset and Free Run, and also supply its reference signal.',p:[8,111,139],k:'timecode sync jam lock',go:G('Timecode')},
{id:'genlock',n:'GENLOCK IN/REF OUT connector',label:'GENLOCK / REF',g:'rear',what:'Sync signal in or out. The IN/OUT switch chooses.',spec:[['Connector','BNC']],use:'The signal must fit the frequency of your recording format. The manual has a table.',p:[8,111,139],k:'reference sync multi camera',go:G('Output Format','REF')},
{id:'hdmi',n:'HDMI OUT connector',label:'HDMI',g:'rear',what:'Sends the picture to a TV or monitor. Use a high-speed HDMI cable.',spec:[['Connector','Type A, 19 pins']],p:[8,110,115,139],k:'video output monitor tv',go:G('Output Format','HDMI')},
{id:'phones',n:'Headphone jack',g:'rear',what:'For headphones, to listen to the sound that you record or play.',spec:[['Connector','Stereo mini jack']],p:[8,29,139],k:'headphones audio monitor earphones',go:G('Audio Output','Headphone Out')},
/* underside */
{id:'tripod',n:'Tripod screw holes',g:'base',what:'For a tripod or a tripod plate.',spec:[['Threads','1/4-20 UNC and 3/8-16 UNC'],['Screw length','5.5 mm or shorter']],use:'Always use these holes. The tripod mount on the lens may cause damage.',p:[8,21],k:'mount plate'},
{id:'pad',n:'Shoulder pad',g:'base',what:'Rests on your shoulder. Loosen its three screws to slide it forward or backward.',p:[4,22],k:'balance comfortable'}];
const how=(n,what,p,x={})=>({n,what,p,...x}),W=(n,what,p=118)=>({n,what,p});
const tabs=[
{n:'How to',items:[
 how('Record a first clip','Insert an XQD card, turn the camcorder on and press REC. Press it again to stop.',29,{go:'act:rec'}),
 how('Choose Custom or Cine EI mode','Custom sets the picture while you shoot. In Cine EI you finish the look later. Set it under Base Setting.',[24,80],{go:G('Base Setting','Shooting Mode')}),
 how('Choose the recording format','Open Rec Format and set the frequency, the part of the sensor, the codec and the size.',80,{go:G('Rec Format')}),
 how('Choose the base sensitivity','Use Low or ISO 800 in normal light, and High or ISO 4000 in low light. The noise does not increase.',36,{go:G('ISO/Gain/EI','Base Sensitivity')}),
 how('Record on two cards at the same time','Set Simul Rec to On. It does not work with 3840x2160, Slow & Quick Motion or Picture Cache Rec.',44,{go:G('Simul Rec')}),
 how('Go on recording when a card is full','Put a card in both slots. The camcorder changes over by itself. Replace the full card when its light is off.',29),
 how('Record a small proxy file as well','Put an SD card in the UTILITY slot and set Proxy Rec to On. This turns Slow & Quick Motion, Interval Rec, Picture Cache Rec, Simul Rec and 4K & HD (Sub) Rec off.',48,{go:G('Proxy Rec')}),
 how('Record 4K and HD together','Set 4K & HD (Sub) Rec to On. The HD copy goes on the same XQD card.',45,{go:G('4K & HD (Sub) Rec')}),
 how('Record what happened before you pressed REC','Set Picture Cache Rec to On and choose the time. How long it can be depends on the format.',[43,44],{go:G('Picture Cache Rec')}),
 how('Record a time lapse','Set Interval Rec to On, then the interval and the number of frames. No sound is recorded.',[42,43],{go:G('Interval Rec')}),
 how('Use the direct menu','Press the multi-function dial. Turn it to an orange item, press, choose and press again.',41,{go:'act:direct'}),
 how('Choose the focus area','Flexible Spot, Zone or Wide. Move the area with the arrow buttons and hold SET for the centre.',31,{go:G('Focus','Focus Area')}),
 how('Keep a face sharp','Choose Face Priority AF or Face Only AF. You can also register one face that gets priority.',[34,35],{go:G('Focus','Face Detection AF')}),
 how('Make auto focus slower or faster','AF Transition Speed goes from 1 (slow) to 7 (fast). AF Subj. Shift Sens. sets how easily it moves to another subject.',[32,33],{go:G('Focus','AF Transition Speed')}),
 how('Watch the last recording again','Give Rec Review to an ASSIGN button and press it after you stop. The menu sets how much it plays.',30,{go:G('Rec Review')}),
 how('Listen to one channel','Choose the channels with Monitor CH.',[29,96],{go:G('Audio Output','Monitor CH')}),
 how('Record four channels from XLR','Fit an XLR-K2M or XLR-K3M adaptor on the Multi Interface Shoe. Set CH3 to Shoe CH1 and CH4 to Shoe CH2.',40,{go:G('Audio Input','CH3 Input Select')}),
 how('Set the timecode','Open Timecode. Set the mode, how it runs and the start value.',[29,90],{go:G('Timecode')}),
 how('Show the text on an external monitor','Turn Output Display on for SDI or HDMI.',[92,110],{go:G('Output Display')}),
 how('Start an external recorder together with the camcorder','Set SDI/HDMI Rec Control.',[82,110],{go:G('SDI/HDMI Rec Control')}),
 how('Play and edit recordings','Press THUMBNAIL. Pick a clip to play it, or press MENU to lock, copy, mark or delete clips.',[62,97],{go:'act:thumb'}),
 how('Connect a phone','Set the user name and password under Access Authentication and set Wireless LAN to Access Point Mode. Then use NFC, WPS or the password.',[49,50],{go:G('Access Authentication')}),
 how('Copy clips to a computer','Take the grip cable off, connect the USB connector to the computer, turn the camcorder on and choose Execute.',112),
 how('Save your settings on a card','All File saves the whole setup and Scene File saves the look. They go on the SD card or Memory Stick.',[84,89],{go:G('All File')}),
 how('Set the clock','Open Clock Set.',107,{go:G('Clock Set')}),
 how('Put everything back to the factory settings','Open All Reset. You can keep the network settings.',107,{go:G('All Reset')})]},
{n:'Grip, eyepiece and extension',what:'Parts that are supplied or optional and are not on the 3D model.',p:9,items:[
 how('Grip: zoom lever','Zooms the lens.',9),how('Grip: record button','Starts and stops recording.',9),how('Grip: multi selector','Moves in eight directions, and press it for SET. It also moves the focus area.',[9,31]),
 how('Grip: assignable dial','Sets the iris from the factory.',[9,41,84],{go:G('Assignable Dial')}),
 how('Grip: ASSIGN 4 button','Focus magnifier, 3 and 6 times.',[9,41],{go:G('Assignable Button','<4>')}),how('Grip: ASSIGN 5 button','Opens the direct menu.',[9,41],{go:G('Assignable Button','<5>')}),how('Grip: ASSIGN 6 button','Has no function from the factory.',[9,41],{go:G('Assignable Button','<6>')}),
 how('Grip: rotation lever','Press it to change the angle of the grip.',[9,22]),
 how('Fit the grip','Turn the camcorder off. Fit the arm to the grip attachment, tighten the screw, plug the cable into the USB/multi connector and lock the cable in the clamper.',21),
 how('Fit the eyepiece','Turn the camcorder off. Hook it on the viewfinder at the top, clip it at the bottom and push the lock plate.',20),
 how('Eyepiece: diopter knob and eyecup','The knob adjusts the eyepiece to your eye. The eyecup rests against your eye.',8),
 how('XDCA-FX9 extension unit (option)','Adds a V-shoe battery, wired LAN, USB, TC OUT, REF OUT and power outputs. In this manual, RAW OUT and the receiver slot are kept for later.',[9,23])]},
{n:'Warnings',what:'Messages in the viewfinder. The red lamp flashes and the camcorder beeps.',p:118,items:[
 W('E and a code','Something is wrong inside. Turn it off and check cables, devices and cards. If it returns, ask Sony service. If it does not turn off, take the power away.'),W('Battery Near End','The battery is getting low. Charge it soon.'),W('Battery End','The battery is empty and recording is not possible. Change it.'),W('Temperature High','Turn the camcorder off and let it cool down.'),W('Voltage Low','The power on DC IN is low. Check the source.'),W('Insufficient Voltage','The power on DC IN is too low to record. Use another source.'),
 W('Media Near Full','The XQD card is nearly full.'),W('Media Full','There is no space left. Change the card.'),W('Clips Near Full','You are close to the maximum number of clips.'),W('Clips Full','The card has the maximum number of clips. Change it.'),W('Last Clip Recording','This is the last clip that fits. Get another card ready.'),
 W('Battery Error','Use another battery.',119),W('Backup Battery End','The backup battery is nearly empty. Charge it.',119),W('Unknown Media','The card is partitioned or has too many clips. Use another card.',119),W('Cannot Use Media, Unsupported File System','Format the card in the camcorder or use another one.',119),W('Media Needs to be Restored','Restore the card.',[27,119]),W('Cannot Record to Media','The card may be damaged. It still plays, so copy it and replace it.',119),W('Cannot Use Media','The card may be damaged. Replace it.',119),W('Recording Halted or Playback Halted','A card error. If it returns, replace the card.',119),W('Media Reached Rewriting Limit','The card is worn out. Make a copy and replace it now.',119),
 W('Fan Stopped','Disconnect the power, keep it away from heat and ask Sony service.',119),W('Lens I/F Error','Check how the lens is fitted. If it returns, give Sony service the code.',119),W('This Multi Term. acc is not supported','The connector works only with the supplied grip remote control.',119),W('Failed','No network address was received. Check the DHCP server.',119),W('Not found, with a network name','Check the network settings.',119),W('Authentication Failed, with a network name','Check the password.',119),W('An IP address conflict has occurred','Change the address by hand or change the router.',120)]},
{n:'Problems',what:'What Sony says to check first.',p:116,items:[
 how('It does not turn on','Fit a charged battery or connect the AC adaptor. If you connected power with the switch on, turn it off, take the power away and wait about 30 seconds.',[16,116]),how('It turns off while you work','The battery is empty. Change it.',116),how('The battery empties very fast','It is very cold, the battery was not full, or it is worn out.',116),
 how('It does not start recording','The XQD card is full or needs to be restored.',[27,116]),how('There is no sound','Turn the AUDIO LEVEL dials up. In Slow & Quick Motion no sound is recorded.',[42,116]),how('The sound is distorted','Turn the AUDIO LEVEL dials down.',116),how('The sound has a lot of noise','Turn the AUDIO LEVEL dials up and set the MIC Reference of the input.',[95,116],{go:G('Audio Input','INPUT1 MIC Reference')}),
 how('A clip does not play','Its name was changed, a computer is using it, or another device recorded it.',116),how('The computer does not see the camcorder','Unplug the USB cable and plug it in again. Then restart the computer and follow the steps in order.',116),how('A phone cannot connect','Check the wireless settings and the IP address, and go closer.',117,{go:G('Wireless LAN')}),how('You cannot log in to the camcorder','Check the user name and password.',117,{go:G('Access Authentication')}),how('A file upload fails','Check the user name and password of the server, or find a better mobile signal.',117,{go:G('File Transfer')}),
 how('The ND filter does not move','There is an emergency method with a screwdriver through a hole in the underside. Follow the manual exactly, and have the camcorder repaired after it.',117),how('Auto iris does nothing','Set the Auto Iris switch on the lens to AUTO. An A-mount lens has no auto iris here.',36),how('Auto focus does nothing','Set the lens to AF. Slow & Quick Motion and A-mount lenses have no auto focus.',[31,42])]},
...Object.entries({Shooting:'Exposure, colour, focus and slow motion.',Project:'Recording formats, special recording and buttons.',Paint:'The look of the picture in Custom mode.','TC/Media':'Timecode, clip names and cards.',Monitoring:'Outputs and what the viewfinder shows.',Audio:'Sound inputs and listening.',Thumbnail:'Mark, copy, send and delete clips.',Technical:'Lamps, zoom, lens and warnings.',Network:'Wi-Fi, LAN, streaming and file transfer.',Maintenance:'Language, clock, reset and version.'}).map(([m,w])=>({n:m,what:w,p:MENU[m][0].p,items:MENU[m].map(g=>({n:g.t,at:m+' menu',what:g.w,p:g.p,go:g.t+'|0',opts:g.i.length>12?g.i.length+' settings: '+g.i.slice(0,12).map(i=>i.n).join(', ')+' and more':g.i.map(i=>{const o=i.o&&i.o.length>12?i.o.length+' choices'+(i.d>=0?', '+i.o[i.d]+' (factory)':''):optText(i);return(g.i.length>1?i.n:'')+(o?(g.i.length>1?': ':'')+o:'')}).filter(Boolean).join('. ')}))}))];
/* ---------- model. Scale: 1 unit = 30 mm. Sizes from the dimension drawing on p. 138 (216 mm body, 257 mm with handle, 246 mm high, 146 mm wide).
   Positions on the operator's side and the top are measured in that drawing; front and rear in Sony's square-on pictures.
   X, H and Z turn millimetres (behind the body front, above the base, out from the lens axis) into model units.
   ox, oh: side drawing. tz: top drawing. dz, dh: front picture. rz, rh: rear picture. ---------- */
const A=Math.PI,mm=m=>m/30,X=m=>(m-92)/30,H=m=>m/30-4.1,Z=m=>m/30,LC=78.7;
const ox=q=>(q-239)/3.888,oh=q=>(1056-q)/3.86,tz=q=>(q-398)/3.84,dz=q=>(q-516.8)/6.954,dh=q=>78.7+(492-q)/6.954,rz=q=>(455-q)/6.65,rh=q=>(977-q)/6.65;
function build(k,id){
 const T=k.T,add=k.put,P=k.part,sc=k.scene,M=(c,r,m=.1,o={})=>k.mat(c,{roughness:r,metalness:m,...o});
 const BODY=M('#2c2e30',.74,.08),HAN=M('#131415',.7),DARK=M('#0b0c0d',.72),SAT=M('#191a1c',.5,.2),RUB=M('#0d0e0f',.92,0),BLK=M('#08090a',.6),HOLE=M('#020203',.95,0),LEV=M('#282a2d',.48,.2),SIL=M('#b3b4b0',.32,.85),DSIL=M('#6d7070',.4,.8),GOLD=M('#d6b257',.3,.9),WHT=M('#e4e6e4',.6,0),ORG=M('#b8321a',.5,.1),GLOSS=M('#0c0d0f',.28,.3);
 const YEL='#e0a02a',dim='#cfd3d4';
 const rs=(pts,r0=0,C=T.Shape)=>{/* holes run counterclockwise, or their walls face the wrong way */if(C==T.Path&&pts.reduce((v,p,i)=>{const q=pts[(i+1)%pts.length];return v+p[0]*q[1]-q[0]*p[1]},0)<0)pts=[...pts].reverse();const s=new C,n=pts.length,V=i=>new T.Vector2(pts[(i+n)%n][0],pts[(i+n)%n][1]);for(let i=0;i<n;i++){const p=V(i),a=V(i-1),b=V(i+1),r=Math.min(pts[i][2]??r0,p.distanceTo(a)*.48,p.distanceTo(b)*.48),u=p.clone().add(a.clone().sub(p).setLength(r)),v=p.clone().add(b.clone().sub(p).setLength(r));r?0:(u.copy(p),v.copy(p));i?s.lineTo(u.x,u.y):s.moveTo(u.x,u.y);if(r)s.quadraticCurveTo(p.x,p.y,v.x,v.y)}s.closePath();return s};
 const plane=(o,x,n,par=null)=>{const z=new T.Vector3(...n).normalize(),a=new T.Vector3(...x);a.addScaledVector(z,-a.dot(z)).normalize();const y=z.clone().cross(a),g=k.group(par,...o);g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(a,y,z));return g};
 const tube=(pts,r,m,c)=>k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)),!!c,'catmullrom',.02),pts.length*4,r,8,!!c),m);
 const mesh=(pos,idx,m)=>{const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();const o=k.mesh(g,m.clone());o.material.side=T.DoubleSide;return o};
 /* slab: side outline in pixels of the operator's side picture, from z0 to z1 mm */
 const slab=(pts,z0,z1,m,b=.04,hole,par=sc)=>{const f=a=>a.map(([x,y,r])=>[X(ox(x)),H(oh(y)),(r||0)/117]),s=rs(f(pts));if(hole)s.holes.push(rs(f(hole),0,T.Path));return add(par,k.ext(s,mm(z1-z0),m,b),0,0,Z(z0))};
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
 const s2=(a)=>a.map(([x,y,r])=>[ox(x),oh(y),r]),bx=(x0,x1,z0,z1,h0,h1,m=BODY,b=.03,par=sc)=>add(par,k.rbox(mm(x1-x0),mm(h1-h0),mm(z1-z0),.03,m,b),X((x0+x1)/2),H((h0+h1)/2),Z(z0));
 /* wedge: solid between two side outlines [px,py] on z0 and z1 */
 const wedge=(z0,a,z1,b,m=BODY)=>pr([[z0,s2(a)],[z1,s2(b)]],m);
 const lab=(x,y,t,z,h=.075,c=dim)=>L(ox(x),oh(y),z,k.text(t,{h,color:c}));
 /* ===== central body ===== */
 slab([[290,506],[828,506,4],[842,519,4],[880,519],[880,1018],[545,1018,20],[490,1054,20],[290,1054]],-37.4,37.8,BODY,.05);
 /* rear frame around the battery: top, two cheeks with a loop, floor */
 const RT=[[904,520,2],[955,520,60],[1030,545,70],[1072,610,70],[1080,680,20],[1080,707,2],[904,707,2]];
 slab([[878,520,1],[905,520,1],[905,665,1],[878,665,1]],-37.4,37.8,BODY,.02);
 {const g=new T.Group;sc.add(g);slab([[906,520,2],[955,520,70],[1026,543,90],[1068,605,60],[1070,609,2],[906,609,2]],-37.4,37.8,BODY,.05,null,g);for(const z of[-24,24])D(ox(888),z,139.2,scr(.055));for(const z of[-17,17])D(ox(893),z,139.2,scr(.045));P('extcon',g,{zoom:9,n:[.35,1,0],at:[X(ox(970)),H(139),0]})}
 slab([[878,611,1],[1069,611,2],[1079,650,20],[1080,665,2],[878,665,1]],-37.4,37.8,BODY,.03);
 const chk=[[878,660],[1080,660],[1080,925,60],[1058,980,60],[1008,998,40],[895,998,10],[878,1006]],lp=[[957,972,12],[1040,884,14],[1052,884,8],[1052,925,40],[1030,962,40],[1000,972,20]];
 slab(chk,31,37.8,BODY,.05,lp);
 slab([[878,660],[1080,660],[1080,732,8],[878,732]],-37.4,-16,BODY,.04);
 slab([[878,720],[1078,720],[1080,925,60],[1058,980,60],[1008,998,40],[895,998,10],[878,1006]],-25.6,-16,BODY,.05,lp);
 bx(ox(880),ox(1035),-16,31,10,17,BODY);for(const z of[-8,16])RP(z,13.5,ox(1035),scr(.05));
 bx(160,164.8,-16,31,17,104,HOLE,0);
 for(const z of[-14.6,29.6])for(const h of[64,33])bx(ox(1015),ox(1078),z-1.6,z+1.6,h-4,h+4,DARK);
 /* battery */
 {const g=new T.Group;sc.add(g);const bz=7.5;add(g,k.rbox(mm(30),mm(69.5),mm(41.5),.1,SAT,.04),X(180),H(17.2+34.75),Z(bz-20.75));const f=k.face(g,'rear',X(195),H(52),-Z(0));f.position.z=Z(bz);add(f,k.rbox(mm(23.6),mm(56),.012,.05,M('#24272a',.5),.003),-mm(.5),mm(4),0);add(f,k.rbox(mm(6),mm(56),.014,.03,M('#2f7f9c',.5,.1),.003),mm(8.3),mm(4),0);add(f,k.ring(mm(3.8),mm(3.3),.006,WHT),-mm(1),mm(16),.012);add(f,k.cyl(mm(1.5),.01,WHT),-mm(1),mm(16),.012);const t=k.text('CHECK',{h:.075});t.rotation.z=A/2;add(f,t,-mm(1.2),mm(6),.016);for(let i=0;i<4;i++)add(f,k.cyl(.02,.01,LEV,{seg:12}),-mm(1),-mm(6+i*4.2),.012);add(f,k.frame(mm(3.6),mm(18),.006,.008,.02,WHT),-mm(1),-mm(12.3),.012);const e=k.text('F',{h:.08}),e2=k.text('E',{h:.08});e.rotation.z=e2.rotation.z=A/2;add(f,e,mm(2.6),-mm(5),.016);add(f,e2,mm(2.6),-mm(20),.016);add(f,k.frame(mm(8),mm(8.4),.02,.03,.03,DARK),0,-mm(30),0);add(f,k.text('▽',{h:.13,color:'#8a8f92'}),0,-mm(30),.01);P('battery',g,{zoom:8,n:[1,.1,0],at:[X(195),H(52),Z(bz)]})}
 {const g=new T.Group;add(g,k.rbox(mm(14.4),mm(10.4),.08,.1,SAT,.02));add(g,k.text('BATT\nRELEASE',{h:.08,color:'#8a8f92'}),0,0,.084);P('battrel',RP(24,104,ox(1072),g),{press:1,zoom:7})}
 {const g=new T.Group;add(g,k.rbox(mm(28),mm(6),.02,.04,HOLE,0));for(let i=0;i<3;i++)add(g,k.box(mm(26),.02,.02,BLK),0,(i-1)*.06,.02);add(g,k.rbox(mm(46),mm(13),.01,.02,DARK,0),mm(-3),-mm(4),-.004);RP(6,99,165,g);P('airrear',g,{zoom:7,at:[mm(6),0,.3]})}
 P('battatt',(()=>{const g=new T.Group;sc.add(g);for(const z of[-15.2,30.2])add(g,k.box(mm(34),mm(3),.05,LEV),X(188),H(47),Z(z)-.025);return g})(),{zoom:7,n:[1,.2,0],at:[X(200),H(47),Z(30)]});
 {const g=new T.Group;add(g,k.rbox(mm(19.6),mm(2.6),.03,mm(1.3),M('#55585c',.3,.1),.008));P('tallyr',RP(2.4,(977-224)/6.65,ox(1076.5),g),{zoom:7})}
 /* DC IN with its cover */
 {const g=new T.Group;add(g,k.rbox(mm(13),mm(15),.02,.06,HOLE,0));add(g,k.ring(.12,.07,.05,DSIL),0,0,.015);add(g,k.cyl(.03,.07,SIL,{seg:12}),0,0,.015);P('dcin',RP(-26.3,103.5,ox(1080)+.1,g),{zoom:7});const q=k.group(RG,-Z(-26.3),H(112.5),X(ox(1080))+.03),c=new T.Group;q.add(c);add(c,k.rbox(mm(14.8),mm(18.6),.05,.08,SAT,.015),0,-mm(9.5),0);add(c,k.rbox(mm(9.6),mm(4),.05,.03,SAT,.015),0,mm(.6),0);add(c,k.text('19.5V',{h:.08,color:'#8a8f92'}),-mm(1.8),-mm(6),.054);add(c,k.text('⊖–⊙–⊕',{h:.075,color:'#8a8f92'}),0,-mm(10),.054);doors.push(f=>q.rotation.x=-f*2.4)}

 /* ===== front plate and lens mount ===== */
 const cir=(r,n=72)=>Array.from({length:n},(_,i)=>[Math.cos(i/n*2*A)*r,LC+Math.sin(i/n*2*A)*r]);
 fr([[-36.8,.6,2],[37.6,.6,2],[37.6,129.4],[-36.8,129.4]],0,14,BODY,.04,FF,cir(24.4));slab([[238,561,3],[292,506,3],[300,506],[300,570],[238,570]],-36.8,37.6,BODY,.04);
 {const pl=(r,x0,x1,m,ri)=>{const g=ri?k.ring(mm(r),mm(ri),mm(x1-x0),m):k.cyl(mm(r),mm(x1-x0),m,{seg:120});return F(0,LC,x0,g)};
  add(FF,k.ring(mm(56),mm(24.4),mm(3),BODY),0,H(LC),-X(1.2));add(FF,k.ring(mm(48.4),mm(48),.012,BLK),0,H(LC),-X(-1.8)+.0);
  const cy=(r,x0,x1,m,o)=>add(FF,k.cyl(mm(r),mm(x1-x0),m,{seg:120,...o}),0,H(LC),-X(x1)),rn=(r,ri,x0,x1,m,par=FF)=>add(par,k.ring(mm(r),mm(ri),mm(x1-x0),m),0,H(LC),-X(x1));
  rn(41,29.6,-6,1.4,RUB);for(let i=0;i<8;i++){const a=i*A/4;add(FF,scr(.055),Math.cos(a)*mm(34.8),H(LC)+Math.sin(a)*mm(34.8),-X(-6))}
  /* E-mount ring with three claws */
  {const g=new T.Group;sc.add(g);const f=k.face(g,'front',0,0,0);rn(29.9,23.8,-7.7,2,M('#d8d9d6',.25,.9),f);for(const a of[1.62,3.72,5.85]){const s=new T.Shape;s.absarc(0,0,mm(23.9),a-.42,a+.42,false);s.absarc(0,0,mm(22),a+.4,a-.4,true);add(f,k.ext(s,mm(1.6),DSIL,.006),0,H(LC),-X(-4.6))}rn(29.9,23.8,2,8,DARK,f);P('mount',g,{zoom:8,az:-.1,n:[-1,0,0],at:[X(-7.7),H(LC+26),0]})}
  P('lockpin',F(dz(357),dh(593),-7.6,k.cyl(mm(1),mm(1.4),SIL,{seg:20})),{zoom:6});
  /* sensor 35.7 x 18.8 mm as seen in the front picture, in its chamber */
  F(0,LC,9.5,k.cyl(mm(24),.02,BLK));F(0,LC,9.1,k.rbox(mm(41),mm(34),.03,.03,DARK,.008));
  {const g=new T.Group,c=k.screen(mm(38.6),mm(26),512,(x,w,h)=>{const q=x.createLinearGradient(0,0,w,h*.4);q.addColorStop(0,'#6a4a9c');q.addColorStop(.45,'#2f58a8');q.addColorStop(1,'#1f6b4e');x.fillStyle=q;x.fillRect(0,0,w,h)});g.add(k.rbox(mm(40),mm(27.4),.02,.01,BLK,0));add(g,c,0,0,.024);P('sensor',F(dz(519),dh(492),8,g),{zoom:7})}
  {const g=new T.Group,s=new T.Shape,a=A*1.5;s.absarc(0,0,mm(22.6),a-.72,a+.72,false);s.absarc(0,0,mm(18.4),a+.72,a-.72,true);add(g,k.ext(s,mm(4),SAT,.01),0,0,0);for(let i=0;i<10;i++){const q=a-.55+i*.122;add(g,k.cyl(mm(.55),.03,GOLD,{seg:12}),Math.cos(q)*mm(20.4),Math.sin(q)*mm(20.4),mm(4))}add(FF,g,0,H(LC),-X(4));P('contacts',g,{zoom:6,n:[0,.1,1],at:[0,-mm(20.4),mm(4)]})}
  /* lock ring: dark arc over the top with two levers */
  {const g=new T.Group;const a0=.3,a1=2.62,s=new T.Shape;s.absarc(0,0,mm(41.4),a0,a1,false);s.absarc(0,0,mm(35.2),a1,a0,true);add(g,k.ext(s,mm(3.2),BLK,.015),0,0,0);
   const lev=pts=>add(g,k.ext(rs(pts.map(([x,y,r])=>[mm(dz(x)),mm(dh(y)-LC),(r||0)/30])),mm(6.4),BLK,.04),0,0,0);lev([[228,325,2],[250,303,2],[330,318,2],[352,300],[330,345],[300,372,2],[280,388,2],[244,360,3]]);lev([[600,238],[640,225,2],[668,182,2],[712,186,2],[704,215,2],[690,268,2],[668,286,3],[640,255,2]]);lev([[738,338],[752,330,1],[776,378,1],[760,386,1]]);
   add(FF,g,0,H(LC),-X(-6));P('lockring',g,{zoom:9,n:[-.3,.2,1],at:[mm(dz(300)),mm(dh(330)-LC),mm(6)]})}
  {const t=k.text('← ● LOCK',{h:.1});t.rotation.z=-A/2;F(dz(764),dh(515),-6.02,t)}
  F(dz(830),dh(492),-1.75,k.cyl(mm(1.2),.012,WHT));
 }
 {const g=new T.Group,s=rs([[640,150,3],[690,126,4],[735,140,4],[745,185,3],[730,235,3],[680,230,3],[655,190,2]].map(([x,y,r])=>[Z(dz(x)),H(dh(y)),r/30]));add(g,k.ext(s,mm(3),BODY,.03),0,0,0);const n=new T.Group;add(n,k.rbox(.24,.27,.03,.02,HOLE,0));add(n,k.rbox(.17,.13,.09,.02,SAT,.015),0,-.04,.03);n.rotation.z=-.2;add(g,n,Z(dz(692)),H(dh(180)),mm(3));add(FF,g,0,0,-X(1.2));const t=k.text('RELEASE →',{h:.075});t.rotation.z=-.95;F(dz(730),dh(262),-1.78,t);P('stopper',g,{zoom:7,n:[-.1,.2,1],at:[Z(dz(692)),H(dh(180)),mm(3)]})}
 for(const[x,y]of[[297,166],[768,222],[284,947],[749,947]])F(dz(x),dh(y),-.4,scr(.06));
 /* lamp on the sloping front edge */
 {const g=plane([X(ox(268)),H(oh(531)),Z(dz(373))],[0,0,1],[-1,1,0]),f=new T.Group;f.add(k.frame(mm(9.2),mm(7.6),.02,.02,.04,BLK));add(f,k.rbox(mm(8.4),mm(6.8),.024,.03,M('#85898c',.35,.1),.006));g.add(f);P('tallyf',f,{zoom:7})}
 /* foot at the front */
 fr([[-27.6,.4,2],[-24,14,3],[-20,14.6,2],[-15,8.6,3],[18,8.6,3],[24,14.6,2],[28,14,3],[31.4,.4,2]],-6,3,RUB,.06);
 /* multi-function dial in its housing, and WB SET */
 const mz=dz(963),mh=67.8;
 fr([[mz-9,mh-11.6,8],[mz+9.4,mh-11.6,8],[mz+9.4,mh+11.6,8],[mz-9,mh+11.6,8]],19,29.2,BODY,.08);
 {const g=new T.Group;const a=k.cyl(mm(8.7),mm(17),SAT,{seg:60});g.add(a);for(let i=0;i<44;i++)for(let j=0;j<8;j++){const t=i/44*2*A,b=k.box(.028,.028,mm(1.4),SAT);b.position.set(Math.cos(t)*mm(8.8),Math.sin(t)*mm(8.8),mm(3.4+j*1.55));b.rotation.z=t+A/4;g.add(b)}add(g,k.ring(mm(8.9),mm(5.8),.02,SAT),0,0,mm(17));add(g,k.cyl(mm(5.6),.05,SAT,{top:mm(5.2)}),0,0,mm(17));F(mz,mh,19,g);P('mfdial',g,{turn:1,press:1,zoom:7,az:.7,n:[.2,.1,1]})}

 /* ===== operator's side, front block ===== */
 const CB=[[36,133,1],[46.2,132.5,2],[70.5,112,3],[70.5,37.4,2],[62,29.4,2],[36,29.4]];
 {/* notch for the dial: front part above and below */
  fr([[36,133,1],[46.2,132.5,2],[70.5,112,3],[70.5,mh+12,2],[mz-10,mh+12,2],[mz-13,mh+8,6],[mz-13,mh-8,6],[mz-10,mh-12,2],[70.5,mh-12,2],[70.5,37.4,2],[62,29.4,2],[36,29.4]],2.6,29,BODY,.09);fr(CB,29,65.5,BODY,.02)}
 fr([[36,130],[36,30],[60,30],[60,118]],24,28,BODY,.02);
 {/* slope from the front block to the rear block, with buttons 1 to 3 */
  vext([[64,38],[64,70.5],[67,70.5,2],[78,62.4],[82,62.4],[82,38]],29.4,112,BODY,.02);pr([[38,[[64,111],[64,132.5],[82,132.5],[82,111]]],[46,[[64,111],[64,132.4],[82,132.4],[82,111]]],[62.4,[[64,111],[64,118.7],[78,118.7],[78,111]]],[70.4,[[64,111],[64,112],[67,112],[67,111]]]],BODY);}
 const cn=new T.Vector3(8.1,0,11).normalize().toArray(),CO=(y,h=0,t=.5)=>{const g=plane([X(67+11*t),H(oh(y)),Z(70.5-8.1*t)],[11,0,-8.1],cn);return g};
 {const g=CO(778);add(g,k.rbox(mm(11.6),mm(69),.01,.12,DARK,0),0,0,-.004)}
 const nb=(r,s,h)=>{const g=new T.Group;g.add(k.ring(r*1.3,r*1.02,.04,SAT));g.add(k.cyl(r,.06,BLK,{top:r*.92}));for(let i=0;i<3;i++)add(g,k.ring(r*(.86-i*.12),r*(.82-i*.12),.006,LEV),0,0,.06);add(g,k.text(s,{h:h||r*1.05}),0,0,.07);return g};
 for(const[id,y,s]of[['asg1',697,'1'],['asg2',759,'2'],['asg3',821,'3']]){const b=nb(mm(4),s);CO(y).add(b);P(id,b,{press:1,zoom:6})}
 CO(662).add(k.text('S&Q',{h:.09,color:dim}));CO(854).add(k.text('DISPLAY',{h:.08,color:dim}));add(CO(789.5),k.cyl(.012,.01,WHT),0,0,0);
 {const b=dk(mm(2.9));CO(880).add(b);P('display',b,{press:1,zoom:6})}

 {const g=new T.Group;g.add(k.ring(mm(7),mm(5.2),.05,SAT));g.add(k.cyl(mm(5),.06,BLK,{top:mm(4.6)}));add(g,k.ring(mm(2.9),mm(2.6),.006,LEV),0,0,.06);P('wbset',F(dz(908),42.3,2.6,g),{press:1,zoom:6});F(57,51.8,2.58,k.text('WB SET',{h:.085,color:dim}))}
 /* rear block with its sloping rim */
 const rnd=(P,m=10)=>P.flatMap(([x,y,r],i)=>{if(!r)return[[x,y]];const n=P.length,[ax,ay]=P[(i+n-1)%n],[bx1,by]=P[(i+1)%n],da=Math.hypot(ax-x,ay-y),db=Math.hypot(bx1-x,by-y),[rx1,ry]=Array.isArray(r)?r:[r,r],u=[x+(ax-x)*rx1/da,y+(ay-y)*rx1/da],v=[x+(bx1-x)*ry/db,y+(by-y)*ry/db];return Array.from({length:m+1},(_,q)=>{const t=q/m,a=(1-t)**2,b=2*t*(1-t),c=t*t;return[a*u[0]+b*x+c*v[0],a*u[1]+b*y+c*v[1]]})});
 const R1=rnd([[478,551],[1057,551,[150,120]],[1057,962,[190,250]],[478,962]]),R2=rnd([[478,603],[993,603,70],[993,940,[170,155]],[478,940]]),cut=(a,x,f)=>a.map(([p,y])=>[Math.max(p,x),y]);
 {const F1=a=>a.map(([x,y])=>[Math.min(x,819),y]);pr([[36,s2(F1(R1))],[47,s2(F1(R1))],[62.4,s2(F1(R2))]],BODY)}
 {/* rim around the card bay */slab([[818,551],...rnd([[478,551],[1057,551,[150,120]],[1057,962,[190,250]],[478,962]]).filter(p=>p[0]>819),[818,962]],30,48.6,BODY,.04,[[819.6,612],...rnd([[478,612],[1034,612,[60,50]],[1034,922,[170,150]],[478,922]]).filter(p=>p[0]>820),[819.6,922]])}
 slab([[819,600],[1040,612],[1044,760],[1010,880],[900,945],[819,945]],26,30.4,DARK,0);
 {/* wall with the two card slots; the slots face the rear and outwards */
  vext([[ox(822),30],[ox(822),50],[ox(838),58],[ox(872),58],[ox(908),42],[ox(908),30]],oh(922),oh(611),DARK,.02);
  bx(ox(842),ox(850),57.5,58.6,oh(918),oh(614),BLK,0);
  for(const[id,y,ay,t]of[['a',684,694,'A'],['b',840,850,'B']]){const e=plane([X(ox(890)),H(oh(y)),Z(50)],[36/3.888,0,-16],[16,0,36/3.888]),g=new T.Group;g.add(k.rbox(mm(5),mm(34.4),.02,.03,HOLE,0));g.add(k.frame(mm(6),mm(35.4),.03,.012,.04,SAT));e.add(g);P('xqd'+t,g,{zoom:6,az:.1});
   const l=new T.Group;l.add(k.rbox(mm(3),mm(22.6),.04,.03,M('#7d8184',.35,.1),.008));P('acc'+t,L(ox(861),oh(ay),58,l),{zoom:6,az:.55});L(ox(861),oh(y-52+(t=='A'?-2:0)),58,(()=>{const g=new T.Group;g.add(k.cyl(.07,.006,WHT));add(g,k.text(t,{h:.09,color:'#111',w:800}),0,0,.01);return g})());L(ox(861),oh(ay+52),58,k.text('▽',{h:.09,color:dim}))}
  vext([[ox(950),30],[ox(950),39],[ox(962),47],[ox(1012),52],[ox(1020),30]],oh(862),oh(704),DARK,.02);
  const e=plane([X(ox(986)),H(oh(783)),Z(49.6)],[50/3.888,0,5],[-5,0,50/3.888]),g=new T.Group;g.add(k.rbox(mm(3.4),mm(27),.02,.02,HOLE,0));g.add(k.frame(mm(4.4),mm(28),.03,.012,.03,SAT));add(e,g,-mm(1.5),0,0);P('sdslot',g,{zoom:6,az:.4});const l=k.cyl(.03,.03,k.mat('#c8453a',{emissive:'#6a1510',emissiveIntensity:.5}),{seg:16});add(e,l,mm(4),mm(11),0);P('accSD',l,{zoom:5,az:.4})}
 {/* media cover, hinged at its front edge */
  const hx=ox(820),hz=61,g=k.group(sc,X(hx),0,Z(hz)),D1=rnd([[820,609],[1037,609,[60,50]],[1037,925,[172,150]],[820,925]]),D2=rnd([[820,609],[993,609,[66,60]],[993,923,[160,150]],[820,923]]),o=pr([[48.8,s2(D1)],[51,s2(D1)],[62.9,s2(D2)]],BODY);g.add(o);o.position.set(-X(hx),0,-Z(hz));
  const w=new T.Group;add(w,k.rbox(mm(17.6),mm(35.4),.016,.16,M('#0b0f12',.12,.4),.004));add(w,k.ring(.105,.085,.004,WHT),0,mm(11.6),.018);add(w,k.text('A',{h:.1}),0,mm(11.6),.02);add(w,k.ring(.105,.085,.004,WHT),0,-mm(11.6),.018);add(w,k.text('B',{h:.1}),0,-mm(11.6),.02);add(g,w,X(ox(906))-X(hx),H(oh(752)),Z(62.9)-Z(hz));
  add(g,k.text('XQD',{h:.11,color:'#8d9295'}),X(ox(906))-X(hx),H(oh(834)),Z(62.9)-Z(hz)+.012);
  P('mediadoor',g,{zoom:8,n:[0,0,1],at:[X(ox(906))-X(hx),H(oh(752)),mm(3)]});doors.push(f=>g.rotation.y=-f*1.75);
  const c=new T.Group;c.add(k.rbox(mm(4.4),mm(15),.07,.04,SAT,.02));add(c,k.box(mm(5),mm(1.4),.05,SAT),0,mm(4),.06);const e=plane([X(ox(1050)),H(oh(735)),Z(47)],[.45,0,-1],[1,0,.45],sc);e.add(c);P('doorlatch',c,{zoom:7})}

 /* ----- controls on the sloping top edge ----- */
 const sn=[0,24.3,20.5],SL=(x,z)=>plane([X(x),H(132.5-(z-46.2)*20.5/24.3),Z(z)],[1,0,0],sn);
 {const g=new T.Group;g.add(k.ring(mm(8),mm(6.2),.05,SAT));g.add(k.cyl(mm(6),.05,BLK,{top:mm(5.6)}));add(g,k.text('REC',{h:.12,color:'#c8322c'}),0,0,.055);SL(ox(331),55.5).add(g);P('rec',g,{press:1,zoom:7});add(SL(ox(331),48.6),k.text('START/STOP',{h:.085,color:dim}),0,0,.003)}
 {const g=new T.Group;g.add(k.frame(mm(9.6),mm(6.4),.03,.03,mm(3.1),SAT));g.add(k.rbox(mm(9),mm(5.8),.012,mm(2.9),HOLE,0));add(g,k.cyl(mm(2.3),.07,SAT,{top:mm(2)}),-mm(1),0,.012);SL(ox(436),56.2).add(g);P('hold',g,{zoom:6});add(SL(ox(430),49.6),k.text('HOLD →',{h:.085,color:dim}),0,0,.003)}
 {const g=new T.Group;g.add(k.rbox(.13,.15,.008,.02,WHT,0));add(g,k.text('N',{h:.1,color:'#222',w:800}),0,0,.012);SL(ox(483),56.2).add(g);P('nmark',g,{zoom:6})}
 {const g=new T.Group;g.add(k.rbox(mm(19.6),mm(6.4),.02,mm(3.1),DARK,.004));for(const s of[-1,1]){const b=k.cyl(mm(2.4),.05,SAT,{top:mm(2.1)});add(g,b,s*mm(5.9),0,.015);}SL(ox(553),56.2).add(g);P('vol',g,{press:1,zoom:6});add(SL(ox(553),49.6),k.text('−  VOL  +',{h:.095,color:dim}),0,0,.003)}
 {const g=new T.Group;for(const s of[-1,1])add(g,k.rbox(mm(5),mm(1.1),.014,.015,HOLE,0),s*mm(3.4),0,.002);SL(ox(634),56.2).add(g);P('speaker',g,{zoom:6})}

 /* ----- front block controls ----- */
 const z1=70.5,z2=62.4,B=(x,y,o,z=z1)=>L(ox(x),oh(y),z,o),pl=(w=13.4,h=4.6)=>{const g=new T.Group;g.add(k.frame(mm(w+1.6),mm(h+1.6),.03,.03,mm(h/2+.7),SAT));g.add(k.rbox(mm(w),mm(h),.05,mm(h/2-.1),BLK,.015));return g},rb=(r)=>{const g=new T.Group;g.add(k.ring(mm(r+.8),mm(r+.1),.025,SAT));g.add(k.cyl(mm(r),.05,BLK,{top:mm(r-.3)}));return g};
 {const g=new T.Group;g.add(k.rbox(mm(12.6),mm(20.4),.012,.06,DARK,0));g.add(k.frame(mm(12.8),mm(20.6),.02,.03,.07,SAT));add(g,k.box(mm(10),mm(1.5),.05,SAT),0,0,.012);P('ndpos',B(297.5,660,g),{zoom:6});for(const[s,t,c,q]of[[1,'ND ON','+',.13],[-1,'CLEAR','−',.13]]){const b=new T.Group;b.add(k.rbox(mm(9.6),mm(7.8),.055,.03,BLK,.015));add(b,k.text(t,{h:.07,color:YEL}),0,s*.075,.058);add(b,k.text(c,{h:q}),0,-s*.045,.058);add(g,b,0,s*mm(4.9),.012)}
  const l=k.cyl(.022,.01,M('#d99a2b',.4,.1),{seg:14});B(297.5,704,l);P('ndled',l,{zoom:5});lab(297,613,'ND\nPRESET',z1,.078)}
 {const g=new T.Group;g.add(k.frame(mm(9),mm(9),.02,.025,.04,SAT));g.add(k.rbox(mm(8),mm(8),.008,.03,HOLE,0));add(g,k.rbox(mm(2.4),mm(7),.09,.02,SAT,.01),mm(1.2),0,.008);add(g,k.box(.014,mm(6),.004,WHT),mm(1.2),0,.099);P('ndsw',B(361.5,641,g),{zoom:6});for(const s of[-1,1])add(LF,k.box(.012,.12,.004,WHT),X(ox(361.5))+s*.045,H(oh(615)),Z(z1));add(LF,k.box(.27,.012,.004,WHT),X(ox(361.5))-.18,H(oh(608)),Z(z1));add(LF,k.box(.27,.012,.004,WHT),X(ox(361.5))+.18,H(oh(608)),Z(z1))}
 P('ndauto',B(361.5,685.5,pl(9,3.6)),{press:1,zoom:6});lab(361.5,669,'ND AUTO',z1,.08,YEL);
 {const g=new T.Group;g.add(k.frame(mm(18.4),mm(20),.03,.05,.1,SAT));g.add(k.rbox(mm(15),mm(17.6),.01,.05,HOLE,0));const w=k.wheel(mm(9),mm(10.6),{m:BLK});w.position.z=-mm(4);g.add(w);g.userData.turn=w.userData.turn;P('nddial',B(441,660,g),{turn:1,zoom:6});lab(441,612,'ND\nVARIABLE',z1,.082,YEL)}
 P('status',B(325,734,pl()),{press:1,zoom:6});lab(325,718,'STATUS',z1,.085);
 {const l=k.cyl(.022,.01,M('#58c46a',.4,.1),{seg:14});B(362,747,l);P('afled',l,{zoom:5})}
 B(423,740.5,k.frame(mm(23.4),mm(8.4),.02,.025,mm(4.1),SAT));
 {const g=new T.Group;g.add(k.ring(mm(3.9),mm(3.4),.02,SAT));g.add(k.cyl(mm(3.4),.01,HOLE));add(g,k.rbox(mm(2.2),mm(6.2),.08,.02,SAT,.012),mm(1),0,.01);add(g,k.box(.012,mm(5),.004,WHT),mm(1),0,.09);P('focussw',B(397.5,740.5,g),{zoom:6})}
 P('pushaf',B(452,740.5,rb(3.2)),{press:1,zoom:6});lab(400,718,'FOCUS',z1,.085);lab(392,764,'AUTO• •MAN',z1,.062);lab(452,764,'PUSH AUTO',z1,.062);
 B(418,798.5,k.frame(mm(26.6),mm(8.4),.02,.025,mm(4.1),SAT));P('iris',B(397.5,798.5,pl(12.8,4.4)),{press:1,zoom:6});P('pushiris',B(452,798.5,rb(3.2)),{press:1,zoom:6});lab(402,777,'IRIS',z1,.085);lab(446,822,'PUSH AUTO',z1,.062);
 for(const[id,x,t]of[['gain',314,'ISO/GAIN'],['wb',378,'WHT BAL'],['shutter',442,'SHUTTER']]){P(id,B(x,868,pl()),{press:1,zoom:6});lab(x,849,t,z1,.085)}add(LF,k.cyl(.014,.006,WHT),X(ox(378)),H(oh(868)),Z(z1)+.05);
 B(378,910,k.frame(mm(47.4),mm(14.6),.05,.05,.1,SAT));B(410,910.5,k.frame(mm(21.4),mm(9.8),.03,.025,.05,SAT));
 const tog=()=>{const g=new T.Group;g.add(k.frame(mm(3.4),mm(7),.02,.02,mm(1.6),SAT));g.add(k.rbox(mm(2.6),mm(6.2),.008,mm(1.2),HOLE,0));add(g,k.cyl(mm(.95),.13,SIL,{top:mm(.7),seg:20}),0,0,.008);return g};
 P('gainsw',B(316,910.5,tog()),{zoom:6});P('wbsw',B(386,910.5,tog()),{zoom:6});for(const[x,y,t]of[[333,900,'• L'],[333,910.5,'• M'],[333,921,'• H'],[401,900,'• B'],[401,910.5,'• A']])lab(x,y,t,z1,.066);lab(415,921,'• PRESET',z1,.066);
 /* lower front corner: button 9 and the air inlet on the sloping face */
 const W1=[[250,946],[594,946],[497,1052],[270,1052],[250,1030]],W2=[[250,946],[594,946],[575,962],[262,962],[250,955]];pr([[36,s2(W1)],[43,s2(W1)],[61.8,s2(W2)]],BODY);
 const wn=[0,-18.8,23.3],WS=(x,y)=>{const t=(y-962)/90;return plane([X(ox(x)),H(oh(y)),Z(61.8-t*18.8)],[1,0,0],wn)};
 {const g=WS(300,985);const b=nb(mm(4.2),'9');g.add(b);P('asg9',b,{press:1,zoom:6})}
 {const g=new T.Group;sc.add(g);const e=y=>566-(y-966)*1,face=mesh([...[[343,966],[566,966],[492,1040],[343,1040]].flatMap(([x,y])=>[X(ox(x)),H(oh(y)),Z(61.8-(y-962)/90*18.8)+.012])],[0,1,2,0,2,3],HOLE);g.add(face);for(let i=0;i<5;i++){const y=968+i*17.6,x1=e(y),b=k.box(mm((x1-343)/3.888),mm(2.6),mm(4),BODY);b.position.set(X(ox((343+x1)/2)),H(oh(y+4)),Z(61.8-(y+4-962)/90*18.8)-.03);b.rotation.x=.67;g.add(b)}P('airin',g,{zoom:8,n:[0,-.4,1],at:[X(ox(430)),H(oh(1000)),Z(55)]})}
 /* strip with the power switch, and the headphone jack behind it */
 slab([[590,960],[819,960],[819,1012,4],[742,1012,10],[560,1012],[548,1005]],36,52.6,BODY,.05);
 slab([[819,958],[838,958],[866,990],[866,1006],[819,1006]],36,42,BODY,.03);
 {const g=new T.Group;g.add(k.frame(mm(15.8),mm(9),.03,.035,.12,SAT));g.add(k.rbox(mm(14),mm(7.2),.008,.08,HOLE,0));add(g,k.rbox(mm(4.4),mm(6.4),.08,.02,SAT,.012),-mm(.4),0,.008);add(g,k.box(.014,mm(5),.004,WHT),-mm(.4),0,.09);P('power',B(658.5,987,g,52.6),{zoom:7});lab(630,968,'|',52.6,.09);lab(690,968,'⏻',52.6,.11);const l=new T.Group;for(const s of[-1,1])add(l,k.cyl(.016,.012,M('#58c46a',.4,.1),{seg:12}),s*.05,0,0);B(658.5,967,l,52.6);P('powerled',l,{zoom:5})}
 {const g=new T.Group;g.add(k.ring(mm(4),mm(2.4),.09,SIL));g.add(k.cyl(mm(2.4),.01,HOLE));add(g,k.ring(mm(2.4),mm(1.75),.04,GOLD),0,0,.01);P('phones',RP(46,rh(853),151.2,g),{zoom:7})}

 /* ----- rear block controls ----- */
 for(const[id,x,s]of[['asg7',591,'7'],['asg8',669,'8']])P(id,B(x,642,nb(mm(4.4),s),z2),{press:1,zoom:6});
 P('slotsel',B(762,642,rb(3.6),z2),{press:1,zoom:6});lab(762,613,'SLOT SELECT',z2,.075);
 B(681.5,754,k.frame(mm(61.8),mm(40),.014,.012,.09,BLK),z2);B(630,677,k.rbox(mm(12.6),mm(3.4),.04,.03,SAT,.012),z2);B(681.5,837,k.rbox(mm(39.6),mm(2.6),.07,.03,BODY,.02),z2);for(const x of[631,732])B(x,837,k.box(.01,mm(2.8),.075,BLK),z2);
 const sws=(st)=>{const g=new T.Group;g.add(k.rbox(mm(4.8),mm(6.8),.01,.02,HOLE,0));g.add(k.frame(mm(5.2),mm(7.2),.02,.014,.03,SAT));const n=new T.Group;n.add(k.rbox(mm(4),mm(2.6),.06,.02,SAT,.01));add(n,k.box(mm(2.6),.012,.004,WHT),0,0,.062);add(g,n,0,mm(st),.01);return g},dl=()=>{const g=new T.Group;g.add(k.ring(mm(8),mm(7.1),.03,SAT));g.add(k.cyl(mm(7),.06,BLK,{top:mm(6.8)}));for(let i=0;i<=10;i++){const a=-A/2-.65-i*(2*A-1.3)/10;add(g,k.cyl(.014,.004,WHT,{seg:10}),Math.cos(a)*mm(5.4),Math.sin(a)*mm(5.4),.06)}add(g,k.text('5',{h:.07}),0,mm(4),.066);add(g,k.text('0',{h:.07}),-mm(2.4),-mm(5),.066);add(g,k.text('10',{h:.07}),mm(2.6),-mm(5),.066);return g};
 for(const[n,m,y]of[[1,3,719.5],[2,4,789.5]]){P('ch'+n+'in',B(585,y,sws(1.4),z2),{zoom:6});P('ch'+n+'am',B(624,y,sws(1.2),z2),{zoom:6});P('lvl'+n,B(680,y,dl(),z2),{turn:1,zoom:6});P('lvl'+m,B(756.5,y,dl(),z2),{turn:1,zoom:6});lab(574,y-25,'EXT',z2,.062);lab(599,y-25,'INT',z2,.062);lab(626,y-25,'AUTO',z2,.062);lab(588,y+24,'MI SHOE',z2,.06);lab(626,y+24,'MAN',z2,.062);for(const s of[-4,4])add(LF,k.cyl(.014,.006,WHT,{seg:10}),X(ox(638)),H(oh(y+s)),Z(z2));for(const[s,q]of[[-1,-6],[-1,9],[1,2]])add(LF,k.cyl(.014,.006,WHT,{seg:10}),X(ox(585+s*14)),H(oh(y+q)),Z(z2));lab(696,y-36+ (n==1?1:0),'CH-'+n,z2,.062);lab(773,y-36+(n==1?1:0),'CH-'+m,z2,.062);for(const x of[680,756.5])lab(x,y-35,'▼',z2,.04)}
 lab(716,826,'AUDIO LEVEL',z2,.065);
 P('thumb',B(589,870,pl(),z2),{press:1,zoom:6});lab(589,853,'THUMBNAIL',z2,.075);P('menu',B(589,909,pl(),z2),{press:1,zoom:6});lab(589,890,'MENU',z2,.075);
 {const g=new T.Group;g.add(k.ring(mm(11.2),mm(10.5),.03,SAT));g.add(k.cyl(mm(10.5),.012,HOLE));for(let i=0;i<4;i++){const a=i*A/2,s=new T.Shape;s.absarc(0,0,mm(9.9),a-.62,a+.62,false);s.absarc(0,0,mm(5.9),a+.5,a-.5,true);add(g,k.ext(s,.055,SAT,.012),0,0,.01);const t=k.text('▷',{h:.07,color:dim});t.rotation.z=a;add(g,t,Math.cos(a)*mm(7.9),Math.sin(a)*mm(7.9),.07)}g.add(k.ring(mm(5.3),mm(4),.05,SAT));add(g,k.cyl(mm(3.7),.06,BLK,{top:mm(3.4)}),0,0,.01);P('dpad',B(676.5,886,g,z2),{press:1,zoom:7})}
 P('cancel',B(762,909,rb(3.4),z2),{press:1,zoom:6});lab(762,880,'CANCEL/\nBACK',z2,.072);
 /* ===== grip side ===== */
 fr([[-36,133,1],[-50.6,132,2],[-69,107.7,3],[-69.5,54,8],[-66,46.6,4],[-58.5,43,2],[-36,43]],3.4,38,BODY,.09);
 fr([[-36,109],[-62,109,1],[-69,102.5,3],[-69.5,54,8],[-66,46.6,4],[-58.5,43,2],[-36,43]],37,66,BODY,.02);
 pr([[-69,s2([[380,641],[380,660],[398,660],[383,641]])],[-50.6,s2([[380,546],[380,660],[440,660],[404,546]])],[-36,s2([[380,542],[380,660],[440,660],[404,542]])]],BODY);
 fr([[-34,35],[-46.6,35,2],[-46.6,8,4],[-43.6,3.8,2],[-34,3.8]],3.4,188,BODY,.06);
 for(const x of[60,120,176])Q(x,20,46.6,scr(.05));
 fr([[-34,133],[-40,132,2],[-45.8,126,2],[-45.8,30],[-34,30]],108,186,BODY,.02);fr([[-34,107.6],[-45.8,107.6],[-45.8,30],[-34,30]],60,109,BODY,.02);
 {/* face with the two XLR inputs */
  vext([[64,-40],[64,-69.3,1],[67.4,-69.3,2],[77.2,-45,3],[77.2,-40]],47.5,108.6,BODY,.03);
  const n=[24.3,0,-9.8],XL=(h,t=.5,u=.2)=>add(plane([X(67.4+9.8*t),H(h),Z(-69.3+24.3*t)],[-9.8,0,-24.3],n),new T.Group,0,0,.005);
  const f=XL(78);add(f,k.rbox(mm(25.6),mm(59),.03,.08,SAT,.01),0,0,0);
  const xl=()=>{const g=new T.Group,r=mm(11.9);g.add(k.ring(r,r*.9,.1,SIL));g.add(k.cyl(r*.9,.016,HOLE));add(g,k.cyl(r*.8,.09,BLK),0,0,0);for(let i=0;i<3;i++){const a=A*(.5-.0)+(i-1)*1.95-1.57;const q=[[-.42,.0],[.18,.42],[.18,-.42]][i];add(g,k.cyl(r*.13,.012,HOLE,{seg:16}),q[0]*r,q[1]*r,.09);add(g,k.ring(r*.17,r*.12,.012,GOLD),q[0]*r,q[1]*r,.09)}add(g,k.rbox(r*.24,r*.3,.03,.02,HOLE,0),r*.68,0,.075);const p=new T.Group;add(p,k.rbox(mm(4.6),mm(8),.06,.07,SIL,.015));const t=k.text('PUSH',{h:.06,color:'#333'});t.rotation.z=-A/2;add(p,t,0,0,.062);add(g,p,mm(13.6),0,.03);return g};
  for(const[i,h]of[[1,92],[2,63]]){const g=XL(h);const c=xl();add(g,c,0,0,.03);c.scale.x=1;P('input'+i,c,{zoom:7});add(XL(h+14.2),k.text('INPUT '+i,{h:.085,color:dim}),0,0,.035);for(const s of[-1,1])add(XL(h),scr(.045),s*mm(10.6),s*mm(10.4),.03)}}
 for(const[i,h]of[[1,88],[2,71]]){const g=new T.Group;g.add(k.frame(mm(7),mm(4.6),.02,.02,.03,SAT));g.add(k.rbox(mm(6),mm(3.8),.008,.02,HOLE,0));add(g,k.rbox(mm(1.8),mm(3.4),.08,.015,LEV,.01),0,0,.008);P('in'+i+'sw',Q(22,h,69.4,g),{zoom:6});add(RS,k.text('INPUT '+i+'\nLINE  MIC  MIC+48V',{h:.058,color:dim}),-X(22),H(h+6),Z(69.4)+.004)}
 /* air outlet */
 {const g=new T.Group;sc.add(g);const q=pr([[-54,s2([[404,630],[404,640],[652,640],[652,630]])],[-36,s2([[404,548],[404,640],[652,640],[652,548]])]],HOLE);g.add(q);for(let i=0;i<5;i++){const t=i/4.4,b=k.box(mm(63),mm(1.7),mm(13),BODY);b.position.set(X(74),H(130.5-t*22),Z(-36.5-t*19));b.rotation.x=-.12;g.add(b)}
  slab([[636,533],[672,533],[672,650],[652,650],[652,545]],-46,-36,BODY,.03);
  P('airout',g,{zoom:8,n:[0,.7,-1],at:[X(74),H(120),Z(-52)]})}
 P('wifi',(()=>{const g=new T.Group;add(g,k.rbox(mm(20),mm(14),.008,.1,BODY,0),0,0,0);const e=plane([X(19),H(120.5),Z(-60.2)],[-1,0,0],[0,18.4,-24.3]);e.add(g);return g})(),{zoom:8});
 /* connector block */
 const BB=[[-34,131],[-51.9,129,2],[-62.4,118,3],[-64.6,90,2],[-64,81,3],[-55.6,73,3],[-55.6,41.7,4],[-49,35.6,2],[-43,35],[-34,30]];
 fr(BB,138,187,BODY,.05);
 {const a=BB.map(([z,h])=>[138.6,[[h,z]]]),R=[{x:X(139),pts:BB.map(([z,h])=>[H(h),Z(z)])},{x:X(116),pts:[[-34,118],[-46,104],[-53,92],[-55.5,82],[-55.5,76],[-55.6,70],[-55.6,44],[-49,37],[-43,35],[-34,30]].map(([z,h])=>[H(h),Z(z)])}];
  const v=[],n=R[0].pts.length,q=(r,i)=>[r.x,...r.pts[i%n]];for(let i=0;i<n;i++){const a=q(R[0],i),b=q(R[0],i+1),c=q(R[1],i),d=q(R[1],i+1);v.push(...a,...c,...b,...b,...c,...d)}const t=T.ShapeUtils.triangulateShape(R[1].pts.map(p=>new T.Vector2(p[1],p[0])),[]);t.forEach(x=>x.forEach(i=>v.push(...q(R[1],i))));const fm=add(sc,mesh(v,[...Array(v.length/3).keys()],BODY));
  const vh=hit([fm],[126,190,-51.5],[0,-1,0]),nn=vh.n.toArray(),e=plane(vh.p.toArray(),[-1,-.75,-.2],nn),g=new T.Group;add(g,k.rbox(mm(23),mm(10),.02,.04,DARK,.005));add(g,k.frame(mm(20),mm(7.6),.05,.022,.04,SAT),0,0,.018);add(g,k.rbox(mm(18.6),mm(6.2),.01,.03,HOLE,0),0,0,.02);add(g,k.rbox(mm(13.6),mm(2),.05,.01,BLK,.005),0,0,.02);e.add(g);P('vfconn',g,{zoom:6})}
 /* recess with the REMOTE and USB/multi connectors: the manual only points at it */
 {const r=vext([[92,-45.6],[92,-47],[116.5,-47],[116.5,-45.6]],44,98,DARK,0);P('usb',(()=>{const g=new T.Group;g.add(k.rbox(mm(24),mm(33),.006,.02,DARK,0));return Q(104.2,61,46.99,g)})(),{zoom:7});P('remote',(()=>{const g=new T.Group;g.add(k.rbox(mm(24),mm(19),.006,.02,DARK,0));return Q(104.2,87.6,46.99,g)})(),{zoom:7});add(RS,k.text('MULTI   REMOTE',{h:.06,color:dim}),-X(105),H(99.5),Z(45.9))}
 {/* cable clamp on the side */const g=new T.Group;g.add(k.rbox(mm(17),mm(9),mm(2),.03,SAT,.01));add(g,k.rbox(mm(15),mm(8),mm(1.6),.03,SAT,.01),mm(2),0,mm(4.6));add(g,k.rbox(mm(2),mm(8),mm(5),.01,SAT,.008),-mm(4.6),0,0);P('clamps',Q(101,42,46.6,g),{zoom:7})}
 {const g=new T.Group;add(g,k.rbox(mm(6),mm(3),.0101,.02,HOLE,0));g.add(k.frame(mm(6.8),mm(5),.02,.02,.03,SAT));g.add(k.rbox(mm(6),mm(4.2),.008,.02,HOLE,0));add(g,k.rbox(mm(3),mm(2),.07,.015,LEV,.01),0,mm(1),.008);P('iosw',Q(168,59,55.6,g),{zoom:6});add(RS,k.text('TC OUT\nTC IN',{h:.066,color:dim}),-X(178),H(67),Z(55.6)+.004);add(RS,k.text('GENLOCK IN\nREF OUT',{h:.066,color:dim}),-X(177),H(50.5),Z(55.6)+.004)}
 {const g=new T.Group;add(g,k.rbox(.03,.09,.006,.012,HOLE,0));add(plane([X(176),H(123.7),Z(-57.2)],[-1,0,0],[0,10.5,-11]),g,0,0,.004);P('intmic',g,{zoom:6})}
 for(const[x,h]of[[182,116],[180,86]])Q(x,h,h>100?62.7:64.6,scr(.045));add(RS,k.text('SDI OUT 1',{h:.075,color:dim}),-X(172),H(107),Z(63.6));add(RS,k.text('SDI OUT 2',{h:.075,color:dim}),-X(172),H(93),Z(64.6));
 /* rear of the connector block */
 const plate=BB.map(([z,h])=>[z>-36?-37.6:z+1.6,Math.min(h-1.6,127.6),2]);fr(plate.slice(0,-1).concat([[-37.6,36]]),186.6,188,DARK,.01);
 fr([[-25.7,12],[-37.8,12],[-37.8,44],[-25.7,44]],160,187.6,DARK,.02);fr([[-25.7,44],[-37.8,44],[-37.8,90],[-25.7,90]],160,184,DARK,.02);
 const bnc=(r,l,nut)=>{const g=new T.Group;g.add(k.cyl(nut,.07,SIL,{seg:6}));add(g,k.cyl(nut*.84,.04,DSIL,{seg:48}),0,0,.07);g.add(k.cyl(r,l,SIL,{seg:36}));add(g,k.ring(r*1.08,r*.95,.05,SIL),0,0,l*.3);for(const s of[-1,1]){const p=k.cyl(r*.16,.07,SIL,{seg:12});p.rotation.y=s*A/2;add(g,p,s*r*.95,0,l*.72)}add(g,k.cyl(r*.8,.01,HOLE),0,0,l);add(g,k.ring(r*.62,r*.3,.012,WHT),0,0,l+.004);add(g,k.cyl(r*.14,.02,GOLD,{seg:12}),0,0,l+.004);return g};
 for(const[id,z,h,n]of[['sdi1',-51.4,112.2,mm(9)],['sdi2',-51.3,92,mm(9)],['tc',-46.2,68.7,mm(7.2)],['genlock',-46.2,51.9,mm(7.2)]])P(id,RP(z,h,188,bnc(.16,.3,n)),{zoom:7,az:.15});
 for(const[x,y]of[[725,148],[775,145],[838,447],[738,697]])RP(rz(x),rh(y),188,scr(x==725||x==738?.09:.05));for(const y of[709,871])RP(rz(675),rh(y),187.6,scr(.05));
 {const g=new T.Group;const s=rs([[-.075,.24],[.02,.24],[.09,.17],[.09,-.17],[.02,-.24],[-.075,-.24]]);s.holes.push(rs([[-.055,.22],[.012,.22],[.07,.16],[.07,-.16],[.012,-.22],[-.055,-.22]],0,T.Path));g.add(k.ext(s,.05,SIL,.005));g.add(k.rbox(.14,.44,.012,.02,HOLE,0));add(g,k.box(.03,.36,.045,BLK),0,0,0);P('hdmi',RP(-33.2,28.1,187.6,g),{zoom:6});}
 add(RS,k.text('HDMI',{h:.07,color:dim}),-X(178),H(30),Z(46.6)+.004);
 /* toothed disc for the grip arm */
 {const g=new T.Group;g.add(k.cyl(mm(17.4),mm(8),BODY,{seg:60}));add(g,k.ring(mm(15.9),mm(6.5),mm(1.2),DSIL),0,0,mm(8));for(let i=0;i<60;i++){const a=i*A/30,b=k.box(mm(8.4),mm(.7),mm(1),SIL);b.rotation.z=a;add(g,b,Math.cos(a)*mm(11.3),Math.sin(a)*mm(11.3),mm(9.6))}add(g,k.cyl(mm(6.2),mm(.6),DARK),0,0,mm(8));add(g,thread(.1),0,0,mm(8.6));P('rosette',Q(28,24.5,44.2,g),{zoom:7})}

 /* ===== top of the body ===== */
 for(const z of[-24.7,24.7])D(131,z,142.4,thread(.105,.012));{const g=new T.Group;for(const z of[-24.7,24.7])add(g,k.cyl(.1,.005,HOLE),-Z(z),-X(131),H(142.44));TG.add(g);P('topholes',g,{zoom:7,n:[0,0,1],at:[-Z(24.7),-X(131),H(142.5)]})}
 for(const[x,z]of[[166,-26],[168.8,-15],[168.8,16.5],[166,28]])D(x,z,140.6,scr(.05));
 for(let i=0;i<3;i++)D(45+i*5,-22.5,142.5,k.cyl(i==1?.045:.028,.004,HOLE,{seg:16}));
 {const g=new T.Group;g.add(k.cyl(mm(2.2),mm(11),SIL,{seg:24}));add(g,k.cyl(mm(3.4),mm(3),SIL,{seg:32}),0,0,mm(8));add(g,k.cyl(mm(3.2),mm(1.6),SIL,{seg:32}),0,0,0);P('tape',D(10.3,-21,142.4,g),{zoom:7,n:[.5,.8,.35]})}
 {const g=new T.Group;g.add(k.rbox(mm(12),mm(12),mm(3),.04,HAN,.02));for(const s of[-1,1]){const r=k.ring(mm(4),mm(2.6),mm(4),HAN);r.rotation.y=A/2;add(g,r,-mm(4)+mm(-2)+.03+(s>0?mm(8):0),0,mm(6))}add(D(69.5,-28,142.4,g),new T.Group);P('topclamp',g,{zoom:6,n:[1,0,.3],at:[mm(6.1),0,mm(1.5)]})}

 /* ===== handle ===== */
 {const g=new T.Group,O=[[97,226,6],[108,219,4],[215,218,20],[400,250,60],[700,250,10],[742,250,4],[750,300,10],[811,410,6],[811,440,10],[786,484,20],[764,497,10],[312,497,24],[284,470,20],[248,405,16],[256,378,24],[246,345,20],[212,328,20],[190,331,10],[159,336,30],[126,322,30],[97,262,12]],
   IN=[[296,352,20],[318,325,24],[350,325,20],[386,347,14],[480,346,40],[600,335,30],[670,323,20],[698,336,16],[736,396,20],[733,428,18],[704,441,20],[600,459,40],[350,459,16],[326,440,16]];
  g.add(slab(O,-14.8,14.8,HAN,.12,IN));
  /* wider head at the front */
  const HD=[[97,226,6],[108,219,4],[215,218,20],[228,221,2],[228,300,4],[190,331,10],[159,336,30],[126,322,30],[97,262,12]];g.add(slab(HD,-20.8,20.8,HAN,.08));
  for(const s of[-1,1]){const a=[[222,219],[430,253],[430,281],[222,295]],b=[[222,219],[232,221],[232,292],[222,294]];g.add(pr(s>0?[[14.6,s2(a)],[20.8,s2(b)]]:[[-20.8,s2(b)],[-14.6,s2(a)]],HAN))}
  /* grip ribs under the bar */
  for(let i=0;i<13;i++)for(const s of[-1,1]){const x=406+i*17.3;add(g,k.rbox(mm(2),mm(9.5-i*.12),.03,.03,SAT,.01),X(ox(x)),H(oh(325-i*.9)),s>0?Z(14.7):Z(-14.7)-.03)}
  add(g,k.cyl(mm(2),mm(30.4),BLK,{seg:20}),X(ox(735)),H(oh(476)),Z(-15.2)).visible=true;
  sc.add(g);P('handle',g,{zoom:13,n:[.1,.2,1],at:[X(ox(540)),H(oh(295)),Z(14.8)]});
  /* base plate and its four screws */
  const pz=y=>(y-398)/3.84,half=[[345,292,3],[356,283,3],[396,283,4],[412,293,4],[436,329,3],[582,329,3],[610,287,4],[622,283,4],[666,283,3],[676,292,3]],pts=half.map(([x,y,r])=>[ox(x),pz(y),r]);
  vext([...pts,...[...pts].reverse().map(([x,z,r])=>[x,-z,r])],142.2,146,HAN,.05);slab([[343,493],[378,493],[430,481],[580,481],[634,493],[678,493],[678,506],[343,506]],-14.8,14.8,HAN,.03);
  const sg=new T.Group;TG.add(sg);for(const x of[32.4,107])for(const z of[-24.7,24.7]){const s=new T.Group;s.add(k.cyl(mm(4.4),mm(7.2),SIL,{seg:40}));for(let i=0;i<30;i++){const a=i*A/15;add(s,k.box(.02,.02,mm(6),SIL),Math.cos(a)*mm(4.45),Math.sin(a)*mm(4.45),mm(3.6)).rotation.z=a}add(s,k.cyl(mm(2.3),.01,HOLE,{seg:6}),0,0,mm(7.2));add(sg,s,-Z(z),-X(x),H(146))}P('hscrews',sg,{zoom:9,n:[-.6,-.3,1],at:[-Z(24.7),-X(32.4),H(151)]})}
 const TS=(x,z,o)=>{const y0=218,t=x<ox(215)?0:Math.min(1,(x-ox(215))/47.6);return add(plane([X(x),H(oh(218+32*t)),Z(z)],[0,0,-1],x<ox(215)||x>41.6?[0,1,0]:[-8.3,47.6,0]),o)};
 {/* Multi Interface Shoe */const g=new T.Group;g.add(k.rbox(mm(26),mm(23),mm(4.2),.08,SAT,.03));add(g,k.rbox(mm(19),mm(17),.012,.02,HOLE,0),0,-mm(1.4),mm(4.2)-.004);for(const s of[-1,1]){add(g,k.box(mm(1.2),mm(17),mm(1.6),DSIL),s*mm(9.6),-mm(1.4),mm(4.2));add(g,k.box(mm(3.4),mm(17),.02,LEV),s*mm(8.3),-mm(1.4),mm(5.8))}add(g,k.cyl(mm(2.4),.02,DSIL,{seg:24}),0,-mm(2),mm(4.3));P('mishoe',TS(-19.6,0,g),{zoom:7});for(const x of[-31.6,-5.8])for(const z of[-15,15])TS(x,z,scr(.055))}
 P('hrec',(()=>{const r=mm(6.8),g=new T.Group;g.add(k.ring(r,r*.74,.09,SAT));add(g,k.rbox(mm(7),mm(6),.09,.03,SAT,.02),-mm(4.6),-mm(5.2),0);for(let i=0;i<3;i++)add(g,k.box(mm(4),.014,.01,BLK),-mm(5),-mm(6+i*1.1),.09);g.add(k.cyl(r*.68,.1,BLK,{top:r*.62}));add(g,k.cyl(.03,.008,M('#c22a33',.45,.1)),0,0,.1);return TS(17,-8,g)})(),{press:1,zoom:6});
 {const g=new T.Group;g.add(k.frame(mm(13.6),mm(26.4),.03,.04,.12,SAT));g.add(k.rbox(mm(12),mm(24.6),.01,.1,HOLE,0));const s=rs([[-.4,0,.03],[-.4,.17,.06],[-.27,.19,.08],[-.1,.1,.16],[.1,.1,.16],[.27,.19,.08],[.4,.17,.06],[.4,0,.03]]),e=k.ext(s,mm(10.4),LEV,.03);e.rotation.set(A/2,A/2,0);e.position.set(-mm(5.2),0,.02);g.add(e);P('hzoom',TS(19,8.6,g),{zoom:6})}
 for(const x of[ox(459),ox(637)])D(x,0,oh(250),k.cyl(.075,.006,HOLE,{seg:20}));
 {/* accessory shoe */const g=new T.Group;g.add(k.rbox(mm(21.4),mm(25),mm(1.6),.03,SAT,.01));for(const s of[-1,1]){add(g,k.box(mm(1.8),mm(25),mm(5),SAT),s*mm(9.8),0,mm(1.6));add(g,k.box(mm(4.4),mm(25),mm(1.4),SAT),s*mm(8.4),0,mm(5.2))}add(g,k.box(mm(12.4),mm(22),.02,LEV),0,-mm(1),mm(1.6));add(g,k.text('↑',{h:.3,color:'#4a4d50'}),0,0,mm(1.6)+.024);P('accshoe',D(ox(692),0,oh(251),g),{zoom:7})}
 {/* GPS antenna: rear slope of the handle */const g=new T.Group;g.add(k.rbox(mm(22),mm(26),.012,.06,HAN,.002));add(g,k.text('GPS',{h:.16,color:'#a9adae'}),mm(2),0,.018);const e=plane([X(ox(782)),H(oh(356)),0],[0,0,-1],[1,.545,0]);e.add(g);P('gps',g,{zoom:7})}
 {/* strap hook at the rear, and one at the front */const g=new T.Group,s=rs([[0,-.2,.05],[.62,-.2,.1],[.62,.2,.1],[0,.2,.05]]);s.holes.push(rs([[.1,-.09,.05],[.5,-.09,.05],[.5,.09,.05],[.1,.09,.05]],0,T.Path));const a=k.ext(s,mm(7),HAN,.02);a.rotation.set(-A/2,0,0);const w=k.group(sc,X(132),H(oh(442)),Z(-15));g.add(a);w.add(g);w.scale.set(1.25,1,1);const b=k.ext(s,mm(6),HAN,.02);b.rotation.set(-A/2,0,0);add(g,b,0,0,0).visible=false;const f=k.group(sc,X(-4),H(204),Z(20.4)),q=rs([[0,-.0],[.8,0,.02],[.72,.2,.08],[.08,.2,.08]]);q.holes.push(rs([[.14,.05,.04],[.66,.05,.04],[.62,.13,.04],[.18,.13,.04]],0,T.Path));const c=k.ext(q,mm(6),HAN,.02);c.rotation.set(A/2,0,0);c.position.y=mm(6);f.add(c);P('hooks',w,{zoom:8,n:[.5,.3,-1]})}

 /* ===== rod, microphone holder ===== */
 const rh0=oh(291),rx=ox(159);
 {const f=k.face(null,'left',X(rx),H(rh0),0),g=new T.Group;f.add(g);add(g,k.ring(mm(10.4),mm(7.9),mm(3),SAT),0,0,Z(20.6));add(g,k.ring(mm(10.4),mm(7.9),mm(3),SAT),0,0,Z(-23.4));add(g,k.cyl(mm(7.5),mm(110),M('#26282a',.35,.5),{seg:48}),0,0,Z(-52));P('rod',g,{zoom:9,n:[0,.2,1],at:[0,0,Z(38)]});add(g,k.cyl(mm(5),.01,HOLE),0,0,Z(58)+.002)}
 const lever=(o={})=>{const g=new T.Group;g.add(k.cyl(mm(5.6),mm(12),SAT,{seg:40}));add(g,k.rbox(mm(13),mm(7),mm(10),mm(2),SAT,.04),mm(7),0,mm(1));for(let i=0;i<4;i++)add(g,k.box(.014,mm(7.1),mm(9),BLK),mm(9.6+i*1),0,mm(5.5));if(!o.d)add(g,k.cyl(mm(3.4),.012,SIL,{seg:32}),0,0,mm(12));return g};
 {const g=new T.Group;sc.add(g);const zc=-41,G=k.face(g,'front',0,0,0),lf=k.face(g,'left',0,0,0);
  add(lf,k.cyl(mm(10.6),mm(17),SAT,{seg:48}),X(rx),H(rh0),Z(zc-8.5));bx(rx-10,rx+10,zc-8.5,zc+8.5,rh0-12.5,rh0-4,SAT,.04,g);bx(rx-17,rx+17,zc-8.5,zc+7,rh0+2,rh0+14,SAT,.06,g);
  const c0=[-66,227],arm=rs([[-35,rh0+10,2],[-50,rh0+10,2],[-61,rh0+18,3],[-60,232,2],[-43,232,3],[-40,226,2]].map(([z,h,r])=>[Z(z),H(h),r/30]));add(G,k.ext(arm,mm(36),SAT,.04),0,0,-X(-3));
  const R=k.ring(mm(19),mm(14.6),mm(38),SAT);add(G,R,Z(c0[0]),H(c0[1]),-X(-2));for(let i=0;i<8;i++){const a=i*A/4+.4;for(const x of[-9,-31])add(G,k.cyl(mm(2.4),mm(5),RUB,{seg:16}),Z(c0[0])+Math.cos(a)*mm(14.4),H(c0[1])+Math.sin(a)*mm(14.4),-X(x))}
  add(G,k.cyl(mm(2.2),mm(38.4),SAT,{seg:24}),Z(-43),H(230),-X(-1.8));add(G,k.cyl(.03,mm(38.8),SIL,{seg:12}),Z(-43),H(230),-X(-1.6));
  bx(-34,-8,-88,-84,218,236,SAT,.05,g);bx(-31,-11,-89.4,-87,221,226,LEV,.03,g);
  P('micholder',g,{zoom:11,n:[-.3,.4,-1],at:[X(-21),H(238),Z(-78)]});
  const l=lever();const d=plane([X(rx),H(rh0-12),Z(zc)],[1,0,.3],[0,-1,0]);d.add(l);P('miclever',l,{turn:1,zoom:7})}

 /* ===== viewfinder on its arm ===== */
 {const zc=48,x0=rx,r2=h=>h;const a=new T.Group;sc.add(a);const lf=k.face(a,'left',0,0,0);
  /* clamp: lower ring on the rod, upper ring for the arm */
  add(lf,k.ring(mm(11.4),mm(7.6),mm(15),SAT),X(rx),H(rh0),Z(zc-7.5));const G=k.face(a,'front',0,0,0);add(G,k.ring(mm(11.4),mm(8.6),mm(15),SAT),Z(zc),H(rh0+24),-X(rx+7.5));add(G,k.ring(mm(8.7),mm(6.6),mm(15.2),BLK),Z(zc),H(rh0+24),-X(rx+7.6));
  bx(rx-7.4,rx+7.4,zc-7.4,zc+7.4,rh0+9,rh0+15,SAT,.04,a);bx(rx+9,rx+20,zc-6,zc+6,rh0-7,rh0+7,SAT,.05,a);bx(rx-6,rx+6,zc-20,zc-9,rh0+17,rh0+31,SAT,.05,a);
  const l1=lever(),l2=lever();plane([X(rx),H(rh0+31),Z(zc-15)],[0,0,-1],[0,1,0],a).add(l1);plane([X(rx+15),H(rh0-7),Z(zc)],[0,0,1],[0,-1,0],a).add(l2);
  /* square rod, sloping down to the front */
  const p0=[-79,rh0+17],p1=[8,rh0+26],L0=Math.hypot(87,9),e=plane([X(p0[0]),H(p0[1]),Z(zc)],[0,0,1],[87,9,0],a);const sr=rs([[-.21,-.21,.07],[.21,-.21,.07],[.21,.21,.07],[-.21,.21,.07]]);sr.holes.push(rs([[-.13,-.13,.05],[.13,-.13,.05],[.13,.13,.05],[-.13,.13,.05]],0,T.Path));e.add(k.ext(sr,mm(L0),SAT,.02));
  /* joint */
  const jx=-79,jh=rh0+17;add(lf,k.cyl(mm(13),mm(9),SAT,{seg:48}),X(jx),H(jh),Z(zc-4));add(lf,k.cyl(mm(16.4),mm(14),HAN,{seg:60}),X(jx-2),H(jh+4),Z(zc+7));add(lf,k.cyl(mm(16),mm(11),HAN,{seg:60}),X(jx-2),H(jh+4),Z(zc+21.4));
  const l3=lever({d:1});plane([X(jx+2),H(jh-2),Z(zc-4)],[0,-1,0],[0,0,-1],a).add(l3);
  P('vfarm',a,{zoom:12,n:[0,.3,1],at:[X(rx),H(rh0+24),Z(zc+8)]});
  /* screen unit, 97 x 60 mm: from the 3.5 inch screen in the rear picture */
  const V=k.group(sc,X(jx-4),H(jh),Z(zc+33+48.5)),f=k.face(V,'rear',0,0,0),b=k.face(V,'front',0,0,0),W=mm(97),HT=mm(60),D0=mm(10);
  f.add(add(new T.Group,k.rbox(W,HT,D0,.2,HAN,.06)));{const s=k.rbox(W,HT,mm(5),.2,HAN,.05);b.add(s);add(b,k.rbox(W-.3,HT-.3,mm(8.4),.16,HAN,.1))}for(const s of[-1,1])for(const q of[-1,1])add(b,k.ring(mm(3),mm(2.8),.006,BLK),s*mm(39),q*mm(21.6),mm(8.4));
  add(f,k.frame(mm(86),mm(48),.04,.04,.06,SAT),mm(1.4),mm(.6),D0-.01);const c=k.screen(mm(77.4),mm(43.5),1280,(x,w,h)=>{x.fillStyle='#07090a';x.fillRect(0,0,w,h)});const sg=new T.Group;add(sg,k.rbox(mm(81.4),mm(45),.012,.03,GLOSS,0));add(sg,c,0,0,.014);add(f,sg,mm(1.4),mm(.6),D0);P('vf',sg,{zoom:9});
  for(const[t,y]of[['PEAKING',14.4],['ZEBRA',1.4],['ASSIGN 10',-12.6]]){const q=k.text(t,{h:.075,color:dim});q.rotation.z=A/2;add(f,q,-mm(45.6),mm(y),D0+.004)}add(f,k.text('MIRROR',{h:.075,color:dim}),-mm(25),-mm(27.4),D0+.004);
  const sd=k.face(V,'left',0,0,W/2);for(const[id,y]of[['peaking',14.4],['zebra',1.4],['asg10',-12.6]]){const g=new T.Group;g.add(k.cyl(mm(3.8),.02,BLK));g.add(k.cyl(mm(3.1),.06,SAT,{top:mm(2.8)}));if(id!='asg10')for(const s of[-1,1]){const h=new T.Shape;h.absarc(0,0,mm(5.4),s*A/2-.8,s*A/2+.8,false);h.absarc(0,0,mm(4.2),s*A/2+.8,s*A/2-.8,true);add(g,k.ext(h,.07,SAT,.012),0,0,0)}add(sd,g,mm(1.6),mm(y),-.02);P(id,g,{press:1,zoom:6})}
  const und=plane([0,-HT/2,0],[0,0,-1],[0,-1,0],V);{const g=new T.Group;g.add(k.rbox(mm(13),mm(4.6),.03,.03,HOLE,0));add(g,k.rbox(mm(8),mm(4),.11,.02,SAT,.015),mm(2),0,.01);add(und,g,-mm(27),-mm(4),0);P('mirror',g,{zoom:6})}
  {const g=new T.Group;V.add(g);for(const s of[1,-1]){const u=new T.Group;u.add(k.rbox(mm(12.6),mm(9),mm(2.6),.04,SAT,.02));add(u,k.rbox(mm(12.6),mm(4),mm(1.6),.03,SAT,.01),0,-mm(3),mm(2.4));const q=plane([0,s*HT/2,0],[0,0,-1],[0,s,0],g);add(q,u,0,0,-.01)}P('vfhooks',g,{zoom:8,n:[1,.5,.2],at:[0,HT/2,0]})}
  /* cable */
  const cg=new T.Group;sc.add(cg);add(V,k.rbox(mm(22),mm(12),mm(11),.06,SAT,.04),0,0,0);const cb=V.children.at(-1);cb.position.set(-mm(4),-HT/2-mm(5),-mm(30));cb.rotation.y=A/2;cb.position.x=-mm(5.5);
  const w=(x,h,z)=>[X(x),H(h),Z(z)];cg.add(tube([w(jx-4,jh-35,zc+40),w(jx,jh-38,zc+26),w(-66,jh-30,zc+4),w(-46,rh0-13,12),w(-34,rh0-16,-24),w(6,157,-38),w(40,150,-38),w(66,149.6,-28),w(90,147,-40),w(110,140,-52),w(122,122,-60),w(127,113,-57)],mm(2.4),RUB));P('vfcable',cg,{zoom:12,n:[-.4,.2,-1],at:w(40,150,-38)})}

 /* ===== underside ===== */
 {const g=new T.Group;sc.add(g);g.add(slab([[508,1020,8],[846,1020,4],[846,1030,10],[812,1056,20],[508,1056,10]],-34,36.5,RUB,.06));const und=plane([0,H(0),0],[1,0,0],[0,-1,0],g);for(const[x,z,l]of[[99,-24,40],[89,20,24]]){const s=k.rbox(mm(l),mm(5),.012,mm(2.4),HOLE,0);add(und,s,X(x),Z(z),-.004)}for(const[x,z]of[[95,-24],[109,-24],[92,20]])add(und,scr(.08),X(x),Z(z),-.004);P('pad',g,{zoom:11,n:[0,-1,.4],at:[X(112),H(3),Z(36)]})}
 {const g=plane([X(37.5),H(.3),0],[1,0,0],[0,-1,0]);const q=new T.Group;g.add(q);q.add(k.rbox(mm(57),mm(28),.03,.1,DSIL,.008));add(q,thread(.105),mm(-14.5),0,.03);add(q,thread(.16),mm(13.5),0,.03);add(q,k.cyl(.06,.004,HOLE),0,0,.03);for(const x of[-22.5,-6.5,5.5,22])for(const s of[-1,1])add(q,k.cyl(.055,.004,HOLE,{seg:20}),mm(x),s*mm(9),.03);P('tripod',q,{zoom:8})}
 }

 build.set=f=>doors.forEach(d=>d(f));
}
const url='https://www.adorama.com/col/productManuals/SOPXWFX9.pdf',img=n=>'https://www.adorama.com/images/xlarge/sopxwfx9'+n+'.jpg';
Guide({title:'Sony PXW-FX9',maker:'Sony',intro:'A full-frame camcorder with an E-mount and a variable ND filter. Click any part to see what it does.',example:'gain',
 manual:{name:'PXW-FX9V/FX9K Operation Manual (PDF)',url,date:'Sony, 2019, document 5-011-867-12(1)',note:'Hosted by the dealer Adorama. The product pictures there were used only to check the shape of the 3D model.'},
 door:{open:'Open the covers',close:'Close the covers',set:f=>build.set?.(f)},
 groups:[{id:'side',n:'Control side, front half',zoom:9},{id:'side2',n:'Control side, rear half',zoom:9},{id:'cards',n:'Cards',zoom:8,open:1},{id:'front',n:'Lens mount and front',zoom:9},{id:'handle',n:'Handle and top',zoom:10},{id:'vf',n:'Viewfinder and microphone holder',zoom:10},{id:'grip',n:'Sound and grip side',zoom:9},{id:'rear',n:'Rear, power and outputs',zoom:9},{id:'base',n:'Underside',zoom:10}],
 views:{three:{n:'Overview',az:-38,el:16,d:20,t:[-.4,0,.6]},side:{n:'Control side',az:0,el:3,d:23,t:[-.9,0,0]},front:{n:'Front',az:-90,el:3,d:19,t:[-4,0,.6]},rear:{n:'Rear',az:90,el:4,d:19,t:[4,0,.6]},right:{n:'Grip side',az:180,el:5,d:21,t:[-.6,0,0]},top:{n:'Top',az:0,el:80,d:26,t:[-.6,0,.8]},under:{n:'Underside',az:0,el:-70,d:21}},
 center:[0,0,0],floor:-4.15,dist:23,controls,build,start:{n:'Pick a control',what:'Drag to turn the camcorder. Click a button, switch or connector to read what it does, or start with the buttons below the model.'},
 tasks:[
 {n:'Make the picture brighter or darker with gain',say:'raise gain, lower gain, less gain, more gain, iso, too dark, noisy, versterking',steps:['Use the ISO/GAIN switch: H, M or L.','For small steps, press the ISO/GAIN button until the value turns white.','Turn the multi-function dial.','In Cine EI mode this changes the exposure index, not the sensitivity.'],c:['gainsw','gain','mfdial'],go:'act:gain',p:[36,37]},
 {n:'Let the camcorder set the gain',say:'automatic gain, agc, auto iso, agc limit',steps:['Press and hold the ISO/GAIN button.','Choose Auto in the direct menu.','AGC Limit in the menu sets how high it may go.'],c:['gain'],go:G('Auto Exposure','AGC'),p:[36,74]},
 {n:'Set the white balance with a white card',say:'awb, colours look wrong, colour temperature, witbalans',steps:['Set the WHT BAL switch to A or B.','Fill the picture with white paper in the same light as your subject.','Set the brightness with the iris.','Press WB SET.'],c:['wbsw','wbset'],go:'act:wbset',p:38},
 {n:'Let the white balance follow the light',say:'automatic white balance, atw, auto wb',steps:['Press and hold the WHT BAL button.','Choose ATW. This does not work in Cine EI mode.'],c:['wb'],go:'act:atw',p:38},
 {n:'Darken a bright scene with the ND filter',say:'too bright, overexposed, neutral density, te licht',steps:['Set the ND switch to VARIABLE.','Press the + button to turn the filter on.','Turn the ND VARIABLE dial, or hold ND AUTO until Auto is selected.'],c:['ndsw','ndpos','nddial','ndauto'],go:'act:nd',p:37},
 {n:'Set the iris by hand',say:'aperture, depth of field, diafragma',steps:['Press and hold the IRIS button and choose Manual.','Press IRIS so the value turns white.','Turn the multi-function dial.'],c:['iris','mfdial'],go:'act:iris',p:36},
 {n:'Change the shutter speed',say:'motion blur, flicker, banding, shutter angle, sluitertijd',steps:['Press and hold the SHUTTER button and choose Speed or Angle.','Press SHUTTER so the value turns white.','Turn the multi-function dial.'],c:['shutter','mfdial'],go:G('Shutter'),p:37},
 {n:'Focus by hand',say:'manual focus, blurry, not sharp, scherpstellen',steps:['Set the FOCUS switch to MAN.','Turn the focus ring on the lens.','Press ASSIGN 10 on the viewfinder to enlarge the picture, or press PEAKING.'],c:['focussw','asg10','peaking'],go:G('Peaking'),p:[31,34]},
 {n:'Record in slow motion',say:'slow motion, high frame rate, s&q, 120 frames, vertraagd',steps:['Press ASSIGN 1 (S&Q).','Press and hold it to choose the frame rate.','Press REC. No sound is recorded, and auto focus and auto iris are off.'],c:['asg1','rec'],go:G('S&Q Motion','Frame Rate'),p:42},
 {n:'Set the sound level by hand',say:'audio too loud, too quiet, volume, geluid',steps:['Set the CH1 or CH2 switch to MAN.','Turn its AUDIO LEVEL dial.','For channels 3 and 4, set the level control to Manual in the menu first.'],c:['ch1am','lvl1','ch2am','lvl2'],go:G('Audio Input','CH3 Level Control'),p:39},
 {n:'Connect a microphone that needs 48 V',say:'phantom power, xlr mic, fantoomvoeding',steps:['Plug the microphone into INPUT1.','Set the INPUT1 switch to MIC+48V.','Set the CH1 INPUT switch to EXT.'],c:['input1','in1sw','ch1in'],go:'act:audio',p:39},
 {n:'Send the picture to a monitor',say:'sdi out, hdmi out, external monitor, no picture on tv',steps:['Connect the monitor to SDI OUT 1, SDI OUT 2 or HDMI OUT.','Turn that output on under Output On/Off.','Choose the signal under Output Format.'],c:['sdi1','sdi2','hdmi'],go:G('Output On/Off'),p:[92,110]},
 {n:'Synchronise several cameras',say:'genlock, timecode in, sync, multicam, jam sync',steps:['Set the IN/OUT switch to IN.','Connect the reference signal to GENLOCK IN.','For timecode, set Timecode to Preset and Free Run and connect TC IN.'],c:['iosw','genlock','tc'],go:G('Timecode'),p:111},
 {n:'Format a card',say:'erase card, empty card, wipe, kaart wissen',steps:['Open Format Media in the TC/Media menu.','Choose Media(A), Media(B) or Utility SD/MS.','Choose Execute twice. This erases everything on the card.'],c:['menu','xqdA','xqdB','sdslot'],go:G('Format Media'),p:[26,28,91]}],
 menus:{frame:'menu.html',title:'Viewfinder and menus',intro:'A working copy of the viewfinder and the menus, so you can practise before you touch a real one. It has all 104 pages of the menu with their choices, and the factory values where Sony gives them.',tabs},
 modelNote:'Drawn from the dimension drawing on page 138, with the front, the rear and the connector side measured from Sony\'s product pictures. No maker logos are shown. The viewfinder is on a movable arm, so its place here is one of many.',
 unsure:['The height and depth of parts on the grip side. The manual and the pictures show that side only at an angle.','The USB/multi and REMOTE connectors. The manual points at a recess but does not draw them, so the model shows only the recess.','The size of the viewfinder housing. It is scaled from its 3.5 inch screen.','The angle of the card slots and the depth of the card bay.','The width of 159.5 mm with the microphone holder in the drawing. The holder in the drawing itself measures wider.','The contacts inside the connectors, and the exact place of the Wi-Fi antenna.'],
 gaps:['The grip remote control and the eyepiece are supplied but not on the model. The manual draws them without sizes. Their buttons are listed under "Grip, eyepiece and extension".','The optional XDCA-FX9 extension unit is listed there too.','The handle hides the handle connector and most of the screw holes on top. Page 5 shows them.','The manual does not draw the setup menu itself. The simulator shows it as a plain list with the names and choices from the manual. The shooting, status, thumbnail and playback screens follow the drawings in the manual.','Where the manual gives no factory value or step size, the simulator leaves it out.','This is the manual of 2019. Sony added functions with later software, and those are not in this guide.'],
 sources:[['three-quarter front with viewfinder',''],['body without handle','_1'],['front','_2'],['rear','_3'],['three-quarter rear','_4'],['media cover open','_5']].map(([n,i])=>({n:'Sony product picture, '+n+' (hosted by Adorama)',url:img(i)}))});
}

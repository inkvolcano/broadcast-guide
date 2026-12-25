/* Sony PXW-FS7 II. Source: PXW-FS7M2 Operating Instructions 4-690-048-12(1), Sony, 2016. Printed page = PDF page. */
{
/* link to a menu setting by its names, so it keeps working when menus.js is made again */
const G=(t,n)=>{for(const m in MENU)for(const p of MENU[m])if(p.t==t){const i=n?p.i.findIndex(i=>i.n==n):0;if(i<0)throw Error('No item '+n);return t+'|'+i}throw Error('No menu page '+t)};
const ASG='You can give it another job with System > Assignable Button.';
const as=(i,job,x={})=>({id:'asg'+i,n:'ASSIGN '+i+' button',label:String(i),g:'side',what:job,use:ASG,p:[6,36],k:'user button custom '+(x.k||''),go:G('Assignable Button','<'+i+'>'),...(x.try?{try:x.try}:{})});
const controls=[
/* control side, front */
{id:'rec',n:'Record START/STOP button',label:'START/STOP',g:'side',what:'Starts and stops recording.',use:'With Simul Rec on, you can give this button and the button on the handle a card each.',p:[6,30],k:'record',go:G('Simul Rec','Rec Button Set'),try:[['Press it','rec']]},
{id:'nd',n:'ND FILTER dial',label:'ND FILTER',g:'side',what:'Turn it to put a grey filter in front of the sensor when the scene is too bright.',pos:[['CLEAR','No filter'],['1','Preset 1. 1/4 of the light, from the factory'],['2','Preset 2. 1/16 of the light, from the factory'],['3','Preset 3. 1/64 of the light, from the factory']],use:'With the PRESET/VARIABLE switch at VARIABLE, positions 1, 2 and 3 all mean that the filter is on.',p:[6,34,51,101],k:'neutral density overexposed',go:G('ND Filter'),try:[['Turn it','nd']]},
{id:'ndmode',n:'PRESET/VARIABLE switch',label:'PRESET VARIABLE',g:'side',what:'Chooses how the ND filter works.',pos:[['PRESET','The ND FILTER dial chooses one of three fixed filters'],['VARIABLE','You set the filter without steps, from 1/4 to 1/128 of the light, or the camcorder does it']],p:[6,33,34,101],k:'variable nd filter electronic neutral density',go:G('ND Filter'),try:[['Move it','ndmode']]},
{id:'ndiris',n:'ND/IRIS switch',label:'ND IRIS',g:'side',what:'Chooses what the dial next to it does.',pos:[['ND','The dial sets the variable ND filter'],['IRIS','The dial sets the iris, or another job that you choose']],p:[6,33,34,36],k:'variable nd aperture dial',try:[['Move it','ndiris']]},
as(1,'Turns Slow & Quick Motion on and off, from the factory. Hold it to set the frame rate.',{k:'slow motion s&q',try:[['Press it','sq']]}),
as(2,'Has no job from the factory.'),
as(3,'Opens the User Menu, from the factory.',{k:'short menu favourites',try:[['Press it','user']]}),
...[7,8,9,10].map(i=>as(i,'Has no job from the factory.')),
{id:'pushiris',n:'PUSH AUTO IRIS button',label:'PUSH AUTO',g:'side',what:'Sets the iris automatically while you hold it. When you let go, the old value returns.',use:'It does not work if the Auto Iris switch of the lens is at MANUAL.',p:[6,33],k:'aperture exposure'},
{id:'nmark',n:'N mark',label:'N',g:'side',what:'Touch it with an NFC phone or tablet to connect it to the camcorder.',use:'This needs the supplied IFU-WLM3 module, with Wi-Fi set to Enable.',p:[41,42],k:'nfc smartphone wifi',go:G('Wi-Fi')},
{id:'pushaf',n:'PUSH AUTO FOCUS button',label:'PUSH AUTO',g:'side',what:'In manual focus it focuses automatically while you hold it. In auto focus it stops auto focus while you hold it.',use:'It does not work if the lens itself is set to manual focus.',p:[6,31],k:'af mf autofocus sharp focus hold'},
{id:'focussw',n:'FOCUS switch',label:'FOCUS',g:'side',what:'Chooses auto focus or manual focus.',pos:[['AUTO','Auto focus. Needs a lens that supports it'],['MAN','Focus by hand']],use:'If the lens has its own focus switch, set that to AF/MF or AF.',p:[6,31],k:'af mf autofocus sharp blurry',go:G('Focus','AF Assist')},
{id:'display',n:'DISPLAY button',label:'DISPLAY',g:'side',what:'Shows or hides the information in the viewfinder.',p:[6,9,35],k:'hide text overlay',go:G('Display On/Off'),try:[['Press it','display']]},
{id:'full',n:'FULL AUTO button',label:'FULL AUTO',g:'side',what:'Turns iris, gain, shutter and white balance to automatic together. Its light is on while this mode is on.',use:'Turn it off to set one of them by hand. Automatic iris needs a lens that supports it.',p:[6,30],k:'automatic easy exposure',try:[['Press it','full']]},
{id:'airin',n:'Grille',g:'side',what:'The manual draws this grille but does not name it.',p:6,k:'fan hot ventilation vent'},
{id:'irisdial',n:'ND/IRIS dial',g:'side',what:'Sets the variable ND filter or the iris by hand. The ND/IRIS switch next to it chooses which.',use:'For the iris, turn automatic iris off first. For the filter, set the PRESET/VARIABLE switch to VARIABLE, the ND FILTER dial to 1, 2 or 3 and Auto ND Filter to Off.',p:[6,33,34,36],k:'aperture depth of field brighter darker wheel variable nd',go:G('Assignable Dial','IRIS Dial'),try:[['Turn it','dial']]},
{id:'iris',n:'IRIS button',label:'IRIS',g:'side',what:'Turns automatic iris on and off.',use:'This needs a lens that supports it. It does not work with an A-mount lens.',p:[6,33],k:'auto iris aperture automatic exposure',go:G('Auto Exposure'),try:[['Press it','iris']]},
{id:'hold',n:'HOLD switch',label:'HOLD',g:'side',what:'Locks the controls, so you cannot change something by accident.',use:'You choose in the menu if it also locks the record button and the grip remote control.',p:[6,72],k:'lock buttons do nothing',go:G('HOLD Switch Setting')},
{id:'status',n:'STATUS CHECK button',label:'STATUS CHECK',g:'side',what:'Shows the status screens in the viewfinder.',use:'It does not work while the picture is magnified for focus.',p:[6,11],k:'info overview check',go:'act:status',try:[['Press it','status']]},
{id:'gain',n:'ISO/GAIN button',label:'ISO/GAIN',g:'side',what:'Turns automatic gain (AGC) on and off.',use:'With AGC off, the ISO/GAIN switch chooses the value.',p:[6,33],k:'sensitivity agc noise brighter automatic',go:G('Auto Exposure','AGC'),try:[['Press it','agc']]},
{id:'wb',n:'WHT BAL button',label:'WHT BAL',g:'side',what:'Turns ATW on and off. ATW is white balance that keeps following the light.',use:'ATW does not work in Cine EI mode.',p:[6,34],k:'white balance automatic atw colour',go:G('White','ATW Speed'),try:[['Press it','atw']]},
{id:'shutter',n:'SHUTTER button',label:'SHUTTER',g:'side',what:'Shows a list of shutter values. Choose one with the SEL/SET dial. Press the button again for automatic shutter.',spec:[['Speed at 23.98P','1/3 to 1/9000 second'],['Angle','5.6 to 300 degrees']],p:[6,33,102],k:'motion blur flicker banding speed angle',go:G('Shutter'),try:[['Press it twice','ash']]},
{id:'gainsw',n:'ISO/GAIN switch',label:'L M H',g:'side',what:'Chooses one of three gain or ISO values.',pos:[['L','Low value'],['M','Middle value'],['H','High value']],use:'Turn AGC off first. You set the three values in the menu.',p:[6,33],k:'gain select sensitivity iso',go:G('ISO/Gain/EI','ISO/Gain<H>'),try:[['Move it','gain']]},
{id:'wbsw',n:'WHT BAL switch',label:'B A PRESET',g:'side',what:'Chooses the white balance memory.',pos:[['B','Memory B. Can also be set to ATW'],['A','Memory A'],['PRESET','A fixed value, 3200K from the factory']],p:[6,34],k:'white balance select',go:G('White','White Switch<B>'),try:[['Move it','wbal']]},
/* control side, rear */
...[1,2].flatMap(i=>[
{id:'ch'+i+'am',n:'CH'+i+' LEVEL CONTROL switch',label:'AUTO / MAN',g:'side2',what:'Chooses how the recording level of channel '+i+' is set.',pos:[['AUTO','Automatic'],['MAN','With the INPUT LEVEL dial']],p:[6,35],k:'audio agc volume sound'},
{id:'lvl'+i,n:'CH'+i+' INPUT LEVEL dial',label:'CH-'+i,g:'side2',what:'Sets the recording level of channel '+i+' by hand.',use:'Set the CH'+i+' LEVEL CONTROL switch to MAN first.',p:[6,35],k:'volume gain loud quiet sound',go:G('Audio Input','CH'+i+' Level'),try:[['See the sound status','audio']]}]),
{id:'slotsel',n:'SLOT SELECT button',label:'SLOT SELECT',g:'side2',what:'Chooses the XQD card that records, A or B.',use:'It does not work during playback.',p:[6,23],k:'card media switch'},
{id:'cancel',n:'CANCEL/BACK button',label:'CANCEL/BACK',g:'side2',what:'Goes back in the menu, and stops playback.',p:[6,45],k:'return exit stop'},
{id:'menu',n:'MENU button',label:'MENU',g:'side2',what:'Opens and closes the setup menu in the viewfinder.',use:'It does not work while the picture is magnified for focus.',p:[6,47],k:'settings setup',go:'act:menu',try:[['Press it','menu']]},
{id:'thumb',n:'THUMBNAIL button',label:'THUMBNAIL',g:'side2',what:'Shows the recordings as small pictures, to play or manage them.',p:[6,44],k:'playback play clips review',go:'act:thumb',try:[['Press it','thumb']]},
{id:'selset',n:'SEL/SET dial',label:'SEL/SET',g:'side2',what:'Turn it to move up and down in a menu. Press it to confirm.',use:'During playback, press it to pause and to go on.',p:[6,45],k:'wheel jog knob navigate enter'},
{id:'left',n:'Left button',g:'side2',what:'Moves to the left in menus and thumbnails, and in numbers you set.',use:'During playback it jumps to the start of the clip. Hold it for fast reverse.',p:[6,45],k:'arrow previous rewind'},
{id:'right',n:'Right button',g:'side2',what:'Moves to the right in menus and thumbnails, and in numbers you set.',use:'During playback it jumps to the next clip. Hold it for fast forward.',p:[6,45],k:'arrow next forward'},
{id:'power',n:'POWER switch',label:'POWER',g:'side2',what:'Turns the camcorder on and off.',p:[6,13,30],k:'on off start'},
{id:'powerled',n:'POWER indicator',g:'side2',what:'Lights when the camcorder is on.',p:[6,30],k:'lamp led light'},
{id:'phones',n:'Headphone connector',g:'side2',what:'For headphones, to listen to the sound that you record or play.',spec:[['Connector','Stereo mini jack']],p:[7,31,102],k:'headphones audio monitor earphones jack',go:G('Audio Output','Headphone Out')},
{id:'speaker',n:'Built-in speaker',g:'side2',what:'Plays the sound of your recordings.',spec:[['Sound','Mono']],p:[7,31,102],k:'monitor audio',go:G('Audio Output','Monitor Volume')},
/* cards */
{id:'mediadoor',n:'Media cover',g:'cards',what:'Covers the card slots and the USB connector.',p:[7,23],k:'door lid slot'},
{id:'doorlatch',n:'Media cover release button',g:'cards',what:'Press it to open the media cover.',p:[7,23],k:'latch open door'},
...['A','B'].flatMap(s=>[
{id:'xqd'+s,n:'XQD card slot '+s,label:s,g:'cards',open:1,what:'For an XQD memory card. Insert it with the XQD label facing left.',use:'To take the card out, press it in lightly.',p:[7,22,23],k:'memory card media storage',go:G('Format Media','Media ('+s+')')},
{id:'acc'+s,n:'XQD ('+s+') access indicator',g:'cards',open:1,what:'Shows what the card in slot '+s+' is doing.',pos:[['Red','Busy. Do not take the card out'],['Green','The card can be used']],use:'Take the card out only when the light is green or off.',p:[7,23],k:'lamp led'}]),
{id:'sdslot',n:'SD card slot',label:'UTILITY SD',g:'cards',open:1,what:'For an SD card that stores your settings. The camcorder does not record video on it.',use:'Insert it with the label facing left. Use an SD or SDHC card.',p:[7,25],k:'settings utility backup',go:G('All File')},
{id:'accSD',n:'SD card access indicator',g:'cards',open:1,what:'Red means that the card is being read or written. Take it out only when the light is off.',p:[7,25],k:'lamp led'},
{id:'usb',n:'USB connector',g:'cards',open:1,what:'Connects to a computer, which can then read the XQD cards in the camcorder.',spec:[['Type','USB 2.0, mini AB']],p:[7,102],k:'pc mac mass storage copy files'},
/* front */
{id:'mount',n:'E-mount',g:'front',what:'Holds an E-mount lens with a lock ring, so you do not turn the lens itself. An A-mount lens fits with an adaptor that you buy separately.',use:'Turn the camcorder off before you change the lens. Line up the white marks, put the lens in and turn the lens lock ring counterclockwise.',p:[17,18,102],k:'lens attach change bayonet lever lock'},
{id:'lockring',n:'Lens lock ring',label:'LOCK RELEASE',g:'front',what:'Holds the lens. Turn it counterclockwise to lock the lens and clockwise to release it.',use:'Hold the lens firmly while you release it, so that it does not fall.',p:[4,17,18],k:'attach remove change lens lever'},
{id:'stopper',n:'Lens lock ring stopper',g:'front',what:'Keeps the lens lock ring from turning by accident. Release it before you turn the ring.',use:'If it does not go back to the lock position after you put a lens on, move it there yourself.',p:[4,17,18],k:'lens change safety catch remove'},

{id:'lockpin',n:'Lens lock pin',g:'front',what:'Belongs to the lock of the lens mount.',p:4},
{id:'sensor',n:'Image sensor',g:'front',what:'CMOS sensor of the Super 35 size.',spec:[['Pixels','11.6 million in total, 8.8 million used at 17:9'],['Latitude','14 stops'],['ISO sensitivity','ISO 2000 with S-Log3']],use:'Do not point the lens at the sun. Sunlight through the lens can cause a fire.',p:[17,101,102],k:'imager super 35'},
{id:'contacts',n:'Lens contacts',g:'front',what:'The metal contacts at the bottom of the mount. The manual draws them but does not name them.',p:4,k:'electronic pins lens not recognised'},
{id:'wbset',n:'WB SET button',label:'WB SET',g:'front',what:'Measures the white balance.',use:'Choose memory A or B, fill the picture with white paper in the same light, set the brightness and press it. The value goes into that memory.',p:[4,34,35],k:'white balance awb auto white',go:G('White','Color Temp <A>'),try:[['Press it','wbset']]},
{id:'tallyf',n:'Recording indicator, front',g:'front',what:'Lights while you record. It flashes when the card or the battery is nearly empty.',p:[4,30,72],k:'red light tally on air',go:G('Rec Lamp')},
{id:'tape',n:'Tape measure hook',g:'front',what:'Sits exactly level with the image sensor. Hook a tape measure on it to measure the distance to your subject.',p:4,k:'focus distance film plane'},
/* handle */
{id:'handle',n:'Handle',g:'handle',what:'For carrying the camcorder. It holds a record button, a zoom lever and two shoes.',use:'The GPS setting cannot be changed while the handle is off.',p:[4,5,39],k:'grip top carry gps'},
{id:'hscrews',n:'Handle screws',g:'handle',what:'Four screws that hold the handle on the body.',p:5,k:'remove detach'},
{id:'hrec',n:'Handle record START/STOP button',label:'REC START/STOP',g:'handle',what:'Starts and stops recording. It does nothing while the lever around it is in the lock position.',p:[4,30],k:'record lock lever hold',go:G('Simul Rec','Rec Button Set'),try:[['Press it','rec']]},
{id:'hzoom',n:'Handle zoom lever',g:'handle',what:'Zooms a power zoom lens. You set the speed in the menu.',p:[4,54],k:'servo tele wide',go:G('Handle Zoom')},
{id:'mishoe',n:'Multi-interface shoe',g:'handle',what:'For accessories that connect through the shoe, such as a shoe microphone or the XLR-K2M adaptor with two more XLR inputs.',use:'For a shoe microphone, choose Shoe 1 or Shoe 2 as the sound input.',spec:[['Contacts','21 pins']],p:[4,35,40,102],k:'hot shoe wireless audio',go:G('Audio Input','CH1 Input Select')},
{id:'accshoe',n:'Accessory shoe',g:'handle',what:'Holds an accessory.',p:4,k:'cold shoe light mount'},
{id:'topholes',n:'Extension screw holes',g:'handle',what:'Threaded holes in the top of the body for accessories. With the handle on you can reach only the ones behind it. The handle screws use four of the small holes.',spec:[['Large, 2 holes','3/8-16 UNC, screws of 10 mm or shorter'],['Small, 6 holes','1/4-20 UNC, screws of 7 mm or shorter']],p:5,k:'thread mount rig cage'},
{id:'hooks',n:'Loops on the handle',g:'handle',what:'Two loops, at the rear and at the front. The manual draws them but does not name them.',p:[4,7],k:'belt strap'},
/* viewfinder, microphone holder */
{id:'vf',n:'Viewfinder',g:'vf',what:'Shows the picture, the information and the menu.',spec:[['Screen','LCD, 8.8 cm (3.5 inch), 16:9'],['Pixels','960 x 540']],use:'Turn the camcorder off before you fit or remove it. The supplied eyepiece or viewfinder hood clips onto it.',p:[7,15,17,102],k:'screen monitor lcd display eyepiece loupe',go:G('VF Setting')},
{id:'contrast',n:'CONTRAST knob',label:'CONTRAST',g:'vf',what:'Sets the contrast of the viewfinder. The recording does not change.',use:'You set the brightness of the viewfinder in the menu.',p:[7,16],k:'brightness screen dark',go:G('VF Setting','Brightness')},
{id:'peaking',n:'PEAKING button',label:'PEAKING',g:'vf',what:'Marks the sharp edges in the viewfinder, to help you focus.',p:[7,38],k:'focus assist sharp',go:G('Peaking'),try:[['Press it','peaking']]},
{id:'zebra',n:'ZEBRA button',label:'ZEBRA',g:'vf',what:'Shows stripes on parts of the picture with a chosen brightness.',p:[7,39],k:'exposure overexposed stripes',go:G('Zebra'),try:[['Press it','zebra']]},
{id:'mirror',n:'MIRROR switch',label:'MIRROR',g:'vf',what:'Flips the picture in the viewfinder. The outputs and the recording do not change.',pos:[['OFF','Normal picture'],['B/T','Picture upside down, for a viewfinder that faces the subject. The information is upside down and mirrored'],['ROT','Picture and information upside down and mirrored']],p:[7,15,38],k:'selfie rotate flip self portrait'},
{id:'vfhooks',n:'Eyepiece attachment hooks',g:'vf',what:'Hold the supplied eyepiece or viewfinder hood. Hook the metal clips on them and push the lock plate at the bottom.',p:[7,16],k:'loupe eyecup'},
{id:'vfarm',n:'Viewfinder clamp and arm',g:'vf',what:'Hold the viewfinder on the rod in front of the handle, and let you move and tilt it.',use:'Check that everything is tight, because the viewfinder can fall off. The clamps take a round 15 mm rod or a square rod, depending on the spacer in them.',p:[15,16],k:'mount bracket rod position spacer'},
{id:'vfcl2',n:'Clamp lever on the microphone rod',g:'vf',what:'Holds the viewfinder arm on the microphone rod. Turn it clockwise to tighten and counterclockwise to loosen.',use:'If the lever is in the way, pull it off, turn it and put it back.',p:15,k:'knob loosen tighten viewfinder'},
{id:'vfcl1',n:'Clamp lever on the square rod',g:'vf',what:'Loosen it to slide the viewfinder to the left or right.',use:'Tighten it again before you shoot.',p:[15,16],k:'knob loosen tighten viewfinder'},
{id:'vfcl3',n:'Clamp lever at the end of the arm',g:'vf',what:'Holds the joint next to the viewfinder.',use:'Tighten it again before you shoot.',p:[15,16],k:'knob loosen tighten viewfinder tilt'},
{id:'vfcable',n:'Viewfinder cable',g:'vf',what:'Goes from the viewfinder to the viewfinder connector on the body.',p:15,k:'no picture'},
{id:'rod',n:'Microphone rod',g:'vf',what:'The rod in front of the handle. It carries the microphone holder and the viewfinder.',use:'It is already fitted when the camcorder leaves the factory. Turn the camcorder off and put the body cap on before you take it out.',p:15,k:'bar tube 15 mm'},
{id:'micholder',n:'Microphone holder',g:'vf',what:'Holds a microphone. You can turn it and move it forward or backward.',p:15,k:'shotgun mic mount clamp'},
{id:'miccl',n:'Clamp lever of the microphone holder',g:'vf',what:'Loosen it to move the microphone holder, then tighten it.',use:'If the lever is in the way, pull it off, turn it and put it back.',p:15,k:'knob loosen tighten mic'},
{id:'miclever',n:'Catch of the microphone holder',g:'vf',what:'Keeps the holder closed around the microphone. The manual draws it but does not name it.',p:[4,15],k:'clip'},
/* connector side */
{id:'wlan',n:'USB wireless LAN module connector',g:'grip',what:'For the supplied IFU-WLM3 wireless module or an optional CBK-WA100 adaptor. Other modules do not work.',use:'Turn the camcorder off before you plug it in. Then set Wi-Fi to Enable.',spec:[['Connector','USB type A']],p:[4,41,102],k:'wifi network phone tablet',go:G('Wi-Fi')},
{id:'airout',n:'Ribs between the inputs and the viewfinder connector',g:'grip',what:'The manual draws these ribs but does not name them.',p:[4,7],k:'fan hot ventilation vent'},
{id:'vfconn',n:'Viewfinder connector',g:'grip',what:'For the cable of the viewfinder.',spec:[['Connector','40 pins']],p:[4,15,102],k:'vf no picture'},
{id:'remote',n:'REMOTE connector',label:'REMOTE',g:'grip',what:'For the cable of the grip remote control. The manual points at the underside of this block.',spec:[['Connector','2.5 mm, 3-pole']],p:[4,18,102],k:'grip lanc'},
...[1,2].map(i=>({id:'input'+i,n:'INPUT'+i+' connector',label:'INPUT '+i,g:'grip',what:'Sound input for a microphone or a mixer.',spec:[['Connector','XLR, 3-pin, female'],['Reference level, MIC','-40, -50 or -60 dBu']],use:'Set the INPUT'+i+' switch to match what you connect.',p:[7,35,102],k:'audio xlr mic phantom sound in',go:G('Audio Input','INPUT'+i+' MIC Reference')})),
...[1,2].map(i=>({id:'in'+i+'sw',n:'INPUT'+i+' (LINE/MIC/MIC+48V) switch',label:'LINE MIC +48V',g:'grip',what:'Tells the camcorder what is connected to INPUT'+i+'.',pos:[['LINE','A mixer or another line source. Also use this when nothing is connected'],['MIC','A dynamic microphone, or one with its own battery'],['MIC+48V','A microphone that needs phantom power']],use:'48 V can damage a device that is not made for it. Check before you connect.',p:[4,35],k:'phantom power microphone hum noise'})),
{id:'intmic',n:'Internal microphone',g:'grip',what:'A small microphone in the body.',spec:[['Sound','Mono']],p:[7,35,102],k:'mic built-in',go:G('Audio Input','CH1 Input Select')},
{id:'ir',n:'Infrared remote control receiver sensor',g:'grip',what:'Point the supplied infrared remote control at this sensor.',use:'Set IR Remote to On first. Keep strong light off the sensor.',p:[7,28],k:'ir remote',go:G('IR Remote')},
{id:'rosette',n:'Grip attachment',g:'grip',what:'For the arm of the grip remote control. Tighten the screw well.',use:'Do not carry the weight of the camcorder on the grip remote control.',p:[4,18],k:'rosette arm handgrip'},
/* rear */
{id:'battery',n:'Battery pack',g:'rear',what:'Push it in as far as it goes, then slide it down until it locks.',spec:[['Types','BP-U30 (supplied), BP-U60, BP-U60T, BP-U90'],['Running time with the BP-U30','about 60 minutes']],use:'The camcorder does not charge it. Use the supplied BC-U1A or the BC-U2A charger.',p:[7,13,101],k:'power accu charge',go:G('Camera Battery Alarm')},
{id:'battrel',n:'BATT RELEASE button',label:'BATT RELEASE',g:'rear',what:'Press and hold it, slide the battery up and pull it out.',p:[7,13],k:'remove battery'},
{id:'battatt',n:'Battery pack attachment',g:'rear',what:'The grooves and contacts that hold the battery.',p:[7,13],k:'battery slot'},
{id:'dcin',n:'DC IN connector',label:'DC IN 12V',g:'rear',open:1,what:'For the supplied AC adaptor. It is behind a cover.',spec:[['Voltage','12 V DC (11 to 16.5 V)'],['Power use','about 19 W, or 22 W with an external device']],p:[7,13,101,102],k:'mains power supply',go:G('Camera DC IN Alarm')},
{id:'tallyr',n:'Recording indicator, rear',g:'rear',what:'Lights while you record. It flashes with a warning, such as a nearly empty battery.',p:[7,30,87],k:'red light tally',go:G('Rec Lamp')},
{id:'extcon',n:'Extension unit connector',g:'rear',what:'Under this cover is the connector for the optional XDCA-FS7 extension unit.',spec:[['Connector','144 pins']],use:'With the XDCA-FS7 on, you cannot use the battery of the camcorder.',p:[7,26,102],k:'xdca v-mount battery extension raw genlock timecode'},
...[1,2].map(i=>({id:'sdi'+i,n:'SDI OUT '+i+' connector',label:'SDI OUT '+i,g:'rear',what:'Sends the picture to a monitor or recorder.',spec:[['Connector','BNC'],['Signal','3G-SDI (Level A or B) or HD-SDI'],['Sound','4 channels']],use:i==2?'You can choose in the menu if this output shows the text and marks of the viewfinder.':'',p:[7,76,102],k:'video output monitor',go:i==2?G('Output Display','SDI2'):G('Output On/Off','SDI')})),
{id:'hdmi',n:'HDMI OUT connector',label:'HDMI',g:'rear',what:'Sends the picture to a TV or monitor.',spec:[['Connector','Type A, 19 pins']],p:[7,76,102],k:'video output monitor tv',go:G('Output On/Off','HDMI')},
/* underside */
{id:'tripod',n:'Tripod screw holes',g:'base',what:'For a tripod or a tripod plate.',spec:[['Threads','1/4-20 UNC and 3/8-16 UNC'],['Screw length','5.5 mm or shorter']],use:'Use these holes and not the tripod mount of a lens.',p:[7,18],k:'mount plate'},
{id:'pad',n:'Shoulder pad',g:'base',what:'Rests on your shoulder. You can slide it forward and backward.',p:[4,19],k:'shoulder rest balance'},
{id:'padscrew',n:'Shoulder pad screw',g:'base',what:'Loosen it to slide the shoulder pad, then tighten it well.',p:19,k:'shoulder rest adjust'}];
const how=(n,what,p,x={})=>({n,what,p,...x}),W=(n,what,p)=>({n,what,p});
const tabs=[
{n:'How to',items:[
 how('Record a first clip','Insert an XQD card, set POWER to ON and press START/STOP. Press it again to stop.',30,{go:'act:rec'}),
 how('Choose Custom or Cine EI mode','Custom sets the picture while you shoot. Cine EI works like a film camera: you finish the look later. Set it under Base Setting.',39,{go:G('Base Setting','Shooting Mode')}),
 how('Choose the recording format','Choose the codec first, then the size and frame rate under Rec Format.',[33,70],{go:G('Rec Format','Video Format')}),
 how('Let the camcorder set everything','Press FULL AUTO. Its light comes on.',30,{go:'act:full'}),
 how('Use the variable ND filter','Set the PRESET/VARIABLE switch to VARIABLE, the ND FILTER dial to 1, 2 or 3 and the ND/IRIS switch to ND. Then turn the ND/IRIS dial.',34,{go:'act:ndmode'}),
 how('Let the ND filter keep the brightness the same','Set Auto ND Filter to On, with the switch at VARIABLE and the ND FILTER dial at 1, 2 or 3.',34,{go:G('Auto Exposure','Auto ND Filter')}),
 how('Record on two cards at the same time','Set Simul Rec to On. It does not work with Slow & Quick Motion, Picture Cache Rec and some formats, such as 3840x2160.',30,{go:G('Simul Rec')}),
 how('Go on recording when a card is full','Put a card in both slots. The camcorder changes over by itself.',30),
 how('Record what happened before you pressed the button','Set Picture Cache Rec to On and choose the time.',[37,38],{go:G('Picture Cache Rec')}),
 how('Record a time-lapse','Set Interval Rec to On and choose Number of Frames and Interval Time. No sound is recorded.',37,{go:G('Interval Rec')}),
 how('Record in slow or fast motion','Press ASSIGN 1 and set the frame rate. No sound is recorded and auto focus does not work.',36,{go:G('S&Q Motion','Frame Rate')}),
 how('Watch the last recording again','Give Rec Review to an ASSIGN button and press it after you stop.',38,{go:G('Assignable Button')}),
 how('Choose which sound you hear','Set Monitor CH and the volume under Audio Output.',[31,60],{go:G('Audio Output','Monitor CH')}),
 how('Set the timecode','Open Timecode. Set the mode, how it runs and the start value.',[35,64],{go:G('Timecode')}),
 how('See a waveform, vectorscope or histogram','Set Video Signal Monitor in the VF menu.',39,{go:G('Video Signal Monitor')}),
 how('Play and manage recordings','Press THUMBNAIL. Turn the SEL/SET dial to a clip and press it to play. Press MENU to lock, mark or delete clips.',[44,45,46],{go:'act:thumb'}),
 how('Use the infrared remote control','Pull the insulating sheet out of the remote control the first time. Then set IR Remote to On.',28,{go:G('IR Remote')}),
 how('Connect a phone or tablet','Plug in the IFU-WLM3 module and set Wi-Fi to Enable. Touch the N mark with an NFC phone, or connect to its wireless network.',[41,42],{go:G('Wi-Fi')}),
 how('Control the camcorder from a web browser','Open http://(IP address of the camcorder)/rm.html in the browser of the connected device, and enter the user name and password.',43,{go:G('Basic Authentication')}),
 how('Store the place with each recording','Set GPS to On. It is on from the factory. It can take several minutes to find the satellites.',39,{go:G('GPS')}),
 how('Move the viewfinder','Loosen a clamp lever by turning it counterclockwise, move the viewfinder and tighten the lever again.',[15,16]),
 how('Save your settings','Put an SD card in the UTILITY SD slot and use All File.',25,{go:G('All File')})]},
{n:'Grip, eyepiece, remote, extension',items:[
 W('Grip: zoom lever','Zooms a power zoom lens.',[8,54]),
 W('Grip: record START/STOP button','Starts and stops recording.',8),
 W('Grip: ASSIGN 4 button','From the factory it turns the focus magnifier on: about 4 times larger, then 8 times, then off.',[8,31,36]),
 W('Grip: ASSIGN 5 button','From the factory it opens the User Menu.',[8,36]),
 W('Grip: ASSIGN 6 button','Has no job from the factory.',[8,36]),
 W('Grip: assignable dial','Sets the iris, from the factory. You can change its job.',[8,36]),
 W('Grip: multi selector','A small stick. It moves through the status screens and moves the magnified part of the picture.',[8,11,31]),
 W('Grip: rotation button','Press it to turn the grip on its arm.',[8,18]),
 W('Grip: arm','Loosen the arm extension screw to change its length, then tighten it.',18),
 W('Grip: close to the camcorder','You can also fix the grip closer to the body. Take the arm mounting screw out, extend the arm until a hole becomes visible and put the screw through that hole.',19),
 W('Eyepiece: diopter adjustment knob','Makes the viewfinder sharp for your eye.',7),
 W('Eyepiece: opening it','Press the button at the bottom and tilt the eyepiece up. You then see the screen directly.',17),
 W('Viewfinder hood','Fits on the viewfinder in place of the eyepiece. Pull its bottom centre toward you and up to open it.',[8,17]),
 W('Clamp spacers','The round spacer, fitted at the factory, is for a round 15 mm rod and lets you turn the viewfinder freely. The square one works in steps of 90 degrees.',16),
 W('Infrared remote control: START/STOP and zoom','Record and zoom from a distance.',8),
 W('Infrared remote control: PLAY, STOP, PAUSE, PREV, NEXT, SCAN/SLOW','Control playback.',[8,45]),
 W('Infrared remote control: TC RESET, DISPLAY, arrows and ENTER','The manual names these buttons without explaining them.',8),
 W('Infrared remote control: DATA CODE and MODE','These two buttons are not used on this version.',8),
 W('XDCA-FS7 extension unit (option)','Adds a battery connector for larger batteries, GENLOCK IN, REF OUT, TC IN/OUT with its switch, RAW OUT, DC IN and DC OUT.',[8,26]),
 W('CBK-WA100 wireless adaptor (option)','Lets a phone or tablet show the picture, and makes small copies of recordings on an SD card.',41)]},
{n:'Messages',items:[
 W('E and an error code','Something is wrong with the camcorder, and recording stops. Turn it off and check the connected devices, cables and cards. If it stays, contact Sony service.',87),
 W('Media Near Full','The card is almost full. Replace it soon.',87),W('Media Full','The card is full and nothing is recorded. Replace it now.',87),
 W('Battery Near End','The battery is getting low. Charge it soon.',87),W('Battery End','The battery is empty and recording is off. Replace it.',87),
 W('Temperature High','Turn the camcorder off and let it cool down.',87),
 W('Voltage Low or Insufficient Voltage','The power on DC IN is too low. Check it or use another power source.',87),
 W('Backup Battery End','The backup battery is too low. Charge it.',87),
 W('Unknown Media, Please Change','The card is partitioned or has too many clips. Use another card.',87),
 W('Cannot Use Media, Unsupported File System','The card is not formatted for this camcorder. Format it here or use another card.',87),
 W('Media Error, Media Needs to be Restored','There was an error on the card. Restore it.',87),
 W('Media Error, Cannot Record to Media','The card may be damaged. Copy what is on it and replace it.',87),
 W('Media Error, Recording Halted and Playback Halted','There was an error on the card and the camcorder stopped. If it happens again, replace the card.',88),
 W('Media Reached Rewriting Limit','The card is worn out. Make a copy and replace it.',88),
 W('Fan Stopped','The fan is not working. Take the power away and contact Sony service. Do not use it where it is hot.',88),
 W('Invalid setting value was reset','A settings file held an invalid way of naming clips. Set the clip naming again and save the settings again.',88),
 W('Battery Error, Please Change Battery','There is a fault in the battery. Use another one.',87)]}];
/* ---------- model. Scale: 1 unit = 30 mm. Sizes from the vector drawing on p. 101 (247 x 159 x 245.5 mm, body with handle).
   x = mm behind the front plate, h = mm above the base, z = mm out from the lens axis to the operator's side.
   Side and top are measured in that drawing, the lens mount in Sony's square-on picture. Rear and connector side have the shape of the PXW-FS7, which matches the drawings on p. 4 and p. 7. ---------- */
const A=Math.PI,mm=m=>m/30,X=m=>(m-70)/30,H=m=>m/30-4,Z=m=>m/30,LC=76;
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
 const lab=(x,h,t,z,s=.075,c=dim)=>L(x,h,z+.05,k.text(t,{h:s,color:c}));
 const bx=(x0,x1,z0,z1,h0,h1,m=BODY,b=.03,par=sc)=>add(par,k.rbox(mm(x1-x0),mm(h1-h0),mm(z1-z0),.03,m,b),X((x0+x1)/2),H((h0+h1)/2),Z(z0));
 const cir=(r,n=72)=>Array.from({length:n},(_,i)=>[Math.cos(i/n*2*A)*r,LC+Math.sin(i/n*2*A)*r]);
 /* ===== middle of the body ===== */
 fr([[-34,7],[34,7],[34,130],[-34,130]],0,14,BODY,.01,FF,cir(24.4));
 slab([[0,130],[0,128],[14,128],[14,141.5],[10.5,141.5]],-34,34,BODY,.01);slab([[0,7],[6,0],[14,0],[14,8],[0,8]],-34,34,BODY,.01);
 slab([[14,0],[58,0],[66,1.5],[75,5.5],[85,8.5],[97,10],[135,10],[148,11],[156,14],[156,141.5],[14,141.5]],-33.6,34,BODY,.02);
 /* rear: beam above the battery, two cheeks, floor */
 slab([[155,137.2],[175,137.2],[183,135.2],[190,131.2],[195.2,131.2],[196.6,125],[198.2,113],[155,113]],-33.6,34,BODY,.03);
 const ck=[[155,115],[198,115],[199.5,103],[201.6,88],[202,78],[201,67],[197.5,56],[190,42],[180,30.5],[170,22.5],[158,15.5],[150,12],[150,115]];
 slab(ck,27.5,34,BODY,.04);slab([[155,113],[198.2,113],[199.6,103],[155,103]],-33.6,-9,BODY,.02);
 slab(ck.map(([x,h])=>[x,Math.min(h,104)]),-33.6,-17.5,BODY,.04);
 slab([[155,14],[166,19.5],[176,27],[184,34.5],[180,36],[155,20]],-17.5,27.5,DARK,.02);
 bx(155.6,157,-17.5,27.5,16,113,HOLE,0);
 {/* cover of the extension unit connector */const g=new T.Group;sc.add(g);slab([[156.4,141.7],[177,141.7],[184,140],[190,135.6],[194.6,131.6],[190,131.6],[183,135.7],[175,137.8],[156.4,137.8]],-33.6,34,M('#33363a',.7,.08),.05,null,g);for(const z of[-14,14])D(157.4,z,141.9,k.rbox(mm(6),.05,.004,.01,HOLE,0));P('extcon',g,{zoom:9,n:[.45,1,0],at:[X(178),H(141),0]})}
 /* ===== operator's half: flat panel with sloping edges ===== */
 loft([[0,129,46.5,67,108.7,31,43,7],[4,133.5,47,71,109.5,31,43,3],[10,139.5,41,71,109.5,31,40.5,.6],[27,139.5,41,71,109.5,31,40,0],[40,139.5,41,60,120.5,20,40,0],[43,139.5,41,59,121.4,19,40,0],[56,139.5,41,59,121.4,19.4,40,0],[66,139.5,41,59,121.4,23.4,40,3.4],[75,139.5,41,59,121.4,26.6,40,7],[85,139.5,41,59,121.4,29,40,10],[97,139.5,41,59,121.4,30.4,40,12],[132,139.5,41,59,121.4,30.5,40,12]].map(([x,t,zt,zm,hu,hl,zl,b])=>[[x,t,33.8],[x,t,zt],[x,hu,zm],[x,hl,zm],[x,b,zl],[x,b,33.8]]),BODY);
 /* thicker front corner at the bottom */
 loft([[0,28.6,67.4,7,44.6],[16.5,30,71.2,3.6,43.6],[18.8,24,64.6,6,45.2]].map(([x,a,za,b,zb])=>[[x,a,za],[x,b,zb],[x,b,zb-4],[x,a,za-4]]),BODY);
 /* rear: the round card end */
 const O=[[132,139.5],[141,138.8],[150,136.5],[161,131.8],[171,126],[181,115],[189,103],[194,90],[196.5,76],[194,61],[188.5,48],[181,37],[172,28],[155,17],[143,13],[132,12]],
  D0=[[132.6,116.5],[141,116.5],[150,116.5],[161,116.5],[172,116.5],[178,113],[184,103],[189,90],[191.5,76],[189.5,62],[184,49],[178,39.5],[172,35.5],[150,35.5],[141,35.5],[132.6,35.5]],
  P0=[[132.6,116.5],[141,116.5],[149,116.5],[158,111.5],[163,107],[167,102.5],[171.5,95.5],[176,86],[178,76],[176.4,66],[173,58],[168.5,50.5],[162,43],[151,35.5],[141,35.5],[132.6,35.5]],
  zD=D0.map(([x,h],i)=>{const d=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);return i<3||i>12?59:Math.min(59,41+18*d(O[i],D0[i])/d(O[i],P0[i]))}),
  Q0=D0.map((p,i)=>({0:[132,121.4],1:[141,119.6],2:[150,117],14:[141,31],15:[132,30.5]})[i]||p);
 {const at=(p,z)=>p.map(([x,h],i)=>[x,h,typeof z=='number'?z:z[i]]);loft([at(O,33.8),at(O,41),at(Q0,zD),at(D0,zD),at(D0,37)],BODY,1);loft([at(D0,36.6),at(D0,37.4)],DARK);
  /* inside of the card bay: two slot panels */
  const hx=134.6;
  loft([[[137,115.6],[142,115.6],[157,115.6],[160,115.6],[160,36.4],[157,36.4],[142,36.4],[137,36.4]].map(([x,h],i)=>[x,h,37]),[[137,115.6],[142,115.6],[157,115.6],[160,115.6],[160,36.4],[157,36.4],[142,36.4],[137,36.4]].map(([x,h],i)=>[x,h,[48,53,45,41][i<4?i:7-i]])],DARK);
  loft([[[160,111],[174,109],[179,98],[179,54],[174,43],[160,41]].map(([x,h])=>[x,h,37]),[[160,111],[174,109],[179,98],[179,54],[174,43],[160,41]].map(([x,h],i)=>[x,h,[43,40.6,39.4][i<3?i:5-i]])],DARK);
  /* the panels turn a little to the rear: 8 mm over 15, 2.4 over 14 */
  const S1=(x,h)=>plane([X(x),H(h),Z(53-(x-142)*8/15)],[15,0,-8],[8,0,15]),S2=(x,h)=>plane([X(x),H(h),Z(43-(x-160)*2.4/14)],[14,0,-2.4],[2.4,0,14]);
  for(const[t,h,ah]of[['A',95,82.5],['B',58,70.5]]){const g=new T.Group;g.add(k.rbox(mm(4.6),mm(31.4),.02,.03,HOLE,0));g.add(k.frame(mm(5.8),mm(33),.03,.02,.04,SAT));S1(151.4,h).add(g);P('xqd'+t,g,{zoom:6});const l=k.rbox(mm(2.4),mm(3.6),.04,.02,M('#7d8184',.35,.1),.008);S1(145.2,ah).add(l);P('acc'+t,l,{zoom:5});S1(145.2,h+(t=='A'?4:-4)).add((()=>{const q=k.text('▸',{h:.12,color:dim});return q})());const c=k.text('XQD '+t,{h:.07,color:dim});c.rotation.z=A/2;S1(147,h).add(c)}
  {const g=new T.Group;g.add(k.rbox(mm(3.6),mm(25),.02,.02,HOLE,0));g.add(k.frame(mm(4.6),mm(26),.03,.014,.03,SAT));S2(166.4,94.5).add(g);P('sdslot',g,{zoom:6});const t=k.text('UTILITY SD',{h:.085,color:dim});t.rotation.z=A/2;S2(171.6,96).add(t);const l=k.cyl(.035,.03,M('#7d8184',.35,.1),{seg:18});S2(167.6,78).add(l);P('accSD',l,{zoom:5})}
  {const g=new T.Group,s=rs([[-.05,.15],[.03,.15],[.075,.09],[.075,-.09],[.03,-.15],[-.05,-.15]]);s.holes.push(rs([[-.03,.13],[.02,.13],[.055,.08],[.055,-.08],[.02,-.13],[-.03,-.13]],0,T.Path));g.add(k.ext(s,.03,SIL,.004));g.add(k.rbox(.1,.26,.008,.02,HOLE,0));add(g,k.box(.02,.18,.03,BLK),-.004,0,0);S2(166.4,67.6).add(g);P('usb',g,{zoom:5});S2(166.4,46).add(k.cyl(.04,.004,HOLE,{seg:18}))}
  bx(182,190,40,46,71.5,81,SAT,.03);bx(184,189.4,43.6,48,73,79.5,HOLE,.01);
  /* hinge rod with its spring */
  const rod=k.cyl(mm(1.7),mm(79),SIL,{seg:24});add(plane([X(134.4),H(36.6),Z(53)],[1,0,0],[0,1,0]),rod);for(let i=0;i<9;i++)add(plane([X(134.4),H(44+i*1.25),Z(53)],[1,0,0],[0,1,0]),k.ring(mm(2.5),mm(1.7),mm(.7),SIL));
  /* media cover */
  const g=k.group(sc,X(hx),0,Z(57)),o=loft([at(D0,zD.map(z=>z-2.4)),at(D0,zD.map(z=>z+.05)),at(P0,59.05),at(P0,59.05)],BODY);g.add(o);o.position.set(-X(hx),0,-Z(57));
  add(g,k.rbox(mm(14.6),mm(19),.014,.05,M('#565b60',.18,.3),.003),X(151.4)-X(hx),H(76),Z(59.05)-Z(57));for(const[t,h]of[['A',80.5],['B',71.5]]){add(g,k.cyl(.05,.005,WHT),X(142.2)-X(hx),H(h),Z(59.1)-Z(57));add(g,k.text(t,{h:.062,color:'#111',w:800}),X(142.2)-X(hx),H(h),Z(59.1)-Z(57)+.008)}
  add(g,k.frame(mm(38),mm(25),.012,.02,.09,BODY),X(159.4)-X(hx),H(76),Z(59.04)-Z(57));add(g,k.text('XQD',{h:.13,color:'#8d9295'}),X(167.4)-X(hx),H(76),Z(59.1)-Z(57)+.004);add(g,k.text('4K',{h:.2,color:'#8d9295'}),X(147)-X(hx),H(97),Z(59.1)-Z(57)+.004);
  P('mediadoor',g,{zoom:8,n:[0,0,1],at:[X(152)-X(hx),H(60),mm(2)]});doors.push(f=>g.rotation.y=-f*1.9);
  /* release button and speaker on the rear slope */
  const sl=(h,xo)=>plane([X(xo),H(h),Z(43.4)],[.62,0,-.78],[.78,0,.62]);
  {const b=new T.Group;b.add(k.rbox(mm(6),mm(24),.07,.07,SAT,.02));add(b,k.box(mm(3),mm(20),.01,LEV),0,0,.07);sl(76,194.2).add(b);P('doorlatch',b,{press:1,zoom:7})}
  {const g=new T.Group;g.add(k.rbox(mm(2.6),mm(11),.02,mm(1.3),HOLE,0));g.add(k.frame(mm(3.4),mm(11.8),.024,.012,mm(1.7),SAT));const e=plane([X(188.6),H(105.2),Z(41.8)],[.62,.36,-.7],[.72,.3,.62]);g.rotation.z=-.0;e.add(g);P('speaker',g,{zoom:6})}
 }
 /* ----- START/STOP on the upper slope ----- */
 const n45=[0,1,1],UP=(x,h,o,d=0)=>add(plane([X(x),H(h),Z(180.5-h)],[1,0,0],n45),o,0,0,d);
 {const g=new T.Group;g.add(k.ring(mm(7.6),mm(6),.04,SAT));g.add(k.cyl(mm(5.6),.07,M('#c9cbca',.25,.85),{top:mm(4.9)}));P('rec',UP(20,126.5,g),{press:1,zoom:6});UP(20.5,133.6,k.text('START/STOP',{h:.07,color:dim}),.004);UP(20.5,136,k.text('● REC',{h:.07,color:'#c8322c'}),.004)}
 for(const[id,x,t]of[['hold',46,'HOLD ▸'],['full',64,'FULL AUTO']]){const g=new T.Group;if(id=='hold'){g.add(k.frame(mm(9.4),mm(6.6),.03,.03,mm(3.3),SAT));g.add(k.rbox(mm(8),mm(5.2),.01,mm(2.6),HOLE,0));add(g,k.cyl(mm(2.3),.07,LEV,{top:mm(1.9)}),-mm(1.3),0,.01);add(g,k.box(.012,mm(2.6),.008,WHT),-mm(1.3),0,.08)}else{g.add(k.ring(mm(4.6),mm(3.3),.04,SAT));g.add(k.cyl(mm(3),.05,BLK,{top:mm(2.7)}));add(g,k.ring(mm(1.9),mm(1.6),.006,LEV),0,0,.05)}P(id,UP(x,128.5,g),{press:id=='full',zoom:6});UP(x,133.4,k.text(t,{h:.07,color:dim}),.004)}
 /* ----- ND FILTER dial in its half-open hood ----- */
 {const cz=62,ch=105.1,ring=(x,f)=>Array.from({length:28},(_,i)=>{const q=i/14*A,e=v=>Math.sign(v)*Math.abs(v)**.66;return[x,107.2+10.2*f*e(Math.sin(q)),62+11.6*f*e(Math.cos(q))]});
  loft([[-.2,1],[12,1],[16,.95],[19.5,.82],[22.5,.6],[24.4,.32]].map(([x,f])=>ring(x,f)),BODY);
  {const s=new T.Shape,w=.78;s.absarc(0,0,mm(12.3),w,2*A-w,false);s.absarc(0,0,mm(10),2*A-w,w,true);add(FF,k.ext(s,mm(12.6),SAT,.02),Z(cz),H(ch),-X(0))}
  const g=new T.Group,m=M('#c4c6c4',.28,.8);g.add(k.cyl(mm(9.6),mm(16),m,{seg:64}));add(g,k.cyl(mm(9.6),mm(3),m,{top:mm(8.4),seg:64}),0,0,mm(16));for(let i=0;i<4;i++){const q=i*A/2+A/4;for(let j=-4;j<5;j++){const b=k.box(mm(.5),mm(.9),mm(13),DSIL);b.position.set(Math.cos(q+j*.07)*mm(9.7),Math.sin(q+j*.07)*mm(9.7),mm(9.6));b.rotation.z=q+j*.07;g.add(b)}}add(g,k.cyl(mm(7.2),mm(.5),M('#aeb0af',.3,.8),{top:mm(6.9),seg:64}),0,0,mm(19));add(g,k.ring(mm(7.9),mm(7.3),.012,DSIL),0,0,mm(19));
  ['CLEAR','1','2','3'].forEach((t,i)=>{const q=-i*A/2,l=k.text(t,{h:.1,color:'#26292b',w:700}),h=plane([Math.cos(q)*mm(9.66),Math.sin(q)*mm(9.66),mm(6.4)],[0,0,-1],[Math.cos(q),Math.sin(q),0],g);h.add(l)});
  P('nd',add(FF,g,Z(cz),H(ch),-X(-.2)),{turn:1,zoom:7,n:[1,.15,.3]});
  for(const[t,h]of[['ND',110.4],['FILTER',106.8]])L(8.4,h,73.75,k.text(t,{h:.07,color:dim}))}
 /* ----- front block ----- */
 const nb=(r,s,h)=>{const g=new T.Group;g.add(k.ring(r*1.42,r*1.04,.05,SAT));g.add(k.cyl(r,.05,BLK,{top:r*.92}));add(g,k.ring(r*.8,r*.72,.006,LEV),0,0,.05);add(g,k.text(s,{h:h||r*.95}),0,0,.056);return g},rb=(r,o=1.28)=>{const g=new T.Group;g.add(k.ring(r*o,r*1.04,.03,SAT));g.add(k.cyl(r,.05,BLK,{top:r*.92}));return g};
 const cn=new T.Vector3(11,0,13).normalize().toArray(),CO=(h,t=.47)=>plane([X(27+13*t),H(h),Z(71-11*t)],[13,0,-11],cn);
 for(const[i,h,t]of[[1,99.4,'S&Q'],[2,82.7,''],[3,66,'USER MENU']]){const b=nb(mm(4),String(i));CO(h).add(b);P('asg'+i,b,{press:1,zoom:6});t&&CO(h+7.6).add(k.text(t,{h:.07,color:dim}))}
 {/* PRESET/VARIABLE, ND/IRIS with its dial, IRIS and PUSH AUTO on the front pillar */
  const z=71,g=new T.Group;g.add(k.frame(mm(6),mm(8.6),.03,.03,.03,SAT));g.add(k.rbox(mm(5),mm(7.6),.01,.02,HOLE,0));const n=new T.Group;n.add(k.rbox(mm(4.2),mm(3.8),.09,.02,BLK,.012));add(n,k.box(mm(.7),mm(3.4),.006,WHT),0,0,.09);add(g,n,0,mm(1.6),.01);P('ndmode',L(16.3,87.4,z,g),{zoom:6,n:[-.2,0,1]});L(16.3,93.6,z+.05,k.text('PRESET',{h:.066,color:dim}));L(16.3,81.6,z+.05,k.text('VARIABLE',{h:.066,color:dim}));
  L(16.1,66.8,z,k.frame(mm(23),mm(22.8),.05,.045,.09,SAT));L(16.1,66.8,z,k.rbox(mm(21.4),mm(21.2),.012,.06,DARK,0));
  const s=new T.Group;s.add(k.frame(mm(6.6),mm(12),.03,.02,.03,SAT));s.add(k.rbox(mm(5.8),mm(11),.008,.02,HOLE,0));add(s,k.rbox(mm(5.4),mm(4.6),.09,.025,LEV,.015),0,mm(-1.4),.008);add(s,k.box(mm(4),.014,.006,BLK),0,mm(-1.4),.098);P('ndiris',L(9,66.8,z+.35,s),{zoom:6});L(9,74.6,z+.45,k.text('ND',{h:.075,color:dim}));L(9,59.2,z+.45,k.text('IRIS',{h:.075,color:dim}));
  const d=new T.Group;d.add(k.frame(mm(12.4),mm(18),.03,.03,.03,SAT));d.add(k.rbox(mm(11),mm(16.6),.01,.02,HOLE,0));const w=k.wheel(mm(6.8),mm(9.6),{m:BLK});w.position.z=-mm(2.2);d.add(w);d.userData.turn=w.userData.turn;P('irisdial',L(21,66.8,z+.35,d),{turn:1,zoom:6});
  L(12.6,43.2,z,k.frame(mm(8.2),mm(19.6),.03,.02,mm(4),SAT));
  for(const[id,h]of[['iris',48.9],['pushiris',37.5]]){const q=new T.Group;q.add(k.cyl(mm(2.8),.055,BLK,{top:mm(2.5)}));P(id,L(12.6,h,z,q),{press:1,zoom:6})}
  L(20.6,48.9,z+.05,k.text('IRIS',{h:.068,color:dim}));L(20.8,37.5,z+.05,k.text('PUSH\nAUTO',{h:.064,color:dim}))}
 {const g=new T.Group;g.add(k.rbox(mm(4.4),mm(7.4),.01,mm(2.1),HOLE,0));add(g,k.cyl(mm(1.9),.1,LEV,{top:mm(1.6)}),0,mm(1.6),.01);add(g,k.box(mm(2.4),.014,.006,WHT),0,mm(1.6),.11);CO(43.3).add(k.frame(mm(7),mm(22.4),.03,.02,mm(3.4),SAT));CO(50.3).add(g);P('focussw',g,{zoom:6});const q=new T.Group;q.add(k.cyl(mm(2.7),.055,BLK,{top:mm(2.4)}));CO(36.3).add(q);P('pushaf',q,{press:1,zoom:6});CO(57.4).add(k.text('FOCUS',{h:.07,color:dim}));CO(52,.88).add(k.text('AUTO',{h:.05,color:dim}));CO(48,.88).add(k.text('MAN',{h:.05,color:dim}));CO(36.3,.88).add(k.text('PUSH\nAUTO',{h:.046,color:dim}))}
 /* ----- flat panel ----- */
 const zp=59,B=(x,h,o,z=zp)=>L(x,h,z,o);
 {const g=new T.Group;g.add(k.frame(mm(38.6),mm(19),.04,.04,.1,SAT));g.add(k.rbox(mm(36),mm(16.6),.01,.05,HOLE,0));for(let i=0;i<4;i++){const b=k.box(mm(36),mm(1.7),mm(3),BODY);b.rotation.x=.5;add(g,b,0,mm(6.2-i*4.1),-.03)}P('airin',B(64.6,108.4,g),{zoom:7})}
 for(const[i,x,h]of[[7,50.1,88.5],[8,64.1,88.5],[9,78.1,88.5],[10,50.1,73.6]])P('asg'+i,B(x,h,nb(mm(3.9),String(i),mm(i>9?3:3.6))),{press:1,zoom:6});
 for(const[id,x,t]of[['status',64.1,'STATUS'],['display',78.1,'DISPLAY']]){P(id,B(x,73.6,rb(mm(3.1),1.36)),{press:1,zoom:6});lab(x,81.2,t,zp,.07)}
 {const g=new T.Group;g.add(k.rbox(.13,.15,.008,.02,WHT,0));add(g,k.text('N',{h:.1,color:'#222',w:800}),0,0,.012);P('nmark',B(92.6,73.8,g),{zoom:6})}
 {/* raised key plate */
  const pl=loft([[[44.4,67,59],[86,67,59],[86,37,59],[44.4,37,59]],[[45.4,66,62.8],[85,66,62.8],[85,55.6,62.8],[45.4,55.6,62.8]],[[45.4,66,63],[85,66,63],[85,56.4,63],[45.4,56.4,63]]],DARK);loft([[[46.4,56,59],[84,56,59],[84,40,59],[46.4,40,59]],[[46.4,53,62.4],[84,53,62.4],[81.4,42.2,61.6],[48.8,42.2,61.6]]],SAT);
  const kb=()=>{const g=new T.Group;g.add(k.rbox(mm(12.2),mm(4.4),.06,.03,BLK,.02));return g};
  for(const[id,x,t]of[['gain',51.8,'ISO/GAIN'],['wb',65.2,'WHT BAL'],['shutter',78.6,'SHUTTER']]){const g=kb();if(id=='wb')add(g,k.cyl(.014,.006,WHT),0,0,.06);P(id,B(x,60.4,g,63),{press:1,zoom:6});B(x,64.2,k.text(t,{h:.062,color:dim}),63.15)}
  const tog=()=>{const g=new T.Group;g.add(k.frame(mm(4.4),mm(6.4),.02,.018,mm(2.1),BLK));g.add(k.rbox(mm(3.8),mm(5.8),.008,mm(1.8),HOLE,0));add(g,k.cyl(mm(1.2),.13,SIL,{top:mm(.9),seg:20}),0,mm(.4),.008);return g};
  P('gainsw',B(51.6,47.4,tog(),62.1),{zoom:6});P('wbsw',B(66.6,47.4,tog(),62.1),{zoom:6});B(61.4,47.6,k.box(mm(1),mm(9.6),.05,DARK),62);
  for(const[x,h,t]of[[56,50,'•L'],[56,47.4,'•M'],[56,44.8,'•H'],[72.4,50,'•B'],[72.4,47.4,'•A'],[75,44.6,'•PRESET']])B(x,h,k.text(t,{h:.062,color:dim}),62.5)}
 {/* audio plate */
  bx(90,130,zp-.4,zp+1,82.6,117.4,DARK,.02);bx(126,130,zp,zp+2.2,82.6,117.4,SAT,.02);
  for(const[i,h]of[[1,108.4],[2,91.4]]){const g=new T.Group;g.add(k.ring(mm(7.7),mm(6.7),.05,SAT));g.add(k.cyl(mm(6.5),.1,BLK,{top:mm(5.6)}));for(let q=0;q<24;q++){const a=q*A/12,b=k.box(.016,.04,.08,SAT);b.position.set(Math.cos(a)*mm(6.3),Math.sin(a)*mm(6.3),.05);b.rotation.z=a+A/2;g.add(b)}const m=k.box(mm(3),.03,.008,WHT);m.position.set(mm(3),-mm(3),.1);m.rotation.z=-A/4;g.add(m);P('lvl'+i,B(109.2,h,g,zp+1),{turn:1,zoom:6});
   const s=new T.Group;s.add(k.frame(mm(5.8),mm(4.4),.02,.018,mm(1),SAT));s.add(k.rbox(mm(5),mm(3.8),.008,mm(.9),HOLE,0));add(s,k.rbox(mm(4.2),mm(1.6),.07,mm(.7),LEV,.01),0,mm(.7),.008);P('ch'+i+'am',B(96.6,h,s,zp+1),{zoom:6});B(96.6,h+3.9,k.text('AUTO',{h:.05,color:dim}),zp+1.05);B(96.6,h-3.9,k.text('MAN',{h:.05,color:dim}),zp+1.05);add(B(121,h,k.rbox(mm(6),mm(4),.005,.02,WHT,0),zp+1),k.text('CH-'+i,{h:.07,color:'#111',w:800}),0,0,.009)}B(121.4,99.8,k.text('AUDIO\nLEVEL',{h:.062,color:dim}),zp+1.1)}
 {const g=new T.Group;g.add(k.ring(mm(5.2),mm(3.4),.03,SAT));g.add(k.cyl(mm(3.2),.07,BLK,{top:mm(2.6)}));P('slotsel',B(122.4,74,g),{press:1,zoom:6});B(112.6,74,k.text('SLOT\nSELECT',{h:.062,color:dim}),zp+.1)}
 P('cancel',B(93.2,59.3,rb(mm(2.9),1.34)),{press:1,zoom:6});P('thumb',B(121.7,59.3,rb(mm(2.9),1.34)),{press:1,zoom:6});
 {const g=new T.Group;g.add(k.frame(mm(15),mm(5.8),.03,.05,.05,SAT));g.add(k.rbox(mm(10.8),mm(3.8),.06,.03,BLK,.015));add(g,k.rbox(mm(6.6),mm(.9),.006,.01,LEV,0),0,0,.06);P('menu',B(107.6,59.3,g),{press:1,zoom:6})}
 for(const[x,t]of[[93.2,'CANCEL/BACK'],[107.6,'MENU'],[122.4,'THUMBNAIL']])B(x,64.8,k.text(t,{h:.056,color:dim}),zp+.1);
 {for(const[id,x]of[['left',97],['right',118.4]]){const g=new T.Group;g.add(k.frame(mm(12.4),mm(7.8),.03,.03,.02,SAT));g.add(k.rbox(mm(9.8),mm(5.4),.07,.02,BLK,.015));P(id,B(x,43.6,g),{press:1,zoom:6})}
  const g=new T.Group;g.add(k.frame(mm(11.6),mm(14.6),.04,.05,.04,SAT));g.add(k.rbox(mm(9.4),mm(12.6),.01,.03,HOLE,0));const w=k.wheel(mm(6.6),mm(7.2),{m:BLK});w.position.z=-mm(3);g.add(w);g.userData.turn=w.userData.turn;P('selset',B(107.6,43.6,g),{turn:1,zoom:6});B(107.6,52.6,k.text('SEL/SET',{h:.062,color:dim}),zp+.1)}
 {/* power switch in its recess on the lower slope */
  const nl=[0,-19,18.5].map(v=>v/26.5),e=plane([X(115),H(21),Z(49.6)],[1,0,0],nl);add(e,k.rbox(mm(26),mm(15.6),.012,.1,DARK,.004),0,0,0);add(e,k.frame(mm(28),mm(17.6),.05,.05,.12,BODY));const g=new T.Group;g.add(k.frame(mm(17.6),mm(6.2),.03,.02,.05,SAT));g.add(k.rbox(mm(16.6),mm(5.2),.01,.04,HOLE,0));const n=new T.Group;n.add(k.rbox(mm(8),mm(4.8),.09,.03,SAT,.015));for(let i=-1;i<2;i++)add(n,k.box(.02,mm(4),.01,BLK),i*.07,0,.09);add(g,n,0,0,.01);add(e,g,0,-mm(1.4),.014);P('power',g,{zoom:6});add(e,k.text('I',{h:.09,color:dim}),-mm(5),mm(5),.018);for(const x of[-1.2,1.2])add(e,k.cyl(.012,.004,WHT,{seg:10}),mm(x),mm(5),.014);const o=new T.Group,q=new T.Shape;q.absarc(0,0,.05,A*.68,A*.32+2*A,false);q.absarc(0,0,.036,A*.32+2*A,A*.68,true);o.add(k.ext(q,.004,WHT,0));add(o,k.box(.014,.06,.004,WHT),0,.04,0);add(e,o,mm(5),mm(5),.014);const i=k.rbox(mm(5),mm(1.4),.03,mm(.7),M('#b9d8b0',.35,.1),.006);add(e,i,-mm(10.4),mm(5.2),.012);P('powerled',i,{zoom:5})}
 {/* headphone jack on its housing, with the plug cover open */
  loft([[[148,131.5,46],[153,128,49.6],[162.6,123.4,50],[162.6,121,42]],[[148,132,40],[155,133.4,40],[162.6,132.4,40],[162.6,121,40]]],BODY);const f=plane([X(162.4),H(126.4),Z(43.6)],[0,0,-1],[1,0,0]),g=new T.Group;g.add(k.cyl(mm(5.6),mm(4),SAT,{seg:40}));add(g,k.ring(mm(3.4),mm(1.8),.02,SIL),0,0,mm(4));add(g,k.cyl(mm(1.8),.006,HOLE,{seg:20}),0,0,mm(4));f.add(g);P('phones',g,{zoom:6});
  add(sc,tube([[X(166),H(125),Z(39)],[X(170),H(125.6),Z(38)],[X(175),H(130.6),Z(37.4)],[X(177.6),H(132.4),Z(37.4)]],mm(1.4),RUB));add(plane([X(177.6),H(132.4),Z(36)],[1,0,0],[0,0,1]),k.cyl(mm(3.3),mm(4),RUB,{seg:32}))}

 /* ===== connector half ===== */
 const cs=a=>a.map(([x,t,zt,zm,hu,hl,zl,h2,b])=>[[x,t,-33.4],[x,t,-zt],[x,hu,-zm],[x,hl,-zm],[x,(hl+h2)/2,-(zm+zl)/2-1],[x,h2,-zl],[x,b,-zl],[x,b,-33.4]]);
 loft(cs([[0,129,44,61.6,109,62,35,33,7],[3.8,133.6,44,65.5,111,61,35,32,3],[10,139.5,38,65.5,112,60,36,32,.6],[52.6,139.5,38,65.5,112,58,36,32,0],[62,139.5,38,48,126,49,36,32,1],[68,139.5,38,43.6,133,46,36,32,4],[96,139.5,38,43.6,133,46,36,32,12],[136,139.5,38,43.6,133,46,36,32,12]]),BODY);
 slab([[50,1],[58,0],[66,2],[75,6],[85,9],[97,11],[136,12],[150,15],[166,24],[178,34],[186,46],[176,50],[50,50]],-41,-33.6,BODY,.06);
 /* rear hump, with its slanted rear face and the lip around the connectors */
 const OC=x=>{for(let i=0;i<8;i++){const a=O[i],b=O[i+1];if(x<=b[0])return a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0])}return 90};
 const hump=loft([[111,133.6,43.4,43.6,118,58,41],[113.6,133.6,43.4,54.4,98,52,41],[122,134,43,54.5,107,49,41],[131.6,135.4,41,54.6,114,48,41],[138,136,40,57.4,116.6,48,41],[150,135.4,38,57.5,115,48,41],[160,131.4,38,57.5,111,49,41],[167,127,38,57.5,106,52,41]].map(([x,t,zt,zm,hu,hl,zl])=>[[x,t,-33.4],[x,t,-zt],[x,hu,-zm],[x,hl,-zm],[x,36,-zl],[x,36,-33.4]]).concat([[[183.6,113,-33.4],[181,113,-39],[173.4,100,-56],[173.4,56,-56],[179.6,42,-42],[183.6,42,-33.4]]]),BODY);
 loft([[[165,126,-40],[167,107.6,-57.6],[177,99.6,-57.6],[181,88,-57.6],[182,76,-57.6],[180,63,-57.6],[174,52,-57.6],[165,48,-57.6],[172,36,-42],[165,34,-41],[160,48,-55.4],[160,110,-55.4]],[[165,124,-38],[167,105,-55.6],[175.6,98,-55.6],[179.4,87,-55.6],[180.4,76,-55.6],[178.4,64,-55.6],[173,54,-55.6],[165,50,-55.4],[171,38,-40],[165,36,-39],[160,50,-54],[160,108,-54]]],BODY);
 slab([[180,113],[196,113],[190,101],[186,92],[186,42],[180,42]],-36,-33,BODY,.02);
 {/* air outlet: ribs in the recess between the two blocks */
  const g=new T.Group;sc.add(g);bx(66,110,-44.1,-43.4,57,128,HOLE,.01,g);for(let i=0;i<17;i++){const b=k.box(mm(42),mm(1.7),mm(3),BODY);b.position.set(X(88.6),H(59.6+i*4.1),Z(-45));b.rotation.x=.35;g.add(b)}P('airout',g,{zoom:8,n:[0,0,-1],at:[X(96),H(92),Z(-45)]})}
 /* XLR face, turned to the rear */
 {const n=[22,0,-15],XL=(h,u=0)=>plane([X(60.4)+u*0,H(h),Z(-54.6)],[-15,0,-22],n);
  add(XL(85),k.rbox(mm(25.4),mm(66),.03,.1,SAT,.01),0,0,0);
  const xl=()=>{const g=new T.Group,r=mm(11.4);g.add(k.ring(r,r*.88,.1,SIL));g.add(k.cyl(r*.9,.016,HOLE));add(g,k.cyl(r*.78,.09,BLK),0,0,0);for(const q of[[-.42,0],[.18,.42],[.18,-.42]]){add(g,k.cyl(r*.13,.012,HOLE,{seg:16}),q[0]*r,q[1]*r,.09);add(g,k.ring(r*.17,r*.12,.012,GOLD),q[0]*r,q[1]*r,.09)}add(g,k.rbox(r*.24,r*.3,.03,.02,HOLE,0),r*.66,0,.075);add(g,k.rbox(mm(3.6),mm(9),.07,.05,SIL,.015),mm(12.2),0,.03);return g};
  for(const[i,h]of[[1,99.7],[2,69.8]]){const c=xl();add(XL(h),c,-mm(.8),0,.03);P('input'+i,c,{zoom:7});add(XL(h+14.6),k.text('INPUT '+i,{h:.08,color:dim}),0,0,.035);for(const s of[-1,1])add(XL(h),scr(.05),-mm(.8)+s*mm(9.6),s*mm(11),.03)}}
 for(const[i,h]of[[1,90],[2,72]]){const g=new T.Group;g.add(k.frame(mm(8),mm(6.4),.02,.02,.03,SAT));g.add(k.rbox(mm(7),mm(5.4),.008,.02,HOLE,0));add(g,k.rbox(mm(2.4),mm(5),.09,.015,LEV,.01),0,0,.008);P('in'+i+'sw',Q(36,h,65.5,g),{zoom:6});Q(36,h+6,65.7,k.text('LINE  MIC  MIC+48V',{h:.062,color:dim}));Q(36,h+9,65.7,k.text('INPUT '+i,{h:.062,color:dim}))}
 /* upper slope of the front block: USB for the wireless module, tape hook */
 const sn=[0,1,-1],SN=(x,z)=>plane([X(x),H(139.5-(z-38)),Z(-z)],[-1,0,0],sn);
 {const g=new T.Group;g.add(k.frame(mm(21),mm(10),.05,.05,.1,SAT));g.add(k.rbox(mm(19),mm(8),.01,.06,HOLE,0));add(g,k.frame(mm(14.4),mm(6.4),.04,.014,.015,SIL),0,0,.01);add(g,k.box(mm(11),mm(1.8),.04,M('#2b4f86',.5,.1)),0,-mm(1),.01);SN(37.6,51.4).add(g);P('wlan',g,{zoom:6})}
 {const g=new T.Group;g.add(k.cyl(mm(4),mm(3),SAT,{top:mm(3.4),seg:32}));add(g,k.cyl(mm(2),mm(12),SIL,{seg:24}),0,0,mm(3));add(g,k.cyl(mm(3.1),mm(2.6),SIL,{seg:32}),0,0,mm(13));add(g,k.cyl(mm(2.8),mm(2),SIL,{seg:32}),0,0,mm(6));P('tape',D(16.6,-56,120.4,g),{zoom:7,n:[.5,.6,.35]})}
 {/* viewfinder connector on the front slope of the hump */
  const h0=hit([hump],[121.4,170,-49.6],[0,-1,0]),nn=h0.n.toArray(),g=new T.Group;add(g,k.rbox(mm(25),mm(9.6),.02,.05,DARK,.005));add(g,k.frame(mm(21),mm(7),.05,.02,.05,SAT),0,0,.016);add(g,k.rbox(mm(20),mm(6),.01,.03,HOLE,0),0,0,.02);add(g,k.rbox(mm(16),mm(2),.05,.01,BLK,.005),0,0,.02);plane(h0.p.toArray(),[-.55,-.75,-.25],nn).add(g);P('vfconn',g,{zoom:6})}
 {/* infrared sensor and microphone on the upper slope */
  const h1=hit([hump],[163,170,-46.4],[0,-1,0]),g=new T.Group,s=rs([[-.14,.13,.06],[.1,.13,.06],[.17,-.02,.05],[.08,-.14,.05],[-.12,-.14,.05]]);g.add(k.ext(s,.02,M('#17090c',.12,.3),.006));plane(h1.p.toArray(),[-1,0,0],h1.n.toArray()).add(g);P('ir',g,{zoom:6});
  const h2=hit([hump],[151,170,-46.6],[0,-1,0]),m=new T.Group;m.add(k.ring(.05,.03,.01,SAT));m.add(k.cyl(.03,.004,HOLE,{seg:16}));plane(h2.p.toArray(),[-1,0,0],h2.n.toArray()).add(m);P('intmic',m,{zoom:6})}
 {/* REMOTE jack under the front of the hump */
  const e=plane([X(143),H(41.4),Z(-49.4)],[-1,0,0],[0,-7,-12]),g=new T.Group;g.add(k.cyl(mm(4),.03,SAT,{seg:32}));add(g,k.ring(mm(2.4),mm(1.25),.012,GOLD),0,0,.03);add(g,k.cyl(mm(1.25),.004,HOLE,{seg:20}),0,0,.03);e.add(g);P('remote',g,{zoom:6});Q(143,51,57.7,k.text('REMOTE',{h:.06,color:dim}))}
 {/* outputs on the slanted rear face */
  const nr=new T.Vector3(17,0,-10.2).normalize().toArray(),RS2=(h,z)=>plane([X(173.4+(56-z)*10.2/17),H(h),Z(-z)],[-10.2,0,-17],nr);
  const bnc=(r,l,nut)=>{const g=new T.Group;g.add(k.cyl(nut,.07,SIL,{seg:6}));g.add(k.cyl(r,l,SIL,{seg:36}));add(g,k.ring(r*1.08,r*.95,.05,SIL),0,0,l*.3);for(const s of[-1,1]){const p=k.cyl(r*.16,.07,SIL,{seg:12});p.rotation.y=s*A/2;add(g,p,s*r*.95,0,l*.72)}add(g,k.cyl(r*.8,.01,HOLE),0,0,l);add(g,k.ring(r*.62,r*.3,.012,WHT),0,0,l+.004);add(g,k.cyl(r*.14,.02,GOLD,{seg:12}),0,0,l+.004);return g};
  RS2(76,48).add(k.rbox(mm(15),mm(58),.012,.05,DARK,0));
  for(const[id,h,t]of[['sdi1',98,'SDI OUT 1'],['sdi2',78,'SDI OUT 2']]){const g=bnc(.16,.36,mm(6.6));RS2(h,48).add(g);P(id,g,{zoom:7});Q(161,h-3,57.8,k.text(t,{h:.07,color:dim}))}
  {const g=new T.Group,s=rs([[-.075,.24],[.02,.24],[.09,.17],[.09,-.17],[.02,-.24],[-.075,-.24]]);s.holes.push(rs([[-.055,.22],[.012,.22],[.07,.16],[.07,-.16],[.012,-.22],[-.055,-.22]],0,T.Path));g.add(k.ext(s,.05,SIL,.005));g.add(k.rbox(.14,.44,.012,.02,HOLE,0));add(g,k.box(.03,.36,.045,BLK),0,0,0);RS2(56.5,48).add(g);P('hdmi',g,{zoom:6});Q(161,57,57.8,k.text('HDMI',{h:.07,color:dim}))}}
 {/* toothed disc for the grip arm */
  const g=new T.Group;g.add(k.cyl(mm(17.4),mm(11),BODY,{seg:60}));add(g,k.ring(mm(15.9),mm(6.5),mm(1.2),DSIL),0,0,mm(11));for(let i=0;i<60;i++){const a=i*A/30,b=k.box(mm(8.4),mm(.7),mm(1),SIL);b.rotation.z=a;add(g,b,Math.cos(a)*mm(11.3),Math.sin(a)*mm(11.3),mm(12.6))}add(g,k.cyl(mm(6.2),mm(.6),DSIL),0,0,mm(11));add(g,thread(.1),0,0,mm(11.6));P('rosette',Q(33,18.6,34.4,g),{zoom:7})}

 /* ===== rear ===== */
 {const g=new T.Group;sc.add(g);const bz=5.4,x1=176;add(g,k.rbox(mm(30),mm(69.5),mm(41.5),.1,SAT,.04),X(x1-15),H(60.5),Z(bz-20.75));const f=k.face(g,'rear',X(x1),H(60.5),-Z(0));f.position.z=Z(bz);add(f,k.rbox(mm(23.6),mm(56),.012,.05,M('#24272a',.5),.003),0,mm(4),0);add(f,k.rbox(mm(6),mm(56),.014,.03,M('#2f7f9c',.5,.1),.003),mm(8.6),mm(4),0);add(f,k.ring(mm(3.8),mm(3.3),.006,WHT),-mm(1),mm(16),.012);add(f,k.cyl(mm(1.5),.01,WHT),-mm(1),mm(16),.012);const t=k.text('CHECK',{h:.075});t.rotation.z=A/2;add(f,t,-mm(1.2),mm(6),.016);for(let i=0;i<4;i++)add(f,k.cyl(.02,.01,LEV,{seg:12}),-mm(1),-mm(6+i*4.2),.012);add(f,k.frame(mm(3.6),mm(18),.006,.008,.02,WHT),-mm(1),-mm(12.3),.012);add(f,k.frame(mm(8),mm(8.4),.02,.03,.03,DARK),0,-mm(30),0);add(f,k.text('▽',{h:.13,color:'#8a8f92'}),0,-mm(30),.01);P('battery',g,{zoom:8,n:[1,.1,0],at:[X(x1),H(60.5),Z(bz)]})}
 {const g=new T.Group;add(g,k.rbox(mm(13),mm(10),.08,.06,SAT,.02));add(g,k.text('BATT\nRELEASE',{h:.075,color:'#8a8f92'}),0,0,.084);bx(156,196.4,14,27.5,103,113,SAT,.02);P('battrel',RP(20.4,108,196.4,g),{press:1,zoom:7})}
 P('battatt',(()=>{const g=new T.Group;sc.add(g);for(const z of[-17.4,27])add(g,k.box(mm(24),mm(3),.05,LEV),X(188),H(54),Z(z)-.025);return g})(),{zoom:7,n:[1,.2,0],at:[X(196),H(54),Z(27)]});
 {const g=new T.Group;add(g,k.rbox(mm(19),mm(2.4),.03,mm(1.2),M('#aeb1b2',.3,.1),.008));const e=plane([X(196.6),H(126),Z(0)],[0,0,-1],[1,.16,0]);e.add(g);P('tallyr',g,{zoom:7})}
 {/* DC IN with its cover */const e=plane([X(198.2),H(114.6),Z(-19.4)],[0,0,-1],[1,.13,0]),g=new T.Group;add(g,k.rbox(mm(10),mm(14),.012,.06,HOLE,0),0,0,.004);add(g,k.cyl(.12,.03,M('#d9a514',.5,.1),{seg:32}),0,mm(1),.01);add(g,k.cyl(.055,.034,HOLE,{seg:20}),0,mm(1),.01);add(g,k.cyl(.02,.05,SIL,{seg:12}),0,mm(1),.01);e.add(g);P('dcin',g,{zoom:7});
  const c=new T.Group;e.add(c);c.position.set(0,mm(9),.02);add(c,k.rbox(mm(11),mm(18),.05,.07,SAT,.015),0,-mm(9),0);add(c,k.text('DC IN\n12V',{h:.08,color:'#8a8f92'}),0,-mm(10),.054);doors.push(f=>c.rotation.x=-f*2.1)}

 /* ===== front ===== */
 {const rn=(r,ri,x0,x1,m,par=FF)=>add(par,k.ring(mm(r),mm(ri),mm(x1-x0),m),0,H(LC),-X(x1));
  rn(47,24.4,-1.5,.4,BODY);rn(46.2,45.8,-1.55,-1.4,BLK);
  {const g=new T.Group;sc.add(g);const f=k.face(g,'front',0,0,0);rn(29.9,23.8,-4.4,2,M('#d8d9d6',.25,.9),f);for(const a of[1.62,3.72,5.85]){const s=new T.Shape;s.absarc(0,0,mm(23.9),a-.42,a+.42,false);s.absarc(0,0,mm(22),a+.4,a-.4,true);add(f,k.ext(s,mm(1.6),DSIL,.006),0,H(LC),-X(-1.6))}rn(29.9,23.8,2,8,DARK,f);for(let i=0;i<6;i++){const a=i*A/3+.4;add(f,scr(.035),Math.cos(a)*mm(27.4),H(LC)+Math.sin(a)*mm(27.4),-X(-4.4))}P('mount',g,{zoom:8,az:-.1,n:[-1,0,0],at:[X(-4.4),H(LC+26),0]})}
  {/* lens lock ring with its two levers. The finger grips are at 60 and 151 degrees, as in the picture with the ring locked */
   const g=new T.Group;sc.add(g);const f=k.face(g,'front',0,0,0),arc=(r0,r1,a0,a1)=>{const s=new T.Shape;s.absarc(0,0,mm(r1),a0,a1,false);s.absarc(0,0,mm(r0),a1,a0,true);return s},at=(o,x)=>add(f,o,0,H(LC),-X(x));
   at(k.ring(mm(41.8),mm(30.1),mm(1.6),DARK),-1.5);at(k.ring(mm(34),mm(30.1),mm(1.4),SAT),-3);
   for(const[q0,q1,w]of[[52,72,49],[144,160,44]]){const a0=q0*A/180,a1=q1*A/180;at(k.ext(arc(31,42,a0-.32,a1+.32),mm(1.8),DARK,.02),-3);at(k.ext(arc(31,w,a0,a1),mm(4.6),SAT,.04),-1.6);const m=(a0+a1)/2;for(let i=-2;i<3;i++){const b=k.box(mm(w-38),mm(.9),mm(.7),BLK),q=m+i*.045;add(f,b,Math.cos(q)*mm((w+37)/2),H(LC)+Math.sin(q)*mm((w+37)/2),-X(-6.2)).rotation.z=q}}
   const tx=(t,rr,q,x)=>{const o=k.text(t,{h:.085,color:dim});add(f,o,Math.cos(q)*mm(rr),H(LC)+Math.sin(q)*mm(rr),-X(x)).rotation.z=q-A/2;return o};tx('LOCK',35.6,-.17,-3.16);add(f,k.cyl(mm(1.1),.01,WHT),mm(35.4),H(LC),-X(-3.1));add(f,k.text('▲',{h:.08,color:dim}),mm(35.3),H(LC+5),-X(-3.16));
   P('lockring',g,{zoom:9,turn:1,n:[-1,0,0],at:[X(-6.4),H(LC+Math.sin(1.05)*45),Z(Math.cos(1.05)*45)]});g.userData.turn=null;
   F(44.4,LC+.2,-1.6,k.cyl(mm(1.1),.012,WHT));{const o=k.text('RELEASE',{h:.075,color:dim});F(31.4,LC+31.8,-1.62,o);o.rotation.z=-.76}
   const s=new T.Group;s.add(k.frame(mm(7),mm(9.4),.05,.04,.05,SAT));s.add(k.rbox(mm(5.8),mm(8.2),.01,.03,HOLE,0));const n=k.rbox(mm(5),mm(5),.12,.03,SAT,.02);add(s,n,0,-mm(1.2),.01);for(let i=-1;i<2;i++)add(s,k.box(mm(4),.016,.01,LEV),0,-mm(1.2)+i*mm(1.4),.13);const h=F(26.6,LC+45.4,-.4,s);h.rotation.z=1.04-A/2;P('stopper',s,{zoom:6,n:[-.2,.2,1]})}
  F(0,LC,12.6,k.cyl(mm(24),.02,BLK));F(0,LC,12.2,k.rbox(mm(33),mm(27),.03,.03,DARK,.008));
  {const g=new T.Group,c=k.screen(mm(27),mm(18),512,(x,w,h)=>{const q=x.createLinearGradient(0,0,w,h*.4);q.addColorStop(0,'#6a3a7c');q.addColorStop(.45,'#8a2f78');q.addColorStop(1,'#4a2a6e');x.fillStyle=q;x.fillRect(0,0,w,h)});g.add(k.rbox(mm(28.4),mm(19.4),.02,.01,BLK,0));add(g,c,0,0,.024);P('sensor',F(0,LC,11,g),{zoom:7})}
  {const g=new T.Group,s=new T.Shape,a=A*1.5;s.absarc(0,0,mm(22.6),a-.72,a+.72,false);s.absarc(0,0,mm(18.4),a+.72,a-.72,true);add(g,k.ext(s,mm(4),SAT,.01),0,0,0);for(let i=0;i<10;i++){const q=a-.55+i*.122;add(g,k.cyl(mm(.55),.03,GOLD,{seg:12}),Math.cos(q)*mm(20.4),Math.sin(q)*mm(20.4),mm(4))}add(FF,g,0,H(LC),-X(6));P('contacts',g,{zoom:6,n:[0,.1,1],at:[0,-mm(20.4),mm(4)]})}
  P('lockpin',F(-23.2,61.8,-4.4,k.cyl(mm(1),mm(1.4),DSIL,{seg:20})),{zoom:6});
 }
 {const g=new T.Group;g.add(k.ring(mm(7),mm(5.2),.05,SAT));g.add(k.cyl(mm(5),.06,BLK,{top:mm(4.6)}));add(g,k.ring(mm(2.9),mm(2.6),.006,LEV),0,0,.06);P('wbset',F(55.6,36,0,g),{press:1,zoom:6});F(55.6,45.6,-.1,k.text('WB SET',{h:.08,color:dim}))}
 for(const[z,h]of[[-41,124],[-30.7,125.8],[43.9,124],[36.6,113.6],[-28.3,17],[28,16.8]])F(z,h,-.1,scr(.06));
 {const g=plane([X(5.2),H(136),Z(-28.4)],[0,0,1],[-1,1,0]),f=new T.Group;f.add(k.frame(mm(9),mm(7),.02,.02,.05,BLK));add(f,k.rbox(mm(8.2),mm(6.2),.024,.03,M('#b8babb',.35,.1),.006));g.add(f);P('tallyf',f,{zoom:7})}
 {const g=new T.Group;sc.add(g);const o=[[59,.4],[66,1.7],[75,5.7],[85,8.7],[97,10.2],[135,10.2],[150,11.4],[152.4,6,1],[147,1.8,2],[138,0,2],[127,2.2],[116,4.6],[104,6.2],[93,6],[82,4],[72,0,2],[60,-.4,.4]],f=o.map((p,i)=>p);
  const front=[[59,.4],[66,1.7],[75,5.7],[85,8.7],[98,10.2],[98,6.2],[93,6],[82,4],[72,.2,1],[60,-.6]];g.add(slab(front,-38,37,RUB,.02,null,g));const leg=[[97,10.2],[135,10.2],[150,11.6],[152.6,6.4,1],[147,1.8,2],[138,0,2],[127,2.2],[116,4.6],[104,6.2],[97,6.2]];slab(leg,10,37,RUB,.02,null,g);slab(leg,-38,-13,RUB,.02,null,g);
  P('pad',g,{zoom:10,n:[0,-1,.6],at:[X(120),H(3),Z(37)]});
  const D2=(x,z,h,o)=>{const e=plane([X(x),H(h),Z(z)],[1,0,0],[0,-1,0]);e.add(o);return o};const s=new T.Group;s.add(k.cyl(mm(3.4),mm(1.6),DSIL,{seg:32}));add(s,k.box(mm(5.4),mm(.9),.012,HOLE),0,0,mm(1.6));D2(131,-25.6,3,s);P('padscrew',s,{turn:1,zoom:6,n:[0,0,1]});D2(119,-25.6,4.6,k.rbox(mm(21),mm(3),.02,mm(1.4),HOLE,0));D2(107,20,5.8,k.rbox(mm(44),mm(3.4),.02,mm(1.6),HOLE,0));for(const x of[104,127])D2(x,20,x>120?1.8:5.6,scr(mm(2.6),DSIL))}
 slab([[1,13],[-8.4,10.4,2],[-9.6,8,1],[-8.2,0,1],[8,0],[8,13]],-26,32,RUB,.05);
 }
 {
 const bx=(x0,x1,z0,z1,h0,h1,m=BODY,b=.03,par=sc)=>add(par,k.rbox(mm(x1-x0),mm(h1-h0),mm(z1-z0),.03,m,b),X((x0+x1)/2),H((h0+h1)/2),Z(z0)),GRY=M('#5b6166',.7,.05);
 /* ===== top of the body ===== */
 {const g=new T.Group,q=(x,z,r)=>add(g,k.cyl(r,.005,HOLE),-Z(z),-X(x),0);for(const z of[-24.8,25.4]){add(g,k.ring(mm(3.5),mm(2.6),.012,DSIL),-Z(z),-X(130),0);q(130,z,mm(2.6))}add(g,k.ring(mm(5.4),mm(4.4),.012,DSIL),-Z(.3),-X(130),0);q(130,.3,mm(4.4));for(const z of[-28,28.6])q(117.6,z,mm(2.3));add(TG,g,0,0,H(141.56));P('topholes',g,{zoom:7,n:[0,0,1],at:[-Z(25.4),-X(130),0]})}
 for(const z of[-17,17.6])D(12.6,z,141.6,scr(.06));

 /* ===== handle: side outline from the drawing, wider head at the front ===== */
 {const g=new T.Group,
   O=[[-38,215.6,2],[-7,215.6,8],[42,207.4,10],[128.6,207.4,2],[130.4,193.8,4],[143.5,171,6],[146.4,161,8],[139.5,148.6,8],[133,143.6,6],[20,143.6,8],[11,149,6],[1,166.4,3],[1.6,175.6,8],[-3,184.6,6],[-9,187.2,4],[-15,187.2,2],[-22.4,184.6,8],[-31,189,6],[-38.6,202,4]],
   IN=[[12.8,178.4,8],[15.4,187,6],[22,188.2,6],[28.6,186.4,5],[34,182.6,4],[66,184,20],[108.6,188.2,6],[118,182.4,4],[124.8,171,5],[125.2,166.2,4],[121,159,5],[112.6,153.6,6],[28.6,153.6,6],[20.6,158.4,6],[15,170,8]];
  g.add(slab(O,-15,15,HAN,.12,IN));
  const HD=[[-38,215.8,2],[-7,215.8,8],[2,214.4],[2,176,3],[-3,184.6,6],[-9,187.2,4],[-15,187.2,2],[-22.4,184.6,8],[-31,189,6],[-38.6,202,4]];g.add(slab(HD,-19.4,19.4,HAN,.08));
  for(const s of[-1,1])g.add(loft([[[1.8,214.3,s*14],[46,206.6,s*14],[46,199,s*14],[1.8,199,s*14]],[[1.8,214.3,s*19.4],[18,211.4,s*19.4],[18,199.4,s*19.4],[1.8,199.4,s*19.4]]],HAN));
  /* soft grey grip under the bar with its ribs */
  g.add(slab([[6.4,182.4,2],[10,190,6],[17,194.6,6],[60,196,6],[104.6,198.6,8],[114,195,6],[118,190.4,2],[118,182.8],[108.6,187.8,6],[66,183.6,20],[34,182.2,4],[28.6,186,5],[22,187.8,6],[15.8,186.8,6],[12.4,178.6,1]],-15.8,15.8,GRY,.06));
  for(let i=0;i<13;i++)for(const s of[-1,1]){const x=41.4+i*4.46,h0=183+Math.max(0,(x-40)*.075),h1=192.4+i*.25;add(g,k.rbox(mm(2),mm(h1-h0),.02,.03,M('#474c50',.75),.006),X(x),H((h0+h1)/2),s>0?Z(15.7):Z(-15.7)-.02)}
  /* line of the rear cover, screws */
  for(const s of['left','right'])add(k.face(g,s,X(0),H(0),0),k.group(),0,0,0);
  add(LF,scr(.05),X(140),H(152),Z(15));RP(6,155,142.6,scr(.05));
  sc.add(g);P('handle',g,{zoom:13,n:[.1,.2,1],at:[X(66),H(202),Z(15)]});
  /* base plate with four bolts */
  const half=[[24,31,4],[38,31,5],[47,18.2,4],[86,18.2,4],[95,31,5],[110,31,4]],pts=half;
  vext([...pts,...[...pts].reverse().map(([x,z,r])=>[x,-z+.6,r])],141.6,145,HAN,.05);slab([[24,145],[36,145],[46,148],[86,148],[96,145],[110,145],[110,141.6],[24,141.6]],-15,15,HAN,.03);
  const sg=new T.Group;TG.add(sg);for(const x of[29,105])for(const z of[-24.8,25.4]){const s=new T.Group;s.add(k.cyl(mm(3.6),mm(4.6),SIL,{seg:40}));for(let i=0;i<28;i++){const a=i*A/14;add(s,k.box(.018,.018,mm(3.8),SIL),Math.cos(a)*mm(3.64),Math.sin(a)*mm(3.64),mm(2.2)).rotation.z=a}add(s,k.cyl(mm(1.9),.01,HOLE,{seg:6}),0,0,mm(4.6));add(sg,s,-Z(z),-X(x),H(145))}P('hscrews',sg,{zoom:9,n:[-.6,-.3,1],at:[-Z(25.4),-X(29),H(148)]})}
 /* top line of the handle: flat to -7, then down 8.2 over 49 */
 const TS=(x,z,o)=>add(plane([X(x),H(x<-7?215.8:x<42?215.8-(x+7)*8.2/49:207.5),Z(z)],[0,0,-1],x<-7||x>42?[0,1,0]:[8.2,49,0]),o);
 {/* Multi-interface shoe */const g=new T.Group;add(g,k.rbox(mm(27),mm(24),.02,.08,SAT,.006));add(g,k.rbox(mm(23),mm(20.6),mm(2.6),.03,SAT,.02),0,-mm(.6),0);add(g,k.rbox(mm(18.6),mm(18),.012,.02,HOLE,0),0,-mm(1.4),mm(2.6)-.004);for(const s of[-1,1]){add(g,k.box(mm(1.2),mm(18.6),mm(1.8),SIL),s*mm(10),-mm(1),mm(2.4));add(g,k.box(mm(3.2),mm(18.6),.02,SIL),s*mm(8.8),-mm(1),mm(4.2))}add(g,k.box(mm(21.2),mm(1.2),mm(1.8),SIL),0,mm(8.4),mm(2.4));add(g,k.cyl(mm(2.4),.02,DSIL,{seg:24}),0,-mm(2),mm(2.7));add(g,k.cyl(mm(1),.02,DSIL,{seg:16}),0,mm(3),mm(2.7));P('mishoe',TS(-22,0,g),{zoom:7});for(const x of[-34.2,-7.6])for(const z of[-15,15.6])TS(x,z,scr(.06))}
 P('hrec',(()=>{const r=mm(7),g=new T.Group;g.add(k.ring(r,r*.72,.09,SAT));const l=add(g,k.rbox(mm(6),mm(7),.08,.03,SAT,.02),mm(5.4),-mm(5.6),0);l.rotation.z=.8;g.add(k.cyl(r*.66,.1,BLK,{top:r*.6}));add(g,k.cyl(.035,.008,M('#c22a33',.45,.1)),0,0,.1);return TS(16,-7.6,g)})(),{press:1,zoom:6});
 TS(3.4,-7.6,k.text('REC\nSTART/STOP',{h:.066,color:dim}));TS(25.4,-7.6,k.text('HOLD',{h:.066,color:dim}));
 {const g=new T.Group;g.add(k.frame(mm(13.4),mm(27),.03,.04,.1,SAT));g.add(k.rbox(mm(11.6),mm(24.6),.01,.1,HOLE,0));const s=rs([[-.36,0,.03],[-.34,.14,.06],[-.2,.19,.08],[-.04,.07,.14],[.1,.07,.14],[.26,.16,.08],[.36,.12,.06],[.38,0,.03]]),e=k.ext(s,mm(9.4),LEV,.03);e.rotation.set(A/2,A/2,0);e.position.set(-mm(4.7),0,.02);g.add(e);P('hzoom',TS(17.6,9.3,g),{zoom:6})}
 for(const x of[55.8,102.4])D(x,.4,207.45,(()=>{const g=new T.Group;g.add(k.cyl(mm(2.3),.006,HOLE,{seg:20}));add(g,scr(.045),0,0,.002);return g})());
 {/* accessory shoe */const g=new T.Group;g.add(k.rbox(mm(22.4),mm(25.6),mm(1.8),.03,SAT,.01));for(const s of[-1,1]){add(g,k.box(mm(1.8),mm(25),mm(5),SAT),s*mm(10.2),0,mm(1.6));add(g,k.box(mm(4.8),mm(25),mm(1.5),SAT),s*mm(8.7),0,mm(5.2))}add(g,k.box(mm(12.6),mm(23),.02,DSIL),0,-mm(.6),mm(1.8));add(g,k.text('↑',{h:.3,color:'#4a4d50'}),0,0,mm(1.8)+.024);P('accshoe',D(116,.2,207.4,g),{zoom:7})}
 {/* loops for a strap: rear on the connector side, front on the operator's side */const sh=(pts,holes,h0,h1,p)=>{const g=plane([0,0,0],[1,0,0],[0,1,0],p),f=a=>a.map(([x,z,r])=>[X(x),-Z(z),(r||0)/30]),s=rs(f(pts));s.holes.push(rs(f(holes),0,T.Path));add(g,k.ext(s,mm(h1-h0),HAN,.03),0,0,H(h0))},w=new T.Group;sc.add(w);
  sh([[129.6,-14.4],[131,-21.6,4],[149,-21.6,5],[153,-17,4],[153,-12.6,3],[146,-6.6,2],[143,-6.6],[143,-14.4]],[[133.6,-18.6,1.4],[150,-18.6,1.4],[150,-16,1.4],[133.6,-16,1.4]],158,165.6,w);sh([[-6,19],[-4.6,27.4,2],[15.6,27.4,4],[18.4,19]],[[-1.6,21.6,1.4],[14.6,21.6,1.4],[14.6,24.4,1.4],[-1.6,24.4,1.4]],203,209,w);P('hooks',w,{zoom:8,n:[.5,.3,-1],at:[X(150),H(162),Z(-21)]})}

 const LVR=l=>{l.add(k.cyl(mm(5.4),mm(8),SAT,{top:mm(4.8),seg:32}));const s=rs([[-.17,-.02,.02],[-.15,.12,.03],[-.5,.2,.08],[-.56,.02,.08],[-.2,-.14,.04]]);l.add(k.ext(s,mm(6.6),SAT,.03));add(l,k.cyl(mm(2),.02,HOLE,{seg:20}),0,0,mm(8))};
 /* ===== rod through the head, microphone holder ===== */
 const rx=-22.5,rh=196.8;
 {const g=new T.Group;sc.add(g);const f=k.face(g,'left',X(rx),H(rh),0);add(f,k.ring(mm(10.4),mm(7.9),mm(3.4),SAT),0,0,Z(18.6));add(f,k.ring(mm(10.4),mm(7.9),mm(3.4),SAT),0,0,Z(-22));add(f,k.cyl(mm(7.4),mm(32),M('#26282a',.35,.5),{seg:48}),0,0,Z(18.6));for(const s of[-1,1])add(f,k.cyl(mm(2.2),.01,HOLE),s*mm(5.4),0,Z(50.6)+.001);P('rod',g,{zoom:9,n:[-.4,.2,1],at:[X(rx),H(rh),Z(50)]})}
 {const g=new T.Group;sc.add(g);const lf=k.face(g,'left',0,0,0),G=k.face(g,'front',0,0,0);
  add(lf,k.cyl(mm(9.4),mm(12),SAT,{seg:48}),X(rx),H(rh),Z(-34));bx(-32,-13,-33,-21,rh-8,rh+8,SAT,.06,g);
  const arm=rs([[-33,rh+8,2],[-33,rh-7,2],[-46,rh-7,3],[-56,206,3],[-60,212,2],[-46,218,2],[-40,214,2]].map(([z,h,r])=>[Z(z),H(h),r/30]));add(G,k.ext(arm,mm(24),SAT,.05),0,0,-X(-11));
  const cz=-61.6,ch=221.6;add(G,k.ring(mm(16.6),mm(12.8),mm(37.6),SAT),Z(cz),H(ch),-X(-3.6));for(const x of[[-1.4,-3.8],[-41.4,-44.6]])add(G,k.ring(mm(14.6),mm(12.6),mm(x[0]-x[1]),RUB),Z(cz),H(ch),-X(x[0]));for(let i=0;i<6;i++){const a=i*A/3+.4;for(const x of[-6,-39])add(G,k.cyl(mm(2.2),mm(4),RUB,{seg:16}),Z(cz)+Math.cos(a)*mm(12.4),H(ch)+Math.sin(a)*mm(12.4),-X(x))}
  bx(-41.6,-4,-48,-40,rh+16,rh+42,SAT,.05,g);bx(-42,-3.6,-62,-41,234,238.6,SAT,.05,g);add(G,k.cyl(mm(2),mm(38.4),SAT,{seg:24}),Z(-43.6),H(218),-X(-3.2));
  {/* clamp lever under the holder: it points forward */const e=plane([X(-26),H(188),Z(-27)],[1,0,0],[0,-1,0],g);e.add(k.cyl(mm(6.4),mm(9),SAT,{seg:32}));const l=new T.Group;add(e,l,0,0,mm(9.4));LVR(l);P('miccl',l,{zoom:6,n:[-.3,-.9,.5]})}
  P('micholder',g,{zoom:11,n:[-.3,1,-.5],at:[X(-22),H(238.6),Z(-52)]});
  const l=new T.Group;l.add(k.rbox(mm(14),mm(12),mm(3),.05,SAT,.03));add(l,k.rbox(mm(11),mm(4),mm(2),.03,LEV,.02),0,mm(2),mm(3));const w=k.group(sc,X(-22.6),H(224),Z(-78)),f=k.face(w,'right',0,0,0);f.add(l);P('miclever',l,{zoom:7})}

 /* ===== viewfinder on its arm: laid out as in Sony's pictures from the rear and from above ===== */
 {const a=new T.Group;sc.add(a);const lf=k.face(a,'left',0,0,0),zr=52,rr=x=>200-(x+105)*35/133;
  /* clamp on the microphone rod, post, clamp for the square rod and two clamp levers, p. 15 */
  add(lf,k.ring(mm(11.4),mm(7.5),mm(17),SAT),X(rx),H(rh),Z(27));bx(rx-17,rx-6,28,43,rh-9,rh+3,SAT,.05,a);
  const zc=44,p0=[-118,rr(-118)],p1=[6,rr(6)],L0=Math.hypot(p1[0]-p0[0],p1[1]-p0[1]),up=[(p0[1]-p1[1])/L0,(p1[0]-p0[0])/L0],rc=rr(rx);
  add(plane([X(rx-12),H(rh-10),Z(35.5)],[0,0,1],[0,1,0],a),k.cyl(mm(5.6),mm(rc-rh+30),SAT,{seg:36}));
  const e=plane([X(p0[0]),H(p0[1]),Z(zr)],[0,0,1],[p1[0]-p0[0],p1[1]-p0[1],0],a);e.add(k.rbox(mm(12.6),mm(12.6),mm(L0),.06,SAT,.02));add(e,k.rbox(mm(8.6),mm(8.6),.006,.05,HOLE,0),0,0,mm(L0));
  {const u=Math.hypot(rx-12-p0[0],0)*L0/(p1[0]-p0[0]);add(e,k.frame(mm(17.4),mm(17.4),mm(17),mm(2.3),.12,SAT),0,0,mm(u-8.5));bx(rx-20,rx-4,30,46,rc-3,rc+12,SAT,.06,a)}
  {const q=plane([X(rx-12),H(rc+14),Z(36)],[0,0,1],[0,1,0],a);q.add(k.cyl(mm(2.6),mm(4),SIL,{seg:24}));const l=new T.Group;add(q,l,0,0,mm(4));LVR(l);P('vfcl1',l,{zoom:6,n:[-.3,-.3,1]});const v=plane([X(rx-12),H(rh-11),Z(35.5)],[0,0,1],[0,-1,0],a),m=new T.Group;v.add(k.cyl(mm(2.6),mm(4),SIL,{seg:24}));add(v,m,0,0,mm(4));LVR(m);P('vfcl2',m,{zoom:6,n:[-.3,.3,1]})}
  /* joint for the screen unit */
  const jx=-108,jh=200;bx(jx-13,jx+13,38,64,jh-13,jh+13,SAT,.08,a);{const q=plane([X(jx),H(jh+13),Z(47)],[0,0,1],[0,1,0],a);q.add(k.cyl(mm(2.6),mm(4),SIL,{seg:24}));const l=new T.Group;add(q,l,0,0,mm(4));LVR(l);P('vfcl3',l,{zoom:6,n:[-.3,-.3,1]})}
  add(lf,k.cyl(mm(14.6),mm(6),HAN,{seg:60}),X(jx),H(jh),Z(64));add(lf,k.cyl(mm(17),mm(6),HAN,{seg:60}),X(jx),H(jh),Z(70));add(lf,k.cyl(mm(6),mm(6),SAT,{seg:32}),X(jx-4),H(jh),Z(33));
  P('vfarm',a,{zoom:12,n:[.6,.3,1],at:[X(-60),H(rr(-60)),Z(zr+7)]});
  /* screen unit, 108 x 62 mm: from the 3.5 inch screen in the rear picture */
  const V=k.group(sc,X(jx-3),H(jh),Z(76+54)),f=k.face(V,'rear',0,0,0),b=k.face(V,'front',0,0,0),W=mm(108),HT=mm(62.4),D0=mm(11);
  f.add(k.rbox(W,HT,D0,.16,HAN,.06));b.add(k.rbox(W,HT,mm(7),.16,HAN,.05));add(b,k.rbox(W-.24,HT-.24,mm(11.6),.12,HAN,.12));for(const s of[-1,1])for(const q of[-1,1])add(b,k.ring(mm(3.4),mm(3),.006,BLK),s*mm(42),q*mm(21),mm(11.6));
  add(f,k.frame(mm(94),mm(53),.03,.05,.05,SAT),mm(4),0,D0-.01);const c=k.screen(mm(77.4),mm(43.5),1280,(x,w,h)=>{x.fillStyle='#07090a';x.fillRect(0,0,w,h)}),sg=new T.Group;add(sg,k.rbox(mm(82),mm(47),.012,.03,GLOSS,0));add(sg,c,0,0,.014);add(f,sg,mm(4),0,D0);P('vf',sg,{zoom:9});
  for(const[t,y]of[['CONTRAST',17.4],['PEAKING',1.4],['ZEBRA',-13]]){const q=k.text(t,{h:.07,color:dim});q.rotation.z=A/2;add(f,q,-mm(48.4),mm(y),D0+.004)}add(f,k.text('MIRROR',{h:.07,color:dim}),-mm(27),-mm(28.8),D0+.004);
  const sd=k.face(V,'left',0,0,W/2);add(sd,k.rbox(mm(12),mm(56),mm(2),.08,SAT,.03),-mm(1),0,-.02);
  {const g=new T.Group;for(const s of[-1,1]){const h=new T.Shape;h.absarc(0,0,mm(7.4),s*A/2-.7,s*A/2+.7,false);h.absarc(0,0,mm(5.6),s*A/2+.7,s*A/2-.7,true);add(g,k.ext(h,mm(4.4),SAT,.015),0,0,0)}add(g,k.cyl(mm(4.8),mm(5.6),SAT,{top:mm(4.4),seg:36}));add(g,k.box(mm(1),mm(7),.02,LEV),0,0,mm(5.6));add(sd,g,-mm(1),mm(17.4),mm(2)-.02);P('contrast',g,{turn:1,zoom:6})}
  for(const[id,y]of[['peaking',1.4],['zebra',-13]]){const g=new T.Group;g.add(k.ring(mm(4.6),mm(3.4),.04,SAT));g.add(k.cyl(mm(3.2),.07,BLK,{top:mm(2.8)}));add(sd,g,-mm(1),mm(y),mm(2)-.02);P(id,g,{press:1,zoom:6})}
  const und=plane([0,-HT/2,0],[0,0,-1],[0,-1,0],V);{const g=new T.Group;g.add(k.rbox(mm(12),mm(4.6),.03,.03,HOLE,0));add(g,k.rbox(mm(6),mm(4),.1,.02,SAT,.015),mm(1.6),0,.01);add(und,g,-mm(27),-mm(5),0);P('mirror',g,{zoom:6})}
  {const g=new T.Group;V.add(g);for(const s of[1,-1]){const u=new T.Group;u.add(k.rbox(mm(15),mm(9),mm(3),.04,SAT,.02));add(u,k.rbox(mm(15),mm(3),mm(1.4),.03,SAT,.01),0,-mm(3),mm(3));const q=plane([0,s*HT/2,0],[0,0,-1],[0,s,0],g);add(q,u,mm(4.6),0,-.01)}P('vfhooks',g,{zoom:8,n:[1,.5,.2],at:[0,HT/2,-mm(4.6)]})}
  /* cable */
  const cg=new T.Group;sc.add(cg);add(plane([0,-HT/2,-mm(41)],[1,0,0],[0,-1,0],V),(()=>{const g=new T.Group;g.add(k.rbox(mm(14),mm(12),mm(5),.06,SAT,.04));add(g,k.cyl(mm(4.4),mm(13),RUB,{top:mm(3),seg:28}),0,0,mm(5));return g})());
  const w=(x,h,z)=>[X(x),H(h),Z(z)];cg.add(tube([w(jx-3,152,89),w(-104,128,87),w(-80,112,80),w(-46,122,66),w(-18,146,38),w(-6,152,10),w(-4,153,-22),w(16,150,-36),w(50,146,-36),w(86,146,-35),w(106,145.4,-40),w(119,136,-47),w(127,122,-50)],mm(2.4),RUB));
  P('vfcable',cg,{zoom:12,n:[-.4,.2,-1],at:w(50,146,-36)})}

 /* ===== underside: plate with the tripod holes, p. 10 ===== */
 {const g=plane([X(36),H(-.2),1],[1,0,0],[0,-1,0]);g.position.z=0;const q=new T.Group;g.add(q);q.add(k.rbox(mm(59),mm(29),.03,.08,DSIL,.008));add(q,thread(mm(3.2)),-mm(16),0,.03);add(q,thread(mm(4.75)),mm(16),0,.03);add(q,k.cyl(mm(3.4),.004,HOLE),0,0,.03);for(const x of[-24,24])for(const s of[-1,1])add(q,scr(.06),mm(x),s*mm(9.4),.03);for(const x of[-11,11])for(const s of[-1,1])add(q,k.frame(mm(19),mm(4),.006,.008,.03,SAT),mm(x),s*mm(9.4),.03);P('tripod',q,{zoom:8});for(const x of[-40,3])for(const z of[-21.6,21.6])add(g,k.cyl(mm(2),.01,HOLE),mm(x),mm(z),-.005);for(const z of[-34,34])add(g,scr(.055),-mm(6),mm(z),-.02)}
 }
 build.set=f=>doors.forEach(d=>d(f));
}
const url='https://www.lensrentals.com/product-assets/7f5c4cf3-c89b-4198-9bd2-8a4c65e5d2b3/Manual.pdf';
Guide({title:'Sony PXW-FS7 II',maker:'Sony',intro:'A Super 35 camcorder with a locking E-mount and a variable ND filter. Click any part to see what it does.',example:'variable nd',
 manual:{name:'PXW-FS7M2 Operating Instructions (PDF)',url,date:'Sony, 2016, document 4-690-048-12(1)',note:'Hosted by the rental company Lensrentals. PXW-FS7M2 is the model number of the PXW-FS7 II. The first PXW-FS7 has its own guide.'},
 door:{open:'Open the covers',close:'Close the covers',set:f=>build.set?.(f)},
 groups:[{id:'side',n:'Control side, front half',zoom:9},{id:'side2',n:'Control side, rear half',zoom:9},{id:'cards',n:'Cards',zoom:8,open:1},{id:'front',n:'Lens mount and front',zoom:9},{id:'handle',n:'Handle and top',zoom:10},{id:'vf',n:'Viewfinder and microphone holder',zoom:10},{id:'grip',n:'Sound and connector side',zoom:9},{id:'rear',n:'Rear, power and outputs',zoom:9},{id:'base',n:'Underside and shoulder pad',zoom:10}],
 views:{three:{n:'Overview',az:-38,el:16,d:20,t:[-.4,0,.6]},side:{n:'Control side',az:0,el:3,d:22,t:[-.9,0,0]},front:{n:'Front',az:-90,el:3,d:19,t:[-4,0,.6]},rear:{n:'Rear',az:90,el:4,d:19,t:[4,0,.6]},right:{n:'Connector side',az:180,el:5,d:21,t:[-.6,0,0]},top:{n:'Top',az:0,el:80,d:26,t:[-.6,0,.8]},under:{n:'Underside',az:0,el:-70,d:21}},
 center:[0,0,0],floor:-4.12,dist:23,controls,build,start:{n:'Pick a control',what:'Drag to turn the camcorder. Click a button, switch or connector to read what it does, or start with the buttons below the model.'},
 tasks:[
 {n:'Make the picture brighter or darker with gain',say:'raise gain, lower gain, less gain, more gain, iso, too dark, noisy, versterking',steps:['Press ISO/GAIN if automatic gain is on, to turn it off.','Set the ISO/GAIN switch to H, M or L.','You choose the value of H, M and L in the menu.'],c:['gain','gainsw'],go:'act:gain',p:33},
 {n:'Let the camcorder set the gain',say:'automatic gain, agc, auto iso, agc limit',steps:['Press ISO/GAIN to turn AGC on.','AGC Limit in the menu sets how high it may go.'],c:['gain'],go:G('Auto Exposure','AGC'),p:[33,52]},
 {n:'Darken a bright scene with a fixed ND filter',say:'too bright, overexposed, neutral density, te licht',steps:['Set the PRESET/VARIABLE switch to PRESET.','Turn the ND FILTER dial from CLEAR to 1, 2 or 3.','You choose the strength of 1, 2 and 3 in the menu.'],c:['ndmode','nd'],go:'act:nd',p:[34,51]},
 {n:'Darken the picture in tiny steps with the variable ND filter',say:'variable nd, electronic nd, vario nd, depth of field, stepless, grijsfilter',steps:['Turn full auto off.','Set the PRESET/VARIABLE switch to VARIABLE.','Turn the ND FILTER dial to 1, 2 or 3. All three do the same now.','Set the ND/IRIS switch to ND.','Turn the ND/IRIS dial. If nothing changes, set Auto ND Filter to Off.'],c:['ndmode','nd','ndiris','irisdial'],go:'act:ndmode',p:34},
 {n:'Keep the brightness the same with automatic ND',say:'auto nd, exposure changes, walking outside, automatic exposure with nd',steps:['Set the PRESET/VARIABLE switch to VARIABLE.','Turn the ND FILTER dial to 1, 2 or 3.','Set Auto ND Filter to On in the menu.'],c:['ndmode','nd'],go:G('Auto Exposure','Auto ND Filter'),p:34},
 {n:'Set the white balance with a white card',say:'awb, colours look wrong, colour temperature, witbalans',steps:['If ATW is on, press WHT BAL to turn it off.','Set the WHT BAL switch to A or B.','Fill the picture with white paper in the same light as your subject.','Set the brightness with the iris.','Press WB SET. This does not work in Cine EI mode.'],c:['wb','wbsw','wbset'],go:'act:wbset',p:[34,35]},
 {n:'Let the white balance follow the light',say:'automatic white balance, atw, auto wb',steps:['Press WHT BAL to turn ATW on.','ATW does not work in Cine EI mode.'],c:['wb'],go:'act:atw',p:34},
 {n:'Set the iris by hand',say:'aperture, depth of field, diafragma',steps:['Press IRIS to turn automatic iris off.','Set the ND/IRIS switch to IRIS.','Turn the ND/IRIS dial.'],c:['iris','ndiris','irisdial'],go:'act:iris',p:33},
 {n:'Change the shutter speed',say:'motion blur, flicker, banding, shutter angle, sluitertijd',steps:['Press SHUTTER to see the values.','Turn the SEL/SET dial to a value and press it.'],c:['shutter','selset'],go:G('Shutter'),p:[33,53]},
 {n:'Focus by hand',say:'manual focus, blurry, not sharp, scherpstellen',steps:['Set the FOCUS switch to MAN.','Turn the focus ring on the lens.','Press PEAKING on the viewfinder to mark sharp edges, or ASSIGN 4 on the grip to enlarge the picture.'],c:['focussw','peaking'],go:G('Peaking'),p:[31,38]},
 {n:'Change the lens',say:'lens lock, remove lens, attach lens, lens stuck, objectief wisselen',steps:['Turn the camcorder off.','Release the lens lock ring stopper.','Turn the lens lock ring clockwise and pull the lens straight out while you hold it.','Line up the white marks and put the new lens in.','Turn the lens lock ring counterclockwise until the lens is fixed.'],c:['stopper','lockring','mount'],p:[17,18]},
 {n:'Record in slow motion',say:'slow motion, high frame rate, s&q, 180 frames, vertraagd',steps:['Set the frame rate under S&Q Motion.','Press ASSIGN 1 to turn it on.','Press START/STOP. No sound is recorded.'],c:['asg1','rec'],go:G('S&Q Motion','Frame Rate'),p:36},
 {n:'Set the sound level by hand',say:'audio too loud, too quiet, volume, geluid',steps:['Set the CH1 or CH2 LEVEL CONTROL switch to MAN.','Turn its INPUT LEVEL dial while you record or stand by.'],c:['ch1am','lvl1','ch2am','lvl2'],go:'act:audio',p:35},
 {n:'Connect a microphone that needs 48 V',say:'phantom power, xlr mic, fantoomvoeding',steps:['Plug the microphone into INPUT1.','Set the INPUT1 switch to MIC+48V.','Set CH1 Input Select in the Audio menu to INPUT1.'],c:['input1','in1sw'],go:G('Audio Input','CH1 Input Select'),p:35},
 {n:'Send the picture to a monitor',say:'sdi out, hdmi out, external monitor, no picture on tv',steps:['Connect the monitor to SDI OUT 1, SDI OUT 2 or HDMI OUT.','Turn that output on under Output On/Off.','Choose the signal under Output Format.'],c:['sdi1','sdi2','hdmi'],go:G('Output On/Off'),p:76},
 {n:'Turn off all automatic settings',say:'full auto off, manual mode, settings change by themselves, handmatig',steps:['Press FULL AUTO so its light goes off.','Now set iris, gain, shutter and white balance one by one.'],c:['full'],go:'act:full',p:30},
 {n:'Unlock the buttons',say:'buttons do nothing, locked, hold, knoppen werken niet',steps:['Check the HOLD switch on the upper edge of the control side.','Set it back so that it no longer locks the controls.'],c:['hold'],go:G('HOLD Switch Setting'),p:[6,72]},
 {n:'Move the shoulder pad',say:'balance, shoulder rest, uncomfortable, schouder',steps:['Loosen the shoulder pad screw on the underside.','Slide the pad forward or backward.','Tighten the screw well.'],c:['pad','padscrew'],p:19},
 {n:'Format a card',say:'erase card, empty card, wipe, kaart wissen',steps:['Open Format Media in the Media menu.','Choose Media(A), Media(B) or SD Card.','Choose Execute twice. This erases everything on the card.'],c:['menu','xqdA','xqdB','sdslot'],go:G('Format Media'),p:[23,25,67]}],
 menus:{frame:'menu.html',title:'Viewfinder and menus',intro:'A working copy of the viewfinder and the menus, so you can practise before you touch a real one. It has all 94 pages of the menu with their choices, and the factory values where Sony gives them.',tabs},
 modelNote:'Drawn from the dimension drawing on page 101, which shows the side and the top to scale. The lens mount comes from Sony\'s straight front picture. No maker logos are shown. The viewfinder is on a movable arm, so its place here is one of many.',
 unsure:['The depth of parts on the connector side and in the battery bay. The manual shows them only at an angle, so they can be a few millimetres off.','The rear and the connector side have the shape of the first PXW-FS7, which matches the drawings on pages 4 and 7. Small differences are possible.','The card bay. The order of the slots, lights and the USB connector follows page 7, but the angle and depth of the panels are estimated.','The size of the viewfinder, its arm and the clamp levers. They are scaled from the 3.5 inch screen, the drawings on page 15 and Sony\'s pictures.','The width of the shoulder pad and the place of its slots, estimated from the drawing on page 19.','The hidden sides of the ND FILTER dial. Only CLEAR is visible in Sony\'s pictures, so the places of 1, 2 and 3 are estimated.','The REMOTE connector. The manual points at the underside of the block but does not draw it.','The caps on the inputs and outputs, which hang on straps, are left out. The contacts inside the connectors are not exact.'],
 gaps:['The grip remote control, the eyepiece, the viewfinder hood and the infrared remote control are supplied but not on the model. The manual draws them without sizes. They are listed under "Grip, eyepiece, remote, extension".','The optional XDCA-FS7 extension unit is listed there too. Settings for recording RAW with it are not in the practice copy.','The manual does not draw the setup menu itself. The simulator shows it as a plain list with the names and choices from the manual. The shooting, status, thumbnail and playback screens follow the drawings in the manual.','Where the manual gives no factory value or step size, the simulator leaves it out. The real variable ND filter has no steps. The practice copy moves in fixed steps.','Two choices in the PAL table on page 70 (XAVC-L 1920x1080 and MPEG 1280x720) seem to be misprinted as 50P 25. The practice copy shows them as 25P 50, in line with pages 36 and 84.','Later software can add functions that are not in this manual.'],
 sources:[['Sony product picture, three-quarter front (hosted by Adorama)','https://www.adorama.com/images/Large/sopxwfs7m2.jpg'],['Sony product picture (Sony Japan)','https://www.sony.jp/products/picture/PXW-FS7M2.jpg'],['Sony product picture, straight front (Sony Japan)','https://www.sony.jp/products/picture/PXW-FS7M2_005.jpg']].map(([n,url])=>({n,url}))});
}

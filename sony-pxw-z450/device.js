/* Sony PXW-Z450. Source: Operating Instructions 4-693-039-12 (1), software version 2.0, 2016. The body has the shape of the PXW-X400, so the model comes from there. The rear is wider. Printed page = PDF page. */
{
/* link to a menu setting by its names, so it keeps working when menus.js is made again */
const G=(t,n)=>{for(const m in MENU)for(const p of MENU[m])if(p.t==t)return t+'|'+Math.max(0,p.i.findIndex(i=>i.n==n));throw Error('No menu page '+t)};
const ASG='Choose its job under Operation > Assignable Switch. It does nothing until you do.';
const controls=[
/* lens and front */
{id:'rec',n:'REC START button',label:'REC START',g:'front',what:'Starts recording. Press it again to stop.',use:'The VTR button on the lens does the same.',p:4,k:'record',try:[['Press it','rec']]},
{id:'shutter',n:'SHUTTER switch',label:'OFF / ON / SELECT',g:'front',what:'Turns the electronic shutter on and steps through the speeds.',pos:[['OFF','No electronic shutter'],['ON','Shutter on'],['SELECT','Push to step to the next speed or mode']],use:'The new setting shows in the viewfinder for about three seconds. Push SELECT again in that time to go on. ECS mode removes stripes when you film a screen. Flash Band Reduce does not work while the switch is ON.',warn:'With auto iris, a faster shutter opens the iris more, so less of the picture is in focus.',p:[4,39],go:G('Shutter','Mode'),try:[['Step the shutter','sel']]},
{id:'filter',n:'FILTER knob',g:'front',what:'Puts one of four built-in filters behind the lens, to darken bright scenes.',pos:[['1','Clear'],['2','1/4 ND'],['3','1/16 ND'],['4','1/64 ND']],use:'Choose the filter before you set white balance. The table on the left side of the camcorder lists the positions.',p:[4,5,37],k:'nd neutral density',try:[['Turn the knob','filter']],go:G('White Setting','Filter White Memory')},
{id:'menuknob',n:'MENU knob',g:'front',what:'Moves through the menus in the viewfinder.',pos:[['Turn','Moves to the next item, or changes a value'],['Push','Opens or confirms the item']],p:[5,85],try:[['Open the menu','open']]},
{id:'awb',n:'AUTO W/B BAL switch',label:'WHITE / BLACK',g:'front',what:'Sets white or black balance automatically.',pos:[['WHITE','Sets white balance and stores it in memory A or B'],['BLACK','Sets black level and black balance']],use:'Set OUTPUT/DCC to CAM and WHITE BAL to A or B first. With WHITE BAL at PRST, the WHITE side does nothing. Push the switch again while it is working to cancel.',warn:'Black balance is not possible while you record.',p:[5,37],k:'white balance black balance',try:[['Try white balance','awb'],['Try black balance','abb']]},
{id:'miclevel',n:'MIC LEVEL knob',label:'MIC LEVEL',g:'front',what:'Sets the recording level of the microphone on the MIC IN connector.',use:'Set AUDIO SELECT to MANUAL for the channel. The Audio menu page chooses which knob controls which channel.',warn:'If the menu links this knob to the side LEVEL knobs, no sound is recorded when either one is at 0.',p:[5,41],go:G('Audio','MIC CH1 Level')},
{id:'mount',n:'Lens mount',g:'front',what:'Where the lens attaches. Line up the pin on the lens with the slot at the top of the mount.',spec:[['Type','Special bayonet mount']],use:'Check the back focus once after you fit or change a lens.',p:[4,24]},
{id:'lenslever',n:'Lens locking lever',g:'front',what:'Locks the lens in the mount.',pos:[['Push up','Frees the lens or the cap'],['Push down','Locks the lens']],warn:'A lens that is not firmly locked can fall off while you film.',p:[4,24]},
{id:'mountrubber',n:'Lens mount securing rubber',g:'front',what:'Keeps the locked lens mount from coming loose. After you lock the lens, pull it over the lower of the two projections.',p:[4,24]},
{id:'cap',n:'Lens mount cap',g:'front',what:'Keeps dust out when no lens is fitted. Push the locking lever up to take it off.',p:4},
{id:'lensclamp',n:'Lens cable clamp',g:'front',what:'Holds the lens cable.',p:[4,24]},
{id:'lensconn',n:'LENS connector',label:'LENS',g:'front',what:'Takes the lens cable, so the camcorder can control the lens.',spec:[['Connector','12-pin']],warn:'Turn the camcorder off before you connect or disconnect the cable.',p:[4,24]},
{id:'micin',n:'MIC IN connector',g:'front',what:'Input for a stereo microphone at the front.',spec:[['Connector','XLR 5-pin, female'],['Power','+48 V is always supplied']],use:'Set the AUDIO IN switch of the channel to FRONT to record it.',p:[4,25],k:'phantom microphone'},
/* handle, viewfinder */
{id:'shoe',n:'Accessory shoe',g:'top',what:'Holds a video light or another accessory with a 1/4-inch screw.',use:'A cold shoe kit is supplied if you need a slide-in shoe.',p:[4,26]},
{id:'asg45',n:'ASSIGNABLE 4 and 5 switches',g:'top',what:'Two buttons on the handle that do whatever you choose, such as zooming a serial lens.',use:ASG,p:[10,112,113],go:G('Assignable Switch','<4>')},
{id:'gps',n:'GPS module',g:'top',what:'The satellite receiver that adds the location to your recordings sits inside this part of the handle.',warn:'Do not hold the handle here while you use GPS.',p:[10,56],go:G('GPS')},
{id:'tally',n:'TALLY indicator',g:'top',what:'Lights red while you record. It flashes together with the WARNING indicator when something is wrong.',use:'There is one at the rear of the handle and a small one below the rear connectors. The TALLY switch must be ON.',p:[11,132],k:'red light record lamp'},
{id:'tallysw',n:'TALLY switch',g:'top',what:'Lets the red rear light work, or keeps it dark.',pos:[['ON','The light works'],['OFF','The light stays off']],p:11},
{id:'strap',n:'Shoulder strap fittings',g:'top',what:'Clip one end of the shoulder strap to each fitting. There is one on each side of the handle.',p:[4,26]},
{id:'vfshoe',n:'Viewfinder attachment shoe',g:'top',what:'The viewfinder slides onto this shoe. The viewfinder is sold separately.',use:'Pull up the stopper on the viewfinder when you take it off.',warn:'Never leave the eyepiece facing the sun. Focused sunlight can start a fire.',p:[4,21]},
{id:'vfring',n:'Viewfinder left-right ring',g:'top',what:'Loosen it to slide the viewfinder left or right, then tighten it.',p:[4,21]},
{id:'vflever',n:'Viewfinder front-back lever',g:'top',what:'Loosen this lever and the knob on the other side to move the viewfinder forward or back.',p:4},
{id:'vfknob',n:'Viewfinder front-back knob',g:'top',what:'Works together with the lever on the other side. Loosen both to move the viewfinder forward or back.',p:[4,21]},
{id:'vfconn',n:'VF connector, 20-pin round',label:'VF',g:'top',what:'Takes the cable of a Sony HDVF series viewfinder.',spec:[['Connector','20-pin, round'],['For','HDVF series viewfinders, analogue']],warn:'Never connect viewfinders to both VF connectors at once.',p:4},
{id:'vfdig',n:'VF connector, 26-pin rectangular',label:'VF',g:'top',what:'Takes the cable of the CBK-VF02 viewfinder.',spec:[['Connector','26-pin, rectangular'],['For','CBK-VF02 HD viewfinder, digital']],warn:'Turn the camcorder off before you connect the viewfinder. Never use both VF connectors at once.',p:[4,21]},
{id:'lightsw',n:'LIGHT switch',g:'top',what:'Chooses how a video light on the LIGHT connector turns on.',pos:[['AUTO','The light follows recording, if its own switch is on'],['MANUAL','You use the switch on the light itself']],warn:'With Picture Cache Rec, the light cannot come on before you start recording.',p:[3,26]},
{id:'lightconn',n:'LIGHT connector',g:'top',what:'Powers a 12 V video light.',spec:[['Connector','2-pin, female'],['Output','12 V']],warn:'Use a light of less than 50 W.',p:[4,26]},
{id:'mich',n:'Microphone holder and guard points',g:'top',what:'Screw points for an optional CAC-12 microphone holder and for the supplied guard of the wireless module.',p:[4,25,58]},
{id:'wrslot',n:'Wireless receiver slot',g:'top',what:'A slot under this cover takes a Sony wireless microphone receiver.',spec:[['Digital','DWR-S02D'],['UHF','WRR-855S or URX-S03D']],warn:'Turn the camcorder off before you fit the receiver.',p:[4,25],go:G('WRR Setting')},
/* operator side */
{id:'asg13',n:'ASSIGN. 1 and 3 switches',label:'ASSIGN. 1 / ASSIGN. 3',g:'side',what:'Two buttons that do whatever you choose. A light shows whether a function is assigned.',use:ASG,p:[6,112,113],go:G('Assignable Switch','<1>')},
{id:'asg2',n:'ASSIGN. 2 switch',label:'ASSIGN. 2',g:'side',what:'A slide switch for one of your chosen functions, such as zebra or all markers.',use:ASG,warn:'After you assign a function, move the switch once, or turn the camcorder off and on. Until then its position may not match what the camcorder does.',p:[6,112],go:G('Assignable Switch','<2>')},
{id:'asg0',n:'ASSIGN. 0 switch',label:'ASSIGN. 0',g:'side',what:'A spring-back switch for one of your chosen functions. Each push turns it on or off.',use:ASG,p:[6,112],go:G('Assignable Switch','<0>')},
{id:'online',n:'ONLINE button',label:'ONLINE',g:'side',what:'An assignable button. The manual lists Network Client Mode as its factory setting, and describes the job as sending proxy clips by itself.',pos:[['For network client mode or streaming','Hold until orange, then press again. The light turns blue'],['To stop those two','Hold until the light goes out']],use:'You choose the job of this button in the menu.',p:[6,112,113],k:'streaming network',go:G('Assignable Switch','Online')},
{id:'alarm',n:'ALARM knob',label:'ALARM',g:'side',what:'Volume of the warning tone, in the speaker or earphones.',warn:'At the lowest position you do not hear warnings, unless you change Min Alarm Volume in the menu.',p:[6,132],go:G('Audio','Min Alarm Volume')},
{id:'monitor',n:'MONITOR knob',label:'MONITOR',g:'side',what:'Volume of the sound in the built-in speaker or earphones. It does not change the warning tone or the recording.',p:6},
{id:'monsw',n:'MONITOR switches',g:'side',what:'Two switches that together choose what you hear in the speaker or earphones.',pos:[['Lower switch CH-1/2 or CH-3/4','Chooses the pair of channels'],['Upper switch CH-1/CH-3','The first channel of the pair'],['Upper switch MIX','Both channels, in stereo on headphones'],['Upper switch CH-2/CH-4','The second channel of the pair']],use:'For stereo, set Headphone Out to Stereo in the menu. These switches also choose the sound on AUDIO OUT.',p:[6,11],go:G('Audio','Headphone Out')},
{id:'gain',n:'GAIN switch',label:'GAIN',g:'side',what:'Brightens the picture electronically when there is too little light.',pos:[['L','0 dB'],['M','6 dB'],['H','12 dB']],use:'These are the factory values. You can change them in the menu.',p:[6,93],go:G('Gain Switch','Gain<L>'),try:[['Move the switch','gain']]},
{id:'output',n:'OUTPUT/DCC switch',label:'OUTPUT / DCC',g:'side',what:'Chooses colour bars or the camera picture, and turns DCC on or off. DCC keeps detail in very bright backgrounds.',pos:[['BARS','Colour bars'],['CAM, DCC OFF','Camera picture'],['CAM, DCC ON','Camera picture with DCC']],use:'DCC helps when a person stands in the shade on a sunny day, or in front of a window.',p:6,k:'color bars dynamic contrast knee',try:[['Bars on or off','bars']],go:G('DCC Adjust')},
{id:'whitebal',n:'WHITE BAL switch',label:'WHITE BAL',g:'side',what:'Chooses the white balance the camcorder uses.',pos:[['PRST','The preset, 3200K from the factory'],['A','Memory A'],['B','Memory B, or automatic tracing (ATW) if you choose that in the menu']],use:'No time to balance? Use PRST. ',p:[6,37],go:G('White Setting','White Switch<B>'),try:[['Move the switch','wbal']]},
{id:'power',n:'POWER switch',g:'side',what:'Turns the camcorder on (I) or off.',warn:'Before you turn it off, check that no ACCESS light is orange or blue. You could lose the recording.',p:[3,27]},
{id:'speaker',n:'Built-in speaker',g:'side',what:'Plays the live sound while you record, the recorded sound during playback, and warning tones.',use:'It goes silent when you plug in earphones.',p:7},
/* lcd */
{id:'lcd',n:'LCD monitor',g:'lcd',what:'Shows the picture, or a status page with time, sound levels, battery and card space.',use:'Swing the screen out and tilt it to the angle you need.',p:[7,13]},
{id:'dispsel',n:'DISP SEL/EXPAND button',label:'DISP SEL / EXPAND',g:'lcd',what:'Changes what the screen shows. Each press goes to the next.',pos:[['CHAR','Picture with text'],['MONI','Picture only'],['STATUS','Counters, sound levels and warnings, no picture']],use:'Sony planned the EXPAND function for a later upgrade.',p:8},
{id:'hold',n:'HOLD button',label:'HOLD',g:'lcd',what:'Freezes the time shown on the screen. The timecode itself keeps running.',use:'Press again to release it. On a thumbnail page it goes back to the previous page.',p:8},
{id:'reset',n:'RESET/RETURN button',label:'RESET / RETURN',g:'lcd',what:'Sets the counter, the timecode or the user bits back to zero.',use:'For the counter, set DISPLAY to COUNTER. For timecode or user bits, set DISPLAY to TC or U-BIT, PRESET/REGEN/CLOCK to PRESET and F-RUN/SET/R-RUN to SET. On a thumbnail page it goes back one page.',p:8},
{id:'display',n:'DISPLAY switch',label:'DISPLAY',g:'lcd',what:'Chooses which time the screen shows.',pos:[['COUNTER','Recording or playback time'],['TC','Timecode'],['U-BIT','User bits']],p:8},
{id:'bright',n:'BRIGHT button',label:'BRIGHT',g:'lcd',what:'Changes the brightness of the screen.',pos:[['H','High, for outdoors in daylight'],['M','Between H and L'],['L','Low, for indoors or at night'],['OFF','Screen off']],p:8},
{id:'warning',n:'WARNING indicator',label:'WARNING',g:'lcd',what:'Lights or flashes when something is wrong.',use:'The viewfinder shows the message. The Warnings tab below explains each one.',p:[7,132]},
{id:'access',n:'ACCESS indicator',label:'ACCESS',g:'lcd',what:'Lights blue while the camcorder writes to or reads from a card.',warn:'Do not remove the battery or a card while it is lit.',p:[7,20]},
/* menu controls */
{id:'menucover',n:'Switch cover',g:'menu',what:'Covers the menu switches and the card slot for settings. You can still reach the STATUS and ON/SEL positions with the cover closed.',warn:'Closing the cover does not close the menu.',p:6},
{id:'menuon',n:'MENU ON/OFF switch',label:'MENU ON/OFF',g:'menu',what:'Shows or hides the menu in the viewfinder. Push it down once for each change.',use:'The MENU button with the thumbnail buttons does the same.',p:[6,85],try:[['Push it','menu']]},
{id:'menucancel',n:'MENU CANCEL/PRST/ESCAPE switch',label:'CANCEL/PRST / ESCAPE',g:'menu',what:'Goes back in the menu, cancels a change, or shows the status pages.',pos:[['CANCEL/PRST in a menu','Asks to undo your change, or to return the item to its first value. Push again to do it'],['ESCAPE in a menu','One level back'],['CANCEL/PRST without a menu','Next status page'],['ESCAPE without a menu','Closes the status page']],p:[6,7,13],try:[['Show a status page','status']]},
{id:'utilsd',n:'UTILITY SD card slot',label:'UTILITY SD',g:'menu',what:'Takes an SD card for saving and loading camcorder settings.',p:[7,29],go:G('All File')},
{id:'utilacc',n:'UTILITY SD access indicator',g:'menu',what:'Lights orange while the settings card is in use.',warn:'Leave the card in while it is lit.',p:7},
{id:'menubtn',n:'MENU button',label:'MENU',g:'menu',what:'Shows or hides the menu, like the MENU ON/OFF switch.',p:[9,85],try:[['Press it','menu']]},
{id:'arrows',n:'Arrow buttons',g:'menu',what:'Move through thumbnails and menus, and change the digits when you set timecode or user bits.',p:[9,43]},
{id:'setbtn',n:'SET button',label:'SET',g:'menu',what:'Selects a menu item or confirms a change.',p:9},
/* playback */
{id:'thumb',n:'THUMBNAIL button',label:'THUMBNAIL',g:'play',what:'Shows your clips as small pictures. Press again to go back.',use:'The small light beside it is on while thumbnails are shown.',p:[9,77]},
{id:'essence',n:'ESSENCE MARK button',label:'ESSENCE MARK',g:'play',what:'Shows only the marked frames of the chosen clip, such as Rec Start, Shot Mark 1 or Shot Mark 2.',use:'Press it while thumbnails are shown, then choose the kind of mark.',p:9},
{id:'shift',n:'SHIFT button',label:'SHIFT',g:'play',what:'Works together with other buttons.',p:9},
{id:'frev',n:'F REV button',label:'F REV',g:'play',what:'Fast playback backwards. Each press goes to the next speed: 4, 15, then 24 times.',p:[7,8],k:'rewind'},
{id:'play',n:'PLAY/PAUSE button',label:'PLAY/PAUSE',g:'play',what:'Plays the clip. Press again to pause; the light then flashes.',p:8},
{id:'ffwd',n:'F FWD button',label:'F FWD',g:'play',what:'Fast playback forwards. Each press goes to the next speed: 4, 15, then 24 times.',p:8},
{id:'prev',n:'PREV button',label:'PREV',g:'play',what:'Jumps to the start of this clip. Press twice quickly for the clip before it.',use:'Press it together with F REV to go to the first clip on the card.',p:8},
{id:'stop',n:'STOP button',label:'STOP',g:'play',what:'Stops playback.',p:8},
{id:'next',n:'NEXT button',label:'NEXT',g:'play',what:'Jumps to the start of the next clip.',use:'Press it together with F FWD to go to the end of the last clip.',p:8},
/* timecode and audio */
{id:'frun',n:'F-RUN/SET/R-RUN switch',label:'R-RUN / SET / F-RUN',g:'audio',what:'Chooses when the timecode runs.',pos:[['F-RUN','It always runs. Use this to match other equipment'],['SET','Stops it so you can set timecode or user bits'],['R-RUN','It runs only while you record, so clips follow on']],p:[9,43],k:'time code'},
{id:'regen',n:'PRESET/REGEN/CLOCK switch',label:'PRESET / REGEN / CLOCK',g:'audio',what:'Chooses which timecode is recorded.',pos:[['PRESET','A new timecode that you set'],['REGEN','Continues from the timecode on the card'],['CLOCK','The time of the built-in clock']],p:[9,43],k:'time code',go:G('Time Code')},
{id:'level12',n:'LEVEL CH1 and CH2 knobs',label:'LEVEL',g:'audio',what:'Recording level of channels 1 and 2, when AUDIO SELECT is at MANUAL.',use:'Aim for about -20 dB on the meter. If the meter reaches 0 dB, the sound is too loud.',p:[9,41]},
{id:'level34',n:'LEVEL CH3 and CH4 knobs',label:'LEVEL',g:'audio',what:'Recording level of channels 3 and 4, when AUDIO SELECT CH 3-4 is at MANUAL.',p:9},
{id:'sel12',n:'AUDIO SELECT CH1 and CH2 switches',label:'AUDIO SELECT  AUTO / MANUAL',g:'audio',what:'Choose who sets the recording level of channels 1 and 2.',pos:[['AUTO','The camcorder'],['MANUAL','You, with the LEVEL knobs']],warn:'Digital (AES/EBU) sound is never adjusted automatically.',p:[9,41]},
{id:'sel34',n:'AUDIO SELECT CH 3-4 switch',label:'CH 3-4  AUTO / MANUAL',g:'audio',what:'Chooses who sets the recording level of channels 3 and 4.',pos:[['AUTO','The camcorder'],['MANUAL','You, with the LEVEL knobs']],p:9},
{id:'audioin',n:'AUDIO IN CH1 to CH4 switches',label:'AUDIO IN  FRONT / REAR / WIRELESS',g:'audio',what:'Choose what each channel records.',pos:[['FRONT','The microphone on MIC IN'],['REAR','The AUDIO IN connectors at the rear'],['WIRELESS','A wireless receiver in the slot']],p:[9,41]},
/* cards */
{id:'sxs',n:'SxS memory card slots A and B',g:'cards',what:'Take the cards you record on. When one card is full, recording goes on to the other.',spec:[['Cards','SxS PRO+, SxS PRO or SxS-1'],['With an adaptor','XQD with the QDA-EX1, SDXC with the MEAD-SD02'],['For XAVC-I 4K','Use SxS PRO+ cards'],['Most clips','About 600 on one card']],use:'Slide the cover to open it. SDXC cards cannot record 3840×2160P. To eject a card, press EJECT once to release the button, then again.',p:[10,27,28,30],go:G('Format Media')},
{id:'sxsled',n:'Card ACCESS indicators',g:'cards',what:'Show the state of each card slot.',pos:[['Orange','Reading or writing'],['Green','Ready'],['Off','No card, a card that cannot be used, or the other slot is selected']],warn:'Never remove a card or turn off the power while a light is orange.',p:27},
{id:'proxysd',n:'PROXY SD card slot',g:'cards',what:'Takes an SD card for small proxy copies of your recordings.',p:[10,52],go:G('XAVC Proxy Rec Mode','Setting')},
{id:'slotsel',n:'SLOT SELECT button',label:'SLOT SELECT',g:'right',what:'Chooses which of the two cards you use.',warn:'It does not work during playback.',p:[27,28]},
/* right side */
{id:'nfc',n:'NFC mark',g:'right',what:'Marks the built-in NFC antenna. Hold a phone or tablet with NFC here to connect it to the camcorder.',use:'Turn on Wi-Fi access point mode first, then run NFC in the Network menu or hold a button with the NFC function for three seconds. The Content Browser Mobile app then opens on the phone.',go:G('Network','NFC'),k:'phone tablet one touch',p:[10,59,60]},
{id:'wifiusb',n:'USB wireless LAN connector',g:'right',what:'Takes the supplied IFU-WLM3 wireless module, the optional CBK-WA02, or a modem with the optional CBK-NA1 kit.',p:[10,58,62],k:'wifi wlan'},
{id:'extusb',n:'External device connector',g:'right',what:'Takes a USB drive, so you can copy clips from the SxS cards without a computer.',spec:[['Sony drives','PSZ-HA50 or PSZ-SA25'],['Also','A USB hard disk or flash drive']],use:'Open Operation > USB to choose a folder and copy.',warn:'Do not connect a USB hub. You cannot record while the drive has power from this connector.',p:[10,125,126],k:'usb hard disk ssd backup',go:G('USB','Copy to USB')},
{id:'pcusb',n:'PC connector',g:'right',what:'Connects the camcorder to a computer. Each card then appears as a drive.',p:10,k:'usb'},
{id:'lan',n:'Network connector',g:'right',what:'Takes a LAN cable for a wired network.',warn:'Use a shielded cable.',p:[10,62],k:'ethernet rj45',go:G('Network')},
{id:'hdmi',n:'HDMI connector',label:'HDMI',g:'right',what:'Sends picture and sound to a monitor or recorder, in HD or SD.',use:'Choose the format on the Input/Output page.',warn:'HDMI cannot send 4K (QFHD). The signals you can send depend on the recording format. See the tables on pages 34 to 36.',p:[10,34],go:G('Input/Output','HDMI Output')},
{id:'genlock',n:'GENLOCK IN connector',label:'GENLOCK IN',g:'right',what:'Takes a reference signal to run in step with other equipment.',spec:[['Connector','BNC'],['59.94 and 29.97','1080/59.94i or 480/59.94i'],['50 and 25','1080/50i or 576/50i'],['23.98','1080/23.98PsF']],p:10,go:G('Genlock')},
{id:'tcin',n:'TC IN connector',label:'TC IN',g:'right',what:'Takes timecode from other equipment.',spec:[['Connector','BNC']],p:[10,43]},
{id:'vidout',n:'VIDEO OUT connector',label:'VIDEO OUT',g:'right',what:'Sends the picture to a monitor.',spec:[['Connector','BNC'],['Signal','HD Y, HD sync or composite, depending on the recording format']],p:[10,32,33],go:G('Input/Output','Video Out Super')},
{id:'tcout',n:'TC OUT connector',label:'TC OUT',g:'right',what:'Sends the timecode to another camcorder or recorder.',spec:[['Connector','BNC']],p:[10,43]},
{id:'pad',n:'Shoulder pad',g:'right',what:'Slides up to 40 mm so you can balance the camcorder on your shoulder.',use:'Raise the lever in the middle of the pad, slide it, then push the lever down.',p:[4,26]},
{id:'tripod',n:'Tripod mount',g:'right',what:'Fits the optional VCT-14 or VCT-U14 tripod adaptor.',warn:'After it clicks in, move the camcorder back and forth to check that it is locked.',p:[4,26]},
/* rear */
{id:'battery',n:'Battery attachment shoe',g:'rear',what:'Slide a battery pack down into this shoe until it locks. An AC adaptor fits here too.',spec:[['Battery','BP-FLX75, about 150 minutes'],['Mains power','AC-DN2B or AC-DN10']],warn:'Turn the camcorder off before you change the battery.',p:[3,20]},
{id:'adaptor',n:'Camera adaptor connector',g:'rear',what:'Take off this cover to connect a CA-TX70 or CA-FB70 camera adaptor.',warn:'The camcorder cannot show the return picture of the adaptor.',p:3},
{id:'earphone',n:'EARPHONE jack',g:'rear',what:'Takes earphones for the live sound, playback and warning tones.',spec:[['Connector','Stereo mini jack']],warn:'Use a mono (2-pole) or stereo (3-pole) plug. Others may damage the camcorder.',p:11,go:G('Audio','Headphone Out')},
{id:'dcout',n:'DC OUT 12V connector',label:'12V 1.8A',g:'rear',what:'Powers an optional wireless receiver or the HDVF-L750 viewfinder.',spec:[['Connector','4-pin, female'],['Output','12 V, up to 1.8 A'],['Receivers','WRR-855S, 860C, 861 or 862']],warn:'Do not connect other equipment.',p:3},
{id:'dcin',n:'DC IN connector',g:'rear',what:'Takes external DC power.',spec:[['Connector','XLR 4-pin, male']],p:[3,132]},
{id:'sdiout',n:'SDI OUT 1 and 2 connectors',label:'SDI OUT 1 / 2',g:'rear',what:'Send picture and sound over a cable, as 3G, HD or SD SDI. Together they can carry 4K up to 29.97P.',spec:[['Connector','BNC'],['One cable','HD or SD'],['4K up to 29.97P','Two cables: 1 and 2, or 3 and 4'],['4K at 50P or 59.94P','Four cables, with the CBKZ-Z450QL licence']],use:'Choose the format under Output Format on the Input/Output page. One menu item switches 1 and 3 on or off, the other 2 and 4.',p:[12,34,35,36],k:'4k quad link dual link uhd qfhd',go:G('Input/Output','SDI Out1/3 Output')},
{id:'sdiout34',n:'SDI OUT 3 and 4 connectors',label:'SDI OUT 3 / 4',g:'rear',what:'Two more SDI outputs. With 1 and 2 they form the four cables for 4K at 50P or 59.94P.',spec:[['Connector','BNC'],['Upgrade for four-cable 4K','CBKZ-Z450QL licence']],use:'In HD or SD, each connector sends the same format on its own cable.',warn:'4K output is not possible during proxy recording or while you use network functions.',p:[12,34,36],k:'4k quad link uhd qfhd',go:G('Input/Output','SDI Out2/4 Output')},
{id:'insel',n:'AUDIO IN selector switches',label:'LINE / AES/EBU / MIC',g:'rear',what:'Tell the camcorder what is on each AUDIO IN connector.',pos:[['LINE','A mixer or other line signal'],['AES/EBU','Digital audio'],['MIC','A microphone']],p:[11,25]},
{id:'phantom',n:'+48V/OFF switches',label:'+48V / OFF',g:'rear',what:'Send 48 V power to a microphone on AUDIO IN.',pos:[['+48V','For a microphone that needs power'],['OFF','For a microphone with a battery, or one that needs none']],p:11,k:'phantom power'},
{id:'audioinx',n:'AUDIO IN CH-1 and CH-2 connectors',label:'AUDIO IN CH1 1/2, CH2 3/4',g:'rear',what:'Take a microphone or other sound equipment.',spec:[['Connector','XLR 3-pin, female']],use:'Set the AUDIO IN switches on the side to REAR to record them.',p:[11,25]},
{id:'audioout',n:'AUDIO OUT connector',label:'AUDIO OUT',g:'rear',what:'Sends out the sound of channels 1 and 2, or 3 and 4. The MONITOR switches choose which.',spec:[['Connector','XLR 5-pin, male']],p:11},
{id:'remote',n:'REMOTE connector',label:'REMOTE',g:'rear',what:'Takes a remote control unit.',spec:[['Connector','8-pin']],warn:'Turn the camcorder off before you connect or disconnect it.',p:11},
{id:'sdiin',n:'SDI IN connector',label:'SDI IN',g:'rear',what:'Takes an HD SDI picture from other equipment, so you can record it.',spec:[['Connector','BNC']],p:11,go:G('Input/Output')},
{id:'botcover',n:'Bottom cover',g:'rear',what:'Protects the plugs at the rear. Loosen its screws to slide it to fit your plugs, then tighten them.',p:11}
];
const how=(n,what,p,x={})=>({n,what,p,...x});
const W=(n,what,p=132)=>({n,what,p});
const tabs=[
{n:'How to',items:[
 how('Open the menu','Push MENU ON/OFF under the switch cover, or press the MENU button with the thumbnail buttons.',[6,9,85],{go:'act:open'}),
 how('Change a setting','Turn the MENU knob to the item and push. Turn to the new value and push again. ESCAPE goes one level back.',[7,85]),
 how('Check the camcorder without a menu','Push CANCEL/PRST. Each push shows the next status page: camera, audio, system, video output, network, buttons, battery and cards.',[13,14,15],{go:'act:status'}),
 how('Format a card','Open Operation > Format Media, choose slot A or B, then Execute. This erases everything on the card. You can format one card while you record on the other, but not start a recording while a card is being formatted.',28,{go:G('Format Media')}),
 how('Choose the recording format','Set Frequency and File System first. They decide which formats you can choose under Rec Format.',89,{go:G('Format','Rec Format')}),
 how('Set black balance','Set OUTPUT/DCC to CAM, push AUTO W/B BAL to BLACK and wait for OK. Do this on first use, after long storage, after a big temperature change, or after you change the gain values.',37,{go:'act:abb'}),
 how('Set white balance','Set GAIN to L, OUTPUT/DCC to CAM and WHITE BAL to A or B. Choose the filter. Fill the middle of the picture with something white in the same light as your subject, set the iris, then push AUTO W/B BAL to WHITE.',37,{go:'act:awb'}),
 how('Set the shutter','Push SHUTTER from ON to SELECT to see the setting. Push SELECT again within about three seconds to go to the next one.',39,{go:'act:sel'}),
 how('Film a computer screen','Step SHUTTER to ECS mode, then turn the MENU knob to the frequency that removes the stripes.',39,{go:'act:sel'}),
 how('Record slow or fast motion','Set Slow & Quick Motion to On under Operation > Rec Function, and choose the frame rate.',[48,91],{go:G('Rec Function','Slow & Quick Motion')}),
 how('Record in 4K','Set File System to exFAT. Choose XAVC-I 3840×2160P or XAVC-L 3840×2160P under Rec Format. For XAVC-I 4K use SxS PRO+ cards.',[27,30,89],{go:G('Format','Rec Format')}),
 how('Record 4K with a small HD copy on one card','Choose a 3840×2160P recording format, then set 4K & HD (Sub) Rec to On. The viewfinder shows /Sub after the format name. SDXC cards cannot be used for this.',50,{go:G('Rec Function','4K & HD (Sub) Rec')}),
 how('Turn the HD copies into normal clips','Put the card with the copies in one slot and another card in the other slot. Choose Thumbnail > Copy Sub Clip > All Clips. You cannot pick them one by one.',[50,51]),
 how('Copy clips to a USB drive','Connect the drive to the external device connector. Open Operation > USB, choose a folder, then choose the card under Copy to USB. Recording is not possible in the meantime.',[125,126],{go:G('USB','Copy to USB')}),
 how('Remove flash bands','Set Operation > Flash Band Reduce to On, with the SHUTTER switch at OFF. The viewfinder shows FBR.',[18,97],{go:G('Flash Band Reduce')}),
 how('Record a proxy copy','Put an SD card in the PROXY SD slot and set Operation > XAVC Proxy Rec Mode > Setting to On. An SxS card must be in too. Wait about 35 seconds after you turn the camcorder on, until the proxy card symbol stops flashing.',52,{go:G('XAVC Proxy Rec Mode','Setting')}),
 how('Set the timecode','Set DISPLAY to TC, PRESET/REGEN/CLOCK to PRESET and F-RUN/SET/R-RUN to SET. Change the flashing digit with the arrow buttons, then switch to F-RUN or R-RUN.',43),
 how('Set the sound level by hand','Set AUDIO SELECT to MANUAL for the channel. Turn its LEVEL knob until normal sound reaches about -20 dB on the meter.',41),
 how('Attach a lens','Push the locking lever up and take off the cap. Line up the pin, insert the lens, and push the lever down while you hold the lens. Fit the rubber, then connect and clamp the cable.',24),
 how('Set the back focus','Fix a test chart about 3 metres in front of the camcorder and light it well. Open the iris. Loosen the screws of the F.f or F.B ring. Zoom in and focus on the chart. Zoom to wide and turn the F.f or F.B ring until it is sharp. Repeat until both are sharp, then tighten the screws.',24,{k:'flange focal length'}),
 how('Repair a card','If a card has an error, the viewfinder asks if you want to restore it. Turn the MENU knob to Execute and push.',28)]},
{n:'Warnings',what:'Messages in the viewfinder. Most also make the WARNING and tally lights flash and sound a tone.',p:132,items:[
 W('E and an error code','Something is wrong in the camcorder and it stops. Turn it off and check the cables, connected equipment and cards. If it returns, contact Sony service.'),
 W('Media Near Full','Card space is getting low. Get another card ready.'),W('Media Full','The card is full, so nothing more is recorded. Change it now.'),
 W('Battery Near End','The battery is getting low.'),W('Battery End','The battery is empty and recording stops.'),W('Temperature High','Turn the camcorder off and let it cool down.'),
 W('Voltage Low','The voltage on DC IN is low. Check the power source.'),W('Insufficient Voltage','The voltage on DC IN is too low to record. Use another power source.',133),
 W('Clips Full','The card holds the largest number of clips it can. Change it now.',133),W('Last Clip Recording','No more clips fit after this one. Get another card ready.',133),W('Clips Near Full','Only a few more clips fit on the card.',133),
 W('Media(Proxy) Full or Clips(Proxy) Full','The proxy SD card has no room. Change it now.',133),W('Battery Error','The camcorder found a fault in the battery. Use another one.',134),W('Backup Battery End','The built-in backup battery is empty and must be replaced.',134),
 W('Unknown Media','The card is partitioned or holds more clips than the camcorder can handle. Use another card.',134),W('Media Error, Needs to be Restored','Take the card out, put it back and let the camcorder repair it.',134),
 W('Media Error, Cannot Record','The card may be damaged. You may still be able to play it, so make a copy and use another card.',134),W('Unsupported File System','The card is not formatted, or uses another file system. Format it in the camcorder or change it.',134),W('Different Media is Inserted','Take the card out and put in a card of the same type as the one before.',134),
 W('NG: Low Light or High Light','White balance failed because the white was too dark or too bright. Change the iris, gain or ND filter and try again.',37),W('NG: Poor White Area','White balance failed because there was too little white in the picture.',38),W('NG: Iris not Closed','Black balance failed because the lens iris did not close. Check the lens cable.',37),
 W('NG: Color Temp. High or Low','White balance failed because the light is too blue or too warm. Change the light and try again.',37),W('NG: Timeout or Out of Range','White balance could not be reached. Try again. If it keeps failing, the camcorder needs an internal check.',[37,38])]},
{n:'Functions for your buttons',what:'What you can give to the assignable buttons. The menu item for each button is Operation > Assignable Switch.',p:[112,113,114],items:[
 how('Lens RET','Plays back the last recording. The RET button on the lens does this from the factory.',[112,113,114],{go:G('Assignable Switch','Lens RET')}),
 how('Rec Review','Plays back the last recording.',[113,114]),how('Rec','Starts and stops recording.',113),how('Turbo Gain','Jumps to the Turbo gain value from the Gain Switch page.',113,{go:G('Gain Switch','Gain <Turbo>')}),how('ATW and ATW Hold','Turns automatic white balance tracing on, or holds its present value.',[112,113]),
 how('Color Temp SW 3200K, 4300K, 5600K, 6300K','Goes straight to that preset white balance.',113),how('Electrical CC and CC5600K','Applies an electronic colour filter. Electrical CC steps through the values you chose in the menu.',113,{go:G('White Filter')}),
 how('Marker and Zebra','Turns all markers, or the zebra pattern, on and off.',[112,113]),how('Focus Magnifier','Enlarges the picture for focusing.',[112,113,114]),how('Manual Focus Assist','Turns the manual focus assist function on and off.',113),how('VF Mode','Changes the viewfinder between black and white and colour.',113),how('Video Signal Monitor','Changes the signal display in the viewfinder.',113),
 how('Lens Info','Shows the depth of field in metres or feet, or turns it off.',113),how('Zoom Tele/Wide and Zoom Wide/Tele','Uses ASSIGNABLE 4 and 5 as zoom buttons, with a serial lens.',113),how('Spotlight and Backlight','Changes how auto iris treats a bright subject or a bright background.',113),
 how('Shot Mark1 and Shot Mark2','Marks this moment in the clip.',[112,113,114]),how('Clip Flag OK, NG and Keep','Adds or removes a mark on the clip.',[112,113,114]),how('Slot Select','Changes to the other card.',113),how('Flash Band Reduce','Turns the correction of flash bands on and off. It does nothing while SHUTTER is ON.',[112,113],{go:G('Flash Band Reduce')}),how('XAVC Proxy Rec Start','Starts and stops a proxy recording by itself.',[52,113,114]),how('NFC','Starts the NFC connection with a phone or tablet. Hold the button for three seconds.',[60,113]),
 how('Picture Cache and Clip Continuous Rec','Turns that recording mode on and off.',[112,113],{go:G('Rec Function')}),
 how('Network Client Mode, Streaming, Auto Upload(Proxy)','Turns that network function on and off.',113),how('Front Mic','Changes the front microphone between stereo and mono.',[112,113]),how('Rec Source','Records the camera picture or the external input. Only on ASSIGN. 2.',112)]},
...Object.entries({Operation:'Shooting settings that do not change the look of the picture.',Paint:'Settings for the look of the picture.',Maintenance:'System, sound, network and upkeep.',File:'Save and load settings.'}).map(([m,w])=>({n:m,what:w,p:85,items:MENU[m].map(g=>({n:g.t,at:m+' menu',what:g.w,p:g.p,go:g.t+'|0',opts:g.i.map(i=>{const o=i.o&&i.o.length>12?i.o.length+' choices'+(i.d>=0?', '+i.o[i.d]+' (factory)':''):optText(i);return i.n+(o?': '+o:'')}).join('. ')}))}))];

/* ---------- model. Scale: 1 unit = 30 mm. Real size 332 x 269 x 150 mm (manual p. 129).
   sx, sy: pixels on Sony's side drawing (p. 129). fz, fy: pixels on Sony's front picture. rx, ry: pixels on Sony's rear picture.
   Side outline and side controls come from the drawing, front and rear from the square-on pictures, right side from the angled picture. ---------- */
const A=Math.PI,sx=q=>((q-259)/3.877-166)/30,sy=q=>((2254-q)/3.7-134)/30,Z=m=>m/30,px=114;
const fz=q=>(q-224)/1.69/30,fy=q=>sy(1884+(q-281)*2.19),rx=q=>(q-231.5)/1.687/30,ry=q=>sy(2265-(436-q)*2.193),mm=m=>m/30;
function build(k){
 const T=k.T,add=k.put,P=k.part,sc=k.scene,M=(c,r,m=.1,o={})=>k.mat(c,{roughness:r,metalness:m,...o});
 const COV=M('#1a1b1d',.6),HMP=M('#232527',.55,.12),BODY=M('#151618',.66),PAN=M('#101113',.72),RUB=M('#141516',.92,0),BLK=M('#08090a',.6),SAT=M('#26282b',.46,.25),SIL=M('#b3b4b0',.32,.85),DSIL=M('#6d7070',.4,.8),LEV=M('#4a4d50',.4,.3),GOLD=M('#d6b257',.3,.9),HOLE=M('#020203',.95,0),WHT=M('#e4e6e4',.6,0),NIC=M('#d9cdbb',.36,.7),ORG=M('#e07a1e',.5,0);
 const rs=(pts,r0=0,C=T.Shape)=>{/* holes run counterclockwise, or their walls face the wrong way */if(C==T.Path&&pts.reduce((v,p,i)=>{const q=pts[(i+1)%pts.length];return v+p[0]*q[1]-q[0]*p[1]},0)<0)pts=[...pts].reverse();const s=new C,n=pts.length,V=i=>new T.Vector2(pts[(i+n)%n][0],pts[(i+n)%n][1]);for(let i=0;i<n;i++){const p=V(i),a=V(i-1),b=V(i+1),r=Math.min(pts[i][2]??r0,p.distanceTo(a)*.48,p.distanceTo(b)*.48),u=p.clone().add(a.clone().sub(p).setLength(r)),v=p.clone().add(b.clone().sub(p).setLength(r));r?0:(u.copy(p),v.copy(p));i?s.lineTo(u.x,u.y):s.moveTo(u.x,u.y);if(r)s.quadraticCurveTo(p.x,p.y,v.x,v.y)}s.closePath();return s};
 const SP=a=>a.map(([x,y,r])=>[sx(x),sy(y),(r||0)/px]),slab=(pts,z0,z1,m,b=.04,hole)=>{const s=rs(SP(pts));if(hole)s.holes.push(rs(SP(hole),0,T.Path));return add(sc,k.ext(s,Z(z1-z0),m,b),0,0,Z(z0))};
 const plane=(o,x,n,par=null)=>{const z=new T.Vector3(...n).normalize(),a=new T.Vector3(...x).normalize(),y=z.clone().cross(a),g=k.group(par,...o);g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(a,y,z));return g};
 const tube=(pts,r,m,c)=>k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)),!!c,'catmullrom',.02),pts.length*4,r,6,!!c),m);
 const scr=(r=.055,m=BLK)=>{const g=new T.Group;g.add(k.cyl(r,.025,m,{seg:20}));add(g,k.box(r*1.1,r*.26,.006,HOLE),0,0,.026);add(g,k.box(r*.26,r*1.1,.006,HOLE),0,0,.026);return g};
 const smooth=(a,b,t)=>{t=Math.min(1,Math.max(0,(t-a)/(b-a)));return t*t*(3-2*t)};
 const lin=(pr,q)=>{if(q<=pr[0][0])return pr[0][1];for(let i=1;i<pr.length;i++)if(q<=pr[i][0]){const[a,b]=[pr[i-1],pr[i]];return a[1]+(b[1]-a[1])*(q-a[0])/(b[0]-a[0])}return pr.at(-1)[1]};
 /* signed distance to a polygon in drawing pixels, positive inside */
 const sd=(p,x,y)=>{let d=1e9,s=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const[ax,ay]=p[j],[bx,by]=p[i],ex=bx-ax,ey=by-ay,t=Math.min(1,Math.max(0,((x-ax)*ex+(y-ay)*ey)/(ex*ex+ey*ey||1)));d=Math.min(d,(x-ax-t*ex)**2+(y-ay-t*ey)**2);if((ay>y)!=(by>y)&&x<(bx-ax)*(y-ay)/(by-ay)+ax)s=!s}return (s?1:-1)*Math.sqrt(d)};
 /* Moulded side cover: outline in drawing pixels, depth from fn(x,y) in mm, edges rolled over. sg 1 = operator's side */
 const cover=(out,fn,zb,sg,m,roll=()=>22,NX=230,NY=150)=>{const xs=out.map(p=>p[0]),x0=Math.min(...xs)+.01,x1=Math.max(...xs)-.01,pos=new Float32Array((NX+1)*(NY+1)*3),idx=[],E=[0,1,3,6,10,15];
  const at=(i,n,a,b)=>{const w=b-a,e=Math.min(15,w/2);return i<6?a+Math.min(E[i],w/2):i>n-6?b-Math.min(E[n-i],w/2):a+e+(w-2*e)*(i-5)/(n-10)};
  for(let i=0;i<=NX;i++){const x=at(i,NX,x0,x1),h=[];for(let v=0,q=out.length-1;v<out.length;q=v++){const[a,b]=[out[q],out[v]];if((a[0]-x)*(b[0]-x)<=0&&a[0]!=b[0])h.push(a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0]))}
   const a=Math.min(...h),b=Math.max(...h);for(let j=0;j<=NY;j++){const y=at(j,NY,a,b),d=Math.max(0,sd(out,x,y)),r=roll(x,y),f=Math.sqrt(1-(1-Math.min(1,d/r))**2),o=(j*(NX+1)+i)*3;pos[o]=sx(x);pos[o+1]=sy(y);pos[o+2]=sg*Z(zb+(fn(x,y)-zb)*f)}}
  const W=NX+1;for(let j=0;j<NY;j++)for(let i=0;i<NX;i++){const a=j*W+i,b=a+1,c=a+W,d=c+1;sg<0?idx.push(a,b,c,b,d,c):idx.push(a,c,b,b,c,d)}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();return add(sc,k.mesh(g,m))};
 const seam=(pts,fn,sg,closed=1,r=.011)=>add(sc,tube(rs(SP(pts)).getPoints(5).slice(0,closed?undefined:-1).map(p=>{const X=(p.x*30+166)*3.877+259,Y=2254-(p.y*30+134)*3.7;return[p.x,p.y,sg*(Z(fn(X,Y))+.002)]}),r,HOLE,closed));
 const lf=k.face(null,'left',0,0,0),rt=k.face(null,'right',0,0,0),top=k.face(null,'top',0,0,0);

 /* ===== body ===== */
 const TOP=[[322,1652],[480,1632],[590,1614],[700,1576],[850,1524],[1000,1486],[1100,1466],[1240,1448],[1395,1442]];
 slab([...TOP,[1426,1482,20],[1455,1700],[1480,1850],[1500,2060],[1500,2108],[1120,2108],[655,2108],[565,2108,30],[525,2165],[502,2222],[330,2222],[322,2205],[318,2040]],-29,46,BODY,.05);slab([...TOP,[1426,1482,20],[1455,1700],[1480,1850],[1500,2060],[1500,2108],[480,2108],[480,2010],[318,2010]],-46,-27,BODY,.05);
 slab([[1110,2085],[1500,2062],[1506,2100],[1506,2264],[1310,2264,20],[1215,2236],[1172,2236,10],[1172,2222]],-52,52,PAN,.04);
 /* left cover: front control panel, bulge with speaker and screen, switch shelf */
 const LO=[[334,1662],[480,1642],[596,1622],[700,1584],[850,1534],[1000,1497],[1100,1478],[1240,1461],[1392,1456],[1424,1486],[1448,1700],[1468,1850],[1480,2080],[1240,2082],[1150,2106],[655,2108],[565,2108],[520,2170],[500,2220],[332,2220],[322,2190],[322,1700]];
 const HUMP=[[600,1600],[700,1560],[1000,1470],[1240,1440],[1450,1440],[1480,1806],[1420,1808],[1290,1808],[1240,1848],[1215,1850],[770,1850],[735,1838],[690,1790]];
 const SH=[[332,1928],[690,1922],[745,1938],[790,1966],[870,1970],[960,2068],[1240,2080],[1150,2106],[655,2108],[500,2220],[332,2220]];
 const LP=[[1640,54],[1900,57],[1928,57],[1950,58],[1992,73],[2008,73],[2030,69],[2090,61],[2130,55],[2170,50],[2230,49]];
 const soft=(pr,y)=>{let t=0;for(let i=-4;i<5;i++)t+=lin(pr,y+i*3);return t/9};
 const zl=(x,y)=>{const base=lin([[1640,54],[1850,58],[1990,60],[2110,58],[2220,49]],y);let z=base+6.5*smooth(-14,14,sd(HUMP,x,y))*smooth(560,760,x+ (y-1600)*.2);const s=smooth(900,680,x);z+=(soft(LP,y)-z)*s*smooth(1905,1935,y);return z};
 cover(LO,zl,38,1,COV,(x,y)=>52-36*smooth(60,130,y-lin(TOP,x)),230,300);
 /* the lighter bulge is a second skin just above the cover */
 {const H=[[606,1640],[706,1600],[850,1552],[1000,1514],[1040,1506],[1060,1532],[1012,1534],[1012,1782],[985,1792],[950,1826],[775,1826],[730,1812],[690,1782]];cover(H,(x,y)=>zl(x,y)+.35,60,1,HMP,()=>3,150,90);seam(H,(x,y)=>zl(x,y),1)}
 seam([[340,1936],[690,1932,30],[745,1946,20],[786,1968,8],[860,1971],[780,1976,20],[700,1991,20],[340,1991]],zl,1,0);
 seam([[322,2012],[700,2012,40],[800,2050,40],[950,2076,60],[1190,2080]],zl,1,0);
 const L=(x,y,z,o)=>add(lf,o,sx(x),sy(y),Z(z)),LT=(s,x,y,h=.052,o={})=>L(x,y,(o.z??zl(x,y))+.35,k.text(s,{h,...o}));
 const tog=(len=.13)=>{const g=new T.Group;g.add(k.cyl(.07,.02,HOLE));const l=k.cyl(.045,len,LEV,{top:.06});g.add(l);add(l,k.cyl(.035,.008,WHT),0,0,len);g.userData.lever=l;return g};
 const slot=(w,h,at=0,hor=0,c=LEV)=>{const g=new T.Group;g.add(k.rbox(w,h,.012,Math.min(w,h)/2,HOLE,0));g.add(k.frame(w+.03,h+.03,.022,.02,Math.min(w,h)/2,SAT));const l=k.cyl(.05,.12,c,{top:.058});add(l,k.box(.07,.018,.01,WHT),0,0,.12);add(g,l,hor?at*(w/2-.07):0,hor?0:at*(h/2-.07),0);g.userData.nub=l;g.userData.h=hor?0:h/2-.07;return g};
 const pb=(r,c=SAT,lamp)=>{const g=new T.Group;g.add(k.ring(r,r*.8,.03,BLK));g.add(k.cyl(r*.76,.07,c,{top:r*.7}));if(lamp)add(g,k.cyl(r*.2,.012,WHT),0,0,.07);return g};
 const kn=(r,h)=>{const g=new T.Group;g.add(k.ring(r*1.2,r*1.02,.03,SAT));g.add(k.knob(r,h,{mark:0,n:40,m:RUB}));add(g,k.cyl(r*.8,.02,SAT,{top:r*.74}),0,0,h);add(g,k.box(r*.13,r*.34,.012,WHT),0,r*.55,h+.018);return g};

 /* ----- front control panel ----- */
 {const g=new T.Group;add(g,k.rbox(75/px,53/px,.02,.03,PAN,.004));['FILTER','1  CLEAR','2  1/4ND','3  1/16ND','4  1/64ND'].forEach((s,i)=>add(g,k.text(s,{h:.055}),-.03,.17-i*.085,.026));L(391,1704,57,g);P('filter',g)}
 P('online',L(465,1705,57,pb(25/px,SAT,1)),{press:1,zoom:7});LT('ONLINE',465,1669,.055);L(516,1679,57,k.cyl(16/px,.01,HOLE));
 {const g=new T.Group;for(const y of[1777,1877]){const q=new T.Group;q.add(k.rbox(60/px,40/px,.012,.17,HOLE,0));add(q,k.cyl(.13,.08,SAT,{top:.12}),13/px,0,0);add(q,k.cyl(.03,.01,k.mat('#ffcf6b',{emissive:'#b07010',emissiveIntensity:.6})),13/px,0,.08);add(g,q,sx(387),sy(y),Z(zl(387,y)+.4))}P('asg13',add(lf,g),{press:1,zoom:7,at:[sx(387)+13/px,sy(1777),Z(zl(387,1777)+.4)+.08]})}
 P('asg2',L(389,1828,zl(389,1828)+.4,slot(56/px,36/px,-.45,1)),{zoom:7});
 LT('ASSIGN. 1',445,1777,.052);LT('ASSIGN. 2',445,1828,.052);LT('ASSIGN. 3',445,1877,.052);
 {const PQ=[[480,1766,12],[488,1755,10],[602,1746,12],[618,1758,8],[700,1888,10],[690,1903,8],[545,1903,16],[512,1882,16],[482,1810,14]],g=add(sc,k.ext(rs(SP(PQ)),.05,PAN,.01),0,0,Z(57));seam(PQ,()=>58.6,1);add(sc,tube([[sx(541),sy(1754),0],[sx(632),sy(1901),0]],.008,DSIL),0,0,Z(58.8))}
 P('monsw',(()=>{const g=new T.Group;add(g,slot(22/px,40/px,-.8),sx(526),sy(1790),Z(58.8));add(g,slot(38/px,22/px,-.8,1),sx(568),sy(1868),Z(58.8));return add(lf,g)})(),{zoom:7});
 P('alarm',L(605,1790,58.8,kn(25/px,.17)),{zoom:7,turn:1});P('monitor',L(648,1860,58.8,kn(25/px,.17)),{zoom:7,turn:1});LT('ALARM',662,1786,.05,{z:59});LT('MONITOR',712,1856,.05,{z:61});
 {const g=new T.Group;for(const[x,y]of[[760,1635],[787,1627],[813,1618],[774,1652],[801,1644],[828,1635],[791,1669],[817,1661],[843,1652]])add(g,k.cyl(6/px,.012,HOLE,{seg:18}),sx(x),sy(y),Z(zl(x,y)+.5));P('speaker',add(lf,g),{zoom:8})}
 for(const[x,y]of[[1390,1498],[1210,2112]])L(x,y,zl(x,Math.min(y,2070)),k.cyl(18/px,.014,HOLE));

 /* ----- switch shelf: four switches on the slope ----- */
 {const n=[0,16,10.3],o=[sx(518),sy(1970)+.02,Z(66.2)],g=plane(o,[1,0,0],n),X=q=>(q-518)/3.877/30;add(g,k.rbox(300/3.877/30,.56,.02,.05,PAN,.004),0,0,0);
  for(const[a,b]of[[388,452],[455,522],[588,650]])add(g,k.frame((b-a)/3.877/30,.4,.012,.01,.04,DSIL),X((a+b)/2),.055,.018);
  for(const[id,q,t]of[['asg0',422,'ASSIGN. 0'],['gain',487,'GAIN'],['output',551,'OUTPUT/DCC'],['whitebal',617,'WHITE BAL']]){const s=slot(.15,.36,id=='asg0'?-.5:-.9);P(id,add(g,s,X(q),.03,.02),{zoom:6.5,n:[0,.6,1]});add(g,k.text(t,{h:.042}),X(q),-.215,.026)}
}

 /* ----- menu cover, menu switches, power ----- */
 const doors=[];
 {const n=[0,-13,46],g=plane([sx(483),sy(2071),Z(65.6)],[1,0,0],[0,-.45,1]),w=122/px,h=105/px;add(g,k.rbox(w+.05,h+.05,.03,.05,PAN,.005),0,0,-.03);
  add(g,k.text('MENU',{h:.05}),0,.42,.012);add(g,k.text('ON/\nOFF',{h:.042}),-.45,.31,.012);add(g,k.text('CANCEL/PRST',{h:.036}),.1,.36,.012);add(g,k.text('ESCAPE',{h:.036}),.12,.23,.012);
  P('menuon',add(g,slot(.13,.22,.7),-.29,.29,.004),{zoom:5.5});P('menucancel',add(g,slot(.13,.22,0),.36,.29,.004),{zoom:5.5});
  {const q=new T.Group;q.add(k.frame(.92,.15,.03,.02,.02,DSIL));q.add(k.box(.88,.1,.01,HOLE));P('utilsd',add(g,q,0,.05,.004),{zoom:5.5})}add(g,k.text('UTILITY SD',{h:.05}),.02,-.09,.012);
  P('utilacc',add(g,k.cyl(.022,.012,k.mat('#ff9a3a',{emissive:'#a04c00',emissiveIntensity:.7})),.4,-.09,.004),{zoom:5.5});
  const hinge=k.group(g,0,-h/2+.02,.05),c=new T.Group;add(hinge,c,0,h/2-.02,0);c.add(k.rbox(w,h,.05,.05,SAT,.012));for(let i=0;i<3;i++)add(c,k.rbox(.44,.035,.02,.015,HOLE,0),-.15,.0-i*.09+.0,.05);
  add(c,k.rbox(w,.05,.1,.02,SAT),0,h/2-.03,-.05);add(c,k.cyl(.15,.05,LEV,{top:.13}),.33,-.13,.05);add(c,k.rbox(.2,.12,.014,.02,HOLE,0),-.27,.32,.05);add(c,k.cyl(.04,.03,LEV),-.27,.32,.05);add(c,k.rbox(.19,.27,.014,.02,HOLE,0),.36,.26,.05);add(c,k.cyl(.05,.04,LEV),.36,.3,.05);
  add(c,k.text('STATUS',{h:.045}),-.27,.22,.054);add(c,k.text('ON/\nSEL',{h:.045}),.13,.33,.054);add(c,k.text('OFF',{h:.045}),.13,.19,.054);for(const x of[-.38,0,.38])add(c,k.rbox(.2,.09,.05,.03,DSIL),x,-h/2+.03,.02);
  P('menucover',c,{zoom:6});doors.push(f=>hinge.rotation.x=f*2.5)}
 {const g=plane([sx(470),sy(2160),Z(51.5)],[1,0,0],[0,-.18,1]);const q=new T.Group;q.add(k.frame(.66,.48,.06,.05,.07,SAT));q.add(k.rbox(.56,.38,.01,.05,HOLE,0));const l=k.cyl(.06,.17,LEV,{top:.085});add(q,l,-.05,0,0);q.userData.lever=l;P('power',add(g,q),{zoom:6});}
 {const g=add(sc,k.ext(rs(SP([[326,2085,6],[378,2085,30],[402,2110,20],[396,2145,24],[372,2157,16],[326,2157,6]])),Z(16),BODY,.06),0,0,Z(46))}
 L(398,2190,49,k.cyl(16/px,.012,HOLE));

 /* ----- screen ----- */
 {const g=new T.Group,w=385/px,h=257/px,cx=sx(1203),cy=sy(1660);add(sc,k.rbox(w+.05,h+.05,.12,.12,HOLE,0),cx,cy,Z(61.5));
  const b=new T.Group;b.add(k.rbox(w,h,.17,.1,PAN,.03));add(b,k.rbox(318/px,200/px,.012,.05,BLK,.002),sx(1206)-cx,sy(1655)-cy,.17);
  /* status display as drawn on p. 12, on a 909 x 518 grid, with Sony's example values. File system, format and frequency follow the menu. */
  const dr=(c,W,H,s)=>{const X=v=>v/909*W,Y=v=>v/518*H,F='#fff',box=(x,y,w,h,q=F)=>{c.fillStyle=q;c.fillRect(X(x),Y(y),X(w),Y(h))},t=(x,y,v,z=26,a='left',q=F)=>{c.font=`500 ${Y(z)}px Barlow,sans-serif`;c.textAlign=a;c.textBaseline='middle';c.fillStyle=q;c.fillText(v,X(x),Y(y))};box(0,0,909,518,'#5a5759');
   const f=s.fmt||'XAVC-I 1080P',sd=/IMX|DVCAM/.test(f),ln=sd?(/^(50|25)$/.test(s.fq)?'576':'480'):(f.match(/(?:×|\b)(\d+)(?=[Pi]$)/)||[])[1]||'1080';t(15,27,s.fs||'exFAT');t(138,27,'MXF');t(15,62,f.split(' ')[0]);t(256,62,(s.fq||'59.94')+(sd||f.endsWith('i')?'i':'P'));t(378,62,'24bit');t(15,97,ln);[['PB',137],['NDF',258],['EXT-LK',379],['HOLD',500]].forEach(([v,x])=>t(x,97,v));t(15,151,'TCG');
   [0,1,2,3].forEach(i=>{t(69+i*162,217,'00',106,'center');if(i<3)for(const y of[190,240])box(144+i*162,y,11,11)});[['H',121],['MIN',267],['SEC',430],['FRM',581]].forEach(([v,x])=>t(x,279,v,23,'center'));t(15,330,'Clip001');t(15,377,'Media Near Full');
   [['A',412,42,'15min'],['B',451,172,'305min'],['SD',490,124,'180min']].forEach(([n,y,w,v],i)=>{if(i<2){box(15,y-14,102,29);box(18,y-11,7,23,'#f39800');c.fillStyle='#22ac38';c.beginPath();c.arc(X(108),Y(y-5),Y(5),0,7);c.fill();t(62,y+1,n,24,'center','#111')}else{box(68,y-15,48,30);t(92,y+1,n,24,'center','#111')}c.strokeStyle=F;c.lineWidth=2;c.strokeRect(X(127),Y(y-11),X(205),Y(22));box(129,y-7,w-3,14);t(340,y,v,24)});
   c.strokeRect(X(455),Y(437),X(58),Y(29));box(513,443,8,16);box(461,444,38,15);t(530,452,'216min',24);
   for(const x of[629,682,799,852]){box(x,13,40,12,'#e60012');for(let j=0;j<23;j++)box(x,32+j*18.45,40,11)}[['OVER',21,20],['0',39,20],['-10',130,20],['-30',315,20],['-40',388,20],['-50',406,20],['-∞',444,20],['dB',469,18],['PEAK',491,20]].forEach(([v,y,z])=>t(760,y,v,z,'center'));box(741,213,40,19);t(761,223,'-20',19,'center','#111');t(676,481,'1 ST 2',24,'center');t(845,481,'3 ST 4',24,'center')};
  add(b,k.screen(288/px,165/px,768,dr),sx(1206)-cx,sy(1647)-cy,.184);P('lcd',add(sc,b,cx,cy,Z(62.5)),{zoom:11});
  for(const[x,w1,z]of[[991,56,65.8],[1024,24,66.2]])add(sc,k.rbox(w1/px,152/px,.12,.03,x<1000?HMP:SAT,.015),sx(x),sy(1661),Z(z)-.05)}
 {const g=add(sc,k.rbox(38/px,56/px,.05,.04,SAT,.01),sx(1416),sy(1662),Z(63.4));add(g,k.rbox(.1,.36,.012,.02,HOLE,0),-.03,0,.05)}
 {const y=1817;add(sc,k.rbox(244/px,26/px,.02,.11,PAN,.004),sx(1122),sy(y),Z(zl(1122,y))-.01);const zz=zl(1122,y)+.5;for(const[id,x]of[['dispsel',1018],['hold',1063],['reset',1108],['bright',1228]])P(id,L(x,y,zz,pb(11/px,SAT)),{press:1,zoom:6});P('display',L(1166,y,zz,slot(34/px,20/px,0,1)),{zoom:6});
  for(const x of[1093,1123])L(x,y,zz,k.box(.025,.17,.03,SAT));[['DISP SEL',1018],['HOLD',1063],['RESET',1108],['DISPLAY',1166],['BRIGHT',1228]].forEach(([t,x])=>LT(t,x,1798,.036))}
 for(const[id,y,c,e,t]of[['warning',1711,'#7a120a','#5a0c06','WARNING'],['access',1757,'#0d2f78','#0b2c68','ACCESS']]){const g=new T.Group;g.add(k.ring(12/px,8/px,.03,SAT));g.add(k.cyl(8/px,.025,k.mat(c,{emissive:e,emissiveIntensity:.5})));P(id,L(1416,y,zl(1410,y),g),{zoom:6});LT(t,1421,y+20,.036)}

 /* ----- thumbnail and audio panels behind the two doors ----- */
 const pq=(x,y)=>[1290+(x-1012)/1.787,1857+(y-423)/1.78],zp=60.8,D=(id,x,y,o,opt={})=>{const[a,b]=pq(x,y);return id?P(id,L(a,b,zp,o),{zoom:6.5,...opt}):L(a,b,zp,o)},DT=(s,x,y,h=.045,c)=>{const[a,b]=pq(x,y);const t=k.text(s,{h,color:c});L(a,b,zp+.25,t);return t};
 add(sc,k.ext(rs(SP([[1012,1852],[1240,1852,10],[1290,1812,20],[1462,1812],[1476,2058],[1012,2054]])),.04,PAN,.005),0,0,Z(zp)-.05);
 L(1171,1955,zp,k.box(.012,1.7,.01,HOLE));
 D('thumb',568,493,pb(.135),{press:1});D('menubtn',749,495,pb(.135),{press:1});D('essence',565,674,pb(.135),{press:1});D('shift',747,677,pb(.135),{press:1});D('setbtn',657,585,pb(.135),{press:1});
 D('thumb',519,457,k.cyl(.03,.02,k.mat('#ffb24a',{emissive:'#7a4000',emissiveIntensity:.6})));
 {const g=new T.Group;for(const[x,y,a]of[[657,492,0],[567,585,A/2],[657,678,A],[748,585,-A/2]]){const q=k.ext(rs([[0,.15,.05],[.13,-.11,.05],[-.13,-.11,.05]]),.05,SAT,.01);q.rotation.z=a;const[u,v]=pq(x,y);add(g,q,sx(u),sy(v),Z(zp))}P('arrows',add(lf,g),{press:1,zoom:6.5,at:[sx(pq(657,492)[0]),sy(pq(657,492)[1]),Z(zp)+.05]})}
 for(const[t,x,y]of[['THUMBNAIL',573,452],['MENU',749,452],['SET',657,547],['ESSENCE\nMARK',568,632],['SHIFT',747,712]])DT(t,x,y,.045);
 D('frun',877,549,slot(.155,.27,.8));D('regen',877,703,slot(.155,.27,.6));DT('R-RUN\nSET\nF-RUN',828,549,.04);DT('PRESET\nREGEN\nCLOCK',826,690,.04);
 {const g=new T.Group;for(const x of[1012,1146]){const[a,b]=pq(x,423);add(g,kn(.215,.16),sx(a),sy(b),Z(zp))}P('level12',add(lf,g),{turn:0,zoom:7})}
 {const g=new T.Group;for(const x of[1147,1247]){const[a,b]=pq(x,557);add(g,kn(.135,.12),sx(a),sy(b),Z(zp))}P('level34',add(lf,g),{turn:0,zoom:7})}
 for(const[x0,y0,r,n]of[[1012,423,62,11],[1146,423,62,11],[1147,557,46,11],[1247,557,46,11]])for(let i=0;i<n;i++){const a=-A*1.3+i/(n-1)*A*1.6,[u,v]=pq(x0+Math.cos(a)*r,y0+Math.sin(a)*r);L(u,v,zp,k.cyl(.011,.008,WHT,{seg:8}))}
 DT('LEVEL',1078,357,.045);DT('LEVEL',1197,506,.036);DT('CH1',958,492,.045);DT('CH2',1088,492,.045);
 {const g=new T.Group;for(const x of[963,1054]){const[a,b]=pq(x,564);add(g,slot(.13,.24,.8),sx(a),sy(b),Z(zp))}P('sel12',add(lf,g),{zoom:6.5})}D('sel34',1250,443,slot(.13,.24,.8));
 {const g=new T.Group;for(const x of[962,1051,1142,1233]){const[a,b]=pq(x,705);add(g,slot(.13,.32,.8),sx(a),sy(b),Z(zp))}P('audioin',add(lf,g),{zoom:6.5})}
 DT('AUTO\nMANUAL',1008,564,.036);DT('AUDIO SELECT',1009,520,.03);DT('CH\n3-4',1253,383,.038);DT('FRONT\nREAR\nWIRELESS',1006,707,.032,'#eda34a');DT('FRONT\nREAR\nWIRELESS',1188,707,.032,'#eda34a');[['CH1',964],['CH2',1052],['CH3',1145],['CH4',1233]].forEach(([t,x])=>DT(t,x,643,.036));DT('AUDIO IN',1008,663,.03);
 /* hinge bar, left door (solid) and right door (clear) */
 {const hz=Z(zp)+.05,bar=k.cyl(9/px,(1450-1032)/px,SAT);bar.rotation.y=A/2;add(sc,bar,sx(1032),sy(2047),hz);
  const h1=k.group(null,sx(1091),sy(2047),hz),d1=k.ext(rs([[-79/px,0],[79/px,0],[79/px,195/px],[-79/px,195/px]]),.045,COV,.01);h1.add(d1);{const e=k.group(h1,0,0,0);{const c=k.cyl(32/px,.012,PAN);c.scale.x=.55;add(e,c,-79/px+.17,147/px,.05)}}
  const cl=k.mat('#cfd8da',{transparent:true,opacity:.1,roughness:.08,metalness:0});cl.depthWrite=false;const h2=k.group(null,sx(1318),sy(2047),hz+.17),d2=k.ext(rs([[-146/px,.02],[132/px,.02],[126/px,.4],[118/px,230/px],[-28/px,230/px,.15],[-75/px,195/px,.1],[-146/px,195/px]]),.03,cl,.006);d2.raycast=()=>{};h2.add(d2);add(h2,k.cyl(.12,.05,k.mat('#8b9092',{roughness:.4})),(1445-1318)/px,(2047-2003)/px,.02);add(h2,k.cyl(.07,.19,SAT),(1445-1318)/px,(2047-2003)/px,-.17);
  doors.push(f=>{h1.rotation.x=f*2.75;h2.rotation.x=f*2.75})}
 {const q=k.rbox(44/px,90/px,.1,.1,HMP,.03);add(sc,q,sx(1478),sy(1855),Z(55))}

 /* ===== lower rear: bulge on both sides ===== */
 cover([[1130,2096],[1210,2084],[1300,2070],[1480,2062],[1503,2070],[1503,2262],[1310,2262],[1220,2232],[1190,2200]],(x,y)=>52+lin([[2062,8],[2098,22],[2215,22],[2262,8]],y)*smooth(1185,1330,x-(y-2100)*.15),44,1,COV,()=>14,110,60);
 seam([[1500,2097],[1312,2110,30],[1300,2136,20],[1375,2212,20],[1412,2231,30],[1500,2231]],(x,y)=>52+lin([[2062,8],[2098,22],[2215,22],[2262,8]],y)*smooth(1185,1330,x-(y-2100)*.15),1,0);
 /* the rear outline on p. 11 is about 17 mm wider here than that of the X400; Sony gives 170 mm, so the side stands at 95 mm */
 {const sd=y=>lin([[2044,62],[2062,72],[2090,85],[2126,94],[2140,95],[2205,95],[2220,93],[2262,70]],y);cover([[1375,2060],[1500,2046],[1503,2050],[1503,2262],[1375,2262]],(x,y)=>60+(sd(y)-60)*smooth(1390,1452,x),44,-1,COV,()=>10,90,90)}
 slab([[1105,2085,10],[1160,2074,10],[1400,2066],[1400,2263],[1230,2263,10],[1112,2168,14]],-60,-46,PAN,.04);

 /* ===== right side ===== */
 const RO=[[330,1655],[480,1640],[596,1622],[700,1586],[850,1538],[1000,1502],[1166,1476],[1300,1462],[1392,1458],[1424,1486],[1448,1700],[1478,1960],[1480,2060],[1130,2068],[995,2100],[655,2106],[500,2108],[478,2030],[466,2014],[330,2012]];
 const DOOR=[[1168,1478],[1340,1460],[1456,1452],[1470,1950],[1188,1952]],REC=[[1105,1588],[1188,1574],[1192,1852],[1118,1862]],XP=[[1106,1596],[1060,1590],[668,1720],[660,1742],[766,1896],[800,1914],[840,1912],[1112,1870]];
 const EDGE=[[330,2008],[803,2004],[995,1978],[1393,1932]],SQ=[[330,1994],[803,1990],[995,1964],[1393,1918]];
 const zr=(x,y)=>{let z=lin([[1640,53],[1720,57],[1900,57],[2100,50]],y);z+=(Math.max(z,60)-z)*smooth(1100,1190,x)*smooth(2000,1900,y);z+=1.3*smooth(-7,7,sd(XP,x,y));z-=4*smooth(-7,7,sd(REC,x,y));const e=lin(EDGE,x);z-=7*smooth(e-14,e+6,y);return z};
 cover(RO,zr,38,-1,COV,(x,y)=>52-38*smooth(60,130,y-lin(TOP,x)),260,190);
 seam(XP.map(p=>[...p,8]),zr,-1);seam([[330,2006],[803,2002],[995,1976],[1393,1930]].map(p=>[...p,30]),zr,-1,0);
 const R=(x,y,z,o)=>add(rt,o,-sx(x),sy(y),Z(z));
 {const g=new T.Group;add(g,k.ext(rs([[-.1,-.12,.02],[-.1,.12,.02],[.1,.12,.02],[.1,-.12,.02]]),.008,WHT,0));add(g,k.text('N',{h:.13,color:'#111'}),0,0,.012);P('nfc',R(1009,1725,58.6,g),{zoom:8})}
 R(522,1666,zr(522,1690)-1.5,k.cyl(17/px,.03,HOLE));R(1395,1500,59,k.cyl(17/px,.012,HOLE));
 /* USB wireless notch */
 {const z=Z(-52),n=new T.Group;add(n,k.ext(rs([[-60/px,38/px,.02],[60/px,38/px,.02],[38/px,-38/px,.05],[-45/px,-38/px,.05]]),.02,HOLE,0));const s=k.group(n,0,-.16,.03);s.rotation.x=-.7;add(s,k.rbox(.72,.26,.03,.03,SAT));add(s,k.frame(.5,.2,.05,.03,.02,SIL),0,0,.02);add(s,k.box(.42,.05,.03,WHT),0,-.02,.03);n.rotation.x=-.5;P('wifiusb',R(903,1553,52.6,n),{zoom:7,n:[0,.5,1]})}
 /* card slots behind the sliding door */
 {  add(rt,k.rbox(1.5,2.8,.02,.05,BLK,0),-sx(1296),sy(1712),Z(60.2));
  const f=k.group(rt,-sx(1296),sy(1712),Z(60.3)+.02);f.scale.set(.84,.84,1);
  /* slot A above slot B; EJECT buttons, lamps and the PROXY SD slot as in the drawing on p. 28 */
  {const q=new T.Group;for(const[y,e]of[[.87,.17],[-.755,-1.41]]){const c=new T.Group;add(c,k.frame(.17,1.2,.03,.03,.02,SAT));add(c,k.box(.09,1.12,.02,HOLE));add(q,c,0,y,0);add(q,k.rbox(.15,.16,.14,.02,LEV),-.1,e+.02,0)}P('sxs',add(f,q),{zoom:8})}
  {const q=new T.Group;for(const y of[.78,-.49])add(q,k.rbox(.18,.08,.02,.03,k.mat('#4be07a',{emissive:'#0f6a2c',emissiveIntensity:.7})),-.4,y,0);P('sxsled',add(f,q),{zoom:7})}
  {const q=new T.Group;add(q,k.frame(.11,.88,.03,.025,.02,DSIL));add(q,k.box(.05,.8,.015,HOLE));P('proxysd',add(f,q,.42,-.345,0),{zoom:7});add(f,k.rbox(.1,.05,.012,.01,HOLE,0),.42,.17,0)}
  /* door: curved skin over the slots with a dark clear window */
  const d=k.group(null,0,0,0),win=[[1240,1566,8],[1362,1560,8],[1368,1838,8],[1240,1840,8]];
  d.add(cover([[1172,1486],[1335,1469],[1352,1469],[1386,1700],[1392,1936],[1384,1944],[1194,1948],[1188,1940]],(x,y)=>zr(x,y)+3.6*smooth(1476,1540,y)+.5,56,-1,COV,(x,y)=>y<1530?46:10,90,90));
  const gl=k.mat('#0b0e10',{roughness:.12,metalness:.3});add(d,k.ext(rs(SP(win)),.03,gl,.005),0,0,-Z(64)-.02);
  for(const y of[1635,1770]){const q=k.group(d,-0,0,0);add(q,k.rbox(.14,1.05,.01,.02,SAT,0),sx(1300),sy(y),-Z(64)-.035);add(q,k.rbox(.07,.16,.012,.02,DSIL,0),sx(1270),sy(y+45),-Z(64)-.036)}
  doors.push(f=>d.position.set(f*1.75,-f*.04,-f*.3))}
 {const g=new T.Group;g.add(k.rbox(.3,.16,.012,.05,HOLE,0));const c=k.cyl(.05,.09,LEV);g.add(c);P('slotsel',R(1314,1980,zr(1314,1980)+.3,g),{press:1,zoom:6})}
 {const g=new T.Group;add(g,k.rbox(120/px,104/px,Z(14),.06,BODY,.04),0,0,-Z(10));add(g,k.rbox(.6,.56,.01,.03,HOLE,0),.02,-.02,Z(4)+.01);const j=k.rj45();j.scale.setScalar(.82);add(g,j,.02,-.02,Z(4)+.012);P('lan',R(1175,2016,62,g),{zoom:7})}
 /* connector panel, positions from the drawing on p. 10 at 14 pixels per mm */
 {const g=k.group(rt,-sx(1273),sy(2124),Z(60)+.04),X=q=>(q-975)/14/30,Y=q=>(2885-q)/14/30,B=(id,x,y)=>{const q=new T.Group;q.add(k.ring(.25,.16,.025,BLK));q.add(bnc(.16));P(id,add(g,q,X(x),Y(y),0),{zoom:6})};
  B('genlock',975,2885);B('tcin',1290,2912);B('vidout',733,3140);B('tcout',1049,3165);
  const strip=(a,b)=>{const x=(X(a[0])+X(b[0]))/2,y=(Y(a[1])+Y(b[1]))/2,l=Math.hypot(X(b[0])-X(a[0]),Y(b[1])-Y(a[1])),q=k.rbox(l,.15,.012,.02,BLK,0);q.rotation.z=Math.atan2(Y(b[1])-Y(a[1]),X(b[0])-X(a[0]));add(g,q,x,y,.0)};strip([975,2885],[733,3140]);strip([975,2885],[1049,3165]);strip([1049,3165],[1290,2912]);strip([1290,2912],[1155,2782]);add(g,k.ring(.12,.085,.03,BLK),X(1155),Y(2782),0);
  {const q=new T.Group;q.add(k.frame(.5,.18,.05,.02,.02,SIL));q.add(k.box(.46,.14,.012,HOLE));add(q,k.box(.36,.035,.04,BLK),0,.01,.01);P('hdmi',add(g,q,X(622),Y(2885),0),{zoom:6})}for(const x of[480,764])add(g,k.cyl(.035,.02,HOLE),X(x),Y(2885),0);
  for(const[t,x,y]of[['HDMI',622,2775],['GENLOCK IN',975,2748],['TC IN',1300,2762],['VIDEO OUT',650,3010],['TC OUT',850,3240]])add(g,k.text(t,{h:.055}),X(x),Y(y),.012)}
 R(1112,2110,60.8,k.cyl(.1,.012,HOLE));
 /* front lower lobe with the MIC IN connector */
 slab([[457,2063,6],[590,2063,20],[618,2095,10],[575,2229,12],[457,2229,8]],-59,-27,COV,.1);R(520,2095,58,k.cyl(.06,.012,HOLE));

 /* ===== front ===== */
 const fr=k.face(null,'front',sx(320),0,0),F=(q,r,z,o)=>add(fr,o,fz(q),fy(r),z),FS=(pts,d,m,b)=>k.ext(rs(pts.map(([x,y,r])=>[fz(x),fy(y),(r||0)/51])),d,m,b),FT=(s,q,r,h=.055,o={})=>F(q,r,o.z??.4,k.text(s,{h,...o}));
 add(fr,FS([[143,176,6],[200,172,3],[316,172,8],[318,335,4],[307,350,4],[307,426,4],[172,426,4],[172,368,4],[160,336,10],[143,330,6]],.1,BODY,.03),0,0,-.05);const f0=.05;
 add(fr,FS([[300,176,8],[320,190,8],[322,330,6],[300,338,4]],.06,COV,.03),0,0,-.02);
 for(let i=0;i<14;i++)F(203+i*4.5,196,f0,k.box(.045,fy(174)-fy(220),.03,BLK));
 F(208,200,f0,k.box(.02,.02,.02,BLK));F(193.7,196.7,f0,k.cyl(.11,.06,DSIL));F(193.7,196.7,f0+.06,k.cyl(.03,.012,HOLE));
 {const g=new T.Group;add(g,k.rbox(.2,.42,.02,.03,PAN));for(const y of[.14,0,-.14])add(g,scr(y?.03:.055,DSIL),0,y,.02);F(161,196,f0,g)}
 /* lens mount, same construction as on Sony's other 2/3-inch cameras */
 {const g=new T.Group;g.add(k.cyl(mm(40),.1,BLK,{seg:72}));add(g,k.cyl(mm(34.5),.24,SAT,{seg:72}),0,0,.08);add(g,k.ring(mm(33.6),mm(30),.05,BLK),0,0,.3);add(g,k.ring(mm(30),mm(22),.12,SAT),0,0,.3);add(g,k.cyl(mm(22),.03,HOLE,{seg:60}),0,0,.3);add(g,k.ring(mm(32.8),mm(32.3),.012,DSIL),0,0,.35);add(g,k.ring(mm(23.4),mm(22.2),.06,SIL),0,0,.39);
  for(const c of[-.52-.25,A+.52+.25]){const s=new T.Shape;s.absarc(0,0,mm(28.6),c-.42,c+.42);s.absarc(0,0,mm(26.6),c+.42,c-.42,true);add(g,k.ext(s,.05,SIL,.006),0,0,.4)}
  for(const c of[.55,A-.55,-.42,A+.42,-A/2]){const q=k.box(mm(4),.03,.05,SIL);q.position.set(Math.cos(c)*mm(25),Math.sin(c)*mm(25),.4);q.rotation.z=c;g.add(q)}
  add(g,k.ring(mm(21),mm(13.8),.03,SAT),0,0,.33);add(g,k.rbox(mm(27.5),mm(27),.012,.38,k.mat('#0f4f50',{roughness:.06,metalness:.7}),.003),0,0,.35);add(g,k.rbox(mm(21),mm(16.6),.006,.25,k.mat('#05100f',{roughness:.05,metalness:.6}),0),0,0,.363);add(g,k.rbox(mm(10),mm(6),.004,.02,k.mat('#123a30',{roughness:.05,metalness:.6}),0),0,0,.37);
  {const q=new T.Group;q.add(FSx([[-15,5],[15,5],[11,-4],[4,-4],[4,-1],[-4,-1],[-4,-4],[-11,-4]]));for(const s of[-1,1])add(q,k.cyl(.06,.02,HOLE),s*.24,0,.05);add(g,q,0,mm(24.5),.4)}
  for(const[x,y]of[[-27.5,27.8],[27.5,27.8],[-27.5,-27.5],[27.5,-27.5]]){add(g,k.cyl(.2,.2,SAT),mm(x),mm(y),0);add(g,scr(.11,SIL),mm(x),mm(y),.2)}add(g,scr(.05,BLK),0,mm(-29),.33);P('mount',F(224,281,f0,g),{zoom:11})}
 function FSx(p){return k.ext(rs(p.map(([x,y])=>[x/1.69/30,y/1.69/30]),.02),.05,SIL,.006)}
 {const g=new T.Group,s=k.cyl(.07,.3,SAT);s.rotation.y=A/2;const q=k.knob(.1,.26,{mark:0,n:14,m:SAT});q.rotation.y=A/2;q.position.x=.18;g.add(s,q);g.rotation.z=.55;P('lenslever',F(270,250,f0+.3,g),{zoom:7})}
 {const g=new T.Group;g.add(k.cyl(mm(34),.08,SAT,{seg:64}));add(g,k.ring(mm(34),mm(29),.06,BLK),0,0,.08);add(g,k.cyl(mm(26),.05,SAT,{seg:60}),0,0,.08);add(g,k.cyl(mm(7),.18,SAT),0,0,.1);for(const a of[1.45,3.5,5.6]){const t=k.rbox(.44,.2,.1,.04,SAT);t.position.set(Math.cos(a)*mm(35),Math.sin(a)*mm(35),0);t.rotation.z=a+A/2;g.add(t)}add(g,k.text('▲',{h:.07}),0,mm(30.5),.15);P('cap',add(k.face(null,'top',0,0,0),g,sx(110),Z(70),sy(2254)+.02),{zoom:11})}
 /* securing rubber as in the picture: stretched over the upper projection, its lip against the lower one. Grid: 309 per unit */
 {const g=new T.Group,q=(a,b)=>[(a-450)/309,(180-b)/309],w=k.ext(rs([[318,128,20],[334,92,20],[372,86,10],[376,58,10],[528,58,10],[534,88,10],[584,84,14],[580,118,14],[538,134,10],[528,166,8],[538,184,8],[534,214,8],[502,214,8],[486,202,20],[416,202,20],[398,216,8],[376,212,8],[380,182,8],[392,166,8],[374,112,14],[346,104,14],[322,138,8]].map(([a,b,c])=>[...q(a,b),(c||0)/309])),.1,RUB,.03);g.add(w);
  for(const y of[118,242])add(g,k.cyl(32/309,.24,SAT,{top:30/309}),0,(180-y)/309,0);const lip=[];for(let i=0;i<=8;i++){const a=380+i*18.75;lip.push([...q(a,186+((a-455)/75)**2*12),.12])}add(g,tube(lip,.035,RUB));P('mountrubber',F(224.6,201.9,f0,g),{zoom:7})}
 {const g=new T.Group;add(g,k.rbox(.3,.42,.12,.03,SAT),0,0,0);for(const x of[-.09,0,.09])add(g,k.box(.03,.4,.14,HOLE),x,0,.05);add(g,k.ring(.09,.055,.04,SIL),0,0,.2);P('lensclamp',F(160,239,f0,g),{zoom:7})}
 {add(fr,FS([[256,180,12],[300,180,12],[300,205,12],[285,221,14],[265,221,14],[256,205,10]],.02,BLK,0),0,0,f0);const g=new T.Group;g.add(k.cyl(mm(12),.1,SAT));add(g,k.knob(mm(10.5),.24,{mark:0,n:34,m:RUB}),0,0,.08);add(g,k.cyl(mm(8),.08,SAT,{top:mm(7)}),0,0,.32);P('filter',F(278,198,f0,g),{zoom:8,turn:1})}
 /* MENU knob on the front of the shelf */
 {const g=new T.Group;g.add(k.cyl(mm(9),.05,SAT));g.add(k.knob(mm(8.2),.2,{mark:0,n:40,m:RUB}));add(g,k.cyl(mm(6),.05,SAT,{top:mm(5)}),0,0,.2);const e=k.face(null,'front',sx(330),0,0);P('menuknob',add(e,g,fz(323),fy(332),.02),{zoom:7,turn:1})}
 /* lower control block */
 const bz=.36;add(fr,FS([[196,362,4],[210,346,4],[291,347,5],[291,412,3],[176,412,4],[174,390,4]],bz,PAN,.04),0,0,0);const Q=(id,q,r,o,x={})=>P(id,F(q,r,bz+.03,o),{zoom:6.5,...x}),zt={z:bz+.05};
 Q('rec',195,399,(()=>{const g=new T.Group;g.add(k.cyl(mm(5.6),.04,SAT));g.add(k.cyl(mm(5),.1,RUB,{top:mm(4.4)}));return g})(),{press:1});FT('REC START',202,382,.066,zt);
 {const g=new T.Group;g.add(k.rbox(.42,.76,.02,.03,HOLE));add(g,k.box(.38,.05,.07,SIL),0,.27,.02);for(const s of[-1,1])add(g,k.box(.014,.36,.12,DSIL),s*.18,0,.01);const c=k.rbox(.36,.36,.1,.03,k.mat('#dfe8ea',{transparent:true,opacity:.18,roughness:.05}),.01);c.traverse(m=>m.raycast=()=>{});add(g,c,0,0,.03);const n=k.rbox(.15,.18,.08,.02,LEV,.01);add(g,n,0,.05,.02);add(n,k.box(.06,.02,.006,WHT),0,.05,.08);g.userData.nub=n;g.userData.h=.08;Q('shutter',230,381,g)}
 for(const[t,y]of[['OFF',383],['ON',388],['SELECT',393]])FT(t,251,y,.05,zt);
 {const g=new T.Group;g.add(k.rbox(.4,.56,.012,.03,HOLE,0));g.add(k.frame(.44,.6,.04,.03,.04,SAT));const l=k.cyl(.075,.17,LEV,{top:.09});add(l,k.cyl(.05,.01,WHT),0,0,.17);g.add(l);g.userData.lever=l;Q('awb',282,367,g)}FT('AUTO W/B BAL',257,356,.06,zt);FT('WHITE',261,363,.05,zt);FT('BLACK',261,373,.05,zt);
 {const g=new T.Group;add(g,k.rbox(.5,.2,.012,.04,HOLE,0));const w=k.cyl(.34,.12,SAT,{seg:40});w.rotation.x=-A/2;const i=new T.Group;add(g,i,0,-.0,-.18);add(i,w,0,-.06,0);for(let n=0;n<30;n++){const a=n/30*A*2;add(i,k.box(.03,.12,.03,LEV),Math.cos(a)*.34,0,Math.sin(a)*.34)}Q('miclevel',265,409,g)}FT('MIC LEVEL',256,402,.06,zt);
 /* LENS connector, turned to the right and down */
 {const g=plane([sx(322)-.26,fy(364),fz(188)],[-.72,0,.69],[-.6,-.25,-.62]);P('lensconn',add(g,hir(.24,'12'),0,0,.02),{zoom:6.5});add(g,k.cyl(.3,.3,BODY),0,0,-.29);const t=F(207,362,bz+.06,k.text('▲ LENS',{h:.06}));t.rotation.z=.86;for(const[x,y]of[[189,353],[179,367]])F(x,y,f0+.02,scr(.07,DSIL))}
 {const e=k.face(null,'front',sx(457)-.04,0,0),g=xlrF(.3,5);g.rotation.z=A/2;add(e,k.rbox(.86,.94,.02,.1,PAN,0),fz(147),fy(389),.04);P('micin',add(e,g,fz(150),fy(389),.06),{zoom:7});add(e,scr(.05),fz(132),fy(403),.06)}
 /* legs, wedge and tripod plate */
 {const g=new T.Group;add(g,k.ext(rs(SP([[330,2218],[502,2218,6],[498,2252,10],[330,2252]])),Z(58),SAT,.03),0,0,Z(-29));for(const z of[-30.5,28])add(g,k.ext(rs(SP([[300,2208],[336,2208],[336,2254,8],[300,2254,8]])),Z(3.5),SAT,.02),0,0,Z(z));add(g,k.ext(rs(SP([[292,2218],[420,2218],[420,2246,4],[300,2246,8]])),Z(22),NIC,.03),0,0,Z(-11));P('tripod',add(sc,g),{zoom:10,n:[-.2,-.1,1]})}
 {const q=F(227,419,.02,k.rbox(mm(48),mm(6),.4,.03,SAT));for(const x of[178,284])F(x,420,f0,scr(.09,SAT))}

 /* ===== viewfinder box, bracket and handle ===== */
 slab([[320,1556,6],[430,1553,6],[470,1562],[590,1622],[590,1660],[320,1660]],-31,33,BODY,.04);
 {const g=k.face(null,'front',sx(320),0,0),V=(q,r,o,z=.045)=>add(g,o,fz(q),fy(r),z);V(226,150,k.rbox(mm(60),mm(26),.02,.06,PAN),.03);for(const x of[185,263])V(x,137,scr(.1));V(234,138,scr(.04));V(216.5,135.3,k.text('VF',{h:.07}));{const ln=(a,b,c,d)=>V((a+c)/2,(b+d)/2,k.box(Math.max(.012,Math.abs(c-a)/1.69/30),Math.max(.012,Math.abs(d-b)/50.7),.004,WHT),.05);ln(201.8,135,212,135);ln(221,135,247,135);ln(201.8,135,201.8,139);ln(247,135,247,147)}
  /* 26-pin digital connector: housing, gold plate with two screws, slot */
  {const c=new T.Group;c.add(k.rbox(mm(31.4),mm(12.8),.1,.06,BLK,.02));add(c,k.rbox(mm(26),mm(8.6),.02,.02,k.mat('#8f7436',{roughness:.4,metalness:.8}),0),0,0,.1);add(c,k.rbox(mm(12.6),mm(4.4),.09,.03,BLK,.01),0,-mm(.4),.11);add(c,k.box(mm(11),mm(1.4),.01,HOLE),0,-mm(.4),.2);for(let i=0;i<13;i++)add(c,k.box(.012,.02,.012,GOLD),mm(-4.8+i*.8),-mm(.4),.2);for(const x of[-9.4,9.4]){add(c,k.cyl(mm(1.7),.09,SIL,{seg:20}),mm(x),0,.11);add(c,k.cyl(mm(.7),.01,HOLE,{seg:14}),mm(x),0,.2)}P('vfdig',V(246.6,159.3,c),{zoom:6.5})}
  const c=new T.Group;c.add(k.cyl(mm(11),.07,BLK));add(c,k.ring(mm(9.2),mm(7.4),.16,SAT),0,0,.03);add(c,k.ring(mm(7.4),mm(6.6),.14,SIL),0,0,.03);add(c,k.cyl(mm(6.6),.04,HOLE),0,0,.04);for(let i=0;i<20;i++){const o=i<13,a=(o?i/13:(i-13)/7)*2*A,r=o?.155:.08;add(c,k.cyl(.013,.03,GOLD,{seg:8}),Math.cos(a)*r,Math.sin(a)*r,.07)}P('vfconn',V(202,158,c),{zoom:6.5})}
 {const g=new T.Group;add(g,k.rbox(100/px,44/px,.012,.04,PAN),0,-.29,0);add(g,k.frame(.6,.34,.05,.05,.08,SAT),0,.02,0);add(g,k.rbox(.5,.26,.012,.05,HOLE,0),0,.02,0);const n=k.rbox(.2,.12,.12,.03,LEV,.01);add(g,n,-.08,.02,0);P('lightsw',L(418,1562,33.8,g),{zoom:6.5})}
 {const g=new T.Group;g.add(k.rbox(.42,.3,.14,.06,RUB,.02));for(const x of[-.09,.09]){add(g,k.cyl(.055,.012,HOLE),x,0,.14);add(g,k.ring(.055,.035,.016,GOLD),x,0,.142)}P('lightconn',R(440,1590,31.5,g),{zoom:6.5})}
 slab([[590,1600],[700,1564],[850,1514],[1000,1478],[1200,1452],[1240,1448],[1240,1475],[590,1645]],-30,34,SAT,.05);
 /* handle, one piece with finger ripples underneath */
 const HH=[[425,1405,24],[442,1376,14],[470,1367,10],[505,1368,10],[537,1377,12],[575,1368,14],[615,1374,12],[655,1360,14],[692,1368,12],[738,1351,14],[776,1357,12],[822,1341,14],[856,1349,12],[900,1337,10],[970,1336,20],[1001,1356,20],[1020,1440,20],[1008,1474,14],[985,1486,8],[780,1540],[650,1572],[590,1582,60],[540,1575,30],[500,1535,20],[470,1482,10],[432,1428,16]];
 const HO=[[357,1300],[400,1296],[474,1290,8],[492,1283,8],[870,1272],[1100,1270,10],[1130,1280,8],[1119,1318,4],[1222,1452],[1190,1462],[1000,1494],[780,1552],[600,1604],[500,1622],[357,1622],[357,1386,8],[350,1378]];
 slab(HO,-12.5,12.5,COV,.17,HH);slab([[357,1500],[470,1500],[540,1600],[357,1600]],-19,19,COV,.06);
 {const g=add(sc,k.ext(rs(SP([[878,1275,4],[878,1262,6],[1020,1260,8],[1030,1275,4]])),Z(22),RUB,.05),0,0,Z(-11))}
 for(const x of[470,877])add(sc,(()=>{const q=k.box(.014,(x==470?44:20)/px,Z(25.3),HOLE);return q})(),sx(x),sy(x==470?1325:1286),0);
 {const g=new T.Group;add(g,k.ext(rs(SP([[486,1300],[494,1284,8],[868,1274],[868,1300]])),Z(26),HMP,.03),0,0,Z(-13));P('gps',add(sc,g,0,.02,0),{zoom:9,el:.4})}
 /* accessory shoe at the front of the handle */
 {const g=new T.Group;add(g,k.ext(rs(SP([[279,1304],[357,1302],[372,1302],[372,1385],[345,1378],[279,1362,6]])),Z(32),COV,.04),0,0,Z(-16));add(g,k.ext(rs(SP([[283,1290,5],[356,1290,5],[356,1306],[283,1306]])),Z(23),SAT,.02),0,0,Z(-11.5));const t=k.face(null,'top',0,0,0);sc.remove(t);g.add(t);add(t,k.cyl(.075,.02,HOLE),sx(318),0,sy(1290)+.015);add(t,k.ring(.09,.07,.02,DSIL),sx(318),0,sy(1290)+.012);
  const e=k.face(null,'front',sx(279),0,0);sc.remove(e);g.add(e);add(e,k.rbox(mm(17),mm(9),.012,.04,HOLE,0),0,sy(1326),.04);for(const s of[-1,1])add(e,k.cyl(.05,.012,HOLE),s*mm(11),sy(1314),.04);for(const x of[316,390])for(const s of[-1,1]){const q=k.cyl(12/px,.012,HOLE);q.rotation.y=s>0?0:A;add(g,q,sx(x),sy(1341),s*Z(x<350?17.2:14.6))}P('shoe',add(sc,g),{zoom:7,el:.35})}
 {const g=new T.Group;for(const s of[-1,1])add(g,k.rbox(.32,.3,.09,.12,SAT,.03),sx(406),s*mm(6.4),sy(1297));P('asg45',add(top,g),{press:1,zoom:6})}
 const post=()=>{const g=new T.Group;g.add(k.cyl(23/px,.16,SAT));add(g,k.ring(.17,.09,.06,SIL),0,0,.16);add(g,k.cyl(.08,.42,SIL),0,0,.05);add(g,k.cyl(.15,.09,SIL),0,0,.42);return g};
 P('strap',L(1036,1320,14,post()),{zoom:7});P('strap',R(392,1342,14,post()));
 /* rear of the handle: tally window and switch on the slope */
 {const g=plane([(sx(1121)+sx(1222))/2,(sy(1322)+sy(1452))/2,0],[0,0,-1],[sy(1322)-sy(1452),sx(1222)-sx(1121),0]);add(g,k.rbox(mm(24),1.3,.05,.1,COV,.01),0,-.02,.07);
  {const q=new T.Group;q.add(k.rbox(mm(17),.2,.05,.09,k.mat('#d9dcda',{roughness:.2,emissive:'#7a1410',emissiveIntensity:.25})));P('tally',add(g,q,0,.72,.11),{zoom:6})}
  {const q=new T.Group;q.add(k.rbox(.52,.28,.012,.13,HOLE,0));q.add(k.frame(.58,.34,.03,.03,.16,SAT));const n=k.cyl(.06,.1,LEV);add(n,k.cyl(.03,.01,WHT),0,0,.1);add(q,n,.08,0,0);P('tallysw',add(g,q,0,.4,.12),{zoom:6})}}
 /* USB ports on the right of the handle, under rubber covers */
 {const pts=[[1052,1330,14],[1122,1322,10],[1215,1452],[1060,1482]];slab(pts,-22,-12,COV,.05);
  {const q=new T.Group;q.add(k.frame(.24,.52,.05,.02,.02,SIL));q.add(k.box(.2,.48,.012,HOLE));add(q,k.box(.05,.42,.04,k.mat('#2b6cd6')),-.03,0,.01);P('extusb',R(1100,1368,23.8,q),{zoom:7})}
  {const q=new T.Group;q.add(k.frame(.3,.3,.05,.03,.05,SIL));q.add(k.rbox(.26,.26,.012,.04,HOLE,0));add(q,k.box(.1,.1,.04,WHT),0,0,.01);P('pcusb',R(1108,1432,23.8,q),{zoom:7})}
  const c1=k.group(rt,-sx(1056),0,Z(24)),mk=(p)=>add(c1,(()=>{const s=rs(p.map(([x,y,r])=>[-(sx(x)-sx(1056)),sy(y),(r||0)/px]));return k.ext(s,.09,RUB,.03)})());mk([[1060,1336,10],[1118,1330,10],[1160,1395],[1060,1402]]);mk([[1060,1407],[1164,1400],[1200,1450],[1062,1470]]);add(c1,k.rbox(.14,.5,.12,.03,RUB),.04,sy(1430),0);doors.push(f=>c1.rotation.y=f*2.2)}
 /* viewfinder slide: bar, two rods, lever, knob, ring, shoe */
 {const bar=add(sc,k.rbox(mm(66),mm(14),mm(12),.12,SAT,.04),sx(318),sy(1504),0);bar.rotation.y=-A/2;bar.position.x=sx(352);add(sc,k.ext(rs(SP([[300,1448],[330,1448],[330,1530],[300,1530]])),Z(30),SAT,.04),0,0,Z(-15));for(const[q,s]of[[180,-1],[268,1]]){const b=k.cyl(17/px,(478-315)/px,SIL);b.rotation.y=A/2;add(sc,b,sx(315),sy(1509),fz(q));const h=k.face(null,'front',sx(306),0,0);add(h,scr(.13,SIL),fz(q),sy(1505),.0);add(h,k.cyl(.17,.08,SAT),fz(q),sy(1505),-.07);const c=k.cyl(.16,.03,SAT);c.rotation.y=A/2;add(sc,c,sx(470),sy(1509),fz(q))}}
 {const g=new T.Group;add(g,k.cyl(34/px,.4,SAT,{top:33/px}));const l=k.rbox(.2,.72,.14,.09,SAT,.03);l.rotation.z=-.62;add(g,l,.23,.36,.2);P('vflever',L(358,1506,34,g),{zoom:7})}
 {const g=new T.Group;add(g,k.cyl(.12,.14,SAT));add(g,k.knob(mm(8.8),.34,{mark:0,n:20,m:RUB}),0,0,.1);add(g,k.cyl(mm(7),.04,SAT),0,0,.44);P('vfknob',R(358,1512,33,g),{zoom:7})}
 {const cy=sy(1491),g=k.face(null,'front',sx(296),cy,0);const r=new T.Group;r.add(k.knob(mm(18),mm(13),{mark:0,n:56,m:RUB}));add(r,k.cyl(mm(15),.12,SAT),0,0,mm(13));P('vfring',add(g,r),{zoom:8,turn:1,at:[-mm(12),mm(12),mm(13)]});const q=new T.Group,z0=mm(18.2);
  for(const[a,b,c,d]of[[200,74,220.5,114],[221.5,72,248,110]]){const w=(c-a)/1.69/30,h=(d-b)/1.69/30,p=new T.Group;p.add(k.rbox(w,h,mm(4),.02,NIC,.01));add(p,k.rbox(w*.75,.09,.012,.02,DSIL,0),0,h/2-.17,mm(4)+.005);add(p,scr(.115,SIL),0,.0,mm(4));add(p,k.cyl(.055,.012,HOLE),a<210?.1:-.1,a<210?-.22:.2,mm(4)+.004);add(q,p,((a+c)/2-224)/1.69/30,(93-(b+d)/2)/1.69/30,0)}P('vfshoe',add(g,q,0,0,z0),{zoom:7})}

 /* ===== top: receiver slot, playback flap, vents ===== */
 const ty=q=>(460-q)/4.12/30; /* across, on the top drawing: + is the right side */
 {const g=new T.Group;add(g,k.rbox((1430-1300)/px+.1,mm(86),.12,.08,SAT,.03));add(g,k.rbox(.72,mm(76),.05,.06,BODY,.02),-.05,0,.12);for(const[x,y]of[[.42,1.05],[.42,.42],[.42,-.42],[.42,-1.05],[-.55,1.2],[-.55,-1.2]]){add(g,k.cyl(.1,.14,SAT),x,y,.02);add(g,scr(.07),x,y,.15)}P('wrslot',add(top,g,sx(1322),0,sy(1437)),{zoom:9,n:[0,0,1]})}
 {const a=[sx(772),sy(1545)],b=[sx(1000),sy(1484)],n=[-(b[1]-a[1]),b[0]-a[0],0],g=plane([(a[0]+b[0])/2,(a[1]+b[1])/2,Z(34)],[1,0,0].map((_,i)=>i?i==1?b[1]-a[1]:0:b[0]-a[0]),n),w=1.98,h=mm(36);add(g,k.rbox(w+.06,h+.06,.08,.06,SAT,.02),0,0,-.02);
  const B=(id,t,i,j,pts,led)=>{const q=new T.Group;q.add(k.rbox(.56,.38,.05,.04,LEV,.012));add(q,k.text(t,{h:.058}),0,.1,.054);for(const p of pts){const m=k.ext(rs(p),.004,WHT,0);m.userData.ink=1;add(q,m,led?.06:0,-.07,.05)}if(led)add(q,k.cyl(.022,.008,k.mat('#4be07a',{emissive:'#0f6a2c',emissiveIntensity:.6})),-.19,-.07,.05);P(id,add(g,q,(i-1)*.6,.21-j*.42,.06),{press:1,zoom:6.5})};
  const tri=(x,s)=>[[x-s*.05,.05],[x+s*.05,0],[x-s*.05,-.05]].map(p=>p),bx=(x,w)=>[[x-w,.05],[x+w,.05],[x+w,-.05],[x-w,-.05]];
  B('frev','F REV',0,0,[tri(-.05,-1),tri(.05,-1)],1);B('play','PLAY/PAUSE',1,0,[tri(-.07,1),bx(.03,.015),bx(.08,.015)],1);B('ffwd','F FWD',2,0,[tri(-.05,1),tri(.05,1)],1);B('prev','PREV',0,1,[bx(-.12,.012),tri(-.05,-1),tri(.05,-1)]);B('stop','STOP',1,1,[bx(0,.05)]);B('next','NEXT',2,1,[tri(-.05,1),tri(.05,1),bx(.12,.012)]);
  const hg=k.group(g,0,h/2,.14),c=k.group(hg,0,-h/2,0);c.add(k.rbox(w,h,.09,.08,COV,.03));add(c,k.rbox(.3,.1,.04,.03,SAT),-.7,-h/2,.02);doors.push(f=>hg.rotation.x=-f*1.95)}
 {const pt=(x,z,y)=>[sx(x),sy(y),z];for(let i=0;i<27;i++){const x=560+i*23,y=lin(TOP,x),y2=lin(TOP,x+20),g=plane([sx(x),sy(y)+.055,Z(-37)],[sx(x+20)-sx(x),sy(y2)-sy(y),0],[-(sy(y2)-sy(y)),sx(x+20)-sx(x),0]);add(g,k.rbox(.07,.42,.012,.03,HOLE,0))}
  const g=new T.Group;for(const x of[713,823]){const y=lin(TOP,x),s=Math.atan2(sy(lin(TOP,x+20))-sy(y),20/px);const q=new T.Group;q.add(k.rbox(.34,.3,.1,.07,SAT));add(q,k.cyl(.08,.012,HOLE),0,0,.1);const h=plane([sx(x),sy(y)+.05,Z(-31)],[Math.cos(s),Math.sin(s),0],[-Math.sin(s),Math.cos(s),0]);sc.remove(h);h.add(q);g.add(h)}P('mich',add(sc,g),{zoom:7,n:[0,1,-.3]})}

 /* ===== rear: battery plate ===== */
 const rp=plane([(sx(1430)+sx(1497))/2+.03,(sy(1480)+sy(2040))/2,0],[0,0,-1],[sy(1480)-sy(2040),sx(1497)-sx(1430),0]),oy=(sy(1480)+sy(2040))/2,B=(q,r,z,o)=>add(rp,o,rx(q),ry(r)-oy,z),bx=(x0,y0,x1,y1,d,m,z=0,r=.03)=>B((x0+x1)/2,(y0+y1)/2,z,k.rbox(rx(x1)-rx(x0),ry(y0)-ry(y1),d,r,m,.012));
 bx(146,76,304,337,.05,BODY,-.02);
 for(const[x0,x1]of[[151,169],[284,300]]){for(const[a,b]of x0<160?[[77,82],[106,128],[139,154],[164,178],[206,270],[283,303],[314,332]]:[[77,82],[139,154],[164,171],[248,270],[281,303]])bx(x0,a,x1,b,.012,HOLE,.03,.01);for(const y of[134,159,243,276,309])B(x0<160?158:293,y,.032,k.cyl(.02,.012,HOLE,{seg:10}))}
 {const g=new T.Group,q=(x0,y0,x1,y1,d,m,z)=>add(g,k.rbox(rx(x1)-rx(x0),ry(y0)-ry(y1),d,.03,m,.012),rx((x0+x1)/2),ry((y0+y1)/2)-oy,z);q(178,72,257,114,.13,SAT,.03);q(201,114,233,132,.1,SAT,.03);q(173,114,260,177,.09,BODY,.03);q(182,133,251,175,.05,SAT,.1);for(let i=0;i<8;i++)q(187+i*8,134,187.8+i*8,174,.012,HOLE,.15);for(const[x,y]of[[217,79],[167,105],[266,105],[184,168],[250,168]])add(g,scr(.08),rx(x),ry(y)-oy,y<100?.16:y<120?.06:.15);for(const x of[180,254])q(x-4,123,x+4,132,.012,HOLE,.12);P('adaptor',add(rp,g),{zoom:9})}
 {const g=new T.Group,q=(x0,y0,x1,y1,d,m,z,r=.02)=>add(g,k.rbox(rx(x1)-rx(x0),ry(y0)-ry(y1),d,r,m,.01),rx((x0+x1)/2),ry((y0+y1)/2)-oy,z);q(169,216,284,300,.1,SAT,.03,.06);q(262,120,284,235,.07,SAT,.03);
  add(g,k.frame(rx(271)-rx(201),ry(181)-ry(244),.16,.05,.05,SAT),rx(236),ry(212.5)-oy,.08);q(203,183,270,242,.012,HOLE,.13);
  /* V-shaped metal shoe with its contacts */
  add(g,k.ext(rs([[rx(206),ry(184)-oy],[rx(268),ry(184)-oy],[rx(252),ry(238)-oy],[rx(220),ry(238)-oy]]),.05,k.mat('#101112',{roughness:.25,metalness:.5}),.01),0,0,.13);q(226,223,246,235,.03,SIL,.18);for(const x of[232.5,239])q(x-.7,225,x+.7,237,.04,HOLE,.18);add(g,k.ext(rs([[rx(243),ry(212)-oy],[rx(252),ry(205)-oy],[rx(249),ry(216)-oy],[rx(245),ry(218)-oy]]),.03,SIL,.005),0,0,.18);for(const[x,y]of[[235,188],[208,233],[262,233]])add(g,scr(.11),rx(x),ry(y)-oy,.18);
  q(150,190,202,204,.06,SAT,.03);q(143,180,150,201,.2,SAT,.03);{const t=k.text('▶',{h:.1});add(g,t,rx(146.5),ry(188)-oy,.24)}q(169,240,177,272,.24,SAT,.05);q(296,293,302,318,.2,SAT,.03);
  P('battery',add(rp,g),{zoom:10})}
 {const g=rp,q=(x0,y0,x1,y1,d,m,z)=>bx(x0,y0,x1,y1,d,m,z);q(199,305,274,340,.06,SAT,.02);q(201,314,272,336,.26,SAT,.04);q(203,317,269,326,.02,BODY,.3);for(let i=0;i<6;i++)B(210+i*10.5,313,.2,k.cyl(.04,.06,DSIL));for(const x of[208,263])B(x,308,.08,scr(.08));for(const x of[195,277])B(x,329,.04,scr(.06))}

 /* ===== rear connector panel ===== */
 const rc=k.face(null,'rear',sx(1506),0,0),K=(id,q,r,o,x={})=>P(id,add(rc,o,rx(q),ry(r),.055),{zoom:6.5,...x}),N=(s,q,r,h=.055,o={})=>add(rc,k.text(s,{h,...o}),rx(q),ry(r),.058);
 add(rc,k.ext(rs([[rx(130),ry(340),.08],[rx(312),ry(340),.1],[rx(345),ry(350),.3],[rx(355),ry(368),.3],[rx(355),ry(410),.3],[rx(338),ry(433),.2],[rx(130),ry(435),.05],[rx(110),ry(418),.2],[rx(108),ry(372),.2]]),.045,PAN,.01),0,0,-.0);
 add(rc,k.ext(rs([[rx(338),ry(340),.1],[rx(352),ry(343),.5],[rx(376),ry(360),.6],[rx(388),ry(378),.5],[rx(388),ry(407),.4],[rx(374),ry(418),.5],[rx(345),ry(434),.3],[rx(338),ry(434),.05]]),.045,COV,.01),0,0,-.005);
 for(const[x,y]of[[143.5,354.6],[159,378],[219.6,363.3],[271.7,363.3],[302.5,351],[179.3,383.6],[218.8,384],[257.8,384.6],[302.5,388],[297,396.8],[205,420.2],[244.9,420.7],[284.4,420.4],[314,420]])add(rc,scr(.045),rx(x),ry(y),.055);for(const[x,y]of[[169,353.6],[283.8,353.6]])add(rc,scr(.085),rx(x),ry(y),.055);
 {const g=new T.Group;g.add(k.cyl(.2,.03,BLK));add(g,k.ring(.15,.1,.05,SIL),0,0,.02);add(g,k.ring(.09,.05,.05,DSIL),0,0,.02);add(g,k.cyl(.05,.03,HOLE),0,0,.02);K('earphone',120.9,373.8,g)}
 K('dcout',152.4,366,(()=>{const g=new T.Group;g.add(k.ring(.19,.15,.36,SIL));add(g,hir(.17,'4'),0,0,.24);return g})());N('12V 1.8A',146,383);N('SDI OUT',324,392.3,.045);N('1',325.4,387.3,.045);N('2',325.4,397.5,.045);add(rc,k.box(.01,.28,.004,WHT),rx(334.7),ry(392.3),.056);add(rc,k.box(.05,.01,.004,WHT),rx(333.3),ry(392.3),.056);
 {const g=new T.Group;g.add(k.rbox(mm(24),mm(22),.06,.03,NIC));add(g,k.ring(mm(9.4),mm(8.2),.36,SAT),0,0,.05);add(g,k.cyl(mm(8.2),.03,BLK),0,0,.06);for(const[x,y]of[[-.03,.14],[.13,.05],[.14,-.09],[0,-.17]])add(g,k.cyl(.028,.3,SIL,{seg:14}),x,y,.06);for(const s of[-1,1])add(g,scr(.07),-s*mm(9),s*mm(8.2),.06);K('dcin',151.7,405.4,g)}
 {const g=new T.Group;for(const[x,y]of[[334.7,375.2],[334.1,408.6]]){const q=new T.Group;q.add(k.cyl(.235,.05,SAT));add(q,bnc(.21),0,0,.02);add(g,q,rx(x),ry(y),.055)}P('sdiout',add(rc,g),{zoom:6.5});const g2=new T.Group;for(const[x,y]of[[371.5,375.9],[371.5,409.2]]){const q=new T.Group;q.add(k.cyl(.235,.05,SAT));add(q,bnc(.21),0,0,.02);add(g2,q,rx(x),ry(y),.055)}P('sdiout34',add(rc,g2),{zoom:6.5})}
 N('SDI OUT',369,392.6,.045);N('3',361.4,388,.045);N('4',361.4,397.4,.045);add(rc,k.box(.01,.24,.004,WHT),rx(379.5),ry(392.6),.056);add(rc,k.box(.05,.01,.004,WHT),rx(378),ry(392.6),.056);
 {const s=new T.Group,p=new T.Group,x3=new T.Group;for(const[a,b,c]of[[189,210.4,192.2],[241.2,262.5,231.4]]){const q=new T.Group;q.add(k.rbox(.26,.18,.03,.02,ORG));const n=k.rbox(.06,.14,.06,.015,WHT,.005);add(q,n,-.08,0,.03);add(s,q,rx(a),ry(365.4),.055);const w=new T.Group;w.add(k.rbox(.07,.14,.012,.035,HOLE,0));add(w,k.cyl(.028,.05,LEV),0,.02,.0);add(p,w,rx(b),ry(364.6),.055);add(x3,xlrF(mm(8.9),3),rx(c),ry(402.8),.055);N('LINE',a-9.7,357.5,.042);{const t=add(rc,k.rbox(.2,.13,.004,.01,WHT,0),rx(a),ry(354.6),.052);N('AES/\nEBU',a,354.6,.04,{color:'#0c0d0e'}).position.z=.066}N('MIC',b-2.3,357.5,.042);N('+48V',b-7.3,362.5,.034);N('OFF',b-6.5,366.2,.034);N(a<215?'CH1':'CH2',a<215?176:215.4,418,.042);N(a<215?'1/2':'3/4',a<215?176:215.4,422,.04)}
  P('insel',add(rc,s),{zoom:6});P('phantom',add(rc,p),{zoom:6,at:[rx(210.4),ry(364.6),.1]});P('audioinx',add(rc,x3),{zoom:7})}N('AUDIO IN',217.5,426,.06);N('AUDIO OUT',268.8,426,.06);N('REMOTE',302.5,426.2,.055);N('SDI IN',282.5,369.4,.05);
 {const g=new T.Group,r=mm(10);g.add(k.ring(r,r*.84,.14,SIL));g.add(k.cyl(r*.84,.02,BLK));for(const[x,y]of[[-.42,.12],[-.3,-.22],[0,-.36],[.3,-.22],[.42,.12]])add(g,k.cyl(.024,.12,SIL,{seg:12}),x*r,y*r,.02);add(g,k.rbox(.14,.12,.1,.02,SIL),0,r*1.12,0);K('audioout',271.5,402,g)}
 K('remote',305.7,408.6,(()=>{const g=new T.Group;g.add(k.ring(.215,.18,.3,SIL));add(g,hir(.19,'8'),0,0,.2);return g})());{const g=new T.Group;g.add(k.cyl(.29,.04,SAT));add(g,bnc(.26),0,0,.02);K('sdiin',302.3,369.9,g)}
 P('tally',add(rc,k.rbox(.12,.12,.03,.05,k.mat('#7a2a26',{roughness:.3,emissive:'#5a0c06',emissiveIntensity:.5})),rx(174.8),ry(431),.05));
 {const g=new T.Group;add(g,k.rbox(mm(56),.16,.5,.04,SAT,.03),0,0,0);add(g,k.box(mm(50),.02,.45,LEV),0,.08,.02);P('botcover',add(rc,g,rx(233),ry(434),.02),{zoom:7})}

 /* ===== shoulder pad ===== */
 {const g=new T.Group,s=rs(SP([[655,2112],[640,2136],[602,2198,10],[600,2222,10],[612,2229,6],[640,2228,10],[690,2192,60],[750,2163,60],[815,2156,60],[890,2167,60],[950,2200,30],[1020,2216],[1075,2234,6],[1168,2228,8],[1172,2214,8],[1060,2112]]));add(g,k.ext(s,Z(88),RUB,.12),0,0,Z(-44));add(g,k.ext(rs(SP([[640,2100],[1130,2100],[1110,2124],[650,2124]])),Z(80),SAT,.02),0,0,Z(-40));const b=k.face(null,'bottom',0,0,0);sc.remove(b);g.add(b);add(b,k.rbox(.9,.36,.03,.16,BLK,0),sx(815),0,-sy(2156)+.12);add(b,k.rbox(.5,.18,.07,.05,DSIL),sx(800),0,-sy(2156)+.14);P('pad',add(sc,g),{zoom:13,n:[0,-.25,1]})}
 build.set=f=>doors.forEach(d=>d(f));

 /* ---------- connector types ---------- */
 function hir(r,n){const g=new T.Group;g.add(k.ring(r,r*.72,.07,n=='8'?SAT:SIL));g.add(k.cyl(r*.72,.012,HOLE));add(g,k.ring(r*.66,r*.58,.05,DSIL),0,0,.005);for(const a of[.5,1.57,2.64,3.9,5.5])add(g,k.box(r*.16,r*.1,.05,DSIL),Math.cos(a)*r*.66,Math.sin(a)*r*.66,.03).rotation.z=a;add(g,k.cyl(r*.52,.03,BLK),0,0,.005);
  const u=r*.2,L4={'12':[[-.5,1.5],[.5,1.5],[-1.5,.5],[-.5,.5],[.5,.5],[1.5,.5],[-1.5,-.5],[-.5,-.5],[.5,-.5],[1.5,-.5],[-.5,-1.5],[.5,-1.5]],'4':[[-.7,.7],[.7,.7],[-.7,-.7],[.7,-.7]],'8':[[0,0],...Array.from({length:7},(_,i)=>[Math.sin(i/7*2*A)*1.7,Math.cos(i/7*2*A)*1.7])]}[n];
  for(const[x,y]of L4)add(g,n=='8'?k.cyl(u*.3,.01,GOLD,{seg:10}):k.box(u*.55,u*.55,.01,GOLD),x*u,y*u,.035);return g}
 function xlrF(r,n){const g=new T.Group;g.add(k.ring(r,r*.8,.09,SIL));g.add(k.cyl(r*.8,.02,BLK));g.add(k.cyl(r*.68,.05,SAT));add(g,k.rbox(r*.86,r*.4,.08,.03,n==5?SIL:SAT,.015),0,r*1.24,.02);add(g,k.box(r*.62,r*.24,.05,DSIL),0,r*.92,.01);
  const p=n==5?[[-.42,.12],[-.32,-.22],[0,-.4],[.32,-.22],[.42,.12]]:[[-.37,0],[.37,0],[0,-.43]];for(const[x,y]of p)add(g,k.cyl(r*(n==5?.08:.115),.008,HOLE,{seg:18}),x*r,y*r,.05);add(g,k.box(r*1.0,r*.2,.012,DSIL),0,r*.55,.05);return g}
 function bnc(r=.24){const g=new T.Group;g.add(k.cyl(r,.06,SIL,{seg:48,top:r*.93}));g.add(k.cyl(r*.72,.36,DSIL,{seg:36}));add(g,k.ring(r*.72,r*.6,.05,SIL),0,0,.33);for(const s of[-1,1]){const l=k.cyl(r*.12,.08,SIL,{seg:12});l.rotation.y=s*A/2;add(g,l,s*r*.66,0,.27)}add(g,k.cyl(r*.58,.012,HOLE),0,0,.352);add(g,k.ring(r*.42,r*.2,.012,M('#b9b5a6',.7,0)),0,0,.36);add(g,k.cyl(r*.1,.02,GOLD,{seg:12}),0,0,.36);return g}
}
const url='https://www.adorama.com/col/productManuals/SOPXWZ450.pdf',img=n=>'https://www.adorama.com/images/Large/sopxwz450'+n+'.jpg';
Guide({title:'Sony PXW-Z450',maker:'Sony',intro:'A 4K shoulder camcorder that records on SxS cards. Click any part to see what it does.',example:'timecode',
 manual:{name:'PXW-Z450 operating instructions (PDF)',url,date:'Sony, 2016, document 4-693-039-12 (1), software version 2.0. This copy is hosted by the dealer Adorama',note:'Page links open a copy of the PDF that the dealer Adorama hosts. The product pictures were used only to check the shape of the 3D model.'},
 door:{open:'Open the covers',close:'Close the covers',set:f=>build.set?.(f)},
 groups:[{id:'side',n:'Operator\'s side',zoom:8},{id:'front',n:'Lens and front',zoom:8},{id:'lcd',n:'Screen',zoom:8},{id:'audio',n:'Timecode and sound',zoom:7},{id:'menu',n:'Menu controls',zoom:7,open:1},{id:'play',n:'Playback and thumbnails',zoom:7,open:1},{id:'top',n:'Handle and viewfinder',zoom:8},{id:'cards',n:'Memory cards',zoom:8,open:1},{id:'right',n:'Right side and base',zoom:8},{id:'rear',n:'Rear and power',zoom:7}],
 views:{three:{n:'Overview',az:-38,el:16,d:25,t:[0,-.1,0]},side:{n:'Operator\'s side',az:0,el:4,d:24,t:[0,-.05,0]},front:{n:'Front',az:-90,el:4,d:21,t:[-4,0,0]},rear:{n:'Rear',az:90,el:5,d:20,t:[4,0,0]},right:{n:'Right side',az:180,el:4,d:24,t:[0,-.05,0]},top:{n:'Top',az:0,el:80,d:25}},
 center:[0,.1,0],floor:sy(2266)-.02,dist:26,controls,build,start:{n:'Pick a control',what:'Drag to turn the camcorder. Click a button, switch or connector to read what it does, or start with the buttons below the model.'},
 tasks:[
 {n:'Make the picture brighter or darker with gain',say:'raise gain, lower gain, less gain, more gain, too dark, noisy, versterking',steps:['Move the GAIN switch to L, M or H. From the factory these are 0, 6 and 12 dB, so L is the least gain and H the most.','To change the values, open Operation > Gain Switch.'],c:['gain'],go:G('Gain Switch','Gain<L>'),p:[6,93]},
 {n:'Set the white balance automatically',say:'white card, awb, colours look wrong, witbalans',steps:['Set GAIN to L, OUTPUT/DCC to CAM and WHITE BAL to A or B.','Choose the filter for the light.','Fill the middle of the picture with something white in the same light as your subject, and set the iris.','Push AUTO W/B BAL to WHITE and wait for OK.'],c:['awb','whitebal','gain','filter'],go:'act:awb',p:37},
 {n:'Set the black balance',say:'zwartbalans',steps:['Set OUTPUT/DCC to CAM.','Push AUTO W/B BAL to BLACK and wait for OK. This does not work while you record.'],c:['awb','output'],go:'act:abb',p:37},
 {n:'Darken a bright scene with the ND filter',say:'too bright, overexposed, neutral density, te licht',steps:['Turn the FILTER knob to 2, 3 or 4. They let through 1/4, 1/16 and 1/64 of the light.'],c:['filter'],p:5},
 {n:'Change the shutter speed',say:'motion blur, sharper movement, sluitertijd',steps:['Push SHUTTER from ON to SELECT to see the setting.','Push SELECT again within about three seconds to go to the next one.'],c:['shutter'],go:'act:sel',p:39},
 {n:'Format a card',say:'erase card, empty card, wipe, kaart wissen',steps:['Open Operation > Format Media.','Choose slot A or B, then Execute. This erases everything on the card.'],c:['sxs','menuknob'],go:G('Format Media'),p:28},
 {n:'Record in 4K',say:'uhd, qfhd, 2160p, ultra hd',steps:['Open Operation > Format and set File System to exFAT.','Choose XAVC-I 3840×2160P or XAVC-L 3840×2160P under Rec Format.','For XAVC-I 4K, use an SxS PRO+ card.'],c:['sxs','menuknob'],go:G('Format','Rec Format'),p:[27,89]},
 {n:'Copy clips to a USB drive',say:'backup, hard disk, ssd, usb stick, offload, kopie',steps:['Connect the drive to the external device connector.','Open Operation > USB and choose a folder.','Choose the card under Copy to USB.'],c:['extusb'],go:G('USB','Copy to USB'),p:125},
 {n:'Remove bands from camera flashes',say:'flash band, strobe, half bright frame, flits',steps:['Set the SHUTTER switch to OFF.','Set Operation > Flash Band Reduce to On.'],c:['shutter'],go:G('Flash Band Reduce'),p:97},
 {n:'Choose the recording format',say:'resolution, frame rate, codec, opnameformaat',steps:['Open Operation > Format.','Set Frequency and File System first.','Choose the format under Rec Format.'],c:['menuknob'],go:G('Format','Rec Format'),p:89},
 {n:'Set the timecode',say:'time code, tc, tijdcode',steps:['Set DISPLAY to TC, PRESET/REGEN/CLOCK to PRESET and F-RUN/SET/R-RUN to SET.','Change the flashing digit with the arrow buttons.','Switch to F-RUN or R-RUN.'],c:['frun','regen','display','arrows'],p:43},
 {n:'Set the sound level by hand',say:'audio too loud, too quiet, volume, geluid',steps:['Set AUDIO SELECT to MANUAL for the channel.','Turn its LEVEL knob until normal sound reaches about -20 dB on the meter.'],c:['sel12','level12'],p:41},
 {n:'Switch 48 V power for a microphone on or off',say:'phantom power, fantoomvoeding',steps:['Set the AUDIO IN selector at the rear to MIC.','Set the +48V/OFF switch to +48V for a microphone that needs power, or to OFF for one that does not.'],c:['insel','phantom'],p:11}],
 menus:{frame:'menu.html',title:'Viewfinder and web menus',intro:'A working copy of the camcorder menu, so you can practise before you touch a real one. Turn and push the knob, or choose a page from the list. It has all 79 menu pages with their choices, and the factory values where Sony gives them. The web menu for a phone or computer is there too, drawn after the pictures in the manual.',tabs:[...tabs,...SONYWEB450(url).map(WEBUI.tab)]},
 modelNote:'The size and the operator\'s side follow Sony\'s dimension drawing, which has the same shape as that of the PXW-X400. The rear connectors follow the drawing on page 11. The front and right side follow Sony\'s product pictures. No maker logos are shown.',
 unsure:['The underside. It is worked out from the side drawing.','The exact size and depth of the parts behind the three covers. Their order follows Sony\'s small drawings.','The contacts inside the round connectors.'],
 gaps:['In the web menu, these parts have no picture in the manual and are left out: Media Info, the sign-in window, the message texts, the window that edits a streaming preset, and the Sony Ci window. The Wi-Fi remote control has pictures on pages 69 and 70, and is not in the practice menu.','The lens, viewfinder and microphone are sold separately and are not on the model.','The thumbnail screen itself is not in the simulator. Pages 77 to 82 of the manual describe it.','Where the manual gives no factory value, the simulator leaves the value empty. The status screens and the viewfinder show Sony\'s own example values.','The manual describes these screens in words only, so the simulator tells what happens and does not draw them: messages, confirmations, file lists, the function list for the buttons, and Edit User Menu.','Sony states a width of 170 mm for this camcorder and 150 mm for the PXW-X400, although the dimension drawings look the same. The drawing of the rear on page 11 is wider by one block on the right, where SDI OUT 3 and 4 are. The model puts the extra width there. How that block runs into the right side follows a small product picture.','Page 112 gives two names for the factory setting of the ONLINE button: the setting Network Client Mode, and the function automatic transfer of proxy clips.','The menu list on page 103 names CH2 Wind Filter twice. Its text shows that the second one is channel 3, so the guide says CH3 Wind Filter. On page 93, the Turbo gain list says 8dB between 12dB and 24dB. The guide uses 18dB, as in the other lists.','The manual says that the EXPAND button comes in a later upgrade. We found no newer manual.','The small text beside some switches cannot be read in any Sony source we found, so it is left off the model: GAIN, WHITE BAL, OUTPUT/DCC, MONITOR, DISPLAY, POWER and LIGHT. The explanation gives the positions by name, not which way they point.','In Sony\'s dimension drawing the handle sits about 9 mm further to the right than in its pictures. The model follows the pictures.','Sony shows the playback buttons, the menu switches and the card slots behind their covers only in small drawings. Their order and labels follow those drawings, but their exact size and depth are estimated.'],
 sources:[['body from the right',''],['right side','_1'],['operator\'s side','_2'],['front, operator\'s side','_3'],['front, right side','_4']].map(([n,i])=>({n:'Sony product picture, '+n+' (hosted by Adorama)',url:img(i)}))});
}

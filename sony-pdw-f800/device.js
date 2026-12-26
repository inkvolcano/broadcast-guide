/* Sony PDW-F800 and PDW-700. Source: operating instructions, 1st edition (revised 4), 2010. Printed page = PDF page. One model with two versions; ver '700' leaves out the CC filter ring and names the fifth button COLOR TEMP. */
{
/* link to a menu setting by its names; fails here if menus.js no longer has it */
const G=(id,n)=>{for(const m in MENU)for(const p of MENU[m])if(p.id==id&&(!n||p.items.some(i=>i.n==n)))return n?id+'|'+n:id;throw Error('No menu item '+id+' '+n)};
const ASG='Choose its job under OPERATION > ASSIGNABLE SW. From the factory it does nothing.';
const F=['F800'],S=['700'];
const allControls=[
/* lens and front */
{id:'rec',n:'REC START button',label:'REC START',g:'front',what:'Starts recording. Press it again to stop.',use:'The REC or VTR button on the lens does the same. The shortest clip is 2 seconds, and a disc holds up to 300 clips.',warn:'Do not remove the battery while the ACCESS indicator is lit. The last seconds of the recording can be lost.',p:[17,84,85],k:'record'},
{id:'shutter',n:'SHUTTER selector',label:'OFF / ON / SELECT',g:'front',what:'Turns the electronic shutter on and steps through the speeds.',pos:[['OFF','No electronic shutter'],['ON','Shutter on'],['SELECT','Flick to step to the next speed or mode']],use:'The setting shows in the viewfinder for about three seconds. Flick to SELECT again in that time to go on. In ECS and SLS mode, the MENU knob sets the value. ECS removes the bands when you film a screen, and SLS is for low light.',warn:'With auto iris, a faster shutter opens the iris wider, so less of the picture is in focus. It can also make flicker under fluorescent light worse.',p:[17,66,67],go:G('O:SHT ENABLE','SHUTTER ECS'),try:[['ON','sw:SHUTTER:ON'],['OFF','sw:SHUTTER:OFF']]},
{id:'filtercc',m:F,n:'FILTER selector, outer knob (CC)',g:'front',what:'Puts one of four colour filters in place, to match the colour of the light.',pos:[['A','Cross filter: bright points get a cross of light'],['B','3200K'],['C','4300K'],['D','6300K']],use:'White balance is stored for each CC filter in memory A and in memory B.',p:[17,18,64],k:'colour temperature color correction star filter',try:[['3200K','sw:CC:B'],['4300K','sw:CC:C'],['6300K','sw:CC:D']]},
{id:'filter',n:'FILTER selector for ND',g:'front',what:'Puts a grey filter in place, to darken bright scenes. On the PDW-F800 this is the inner knob.',pos:[['1','Clear, no filter'],['2','1/4 ND'],['3','1/16 ND'],['4','1/64 ND']],use:'Choose the filter before you set white balance. On the PDW-700 the camcorder can store a white balance for each position.',p:[17,18,62],k:'neutral density too bright',go:G('O:WHITE SETTING','FILTER WHT MEM'),try:[['Clear','sw:ND:1'],['1/4','sw:ND:2'],['1/16','sw:ND:3'],['1/64','sw:ND:4']]},
{id:'menuknob',n:'MENU knob',g:'front',what:'Moves through the menus and changes values.',pos:[['Turn','Moves to the next page or item, or changes a value'],['Push','Opens or confirms']],use:'Hold it down while you set MENU ON/OFF to ON, and the TOP menu appears. In the GUI screens it works like SET/S.SEL. With IRIS OVERRIDE at ON and no menu open, it makes auto iris lighter or darker.',p:[18,70,205,206],try:[['Open the menu','menu'],['Open the TOP menu','top']]},
{id:'awb',n:'AUTO W/B BAL switch',label:'WHT / BLK',g:'front',what:'Sets white or black balance automatically.',pos:[['WHT','Sets the white balance and stores it in memory A or B'],['BLK','Sets the black level and the black balance']],use:'Set OUTPUT/DCC to CAM first. For WHT, set WHITE BAL to A or B.',warn:'With WHITE BAL at PRST the WHT side does nothing.',p:[18,61,62],k:'white balance black balance awb abb',go:G('O:WHITE SETTING','WHITE SWITCH <B>')},
{id:'miclevel',n:'MIC LEVEL control',label:'MIC LEVEL',g:'front',what:'Sets the recording level of audio channels 1 to 4.',use:'Set AUDIO SELECT to MANUAL for the channel. AUDIO-3 in the MAINTENANCE menu chooses which knob controls which input.',warn:'If the menu links this control to a LEVEL knob, no sound is recorded on that channel when either one is at 0.',p:[18,73],go:G('M:AUDIO-3','MIC CH1 LEVEL')},
{id:'earfront',n:'EARPHONE jack at the front',label:'EARPHONE',g:'front',what:'Lets you hear the sound, and the alarm tone, in mono.',spec:[['Connector','Mono minijack']],use:'It is under this cap. You can use it together with the jack at the rear. Plugging in an earphone turns the speaker off.',p:18,k:'headphones'},
{id:'mount',n:'Lens mount',g:'front',what:'Where the lens attaches.',spec:[['Type','Special bayonet mount']],p:17},
{id:'lenslever',n:'Lens locking lever',g:'front',what:'Turns the mount ring to lock the lens in place. Push it up to take off the lens cap.',warn:'After you lock the lens, also use the securing rubber, or the lens can come off.',p:17},
{id:'mountrubber',n:'Lens mount securing rubber',g:'front',what:'Keeps the locked lens mount from coming loose. After you lock the lens, pull it over the lower of the two projections.',p:16},
{id:'cap',n:'Lens mount cap',g:'front',what:'Keeps dust out when no lens is fitted. Push the locking lever up to take it off.',p:17},
{id:'lensclamp',n:'Lens cable clamp',g:'front',what:'Holds the lens cable.',p:16},
{id:'lensconn',n:'LENS connector',label:'LENS',g:'front',what:'Takes the lens cable.',spec:[['Connector','12-pin']],warn:'Turn the camcorder off before you connect the cable. If the cable is loose, black balance can come out wrong, because the camcorder cannot close the iris.',p:[16,61]},
{id:'micin',n:'MIC IN connector',label:'MIC IN +48V',g:'front',what:'Input for a stereo microphone at the front.',spec:[['Connector','XLR 5-pin, female'],['Power','+48 V'],['Level','-60 dBu']],use:'Set AUDIO IN of the channel to FRONT to record it. FRONT MIC SELECT chooses stereo or mono.',p:[16,73],k:'phantom microphone',go:G('M:AUDIO-1','FRONT MIC SELECT')},
/* operator's side */
{id:'filterplate',n:'FILTER table',label:'FILTER',g:'side',what:'Lists what each position of the FILTER selector does.',p:18},
{id:'asg1',n:'ASSIGN 1 switch',label:'ASSIGN. 1',g:'side',what:'A push button that does whatever you choose, such as auto tracing white balance or turbo gain.',use:ASG,p:[19,221],go:G('O:ASSIGNABLE SW','ASSIGN SW <1>'),k:'custom button'},
{id:'asg2',n:'ASSIGN 2 switch',label:'ASSIGN. 2',g:'side',what:'A slide switch that does whatever you choose. It has a shorter list of functions than the push buttons.',use:ASG,warn:'This switch goes before the menu. You cannot change the same setting in the menu while it is assigned here.',p:[19,221,223],go:G('O:ASSIGNABLE SW','ASSIGN SW <2>'),k:'custom button'},
{id:'asg5',m:F,n:'ASSIGN 5 switch',label:'ASSIGN. 5',g:'side',what:'A push button that does whatever you choose.',use:ASG,p:[19,221],go:G('O:ASSIGNABLE SW','ASSIGN SW <5>'),k:'custom button'},
{id:'asg5',m:S,n:'COLOR TEMP. button',label:'COLOR TEMP.',g:'side',what:'Press it to light it and change the colour temperature.',use:'With WHITE BAL at PRST it sets 5600K from the factory. You can choose 3200K, 4300K, 5600K or 6300K, or give the button another job, on the ASSIGNABLE SW page.',p:[19,63,221],go:G('O:ASSIGNABLE SW','COLOR TEMP SW'),k:'5600k daylight custom button'},
{id:'alarm',n:'ALARM knob',label:'ALARM',g:'side',what:'Sets the volume of the warning tone in the speaker and earphones.',use:'At the minimum you hear nothing, unless MIN ALARM VOL is at SET.',p:19,go:G('M:AUDIO-1','MIN ALARM VOL')},
{id:'monitor',n:'MONITOR knob',label:'MONITOR',g:'side',what:'Sets the volume of all other sound in the speaker and earphones.',p:19,k:'volume loudspeaker headphones'},
{id:'monsw',n:'MONITOR switches',label:'MONITOR',g:'side',what:'Choose which channels you hear. AUDIO OUT follows this choice.',pos:[['Lower switch CH-1/2','Listen to channels 1 and 2'],['Lower switch CH-3/4','Listen to channels 3 and 4'],['Upper switch CH-1/CH-3','Only the first of the two channels'],['Upper switch MIX','Both channels'],['Upper switch CH-2/CH-4','Only the second of the two channels']],use:'For stereo, use the rear EARPHONE jack and set HEADPHONE OUT to STEREO.',p:[19,20,31],go:G('M:AUDIO-1','HEADPHONE OUT')},
{id:'speaker',n:'Built-in speaker',g:'side',what:'Plays the sound while you record or play back, and sounds the alarms. It goes quiet when you plug in an earphone.',p:21,go:G('M:AUDIO-1','SP ATT LEVEL')},
{id:'vdr',n:'VDR switch',label:'SAVE / STBY',g:'side',what:'Chooses whether the disc keeps turning while you are not recording.',pos:[['SAVE','The disc stops. The battery lasts longer'],['STBY','Recording starts at once when you press REC START']],warn:'At SAVE, a sound of the drive can be recorded at the start of a clip.',p:20,k:'standby save battery'},
{id:'gain',n:'GAIN selector',label:'L / M / H',g:'side',what:'Makes the picture brighter electronically in low light.',pos:[['L','0 dB from the factory'],['M','6 dB from the factory'],['H','12 dB from the factory']],use:'Choose other values under OPERATION > GAIN SW.',p:[20,220],k:'iso sensitivity brightness',go:G('O:GAIN SW','GAIN LOW'),try:[['L','sw:GAIN:L'],['M','sw:GAIN:M'],['H','sw:GAIN:H']]},
{id:'output',n:'OUTPUT/DCC switch',label:'DCC / BARS / CAM',g:'side',what:'Sends the camera picture or colour bars to the recorder, viewfinder and monitor.',pos:[['BARS','Colour bars'],['CAM','The camera picture. Here you can also turn DCC on or off']],use:'DCC, dynamic contrast control, brings back detail in very bright areas.',p:20,k:'colour bars color bars test pattern dcc',go:G('M:DCC ADJUST','DCC FUNCTION SEL')},
{id:'whitebal',n:'WHITE BAL switch',label:'PRST / A / B',g:'side',what:'Chooses the white balance.',pos:[['PRST','A fixed value, 3200K from the factory'],['A or B','The value you stored with AUTO W/B BAL'],['B with ATW','Follows the light by itself, if WHITE SWITCH <B> is at ATW']],p:[20,62,65],go:G('O:WHITE SETTING','WHITE SWITCH <B>'),try:[['PRST','sw:WHITE BAL:PRST'],['A','sw:WHITE BAL:A'],['B','sw:WHITE BAL:B']]},
{id:'power',n:'POWER switch',label:'ON / OFF',g:'side',what:'Turns the camcorder on and off.',p:15},
/* screens */
{id:'lcd',n:'LCD monitor',g:'lcd',what:'Shows the camera or playback picture, or the status: format, timecode, sound levels, disc and battery left.',spec:[['Size','3.5 inches'],['Pixels','250,880']],use:'Press DISP SEL to change what it shows. The model shows the status display with Sony\'s example values.',p:[21,24,274],k:'screen display',try:[['Show the status display','status']]},
{id:'mono',n:'Monochrome LCD',g:'lcd',what:'Always shows the counter, the disc space left and the battery left.',use:'BRIGHT turns its light on and off.',p:[22,24,25,26],k:'timecode display battery',try:[['Show it','mono']]},
{id:'warning',n:'WARNING indicator',label:'WARNING',g:'lcd',what:'Lights or flashes when something is wrong with the disc recorder.',p:[22,262]},
{id:'access',n:'ACCESS indicator',label:'ACCESS',g:'lcd',what:'Lights while the disc is being read or written.',warn:'Do not remove the battery while it is lit.',p:[22,84]},
{id:'dispsel',n:'DISP SEL/EXPAND button',label:'DISP SEL / EXPAND',g:'lcd',what:'Steps through three displays on the LCD monitor.',pos:[['CHAR','Picture with the same texts as the viewfinder'],['MONI','Picture only'],['STATUS','Counter, warnings and sound levels, without a picture']],use:'On the thumbnail screen it divides the chosen clip into 12 parts, and shows the first frame of each. Press again to divide further, up to three times. Hold SHIFT to go back a step.',p:[22,23]},
{id:'hold',n:'HOLD/CHAPTER button',label:'HOLD / CHAPTER',g:'lcd',what:'Freezes the time on the counter. The timecode itself runs on. Press again to release it.',use:'On the thumbnail screen it lists the frames that have a shot mark.',p:23},
{id:'reset',n:'RESET/RETURN button',label:'RESET / RETURN',g:'lcd',what:'Sets the counter, timecode or user bits to zero, whichever DISPLAY shows.',use:'For timecode and user bits, set the timecode switches to PRESET and SET first. On the thumbnail screen it goes back to the previous screen.',p:23},
{id:'display',n:'DISPLAY switch',label:'COUNTER / TC / U-BIT',g:'lcd',what:'Chooses what the counter shows.',pos:[['COUNTER','Time recorded or played'],['TC','Timecode'],['U-BIT','User bits']],p:23,k:'timecode counter',try:[['COUNTER','sw:DISPLAY:COUNTER'],['TC','sw:DISPLAY:TC'],['U-BIT','sw:DISPLAY:U-BIT']]},
{id:'bright',n:'BRIGHT button',label:'BRIGHT',g:'lcd',what:'Changes the brightness of the LCD monitor and lights the monochrome LCD.',pos:[['H','Bright, for daylight outdoors'],['M','Between H and L'],['L','For indoors, or outdoors at night'],['OFF','Both lights off, and the LCD monitor shows nothing']],p:23},
/* menu corner */
{id:'menucover',n:'Menu cover',g:'cov',what:'Covers the menu switches and the "Memory Stick" slot.',use:'Closing it sets MENU ON/OFF to OFF.',p:21},
{id:'status',n:'STATUS switch',label:'ON/SEL / OFF',g:'cov',what:'Shows status screens in the viewfinder: ABNORMAL, SYSTEM, FUNCTION and AUDIO.',pos:[['ON/SEL','Push up for the next screen. Each one stays for about 10 seconds'],['OFF','Push down to clear the screen']],use:'It works only while MENU ON/OFF is at OFF. SET STATUS in the OPERATION menu chooses the screens.',p:[20,219],go:G('O:SET STATUS','STATUS ABNORMAL')},
{id:'menuon',n:'MENU ON/OFF switch',label:'MENU OFF / ON',g:'menu',what:'Shows or hides the menus.',pos:[['ON','Shows the menu in the viewfinder and on the LCD monitor'],['OFF','Hides it']],use:'If the LCD monitor shows no menu, press DISP SEL until it is at CHAR.',p:[21,205],try:[['ON','menu'],['OFF','off']]},
{id:'menucancel',n:'CANCEL/PRST/ESCAPE switch',label:'CANCEL/PRST / ESCAPE',g:'menu',what:'Undoes a change or goes back in the menus.',pos:[['CANCEL/PRST','Flick once for a question, and again to undo the change or return to the standard value'],['ESCAPE','Goes up one level']],use:'It works only while MENU ON/OFF is at ON.',p:[21,209]},
{id:'memstick',n:'"Memory Stick" slot',g:'menu',what:'Takes a "Memory Stick" for saving and loading settings. Insert it with the notch down until it clicks. Push it in again to take it out.',p:[21,230],k:'memory card setup file save settings',go:G('F:MEMORY STICK','M.S. FORMAT')},
{id:'msacc',n:'"Memory Stick" access indicator',g:'menu',what:'Shows what the "Memory Stick" is doing.',pos:[['Green','A stick is inserted'],['Red','It is being read or written']],p:21},
/* GUI and audio panels */
{id:'guicover',n:'Cover of the GUI controls',g:'play',what:'Opens to the thumbnail buttons.',p:22},
{id:'audiocover',n:'Cover of the audio controls',g:'audio',what:'Opens to the timecode and sound switches. You can see most of them through its window.',p:22},
{id:'thumbled',n:'THUMBNAIL indicator',g:'play',what:'Lights while thumbnails are shown.',p:27},
{id:'thumb',n:'THUMBNAIL/ESSENCE MARK button',label:'THUMBNAIL / ESSENCE MARK',g:'play',what:'Shows small pictures of the clips on the disc. Press it again to return to the full picture.',use:'Hold SHIFT and press it to search by marks, such as shot marks.',p:[27,121,123],k:'clips list playback gallery'},
{id:'subled',n:'SUB CLIP indicator',g:'play',what:'Lights while a clip list is used for playback.',p:27},
{id:'subclip',n:'SUB CLIP/DISC MENU button',label:'SUB CLIP / DISC MENU',g:'play',what:'Plays the clips of a clip list in order.',use:'Hold SHIFT and press it to open the Disc Menu, with clip lists, disc properties and Format Disc.',p:[27,118],k:'format disc'},
{id:'arrows',n:'Arrow buttons',g:'play',what:'Choose items and change values on the GUI screens, and set timecode and user bits.',p:27},
{id:'setbtn',n:'SET/S.SEL button',label:'SET / S.SEL',g:'play',what:'Confirms your choice.',use:'Hold SHIFT and press it on the thumbnail screen to add a part of a clip to the clip list.',p:[27,132]},
{id:'guimenu',n:'MENU button for GUI screens',label:'MENU',g:'play',what:'Opens the Thumbnail Menu. It does nothing while the full picture is shown.',use:'This is not the button for the camera menus.',p:[27,116]},
{id:'shift',n:'SHIFT button',label:'SHIFT',g:'play',what:'Hold it with another button for that button\'s second function.',p:27},
{id:'frun',n:'F-RUN/SET/R-RUN switch',label:'F-RUN / SET / R-RUN',g:'audio',what:'Chooses when the timecode runs.',pos:[['F-RUN','It always runs. Use this to match another device'],['SET','Lets you set the timecode or user bits'],['R-RUN','It runs only while you record, so the timecode on the disc is continuous']],p:[27,75],k:'time code free run record run'},
{id:'regen',n:'PRESET/REGEN/CLOCK switch',label:'PRESET / REGEN / CLOCK',g:'audio',what:'Chooses where the timecode starts.',pos:[['PRESET','A new timecode that you set'],['REGEN','Goes on from the timecode on the disc'],['CLOCK','Follows the internal clock']],use:'REGEN always runs as R-RUN, and CLOCK always as F-RUN, whatever the other switch says.',p:27,k:'time code'},
{id:'audiosel',n:'AUDIO SELECT CH-1/CH-2 switches',label:'AUTO / MANUAL',g:'audio',what:'Choose how the level of channels 1 and 2 is set.',pos:[['AUTO','By the camcorder'],['MANUAL','By you, with a knob']],p:[28,72]},
{id:'level12',n:'LEVEL CH-1/CH-2 knobs',label:'LEVEL',g:'audio',what:'Set the recording level of channels 1 and 2 when AUDIO SELECT is at MANUAL.',use:'Aim for about -20 dB on the meter with normal sound. A peak at 0 dB is too loud.',p:[27,72],go:G('M:AUDIO-3','REAR1/WRR LEVEL'),k:'audio gain volume'},
{id:'audioin',n:'AUDIO IN CH-1 to CH-4 switches',label:'FRONT / REAR / WIRELESS',g:'audio',what:'Choose which sound goes to each channel.',pos:[['FRONT or F','The microphone on MIC IN'],['REAR or R','The AUDIO IN connectors at the rear'],['WIRELESS or W','The wireless tuner, if you fitted one']],use:'With REAR XLR AUTO on, channels 1 and 2 go to REAR by themselves when you plug a cable in at the rear.',p:[28,72,74],go:G('M:AUDIO-1','REAR XLR AUTO')},
/* top */
{id:'eject',n:'EJECT button',label:'EJECT',g:'top',what:'Opens the lid of the disc compartment, to insert or remove a disc. It flashes while the disc comes out.',use:'It sits in an opening of the cover, so you can press it with the cover closed. It does not work while you record.',warn:'First check that no cables are in the way of the lid. Do not touch or pull the disc until it is fully out.',p:[22,80,81,83],k:'disc remove insert'},
{id:'playcover',n:'Cover of the playback buttons',g:'top',what:'Covers the playback buttons. Only EJECT stays free.',p:21},
{id:'play',n:'PLAY/PAUSE button',label:'PLAY/PAUSE',g:'top',what:'Plays the recording. Press again to pause.',pos:[['Lit','Playing'],['Flashing','Paused']],use:'To search at about four times normal speed, press F REV or F FWD while it plays.',p:[22,85],k:'playback'},
{id:'frev',n:'F REV button',label:'F REV',g:'top',what:'Plays backwards at high speed. Its lamp is lit while it does.',p:22,k:'rewind'},
{id:'ffwd',n:'F FWD button',label:'F FWD',g:'top',what:'Plays forwards at high speed. Its lamp is lit while it does.',p:22,k:'fast forward'},
{id:'prev',n:'PREV button',label:'PREV',g:'top',what:'Jumps to the first frame of this clip. With F REV held as well, to the start of the first clip on the disc.',p:22},
{id:'stop',n:'STOP button',label:'STOP',g:'top',what:'Stops playback.',p:22},
{id:'next',n:'NEXT button',label:'NEXT',g:'top',what:'Jumps to the first frame of the next clip. With F FWD held as well, to the last frame on the disc.',p:22},
{id:'shoe',n:'Accessory shoe',g:'top',what:'Holds a video light or another accessory with a 1/4-inch screw.',p:[16,53]},
{id:'asg34',n:'ASSIGNABLE 3 and 4 switches',g:'top',what:'Two buttons on the handle that do whatever you choose, such as zooming a serial lens.',use:ASG,p:[28,221,222],go:G('O:ASSIGNABLE SW','ASSIGN SW <3>'),k:'custom button zoom'},
{id:'tally',n:'TALLY indicator',g:'top',what:'Lights red while you record, and flashes for a warning. It stays dark with the TALLY switch at OFF.',p:[29,262],k:'red light record lamp'},
{id:'tallysw',n:'TALLY switch',label:'OFF / ON',g:'top',what:'Lets the rear tally light work, or keeps it dark.',p:29},
{id:'portcover',n:'Cover of the USB and network connectors',g:'top',what:'Opens to the USB and network connectors.',p:29},
{id:'usb',n:'USB connector',g:'top',what:'Takes a USB keyboard or mouse for typing on the screen keyboard, a USB drive for proxy data and planning data, or the optional CBK-WA01 Wi-Fi adapter.',spec:[['Type','USB 2.0']],use:'First set ETHERNET/USB to ENABL on the POWER SAVE page, and turn the camcorder off and on.',p:[29,30,224],go:G('O:POWER SAVE','ETHERNET/USB'),k:'wifi keyboard'},
{id:'lan',n:'Network connector',g:'top',what:'Connects the camcorder to a wired network, for its web pages and file transfer.',spec:[['Type','RJ-45, 10BASE-T/100BASE-TX']],use:'First set ETHERNET/USB to ENABL on the POWER SAVE page, and turn the camcorder off and on. Use a shielded cable.',p:[30,224],go:G('M:NETWORK 1','NETWORK SETUP'),k:'ethernet lan'},
{id:'strap',n:'Shoulder strap fittings',g:'top',what:'Clip one end of the shoulder strap to each fitting. There is one on each side of the handle.',p:[16,53]},
{id:'mich',n:'Fitting for a microphone holder',g:'top',what:'Holds the optional CAC-12 microphone holder.',p:16},
{id:'vfshoe',n:'Viewfinder fitting shoe',g:'vf',what:'The optional viewfinder slides onto this shoe.',use:'Pull up the stopper on the viewfinder when you take it off.',p:[16,40]},
{id:'vfring',n:'Viewfinder left-right ring',g:'vf',what:'Loosen it to slide the viewfinder left or right, then tighten it.',p:[16,40]},
{id:'vflever',n:'Viewfinder front-back lever',g:'vf',what:'Loosen this lever and the LOCK knob on the other side to move the viewfinder forward or back.',p:[16,40]},
{id:'vfknob',n:'Viewfinder front-back knob (LOCK)',g:'vf',what:'Works together with the front-back lever. Tighten both when the viewfinder is where you want it.',p:[16,40]},
{id:'vfconn',n:'VF connector',label:'VF',g:'vf',what:'Takes the cable of the viewfinder.',spec:[['Connector','20-pin']],p:[16,40]},
{id:'lightsw',n:'LIGHT switch',label:'AUTO / MANUAL',g:'vf',what:'Chooses how a video light on the LIGHT connector turns on.',pos:[['AUTO','Together with recording, if the light\'s own switch is on'],['MANUAL','With the switch on the light']],warn:'At AUTO the light may flicker at the start of the clip. Use MANUAL if the start matters.',p:15},
{id:'lightconn',n:'LIGHT connector',g:'vf',what:'Powers a video light.',spec:[['Connector','2-pin, female'],['Power','12 V, 50 W at most']],p:[16,53]},
/* disc side */
{id:'disclid',n:'Lid of the disc compartment',g:'disc',what:'Opens when you press EJECT. Insert the disc and push the side of the lid to close it.',spec:[['PFD50DLA','50 GB, dual layer'],['PFD23A','23.3 GB']],use:'Blu-ray discs and Professional Discs for Data do not work. Keep the camcorder upright while you insert the disc.',p:[28,79,80],k:'disc slot media xdcam'},
{id:'sdiopt',n:'SDI IN (OPTION) connector',label:'SDI IN (OPTION)',g:'disc',what:'Records an outside HD-SDI or SD-SDI signal. It needs the optional CBK-HD01 board.',spec:[['Connector','BNC']],p:[28,105],go:G('O:SOURCE SEL','REC VIDEO SOURCE')},
{id:'genlock',n:'GENLOCK IN connector',label:'GENLOCK IN',g:'disc',what:'Locks the camera to a reference signal. It also takes return video for the viewfinder.',spec:[['Connector','BNC'],['Level','1.0 Vp-p, 75 ohms']],use:'With the optional CBK-SC02 board it can also take an analog composite signal for recording.',p:[28,29],go:G('M:GENLOCK','GENLOCK'),k:'reference sync return video'},
{id:'tcin',n:'TC IN connector',label:'TC IN',g:'disc',what:'Takes timecode from another device, so both run the same.',spec:[['Connector','BNC'],['Level','0.5 to 18 Vp-p, 10 kilohms']],p:[29,76],k:'time code sync'},
{id:'testout',n:'TEST OUT connector',label:'TEST OUT',g:'disc',what:'Sends the picture to a monitor.',spec:[['Connector','BNC'],['Signal','Composite, HD-Y, R, G or B, or the LCD monitor picture']],use:'Choose the signal with TEST OUT SELECT. R, G and B go back to HD-Y when you turn the camcorder off and on.',p:[29,221],go:G('O:OUTPUT1','TEST OUT SELECT'),k:'monitor output'},
{id:'tcout',n:'TC OUT connector',label:'TC OUT',g:'disc',what:'Sends the timecode to another recorder.',spec:[['Connector','BNC']],p:[29,77],go:G('M:TIMECODE','TC OUT')},
/* rear */
{id:'battery',n:'Battery attachment shoe',g:'rear',what:'Holds a battery or the AC-DN2B or AC-DN10 mains adaptor.',spec:[['Batteries','BP-GL95, BP-GL65, BP-L60S, BP-L80S'],['Running time','About 120 minutes with a BP-GL95'],['Power use','40 W']],p:[15,38,272]},
{id:'caconn',n:'CA connector, under the cover',g:'rear',what:'Connects the HDCA-702 MPEG TS adaptor. Remove the cover first.',spec:[['Connector','50-pin']],p:17},
{id:'tuner',n:'Fitting for a wireless tuner',g:'rear',what:'Where a UHF portable tuner for a wireless microphone goes.',p:[49,50],k:'wireless microphone receiver',go:G('M:WRR SETTING','WRR CH SELECT')},
{id:'earphone',n:'EARPHONE jack at the rear',label:'EARPHONE',g:'rear',what:'Lets you hear the sound, and the alarm tone, in stereo or mono.',spec:[['Connector','Stereo minijack']],use:'Plugging in an earphone turns the speaker off.',p:30,go:G('M:AUDIO-1','HEADPHONE OUT'),k:'headphones'},
{id:'dcin',n:'DC IN connector',label:'DC IN',g:'rear',what:'Power from the mains, through an optional DC cord and a battery charger with a DC output.',spec:[['Connector','XLR 4-pin, male'],['Voltage','11 to 17 V DC']],p:[15,272]},
{id:'dcout',n:'DC OUT 12V connector',label:'DC OUT 12V',g:'rear',what:'Powers a WRR-860A, 861 or 862 wireless tuner.',spec:[['Connector','4-pin, female'],['Current','0.5 A at most']],warn:'Do not connect anything else.',p:15},
{id:'remote',n:'REMOTE connector',label:'REMOTE',g:'rear',what:'Takes an RM-B150 or RM-B750 remote control unit.',spec:[['Connector','8-pin']],warn:'Turn the camcorder off before you connect or disconnect the unit.',p:30},
{id:'sdi1',n:'SDI OUT 1 connector',label:'SDI OUT 1',g:'rear',what:'Sends the picture out with sound.',spec:[['Connector','BNC'],['Signal','HD-SDI or SD-SDI']],use:'From the factory it is OFF. Turn it on with SDI OUT1 SELECT.',p:[30,221],go:G('O:OUTPUT1','SDI OUT1 SELECT'),k:'video output'},
{id:'sdi2',n:'SDI OUT 2 connector (SUPER)',label:'SDI OUT 2 SUPER',g:'rear',what:'Sends the picture out with sound. It can add the menu, timecode and other texts.',spec:[['Connector','BNC'],['Signal','HD-SDI or SD-SDI']],use:'From the factory it is OFF. Turn it on with SDI OUT2 SELECT, and the texts with SDI OUT2 SUPER.',p:[30,221],go:G('O:OUTPUT1','SDI OUT2 SELECT'),k:'video output monitor'},
{id:'insel',n:'LINE / AES/EBU / MIC selectors',label:'LINE / AES/EBU / MIC',g:'rear',what:'Tell the camcorder what is connected to AUDIO IN CH1 and CH2.',pos:[['LINE','Equipment with a line output'],['AES/EBU','Digital sound'],['MIC','A microphone']],p:30},
{id:'phantom',n:'+48V/OFF switches',label:'+48V / OFF',g:'rear',what:'Give a microphone power, or not.',pos:[['+48V','For a microphone that needs power'],['OFF','For a microphone with its own power']],warn:'At MIC and +48V, connecting anything other than a microphone can damage it.',p:30,k:'phantom power'},
{id:'audioinx',n:'AUDIO IN CH1 and CH2 connectors',label:'AUDIO IN',g:'rear',what:'Sound inputs for equipment or microphones.',spec:[['Connector','XLR 3-pin, female'],['Level','-60 dBu or +4 dBu']],use:'At AES/EBU, CH1 carries channels 1 and 2, and CH2 carries channels 3 and 4.',p:30,k:'microphone xlr'},
{id:'audioout',n:'AUDIO OUT connector',label:'AUDIO OUT',g:'rear',what:'Sends out the sound of channels 1 and 2, or 3 and 4. The MONITOR switches choose.',spec:[['Connector','XLR 5-pin, male']],p:31,go:G('O:POWER SAVE','REC AUDIO OUT')},
{id:'ilink',n:'i.LINK connector (S400)',g:'rear',what:'Connects a computer that opens the disc as a drive (File Access Mode).',spec:[['Connector','6-pin, IEEE 1394']],warn:'Turn off the computer and the camcorder before you connect the cable.',p:[31,245],go:G('O:POWER SAVE','i.LINK(FAM)'),k:'firewire fam'},
/* base */
{id:'pad',n:'Shoulder pad',g:'vf',what:'Rests on your shoulder. You can move it 10 mm back or 25 mm forward for balance.',use:'Raise the lever in its centre, slide the pad, and push the lever down again.',p:[16,54]},
{id:'tripod',n:'Tripod mount',g:'vf',what:'Fits the optional tripod adaptor.',p:17}
];
const controlsFor=v=>allControls.filter(c=>!c.m||c.m.includes(v)).map(({m,...c})=>c);
const how=(n,what,p,x={})=>({n,what,p,...x});
const MW={OPERATION:['Shooting settings that you change often.',[157,170]],PAINT:['The look of the picture.',[171,179]],MAINTENANCE:['System, sound, network and upkeep.',[180,198]],FILE:['Save and load settings.',[199,202]],DIAGNOSIS:['Hours, clock, versions and options.',[203,204]]};
const tabs=[
{n:'How it works',what:'How the menus work, with the knob and the two switches under the menu cover.',p:[205,213],items:[
 how('Open the menu','Open the menu cover and set MENU ON/OFF to ON. The first time you see the USER menu, after that the page you used last.',205,{go:'act:menu'}),
 how('Reach every menu (TOP)','Hold the MENU knob down while you set MENU ON/OFF to ON. From then on, "TOP" stands at the top right of each page. Move the arrow to it and push the knob.',[205,208],{go:'act:top'}),
 how('Go to a page','While the ? before the page number blinks, turn the knob. If there is no ?, move the arrow to the page number and push first.',[206,209]),
 how('Change a value','Push the knob, move the arrow to the item and push again. Turn until you see the value you want, and push to confirm.',[206,208]),
 how('Undo a change','Before you confirm, flick the switch to CANCEL/PRST. "CANCEL DATA OK?" appears. Flick again.',209),
 how('Return to the standard value','After you confirm, flick to CANCEL/PRST. "PRESET DATA OK?" appears. Flick again.',209),
 how('Go up one level','Flick the switch to ESCAPE.',[21,208]),
 how('Close the menu','Set MENU ON/OFF to OFF, or close the cover.',[205,209],{go:'act:off'}),
 how('The menus in the TOP menu','USER holds a choice of pages. ALL holds every page in one row. OPERATION, PAINT, MAINTENANCE, FILE and DIAGNOSIS hold the pages by subject.',[154,155],{go:'act:top'}),
 how('Build your own USER menu','Open TOP, then USER MENU CUSTOMIZE. EDIT PAGE holds the factory pages. EDIT USER 1 to 19 start empty and hold up to 10 lines each.',[209,210],{go:'act:cust'})]},
...Object.keys(MENU).map(m=>({n:m[0]+m.slice(1).toLowerCase(),what:MW[m][0],p:MW[m][1],items:MENU[m].map(g=>{const no=['F800','700'].filter(v=>g.no[v]);
 return{n:g.t.F800||g.t['700'],...(g.m?{m:[g.m]}:{}),at:(no.length>1&&g.no.F800!=g.no['700']?`Page ${g.no.F800} on the PDW-F800, ${g.no['700']} on the PDW-700`:`Page ${g.no[no[0]]}`)+(g.u?', also in the USER menu':''),what:g.what,p:g.p,go:g.id,
 opts:g.items.filter(i=>!i.sp).map(i=>{const o=optText(i);return i.n+(i.m&&!g.m?` (only PDW-${i.m})`:'')+(o?': '+o:'')}).join('. ')}})}))];

/* ---------- model. Scale: 1 unit = 30 mm. Length 332 mm and height as in the manual's dimension drawing (p. 272).
   sx, sy: pixels on the side drawing. RX, RY: pixels on Sony's rear picture. fz, fy: front view, lens axis at 0.
   The front with the lens mount, the lower control block and the viewfinder slide have the same construction as on Sony's later shoulder cameras. ---------- */
const A=Math.PI,sx=q=>((q-249)/4.596-166)/30,sy=q=>((1258-q)/4.42-134)/30,Z=m=>m/30,px=138,py=132.6,mm=m=>m/30;
const x5=q=>((q-259)/3.877-166)/30,y5=q=>((2254-q)/3.7-134)/30,fz=q=>(q-224)/1.69/30,fy=q=>(-34-(q-281)*.5919)/30;
const RX=q=>((q-165)/5.03-76)/30,RY=q=>((q>1040?(1268-q)/5.03:45.3+(1040-q)/5.03*1.06)-134)/30;
let simVer='F800';
function simModel(v=simVer){simVer=v;document.querySelector('#sim')?.contentWindow?.postMessage({guide:{act:'m:'+v}},'*')}
function build(k,ver){
 const V7=ver=='700';
 const T=k.T,add=k.put,P=k.part,sc=k.scene,M=(c,r,m=.1,o={})=>k.mat(c,{roughness:r,metalness:m,...o});
 /* extruded shapes without double points */
 {const ext=k.ext,cl=(o,C)=>{const q=[];for(const v of o.getPoints(8)){const l=q[q.length-1];if(!l||l.distanceTo(v)>1e-5)q.push(v)}while(q.length>3&&q[0].distanceTo(q[q.length-1])<1e-5)q.pop();const s=new C;q.forEach((v,i)=>i?s.lineTo(v.x,v.y):s.moveTo(v.x,v.y));s.closePath();return s};
  k.ext=(s,...a)=>{const n=cl(s,T.Shape);n.holes=(s.holes||[]).map(h=>cl(h,T.Path));return ext(n,...a)}}
 const COV=M('#1a1b1d',.6),HMP=M('#2b2d30',.55,.12),BODY=M('#151618',.66),PAN=M('#101113',.72),RUB=M('#141516',.92,0),BLK=M('#08090a',.6),SAT=M('#26282b',.46,.25),SIL=M('#b3b4b0',.32,.85),DSIL=M('#6d7070',.4,.8),LEV=M('#4a4d50',.4,.3),GOLD=M('#d6b257',.3,.9),HOLE=M('#020203',.95,0),WHT=M('#e4e6e4',.6,0),NIC=M('#d9cdbb',.36,.7),ORG=M('#c8751c',.5,0);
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
 const seam=(pts,fn,sg,closed=1,r=.011)=>add(sc,tube(rs(SP(pts)).getPoints(5).slice(0,closed?undefined:-1).map(p=>{const X=(p.x*30+166)*4.596+249,Y=1258-(p.y*30+134)*4.42;return[p.x,p.y,sg*(Z(fn(X,Y))+.002)]}),r,HOLE,closed));
 const lf=k.face(null,'left',0,0,0),rt=k.face(null,'right',0,0,0),top=k.face(null,'top',0,0,0);

 /* ===== body ===== */
 const TOP=[[312,522],[610,503],[680,497],[715,455],[760,420],[800,375],[850,347],[900,325],[960,304],[1155,291],[1400,277],[1590,271]];
 const REAR=[[1645,284,16],[1674,330,14],[1688,430],[1700,540],[1725,725],[1745,910],[1766,1060]];
 slab([...TOP,...REAR,[1766,1110],[1300,1110],[680,1075],[626,1115],[575,1205],[535,1222],[500,1250],[330,1250],[312,1235]],-27,48,BODY,.05);
 slab([...TOP,...REAR.slice(0,6),[1760,1040],[330,1040],[312,1035]],-46,-25,BODY,.05);
 slab([[1300,1060],[1766,1060],[1779,1075],[1779,1225,20],[1755,1257,16],[1340,1257],[1330,1235]],-54,54,PAN,.04);
 /* operator's cover: front control panel, grey bulge, switch shelf, menu corner */
 const LO=[[330,522],[610,508],[660,506],[700,486],[735,458],[790,400],[850,352],[900,333],[1000,315],[1155,299],[1400,282],[1590,273],[1642,286],[1672,332],[1686,430],[1698,540],[1723,725],[1743,910],[1764,1060],[1768,1074],[1270,1074],[690,1074],[630,1114],[578,1205],[538,1222],[502,1252],[332,1252],[322,1238],[322,540]];
 const HUMP=[[640,500],[850,320],[1160,270],[1720,240],[1830,1000],[1148,1000],[1148,890],[945,890],[890,868],[828,812]];
 const LP=[[850,58.5],[876,59],[884,60.5],[930,71],[955,71],[966,69.4],[1100,57.4],[1180,53],[1254,50]];
 const soft=(pr,y)=>{let t=0;for(let i=-4;i<5;i++)t+=lin(pr,y+i*2);return t/9};
 const zp=60;
 const zl0=(x,y)=>{const base=lin([[500,54],[760,57.5],[900,59],[1050,57],[1250,49]],y);let z=base+(8+lin([[500,1.5],[760,0]],y))*smooth(-16,16,sd(HUMP,x,y))*lin([[985,1],[1060,.35]],y);const s=smooth(1020,740,x);z+=(soft(LP,y)-z)*s*smooth(850,882,y);
  const e=((x-928)*.62-(y-510)*.8)/113,f=((x-928)*.78+(y-510)*.64)/85;return z-1.6*smooth(1.0,.8,Math.hypot(e,f))};
 const zl=(x,y)=>{const z=zl0(x,y);const a=smooth(1140,1147,x)*smooth(1706,1699,x)*smooth(734,741,y)*smooth(990,983,y),b=smooth(1482,1489,x)*smooth(1682,1675,x)*smooth(686,692,y)*smooth(990,983,y);return z+(zp-1.6-z)*Math.max(a,b)};
 cover(LO,zl,38,1,COV,(x,y)=>62-40*smooth(70,150,y-lin(TOP,x)),300,330);
 /* the lighter bulge is a second skin just above the cover */
 {const H=[[664,513],[704,492],[745,458],[800,402],[856,360],[900,341],[1000,324],[1150,308],[1150,850],[1140,874],[1118,882],[945,882],[900,868],[860,836],[832,804]];cover(H,(x,y)=>zl(x,y)+.35,60,1,HMP,()=>3,170,130);seam([[1150,360],...H.slice(8),[664,513],[690,500]],(x,y)=>zl(x,y),1,0);
  /* rim of the round speaker recess, as drawn */
  const E=[];for(let i=0;i<40;i++){const a=i/40*A*2,u=Math.cos(a)*113,v=Math.sin(a)*85;E.push([928+(u*.62-v*.78),510-(u*.78+v*.62)*.96])}seam(E,(x,y)=>zl(x,y)+.35,1,1,.007)}
 seam([[352,882],[730,880,20],[790,888,20],[850,896],[950,898],[850,914,20],[790,930,20],[352,930]],zl,1,0);
 seam([[322,850],[340,842,10],[720,842,40],[800,858,30],[848,894]],zl,1,0);
 const L=(x,y,z,o)=>add(lf,o,sx(x),sy(y),Z(z)),LT=(s,x,y,h=.052,o={})=>L(x,y,(o.z??zl(x,y))+.4,k.text(s,{h,...o}));
 const tog=(len=.13)=>{const g=new T.Group;g.add(k.cyl(.07,.02,HOLE));const l=k.cyl(.045,len,LEV,{top:.06});g.add(l);add(l,k.cyl(.035,.008,WHT),0,0,len);g.userData.lever=l;return g};
 const slot=(w,h,at=0,hor=0,c=LEV)=>{const g=new T.Group;g.add(k.rbox(w,h,.012,Math.min(w,h)/2,HOLE,0));g.add(k.frame(w+.03,h+.03,.022,.02,Math.min(w,h)/2,SAT));const l=k.cyl(.05,.12,c,{top:.058});add(l,k.box(.07,.018,.01,WHT),0,0,.12);add(g,l,hor?at*(w/2-.07):0,hor?0:at*(h/2-.07),0);g.userData.nub=l;g.userData.h=hor?0:h/2-.07;return g};
 const pb=(r,c=SAT,lamp)=>{const g=new T.Group;g.add(k.ring(r,r*.8,.03,BLK));g.add(k.cyl(r*.76,.07,c,{top:r*.7}));if(lamp)add(g,k.cyl(r*.2,.012,WHT),0,0,.07);return g};
 const kn=(r,h)=>{const g=new T.Group;g.add(k.ring(r*1.2,r*1.02,.03,SAT));g.add(k.knob(r,h,{mark:0,n:40,m:RUB}));add(g,k.cyl(r*.8,.02,SAT,{top:r*.74}),0,0,h);add(g,k.box(r*.13,r*.34,.012,WHT),0,r*.55,h+.018);return g};
 /* a toggle in a slot with the orange field of the photos behind it */
 const oslot=(w,h,at=0,hor=0)=>{const g=slot(w,h,at,hor);add(g,k.rbox(w*.94,h*.94,.006,Math.min(w,h)*.45,ORG,0),0,0,.012);return g};

 /* ----- front control panel ----- */
 {const g=new T.Group;add(g,k.rbox(105/px,65/py,.02,.03,PAN,.004));const wh=[['FILTER'],['1','CLEAR'],['2','1/4 ND'],['3','1/16 ND'],['4','1/64 ND']],or=[[],['A','CROSS'],['B','3200K'],['C','4300K'],['D','6300K']],dx=V7?.0:-.18;
  wh.forEach((s,i)=>{const y=.18-i*.09;if(!i)return add(g,k.text('FILTER',{h:.055}),0,y,.026);add(g,k.box(.06,.066,.003,WHT),dx-.13,y,.023);add(g,k.text(s[0],{h:.05,color:'#101113'}),dx-.13,y,.03);add(g,k.text(s[1],{h:.045}),dx+.05,y,.026);
   if(!V7){add(g,k.box(.06,.066,.003,ORG),.1,y,.023);add(g,k.text(or[i][0],{h:.05,color:'#101113'}),.1,y,.03);add(g,k.text(or[i][1],{h:.045}),.26,y,.026)}});L(430,584,55.7,g);P('filterplate',g)}
 P('asg5',L(588,591,zl(588,591)+.2,pb(33/px,SAT,V7)),{press:1,zoom:7});LT(V7?'COLOR\nTEMP.':'ASSIGN. 5',V7?653:640,V7?588:545,.055);L(521,560,zl(521,560),k.cyl(17/px,.012,HOLE));
 for(const[id,y,t]of[['asg1',695,'ASSIGN. 1'],['asg2',783,'ASSIGN. 2']]){const q=new T.Group;q.add(k.rbox(122/px,57/py,.012,.17,HOLE,0));if(id=='asg1')add(q,k.cyl(.135,.09,SAT,{top:.12}),12/px,0,0);else add(q,oslot(.29,.22,-.4,1),10/px,0,.006);P(id,L(394,y,zl(394,y)+.3,q),{press:id=='asg1'?1:0,zoom:7});LT(t,400,y-40,.052)}
 {const PQ=[[476,652,12],[490,638,12],[598,638,14],[610,646,8],[714,808,14],[702,830,10],[490,830,12],[476,816,10]],g=add(sc,k.ext(rs(SP(PQ)),.05,PAN,.01),0,0,Z(58.2)-.02);seam(PQ,()=>59.4,1);add(sc,tube([[sx(574),sy(650),0],[sx(668),sy(822),0]],.008,DSIL),0,0,Z(59.6))}
 P('monsw',(()=>{const g=new T.Group;add(g,oslot(26/px,44/py,.7),sx(536),sy(693),Z(59.6));add(g,oslot(40/px,26/py,-.8,1),sx(540),sy(783),Z(59.6));return add(lf,g)})(),{zoom:7});
 LT('MONITOR',536,660,.045,{z:59.7});LT('CH-1\nMIX\nCH-2',508,693,.036,{z:59.7});LT('CH-3\nMIX\nCH-4',564,693,.036,{z:59.7});LT('CH-1/2  CH-3/4',545,812,.036,{z:59.7});
 P('alarm',L(642,686,59.4,kn(27/px,.2)),{zoom:7,turn:1});P('monitor',L(691,769,59.4,kn(27/px,.2)),{zoom:7,turn:1});LT('ALARM',712,686,.052,{z:58});LT('MONITOR',768,769,.052,{z:59});
 {const g=new T.Group;for(const[x,y]of[[898,476],[925,473],[952,470],[888,507],[915,505],[942,502],[877,540],[904,537],[931,534]])add(g,k.cyl(7.5/px,.012,HOLE,{seg:18}),sx(x),sy(y),Z(zl(x,y)+.4));P('speaker',add(lf,g),{zoom:8})}

 /* ----- switch shelf: four switches on the slope ----- */
 {const n=[0,11,10.6],g=plane([sx(569),sy(906)+.012,Z(65.9)+.012],[1,0,0],n),X=q=>(q-569)/px;add(g,k.rbox(363/px,.48,.02,.05,PAN,.004),0,0,0);
  for(const[a,b]of[[408,561],[641,714]])add(g,k.frame((b-a)/px,.38,.012,.01,.04,DSIL),X((a+b)/2),.03,.018);add(g,k.box(.03,.24,.05,SAT),X(478),.03,.01);
  for(const[id,q,t,s]of[['vdr',445,'VDR','SAVE/STBY'],['gain',511,'GAIN','L/M/H'],['output',602,'OUTPUT','BARS/CAM'],['whitebal',679,'WHITE BAL','PRST/A/B']]){P(id,add(g,slot(.13,.27,id=='gain'?.9:id=='whitebal'?.9:-.9),X(q),.04,.02),{zoom:6.5,n:[0,.6,1]});add(g,k.text(t,{h:.045}),X(q),-.19,.026);
   if(id=='vdr'){add(g,k.text('SAVE',{h:.03}),X(q)-.14,.1,.026);add(g,k.text('STBY',{h:.03}),X(q)-.14,-.03,.026)}else if(id=='output'){add(g,k.text('DCC\nBARS',{h:.03}),X(q)-.15,.11,.026);add(g,k.text('CAM',{h:.03}),X(q)-.14,-.04,.026)}else add(g,k.text(id=='gain'?'L\nM\nH':'PRST\nA\nB',{h:.03}),X(q)+.13,.04,.026)}}

 /* ----- menu cover, menu switches, Memory Stick slot ----- */
 const doors=[];
 {const n=[0,-12,32],g=plane([sx(518.5),sy(1032),Z(64.3)],[1,0,0],n),w=163/px,h=1.13,X=v=>(v-1573)/167,Y=v=>(1010-v)/149;add(g,k.ext(rs([[-w/2-.03,-h/2-.02],[w/2+.03,-h/2-.02],[w/2+.03,h/2-.13,.05],[w/2-.14,h/2+.03,.05],[-w/2-.03,h/2+.03]]),.03,PAN,.005),0,0,-.035);
  for(const[t,x,y,s]of[['MENU',1577,940,.055],['OFF',1504,953,.045],['ON',1507,973,.045],['CANCEL/PRST',1577,953,.042],['ESCAPE',1589,973,.042]])add(g,k.text(t,{h:s}),X(x),Y(y),.004);
  P('menuon',add(g,slot(.11,.2,-.7),X(1528),Y(961),0),{zoom:5.5});P('menucancel',add(g,slot(.11,.2,0),X(1625),Y(961),0),{zoom:5.5});
  {const q=new T.Group;q.add(k.frame(.88,.24,.035,.03,.02,DSIL));q.add(k.box(.82,.17,.01,HOLE));for(const x of[-.3,.24])add(q,k.box(.02,.13,.02,DSIL),x,0,.008);P('memstick',add(g,q,X(1568),Y(1038),0),{zoom:5.5})}
  P('msacc',add(g,k.cyl(.03,.014,k.mat('#4be07a',{emissive:'#0f6a2c',emissiveIntensity:.6})),X(1651),Y(1045),0),{zoom:5.5});
  const hinge=k.group(g,0,-h/2+.06,.05),c=new T.Group;add(hinge,c,0,h/2-.06,0);const s=rs([[-w/2,-h/2+.12,.02],[w/2,-h/2+.12,.02],[w/2,h/2-.15,.03],[w/2-.16,h/2,.03],[-w/2,h/2,.03]]),hole=(x,y,a,b)=>s.holes.push(rs([[x-a,y-b],[x-a,y+b],[x+a,y+b],[x+a,y-b]],.01,T.Path));
  const cx=q=>(q-518.5)/px,cy=q=>(1032-q)/141*h;hole(cx(480),cy(992),.075,.05);hole(cx(562),cy(992),.075,.13);hole(cx(514),cy(966),.17,.055);add(c,k.ext(s,.05,SAT,.01),0,0,.02);
  add(c,k.cyl(.125,.04,LEV,{top:.11}),cx(459),cy(1037),.07);P('status',(()=>{const q=new T.Group;q.add(k.cyl(.045,.09,LEV));add(q,k.cyl(.03,.01,WHT),0,0,.09);q.add(k.rbox(.13,.24,.012,.02,HOLE,0));return add(c,q,cx(562),cy(992),.015)})(),{zoom:5.5});
  add(c,k.text('STATUS',{h:.05}),cx(464),cy(1010),.074);add(c,k.text('ON/\nSEL',{h:.05}),cx(522),cy(988),.074);add(c,k.text('OFF',{h:.05}),cx(522),cy(1012),.074);
  add(c,k.rbox(w-.02,.13,.06,.03,DSIL),0,-h/2+.07,.02);for(const x of[-.27,.27])add(c,k.cyl(.04,.012,HOLE),x,-h/2+.07,.08);
  P('menucover',c,{zoom:6,at:[cx(490),cy(1055),.08]});doors.push(f=>hinge.rotation.x=f*2.7)}
 /* power switch, EARPHONE jack under its cap */
 {const g=plane([sx(519),sy(1143),Z(zl(519,1143))+.02],[1,0,0],[0,-.18,1]);const q=new T.Group;q.add(k.frame(98/px,.48,.06,.05,.09,SAT));q.add(k.rbox(.6,.38,.01,.05,HOLE,0));const l=k.cyl(.08,.19,LEV,{top:.1});add(l,k.cyl(.05,.012,WHT),0,0,.19);add(q,l,-.05,0,0);q.userData.lever=l;P('power',add(g,q),{zoom:6});add(g,k.text('ON',{h:.055}),-.46,.17,.03);add(g,k.text('OFF',{h:.055}),.48,.17,.03);add(g,k.text('POWER',{h:.055}),0,-.33,.03)}
 {add(sc,k.ext(rs(SP([[325,1045,6],[385,1045,30],[420,1080,26],[414,1118,26],[380,1138,16],[325,1138,6]])),Z(14),BODY,.06),0,0,Z(44));const j=new T.Group;j.add(k.ring(.13,.075,.05,SIL));j.add(k.cyl(.075,.012,HOLE));P('earfront',L(374,1091,58,j),{zoom:6});
  const h=k.group(lf,sx(338),sy(1091),Z(59.5)),c=new T.Group;add(h,c);c.add((()=>{const s=rs([[-.05,-.33,.03],[.3,-.33,.2],[.56,-.12,.2],[.56,.12,.2],[.3,.33,.2],[-.05,.33,.03]]);return k.ext(s,.09,RUB,.03)})());add(c,k.text('EAR-\nPHONE',{h:.07}),.22,0,.125);doors.push(f=>h.rotation.y=-f*2.2)}
 L(425,1205,zl(425,1205),k.cyl(16/px,.012,HOLE));

 /* ----- LCD monitor ----- */
 {const g=new T.Group,w=459/px,h=316/py,cx=sx(1384.5),cy=sy(499);add(sc,k.rbox(w+.05,h+.05,.12,.12,HOLE,0),cx,cy,Z(63.5));
  const b=new T.Group;b.add(k.rbox(w,h,.17,.12,PAN,.03));add(b,k.rbox(w*.83,h*.8,.012,.05,BLK,.002),-w*.03,.02,.17);const K='#f2f4f6';
  const dr=(c,W,H,s)=>{c.save();c.scale(W/1096,H/616);const t=(v,x,y,o={})=>{c.font=`${o.b?700:500} ${o.z||38}px "B612 Mono",Menlo,monospace`;c.textAlign=o.a||'left';c.textBaseline='middle';c.fillStyle=K;c.fillText(v,x,y,o.w)};c.fillStyle='#15181c';c.fillRect(0,0,1096,616);
   const f=s.fmt||'HD422 50';t(f,24,92,{z:44,w:210});t(s.fr||'59.9i',270,92,{z:44});t(f.startsWith('IMX')?'24bit':f.startsWith('HD')?'24bit':'16bit',525,92,{z:44});t(s.line||'1080',24,140,{z:26});t(s.tc||'01:23:45:15',24,262,{z:98,w:720});[['H',150],['MIN',325],['SEC',525],['FRM',725]].forEach(([v,x])=>t(v,x,330,{z:26,a:'center'}));
   for(const[v,y,e,n]of[['DISC',532,'B',2],['BATT',584,'F',7]]){t(v+' E[',24,y);for(let i=0;i<7;i++){c.fillStyle=K;i<n?c.fillRect(212+i*36,y-15,28,30):c.fillRect(214+i*36,y-2,22,4)}t(']'+e,468,y)}
   c.strokeStyle='#8a9096';c.lineWidth=2;c.strokeRect(780,24,304,580);['OVER','0','10','20','30','40','∞'].forEach((v,i)=>t(v,931,[52,74,192,316,436,484,532][i],{z:22,a:'center'}));[800,877,990,1066].forEach((x,n)=>{for(let i=0;i<22;i++){c.fillStyle=K;c.fillRect(x-11,42+i*23,22,15)}t(String(n+1),x,574,{z:34,a:'center'})});c.restore()};
  add(b,k.screen(w*.75,h*.627,768,dr),-w*.01,.05,.184);P('lcd',add(sc,b,cx,cy,Z(64.5)),{zoom:11});
  for(const[x,w1,z,m]of[[1125,60,67,HMP],[1184,56,68.4,SAT]])add(sc,k.rbox(w1/px,185/py,.13,.03,m,.015),sx(x),sy(501),Z(z)-.05)}
 {const g=add(sc,k.rbox(48/px,74/py,.09,.06,SAT,.02),sx(1641),sy(498),Z(64));add(g,k.rbox(.16,.42,.014,.03,HOLE,0),-.03,0,.09)}
 {const y=701;add(sc,k.rbox(308/px,29/py,.02,.11,PAN,.004),sx(1316),sy(y),Z(zl(1316,y))-.008);const zz=zl(1316,y)+.5;for(const[id,x]of[['dispsel',1188],['hold',1242],['reset',1296],['bright',1441]])P(id,L(x,y,zz,pb(13/px,SAT)),{press:1,zoom:6});P('display',L(1368,y,zz,oslot(42/px,24/py,0,1)),{zoom:6});
  for(const x of[1277,1315])L(x,y,zz,k.box(.025,.19,.03,SAT));[['DISP SEL',1188],['HOLD',1242],['RESET',1296],['DISPLAY',1368],['BRIGHT',1441]].forEach(([t,x])=>LT(t,x,677,.04));[['EXPAND',1188],['CHAPTER',1242],['RETURN',1296]].forEach(([t,x])=>LT(t,x,726,.036,{color:'#4f9fe8'}));LT('COUNTER TC U-BIT',1375,726,.034)}
 for(const[id,y,c,e,t]of[['warning',568,'#7a120a','#5a0c06','WARNING'],['access',617,'#0d2f78','#0b2c68','ACCESS']]){const g=new T.Group;g.add(k.ring(12/px,8/px,.03,SAT));g.add(k.cyl(8/px,.025,k.mat(c,{emissive:e,emissiveIntensity:.5})));P(id,L(1655,y,zl(1650,y),g),{zoom:6});LT(t,1652,y+(id=='warning'?-20:22),.036)}

 /* ----- monochrome LCD in its oval frame ----- */
 {const cx=(967+1118)/2,cy=801,z=zl(1000,cy)+.35;const O=[[928,747,40],[1150,747],[1150,852],[928,852,40]];add(sc,k.ext(rs(SP(O)),.02,HMP,.004),0,0,Z(z));seam(O,()=>z+.7,1,0);add(sc,k.rbox(157/px,72/py,.02,.05,BLK,.002),sx(cx),sy(cy),Z(z)+.02);
  const dr=(c,W,H,s)=>{c.save();c.scale(W/1096,H/500);const q='#20261f',t=(v,x,y,z,a='left',w)=>{c.font=`700 ${z}px "B612 Mono",Menlo,monospace`;c.textAlign=a;c.textBaseline='middle';c.fillStyle=q;c.fillText(v,x,y,w)};c.fillStyle='#a9b29f';c.fillRect(0,0,1096,500);t(s.tc||'01:23:45:15',548,160,150,'center',1040);[['H',150],['MIN',400],['SEC',680],['FRM',950]].forEach(([v,x])=>t(v,x,265,36,'center'));
   for(const[v,y,e,n]of[['DISC E',345,'B',2],['BATT E',435,'F',7]]){t(v,60,y,46);for(let i=0;i<n;i++)c.fillRect(330+i*82,y-22,56,44);t(e,960,y,46)}c.restore()};
  P('mono',add(sc,k.screen(146/px,62/py,512,dr),sx(cx),sy(cy),Z(z)+.045),{zoom:6})}

 /* ----- GUI and audio panels behind the two covers ----- */
 const pq=(x,y)=>[x>560?1473+(x-642)*.963:1145+(x-295)*.925,740+(y-215)*.908],D=(id,x,y,o,opt={})=>{const[a,b]=pq(x,y);return id?P(id,L(a,b,zp,o),{zoom:6.5,...opt}):L(a,b,zp,o)},DT=(s,x,y,h=.045,c)=>{const[a,b]=pq(x,y);L(a,b,zp+.3,k.text(s,{h,...(c?{color:c}:{})}))};
 add(sc,k.ext(rs(SP([[1144,738],[1486,738],[1486,689],[1678,689],[1678,738],[1702,738],[1702,986],[1144,986]])),.05,PAN,.005),0,0,Z(zp)-.055);
 for(const c of[[[1142,926],[1149,940,24],[1200,972,14],[1212,990],[1142,990]],[[1484,687],[1536,687],[1500,706,14],[1492,742],[1484,742]],[[1680,687],[1632,687],[1666,706,14],[1674,742],[1680,742]]])add(sc,k.ext(rs(SP(c)),Z(6),COV,.01),0,0,Z(zp));
 for(const[id,x,y]of[['thumb',365,270],['guimenu',523,270],['subclip',365,393],['shift',523,393],['setbtn',443,326]])D(id,x,y,pb(.12),{press:1});
 for(const y of[246,369])D(y<300?'thumbled':'subled',328,y,k.cyl(.035,.025,k.mat('#ffb24a',{emissive:'#7a4000',emissiveIntensity:.6})));
 {const g=new T.Group;for(const[x,y,a]of[[443,270,0],[388,326,A/2],[443,382,A],[500,326,-A/2]]){const q=k.ext(rs([[0,.13,.05],[.12,-.1,.05],[-.12,-.1,.05]]),.05,SAT,.01);q.rotation.z=a;const[u,v]=pq(x,y);add(g,q,sx(u),sy(v),Z(zp))}P('arrows',add(lf,g),{press:1,zoom:6.5,at:[sx(pq(443,270)[0]),sy(pq(443,270)[1]),Z(zp)+.05]})}
 for(const[t,x,y]of[['THUMBNAIL',378,240],['ESSENCE\nMARK',363,302],['MENU',523,240],['SET',443,299],['S.SEL',443,354],['SUB CLIP',368,365],['DISC MENU',365,421],['SHIFT',523,421]])DT(t,x,y,.043);
 D('frun',642,308,oslot(.13,.25,.8));D('regen',642,410,oslot(.13,.25,.8));DT('F-RUN\nSET\nR-RUN',606,306,.036);DT('PRESET',634,380,.036);DT('REGEN\nCLOCK',603,416,.036);
 {const g=new T.Group;for(const x of[703,803]){const[a,b]=pq(x,218);add(g,kn(.2,.19),sx(a),sy(b),Z(zp))}P('level12',add(lf,g),{turn:0,zoom:7})}
 for(const x0 of[703,803])for(let i=0;i<11;i++){const a=-A*1.3+i/10*A*1.6;const[u,v]=pq(x0+Math.cos(a)*40,218+Math.sin(a)*38);L(u,v,zp+.1,k.cyl(.01,.008,WHT,{seg:8}))}
 DT('LEVEL',753,176,.04);{const[a,b]=pq(671,330);L(a,b,zp+.2,k.box(.01,1.0,.006,WHT))}
 {const g=new T.Group;for(const x of[703,783]){const[a,b]=pq(x,310);add(g,oslot(.13,.24,-.8),sx(a),sy(b),Z(zp))}P('audiosel',add(lf,g),{zoom:6.5})}
 {const g=new T.Group;for(const[x,y]of[[703,412],[783,412],[848,305],[848,412]]){const[a,b]=pq(x,y);add(g,oslot(.13,.28,.8),sx(a),sy(b),Z(zp))}P('audioin',add(lf,g),{zoom:6.5})}
 DT('AUTO',743,301,.034);DT('MANUAL',743,319,.034);DT('AUDIO SELECT',743,337,.032);DT('AUDIO IN',743,381,.034);DT('FRONT\nREAR\nWIRELESS',743,412,.03);DT('F\nR\nW',823,306,.036);DT('F\nR\nW',823,412,.036);
 for(const[t,x,y]of[['CH-1',703,359],['CH-2',783,359],['CH-3',848,271],['CH-4',848,380]]){const[a,b]=pq(x,y);L(a,b,zp+.2,k.rbox(.26,.075,.003,.03,WHT,0));L(a,b,zp+.42,k.text(t,{h:.045,color:'#0c0d0e'}))}
 /* hinge bar, left cover solid, right cover with a clear window */
 {const hz=Z(zp)+.15,bar=k.cyl(10/px,(1660-1192)/px,SAT);bar.rotation.y=A/2;add(sc,bar,sx(1192),sy(972),hz);
  const Q=p=>p.map(([x,y,r])=>[(x-1395)/px,(972-y)/py,(r||0)/px]);
  const h1=k.group(null,sx(1395),sy(972),hz),d1=k.ext(rs(Q([[1149,742,4],[1420,742,3],[1392,766],[1392,970],[1196,970,14],[1149,940,24]])),.05,COV,.012);h1.add(d1);{const e=k.cyl(46/px,.012,PAN);e.scale.x=.5;add(h1,e,(1165-1395)/px,(972-800)/py,.062)}
  const h2=k.group(null,sx(1395),sy(972),hz),s=rs(Q([[1398,970],[1398,768],[1424,742],[1484,742],[1492,776,26],[1530,784,20],[1640,784,20],[1674,776,26],[1680,742],[1698,742,3],[1698,970,6]]));s.holes.push(rs(Q([[1413,797,14],[1413,948,14],[1652,948,14],[1652,797,14]]),0,T.Path));h2.add(k.ext(s,.05,COV,.012));
  const cl=k.mat('#cfd8da',{transparent:true,opacity:.1,roughness:.08,metalness:0});cl.depthWrite=false;const w=k.ext(rs(Q([[1409,793,14],[1409,952,14],[1656,952,14],[1656,793,14]])),.02,cl,.002);w.raycast=()=>{};add(h2,w,0,0,.015);add(h2,k.cyl(.12,.03,k.mat('#8b9092',{roughness:.4})),(1674-1395)/px,(972-887)/py,.055);{const e=k.cyl(46/px,.012,PAN);e.scale.x=.4;add(h2,e,(1688-1395)/px,(972-815)/py,.062)}
  P('guicover',h1,{zoom:7,at:[(1270-1395)/px,(972-860)/py,.07]});P('audiocover',h2,{zoom:7,at:[(1550-1395)/px,.1,.07]});doors.push(f=>{h1.rotation.x=f*2.7;h2.rotation.x=f*2.7})}

 /* ===== lower rear: bulge on both sides ===== */
 const rb=(x,y)=>53+lin([[1050,7],[1100,20],[1210,20],[1258,8]],y)*smooth(1425,1560,x-(y-1100)*.45)+3*smooth(1360,1420,x-(y-1100)*.9);
 cover([[1290,1072],[1500,1025,30],[1600,1010],[1757,1000],[1778,1062],[1778,1225],[1755,1256],[1590,1256],[1488,1246]],(x,y)=>y<1060?lin([[1000,58.5],[1030,60]],y)+(rb(x,1060)-59)*smooth(1010,1060,y):rb(x,y),44,1,COV,()=>14,130,90);
 seam([[1776,1060],[1650,1060],[1560,1070,30],[1525,1092,30],[1535,1120,30],[1612,1200,40],[1660,1221,20],[1776,1221]],(x,y)=>rb(x,y),1,0);
 LT('EARPHONE',1722,1112,.055,{z:73.3});LT('REMOTE',1726,1185,.055,{z:73.3});
 const rb2=(x,y)=>55+lin([[1010,3],[1080,18],[1215,18],[1258,6]],y)*smooth(1330,1430,x+(y-1130)*.1);
 cover([[1330,1022],[1755,1004],[1766,1050],[1778,1064],[1778,1225],[1755,1256],[1392,1256],[1330,1200]],rb2,44,-1,COV,()=>12,90,70);

 /* ===== disc side ===== */
 const RO=[[325,545],[345,530],[500,522],[620,510],[690,492],[740,450],[800,398],[850,366],[960,322],[1155,300],[1400,284],[1570,275],[1645,290],[1674,340],[1688,430],[1700,540],[1725,725],[1745,910],[1758,1012],[1594,1016],[1433,1014],[1124,1022],[802,1040],[500,1040],[325,1034]];
 const EDGE=y=>lin([[270,1512],[560,1552],[904,1592],[960,1560],[1000,1433]],y);
 const zr=(x,y)=>{let z=0;for(let i=-4;i<5;i++)z+=lin([[325,44],[380,45],[550,50],[780,55.5],[860,58],[1760,58]],x+i*18)/9;z-=lin([[270,1.5],[420,0],[850,0],[1040,3]],y);z-=6.5*smooth(-9,9,x-EDGE(y));z-=5*smooth(1000,1016,y+lin([[325,14],[802,8],[1124,-4],[1433,2]],x));return z};
 cover(RO,zr,36,-1,COV,(x,y)=>56-38*smooth(60,140,y-lin(TOP,x)),280,240);
 seam([[322,958],[800,973,60],[1124,1006,80],[1433,966,60],[1570,925,40]],(x,y)=>zr(x,y),-1,0);
 const R=(x,y,z,o)=>add(rt,o,-sx(x),sy(y),Z(z));
 R(565,585,zr(565,585)-.3,k.cyl(17/px,.012,HOLE));R(1665,378,zr(1665,378)-.2,k.cyl(17/px,.012,HOLE));
 /* dark window strip behind which the disc sits */
 {const W=[[1324,441],[1498,420],[1560,800],[1428,814]];add(sc,k.ext(rs(SP(W)),.03,k.mat('#050607',{roughness:.12,metalness:.3}),.004),0,0,-Z(58.3)-.03);seam(W,()=>59.2,-1,1,.009)}
 /* cooling slits at the rear edge */
 {for(let i=0;i<16;i++){const y=470+i*30,x=1656+i*3.4,z=zr(x,y);const q=new T.Group;q.add(k.rbox(100/px,14/py,.012,.05,HOLE,0));add(q,k.rbox(100/px,.05,.05,.02,SAT,.01),0,.085,-.01);R(x,y,z+.2,q)}}
 /* long recess at the lower front */
 {const q=k.ext(rs([[0,0,.02],[-2.55,.16,.03],[-2.55,-.02,.03],[-.25,-.16,.03]]),.012,HOLE,0);R(500,1000,zr(500,985)+.25,q)}
 /* lid of the disc compartment: hinged at its lower edge */
 {const LID=[[1508,281],[1400,286],[1155,302],[960,324],[860,364],[800,398],[756,428],[836,480],[990,472],[1010,458],[1200,430],[1502,404]];
  const hy=446,hz=-Z(58),d=k.group(null,0,sy(hy),hz),c=k.group(d,0,-sy(hy),-hz);
  c.add(cover(LID,(x,y)=>zr(x,y)+1.2+.8*smooth(300,360,y),30,-1,M('#212327',.45,.2),(x,y)=>y<lin(TOP,x)+70?54:8,170,70));
  for(let i=0;i<4;i++){const pts=[];for(let j=0;j<=12;j++){const x=994+i*4+j*25,y=lin([[994,372],[1294,336]],x)+i*21;pts.push([sx(x),sy(y),-Z(zr(x,y)+1.9)])}add(c,tube(pts,.016,HOLE))}
  P('disclid',d,{zoom:9,n:[0,0,-1],el:.3,at:[sx(1130),sy(395)-sy(hy),-Z(60.5)-hz]});doors.push(f=>{d.rotation.x=-f*1.35});
  /* the opening and a cartridge shape is not shown: only a dark slot */
  cover([[1480,300],[1155,318],[960,342],[890,374],[872,396],[900,408],[1000,404],[1480,372]],(x,y)=>zr(x,y)+.5,40,-1,HOLE,()=>4,90,40)}
 /* five BNC connectors, layout as on p. 28 */
 {const z=73.4,CX=x=>1602-(x-226)*.895,CY=y=>1122+(y-708)*.86;const g=k.group(rt,0,0,Z(z)+.02),X=x=>-sx(CX(x)),Y=y=>sy(CY(y)),B=(id,x,y)=>{const q=new T.Group;q.add(k.ring(.27,.2,.03,BLK));q.add(bnc(.2));P(id,add(g,q,X(x),Y(y),0),{zoom:6})};
  add(g,k.rbox(1.95,.98,.02,.12,BLK,.004),X(329),Y(735),-.02);
  B('sdiopt',226,708);B('genlock',329,708);B('tcin',432,708);B('testout',278,765);B('tcout',381,765);
  const strip=(a,b)=>{const x=(X(a[0])+X(b[0]))/2,y=(Y(a[1])+Y(b[1]))/2,l=Math.hypot(X(b[0])-X(a[0]),Y(b[1])-Y(a[1])),q=k.rbox(l,.13,.02,.02,RUB,0);q.rotation.z=Math.atan2(Y(b[1])-Y(a[1]),X(b[0])-X(a[0]));add(g,q,x,y,.0)};strip([226,708],[278,765]);strip([278,765],[329,708]);strip([329,708],[381,765]);strip([381,765],[432,708]);
  for(const[t,x,y]of[['SDI IN\n(OPTION)',226,660],['GENLOCK\nIN',329,660],['TC IN',432,665],['TEST\nOUT',224,768],['TC\nOUT',329,772]])add(g,k.text(t,{h:.052}),X(x),Y(y),.012)}
 R(1735,1190,73,k.cyl(.07,.012,HOLE));
 /* ----- front, same construction as on Sony's other 2/3-inch cameras ----- */
 /* lower front block on the disc side, with the MIC IN connector */
 const S5=a=>a.map(([x,y,r])=>[x5(x),y5(y),(r||0)/114]);
 /* ===== front ===== */
 add(sc,k.ext(rs(S5([[452,2063,6],[590,2063,20],[618,2095,10],[575,2229,12],[452,2229,8]])),Z(30),COV,.1),0,0,-Z(57));add(rt,k.cyl(.06,.012,HOLE),-x5(520),y5(2095),Z(60.3));
 const fr=k.face(null,'front',x5(320),0,0),F=(q,r,z,o)=>add(fr,o,fz(q),fy(r),z),FS=(pts,d,m,b)=>k.ext(rs(pts.map(([x,y,r])=>[fz(x),fy(y),(r||0)/51])),d,m,b),FT=(s,q,r,h=.055,o={})=>F(q,r,o.z??.4,k.text(s,{h,...o}));
 add(fr,FS([[143,168,6],[200,166,3],[316,166,8],[318,335,4],[307,350,4],[307,426,4],[172,426,4],[172,368,4],[160,336,10],[143,330,6]],.1,BODY,.03),0,0,-.05);const f0=.05;
 add(fr,FS([[300,168,8],[320,182,8],[322,330,6],[300,338,4]],.06,COV,.03),0,0,-.02);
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
 {const g=new T.Group;g.add(k.cyl(mm(34),.08,SAT,{seg:64}));add(g,k.ring(mm(34),mm(29),.06,BLK),0,0,.08);add(g,k.cyl(mm(26),.05,SAT,{seg:60}),0,0,.08);add(g,k.cyl(mm(7),.18,SAT),0,0,.1);for(const a of[1.45,3.5,5.6]){const t=k.rbox(.44,.2,.1,.04,SAT);t.position.set(Math.cos(a)*mm(35),Math.sin(a)*mm(35),0);t.rotation.z=a+A/2;g.add(t)}add(g,k.text('▲',{h:.07}),0,mm(30.5),.15);P('cap',add(k.face(null,'top',0,0,0),g,x5(110),Z(70),y5(2254)+.02),{zoom:11})}
 /* securing rubber as in the picture: stretched over the upper projection, its lip against the lower one. Grid: 309 per unit */
 {const g=new T.Group,q=(a,b)=>[(a-450)/309,(180-b)/309],w=k.ext(rs([[318,128,20],[334,92,20],[372,86,10],[376,58,10],[528,58,10],[534,88,10],[584,84,14],[580,118,14],[538,134,10],[528,166,8],[538,184,8],[534,214,8],[502,214,8],[486,202,20],[416,202,20],[398,216,8],[376,212,8],[380,182,8],[392,166,8],[374,112,14],[346,104,14],[322,138,8]].map(([a,b,c])=>[...q(a,b),(c||0)/309])),.1,RUB,.03);g.add(w);
  for(const y of[118,242])add(g,k.cyl(32/309,.24,SAT,{top:30/309}),0,(180-y)/309,0);const lip=[];for(let i=0;i<=8;i++){const a=380+i*18.75;lip.push([...q(a,186+((a-455)/75)**2*12),.12])}add(g,tube(lip,.035,RUB));P('mountrubber',F(224.6,201.9,f0,g),{zoom:7})}
 {const g=new T.Group;add(g,k.rbox(.3,.42,.12,.03,SAT),0,0,0);for(const x of[-.09,0,.09])add(g,k.box(.03,.4,.14,HOLE),x,0,.05);add(g,k.ring(.09,.055,.04,SIL),0,0,.2);P('lensclamp',F(160,239,f0,g),{zoom:7})}
 {add(fr,FS([[256,176,12],[300,176,12],[300,203,12],[285,221,14],[265,221,14],[256,203,10]],.02,BLK,0),0,0,f0);
  const o=new T.Group,g=new T.Group;o.add(k.cyl(mm(12),.06,SAT));add(o,k.knob(mm(11.5),V7?.24:.16,{mark:0,n:40,m:RUB}),0,0,.05);g.add(k.knob(mm(V7?8:8.2),.2,{mark:0,n:28,m:SAT}));add(g,k.cyl(mm(6.5),.03,SAT,{top:mm(6)}),0,0,.2);
  if(V7){add(o,g,0,0,.18);P('filter',F(278,197,f0,o),{zoom:8,turn:1})}else{P('filtercc',F(278,197,f0,o),{zoom:8,turn:1,at:[-mm(8),mm(8),.2]});P('filter',F(278,197,f0+.21,g),{zoom:8,turn:1})}}
 /* MENU knob on the front of the shelf */
 {const g=new T.Group;g.add(k.cyl(mm(9),.05,SAT));g.add(k.knob(mm(8.2),.2,{mark:0,n:40,m:RUB}));add(g,k.cyl(mm(6),.05,SAT,{top:mm(5)}),0,0,.2);const e=k.face(null,'front',x5(330),0,0);P('menuknob',add(e,g,fz(329),(( 1258-960)/4.42-134)/30,.02),{zoom:7,turn:1})}
 /* lower control block */
 const bz=.52;add(fr,FS([[196,362,4],[210,346,4],[291,347,5],[291,412,3],[176,412,4],[174,390,4]],bz,PAN,.04),0,0,0);const Q=(id,q,r,o,x={})=>P(id,F(q,r,bz+.03,o),{zoom:6.5,...x}),zt={z:bz+.05};
 Q('rec',195,399,(()=>{const g=new T.Group;g.add(k.cyl(mm(5.6),.04,SAT));g.add(k.cyl(mm(5),.1,RUB,{top:mm(4.4)}));return g})(),{press:1});FT('REC START',202,382,.066,zt);
 {const g=new T.Group;g.add(k.rbox(.42,.76,.02,.03,HOLE));add(g,k.box(.38,.05,.07,SIL),0,.27,.02);for(const s of[-1,1])add(g,k.box(.014,.36,.12,DSIL),s*.18,0,.01);const c=k.rbox(.36,.36,.1,.03,k.mat('#dfe8ea',{transparent:true,opacity:.18,roughness:.05}),.01);c.traverse(m=>m.raycast=()=>{});add(g,c,0,0,.03);const n=k.rbox(.15,.18,.08,.02,LEV,.01);add(g,n,0,.05,.02);add(n,k.box(.06,.02,.006,WHT),0,.05,.08);g.userData.nub=n;g.userData.h=.08;Q('shutter',230,381,g)}
 for(const[t,y]of[['OFF',383],['ON',388],['SELECT',393]])FT(t,251,y,.05,zt);
 {const g=new T.Group;g.add(k.rbox(.4,.56,.012,.03,HOLE,0));g.add(k.frame(.44,.6,.04,.03,.04,SAT));const l=k.cyl(.075,.17,LEV,{top:.09});add(l,k.cyl(.05,.01,WHT),0,0,.17);g.add(l);g.userData.lever=l;Q('awb',282,367,g)}FT('AUTO W/B BAL',257,356,.06,zt);FT('WHITE',261,363,.05,zt);FT('BLACK',261,373,.05,zt);
 {const g=new T.Group;add(g,k.rbox(.5,.2,.012,.04,HOLE,0));const w=k.cyl(.34,.12,SAT,{seg:40});w.rotation.x=-A/2;const i=new T.Group;add(g,i,0,-.0,-.18);add(i,w,0,-.06,0);for(let n=0;n<30;n++){const a=n/30*A*2;add(i,k.box(.03,.12,.03,LEV),Math.cos(a)*.34,0,Math.sin(a)*.34)}Q('miclevel',265,409,g)}FT('MIC LEVEL',256,402,.06,zt);
 /* LENS connector, turned to the right and down */
 {const g=plane([x5(322)-.26,fy(364),fz(188)],[-.72,0,.69],[-.6,-.25,-.62]);P('lensconn',add(g,hir(.24,'12'),0,0,.02),{zoom:6.5});add(g,k.cyl(.3,.3,BODY),0,0,-.29);const t=F(207,362,bz+.06,k.text('▲ LENS',{h:.06}));t.rotation.z=.86;for(const[x,y]of[[189,353],[179,367]])F(x,y,f0+.02,scr(.07,DSIL))}
 {const e=k.face(null,'front',x5(457)-.04,0,0),g=xlrF(.3,5);g.rotation.z=A/2;add(e,k.rbox(.86,.94,.02,.1,PAN,0),fz(147),fy(389),.04);P('micin',add(e,g,fz(150),fy(389),.06),{zoom:7});add(e,scr(.05),fz(132),fy(403),.06)}
 /* legs, wedge and tripod plate */
 {const g=new T.Group;add(g,k.ext(rs(S5([[330,2218],[502,2218,6],[498,2252,10],[330,2252]])),Z(58),SAT,.03),0,0,Z(-29));for(const z of[-30.5,28])add(g,k.ext(rs(S5([[300,2208],[336,2208],[336,2254,8],[300,2254,8]])),Z(3.5),SAT,.02),0,0,Z(z));add(g,k.ext(rs(S5([[292,2218],[420,2218],[420,2246,4],[300,2246,8]])),Z(22),NIC,.03),0,0,Z(-11));P('tripod',add(sc,g),{zoom:10,n:[-.2,-.1,1],el:-.22})}
 {const q=F(227,419,.02,k.rbox(mm(48),mm(6),.4,.03,SAT));for(const x of[178,284])F(x,420,f0,scr(.09,SAT))}


 /* ===== viewfinder box and handle ===== */
 slab([[325,400,6],[485,398,16],[512,412,10],[530,438,6],[565,440,8],[590,456],[610,503],[610,530],[325,530]],-31,33,BODY,.04);slab([[330,468],[590,468],[606,503],[606,530],[330,530]],-34,36,BODY,.03);
 {const g=k.face(null,'front',sx(325),0,0),yy=sy(458);add(g,k.rbox(mm(60),mm(25),.02,.06,PAN),0,yy,.03);for(const s of[-1,1])add(g,scr(.1),s*mm(24),yy+mm(7),.045);add(g,k.text('VF',{h:.08}),mm(15),yy-mm(6),.055);
  const c=new T.Group;c.add(k.cyl(mm(11),.07,BLK));add(c,k.ring(mm(9.2),mm(7.4),.16,SAT),0,0,.03);add(c,k.ring(mm(7.4),mm(6.6),.14,SIL),0,0,.03);add(c,k.cyl(mm(6.6),.04,HOLE),0,0,.04);for(let i=0;i<20;i++){const o=i<13,a=(o?i/13:(i-13)/7)*2*A,r=o?.155:.08;add(c,k.cyl(.013,.03,GOLD,{seg:8}),Math.cos(a)*r,Math.sin(a)*r,.07)}P('vfconn',add(g,c,0,yy-mm(.5),.045),{zoom:6.5})}
 {const g=new T.Group;add(g,k.rbox(130/px,34/py,.012,.04,PAN),0,-.27,0);add(g,k.text('AUTO    MANUAL',{h:.05}),0,-.22,.016);add(g,k.text('LIGHT',{h:.05}),0,-.32,.016);const f=k.ext((()=>{const s=rs([[-.3,-.14],[.3,-.14],[.3,.14,.13],[-.3,.14,.13]]);s.holes.push(rs([[-.24,-.14],[-.24,.08,.09],[.24,.08,.09],[.24,-.14]],0,T.Path));return s})(),.09,SAT,.01);g.add(f);add(g,k.rbox(.44,.2,.012,.03,HOLE,0),0,-.02,0);const l=k.cyl(.045,.12,LEV,{top:.055});add(l,k.cyl(.035,.01,WHT),0,0,.12);add(g,l,0,-.03,0);P('lightsw',L(462,448,33.8,g),{zoom:6.5})}
 {const g=new T.Group;g.add(k.rbox(.42,.3,.14,.06,RUB,.02));for(const x of[-.09,.09]){add(g,k.cyl(.055,.012,HOLE),x,0,.14);add(g,k.ring(.055,.035,.016,GOLD),x,0,.142)}P('lightconn',R(455,440,31.5,g),{zoom:6.5})}
 {const TZ=[-14.7,14.9],HA=[[258,100,10],[264,90,5],[350,90,4],[356,97,4],[385,98,3],[387,108,3],[490,100],[528,92,20],[760,82],[1020,74],[1280,74,8],[1270,90,6],[1288,143],[1428,170,8],[1428,262],[1428,290],[1150,306],[1155,296],[1190,285,6],[1167,196,30],[1128,157,24],[1030,159,10],[990,171,14],[945,163,14],[895,182,14],[850,174,14],[805,190,14],[765,185,14],[708,201,14],[662,191,14],[612,204,14],[570,193,10],[495,191,14],[455,202,40],[438,240,30],[455,285,30],[500,350],[556,425,20],[575,470],[355,470],[355,215,14],[340,205,14],[268,185,16],[256,165,10]];
  add(sc,k.ext(rs(SP(HA)),Z(TZ[1]-TZ[0]),COV,.13),0,0,Z(TZ[0]));
  /* grip inlays on both sides */
  const G=[[497,190],[497,130,16],[510,121,14],[700,112],[1105,101,10],[1127,115,10],[1127,155],[1030,157],[990,169,14],[945,161,14],[895,180,14],[850,172,14],[805,188,14],[765,183,14],[708,199,14],[662,189,14],[612,202,14],[570,191,10]];for(const s of[-1,1])add(sc,k.ext(rs(SP(G)),.02,RUB,.006),0,0,s>0?Z(TZ[1])+.13*0+.0:Z(TZ[0])-.02);
  for(const x of[659,1126])add(top,k.cyl(.06,.012,HOLE),sx(x),0,sy(x<800?85:72)+.03)}
 /* accessory shoe with its 1/4-inch thread */
 {const g=new T.Group;add(g,k.ext(rs(SP([[264,86,5],[342,86,5],[342,104],[264,104]])),Z(21),SAT,.02),0,0,Z(-10.5));const t=k.face(null,'top',0,0,0);sc.remove(t);g.add(t);add(t,k.cyl(.085,.02,HOLE),sx(282),0,sy(86)+.015);add(t,k.ring(.105,.085,.02,DSIL),sx(282),0,sy(86)+.012);
  for(const x of[308,395])for(const s of[-1,1]){const q=k.cyl(16/px,.014,HOLE);q.rotation.y=s>0?0:A;add(g,q,sx(x),sy(157),s*Z(s>0?15.2:15))}add(g,k.ext(rs(SP([[348,92,4],[384,94,4],[384,128],[348,128]])),Z(35),SAT,.02),0,0,Z(-17.5));P('shoe',add(sc,g),{zoom:7,el:.35,at:[sx(282),sy(86)+.02,0]})}
 {const g=new T.Group;for(const z of[-6.6,5.5]){const q=new T.Group;q.add(k.cyl(27/px,.03,BLK));add(q,k.cyl(23/px,.05,SAT,{top:21/px}),0,0,.02);add(q,k.cyl(10/px,.012,HOLE),0,0,.07);add(g,q,sx(405),-Z(z),sy(104)+.02);}for(const[t,z]of[['3',-6.6],['4',5.5]])add(g,k.text(t,{h:.07}),sx(446),-Z(z),sy(103)+.08);P('asg34',add(top,g),{press:1,zoom:6})}
 const post=()=>{const g=new T.Group;g.add(k.cyl(32/px,.12,SAT));add(g,k.ring(.21,.12,.05,SIL),0,0,.12);add(g,k.cyl(.09,.4,SIL),0,0,.05);add(g,k.cyl(.17,.09,SIL),0,0,.4);add(g,k.box(.26,.03,.012,HOLE),0,0,.485).rotation.z=.8;return g};
 P('strap',L(1166,107,15,post()),{zoom:7});P('strap',R(352,160,17,post()));
 /* rear of the handle: tally window and switch */
 {const a=[sx(1276),sy(84)],b=[sx(1290),sy(146)],g=plane([(a[0]+b[0])/2+.03,(a[1]+b[1])/2,0],[0,0,-1],[a[1]-b[1],b[0]-a[0],0]);add(g,k.rbox(mm(24),.52,.05,.1,COV,.01),0,0,.02);
  P('tally',add(g,k.rbox(mm(19.5),.2,.05,.08,k.mat('#d9dcda',{roughness:.2,emissive:'#7a1410',emissiveIntensity:.25})),0,.11,.05),{zoom:6});
  const q=new T.Group;q.add(k.rbox(.34,.14,.012,.06,HOLE,0));q.add(k.frame(.38,.18,.02,.02,.07,SAT));add(q,k.rbox(.12,.1,.05,.03,LEV),.07,0,.01);P('tallysw',add(g,q,0,-.12,.065),{zoom:6});add(g,k.text('OFF',{h:.045}),-.29,-.12,.075);add(g,k.text('ON',{h:.045}),.28,-.12,.075)}
 /* USB and network connectors on the operator's side of the handle foot, behind a cover */
 {slab([[1225,205,6],[1262,140,12],[1290,146],[1428,172,8],[1428,292],[1232,300]],13,35,COV,.05);const zf=36.6;
  {const q=new T.Group;q.add(k.frame(48/px,60/py,.04,.02,.02,DSIL));q.add(k.box(.3,.4,.012,HOLE));for(let i=0;i<8;i++)add(q,k.box(.02,.02,.04,GOLD),-.12,-.13+i*.037,.005);add(q,k.box(.08,.18,.012,HOLE),-48/px/2-.03,0,.0);P('lan',L(1296,214,zf,q),{zoom:7})}
  {const q=new T.Group;q.add(k.frame(33/px,60/py,.04,.02,.015,SIL));q.add(k.box(.19,.4,.012,HOLE));add(q,k.box(.05,.34,.035,WHT),-.04,0,.005);P('usb',L(1390,210,zf,q),{zoom:7})}
  const h=k.group(lf,0,sy(262),Z(zf)+.03),c=k.ext(rs([[sx(1254),0,.03],[sx(1424),0,.03],[sx(1424),.66,.04],[sx(1254),.66,.04]]),.07,RUB,.02);h.add(c);P('portcover',h,{zoom:7,at:[sx(1340),.33,.1]});doors.push(f=>h.rotation.x=f*2.6)}

 /* ===== top: vents, playback section, tuner fitting ===== */
 /* cooling fins run front to back over the centre, as in Sony's pictures */
 {const xs=[684,700,715,735,760,780,800,825,850,900,960,1050,1150];for(const z of[-43,-39.5,-36,-32.5,-29,-25.5,-22,-18.5])add(sc,tube(xs.map(x=>[sx(x),sy(lin(TOP,x))+.075,Z(z)]),.045,SAT));for(const z of[-11,-6,-1,4,9,14,19,24,29,34,39])add(sc,tube(xs.slice(0,z>14?8:13).map(x=>[sx(x),sy(lin(TOP,x))+.06,Z(z)]),.045,SAT))}
 {const a=[sx(853),sy(308)-.2],b=[sx(1190),sy(275)-.2],nn=[-(b[1]-a[1]),b[0]-a[0],0],w=2.44,h=mm(28),zc=31,g=plane([(a[0]+b[0])/2,(a[1]+b[1])/2,Z(zc)],[b[0]-a[0],b[1]-a[1],0],nn);add(g,k.rbox(w+.08,h+.06,.18,.1,SAT,.03),0,0,-.08);add(g,k.rbox(w-.14,h-.2,.01,.05,HOLE,0),0,-.02,.1);add(g,k.frame(w+.03,h+.01,.1,.05,.08,SAT),0,0,.1);
  const B=(id,t,x,y,wd,pts,led)=>{const q=new T.Group;q.add(k.rbox(wd,.37,.05,.04,LEV,.012));add(q,k.text(t,{h:.047}),0,.11,.054);for(const p of pts){const m=k.ext(rs(p),.004,WHT,0);m.userData.ink=1;add(q,m,led?.06:0,-.07,.05)}if(led)add(q,k.cyl(.022,.008,k.mat('#4be07a',{emissive:'#0f6a2c',emissiveIntensity:.6})),-.15,-.07,.05);P(id,add(g,q,x,y,.1),{press:1,zoom:6.5})};
  const tri=(x,s)=>[[x-s*.05,.05],[x+s*.05,0],[x-s*.05,-.05]],bx=(x,w)=>[[x-w,.05],[x+w,.05],[x+w,-.05],[x-w,-.05]],X=i=>-.24+i*.455;
  B('frev','F REV',X(0),.17,.42,[tri(-.05,-1),tri(.05,-1)],1);B('play','PLAY/PAUSE',X(1),.17,.44,[tri(-.07,1),bx(.03,.015),bx(.08,.015)],1);B('ffwd','F FWD',X(2),.17,.42,[tri(-.05,1),tri(.05,1)],1);B('prev','PREV',X(0),-.22,.42,[bx(-.12,.012),tri(-.05,-1),tri(.05,-1)]);B('stop','STOP',X(1),-.22,.44,[bx(0,.05)]);B('next','NEXT',X(2),-.22,.42,[tri(-.05,1),tri(.05,1),bx(.12,.012)]);
  {const q=new T.Group;q.add(k.rbox(.44,.74,.05,.05,LEV,.012));add(q,k.ring(.21,.17,.03,SAT),0,-.02,.05);add(q,k.cyl(.17,.06,k.mat('#4f86d8',{emissive:'#17448c',emissiveIntensity:.6,roughness:.3}),{top:.155}),0,-.02,.05);add(q,k.text('EJECT',{h:.058}),0,.28,.056);const m=k.ext(rs([[0,.07],[.07,0],[-.07,0]]),.004,WHT,0);add(q,m,0,-.01,.112);add(q,k.box(.14,.02,.004,WHT),0,-.05,.112);P('eject',add(g,q,-.71,-.02,.1),{press:1,zoom:6.5})}
  /* cover over the play buttons, with an opening for EJECT; hinged next to the handle */
  const hg=k.group(g,0,h/2-.02,.2),s=rs([[-w/2,-h+.02,.1],[w/2-.25,-h+.02,.05],[w/2,-h+.27,.05],[w/2,0,.05],[-w/2,0,.05]]);{const p=new T.Path;p.absarc(-.71,-h/2,.25,0,A*2,false);s.holes.push(p)}hg.add(k.ext(s,.05,COV,.02));{const r=k.cyl(.045,w-.3,SAT);r.rotation.y=A/2;add(hg,r,-w/2+.15,.0,.03)}P('playcover',hg,{zoom:7,el:.045,at:[.4,-h/2,.07]});doors.push(f=>hg.rotation.x=-f*1.9)}
 {const g=new T.Group,yt=sy(262);add(g,k.rbox((1735-1560)/px,mm(82),.18,.08,SAT,.03));add(g,k.rbox((1668-1576)/px,mm(72),.06,.06,BODY,.02),-.18,0,.18);for(const[x,z]of[[1682,170],[1682,570],[1711,225],[1711,285],[1711,377],[1711,468],[1711,530],[1561,250],[1561,487]]){const c=sx(x)-sx(1647.5),d=-Z((z-372)/5.4);add(g,k.cyl(.09,.13,SAT),c,d,.1);add(g,scr(.065),c,d,.23)}P('tuner',add(top,g,sx(1517),-Z(6),yt-.02),{zoom:9})}
 {const g=new T.Group;for(const x of[616,720]){const q=new T.Group;q.add(k.rbox(.34,.3,.1,.07,SAT));add(q,k.cyl(.08,.012,HOLE),0,0,.1);const y=x<700?505:436,s=Math.atan2(sy(lin(TOP,x+20))-sy(lin(TOP,x-20)),40/px),h=plane([sx(x),sy(x<700?502:449)+.05,Z(-31)],[Math.cos(s),Math.sin(s),0],[-Math.sin(s),Math.cos(s),0]);sc.remove(h);h.add(q);g.add(h)}P('mich',add(sc,g),{zoom:7,n:[0,1,-.3],az:1.351,el:-.149,at:[sx(616),sy(502)+.17,Z(-31)]})}

 /* ===== rear: battery plate, from Sony's rear picture ===== */
 const ra=[sx(1674),sy(300)],rbt=[sx(1767),sy(1055)],oy=(ra[1]+rbt[1])/2,rp=plane([(ra[0]+rbt[0])/2+.05,oy,0],[0,0,-1],[ra[1]-rbt[1],rbt[0]-ra[0],0]);
 const B=(q,r,z,o)=>add(rp,o,RX(q),RY(r)-oy,z),bx=(x0,y0,x1,y1,d,m,z=0,r=.03,b=.012,par)=>{const o=k.rbox(RX(x1)-RX(x0),RY(y0)-RY(y1),d,r,m,b);return par?add(par,o,RX((x0+x1)/2),RY((y0+y1)/2)-oy,z):B((x0+x1)/2,(y0+y1)/2,z,o)};
 bx(238,203,832,1020,.1,BODY,-.1,.1);add(rp,k.ext(rs([[312,205,.05],[755,205,.05],[755,880],[785,1025,.05],[293,1025,.05],[330,880],[312,860]].map(([x,y,r])=>[RX(x),RY(y)-oy,r||0])),.06,BLK,.015),0,0,0);
 bx(362,447,683,875,.035,BODY,.06,.04);
 for(const[x,y]of[[333,380],[333,455],[325,797],[325,897],[728,383],[728,458],[730,702],[730,800]]){bx(x-15,y-26,x+15,y+26,.03,SAT,.055,.05);B(x,y,.085,k.cyl(.035,.012,HOLE,{seg:14}))}
 for(const[x,y]of[[698,585],[359,637],[335,1000],[745,1000]])B(x,y,.06,scr(.1,DSIL));for(const x of[357,683])B(x,235,.06,k.cyl(.12,.03,HOLE));bx(670,262,693,328,.012,HOLE,.062,.02);bx(637,350,683,438,.012,SAT,.06,.02);
 {const g=new T.Group;add(g,k.ext(rs([[387,203,.03],[620,203,.03],[620,320],[590,320],[590,438,.04],[420,438,.04],[420,320],[387,320]].map(([x,y,r])=>[RX(x),RY(y)-oy,r||0])),.07,COV,.015),0,0,.06);add(g,k.frame(RX(582)-RX(428),RY(262)-RY(425),.012,.012,.02,HOLE),RX(505),RY(343)-oy,.128);add(g,scr(.1,DSIL),RX(505),RY(218)-oy,.13);P('caconn',add(rp,g),{zoom:9})}
 {const g=new T.Group,q=(x0,y0,x1,y1,d,m,z,r=.02)=>bx(x0,y0,x1,y1,d,m,z,r,.008,g);q(455,520,660,748,.16,SAT,.06,.04);q(464,528,651,740,.012,HOLE,.218);
  add(g,k.ext(rs([[472,530],[640,530],[592,735],[524,735]].map(([x,y])=>[RX(x),RY(y)-oy])),.04,k.mat('#101112',{roughness:.25,metalness:.5}),.01),0,0,.225);q(528,640,590,684,.05,SIL,.26);for(const x of[546,570])q(x-2,642,x+2,690,.06,HOLE,.262);add(g,k.cyl(.075,.04,SIL),RX(593),RY(610)-oy,.26);q(478,684,508,722,.06,SAT,.225);q(605,684,640,722,.06,SAT,.225);
  for(const x of[440,677]){q(x-19,660,x+19,848,.05,SIL,.09,.03);add(g,scr(.055,DSIL),RX(x),RY(833)-oy,.14)}
  q(453,905,663,992,.24,SAT,.06);q(460,925,656,972,.02,BODY,.3);for(let i=0;i<5;i++)add(g,k.cyl(.035,.05,GOLD),RX(510+i*24),RY(911)-oy,.29);for(const[x,y]of[[480,893],[640,893],[437,955],[677,955]]){q(x-17,y-20,x+17,y+20,.07,SAT,.05,.08);add(g,scr(.06,DSIL),RX(x),RY(y)-oy,.12)}
  q(284,510,340,576,.12,SAT,.02,.04);q(286,515,312,568,.26,SAT,.04,.05);add(g,k.text('▶',{h:.1}),RX(299),RY(541)-oy,.31);q(360,690,383,785,.24,SAT,.05);q(735,850,757,916,.22,SAT,.05);
  P('battery',add(rp,g),{zoom:10})}

 /* ===== rear connector panel ===== */
 const rc=k.face(null,'rear',sx(1780),0,0),K=(id,q,r,o,x={})=>P(id,add(rc,o,RX(q),RY(r),.055),{zoom:6.5,...x}),N=(s,q,r,h=.055,o={})=>add(rc,k.text(s,{h,...o}),RX(q),RY(r),o.z??.06);
 add(rc,k.ext(rs([[268,1040,.05],[800,1040,.05],[850,1072,.2],[908,1095,.1],[908,1232,.15],[880,1250,.15],[265,1256,.05],[205,1245,.15],[180,1200,.15],[180,1062,.15],[205,1045,.1]].map(([x,y,r])=>[RX(x),RY(y),r])),.045,PAN,.01),0,0,0);
 for(const[x,y]of[[424,1066],[582,1076],[736,1080],[846,1094],[197,1130],[254,1200],[478,1137],[594,1135],[444,1158],[692,1140],[846,1216],[788,1232],[614,1240],[362,1234]])add(rc,scr(.045),RX(x),RY(y),.055);add(rc,scr(.085),RX(770),RY(1070),.055);
 {const g=new T.Group;g.add(k.cyl(.17,.03,BLK));add(g,k.ring(.14,.085,.05,SIL),0,0,.02);add(g,k.cyl(.08,.02,HOLE),0,0,.03);K('earphone',212,1070,g)}
 {const g=new T.Group;g.add(k.rbox(mm(23.6),mm(21.8),.06,.03,NIC));add(g,k.ring(mm(9),mm(8),.3,SAT),0,0,.05);add(g,k.cyl(mm(8),.03,BLK),0,0,.06);for(const[x,y]of[[-.03,.13],[.12,.05],[.13,-.09],[0,-.16]])add(g,k.cyl(.028,.26,SIL,{seg:14}),x,y,.06);for(const s of[-1,1])add(g,scr(.065),s*mm(9),-s*mm(8.2),.06);K('dcin',327,1113,g)}N('DC\nIN',257,1122,.055);
 K('dcout',424,1122,(()=>{const g=new T.Group;g.add(k.ring(.155,.12,.2,SIL));add(g,hir(.14,'4'),0,0,.1);return g})());N('DC OUT\n12V',455,1096,.045);
 K('remote',230,1168,(()=>{const g=new T.Group;g.add(k.ring(.18,.145,.26,SIL));add(g,hir(.16,'8'),0,0,.16);return g})());
 {for(const[id,x]of[['sdi1',316],['sdi2',415]]){const g=new T.Group;g.add(k.cyl(.2,.04,SAT));add(g,bnc(.19),0,0,.02);K(id,x,1206,g)}N('SDI OUT 1',312,1250,.045);N('SDI OUT 2',412,1250,.045);N('SUPER',364,1180,.042)}
 {const s=new T.Group,p=new T.Group,x3=new T.Group;for(const[a,b,c]of[[495,557,518],[648,711,634]]){const q=new T.Group;q.add(k.rbox(.25,.17,.03,.02,ORG));add(q,k.rbox(.055,.13,.06,.015,WHT,.005),-.08,0,.03);add(s,q,RX(a),RY(1085),.055);const w=new T.Group;w.add(k.rbox(.06,.13,.012,.03,HOLE,0));add(w,k.cyl(.025,.05,LEV),0,-.025,0);add(p,w,RX(b),RY(1087),.055);add(x3,xlrF(mm(9),3),RX(c),RY(1190),.055);
   N('LINE',a-35,1066,.04);add(rc,k.rbox(.27,.07,.004,.01,WHT,0),RX(a-2),RY(1056),.05);N('AES/EBU',a-2,1056,.045,{color:'#0c0d0e',z:.064});N('MIC',a+30,1066,.04);N('+48V',b-22,1078,.036);N('OFF',b-19,1091,.036);N(a<500?'CH1':'CH2',a<500?460:578,1225,.042);N(a<500?'1/2':'3/4',a<500?467:586,1237,.04)}
  P('insel',add(rc,s),{zoom:6});P('phantom',add(rc,p),{zoom:6,at:[RX(557),RY(1087)-.03,.11]});P('audioinx',add(rc,x3),{zoom:7})}N('AUDIO IN',570,1055,.055);N('AUDIO OUT',760,1098,.055);
 {const g=new T.Group,r=mm(9.7);g.add(k.ring(r,r*.84,.14,SIL));g.add(k.cyl(r*.84,.02,BLK));for(const[x,y]of[[-.42,.12],[-.3,-.22],[0,-.36],[.3,-.22],[.42,.12]])add(g,k.cyl(.024,.12,SIL,{seg:12}),x*r,y*r,.02);add(g,k.rbox(.14,.12,.1,.02,SIL),0,r*1.12,0);K('audioout',750,1177,g)}
 {const g=new T.Group;add(g,k.rbox(.36,.6,.03,.03,SAT));const S=[[-.1,.2,.02],[.1,.2,.02],[.1,-.1],[.05,-.2],[-.05,-.2],[-.1,-.1]],s=rs(S.map(([x,y,r])=>[x*1.25,y*1.2,r]));s.holes.push(rs(S.map(([x,y])=>[x,y]),0,T.Path));add(g,k.ext(s,.07,SIL,.004),0,0,.03);add(g,k.box(.2,.4,.012,HOLE),0,0,.03);add(g,k.box(.05,.26,.06,BLK),0,.0,.035);for(const s of[-1,1])for(const y of[-.08,0,.08])add(g,k.box(.006,.04,.05,GOLD),s*.029,y,.04);K('ilink',846,1160,g)}

 /* ===== shoulder pad ===== */
 {const g=new T.Group;add(g,k.ext(rs(SP([[726,1074],[700,1095,20],[655,1185],[638,1222,10],[655,1237,8],[690,1237,8],[740,1200,60],[810,1165,60],[882,1150,60],[950,1160,60],[1010,1190,30],[1068,1237,10],[1335,1237,10],[1378,1222,14],[1370,1200,14],[1255,1105,30],[1172,1074]])),Z(88),RUB,.12),0,0,Z(-44));add(g,k.ext(rs(SP([[690,1070],[1290,1070],[1250,1092],[715,1092]])),Z(80),SAT,.02),0,0,Z(-40));P('pad',add(sc,g),{zoom:13,n:[0,-.25,1]})}
 build.set=f=>doors.forEach(d=>d(f));
 simModel(V7?'700':'F800');

 /* ----- viewfinder slide, 4 mm further forward and up than on the X500 drawing ----- */
 {const xv=q=>x5(q)-Z(4),yv=q=>y5(q)+Z(4),SV=a=>a.map(([x,y,r])=>[xv(x),yv(y),(r||0)/114]),Lv=(x,y,z,o)=>add(lf,o,xv(x),yv(y),Z(z)),Rv=(x,y,z,o)=>add(rt,o,-xv(x),yv(y),Z(z));
 /* viewfinder slide: bar, two rods, lever, knob, ring, shoe */
 {const bar=add(sc,k.rbox(mm(66),mm(14),mm(12),.12,SAT,.04),xv(318),yv(1504),0);bar.rotation.y=-A/2;bar.position.x=xv(352);add(sc,k.ext(rs(SV([[300,1448],[330,1448],[330,1530],[300,1530]])),Z(30),SAT,.04),0,0,Z(-15));for(const[q,s]of[[180,-1],[268,1]]){const b=k.cyl(17/114,(505-315)/114,SAT);b.rotation.y=A/2;add(sc,b,xv(315),yv(1509),fz(q));const h=k.face(null,'front',xv(306),0,0);add(h,scr(.13,SIL),fz(q),yv(1505),.0);add(h,k.cyl(.17,.08,SAT),fz(q),yv(1505),-.07);const c=k.cyl(.16,.03,SAT);c.rotation.y=A/2;add(sc,c,xv(470),yv(1509),fz(q))}}
 {const g=new T.Group;add(g,k.cyl(34/114,.4,SAT,{top:33/114}));const l=k.rbox(.2,.72,.14,.09,SAT,.03);l.rotation.z=-.62;add(g,l,.23,.36,.2);P('vflever',Lv(358,1506,34,g),{zoom:7})}
 {const g=new T.Group;add(g,k.cyl(.12,.14,SAT));add(g,k.knob(mm(8.8),.34,{mark:0,n:20,m:RUB}),0,0,.1);add(g,k.cyl(mm(7),.04,SAT),0,0,.44);P('vfknob',Rv(358,1512,33,g),{zoom:7})}
 {const cy=yv(1491),g=k.face(null,'front',xv(296),cy,0);const r=new T.Group;r.add(k.knob(mm(18),mm(13),{mark:0,n:56,m:RUB}));add(r,k.cyl(mm(15),.12,SAT),0,0,mm(13));P('vfring',add(g,r),{zoom:8,turn:1,at:[-mm(12),mm(12),mm(13)]});const q=new T.Group,z0=mm(18.2);
  for(const[a,b,c,d]of[[200,74,220.5,114],[221.5,72,248,110]]){const w=(c-a)/1.69/30,h=(d-b)/1.69/30,p=new T.Group;p.add(k.rbox(w,h,mm(4),.02,NIC,.01));add(p,k.rbox(w*.75,.09,.012,.02,DSIL,0),0,h/2-.17,mm(4)+.005);add(p,scr(.115,SIL),0,.0,mm(4));add(p,k.cyl(.055,.012,HOLE),a<210?.1:-.1,a<210?-.22:.2,mm(4)+.004);add(q,p,((a+c)/2-224)/1.69/30,(93-(b+d)/2)/1.69/30,0)}P('vfshoe',add(g,q,0,0,z0),{zoom:7})}

 }
 /* ---------- connector types ---------- */
 function hir(r,n){const g=new T.Group;g.add(k.ring(r,r*.72,.07,n=='8'?SAT:SIL));g.add(k.cyl(r*.72,.012,HOLE));add(g,k.ring(r*.66,r*.58,.05,DSIL),0,0,.005);for(const a of[.5,1.57,2.64,3.9,5.5])add(g,k.box(r*.16,r*.1,.05,DSIL),Math.cos(a)*r*.66,Math.sin(a)*r*.66,.03).rotation.z=a;add(g,k.cyl(r*.52,.03,BLK),0,0,.005);
  const u=r*.2,L4={'12':[[-.5,1.5],[.5,1.5],[-1.5,.5],[-.5,.5],[.5,.5],[1.5,.5],[-1.5,-.5],[-.5,-.5],[.5,-.5],[1.5,-.5],[-.5,-1.5],[.5,-1.5]],'4':[[-.7,.7],[.7,.7],[-.7,-.7],[.7,-.7]],'8':[[0,0],...Array.from({length:7},(_,i)=>[Math.sin(i/7*2*A)*1.7,Math.cos(i/7*2*A)*1.7])]}[n];
  for(const[x,y]of L4)add(g,n=='8'?k.cyl(u*.3,.01,GOLD,{seg:10}):k.box(u*.55,u*.55,.01,GOLD),x*u,y*u,.035);return g}
 function xlrF(r,n){const g=new T.Group;g.add(k.ring(r,r*.8,.09,SIL));g.add(k.cyl(r*.8,.02,BLK));g.add(k.cyl(r*.68,.05,SAT));add(g,k.rbox(r*.86,r*.4,.08,.03,n==5?SIL:SAT,.015),0,r*1.24,.02);add(g,k.box(r*.62,r*.24,.05,DSIL),0,r*.92,.01);
  const p=n==5?[[-.42,.12],[-.32,-.22],[0,-.4],[.32,-.22],[.42,.12]]:[[-.37,0],[.37,0],[0,-.43]];for(const[x,y]of p)add(g,k.cyl(r*(n==5?.08:.115),.008,HOLE,{seg:18}),x*r,y*r,.05);add(g,k.box(r*1.0,r*.2,.012,DSIL),0,r*.55,.05);return g}
 function bnc(r=.24){const g=new T.Group;g.add(k.cyl(r,.06,SIL,{seg:48,top:r*.93}));g.add(k.cyl(r*.72,.36,DSIL,{seg:36}));add(g,k.ring(r*.72,r*.6,.05,SIL),0,0,.33);for(const s of[-1,1]){const l=k.cyl(r*.12,.08,SIL,{seg:12});l.rotation.y=s*A/2;add(g,l,s*r*.66,0,.27)}add(g,k.cyl(r*.58,.012,HOLE),0,0,.352);add(g,k.ring(r*.42,r*.2,.012,M('#b9b5a6',.7,0)),0,0,.36);add(g,k.cyl(r*.1,.02,GOLD,{seg:12}),0,0,.36);return g}
}
const url='https://www.fullcompass.com/common/files/14245-Manual.pdf';
const pic=(f,n)=>({n:'Sony product picture, '+n,url:'https://www.sony.jp/products/picture/'+f+'.jpg'});
const INTRO='An HD shoulder camcorder with three CCD sensors that records on Professional Disc. Click any part to see what it does.';
/* the practice menu follows the chosen version, also when its frame loads later than the model */
document.addEventListener('load',e=>{if(e.target.id=='sim')simModel()},true);
Guide({title:'Sony PDW-F800',maker:'Sony',intro:INTRO,example:'timecode',
 manual:{name:'PDW-700 / PDW-F800 operating instructions (PDF)',url,date:'Sony, 2010, 1st edition (revised 4). This copy is hosted by the dealer Full Compass',note:'Page links open a copy of the PDF that the dealer Full Compass hosts. The product pictures were used only to check the shape and colours of the 3D model.'},
 models:[{id:'F800',n:'PDW-F800',over:{intro:INTRO+' The PDW-F800 adds colour filters, slow and quick motion, and a focus aid.',controls:controlsFor('F800')}},{id:'700',n:'PDW-700',over:{intro:INTRO+' The PDW-700 has ND filters only, and a COLOR TEMP. button.',controls:controlsFor('700')}}],
 door:{open:'Open the covers',close:'Close the covers',set:f=>build.set?.(f)},
 groups:[{id:'side',n:'Operator\'s side',zoom:8},{id:'front',n:'Lens and front',zoom:8},{id:'lcd',n:'Screens',zoom:8},{id:'audio',n:'Timecode and sound',zoom:7,open:1},{id:'cov',n:'Status switch and menu cover',zoom:7,open:0},{id:'menu',n:'Menu controls',zoom:7,open:1},{id:'play',n:'Thumbnails and clips',zoom:7,open:1},{id:'top',n:'Playback and handle',zoom:8,open:1},{id:'vf',n:'Viewfinder, light and base',zoom:8},{id:'disc',n:'Disc and signal inputs',zoom:8},{id:'rear',n:'Rear and power',zoom:7}],
 views:{three:{n:'Overview',az:-38,el:16,d:25,t:[0,-.1,0]},side:{n:'Operator\'s side',az:0,el:4,d:24,t:[0,-.05,0]},front:{n:'Front',az:-90,el:4,d:21,t:[-4,0,0]},rear:{n:'Rear',az:90,el:5,d:20,t:[4,0,0]},right:{n:'Disc side',az:180,el:4,d:24,t:[0,-.05,0]},top:{n:'Top',az:0,el:75,d:25}},
 center:[0,.1,0],floor:-4.5,dist:26,controls:controlsFor('F800'),build:(k,id)=>build(k,id),start:{n:'Pick a control',what:'Drag to turn the camcorder. Click a button, switch or connector to read what it does, or start with the buttons below the model.'},
 tasks:[
 {n:'Record',say:'start recording, shoot, film, opnemen',steps:['Turn POWER on and insert a disc.','Set white and black balance, and set the iris to auto on the lens.','Press REC START, or the REC or VTR button on the lens. The tally light goes on.','Press it again to stop.'],c:['rec','power','eject','tally'],p:[83,84]},
 {n:'Insert or remove a disc',say:'load disc, eject, change media, schijf',steps:['Press EJECT. The lid opens, and a disc inside comes out.','Slide the new disc in and push the lid closed by hand.'],c:['eject','disclid'],p:[80,81]},
 {n:'Erase a disc',say:'format disc, empty disc, wipe, delete all clips, schijf wissen',steps:['Open the small cover beside the LCD monitor.','Hold SHIFT and press SUB CLIP/DISC MENU.','Choose Format Disc, then OK. This erases everything on the disc.'],c:['guicover','shift','subclip','setbtn'],p:[118,142]},
 {n:'Play back a recording',say:'review clip, watch, afspelen',steps:['Open the cover on top and press PLAY/PAUSE.','Use F REV and F FWD to search, and PREV and NEXT to jump between clips.'],c:['play','frev','ffwd','prev','next'],p:[22,85]},
 {n:'Find a clip by its picture',say:'thumbnails, clip list, choose clip',steps:['Open the small cover beside the LCD monitor and press THUMBNAIL.','Choose a clip with the arrow buttons, then press PLAY/PAUSE.'],c:['thumb','arrows','play'],p:[111,120]},
 {n:'Make the picture brighter or darker with gain',say:'raise gain, lower gain, less gain, more gain, too dark, noisy, versterking',steps:['Move the GAIN switch to L, M or H. From the factory these are 0, 6 and 12 dB, so L is the least gain and H the most.','To change the values, open OPERATION > GAIN SW.'],c:['gain'],go:G('O:GAIN SW','GAIN LOW'),p:[20,220]},
 {n:'Set the white balance automatically',say:'white card, awb, colours look wrong, witbalans',steps:['Set GAIN as low as possible, OUTPUT/DCC to CAM and WHITE BAL to A or B.','Choose the filter for the light.','Zoom in on something white in the same light as your subject, near the centre, and set the iris.','Push AUTO W/B BAL to WHT and wait for OK, about one second.'],c:['awb','whitebal','gain','filter'],p:[62,63]},
 {n:'Set the black balance',say:'zwartbalans, abb',steps:['Set OUTPUT/DCC to CAM.','Push AUTO W/B BAL to BLK and wait for OK. The camcorder closes the iris by itself.'],c:['awb','output'],p:61},
 {n:'Let the white balance follow the light',say:'atw, auto tracing white, automatic colour',steps:['Open OPERATION > WHITE SETTING and set WHITE SWITCH <B> to ATW.','Set WHITE BAL to B.'],c:['whitebal'],go:G('O:WHITE SETTING','WHITE SWITCH <B>'),p:65},
 {n:'Darken a bright scene with the ND filter',say:'too bright, overexposed, neutral density, te licht',steps:['Turn the FILTER knob to 2, 3 or 4. They let through 1/4, 1/16 and 1/64 of the light. On the PDW-F800 this is the inner knob.'],c:['filter'],p:18},
 {n:'Change the shutter speed',say:'motion blur, sharper movement, film a screen, sluitertijd',steps:['Set SHUTTER to ON.','Flick it to SELECT to see the setting, and again within about three seconds for the next one.','In ECS and SLS mode, turn the MENU knob to change the value.'],c:['shutter','menuknob'],go:G('O:SHT ENABLE','SHUTTER ECS'),p:[66,67]},
 {n:'Make auto iris lighter or darker',say:'exposure compensation, iris override, diafragma',steps:['Open OPERATION > AUTO IRIS and set IRIS OVERRIDE to ON.','Close the menu and turn the MENU knob, up to one stop each way. Turning the camcorder off clears it.'],c:['menuknob'],go:G('O:AUTO IRIS','IRIS OVERRIDE'),p:70},
 {n:'Show zebra stripes',say:'zebra pattern, exposure check',steps:['Open OPERATION > VF SETTING and set ZEBRA to ON.','Choose the stripes with ZEBRA SELECT and set their level below it.'],c:['menuon'],go:G('O:VF SETTING','ZEBRA'),p:[164,216]},
 {n:'Show the focus aid',m:F,say:'focus assist, sharp, peaking, scherpstellen',steps:['Open OPERATION > FOCUS ASSIST and set FOCUS ASSIST IND to ON.','Turn the focus ring until the bar is as long as it gets. It does not work at 18 dB gain or more.'],c:['menuknob'],go:G('O:FOCUS ASSIST','FOCUS ASSIST IND'),p:87},
 {n:'Choose the recording format',say:'resolution, frame rate, codec, 1080, 720, opnameformaat',steps:['Open OPERATION > FORMAT.','Set SYSTEM LINE, SYSTEM FREQUENCY and SCAN MODE, then REC FORMAT.'],c:['menuknob'],go:G('O:FORMAT','REC FORMAT'),p:[58,59]},
 {n:'Record slow or fast motion',m:F,say:'slow motion, high frame rate, s&q, overcrank, timelapse, vertraagd',steps:['Open OPERATION > REC FUNCTION and set SLOW & QUICK to ON.','Choose a FRAME RATE.'],c:['menuknob'],go:G('O:REC FUNCTION','SLOW & QUICK'),p:[95,96]},
 {n:'Also record the seconds before you press REC',say:'picture cache, pre-record, prerecord',steps:['Open OPERATION > REC FUNCTION and set CACHE/INTVAL REC to CACHE.','Choose the time under CACHE REC TIME. The timecode now always runs free.'],c:['rec'],go:G('O:REC FUNCTION','CACHE/INTVAL REC'),p:[89,91]},
 {n:'Record a time lapse',say:'interval recording, timelapse',steps:['Open OPERATION > REC FUNCTION and set CACHE/INTVAL REC to A.INT for shots at regular times, or to M.INT for shots when you press REC START.','Set the times and frames on the lines below it.','Press REC START. No sound is recorded.'],c:['menuknob'],go:G('O:REC FUNCTION','CACHE/INTVAL REC'),p:[91,95]},
 {n:'Set the timecode',say:'time code, tc, tijdcode',steps:['Set DISPLAY to TC, PRESET/REGEN/CLOCK to PRESET and F-RUN/SET/R-RUN to SET.','Change the flashing digit with the arrow buttons. RESET sets it all to zero.','Switch to F-RUN or R-RUN.'],c:['frun','regen','display','arrows'],p:75},
 {n:'Set the sound level by hand',say:'audio too loud, too quiet, volume, geluid',steps:['Set AUDIO SELECT to MANUAL for the channel.','Turn its LEVEL knob until normal sound reaches about -20 dB on the meter.'],c:['audiosel','level12'],p:[72,73]},
 {n:'Switch 48 V power for a microphone on or off',say:'phantom power, fantoomvoeding',steps:['Set the AUDIO IN selector at the rear to MIC.','Set the +48V/OFF switch to +48V for a microphone that needs power, or to OFF for one that does not.'],c:['insel','phantom'],p:[30,49]},
 {n:'Send the picture to a monitor',say:'sdi out, output, video out, uitgang',steps:['Open OPERATION > OUTPUT1.','Set SDI OUT1 SELECT or SDI OUT2 SELECT to HD-SDI or SD-SDI.'],c:['sdi1','sdi2','testout'],go:G('O:OUTPUT1','SDI OUT1 SELECT'),p:[220,221]},
 {n:'Give a button your own function',say:'assign button, custom, programmable, knop instellen',steps:['Open OPERATION > ASSIGNABLE SW.','Choose the switch and then the function.'],c:['asg1','asg2','asg34'],go:G('O:ASSIGNABLE SW','ASSIGN SW <1>'),p:[221,223]},
 {n:'Turn on USB and the network',say:'wifi, lan, ethernet, usb does not work, netwerk',steps:['Open OPERATION > POWER SAVE and set ETHERNET/USB to ENABL.','Turn the camcorder off and on.'],c:['usb','lan'],go:G('O:POWER SAVE','ETHERNET/USB'),p:[29,224]},
 {n:'Save your settings on a "Memory Stick"',say:'user file, save setup, backup, instellingen opslaan',steps:['Insert a "Memory Stick" under the menu cover.','Open FILE > USER FILE and choose USER FILE SAVE.'],c:['memstick'],go:G('F:USER FILE','USER FILE SAVE'),p:[230,238]}],
 menus:{frame:'menu.html',title:'Viewfinder menus',intro:'A working copy of the camcorder menus, so you can practise before you touch a real one. Turn and push the knob, or choose a page from the list. It follows the version you choose above, PDW-F800 or PDW-700, and has all 97 menu pages with their choices, and the factory values where Sony gives them. The pages that the manual draws look like the drawing. The others are a plain text list, marked Not pictured in the manual.',tabs},
 modelNote:'The size and the outline follow Sony\'s dimension drawing on page 272. The buttons and connectors follow the drawings on pages 15 to 31. Shape and colours were checked against Sony\'s product pictures. No maker logos are shown.',
 unsure:['The width behind the main body. Sony gives 124 mm. The lower rear with the connectors is wider, as Sony\'s rear picture shows, but that size is not in the manual.','How far the disc lid turns. The model hinges it at its lower edge, after the small drawing on page 80.','The exact depth of the parts behind the covers, and how the small covers move.','The underside. The lever of the shoulder pad is not shown.','The contacts inside the round connectors.'],
 gaps:['The lens, viewfinder, microphone, battery and disc are not on the model.','The thumbnail and disc screens are not in the simulator. Pages 111 to 142 of the manual describe them.','Entering names with the character table is not in the simulator.','Where the manual gives no factory value, the simulator leaves the value empty. The viewfinder and status screens show Sony\'s own example values.','The manual describes messages, confirmations and file lists partly in words only. The simulator tells what happens and does not draw them.','The manual draws only some of the menu pages, such as OUTPUT1, FORMAT and Wi-Fi. The other pages are a plain text list in the simulator, because their screen layout is not known.','The manual contradicts itself in some places. The TOP menu on page 207 ends with a line ADVANCED, which the chart on page 155 does not have. The example on page 224 opens POWER SAVE as page U07 of the USER menu, but the factory USER menu on page 155 does not have that page.','The manual spells SAFETY as SAFTY in the MARKER 1 page. The simulator does the same.','WPS and Wi-Fi are listed as pages M25 and M26, the numbers for the PDW-700. The guide uses M24 and M25 for the PDW-F800, because that model has no WHITE FILTER page.','Some functions need options: SD recording (CBKZ-MD01) and 23.98P (CBKZ-FC02) on the PDW-700, and on both models SDI input (CBK-HD01), composite input (CBK-SC02), and Wi-Fi (CBKZ-UPG01 and CBK-WA01).'],
 sources:[pic('PDW-F800','PDW-F800'),pic('PDW-F800_001','PDW-F800 rear'),pic('PDW-F800_002','PDW-F800'),pic('PDW-700_001','PDW-700'),pic('PDW-700_002','PDW-700')]});
}

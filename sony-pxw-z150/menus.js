/* PXW-Z150 full menu: names, choices and factory values from pages 50 to 60 and 99 to 114 of the operating guide. Explanations in our own words.
   Page: t name, p manual page, w text, i items. Item: o choices and d factory index (-1: none given), a/b/s/d range, run = something the camcorder does, show = shown or entered on the camcorder.
   by: choices that follow 60i/50i and the file format. */
const C=(n,p,w,list,x={})=>{const o=list.split('|');let d=-1;return{n,p,w,o:o.map((t,i)=>{if(t[0]=='*'){d=i;return t.slice(1)}return t}),d,...x}};
const N=(n,p,w,a,b,d,x={})=>({n,p,w,a,b,s:1,d,...x}),X=(n,p,w,o2)=>({n,p,w,run:1,o2}),V=(n,p,w,show='')=>({n,p,w,show}),BY=(n,p,w,by,x={})=>({n,p,w,by,...x});
const OO='*OFF|ON',ONF='*ON|OFF';
const FMT=['XAVC QFHD','XAVC HD','MPEG HD 422','MPEG HD 420','AVCHD'];
/* recording formats, pages 37, 38, 58 to 60 and 103 */
const TAB={
 rec:{'60i':[['2160/30p 100Mbps','*2160/30p 60Mbps','2160/24p 100Mbps','2160/24p 60Mbps'],['1080/60p 50Mbps','1080/60p 35Mbps','*1080/60i 50Mbps','1080/60i 35Mbps','1080/60i 25Mbps','1080/30p 50Mbps','1080/30p 35Mbps','1080/24p 50Mbps','1080/24p 35Mbps','720/60p 50Mbps'],['*1080/60i 50Mbps','1080/30p 50Mbps','1080/24p 50Mbps','720/60p 50Mbps'],['*1080/60i HQ','1080/30p HQ','1080/24p HQ','1080/60i (1440) HQ','720/60p HQ'],['1080/60p PS','*1080/60i FX','1080/60i FH','1080/30p FX','1080/30p FH','1080/24p FX','1080/24p FH','720/60p FX','720/60p FH','720/60p HQ']],
  '50i':[['2160/25p 100Mbps','*2160/25p 60Mbps'],['1080/50p 50Mbps','1080/50p 35Mbps','*1080/50i 50Mbps','1080/50i 35Mbps','1080/50i 25Mbps','1080/25p 50Mbps','1080/25p 35Mbps','720/50p 50Mbps'],['*1080/50i 50Mbps','1080/25p 50Mbps','720/50p 50Mbps'],['*1080/50i HQ','1080/25p HQ','1080/50i (1440) HQ','720/50p HQ'],['1080/50p PS','*1080/50i FX','1080/50i FH','1080/25p FX','1080/25p FH','720/50p FX','720/50p FH','720/50p HQ']]},
 sq:{'60i':[null,['1080/60p 50Mbps','1080/60p 35Mbps','1080/30p 50Mbps','1080/30p 35Mbps','*1080/24p 50Mbps','1080/24p 35Mbps'],['1080/30p 50Mbps','*1080/24p 50Mbps'],['1080/30p HQ','*1080/24p HQ'],['1080/60p PS','1080/30p FX','1080/30p FH','*1080/24p FX','1080/24p FH']],
  '50i':[null,['1080/50p 50Mbps','1080/50p 35Mbps','*1080/25p 50Mbps','1080/25p 35Mbps'],['*1080/25p 50Mbps'],['*1080/25p HQ'],['1080/50p PS','*1080/25p FX','1080/25p FH']]},
 hfr:{'60i':['1080/60p 50Mbps','1080/30p 25Mbps','*1080/24p 25Mbps'],'50i':['1080/50p 50Mbps','*1080/25p 25Mbps']},
 sqr:{'60i':['30fps','15fps','8fps','4fps','2fps','1fps'],'50i':['25fps','12fps','6fps','3fps','2fps','1fps']},sqt:{'60i':'*60fps','50i':'*50fps'},sqh:{'60i':['120fps'],'50i':['100fps']},
 fr:{'60i':['*24p/30p','24PsF/30PsF','60p(Pull Down)'],'50i':['*25p','25PsF','50p(Pull Down)']},
 out:{'60i':['2160p/1080p/480i','2160p/720p/480i','2160p/1080i/480i','1080p/480i','720p/480i','*1080i/480i','480p','480i'],'50i':['2160p/1080p/576i','2160p/720p/576i','2160p/1080i/576i','1080p/576i','720p/576i','*1080i/576i','576p','576i']}};
const FN='– (no function)|LOW LUX|FOCUS MAGNIFIER|LAST SCENE REVIEW|WHT BAL|WB PRESET|WB SET|AE SHIFT|D. EXTENDER|STEADYSHOT|S&Q MOTION|AUTO MODE SET|SCENE SELECTION SET|NIGHTSHOT|IRIS PUSH AUTO|FACE DETECTION|COLOR BAR|MENU|PICTURE PROFILE|VOLUME|HISTOGRAM|ZEBRA|PEAKING|MARKER|CAMERA DATA DISPLAY|AUDIO LEVEL DISPLAY|DATA CODE|VF/LCD PANEL|TC/UB DISPLAY|SMARTPHONE CONNECT|STREAMING|STREAM OPERATION|FTP TRANSFER|STATUS CHECK|REC LAMP|THUMBNAIL'.split('|');
const asg=(k,f)=>({n:'ASSIGN'+k,p:62,w:'Job of the ASSIGN'+k+' button.',o:FN,d:FN.indexOf(f)});
const L7=(n,p,w,a=-7,b=7)=>N(n,p,w,a,b,null,{z:1});
const P=(t,p,w,...i)=>({t,p,w,i});
const MENU={
'CAMERA SET':[


P('AGC LIMIT',99,'The highest gain that the camcorder may choose by itself.',V('AGC LIMIT',99,'Off (factory), or 24dB to 0dB. The manual does not list the steps.','OFF')),
P('WB PRESET',99,'The white balance you get at PRESET.',C('WB PRESET',[43,99],'The white balance you get at PRESET.','*OUTDOOR|INDOOR|MANU WB TEMP')),
P('WB OUTDOOR LEVEL',99,'Shifts the outdoor preset. Below 0 is bluer, above 0 is redder.',N('WB OUTDOOR LEVEL',99,'Below 0 is bluer, above 0 is redder.',-7,7,0,{z:1})),
P('WB TEMP SET',99,'Colour temperature for the MANU WB TEMP preset.',V('WB TEMP SET',[44,99],'2300K to 15000K. The manual does not give the step size.','6500K')),
P('WB SET',99,'Measures white once and stores it in memory A or B.',X('WB SET',[44,99],'Fill the screen with a white object in the same light as your subject, then press SET.',['Measure white'])),
P('AE SHIFT',99,'Makes the automatic exposure a little brighter or darker. It does nothing when iris, shutter and gain are all manual.',C('ON/OFF',99,'Turns AE shift on or off.',OO),V('LEVEL',99,'From −2.0EV to +2.0EV. The manual does not give the step size.','0EV')),
P('D. EXTENDER',99,'Records at 2 times magnification. Not for XAVC QFHD.',C('D. EXTENDER',99,'Records at 2 times magnification.',OO)),
P('ZOOM SET',100,'How the zoom levers work.',C('ZOOM TYPE',100,'Optical only keeps full quality. Clear Image Zoom goes on with little or no loss. Digital zoom goes further with lower quality.','*OPTICAL ZOOM ONLY|ON[CLEAR IMAGE ZOOM]|ON[DIGITAL ZOOM]'),C('HANDLE ZOOM: ZOOM OPERATION',100,'Turns the zoom lever on the handle on or off.',ONF),N('HANDLE ZOOM: ZOOM SPEED',100,'Speed of the zoom lever on the handle.',1,8,3)),
P('STEADYSHOT',100,'Steadies a shaky picture. Active is stronger and zooms in 1.08 times. Choose OFF on a tripod.',C('STEADYSHOT',100,'Steadies a shaky picture.','*STANDARD|ACTIVE|OFF')),




P('CONVERSION LENS',100,'Adjusts image stabilisation and focus for a supported conversion lens, sold separately.',C('CONVERSION LENS',100,'For a supported conversion lens, sold separately.','*OFF|WIDE CONVERSION')),
P('FACE DETECTION',101,'Finds faces and focuses on them. Only with automatic focus.',C('FACE DETECTION',[35,101],'Finds faces and focuses on them.',OO)),
P('S&Q MOTION',100,'Slow and quick motion. No sound is recorded. Not for XAVC QFHD, and not with FULL AUTO on.',C('HIGH FRAME RATE',[58,100],'Records slow motion at 120 or 100 frames per second. Only in XAVC HD.',OO),BY('REC FORMAT',[58,60],'Recording format for slow and quick motion.','sq'),BY('REC MEDIA',[59,60],'Frames recorded per second. More frames than the format gives slow motion, fewer gives quick motion.','sqr'),X('EXECUTE',61,'Switches to slow and quick motion.',['EXECUTE'])),
P('AUTO MODE SET',101,'What the camcorder does with FULL AUTO on.',C('AUTO MODE SET',[48,101],'Auto, automatic scene recognition, or a scene that you choose. Not for XAVC QFHD, except AUTO.','*AUTO|INTELLIGENT AUTO|SCENE SELECTION')),
P('SCENE SELECTION SET',101,'The scene for SCENE SELECTION.',C('SCENE SELECTION SET',[48,49,101],'The scene for SCENE SELECTION.','NIGHT SCENE|SUNRISE&SUNSET|FIREWORKS|LANDSCAPE|*PORTRAIT|SPOTLIGHT|BEACH')),




P('AUTO BACK LIGHT',101,'Corrects a subject with light behind it by itself.',C('AUTO BACK LIGHT',101,'Corrects a subject with light behind it.',OO)),
P('VIDEO LIGHT',101,'When a video light on the Multi Interface Shoe goes on. The light is sold separately.',C('VIDEO LIGHT',101,'With the power, with recording, with recording and standby in between, or by itself.','*POWER LINK|REC LINK|REC LINK+STBY|AUTO')),

P('NIGHTSHOT LIGHT',101,'The infrared light at the front, for NIGHTSHOT. It reaches about 3 metres.',C('NIGHTSHOT LIGHT',[49,101],'The infrared light at the front.',ONF)),
P('COLOR BAR',102,'Shows and records colour bars, with a test tone if you like.',C('ON/OFF',102,'Shows and records colour bars.',OO),C('TONE',102,'A 1 kHz tone with the bars.',OO)),
P('PICTURE PROFILE',102,'Opens the picture profile menu.',C('PICTURE PROFILE',[50,102],'The picture profile in use.','OFF|PP1|PP2|PP3|*PP4|PP5|PP6',{pp:1}))],
'REC/OUT SET':[
P('REC SET',102,'What is recorded, and on which card.',C('FILE FORMAT',[37,102],'File format.','XAVC QFHD|*XAVC HD|MPEG HD 422|MPEG HD 420|AVCHD'),BY('REC FORMAT',[37,38,102],'Picture size, frame rate and bit rate. 24, 30 and 60 stand for 23.98, 29.97 and 59.94.','rec'),C('SIMUL/RELAY REC',[31,32,102],'Record on both cards at the same time, or go on with the second card when the first is full.','*OFF|SIMULTANEOUS REC|RELAY REC'),C('REC BUTTON SETTING',[32,102],'Which record button works on which card, with SIMULTANEOUS REC.','*Both buttons: cards A and B|START/STOP: card A, handle: card B|START/STOP: card B, handle: card A'),C('PROXY REC MODE: ON/OFF',[39,102],'Records a small copy next to the main file. Not for AVCHD.',OO),C('PROXY REC MODE: SIZE',[40,102],'Picture size of the small copy.','*1280×720|640×360')),
P('VIDEO OUT',103,'The video outputs.',C('OUTPUT SELECT: OUTPUT SELECT',[71,103],'The one connector that gives a picture.','SDI|*HDMI|VIDEO'),C('OUTPUT SELECT: QFHD REC OUTPUT',[38,103],'Where the picture goes while you record in 4K: the camcorder screens or the output.','*VF/LCD PANEL|EXTERNAL OUTPUT'),BY('SDI/HDMI',[72,103],'Resolution on SDI OUT and HDMI OUT.','out'),BY('24p/30p OUTPUT, 25p OUTPUT',103,'The signal on the outputs for 24p, 30p or 25p recordings. The first name counts in 60i, the second in 50i.','fr'),C('DOWN CONVERT TYPE',103,'How a wide picture fits an SD output: squeezed, with bars, or cut at the sides.','*SQUEEZE|LETTER BOX(16:9)|EDGE CROP'),C('HDMI TC OUTPUT',104,'Sends the timecode over HDMI.',OO),C('SDI/HDMI REC CONTROL',104,'An external recorder starts and stops with the camcorder.',OO))],
'AUDIO SET':[
P('VOLUME',104,'Playback volume.',V('VOLUME',[66,104],'Playback volume. The manual gives no scale.')),
P('AVCHD AUDIO FORMAT',104,'Sound format of AVCHD recordings.',C('AVCHD AUDIO FORMAT',104,'Sound format of AVCHD recordings.','*LINEAR PCM|DOLBY DIGITAL')),

P('AUDIO LIMIT',104,'Keeps loud peaks from distorting. Only with the AUTO/MAN switches at MAN.',C('AUDIO LIMIT',104,'Keeps loud peaks from distorting.',OO)),
P('HEADPHONE OUT',104,'What you hear on headphones.',C('HEADPHONE OUT',[47,104],'Stereo, both channels mixed, or one channel.','*STEREO|MIX MONO|CH1|CH2')),
P('INT MIC SET',104,'The built-in microphone.',C('INT MIC SENS',104,'NORMAL is usual for professional devices, HIGH for consumer devices.','*NORMAL|HIGH'),C('INT MIC WIND',104,'Cuts low tones to reduce wind noise.',OO)),
P('XLR SET',105,'The INPUT1 and INPUT2 jacks.',C('INPUT CH SELECT',[46,105],'Which input goes to which channel. INPUT1/INPUT1 records the first input on both channels.','INPUT1/INPUT1|*INPUT1/INPUT2'),C('XLR AGC LINK',105,'Automatic level for each channel by itself, or for both together as with stereo.','*SEPARATE|LINKED'),V('INPUT1 TRIM',106,'−18dB to +12dB. The manual does not give the step size. Not with the INPUT1 switch at LINE.','0dB'),V('INPUT2 TRIM',106,'−18dB to +12dB. The manual does not give the step size. Not with the INPUT2 switch at LINE.','0dB'),C('INPUT1 WIND',106,'Reduces wind noise on INPUT1. Not at LINE.',OO),C('INPUT2 WIND',106,'Reduces wind noise on INPUT2. Not at LINE.',OO))],


'DISPLAY SET':[
P('HISTOGRAM',107,'A graph of dark and bright parts.',C('HISTOGRAM',107,'A graph of dark and bright parts. ZEBRA POINT adds a line at the zebra level.','*OFF|ON|ON[ZEBRA POINT]')),
P('ZEBRA',107,'Stripes on parts that are as bright as the level or brighter. Not recorded.',C('ON/OFF',107,'Turns the stripes on or off.',OO),V('LEVEL',107,'70 to 100, or 100+. The manual does not give the step size.','70')),
P('PEAKING',107,'Coloured edges on what is sharp. Not recorded.',C('ON/OFF',107,'Coloured edges on what is sharp.',OO),C('COLOR',107,'Colour of the edges.','*WHITE|RED|YELLOW'),C('LEVEL',107,'Sensitivity.','HIGH|*MIDDLE|LOW')),


P('MARKER',108,'Guide lines on the screen. Not recorded.',C('ON/OFF',108,'Turns the guide lines on or off.',OO),C('CENTER',108,'A mark in the centre.',ONF),C('ASPECT',108,'Lines for another picture shape.','*OFF|4:3|13:9|14:9|15:9|1.66:1|1.85:1|2.35:1'),C('SAFETY ZONE',108,'Lines for the area that every TV shows.','*OFF|80%|90%'),C('GUIDEFRAME',108,'A grid.',OO)),
P('FOCUS MAG RATIO',108,'How far FOCUS MAGNIFIER zooms in.',C('FOCUS MAG RATIO',[35,108],'The last choice goes from 4 to 8 times to off with each press.','×4.0|×8.0|*×4.0/×8.0')),
P('CAMERA DATA DISPLAY',108,'Shows iris, gain and shutter speed.',C('CAMERA DATA DISPLAY',108,'Shows iris, gain and shutter speed.',ONF)),
P('AUDIO LEVEL DISPLAY',109,'Shows the sound meters.',C('AUDIO LEVEL DISPLAY',109,'Shows the sound meters.',ONF)),
P('ZOOM DISPLAY',109,'Zoom position as a bar or a number.',C('ZOOM DISPLAY',109,'Zoom position as a bar or a number.','*BAR|NUMBER')),
P('FOCUS DISPLAY',109,'Focus distance in metres or feet.',C('FOCUS DISPLAY',109,'Focus distance in metres or feet.','*METER|FEET')),
P('SHUTTER DISPLAY',109,'Shutter speed in seconds or degrees.',C('SHUTTER DISPLAY',109,'Shutter speed in seconds or degrees.','*SECOND|DEGREE')),
P('DATA CODE',109,'What you see during playback: date and time, or camera data.',C('DATA CODE',[68,109],'What you see during playback.','*OFF|DATE/TIME|CAMERA DATA')),

P('LCD BRIGHT',109,'Brightness of the LCD screen. The recording does not change.',C('LCD BRIGHT',109,'Brightness of the LCD screen.','*NORMAL|BRIGHT')),
P('VF COLOR TEMP.',109,'Colour of the viewfinder. Low is redder, high is bluer.',N('VF COLOR TEMP.',109,'Low is redder, high is bluer.',-2,2,0,{z:1})),
P('VF/LCD PANEL',109,'Which screen is on. AUTO changes to the viewfinder when your eye is near it.',C('VF/LCD PANEL',[25,109],'LCD only, or change by itself.','LCD PANEL|*AUTO')),
P('DISPLAY OUTPUT',109,'Shows the screen information on the LCD only, or on the video outputs too.',C('DISPLAY OUTPUT',109,'Where the screen information is shown.','*LCD PANEL|ALL OUTPUT'))],
'TC/UB SET':[
P('TC/UB DISPLAY',110,'Shows timecode or user bits.',C('TC/UB DISPLAY',110,'Shows timecode or user bits.','*TC|U-BIT')),
P('TC PRESET',110,'Sets the timecode.',X('TC PRESET',[57,110],'Enter a start value, or set it to 00:00:00:00.',['PRESET','RESET'])),
P('UB PRESET',110,'Sets the user bits.',X('UB PRESET',[57,58,110],'Enter a value, or set it to 00 00 00 00.',['PRESET','RESET'])),
P('TC FORMAT',110,'Drop frame keeps the timecode equal to real time in 60i. 50i and 24p always use NDF.',C('TC FORMAT',110,'Drop frame or non-drop frame.','*DF|NDF')),
P('TC RUN',110,'The timecode runs only while you record, or all the time.',C('TC RUN',110,'REC RUN: only while you record. FREE RUN: all the time.','*REC RUN|FREE RUN')),
P('TC MAKE',111,'Starts from your own value, or goes on from the last timecode on the card.',C('TC MAKE',111,'REGENERATE goes on from the last timecode on the card.','*PRESET|REGENERATE')),
P('UB TIME REC',111,'Saves the real time in the user bits.',C('UB TIME REC',111,'Saves the real time in the user bits.',OO))],
'NETWORK SET':[
P('CTRL W/SMARTPHONE',111,'Operate the camcorder from a phone with the Content Browser Mobile app.',X('CTRL W/SMARTPHONE',[78,111],'Shows the information you need to connect the phone.',['Start'])),
P('STREAMING',111,'Sends live video to another device on the network.',C('PRESET SELECT',[87,111],'The stored destination to use.','*PRESET1|PRESET2|PRESET3'),C('SIZE',[87,111],'Picture size. The smaller one is more stable. Each preset has its own.','*640×360|1280×720'),V('DESTINATION SET',[87,111],'Host name and port of the receiver. Each preset has its own.'),X('EXECUTE',88,'Connects. Then press THUMBNAIL to start and stop the stream.',['EXECUTE'])),



P('FTP TRANSFER',111,'Sends files to a server.',C('FTP SERVER SELECT',[89,111],'The server to use.','*FTP SERVER1|FTP SERVER2|FTP SERVER3'),X('EXECUTE',90,'Connects. Then choose up to 100 recordings to send. Press THUMBNAIL first.',['EXECUTE']),V('FTP SERVER1 to 3',[89,111],'Name, destination and user of each server.'),V('FTP RESULT',91,'Shows how the transfers went.')),
P('WIRED LAN SET',111,'Network by cable. Needs the VMC-UAM2 cable and a USB to RJ45 adaptor, sold separately.',V('IP ADDRESS SET',[86,111],'Automatic, or an address that you enter.')),
P('Wi-Fi SET',112,'Wireless network.',V('ACCESS POINT SET',[82,112],'Choose an access point, or enter one by hand. Ten can be stored.'),X('WPS',[83,112],'Connects with the WPS button of the access point. Press that button within two minutes.',['Start']),V('EDIT DEVICE NAME',[85,112],'Name of the camcorder on the network.'),X('SSID/PW RESET',112,'Forgets the connection for CTRL W/SMARTPHONE. You must connect the phone again.',['OK','CANCEL']),V('DISP MAC ADDRESS',112,'Shows the hardware address.')),
P('AIRPLANE MODE',112,'Turns off everything that uses Wi-Fi.',C('AIRPLANE MODE',112,'Turns off everything that uses Wi-Fi.',OO)),
P('ROOT CERTIFICATE',112,'Loads a root certificate for a secure server.',X('ROOT CERTIFICATE',[92,112],'Loads a root certificate for a secure server.',['Load'])),
P('NETWORK RESET',112,'Puts the network settings back.',X('NETWORK RESET',[93,112],'Puts the network settings back.',['Reset']))],
'OTHERS':[
P('STATUS CHECK',113,'Shows your settings, the cards and the battery.',X('STATUS CHECK',[69,113],'Shows your settings, the cards and the battery.',['Show'])),
P('CAMERA PROFILE',113,'Saves all your settings on a card, or loads them. A card holds up to 99. 50i and 60i profiles cannot be mixed.',X('CAMERA PROFILE',113,'Load, save or delete on this card.',['MEMORY CARD A','MEMORY CARD B'])),

P('ASSIGN BUTTON',113,'Gives a job to each of the six ASSIGN buttons.',asg(1,'WB SET'),asg(2,'STATUS CHECK'),asg(3,'S&Q MOTION'),asg(4,'LAST SCENE REVIEW'),asg(5,'FOCUS MAGNIFIER'),asg(6,'VF/LCD PANEL')),
P('CLOCK SET',113,'Date and time.',V('CLOCK SET',[23,113],'Area, summer time, date and time.')),
P('AREA SET',113,'Time difference when you travel. The clock keeps running.',V('AREA SET',113,'Time difference when you travel.')),
P('SUMMERTIME',113,'Moves the clock one hour forward.',C('SUMMERTIME',113,'Moves the clock one hour forward.',OO)),
P('LANGUAGE',113,'Language of the screen.',V('LANGUAGE',113,'Language of the screen.')),
P('DATE REC',113,'Records the date and time in the picture. Only with an interlaced format.',C('DATE REC',113,'Records the date and time in the picture.',OO)),
P('BEEP',113,'Sound when you start or stop, or when there is a warning.',C('BEEP',113,'Sound when you start or stop, or when there is a warning.',OO)),
P('REC LAMP',113,'Recording lamp on the camcorder.',C('REC LAMP',113,'Recording lamp on the camcorder.',ONF)),
P('REMOTE CONTROL',113,'Infrared remote control.',C('REMOTE CONTROL',113,'Infrared remote control.',ONF)),
P('60i/50i SEL',114,'60i records 24p, 30p, 60i or 60p. 50i records 25p, 50i or 50p. The manual gives no factory value.',C('60i/50i SEL',114,'60i records 24p, 30p, 60i or 60p. 50i records 25p, 50i or 50p.','60i|50i')),
P('MEDIA FORMAT',114,'Empties a card and prepares it.',X('MEDIA FORMAT',[96,114],'This erases everything on the card.',['MEMORY CARD A','MEMORY CARD B'])),
P('REPAIR IMAGE DB FILE',114,'Repairs the list of recordings on a card.',X('REPAIR IMAGE DB FILE',[97,114],'Repairs the list of recordings on a card.',['MEMORY CARD A','MEMORY CARD B'])),
P('USB CONNECT',114,'Starts the USB connection by hand.',X('USB CONNECT',114,'Use this if the camcorder does not ask by itself after you plug in the cable.',['Connect'])),
P('USB LUN SET',114,'Choose SINGLE only if the computer cannot connect with MULTI.',C('USB LUN SET',114,'Choose SINGLE only if MULTI does not work.','*MULTI|SINGLE')),
P('OPERATION TIME',114,'Hours of use, in steps of 10.',V('OPERATION TIME',114,'Hours of use, in steps of 10.')),

P('VERSION DISPLAY',114,'Shows the software version.',V('VERSION DISPLAY',114,'Shows the software version.')),

P('INITIALIZE',114,'Puts all settings back, the clock included. Picture profiles stay as they are.',X('INITIALIZE',114,'Puts all settings back, the clock included.',['Reset']))],
'EDIT':[
P('PROTECT',114,'Locks recordings so they cannot be deleted.',X('PROTECT',[94,114],'Choose the recordings to lock.',['Choose recordings'])),
P('DIVIDE',114,'Cuts a recording in two. Only AVCHD.',X('DIVIDE',[94,114],'Cuts a recording in two. XAVC and MPEG HD recordings cannot be cut.',['Choose a recording'])),
P('DELETE',114,'Deletes recordings.',X('DELETE',[95,114],'Choose up to 100 recordings to delete.',['Choose recordings']))],
'PICTURE PROFILE':[
P('BLACK LEVEL',52,'Brightness of black.',L7('BLACK LEVEL',52,'Brightness of black.',-15,15)),
P('GAMMA',52,'How brightness is recorded. The CINEMATONE curves look like film.',C('GAMMA',52,'How brightness is recorded.','STANDARD|STILL|CINEMATONE1|CINEMATONE2|ITU709')),
P('BLACK GAMMA',52,'Detail in the dark parts.',C('RANGE',52,'Which dark parts it changes.','HIGH|MIDDLE|LOW'),L7('LEVEL',52,'Below 0 makes the dark parts darker, above 0 lifts them.')),
P('KNEE',53,'Keeps detail in very bright parts.',C('MODE',53,'Set by the camcorder, or by hand.','AUTO|MANUAL'),N('AUTO SET: MAX POINT',53,'Highest point where it starts, in AUTO.',90,100,null,{u:'%'}),C('AUTO SET: SENSITIVITY',53,'Sensitivity in AUTO.','HIGH|MIDDLE|LOW'),V('MANUAL SET: POINT',53,'75% to 105%. The manual does not give the step size.'),L7('MANUAL SET: SLOPE',53,'From −5 (gentle) to +5 (steep). At +5 the knee is off.',-5,5)),
P('COLOR MODE',53,'Kind of colours. Match it with the gamma.',C('COLOR MODE',53,'Kind of colours.','STANDARD|STILL|CINEMATONE1|CINEMATONE2|PRO|ITU709 MATRIX|B/W')),
P('SATURATION',54,'Strength of the colours.',L7('SATURATION',54,'From light to dark colours.',-32,32)),
P('COLOR PHASE',54,'Moves all colours to green or red.',L7('COLOR PHASE',54,'Below 0 greener, above 0 redder.')),
P('COLOR DEPTH',54,'Depth of each colour. Higher is deeper and darker.',...[['R','Red'],['G','Green'],['B','Blue'],['C','Cyan'],['M','Magenta'],['Y','Yellow']].map(([n,w])=>L7(n,54,w+'. Below 0 lighter, above 0 deeper.'))),
P('COLOR CORRECTION',54,'Changes only the colours that you stored in two memories.',C('TYPE',[54,55],'COLOR REVISION corrects the stored colours. COLOR EXTRACT shows the rest in black and white.','OFF|COLOR REVISION|COLOR EXTRACT'),C('MEMORY SELECTION',[54,55],'Which memory is used.','1|2|1&2'),...[1,2].flatMap(m=>[N('MEMORY'+m+' COLOR: PHASE',[54,55],'The colour: 0 purple, 8 red, 16 yellow, 24 green, 31 blue.',0,31,null),N('MEMORY'+m+' COLOR: PHASE RANGE',[54,55],'0 chooses no colour, 1 a single colour, 31 many colours that look alike.',0,31,null),N('MEMORY'+m+' COLOR: SATURATION',[54,55],'0 takes light and dark colours, 31 only dark ones.',0,31,null),X('MEMORY'+m+' COLOR: ONE PUSH SET',[54,55],'Takes the colour in the middle of the picture.',['Set']),L7('MEMORY'+m+' REVISION: PHASE',[54,55],'Corrects the colour. 0 does nothing.',-15,15),L7('MEMORY'+m+' REVISION: SATURATION',[54,55],'Corrects the strength. 0 does nothing.',-15,15)])),
P('WB SHIFT',56,'Small corrections on top of the white balance.',C('FILTER TYPE',56,'Correct like a film filter, or red and blue separately.','LB-CC|R-B'),L7('LB[COLOR TEMP]',56,'Below 0 bluer, above 0 redder.',-9,9),L7('CC[MG/GR]',56,'Below 0 greener, above 0 more magenta.',-9,9),L7('R GAIN',56,'Amount of red.',-9,9),L7('B GAIN',56,'Amount of blue.',-9,9)),
P('DETAIL',56,'Sharpness of edges.',L7('LEVEL',56,'Sharpness of edges.'),C('MANUAL SET: ON/OFF',56,'Set the items below by hand.','ON|OFF'),L7('MANUAL SET: V/H BALANCE',56,'Below 0 more vertical, above 0 more horizontal.',-2,2),C('MANUAL SET: B/W BALANCE',56,'TYPE1 more in dark parts, TYPE5 more in bright parts.','TYPE1|TYPE2|TYPE3|TYPE4|TYPE5'),N('MANUAL SET: LIMIT',56,'Highest amount of sharpening.',0,7,null),N('MANUAL SET: CRISPENING',56,'0 shallow, 7 deep.',0,7,null),N('MANUAL SET: HI-LIGHT DETAIL',56,'Sharpening in very bright parts.',0,4,null)),
P('COPY',57,'Copies this profile to another number.',X('COPY',57,'Choose the number to copy to, then YES.',['Copy'])),
P('RESET',57,'Puts this profile back.',X('RESET',57,'Puts this profile back.',['YES','NO']))]};
const numText=(i,v)=>v==null?'':(v<0?'−'+-v:i.z&&v>0?'+'+v:String(v))+(i.u||'');
const optText=i=>i.by?'follow 60i/50i SEL and FILE FORMAT, see page '+[].concat(i.p).join(' and '):i.o?(i.o.length>20?i.o.length+' choices'+(i.d>=0?', factory '+i.o[i.d]:''):i.o.map((x,n)=>x+(n==i.d?' (factory)':'')).join(', ')):'a' in i?`${numText(i,i.a)} to ${numText(i,i.b)}${i.d==null?'':' (factory '+numText(i,i.d)+')'}`:i.run?i.o2.join(', '):i.show?i.show+' (factory)':'shown or entered on the camcorder';

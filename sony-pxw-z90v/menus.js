/* PXW-Z90V full menu: names, choices and factory values from pages 104 to 139 of the operating guide. Explanations in our own words.
   Page: t name, p manual page, w text, i items. Item: o choices and d factory index (-1: none given), a/b/s/d range, run = something the camcorder does, show = shown or entered on the camcorder.
   by: choices that follow 60i/50i and the file format. */
const C=(n,p,w,list,x={})=>{const o=list.split('|');let d=-1;return{n,p,w,o:o.map((t,i)=>{if(t[0]=='*'){d=i;return t.slice(1)}return t}),d,...x}};
const N=(n,p,w,a,b,d,x={})=>({n,p,w,a,b,s:1,d,...x}),X=(n,p,w,o2)=>({n,p,w,run:1,o2}),V=(n,p,w,show='')=>({n,p,w,show}),BY=(n,p,w,by,x={})=>({n,p,w,by,...x});
const OO='*OFF|ON',ONF='*ON|OFF',I60={'2160':['2160/30p 100Mbps','*2160/30p 60Mbps','2160/24p 100Mbps','2160/24p 60Mbps'],mp2:['1080/30p 50Mbps','*1080/24p 50Mbps'],mp0:['1080/30p HQ','*1080/24p HQ']},I50={'2160':['2160/25p 100Mbps','*2160/25p 60Mbps'],mp2:['*1080/25p 50Mbps'],mp0:['*1080/25p HQ']};
const XH=['1080/60p 50Mbps','1080/60p 35Mbps','1080/30p 50Mbps','1080/30p 35Mbps','*1080/24p 50Mbps','1080/24p 35Mbps'],XH5=['1080/50p 50Mbps','1080/50p 35Mbps','*1080/25p 50Mbps','1080/25p 35Mbps'];
const FMT=['XAVC QFHD','XAVC HD','MPEG HD 422','MPEG HD 420','AVCHD'];
/* recording formats, pages 110 to 112, 115 and 116 */
const TAB={
 rec:{'60i':[I60['2160'],['1080/60p 50Mbps','1080/60p 35Mbps','*1080/60i 50Mbps','1080/60i 35Mbps','1080/60i 25Mbps','1080/30p 50Mbps','1080/30p 35Mbps','1080/24p 50Mbps','1080/24p 35Mbps','720/60p 50Mbps'],['*1080/60i 50Mbps','1080/30p 50Mbps','1080/24p 50Mbps','720/60p 50Mbps'],['*1080/60i HQ','1080/30p HQ','1080/24p HQ','1080/60i (1440) HQ','720/60p HQ'],['1080/60p PS','*1080/60i FX','1080/60i FH','1080/60i LP','1080/30p FX','1080/24p FX','720/60p HQ']],
  '50i':[I50['2160'],['1080/50p 50Mbps','1080/50p 35Mbps','*1080/50i 50Mbps','1080/50i 35Mbps','1080/50i 25Mbps','1080/25p 50Mbps','1080/25p 35Mbps','720/50p 50Mbps'],['*1080/50i 50Mbps','1080/25p 50Mbps','720/50p 50Mbps'],['*1080/50i HQ','1080/25p HQ','1080/50i (1440) HQ','720/50p HQ'],['1080/50p PS','*1080/50i FX','1080/50i FH','1080/50i LP','1080/25p FX','720/50p HQ']]},
 sq:{'60i':[I60['2160'],XH,I60.mp2,I60.mp0,['1080/60p PS','*1080/30p FX','1080/24p FX']],'50i':[I50['2160'],XH5,I50.mp2,I50.mp0,['1080/50p PS','*1080/25p FX']]},
 hfr:{'60i':['1080/60p 50Mbps','1080/30p 25Mbps','*1080/24p 25Mbps'],'50i':['1080/50p 50Mbps','*1080/25p 25Mbps']},
 ssm:{'60i':[null,XH,I60.mp2,I60.mp0,['*1080/60p PS','1080/30p FX','1080/24p FX']],'50i':[null,XH5,I50.mp2,I50.mp0,['*1080/50p PS','1080/25p FX']]},
 sqr:{'60i':['30fps','15fps','8fps','4fps','2fps','1fps'],'50i':['25fps','12fps','6fps','3fps','2fps','1fps']},sqt:{'60i':'60fps','50i':'50fps'},sqh:{'60i':['120fps'],'50i':['100fps']},
 ssr:{'60i':['960fps','480fps','240fps'],'50i':['1000fps','500fps','250fps']},
 out:{'60i':['2160p/1080p/480i','2160p/720p/480i','2160p/1080i/480i','*1080p/480i','720p/480i','1080i/480i','480p','480i'],'50i':['2160p/1080p/576i','2160p/720p/576i','2160p/1080i/576i','*1080p/576i','720p/576i','1080i/576i','576p','576i']}};
const FN='– (no function)|LOW LUX|FOCUS MAGNIFIER|LAST SCENE REVIEW|WHITE BALANCE|WB PRESET|WB SET|AE SHIFT|D. EXTENDER|STEADYSHOT|FOCUS AREA|FOCUS POSITION|AF DRIVE SPEED|AF TRACKING DEPTH|AF SUBJ. SWITCH. SENS.|FACE DETECTION|S&Q MOTION|AUTO MODE SET|SCENE SELECTION SET|NIGHTSHOT|IRIS PUSH AUTO|SPOT METER/FOCUS|SPOT METER|SPOT FOCUS|COLOR BAR|DIRECT|MENU|PICTURE PROFILE|VOLUME|HISTOGRAM|ZEBRA|PEAKING|PHASE AF FRAMES|MARKER|CAMERA DATA DISPLAY|AUDIO LEVEL DISPLAY|DATA CODE|GAMMA DISP ASSIST|TC/UB DISPLAY|SMARTPHONE CONNECT|STREAMING|USTREAM|STREAM OPERATION|NETWORK CLIENT MODE|WIRELESS TC LINK|FTP TRANSFER|STATUS CHECK|REC LAMP|THUMBNAIL'.split('|');
const asg=(k,f)=>({n:'ASSIGN'+k,p:64,w:'Job of the ASSIGN'+k+' button.',o:FN,d:FN.indexOf(f)});
const L7=(n,p,w,a=-7,b=7)=>N(n,p,w,a,b,null,{z:1});
const P=(t,p,w,...i)=>({t,p,w,i});
const MENU={
'CAMERA SET':[
P('ISO/GAIN SEL',106,'Work in ISO values or in gain (dB). The two values are stored separately. You can only change this with AUTO/MANUAL at MANUAL.',C('ISO/GAIN SEL',106,'Work in ISO values or in gain (dB).','ISO|*GAIN')),
P('AUTO ISO LIMIT',106,'The highest ISO that the camcorder may choose by itself. Works when ISO/GAIN SEL is ISO. The range follows the gamma of the picture profile.',V('AUTO ISO LIMIT',106,'Off (factory), or ISO200 to ISO4000. The manual does not list the steps.','OFF')),
P('AGC LIMIT',106,'The highest gain that the camcorder may choose by itself. Works when ISO/GAIN SEL is GAIN.',V('AGC LIMIT',106,'Off (factory), or 24dB to 0dB. The manual does not list the steps.','OFF')),
P('WB PRESET',106,'The white balance you get at PRESET.',C('WB PRESET',106,'The white balance you get at PRESET.','*OUTDOOR|INDOOR|MANU WB TEMP')),
P('WB OUTDOOR LEVEL',106,'Shifts the outdoor preset. Below 0 is bluer, above 0 is redder.',N('WB OUTDOOR LEVEL',106,'Below 0 is bluer, above 0 is redder.',-7,7,0,{z:1})),
P('WB TEMP SET',106,'Colour temperature for the MANU WB TEMP preset.',V('WB TEMP SET',106,'2300K to 15000K. The manual does not give the step size.','6500K')),
P('WB SET',106,'Measures white once and stores it in memory A or B.',X('WB SET',106,'Fill the screen with a white object in the same light as your subject, then press SET.',['Measure white'])),
P('AE SHIFT',107,'Makes the automatic exposure a little brighter or darker. It does nothing when iris, shutter and gain are all manual.',C('ON/OFF',107,'Turns AE shift on or off.',OO),V('LEVEL',107,'From −2.0EV to +2.0EV. The manual does not give the step size.','0EV')),
P('D. EXTENDER',107,'Records at 2 times magnification. Not for XAVC QFHD.',C('D. EXTENDER',107,'Records at 2 times magnification.',OO)),
P('ZOOM SET',107,'How the zoom levers work.',C('ZOOM TYPE',107,'Optical only keeps full quality. Clear Image Zoom goes on with a picture close to the original. Digital zoom goes further with lower quality.','OPTICAL ZOOM ONLY|*ON[CLEAR IMAGE ZOOM]|ON[DIGITAL ZOOM]'),N('HANDLE ZOOM',107,'Speed of the handle zoom at FIX.',1,8,3),C('SPEED ZOOM',107,'Faster zoom with the levers. The recording may pick up the sound.',OO)),
P('STEADYSHOT',107,'Steadies a shaky picture. Active is stronger and zooms in 1.08 times. Choose OFF on a tripod.',C('STEADYSHOT',107,'Steadies a shaky picture.','*STANDARD|ACTIVE|OFF')),
P('FOCUS AREA',108,'Where auto focus looks: the whole picture, one zone, the centre, or a spot you touch.',C('FOCUS AREA',[108,109],'Where auto focus looks.','*WIDE|ZONE|CENTER|FLEXIBLE SPOT')),
P('AF DRIVE SPEED',109,'How fast auto focus moves.',C('AF DRIVE SPEED',109,'How fast auto focus moves.','7[FAST]|6|*5[NORMAL]|4|3|2|1[SLOW]')),
P('AF SUBJ. TRACK SET',109,'How auto focus follows a subject.',C('AF TRACKING DEPTH',109,'How far subjects may move towards you or away from you.','5[WIDE]|4|*3[NORMAL]|2|1[NARROW]'),C('AF SUBJ. SWITCH. SENS.',109,'How quickly focus jumps to a new subject.','5[RESPONSIVE]|4|*3[NORMAL]|2|1[LOCKED ON]')),
P('LOCK-ON AF',109,'Focus follows a subject that you touch on the screen.',C('LOCK-ON AF',109,'Focus follows a subject that you touch on the screen.',OO)),
P('FACE DETECTION',109,'Finds faces and focuses on them.',C('FACE DETECTION',109,'Finds faces and focuses on them.','OFF|*ON')),
P('SLOW & QUICK',110,'Slow and quick motion. No sound is recorded.',C('S&Q MOTION: HIGH FRAME RATE',110,'Records slow motion at 120 or 100 frames per second. Only in XAVC HD.',OO),BY('S&Q MOTION: REC FORMAT',[110,111],'Recording format for slow and quick motion.','sq'),BY('S&Q MOTION: FRAME RATE',111,'Frames recorded per second. More frames than the format gives slow motion, fewer gives quick motion.','sqr'),X('S&Q MOTION: EXECUTE',60,'Switches to slow and quick motion.',['EXECUTE']),BY('SUPER SLOW MOTION: REC FORMAT',112,'Recording format for super slow motion. Not for XAVC QFHD.','ssm'),BY('SUPER SLOW MOTION: FRAME RATE',112,'Frames recorded per second. The fastest one zooms in about 1.35 times.','ssr'),C('SUPER SLOW MOTION: REC TIMING',[62,112],'Start: records after you press the button. End: records what happened before you press it. End half: some of both.','START TRIGGER|*END TRIGGER|END TRIGGER HALF'),X('SUPER SLOW MOTION: EXECUTE',62,'Switches to super slow motion. AUTO/MANUAL must be at MANUAL.',['EXECUTE'])),
P('AUTO MODE SET',113,'What the camcorder does with AUTO/MANUAL at AUTO.',C('AUTO MODE SET',[54,113],'Auto, automatic scene recognition, or a scene that you choose. With XAVC QFHD it is always AUTO.','*AUTO|INTELLIGENT AUTO|SCENE SELECTION')),
P('SCENE SELECTION SET',113,'The scene for SCENE SELECTION.',C('SCENE SELECTION SET',[54,113],'The scene for SCENE SELECTION.','NIGHT SCENE|SUNRISE&SUNSET|FIREWORKS|LANDSCAPE|*PORTRAIT|SPOTLIGHT|BEACH')),
P('SPOT METER/FOCUS',113,'Sets brightness and focus for the subject you touch.',X('SPOT METER/FOCUS',113,'Touch the subject on the screen.',['Touch the subject'])),
P('SPOT METER',113,'Sets the brightness for the subject you touch.',X('SPOT METER',113,'Touch the subject on the screen.',['Touch the subject'])),
P('SPOT FOCUS',113,'Sets the focus for the subject you touch. Only in manual focus.',X('SPOT FOCUS',[40,113],'Touch the subject on the screen.',['Touch the subject'])),
P('LOW LUX',113,'Brighter colours in the dark. Needs AUTO/MANUAL at AUTO and AUTO MODE SET at AUTO.',C('LOW LUX',113,'Brighter colours in the dark.',OO)),
P('AUTO BACK LIGHT',113,'Corrects a subject with light behind it by itself.',C('AUTO BACK LIGHT',113,'Corrects a subject with light behind it.',OO)),
P('NIGHTSHOT',113,'Films in the dark with infrared. Needs AUTO/MANUAL at AUTO.',C('NIGHTSHOT',[55,113],'Films in the dark with infrared.','ON|*OFF')),
P('NIGHTSHOT LIGHT',113,'The infrared light at the front. It reaches about 3 metres. Take the lens hood off.',C('NIGHTSHOT LIGHT',113,'The infrared light at the front.',ONF)),
P('COLOR BAR',114,'Shows and records colour bars, with a test tone if you like.',C('ON/OFF',114,'Shows and records colour bars.',OO),C('TONE',114,'A 1 kHz tone with the bars.',OO)),
P('PICTURE PROFILE',114,'Opens the picture profile menu.',C('PICTURE PROFILE',[55,56],'The picture profile in use.','OFF|PP1|PP2|PP3|*PP4|PP5|PP6|PP7|PP8|PP9|PP10',{pp:1}))],
'REC/OUT SET':[
P('REC SET',114,'What is recorded, and on which card.',C('FILE FORMAT',114,'File format. MPEG HD needs the CBKZ-SLMP option, sold separately.','*'+FMT.join('|')),BY('REC FORMAT',[115,116],'Picture size, frame rate and bit rate. 24, 30 and 60 stand for 23.98, 29.97 and 59.94.','rec'),C('SIMUL/RELAY REC',[32,33,116],'Record on both cards at the same time, or go on with the second card when the first is full.','*OFF|SIMULTANEOUS REC|RELAY REC'),C('REC BUTTON SETTING',33,'Which record button works on which card, with SIMULTANEOUS REC.','*Both buttons: cards A and B|START/STOP: card A, handle: card B|START/STOP: card B, handle: card A'),C('PROXY REC MODE: ON/OFF',[43,116],'Records a small copy next to the main file. Not for AVCHD.','OFF|ON'),C('PROXY REC MODE: SIZE',116,'Picture size of the small copy.','*1280×720|640×360')),
P('VIDEO OUT',117,'The video outputs.',C('OUTPUT SELECT: OUTPUT SELECT',117,'The one connector that gives a picture.','SDI|*HDMI|VIDEO'),C('OUTPUT SELECT: QFHD REC OUTPUT',117,'Where the picture goes while you record in 4K: the camcorder screens or the output.','*VF/LCD PANEL|EXTERNAL OUTPUT'),BY('SDI/HDMI',117,'Resolution on SDI OUT and HDMI OUT.','out'),C('24p OUTPUT',117,'Only in 60i, for 24p recordings with SDI/HDMI at 1080p/480i.','24p|*60p'),C('DOWN CONVERT TYPE',118,'How a wide picture fits an SD output: squeezed, with bars, or cut at the sides.','*SQUEEZE|LETTER BOX(16:9)|EDGE CROP'),C('HDMI TC OUTPUT',118,'Sends the timecode over HDMI.',OO),C('SDI/HDMI REC CONTROL',119,'An external recorder starts and stops with the camcorder.',OO))],
'AUDIO SET':[
P('VOLUME',120,'Playback volume.',V('VOLUME',120,'Playback volume. The manual gives no scale.')),
P('AVCHD AUDIO FORMAT',120,'Sound format of AVCHD recordings.',C('AVCHD AUDIO FORMAT',120,'Sound format of AVCHD recordings.','*LINEAR PCM|DOLBY DIGITAL')),
P('AUDIO REC LEVEL',120,'Recording level of the built-in microphone and a microphone at MIC.',C('REC LEVEL MODE',120,'Normal, high or by hand.','*NORMAL|HIGH|MANUAL'),N('MANUAL REC LEVEL',120,'Level for MANUAL. Listen with headphones while you set it.',1,31,21)),
P('INT MIC WIND',120,'Cuts low tones to reduce wind noise in the built-in microphone.',C('INT MIC WIND',120,'Reduces wind noise in the built-in microphone.',OO)),
P('MIC SELECT',121,'Which microphone is recorded. In AUTO: first MIC, then the XLR handle or shoe, then built-in.',C('MIC SELECT',121,'With the XLR handle fitted and nothing plugged in, AUTO records no sound. Choose INT MIC then.','*AUTO|INT MIC|MI SHOE MIC|STEREO MINI MIC')),
P('AUDIO OUTPUT TIMING',121,'Live has no delay. Lip sync matches the picture, for recording over HDMI.',C('AUDIO OUTPUT TIMING',121,'Live has no delay. Lip sync matches the picture.','*LIVE|LIP SYNC'))],
'DISPLAY SET':[
P('HISTOGRAM',122,'A graph of dark and bright parts.',C('HISTOGRAM',122,'A graph of dark and bright parts. ZEBRA POINT adds a line at the zebra level.','*OFF|ON|ON[ZEBRA POINT]')),
P('ZEBRA',122,'Stripes on parts with a certain brightness.',C('ZEBRA SELECT',122,'ZEBRA1 marks a range around its level. ZEBRA2 marks everything above its level.','*OFF|ZEBRA1|ZEBRA2'),N('ZEBRA1 LEVEL',122,'Centre of the ZEBRA1 range.',0,109,70,{u:'%'}),N('ZEBRA1 APERTURE LEVEL',122,'Width of the ZEBRA1 range.',2,20,10,{u:'%',s:2}),N('ZEBRA2 LEVEL',122,'Lowest level that ZEBRA2 marks.',0,109,100,{u:'%'})),
P('PEAKING',122,'Coloured edges on what is sharp. Not recorded.',C('ON/OFF',122,'Coloured edges on what is sharp.',OO),C('COLOR',122,'Colour of the edges.','*WHITE|RED|YELLOW'),C('LEVEL',122,'Sensitivity.','HIGH|*MIDDLE|LOW')),
P('PHASE AF FRAMES',122,'Small frames where phase detection auto focus works.',C('PHASE AF FRAMES',122,'Shown with FOCUS AREA at WIDE or ZONE.',OO)),
P('PHASE DETECT. AF AREA',122,'Shows the area that phase detection auto focus covers.',C('PHASE DETECT. AF AREA',122,'Shows the area of phase detection auto focus.','OFF|*ON')),
P('MARKER',123,'Guide lines on the screen. Not recorded.',C('ON/OFF',123,'Turns the guide lines on or off.',OO),C('CENTER',123,'A mark in the centre.',ONF),C('ASPECT',123,'Lines for another picture shape.','*OFF|4:3|13:9|14:9|15:9|1.66:1|1.85:1|2.35:1'),C('SAFETY ZONE',123,'Lines for the area that every TV shows.','*OFF|80%|90%'),C('GUIDEFRAME',123,'A grid.',OO)),
P('FOCUS MAG RATIO',123,'How far FOCUS MAGNIFIER zooms in.',C('FOCUS MAG RATIO',123,'The last choice goes from 4 to 8 times to off with each press.','×4.0|×8.0|*×4.0/×8.0')),
P('CAMERA DATA DISPLAY',124,'Shows iris, ISO or gain, and shutter speed.',C('CAMERA DATA DISPLAY',124,'Shows iris, ISO or gain, and shutter speed.','OFF|*ON')),
P('AUDIO LEVEL DISPLAY',124,'Shows the sound meters.',C('AUDIO LEVEL DISPLAY',124,'Shows the sound meters.',ONF)),
P('ZOOM DISPLAY',124,'Zoom position as a bar or a number.',C('ZOOM DISPLAY',124,'Zoom position as a bar or a number.','*BAR|NUMBER')),
P('FOCUS DISPLAY',124,'Focus distance in metres or feet.',C('FOCUS DISPLAY',124,'Focus distance in metres or feet.','*METER|FEET')),
P('SHUTTER DISPLAY',124,'Shutter speed in seconds or degrees.',C('SHUTTER DISPLAY',124,'Shutter speed in seconds or degrees.','*SECOND|DEGREE')),
P('DATA CODE',125,'What you see during playback: date and time, or camera data.',C('DATA CODE',125,'What you see during playback.','*OFF|DATE/TIME|CAMERA DATA')),
P('GAMMA DISP ASSIST',125,'Makes an S-Log or HLG picture look normal on the camcorder screens. The recording does not change.',C('ON/OFF',125,'Turns the function on or off.',ONF),C('TYPE',[58,125],'Kind of conversion.','*AUTO|S-LOG2→709(800%)|S-LOG3→709(800%)|HLG(BT.2020)|HLG(709)')),
P('LCD BRIGHT',125,'Brightness of the LCD screen. The recording does not change.',C('LCD BRIGHT',125,'Brightness of the LCD screen.','*NORMAL|BRIGHT')),
P('VF COLOR TEMP.',125,'Colour of the viewfinder. Low is redder, high is bluer.',N('VF COLOR TEMP.',125,'Low is redder, high is bluer.',-2,2,0,{z:1})),
P('DISPLAY OUTPUT',126,'Shows the screen information on the LCD only, or on the video outputs too.',C('DISPLAY OUTPUT',126,'Where the screen information is shown.','*LCD PANEL|ALL OUTPUT'))],
'TC/UB SET':[
P('TC/UB DISPLAY',126,'Shows timecode or user bits.',C('TC/UB DISPLAY',126,'Shows timecode or user bits.','*TC|U-BIT')),
P('TC PRESET',126,'Sets the timecode.',X('TC PRESET',59,'Enter a start value, or set it to 00:00:00:00.',['PRESET','RESET'])),
P('UB PRESET',126,'Sets the user bits.',X('UB PRESET',60,'Enter a value, or set it to 00 00 00 00.',['PRESET','RESET'])),
P('TC FORMAT',126,'Drop frame keeps the timecode equal to real time in 60i. 50i and 24p always use NDF.',C('TC FORMAT',126,'Drop frame or non-drop frame.','*DF|NDF')),
P('TC RUN',127,'The timecode runs only while you record, or all the time.',C('TC RUN',127,'REC RUN: only while you record. FREE RUN: all the time.','*REC RUN|FREE RUN')),
P('TC MAKE',127,'Starts from your own value, or goes on from the last timecode on the card.',C('TC MAKE',127,'REGENERATE goes on from the last timecode on the card.','*PRESET|REGENERATE')),
P('UB TIME REC',127,'Saves the real time in the user bits.',C('UB TIME REC',127,'Saves the real time in the user bits.',OO))],
'NETWORK SET':[
P('CTRL W/SMARTPHONE',127,'Operate the camcorder from a phone with the Content Browser Mobile app.',X('CTRL W/SMARTPHONE',75,'Shows the information you need to connect the phone.',['Start'])),
P('STREAMING',127,'Sends live video to another device on the network.',C('PRESET SELECT',127,'The stored destination to use.','*PRESET1|PRESET2|PRESET3'),C('SIZE',[84,127],'Picture size. The smaller one is more stable. Each preset has its own.','*640×360|1280×720'),V('DESTINATION SET',84,'Host name and port of the receiver. Each preset has its own.'),X('EXECUTE',85,'Connects. Then press THUMBNAIL to start and stop the stream.',['EXECUTE'])),
P('USTREAM',128,'Live video through the USTREAM website, as the manual of 2017 describes it.',V('USER INFO SET',87,'User name and password.'),C('SIZE',[87,128],'Picture size.','*640×360|1280×720'),C('SERVER REC SET',[87,128],'Also keeps the video on the server.',ONF),X('EXECUTE',87,'Connects to the service.',['EXECUTE'])),
P('NETWORK CLIENT MODE',128,'Works with a Sony Connection Control Manager (CCM) or XDCAM air.',V('CCM SET',89,'Host name, port, user name and password.'),X('CCM CERTIFICATE',91,'Loads the CCM root certificate.',['Load']),X('EXECUTE',90,'Connects.',['EXECUTE'])),
P('WIRELESS TC LINK',128,'Gives several camcorders the same timecode with a phone. Needs the CBKZ-WTCL option.',X('WIRELESS TC LINK',[92,93],'Needs the CBKZ-WTCL option.',['Start'])),
P('FTP TRANSFER',128,'Sends files to a server.',C('FTP SERVER SELECT',[95,128],'The server to use.','*FTP SERVER1|FTP SERVER2|FTP SERVER3'),V('FTP SERVER1 to 3',95,'Name, destination and user of each server.'),V('FTP RESULT',97,'Shows how the transfers went.')),
P('WIRED LAN SET',128,'Network by cable. Needs the VMC-UAM2 cable and a USB to RJ45 adaptor.',V('IP ADDRESS SET',[83,84],'Automatic, or an address that you enter.')),
P('Wi-Fi SET',128,'Wireless network.',C('FREQUENCY SET',[82,128],'Frequency band. PXW-Z90V only.','*AUTO|2.4GHz|5GHz'),V('ACCESS POINT SET',[78,81],'Choose an access point, or enter one by hand. Ten can be stored.'),X('WPS',79,'Connects with the WPS button of the access point. Press that button within two minutes.',['Start']),V('EDIT DEVICE NAME',82,'Name of the camcorder on the network.'),X('SSID/PW RESET',128,'Forgets the connection for CTRL W/SMARTPHONE. You must connect the phone again.',['OK','CANCEL']),V('DISP MAC ADDRESS',128,'Shows the hardware address.')),
P('AIRPLANE MODE',128,'Turns off everything that uses Wi-Fi.',C('AIRPLANE MODE',128,'Turns off everything that uses Wi-Fi.',OO)),
P('ROOT CERTIFICATE',129,'Loads a root certificate for a secure server.',X('ROOT CERTIFICATE',97,'Loads a root certificate for a secure server.',['Load'])),
P('NETWORK RESET',129,'Puts the network settings back.',X('NETWORK RESET',98,'Puts the network settings back.',['Reset']))],
'OTHERS':[
P('STATUS CHECK',129,'Shows your settings, the cards and the battery.',X('STATUS CHECK',68,'Shows your settings, the cards and the battery.',['Show'])),
P('CAMERA PROFILE',129,'Saves all your settings on a card, or loads them. A card holds up to 99. 50i and 60i profiles cannot be mixed.',X('CAMERA PROFILE',129,'Load, save or delete on this card.',['MEMORY CARD A','MEMORY CARD B'])),
P('S&Q BUTTON SETTING',129,'What the S&Q button switches between.',C('S&Q BUTTON SETTING',129,'What the S&Q button switches between.','*S&Q/SUPER SLOW|S&Q MOTION|SUPER SLOW MOTION')),
P('ASSIGN BUTTON',129,'Gives a job to each of the six ASSIGN buttons.',asg(1,'S&Q MOTION'),asg(2,'STATUS CHECK'),asg(3,'PICTURE PROFILE'),asg(4,'FOCUS MAGNIFIER'),asg(5,'IRIS PUSH AUTO'),asg(6,'– (no function)')),
P('CLOCK SET',129,'Date and time.',V('CLOCK SET',[25,129],'Area, summer time, date and time.')),
P('AREA SET',129,'Time difference when you travel. The clock keeps running.',V('AREA SET',129,'Time difference when you travel.')),
P('SUMMERTIME',130,'Moves the clock one hour forward.',C('SUMMERTIME',130,'Moves the clock one hour forward.',OO)),
P('LANGUAGE',130,'Language of the screen.',V('LANGUAGE',130,'Language of the screen.')),
P('DATE REC',130,'Records the date and time in the picture. Only with an interlaced format.',C('DATE REC',130,'Records the date and time in the picture.',OO)),
P('BEEP',130,'Sound when you start or stop, or when there is a warning.',C('BEEP',130,'Sound when you start or stop, or when there is a warning.',OO)),
P('REC LAMP',130,'Recording lamp on the camcorder.',C('REC LAMP',130,'Recording lamp on the camcorder.',ONF)),
P('REMOTE CONTROL',130,'Infrared remote control.',C('REMOTE CONTROL',130,'Infrared remote control.',ONF)),
P('60i/50i SEL',130,'60i for NTSC regions, 50i for PAL regions. The factory choice depends on where the camcorder was sold. It restarts after a change.',C('60i/50i SEL',130,'60i for NTSC regions, 50i for PAL regions.','60i|50i')),
P('MEDIA FORMAT',130,'Empties a card and prepares it.',X('MEDIA FORMAT',[101,130],'This erases everything on the card.',['MEMORY CARD A','MEMORY CARD B'])),
P('REPAIR IMAGE DB FILE',130,'Repairs the list of recordings on a card.',X('REPAIR IMAGE DB FILE',[102,130],'Repairs the list of recordings on a card.',['MEMORY CARD A','MEMORY CARD B'])),
P('USB CONNECT',130,'Starts the USB connection by hand.',X('USB CONNECT',130,'Use this if the camcorder does not ask by itself after you plug in the cable.',['Connect'])),
P('USB LUN SET',130,'Choose SINGLE only if the computer cannot connect with MULTI.',C('USB LUN SET',130,'Choose SINGLE only if MULTI does not work.','*MULTI|SINGLE')),
P('OPERATION TIME',130,'Hours of use, in steps of 10.',V('OPERATION TIME',130,'Hours of use, in steps of 10.')),
P('OPTION',131,'Shows and installs options that you bought.',V('MPEG HD',131,'Is the MPEG HD option installed?'),V('WIRELESS TC LINK',131,'Is the Wireless TC LINK option installed?')),
P('VERSION DISPLAY',131,'Shows the software version.',V('VERSION DISPLAY',131,'Shows the software version.')),
P('CALIBRATION',131,'Adjusts the touch screen.',X('CALIBRATION',[131,166],'Adjusts the touch screen.',['Start'])),
P('INITIALIZE',131,'Puts all settings back, the clock included. Picture profiles stay as they are.',X('INITIALIZE',131,'Puts all settings back, the clock included.',['Reset']))],
'EDIT':[
P('PROTECT',131,'Locks recordings so they cannot be deleted.',X('PROTECT',99,'Choose the recordings to lock.',['Choose recordings'])),
P('DIVIDE',131,'Cuts a recording in two. Only AVCHD.',X('DIVIDE',[99,147],'Cuts a recording in two. XAVC and MPEG HD recordings cannot be cut.',['Choose a recording'])),
P('DELETE',131,'Deletes recordings.',X('DELETE',100,'Choose up to 100 recordings to delete.',['Choose recordings']))],
'PICTURE PROFILE':[
P('BLACK LEVEL',131,'Brightness of black.',L7('BLACK LEVEL',131,'Brightness of black.',-15,15)),
P('GAMMA',132,'How brightness is recorded. CINE curves are softer. S-LOG is for grading later. HLG is for HDR.',C('GAMMA',132,'How brightness is recorded.','STANDARD|STILL|CINE1|CINE2|CINE3|CINE4|ITU709|ITU709(800%)|S-LOG2|S-LOG3|HLG|HLG1|HLG2|HLG3')),
P('BLACK GAMMA',133,'Detail in the dark parts. Not with HLG.',C('RANGE',133,'Which dark parts it changes.','HIGH|MIDDLE|LOW'),L7('LEVEL',133,'Below 0 makes the dark parts darker, above 0 lifts them.')),
P('KNEE',133,'Keeps detail in very bright parts.',C('MODE',133,'Set by the camcorder, or by hand.','AUTO|MANUAL'),N('AUTO SET: MAX POINT',133,'Highest point where it starts, in AUTO.',90,100,null,{u:'%'}),C('AUTO SET: SENSITIVITY',133,'Sensitivity in AUTO.','HIGH|MIDDLE|LOW'),V('MANUAL SET: POINT',133,'75% to 105%. The manual does not give the step size.'),L7('MANUAL SET: SLOPE',133,'From −5 (gentle) to +5 (steep). At +5 the knee is off.',-5,5)),
P('COLOR MODE',134,'Kind of colours. Match it with the gamma. With HLG only BT.2020 and 709.',C('COLOR MODE',134,'Kind of colours.','STANDARD|STILL|CINEMA|PRO|ITU709 MATRIX|B/W|S-GAMUT/3200K|S-GAMUT/4300K|S-GAMUT/5500K|S-GAMUT3.CINE/3200K|S-GAMUT3.CINE/4300K|S-GAMUT3.CINE/5500K|S-GAMUT3/3200K|S-GAMUT3/4300K|S-GAMUT3/5500K|BT.2020|709')),
P('SATURATION',134,'Strength of the colours.',L7('SATURATION',134,'From light to dark colours.',-32,32)),
P('COLOR PHASE',135,'Moves all colours to green or red.',L7('COLOR PHASE',135,'Below 0 greener, above 0 redder.')),
P('COLOR DEPTH',135,'Depth of each colour. Higher is deeper and darker.',...[['R','Red'],['G','Green'],['B','Blue'],['C','Cyan'],['M','Magenta'],['Y','Yellow']].map(([n,w])=>L7(n,135,w+'. Below 0 lighter, above 0 deeper.'))),
P('COLOR CORRECTION',136,'Changes only the colours that you stored in two memories.',C('TYPE',136,'COLOR REVISION corrects the stored colours. COLOR EXTRACT shows the rest in black and white.','OFF|COLOR REVISION|COLOR EXTRACT'),C('MEMORY SELECTION',136,'Which memory is used.','1|2|1&2'),...[1,2].flatMap(m=>[N('MEMORY'+m+' COLOR: PHASE',137,'The colour: 0 purple, 8 red, 16 yellow, 24 green, 31 blue.',0,31,null),N('MEMORY'+m+' COLOR: PHASE RANGE',137,'0 chooses no colour, 1 a single colour, 31 many colours that look alike.',0,31,null),N('MEMORY'+m+' COLOR: SATURATION',137,'0 takes light and dark colours, 31 only dark ones.',0,31,null),X('MEMORY'+m+' COLOR: ONE PUSH SET',137,'Takes the colour in the middle of the picture.',['Set']),L7('MEMORY'+m+' REVISION: PHASE',137,'Corrects the colour. 0 does nothing.',-15,15),L7('MEMORY'+m+' REVISION: SATURATION',137,'Corrects the strength. 0 does nothing.',-15,15)])),
P('WB SHIFT',138,'Small corrections on top of the white balance.',C('FILTER TYPE',138,'Correct like a film filter, or red and blue separately.','LB-CC|R-B'),L7('LB[COLOR TEMP]',138,'Below 0 bluer, above 0 redder.',-9,9),L7('CC[MG/GR]',138,'Below 0 greener, above 0 more magenta.',-9,9),L7('R GAIN',138,'Amount of red.',-9,9),L7('B GAIN',138,'Amount of blue.',-9,9)),
P('DETAIL',138,'Sharpness of edges.',L7('LEVEL',138,'Sharpness of edges.'),C('MANUAL SET: ON/OFF',138,'Set the items below by hand.','ON|OFF'),L7('MANUAL SET: V/H BALANCE',138,'Below 0 more vertical, above 0 more horizontal.',-2,2),C('MANUAL SET: B/W BALANCE',138,'TYPE1 more in dark parts, TYPE5 more in bright parts.','TYPE1|TYPE2|TYPE3|TYPE4|TYPE5'),N('MANUAL SET: LIMIT',139,'Highest amount of sharpening.',0,7,null),N('MANUAL SET: CRISPENING',139,'0 shallow, 7 deep.',0,7,null),N('MANUAL SET: HI-LIGHT DETAIL',139,'Sharpening in very bright parts.',0,4,null)),
P('COPY',139,'Copies this profile to another number.',X('COPY',[56,139],'Choose the number to copy to, then YES.',['Copy'])),
P('RESET',139,'Puts this profile back.',X('RESET',[56,139],'Puts this profile back.',['YES','NO']))]};
const numText=(i,v)=>v==null?'':(v<0?'−'+-v:i.z&&v>0?'+'+v:String(v))+(i.u||'');
const optText=i=>i.by?'follow 60i/50i SEL and FILE FORMAT, see page '+[].concat(i.p).join(' and '):i.o?(i.o.length>20?i.o.length+' choices'+(i.d>=0?', factory '+i.o[i.d]:''):i.o.map((x,n)=>x+(n==i.d?' (factory)':'')).join(', ')):'a' in i?`${numText(i,i.a)} to ${numText(i,i.b)}${i.d==null?'':' (factory '+numText(i,i.d)+')'}`:i.run?i.o2.join(', '):i.show?i.show+' (factory)':'shown or entered on the camcorder';

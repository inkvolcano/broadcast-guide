/* HXR-NX5R full menu: names, choices and factory values from pages 38 to 54, 62 and 85 to 113 of the operating guide. Explanations in our own words.
   Page: t name, p manual page, w text, i items. Item: o choices and d factory index (-1: none given), a/b/s/d range, run = something the camcorder does, show = shown or entered on the camcorder.
   by: choices that follow the version (60i or 50i) and the file format. */
const C=(n,p,w,list,x={})=>{const o=list.split('|');let d=-1;return{n,p,w,o:o.map((t,i)=>{if(t[0]=='*'){d=i;return t.slice(1)}return t}),d,...x}};
const N=(n,p,w,a,b,d,x={})=>({n,p,w,a,b,s:1,d,...x}),X=(n,p,w,o2)=>({n,p,w,run:1,o2}),V=(n,p,w,show='')=>({n,p,w,show}),BY=(n,p,w,by,x={})=>({n,p,w,by,...x});
const OO='*OFF|ON',ONF='*ON|OFF';
const FMT=['XAVC S HD','AVCHD'];
/* recording formats, pages 90, 92, 93 and 94 */
const TAB={
 rec:{'60i':[['*1080/60p 50Mbps','1080/30p 50Mbps','1080/24p 50Mbps'],['1080/60p PS','*1080/60i FX','1080/60i FH','1080/60i HQ','1080/60i LP','1080/30p FX','1080/30p FH','1080/24p FX','1080/24p FH','720/60p FX','720/60p FH','720/60p HQ']],
  '50i':[['*1080/50p 50Mbps','1080/25p 50Mbps'],['1080/50p PS','*1080/50i FX','1080/50i FH','1080/50i HQ','1080/50i LP','1080/25p FX','1080/25p FH','720/50p FX','720/50p FH','720/50p HQ']]},
 sq:{'60i':['1080/60p PS','1080/30p FX','1080/30p FH','*1080/24p FX','1080/24p FH'],'50i':['1080/50p PS','*1080/25p FX','1080/25p FH']},
 sqr:{'60i':['*60fps','30fps','15fps','8fps','4fps','2fps','1fps'],'50i':['*50fps','25fps','12fps','6fps','3fps','2fps','1fps']},
 out:{'60i':['1080p/480i','720p/480i','*1080i/480i','480p','480i'],'50i':['1080p/576i','720p/576i','*1080i/576i','576p','576i']}};
const FN='– (no function)|FOCUS MAGNIFIER|LAST SCENE REVIEW|WB PRESET|AE SHIFT|STEADYSHOT|AUTO MODE SET|SCENE SELECTION SET|IRIS PUSH AUTO|FACE DETECTION|COLOR BAR|DIRECT|MENU|HISTOGRAM|ZEBRA|PEAKING|MARKER|CAMERA DATA DISPLAY|AUDIO LEVEL DISPLAY|SMARTPHONE CONNECT|STREAMING|USTREAM|STREAM OPERATION|FTP TRANSFER|REC LAMP[F]|REC LAMP[R]|THUMBNAIL'.split('|');
const asg=(k,f)=>({n:'ASSIGN'+k,p:54,w:'Job of the ASSIGN'+k+' button.',o:FN,d:FN.indexOf(f)});
const L7=(n,p,w,a=-7,b=7)=>N(n,p,w,a,b,null,{z:1});
const P=(t,p,w,...i)=>({t,p,w,i});
const MENU={
'CAMERA SET':[
P('GAIN SET',88,'The gain that belongs to each position of the L/M/H switch.',N('H',[40,88],'Gain at H, in steps of 3 dB.',-6,30,18,{s:3,u:'dB'}),N('M',[40,88],'Gain at M, in steps of 3 dB.',-6,30,9,{s:3,u:'dB'}),N('L',[40,88],'Gain at L, in steps of 3 dB.',-6,30,0,{s:3,u:'dB'})),
P('AGC LIMIT',88,'The highest gain that the camcorder may choose by itself. It does nothing when you set the gain by hand.',V('AGC LIMIT',88,'Off, or a limit from 21dB to 0dB. The manual does not list the steps.','OFF')),
P('WB PRESET',88,'The white balance you get at PRESET.',C('WB PRESET',[42,88],'The white balance you get at PRESET.','*OUTDOOR|INDOOR|MANU WB TEMP')),
P('WB OUTDOOR LEVEL',88,'Shifts the outdoor preset. Below 0 is bluer, above 0 is redder.',N('WB OUTDOOR LEVEL',[42,43,88],'Below 0 is bluer, above 0 is redder.',-7,7,0,{z:1})),
P('WB TEMP SET',88,'Colour temperature for the MANU WB TEMP preset.',V('WB TEMP SET',[42,88],'2300K to 15000K. The manual does not give the step size.','6500K')),
P('AE SHIFT',88,'Makes the automatic exposure a little brighter or darker. It does nothing when iris, shutter and gain are all manual.',C('ON/OFF',88,'Turns AE shift on or off.',OO),V('LEVEL',88,'From −2.0EV to +2.0EV. The manual does not give the step size.','0EV')),
P('ZOOM SET',89,'How the zoom levers work.',C('ZOOM TYPE',89,'Optical only keeps full quality. Clear Image Zoom goes further with little or no loss. Digital zoom goes further again with lower quality. Face detection does not work with these two.','*OPTICAL ZOOM ONLY|ON[CLEAR IMAGE ZOOM]|ON[DIGITAL ZOOM]'),N('HANDLE ZOOM',[34,89],'Speed of the handle zoom with its switch at FIX.',1,8,3),C('SPEED ZOOM',89,'Makes the power zoom lever and the handle zoom faster. The microphone may then pick up the sound of the zoom.',OO)),
P('STEADYSHOT',89,'Steadies a shaky picture. Active is stronger and zooms in 1.08 times. Choose OFF on a tripod.',C('STEADYSHOT',89,'Steadies a shaky picture.','*STANDARD|ACTIVE|OFF')),
P('CONVERSION LENS',89,'Adjusts image stabilisation and focus for a supported conversion lens, sold separately.',C('CONVERSION LENS',89,'For a supported conversion lens, sold separately.','*OFF|WIDE CONVERSION')),
P('S&Q MOTION',90,'Slow and quick motion. Only in AVCHD. No sound is recorded.',BY('REC FORMAT',[52,90],'Recording format for slow and quick motion.','sq'),BY('FRAME RATE',[52,90],'Frames recorded per second. More frames than the format gives slow motion, fewer gives quick motion.','sqr'),X('EXECUTE',52,'Switches to slow and quick motion.',['EXECUTE'])),
P('AUTO MODE SET',91,'What the camcorder does with the AUTO/MANUAL switch at AUTO.',C('AUTO MODE SET',[50,91],'Auto, automatic scene recognition, or a scene that you choose.','*AUTO|INTELLIGENT AUTO|SCENE SELECTION')),
P('SCENE SELECTION SET',91,'The scene for SCENE SELECTION.',C('SCENE SELECTION SET',[50,51,91],'The scene for SCENE SELECTION.','NIGHT SCENE|SUNRISE&SUNSET|FIREWORKS|LANDSCAPE|*PORTRAIT|SPOTLIGHT|BEACH')),
P('AUTO SLOW SHUTTER',91,'Lets the shutter go slower by itself in the dark.',C('AUTO SLOW SHUTTER',91,'60i model: down to 1/30 second, or 1/24 in 24p. 50i model: down to 1/25 second.',OO)),
P('AUTO BACK LIGHT',91,'Corrects a subject with light behind it by itself.',C('AUTO BACK LIGHT',91,'Corrects a subject with light behind it.',OO)),
P('FACE DETECTION',91,'Finds faces and focuses on them. Only with automatic focus.',C('FACE DETECTION',[36,91],'Finds faces and focuses on them.',OO)),
P('MI SHOE VIDEO LIGHT',91,'When a video light on the Multi Interface Shoe goes on. The light is sold separately. The built-in light has its own switch.',C('MI SHOE VIDEO LIGHT',91,'With the power, with recording, with recording and standby in between, or by itself.','*POWER LINK|REC LINK|REC LINK+STBY|AUTO')),
P('COLOR BAR',91,'Shows and records colour bars, with a test tone if you like.',C('ON/OFF',91,'Shows and records colour bars. You cannot change this during recording.',OO),C('TONE',91,'A 1 kHz tone with the bars: −20 dB on the 60i model, −18 dB on the 50i model.',OO))],
'REC/OUT SET':[
P('REC SET',92,'What is recorded, and on which card.',C('FILE FORMAT',[38,92],'File format.','XAVC S HD|*AVCHD'),BY('REC FORMAT',[38,92,93],'Picture size, frame rate and bit rate. 24, 30 and 60 stand for 23.98, 29.97 and 59.94.','rec'),C('SIMUL/RELAY REC',[32,33,93],'Record on both cards at the same time, or go on with the second card when the first is full.','*OFF|SIMULTANEOUS REC|RELAY REC'),C('REC BUTTON SETTING',[33,93],'Which record button works on which card, with SIMULTANEOUS REC.','*Both buttons: cards A and B|START/STOP: card A, handle: card B|START/STOP: card B, handle: card A'),X('DV MODE',[38,93],'Restarts the camcorder in DV mode, for standard definition. S&Q MOTION, STREAMING, USTREAM, PROTECT and DIVIDE are then not available.',['YES']),C('WIDE REC',[38,93],'Only in DV mode. OFF records in 4:3, ON in 16:9.',OO),X('CANCEL DV MODE',[38,93],'Only in DV mode. Leaves DV mode. S&Q MOTION, REC SET and AVCHD AUDIO FORMAT go back to their factory values.',['YES'])),
P('VIDEO OUT',94,'The video outputs. Only one of them gives a picture at a time.',C('OUTPUT SELECT',[60,94],'The jack that gives a picture.','SDI|*HDMI|VIDEO'),BY('SDI/HDMI',[62,94],'Resolution on SDI OUT and HDMI OUT.','out'),C('24p/30p OUTPUT',[62,94],'60i model only. Signal on SDI OUT for recordings in 24p and 30p, with SDI/HDMI at 1080p/480i.','60p(Pull Down)|*24p/30p|24PsF/30PsF'),C('25p OUTPUT',94,'50i model only. Signal on SDI OUT for recordings in 25p.','50p(Pull Down)|*25p|25PsF'),C('DOWN CONVERT TYPE',94,'How a 16:9 picture fits a standard definition output: squeezed, with bars, or cut at the sides.','*SQUEEZE|LETTER BOX(16:9)|EDGE CROP'),C('WIDE CONVERT',95,'The same for DV recordings made with WIDE REC on.','*SQUEEZE|LETTER BOX(16:9)|EDGE CROP'),C('HDMI TC OUTPUT',95,'Sends the timecode over HDMI to other professional devices.',OO),C('SDI/HDMI REC CONTROL',96,'An external recorder starts and stops with the camcorder. On HDMI it needs HDMI TC OUTPUT at ON.',OO))],
'AUDIO SET':[
P('AVCHD AUDIO FORMAT',97,'Sound format of AVCHD recordings.',C('AVCHD AUDIO FORMAT',97,'Sound format of AVCHD recordings.','*LINEAR PCM|DOLBY DIGITAL')),
P('AUDIO LIMIT',97,'Keeps loud peaks from distorting. Only with the AUTO/MAN switches at MAN.',C('AUDIO LIMIT',97,'Keeps loud peaks from distorting.',OO)),
P('HEADPHONE OUT',97,'What you hear on headphones.',C('HEADPHONE OUT',[48,97],'What you hear with the HEADPHONE MONITOR switch at MIX.','*STEREO|MIX MONO')),
P('INT MIC SET',97,'The built-in microphone.',C('INT MIC SENS',97,'NORMAL is usual for professional devices, HIGH for consumer devices.','*NORMAL|HIGH'),C('INT MIC WIND',97,'Cuts low tones to reduce wind noise.',OO)),
P('XLR SET',97,'The INPUT1 and INPUT2 jacks.',C('INPUT CH SELECT',[47,97],'Which input goes to which channel. INPUT1/INPUT1 records the first input on both channels.','INPUT1/INPUT1|*INPUT1/INPUT2'),C('XLR AGC LINK',97,'Automatic level for each channel by itself, or for both together as with stereo.','*SEPARATE|LINKED'),V('INPUT1 TRIM',98,'Fits the input to the sensitivity of the microphone, from −18dB to +12dB. The manual does not give the step size. Not with the INPUT1 switch at LINE.','0dB'),V('INPUT2 TRIM',98,'Fits the input to the sensitivity of the microphone, from −18dB to +12dB. The manual does not give the step size. Not with the INPUT2 switch at LINE.','0dB'),C('INPUT1 WIND',98,'Reduces wind noise on INPUT1. Not at LINE.',OO),C('INPUT2 WIND',98,'Reduces wind noise on INPUT2. Not at LINE.',OO))],
'DISPLAY SET':[
P('HISTOGRAM',99,'A graph of dark and bright parts.',C('HISTOGRAM',99,'A graph of dark and bright parts. ZEBRA POINT puts the line at the zebra level.','*OFF|ON|ON[ZEBRA POINT]')),
P('ZEBRA',99,'Stripes on parts that are as bright as the level or brighter. Not recorded.',C('ON/OFF',99,'Turns the stripes on or off.',OO),V('LEVEL',99,'70 to 100, or 100+. The manual does not give the step size.','70')),
P('PEAKING',99,'Coloured edges on what is sharp. Not recorded.',C('ON/OFF',99,'Coloured edges on what is sharp.',OO),C('COLOR',99,'Colour of the edges.','*WHITE|RED|YELLOW'),C('LEVEL',99,'Sensitivity.','HIGH|*MIDDLE|LOW')),
P('MARKER',100,'Guide lines on the screen. Not recorded.',C('ON/OFF',100,'Turns the guide lines on or off.',OO),C('CENTER',100,'A mark in the centre.',ONF),C('ASPECT',100,'Lines for another picture shape.','*OFF|4:3|13:9|14:9|15:9|1.66:1|1.85:1|2.35:1'),C('SAFETY ZONE',100,'Lines for the area that every TV shows.','*OFF|80%|90%'),C('GUIDEFRAME',100,'A grid.',OO)),
P('FOCUS MAG RATIO',100,'How far FOCUS MAGNIFIER zooms in.',C('FOCUS MAG RATIO',[35,100],'The last choice goes from 4 to 8 times to off with each press.','×4.0|×8.0|*×4.0/×8.0')),
P('CAMERA DATA DISPLAY',100,'Shows iris, gain and shutter speed.',C('CAMERA DATA DISPLAY',100,'Shows iris, gain and shutter speed.',ONF)),
P('AUDIO LEVEL DISPLAY',101,'Shows the sound meters.',C('AUDIO LEVEL DISPLAY',101,'Shows the sound meters.',ONF)),
P('ZOOM DISPLAY',101,'Zoom position as a bar or a number.',C('ZOOM DISPLAY',101,'Zoom position as a bar or a number.','*BAR|NUMBER')),
P('FOCUS DISPLAY',101,'Focus distance in metres or feet.',C('FOCUS DISPLAY',[35,101],'Focus distance in metres or feet.','*METER|FEET')),
P('SHUTTER DISPLAY',101,'Shutter speed in seconds or degrees.',C('SHUTTER DISPLAY',101,'Shutter speed in seconds or degrees.','*SECOND|DEGREE')),
P('LCD BRIGHT',101,'Brightness of the LCD screen. The recording does not change.',C('LCD BRIGHT',101,'Brightness of the LCD screen.','*NORMAL|BRIGHT')),
P('VF COLOR TEMP.',101,'Colour of the viewfinder. Low is redder, high is bluer.',N('VF COLOR TEMP.',101,'Low is redder, high is bluer.',-2,2,0,{z:1})),
P('DISPLAY OUTPUT',101,'Shows the screen information on the LCD only, or on the video outputs too.',C('DISPLAY OUTPUT',101,'Where the screen information is shown.','*LCD PANEL|ALL OUTPUT'))],
'TC/UB SET':[
P('TC PRESET',102,'Sets the timecode.',X('TC PRESET',[51,52,102],'Enter a start value, or set it to 00:00:00:00.',['PRESET','RESET'])),
P('UB PRESET',102,'Sets the user bits.',X('UB PRESET',[52,102],'Enter a value, or set it to 00 00 00 00.',['PRESET','RESET'])),
P('TC FORMAT',102,'60i model only. Drop frame keeps the timecode equal to real time. 24p and the 50i model always use NDF.',C('TC FORMAT',102,'Drop frame or non-drop frame.','*DF|NDF')),
P('TC RUN',102,'The timecode runs only while you record, or all the time.',C('TC RUN',102,'REC RUN: only while you record. FREE RUN: all the time.','*REC RUN|FREE RUN')),
P('TC MAKE',103,'Starts from your own value, or goes on from the last timecode on the card.',C('TC MAKE',103,'REGENERATE goes on from the last timecode on the card.','*PRESET|REGENERATE')),
P('UB TIME REC',103,'Saves the real time in the user bits.',C('UB TIME REC',103,'Saves the real time in the user bits.',OO))],
'NETWORK SET':[
P('CTRL W/SMARTPHONE',103,'Operate the camcorder from a phone.',X('CTRL W/SMARTPHONE',[65,103],'Shows the information you need to connect the phone.',['Start'])),
P('STREAMING',103,'Sends live video to a receiver on the network. Only with AVCHD, not in DV mode and not during slow and quick motion.',C('PRESET SELECT',[73,103],'The stored destination to use.','*PRESET1|PRESET2|PRESET3'),C('SIZE',[73,103],'Picture size. Each preset has its own.','*640×360|1280×720'),V('DESTINATION SET',[73,103],'Where the stream goes. Each preset has its own.'),X('EXECUTE',73,'Connects to the destination.',['EXECUTE'])),
P('USTREAM',103,'Sends live video to the USTREAM service, as the manual of 2016 describes it.',V('USER INFO SET',[75,103],'User name and password.'),C('SIZE',[75,103],'Picture size.','*640×360|1280×720'),C('SERVER REC SET',[75,103],'Also keeps the video on the server.',ONF),X('EXECUTE',75,'Connects to the service.',['EXECUTE'])),
P('FTP TRANSFER',103,'Sends files to a server.',C('FTP SERVER SELECT',[78,103],'The server to use.','*FTP SERVER1|FTP SERVER2|FTP SERVER3'),X('EXECUTE',78,'Connects to the server.',['EXECUTE']),V('FTP SERVER1 to 3',[77,103],'Name, destination and user of each server.'),V('FTP RESULT',[79,103],'Shows how the transfers went.')),
P('WIRED LAN SET',103,'Network by cable.',V('IP ADDRESS SET',[72,103],'Sets the address for the cable network.')),
P('Wi-Fi SET',104,'Wireless network.',V('ACCESS POINT SET',[68,69,70,104],'Choose an access point, or enter one by hand.'),X('WPS',[68,104],'Connects with the WPS button of the access point.',['Start']),V('EDIT DEVICE NAME',[71,104],'Name of the camcorder on the network.'),X('SSID/PW RESET',104,'Forgets the connection for CTRL W/SMARTPHONE. You must connect the phone again.',['OK','CANCEL']),V('DISP MAC ADDRESS',104,'Shows the hardware address.')),
P('AIRPLANE MODE',104,'Turns off everything that uses Wi-Fi.',C('AIRPLANE MODE',104,'Turns off everything that uses Wi-Fi.',OO)),
P('ROOT CERTIFICATE',104,'Loads a root certificate for a secure server.',X('ROOT CERTIFICATE',[79,104],'Loads a root certificate for a secure server.',['Load'])),
P('NETWORK RESET',104,'Puts the network settings back.',X('NETWORK RESET',[80,104],'Puts the network settings back.',['Reset']))],
'OTHERS':[
P('CAMERA PROFILE',105,'Saves your settings on a card, or loads them. A card holds up to 99. Profiles of the 50i and 60i models cannot be mixed.',X('CAMERA PROFILE',105,'Load, save or delete on this card.',['MEMORY CARD A','MEMORY CARD B'])),
P('ASSIGN BUTTON',105,'Gives a job to each of the seven ASSIGN buttons.',asg(1,'PEAKING'),asg(2,'HISTOGRAM'),asg(3,'IRIS PUSH AUTO'),asg(4,'LAST SCENE REVIEW'),asg(5,'ZEBRA'),asg(6,'FOCUS MAGNIFIER'),asg(7,'DIRECT')),
P('CLOCK SET',105,'Date and time.',V('CLOCK SET',[25,105],'Area, summer time, date and time.')),
P('AREA SET',105,'Time difference when you travel. The clock keeps running.',V('AREA SET',105,'Time difference when you travel.')),
P('SUMMERTIME',105,'Moves the clock one hour forward.',C('SUMMERTIME',105,'Moves the clock one hour forward.',OO)),
P('LANGUAGE',105,'Language of the screen.',V('LANGUAGE',105,'Language of the screen.')),
P('DATE REC',105,'Records the date and time in the picture. Only with an interlaced format.',C('DATE REC',[105,127],'Records the date and time in the picture.',OO)),
P('BEEP',105,'Sound when you start or stop, or when there is a warning.',C('BEEP',105,'Sound when you start or stop, or when there is a warning.',OO)),
P('REC LAMP[F]',106,'Recording lamp at the front.',C('REC LAMP[F]',106,'Recording lamp at the front.',ONF)),
P('REC LAMP[R]',106,'Recording lamp at the rear.',C('REC LAMP[R]',106,'Recording lamp at the rear.',ONF)),
P('REMOTE CONTROL',106,'Infrared remote control.',C('REMOTE CONTROL',106,'Infrared remote control.',ONF)),
P('MEDIA FORMAT',106,'Empties a card and prepares it.',X('MEDIA FORMAT',[83,84,106],'This erases everything on the card, protected recordings too.',['MEMORY CARD A','MEMORY CARD B'])),
P('REPAIR IMAGE DB FILE',106,'Repairs the list of recordings on a card.',X('REPAIR IMAGE DB FILE',[84,106],'Repairs the list of recordings on a card.',['MEMORY CARD A','MEMORY CARD B'])),
P('USB CONNECT',106,'Starts the USB connection by hand.',X('USB CONNECT',106,'Use this if the camcorder does not ask by itself after you plug in the cable.',['Connect'])),
P('USB LUN SET',106,'Choose SINGLE only if the computer cannot connect with MULTI.',C('USB LUN SET',106,'Choose SINGLE only if MULTI does not work.','*MULTI|SINGLE')),
P('OPERATION TIME',106,'Hours of use, in steps of 10.',V('OPERATION TIME',106,'Hours of use, in steps of 10.')),
P('VERSION DISPLAY',106,'Shows the software version.',V('VERSION DISPLAY',106,'Shows the software version.')),
P('INITIALIZE',106,'Puts all settings back, the clock included. Picture profiles stay as they are.',X('INITIALIZE',106,'Puts all settings back, the clock included.',['Reset']))],
'EDIT':[
P('PROTECT',106,'Locks recordings so they cannot be deleted.',X('PROTECT',[81,106],'Choose the recordings to lock.',['Choose recordings'])),
P('DIVIDE',106,'Cuts a recording in two. Only AVCHD.',X('DIVIDE',[81,106],'Cuts a recording in two, to about half a second. You cannot put it back together.',['Choose a recording'])),
P('DELETE',106,'Deletes recordings.',X('DELETE',[82,106],'Choose up to 100 recordings to delete.',['Choose recordings']))],
'PICTURE PROFILE':[
P('BLACK LEVEL',107,'Brightness of black.',L7('BLACK LEVEL',107,'Brightness of black.',-15,15)),
P('GAMMA',107,'How brightness is recorded. The CINEMATONE curves look like film.',C('GAMMA',107,'How brightness is recorded.','STANDARD|STILL|CINEMATONE1|CINEMATONE2|ITU709')),
P('BLACK GAMMA',107,'Detail in the dark parts.',C('RANGE',107,'Which dark parts it changes.','HIGH|MIDDLE|LOW'),L7('LEVEL',107,'Below 0 makes the dark parts darker, above 0 lifts them.')),
P('KNEE',108,'Keeps detail in very bright parts.',C('MODE',108,'Set by the camcorder, or by hand.','AUTO|MANUAL'),N('AUTO SET: MAX POINT',108,'Highest point where it starts, in AUTO.',90,100,null,{u:'%'}),C('AUTO SET: SENSITIVITY',108,'Sensitivity in AUTO.','HIGH|MIDDLE|LOW'),V('MANUAL SET: POINT',108,'75% to 105%. The manual does not give the step size.'),L7('MANUAL SET: SLOPE',108,'From −5 (gentle) to +5 (steep). At +5 the knee is off.',-5,5)),
P('COLOR MODE',108,'Kind of colours. Match it with the gamma.',C('COLOR MODE',108,'Kind of colours.','STANDARD|STILL|CINEMATONE1|CINEMATONE2|PRO|ITU709 MATRIX|B/W')),
P('SATURATION',108,'Strength of the colours.',L7('SATURATION',108,'From light to dark colours.',-32,32)),
P('COLOR PHASE',108,'Moves all colours to green or red.',L7('COLOR PHASE',108,'Below 0 greener, above 0 redder.')),
P('COLOR DEPTH',109,'Depth of each colour. Higher is deeper and darker.',...[['R','Red'],['G','Green'],['B','Blue'],['C','Cyan'],['M','Magenta'],['Y','Yellow']].map(([n,w])=>L7(n,109,w+'. Below 0 lighter, above 0 deeper.'))),
P('COLOR CORRECTION',110,'Changes only the colours that you stored in two memories.',C('TYPE',[110,111],'COLOR REVISION corrects the stored colours. COLOR EXTRACT shows the rest in black and white.','OFF|COLOR REVISION|COLOR EXTRACT'),C('MEMORY SELECTION',[110,111],'Which memory is used.','1|2|1&2'),...[1,2].flatMap(m=>[N('MEMORY'+m+' COLOR: PHASE',[110,111],'The colour: 0 purple, 8 red, 16 yellow, 24 green, 31 blue.',0,31,null),N('MEMORY'+m+' COLOR: PHASE RANGE',[110,111],'0 chooses no colour, 1 a single colour, 31 many colours that look alike.',0,31,null),N('MEMORY'+m+' COLOR: SATURATION',[110,111],'0 takes light and dark colours, 31 only dark ones.',0,31,null),X('MEMORY'+m+' COLOR: ONE PUSH SET',[110,111],'Takes the colour in the middle of the picture.',['Set']),L7('MEMORY'+m+' REVISION: PHASE',[110,111],'Corrects the colour. 0 does nothing.',-15,15),L7('MEMORY'+m+' REVISION: SATURATION',[110,111],'Corrects the strength. 0 does nothing.',-15,15)])),
P('WB SHIFT',112,'Small corrections on top of the white balance.',C('FILTER TYPE',112,'Correct like a film filter, or red and blue separately.','LB-CC|R-B'),L7('LB[COLOR TEMP]',112,'Below 0 bluer, above 0 redder.',-9,9),L7('CC[MG/GR]',112,'Below 0 greener, above 0 more magenta.',-9,9),L7('R GAIN',112,'Amount of red.',-9,9),L7('B GAIN',112,'Amount of blue.',-9,9)),
P('DETAIL',112,'Sharpness of edges.',L7('LEVEL',[112,113],'Sharpness of edges.'),C('MANUAL SET: ON/OFF',[112,113],'Set the items below by hand.','ON|OFF'),L7('MANUAL SET: V/H BALANCE',[112,113],'Below 0 more vertical, above 0 more horizontal.',-2,2),C('MANUAL SET: B/W BALANCE',[112,113],'TYPE1 more in dark parts, TYPE5 more in bright parts.','TYPE1|TYPE2|TYPE3|TYPE4|TYPE5'),N('MANUAL SET: LIMIT',[112,113],'Highest amount of sharpening.',0,7,null),N('MANUAL SET: CRISPENING',[112,113],'0 shallow, 7 deep.',0,7,null),N('MANUAL SET: HI-LIGHT DETAIL',[112,113],'Sharpening in very bright parts.',0,4,null)),
P('COPY',113,'Copies this profile to another number.',X('COPY',113,'Choose the number to copy to, then YES.',['Copy'])),
P('RESET',113,'Puts this profile back.',X('RESET',113,'Puts this profile back.',['YES','NO']))]};
const numText=(i,v)=>v==null?'':(v<0?'−'+-v:i.z&&v>0?'+'+v:String(v))+(i.u||'');
const optText=i=>i.by?'follow the version (60i or 50i)'+(i.by=='rec'?' and FILE FORMAT':'')+', see page '+[].concat(i.p).join(' and '):i.o?(i.o.length>20?i.o.length+' choices'+(i.d>=0?', factory '+i.o[i.d]:''):i.o.map((x,n)=>x+(n==i.d?' (factory)':'')).join(', ')):'a' in i?`${numText(i,i.a)} to ${numText(i,i.b)}${i.d==null?'':' (factory '+numText(i,i.d)+')'}`:i.run?i.o2.join(', '):i.show?i.show+' (factory)':'shown or entered on the camcorder';

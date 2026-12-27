/* PXW-X70 full menu: names, choices and factory values from pages 53 to 102 of the operating guide. Explanations in our own words.
   Page: t name, p manual page, w text, i items. Item: o choices and d factory index (-1: none given), a/b/s/d range, run = something the camcorder does, show = shown or entered on the camcorder.
   by: choices that follow 60i/50i and the file format. */
const C=(n,p,w,list,x={})=>{const o=list.split('|');let d=-1;return{n,p,w,o:o.map((t,i)=>{if(t[0]=='*'){d=i;return t.slice(1)}return t}),d,...x}};
const N=(n,p,w,a,b,d,x={})=>({n,p,w,a,b,s:1,d,...x}),X=(n,p,w,o2)=>({n,p,w,run:1,o2}),V=(n,p,w,show='')=>({n,p,w,show}),BY=(n,p,w,by,x={})=>({n,p,w,by,...x});
const OO='*OFF|ON',ONF='*ON|OFF';
/* recording formats and output sizes, pages 37, 62, 83, 84 and 90. First list XAVC HD, second list AVCHD. */
const TAB={
 rec:{'60i':[['1080/60p 50Mbps','1080/60p 35Mbps','*1080/60i 50Mbps','1080/60i 35Mbps','1080/60i 25Mbps','1080/30p 50Mbps','1080/30p 35Mbps','1080/24p 50Mbps','1080/24p 35Mbps','720/60p 50Mbps'],['1080/60p PS','*1080/60i FX','1080/60i FH','1080/30p FX','1080/30p FH','1080/24p FX','1080/24p FH','720/60p FX','720/60p FH','720/60p HQ']],
  '50i':[['1080/50p 50Mbps','1080/50p 35Mbps','*1080/50i 50Mbps','1080/50i 35Mbps','1080/50i 25Mbps','1080/25p 50Mbps','1080/25p 35Mbps','720/50p 50Mbps'],['1080/50p PS','*1080/50i FX','1080/50i FH','1080/25p FX','1080/25p FH','720/50p FX','720/50p FH','720/50p HQ']]},
 sq:{'60i':[['1080/60p 50Mbps','1080/60p 35Mbps','1080/30p 50Mbps','1080/30p 35Mbps','*1080/24p 50Mbps','1080/24p 35Mbps'],['1080/60p PS','1080/30p FX','1080/30p FH','*1080/24p FX','1080/24p FH']],'50i':[['1080/50p 50Mbps','1080/50p 35Mbps','*1080/25p 50Mbps','1080/25p 35Mbps'],['1080/50p PS','*1080/25p FX','1080/25p FH']]},
 sqr:{'60i':['*60fps','30fps','15fps','8fps','4fps','2fps','1fps'],'50i':['50fps','25fps','12fps','6fps','3fps','2fps','1fps']},
 out:{'60i':['1080p/480i','720p/480i','*1080i/480i','480p','480i'],'50i':['1080p/576i','720p/576i','*1080i/576i','576p','576i']}};
const FN='– (no function)|FOCUS MAGNIFIER|LAST SCENE REVIEW|WHT BAL|WB PRESET|WB SET|AE SHIFT|D.EXTENDER|STEADY SHOT|S&Q MOTION|AUTO MODE SET|SCENE SELECTION SET|NIGHTSHOT|IRIS PUSH AUTO|SPOT METER/FOCUS|SPOT METER|SPOT FOCUS|FACE DETECTION|COLOR BAR|PICTURE PROFILE|VOLUME|HISTOGRAM|ZEBRA|PEAKING|MARKER|CAMERA DATA DISPLAY|AUDIO LEVEL DISPLAY|DATA CODE|TC/UB DISPLAY|SMARTPHONE CONNECT|STATUS CHECK|REC LAMP|THUMBNAIL'.split('|');
const asg=(k,f)=>({n:'ASSIGN'+k,p:64,w:'Job of the ASSIGN'+k+' button.',o:FN,d:FN.indexOf(f)});
const L7=(n,p,w,a=-7,b=7)=>N(n,p,w,a,b,null,{z:1});
const P=(t,p,w,...i)=>({t,p,w,i});
/* page with one setting */
const S=(t,p,w,c)=>P(t,p,w,C(t,p,w,c));
const MENU={
'CAMERA SET':[
S('AGC LIMIT',86,'The highest gain that the camcorder may choose by itself. It does nothing when you set the gain by hand.','*OFF|24dB|21dB|18dB|15dB|12dB|9dB'),
S('WB PRESET',[42,86],'The white balance you get at PRESET.','*OUTDOOR|INDOOR|MANU WB TEMP'),
P('WB OUTDOOR LEVEL',86,'Shifts the outdoor preset. Below 0 is bluer, above 0 is redder.',N('WB OUTDOOR LEVEL',86,'Below 0 is bluer, above 0 is redder.',-7,7,0,{z:1})),
P('WB TEMP SET',86,'Colour temperature for the MANU WB TEMP preset.',N('WB TEMP SET',86,'In steps of 100K.',2300,15000,6500,{s:100,u:'K'})),
P('WB SET',[43,87],'Measures white once and stores it in memory A or B.',X('WB SET',43,'Fill the screen with a white object in the same light as your subject, then press EXEC.',['Measure white'])),
P('AE SHIFT',87,'Makes the automatic exposure a little brighter or darker. It does nothing when iris, shutter and gain are all manual.',C('ON/OFF',87,'Turns AE shift on or off.',OO),V('LEVEL',87,'From −2.0EV to +2.0EV. The manual does not give the step size.','0EV')),
S('D.EXTENDER',87,'Records at 2 times magnification. ASSIGN6 has this job from the factory.',OO),
P('ZOOM SET',87,'How the zoom levers work.',C('ZOOM TYPE',87,'Optical only goes to 12 times. Clear image zoom goes to 24 times, with a picture close to the original. Digital zoom goes to 192 times with lower quality.','*OPTICAL ZOOM ONLY|ON[CLEAR IMAGE ZOOM]|ON[DIGITAL ZOOM]'),N('HANDLE ZOOM',87,'Speed of the handle zoom at FIX.',1,8,3),C('SPEED ZOOM',87,'Faster zoom with the levers. The recording may pick up the sound.',OO)),
S('STEADY SHOT',88,'Steadies a shaky picture. Active is stronger and zooms in 1.08 times. Choose OFF on a tripod.','*STANDARD|ACTIVE|OFF'),
P('S&Q MOTION',[61,62,83],'Slow and quick motion. No sound is recorded, and only one card records.',BY('REC FORMAT',[62,83],'Recording format for slow and quick motion.','sq'),BY('FRAME RATE',[61,62,83],'Frames recorded per second. More frames than the format gives slow motion, fewer gives quick motion.','sqr'),X('EXECUTE',62,'Switches to slow and quick motion.',['EXECUTE'])),
S('AUTO MODE SET',[47,83],'What the camcorder does with AUTO/MANUAL at AUTO: the normal automatic, scene recognition, or a scene that you choose.','*AUTO|INTELLIGENT AUTO|SCENE SELECTION'),
S('SCENE SELECTION SET',[47,48,83],'The scene for SCENE SELECTION.','NIGHT SCENE|SUNRISE & SUNSET|FIREWORKS|LANDSCAPE|*PORTRAIT|SPOTLIGHT|BEACH'),
P('SPOT METER/FOCUS',88,'Sets brightness and focus for the subject you choose. Setting AUTO/MANUAL to AUTO makes the brightness automatic again.',X('SPOT METER/FOCUS',88,'Choose the subject on the screen.',['Choose the subject'])),
P('SPOT METER',88,'Sets the brightness for the subject you choose. Setting AUTO/MANUAL to AUTO makes it automatic again.',X('SPOT METER',88,'Choose the subject on the screen.',['Choose the subject'])),
P('SPOT FOCUS',35,'Sets the focus for the subject you touch. Only in manual focus.',X('SPOT FOCUS',35,'Touch the subject on the screen.',['Touch the subject'])),
S('AUTO SLOW SHUTTER',88,'Lets the shutter slow down by itself in the dark, to 1/30 with 60i, 1/24 with 24p and 1/25 with 50i.',OO),
S('AUTO BACK LIGHT',88,'Corrects a subject with light behind it by itself.',OO),
S('FACE DETECTION',[35,36],'Finds faces and focuses on them. Only with automatic focus.',OO),
S('NIGHTSHOT LIGHT',89,'The infrared light for NIGHTSHOT. It reaches about 3 metres. Take the lens hood off.',ONF),
P('COLOR BAR',89,'Shows and records colour bars, with a test tone if you like.',C('ON/OFF',89,'Shows and records colour bars. Not during a recording or with the focus magnifier.',OO),C('TONE',89,'A 1 kHz tone with the bars.',OO)),
P('PICTURE PROFILE',53,'Settings for the look of the picture.',C('PICTURE PROFILE',[53,54],'The picture profile in use.','OFF|PP1|PP2|PP3|*PP4|PP5|PP6',{pp:1}))],
'REC/OUT SET':[
P('REC SET',[84,90],'What is recorded, and on which card.',C('FILE FORMAT',37,'File format.','*XAVC HD|AVCHD'),BY('REC FORMAT',[37,38,84],'Picture size, frame rate and bit rate. 24, 30 and 60 stand for 23.98, 29.97 and 59.94.','rec'),C('SIMUL/RELAY REC',[31,84],'Record on both cards at the same time, or go on with the second card when the first is full.','*OFF|SIMULTANEOUS REC|RELAY REC'),C('REC BUTTON SETTING',[32,84],'Which record button works on which card, with SIMULTANEOUS REC.','*Both buttons: cards A and B|START/STOP: card A, handle: card B|START/STOP: card B, handle: card A'),X('DV MODE',38,'Standard quality in the DV format. The camcorder restarts. Slow and quick motion, protect and divide do not work in DV mode.',['YES']),C('WIDE REC',90,'Picture shape in DV mode: OFF is 4:3, ON is 16:9. Only shown in DV mode.',OO),X('CANCEL DV MODE',38,'Leaves DV mode. The recording settings go back to the factory values. Only shown in DV mode.',['YES'])),
P('VIDEO OUT',[84,90],'The video outputs.',C('OUTPUT SELECT',90,'The one connector that gives a picture.','SDI|*HDMI|VIDEO'),BY('SDI/HDMI',[74,90],'Resolution on SDI OUT and HDMI OUT. SDI OUT gives nothing at 480p or 576p.','out'),C('24p OUTPUT',90,'Only in 60i, for 24p recordings with SDI/HDMI at 1080p/480i.','24p|*60p'),C('DOWN CONVERT TYPE',91,'How a wide picture fits an SD output: squeezed, with bars, or cut at the sides.','*SQUEEZE|LETTER BOX(16:9)|EDGE CROP'),C('WIDE CONVERT',91,'The same choice for DV recordings made with WIDE REC on.','*SQUEEZE|LETTER BOX(16:9)|EDGE CROP'),C('HDMI TC OUTPUT',91,'Sends the timecode over HDMI, as data.',OO),C('SDI/HDMI REC CONTROL',91,'An external recorder starts and stops with the camcorder.',OO))],
'AUDIO SET':[
P('VOLUME',92,'Playback volume.',V('VOLUME',[68,92],'Playback volume. The manual gives no scale.')),
S('AVCHD AUDIO FORMAT',92,'Sound format of AVCHD recordings.','*LINEAR PCM|DOLBY DIGITAL'),
P('AUDIO REC LEVEL',[46,92],'Recording level of the built-in microphone and a microphone at MIC.',C('REC LEVEL MODE',92,'Normal suits professional equipment and high suits consumer equipment. Manual uses the level below. A shoe microphone always uses NORMAL.','*NORMAL|HIGH|MANUAL'),N('MANUAL REC LEVEL',92,'Level for MANUAL.',1,31,21)),
S('INT MIC WIND',92,'Cuts low tones to reduce wind noise in the built-in microphone.',OO),
S('MIC SELECT',[92,93],'Which microphone is recorded. AUTO takes MIC first, then the XLR handle or shoe, then built-in. With the handle fitted and nothing plugged in, AUTO records no sound. Choose INT MIC then.','*AUTO|INT MIC|MI SHOE MIC|STEREO MINI MIC'),
S('AUDIO OUTPUT TIMING',93,'Live has no delay. Lip sync matches the picture, for recording over HDMI.','*LIVE|LIP SYNC')],
'DISPLAY SET':[
S('HISTOGRAM',93,'A graph of dark and bright parts. ZEBRA POINT adds a line at the zebra level.','*OFF|ON|ON[ZEBRA POINT]'),
P('ZEBRA',94,'Stripes on parts that reach a certain brightness. Not recorded.',C('ON/OFF',94,'Turns the stripes on or off.',OO),V('LEVEL',[85,94],'From 70 to 100, or 100+. The manual does not give the step size.','70')),
P('PEAKING',94,'Coloured edges on what is sharp. Not recorded.',C('ON/OFF',94,'Coloured edges on what is sharp.',OO),C('COLOR',94,'Colour of the edges.','*WHITE|RED|YELLOW'),C('LEVEL',94,'Sensitivity.','HIGH|*MIDDLE|LOW')),
P('MARKER',[94,95],'Guide lines on the screen. Not recorded, and not on a connected monitor.',C('ON/OFF',94,'Turns the guide lines on or off.',OO),C('CENTER',94,'A mark in the centre.',ONF),C('ASPECT',94,'Lines for another picture shape.','*OFF|4:3|13:9|14:9|15:9|1.66:1|1.85:1|2.35:1'),C('SAFETY ZONE',94,'Lines for the area that home TVs show.','*OFF|80%|90%'),C('GUIDEFRAME',95,'A grid, to check level and upright lines.',OO)),
S('FOCUS MAG RATIO',95,'How far FOCUS MAGNIFIER enlarges. The last choice goes from 4 to 8 times to off with each press.','×4.0|×8.0|*×4.0/×8.0'),
S('CAMERA DATA DISPLAY',95,'Always shows iris, gain and shutter speed.','OFF|*ON'),
S('AUDIO LEVEL DISPLAY',95,'Shows the sound meters.',ONF),
S('ZOOM DISPLAY',96,'Zoom position as a bar or a number.','*BAR|NUMBER'),
S('FOCUS DISPLAY',96,'Focus distance in metres or feet.','*METER|FEET'),
S('SHUTTER DISPLAY',96,'Shutter speed in seconds or degrees.','*SECOND|DEGREE'),
S('DATA CODE',[71,96],'What you see during playback: date and time, or camera data. Not for XAVC HD.','*OFF|DATE/TIME|CAMERA DATA'),
S('LCD BRIGHT',96,'Brightness of the LCD screen. The recording does not change.','*NORMAL|BRIGHT'),
S('VF BRIGHT',85,'Brightness of the viewfinder.','*NORMAL|BRIGHT'),
P('VF COLOR TEMP.',97,'Colour of the viewfinder. Low is redder, high is bluer.',V('VF COLOR TEMP.',97,'Low is redder, high is bluer. The manual gives no scale.')),
S('DISPLAY OUTPUT',97,'Shows the screen information on the LCD only, or on the video outputs too.','*LCD PANEL|ALL OUTPUT')],
'TC/UB SET':[
S('TC/UB DISPLAY',97,'Shows timecode or user bits.','*TC|U-BIT'),
P('TC PRESET',60,'Sets the timecode.',X('TC PRESET',60,'Enter a start value, or set it to 00:00:00:00.',['PRESET','RESET'])),
P('UB PRESET',60,'Sets the user bits.',X('UB PRESET',60,'Enter a value, or reset it.',['PRESET','RESET'])),
S('TC FORMAT',[97,98],'Drop frame keeps the timecode equal to real time in 60i. 50i and 24p always use NDF.','*DF|NDF'),
S('TC RUN',98,'REC RUN: the timecode runs only while you record. FREE RUN: all the time.','*REC RUN|FREE RUN'),
S('TC MAKE',98,'Starts from your own value, or goes on from the last timecode on the card.','*PRESET|REGENERATE'),
S('UB TIME REC',98,'Saves the real time in the user bits.',OO)],
'NETWORK SET':[
P('CTRL W/SMARTPHONE',50,'Operate the camcorder from a phone with the Content Browser Mobile app.',X('CTRL W/SMARTPHONE',50,'Shows the information you need to connect the phone.',['Start'])),
S('AIRPLANE MODE',99,'Turns off the settings that use Wi-Fi. The phone cannot connect when it is on.',OO),
P('EDIT DEVICE NAME',99,'Name of the camcorder for Wi-Fi Direct.',V('EDIT DEVICE NAME',99,'Type the name on the keyboard on the screen.')),
P('DISP MAC ADDRESS',99,'Shows the hardware address.',V('DISP MAC ADDRESS',99,'Shows the hardware address.')),
P('SSID/PW RESET',99,'Forgets the connection for CTRL W/SMARTPHONE.',X('SSID/PW RESET',99,'You must connect the phone again after this.',['Reset']))],
'OTHERS':[
P('STATUS CHECK',72,'Shows your settings, the cards and the battery.',X('STATUS CHECK',72,'Shows your settings, the cards and the battery.',['Show'])),
P('CAMERA PROFILE',100,'Saves all your settings on a card, or loads them. A card holds up to 99. 50i and 60i profiles cannot be mixed.',X('CAMERA PROFILE',100,'Load, save or delete on this card.',['MEMORY CARD A','MEMORY CARD B'])),
P('ASSIGN BUTTON',[64,65],'Gives a job to each of the six ASSIGN buttons.',asg(1,'LAST SCENE REVIEW'),asg(2,'STATUS CHECK'),asg(3,'PICTURE PROFILE'),asg(4,'FOCUS MAGNIFIER'),asg(5,'IRIS PUSH AUTO'),asg(6,'D.EXTENDER')),
P('CLOCK SET',24,'Date and time.',V('CLOCK SET',[24,25],'Area, summer time, date and time.')),
P('AREA SET',[100,116],'Time difference when you travel. The clock keeps running.',V('AREA SET',100,'Time difference when you travel.')),
S('SUMMERTIME',101,'Moves the clock one hour forward.',OO),
P('LANGUAGE',101,'Language of the screen.',V('LANGUAGE',101,'Language of the screen.')),
S('DATE REC',101,'Records the date and time in the picture. Only with an interlaced format.',OO),
S('BEEP',101,'Melody when you start or stop, or when there is a warning.',OO),
S('REC LAMP',101,'Recording lamp on the camcorder.',ONF),
S('REMOTE CONTROL',101,'The supplied infrared remote.',ONF),
S('60i/50i SEL',101,'60i for NTSC regions, 50i for PAL regions. The factory choice depends on where the camcorder was sold. It restarts after a change.','60i|50i'),
P('MEDIA FORMAT',[78,79],'Erases a card and prepares it.',X('MEDIA FORMAT',78,'This erases everything on the card, also protected movies.',['MEMORY CARD A','MEMORY CARD B'])),
P('REPAIR IMAGE DB FILE',80,'Checks and repairs the list of recordings on a card.',X('REPAIR IMAGE DB FILE',80,'Checks the list of recordings on a card and repairs it.',['MEMORY CARD A','MEMORY CARD B'])),
P('USB CONNECT',102,'Starts the USB connection by hand.',X('USB CONNECT',102,'Use this if the camcorder does not ask by itself after you plug in the cable.',['Connect'])),
S('USB LUN SET',102,'Choose SINGLE only if you cannot connect with MULTI.','*MULTI|SINGLE'),
P('OPERATION TIME',102,'Hours of use, in steps of 10.',V('OPERATION TIME',102,'Hours of use, in steps of 10.')),
P('VERSION DISPLAY',102,'Shows the software version.',V('VERSION DISPLAY',102,'Shows the software version.')),
P('CALIBRATION',[102,123],'Adjusts the touch screen.',X('CALIBRATION',123,'Touch the × on the screen 3 times with the corner of a memory card.',['Start'])),
P('INITIALIZE',102,'Puts all settings back, the clock included. Picture profiles stay as they are.',X('INITIALIZE',102,'Puts all settings back, the clock included.',['Reset']))],
'EDIT':[
P('PROTECT',76,'Locks recordings so they cannot be deleted. Not for DV.',X('PROTECT',76,'Choose up to 100 recordings to lock.',['Choose recordings'])),
P('DIVIDE',76,'Cuts a recording in two. Not for XAVC HD and DV.',X('DIVIDE',76,'Press this menu during playback, and touch the point where you want the cut.',['Choose the point'])),
P('DELETE',77,'Deletes recordings. You cannot get them back.',X('DELETE',77,'Choose up to 100 recordings to delete.',['Choose recordings']))],
'PICTURE PROFILE':[
P('BLACK LEVEL',55,'Brightness of black.',L7('BLACK LEVEL',55,'Brightness of black.',-15,15)),
S('GAMMA',55,'How brightness is recorded: normal, like a photo, like film, or the ITU-709 standard.','STANDARD|STILL|CINEMATONE1|CINEMATONE2|ITU709'),
P('BLACK GAMMA',55,'Detail in the dark parts.',C('RANGE',55,'Which dark parts it changes.','HIGH|MIDDLE|LOW'),L7('LEVEL',55,'Below 0 makes the dark parts darker, above 0 lifts them.')),
P('KNEE',56,'Keeps detail in very bright parts. With gamma STANDARD or STILL it works only at MANUAL.',C('MODE',56,'Set by the camcorder, or by hand.','AUTO|MANUAL'),V('AUTO SET: MAX POINT',56,'90% to 100%. The manual does not give the step size.'),C('AUTO SET: SENSITIVITY',56,'Sensitivity in AUTO.','HIGH|MIDDLE|LOW'),V('MANUAL SET: POINT',56,'75% to 105%. The manual does not give the step size.'),L7('MANUAL SET: SLOPE',56,'From −5 (gentle) to +5 (steep). At +5 the knee is off.',-5,5)),
S('COLOR MODE',56,'Kind of colours. Match it with the gamma.','STANDARD|STILL|CINEMATONE1|CINEMATONE2|PRO|ITU709 MATRIX|B/W'),
P('SATURATION',57,'Strength of the colours.',L7('SATURATION',57,'From light to dark colours.',-32,32)),
P('COLOR PHASE',57,'Moves all colours to green or red.',L7('COLOR PHASE',57,'Below 0 greener, above 0 redder.')),
P('COLOR DEPTH',57,'Depth of each colour. Higher is deeper.',...[['R','Red'],['G','Green'],['B','Blue'],['C','Cyan'],['M','Magenta'],['Y','Yellow']].map(([n,w])=>L7(n,57,w+'. Below 0 lighter, above 0 deeper.'))),
P('COLOR CORRECTION',[57,58],'Changes only the colours that you stored in two memories.',C('TYPE',57,'COLOR REVISION corrects the stored colours. COLOR EXTRACT shows the rest in black and white.','OFF|COLOR REVISION|COLOR EXTRACT'),C('MEMORY SELECTION',57,'Which memory is used.','1|2|1&2'),...[1,2].flatMap(m=>[N('MEMORY'+m+' COLOR: PHASE',58,'The colour: 0 purple, 8 red, 16 yellow, 24 green, 31 blue.',0,31,null),N('MEMORY'+m+' COLOR: PHASE RANGE',58,'0 chooses no colour, 1 a single colour, 31 many colours that look alike.',0,31,null),N('MEMORY'+m+' COLOR: SATURATION',58,'0 takes light and dark colours, 31 only dark ones.',0,31,null),X('MEMORY'+m+' COLOR: ONE PUSH SET',58,'Takes the colour in the middle of the marker.',['Set']),L7('MEMORY'+m+' REVISION: PHASE',58,'Corrects the colour. 0 does nothing.',-15,15),L7('MEMORY'+m+' REVISION: SATURATION',58,'Corrects the strength. 0 does nothing.',-15,15)])),
P('WB SHIFT',[58,59],'Small corrections on top of the white balance.',C('FILTER TYPE',58,'Correct like a film filter, or red and blue separately.','LB-CC|R-B'),L7('LB[COLOR TEMP]',58,'Below 0 bluer, above 0 redder.',-9,9),L7('CC[MG/GR]',59,'Below 0 greener, above 0 more magenta.',-9,9),L7('R GAIN',59,'Amount of red.',-9,9),L7('B GAIN',59,'Amount of blue.',-9,9)),
P('DETAIL',59,'Sharpness of edges.',L7('LEVEL',59,'Sharpness of edges.'),C('MANUAL SET: ON/OFF',59,'Set the items below by hand.','ON|OFF'),L7('MANUAL SET: V/H BALANCE',59,'Below 0 more vertical, above 0 more horizontal.',-2,2),C('MANUAL SET: B/W BALANCE',59,'TYPE1 more in dark parts, TYPE5 more in bright parts.','TYPE1|TYPE2|TYPE3|TYPE4|TYPE5'),N('MANUAL SET: LIMIT',59,'Highest amount of sharpening.',0,7,null),N('MANUAL SET: CRISPENING',59,'0 shallow, 7 deep.',0,7,null),N('MANUAL SET: HI-LIGHT DETAIL',59,'Sharpening in very bright parts.',0,4,null)),
P('COPY',[59,60],'Copies this profile to another number.',X('COPY',60,'Choose the number to copy to, then YES.',['Copy'])),
P('RESET',[59,60],'Puts this profile back.',X('RESET',60,'Puts this profile back.',['YES']))]};
const numText=(i,v)=>v==null?'':(v<0?'−'+-v:i.z&&v>0?'+'+v:String(v))+(i.u||'');
const optText=i=>i.by?'follow 60i/50i SEL and FILE FORMAT, see page '+[].concat(i.p).join(' and '):i.o?(i.o.length>20?i.o.length+' choices'+(i.d>=0?', factory '+i.o[i.d]:''):i.o.map((x,n)=>x+(n==i.d?' (factory)':'')).join(', ')):'a' in i?`${numText(i,i.a)} to ${numText(i,i.b)}${i.d==null?'':' (factory '+numText(i,i.d)+')'}`:i.run?i.o2.join(', '):i.show?i.show+' (factory)':'shown or entered on the camcorder';

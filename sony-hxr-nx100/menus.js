/* HXR-NX100 full menu: names, choices and factory values from pages 36, 47 to 59 and 74 to 92 of the operating guide. Explanations in our own words.
   Page: t name, p manual page, w text, i items. Item: o choices and d factory index (-1: none given), a/b/s/d range, run = something the camcorder does, show = shown or entered on the camcorder.
   by: choices that follow the version (60i or 50i) and the file format. */
const C=(n,p,w,list,x={})=>{const o=list.split('|');let d=-1;return{n,p,w,o:o.map((t,i)=>{if(t[0]=='*'){d=i;return t.slice(1)}return t}),d,...x}};
const N=(n,p,w,a,b,d,x={})=>({n,p,w,a,b,s:1,d,...x}),X=(n,p,w,o2)=>({n,p,w,run:1,o2}),V=(n,p,w,show='')=>({n,p,w,show}),BY=(n,p,w,by,x={})=>({n,p,w,by,...x});
const OO='*OFF|ON',ONF='*ON|OFF';
const FMT=['XAVC S HD','AVCHD'];
/* recording formats, pages 36, 56, 74, 75 and 81. The manual marks 60fps as the factory frame rate, for 60i only */
const TAB={
 rec:{'60i':[['1080/60p 50Mbps','1080/30p 50Mbps','1080/24p 50Mbps'],['1080/60p PS','*1080/60i FX','1080/60i FH','1080/60i HQ','1080/60i LP','1080/30p FX','1080/30p FH','1080/24p FX','1080/24p FH','720/60p FX','720/60p FH','720/60p HQ']],
  '50i':[['1080/50p 50Mbps','1080/25p 50Mbps'],['1080/50p PS','*1080/50i FX','1080/50i FH','1080/50i HQ','1080/50i LP','1080/25p FX','1080/25p FH','720/50p FX','720/50p FH','720/50p HQ']]},
 sq:{'60i':['1080/60p PS','1080/30p FX','1080/30p FH','*1080/24p FX','1080/24p FH'],'50i':['1080/50p PS','*1080/25p FX','1080/25p FH']},
 sqr:{'60i':['*60fps','30fps','15fps','8fps','4fps','2fps','1fps'],'50i':['50fps','25fps','12fps','6fps','3fps','2fps','1fps']},
 out:{'60i':['1080p/480i','720p/480i','*1080i/480i','480p','480i'],'50i':['1080p/576i','720p/576i','*1080i/576i','576p','576i']}};
const FN='– (no function)|LOW LUX|FOCUS MAGNIFIER|LAST SCENE REVIEW|WHT BAL|WB PRESET|WB SET|AE SHIFT|D. EXTENDER|STEADYSHOT|S&Q MOTION|AUTO MODE SET|SCENE SELECTION SET|NIGHTSHOT|IRIS PUSH AUTO|FACE DETECTION|COLOR BAR|PICTURE PROFILE|VOLUME|HISTOGRAM|ZEBRA|PEAKING|MARKER|CAMERA DATA DISPLAY|AUDIO LEVEL DISPLAY|DATA CODE|TC/UB DISPLAY|STATUS CHECK|REC LAMP|THUMBNAIL'.split('|');
const asg=(k,f)=>({n:'ASSIGN'+k,p:58,w:'Job of the ASSIGN'+k+' button.',o:FN,d:FN.indexOf(f)});
const L7=(n,p,w,a=-7,b=7)=>N(n,p,w,a,b,null,{z:1});
const P=(t,p,w,...i)=>({t,p,w,i});
const MENU={
'CAMERA SET':[
P('AGC LIMIT',77,'The highest gain that the camcorder may choose by itself.',C('AGC LIMIT',77,'Off, or a highest gain in steps of 3 dB. It does nothing when you set the gain by hand.','*OFF|24dB|21dB|18dB|15dB|12dB|9dB|6dB|3dB|0dB')),
P('WB PRESET',77,'The white balance you get at PRESET.',C('WB PRESET',[41,77],'The white balance you get at PRESET.','*OUTDOOR|INDOOR|MANU WB TEMP')),
P('WB OUTDOOR LEVEL',77,'Shifts the outdoor preset. Below 0 is bluer, above 0 is redder.',N('WB OUTDOOR LEVEL',77,'Below 0 is bluer, above 0 is redder.',-7,7,0,{z:1})),
P('WB TEMP SET',77,'Colour temperature for the MANU WB TEMP preset.',N('WB TEMP SET',[41,77],'In steps of 100K.',2300,15000,6500,{s:100,u:'K'})),
P('WB SET',78,'Measures white once and stores it in memory A or B.',X('WB SET',[42,78],'Fill the screen with a white object in the same light as your subject, then press SET.',['Measure white'])),
P('AE SHIFT',78,'Makes the automatic exposure a little brighter or darker. It does nothing when iris, shutter and gain are all manual.',C('ON/OFF',78,'Turns AE shift on or off.',OO),V('LEVEL',78,'From −2.0EV to +2.0EV. The manual does not give the step size.','0EV')),
P('D. EXTENDER',78,'Records at 2 times magnification.',C('D. EXTENDER',78,'Records at 2 times magnification.',OO)),
P('ZOOM SET',78,'How the zoom levers work.',C('ZOOM TYPE',78,'Optical only keeps full quality. Clear Image Zoom goes on to 24 times with little loss. Digital zoom goes on to 192 times with lower quality.','*OPTICAL ZOOM ONLY|ON[CLEAR IMAGE ZOOM]|ON[DIGITAL ZOOM]'),C('HANDLE ZOOM: ZOOM OPERATION',78,'Turns the zoom lever on the handle on or off.',ONF),N('HANDLE ZOOM: ZOOM SPEED',78,'Speed of the zoom lever on the handle.',1,8,3)),
P('STEADYSHOT',78,'Steadies a shaky picture. Active is stronger and zooms in 1.08 times. Choose OFF on a tripod.',C('STEADYSHOT',78,'Steadies a shaky picture.','*STANDARD|ACTIVE|OFF')),
P('CONVERSION LENS',79,'Adjusts image stabilisation and focus for a supported conversion lens, sold separately.',C('CONVERSION LENS',79,'For a supported conversion lens, sold separately.','*OFF|WIDE CONVERSION')),
P('FACE DETECTION',79,'Finds faces and focuses on them. Only with automatic focus.',C('FACE DETECTION',[34,79],'Finds faces and focuses on them.',OO)),
P('S&Q MOTION',55,'Slow and quick motion. Only in AVCHD, and not with FULL AUTO on. No sound is recorded.',BY('REC FORMAT',[56,74],'Recording format for slow and quick motion.','sq'),BY('FRAME RATE',[55,56,74],'Frames recorded per second. More frames than the format gives slow motion, fewer gives quick motion.','sqr'),X('EXECUTE',56,'Switches to slow and quick motion.',['EXECUTE'])),
P('AUTO MODE SET',79,'What the camcorder does with FULL AUTO on.',C('AUTO MODE SET',[45,79],'Auto, automatic scene recognition, or a scene that you choose.','*AUTO|INTELLIGENT AUTO|SCENE SELECTION')),
P('SCENE SELECTION SET',79,'The scene for SCENE SELECTION.',C('SCENE SELECTION SET',[45,46,79],'The scene for SCENE SELECTION.','NIGHT SCENE|SUNRISE & SUNSET|FIREWORKS|LANDSCAPE|*PORTRAIT|SPOTLIGHT|BEACH')),
P('AUTO BACK LIGHT',79,'Corrects a subject with light behind it by itself.',C('AUTO BACK LIGHT',79,'Corrects a subject with light behind it.',OO)),
P('VIDEO LIGHT',79,'When a video light on the Multi Interface Shoe goes on. The light is sold separately.',C('VIDEO LIGHT',79,'With the power, with recording, with recording and standby in between, or by itself.','*POWER LINK|REC LINK|REC LINK+STBY|AUTO')),
P('NIGHTSHOT LIGHT',79,'The infrared light at the front, for NIGHTSHOT. It reaches about 3 metres.',C('NIGHTSHOT LIGHT',[46,79],'The infrared light at the front.',ONF)),
P('COLOR BAR',80,'Shows and records colour bars, with a test tone if you like.',C('ON/OFF',80,'Shows and records colour bars.',OO),C('TONE',80,'A 1 kHz tone with the bars.',OO)),
P('PICTURE PROFILE',80,'Opens the picture profile menu.',C('PICTURE PROFILE',[47,80],'The picture profile in use.','OFF|PP1|PP2|PP3|*PP4|PP5|PP6',{pp:1}))],
'REC/OUT SET':[
P('REC SET',80,'What is recorded, and on which card.',C('FILE FORMAT',[36,75],'File format.','XAVC S HD|*AVCHD'),BY('REC FORMAT',[36,75],'Picture size, frame rate and bit rate. 24, 30 and 60 stand for 23.98, 29.97 and 59.94.','rec'),C('SIMUL/RELAY REC',[30,31,75],'Record on both cards at the same time, or go on with the second card when the first is full.','*OFF|SIMULTANEOUS REC|RELAY REC'),C('REC BUTTON SETTING',[31,75],'Which record button works on which card, with SIMULTANEOUS REC.','*Both buttons: cards A and B|START/STOP: card A, handle: card B|START/STOP: card B, handle: card A'),X('DV MODE',37,'Restarts the camcorder in DV mode, for standard definition. S&Q MOTION, PROTECT and DIVIDE are then not available.',['YES']),C('WIDE REC',[37,80],'Only in DV mode. OFF records in 4:3, ON in 16:9.',OO),X('CANCEL DV MODE',37,'Only in DV mode. Leaves DV mode. S&Q MOTION, REC SET and AVCHD AUDIO FORMAT go back to their factory values.',['YES'])),
P('VIDEO OUT',81,'The video outputs.',BY('HDMI',[66,81],'Resolution on HDMI OUT. The second value is for VIDEO OUT. The two do not give a picture at the same time.','out'),C('24p OUTPUT',[66,81],'60i models only. Signal on HDMI for 24p recordings. Only with HDMI at 1080p/480i.','24p|*60p'),C('DOWN CONVERT TYPE',81,'How a wide picture fits a 4:3 output: squeezed, with bars, or cut at the sides.','*SQUEEZE|LETTER BOX(16:9)|EDGE CROP'),C('WIDE CONVERT',81,'The same for DV recordings made with WIDE REC on.','*SQUEEZE|LETTER BOX(16:9)|EDGE CROP'),C('HDMI TC OUTPUT',82,'Sends the timecode over HDMI, as data. It is not in the picture.',OO),C('HDMI REC CONTROL',82,'An external recorder starts and stops with the camcorder.',OO))],
'AUDIO SET':[
P('VOLUME',82,'Playback volume.',V('VOLUME',[62,82],'Playback volume. The manual gives no scale.')),
P('AVCHD AUDIO FORMAT',82,'Sound format of AVCHD recordings.',C('AVCHD AUDIO FORMAT',82,'Sound format of AVCHD recordings.','*LINEAR PCM|DOLBY DIGITAL')),
P('AUDIO LIMIT',82,'Keeps loud peaks from distorting. Only with the AUTO/MAN switches at MAN.',C('AUDIO LIMIT',82,'Keeps loud peaks from distorting.',OO)),
P('INT MIC SET',83,'The built-in microphone.',C('INT MIC SENS',83,'NORMAL is usual for professional devices, HIGH for consumer devices.','*NORMAL|HIGH'),C('INT MIC WIND',83,'Cuts low tones to reduce wind noise.',OO)),
P('XLR SET',83,'The INPUT1 and INPUT2 jacks.',C('INPUT CH SELECT',[44,83],'Which input goes to which channel. INPUT1/INPUT1 records the first input on both channels.','INPUT1/INPUT1|*INPUT1/INPUT2'),C('XLR AGC LINK',83,'Automatic level for each channel by itself, or for both together as with stereo.','*SEPARATE|LINKED'),C('INPUT1 TRIM',83,'Fits the input to the sensitivity of the microphone. Not with the INPUT1 switch at LINE.','-18dB|-12dB|-6dB|*0dB|+6dB|+12dB'),C('INPUT2 TRIM',84,'Fits the input to the sensitivity of the microphone. Not with the INPUT2 switch at LINE.','-18dB|-12dB|-6dB|*0dB|+6dB|+12dB'),C('INPUT1 WIND',83,'Reduces wind noise on INPUT1. Not at LINE.',OO),C('INPUT2 WIND',84,'Reduces wind noise on INPUT2. Not at LINE.',OO))],
'DISPLAY SET':[
P('HISTOGRAM',84,'A graph of dark and bright parts.',C('HISTOGRAM',84,'A graph of dark and bright parts. ZEBRA POINT adds a line at the zebra level.','*OFF|ON|ON[ZEBRA POINT]')),
P('ZEBRA',85,'Stripes on parts that are as bright as the level or brighter. Not recorded.',C('ON/OFF',85,'Turns the stripes on or off.',OO),V('LEVEL',85,'70 to 100, or 100+. The manual does not give the step size.','70')),
P('PEAKING',85,'Coloured edges on what is sharp. Not recorded.',C('ON/OFF',85,'Coloured edges on what is sharp.',OO),C('COLOR',85,'Colour of the edges.','*WHITE|RED|YELLOW'),C('LEVEL',85,'Sensitivity.','HIGH|*MIDDLE|LOW')),
P('MARKER',85,'Guide lines on the screen. Not recorded.',C('ON/OFF',[85,86],'Turns the guide lines on or off.',OO),C('CENTER',[85,86],'A mark in the centre.',ONF),C('ASPECT',[85,86],'Lines for another picture shape.','*OFF|4:3|13:9|14:9|15:9|1.66:1|1.85:1|2.35:1'),C('SAFETY ZONE',[85,86],'Lines for the area that every TV shows.','*OFF|80%|90%'),C('GUIDEFRAME',[85,86],'A grid.',OO)),
P('FOCUS MAG RATIO',86,'How far FOCUS MAGNIFIER zooms in.',C('FOCUS MAG RATIO',[34,86],'The last choice goes from 4 to 8 times to off with each press.','×4.0|×8.0|*×4.0/×8.0')),
P('CAMERA DATA DISPLAY',86,'Shows iris, gain and shutter speed.',C('CAMERA DATA DISPLAY',86,'Shows iris, gain and shutter speed.',ONF)),
P('AUDIO LEVEL DISPLAY',87,'Shows the sound meters.',C('AUDIO LEVEL DISPLAY',87,'Shows the sound meters.',ONF)),
P('ZOOM DISPLAY',87,'Zoom position as a bar or a number.',C('ZOOM DISPLAY',87,'Zoom position as a bar or a number.','*BAR|NUMBER')),
P('FOCUS DISPLAY',87,'Focus distance in metres or feet.',C('FOCUS DISPLAY',[33,87],'Focus distance in metres or feet.','*METER|FEET')),
P('SHUTTER DISPLAY',87,'Shutter speed in seconds or degrees.',C('SHUTTER DISPLAY',87,'Shutter speed in seconds or degrees.','*SECOND|DEGREE')),
P('DATA CODE',87,'What you see during playback: date and time, or camera data.',C('DATA CODE',[63,87],'What you see during playback.','*OFF|DATE/TIME|CAMERA DATA')),
P('LCD BRIGHT',88,'Brightness of the LCD screen. The recording does not change. Only when you use the battery.',C('LCD BRIGHT',[76,88],'Brightness of the LCD screen.','*NORMAL|BRIGHT')),
P('VF BRIGHT',88,'Brightness of the viewfinder. The recording does not change.',C('VF BRIGHT',88,'Brightness of the viewfinder.','*NORMAL|BRIGHT')),
P('DISPLAY OUTPUT',88,'Shows the screen information on the LCD only, or on the HDMI and video outputs too.',C('DISPLAY OUTPUT',88,'Where the screen information is shown.','*LCD PANEL|ALL OUTPUT'))],
'TC/UB SET':[
P('TC/UB DISPLAY',88,'Shows timecode or user bits.',C('TC/UB DISPLAY',88,'Shows timecode or user bits.','*TC|U-BIT')),
P('TC PRESET',88,'Sets the timecode.',X('TC PRESET',[54,88],'Enter a start value, or set it to 00:00:00:00.',['PRESET','RESET'])),
P('UB PRESET',88,'Sets the user bits.',X('UB PRESET',[54,88],'Enter a value, or set it to 00 00 00 00.',['PRESET','RESET'])),
P('TC FORMAT',88,'60i models only. Drop frame keeps the timecode equal to real time. 24p and the 50i models always use NDF.',C('TC FORMAT',88,'Drop frame or non-drop frame.','*DF|NDF')),
P('TC RUN',89,'The timecode runs only while you record, or all the time.',C('TC RUN',89,'REC RUN: only while you record. FREE RUN: all the time.','*REC RUN|FREE RUN')),
P('TC MAKE',89,'Starts from your own value, or goes on from the last timecode on the card.',C('TC MAKE',89,'REGENERATE goes on from the last timecode on the card.','*PRESET|REGENERATE')),
P('UB TIME REC',89,'Saves the real time in the user bits.',C('UB TIME REC',89,'Saves the real time in the user bits.',OO))],
'OTHERS':[
P('STATUS CHECK',90,'Shows your settings, the cards and the battery.',X('STATUS CHECK',[64,90],'Shows your settings, the cards and the battery.',['Show'])),
P('CAMERA PROFILE',90,'Saves all your settings on a card, or loads them. A card holds up to 99. Profiles of 50i and 60i models cannot be mixed.',X('CAMERA PROFILE',90,'Load, save or delete on this card.',['MEMORY CARD A','MEMORY CARD B'])),
P('ASSIGN BUTTON',90,'Gives a job to each of the five ASSIGN buttons.',asg(1,'WB SET'),asg(2,'STATUS CHECK'),asg(3,'LOW LUX'),asg(4,'LAST SCENE REVIEW'),asg(5,'FOCUS MAGNIFIER')),
P('CLOCK SET',90,'Date and time.',V('CLOCK SET',[22,90],'Area, summer time, date and time.')),
P('AREA SET',90,'Time difference when you travel. The clock keeps running.',V('AREA SET',90,'Time difference when you travel.')),
P('SUMMERTIME',91,'Moves the clock one hour forward.',C('SUMMERTIME',91,'Moves the clock one hour forward.',OO)),
P('LANGUAGE',91,'Language of the screen.',V('LANGUAGE',91,'Language of the screen.')),
P('DATE REC',91,'Records the date and time in the picture. Only with an interlaced format.',C('DATE REC',91,'Records the date and time in the picture.',OO)),
P('BEEP',91,'Sound when you start or stop, or when there is a warning.',C('BEEP',91,'Sound when you start or stop, or when there is a warning.',OO)),
P('REC LAMP',91,'Recording lamp on the camcorder.',C('REC LAMP',91,'Recording lamp on the camcorder.',ONF)),
P('REMOTE CONTROL',91,'Infrared remote control.',C('REMOTE CONTROL',91,'Infrared remote control.',ONF)),
P('MEDIA FORMAT',91,'Empties a card and prepares it.',X('MEDIA FORMAT',[70,91],'This erases everything on the card.',['MEMORY CARD A','MEMORY CARD B'])),
P('REPAIR IMAGE DB FILE',91,'Repairs the list of recordings on a card.',X('REPAIR IMAGE DB FILE',[71,91],'Repairs the list of recordings on a card.',['MEMORY CARD A','MEMORY CARD B'])),
P('USB CONNECT',91,'Starts the USB connection by hand.',X('USB CONNECT',91,'Use this if the camcorder does not ask by itself after you plug in the cable.',['Connect'])),
P('USB LUN SET',91,'Choose SINGLE only if the computer cannot connect with MULTI.',C('USB LUN SET',91,'Choose SINGLE only if MULTI does not work.','*MULTI|SINGLE')),
P('OPERATION TIME',92,'Hours of use, in steps of 10.',V('OPERATION TIME',92,'Hours of use, in steps of 10.')),
P('VERSION DISPLAY',92,'Shows the software version.',V('VERSION DISPLAY',92,'Shows the software version.')),
P('INITIALIZE',92,'Puts all settings back, the clock included. Picture profiles stay as they are.',X('INITIALIZE',92,'Puts all settings back, the clock included.',['Reset']))],
'EDIT':[
P('PROTECT',77,'Locks recordings so they cannot be deleted.',X('PROTECT',[68,77],'Choose the recordings to lock.',['Choose recordings'])),
P('DIVIDE',77,'Cuts a recording in two. Only AVCHD.',X('DIVIDE',[68,77],'Cuts a recording in two. XAVC S HD and DV recordings cannot be cut.',['Choose a recording'])),
P('DELETE',77,'Deletes recordings.',X('DELETE',[69,77],'Choose up to 100 recordings to delete.',['Choose recordings']))],
'PICTURE PROFILE':[
P('BLACK LEVEL',49,'Brightness of black.',L7('BLACK LEVEL',49,'Brightness of black.',-15,15)),
P('GAMMA',49,'How brightness is recorded. The CINEMATONE curves look like film.',C('GAMMA',49,'How brightness is recorded.','STANDARD|STILL|CINEMATONE1|CINEMATONE2|ITU709')),
P('BLACK GAMMA',49,'Detail in the dark parts.',C('RANGE',49,'Which dark parts it changes.','HIGH|MIDDLE|LOW'),L7('LEVEL',49,'Below 0 makes the dark parts darker, above 0 lifts them.')),
P('KNEE',50,'Keeps detail in very bright parts.',C('MODE',50,'Set by the camcorder, or by hand.','AUTO|MANUAL'),N('AUTO SET: MAX POINT',50,'Highest point where it starts, in AUTO.',90,100,null,{u:'%'}),C('AUTO SET: SENSITIVITY',50,'Sensitivity in AUTO.','HIGH|MIDDLE|LOW'),V('MANUAL SET: POINT',50,'75% to 105%. The manual does not give the step size.'),L7('MANUAL SET: SLOPE',50,'From −5 (gentle) to +5 (steep). At +5 the knee is off.',-5,5)),
P('COLOR MODE',50,'Kind of colours. Match it with the gamma.',C('COLOR MODE',50,'Kind of colours.','STANDARD|STILL|CINEMATONE1|CINEMATONE2|PRO|ITU709 MATRIX|B/W')),
P('SATURATION',51,'Strength of the colours.',L7('SATURATION',51,'From light to dark colours.',-32,32)),
P('COLOR PHASE',51,'Moves all colours to green or red.',L7('COLOR PHASE',51,'Below 0 greener, above 0 redder.')),
P('COLOR DEPTH',51,'Depth of each colour. Higher is deeper and darker.',...[['R','Red'],['G','Green'],['B','Blue'],['C','Cyan'],['M','Magenta'],['Y','Yellow']].map(([n,w])=>L7(n,51,w+'. Below 0 lighter, above 0 deeper.'))),
P('COLOR CORRECTION',51,'Changes only the colours that you stored in two memories.',C('TYPE',[51,52],'COLOR REVISION corrects the stored colours. COLOR EXTRACT shows the rest in black and white.','OFF|COLOR REVISION|COLOR EXTRACT'),C('MEMORY SELECTION',[51,52],'Which memory is used.','1|2|1&2'),...[1,2].flatMap(m=>[N('MEMORY'+m+' COLOR: PHASE',[51,52],'The colour: 0 purple, 8 red, 16 yellow, 24 green, 31 blue.',0,31,null),N('MEMORY'+m+' COLOR: PHASE RANGE',[51,52],'0 chooses no colour, 1 a single colour, 31 many colours that look alike.',0,31,null),N('MEMORY'+m+' COLOR: SATURATION',[51,52],'0 takes light and dark colours, 31 only dark ones.',0,31,null),X('MEMORY'+m+' COLOR: ONE PUSH SET',[51,52],'Takes the colour in the middle of the picture.',['Set']),L7('MEMORY'+m+' REVISION: PHASE',[51,52],'Corrects the colour. 0 does nothing.',-15,15),L7('MEMORY'+m+' REVISION: SATURATION',[51,52],'Corrects the strength. 0 does nothing.',-15,15)])),
P('WB SHIFT',53,'Small corrections on top of the white balance.',C('FILTER TYPE',53,'Correct like a film filter, or red and blue separately.','LB-CC|R-B'),L7('LB[COLOR TEMP]',53,'Below 0 bluer, above 0 redder.',-9,9),L7('CC[MG/GR]',53,'Below 0 greener, above 0 more magenta.',-9,9),L7('R GAIN',53,'Amount of red.',-9,9),L7('B GAIN',53,'Amount of blue.',-9,9)),
P('DETAIL',53,'Sharpness of edges.',L7('LEVEL',53,'Sharpness of edges.'),C('MANUAL SET: ON/OFF',53,'Set the items below by hand.','ON|OFF'),L7('MANUAL SET: V/H BALANCE',53,'Below 0 more vertical, above 0 more horizontal.',-2,2),C('MANUAL SET: B/W BALANCE',53,'TYPE1 more in dark parts, TYPE5 more in bright parts.','TYPE1|TYPE2|TYPE3|TYPE4|TYPE5'),N('MANUAL SET: LIMIT',53,'Highest amount of sharpening.',0,7,null),N('MANUAL SET: CRISPENING',53,'0 shallow, 7 deep.',0,7,null),N('MANUAL SET: HI-LIGHT DETAIL',53,'Sharpening in very bright parts.',0,4,null)),
P('COPY',54,'Copies this profile to another number.',X('COPY',54,'Choose the number to copy to, then YES.',['Copy'])),
P('RESET',54,'Puts this profile back.',X('RESET',54,'Puts this profile back.',['YES','NO']))]};
const numText=(i,v)=>v==null?'':(v<0?'−'+-v:i.z&&v>0?'+'+v:String(v))+(i.u||'');
const optText=i=>i.by?'follow the version (60i or 50i)'+(i.by=='rec'?' and FILE FORMAT':'')+', see page '+[].concat(i.p).join(' and '):i.o?(i.o.length>20?i.o.length+' choices'+(i.d>=0?', factory '+i.o[i.d]:''):i.o.map((x,n)=>x+(n==i.d?' (factory)':'')).join(', ')):'a' in i?`${numText(i,i.a)} to ${numText(i,i.b)}${i.d==null?'':' (factory '+numText(i,i.d)+')'}`:i.run?i.o2.join(', '):i.show?i.show+' (factory)':'shown or entered on the camcorder';

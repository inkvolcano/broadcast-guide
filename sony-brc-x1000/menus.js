/* Sony BRC-X1000 on-screen menu. Source: Operating Instructions C-455-100-12(1), Sony, p. 29 to 44, 55 to 59 and 63. Shared by the guide page and menu.html.
   Item: n name, l indent, o choices, r [lowest, highest, step], u unit, plus = show +, d factory value (left out when the manual gives none), f shown only when f(value getter) is true, w meaning, p page, tx text for a long list of choices.
   sh: 1 SPEED, 2 MAX SPEED, 3 MIN SPEED. ro = only shown. s: 1 = saved in every preset, 2 = only applied at start-up from preset 1 (p. 58, 59). h = heading line, gap = empty line, as drawn. */
const OO=['OFF','ON'],HI=(x,a)=>a.includes(x),EM=v=>v('EXPOSURE','MODE'),
AE=v=>EM(v)!='MANUAL',AI=v=>HI(EM(v),['FULL AUTO','IRIS Pri']),
ST={60:'1/8,1/15,1/30,1/50,1/60,1/90,1/100,1/125,1/180,1/250,1/350,1/500,1/725,1/1000,1/1500,1/2000,1/3000,1/4000,1/6000,1/10000'.split(','),50:'1/6,1/12,1/25,1/30,1/50,1/60,1/100,1/120,1/150,1/215,1/300,1/425,1/600,1/1000,1/1250,1/1750,1/2500,1/3500,1/6000,1/10000'.split(','),24:'1/6,1/12,1/24,1/25,1/40,1/48,1/50,1/60,1/96,1/100,1/120,1/144,1/192,1/200,1/288,1/400,1/576,1/1200,1/2400,1/4800,1/10000'.split(',')},
MAXFROM={60:'1/30',50:'1/25',24:'1/24'},
/* factory shutter speeds for each frame rate, p. 55: SPEED and MIN SPEED, MAX SPEED */
FS={60:['1/60','1/2000'],30:['1/30','1/2000'],50:['1/50','1/1750'],25:['1/25','1/1750'],24:['1/48','1/1200']},
/* HDMI sizes for each position of SYSTEM SELECT, p. 57 */
VM={0:['3840×2160','1920×1080'],1:['1920×1080'],4:['1280×720'],7:['640×480']},VMS={0:0,8:0,E:0,1:1,2:1,9:1,A:1,F:1,4:4,C:4,7:7},
DEG=(a,b)=>['END',...[...Array(Math.abs(b-a)+1)].map((_,i)=>{const x=a+(b>a?i:-i);return (x<0?'−':'')+Math.abs(x)+'°'})],
MX=v=>v('COLOR','MATRIX')!='OFF',DM=v=>v('DETAIL','MODE')!='AUTO',KN=v=>v('KNEE','SETTING')!='OFF',KM=v=>KN(v)&&v('KNEE','KNEE MODE')!='AUTO',GP=v=>v('GAMMA/VISIBILITY ENHANCER','SELECT')=='PATTERN',NR=v=>v('PICTURE/OPTICAL FILTER','NOISE REDUCTION')=='ADVANCED',PL=v=>v('PAN TILT/ZOOM','PAN')=='ON',TL=v=>v('PAN TILT/ZOOM','TILT')=='ON';
const MENU={
'EXPOSURE':{p:31,w:'How bright the picture is.',i:[
{n:'MODE',o:['FULL AUTO','MANUAL','SHUTTER Pri','IRIS Pri','GAIN Pri'],d:0,s:1,p:31,w:'Who sets the exposure. FULL AUTO: the camera sets everything. MANUAL: you set gain, shutter speed and iris. SHUTTER Pri: you set the shutter speed. IRIS Pri: you set the iris. GAIN Pri: you set the gain. The items below change with this choice.'},
{gap:1,f:v=>EM(v)=='FULL AUTO'},
{n:'GAIN',r:[-3,33,3],u:'dB',d:0,s:1,p:31,f:v=>HI(EM(v),['MANUAL','GAIN Pri']),w:'How much the picture is amplified. Higher is brighter. Only in MANUAL and GAIN Pri.'},
{n:'SPEED',sh:1,s:1,p:[31,32,55],f:v=>HI(EM(v),['MANUAL','SHUTTER Pri']),w:'The shutter speed. The list depends on the frame rate of the video format. Only in MANUAL and SHUTTER Pri.'},
{n:'IRIS',o:'F2.8,F3.1,F3.4,F3.7,F4.0,F4.4,F4.8,F5.2,F5.6,F6.2,F6.8,F7.3,F8.0,F8.7,F9.6,F10,F11'.split(','),d:0,s:1,p:32,f:v=>HI(EM(v),['MANUAL','IRIS Pri']),w:'The opening of the lens. F2.8 is the widest. Only in MANUAL and IRIS Pri.'},
{n:'AE SPEED',r:[1,48,1],d:1,s:1,p:32,f:AE,w:'How fast the automatic exposure reacts when the light changes. 1 is standard, 48 is slow.'},
{n:'EX-COMP',o:OO,d:0,s:1,p:32,f:AE,w:'Turn this on to make the automatic exposure a little brighter or darker.'},
{n:'LEVEL',l:1,r:[-7,7,1],plus:1,d:0,s:1,p:32,f:v=>AE(v)&&v('EXPOSURE','EX-COMP')=='ON',w:'How much brighter or darker. Only shown when EX-COMP is ON.'},
{gap:1,f:v=>AE(v)&&v('EXPOSURE','EX-COMP')!='ON'},
{n:'GAIN LIMIT',o:['9dB','12dB','15dB','18dB','21dB','24dB','OFF'],d:6,s:1,p:32,f:v=>HI(EM(v),['FULL AUTO','SHUTTER Pri','IRIS Pri']),w:'The most gain the automatic exposure may use. OFF means no limit. It cannot be lower than POINT POSITION.'},
{n:'GAIN POINT',o:OO,d:0,s:1,p:32,f:AI,w:'Limits noise in the dark. When the gain reaches POINT POSITION, the camera first uses a slower shutter speed. When that reaches MIN SPEED, the gain goes up again.'},
{n:'POINT POSITION',l:1,r:[0,24,3],u:'dB',d:0,s:1,p:32,f:v=>AI(v)&&v('EXPOSURE','GAIN POINT')=='ON',w:'The gain at which the shutter speed starts to slow down. The manual says it cannot be lower than GAIN.'},
{gap:1,f:v=>AI(v)&&v('EXPOSURE','GAIN POINT')!='ON'},
{n:'MAX SPEED',sh:2,s:1,p:[32,55],f:v=>HI(EM(v),['FULL AUTO','GAIN Pri','IRIS Pri']),w:'The fastest shutter speed the automatic exposure may use. It cannot be slower than MIN SPEED.'},
{n:'MIN SPEED',sh:3,s:1,p:[32,33,55],f:v=>HI(EM(v),['FULL AUTO','GAIN Pri','IRIS Pri']),w:'The slowest shutter speed the automatic exposure may use. It cannot be faster than MAX SPEED.'},
{n:'BACK LIGHT',o:OO,d:0,s:1,p:33,f:AE,w:'Makes a subject brighter that has a light behind it. The same as the BACK LIGHT button.'},
{n:'SPOT LIGHT',o:OO,d:0,s:1,p:33,f:AE,w:'Makes the exposure darker when a part is very bright, such as a face in a spotlight. It does not work while BACK LIGHT is ON.'}]},
'COLOR':{p:33,w:'White balance and colour.',i:[
{n:'WHITE BALANCE MODE',o:['AUTO1','AUTO2','INDOOR','OUTDOOR','ONE PUSH','MANUAL'],d:0,s:1,p:33,w:'AUTO1: close to what you see. AUTO2: the true colours of the objects, without the tint of the light. INDOOR: fixed for 3200 K. OUTDOOR: fixed for 5800 K. ONE PUSH: aim at something large and white and press HOME. MANUAL: you set red and blue.'},
{n:'SPEED',l:1,r:[1,5,1],d:3,s:1,p:34,f:v=>HI(v('COLOR','WHITE BALANCE MODE'),['AUTO1','AUTO2']),w:'How fast the automatic white balance reacts. 5 is the fastest, 1 the slowest.'},
{n:'OFFSET',l:1,r:[-7,7,1],plus:1,d:0,s:1,p:34,f:v=>HI(v('COLOR','WHITE BALANCE MODE'),['AUTO1','AUTO2','ONE PUSH']),w:'Shifts the white balance. Minus is bluer, plus is redder.'},
{n:'R.GAIN',l:1,r:[-128,127,1],plus:1,d:0,s:1,p:34,f:v=>v('COLOR','WHITE BALANCE MODE')=='MANUAL',w:'The amount of red, by hand.'},
{n:'B.GAIN',l:1,r:[-128,127,1],plus:1,d:0,s:1,p:34,f:v=>v('COLOR','WHITE BALANCE MODE')=='MANUAL',w:'The amount of blue, by hand.'},
{n:'MATRIX',o:OO,d:1,p:34,w:'Makes parts of the colour range stronger or weaker without changing white. ON shows the items below.'},
{n:'SELECT',l:1,o:['STD','HIGH SAT','FL LIGHT','MOVIE','STILL','CINEMA','PRO','ITU709','B/W'],d:0,s:1,p:34,f:MX,w:'A ready-made colour setting.'},
{n:'LEVEL',l:1,r:[0,14,1],d:4,s:1,p:34,f:MX,w:'How strong the colours are. Higher is stronger.'},
{n:'PHASE',l:1,r:[-7,7,1],plus:1,d:0,s:1,p:34,f:MX,w:'Shifts the colour tone of the whole picture.'},
...['R-G','R-B','G-R','G-B','B-R','B-G'].map(n=>({n,l:1,r:[-99,99,1],plus:1,d:0,s:1,p:34,f:MX,w:'Fine adjustment of the hue, for the pair '+n+'.'}))]},
'DETAIL':{p:34,w:'How sharp the outlines look.',i:[
{n:'MODE',o:['AUTO','MANUAL'],d:0,s:1,p:34,w:'AUTO sets the outlines by itself and shows only LEVEL. MANUAL shows all items.'},
{n:'LEVEL',l:1,r:[-7,8,1],plus:1,d:0,s:1,p:34,w:'How strong the outlines are. Higher is sharper.'},
{n:'BAND WIDTH',l:1,o:['DEFAULT','LOW','MIDDLE','HIGH','WIDE'],d:0,s:1,p:34,f:DM,w:'Which range of detail is made stronger.'},
{n:'CRISPENING',l:1,r:[0,7,1],d:3,s:1,p:34,f:DM,w:'Higher leaves out very fine detail, so there is less noise. Lower adds fine detail and more noise.'},
{n:'H/V BALANCE',l:1,r:[-2,2,1],plus:1,d:0,s:1,p:34,f:DM,w:'The balance between horizontal and vertical correction. Higher gives more horizontal.'},
{n:'B/W BALANCE',l:1,o:['TYPE1','TYPE2','TYPE3','TYPE4','TYPE5'],d:2,s:1,p:35,f:DM,w:'TYPE1 gives more black outlines, TYPE5 more white ones.'},
{n:'LIMIT',l:1,r:[0,7,1],d:3,s:1,p:35,f:DM,w:'The most outline that may be added.'},
{n:'HIGHLIGHT DETAIL',l:1,r:[0,4,1],d:0,s:1,p:35,f:DM,w:'Outlines on brightly lit things. Higher is stronger.'},
{n:'SUPER LOW',l:1,r:[0,7,1],d:3,s:1,p:35,f:DM,w:'Outlines in the lowest range. Higher gives more contrast.'}]},
'KNEE':{p:35,w:'Keeps detail in very bright parts.',i:[
{n:'SETTING',o:OO,d:1,s:1,p:35,w:'Turns the knee on. ON shows the items below.'},
{n:'KNEE MODE',l:1,o:['AUTO','MANUAL'],d:0,s:1,p:35,f:KN,w:'AUTO follows the brightness of the picture. MANUAL lets you set it.'},
{n:'KNEE SLOPE',l:2,r:[-7,7,1],plus:1,d:7,s:1,p:35,f:KM,w:'How strongly the bright parts are compressed. Only in MANUAL.'},
{n:'KNEE POINT',l:2,r:[0,12,1],d:5,s:1,p:35,f:KM,w:'The brightness at which it starts. Only in MANUAL.'}]},
'GAMMA/VISIBILITY ENHANCER':{p:36,w:'The curve between dark and light.',i:[
{h:'GAMMA'},
{n:'SELECT',l:1,o:['STD','STRAIGHT','PATTERN','MOVIE','STILL','CINE1','CINE2','CINE3','CINE4','ITU709'],d:0,s:1,p:36,w:'The basic curve. STD is the same as MOVIE. STRAIGHT is a straight line. PATTERN is one of 512 stored curves. CINE1 gives a soft, quiet look, and CINE2 is like it but stays within 100% video. CINE3 and CINE4 have more contrast. ITU709 follows that standard.'},
{n:'PATTERN',l:2,r:[0,51,1],d:25,s:1,p:36,f:GP,w:'The first digits of the curve number. Only when SELECT is PATTERN.'},
{n:'PATTERN FINE',l:2,r:[0,9,1],d:6,s:1,p:36,f:GP,w:'The last digit of the curve number. With PATTERN 0 you cannot choose 0, and with PATTERN 51 nothing above 2.'},
{n:'OFFSET',l:1,r:[-64,64,1],plus:1,d:0,s:1,p:36,w:'Moves the output level of the curve.'},
{n:'LEVEL',l:1,r:[-7,7,1],plus:1,d:0,s:1,p:36,w:'How strong the correction of the curve is.'},
{n:'BLACK GAMMA',l:1,r:[-7,7,1],plus:1,d:0,s:1,p:36,w:'Shows more in the dark parts, or hides noise in them.'},
{n:'BLACK GAMMA RANGE',l:1,o:['LOW','MIDDLE','HIGH'],d:0,s:1,p:36,w:'How far up BLACK GAMMA works. LOW is a small range, HIGH a large one.'},
{n:'BLACK LEVEL',l:1,r:[-48,48,1],plus:1,d:0,s:1,p:36,w:'The master black level.'},
{gap:1},{h:'VISIBILITY ENHANCER'},
{n:'SETTING',l:1,o:OO,d:0,s:1,p:36,w:'Adapts light and dark to the scene.'},
{n:'EFFECT',l:1,r:[-3,3,1],plus:1,d:0,s:1,p:36,w:'The brightness of the shadows.'}]},
'FOCUS':{p:37,w:'How the camera focuses.',i:[
{n:'MODE',o:['AUTO','MANUAL'],d:0,s:1,p:37,w:'AUTO focuses by itself. MANUAL uses FAR and NEAR on the remote. Use MANUAL for white walls, things behind glass, horizontal stripes, bright reflections and night scenes.'}]},
'PICTURE/OPTICAL FILTER':{p:37,w:'Noise, flicker, the ND filter and the infrared filter.',i:[
{h:'PICTURE'},
{n:'NOISE REDUCTION',l:1,o:['OFF','1','2','3','4','5','ADVANCED'],d:3,s:1,p:37,w:'Removes noise. ADVANCED lets you set 2D and 3D separately.'},
{n:'2D NR LEVEL',l:2,o:['OFF','1','2','3','4','5'],d:3,s:1,p:37,f:NR,w:'Strength of the 2D noise reduction. Only with ADVANCED.'},
{n:'3D NR LEVEL',l:2,o:['OFF','1','2','3','4','5'],d:3,s:1,p:37,f:NR,w:'Strength of the 3D noise reduction. Only with ADVANCED.'},
{n:'FLICKER CANCEL',l:1,o:OO,d:0,s:1,p:[37,38],w:'Removes flicker from lamps. If it does not help, use the shutter speed. Sony advises OFF where nothing flickers, such as outdoors.'},
{gap:1},{h:'OPTICAL FILTER'},
{n:'ND FILTER',l:1,o:['OFF','1/4','1/16','1/64'],d:0,s:1,p:38,w:'A grey filter inside the camera that lets in less light. 1/4 lets a quarter of the light through, 1/16 a sixteenth and 1/64 a sixty-fourth.'},
{n:'IR CUT FILTER',l:1,o:['NIGHT','DAY'],d:1,s:1,p:38,w:'DAY blocks infrared light. NIGHT lets it in, for the dark, and the picture is black and white.'}]},
'PAN TILT/ZOOM':{p:38,w:'Limits and speed of the movement, and the zoom range.',i:[
{h:'PAN TILT'},{h:'LIMIT',l:1},
{n:'PAN',l:2,o:OO,s:2,p:38,w:'Limits how far the camera turns sideways. Set the limits before you save positions.'},
{n:'LEFT',l:3,o:DEG(169,-169),tx:'END (170°), or 169° to −169° in steps of 1°',s:2,p:[38,39],f:PL,w:'The limit on the left. 0° is straight ahead, and left of that is plus.'},
{n:'RIGHT',l:3,o:DEG(-169,169),tx:'END (−170°), or −169° to 169° in steps of 1°',s:2,p:[38,39],f:PL,w:'The limit on the right. 0° is straight ahead, and right of that is minus.'},
{n:'TILT',l:2,o:OO,s:2,p:38,w:'Limits how far the camera tilts.'},
{n:'DOWN',l:3,o:DEG(-29,89),tx:'END (30° down), or −29° to 89° in steps of 1°',s:2,p:[38,39],f:TL,w:'The lowest tilt. 0° is level.'},
{n:'UP',l:3,o:DEG(89,-29),tx:'END (90° up), or 89° to −29° in steps of 1°',s:2,p:[38,39],f:TL,w:'The highest tilt. 0° is level.'},
{n:'RAMP CURVE',l:1,o:['MODE1','MODE2','MODE3'],d:1,s:2,p:39,w:'How quickly the camera speeds up and slows down. MODE1 is quicker, MODE2 is standard, MODE3 is slower.'},
{n:'PAN TILT SLOW',l:1,o:OO,d:0,p:39,w:'ON makes pan and tilt slower.'},
{h:'ZOOM'},
{n:'CLEAR IMAGE ZOOM',l:1,o:OO,d:0,s:1,p:[7,39],w:'OFF: only the optical zoom, up to 12×. ON: goes on to 18× in 4K and 24× in HD.'}]},
'VIDEO OUT':{p:40,w:'The HDMI picture and the timing of the video.',i:[
{h:'HDMI'},
{n:'VIDEO MODE',l:1,vm:1,s:2,p:[40,57],w:'The picture size on HDMI. You can only choose when SYSTEM SELECT on the back is at a 4K format. Then HDMI can give 4K or HD.'},
{n:'COLOR SPACE',l:1,o:['YCbCr','RGB'],d:0,s:2,p:40,w:'The kind of colour signal on HDMI.'},
{gap:1},{h:'H PHASE'},
{n:'H PHASE',l:1,r:[0,95,1],d:3,s:2,p:40,w:'Lines up the picture with the signal on EXT SYNC IN, in steps of 10.'},
{n:'H PHASE FINE',l:1,r:[0,9,1],d:0,s:2,p:40,w:'The same in steps of 1. Past 9 or below 0, H PHASE moves along. One step is 0.0135 µs.'}]},
'SYSTEM':{p:40,w:'Settings for the camera itself.',i:[
{n:'IMG FLIP',o:OO,d:0,p:40,w:'Turns the picture upside down, for a camera on the ceiling. It works after you turn the camera off and on. It erases all presets and PTZ traces and resets the pan and tilt limits.'},
{n:'PAN REVERSE',o:OO,d:0,s:2,p:40,w:'Turns the pan direction around. It goes ON by itself when the camera starts with IMG FLIP at ON, and OFF when it starts with IMG FLIP at OFF.'},
{n:'TILT REVERSE',o:OO,d:0,s:2,p:40,w:'Turns the tilt direction around. It also follows IMG FLIP when the camera starts.'},
{n:'IR RECEIVE',o:OO,d:1,s:2,p:40,w:'Lets the camera listen to the infrared remote. You cannot turn it off with that same remote.'},
{n:'TALLY MODE',o:['OFF','LOW','HIGH'],d:1,s:2,p:41,w:'The brightness of the front tally lamp. The one at the back is always equally bright. With OFF both stay dark.'},
{n:'TELE CONVERT MODE',o:['OFF','2x'],d:0,s:2,p:41,w:'Makes everything twice as large. Only when SYSTEM SELECT is at a 1920×1080 format.'},
{n:'PRESET MODE',o:['MODE1','MODE2','TRACE'],d:0,p:41,w:'What the POSITION buttons do. MODE1: recall the position and the camera settings. MODE2: recall only pan, tilt, zoom and focus. TRACE: record and play movements.'},
{gap:1},
{n:'VERSION',ro:1,val:'2.00',p:41,w:'The software version of the camera. The manual is for version 2.00, so that is what the copy shows.'}]},
'NETWORK':{p:41,w:'Shows the network settings. You cannot change them here.',i:[
{n:'IPv4 ADDRESS',ro:1,val:'192.168.0.100',p:41,w:'The IP address. You change it with the program RM-IP Setup Tool or RM-IP10 Setup Tool on a computer.'},
{n:'SUBNET MASK',ro:1,val:'255.255.255.0',p:41,w:'The subnet mask.'},
{n:'GATEWAY',ro:1,val:'0.0.0.0',p:41,w:'The gateway.'},
{n:'MAC ADDRESS',ro:1,val:'',p:41,w:'The MAC address. It is different for each camera, so it stays empty here.'},
{n:'NAME',ro:1,val:'CAM1',p:41,w:'The name of the camera.'}]},
'PICTURE PROFILE':{p:42,w:'Six ready-made looks.',i:[
{n:'PROFILE NUMBER',o:['PP1','PP2','PP3','PP4','PP5','PP6'],p:42,w:'PP1 uses the MOVIE gamma, PP2 STILL, PP3 ITU709 gamma with natural colours, PP4 the ITU-709 standard colours, PP5 CINE1 and PP6 CINE2.'},
{n:'RECALL:EXECUTE',l:1,ex:1,p:42,w:'Press HOME to load the profile. It changes settings in GAMMA, KNEE, COLOR and DETAIL. You can still adjust them. Save a preset to keep the result.'}]},
'PTZ TRACE':{p:43,w:'Record a movement and play it again.',trace:1,i:[
{n:'TRACE NO',r:[1,16,1],p:43,w:'Which of the 16 recordings to record, play or delete.'},
{n:'RECORD',c:'SET START POSITION',ex:1,p:43,w:'Press HOME. Move the camera to where it should start and press HOME again. Now pan, tilt or zoom. Press HOME to stop. It stops by itself after 180 seconds.'},
{n:'PLAY',c:'RECALL START POSITION',ex:1,p:43,w:'Press HOME. The camera goes to the start position. Press HOME again to play. Moving the camera yourself stops it.'},
{n:'DELETE',c:'EXECUTE',ex:1,p:44,w:'Press HOME to delete the recording.'},
{n:'RECORDED TRACE NO',ro:1,p:43,w:'The numbers that hold a recording.'},
{n:'ELAPSED TIME(SEC)',ro:1,p:43,w:'The time while recording or playing, in seconds. The most is 180.'}]}
};
const PAGES=Object.keys(MENU),num=(i,x)=>x==null?'':(i.plus&&x>0?'+':x<0?'−':'')+Math.abs(x)+(i.u||'');
/* choices and factory value in words */
const NF='. The manual gives no factory value.';
const optText=i=>i.sh?(i.sh==2?'From '+MAXFROM[60]:'From 1/8')+' to 1/10000 in 59.94 and 29.97 Hz formats, with other steps at 50, 25 and 23.98. Factory at 59.94: '+FS[60][i.sh==2?1:0]:i.vm?'With SYSTEM SELECT at 0, 8 or E: 3840×2160 (factory) or 1920×1080. In other positions it is fixed':i.tx?i.tx+NF:i.r?num(i,i.r[0])+' to '+num(i,i.r[1])+(i.r[2]>1?' in steps of '+i.r[2]:'')+(i.d!=null?'. Factory: '+num(i,i.d):''):i.o?i.o.join(', ')+(i.d!=null?'. Factory: '+i.o[i.d]:NF):'';

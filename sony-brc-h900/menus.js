/* Sony BRC-H900 on-screen menu. Source: Operating Instructions, Sony, p. 29 to 44 (screens) and 76 to 80 (factory values, what a preset saves). Shared by the guide page and menu.html.
   Item: n name, l indent, o choices, r [lowest, highest, step], u unit, plus = show +, z digits as drawn, d factory value (left out when the manual gives none), f shown only when f(value getter) is true, w meaning, p page, tx text for a long list of choices.
   s: 1 = saved in every position, 2 = saved with POSITION 1 for the next start, 3 = one memory, saved with any position (p. 79, 80). h = heading line, gap = empty line, as drawn. sh = shutter speed. */
const OO=['OFF','ON'],HI=(x,a)=>a.includes(x),EM=v=>v('EXPOSURE','MODE'),AE=v=>EM(v)!='MANUAL',on=(p,n)=>v=>v(p,n)=='ON',
AS=v=>HI(EM(v),['FULL AUTO','IRIS Pri','BACK LIGHT','SPOT LIGHT']),AL=v=>AE(v)&&(EM(v)!='IRIS Pri'||v('EXPOSURE','AGC')=='ON'||v('EXPOSURE','AUTO SHUTTER')=='ON'),
ST={60:'1/60,1/100,1/120,1/125,1/250,1/500,1/1000,1/2000,1/4000,1/8000'.split(','),50:'1/50,1/100,1/120,1/125,1/250,1/500,1/1000,1/2000,1/4000,1/8000,EX1(1/60)'.split(',')},
DEG=(a,b)=>['END',...[...Array(Math.abs(b-a)+1)].map((_,i)=>{const x=a+(b>a?i:-i);return (x<0?'−':'')+Math.abs(x)+'°'})],
WB=v=>v('COLOR','WHITE BALANCE'),MX=on('COLOR','MATRIX'),DT=on('DETAIL','SETTING'),CD=on('COLOR DETAIL','SETTING'),KN=on('KNEE','SETTING'),KM=v=>KN(v)&&v('KNEE','AUTO KNEE')!='ON',
S99={r:[-99,99,1],plus:1,z:2,d:0,s:3},SZ=['16:9[LETTER]','4:3[CROP]','4:3[SQUEEZE]'],SW='16:9[LETTER] shows the whole wide picture with black bars, 4:3[CROP] cuts the sides off, and 4:3[SQUEEZE] presses the picture together.',N50=v=>v('*','rate')!=50;
const MENU={
'EXPOSURE':{p:32,w:'How bright the picture is.',i:[
{n:'MODE',o:['FULL AUTO','BACK LIGHT','SPOT LIGHT','IRIS Pri','SHUTTER Pri','MANUAL'],d:0,s:1,p:32,w:'Who sets the exposure. FULL AUTO: the camera sets gain, shutter speed and iris. BACK LIGHT: for a subject with light behind it. SPOT LIGHT: darker, for a subject in a bright light. IRIS Pri: you set the iris. SHUTTER Pri: you set the shutter speed. MANUAL: you set all three. The items below change with this choice.'},
{gap:1,f:v=>HI(EM(v),['FULL AUTO','BACK LIGHT','SPOT LIGHT'])},
{n:'GAIN',l:1,o:['-3dB',...[...Array(25)].map((_,i)=>i+'dB')],tx:'−3 dB, or 0 to 24 dB in steps of 1 dB',d:1,s:1,p:32,f:v=>EM(v)=='MANUAL',w:'How much the picture is amplified. Higher is brighter. Only in MANUAL.'},
{n:'SPEED',l:1,sh:1,s:1,p:[32,76],f:v=>HI(EM(v),['MANUAL','SHUTTER Pri']),w:'The shutter speed. The list is different for the 50 Hz formats. Only in MANUAL and SHUTTER Pri.'},
{n:'IRIS',l:1,o:'F1.9,F2.2,F2.4,F2.6,F2.8,F3.1,F3.4,F3.7,F4.0,F4.4,F4.8,F5.2,F5.6,F6.2,F6.8,F7.3,F8.0,F8.7,F9.6,F10,F11,F12,F13,F15,F16,CLOSE'.split(','),d:12,s:1,p:32,f:v=>HI(EM(v),['MANUAL','IRIS Pri']),w:'The opening of the lens. F1.9 is the widest. CLOSE is only there in MANUAL.'},
{n:'AE SPEED',l:1,o:['LOW','MID','HIGH'],d:1,s:3,p:32,f:AL,w:'How fast the automatic exposure reacts when the light changes.'},
{n:'AE LEVEL',l:1,o:['-1.0','-0.5','0','+0.5','+1.0'],d:2,s:3,p:32,f:AL,w:'Makes the automatic exposure a little darker or brighter.'},
{n:'AGC',o:OO,d:0,s:3,p:32,f:AE,w:'Automatic gain for a dark subject. With OFF the gain stays at 0, also when it gets dark.'},
{n:'AGC LIMIT',l:1,o:['3dB','6dB','9dB','12dB','18dB'],d:3,s:3,p:32,f:v=>AE(v)&&v('EXPOSURE','AGC')=='ON',w:'The most gain that the automatic gain may use.'},
{n:'AGC POINT',l:1,o:['F5.6','F4','F2.8'],d:2,s:3,p:32,f:v=>AE(v)&&EM(v)!='IRIS Pri'&&v('EXPOSURE','AGC')=='ON',w:'The iris at which the automatic gain starts. When the gain reaches AGC LIMIT, the iris opens further.'},
{n:'AUTO SHUTTER',o:OO,d:0,s:3,p:33,f:AS,w:'Automatic shutter speed for a bright subject. With OFF the shutter stays at 1/60, or at 1/50 in the 50 Hz formats.'},
{n:'SHUTTER LIMIT',l:1,o:['1/100','1/125','1/250','1/500'],d:3,s:3,p:33,f:v=>AS(v)&&v('EXPOSURE','AUTO SHUTTER')=='ON',w:'The fastest shutter speed that AUTO SHUTTER may use.'},
{n:'SHUTTER POINT',l:1,o:['F5.6','F8','F11','F16'],d:3,s:3,p:33,f:v=>AS(v)&&EM(v)!='IRIS Pri'&&v('EXPOSURE','AUTO SHUTTER')=='ON',w:'The iris at which the automatic shutter speed starts.'}]},
'COLOR':{p:33,w:'White balance and colour.',i:[
{n:'WHITE BALANCE',o:['AUTO','INDOOR','OUTDOOR','ONE PUSH','MANUAL'],d:0,s:1,p:33,w:'AUTO: the camera follows the light. INDOOR: fixed for 3200 K. OUTDOOR: fixed for 5800 K. ONE PUSH: zoom in on something white in the centre and press HOME. MANUAL: you set red and blue.'},
{n:'SPEED',l:1,r:[1,5,1],d:3,s:3,p:33,f:v=>WB(v)=='AUTO',w:'How fast the automatic white balance reacts. 5 is the fastest, 1 the slowest.'},
{n:'OFFSET',l:1,r:[-7,7,1],plus:1,d:0,s:1,p:33,f:v=>HI(WB(v),['AUTO','ONE PUSH']),w:'Shifts the white balance. Minus is bluer, plus is redder.'},
{n:'R.GAIN',l:1,r:[-128,127,1],plus:1,z:2,d:0,s:1,p:33,f:v=>WB(v)=='MANUAL',w:'The amount of red, by hand.'},
{n:'B.GAIN',l:1,r:[-128,127,1],plus:1,z:2,d:0,s:1,p:33,f:v=>WB(v)=='MANUAL',w:'The amount of blue, by hand.'},
{n:'MATRIX',o:OO,d:1,s:3,p:34,w:'Makes parts of the colour range stronger or weaker without changing white. ON shows the items below.'},
{n:'SELECT',l:1,o:['STD','HIGH SAT','FL LIGHT'],d:0,s:3,p:34,f:MX,w:'A ready-made colour setting.'},
{n:'LEVEL',l:1,r:[-7,7,1],plus:1,d:0,s:3,p:34,f:MX,w:'How strong the colours are.'},
{n:'PHASE',l:1,...S99,p:34,f:MX,w:'Shifts the tint of the whole picture.'},
...['R-G','R-B','G-R','G-B','B-R','B-G'].map(n=>({n,l:1,...S99,p:34,f:MX,w:'Fine adjustment of the hue, for the pair '+n+'.'}))]},
'DETAIL':{p:34,w:'How sharp the outlines look.',i:[
{n:'SETTING',o:OO,d:1,s:3,p:34,w:'Turns the extra outlines on. ON shows the items below.'},
{n:'LEVEL',l:1,...S99,p:34,f:DT,w:'How strong the outlines are. Higher is sharper.'},
{n:'FREQUENCY',l:1,...S99,p:34,f:DT,w:'Higher makes the outlines narrower, lower makes them wider.'},
{n:'CRISPENING',l:1,...S99,p:34,f:DT,w:'Higher leaves out very fine detail, so there is less noise. Lower adds fine detail and more noise.'},
{n:'H/V RATIO',l:1,...S99,p:34,f:DT,w:'The balance between horizontal and vertical outlines. Higher gives more vertical.'},
{n:'WHITE LIMITER',l:1,...S99,p:34,f:DT,w:'The amount of outline on the white side.'},
{n:'BLACK LIMITER',l:1,...S99,p:35,f:DT,w:'The amount of outline on the black side.'},
{n:'V DTL CREATION',l:1,o:['NAM','Y','G','G+R'],d:1,s:3,p:35,f:DT,w:'The signal that the vertical outlines are made from. NAM is green or red, whichever is greater.'},
{n:'KNEE APT LEVEL',l:1,...S99,p:35,f:DT,w:'The amount of outline in the parts that are brighter than the knee point.'}]},
'COLOR DETAIL':{p:35,w:'Its own sharpness for one colour, such as skin.',i:[
{n:'SETTING',o:OO,d:0,s:1,p:35,w:'Gives one colour its own amount of outline. ON shows the items below. With OFF the whole picture has the same amount.'},
{n:'LEVEL',l:1,...S99,p:35,f:CD,w:'The amount of outline on that colour.'},
{n:'AREA INDICATION',l:1,o:OO,d:0,p:35,f:CD,w:'Shows a zebra pattern on the colour that is chosen. The pattern stays when you leave the menu, so turn it off again.'},
{n:'SATURATION',l:1,...S99,p:35,f:CD,w:'The depth of colour that counts.'},
{n:'PHASE',l:1,r:[0,359,1],d:130,s:3,p:35,f:CD,w:'The tint that is chosen.'},
{n:'WIDTH',l:1,r:[0,90,1],z:2,d:40,s:3,p:35,f:CD,w:'How wide the range around that tint is.'}]},
'KNEE':{p:36,w:'Keeps detail in very bright parts.',i:[
{n:'SETTING',o:OO,d:1,s:3,p:36,w:'Compresses the bright parts. It goes OFF by itself when GAMMA > SELECT is one of the CINE curves, and ON when you go back to STD.'},
{n:'AUTO KNEE',l:1,o:OO,d:1,s:3,p:36,f:KN,w:'ON follows the brightness of the picture. OFF lets you set POINT and SLOPE.'},
{n:'POINT',l:1,r:[50,109,1],z:3,d:90,s:3,p:36,f:KM,w:'The brightness at which it starts, in percent. Only when AUTO KNEE is OFF.'},
{n:'SLOPE',l:1,...S99,p:36,f:KM,w:'How strongly the bright parts are compressed. Only when AUTO KNEE is OFF.'},
{n:'KNEE SAT LEVEL',l:1,r:[0,99,1],z:2,d:50,s:3,p:36,f:KN,w:'The colour in the parts above the knee point.'}]},
'GAMMA':{p:36,w:'The curve between dark and light, and the black level.',i:[
{n:'SELECT',o:['STD1','STD2','STD3','STD4','CINE1','CINE2','CINE3','CINE4'],d:2,s:3,p:36,w:'The basic curve. STD3 is the normal one. STD1 and STD2 have less contrast in the dark parts, STD4 more. CINE1 gives a soft, calm look, and CINE2 is like it but stays within 100% video. CINE3 and CINE4 have more contrast. A CINE curve turns KNEE off.'},
{n:'LEVEL',l:1,...S99,p:36,w:'How strong the correction of the curve is.'},
{n:'BLACK GAMMA',...S99,p:37,w:'Shows more in the dark parts, or hides noise in them.'},
{n:'BLACK',...S99,p:37,w:'The master black level.'},
{n:'AUTO BLACK BALANCE',o:OO,d:0,p:37,w:'Set it to ON and press HOME. The camera sets the black level again and puts R.BLACK and B.BLACK back to 0.'},
{n:'R.BLACK',r:[-99,99,1],plus:1,z:2,d:0,p:37,w:'The black level of red.'},
{n:'B.BLACK',r:[-99,99,1],plus:1,z:2,d:0,p:37,w:'The black level of blue.'}]},
'FLICKER CANCEL':{p:37,w:'Removes flicker from lamps.',i:[
{n:'MODE',o:OO,d:0,s:3,p:37,w:'Turns flicker cancel on. If it does not help, use the shutter speed. Sony advises OFF where nothing flickers, such as outdoors.'},
{n:'FREQUENCY',l:1,o:['50Hz','60Hz'],d:0,s:3,p:37,w:'The frequency of the mains that feeds the lamps.'}]},
'FOCUS':{p:38,w:'How the camera focuses.',i:[
{n:'MODE',o:['AUTO','MANUAL'],d:0,s:1,p:38,w:'AUTO focuses by itself. MANUAL uses FAR and NEAR on the remote. Use MANUAL for white walls, things behind glass, horizontal stripes, bright reflections and night scenes.'},
{n:'FB ADJUST',l:1,o:OO,d:0,p:38,w:'Flange back adjustment, so that the picture stays sharp through the whole zoom range. Put a test chart about 3 m away, in the centre at full zoom, with the camera level. Set this to ON and press HOME. Then turn the camera off and on.'}]},
'PAN TILT':{p:39,w:'Limits and speed of the movement.',i:[
{n:'LIMIT',ex:1,p:39,w:'The six items below limit how far the camera moves. Set the limits before you save positions. They go back to the factory setting when you change SYSTEM > IMG FLIP.'},
{n:'PAN',l:1,o:OO,d:0,s:2,p:39,w:'Limits how far the camera turns sideways. Set it to ON to choose LEFT and RIGHT.'},
{n:'LEFT',l:2,o:DEG(169,-169),tx:'END (170°), or 169° to −169° in steps of 1°',d:0,s:2,p:39,w:'The limit on the left. 0° is straight ahead, and left of that is plus.'},
{n:'RIGHT',l:2,o:DEG(-169,169),tx:'END (−170°), or −169° to 169° in steps of 1°',d:0,s:2,p:39,w:'The limit on the right. 0° is straight ahead, and right of that is minus.'},
{n:'TILT',l:1,o:OO,d:0,s:2,p:39,w:'Limits how far the camera tilts. Set it to ON to choose DOWN and UP.'},
{n:'DOWN',l:2,o:DEG(-29,89),tx:'END (−30°), or −29° to 89° in steps of 1°',d:0,s:2,p:39,w:'The lowest tilt. 0° is level.'},
{n:'UP',l:2,o:DEG(89,-29),tx:'END (90°), or 89° to −29° in steps of 1°',d:0,s:2,p:39,w:'The highest tilt. 0° is level.'},
{n:'RAMP CURVE',o:['MODE1','MODE2'],d:1,s:2,p:39,w:'How quickly the camera speeds up and slows down when it goes to a saved position. MODE1 is quicker, MODE2 is standard.'},
{n:'PAN TILT SLOW',o:OO,d:0,p:40,w:'ON makes pan and tilt slower.'},
{n:'RECALL MODE',o:['MODE1','MODE2'],d:0,p:40,w:'How the camera goes to a saved position. MODE1: pan, tilt and zoom start together. MODE2: the zoom starts after pan and tilt are done.'}]},
'SYSTEM':{p:40,w:'Settings for the camera itself.',i:[
{n:'IR RECEIVE',o:OO,d:1,s:2,p:40,w:'Lets the camera listen to the infrared remote. You cannot turn it off with that same remote.'},
{n:'IMG FLIP',o:OO,d:0,p:40,w:'Turns the picture upside down, for a camera on the ceiling. It works after you turn the camera off and on. It resets the pan and tilt limits.'},
{n:'PAN REVERSE',l:1,o:OO,d:0,s:2,p:40,w:'Turns the pan direction around. It goes ON by itself when the camera starts with IMG FLIP at ON, and OFF when it starts with IMG FLIP at OFF.'},
{n:'TILT REVERSE',l:1,o:OO,d:0,s:2,p:40,w:'Turns the tilt direction around. It also follows IMG FLIP when the camera starts.'},
{n:'DISPLAY INFO',o:OO,d:1,s:2,p:41,w:'Shows a message in the picture when you save a position. With OFF you also do not see the warning that the fan has stopped.'},
{n:'SYNC MASTER',o:['HD','SD'],d:0,s:2,p:41,w:'Which output follows the sync signal. HD: RGB/COMPONENT, or SDI with HD-SDI. SD: VIDEO and S VIDEO, or SDI with SD-SDI.'},
{n:'HPHASE',r:[0,95,1],z:2,d:3,s:2,p:41,w:'Lines up the picture with the signal on EXT SYNC IN, in steps of 10 (about 0.1347 µs).'},
{n:'HPHASE FINE',r:[0,9,1],d:0,s:2,p:41,w:'The same in steps of 1. Past 9 or below 0, HPHASE moves along.'},
{n:'STEADY SHOT',o:OO,d:0,s:2,p:41,w:'Makes a shaking picture steady. It does not work while the camera pans or tilts.'},
{n:'COLOR BAR',o:OO,d:0,p:41,w:'Shows the colour bars that are built into the camera. It is OFF again after you turn the camera off and on.'},
{n:'TALLY MODE',o:['OFF','LOW','HIGH'],d:1,s:2,p:41,w:'The brightness of the front tally lamp. The one at the back is always equally bright. With OFF both stay dark.'},
{n:'PRESET MODE',o:['MODE1','MODE2'],d:0,p:[41,80],w:'What a position saves. MODE1: pan, tilt, zoom and the camera settings. MODE2: only pan, tilt and zoom, and the focus when you focus by hand.'},
{n:'VERSION',ro:1,val:'1.00',p:42,w:'The software version of the camera. 1.00 is what the manual draws.'}]},
'VIDEO OUT':{p:42,w:'The analog outputs.',i:[
{h:'HD-RGB/COMPONENT'},
{n:'FORMAT',o:['RGB','YPbPr'],d:1,s:2,p:42,w:'The signal on RGB/COMPONENT.'},
{n:'ADD SYNC',l:1,o:['RGB','OFF'],d:0,s:2,p:42,f:v=>v('VIDEO OUT','FORMAT')=='RGB',w:'Adds a sync signal to red, green and blue. Only when FORMAT is RGB.'},
{gap:1,f:v=>v('VIDEO OUT','FORMAT')!='RGB'},
{n:'SYNC TYPE',l:1,o:['VD','SYNC'],d:1,s:2,p:42,w:'The kind of sync. SYNC is tri-level, VD is bi-level.'},
{h:'SD-VIDEO/S VIDEO'},
{n:'IMG SIZE',o:SZ,d:0,s:2,p:42,w:'How the wide picture fits on VIDEO and S VIDEO. '+SW+' With the HD/SD switch at SD, it also counts for SDI OUT.'},
{n:'SETUP',o:OO,d:0,s:2,p:43,f:N50,w:'Adds 7.5 IRE setup to VIDEO and S VIDEO. Not there in the 50 Hz formats.'}]},
'SD':{p:44,card:'sa1',t:'OPTION CARD',w:'Only there with the optional BRBK-SA1 card.',i:[
{n:'D-SUB OUTPUT1',o:['YCbCr','RGB'],d:0,s:2,p:44,w:'The signal on the RGB/SYNC connector of the card.'},
{n:'ADD SYNC',l:1,o:['RGB','OFF'],d:0,s:2,p:44,f:v=>v('SD','D-SUB OUTPUT1')=='RGB',w:'Adds a sync signal to red, green and blue. Only when D-SUB OUTPUT1 is RGB.'},
{gap:1,f:v=>v('SD','D-SUB OUTPUT1')!='RGB'},
{n:'D-SUB OUTPUT2',o:['VBS','Y/C'],d:0,s:2,p:44,w:'The second signal on that connector. VBS is composite video, Y/C is S-Video.'},
{n:'IMG SIZE',o:SZ,d:0,s:2,p:44,w:'How the wide picture fits. '+SW+' It is linked to IMG SIZE in VIDEO OUT.'},
{n:'SETUP',o:OO,d:0,s:2,p:44,f:N50,w:'Adds 7.5 IRE setup to all signals of the card except YCbCr. Not there in the 50 Hz formats.'}]},
'SD-SDI':{p:43,card:'hsd2',w:'Only there with the optional BRBK-HSD2 card, with the switch on the card at SD.',i:[
{n:'IMG SIZE',o:SZ,d:0,s:2,p:43,w:'How the wide picture fits on the SD-SDI outputs. '+SW+' It is linked to IMG SIZE in VIDEO OUT.'}]}
};
const PAGES=Object.keys(MENU),num=(i,x)=>x==null?'':(i.plus&&x>0?'+':x<0?'−':'')+String(Math.abs(x)).padStart(i.z||1,'0')+(i.u||'');
/* choices and factory value in words */
const nice=x=>String(x).replace(/^-/,'−');
const optText=i=>i.sh?'1/60, 1/100, 1/120, 1/125, 1/250, 1/500, 1/1000, 1/2000, 1/4000, 1/8000. In the 50 Hz formats it starts at 1/50, and has EX1 (1/60) at the end. The manual gives no factory value':i.tx?i.tx+'. Factory: '+nice(i.o[i.d]):i.r?num({...i,z:1},i.r[0])+' to '+num({...i,z:1},i.r[1])+'. Factory: '+num({...i,z:1},i.d):i.o?i.o.map(nice).join(', ')+'. Factory: '+nice(i.o[i.d]):'';

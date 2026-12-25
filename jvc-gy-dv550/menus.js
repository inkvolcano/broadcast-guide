/* Menus of the JVC GY-DV550. Texts: JVC's instructions SC96999-002. Camera menu: pages 76 to 85. VCR setup menu: pages 72 to 75, hour meter page 102.
   o: options, * = initial setting from the tables. w: extra note. pp: more pages. a: what the working copy does with it. c: how the side display writes the options. */
const I=(n,p,what,o,x)=>({n,p,what,o,...x});
const seq=(a,b,lo,hi)=>{const l=[];for(let i=a;i<=b;i++)l.push(i==0?'*NORMAL':i==a&&lo?lo:i==b&&hi?hi:String(i).replace('-','–'));return l.join('|')};
const HG=v=>'–3dB|0dB|3dB|6dB|9dB|12dB|18dB|ALC'.split('|').map(x=>x==v?'*'+x:x).join('|'),N255=[...Array(256).keys()].map(i=>(i==128?'*':'')+i).join('|');
const SYNC='You can only change it while a sync signal comes in on GENLOCK/AUX IN. Otherwise the line shows - - -.';
const CAMS=[
I('SCENE FILE',77,'Picks the set of camera settings that is in use. A and B are two files of your own, OFF is a third.','A|B|OFF',{w:'With A or B, changes only stay if you store them under FILE MANAGE. With OFF, every change is kept at once.',ot:'A, B, OFF',pp:[77,82]}),
I('VF DISPLAY MENU',78,'What the viewfinder shows.','',{t:'VF DISPLAY',s:[
 I('F.NO/FILTER',78,'Shows the iris value of the lens or the position of the FILTER knob in status 1.','F.NO|FILTER|*OFF',{w:'Some lenses do not send an iris value.',pp:[29,78]}),
 I('AUDIO DISPLAY',78,'Shows the sound level bars in status 1.','ON|*OFF',{w:'The menu picture on page 77 shows ON, the table on page 78 gives OFF as the initial setting.',pp:[29,78]}),
 I('SAFETY ZONE',78,'Shows a frame that marks the safe part of a 4:3 or 16:9 picture.','*OFF|NORMAL|16:9',{pp:[31,78]}),
 I('CENTER MARK',78,'Shows a cross in the middle, together with the safety zone.','*ON|OFF',{w:'You can only set it while SAFETY ZONE is on.',pp:[31,78]}),
 I('REC TIME',78,'What status 1 shows below the level bars: the tape time that is left, or the time code.','TC|*REMAIN',{pp:[29,78]}),
 I('ZEBRA',78,'Which brightness gets stripes when the ZEBRA switch is on.','*70-80%|85-95%|OVER95%|OVER100%',{w:'The stripes also show over colour bars.',pp:[78,87]})]}),
I('OPERATION MENU',79,'How the camera behaves while you shoot.','',{t:'OPERATION',s:[
 I('ASPECT RATIO',79,'The shape of the recorded picture. LETTER gives a 16:9 picture with black bars above and below.','LETTER|*4:3',{w:'With LETTER, the Y/C OUT connector does not tell a TV that the picture is 16:9.',pp:[44,79]}),
 I('SHUTTER',79,'What the SHUTTER dial changes: fixed shutter speeds, or a very fine range to film computer screens without bands.','*STEP|VARIABLE',{w:'STEP goes from 1/100 to 1/2000. VARIABLE goes from 60.1 to 2084.6 Hz and does not suit computer monitors of 50 Hz.',pp:[79,88]}),
 I('FAW',79,'Puts full-time automatic white balance on one position of the WHT.BAL switch.','*NONE|A|B|PRESET',{w:'It is less accurate than setting the white balance yourself.',pp:[47,79,86]}),
 I('GAIN L',79,'The gain when the GAIN switch is at L.',HG('0dB'),{w:'ALC adjusts the gain automatically.',pp:[79,89]}),
 I('GAIN M',79,'The gain when the GAIN switch is at M.',HG('9dB'),{w:'ALC adjusts the gain automatically.',pp:[79,89]}),
 I('GAIN H',79,'The gain when the GAIN switch is at H.',HG('18dB'),{w:'ALC adjusts the gain automatically.',pp:[79,89]}),
 I('SMOOTH TRANS',79,'Makes the change gradual when you flip the GAIN or WHT.BAL switch.','ON|*OFF',{w:'It does not work with a GAIN position at ALC, with FULL AUTO or with LOLUX.',pp:[79,89]}),
 I('SPOT L/BACK L',79,'How far the automatic iris moves when the AUTO IRIS switch is at SPOT L or BACK L.','LOW|*MIDDLE|HIGH',{w:'MIDDLE is one step from the normal level. The menu pictures on pages 86 and 88 do not show this line, the menu map on page 76 does.',pp:[79,90]})]}),
I('PROCESS MENU',80,'The look of the picture.','',{t:'PROCESS',s:[
 I('MASTER BLACK',80,'Raises or lowers black.',seq(-100,100,'MIN','MAX')),
 I('DETAIL',80,'Makes the picture sharper or softer.',seq(-7,7,'MIN','MAX')),
 I('DTL.V/H BAL',80,'Makes the sharpening stronger in one direction. A higher number sharpens horizontally, a lower one vertically.',seq(-4,4,'H-MIN','H-MAX'),{w:'Fixed at NORMAL while LOLUX is on.'}),
 I('DTL.FREQUENCY',80,'How fine the sharpened edges are. HIGH suits fine patterns, LOW suits large ones.','HIGH|MIDDLE|*LOW',{w:'Fixed at MIDDLE while LOLUX is on.'}),
 I('SKIN DTL DETECT',80,'Softens the sharpening in skin colours only.','ON|*OFF',{w:'Pick the colour under SKIN COLOR ADJUST first. SD in the viewfinder shows that it works.',pp:[80,91,92]}),
 I('V RESOLUTION',80,'V.MAX shows finer detail from top to bottom: 450 lines instead of 380.','*NORMAL|V.MAX',{w:'With V.MAX the camera needs more light, and bright parts can get a colour.'}),
 I('KNEE POINT',80,'The brightness from which bright parts are compressed.','80%|85%|90%|95%|*100%',{w:'It counts while AUTO KNEE is off.',pp:[13,80]}),
 I('ADVANCED PROCESS',81,'More picture settings.','',{t:'ADVANCED PROCESS',s:[
  I('COLOR MATRIX',81,'Gives more accurate colours, with a little more noise.','*ON|OFF',{w:'Fixed at OFF while LOLUX is on.'}),
  I('GAMMA',81,'How dark parts are drawn. A higher number shows more in the dark, but less in the bright parts.','OFF|'+seq(-8,8,'MIN','MAX'),{ot:'OFF, or MIN to MAX, NORMAL (initial setting)',w:'Fixed at MIN while LOLUX is on or the gain is 18 dB.'}),
  I('SKIN COLOR ADJUST',81,'Teaches the camera which skin colour to soften.','',{pp:[81,91],t:'SKIN COLOR ADJUST',s:[
   I('SKIN COLOR DET.',81,'Picks up the colour. Set it to EXECUTE, put the skin inside the frame, and set it back to STOP.','*STOP|EXECUTE',{w:'Stripes appear over the parts it recognises. ERROR means that the camera cannot use this colour.',pp:[81,91]}),
   I('SKIN COLOR RANGE',81,'How wide the range of skin colours is.',seq(-12,20,'NARROW','WIDE'),{w:'You can only change it while SKIN COLOR DET. is at EXECUTE.',pp:[81,91]})]})]})]}),
I('FILE MANAGE',82,'Stores your camera settings in file A or B, and puts files back to the factory settings.','',{t:'FILE MANAGE',pp:[82,85],s:[
 I('STORE FILE',82,'Which file to store the settings in.','*A|B',{ot:'A, B',f:1}),
 I('STORE',82,'Stores the settings you use now in the chosen file.','',{a:'store',ot:'Press the dial. STORE OK? appears. Press once more to store',w:'The settings of the SETUP MENU do not need to be stored.'}),
 I('RESET FILE',85,'Which file to put back to the factory settings. ALL resets every file.','*A|B|OFF|ALL',{ot:'A, B, OFF, ALL',f:1}),
 I('RESET',85,'Puts the chosen file back to the factory settings.','',{a:'reset',ot:'Press the dial. RESET OK? appears. Press once more to reset'})]}),
I('SETUP MENU',83,'Video outputs and sync.','',{t:'SETUP',g:1,s:[
 I('26PIN OUT',83,'Which second video signal comes out of the VTR/RM connector, next to composite video.','Y/C|RGB|*CPN',{w:'CPN is component video.',pp:[58,83]}),
 I('CHARACTER MIX',83,'Also shows the texts of the viewfinder on a monitor at MONITOR OUT.','*OFF|ON',{pp:[48,83]}),
 I('SET UP',83,'Adds a 7.5% setup signal to the video output.','OFF|*ON',{pp:[7,83]}),
 I('H PHASE',83,'Shifts the picture in time against an external sync signal. A higher number makes the camera later.',N255,{ot:'0 to 255, 128 (initial setting)',w:SYNC,x:1}),
 I('SC COARSE',83,'Turns the colour phase in big steps against an external sync signal.','*0|90|180|270',{w:SYNC,x:1}),
 I('SC FINE',83,'Turns the colour phase in small steps against an external sync signal.',N255,{ot:'0 to 255, 128 (initial setting)',w:SYNC,x:1})]}),
I('TIME DATE MENU',84,'How the date and time are shown.','',{t:'TIME DATE',g:1,s:[
 I('DISPLAY',84,'Shows the date and time in the viewfinder.','*OFF|ON',{w:'At ON they are also recorded in the picture, at the top left.',pp:[30,43,84]}),
 I('DISPLAY MODE',84,'With which picture you see the date and time.','*BARS+CAM|BAR|CAM'),
 I('DISP STYLE',84,'Shows the date, the time or both.','*DATE&TIME|DATE|TIME',{d:1}),
 I('DATE STYLE',84,'The order of year, month and day.','YY/MM/DD|*MM/DD/YY|DD/MM/YY',{d:1}),
 I('TIME STYLE',84,'A 24-hour or 12-hour clock.','*24HOUR|12HOUR',{d:1}),
 I('SEC DISPLAY',84,'Shows the seconds.','*OFF|ON',{d:1})]})];
/* VCR setup menu: item number, name in the viewfinder, name and options on the side display */
const G=(no,n,what,s)=>({n:no+' '+n,no,nm:n,p:72,what,s}),V1=(no,sg,n,p,what,o,c,x)=>({n:no+' '+n,no,nm:n,sg,p,what,o,c:c.split('|'),...x});
const VCRS=[
G('000','SERVO/SYSTEM','Remote control, still picture steps and the rear tally lamp.',[
 V1('050','rnSL','REMOTE SELECT',74,'What may control the tape: only the buttons on the camera, the DV connector, or also a computer on the REMOTE connector.','*LOCAL|IEEE1394|IEEE1394+RS232C','Lc|IE|23',{w:'The buttons on the camera keep working in every position. A local remote control such as the RM-LP55 does not work with IEEE1394+RS232C.',pp:[74,93]}),
 V1('052','StEP','STEP SLOW MODE',74,'How far a remote control moves a still picture at each step.','FIELD|*FRAME','Fd|FM'),
 V1('082','rtMd','BACK TALLY MODE',74,'How the tally lamp on the rear works. BLINK also blinks while a recording is starting.','OFF|ON|*BLINK','oF|on|bL')]),
G('100','VIDEO','The picture that is recorded.',[
 V1('126','vid','INPUT SELECT',74,'Records the camera, or what comes in on the DV connector.','*CAMERA|IEEE1394','cA|iE',{w:'You can only change it while the tape is stopped or no cassette is in.',pp:[70,74]})]),
G('200','AUDIO','Sound quality and level.',[
 V1('244','LctF','LOW CUT',74,'Cuts low tones, to make wind noise softer.','*OFF|CH1|CH2|CH1&CH2','oF|01|02|on',{pp:[49,74]}),
 V1('245','snPL','SAMPLING RATE',74,'The sound quality on tape, for both channels.','32K|*48K','32|48',{w:'32K records 12-bit sound, 48K records 16-bit sound. You can only change it while the tape is stopped or no cassette is in.'}),
 V1('246','FruL','CH1 FRONT VR ENABLE',74,'Switches the channel 1 level knob on the front of the camera on or off.','DISABLE|*ENABLE','oF|on',{w:'The CH-1 knob on the side keeps working.',pp:[51,74]}),
 V1('257','ArEF','AUDIO REF.SIGNAL LEV',74,'The reference level of the sound on tape.','*–20dB|–12dB','20|12',{w:'Use –12dB for tapes that will play on a consumer DV player. Play a tape with the same setting that you used to record it. It cannot be changed while INPUT SELECT is at IEEE1394.'})]),
G('300','SYSTEM','Tape protection, battery, scene marks and remote search.',[
 V1('302','b-SP','BACK SPACE',75,'How far the tape goes back when you pause a recording. QUICK is about 0.4 seconds shorter, for a faster start.','*STANDARD|QUICK','St|qU',{w:'With QUICK the time code may not run on in REGEN mode.',pp:[65,75]}),
 V1('307','LGPt','LONG PAUSE TIME',75,'How long the camera waits before the head drum stops, to protect the tape.','3MIN|*30MIN','03|30',{w:'In the cold it is always 3 minutes.',pp:[55,75]}),
 V1('396','bAtt','BATTERY TYPE',75,'The kind of battery you use, so that the battery bar and the low battery warning are right.','*12V|13.2V|14.4V','12|13|14',{w:'13.2V and 14.4V are for Anton-Bauer batteries of the 13 and 14 series. It does nothing on the DC INPUT connector.',pp:[40,75]}),
 V1('398','SSF','SSF MODE',75,'Super Scene Finder: stores the time code when you press TAKE, so that you find good scenes back later. CUE stores single points, MARK stores the start and end of a scene.','*OFF|CUE MODE|MARK MODE','oF|cU|nr',{w:'You cannot change it while you record or in SAVE mode. With CUE or MARK the time code always runs on from the tape (REGEN).',pp:[66,67,75]}),
 V1('399','rEFF','REMOTE FF/REW MODE',75,'What the camera does when a remote control asks for fast forward or rewind during playback.','*FF/REW|SEARCH','FF|SH')]),
G('400','TIME CODE','How the time code runs.',[
 V1('403','UbSc','U-BIT SLAVE',75,"Whether the user's bits also follow an external time code generator.",'TC&UB|*TC','on|oF',{pp:[64,75]}),
 V1('416','tcG','NON DROP/DROP',75,'How the time code counts. DROP keeps up with the clock, NON DROP counts every frame.','*DROP|NON DROP','dF|nF',{pp:[62,75]})]),
G('500','ON SCREEN','What the counter shows.',[
 V1('516','diSP','DISPLAY SELECT',75,"What the side display shows with the COUNTER switch at TC or UB: time code and user's bits, or the time and date.",'*TC|CLOCK','tc|  ',{w:'You need CLOCK to set the clock.',pp:[24,43,75]})]),
{n:'HM HOUR METER',no:'HM',nm:'HOUR METER',p:102,what:'Shows how many hours the head drum has run. Use it to plan maintenance.',info:1,ot:'Only a reading. 200 hours is the example in the manual',w:'It is not right while no cassette is in.',pp:[8,102]}];
const MENU=[...CAMS,...VCRS];
const key=i=>i.id||i.no||i.n;
const optText=o=>{const l=o.split('|');const v=x=>x.startsWith('*')?x.slice(1)+' (initial setting)':x;return l.length>9?`${l[0]} to ${l.at(-1)}, ${l.find(x=>x[0]=='*').slice(1)} (initial setting)`:l.map(v).join(', ')};
const pagesOf=i=>[...new Set([i.pp||i.p].flat())];
function menuTabs(){return MENU.map(t=>{const vcr=VCRS.includes(t),pre=vcr?'VCR>':'',out=[],add=(i,path)=>out.push({n:i.n,at:path.length>1?path.slice(1).join(' > '):'',what:i.what,p:pagesOf(i),warn:i.w,opts:i.ot||(i.o?optText(i.o):''),go:pre+[...path,key(i)].join('>')}),walk=(l,path)=>{for(const i of l){add(i,path);if(i.s)walk(i.s,[...path,key(i)])}};if(t.s)walk(t.s,[key(t)]);else add(t,[]);return {n:vcr?t.n.replace(/^(\S+) /,'VCR $1 '):t.n,what:t.what+(vcr?' Part of the VCR setup menu: open the side cover and press MENU.':''),p:pagesOf(t),items:out}})}

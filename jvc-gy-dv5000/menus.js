/* Menus of the JVC GY-DV5000. Texts: JVC's instructions LWT0072-001B-H, pages 65 to 78. What stands on which page of the menu follows the menu map on page 65.
   o: options, * = initial setting from the tables. w: extra note. pp: more pages. sc: how the screen writes the name. a: what the working copy does with it. */
const I=(n,p,what,o,x)=>({n,p,what,o,...x});
const seq=(a,b,lo,hi)=>{const l=[];for(let i=a;i<=b;i++)l.push(i==0?'*NORMAL':i==a&&lo?lo:i==b&&hi?hi:String(i).replace('-','–'));return l.join('|')};
const M5=seq(-5,5,'MIN','MAX'),M10=seq(-10,10,'MIN','MAX'),HG=v=>'–3dB|0dB|3dB|6dB|9dB|12dB|15dB|18dB|ALC'.split('|').map(x=>x==v?'*'+x:x).join('|');
const EC='EXECUTE or CANCEL (cancel is the initial setting)';
const MENU=[
I('CAMERA OPERATION',69,'How the camera behaves while you shoot. Only in camera mode.','',{cam:1,s:[
 I('SHUTTER',69,'What the SHUTTER dial changes: fixed shutter speeds, or a very fine range to film computer screens without bands.','*STEP|VARIABLE',{w:'STEP goes from 1/7.5 to 1/10000. VARIABLE goes from 60.1 to 2084.6 Hz. It does not suit slow computer monitors of 50 Hz.',pp:[69,81,82]}),
 I('FAW',69,'Puts full-time automatic white balance on one position of the WHT.BAL switch.','*NONE|A|B|PRESET',{w:'It is less accurate than setting the white balance yourself.',pp:[48,69]}),
 I('GAIN L',69,'The gain when the GAIN switch is at L.',HG('0dB'),{w:'ALC adjusts the gain automatically.',pp:[69,83]}),
 I('GAIN M',69,'The gain when the GAIN switch is at M.',HG('9dB'),{w:'ALC adjusts the gain automatically.',pp:[69,83]}),
 I('GAIN H',69,'The gain when the GAIN switch is at H.',HG('18dB'),{w:'ALC adjusts the gain automatically.',pp:[69,83]}),
 I('LOLUX GAIN',69,'How much brighter the LOLUX button makes the picture.','24dB|24dB+SS|*30dB|30dB+SS|36dB|36dB+SS',{w:'SS also slows the shutter to 1/30.',pp:[69,83]}),
 I('SMOOTH TRANS',69,'Makes the change gradual when you flip the GAIN or WHT.BAL switch.','ON|*OFF',{w:'It does not work with a GAIN position at ALC, with FULL AUTO or with LOLUX.'}),
 I('SPOT L/BACK L',69,'How far the automatic iris moves when the AUTO IRIS switch is at SPOT L or BACK L.','LOW|*MIDDLE|HIGH',{w:'MIDDLE is one step from the normal level.',pp:[69,84]}),
 I('ASPECT RATIO',69,'The shape of the recorded picture. LETTER gives a 16:9 picture with black bars above and below.','*4:3|LETTER',{w:'It is fixed at 4:3 while DATE REC records the date. With LETTER, the Y/C OUT connector also tells a TV that the picture is 16:9.',pp:[45,69]})]}),
I('CAMERA PROCESS',70,'The look of the picture. Only in camera mode.','',{cam:1,s:[
 I('MASTER BLACK',70,'Raises or lowers black.',M10),
 I('DETAIL',70,'Makes the picture sharper or softer.',M10,{w:'Fixed while LOLUX is on.'}),
 I('DTL.V/H BALANCE',70,'Makes the sharpening stronger in one direction. A higher number sharpens horizontally, a lower one vertically.',seq(-5,5,'H-MIN','H-MAX'),{w:'Fixed while LOLUX is on.'}),
 I('SKIN DTL.DETECT',70,'Softens the sharpening in skin colours only.','ON|*OFF',{w:'Pick the colour under SKIN COLOR ADJUST first. SD on the screen shows that it works.',pp:[70,85,86]}),
 I('SCAN',70,'How the picture is scanned. FRAME MODE shows finer detail from top to bottom: 450 lines instead of 380.','*VIDEO|FRAME MODE',{w:'In FRAME MODE bright parts can get a colour, depending on the light.'}),
 I('WHITE CLIP',70,'The level where white is cut off.','*108%|100%',{w:'Pick 100% if the picture looks too white at 108%.'}),
 I('KNEE POINT',70,'The brightness from which bright parts are compressed.','*100%|96%|92%|88%|84%|80%',{w:'It counts while AUTO KNEE is off.'}),
 I('ADVANCED PROCESS',71,'More picture settings.','',{s:[
  I('CINE MODE',71,'Gives the picture tones that come close to film.','*OFF|ON'),
  I('COLOR MATRIX',71,'The way colours are made. WARM gives a red tinge, EXTRA1 to 3 are other choices.','OFF|*STD|WARM|EXTRA1|EXTRA2|EXTRA3',{w:'It gives better colours but more noise. Fixed while CINE MODE is ON.'}),
  I('GAMMA',71,'How dark parts are drawn. A higher number shows more in the dark, but less in the bright parts.','OFF|'+seq(-8,2,'MIN','MAX'),{ot:'OFF, or MIN to MAX, NORMAL (initial setting)',w:'Fixed while CINE MODE is ON.'}),
  I('FLARE<R>',71,'Corrects a red haze in black that comes from stray light in the lens. A higher number gives less red.',M10,{w:'Fixed while LOLUX is on.'}),
  I('FLARE<B>',71,'Corrects a blue haze in black that comes from stray light in the lens. A higher number gives less blue.',M10,{w:'Fixed while LOLUX is on.'}),
  I('SKIN COLOR ADJUST',71,'Teaches the camera which skin colour to soften.','',{pp:[71,85],s:[
   I('SKIN COLOR DET.',71,'Picks up the colour. Set it to EXECUTE, put the skin inside the frame, and set it back to STOP.','*STOP|EXECUTE',{w:'Stripes appear over the parts it recognises. ERROR means that the camera cannot use this colour.',pp:[71,85]}),
   I('SKIN COLOR RANGE',71,'How wide the range of skin colours is.',seq(-12,12,'NARROW','WIDE'),{w:'You can only change it while SKIN COLOR DET. is at EXECUTE.',pp:[71,85]})]})]})]}),
I('AUDIO/VIDEO',72,'Sound and the setup level of the video signal.','',{s:[
 I('TEST TONE',72,'A 1 kHz tone with the colour bars.','*OFF|ON',{pp:[56,72]}),
 I('AUDIO MODE',72,'The sound quality on tape, for both channels.','32K|*48K',{w:'32K records 12-bit sound, 48K records 16-bit sound. This camera cannot add sound to a tape afterwards.'}),
 I('A.OUT AT SEARCH',72,'Whether you hear sound while you search a tape.','OFF|*ON',{pp:[58,72]}),
 I('CH1 FRONT VR',72,'Switches the channel 1 level knob on the front of the camera on or off.','DISABLE|*ENABLE',{w:'The CH-1 knob on the side keeps working.',pp:[50,72]}),
 I('WIND CUT',72,'Cuts low tones, to make wind noise softer.','*OFF|FRONT|REAR|BOTH',{w:'FRONT and REAR are the two audio input connectors.'}),
 I('AUDIO REF.LEVEL',72,'The reference level of the sound on tape.','*–20dB|–12dB',{w:'Use –12dB for tapes that will play on consumer DV equipment. Play a tape with the same setting that you used to record it.'}),
 I('AUDIO SELECT',72,'Which sound you hear from a tape with four channels.','*CH1/2|MIX|CH3/4',{w:'You can only set it in VTR mode. This camera itself records on channels 1 and 2.',pp:[59,72]}),
 I('AUDIO MONITOR',72,'Stereo or mixed sound on the PHONES jack while the MONITOR SELECT switch is at MIX.','STEREO|*MIX',{w:'At STEREO the loudspeaker plays channel 1 only.',pp:[51,72]}),
 I('SET UP',72,'Adds a setup signal to the video output.','0.0%|*7.5%',{pp:[6,72]})]}),
I('LCD/VF',73,'What the monitor and the viewfinder show. In VTR mode only the second page is there.','',{pp:[73,74],s:[
 I('ZEBRA',73,'Which brightness gets stripes when the ZEBRA switch is on.','*70-80%|85-95%|OVER 95%|OVER 100%',{pp:[73,80]}),
 I('F.NO/IRIS IND.',73,'Shows the iris value, with or without a mark for the automatic iris level.','*OFF|F.NO|F.NO+IND.',{w:'It stands in status 1. Some lenses do not send an iris value.',pp:[22,73]}),
 I('FILTER',73,'Shows the position of the FILTER knob.','*OFF|ON',{w:'It stands in status 1. The menu picture on page 65 shows ON, the table on page 73 gives OFF as the initial setting.'}),
 I('SAFETY ZONE',73,'Shows a frame that marks the safe part of a 4:3 or 16:9 picture.','*OFF|NORMAL|16:9',{w:'With ASPECT RATIO at LETTER it is always the 16:9 frame.',pp:[26,73]}),
 I('CENTER MARK',73,'Shows a cross in the middle, together with the safety zone.','*ON|OFF',{w:'You can only set it while SAFETY ZONE is on.',pp:[26,73]}),
 I('TAPE REMAIN',74,'Shows how many minutes of tape are left.','OFF|*ON',{pp:[22,74]}),
 I('TC/UB',74,"Shows the time code or the user's bits.",'*OFF|ON',{w:'The COUNTER switch picks which of the two. The menu picture on page 65 shows ON, the table on page 74 gives OFF as the initial setting.',pp:[62,74]}),
 I('AUDIO',74,'Shows the sound level meters.','*OFF|ON',{w:'The menu picture on page 65 shows ON, the table on page 74 gives OFF as the initial setting.',pp:[22,74]}),
 I('LCD COLOR',74,'The strength of the colours on the monitor.',M5,{pp:[40,74]}),
 I('LCD PEAKING',74,'How sharp edges look on the monitor.',M5,{sc:'LCD PEAKINGS',pp:[40,74]})]}),
I('TC/UB/CLOCK',75,"Time code, user's bits, date and time.",'',{s:[
 I('TC PRESET',75,'Sets the start of the time code.','',{a:'tc',ot:'Hours, minutes, seconds and frames, then EXECUTE or CANCEL',pp:[63,75]}),
 I('TC CLEAR',75,'Puts the time code at zero.','*CANCEL|EXECUTE',{a:'do',pp:[63,75]}),
 I('UB PRESET',75,"Sets the user's bits: eight digits of your choice, from 0 to F.",'',{a:'ub',ot:'Eight digits, then EXECUTE or CANCEL',w:'Do not set all digits to F.',pp:[63,75]}),
 I('UB CLEAR',75,"Puts the user's bits at zero.",'*CANCEL|EXECUTE',{a:'do',pp:[63,75]}),
 I('DROP/NON DROP',75,'How the time code counts. DROP keeps up with the clock, NON DROP counts every frame.','*DROP|NON DROP',{pp:[62,75]}),
 I('TIME/DATE',76,'How the date and time are shown and recorded.','',{s:[
  I('DISPLAY',76,'Shows the date and time on the screen.','*OFF|ON',{pp:[43,76]}),
  I('DISPLAY MODE',76,'With which picture you see the date and time.','*BARS+CAM|BARS|CAM',{w:'In VTR mode they always show.',pp:[43,76]}),
  I('DATE REC',76,'Records the date and time in the picture on the tape.','*OFF|BARS|BARS+CAM',{w:'It fixes the picture shape at 4:3. You cannot change it while you record.',pp:[43,76]}),
  I('DISPLAY STYLE',76,'Shows the date, the time or both.','*DATE+TIME|DATE|TIME',{pp:[43,76]}),
  I('DATE STYLE',76,'The order of year, month and day.','YY/MM/DD|*MM/DD/YY|DD/MM/YY',{pp:[41,76]}),
  I('TIME STYLE',76,'A 24-hour or 12-hour clock.','*24HOUR|12HOUR',{pp:[41,76]}),
  I('SEC DISPLAY',76,'Shows the seconds.','OFF|*ON',{pp:[41,76]}),
  I('CLOCK ADJUST',76,'Sets the clock.','',{pp:[42,76],s:[
   I('DATE(MM/DD/YY)',42,'The date: month, day, year.','',{a:'date'}),
   I('TIME',42,'The time: hours and minutes. Press the dial at a time signal to set it exactly.','',{a:'time'})]})]})]}),
I('OTHERS',77,'Outputs, tape, alarm, battery and tally lamps.','',{pp:[77,78],s:[
 I('OUTPUT CHAR.',77,'Also shows the texts of the viewfinder on a monitor at MONITOR OUT or Y/C OUT.','*OFF|ON',{pp:[16,77]}),
 I('NET REMOTE',77,'Lets the optional KA-DV5000 network pack control the camera.','*OFF|ON',{w:'At ON the buttons on the camera itself do not work.'}),
 I('DV REC TRIGGER',77,'Starts and stops a second recorder on the DV connector together with the camera.','OFF|*ON',{w:'Set it to OFF with the Backup Recording function of a BR-DV600A or BR-DV3000. The menu picture on page 65 shows OFF, the table on page 77 gives ON as the initial setting.',pp:[61,77]}),
 I('LONG PAUSE TIME',77,'How long the camera waits in standby before the head drum stops, to protect the tape.','3MIN|*30MIN',{w:'In the cold, or while stopped or on a still picture, it is always 3 minutes.',pp:[55,77]}),
 I('REM FF/REW MODE',77,'What the camera does when an edit controller asks for fast forward or rewind.','*FF/REW|SEARCH'),
 I('STEP SLOW MODE',77,'How far a remote control moves a still picture at each step.','FIELD|*FRAME'),
 I('ALARM VR LEVEL',78,'The loudness of the warning tone.','OFF|LOW|MIDDLE|*HIGH',{pp:[78,89]}),
 I('BATTERY TYPE',78,'The kind of battery you use, so that the low battery warning is right.','*12V|13.2V|14.4V',{w:'13.2V and 14.4V are for Anton-Bauer batteries of the 13 and 14 series. It does nothing on the DC IN connector.',pp:[36,78]}),
 I('FRONT TALLY',78,'How the tally light on the viewfinder works. BLINK also blinks while a recording is starting.','*BLINK|ON'),
 I('BACK TALLY',78,'How the tally lamp on the rear works. BLINK also blinks while a recording is starting.','OFF|*BLINK|ON'),
 I('DRUM HOUR',78,'Hours the head drum has run. You can only read it.','',{a:'info',val:'00200',pp:[78,91]})]}),
I('FILE MANAGE',67,'Stores your menu settings in the camera and brings them back.','',{s:[
 I('LOAD FILE',67,'Which stored file to load.','*CAM1|CAM2',{f:1}),
 I('LOAD',67,'Loads the chosen file. The camera switches itself off and on.','*CANCEL|EXECUTE',{a:'do'}),
 I('STORE FILE',67,'Where to store the settings.','*CAM1|CAM2',{f:1}),
 I('STORE',67,'Stores the settings you use now.','*CANCEL|EXECUTE',{a:'do'}),
 I('RESET FILE',67,'What to put back to the factory settings. CURRENT is what you use now.','*CAM1|CAM2|CURRENT',{f:1}),
 I('RESET',67,'Resets the chosen file. The camera switches itself off and on.','*CANCEL|EXECUTE',{a:'do'})]}),
I('MENU ALL RESET',68,'Puts all menu settings of camera mode and VTR mode back to the initial settings. The camera switches itself off and on.','*CANCEL|EXECUTE',{a:'do'})
];
/* which line is on which page. x: value column, counted in characters from the left. An empty name moves PAGE BACK up and leaves a blank line. */
const L1='ZEBRA,F.NO/IRIS IND.,FILTER,SAFETY ZONE,CENTER MARK',L2='TAPE REMAIN,TC/UB,AUDIO,LCD COLOR,LCD PEAKING';
const PAGES={'LCD/VF':{x:17,t:['LCD/VF(1/2)','LCD/VF(2/2)'],l:[L1,L2]},'OTHERS':{x:17,t:['OTHERS(1/2)','OTHERS(2/2)'],l:['OUTPUT CHAR.,NET REMOTE,DV REC TRIGGER,LONG PAUSE TIME,REM FF/REW MODE,STEP SLOW MODE','ALARM VR LEVEL,BATTERY TYPE,FRONT TALLY,BACK TALLY,,DRUM HOUR']}};
const VTR={'LCD/VF':{x:17,t:['LCD/VF(2/2)'],l:[L2]}};
/* column of the values on the other pages */
const COL={'CAMERA OPERATION':16,'CAMERA PROCESS':17,'ADVANCED PROCESS':17,'SKIN COLOR ADJUST':18,'AUDIO/VIDEO':17.4,'TC/UB/CLOCK':15,'TIME/DATE':15.6,'CLOCK ADJUST':16,'FILE MANAGE':17};
const key=i=>i.id||i.n;
const optText=o=>{const l=o.split('|');const v=x=>x.startsWith('*')?x.slice(1)+' (initial setting)':x;return l.length>9&&l[0]!='–3dB'?`${l[0]} to ${l.at(-1)}, ${l.find(x=>x[0]=='*').slice(1)} (initial setting)`:l.map(v).join(', ')};
const pagesOf=i=>[...new Set([i.pp||i.p].flat())];
function menuTabs(){return MENU.map(t=>{const out=[],add=(i,path)=>out.push({n:i.n,at:path.length>1?path.slice(1).join(' > '):'',what:i.what,p:pagesOf(i),warn:i.w,opts:i.ot||(i.o?optText(i.o):''),go:[...path,key(i)].join('>')}),walk=(l,path)=>{for(const i of l){add(i,path);if(i.s)walk(i.s,[...path,key(i)])}};if(t.s)walk(t.s,[key(t)]);else add(t,[]);return {n:t.n,what:t.what,p:pagesOf(t),items:out}})}

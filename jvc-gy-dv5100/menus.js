/* Menus of the JVC GY-DV5100. Texts: JVC's instructions LWT0230-001A-H, pages 71 to 87. What stands on which page of the menu follows the menu map on page 71.
   o: options, * = initial setting from the tables. w: extra note. pp: more pages. sc: how the screen writes the name. a: what the working copy does with it. */
const I=(n,p,what,o,x)=>({n,p,what,o,...x});
const seq=(a,b,lo,hi)=>{const l=[];for(let i=a;i<=b;i++)l.push(i==0?'*NORMAL':i==a&&lo?lo:i==b&&hi?hi:String(i).replace('-','–'));return l.join('|')};
const M5=seq(-5,5,'MIN','MAX'),M10=seq(-10,10,'MIN','MAX'),HG=v=>'–3dB|0dB|3dB|6dB|9dB|12dB|15dB|18dB|ALC'.split('|').map(x=>x==v?'*'+x:x).join('|');
const EC='EXECUTE or CANCEL (cancel is the initial setting)';
const SEC=Array.from({length:100},(_,i)=>(i==30?'*':'')+i+'SEC').join('|');
const MENU=[
I('CAMERA OPERATION',75,'How the camera behaves while you shoot. Only in camera mode.','',{cam:1,s:[
 I('SHUTTER',75,'What the SHUTTER dial changes: fixed shutter speeds, or a very fine range to film computer screens without bands.','*STEP|VARIABLE',{w:'STEP goes from 1/7.5 to 1/10000. VARIABLE goes from 60.1 to 2084.6 Hz. It does not suit slow computer monitors of 50 Hz.',pp:[75,90,91]}),
 I('FAW',75,'Puts full-time automatic white balance on one position of the WHT.BAL switch.','*NONE|A|B|PRESET',{w:'It is less accurate than setting the white balance yourself.',pp:[50,75]}),
 I('GAIN L',75,'The gain when the GAIN switch is at L.',HG('0dB'),{w:'ALC adjusts the gain automatically.',pp:[75,92]}),
 I('GAIN M',75,'The gain when the GAIN switch is at M.',HG('9dB'),{w:'ALC adjusts the gain automatically.',pp:[75,92]}),
 I('GAIN H',75,'The gain when the GAIN switch is at H.',HG('18dB'),{w:'ALC adjusts the gain automatically.',pp:[75,92]}),
 I('LOLUX GAIN',75,'How much brighter the LOLUX button makes the picture.','24dB|24dB+SS|*30dB|30dB+SS|36dB|36dB+SS',{w:'SS also slows the shutter to 1/30.',pp:[75,92]}),
 I('SMOOTH TRANS',75,'Makes the change gradual when you flip the GAIN or WHT.BAL switch.','ON|*OFF',{w:'It does not work with a GAIN position at ALC, with FULL AUTO or with LOLUX.'}),
 I('SPOT L/BACK L',75,'How far the automatic iris moves when the AUTO IRIS switch is at SPOT L or BACK L.','LOW|*MIDDLE|HIGH',{w:'MIDDLE is one step from the normal level.',pp:[75,93]}),
 I('ASPECT RATIO',75,'The shape of the recorded picture. LETTER gives a 16:9 picture with black bars above and below. SQUEEZE gives a 16:9 picture without bars.','*4:3|LETTER|SQUEEZE',{w:'SQUEEZE records a 16:9 picture pressed into a 4:3 frame. A TV has to stretch it back. LETTER goes back to 4:3 while DATE REC records the date. With LETTER and SQUEEZE, the Y/C OUT connector also tells a TV that the picture is 16:9.',pp:[47,75]})]}),
I('CAMERA PROCESS',76,'The look of the picture. Only in camera mode.','',{cam:1,s:[
 I('MASTER BLACK',76,'Raises or lowers black.',M10),
 I('DETAIL',76,'Makes the picture sharper or softer.',M10,{w:'Fixed while LOLUX is on.'}),
 I('DTL.V/H BALANCE',76,'Makes the sharpening stronger in one direction. A higher number sharpens horizontally, a lower one vertically.',seq(-5,5,'H-MIN','H-MAX'),{w:'Fixed while LOLUX is on.'}),
 I('DTL.FREQUENCY',76,'How fine the edges are that get sharpened. LOW suits large shapes, HIGH suits fine patterns.','LOW|*MIDDLE|HIGH',{w:'Fixed while LOLUX is on.'}),
 I('SKIN DTL.DETECT',77,'Softens the sharpening in skin colours only.','ON|*OFF',{w:'Pick the colour under SKIN COLOR ADJUST first. SD on the screen shows that it works.',pp:[77,94,95]}),
 I('V.RESOLUTION',77,'V.MAX shows finer detail from top to bottom: about 450 lines instead of 380.','*NORMAL|V.MAX',{w:'With V.MAX bright parts can get a colour, depending on the light.'}),
 I('WHITE CLIP',77,'The level where white is cut off.','*108%|100%',{w:'Pick 100% if the picture looks too white at 108%.'}),
 I('KNEE POINT',77,'The brightness from which bright parts are compressed.','*100%|95%|90%|85%|80%',{w:'It counts while AUTO KNEE is off.'}),
 I('ADVANCED PROCESS',78,'More picture settings.','',{s:[
  I('CINE MODE',78,'Gives the picture tones that come close to film.','*OFF|ON'),
  I('COLOR MATRIX',78,'The way colours are made. WARM gives a red tinge, EXTRA1 to 3 are other choices.','OFF|*STANDARD|WARM|EXTRA1|EXTRA2|EXTRA3',{w:'It gives better colours but more noise. Fixed while CINE MODE is ON.'}),
  I('GAMMA',78,'How dark parts are drawn. A higher number shows more in the dark, but less in the bright parts.','OFF|'+M5,{ot:'OFF, or MIN to MAX, NORMAL (initial setting)',w:'Fixed while CINE MODE is ON.'}),
  I('FLARE<MASTER>',78,'Raises or lowers all of black, to correct a haze that comes from stray light in the lens.',M10,{w:'Fixed while LOLUX is on.'}),
  I('FLARE<R>',78,'Corrects a red haze in black that comes from stray light in the lens. A higher number gives less red.',M10,{w:'Fixed while LOLUX is on.'}),
  I('FLARE<B>',78,'Corrects a blue haze in black that comes from stray light in the lens. A higher number gives less blue.',M10,{w:'Fixed while LOLUX is on.'}),
  I('SKIN COLOR ADJUST',78,'Teaches the camera which skin colour to soften.','',{pp:[78,79,94],s:[
   I('SKIN COLOR DET.',79,'Picks up the colour. Set it to EXECUTE, put the skin inside the frame, and set it back to STOP.','*STOP|EXECUTE',{w:'Stripes appear over the parts it recognises. ERROR means that the camera cannot use this colour.',pp:[79,94]}),
   I('SKIN COLOR RANGE',79,'How wide the range of skin colours is.',seq(-12,12,'NARROW','WIDE'),{w:'You can only change it while SKIN COLOR DET. is at EXECUTE.',pp:[79,94]})]})]})]}),
I('AUDIO/VIDEO',79,'Sound and the setup level of the video signal.','',{s:[
 I('TEST TONE',79,'A 1 kHz tone with the colour bars.','*OFF|ON',{pp:[60,79]}),
 I('AUDIO MODE',79,'The sound quality on tape, for both channels.','32K|*48K',{w:'32K records 12-bit sound, 48K records 16-bit sound. This camera cannot add sound to a tape afterwards.'}),
 I('A.OUT AT SEARCH',79,'Whether you hear sound while you search a tape or play it slowly.','OFF|*ON',{pp:[62,79]}),
 I('CH1 FRONT VR',79,'Switches the channel 1 level knob on the front of the camera on or off.','DISABLE|*ENABLE',{w:'The CH-1 knob on the side keeps working.',pp:[52,79]}),
 I('WIND CUT',79,'Cuts low tones, to make wind noise softer.','*OFF|FRONT|REAR CH1|REAR CH2|ALL',{w:'FRONT is the FRONT MIC IN connector. REAR CH1 and REAR CH2 are the two REAR AUDIO IN connectors.'}),
 I('AUDIO REF.LEVEL',80,'The reference level of the sound on tape.','*–20dB|–12dB',{w:'Use –12dB for tapes that will play on consumer DV equipment. Play a tape with the same setting that you used to record it.'}),
 I('AUDIO SELECT',80,'Which sound you hear from a tape with four channels.','*CH1/2|MIX|CH3/4',{w:'You can only set it in VTR mode. This camera itself records on channels 1 and 2.',pp:[64,80]}),
 I('AUDIO MONITOR',80,'Stereo or mixed sound on the PHONES jack while the MONITOR SELECT switch is at MIX.','STEREO|*MIX',{w:'At STEREO the loudspeaker plays channel 1 only.',pp:[53,80]}),
 I('SET UP',80,'Adds a setup signal to the video output.','0.0%|*7.5%',{pp:80})]}),
I('LCD/VF',81,'What the monitor and the viewfinder show. In VTR mode only the second page is there.','',{pp:[81,82],s:[
 I('ZEBRA',81,'Which brightness gets stripes when the ZEBRA switch is on.','*70-80%|85-95%|OVER 95%|OVER 100%',{pp:[81,89]}),
 I('F.NO/IRIS IND.',81,'Shows the iris value, with or without a mark for the automatic iris level.','*OFF|F.NO|F.NO+IND.',{w:'It stands in status 1. Some lenses do not send an iris value.',pp:[23,81]}),
 I('FILTER',81,'Shows the position of the FILTER knob.','*OFF|ON',{w:'It stands in status 1. The menu picture on page 71 shows ON, the table on page 81 gives OFF as the initial setting.',pp:[23,81]}),
 I('SAFETY ZONE',81,'Shows a frame that marks the safe part of a 4:3 or 16:9 picture.','*OFF|NORMAL|16:9',{w:'With ASPECT RATIO at LETTER it is always the 16:9 frame. With SQUEEZE it is always the 4:3 frame.',pp:[28,81]}),
 I('CENTER MARK',81,'Shows a cross in the middle, together with the safety zone.','*ON|OFF',{w:'You can only set it while SAFETY ZONE is on.',pp:[28,81]}),
 I('BATTERY INFO',82,'How the screen shows what is left in the battery: volts, minutes or a percentage.','*VOLTAGE|TIME|CAPA%',{w:'TIME and CAPA% need the Anton-Bauer battery holder QR JVC DIGI and a battery that sends its charge. With other holders it always shows volts.',pp:[23,82]}),
 I('TAPE REMAIN',82,'Shows how many minutes of tape are left.','OFF|*ON',{pp:[23,82]}),
 I('TC/UB',82,"Shows the time code or the user's bits.",'*OFF|ON',{w:'The COUNTER switch picks which of the two. The menu picture on page 71 shows ON, the table on page 82 gives OFF as the initial setting.',pp:[67,82]}),
 I('AUDIO',82,'Shows the sound level meters.','*OFF|ON',{w:'The menu picture on page 71 shows ON, the table on page 82 gives OFF as the initial setting.',pp:[23,82]}),
 I('LCD COLOR',82,'The strength of the colours on the monitor.',M5,{pp:[42,82]}),
 I('LCD PEAKING',82,'How sharp edges look on the monitor.',M5,{sc:'LCD PEAKINGS',pp:[42,82]})]}),
I('TC/UB/CLOCK',83,"Time code, user's bits, date and time.",'',{s:[
 I('TC PRESET',83,'Sets the start of the time code.','',{a:'tc',ot:'Hours, minutes, seconds and frames, then EXECUTE, CANCEL or ZERO PRESET (all zeros)',pp:[69,83]}),
 I('UB PRESET',83,"Sets the user's bits: eight digits of your choice, from 0 to F.",'',{a:'ub',ot:'Eight digits, then EXECUTE, CANCEL or ZERO PRESET (all zeros)',w:'You cannot set all digits to F.',pp:[69,83]}),
 I('DROP/NON DROP',83,'How the time code counts. DROP keeps up with the clock, NON DROP counts every frame.','*DROP|NON DROP',{pp:[68,83]}),
 I('HEADER REC',84,'Records colour bars with a tone and then black at the start of a tape, and sets the time code for the first scene.','',{pp:[58,59,84],s:[
  I('START KEY',84,'Switches the function on. STOP+VTR means: hold STOP and press the VTR button.','STOP+VTR|*DISABLE',{pp:[58,84]}),
  I('TC DATA',84,'The time code at the moment that the header ends and the camera waits for your first scene.','',{a:'htc',ot:'Hours, minutes, seconds and frames, then EXECUTE, CANCEL or ZERO PRESET (all zeros)',w:'It is used with TC GENE. at PRST REC or REGEN. It can differ by a few frames.',pp:[58,84]}),
  I('UB DATA',84,"The user's bits of the header.",'',{a:'hub',ot:'Eight digits, then EXECUTE, CANCEL or ZERO PRESET (all zeros)',pp:[58,84]}),
  I('BARS TIME',84,'How long it records colour bars with a 1 kHz tone.',SEC,{ot:'0 to 99 seconds, 30SEC (initial setting)',pp:[58,84]}),
  I('BLACK TIME',84,'How long it records black without sound.',SEC,{ot:'0 to 99 seconds, 30SEC (initial setting)',pp:[58,84]})]}),
 I('TIME/DATE',85,'How the date and time are shown and recorded.','',{s:[
  I('DISPLAY',85,'Shows the date and time on the screen.','*OFF|ON',{pp:[45,85]}),
  I('DISPLAY MODE',85,'With which picture you see the date and time.','*BARS+CAM|BARS|CAM',{w:'In VTR mode the date of the tape shows in every setting, if DATE REC is at OFF.',pp:[45,85]}),
  I('DATE REC',85,'Records the date and time in the picture on the tape.','*OFF|BARS|BARS+CAM',{w:'It puts a LETTER picture back to 4:3. You cannot change it while you record. A date that is recorded in the picture is always there when you play the tape.',pp:[45,85]}),
  I('DISPLAY STYLE',85,'Shows the date, the time or both.','*DATE+TIME|DATE|TIME',{pp:[45,85]}),
  I('DATE STYLE',85,'The order of year, month and day.','YY/MM/DD|*MM/DD/YY|DD/MM/YY',{pp:[43,85]}),
  I('TIME STYLE',85,'A 24-hour or 12-hour clock.','*24HOUR|12HOUR',{pp:[43,85]}),
  I('SEC DISPLAY',85,'Shows the seconds.','OFF|*ON',{pp:[43,85]}),
  I('CLOCK ADJUST',85,'Sets the clock.','',{pp:[44,85],s:[
   I('DATE(MM/DD/YY)',44,'The date: month, day, year.','',{a:'date'}),
   I('TIME',44,'The time: hours and minutes. Press the dial at a time signal to set it exactly.','',{a:'time'})]})]})]}),
I('OTHERS',86,'Outputs, tape, alarm, battery and tally lamps.','',{pp:[86,87],s:[
 I('OUTPUT CHAR.',86,'Also shows the texts of the viewfinder on a monitor at MONITOR OUT or Y/C OUT.','*OFF|ON',{pp:[17,86]}),
 I('DV REC TRIGGER',86,'Starts and stops a second recorder on the DV connector together with the camera.','*OFF|ON',{w:'Leave it at OFF with the Backup Recording function of a BR-DV600A or BR-DV3000.',pp:[66,86]}),
 I('LONG PAUSE TIME',86,'How long the camera waits in standby before the head drum stops, to protect the tape.','3MIN|*5MIN',{w:'In the cold, or while stopped or on a still picture, it is 3 minutes or less.',pp:[57,86]}),
 I('REM FF/REW MODE',86,'What the camera does when an edit controller asks for fast forward or rewind.','*FF/REW|SEARCH'),
 I('STEP SLOW MODE',86,'How far the picture moves at each step in still and slow playback.','FIELD|*FRAME',{pp:[63,86]}),
 I('ALARM VR LEVEL',87,'The loudness of the warning tone.','OFF|LOW|*MIDDLE|HIGH',{w:'The menu picture on page 71 shows HIGH, the table on page 87 gives MIDDLE as the initial setting.',pp:[87,98]}),
 I('BATTERY TYPE',87,'The kind of battery you use, so that the low battery warning is right.','12V|13.2V|*14.4V',{w:'12V is for flat NP-1B batteries. 13.2V is for Anton-Bauer batteries of the 13 series, 14.4V for the 14 series and the DIONIC 90. It does nothing on the DC IN connector.',pp:[38,87]}),
 I('FRONT TALLY',87,'How the tally light on the viewfinder works. BLINK also blinks while a recording is starting.','*BLINK|ON'),
 I('BACK TALLY',87,'How the tally lamp on the rear works. BLINK also blinks while a recording is starting.','OFF|*BLINK|ON'),
 I('DRUM HOUR',87,'Hours the head drum has run. You can only read it.','',{a:'info',val:'000200H',pp:[87,100]})]}),
I('FILE MANAGE',73,'Stores your menu settings in the camera and brings them back.','',{s:[
 I('LOAD FILE',73,'Which stored file to load.','*A|B',{f:1}),
 I('LOAD',73,'Loads the chosen file. The camera switches itself off and on.','*CANCEL|EXECUTE',{a:'do'}),
 I('STORE FILE',73,'Where to store the settings.','*A|B',{f:1}),
 I('STORE',73,'Stores the settings you use now.','*CANCEL|EXECUTE',{a:'do'}),
 I('RESET FILE',73,'What to put back to the factory settings. CURRENT is what you use now.','*A|B|CURRENT',{f:1}),
 I('RESET',73,'Resets the chosen file. The camera switches itself off and on.','*CANCEL|EXECUTE',{a:'do'})]}),
I('MENU ALL RESET',74,'Puts all menu settings of camera mode and VTR mode back to the initial settings, except the time code, the clock and the user bits. The camera switches itself off and on.','*CANCEL|EXECUTE',{a:'do'})
];
/* which line is on which page. x: value column, counted in characters from the left. An empty name moves PAGE BACK up and leaves a blank line. */
const L1='ZEBRA,F.NO/IRIS IND.,FILTER,SAFETY ZONE,CENTER MARK',L2='BATTERY INFO,TAPE REMAIN,TC/UB,AUDIO,LCD COLOR,LCD PEAKING';
const PAGES={'LCD/VF':{x:17,t:['LCD/VF[1/2]','LCD/VF[2/2]'],l:[L1,L2]},'OTHERS':{x:17,t:['OTHERS[1/2]','OTHERS[2/2]'],l:['OUTPUT CHAR.,DV REC TRIGGER,LONG PAUSE TIME,REM FF/REW MODE,STEP SLOW MODE','ALARM VR LEVEL,BATTERY TYPE,FRONT TALLY,BACK TALLY,,DRUM HOUR']}};
const VTR={'LCD/VF':{x:17,t:['LCD/VF'],l:[L2]}};
/* column of the values on the other pages */
const COL={'CAMERA OPERATION':16,'CAMERA PROCESS':17,'ADVANCED PROCESS':17,'SKIN COLOR ADJUST':18,'AUDIO/VIDEO':17.4,'TC/UB/CLOCK':15,'HEADER REC':15,'TIME/DATE':15.6,'CLOCK ADJUST':16,'FILE MANAGE':17};
const key=i=>i.id||i.n;
const optText=o=>{const l=o.split('|');const v=x=>x.startsWith('*')?x.slice(1)+' (initial setting)':x;return l.length>9&&l[0]!='–3dB'?`${l[0]} to ${l.at(-1)}, ${l.find(x=>x[0]=='*').slice(1)} (initial setting)`:l.map(v).join(', ')};
const pagesOf=i=>[...new Set([i.pp||i.p].flat())];
function menuTabs(){return MENU.map(t=>{const out=[],add=(i,path)=>out.push({n:i.n,at:path.length>1?path.slice(1).join(' > '):'',what:i.what,p:pagesOf(i),warn:i.w,opts:i.ot||(i.o?optText(i.o):''),go:[...path,key(i)].join('>')}),walk=(l,path)=>{for(const i of l){add(i,path);if(i.s)walk(i.s,[...path,key(i)])}};if(t.s)walk(t.s,[key(t)]);else add(t,[]);return {n:t.n,what:t.what,p:pagesOf(t),items:out}})}

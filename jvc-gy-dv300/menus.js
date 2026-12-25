/* Menus of the JVC GY-DV300. Texts: JVC's instructions LWT0017-001C, pages 90 to 99. What stands on which page of the menu follows the menu maps on pages 86 and 87.
   o: options, * = factory setting, ~ = factory setting with the MODE switch at CAM-B. b: kept apart for CAM-A and CAM-B. w: extra note. pp: more pages. a: what the working copy does with it. */
const I=(n,p,what,o,x)=>({n,p,what,o,...x});
const seq=(a,b)=>{const l=['MIN'];for(let i=-a;i<=b;i++)l.push(i==0?'*NORMAL':String(i).replace('-','–'));return [...l,'MAX'].join('|')};
const M4=seq(4,4),M9=seq(9,9),EL='MIN|'+Array.from({length:20},(_,i)=>i==9?'*10':i+1).join('|')+'|MAX';
const MENU=[
I('MODE',90,'Automatic or manual shooting. With MANUAL you get the OPERATION menu, where you choose which things you set yourself.','*AUTO|MANUAL',{b:1,cam:1,pp:[47,48,90]}),
I('EARPHONE LEVEL',90,'The volume on the EARPHONE jack while you shoot. A higher number is louder.',EL,{cam:1,pp:[51,90]}),
I('VTR SET',99,'Playing tapes. Only with the MODE switch at VTR.','',{vtr:1,s:[
 I('PB AUDIO SELECT',99,'Which sound you hear from a tape with four sound channels.','*CH1/2|MIX|CH3/4',{w:'This camera itself records on channels 1 and 2. At CH3/4 you hear nothing of your own recordings.',pp:[83,99,102]}),
 I('REM FF/REW MODE',99,'What the camera does when an editing controller asks for fast forward or rewind.','*FF/REW|SEARCH',{w:'Use SEARCH if the controller does not find its cue points correctly.'}),
 I('DRUM HOUR',99,'Hours the head drum has run. You can only read it.','',{a:'info',val:'000200',pp:[9,99,104]})]}),
I('SYSTEM SET',91,'Sound inputs, recording and other functions. With the MODE switch at VTR it is one shorter page.','',{pp:[54,91,92,93],s:[
 I('MIC1 INPUT SEL',91,'Picks the built-in microphone or the one on the MIC 1 connector. They cannot work at the same time.','*INT|XLR',{w:'The picture on page 86 shows OFF here. The table and the other pictures show INT and XLR.',pp:[49,91]}),
 I('WIND CUT MIC1',91,'Softens wind noise on the built-in microphone or the MIC 1 connector.','*OFF|ON',{pp:[77,91]}),
 I('WIND CUT MIC2',91,'Softens wind noise on the MIC 2 connector.','*OFF|ON',{pp:[77,91]}),
 I('+48V MIC1',91,'Sends 48 volts to a microphone on the MIC 1 connector that needs it (phantom power).','*OFF|ON',{w:'It cannot be set while MIC1 INPUT SEL is at INT. Set it to OFF before you connect another kind of microphone.',pp:[50,91]}),
 I('+48V MIC2',91,'Sends 48 volts to a microphone on the MIC 2 connector that needs it (phantom power).','*OFF|ON',{w:'Set it to OFF before you connect another kind of microphone.',pp:[50,91]}),
 I('AUDIO MODE',91,'The sound quality on tape, for both channels.','32K|*48K',{w:'32K records 12-bit sound, 48K records 16-bit sound. This camera cannot add sound to a tape afterwards.'}),
 I('REC MODE',91,'The recording speed. LP fits 1.5 times as much on a tape.','*SP|LP',{pp:[91,93]}),
 I('LONG PAUSE TIME',92,'How long the camera waits in standby or on a still picture before the head drum stops, to protect the tape.','3MIN|*30MIN',{w:'In the cold it is always 3 minutes.',pp:[60,81,92]}),
 I('FADER',92,'Lets the picture come up from black when a recording starts, and go down to black when it stops.','*OFF|BLACK',{pp:[56,92]}),
 I('TALLY',92,'Whether the tally lamp lights during a recording.','OFF|*ON',{pp:[56,92,93]}),
 I('HANDLE ZOOM',92,'The speed of the zoom lever on the handle.','SLOW|*MEDIUM|FAST',{pp:[53,92]}),
 I('DATE REC',92,'With which picture the date and time go onto the tape.','*BARS|BARS+CAM',{w:'It counts only when TIME/DATE is at DISP+REC.',pp:[43,92]}),
 I('ASPECT',92,'The shape of the recorded picture. LETTER gives a 16:9 picture with black bars above and below.','*4:3|LETTER',{w:'It is fixed at 4:3 while TIME/DATE is at DISP+REC. With LETTER, the Y/C OUT connector also sends a wide-screen signal.',pp:[18,56,92]}),
 I('NET REMOTE',93,'Lets signals from outside control the camera through the optional KA-DV300 network pack.','OFF|*ON'),
 I('VF+LCD',93,'Shows the picture and readings on the monitor and in the viewfinder at the same time.','*OFF|ON',{w:'At OFF the viewfinder does not show the readings while you use the monitor.',pp:[22,93]}),
 I('SET UP',93,'Adds a setup level of 7.5% to the signal on VIDEO OUT and Y/C OUT.','OFF|*ON',{w:'The table on page 93 marks ON as the factory setting. The menu pictures show OFF.',pp:[56,86,93]})]}),
I('DISPLAY SET',94,'What the monitor and the viewfinder show, and how bright they are.','',{pp:[94,95],s:[
 I('ZEBRA',94,'Draws stripes over the bright parts of the picture, so that you see where it gets too bright.','*OFF|70~80%|85~95%|OVER 95%|OVER 100%',{cam:1,w:'The stripes are not recorded and do not come out of VIDEO OUT or Y/C OUT.',pp:[75,94]}),
 I('LCD BRIGHTNESS',94,'The brightness of the monitor.',M4,{pp:[39,94]}),
 I('LCD COLOR',94,'The strength of the colours on the monitor.',M4,{pp:[39,94]}),
 I('LCD PEAKING',94,'How sharp edges look on the monitor.',M4,{pp:[39,94]}),
 I('VF BRIGHTNESS',94,'The brightness of the viewfinder.',M4,{pp:[40,94]}),
 I('VF COLOR',94,'The strength of the colours in the viewfinder.',M4,{pp:[40,94]}),
 I('VF PEAKING',94,'How sharp edges look in the viewfinder.',M4,{pp:[40,94]}),
 I('TAPE REMAIN',95,'Shows how many minutes of tape are left.','*ON|OFF',{pp:[23,95]}),
 I('TIME CODE',95,'Shows the time code.','*ON|OFF',{pp:[46,95]}),
 I('TIME/DATE',95,'Shows the date and time, and can also record them in the picture on the tape.','DISP+REC|*DISPLAY|OFF',{w:'DISP+REC fixes the picture shape at 4:3. With the MODE switch at VTR it changes into OFF(D+R), and nothing is shown or recorded.',pp:[43,95]}),
 I('DISP STYLE',95,'Shows the date, the time or both.','*DATE+TIME|TIME|DATE',{pp:[43,95]}),
 I('AUDIO LEVEL',95,'Shows the sound level meters.','*ON|OFF'),
 I('CENTER MARK',95,'Shows a mark in the middle of the picture.','*OFF|ON',{cam:1}),
 I('OUTPUT CHAR.',95,'Also shows the texts of the screen on a TV at VIDEO OUT or Y/C OUT.','OFF|*MIX',{pp:[18,95]})]}),
I('CAMERA SET',96,'The look of the picture. CAM-A and CAM-B each have their own settings.','',{b:1,cam:1,pp:[79,96,97],s:[
 I('MASTER BLACK',96,'Raises or lowers black.',M9),
 I('DETAIL',96,'Makes the edges in the picture sharper or softer.',M9),
 I('DTL.VH BALANCE',96,'Makes the sharpening stronger in one direction. A higher number sharpens horizontally, a lower one vertically.',M4,{w:'The table on page 96 calls it DTL. VH FREQUENCY.',pp:[79,96]}),
 I('V.RESOLUTION',96,'Shows finer detail from top to bottom: 420 lines with V.MAX instead of 380.','*NORMAL|V.MAX',{w:'V.MAX needs more light, and bright parts can get a colour.'}),
 I('AUTO KNEE',96,'Keeps detail in a bright background, such as a view through a window.','OFF|*ON',{w:'A fast and bright object, such as a car in the sun, can change the brightness of the whole picture. Set it to OFF then.'}),
 I('BLACK',97,'STRETCH shows more in the dark parts. COMPRESS makes them darker, for a pale picture with little contrast.','*NORMAL|STRETCH|COMPRESS'),
 I('COLOR MATRIX',97,'Gives better colours, but more noise.','*ON|OFF',{w:'It cannot be set while GAMMA is at CINEMA.'}),
 I('GAMMA',97,'CINEMA gives the picture tones that come close to film.','*NORMAL|CINEMA')]}),
I('OPERATION',98,'What you set yourself while you shoot. It is only there when MODE is at MANUAL. CAM-A and CAM-B each have their own settings.','',{b:1,cam:1,pp:[47,98],s:[
 I('AE',98,'Automatic exposure: the camera sets the gain, shutter and iris together.','*ON|OFF',{w:'Set it to OFF to use the GAIN and SHUTTER buttons or the iris by hand.',pp:[62,98]}),
 I('IRIS',98,'Automatic iris, or by hand with the IRIS dial.','*AUTO|~MANUAL',{w:'It cannot be set while AE is ON.',pp:[68,69,98]}),
 I('SHUTTER',98,'What the SHUTTER button changes: fixed speeds, or a very fine range to film computer screens.','*STEP|VARIABLE',{w:'It cannot be set while AE is ON. VARIABLE goes from 60.1 to 2084.6 Hz.',pp:[70,71,98]}),
 I('WHITE BALANCE',98,'Automatic white balance, or by hand with the AW button.','*AUTO|~PUSH AUTO',{pp:[66,67,98]}),
 I('OIS',98,'Steadies the picture when you film by hand.','~OFF|*ON',{w:'Set it to OFF on a tripod.',pp:[78,98]}),
 I('CH1 AUDIO LEVEL',98,'Automatic sound level on channel 1, or by hand with the CH-1 knob.','*AUTO|~MANUAL',{pp:[76,77,98]}),
 I('CH2 AUDIO LEVEL',98,'Automatic sound level on channel 2, or by hand with the CH-2 knob.','*AUTO|~MANUAL',{pp:[76,77,98]})]}),
I('CLOCK/TC',99,'Clock, date style and time code.','',{pp:[41,45,99],s:[
 I('TC PRESET',45,'Sets where the time code starts.','',{pp:[45,46,99],s:[
  I('TC',45,'The time code: hours, minutes, seconds and frames.','',{a:'tc',ot:'Hours, minutes, seconds and frames',w:'It only counts when you record from the very beginning of the tape. The value is lost when you switch the camera off.',pp:[45,46]}),
  I('CLEAR',46,'Puts the time code at zero.','*CANCEL|EXECUTE',{a:'do'})]}),
 I('CLOCK ADJUST',41,'Sets the clock.','',{pp:[41,42,99],s:[
  I('DATE',42,'The date. The name on the screen shows the order of month, day and year.','',{a:'date'}),
  I('TIME',42,'Hours and minutes. Press the dial at a time signal to set it exactly.','',{a:'time'})]}),
 I('DATE STYLE',99,'The order of year, month and day.','YY/MM/DD|*MM/DD/YY|DD/MM/YY',{pp:[41,99]}),
 I('TIME STYLE',99,'A 24-hour or 12-hour clock.','*24HOUR|12HOUR',{pp:[41,99]}),
 I('SEC DISPLAY',99,'Shows the seconds.','*ON|OFF',{pp:[41,99]})]}),
I('MENU ALL RESET',90,'Puts all menu settings of CAM-A, CAM-B and VTR back to the factory settings. The camera switches itself off and on.','*CANCEL|EXECUTE',{a:'do'})
];
/* which line is on which page of the menu */
const S1='MIC1 INPUT SEL,WIND CUT MIC1,WIND CUT MIC2,+48V MIC1,+48V MIC2,AUDIO MODE,REC MODE,LONG PAUSE TIME',S2='FADER,TALLY,HANDLE ZOOM,DATE REC,ASPECT,NET REMOTE,VF+LCD,SET UP';
const D0='LCD BRIGHTNESS,LCD COLOR,LCD PEAKING,VF BRIGHTNESS,VF COLOR,VF PEAKING';
const PAGES={'SYSTEM SET':{t:['SYSTEM[1/2]','SYSTEM[2/2]'],l:[S1,S2]},'DISPLAY SET':{t:['DISPLAY[1/2]','DISPLAY[2/2]'],l:['ZEBRA,'+D0,'TAPE REMAIN,TIME CODE,TIME/DATE,DISP STYLE,AUDIO LEVEL,CENTER MARK,OUTPUT CHAR.']}};
const VTR={'SYSTEM SET':{t:['SYSTEM'],l:['REC MODE,LONG PAUSE TIME,TALLY,NET REMOTE,VF+LCD,SET UP']},'DISPLAY SET':{t:['DISPLAY[1/2]','DISPLAY[2/2]'],l:[D0,'TAPE REMAIN,TIME CODE,TIME/DATE,DISP STYLE,AUDIO LEVEL,OUTPUT CHAR.']}};
const key=i=>i.id||i.n;
const optText=o=>{const l=o.split('|'),B=l.some(x=>x[0]=='~'),v=x=>x[0]=='*'?x.slice(1)+(B?' (factory setting of CAM-A)':' (factory setting)'):x[0]=='~'?x.slice(1)+' (factory setting of CAM-B)':x;return l.length>8?`${l[0]} to ${l.at(-1)}, ${l.find(x=>x[0]=='*').slice(1)} (factory setting)`:l.map(v).join(', ')};
const pagesOf=i=>[...new Set([i.pp||i.p].flat())];
function menuTabs(){return MENU.map(t=>{const out=[],add=(i,path)=>out.push({n:i.n,at:path.length>1?path.slice(1).join(' > '):'',what:i.what,p:pagesOf(i),warn:i.w,opts:i.ot||(i.o?optText(i.o):''),go:[...path,key(i)].join('>')}),walk=(l,path)=>{for(const i of l){add(i,path);if(i.s)walk(i.s,[...path,key(i)])}};
if(t.s)walk(t.s,[key(t)]);else add(t,[]);return {n:t.n,what:t.what,p:pagesOf(t),items:out}})}

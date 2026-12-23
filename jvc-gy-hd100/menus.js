/* Menus of the JVC GY-HD110/HD111 and GY-HD100/HD101.
   Texts: GY-HD110/111 instructions LST0392-001B-H, pages 61 to 87, and GY-HD100/101 instructions LWT0278-001B-H, pages 59 to 83.
   What stands on which page of the menu follows the menu maps: GY-HD110 page 61, GY-HD100 page 59. Page numbers here are those of the GY-HD110;
   pageOf() turns them into GY-HD100 pages.
   o: options, * = factory value (bold in the manual). w: extra note. m: only this model. r: line with its own EXECUTE row. a: what the working copy does with it.
   v0: what differs on the GY-HD100. */
const I=(n,p,what,o,x)=>({n,p,what,o,...x});
const seq=(a,b,lo,hi)=>{const l=[];for(let i=a;i<=b;i++)l.push(i==0?'*NORMAL':i==a&&lo?lo:i==b&&hi?hi:String(i).replace('-','–'));return l.join('|')};
const M5=seq(-5,5,'MIN','MAX'),M10=seq(-10,10,'MIN','MAX'),G='0dB|3dB|6dB|9dB|12dB|15dB|18dB|ALC';
const JOB='*NONE|BARS|PRESET TEMP.|B.STRETCH1|B.STRETCH2|B.STRETCH3|B.COMPRESS1|B.COMPRESS2|B.COMPRESS3';
const EXT='CAM1|CAM2|EXT1|EXT2|EXT3|EXT4';
const TAPEREC='Not while you record.';
const MENU=[
I('VIDEO FORMAT',64,'What the camera records on tape, and what comes out of the video connectors.','',{w:TAPEREC,s:[
 I('FRAME RATE',64,'The frame rate family. It decides which formats you can pick at REC.','*60/30|50/25|24',{r:'EXECUTE|CANCEL',w:'After EXECUTE the camera restarts. The European (E) model starts at 50/25 from the factory.',pp:[46,64],a:'rate'}),
 I('REC',64,'The format the camera records on tape.','DV-60I|HDV-SD60P|*HDV-HD30P',{r:'EXECUTE|CANCEL',a:'rec',ot:'At 60/30: DV-60I (U model), HDV-SD60P, HDV-HD30P (factory). At 50/25: HDV-SD50P, HDV-HD25P, DV-50I and DV-25P (E model). At 24: DV-24P and DV-24PA (U model), HDV-HD24P',w:'The DV formats differ between the American (U) and European (E) models.',pp:[46,64]}),
 I('ASPECT',64,'The picture shape in DV.','*4:3|16:9',{w:'In HDV it is fixed at 16:9. In DV, 16:9 has less vertical detail than 4:3.',pp:[47,64]}),
 I('HDV PB OUTPUT',65,'The format that comes out while you play an HDV tape.','*NATIVE|720P|1080I|480P|NTSC',{ot:'NATIVE (factory), 720P, 1080I, 480P and NTSC (at 60/30 and 24), 576P and PAL (at 50/25)',w:'You can only set it with a component output: OUTPUT TERMINAL at COMPONENT, or at AUTO with component cables connected.'}),
 I('PB TAPE',65,'Which recordings on a tape the camera plays.','*AUTO|DV|HDV|DVCAM',{w:'Normally leave it at AUTO.'}),
 I('OUTPUT TERMINAL',65,'The kind of video signal on the VIDEO/Y, PB and PR connectors.','*AUTO|COMPOSITE|COMPONENT',{w:'AUTO looks at which cables are connected.',pp:[56,65]}),
 I('DOWN CONV.[HDV]',65,'How the wide HDV picture fits on a 4:3 screen.','SQUEEZE|*LETTER|SIDE CUT',{m:'110',w:'LETTER puts black bars above and below. SQUEEZE makes everything look narrow. SIDE CUT leaves the sides out. In DV it is fixed at SQUEEZE.',pp:[47,65]}),
 I('SET UP',65,'Adds a setup signal to the video output.','0.0%|*7.5%',{w:'The European (E) model starts at 0.0%. The line disappears at FRAME RATE 50/25. Other settings and the cables can fix it at 0.0%.'})]}),
I('CAMERA OPERATION',66,'How the camera behaves while you shoot.','',{cam:1,s:[
 I('AE LEVEL',66,'Makes the automatic exposure brighter or darker.','–3|–2|–1|*NORMAL|1|2|3',{w:'It works on auto iris, ALC and EEI. ALC is automatic gain and EEI is automatic shutter.'}),
 I('ALC MAX',66,'The most gain that automatic gain may use.','6dB|12dB|*18dB'),
 I('PRESET TEMP.',66,'The colour temperature used when the WHT.BAL switch is at PRST.','*3200K|5600K',{w:'3200K suits halogen lamps, 5600K suits sunlight. It does nothing while FAW is on PRESET.'}),
 I('SMOOTH TRANS',66,'Makes the change gradual when you flip the GAIN or WHT.BAL switch.','*OFF|ON',{w:'It does not work when the GAIN position is set to ALC or FULL AUTO is on.'}),
 I('BARS',66,'Shows colour bars in place of the camera picture.','*OFF|ON',{w:'It is always off in FULL AUTO.',pp:[66,88]})]}),
I('CAMERA PROCESS',67,'The look of the picture.','',{cam:1,s:[
 I('MASTER BLACK',67,'Raises or lowers black.',M10),
 I('DETAIL',67,'How sharp outlines look.','OFF|'+M10,{w:'Higher is sharper.'}),
 I('V/H BALANCE',67,'Which outlines are sharpened most.',seq(-5,5,'H-MIN','H-MAX'),{d:1,w:'Higher sharpens the horizontal direction, lower the vertical direction.'}),
 I('H FREQUENCY',67,'Which size of detail is sharpened in the horizontal direction.','LOW|*MIDDLE|HIGH',{d:1,w:'LOW suits large patterns, HIGH suits small patterns.'}),
 I('V FREQUENCY',67,'Which detail is sharpened in the vertical direction. It corrects distortion when progressive video goes to an interlaced monitor.','LOW|*HIGH',{d:1,w:'Not when REC is DV-60I or DV-50I.'}),
 I('SKIN DETECT',67,'Softens the detail in skin.','*OFF|ON',{d:1,w:'First teach the camera the skin colour with SKIN COLOR ADJUST.',pp:[67,87]}),
 I('LEVEL',67,'How much skin is softened.','–1|*–2|–3',{id:'SKIN DETECT LEVEL',d:2,w:'–3 softens the most.'}),
 I('BLACK',67,'Changes how much shows in the dark parts.','STRETCH3|STRETCH2|STRETCH1|*NORMAL|COMPRESS1|COMPRESS2|COMPRESS3',{w:'STRETCH shows more in the dark parts. COMPRESS adds contrast to a bright, flat picture. 3 is the strongest.'}),
 I('WHITE CLIP',68,'The brightest level that is let through.','*108%|100%',{w:'Pick 100% when the picture is too white at 108%.'}),
 I('KNEE',68,'Compresses the brightest parts so that they keep detail.','*AUTO|MANUAL'),
 I('LEVEL',68,'The brightness where the compression starts.','80%|85%|90%|95%|*100%',{id:'KNEE LEVEL',d:1,w:'Only with KNEE at MANUAL.'}),
 I('MOTION SMOOTH',68,'Adds frames on the tape, so that a progressive recording plays back more smoothly.','*OFF|ON',{w:'Only when REC is HDV-HD30P, HD25P or HD24P. You see it in playback only, not live.',pp:[46,68]}),
 I('DNR',68,'Reduces noise in the picture.','*OFF|ON',{m:'110',w:'It works on the tape, the component output and IEEE1394 in camera mode. Moving objects blur more.'}),
 I('ADVANCED PROCESS',69,'Colour, gamma and white balance details.','',{s:[
  I('CINELIKE',69,'Gives the picture a film look on a monitor.','*OFF|ON',{w:'It is not meant for output to film. While it is on, COLOR MATRIX and GAMMA are fixed.'}),
  I('COLOR MATRIX',69,'How colours are rendered.','OFF|*STANDARD|CINELIKE'),
  I('ADJUST',69,'Opens the fine adjustment of the three colour axes.','',{id:'COLOR MATRIX ADJUST',d:1,s:[
   I('R GAIN',70,'The strength of red and cyan.',M5),I('R ROTATION',70,'The hue of red and cyan.',M5,{w:'Higher makes red more yellow and cyan more blue.'}),
   I('G GAIN',70,'The strength of green and magenta.',M5),I('G ROTATION',70,'The hue of green and magenta.',M5,{w:'Higher makes green more blue and magenta more red.'}),
   I('B GAIN',70,'The strength of blue and yellow.',M5),I('B ROTATION',70,'The hue of blue and yellow.',M5,{w:'Higher makes blue more red and yellow more green.'})]}),
  I('GAMMA',69,'How the tones run from black to white.','FILMOUT|*STANDARD|CINELIKE',{w:'CINELIKE is close to a film screen. FILMOUT is for transfer to film.'}),
  I('LEVEL',69,'Fine adjustment of the gamma curve.',M5,{id:'GAMMA LEVEL',d:1,w:'Higher shows more tones in the dark parts, lower shows more in the bright parts. Not with FILMOUT.'}),
  I('COLOR GAIN',69,'How strong all colours are.','OFF|'+M10,{w:'OFF makes the video black and white.'}),
  I('WHITE PAINT R',69,'Adds or takes away red after a white balance.',seq(-32,31,'MIN','MAX'),{w:'Only with WHT.BAL at A or B. Pressing AWB puts it back to NORMAL.'}),
  I('WHITE PAINT B',69,'Adds or takes away blue after a white balance.',seq(-32,31,'MIN','MAX'),{w:'Only with WHT.BAL at A or B. Pressing AWB puts it back to NORMAL.'}),
  I('SKIN COLOR ADJUST',70,'Teaches the camera which colour is skin.','',{pp:[70,86],s:[
   I('SKIN COLOR DET.',70,'EXECUTE reads the colour inside the frame. STOP keeps it.','*STOP|EXECUTE',{pp:[70,86]}),
   I('SKIN COLOR RANGE',70,'How wide the range of skin colours is.',seq(-10,10,'NARROW','WIDE'),{pp:[70,86]})]})]})]}),
I('SWITCH MODE',71,'What the switches and buttons on the camera do.','',{cam:1,s:[
 I('SHUTTER',71,'Fixed shutter speeds, or a free one for filming computer screens.','*STEP|VARIABLE'),
 I('FAW',71,'Puts full-time automatic white balance on one position of the WHT.BAL switch.','*NONE|A|B|PRESET',{pp:[45,71]}),
 I('GAIN L',71,'The gain at position L of the GAIN switch.',G.replace('0dB','*0dB')),
 I('GAIN M',71,'The gain at position M of the GAIN switch.',G.replace('9dB','*9dB')),
 I('GAIN H',71,'The gain at position H of the GAIN switch.',G.replace('18dB','*18dB')),
 I('USER1',71,'The job of the USER1 button.',JOB+'|AE LEVEL+|AE LEVEL–|RET',{v0:{o:JOB+'|AE LEVEL+|AE LEVEL–'},w:'For the AE level, put AE LEVEL+ on USER1 and AE LEVEL– on USER2.'}),
 I('USER2',71,'The job of the USER2 button.',JOB+'|AE LEVEL+|AE LEVEL–|RET',{v0:{o:JOB+'|AE LEVEL+|AE LEVEL–'},w:'For the AE level, put AE LEVEL+ on USER1 and AE LEVEL– on USER2.'}),
 I('USER3',71,'The job of the USER3 button.',JOB+'|RET',{v0:{o:JOB}}),
 I('LENS RET',71,'The job of the RET button on the lens.','*RET|FOCUS ASSIST')]}),
I('AUDIO/MIC',72,'Microphones, sound levels and listening.','',{w:TAPEREC,vn:'AUDIO',s:[
 I('TEST TONE',72,'A 1 kHz tone with the colour bars.','*OFF|ON',{pp:[72,88]}),
 I('MIC WIND CUT',72,'Cuts low tones, against wind noise.','*OFF|INPUT1|INPUT2|BOTH'),
 I('AUDIO REF.LEVEL',72,'The reference sound level on the tape.','*–20dB|–12dB',{pp:[49,72]}),
 I('INPUT1 MIC REF.',72,'The reference input level of INPUT1 for a microphone.','*–50dB|–60dB',{pp:[48,72]}),
 I('INPUT2 MIC REF.',72,'The reference input level of INPUT2 for a microphone.','*–50dB|–60dB',{pp:[48,72]}),
 I('AUDIO MODE',72,'The sampling rate of the sound.','32K|*48K',{w:'In HDV it is fixed at 48K.'}),
 I('AUDIO MONITOR',73,'What the earphone gives when MONITOR SELECT is at BOTH.','STEREO|*MIX',{w:'With STEREO, the speaker gives CH-1 only.',pp:[49,73]}),
 I('FAS AUDIO',73,'Who sets the sound level in FULL AUTO.','*AUTO|SW SET',{m:'110',w:'SW SET follows the AUDIO SELECT switches.'}),
 I('SEARCH AUDIO[DV]',73,'Gives sound while you search a DV tape.','OFF|*ON',{pp:[54,73]}),
 I('PB AUDIO CH[DV]',73,'Which channels you hear from a DV tape with four channels.','*CH1/2|MIX|CH3/4',{w:'You can only set it in VTR mode. The camera itself records CH-1 and CH-2.',pp:[55,73]})]}),
I('LCD/VF',74,'What you see on the monitor and in the viewfinder.','',{s:[
 I('ZEBRA',74,'The brightness that gets zebra stripes.','60-70%|*70-80%|85-95%|OVER95%|OVER100%'),
 I('F.NO/IRIS IND.',74,'Shows the f-number, and a mark for an iris that is higher or lower than normal.','*OFF|F.NO|F.NO+IND.',{pp:[23,74]}),
 I('FILTER',74,'Shows the position of the ND FILTER knob.','*OFF|ON',{pp:[23,74]}),
 I('SAFETY ZONE',74,'Lines that show which part survives on other screens.','*OFF|4:3|14:9|16:9|16:9+4:3',{w:'16:9+4:3 is not possible in DV.',pp:[27,74]}),
 I('CENTER MARK',74,'A cross in the middle of the picture.','OFF|*ON',{w:'Only while SAFETY ZONE is on.',pp:[27,74]}),
 I('FOCUS ASSIST',74,'The colour of the sharp parts when you press FOCUS ASSIST.','*BLUE|RED|GREEN',{pp:[50,74]}),
 I('LEVEL',74,'How wide the sharp area is shown.','LOW|*MIDDLE|HIGH',{m:'110',id:'FOCUS ASSIST LEVEL',d:1}),
 I('LCD MIRROR MODE',74,'Turns the picture into a mirror when the monitor faces the subject.','*NORMAL|MIRROR',{m:'110',w:'Not with colour bars or the large readings.',pp:[43,74]}),
 I('VIDEO FORMAT',75,'Shows the format on the screen.','OFF|*ON',{pp:[22,75]}),
 I('TAPE REMAIN',75,'Shows the tape time that is left.','OFF|*ON',{pp:[22,75]}),
 I('TC/UB',75,"Shows the time code or the user's bits.",'*OFF|ON',{pp:[39,75]}),
 I('AUDIO',75,'Shows the sound level meters.','*OFF|ON',{pp:[23,75]}),
 I('BATTERY INFO',75,'How an Anton/Bauer battery is shown.','*VOLTAGE|CAPA%|TIME',{m:'110',w:'Other batteries only show the voltage.'}),
 I('LCD+VF',76,'Keeps the viewfinder on while the monitor is open.','*OFF|ON',{m:'110',w:'Only with an Anton/Bauer or IDX battery. Until the camera detects one, it acts as OFF.',pp:[28,76]}),
 I('LCD CONTRAST',76,'The contrast of the monitor.',M5),
 I('VF CONTRAST',76,'The contrast of the viewfinder.',M5),
 I('BLACK&WHITE',76,'Shows the picture in colour or black and white. The text stays in colour.','*COLOR|B&W',{m:'110'})]}),
I('TC/UB/CLOCK',77,'Time code, date and time.','',{w:TAPEREC,s:[
 I('TC PRESET',77,'Sets the start of the time code.','',{a:'tc',pp:[41,77],w:'ZERO PRESET puts every digit at 0.'}),
 I('UB PRESET',77,"Sets the user's bits: eight digits of your choice, from 0 to F.",'',{a:'ub',pp:[41,77],w:'Not all digits may be F.'}),
 I('DROP/NON DROP',77,'Drop frame keeps in step with the clock. Non-drop counts every frame.','*DROP|NON DROP',{w:'Only at FRAME RATE 60/30. At 24 it is fixed at NON DROP.',pp:[40,77]}),
 I('UB REC',77,"Records the user's bits on the tape.",'OFF|*ON',{w:'Only at FRAME RATE 50/25.',pp:[40,77]}),
 I('TC DUPLI.',77,'Records the time code of the device on the IEEE1394 connector.','*OFF|ON',{w:"In HDV the camera's own user's bits are always recorded.",v0:{n:'TC DUPLI.[DV]',w:"In HDV the camera's own time code and user's bits are always recorded."},pp:[39,77]}),
 I('HEADER REC',78,'Records bars, tone and black at the start of a tape.','',{pp:[52,53,78],s:[
  I('START KEY',78,'Starts it when you hold STOP and press REC.','*DISABLE|STOP+REC',{pp:[53,78]}),
  I('TC DATA',78,'The time code at the point where the header ends.','',{a:'tc'}),
  I('UB DATA',78,"The user's bits of the header.",'',{a:'ub'}),
  I('BARS TIME',78,'How long the bars and tone are.',Array.from({length:100},(_,i)=>(i==30?'*':'')+i+'SEC').join('|')),
  I('BLACK TIME',78,'How long the black is.',Array.from({length:100},(_,i)=>(i==30?'*':'')+i+'SEC').join('|'))]}),
 I('TIME DATE',79,'The date and time on the screen and on the tape.','',{s:[
  I('DISPLAY',79,'Shows the date and time.','*OFF|ON',{pp:[38,79]}),
  I('DISPLAY MODE',79,'With which picture the date and time show.','*BARS+CAM|BARS|CAM'),
  I('DISPLAY STYLE',79,'Shows the date, the time or both.','*DATE+TIME|DATE|TIME'),
  I('DATE STYLE',79,'The order of day, month and year.','YY/MM/DD|*MM/DD/YY|DD/MM/YY',{w:'The European (E) model starts with DD/MM/YY.'}),
  I('TIME STYLE',79,'A 24-hour or 12-hour clock.','*24 HOUR|12 HOUR'),
  I('SEC DISPLAY',79,'Shows the seconds.','OFF|*ON'),
  I('TIME SHIFT',79,'Adds or takes away hours from the clock. The changed time is also recorded.',Array.from({length:47},(_,i)=>i==23?'*OFF':(i<23?'–'+(23-i):'+'+(i-23))+'H').join('|')),
  I('CLOCK ADJUST',79,'Sets the date and time.','',{pp:[38,79],s:[
   I('DATE(MM/DD/YY)',38,'The date.','',{a:'date'}),I('TIME',38,'The time. Press the dial at a time signal to set it exactly.','',{a:'time'})]})]})]}),
I('OTHERS',80,'Outputs, alarms, tally lamps, reset and hour meters.','',{s:[
 I('OUTPUT CHAR.',80,'Shows the menu and warnings on the video output too.','OFF|*ON'),
 I('LONG PAUSE TIME',80,'How long the drum keeps turning in standby.','*3MIN|5MIN',{w:'JVC advises 3MIN. It protects the heads and the tape.',pp:[51,80]}),
 I('ALARM VR LEVEL',80,'How loud the warning sound is.','OFF|LOW|MIDDLE|*HIGH'),
 I('FRONT TALLY',80,'How the front tally lamp works.','OFF|ON|*BLINK',{w:'BLINK also blinks between the press on REC and the start of the recording.'}),
 I('BACK TALLY',80,'How the rear tally lamp works.','OFF|ON|*BLINK',{w:'BLINK also blinks between the press on REC and the start of the recording.'}),
 I('FORMAT LED',80,'Switches the HDV and DV lamps on the side on or off.','OFF|*ON'),
 I('1394 REC TRIG.',81,'How the camera starts an external recorder on the IEEE1394 connector.','*OFF|SYNCRO|SPLIT|SERIES',{w:'SYNCRO starts both together. With SPLIT, the REC button on the side starts only the recorder. SERIES starts it when less than 3 minutes of tape are left.',pp:[60,81]}),
 I('BACK SPACE[HDV]',81,'Gives priority to the external recorder or to the tape when a recording starts.','*P-1394|P-TAPE',{m:'110',w:'With P-1394 the start on tape can take about 3 seconds.'}),
 I('DR-HD100 A.OFF',82,'Switches the DR-HD100 hard disk recorder off together with the camera.','*OFF|ON',{m:'110'}),
 I('MENU ALL RESET',82,'Puts the menu back to the factory settings.','*CANCEL|EXECUTE',{a:'reset',w:"The time code, user's bits and clock stay."}),
 I('DRUM HOUR',82,'Hours the head drum has run.','',{a:'info',val:'000000H',pp:[82,93]}),
 I('FAN HOUR',82,'Hours the fan has run.','',{a:'info',val:'000000H',pp:[82,93]})]}),
I('FILE MANAGE',83,'Keeps menu settings in the camera or on an SD card.','',{w:'Not while you record and not in VTR mode.',s:[
 I('LOAD FILE',83,'Loads stored settings.','',{s:[
  I('SELECT',83,'The file to load. CAM files are in the camera, EXT files on the SD card.','*'+EXT+'|LIVE HD30P|LIVE HD25P|CINELIKE HD24P',{id:'LOAD SELECT',f:1,w:'The last three come from JVC and cannot be changed.'}),
  I('LOAD',83,'Loads the chosen file.','*EXECUTE|CANCEL',{a:'file'})]}),
 I('STORE FILE',84,'Stores the settings you have now.','',{s:[
  I('SELECT',84,'The place to store them.','*'+EXT,{id:'STORE SELECT',f:1}),
  I('EDIT',84,'Heading of the name line.','',{a:'label'}),
  I('SUB NAME',84,'A name of up to eight characters.','',{d:1,a:'name'}),
  I('STORE',84,'Stores the settings. It says OVERWRITE when the place already has a file.','*OVERWRITE|CANCEL',{a:'file'})]}),
 I('RESET FILE',85,'Puts a file back to the factory settings.','',{s:[
  I('SELECT',85,'The file to reset. CURRENT means the settings you have now.','*CAM1|CAM2|CURRENT',{id:'RESET SELECT',f:1}),
  I('RESET',85,'Resets the chosen file.','*EXECUTE|CANCEL',{a:'file'})]}),
 I('FORMAT SD CARD',85,'Erases an SD card and prepares it for this camera.','*CANCEL|EXECUTE',{a:'file',pp:[31,85]})]})
];
/* which line is on which page. x: value column, counted in characters from the left. An empty name moves PAGE BACK up and leaves a blank line. */
const PAGES={
 '110':{
 'CAMERA PROCESS':{x:16.6,t:['CAMERA PROCESS[1/2]','CAMERA PROCESS[2/2]'],l:['MASTER BLACK,DETAIL,V/H BALANCE,H FREQUENCY,V FREQUENCY,SKIN DETECT,SKIN DETECT LEVEL,BLACK','WHITE CLIP,KNEE,KNEE LEVEL,MOTION SMOOTH,DNR,ADVANCED PROCESS']},
 'AUDIO/MIC':{x:17.5,t:['AUDIO/MIC[1/2]','AUDIO/MIC[2/2]'],l:['TEST TONE,MIC WIND CUT,AUDIO REF.LEVEL,INPUT1 MIC REF.,INPUT2 MIC REF.,AUDIO MODE','AUDIO MONITOR,FAS AUDIO,SEARCH AUDIO[DV],PB AUDIO CH[DV]']},
 'LCD/VF':{x:17.5,t:['LCD/VF[1/3]','LCD/VF[2/3]','LCD/VF[3/3]'],l:['ZEBRA,F.NO/IRIS IND.,FILTER,SAFETY ZONE,CENTER MARK,FOCUS ASSIST,FOCUS ASSIST LEVEL,LCD MIRROR MODE','VIDEO FORMAT,TAPE REMAIN,TC/UB,AUDIO,BATTERY INFO','LCD+VF,LCD CONTRAST,VF CONTRAST,BLACK&WHITE']},
 'OTHERS':{x:16.6,t:['OTHERS[1/2]','OTHERS[2/2]'],l:['OUTPUT CHAR.,LONG PAUSE TIME,ALARM VR LEVEL,FRONT TALLY,BACK TALLY,FORMAT LED','1394 REC TRIG.,BACK SPACE[HDV],DR-HD100 A.OFF,MENU ALL RESET,+,DRUM HOUR,FAN HOUR']}},
 '100':{
 'CAMERA PROCESS':{x:16.6,t:['CAMERA PROCESS[1/2]','CAMERA PROCESS[2/2]'],l:['MASTER BLACK,DETAIL,V/H BALANCE,H FREQUENCY,V FREQUENCY,SKIN DETECT,SKIN DETECT LEVEL,BLACK','WHITE CLIP,KNEE,KNEE LEVEL,MOTION SMOOTH,ADVANCED PROCESS']},
 'AUDIO/MIC':{x:17.6,t:['AUDIO/MIC'],l:['TEST TONE,MIC WIND CUT,AUDIO REF.LEVEL,INPUT1 MIC REF.,INPUT2 MIC REF.,AUDIO MONITOR,AUDIO MODE,SEARCH AUDIO[DV],PB AUDIO CH[DV]']},
 'LCD/VF':{x:17.5,t:['LCD/VF[1/3]','LCD/VF[2/3]','LCD/VF[3/3]'],l:['ZEBRA,F.NO/IRIS IND.,FILTER,SAFETY ZONE,CENTER MARK,FOCUS ASSIST','VIDEO FORMAT,TAPE REMAIN,TC/UB,AUDIO','LCD CONTRAST,VF CONTRAST']},
 'OTHERS':{x:16.6,t:['OTHERS[1/2]','OTHERS[2/2]'],l:['OUTPUT CHAR.,LONG PAUSE TIME,ALARM VR LEVEL,FRONT TALLY,BACK TALLY,FORMAT LED','1394 REC TRIG.,MENU ALL RESET,,DRUM HOUR,FAN HOUR']}}
};
/* column of the values on the pages that have no [1/2] */
const COL={'VIDEO FORMAT':16,'CAMERA OPERATION':16.6,'SWITCH MODE':14,'TC/UB/CLOCK':14.2,'ADVANCED PROCESS':16.6,'COLOR MATRIX ADJUST':16.6,'SKIN COLOR ADJUST':18.6,'HEADER REC':14.6,'TIME DATE':16.6,'CLOCK ADJUST':16.6,'FILE MANAGE':16.6,'LOAD FILE':12.3,'STORE FILE':12.3,'RESET FILE':12.3};
/* VTR mode has a shorter menu */
const VTR={
 'VIDEO FORMAT':{x:16,t:['VIDEO FORMAT'],l:['FRAME RATE,HDV PB OUTPUT,PB TAPE,OUTPUT TERMINAL,DOWN CONV.[HDV]@110,SET UP']},
 'AUDIO/MIC':{x:17.6,t:['AUDIO'],l:['TEST TONE,AUDIO REF.LEVEL,AUDIO MONITOR,SEARCH AUDIO[DV],PB AUDIO CH[DV]']},
 'LCD/VF':{x:16.6,t:['LCD/VF[1/2]','LCD/VF[2/2]'],l:['VIDEO FORMAT,TAPE REMAIN,TC/UB,AUDIO,BATTERY INFO@110','LCD+VF@110,LCD CONTRAST,VF CONTRAST']},
 'OTHERS':{x:16.6,t:['OTHERS[1/2]','OTHERS[2/2]'],l:['OUTPUT CHAR.,LONG PAUSE TIME,ALARM VR LEVEL,FRONT TALLY,BACK TALLY,FORMAT LED','MENU ALL RESET,+@110,@100,DRUM HOUR,FAN HOUR']}};
const key=i=>i.id||i.n;
const optText=o=>{const l=o.split('|');const v=x=>x.startsWith('*')?x.slice(1)+' (factory)':x;return l.length>15?`${l[0]} to ${l.at(-1)}, ${l.find(x=>x[0]=='*').slice(1)} (factory)`:l.map(v).join(', ')};
/* GY-HD110 page to GY-HD100 page. The first 25 pages are the same; 26 (large readings) and 42 (time code sync) are not in the GY-HD100 manual. */
const NO100=[26,42];
const pageOf=(p,m)=>{if(m!='100'||p<=25)return p;if(NO100.includes(p))throw Error('no GY-HD100 page for '+p);return p<=41?p-1:p<=72?p-2:p<=80?p-3:p==81?78:p<=95?p-4:p};
const pagesOf=(i,m)=>[...new Set([i.pp||i.p].flat().filter(p=>m!='100'||!NO100.includes(p)).map(p=>pageOf(p,m)))];
const own=(l,m)=>l.filter(i=>!i.m||i.m==m).map(i=>m=='100'&&i.v0?{...i,...i.v0,id:i.id||i.n}:i);
function menuTabs(mo){return MENU.map(t=>{const out=[],walk=(l,path)=>{for(const i of own(l,mo)){if(i.a=='label')continue;out.push({n:i.n=='LEVEL'?key(i):i.id&&i.n=='ADJUST'?i.id:i.n,at:path.length>1?path.slice(1).join(' > '):'',what:i.what,p:pagesOf(i,mo),warn:i.w,opts:i.ot||(i.o?optText(i.o):''),go:[...path,key(i)].join('>')});if(i.s)walk(i.s,[...path,key(i)])}};walk(t.s,[key(t)]);return {n:t.n,what:t.what,p:pagesOf(t,mo),items:out}})}

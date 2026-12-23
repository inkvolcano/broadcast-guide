/* Menus of the JVC GY-HD250/HD251 and GY-HD200/HD201.
   Texts: GY-HD250/251 instructions LST0440-001B-H, pages 73 to 105, and GY-HD200/201 instructions LST0512-001B, pages 70 to 101.
   What stands on which page of the menu follows the menu maps: GY-HD250 pages 73 and 74, GY-HD200 pages 70 and 71. Page numbers here are those of the GY-HD250;
   pageOf() turns them into GY-HD200 pages.
   o: options, * = factory value. w: extra note. m: only this model. r: line with its own EXECUTE row. a: what the working copy does with it. */
const I=(n,p,what,o,x)=>({n,p,what,o,...x});
const seq=(a,b,lo,hi)=>{const l=[];for(let i=a;i<=b;i++)l.push(i==0?'*NORMAL':i==a&&lo?lo:i==b&&hi?hi:String(i).replace('-','–'));return l.join('|')};
const M5=seq(-5,5,'MIN','MAX'),M10=seq(-10,10,'MIN','MAX'),G='0dB|3dB|6dB|9dB|12dB|15dB|18dB|ALC',LV5='LEVEL1|LEVEL2|*LEVEL3|LEVEL4|LEVEL5';
const JOB='*NONE|BARS|PRESET TEMP|B.STRETCH1|B.STRETCH2|B.STRETCH3|B.STRETCH4|B.STRETCH5|B.COMPRESS1|B.COMPRESS2|B.COMPRESS3|B.COMPRESS4|B.COMPRESS5';
const EXT='CAM1|CAM2|CAM3|CAM4|EXT1|EXT2|EXT3|EXT4';
const TAPEREC='Not while you record.';
const MENU=[
I('VIDEO FORMAT',77,'What the camera records on tape, and what it sends to other devices.','',{w:TAPEREC,s:[
 I('FRAME RATE',77,'The frame rate family. It decides which formats you can pick at REC.','*60/30|50/25|24',{r:'EXECUTE|CANCEL',w:'After EXECUTE the camera restarts. The European (E) model starts at 50/25 from the factory.',pp:[54,77],a:'rate'}),
 I('1080I CAMERA',77,'Sends the camera picture out as 1080i. The camera does not record it on tape.','*OFF|ON',{t:1,w:'While it is on, the camera does not record on tape and REC cannot be changed. At FRAME RATE 24 it stays off.',v2:{what:'Sends the camera picture out as 1080i, for an external recorder. The camera does not record it on tape.',p2:[69,74]}}),
 I('REC',77,'The format the camera records on tape.','DV-60I|*HDV-HD60P|HDV-HD30P',{r:'EXECUTE|CANCEL',a:'rec',ot:'At 60/30: DV-60I (U model), HDV-HD60P (factory), HDV-HD30P. At 50/25: HDV-HD50P, HDV-HD25P, DV-50I and DV-25P (E model). At 24: DV-24P and DV-24PA (U model), HDV-HD24P',w:'JVC advises HD60P or HD50P for a lot of movement, and HD30P or HD25P for little movement. The DV formats differ between the American (U) and European (E) models.',pp:[54,77]}),
 I('ASPECT',78,'The picture shape in DV.','*4:3|16:9',{w:'In HDV it is fixed at 16:9.',pp:[55,78]}),
 I('HDV PB OUTPUT',78,'The format that comes out while you play an HDV tape.','*NATIVE|720P|1080I|NTSC',{ot:'NATIVE (factory), 720P, 1080I, NTSC (at 60/30 and 24), PAL (at 50/25)',w:'At FRAME RATE 50/25 the last choice is PAL. For a DV tape it is fixed at NATIVE.'}),
 I('DOWN CON.[HDV]',78,'How the wide HD picture fits on a 4:3 screen.','*LETTER|SQUEEZE',{w:'LETTER puts black bars above and below. SQUEEZE makes everything look narrow. It works in HDV only.'}),
 I('PB TAPE',79,'Which recordings on a tape the camera plays.','*AUTO|DV|HDV|DVCAM',{w:'Normally leave it at AUTO.'}),
 I('HD/SD-SDI OUT',79,'Switches the SDI output on.','*OFF|ON',{m:'250',w:'Sound and time code go along in the signal.'}),
 I('OUTPUT TERM.[DV]',79,'The kind of analogue signal on the Y, PB and PR connectors in DV.','*Y/Pb/Pr|R/G/B|Y/C',{m:'250',w:'In HDV it is always component.'}),
 I('SET UP',79,'Adds a setup signal to the analogue video output.','0.0%|*7.5%',{w:'The European (E) model starts at 0.0%. The line disappears at FRAME RATE 50/25.'})]}),
I('CAMERA OPERATION',80,'How the camera behaves while you shoot.','',{cam:1,s:[
 I('AE LEVEL',80,'Makes the automatic exposure brighter or darker.','–3|–2|–1|*NORMAL|1|2|3',{w:'It works on auto iris, ALC and EEI. ALC is automatic gain and EEI is automatic shutter.'}),
 I('ALC MAX',80,'The most gain that automatic gain may use.','6dB|12dB|*18dB'),
 I('PRESET TEMP.',80,'The colour temperature used when the WHT.BAL switch is at PRST.','*3200K|5600K',{w:'3200K suits halogen lamps, 5600K suits sunlight. It does nothing while FAW is on PRESET.'}),
 I('SMOOTH TRANS',80,'Makes the change gradual when you flip the GAIN or WHT.BAL switch.','*OFF|ON',{w:'It does not work when the GAIN position is set to ALC or FULL AUTO is on.'}),
 I('BARS',80,'Shows colour bars in place of the camera picture.','*OFF|ON',{w:'It is always off in FULL AUTO.',pp:[80,105]})]}),
I('CAMERA PROCESS',81,'The look of the picture.','',{cam:1,s:[
 I('MASTER BLACK',81,'Raises or lowers black.',M10),
 I('DETAIL',81,'How sharp outlines look.','OFF|'+M10,{w:'Higher is sharper.'}),
 I('V/H BALANCE',81,'Which outlines are sharpened most.',seq(-5,5,'H-MIN','H-MAX'),{d:1,w:'Higher sharpens the horizontal direction, lower the vertical direction.'}),
 I('H FREQUENCY',81,'Which size of detail is sharpened in the horizontal direction.','LOW|*MIDDLE|HIGH',{d:1,w:'LOW suits large patterns, HIGH suits small patterns.'}),
 I('V FREQUENCY',81,'Which detail is sharpened in the vertical direction. It corrects distortion when progressive video goes to an interlaced monitor.','LOW|*HIGH',{d:1}),
 I('SKIN DETECT',81,'Softens the detail in skin.','*OFF|ON',{d:1,w:'First teach the camera the skin colour with SKIN COLOR ADJUST.',pp:[81,104]}),
 I('LEVEL',81,'How much skin is softened.','–1|*–2|–3',{id:'SKIN DETECT LEVEL',d:2,w:'–3 softens the most.'}),
 I('BLACK',82,'Changes how much shows in the dark parts.','*NORMAL|STRETCH|COMPRESS',{w:'STRETCH shows more in the dark parts. COMPRESS adds contrast to a bright, flat picture.'}),
 I('STRETCH LEVEL',82,'How strong STRETCH is.',LV5,{d:1}),
 I('COMPRESS LEVEL',82,'How strong COMPRESS is.',LV5,{d:1}),
 I('WHITE CLIP',82,'The brightest level that is let through.','*108%|100%',{w:'Pick 100% when the picture is too white at 108%.'}),
 I('KNEE',82,'Compresses the brightest parts so that they keep detail.','*AUTO|MANUAL'),
 I('LEVEL',82,'The brightness where the compression starts.','80%|85%|90%|95%|*100%',{id:'KNEE LEVEL',d:1,w:'Only with KNEE at MANUAL.'}),
 I('REVERSE PICTURE',82,'Turns the picture when the lens gives an upside-down image.','*OFF|ROTATE'),
 I('DNR',82,'Reduces noise in the picture.','*OFF|ON',{w:'It helps in low light, but moving objects blur more.'}),
 I('ADVANCED PROCESS',83,'Colour, gamma and white balance details.','',{s:[
  I('CINEMA',83,'Gives the picture a film look on a monitor.','*OFF|ON',{w:'It is not meant for output to film. While it is on, COLOR MATRIX and GAMMA are fixed.'}),
  I('COLOR MATRIX',83,'How colours are rendered.','OFF|*STANDARD|CINEMA'),
  I('ADJUST',83,'Opens the fine adjustment of the three colour axes.','',{id:'COLOR MATRIX ADJUST',d:1,s:[
   I('R GAIN',84,'The strength of red and cyan.',M5),I('R ROTATION',84,'The hue of red and cyan.',M5,{w:'Higher makes red more yellow and cyan more blue.'}),
   I('G GAIN',84,'The strength of green and magenta.',M5),I('G ROTATION',84,'The hue of green and magenta.',M5,{w:'Higher makes green more blue and magenta more red.'}),
   I('B GAIN',84,'The strength of blue and yellow.',M5),I('B ROTATION',84,'The hue of blue and yellow.',M5,{w:'Higher makes blue more red and yellow more green.'})]}),
  I('GAMMA',83,'How the tones run from black to white.','OFF|*STANDARD|CINEMA|FILM OUT',{w:'CINEMA looks like film on a TV. FILM OUT is for transfer to film.'}),
  I('LEVEL',83,'Fine adjustment of the gamma curve.',M5,{id:'GAMMA LEVEL',d:1,w:'Higher shows more tones in the dark parts, lower shows more in the bright parts.'}),
  I('COLOR GAIN',83,'How strong all colours are.','OFF|'+M10,{w:'OFF records in black and white.'}),
  I('WHITE BALANCE',85,'Fine adjustment of the white balance.','',{s:[
   I('WHITE PAINT<R>',85,'Adds or takes away red after a white balance.',seq(-32,31,'MIN','MAX'),{w:'Only with WHT.BAL at A or B. Pressing AWB puts it back to NORMAL.'}),
   I('WHITE PAINT<B>',85,'Adds or takes away blue after a white balance.',seq(-32,31,'MIN','MAX'),{w:'Only with WHT.BAL at A or B. Pressing AWB puts it back to NORMAL.'}),
   I('SHADING',85,'Corrects a colour cast that differs between the top and bottom of the picture. A new lens can cause it.','*PRESET|MANUAL',{pp:[53,85]}),
   I('LEVEL R',85,'Red at the top against the bottom.',seq(-128,127,'MIN','MAX'),{d:1,pp:[53,85]}),I('LEVEL G',85,'Green at the top against the bottom.',seq(-128,127,'MIN','MAX'),{d:1,w:'JVC advises to adjust only this one.',pp:[53,85]}),I('LEVEL B',85,'Blue at the top against the bottom.',seq(-128,127,'MIN','MAX'),{d:1,pp:[53,85]})]}),
  I('SKIN COLOR ADJUST',84,'Teaches the camera which colour is skin.','',{pp:[84,103],s:[
   I('SKIN COLOR DET.',84,'EXECUTE reads the colour inside the frame. STOP keeps it.','*STOP|EXECUTE',{pp:[84,103]}),
   I('SKIN COLOR RANGE',84,'How wide the range of skin colours is.',seq(-10,10,'NARROW','WIDE'),{pp:[84,103]})]})]})]}),
I('SWITCH MODE',86,'What the switches and buttons on the camera do.','',{cam:1,s:[
 I('SHUTTER',86,'Fixed shutter speeds, or a free one for filming computer screens.','*STEP|VARIABLE'),
 I('FAW',86,'Puts full-time automatic white balance on one position of the WHT.BAL switch.','*NONE|A|B|PRESET',{pp:[52,86]}),
 I('GAIN L',86,'The gain at position L of the GAIN switch.',G.replace('0dB','*0dB')),
 I('GAIN M',86,'The gain at position M of the GAIN switch.',G.replace('9dB','*9dB')),
 I('GAIN H',86,'The gain at position H of the GAIN switch.',G.replace('18dB','*18dB')),
 I('USER1',86,'The job of the USER1 button.',JOB+'|AE LEVEL+|AE LEVEL–|RET|LOAD FILE',{w:'For the AE level, put AE LEVEL+ on USER1 and AE LEVEL– on USER2.'}),
 I('USER2',86,'The job of the USER2 button.',JOB+'|AE LEVEL+|AE LEVEL–|RET|LOAD FILE',{w:'For the AE level, put AE LEVEL+ on USER1 and AE LEVEL– on USER2.'}),
 I('USER3',86,'The job of the USER3 button.',JOB+'|RET|LOAD FILE'),
 I('LENS RET',86,'The job of the RET button on the lens.','*RET|FOCUS ASSIST')]}),
I('AUDIO/MIC',87,'Microphones, sound levels and listening.','',{w:TAPEREC,vn:'AUDIO',s:[
 I('TEST TONE',87,'A 1 kHz tone with the colour bars.','*OFF|ON'),
 I('MIC WIND CUT',87,'Cuts low tones, against wind noise.','*OFF|INPUT1|INPUT2|BOTH'),
 I('AUDIO REF.LEVEL',87,'The reference sound level on the tape.','*–20dB|–12dB',{w:'Pick –12dB when the tape will be played on an ordinary DV device.'}),
 I('INPUT1 MIC REF.',87,'The reference input level of INPUT1 for a microphone.','*–50dB|–60dB'),
 I('INPUT2 MIC REF.',87,'The reference input level of INPUT2 for a microphone.','*–50dB|–60dB'),
 I('AUDIO MODE',87,'The sampling rate of the sound.','32K|*48K',{w:'In HDV it is fixed at 48K.'}),
 I('AUDIO LIMITER',87,'Holds back peaks that are too loud.','OFF|*ON',{w:'It works while you set the level by hand.',pp:[57,87]}),
 I('AUDIO MONITOR',88,'What the earphone gives when MONITOR SELECT is at BOTH.','STEREO|*MIX',{w:'With STEREO, the speaker gives CH-1 only.'}),
 I('FAS AUDIO',88,'Who sets the sound level in FULL AUTO.','*AUTO|SW SET',{w:'SW SET follows the AUDIO SELECT switches.'}),
 I('SEARCH AUDIO[DV]',88,'Gives sound while you search a DV tape.','OFF|*ON'),
 I('PB AUDIO CH[DV]',88,'Which channels you hear from a DV tape with four channels.','*CH1/2|MIX|CH3/4',{w:'You can only set it in VTR mode. The camera itself records CH-1 and CH-2.',pp:[63,88]})]}),
I('LCD/VF',89,'What you see on the monitor and in the viewfinder.','',{s:[
 I('ZEBRA',89,'The brightness that gets zebra stripes.','60-70%|*70-80%|85-95%|OVER95%|OVER100%'),
 I('F.NO/IRIS IND.',89,'Shows the f-number, and a mark for an iris that is higher or lower than normal.','*OFF|F.NO|F.NO+IND.',{pp:[26,89]}),
 I('FILTER',89,'Shows the position of the ND FILTER knob.','*OFF|ON',{pp:[26,89]}),
 I('SAFETY ZONE',89,'Lines that show which part survives on other screens.','*OFF|4:3|14:9|16:9|16:9+4:3|2.35:1 CE|2.35:1 CH',{w:'CE puts the 2.35:1 zone in the middle, CH at the top.',pp:[30,31,89]}),
 I('CENTER MARK',89,'A cross in the middle of the picture.','OFF|*ON',{w:'Only while SAFETY ZONE is on.'}),
 I('FOCUS ASSIST',89,'What the FOCUS ASSIST button does.','*NORMAL|ACCU-FOCUS',{w:'ACCU-FOCUS also makes the depth of field smaller for about 10 seconds.'}),
 I('COLOR',89,'The colour of the sharp parts.','*BLUE|RED|GREEN',{d:1}),
 I('LEVEL',89,'How wide the sharp area is shown.','LOW|*MIDDLE|HIGH',{id:'FOCUS ASSIST LEVEL',d:1}),
 I('LCD MIRROR MODE',90,'Turns the picture into a mirror when the monitor faces the subject.','*NORMAL|MIRROR',{t:1}),
 I('VIDEO FORMAT',91,'Shows the format on the screen.','OFF|*ON'),
 I('TAPE REMAIN',91,'Shows the tape time that is left.','OFF|*ON'),
 I('TC/UB',91,"Shows the time code or the user's bits.",'OFF|*ON'),
 I('AUDIO',91,'Shows the sound level meters.','OFF|*ON'),
 I('BATTERY INFO.',91,'How the battery is shown.','*VOLTAGE|CAPA%|TIME',{w:'Percentage and time need an Anton/Bauer battery. An IDX Endura battery shows voltage or percentage.'}),
 I('SHUTTER DISP.',91,'Shows the shutter in seconds or in degrees.','*SEC|DEG',{w:'Degrees are possible at 24p and 25p only.'}),
 I('LCD+VF',92,'Keeps the viewfinder on while the monitor is open.','OFF|*ON',{pp:[31,92]}),
 I('LCD CONTRAST',92,'The contrast of the monitor.',M5),
 I('VF CONTRAST',92,'The contrast of the viewfinder.',M5),
 I('BLACK&WHITE',92,'Shows the picture in colour or black and white. The text stays in colour.','*COLOR|B&W'),
 I('VF SIGNAL',92,'The signal on the viewfinder connector.','*RGB|Y|COMPONENT|COMPOSITE',{w:'The supplied viewfinder needs RGB.'})]}),
I('TC/UB/CLOCK',93,'Time code, date and time.','',{w:TAPEREC,s:[
 I('TCG SOURCE',93,'Where the time code comes from.','*INTERNAL|EXTERNAL',{m:'250',w:'EXTERNAL uses the TC IN connector. You then cannot preset the time code.',pp:[49,93]}),
 I('TC PRESET',93,'Sets the start of the time code.','',{a:'tc',pp:[47,93],w:'ZERO PRESET puts every digit at 0.'}),
 I('UB PRESET',93,"Sets the user's bits: eight digits of your choice, from 0 to F.",'',{a:'ub',pp:[47,93],w:'Not all digits may be F.'}),
 I('DROP FRAME',93,'Drop frame keeps in step with the clock. Non-drop counts every frame.','*DROP|NON DROP',{w:'Only at FRAME RATE 60/30. At 24 it is fixed at NON DROP.',pp:[44,93]}),
 I('UB REC',93,"Records the user's bits on the tape.",'OFF|*ON',{w:'Only at FRAME RATE 50/25.'}),
 I('TC DUPLI.',93,'Copies the time code of the device on the IEEE1394 connector.','*OFF|ON'),
 I('HEADER REC',94,'Records bars, tone and black at the start of a tape.','',{pp:[60,61,94],s:[
  I('START KEY',94,'Starts it when you hold STOP and press REC.','*DISABLE|STOP+REC',{pp:[61,94]}),
  I('TC DATA',94,'The time code at the point where the header ends.','',{a:'tc'}),
  I('UB DATA',94,"The user's bits of the header.",'',{a:'ub'}),
  I('BARS TIME',94,'How long the bars and tone are.',Array.from({length:100},(_,i)=>(i==30?'*':'')+i+'SEC').join('|')),
  I('BLACK TIME',94,'How long the black is.',Array.from({length:100},(_,i)=>(i==30?'*':'')+i+'SEC').join('|'))]}),
 I('TIME DATE',95,'The date and time on the screen and on the tape.','',{s:[
  I('DISPLAY',95,'Shows the date and time.','*OFF|ON',{pp:[42,95]}),
  I('DISPLAY MODE',95,'With which picture the date and time show.','*BARS+CAM|BARS|CAM'),
  I('DISPLAY STYLE',95,'Shows the date, the time or both.','*DATE+TIME|DATE|TIME'),
  I('DATE STYLE',95,'The order of day, month and year.','YY/MM/DD|*MM/DD/YY|DD/MM/YY',{w:'The European (E) model starts with DD/MM/YY.'}),
  I('TIME STYLE',95,'A 24-hour or 12-hour clock.','*24 HOUR|12 HOUR'),
  I('SEC DISPLAY',95,'Shows the seconds.','OFF|*ON'),
  I('TIME SHIFT',95,'Adds or takes away hours from the clock. The changed time is also recorded.',Array.from({length:47},(_,i)=>i==23?'*OFF':(i<23?'–'+(23-i):'+'+(i-23))+'H').join('|')),
  I('CLOCK ADJUST',95,'Sets the date and time.','',{pp:[41,42,95],s:[
   I('DATE(MM/DD/YY)',42,'The date.','',{a:'date'}),I('TIME',42,'The time. Press the dial at a time signal to start the clock.','',{a:'time'})]})]})]}),
I('OTHERS',96,'Outputs, alarms, tally lamps, reset and hour meters.','',{s:[
 I('ANALOG OUT CHAR.',96,'Shows the text and menu on the analogue outputs too.','OFF|*ON'),
 I('SDI OUT CHAR.',96,'Shows the text and menu on the SDI output too.','OFF|*ON',{m:'250'}),
 I('LONG PAUSE TIME',96,'How long the drum keeps turning in standby.','*3MIN|5MIN',{w:'JVC advises 3MIN. It protects the heads and the tape.',pp:[59,96]}),
 I('ALARM VR LEVEL',96,'How loud the warning sound is.','OFF|LOW|MIDDLE|*HIGH'),
 I('FRONT TALLY',96,'How the front tally lamp works.','OFF|ON|*BLINK',{w:'BLINK also blinks between the press on REC and the start of the recording.'}),
 I('BACK TALLY',96,'How the rear tally lamp works.','OFF|ON|*BLINK',{w:'BLINK also blinks between the press on REC and the start of the recording.'}),
 I('FORMAT LED',96,'Switches the HDV and DV lamps on the side on or off.','OFF|*ON'),
 I('GENLOCK',99,'Lines the picture up with other cameras.','',{m:'250',pp:[66,99],s:[
  I('SD H PHASE',99,'Moves the SD picture horizontally against the reference.',seq(-32,87,'MIN','MAX').replace('*NORMAL','*0')),
  I('HD H PHASE',99,'Moves the HD picture and the SDI signal horizontally against the reference.',seq(-1024,1023,'MIN','MAX').replace('*NORMAL','*0')),
  I('SC COARSE',99,'The colour phase of composite and Y/C, in large steps.','*0°|90°|180°|270°',{fig:'0'}),
  I('SC FINE',99,'The colour phase of composite and Y/C, in small steps.',seq(-128,127,'MIN','MAX').replace('*NORMAL','*0'))]}),
 I('1394 REC TRIG.',97,'How the camera starts an external recorder on the IEEE1394 connector.','*OFF|SYNCRO|SPLIT|SERIES',{w:'SYNCRO starts both together. With SPLIT, the REC button on the side starts only the recorder. SERIES starts it when less than 3 minutes of tape are left.',pp:[70,97]}),
 I('BACK SPACE[HDV]',97,'Gives priority to the external recorder or to the tape when a recording starts.','*P-1394|P-TAPE',{w:'With P-1394 the start on tape can take about 3 seconds.'}),
 I('DR-HD100 A.OFF',98,'Switches the DR-HD100 hard disk recorder off together with the camera.','*OFF|ON'),
 I('MENU ALL RESET',98,'Puts the menu back to the factory settings.','*CANCEL|EXECUTE',{a:'reset',w:"The time code, user's bits and clock stay."}),
 I('DRUM HOUR',98,'Hours the head drum has run.','',{a:'info',val:'000000H',pp:[98,111]}),
 I('FAN HOUR',98,'Hours the fan has run.','',{a:'info',val:'000000H',pp:[98,111]})]}),
I('FILE MANAGE',100,'Keeps menu settings in the camera or on an SD card.','',{w:TAPEREC,s:[
 I('LOAD FILE',100,'Loads stored settings.','',{s:[
  I('SELECT',100,'The file to load. CAM files are in the camera, EXT files on the SD card.','*'+EXT+'|LIVE HD60P|LIVE HD50P|CINEMA HD24P',{id:'LOAD SELECT',f:1,w:'The last three come from JVC and cannot be changed.'}),
  I('LOAD',100,'Loads the chosen file.','*EXECUTE|CANCEL',{a:'file'})]}),
 I('STORE FILE',101,'Stores the settings you have now.','',{s:[
  I('SELECT',101,'The place to store them.','*'+EXT,{id:'STORE SELECT',f:1}),
  I('EDIT',101,'Heading of the name line.','',{a:'label'}),
  I('SUB NAME',101,'A name of up to eight characters.','',{d:1,a:'name'}),
  I('STORE',101,'Stores the settings. It says OVERWRITE when the place already has a file.','*OVERWRITE|CANCEL',{a:'file'})]}),
 I('RESET FILE',102,'Puts a file back to the factory settings.','',{s:[
  I('SELECT',102,'The file to reset. CURRENT means the settings you have now.','*CAM1|CAM2|CAM3|CAM4|CURRENT',{id:'RESET SELECT',f:1}),
  I('RESET',102,'Resets the chosen file.','*EXECUTE|CANCEL',{a:'file'})]}),
 I('FORMAT SD CARD',102,'Erases an SD card and prepares it for this camera.','*CANCEL|EXECUTE',{a:'file',pp:[34,102]})]})
];
/* which line is on which page. x: value column, counted in characters from the left. */
const PAGES={
 '250':{
 'VIDEO FORMAT':{x:18,t:['VIDEO FORMAT[1/2]','VIDEO FORMAT[2/2]'],l:['FRAME RATE,1080I CAMERA,REC,ASPECT,HDV PB OUTPUT,DOWN CON.[HDV]','PB TAPE,HD/SD-SDI OUT,OUTPUT TERM.[DV],SET UP']},
 'CAMERA PROCESS':{x:17,t:['CAMERA PROCESS[1/2]','CAMERA PROCESS[2/2]'],l:['MASTER BLACK,DETAIL,V/H BALANCE,H FREQUENCY,V FREQUENCY,SKIN DETECT,SKIN DETECT LEVEL','BLACK,STRETCH LEVEL,COMPRESS LEVEL,WHITE CLIP,KNEE,KNEE LEVEL,REVERSE PICTURE,DNR,ADVANCED PROCESS']},
 'AUDIO/MIC':{x:18,t:['AUDIO/MIC[1/2]','AUDIO/MIC[2/2]'],l:['TEST TONE,MIC WIND CUT,AUDIO REF.LEVEL,INPUT1 MIC REF.,INPUT2 MIC REF.,AUDIO MODE,AUDIO LIMITER','AUDIO MONITOR,FAS AUDIO,SEARCH AUDIO[DV],PB AUDIO CH[DV]']},
 'LCD/VF':{x:18,t:['LCD/VF[1/4]','LCD/VF[2/4]','LCD/VF[3/4]','LCD/VF[4/4]'],l:['ZEBRA,F.NO/IRIS IND.,FILTER,SAFETY ZONE,CENTER MARK,FOCUS ASSIST,COLOR,FOCUS ASSIST LEVEL','LCD MIRROR MODE','VIDEO FORMAT,TAPE REMAIN,TC/UB,AUDIO,BATTERY INFO.,SHUTTER DISP.','LCD+VF,LCD CONTRAST,VF CONTRAST,BLACK&WHITE,VF SIGNAL']},
 'OTHERS':{x:18,t:['OTHERS[1/2]','OTHERS[2/2]'],l:['ANALOG OUT CHAR.,SDI OUT CHAR.,LONG PAUSE TIME,ALARM VR LEVEL,FRONT TALLY,BACK TALLY,FORMAT LED,GENLOCK','1394 REC TRIG.,BACK SPACE[HDV],DR-HD100 A.OFF,MENU ALL RESET,,DRUM HOUR,FAN HOUR']}},
 '200':{}
};
PAGES['200']={...PAGES['250']};
/* column of the values on the pages that have no [1/2] */
const COL={'CAMERA OPERATION':17,'SWITCH MODE':14.5,'TC/UB/CLOCK':14.6,'ADVANCED PROCESS':17,'COLOR MATRIX ADJUST':17,'WHITE BALANCE':17,'SKIN COLOR ADJUST':19.5,'HEADER REC':15,'TIME DATE':17,'CLOCK ADJUST':17,'GENLOCK':17,'FILE MANAGE':17,'LOAD FILE':12.3,'STORE FILE':12.3,'RESET FILE':12.3};
/* VTR mode has a shorter menu */
const VTR={
 'VIDEO FORMAT':{x:17,t:['VIDEO FORMAT'],l:['FRAME RATE,1080I CAMERA@200,HDV PB OUTPUT,DOWN CON.[HDV],PB TAPE,HD/SD-SDI OUT,OUTPUT TERM.[DV],SET UP']},
 'AUDIO/MIC':{x:18,t:['AUDIO'],l:['TEST TONE,AUDIO REF.LEVEL,AUDIO MONITOR,SEARCH AUDIO[DV],PB AUDIO CH[DV]']},
 'LCD/VF':{x:17,t:['LCD/VF[1/2]','LCD/VF[2/2]'],l:['VIDEO FORMAT,TAPE REMAIN,TC/UB,AUDIO,BATTERY INFO.,SHUTTER DISP.','LCD+VF,LCD CONTRAST,VF CONTRAST,VF SIGNAL']},
 'OTHERS':{x:18,t:['OTHERS[1/2]','OTHERS[2/2]'],l:['ANALOG OUT CHAR.,SDI OUT CHAR.,LONG PAUSE TIME,ALARM VR LEVEL,FRONT TALLY,BACK TALLY,FORMAT LED,GENLOCK','MENU ALL RESET,,,,DRUM HOUR,FAN HOUR']}};
const key=i=>i.id||i.n;
const optText=o=>{const l=o.split('|');const v=x=>x.startsWith('*')?x.slice(1)+' (factory)':x;return l.length>15&&!/^\*NONE/.test(o)?`${l[0]} to ${l.at(-1)}, ${l.find(x=>x[0]=='*').slice(1)} (factory)`:l.map(v).join(', ')};
/* GY-HD250 page to GY-HD200 page. The first 48 pages are the same. */
const pageOf=(p,m)=>{if(m!='200'||p<=48)return p;if([49,65,66,71,72,99].includes(p))throw Error('no GY-HD200 page for '+p);return p<=64?p-1:p>=77&&p<=98||p>=67&&p<=76?p-3:p<=113?p-4:p};
const pagesOf=(i,m)=>{const v=m=='200'&&i.v2;if(v&&v.p2)return v.p2;return [...new Set([i.pp||i.p].flat().filter(p=>m!='200'||![49,65,66,71,72,99].includes(p)).map(p=>pageOf(p,m)))]};
const own=(l,m)=>l.filter(i=>!i.m||i.m==m).map(i=>m=='200'&&i.v2?{...i,...i.v2,id:i.id||i.n}:i);
function menuTabs(mo){return MENU.map(t=>{const out=[],walk=(l,path)=>{for(const i of own(l,mo)){if(i.a=='label')continue;out.push({n:i.n=='LEVEL'?key(i):i.id&&i.n=='ADJUST'?i.id:i.n,at:path.length>1?path.slice(1).join(' > '):'',what:i.what,p:pagesOf(i,mo),warn:i.w,opts:i.ot||(i.o?optText(i.o):''),go:[...path,key(i)].join('>')});if(i.s)walk(i.s,[...path,key(i)])}};walk(t.s,[key(t)]);return {n:t.n,what:t.what,p:pagesOf(t,mo),items:out}})}

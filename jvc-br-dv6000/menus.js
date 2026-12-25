/* Menus of the JVC BR-DV6000. Texts: JVC's instructions LLT0033-001C-H, printed pages 69 to 83 (PDF page = printed page). Names and order are those of the manual.
   I(name, page, what, options, extra): * = factory setting. sc: how the screen writes the name. */
const URLM='https://manuals.jvckenwood.com/download/files/LLT0033-001C-H.pdf',OFF=0;
const I=(n,p,what,o,x)=>({n,p,what,o:o||'',...x});
const MENU=[
{n:'SYSTEM',p:72,what:'How the recorder works: still pictures, tape protection, index marks, repeat, power and the lock.',vx:16.4,pg:[[
 I('SYNC SELECT',72,'Which sync signal the recorder follows during playback when nothing is connected to SYNC IN.','*AUTO|EXTERNAL',{x:'AUTO follows the video input. EXTERNAL uses the sync generator inside the recorder.',pp:[72,29,48]}),
 I('STL/F.ADV MODE',72,'What you see in a still picture and when you go through the tape picture by picture.','FIELD|1ST|*2ND|FRAME',{x:'FIELD shows both fields in turn, 1ST and 2ND show one of them, and FRAME shows the whole picture.',w:'The DV output always gives the first field.',pp:[72,48,50]}),
 I('BACKUP REC TIME',73,'Starts this recorder by itself when the tape in a connected DV camcorder is almost full. Set it to the length of the camcorder tape.','*OFF|25MIN|55MIN|75MIN|115MIN|175MIN|265MIN',{x:'25MIN is for a 30-minute tape, 55MIN for 60, 75MIN for 80, 115MIN for 120, 175MIN for 180 and 265MIN for 270 minutes.',w:'It stays OFF while REPLICATION is at DV.',pp:[73,45]}),
 I('LONG PAUSE TIME',73,'How long the tape may stand still in still, stop or recording pause before the recorder protects it.','30SEC|1MIN|2MIN|3MIN|*5MIN',{w:'Keep it as short as you can. That prevents damage.'}),
 I('LONG PAUSE MODE',73,'What happens after a long still picture.','*F.ADV|STBY-OFF',{x:'F.ADV moves the tape forward a little five times and stops at the sixth. STBY-OFF stops.',w:'After a long stop or recording pause the recorder always goes to STANDBY-OFF.'}),
 I('◀,▶ KEY FUNC.',73,'What the two SEARCH buttons do.','INDEX|*VAR',{x:'INDEX jumps from index mark to index mark. VAR changes the search speed.',pp:[73,50,52]}),
 I('REPEAT MODE',73,'Plays the tape again and again.','*OFF|INDEX|V. END|TAPE END',{x:'INDEX repeats between two index marks, V. END up to the end of the recording and TAPE END the whole tape.',pp:[73,53]})],[
 I('DC IN MODE',74,'Whether the recorder switches on when it gets power.','*OPE OFF|OPE ON',{w:'With the TIMER switch at REC or PLAY it always switches on.',pp:[74,36]}),
 I('INDEX WRITE',74,'Puts an index mark on the tape at the start of each recording, so you can find it again.','OFF|*ON',{pp:[74,43,52]}),
 I('REPLICATION',74,'Starts the recording on another recorder when you press PLAY here, to copy a tape.','*OFF|SERIAL|DV',{x:'SERIAL sends the command through SERIAL REMOTE OUT, DV through the DV connector.',w:'DV is not possible while BACKUP REC TIME is on.',pp:[74,57]}),
 I('REPLICATE DELAY',74,'Sends that command a few seconds later.','*OFF|1SEC|2SEC|3SEC|4SEC|5SEC',{pp:[74,57]}),
 I('OPERATION LOCK',74,'Locks the buttons and slide switches, except OPERATE ON and the menu.','*OFF|ON',{w:'The AUDIO MONITOR and TIMER switches and the volume knobs always work.',pp:[74,37]}),
 I('PB/DV IN',74,'The TV system of the tape you play, or of the signal on the DV connector.','PAL|*NTSC',{w:'At PAL you cannot record analog video and you cannot edit with an edit controller. The recorder does not convert between NTSC and PAL.',pp:[74,42,49]}),
 I('FACTORY SETTING',74,'Puts all menu settings back to the factory settings.','*CANCEL|EXECUTE'),
 I('DRUM HOUR METER',74,'Shows how many hours the head drum has run. Use it to plan maintenance.','',{info:1,pp:[74,100,7]})]]},
{n:'REMOTE',p:75,what:'Which connectors may control the recorder, and how it reacts to an edit controller.',vx:16.4,pg:[[
 I('REMOTE SEL 9P',75,'Lets REMOTE1 (9-pin, RS-422A) control the recorder, with the switch on the front at REMOTE.','OFF|*ON',{x:'With the RS-232C board SA-K46U the name is REMOTE SEL 232.'}),
 I('REMOTE SEL SER',75,'Lets the SERIAL REMOTE IN jack control the recorder.','OFF|*ON|LOC+REM',{x:'ON works only with the switch on the front at REMOTE. LOC+REM always works.',pp:[75,46]}),
 I('REMOTE SEL DV',75,'Lets a device on the DV connector control the recorder.','OFF|*ON|LOC+REM',{x:'ON works only with the switch on the front at REMOTE. LOC+REM always works.'}),
 I('REMOTE SEL JVC',75,'Lets REMOTE2 (12-pin, JVC bus) control the recorder, with the switch on the front at REMOTE.','OFF|*ON'),
 I('REMOTE SEL NET',75,'Lets the optional network board SA-DV6000 control the recorder.','OFF|*ON|LOC+REM',{x:'ON works only with the switch on the front at REMOTE. LOC+REM always works.',pp:[75,101]}),
 I('LOCAL FUNCTION',76,'Which buttons on the recorder still work with the switch at REMOTE.','NO KEY|EJECT|*STP+EJT|ALL KEYS',{w:'With OPERATION LOCK at ON no button works, whatever you choose here.'}),
 I('PREROLL',76,'How far the tape rolls back before an edit, with a controller on REMOTE1.','3SEC|5SEC|*7SEC|10SEC',{w:'Use at least 7 seconds for precise edits. The setting of the edit controller goes first.'})],[
 I('REM FF/REW MODE',76,'What a fast forward or rewind command from a connected controller does.','*FF/REW|SEARCH',{x:'Choose SEARCH if finding a cue point does not work well.'}),
 I('REM STOP SEL.',76,'What a standby command from a connected controller does.','*EE|PB',{x:'EE stops and shows the input. PB shows a still picture.'}),
 I('PB START DELAY',77,'Delays the start of playback by up to 15 frames to line up an edit.',Array.from({length:16},(_,i)=>(i?'':'*')+i+'F').join('|')),
 I('SYNCHRONIZATION',77,'Lets the recorder synchronise with the edit controller for more precise edits.','OFF|*ON',{w:'Set the preroll to at least 7 seconds.'}),
 I('CONTROLLER SEL',77,'The edit controller on the RS-422A connector.','*TYPE1|TYPE2|TYPE3|TYPE4|TYPE5|TYPE6|TYPE7',{x:'TYPE1: RM-G820. TYPE2: RM-G860. TYPE3: AG-A850. TYPE4: RM-450 and PVE-500. TYPE5 to TYPE7 are not in use.'}),
 I('FOOT SW',77,'Use of a foot switch on the SERIAL REMOTE IN jack.','*OFF|L EDGE|H EDGE|L LEVEL',{x:'L EDGE and H EDGE switch between recording and pause at each press. L LEVEL records while the signal is low.',w:'With L EDGE and H EDGE, put the recorder in recording or recording pause first.',pp:[77,46]})]]},
{n:'AUDIO',p:78,what:'Sampling, inputs and level of the sound.',vx:16.4,pg:[[
 I('AUDIO MODE',78,'Sampling of the sound you record. Choose 32K if you want to add sound later.','*48K|32K',{x:'48K records 2 channels, 32K records 4.',w:'Sound from the DV connector keeps its own mode.',pp:[78,42,44]}),
 I('A.OUT AT SEARCH',78,'Sound while you search or play slowly.','OFF|*ON',{sc:'A.OUT SEARCH'}),
 I('AUDIO INPUT SEL',78,'Chooses between AUDIO IN and the XLR inputs of the optional board SA-X61U.','XLR|*RCA',{lock:'This setting needs the optional XLR IN board SA-X61U',w:'Only with that board installed.',pp:[78,42]}),
 I('AUDIO OUT LEV',78,'Reference level of the sound during playback.','–12dB|*–20dB',{x:'–12dB makes the output 8 dB lower. Use it for tapes from a home DV machine.',pp:[78,48]}),
 I('V.FADE',78,'Softens the noise you can hear where two recordings meet.','OFF|*ON')]]},
{n:'VIDEO',p:79,what:'The Y/C or component input, setup level and black signal.',vx:16.4,pg:[[
 I('VIDEO INPUT SEL',79,'What you record with INPUT SELECT at Y/C (CPN).','*Y/C|COMPONENT',{pp:[79,42]}),
 I('SET UP (NTSC)',79,'Applies the analog setup level, for recording and playback.','*OFF|ON',{w:'Use the same setting for recording and playback, or brightness and colour change with every copy.',pp:[79,42,48]}),
 I('BLACK BURST',79,'Sends or records a black picture from the recorder itself, with an analog input selected.','*OFF|ON',{pp:[79,42]})]]},
{n:'TC/UB/CLOCK',p:80,what:'Time code, user bits, date and time.',vx:16.4,pg:[[
 I('TCG SOURCE',80,'Time code from the recorder itself, or from a generator on TIME CODE IN.','*INTERNAL|EXTERNAL',{pp:[80,60,62]}),
 I('TCG SELECT',80,'Starts the time code at your own value, or continues from the tape.','PRESET|*REGEN',{x:'PRESET uses the value you enter with HOLD. REGEN continues from the last code on the tape.',pp:[80,59,61]}),
 I('TCG MODE',80,'When the time code runs.','*REC-RUN|FREE-RUN',{x:'REC-RUN counts only during recording. FREE-RUN always counts.',w:'It works with TCG SELECT at PRESET.',pp:[80,59]}),
 I('NDF/DF (NTSC)',80,'How the time code counts frames.','NON DROP|*DROP',{x:'NON DROP counts every frame. DROP follows the clock.',w:'It works with TCG SELECT at PRESET.',pp:[80,59]}),
 I('DF BIT (PAL)',80,'Records the drop-frame bits.','OFF|*ON',{lock:'This setting is only for the E model',w:'Only on the E model.'}),
 I('TC DUPLICATE',80,'Copies the time code that comes in through the DV connector.','*OFF|AUTO|NON DROP',{x:'AUTO copies it as it is. NON DROP records it as non-drop time code, for NTSC only.',pp:[80,61]}),
 I('TC OFFSET',80,'Moves the time code that REMOTE1 sends to the edit controller by one or two frames.','*OFF|+1F|+2F|–2F|–1F')],[
 I('U-BIT (PAL)',81,'Records the user bits.','OFF|*ON',{lock:'This setting is only for the E model',w:'Only on the E model.'}),
 I('DATE REC',81,'Puts the date and the time in the recorded picture.','*OFF|ON',{w:'You cannot take them out later. DISPLAY must be on and TIME/DATE must not be OFF. It does not work with DV input.',pp:[81,42]}),
 I('CLOCK ADJUST',81,'Sets the date and the time of the built-in clock.','',{sc:'CLOCK ADJUST..',clock:1,x:'▲ ▼ pick the line, SET starts, ◀ ▶ pick the digits and ▲ ▼ change them. SET stores.',pp:[81,40,41]})]]},
{n:'DISPLAY',sc:'DISPLAY SET',p:82,what:'The LCD on the front, and what the recorder writes over the picture.',vx:16.4,pg:[[
 I('LCD BRIGHTNESS',82,'Brightness of the LCD.','MAX|+4|+3|+2|+1|*0|–1|–2|–3|–4|MIN',{pp:[82,39]}),
 I('LCD CHROMA',82,'Colour strength of the LCD.','MAX|+4|+3|+2|+1|*0|–1|–2|–3|–4|MIN',{pp:[82,39]}),
 I('LCD CONTRAST',82,'Contrast of the LCD.','MAX|+4|+3|+2|+1|*0|–1|–2|–3|–4|MIN',{pp:[82,39]}),
 I('LCD AUTO OFF',82,'Switches the LCD off after a time without use.','OFF|*30MIN|1HOUR|2HOUR',{w:'During recording and playback it stays on.',pp:[82,39]}),
 I('DISPLAY',82,'Shows or hides the status text on the monitor and the LCD.','OFF|*ON|AUTO',{x:'AUTO shows it for about 4 seconds after a change.',pp:[82,20]}),
 I('COUNTER POSI.',82,'Where the counter is in the picture.','*LOWER-R|LOWER-L|UPPER-R|UPPER-L|CENTER',{pp:[82,22]})],[
 I('TIME CODE',83,'Shows the counter.','OFF|*ON',{pp:[83,58]}),
 I('VTR MODE',83,'Shows what the recorder is doing, such as PLAY or REC.','OFF|*ON',{pp:[83,23]}),
 I('TAPE REMAIN',83,'Shows how many minutes are left on the tape.','OFF|*ON',{pp:[83,23]}),
 I('TIME/DATE',83,'Shows the date, the time or both.','OFF|TIME|DATE|*DATE+TM',{pp:[83,41]}),
 I('AUDIO INFO.',83,'Shows the sampling and the channels of the sound.','OFF|*ON',{pp:[83,21]}),
 I('EDIT INFO.',83,'Shows the edit mode of a connected edit controller.','OFF|*ON',{pp:[83,23]}),
 I('DATE STYLE',83,'Order of year, month and day.','YY/MM/DD|*MM/DD/YY|DD/MM/YY',{pp:[83,41]}),
 I('TIME STYLE',83,'24-hour or 12-hour clock.','*24HOUR|12HOUR',{pp:[83,41]})]]}];
const pagesOf=i=>[...new Set([i.pp||i.p].flat())];
const optText=o=>{const l=o.split('|');return l.length>12?`${l[0].slice(1)} to ${l.at(-1)}, ${l[0].slice(1)} (factory setting)`:l.map(x=>x[0]=='*'?x.slice(1)+' (factory setting)':x).join(', ')};
function menuTabs(){return MENU.map(m=>({n:m.n,what:m.what,p:[m.p],items:m.pg.flatMap((l,j)=>l.map(i=>({n:i.n,at:m.pg[1]?`screen ${j+1} of 2`:'',what:[i.what,i.x].filter(Boolean).join(' '),p:pagesOf(i),warn:i.w,opts:i.o?optText(i.o):'',go:m.n+'>'+i.n})))}))}

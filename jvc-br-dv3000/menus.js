/* Menus of the JVC BR-DV3000. Texts: JVC's instructions LLT0024-001F, printed pages 53 to 64 (PDF page = printed page). Names and order are those of the manual.
   I(name, page, what, options, extra): * = factory setting. sc: how the screen writes the name. */
const URLM='https://manuals.jvckenwood.com/download/files/LLT0024-001F-H.pdf',OFF=0;
const I=(n,p,what,o,x)=>({n,p,what,o:o||'',...x});
const MENU=[
{n:'SYSTEM',p:57,what:'How the recorder works: still pictures, tape protection, index marks, repeat, power and the lock.',vx:15.4,pg:[[
 I('STL/F.ADV MODE',57,'What you see in a still picture and when you go through the tape picture by picture.','FIELD|1st|*2nd|FRAME',{sc:'STL/F.ADV',x:'FIELD shows both fields in turn, 1st and 2nd show one of them, and FRAME shows the whole picture.',w:'STILL MODE on the remote control does the same.',pp:[57,43,45]}),
 I('BACKUP REC TIME',57,'Starts this recorder by itself when the tape in a connected DV camcorder is almost full. Set it to the length of the camcorder tape.','*OFF|25MIN|55MIN|75MIN|115MIN|175MIN|265MIN',{x:'25MIN is for a 30-minute tape, 55MIN for 60, 75MIN for 80, 115MIN for 120, 175MIN for 180 and 265MIN for 270 minutes.',pp:[57,40]}),
 I('LONG PAUSE TIME',57,'How long the tape may stand still in still, stop or recording pause before the recorder protects it.','30SEC|1MIN|2MIN|3MIN|*5MIN',{w:'Keep it as short as you can. That prevents damage.'}),
 I('LONG PAUSE MODE',57,'What happens after a long still picture.','*F.ADV|STBY-OFF',{x:'F.ADV moves the tape forward a little five times and stops at the sixth. STBY-OFF stops.',w:'After a long stop or recording pause the recorder always goes to STANDBY-OFF.'}),
 I('INDEX WRITE',58,'Puts an index mark on the tape at the start of each recording, so you can find it again.','OFF|*ON',{pp:[58,38,47]}),
 I('REPEAT MODE',58,'Plays the tape again and again.','*OFF|INDEX|VIDEO END|TAPE END',{x:'INDEX repeats between two index marks, VIDEO END up to the end of the recording and TAPE END the whole tape.',pp:[58,48]})],[
 I('DC IN MODE',58,'What the recorder does when it gets power.','*OPE OFF|OPE ON|PLAY',{x:'OPE ON switches it on. PLAY also plays the tape that is in it.',pp:[58,26]}),
 I('OPERATION LOCK',58,'Locks the buttons and slide switches, except OPERATE ON and the menu.','*OFF|ON',{pp:[58,29]})]]},
{n:'REMOTE',p:59,what:'Control through the 9 PIN and SERIAL connectors, and how the recorder reacts to an edit controller.',vx:15.4,pg:[[
 I('REMOTE',59,'Lets the 9 PIN and SERIAL positions of the REMOTE SEL. switch work.','OFF|*ON'),
 I('LOCAL FUNCTION',59,'Which buttons on the recorder still work during control through 9 PIN or SERIAL.','NO KEY|EJECT|STP+EJT|*ALL KEYS',{w:'With OPERATION LOCK at ON no button works, whatever you choose here.'}),
 I('PREROLL',59,'How far the tape rolls back before an edit.','3SEC|5SEC|*7SEC|10SEC',{w:'Use at least 7 seconds for precise edits. The setting of the edit controller goes first.'}),
 I('REM FF/REW MODE',59,'What a fast forward or rewind command from the 9 PIN or DV connector does.','*FF/REW|SEARCH',{x:'Choose SEARCH if finding a cue point does not work well.'}),
 I('REM STOP SEL',60,'What a stop command from the 9 PIN or DV connector does.','*EE|PB',{x:'EE stops and shows the input. PB shows a still picture.'}),
 I('PB START DELAY',60,'Delays the start of playback by up to 15 frames to line up an edit.',Array.from({length:16},(_,i)=>(i?'':'*')+i+'F').join('|')),
 I('SYNCHRONIZATION',60,'Lets the recorder synchronise with the edit controller for more precise edits.','OFF|*ON',{w:'Set the preroll to at least 7 seconds.'})],[
 I('CONTROLLER SEL',60,'The edit controller on the 9 PIN connector.','*TYPE1|TYPE2|TYPE3|TYPE4|TYPE5|TYPE6|TYPE7',{x:'TYPE1: RM-G820. TYPE2: RM-G860. TYPE3: AG-A850. TYPE4: RM-450 and PVE-500. TYPE5 to TYPE7 are not in use.'}),
 I('FOOT SW',60,'Use of a foot switch on the SERIAL jack.','*OFF|L EDGE|H EDGE|L LEVEL',{x:'L EDGE and H EDGE switch between recording and pause at each press. L LEVEL records while the signal is low.',w:'Put the recorder in recording or recording pause first.',pp:[60,41]})]]},
{n:'AUDIO/VIDEO',p:61,what:'Sound: sampling, output channels and level. Also the setup level of the picture.',vx:15.4,pg:[[
 I('AUDIO MODE',61,'Sampling of the sound you record. Choose 32K if you want to add sound later.','*48K|32K',{x:'48K records 2 channels, 32K records 4.',w:'Sound from the DV connector keeps its own mode.',pp:[61,35,39]}),
 I('A.OUT AT SEARCH',61,'Sound while you search or play slowly.','OFF|*ON'),
 I('AUDIO OUT SEL',61,'Which channels of a 32K tape you hear.','*CH1/2|MIX|CH3/4',{x:'MIX puts channels 1 and 3 on the first output, and 2 and 4 on the second.',w:'MIX can give noise. Then choose CH1/2 or CH3/4.',pp:[61,49]}),
 I('AUDIO OUT LEVEL',61,'Reference level of the sound outputs. ATT makes the output 8 dB lower.','ATT|*NORM',{x:'Use ATT for tapes from a home DV machine.',pp:[61,43,49]}),
 I('SET UP (NTSC)',61,'Applies the analog setup level to composite and Y/C video, for recording and playback.','*OFF|ON',{w:'For NTSC only.'})]]},
{n:'TIME CODE',p:62,what:'The time code on the tape.',vx:15.4,pg:[[
 I('TC',62,'The start value of the time code. It is used for the next recording, and after that the recorder continues from the tape.','',{tc:1,x:'SET starts, ◀ ▶ pick the digits, ▲ ▼ change them and SET stores.',pp:[62,36,37]}),
 I('CLEAR',62,'Sets the time code to zero.','*CANCEL|EXECUTE',{pp:[62,37]}),
 I('NDF/DF (NTSC)',62,'How the time code counts frames.','NON DROP|*DROP',{x:'NON DROP counts every frame. DROP follows the clock.',w:'For NTSC only.',pp:[62,37]}),
 I('TC DUPLICATE',62,'Copies the time code that comes in through the DV connector.','*OFF|AUTO|NON DROP',{x:'AUTO copies it as it is. NON DROP records it as non-drop time code, for NTSC only.',pp:[62,37]}),
 I('TC ADJUST (DV)',62,'Moves the time code that goes to the edit controller by one or two frames.','*OFF|+1F|+2F|–2F|–1F',{x:'Use –2F to edit with DV signals.'})]]},
{n:'DISPLAY',sc:'DISPLAY SET',p:63,what:'What the recorder writes over the picture on the monitor.',vx:15.4,pg:[[
 I('DISPLAY',63,'Shows or hides all text on the monitor.','OFF|*ON|AUTO',{x:'AUTO shows it for about 4 seconds after a change.',w:'DISPLAY on the remote control does the same.',pp:[63,18]}),
 I('COUNTER POSI.',63,'Where the time code is on the monitor.','*LOWER-R|LOWER-L|UPPER-R|UPPER-L|CENTER',{pp:[63,20]}),
 I('TIME CODE',63,'Shows the time code.','OFF|*ON'),
 I('VTR MODE',63,'Shows what the recorder is doing, such as PLAY or REC.','OFF|*ON',{pp:[63,20]}),
 I('TAPE REMAIN',63,'Shows how many minutes are left on the tape.','OFF|*ON',{pp:[63,20]}),
 I('TIME/DATE',63,'Shows the date, the time or both.','OFF|TIME|DATE|*DATE+TM',{pp:[63,33]}),
 I('AUDIO INFO.',64,'Shows the sound channels and the sampling.','OFF|*ON',{pp:[64,19]})],[
 I('DATE STYLE',64,'Order of year, month and day.','YY/MM/DD|*MM/DD/YY|DD/MM/YY',{pp:[64,33]}),
 I('TIME STYLE',64,'24-hour or 12-hour clock.','*24HOUR|12HOUR',{pp:[64,33]}),
 I('BARS',64,'Sends colour bars to the outputs.','*OFF|ON',{x:'BARS on the remote control does the same.',w:'The bars are not exact enough to set colours, and they do not work with DV input.'})]]},
{n:'MENU',p:56,what:'The other lines of the first menu screen.',top:1,vx:15.4,pg:[[
 I('CLOCK ADJUST',56,'Sets the date and the time of the built-in clock.','',{sc:'CLOCK ADJUST..',clock:1,x:'▲ ▼ pick the line, SET starts, ◀ ▶ pick the digits and ▲ ▼ change them. SET stores.',pp:[56,31,32]}),
 I('FACTORY SETTING',56,'Puts all menu settings back to the factory settings.','*CANCEL|EXECUTE',{pp:[56,54]}),
 I('DRUM HOUR METER',56,'Shows how many hours the head drum has run. Use it to plan maintenance.','',{info:1,pp:[56,69,7]})]]}];
const pagesOf=i=>[...new Set([i.pp||i.p].flat())];
const optText=o=>{const l=o.split('|');return l.length>12?`${l[0].slice(1)} to ${l.at(-1)}, ${l[0].slice(1)} (factory setting)`:l.map(x=>x[0]=='*'?x.slice(1)+' (factory setting)':x).join(', ')};
function menuTabs(){return MENU.map(m=>({n:m.n,what:m.what,p:[m.p],items:m.pg.flatMap((l,j)=>l.map(i=>({n:i.n,at:m.pg[1]?`screen ${j+1} of 2`:'',what:[i.what,i.x].filter(Boolean).join(' '),p:pagesOf(i),warn:i.w,opts:i.o?optText(i.o):'',go:m.n+'>'+i.n})))}))}

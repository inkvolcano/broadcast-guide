/* Menus of the JVC BR-HD50. Texts: JVC's instructions LLT0088-001C, printed pages 67 to 78 (PDF page = printed page + 4). Names, order and codes are those of the manual.
   I(name, page, what, options, extra): * = factory setting. sc: how the screen writes the name. c: code on the counter display. */
const URLM='https://manuals.jvckenwood.com/download/files/LLT0088-001C-H.pdf',OFF=4;
const I=(n,p,c,what,o,x)=>({n,p,c,what,o:o||'',...x});
const HD='DV or HDV tape',DVO='It works with DV pictures only.';
const MENU=[
{n:'SYSTEM',c:'01',p:67,what:'How the recorder works: still pictures, tape protection, repeat, index marks and the reset.',vx:14.6,pg:[[
 I('STL/F.ADV: DV',67,'0100','What you see when you pause a DV tape or go through it picture by picture.','FIELD|1ST|*2ND|FRAME',{sc:'STL/F.ADV :DV',w:'HDV tapes always show the full frame.',x:'FIELD shows both fields in turn, 1ST and 2ND show one of them, and FRAME shows both together.',pp:[67,50,52]}),
 I('BACKUP REC: DV',67,'0101','Starts this recorder by itself when the tape in a connected DV camcorder is almost full. Set it to the length of the camcorder tape.','*OFF|25MIN|55MIN|75MIN|115MIN|175MIN|265MIN',{sc:'BACKUP REC :DV',x:'25MIN is for a 30-minute tape, 55MIN for 60, 75MIN for 80, 115MIN for 120, 175MIN for 180 and 265MIN for 270 minutes.',pp:[67,47]}),
 I('LONG PAUSE TIME',68,'0102','How long the tape may stand still in still or stop before the recorder protects it.','*30SEC|1MIN|2MIN|3MIN|5MIN',{w:'Keep it short. That protects the head and the tape.'}),
 I('REC LONG P.TIME',68,'0103','How long recording pause may last before the recorder protects the tape.','30SEC|1MIN|2MIN|3MIN|*5MIN',{w:'Keep it short. That protects the head and the tape.'}),
 I('LONG PAUSE MODE',68,'0104','What happens after a long still picture.','F.ADV|*STBY-OFF',{x:'F.ADV moves the tape forward a little five times and stops at the sixth. STBY-OFF stops the drum.',w:'After a long stop or recording pause the drum always stops.'}),
 I('◀,▶ KEY FUNC.',68,'0105','What the SEARCH– and SEARCH+ buttons do.','INDEX|*VAR/RECV',{sc:'“◀,▶” KEY FUNC.',x:'INDEX jumps to index marks. VAR/RECV changes the search speed and sets the recording level of the sound.',pp:[68,44,53,54]}),
 I('REPEAT MODE',68,'0106','Plays the tape again and again.','*OFF|INDEX|V.END|TAPE END',{x:'INDEX repeats between two index marks, V.END up to the end of the recording and TAPE END the whole tape.',pp:[68,55]})],[
 I('DC IN MODE',69,'0107','Whether the recorder switches on when it gets power.','*OPE OFF|OPE ON',{pp:[69,31]}),
 I('INDEX WRITE',69,'0108','Puts an index mark on the tape at the start of each recording, so you can find it again.','OFF|*ON',{pp:[69,46]}),
 I('OPERATION LOCK',69,'0109','Locks the buttons and slide switches, except OPERATE ON and the menu.','*OFF|ON',{pp:[69,36]}),
 I('60/50 SEL',69,'010A','Sets HDV to 60 Hz or 50 Hz. It must match the HDV signal or the HDV tape.','60|50',{w:'The recorder starts again after this change. DV always follows the region of the model.',x:'The BR-HD50U leaves the factory at 60, the BR-HD50E at 50.',pp:[69,40]}),
 I('FACTORY SETTING',69,'010b','Puts all menu settings back to the factory settings. The recorder then starts again.','*CANCEL|EXECUTE'),
 I('PB TAPE FORMAT',69,'010C','Which tape format it plays. AUTO recognises DV, HDV and DVCAM.','*AUTO|DV|HDV|DVCAM',{w:'With a fixed choice, other tapes play with noise.',pp:[69,49]}),
 I('DRUM HOUR METER',69,'','Shows how many hours the head drum has run. Use it to plan maintenance.','',{info:1,pp:[69,83,8]})]]},
{n:'REMOTE',c:'02',p:70,what:'Which connectors may control the recorder, and how it reacts to an edit controller.',vx:13.8,pg:[[
 I('REMOTE SEL 9P',70,'0200','Allows control through the 9-pin REMOTE connector.','OFF|*ON',{w:'The REMOTE/LOCAL switch must be at REMOTE.'}),
 I('REMOTE SEL SER',70,'0201','Allows control through the SERIAL REMOTE jack.','OFF|*ON|LOC+REM',{x:'ON works only with the switch at REMOTE. LOC+REM works in both positions.',pp:[70,48]}),
 I('REM SEL HDV/DV',70,'0202','Allows control through the IEEE1394 connector.','OFF|*ON|LOC+REM',{x:'ON works only with the switch at REMOTE. LOC+REM works in both positions.',pp:[70,63]}),
 I('LOCAL FUNCTION',70,'0203','Which buttons on the recorder still work when the switch is at REMOTE.','NO KEY|EJECT|*STP+EJT|ALL KEYS'),
 I('PREROLL',70,'0204','How far the tape rolls back before an edit.','3SEC|5SEC|*7SEC|10SEC',{w:'Use at least 7 seconds for precise edits. The setting of the edit controller goes first.'})],[
 I('REM FF/REW MODE',71,'0205','What a fast forward or rewind command from the remote control does.','*FF/REW|SEARCH',{x:'Choose SEARCH if searching from an editing system does not work well.',pp:[71,63]}),
 I('REM STOP SEL.',71,'0206','What a stop command from the 9-pin REMOTE connector does.','*EE|PB',{x:'EE stops and shows the input. PB shows a still picture.'}),
 I('PB START DELAY',71,'0207','Delays the start of playback by up to 15 frames to line up an edit.',Array.from({length:16},(_,i)=>(i?'':'*')+i+'F').join('|')),
 I('SYNCHRONIZATION',71,'0208','Lets the recorder synchronise with the edit controller for more precise edits.','OFF|*ON',{w:'Set the preroll to at least 7 seconds.'}),
 I('CONTROLLER SEL',71,'0209','The edit controller on the 9-pin REMOTE connector.','*TYPE1|TYPE2|TYPE3|TYPE4|TYPE5|TYPE6|TYPE7',{x:'TYPE1: RM-G820. TYPE2: RM-G860. TYPE3: AG-A850. TYPE4: RM-450 and PVE-500. TYPE5: FXE-100 and FXE-120. TYPE6 is not in use. TYPE7: Avid Xpress DV and Canopus DV Rex-RT Professional.'}),
 I('FOOT SW',71,'020A','Use of a foot switch on the SERIAL REMOTE jack.','*OFF|L EDGE|H EDGE|L LEVEL',{x:'L EDGE and H EDGE switch between recording and pause at each press. L LEVEL records while the signal is low.',w:'Put the recorder in recording or recording pause before you use L EDGE or H EDGE.',pp:[71,48]})]]},
{n:'AUDIO',c:'03',p:72,what:'Sound: sampling, output channels and levels.',vx:13.8,pg:[[
 I('AUDIO MODE: DV',72,'0300','Sampling of sound that you record from the analog inputs.','32K|*48K',{sc:'AUDIO MODE :DV',w:'Sound from the IEEE1394 connector keeps its own mode.',pp:[72,41]}),
 I('A.OUTPUT: DV',72,'0301','Which channels of a 32 kHz DV tape you hear.','*CH1/2|MIX|CH3/4',{sc:'A.OUTPUT :DV',x:'MIX puts channels 1 and 3 on the first output, and 2 and 4 on the second.',pp:[72,50]}),
 I('A.OUT AT SRH: DV',72,'0302','Sound while you search or play slowly.','OFF|*ON',{sc:'A.OUT AT SRH:DV',w:'HDV tapes give no sound during a search.',pp:[72,50]}),
 I('AUDIO OUT LEV',72,'0303','Reference level of the sound outputs. –12dB makes the output 8 dB lower.','*–20dB|–12dB',{x:'Use –12dB for tapes from a home DV machine.',pp:[72,50]}),
 I('V.FADE: DV',72,'0304','Softens the click where two recordings meet.','OFF|*ON',{sc:'V.FADE :DV',w:'Not for HDV tapes.',pp:[72,50]}),
 I('A.REC VR.MD.: DV',72,'0305','Whether you set the recording level of both channels together or apart.','*BOTH|INDEPEND',{sc:'A.REC VR.MD.:DV',pp:[72,44]})]]},
{n:'VIDEO',c:'04',p:73,what:'Picture: output format, conversion and the colour bars.',vx:14.6,pg:[[
 I('SET UP[60]: DV',73,'0400','Applies the analog setup level to composite, Y/C and SD component video.','OFF|*ON',{sc:'SET UP[60] :DV',w:'Only on the BR-HD50U.',pp:[73,41,49]}),
 I('MONITOR SELECT',73,'0401','Lets the HDMI monitor choose the output format, or uses the menu setting.','*HDMI[A]|OUT FRMT'),
 I('OUT FORMAT[60]',73,'0402','Format of HDMI OUT and COMPONENT OUT at 60 Hz.','*NATIVE|480I|480P|1080I|720P',{w:'It works with MONITOR SELECT at OUT FRMT, or when no HDMI monitor is connected. Analog input always gives 480i.'}),
 I('OUT FORMAT[50]',74,'0403','Format of HDMI OUT and COMPONENT OUT at 50 Hz.','*NATIVE|576I|576P|1080I|720P',{w:'It works with MONITOR SELECT at OUT FRMT, or when no HDMI monitor is connected. Analog input always gives 576i.'}),
 I('DOWN CONV.MODE',74,'0404','How a wide HDV picture fits a 4:3 screen.','*SQUEEZE|LETTER|SIDE CUT',{x:'SQUEEZE makes it narrow, LETTER adds black bars above and below, and SIDE CUT cuts off the sides.'}),
 I('UP CONV.MODE',75,'0405','How a 4:3 picture fits a wide screen.','*FULL|SIDE P.',{x:'FULL stretches it. SIDE P. keeps the shape with black sides.'}),
 I('HDMI MODE',75,'0406','Signal type of HDMI OUT. Use RGB when the picture looks wrong.','*AUTO|RGB'),
 I('DVI COLOR',75,'0407','Colour of the picture on a monitor with a DVI input.','*STANDARD|ENHANCED'),
 I('MON.OUT ASPECT',75,'0408','Matches HDMI OUT and COMPONENT OUT to the shape of your monitor.','*FULL|LETTER|SIDE P.',{x:'FULL is for 16:9 monitors and LETTER for 4:3 monitors. SIDE P. is only for 50 Hz and 576/50p tapes in 4:3.'}),
 I('TEST SIGNAL',75,'0409','Sends colour bars to the outputs.','*OFF|CB',{w:'The bars are not exact enough to serve as a standard.'})]]},
{n:'TC/UB/CLOCK',c:'05',p:76,what:'Time code, user bits and the clock.',vx:13.8,pg:[[
 I('TCG SELECT',76,'0500','Where the recorded time code starts: at your own value, or after the last code on the tape.','PRESET|*REGEN',{pp:[76,59,60,61]}),
 I('NDF/DF[60]',76,'0501','How the time code counts frames.','NON DROP|*DROP',{w:'Only on the BR-HD50U, with TCG SELECT at PRESET.',x:'NON DROP counts every frame. DROP follows the clock.',pp:[76,59]}),
 I('DF BIT[50]',76,'0502','Records the drop-frame bit.','*OFF|ON',{w:'Only on the BR-HD50E, with DV pictures.'}),
 I('TC DUPLI.',76,'0503','Copies the time code that comes in through the IEEE1394 connector.','*OFF|AUTO|NON DROP',{x:'AUTO copies it as it is. NON DROP records it as non-drop time code, on the BR-HD50U and with DV only.',pp:[76,61]}),
 I('TC OFFSET',76,'0504','Moves the time code that goes to the edit controller by one or two frames.','*OFF|+1F|+2F|–2F|–1F')],[
 I('U-BIT[50]',77,'0505','Records the user bits.','OFF|*ON',{w:'Only on the BR-HD50E, with DV pictures.'}),
 I('CLOCK ADJUST',77,'0506','Sets the date and the time of the built-in clock.','',{sc:'CLOCK ADJUST..',clock:1,x:'▲ ▼ pick the line, SET starts, ◀ ▶ pick the digits and ▲ ▼ change them. SET stores.',pp:[77,38,39]})]]},
{n:'DISPLAY',c:'06',sc:'DISPLAYSET',p:78,what:'What the recorder writes over the picture on the monitor.',vx:14.6,pg:[[
 I('DISPLAY',78,'0600','The status text on the monitor.','OFF|*ON|ON1|ON2|AUTO',{x:'ON1 shows it on LINE OUT and Y/C OUT only, ON2 on COMPONENT OUT and HDMI OUT only. AUTO shows it for about 4 seconds after each change.',pp:[78,20]}),
 I('COUNTER POSI.',78,'0601','Where the counter stands on the monitor.','*LOWER-R|LOWER-L|UPPER-R|UPPER-L|CENTER'),
 I('TIME CODE',78,'0602','Shows the counter on the monitor.','OFF|*ON'),
 I('VTR MODE',78,'0603','Shows what the recorder is doing.','OFF|*ON'),
 I('TAPE REMAIN',78,'0604','Shows the tape time that is left.','OFF|*ON'),
 I('TIME/DATE',78,'0605','Shows the time, the date or both.','OFF|TIME|DATE|*DATE+TM',{pp:[78,39]}),
 I('A/V INFO.',78,'0606','Shows the format and the sound mode.','OFF|*ON',{pp:[78,21]}),
 I('DATE STYLE',78,'0607','Order of day, month and year.','YY/MM/DD|MM/DD/YY|DD/MM/YY',{x:'The BR-HD50U leaves the factory at MM/DD/YY, the BR-HD50E at DD/MM/YY.',pp:[78,39]}),
 I('TIME STYLE',78,'0608','12-hour or 24-hour clock.','12HOUR|*24HOUR',{pp:[78,39]})]]}];
const pagesOf=i=>[...new Set([i.pp||i.p].flat())];
const optText=o=>{const l=o.split('|');return l.length>12?`${l[0].slice(1)} to ${l.at(-1)}, ${l[0].slice(1)} (factory setting)`:l.map(x=>x[0]=='*'?x.slice(1)+' (factory setting)':x).join(', ')};
function menuTabs(){return MENU.map(m=>({n:m.n,what:m.what,p:[m.p],items:m.pg.flatMap((l,j)=>l.map(i=>({n:i.n,at:m.pg[1]?`screen ${j+1} of 2`:'',what:[i.what,i.x].filter(Boolean).join(' '),p:pagesOf(i),warn:i.w,opts:i.o?optText(i.o):'',go:m.n+'>'+i.n})))}))}

/* Roland V-1-4K menu, from the Reference Manual, pages 49 to 64. Used by the guide and by the practice panel.
   @ id|title|page|what|at       one menu page. The id starts with the main menu it belongs to; at = which of the similar pages this one stands for
   - Name|values|what|page|when  when = "Item:a,b" (only for those values of another line)
   values: a,b*,c (* = default that the manual states; b~ = only shown so in a picture of the manual)   r:min:start:max:step:unit (start 5* or 5~ or empty; min INF = silent)
   f:min:start:max (a frequency in Hz)   PICK:a,b (choose, then confirm)   >id opens a page   EXEC   INFO:text   TXT:text */
{
const N=(a,b,f)=>Array.from({length:b-a+1},(_,i)=>f(a+i)),L=(a,b,f)=>N(a,b,f).join('\n'),J=(a,b,f)=>N(a,b,f).join(',');
const d=(s,v,m='*')=>s.split(',').map(x=>x==v?x+m:x).join(','),OO='OFF,ON',OF='OFF~,ON',ON='OFF,ON~',ST='STILL 1,STILL 2,BLACK,N/A',LV='r:INF:0~:10:0.1:dB',DL='r:0:0~:500:0.1:msec';
const MEMS=N(1,8,i=>'MEMORY '+i).join(','),BUS='MAIN BUS~,AUX 1 BUS,AUX 2 BUS',BM=BUS+',MONITOR BUS',COL='WHITE~,YELLOW,CYAN,GREEN,MAGENTA,RED,BLUE,BLACK,CUSTOM',P1000='r:-50:0~:50:0.1:%';
const RT='1.00:1,1.12:1,1.25:1,1.40:1,1.60:1,1.80:1,2.00:1,2.50:1,3.20:1,4.00:1,5.60:1,8.00:1,16.0:1,INF:1';
const FR='r:0:1~:2:0.1:sec',AIN=['AUDIO IN','USB IN',...N(1,5,i=>'HDMI IN '+i)],AK=['a','u',1,2,3,4,5];
const EDID=d('INTERNAL,1080i50,1080i59.94/60,1080p23.98/24,1080p25,1080p29.97/30,1080p50,1080p59.94/60,2160p(UHD)23.98/24,2160p(UHD)25,2160p(UHD)29.97/30,2160p(UHD)50,2160p(UHD)59.94/60,2160p(UHD)50(YUV420),2160p(UHD)59.94/60(YUV420)','INTERNAL');
const eq=(p,p2=p)=>`- EQUALIZER|${OF}|Turns the four-band equalizer on. It makes four parts of the sound louder or softer.|${p}
- Hi GAIN|r:-12:0~:12:0.1:dB|High sounds louder or softer.|${p2}
- Hi FREQUENCY|f:1000:10000~:20000|Where the high band is.|${p2}
- Hi-Mid GAIN|r:-12:0~:12:0.1:dB|Upper middle sounds louder or softer.|${p2}
- Hi-Mid FREQUENCY|f:20:2000~:20000|Where the upper middle band is.|${p2}
- Hi-Mid Q|r:0.5:1~:16:0.1:|How wide the upper middle band is.|${p2}
- Lo-Mid GAIN|r:-12:0~:12:0.1:dB|Lower middle sounds louder or softer.|${p2}
- Lo-Mid FREQUENCY|f:20:500~:20000|Where the lower middle band is.|${p2}
- Lo-Mid Q|r:0.5:1~:16:0.1:|How wide the lower middle band is.|${p2}
- Lo GAIN|r:-12:0~:12:0.1:dB|Low sounds louder or softer.|${p2}
- Lo FREQUENCY|f:20:100~:2000|Where the low band is.|${p2}`;
const comp=(p,w='')=>`- ${w?'COMP ':''}THRESHOLD|r:-50:${w?'':'-8~'}:0:1:dB|Sound louder than this is made softer.|${p}${w}
- RATIO|${w?RT:d(RT,'2.50:1','~')}|How strongly the loud sound is made softer. 1.00:1 does nothing.|${p}${w}
- ATTACK|r:0:${w?'':'30~'}:100:1:${w?'ms':'msec'}|How fast it starts working when the sound gets loud.|${p}${w}
- ${w?'':'COMP '}RELEASE|r:30:${w?'':'250~'}:5000:10:${w?'ms':'msec'}|How long it keeps working after the sound gets softer.|${p}${w}
- MAKEUP GAIN|r:-40:${w?'':'0~'}:40:1:dB|Sets the volume after the compressor.|${p}${w}`;
const bus=(id,n,p,aux,geq=1)=>`
@ aout.${id}|${n}|${p}|Sound of the ${n}.|${id=='1'?'AUX 1 BUS and AUX 2 BUS':n}
- LEVEL|r:INF:${id=='m'?'INF~':aux?'0~':''}:10:0.1:dB|Volume of this output. You can also give it to the USB OUT or MAIN knob.|${p}
- MUTE|${OF}|Silences this output for the moment.|${p}
${id=='usb'?'':`- SOLO|${OF}|Lets you hear only this one in the headphones.|${p}`}
- DELAY|${DL}|Makes the sound later, to match the picture.|${p}
${aux?`- AUX ${aux} SEND LEVEL|>aout.${id}s|How much of every input goes to this bus.|56
- AUX ${aux} SEND POINT|>aout.${id}p|Which version of the sound goes to this bus.|56`:''}
${eq(p==57?57:p==55?55:56)}
${geq?`- COMPRESSOR/LIMITER|${OO}|Turns the compressor or limiter on.|${p==55?55:57}
- TYPE|COMPRESSOR,LIMITER|A compressor makes loud parts softer. A limiter does not let the sound pass a set level.|${p==55?55:57}
${comp(p==55?55:57,'|TYPE:COMPRESSOR')}
- LIMIT THRESHOLD|r:-40::0:1:dB|The level that the sound may not pass.|${p==55?56:57}|TYPE:LIMITER
- GEQ|${OO}|Turns the 15-band graphic equalizer on.|${p==55?56:57}
- ALL FLAT|EXEC|Puts all 15 bands at 0.0 dB.|${p==55?56:57}
${'25Hz,40Hz,63Hz,100Hz,160Hz,250Hz,400Hz,630Hz,1kHz,1.6kHz,2.5kHz,4kHz,6.3kHz,10kHz,16kHz'.split(',').map(f=>`- ${f}|r:-15::15:0.1:dB+|Makes the sound around ${f} louder or softer.|${p==55?56:57}`).join('\n')}`:''}
${aux?`
@ aout.${id}s|AUX ${aux} SEND|56|How much of every input goes to the AUX ${aux} bus.|AUX SEND LEVEL
${AIN.map(a=>`- ${a}|r:INF:INF~:10:0.1:dB|How much of ${a} goes to this bus.|56`).join('\n')}
@ aout.${id}p|AUX ${aux} SEND POINT|56|Which version of the sound goes to the AUX ${aux} bus. DRY: without effects. PRE FADER: with effects, not following the input volume. POST FADER: with effects, following the input volume.|AUX SEND POINT
${AIN.map(a=>`- ${a}|DRY,PRE FADER~,POST FADER|Which version of ${a} goes to this bus.|56`).join('\n')}`:''}`;
/* what a pad can do (page 60): category > function > values */
const S8=N(1,8,i=>'INPUT '+i),IN7=AIN,OB=['MAIN BUS','AUX 1 BUS','AUX 2 BUS'],X=['---'];
const PADF={'N/A':{'---':X},VIDEO:{'OUTPUT 3 ASSIGN':['PROGRAM','PREVIEW',...S8],'OUTPUT 4 ASSIGN':['PROGRAM','PREVIEW',...S8],'DSK SOURCE':[...N(1,5,i=>'HDMI IN '+i),'STILL 1','STILL 2',...S8]},
 AUDIO:{'INPUT MUTE':IN7,'OUTPUT MUTE':[...OB,'USB OUT'],'INPUT SOLO':IN7,'OUTPUT SOLO':OB,'HPF ON/OFF':IN7,'NOISE GATE':IN7,'INPUT COMPRESSOR':IN7,'INPUT EQUALIZER':IN7,'OUTPUT EQUALIZER':[...OB,'USB OUT'],'OUTPUT GEQ':OB,'AUTO MIXING ON/OFF':X,'OUTPUT COMP/LIMIT':OB},
 MEMORY:{'---':N(1,8,i=>'MEMORY '+i)},'AUTO SWITCHING':{'AUTO SWITCHING':X,'INPUT SCAN':['NORMAL','REVERSE']},
 'CAMERA CONTROL':{MODE:X,PAN:['LEFT','RIGHT'],TILT:['DOWN','UP'],ZOOM:['WIDE (FAST)','WIDE (SLOW)','TELE (SLOW)','TELE (FAST)'],FOCUS:['NEAR','FAR'],'AUTO FOCUS':X,'AUTO EXPOSURE':X,'PRESET RECALL':N(1,100,i=>'PRESET '+i),'CAMERA SELECT':N(1,5,i=>'CAMERA '+i)},
 SYSTEM:{'---':['PANEL OPERATION A/B','PANEL OPERATION PGM/PST']}};
const FAC={A:['VIDEO','OUTPUT 3 ASSIGN','INPUT '],B:['VIDEO','OUTPUT 4 ASSIGN','INPUT '],C:['MEMORY','---','MEMORY '],D:['CAMERA CONTROL','PRESET RECALL','PRESET ']};
const src=`
@ assign|VIDEO ASSIGN|49|Chooses what each PGM/A and PST/B button shows, and what goes to outputs 3 and 4.
${L(1,5,i=>`- INPUT ${i}|${J(1,5,j=>`HDMI IN ${j}${i==j?'*':''}`)},${ST}|The picture on the PGM/A and PST/B buttons ${i}.|49`)}
${[[6,'STILL 1'],[7,'STILL 2'],[8,'BLACK']].map(([i,v])=>`- INPUT ${i}|${d(ST,v)}|The picture on the PGM/A and PST/B buttons ${i}. Only a still picture, black or nothing.|49`).join('\n')}
- HDMI OUT 3|PROGRAM~,PREVIEW,${J(1,8,i=>'INPUT '+i)}|What OUTPUT 3 carries: the final output, the preview or one of the inputs.|49
- OUT 3 FADE TIME|${FR}|How long OUTPUT 3 takes to fade to another picture.|49
- HDMI OUT 4/USB OUT|PROGRAM,PREVIEW,${J(1,8,i=>'INPUT '+i+(i==4?'~':''))}|What OUTPUT 4 and the USB STREAM port carry.|49
- OUT 4 FADE TIME|${FR}|How long OUTPUT 4 and USB take to fade to another picture.|49
@ vin|VIDEO INPUT|50|Settings of the pictures that come in.
${L(1,5,i=>`- HDMI IN ${i}|>vin.${i}|Settings of the INPUT ${i} socket.|50`)}
${L(1,5,i=>`@ vin.${i}|HDMI IN ${i}|50|Settings of the picture on INPUT ${i}.|HDMI IN 1 to 5
- INPUT STATUS|>vin.${i}.s|Shows the format of the picture that comes in.|50
- DYNAMIC RANGE|AUTO~,SDR,HDR (PQ),HDR (HLG)|Normal (SDR) or high dynamic range (HDR). AUTO follows the source.|50
- EDID|${EDID}|What the switcher tells the connected device about the formats it accepts. INTERNAL offers them all.|50
- ZOOM|r:10:100~:1000:0.1:%|Size of the picture.|50
- SCALING TYPE|FULL~,LETTERBOX,CROP,DOT BY DOT,MANUAL|How the picture is made to fit. FULL fills the screen and changes the shape. LETTERBOX shows everything in its own shape. CROP fills the screen in its own shape. DOT BY DOT does not scale.|50
- MANUAL SIZE H|r:-19200::19200:10:|Your own width.|50|SCALING TYPE:MANUAL
- MANUAL SIZE V|r:-10800::10800:10:|Your own height.|50|SCALING TYPE:MANUAL
- POSITION H|r:-19200:0~:19200:10:|Moves the picture sideways.|50
- POSITION V|r:-10800:0~:10800:10:|Moves the picture up or down.|50
@ vin.${i}.s|HDMI IN ${i}|50|Shows the format of the picture that comes in.|INPUT STATUS
${['STATUS','H PIXELS','V PIXELS','FRAME RATE','SCAN TYPE','COLOR SPACE','BIT DEPTH','DYNAMIC RANGE','COLOR GAMUT','HDCP'].map((n,j)=>`- ${n}|INFO:|${['Whether a picture comes in.','Width of the picture.','Height of the picture.','Pictures per second.','Interlaced or progressive.','How the colours are sent.','Number of bits per colour.','Normal (SDR) or high dynamic range.','Range of colours.','Copy protection of the picture.'][j]}|50`).join('\n')}`)}
@ vout|VIDEO OUTPUT|50|Settings of the pictures that go out.
${L(1,5,i=>`- HDMI OUT ${i}|>vout.${i}|Settings of the OUTPUT ${i} socket.|50`)}
- USB OUT|>vout.u|Settings of the USB STREAM port.|50
${[1,2,5].map(i=>`@ vout.${i}|HDMI OUT ${i}|50|State of OUTPUT ${i}.|HDMI OUT 1, 2, 5
- OUTPUT STATUS|INFO:NOT CONNECTED|Shows what is connected and the format that goes out.|50`).join('\n')}
${[3,4].map(i=>`@ vout.${i}|HDMI OUT ${i}|50|Settings of OUTPUT ${i}.|HDMI OUT 3 and 4
- OUTPUT STATUS|INFO:NOT CONNECTED|Shows what is connected and the format that goes out.|50
- COLOR GAMUT|SYSTEM~,REC.709|Range of colours. SYSTEM follows the System menu.|50
- DYNAMIC RANGE|SYSTEM~,SDR|Normal (SDR), or the setting of the System menu.|50
- 1080p DOWN CONVERT|${OF}|Sends HD from this output while the switcher works in 4K. Does nothing when the system format is 1080p.|50`).join('\n')}
@ vout.u|USB OUT|50|State of the USB STREAM port. The picture format is chosen in the app on the computer.|USB OUT
- OUTPUT STATUS|INFO:NOT CONNECTED|Shows the connection. With HDCP on it shows HDCP MASKED and nothing goes out.|50
- CONNECTION RESET|EXEC|Connects the computer again when the picture is broken.|50
@ mix|MIX/WIPE|51|How one picture changes into the next.
- MIX|>mix.mix|Settings of the mix.|51
- WIPE|>mix.wipe|Settings of the wipe.|51
@ mix.mix|MIX|51|Settings of the mix.|MIX
- MIX TIME|r:0::4:0.1:sec|How long the mix takes.|51
@ mix.wipe|WIPE|51|Settings of the wipe.|WIPE
- WIPE TYPE|HORIZONTAL~,VERTICAL,UPPER LEFT,UPPER RIGHT,LOWER LEFT,LOWER RIGHT,H-CENTER,V-CENTER,BOX|Shape of the wipe.|51
- WIPE TIME|r:0:1~:4:0.1:sec|How long the wipe takes.|51
- WIPE DIRECTION|NORMAL~,REVERSE,ROUND TRIP|Direction of the wipe. With ROUND TRIP in the PGM/PST mode, the position of the fader decides it when you press AUTO.|51
@ pip|PinP&KEY/SPLIT|51|Inset picture, key and split screen.
- PinP&KEY|>pip.p|Settings of the inset picture and its key.|51
- SPLIT|>pip.s|Settings of the split screen.|52
@ pip.p|PinP&KEY|51|Settings of the inset picture and its key.|PinP&KEY
- TYPE|PinP~,LUMINANCE-WHITE KEY,LUMINANCE-BLACK KEY,CHROMA KEY|Only an inset, or an inset in which white, black or a colour becomes see-through.|51
- WINDOW: POSITION H|r:-50:-40~:50:0.1:%|Moves the inset sideways. Also with the CONTROL 1 knob.|51
- WINDOW: POSITION V|r:-50:-40~:50:0.1:%|Moves the inset up or down. Also with the CONTROL 2 knob.|51
- WINDOW: SIZE|r:0:35~:100:0.1:%|Size of the inset. Also with CONTROL 1, turned while pressed.|51
- WINDOW: CROPPING H|r:0:100~:100:0.1:%|Width of the inset.|51
- WINDOW: CROPPING V|r:0:100~:100:0.1:%|Height of the inset.|51
- WINDOW: BORDER COLOR|${COL}|Colour of the border around the inset.|51|TYPE:PinP
- WINDOW: EDIT|INFO:ENTER|Sets your own colour.|51|WINDOW: BORDER COLOR:CUSTOM
- WINDOW: BORDER WIDTH|r:0:3~:14:1:|Width of the border.|51|TYPE:PinP
- VIEW: POSITION H|${P1000}|Moves the video inside the inset sideways.|51
- VIEW: POSITION V|${P1000}|Moves the video inside the inset up or down.|51
- VIEW: ZOOM|r:100:100~:400:0.1:%|Makes the video inside the inset larger. Also with CONTROL 2, turned while pressed.|51
- KEY LEVEL|r:0::255:1:|How much of the picture becomes see-through.|52|TYPE:LUMINANCE-WHITE KEY,LUMINANCE-BLACK KEY,CHROMA KEY
- KEY GAIN|r:0::255:1:|How soft the edge is.|52|TYPE:LUMINANCE-WHITE KEY,LUMINANCE-BLACK KEY,CHROMA KEY
- CHROMA: COLOR|GREEN,BLUE|The colour that becomes see-through.|52|TYPE:CHROMA KEY
- CHROMA: HUE WIDTH|r:-30::30:1:|How wide the range of tints is.|52|TYPE:CHROMA KEY
- CHROMA: HUE FINE|r:0::360:1:|The tint in the middle of the range.|52|TYPE:CHROMA KEY
- CHROMA: SATURATION WIDTH|r:-128::127:1:|How wide the range of colour strengths is.|52|TYPE:CHROMA KEY
- CHROMA: SATURATION FINE|r:0::255:1:|The colour strength in the middle of the range.|52|TYPE:CHROMA KEY
- CHROMA: VALUE WIDTH|r:-128::127:1:|How wide the range of brightness is.|52|TYPE:CHROMA KEY
- CHROMA: VALUE FINE|r:0::255:1:|The brightness in the middle of the range.|52|TYPE:CHROMA KEY
@ pip.s|SPLIT|52|Settings of the split screen.|SPLIT
- SPLIT TYPE|SPLIT V~,SPLIT H|SPLIT V: left and right. SPLIT H: above and below. The PGM/A picture is left or above.|52
- PGM/A-CENTER|${P1000}|Moves the PGM/A picture inside its part. Also with CONTROL 1.|52
- PST/B-CENTER|${P1000}|Moves the PST/B picture inside its part. Also with CONTROL 2.|52
- CENTER POSITION|${P1000}|This line stands in the picture on page 23, but the menu list does not explain it. Page 23 says that a CONTROL knob, turned while pressed, moves the border.|52
- BORDER COLOR|${COL}|Colour of the line between the pictures.|52
- EDIT|INFO:ENTER|Sets your own colour.|52|BORDER COLOR:CUSTOM
- BORDER WIDTH|r:0:3~:14:1:|Width of the line between the pictures.|52
@ dsk|DSK|53|Title or logo in front of everything else.
- DSK SOURCE|${J(1,5,i=>'HDMI '+i)},STILL 1~,STILL 2,${J(1,8,i=>'INPUT '+i)}|The title or picture that is laid over the video.|53
- TIME|r:0:1~:4:0.1:sec|How long the title takes to fade in and out.|53
- DSK TYPE|LUMINANCE-WHITE,LUMINANCE-BLACK~|Makes the white or the black part of the title see-through.|53
- DSK LEVEL|r:0:60~:255:1:|How much of the title becomes see-through. Also with the LEVEL knob.|53
- DSK GAIN|r:0:0~:255:1:|How soft the edge is. Also with the GAIN knob.|53
- MIX LEVEL|r:0:255~:255:1:|How solid the whole title is.|53
@ roi|ROI|53|Takes up to four framings out of the picture on INPUT 1.
- MODE|${OF}|Turns the framings on. The buttons then show ROI 1 to 4 and HDMI IN 2 to 5.|53
${L(1,4,i=>`- ROI ${i}: ZOOM|r:100:100~:400:0.1:%|Size of framing ${i}. 100% is the whole picture.|53
- ROI ${i}: POSITION H|r:-1920:0~:1920:10:|Moves framing ${i} sideways.|53
- ROI ${i}: POSITION V|r:-1080:0~:1080:10:|Moves framing ${i} up or down.|53`)}
@ knob|AUDIO KNOB ASSIGN|53|Chooses what the three AUDIO knobs control.
- INPUT KNOB AUDIO IN|AUDIO IN~,USB IN,${J(1,5,i=>'HDMI '+i)}|The sound that the AUDIO IN knob controls.|53
- OUTPUT KNOB USB OUT|MAIN BUS,AUX 1 BUS,AUX 2 BUS,USB OUT~|The sound that the USB OUT knob controls.|53
- OUTPUT KNOB MAIN|MAIN BUS~,AUX 1 BUS,AUX 2 BUS,USB OUT|The sound that the MAIN knob controls.|53
@ ain|AUDIO INPUT|54|Settings of every sound input.
${AIN.map((a,i)=>`- ${a}|>ain.${AK[i]}|Sound of ${i?i==1?'the USB STREAM port':'the INPUT '+(i-1)+' socket':'the AUDIO IN L and R sockets'}.|54`).join('\n')}
${AIN.map((a,i)=>`@ ain.${AK[i]}|${a}|54|Sound of ${a}.|AUDIO IN, USB IN, HDMI IN 1 to 5
- DIGITAL GAIN|r:-42:0~:42:0.1:dB|Sensitivity of the input. Use it to bring a weak or strong source to a normal level.|54
- INPUT LEVEL|${LV}|Volume of this input.|54
- INPUT MUTE|${OF}|Silences this input for the moment.|54
- MONO|OFF~,L ONLY,R ONLY,LR MIX|Makes mono of stereo: only left, only right, or both mixed.|54
- SOLO|${OF}|Lets you hear only this one in the headphones.|54
- DELAY|${DL}|Makes the sound later, to match the picture.|54
- MAIN BUS: SEND|${OO}|Sends this sound to the main mix.|54
- AUX 1 BUS: SEND LEVEL|r:INF:INF~:10:0.1:dB|How much of this sound goes to the AUX 1 bus.|54
- AUX 1 BUS: SEND POINT|DRY,PRE FADER~,POST FADER|DRY: without effects. PRE FADER: with effects, not following the volume. POST FADER: with effects, following the volume.|54
- AUX 2 BUS: SEND LEVEL|r:INF:INF~:10:0.1:dB|How much of this sound goes to the AUX 2 bus.|54
- AUX 2 BUS: SEND POINT|DRY,PRE FADER~,POST FADER|DRY: without effects. PRE FADER: with effects, not following the volume. POST FADER: with effects, following the volume.|54
- HIGH PASS FILTER|${OF}|Removes low rumble.|54
- FREQUENCY|f:20::1000|Sounds lower than this are removed.|54|HIGH PASS FILTER:ON
- NOISE GATE|${OF}|Silences the input when it is softer than a set level, to remove hiss in pauses.|54
- GATE THRESHOLD|r:-80:-48~:0:1:dB|Sound softer than this is silenced.|54
- GATE RELEASE|r:30:500~:5000:10:msec|How long it takes to become silent.|54
- COMPRESSOR|${OF}|Makes loud parts softer, so that the volume is more even.|54
${comp(54)}
${eq(54,55)}`).join('\n')}
@ aout|AUDIO OUTPUT|55|Settings of every sound output.
- OUTPUT ASSIGN|>aout.x|Chooses which mix goes to which output.|55
- MAIN BUS|>aout.m|The main mix.|55
- AUX 1 BUS|>aout.1|The first extra mix.|56
- AUX 2 BUS|>aout.2|The second extra mix.|56
- PHONES OUT/MONITOR|>aout.ph|Volume of the headphones and the monitor mix.|57
- USB OUT|>aout.usb|Sound to the computer.|57
@ aout.x|OUTPUT ASSIGN|55|Chooses which mix goes to which output. MAIN BUS is the main mix. AUX 1 and 2 hold only what you send there. MONITOR BUS is what you hear in the headphones.|OUTPUT ASSIGN
- AUDIO OUT|${BM}|The mix on the AUDIO OUT sockets.|55
- PHONES OUT/MONITOR|${BUS}|The mix in the headphones.|55
- USB OUT|${BM}|The mix that goes to the computer.|55
${L(1,5,i=>`- HDMI OUT ${i}|${BM}|The mix on OUTPUT ${i}.|55`)}
${bus('m','MAIN BUS',55)}
${bus('1','AUX 1 BUS',56,1)}
${bus('2','AUX 2 BUS',56,2)}
@ aout.ph|PHONES OUT/MONITOR|57|Volume of the headphones and the monitor mix.|PHONES OUT/MONITOR
- PHONES LEVEL|r:INF::10:0.1:dB|Volume of the headphones.|57
- MONITOR LEVEL|r:INF::10:0.1:dB|Volume of the monitor mix.|57
${bus('usb','USB OUT',57,0,0)}
@ follow|AUDIO FOLLOW|58|Lets the sound follow the picture: an input is only heard while its picture is chosen.
- ALL AUDIO FOLLOW|${OF}|Turns it on or off for all inputs at once.|58
${L(1,5,i=>`- HDMI IN ${i}|${OF}|ON: this sound is only heard while its picture is chosen.|58`)}
- AUDIO IN|OFF~,${J(1,5,i=>'HDMI '+i)},STILL 1,STILL 2,${J(1,8,i=>'INPUT '+i)}|The picture that the AUDIO IN sound follows. OFF: always heard.|58
- USB IN|OFF~,${J(1,5,i=>'HDMI '+i)},STILL 1,STILL 2,${J(1,8,i=>'INPUT '+i)}|The picture that the USB sound follows. OFF: always heard.|58
- DSK FOLLOW|${ON}|ON: the sound of the DSK source is only heard while the title is on air.|58
@ auto|AUDIO AUTO MIXING|58|Lets the switcher balance the volumes by itself, for example for several microphones.
- AUDIO AUTO MIXING|${OF}|Turns automatic mixing on.|58
${AIN.map(a=>`- ${a}|DISABLE~,ENABLE|Lets automatic mixing control ${a}.|58
- ${a}: WEIGHT|r:0:100~:100:1:%|How important ${a} is. Higher is louder. At 0 it is silent.|58`).join('\n')}
@ still|STILL IMAGE|58|Loads and deletes the two still pictures.
- LOAD FROM STORAGE|STILL 1,STILL 2~|Loads a picture from a USB flash drive into this memory: a BMP file, 24-bit. A star marks a memory that holds a picture. The menu list calls this line LOAD STILL IMAGE.|58
- CAPTURE SAVE|DISABLE,ENABLE~|Whether a captured still is kept in the switcher.|58
- DELETE STILL IMAGE|PICK:ALL,STILL 1~,STILL 2|Deletes a still picture. A star marks a memory that holds a picture.|58
@ mem|MEMORY|59|Saves all settings in eight memories.
- LOAD|PICK:${MEMS}|Brings back the settings of a memory.|59
- SAVE|PICK:${MEMS}|Saves the present settings in a memory.|59
- INITIALIZE|PICK:ALL,${MEMS}|Clears a memory.|59
- NAME EDIT|EDIT:${MEMS}|Gives a memory a name of up to 8 characters.|59
- START UP|LAST MEMORY*,${MEMS}|What the switcher loads when you turn it on. LAST MEMORY: as it was before you turned it off.|59
- PRIORITY|MEMORY~,PANEL|What wins at the start: the memory, or the real position of the controls.|59
- MEMORY PROTECT|${OF}|Prevents saving and clearing of memories. A factory reset still erases them.|59
- LOAD FROM STORAGE|INFO:ENTER|Loads all eight memories from a file on a USB flash drive.|59
- SAVE TO STORAGE|INFO:ENTER|Saves all eight memories in one file on a USB flash drive.|59
${[['VIDEO ASSIGN','the VIDEO ASSIGN menu'],['VIDEO INPUT','the VIDEO INPUT menu'],['VIDEO OUTPUT','the VIDEO OUTPUT menu'],['TRANSITION TYPE','the TRANSITION button'],['MIX/WIPE','the MIX/WIPE menu'],['PinP&KEY','the PinP & KEY button'],['SPLIT','the SPLIT button'],['DSK','the DSK menu'],['PGM/A, PST/B','the chosen pictures'],['VIDEO FADER',''],['AUDIO KNOB ASSIGN','the AUDIO KNOB ASSIGN menu'],['AUDIO INPUT','the AUDIO INPUT menu'],['AUDIO OUTPUT','the AUDIO OUTPUT menu'],['AUDIO FOLLOW','the AUDIO FOLLOW menu'],['AUDIO AUTO MIXING','the AUDIO AUTO MIXING menu'],['ROI MODE','the state of the ROI mode'],['ROI SETTINGS','the ROI menu']].map(([n,w])=>`- LOAD PARAMETER: ${n}|${w?OO:'INITIALIZE,ON'}|${w?`Whether a recall also brings back ${w}.`:'INITIALIZE: on a recall the fader counts as fully up or down.'}|59`).join('\n')}
@ pads|ASSIGNABLE PADS|60|Gives each of the eight pads a job, in four banks.
${['A','B','C','D'].flatMap(b=>N(1,8,i=>`- PAD ${b}-${i}|>pads.${b}${i}|The job of pad ${i} in bank ${b}.|60`)).join('\n')}
${['A','B','C','D'].flatMap(b=>N(1,8,i=>`@ pads.${b}${i}|PAD ${b}-${i}|60|The job of pad ${i} in bank ${b}.|PAD A-1 to D-8
- CATEGORY|${d(Object.keys(PADF).join(','),FAC[b][0])}|The kind of job.|60
- FUNCTION|${d([...new Set(Object.values(PADF).flatMap(o=>Object.keys(o)))].join(','),FAC[b][1])}|What the pad does. The choices depend on CATEGORY.|60
- VALUE|${d([...new Set(Object.values(PADF).flatMap(o=>Object.values(o).flat()))].join(','),FAC[b][2]+i)}|On what it works. The choices depend on FUNCTION.|60
- COPY|INFO:ENTER|Copies this job to another pad.|60
- SWAP|INFO:ENTER|Swaps this job with another pad.|60`)).join('\n')}
@ fill|Roland FILL+KEY|61|Takes titles from the Roland Graphics Presenter app, over one HDMI cable on INPUT 5.
- MODE|${OF}|Turns this mode on. PinP and split are then not available. Turn DSK off before you turn it off again.|61
@ scan|AUTO SWITCHING|61|Switches between the inputs by itself.
- AUTO SWITCHING|${OF}|Turns automatic switching on. Inputs without a picture are skipped.|61
- SCAN SEQUENCE|NORMAL~,REVERSE,RANDOM|The order: 1 to 8, 8 to 1, or random.|61
- SCAN TRANSITION TIME|r:0:1~:4:0.1:sec|How long each change takes.|61
${L(1,8,i=>`- INPUT ${i} TIME|r:0:5~:120:1:sec|How long input ${i} stays on. OFF skips it.|61`)}
@ net|NETWORK|61|Settings of the LAN CONTROL port.
- LAN SETUP|>net.lan|The network address.|61
- USER NAME|INFO:|Shows the user name that you need to connect.|61
- NETWORK PASSWORD|INFO:ENTER|Sets the password of eight characters that a computer or iPad needs to connect.|61
- NETWORK STATUS|>net.st|Shows the connection and the addresses.|61
@ net.lan|LAN SETUP|61|The network address.|LAN SETUP
- CONFIGURE|MANUAL,USING DHCP|USING DHCP gets the address from the network. MANUAL lets you type it.|61
- IP ADDRESS|INFO:---.---.---.---|The network address.|61|CONFIGURE:MANUAL
- SUBNET MASK|INFO:---.---.---.---|The subnet mask.|61|CONFIGURE:MANUAL
- DEFAULT GATEWAY|INFO:---.---.---.---|The address of the router.|61|CONFIGURE:MANUAL
@ net.st|NETWORK STATUS|61|Shows the connection and the addresses. Type the IP address in a browser for the smart tally.|NETWORK STATUS
${[['STATUS','Whether there is a connection.'],['IP ADDRESS','The network address.'],['SUBNET MASK','The subnet mask.'],['DEFAULT GATEWAY','The address of the router.'],['MAC ADDRESS','The fixed hardware address.']].map(([n,w])=>`- ${n}|INFO:|${w}|61`).join('\n')}
@ cam|CAMERA CONTROL|62|Controls up to five cameras over the network.
- CAMERA ID|${J(1,5,i=>'CAMERA '+i+(i==1?'~':''))}|The camera that you control.|62
- PROTOCOL|N/A,JVC~,Panasonic,Canon PTZ,VISCA over IP,PTZOptics,Avonic|The make or control language of the camera.|62
- IP ADDRESS|INFO:192.168.  0.101|Network address of the camera.|62
- PORT|INFO:80|Network port of the camera. You can change it for PTZOptics and Avonic.|62
- LOGIN NAME|INFO:ENTER|User name of a JVC camera.|62|PROTOCOL:JVC
- PASSWORD|INFO:ENTER|Password of a JVC camera.|62|PROTOCOL:JVC
- CAMERA PRESET RECALL|${J(1,100,i=>'PRESET '+i+(i==1?'~':''))}|Moves the camera to a saved position.|62
- ALL CAMERAS RECALL|${OF}|ON: all cameras go to their preset with this number.|62
- CAMERA PRESET STORE|${J(1,100,i=>'PRESET '+i+(i==1?'~':''))}|Saves the position in the camera itself.|62
- PAN|LEFT,RIGHT~|Turns the camera while you hold VALUE.|62
- TILT|DOWN,UP~|Tilts the camera while you hold VALUE.|62
- SPEED|r:1:12~:24:1:|How fast the camera moves.|62
- ZOOM|WIDE(FAST),WIDE(SLOW),TELE(SLOW)~,TELE(FAST)|Zooms while you hold VALUE.|62
- FOCUS|NEAR,FAR|Moves the focus while you hold VALUE.|62|AUTO FOCUS:OFF
- AUTO FOCUS|${ON}|Lets the camera focus by itself.|62
- AUTO EXPOSURE|${OF}|Lets the camera set its own brightness.|62
- TALLY CH|${J(1,5,i=>'HDMI '+i+(i==1?'~':''))}|The input that the camera is connected to, so that its tally light works.|62
@ usb|USB FLASH DRIVE|62|Saves and loads all settings with a USB flash drive.
- RESTORE ALL SETTINGS|INFO:ENTER|Loads all settings from a file. The present settings are lost.|62
- BACKUP ALL SETTINGS|INFO:ENTER|Saves all settings in a file. Not saved: still pictures, test pattern and test tone.|62
- FORMAT|EXEC|Prepares a USB flash drive for use. Everything on it is erased.|62
@ sys|SYSTEM|63|Settings of the switcher itself.
- HDCP|${OF}|Lets copy-protected pictures in. With ON nothing goes out over USB.|63
- SYSTEM FORMAT|>sys.f|Format in which the switcher works.|63
- PANEL OPERATION|A/B,PGM/PST*|PGM/PST: PGM is always on the output and PST comes next. A/B: the fader decides which row is on the output.|63
- CUT SW ASSIGN|▲AUTO TAKE,▲AUTO TAKE▼,▲CUT,▲CUT▼~|What the CUT button does in the A/B mode.|63|PANEL OPERATION:A/B
- AUTO SW ASSIGN|AUTO TAKE▼,▲AUTO TAKE▼~,CUT▼,▲CUT▼|What the AUTO button does in the A/B mode.|63|PANEL OPERATION:A/B
- AUDIO KNOB MODE|CATCH,DIRECT~|DIRECT: a knob sets its value at once. CATCH: a knob only works after it has passed the present value.|63
- PANEL LOCK|>sys.l|Chooses which controls are locked.|63
- OUTPUT FADE: TIME|r:0::4:0.1:sec|How long the OUTPUT FADE button takes.|64
- OUTPUT FADE: AUDIO FADE|ENABLE*,DISABLE|Whether the sound fades with the picture.|64
- LED DIMMER|r:1::8:1:|Brightness of the lit buttons.|64
- MENU POSITION|LEFT,RIGHT|Where the menu appears on the monitor.|64
- TALLY FRAME|${OO}|Shows the red and green frames on the multi-view.|64
- PREVIEW LABEL|${OO}|Shows the names on the multi-view.|64
- LABEL EDIT|INFO:ENTER|Changes a name on the multi-view.|64
- LABEL SIZE|SMALL,NORMAL|Size of the names on the multi-view.|64
- MULTI-VIEW LAYOUT|PVW/PGM,PGM/PVW|Which large picture is on the left: the preview or the final output.|64
- TEST PATTERN|OFF~,COLOR BARS|Shows colour bars, to adjust a display.|64
- TEST TONE: LEVEL|OFF~,-20dB,-10dB,0dB|Gives a test tone, to adjust the volume of other equipment.|64
- TEST TONE: FREQUENCY L|500Hz,1kHz~,2kHz|Pitch of the tone on the left.|64
- TEST TONE: FREQUENCY R|500Hz,1kHz~,2kHz|Pitch of the tone on the right.|64
- VIDEO FADER CALIBRATE|INFO:ENTER|Teaches the switcher the ends of the fader. Follow the text on the monitor.|64
- FACTORY RESET|EXEC|Puts everything back as it left the factory. Memories and still pictures are lost.|64
- VERSION|INFO:|Shows the version of the built-in software.|64
@ sys.f|OUTPUT FORMAT|63|Format in which the switcher works. It decides the format of the outputs.|SYSTEM FORMAT
- SYSTEM FORMAT|2160p~,1080p|4K or HD.|63
- FRAME RATE|60Hz,59.94Hz~,50Hz,30Hz,29.97Hz,25Hz,24Hz,23.98Hz|Pictures per second.|63
- COLOR GAMUT|REC.709~,REC.2020|Range of colours.|63
- DYNAMIC RANGE|SDR~,HDR PQ,HDR HLG|Normal (SDR) or high dynamic range.|63
@ sys.l|PANEL LOCK|63|Chooses which controls are locked. A locked control does nothing; the MENU button blinks when you touch it.|PANEL LOCK
${[['ALL','Everything.',1],['PGM/A ALL','All PGM/A buttons.',1],...N(1,8,i=>[`PGM/A ${i} BUTTON`,`PGM/A button ${i}.`,1]),['PST/B ALL','All PST/B buttons.'],...N(1,8,i=>[`PST/B ${i} BUTTON`,`PST/B button ${i}.`]),['TRANSITION BUTTON','The TRANSITION button.'],['CUT BUTTON','The CUT button.'],['AUTO BUTTON','The AUTO button.'],['VIDEO FADER','The fader.'],['ASSIGNABLE PADS ALL','All pads.'],['ASSIGNABLE PAD BUTTON','The pads 1 to 8.'],['BANK A–D BUTTON','The SELECT button.'],['PinP&KEY SPLIT ALL','The PinP & KEY and SPLIT buttons.'],['PinP&KEY BUTTON','The PinP & KEY button.'],['SPLIT BUTTON','The SPLIT button.'],['CONTROL 1 KNOB','The CONTROL 1 knob.'],['CONTROL 2 KNOB','The CONTROL 2 knob.'],['DSK ALL','Everything in the DSK block.'],['LEVEL KNOB','The LEVEL knob.'],['GAIN KNOB','The GAIN knob.'],['PVW BUTTON','The PVW button.'],['PGM BUTTON','The PGM button of the DSK.'],['AUDIO MIXER ALL','All AUDIO knobs.'],['AUDIO IN KNOB','The AUDIO IN knob.'],['USB OUT KNOB','The USB OUT knob.'],['MAIN KNOB','The MAIN knob.'],['CAPTURE IMAGE BUTTON','The CAPTURE IMAGE button.'],['OUTPUT FADE BUTTON','The OUTPUT FADE button.']].map(([n,w,y])=>`- ${n}|${y?OF:OO}|${w}|63`).join('\n')}`;
const pages={};let c;const mk=x=>x.replace(/[*~]$/,'');
for(const l of src.split('\n')){if(!l.trim())continue;const f=l.slice(2).split('|');
 if(l[0]=='@'){if(pages[f[0]])throw Error('twice '+f[0]);c=pages[f[0]]={id:f[0],n:f[1],p:+f[2],what:f[3],at:f[4]||'',items:[]};continue}
 const o={n:f[0],what:f[2],p:+f[3]};let r=f[1];if(!r||!(o.p>48&&o.p<65)||!o.what||f.length>5)throw Error('menu line '+l);
 if(f[4]){const i=f[4].lastIndexOf(':');o.when=[f[4].slice(0,i),f[4].slice(i+1).split(',')]}
 const st=x=>{if(x=='')return;const v=/^INF/.test(x)?-80.1:parseFloat(x);if(x.endsWith('*'))o.def=v;else o.pic=v};
 if(r[0]=='>'){o.t='enter';o.to=r.slice(1)}else if(r=='EXEC')o.t='exec';else if(r.startsWith('INFO:')){o.t='info';o.v=r.slice(5)}
 else if(r.startsWith('r:')){const q=r.split(':');Object.assign(o,{t:'range',inf:q[1]=='INF',min:q[1]=='INF'?-80.1:+q[1],max:+q[3],step:+q[4],u:q.slice(5).join(':')});st(q[2])}
 else if(r.startsWith('f:')){const q=r.split(':');Object.assign(o,{t:'range',hz:1,min:+q[1],max:+q[3],u:'Hz'});st(q[2])}
 else{const m=/^(PICK|EDIT):/.exec(r);if(m){o.do=m[1];r=r.slice(5)}const a=r.split(','),i=a.findIndex(x=>/[*~]$/.test(x));o.t='opt';o.o=a.map(mk);if(i>=0)o[a[i].endsWith('*')?'def':'pic']=o.o[i];if(m&&i<0)o.pic='MEMORY 1'}
 if(c.items.some(x=>x.n==o.n))throw Error('twice: '+c.id+' '+l);c.items.push(o)}
for(const q of Object.values(pages))for(const o of q.items){if(o.t=='enter'&&!pages[o.to])throw Error('no page '+o.to);if(o.when&&!q.items.some(x=>x.n==o.when[0]&&o.when[1].every(v=>x.o.includes(v))))throw Error('when '+q.id+' '+o.n)}
const cats=['assign','vin','vout','mix','pip','dsk','roi','knob','ain','aout','follow','auto','still','mem','pads','fill','scan','net','cam','usb','sys'];
/* values as the pictures write them: 100.0%, 1.0sec, 0.0dB, -48dB, 10.0kHz */
const fmt=(o,v)=>{if(v==null)return '';if(o.t!='range')return v;if(o.inf&&v<=-80.05)return '-INFdB';if(o.hz)return v>=1000?(v/1000).toPrecision(3)+'kHz':v.toPrecision(3)+'Hz';if(/ TIME$/.test(o.n)&&/^INPUT/.test(o.n)&&!v)return 'OFF';const s=o.u.endsWith('+')&&v>0?'+':'';return s+(o.step<1?v.toFixed(1):String(v))+o.u.replace('+','')};
const start=o=>o.def!=null?` Default: ${fmt(o,o.def)}.`:o.pic!=null?` The manual prints no default; its picture shows ${fmt(o,o.pic)}.`:' The manual prints no default.';
window.V14MENU={pages,cats,fmt,PADF,FAC,opts:o=>o.t=='opt'?(o.o.length>16?o.o.slice(0,3).join(', ')+' … '+o.o.at(-1):o.o.join(', '))+'.'+start(o):o.t=='range'?`${fmt(o,o.min)} to ${fmt(o,o.max)}.`+start(o):o.t=='exec'?'Press VALUE to run it':''};
}

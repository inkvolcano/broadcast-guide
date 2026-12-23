/* Roland V-160HD menu, from the Reference Manual (pages 88 to 126). Used by the guide and by the practice panel.
   = number|CATEGORY|page|what       > SUBMENU name(s), split by ;|page
   - NAME|values|what|page|only when ITEM=a,b (! = asks before it runs)     + NAME... belongs to the ENTER item above it
   values: a,b*,c (* = default)   r:min:default:max:step:unit (min INF = silent)   ENTER   EXEC   INFO:text */
{
const N=(a,b,f)=>Array.from({length:b-a+1},(_,i)=>f(a+i)),L=(a,b,f)=>N(a,b,f).join('\n'),J=(a,b,f)=>N(a,b,f).join(',');
const d=(s,v)=>s.split(',').map(x=>x==v?x+'*':x).join(',');
const C8='WHITE,YELLOW,CYAN,GREEN,MAGENTA,RED,BLUE,BLACK,CUSTOM',HS=J(1,8,i=>'HDMI '+i)+','+J(1,8,i=>'SDI '+i),ST=J(1,16,i=>'STILL '+i),ALL=HS+','+ST,INP=J(1,20,i=>'INPUT '+i),SRC=ALL+','+INP;
const AIN='AUDIO IN 1,AUDIO IN 2,AUDIO IN 3/4,USB IN,Bluetooth IN',AI=AIN.split(','),HSI=[...N(1,8,i=>'HDMI IN '+i),...N(1,8,i=>'SDI IN '+i)];
const RAT='1.00:1,1.12:1,1.25:1,1.40:1,1.60:1,1.80:1,2.00:1,2.50:1,3.20:1,4.00:1,5.60:1,8.00:1,16.0:1,INF:1',DLY='r:0:0:500:.1:msec',SEC='OFF,'+J(1,120,i=>i+'sec').replace('5sec,6','5sec*,6');
const MEM=J(1,30,i=>`${i}: MEMORY${i}`),MEM1=MEM.replace('MEMORY1,','MEMORY1*,'),MAC='1: DEMO 1,'+J(2,100,i=>`${i}: MACRO${i}`),MAC1=MAC.replace('DEMO 1,','DEMO 1*,');
const BUS='PROGRAM,SUB PROGRAM,PREVIEW,AUX 1,AUX 2,AUX 3,DSK 1 SOURCE,DSK 2 SOURCE,MULTI-VIEW,16 INPUT-VIEW,16 STILL-VIEW',OFFON='OFF*,ON',ONOFF='OFF,ON*';
const EDIT=(n,w,p)=>`- ${n}: EDIT|---*|Your own colour, when the colour above is set to CUSTOM. The manual does not describe the values.|${p}`+(w?'|'+w:'');
const PIC3=(p,a,b)=>`- BRIGHTNESS|r:${a}:0:${b}:1:|Brightness.|${p}
- CONTRAST|r:${a}:0:${b}:1:|Contrast.|${p}
- SATURATION|r:${a}:0:${b}:1:|Strength of the colours.|${p}`,RGB=p=>`- RED|r:-64:0:63:1:|Red level.|${p}
- GREEN|r:-64:0:63:1:|Green level.|${p}
- BLUE|r:-64:0:63:1:|Blue level.|${p}`;
const CHR=(p,w)=>`
- CHROMA: COLOR|GREEN,BLUE*|The colour to remove. For any other colour, use the sampling marker below.|${p}|${w}
- CHROMA: HUE WIDTH|r:-30:0:30:1:|How wide a range of hues is removed.|${p}|${w}
- CHROMA: HUE FINE|r:0:240:360:1:|Moves the centre of that hue range.|${p}|${w}
- CHROMA: SATURATION WIDTH|r:-128:0:127:1:|How wide a range of saturation is removed.|${p}|${w}
- CHROMA: SATURATION FINE|r:0:0:255:1:|Moves the centre of the saturation range.|${p}|${w}
- CHROMA: VALUE WIDTH|r:-128:0:127:1:|How wide a range of brightness is removed.|${p}|${w}
- CHROMA: VALUE FINE|r:0:0:255:1:|Moves the centre of the brightness range.|${p}|${w}
- CHROMA: DESPILL|${OFFON}|Removes the spill of the key colour from the picture.|${p}|${w}
- CHROMA: SAMPLING MARKER|${OFFON}|Shows a marker on the picture, so you can point at the colour to remove. It goes off by itself after sampling.|${p}|${w}
- CHROMA: MARKER POSITION H|r:-50:0:50:1:%|Moves the marker sideways. Needs SAMPLING MARKER on.|${p}|${w}
- CHROMA: MARKER POSITION V|r:-50:0:50:1:%|Moves the marker up or down. Needs SAMPLING MARKER on.|${p}|${w}
- CHROMA: SAMPLING EXECUTE|EXEC|Reads the colour under the marker and sets hue and saturation for you. Needs SAMPLING MARKER on.|${p}|${w}`;
const EQ=p=>`
- EQUALIZER|${OFFON}|Turns the three-band tone control on.|${p}
- Hi GAIN|r:-15:0:15:.1:dB|More or less of the high band.|${p}
- Hi FREQUENCY|r:1000:10000:20000:100:Hz|Centre of the high band.|${p}
- Mid GAIN|r:-15:0:15:.1:dB|More or less of the middle band.|${p}
- Mid FREQUENCY|r:20:2000:20000:20:Hz|Centre of the middle band.|${p}
- Mid Q|r:.5:1:16:.1:|Width of the middle band.|${p}
- Lo GAIN|r:-12:0:12:.1:dB|More or less of the low band.|${p}
- Lo FREQUENCY|r:20:100:2000:10:Hz|Centre of the low band.|${p}`;
const PRE=(p)=>`- EFFECT PRESET|DEFAULT*,MEETING,INTERVIEW,AMBIENT MIC,WINDY FIELD|Ready-made settings of filter, compressor and equalizer. Choosing one overwrites those settings.|${p}
- DELAY|${DLY}|Delays the sound.|${p}
- REVERB SEND|r:0:0:127:1:|How much of this input goes to the reverb.|${p}`;
const SEND=(p,m)=>`
- MASTER OUTPUT: SEND|${ONOFF}|Sends this input to the master mix.|${p}
${L(1,3,i=>`- AUX ${i}: SEND LEVEL|r:INF:INF:10:.1:dB|How much of this input goes to AUX ${i}.${m?' Works when AUX SEND VIDEO of that bus is set to MANUAL.':''}|${p}
- AUX ${i}: SEND POINT|DRY,PRE FADER*,POST FADER|DRY is the untouched sound. PRE FADER has the effects but ignores INPUT LEVEL. POST FADER follows INPUT LEVEL.|${p}`)}`;
const FX=(p,q)=>`
- HIGH PASS FILTER 80Hz|${OFFON}|Cuts off low sound below 80 Hz.|${p}${q?`
- ECHO CANCELLER|${OFFON}|Suppresses the echo that can come up in web conferences with a loudspeaker and microphone.|${p}
- ECHO CANCELLER: DEPTH|r:1:5:10:1:|Strength of the echo canceller.|${p}
- ANTI-FEEDBACK|${OFFON}|Suppresses audio feedback.|${p}`:''}
- NOISE GATE|${OFFON}|Removes sound below the threshold, such as hiss in the pauses.|${p}
- NOISE GATE: THRESHOLD|r:-80:-48:0:1:dB|Sound below this level is removed.|${p}
- NOISE GATE: RELEASE|r:30:500:5000:10:msec|How long the sound takes to die away.|${p}${q?`
- DE-ESSER|${OFFON}|Softens sharp "s" sounds.|${p}
- DE-ESSER: SENS|r:0:80:100:1:|How easily those sounds are detected.|${p}
- DE-ESSER: DEPTH|r:0:64:100:1:|How strongly they are reduced.|${p}`:''}
- COMPRESSOR|${OFFON}|Makes the difference between loud and soft smaller.|${q||p}
- COMPRESSOR: THRESHOLD|r:-50:-8:0:1:dB|Sound above this level is compressed.|${q||p}
- COMPRESSOR: RATIO|${d(RAT,'2.50:1')}|How strongly it is compressed. 1.00:1 does nothing.|${q||p}
- COMPRESSOR: ATTACK|r:0:30:100:.1:msec|Time before the compression starts.|${q||p}
- COMPRESSOR: RELEASE|r:30:250:5000:10:msec|Time before the compression stops again.|${q||p}
- COMPRESSOR: MAKEUP GAIN|r:-40:0:40:1:dB|Final volume after the compressor.|${q||p}${EQ(q||p)}${q?`
- VOICE CHANGER|${OFFON}|Changes the pitch or character of a voice.|${q}
- VOICE CHANGER: PITCH|r:-12:12:12:1:+|Pitch in semitones. 0 is the original.|${q}
- VOICE CHANGER: FORMANT|r:-10:4:10:1:+|Lower sounds more masculine, higher more feminine. 0 is the original.|${q}
- VOICE CHANGER: ROBOT|${OFFON}|Holds the voice at one pitch, like a robot.|${q}
- VOICE CHANGER: MIX|r:0:100:100:1:|0 is the untouched voice, 100 only the changed voice.|${q}`:''}`;
const COMIN=(p,lv)=>`- DIGITAL GAIN|r:-42:0:42:.1:dB|Sensitivity after conversion to digital.|${p}
- INPUT LEVEL|r:INF:${lv}:10:.1:dB|Volume of this input.|${p}
- INPUT MUTE|${OFFON}|Silences this input for now.|${p}
- MONO|OFF*,L ONLY,R ONLY,LR MIX|Sends the left channel, the right channel or a mix of both to both sides.|${p}
- SOLO|${OFFON}|Lets you hear only this input on the headphones. The other outputs do not change.|${p}
${PRE(p)}`;
const FN='N/A,PGM CH SELECT,PST CH SELECT,AUX 1-3 CH SELECT,INPUT 1-20 ASSIGN,STILL OUTPUT,PinP & KEY 1-4 SOURCE,DSK 1-2 SOURCE,SW CONTROL,TAKE,AUDIO INPUT MUTE,AUDIO OUTPUT MUTE,AUDIO INPUT SOLO,AUDIO OUTPUT SOLO,VOICE CHANGER SW,REVERB (MOMENTARY),REVERB (ALTERNATE),OUTPUT FADE,LOAD MEMORY,INPUT SCAN,MEMORY SCAN,PinP & KEY 1-4 SCAN,DSK 1-2 SCAN,MACRO EXECUTE,SEQUENCER,GPO (ONE SHOT),GPO (ALTERNATE),CAMERA CONTROL,GRAPHICS PRESENTER,VC-100UHD CONTROL,Yamaha MIXER CONTROL';
const UF='N/A,FREEZE,AUTO SWITCHING,INPUT ASSIGN,STILL OUTPUT,AUDIO INPUT MUTE,AUDIO OUTPUT MUTE,VOICE CHANGER SW,REVERB (MOMENTARY),REVERB (ALTERNATE),PRESET MEMORY,INPUT SCAN,MEMORY SCAN,PinP & KEY 1-4 SCAN,DSK 1-2 SCAN,MACRO EXECUTE,REC CONTROL,GPO (ONE SHOT),GPO (ALTERNATE),CAMERA CONTROL,GRAPHICS PRESENTER,VC-100UHD CONTROL,Yamaha MIXER CONTROL,SYSTEM';
const LAY=(t,o,p,w)=>`- ${t}|ENTER|${w}|${p}
${L(1,4,i=>`+ PinP & KEY ${i}|${o}|Inset layer ${i}.|${p}`)}
${L(1,2,i=>`+ DSK ${i}|${o}|Title layer ${i}.|${p}`)}`;
const W='WINDOW: ',T='TYPE=PinP',TK='TYPE=LUMINANCE-WHITE KEY,LUMINANCE-BLACK KEY,CHROMA KEY';
const TAL=[...N(1,8,i=>'PGM HDMI '+i),...N(1,8,i=>'PGM SDI '+i),...N(1,8,i=>'PST HDMI '+i),...N(1,8,i=>'PST SDI '+i),...N(1,16,i=>'PGM STILL '+i),...N(1,16,i=>'PST STILL '+i),...N(1,10,i=>'PGM INPUT '+i),...N(1,10,i=>'PST INPUT '+i),...N(1,16,i=>'GPO '+i)].join(',');
const LK=[['ALL SW & VOLUME','Locks or frees everything below in one go.'],...N(1,10,i=>[`PGM/A ${i} SW`,`Cross-point PGM/A button ${i}.`]),...N(1,10,i=>[`PST/B ${i} SW`,`Cross-point PST/B button ${i}.`]),['INPUT ASSIGN SW','INPUT ASSIGN button.'],['CUT SW','CUT button.'],['AUTO SW','AUTO button.'],['MODE SW','MODE button.'],['AUX SW','The 1 to 10 buttons while they work the AUX bus.'],['MEMORY SW','The 1 to 10 buttons while they work preset memories.'],['MACRO SW','The 1 to 10 buttons while they work macros.'],['TRANSITION SW','TRANSITION button.'],['VIDEO FADER','Video fader.'],['SPLIT 1 BLOCK','SPLIT 1 button and its knob.'],['SPLIT 2 BLOCK','SPLIT 2 button and its knob.'],['SEQUENCER BLOCK','All SEQUENCER buttons.'],
 ...N(1,4,i=>[['ALL','All its buttons and knobs.'],['POSITION H','POSITION H knob.'],['POSITION V','POSITION V knob.'],['SOURCE SW','SOURCE button.'],['PVW SW','PVW button.'],['PGM SW','PGM button.']].map(([a,b])=>[`PinP & KEY ${i} ${a}`,b])).flat(),...N(1,2,i=>[['ALL','All its buttons and knobs.'],['POSITION H','The manual lists this name for the DSK block too. The knobs there are marked LEVEL and GAIN.'],['POSITION V','See POSITION H.'],['SOURCE SW','SOURCE button.'],['PVW SW','PVW button.'],['PGM SW','PGM button.']].map(([a,b])=>[`DSK ${i} ${a}`,b])).flat(),
 ...N(1,4,i=>[`MONITOR ${i} SW`,`MONITOR ${i} button.`]),['OUTPUT FADE SW','OUTPUT FADE button.'],['CAPTURE IMAGE SW','CAPTURE IMAGE button.'],...N(1,4,i=>[`USER ${i} SW`,`USER ${i} button.`]),['AUDIO IN 1 VOLUME','AUDIO INPUT LEVEL 1 knob.'],['AUDIO IN 2 VOLUME','AUDIO INPUT LEVEL 2 knob.'],['AUDIO IN 3/4 VOLUME','AUDIO INPUT LEVEL 3/4 knob.'],['AUTO MIXING SW','AUTO MIXING button.'],['AUX VOLUME','AUX knob.'],['USB STREAM VOLUME','USB STREAM knob.'],['MASTER OUTPUT VOLUME','MASTER OUTPUT knob.']];
const VI=`- INPUT STATUS|ENTER|Shows what is coming in: size, frame rate, scan type and HDCP.|90`,FL=`- FLIP H|${OFFON}|Mirrors the picture left to right.|90
- FLIP V|${OFFON}|Turns the picture upside down.|90`,PSC='TYPE=PinP & KEY 1 SCAN,PinP & KEY 2 SCAN,PinP & KEY 3 SCAN,PinP & KEY 4 SCAN,DSK 1 SCAN,DSK 2 SCAN';
const src=`
= 1|VIDEO ASSIGN|88|Decides which source sits on which cross-point button, and which picture each output sends.
${L(1,20,i=>`- INPUT ${i}|${d('N/A,'+ALL,i<9?'HDMI '+i:i<11?'STILL '+(i-8):i<19?'SDI '+(i-10):'STILL '+(i-18))}|Source on cross-point ${i<11?'button '+i:`PST/B button ${i-10}. Buttons 11 to 20 exist when PANEL OPERATION is DISSOLVE or PGM/PST(20)`}.|88`)}
${L(1,3,i=>`- HDMI OUT ${i}|${d(BUS,['PROGRAM','PREVIEW','MULTI-VIEW'][i-1])}|Picture on HDMI OUT ${i}.${i==3?' The built-in monitor changes with it.':''}|88`)}
${L(1,3,i=>`- SDI OUT ${i}|${d(BUS,['PROGRAM','PREVIEW','MULTI-VIEW'][i-1])}|Picture on SDI OUT ${i}.|88`)}
- USB OUT|${d(BUS,'PROGRAM')}|Picture on the USB STREAM port.|88
${L(1,3,i=>`- AUX ${i} SOURCE|${d(SRC,'HDMI 1')}|Picture on the AUX ${i} bus.|89`)}
${LAY('PROGRAM LAYER','DISABLE,ENABLE*',89,'Which layers are visible in the program picture.')}
${LAY('SUB PROGRAM LAYER','DISABLE,ENABLE*',89,'Which layers are visible in the sub program picture.')}
${L(1,3,i=>LAY(`AUX ${i} LAYER`,'OFF*,PGM SYNC,ON',89,`Which layers are visible on AUX ${i}. PGM SYNC follows the program picture.`))}
= 2|VIDEO INPUT|90|Adjusts each incoming picture. HDMI IN 5 to 8 also have a scaler.
> ${N(1,4,i=>'HDMI IN '+i).join(';')}|90
${VI}
${FL}
${PIC3(90,-32,31)}
> ${N(5,8,i=>`HDMI IN ${i} (SCALER)`).join(';')}|90
${VI}
- TEST PATTERNS|OFF,COLOR BARS 75%,COLOR BARS 100%,RAMP,STEP,HATCH,DIAMOND,CIRCLE,COLOR BARS 75%-SP,COLOR BARS 100%-SP,RAMP-SP,STEP-SP,HATCH-SP|Shows a test pattern instead of the input.|90
- FLICKER FILTER|${OFFON}|Reduces flickering.|90
${FL}
- EDID|INTERNAL*,SVGA (800x600),XGA (1024x768),WXGA (1280x800),FWXGA (1366x768),SXGA (1280x1024),SXGA+ (1400x1050),UXGA (1600x1200),WUXGA (1920x1200),720p,1080i,1080p|Tells the source which format to send. INTERNAL lists every format the unit accepts.|90
- ZOOM|r:10:100:1000:.1:%|Zooms the picture.|90
- SCALING TYPE|FULL*,LETTERBOX,CROP,DOT BY DOT,MANUAL|FULL fills the screen and ignores the shape of the picture. LETTERBOX keeps the shape. CROP keeps the shape and cuts off the edges. DOT BY DOT does not scale. MANUAL uses the two sizes below.|90
- MANUAL SIZE H|r:-2000:0:2000:1:|Width, when SCALING TYPE is MANUAL.|90|SCALING TYPE=MANUAL
- MANUAL SIZE V|r:-2000:0:2000:1:|Height, when SCALING TYPE is MANUAL.|90|SCALING TYPE=MANUAL
- POSITION H|r:-1920:0:1920:1:|Moves the picture sideways.|90
- POSITION V|r:-1200:0:1200:1:|Moves the picture up or down.|90
${PIC3(90,-32,31)}
${RGB(90)}
> ${N(1,8,i=>'SDI IN '+i).join(';')}|90
${VI}
${FL}
${PIC3(90,-32,31)}
= 3|VIDEO OUTPUT|91|Adjusts the picture on each output.
> HDMI OUT 1;HDMI OUT 2;HDMI OUT 3|91
- OUTPUT STATUS|INFO:NOT CONNECTED|Shows the format and HDCP state, or NOT CONNECTED.|91
- COLOR SPACE|YPbPr(4:4:4)*,YPbPr(4:2:2),RGB(0-255),RGB(16-235)|How colours are coded.|91
- DVI-D/HDMI SIGNAL|HDMI*,DVI-D|Type of signal sent.|91
${PIC3(91,-64,63)}
${RGB(91)}
- REC CONTROL|${ONOFF}|Lets a USER button start and stop a recorder that supports it.|91
> SDI OUT 1;SDI OUT 2;SDI OUT 3|91
- OUTPUT STATUS|INFO:1080/59.94p|Shows the format. With HDCP on it says HDCP MASKED and nothing is sent.|91
- 3G-SDI MAPPING|LEVEL-A,LEVEL-B*|How the 3G-SDI signal is structured.|91
${PIC3(91,-64,63)}
> USB OUT|91
- OUTPUT STATUS|INFO:NOT CONNECTED|Shows USB 2.0 or 3.0, or NOT CONNECTED. With HDCP on it says HDCP MASKED and nothing is sent.|91
- OUTPUT FORMAT|YUY2 & MJPEG*,YUY2|Formats that the streaming program can choose from.|91
- CONNECTION RESET|EXEC|Connects to the computer again when the picture is garbled.|91
= 4|TRANSITION TIME|92|How long changes and fades take.
- MIX/WIPE TIME|r:0:1:4:.1:sec|Length of the change when you press AUTO.|92
${L(1,4,i=>`- PinP & KEY ${i} TIME|r:0:1:4:.1:sec|Fade time of inset ${i}.|92`)}
${L(1,2,i=>`- DSK ${i} TIME|r:0:1:4:.1:sec|Fade time of title layer ${i}.|92`)}
- OUTPUT FADE TIME|r:0:1:4:.1:sec|Fade time of the OUTPUT FADE button.|92
= 5|MIX/WIPE|92|The look of the change between two sources.
- TRANSITION TYPE|MIX*,WIPE|Mix the two pictures, or push the next one in. The TRANSITION button does the same.|92
- MIX TYPE|MIX*,FAM,NAM|MIX is a normal dissolve. FAM keeps the brightness of both pictures. NAM lets the brighter parts appear first.|92
- WIPE TYPE|HORIZONTAL*,VERTICAL,UPPER LEFT,UPPER RIGHT,LOWER LEFT,LOWER RIGHT,H-CENTER,V-CENTER|The shape in which the new picture comes in.|92
- WIPE DIRECTION|NORMAL*,REVERSE,ROUND TRIP|Which way the wipe moves.|92
- WIPE BORDER COLOR|${d(C8,'WHITE')},SOFT EDGE|Colour of the line along the wipe. SOFT EDGE blurs it.|92
${EDIT('WIPE BORDER COLOR','WIPE BORDER COLOR=CUSTOM',92)}
- WIPE BORDER WIDTH|r:0:3:14:1:|Width of that line.|92
= 6|SPLIT|93|Two sources next to each other or one above the other.
> SPLIT 1;SPLIT 2|93
- SPLIT|${OFFON}|Same as pressing the SPLIT button.|93
- SPLIT TYPE|SPLIT V*,SPLIT H|SPLIT V puts the pictures left and right, SPLIT H above and below.|93
- PGM/A-CENTER|r:-50:0:50:.1:%|Moves the picture on the left or on top.|93
- PST/B-CENTER|r:-50:0:50:.1:%|Moves the picture on the right or below.|93
- CENTER POSITION|r:-50:0:50:.1:%|Moves the line between the two.|93
- BORDER COLOR|${d(C8,'WHITE')}|Colour of that line.|93
${EDIT('BORDER COLOR','BORDER COLOR=CUSTOM',93)}
- BORDER WIDTH|r:0:3:14:1:|Width of that line.|93
= 7|PinP&KEY|94|The four inset pictures. Each can also be keyed.
> PinP&KEY 1;PinP&KEY 2;PinP&KEY 3;PinP&KEY 4|94
- SOURCE|${SRC}|What the inset shows.|94
- TYPE|PinP*,LUMINANCE-WHITE KEY,LUMINANCE-BLACK KEY,CHROMA KEY|A plain inset, or an inset whose white, black or key-coloured parts are see-through.|94
- COPY SETTINGS FROM|PinP&KEY 1,PinP&KEY 2,PinP&KEY 3,PinP&KEY 4|Choose another inset and press VALUE to copy its settings.|94|!
- SWAP SETTINGS WITH|PinP&KEY 1,PinP&KEY 2,PinP&KEY 3,PinP&KEY 4|Choose another inset and press VALUE to swap the settings.|94|!
- ${W}POSITION H|r:-50:-40:50:.1:%|Moves the inset sideways. Same as the POSITION H knob.|94
- ${W}POSITION V|r:-50:-40:50:.1:%|Moves the inset up or down. Same as the POSITION V knob.|94
- ${W}SIZE|r:0:35:100:.1:%|Size of the inset. Same as turning POSITION H while pressing it.|94
- ${W}CROPPING H|r:0:100:100:.1:%|Trims the width.|94
- ${W}CROPPING V|r:0:100:100:.1:%|Trims the height.|94
- ${W}SHAPE|RECTANGLE*,CIRCLE,DIAMOND|Shape of the inset.|94|${T}
- ${W}BORDER COLOR|${d(C8,'WHITE')},SOFT EDGE|Colour of the border. SOFT EDGE blurs the edge.|94|${T}
- ${W}BORDER COLOR: EDIT|---*|Your own colour, when the colour above is set to CUSTOM. The manual does not describe the values.|94|${W}BORDER COLOR=CUSTOM
- ${W}BORDER WIDTH|r:0:3:14:1:|Width of the border.|94|${T}
- VIEW: POSITION H|r:-50:0:50:.1:%|Moves the picture inside the inset sideways.|94
- VIEW: POSITION V|r:-50:0:50:.1:%|Moves the picture inside the inset up or down.|94
- VIEW: ZOOM|r:100:100:400:1:%|Zooms the picture inside the inset. Same as turning POSITION V while pressing it.|94
- KEY LEVEL|r:0:64:255:1:|How much becomes see-through.|94|${TK}
- KEY GAIN|r:0:0:255:1:|How soft the edge of the key is.|94|${TK}
- MIX LEVEL|r:0:255:255:1:|How solid the keyed picture is.|94|${TK}${CHR(95,'TYPE=CHROMA KEY')}
= 8|DSK|96|The two downstream keys: a title, logo or person laid over the picture.
> DSK 1;DSK 2|96
- DSK MODE|SELF KEY*,ALPHA KEY,EXTERNAL KEY,Roland FILL+KEY|SELF KEY cuts out by brightness or colour. ALPHA KEY uses the transparency in a still image. EXTERNAL KEY uses one source for the shape and one for the filling. Roland FILL+KEY takes titles from the Graphics Presenter app.|96
- DSK SOURCE|${d(SRC,'HDMI 7')}|The title, logo or video to lay on top. With ALPHA KEY you can choose still images only, starting at STILL 1.|96|DSK MODE=SELF KEY,ALPHA KEY
- KEY SOURCE|${d(SRC,'HDMI 7')}|The source that gives the shape.|96|DSK MODE=EXTERNAL KEY
- FILL SOURCE|${d(SRC,'HDMI 7')}|The source that fills the shape.|96|DSK MODE=EXTERNAL KEY
- DSK TYPE|LUMINANCE-WHITE,LUMINANCE-BLACK*,CHROMA|Which part becomes see-through: white, black or a key colour.|96|DSK MODE=SELF KEY
- DSK LEVEL|r:0:64:255:1:|How much becomes see-through. Same as the LEVEL knob.|96|DSK MODE=SELF KEY
- DSK GAIN|r:0:0:255:1:|How soft the edge of the key is. Same as the GAIN knob.|96|DSK MODE=SELF KEY
- MIX LEVEL|r:0:255:255:1:|How solid the layer is.|96
- COPY SETTINGS|EXEC|Copies the settings of the other DSK.|96
- SWAP SETTINGS|EXEC|Swaps the settings of DSK 1 and DSK 2.|96${CHR(96,'DSK TYPE=CHROMA')}
- FILL TYPE|BUS*,MATTE|MATTE fills the keyed shape with one colour instead of its own picture.|97
- MATTE COLOR|${d(C8,'RED')}|That colour, used when FILL TYPE is MATTE.|97|FILL TYPE=MATTE
${EDIT('MATTE COLOR','MATTE COLOR=CUSTOM',97)}
- EDGE TYPE|OFF*,BORDER,DROP,SHADOW,OUTLINE|Adds an edge around the keyed shape.|97
- EDGE COLOR|${d(C8,'BLACK')}|Colour of that edge.|97
${EDIT('EDGE COLOR','EDGE COLOR=CUSTOM',97)}
- EDGE WIDTH|r:0:3:14:1:|Width of that edge.|97
= 9|AUDIO KNOB ASSIGN|97|Decides which sound each knob of the audio mixer controls.
${['1','2','3/4'].map(i=>`- INPUT KNOB: AUDIO IN ${i}|${d(AIN+','+HS,'AUDIO IN '+i)}|Input on the AUDIO INPUT LEVEL ${i} knob.|97`).join('\n')}
- OUTPUT KNOB: AUX|MASTER OUTPUT,AUX 1*,AUX 2,AUX 3,USB OUT|Output on the AUX knob.|97
- OUTPUT KNOB: USB STREAM|MASTER OUTPUT,AUX 1,AUX 2,AUX 3,USB OUT*|Output on the USB STREAM knob.|97
- OUTPUT KNOB: MASTER OUTPUT|MASTER OUTPUT*,AUX 1,AUX 2,AUX 3,USB OUT|Output on the MASTER OUTPUT knob.|97
= 10|AUDIO INPUT|98|Level and sound processing of each input.
> AUDIO IN 1;AUDIO IN 2|98
- ANALOG GAIN|r:0:0:64:1:dB|Sensitivity before conversion to digital.|98
- DIGITAL GAIN|r:-42:0:42:.1:dB|Sensitivity after conversion to digital.|98
- INPUT LEVEL|r:INF:0:10:.1:dB|Volume. Same as the AUDIO INPUT LEVEL knob.|98
- INPUT MUTE|${OFFON}|Silences this input for now.|98
- PHANTOM +48V|${OFFON}|Feeds a condenser microphone through the XLR connector. Goes off when you change STEREO LINK.|98
- PAN|LEFT,CENTER*,RIGHT|Place between left and right. The manual names only the middle and the two ends.|98|STEREO LINK=OFF
- STEREO LINK|${OFFON}|Works AUDIO IN 1 and 2 as one stereo channel with the settings of AUDIO IN 1. The knob of input 2 then does nothing.|98
- SOLO|${OFFON}|Lets you hear only this input on the headphones. The other outputs do not change.|98
${PRE(98)}${SEND(98)}${FX(98,99)}
> AUDIO IN 3/4|99
${COMIN(99,'INF')}${SEND(99)}${FX(100)}
> USB IN|100
${COMIN(100,0)}${SEND(100)}${FX(101)}
> Bluetooth IN|101
${COMIN(101,0)}${SEND(101)}${FX(102)}
> ${N(1,8,i=>'HDMI IN '+i).join(';')}|102
- EMBEDDED AUDIO CH|1/2*,3/4,5/6,7/8|Which channels to take from the signal.|102
${COMIN(102,0)}${SEND(103,1)}${FX(103)}
> ${N(1,8,i=>'SDI IN '+i).join(';')}|103
- EMBEDDED AUDIO CH|1/2*,3/4,5/6,7/8|Which channels to take from the signal.|103
${COMIN(103,0)}${SEND(104,1)}${FX(104)}
= 11|AUDIO OUTPUT|105|What each output sounds like. There are four mixes: the master output and AUX 1 to 3.
> OUTPUT ASSIGN|105
- AUDIO OUT(XLR)|MASTER OUTPUT*,AUX 1,AUX 2,AUX 3|Mix on the AUDIO OUT XLR connectors.|105
- AUDIO OUT(RCA)|MASTER OUTPUT*,AUX 1,AUX 2,AUX 3|Mix on the AUDIO OUT RCA jacks.|105
- PHONES OUT|MASTER OUTPUT*,AUX 1,AUX 2,AUX 3|Mix on the headphones.|105
${['USB OUT','HDMI OUT 1','HDMI OUT 2','HDMI OUT 3','SDI OUT 1','SDI OUT 2','SDI OUT 3'].map(n=>`- ${n}|AUTO*,MASTER OUTPUT,AUX 1,AUX 2,AUX 3|AUTO picks the mix that belongs to the picture on this output.|105`).join('\n')}
> MASTER OUTPUT|105
- OUTPUT LEVEL|r:INF:0:10:.1:dB|Volume. Same as the MASTER OUTPUT knob.|105
- OUTPUT MUTE|${OFFON}|Silences the master mix for now.|105
- OUTPUT SOLO|${OFFON}|Lets you hear only this mix on the headphones.|105
- OUTPUT DELAY|${DLY}|Delays the sound.|105
- LIMITER|${OFFON}|Keeps the volume from going above the threshold.|105
- LIMITER: THRESHOLD|r:-40:-6:0:1:dB|That level.|105
- REVERB|${OFFON}|Adds reverberation.|105
- REVERB: LEVEL|r:0:0:127:1:|Depth of the reverb.|105
- REVERB: TYPE|ROOM*,HALL|Sounds like a room or like a concert hall.|105
- REVERB: SIZE|r:1:10:20:1:|Size of the room. Larger means a longer reverb.|105
- REVERB: RETURN|r:INF:-20:10:.1:dB|How much reverb returns to the master mix.|105${EQ(105)}
- MULTI BAND COMPRESSOR|${OFFON}|Compresses the high, middle and low band separately.|105
- Hi THRESHOLD|r:-40:-20:0:1:dB|Level above which the high band is compressed.|105
- Hi RATIO|${d(RAT,'3.20:1')}|How strongly.|105
- Mid THRESHOLD|r:-40:-16:0:1:dB|Level above which the middle band is compressed.|105
- Mid RATIO|${d(RAT,'2.50:1')}|How strongly.|106
- Lo THRESHOLD|r:-50:-20:0:1:dB|Level above which the low band is compressed.|106
- Lo RATIO|${d(RAT,'3.20:1')}|How strongly.|106
- LOUDNESS AUTO GAIN CONTROL|${OFFON}|Measures the average loudness and adjusts the volume to it.|106
- INTEGRATED GAIN CONTROL|DISABLE,ENABLE*|Automatic control over a longer time.|106
- INTEGRATED GAIN CONTROL: SENS|r:0:80:127:1:|How fast it moves towards the target.|106
- MOMENTARY GAIN CONTROL|DISABLE,ENABLE*|Automatic control over a short time.|106
- MOMENTARY GAIN CONTROL: SENS|r:0:80:127:1:|How fast it moves towards the target.|106
- TARGET LKFS|r:-34:-24:-10:1:|The loudness to aim for.|106
- LOUDNESS: FORGET LEARNING|EXEC|Forgets what the loudness control has learned.|106
- ADAPTIVE NOISE REDUCTION|${OFFON}|Listens for noise in the pauses and removes only that.|106
- NOISE REDUCTION: DEPTH|r:0:80:127:1:|Strength of the noise reduction.|106
- NOISE REDUCTION: TALKING DETECTOR|r:0:80:127:1:|How easily it recognises speech. Raise it in a noisy place.|106
- NOISE REDUCTION: AUTO LEARN|DISABLE,ENABLE*|Finds the noise by itself.|106
- NOISE REDUCTION: MANUAL MEASURE|EXEC|Measures the noise when you say so.|106
- NOISE REDUCTION: FORGET LEARNING|EXEC|Forgets the noise it has learned.|106
- LO FREQUENCY CUT|${OFFON}|Cuts the lowest sound.|106
> AUX 1;AUX 2;AUX 3|106
- LEVEL|r:INF:0:10:.1:dB|Volume of this AUX mix.|106
- MUTE|${OFFON}|Silences this mix for now.|106
- SOLO|${OFFON}|Lets you hear only this mix on the headphones.|106
- DELAY|${DLY}|Delays the sound.|106
- REVERB RETURN LEVEL|r:INF:INF:10:.1:dB|How much reverb goes into this mix.|106
- LIMITER|${OFFON}|Keeps the volume from going above the threshold.|106
- LIMITER: THRESHOLD|r:-40:-6:0:1:dB|That level.|106
- AUX SEND|ENTER|How much of each input goes into this mix.|106
${AI.map(n=>`+ ${n}|r:INF:INF:0:.1:dB|Amount of this input.|106`).join('\n')}
+ AUX SEND VIDEO|AUTO*,MANUAL|AUTO sends the sound that belongs to the AUX picture. MANUAL lets you set HDMI and SDI inputs yourself.|106
${HSI.map(n=>`+ ${n}|r:INF:INF:0:.1:dB|Amount of this input.|106|AUX SEND VIDEO=MANUAL`).join('\n')}
- AUX SEND POINT|ENTER|Which version of each input goes into this mix.|107
${[...AI,...HSI].map(n=>`+ ${n}|DRY,PRE FADER*,POST FADER|DRY is the untouched sound. PRE FADER has the effects but ignores INPUT LEVEL. POST FADER follows INPUT LEVEL.|107`).join('\n')}
> USB OUT|107
- USB OUTPUT LEVEL|r:INF:0:10:.1:dB|Volume. Same as the USB STREAM knob.|107
- USB OUTPUT MUTE|${OFFON}|Silences the USB output for now.|107
- USB OUTPUT DELAY|${DLY}|Delays the sound.|107${EQ(107)}
> HDMI/SDI AUDIO EMBEDDED|107
${['HDMI','SDI'].map(q=>['CH3-4','CH5-6','CH7-8'].map(c=>`- ${q} OUT 1-3 SEND: ${c}|N/A*,AUDIO IN 1/2,AUDIO IN 3/4,USB IN,Bluetooth IN,${HS}|Input to send on these channels. Channels 1 and 2 always carry the master output or AUX.|107`).join('\n')).join('\n')}
${[...AI,...HSI].map(n=>`- ${n}|OFF,DRY,PRE FADER*,POST FADER|Which version of this input goes to channels 3 to 8.|107`).join('\n')}
= 12|AUDIO FOLLOW|108|Lets the sound switch together with the picture.
- ALL AUDIO FOLLOW|${OFFON}|Turns it on or off for all HDMI and SDI inputs.|108
${HSI.map(n=>`- ${n}|${OFFON}|ON: you hear this input only while its picture is on air.|108`).join('\n')}
${AI.map(n=>`- ${n}|OFF*,${SRC}|Ties this sound to one picture. With OFF you always hear it.|108`).join('\n')}
${L(1,4,i=>`- PinP & KEY ${i} FOLLOW|${ONOFF}|Includes the sound of the inset when inset ${i} is on.|108`)}
${L(1,2,i=>`- DSK ${i} FOLLOW|${ONOFF}|Includes the sound of the title source when DSK ${i} is on.|108`)}
= 13|AUDIO AUTO MIXING|108|Shares out the volume between microphones by itself.
- AUDIO AUTO MIXING|${OFFON}|Same as the AUTO MIXING button.|108
${[...AI,...HSI].map((n,i)=>`- ${n}|DISABLE${i>2?'*':''},ENABLE${i<3?'*':''}|Whether auto mixing works on this input.|108
- ${n}: WEIGHT|r:0:100:100:1:%|Priority of this input. 0 gives no sound.|108`).join('\n')}
= 14|PRESET MEMORY|109|Stores and recalls complete setups. There are 30.
- LOAD|${MEM1}|Recalls the chosen memory.|109|!
- SAVE|${MEM1}|Stores the present settings. The PRESET MEMORY, MACRO, SEQUENCER and STILL IMAGE menus are not stored.|109|!
- INITIALIZE|ALL,${MEM1}|Empties one memory or all of them.|109|!
- NAME EDIT|${MEM1}|Gives the memory another name.|109|!
- START UP|LAST MEMORY*,${MEM}|What the unit loads when it is switched on. LAST MEMORY brings back the last state. It is saved every 4 seconds and when you leave a menu.|109
- LOAD FROM USB MEMORY|ENTER|Loads the memories from a file on a USB flash drive.|109
- SAVE TO USB MEMORY|ENTER|Saves the memories in a file on a USB flash drive.|109
- MEMORY PROTECT|${OFFON}|Blocks saving and emptying memories. A factory reset still erases them.|109
- NUMBER OF MEMORY SW|10*,30|With 30, the PGM/A and PST/B buttons recall memories 11 to 30 while MODE is on MEMORY.|109
- FADE TIME|r:0:0:4:.1:sec|Length of the change when a memory is loaded.|109
${['MIX/WIPE',...N(1,4,i=>'PinP & KEY '+i),'DSK 1','DSK 2'].map(n=>`- FADE TIME: ${n}|${ONOFF}|Uses the fade time for this part when a memory is loaded.|109`).join('\n')}
${['VIDEO ASSIGN','VIDEO INPUT','VIDEO OUTPUT','TRANSITION TIME','MIX/WIPE','SPLIT 1','SPLIT 2',...N(1,4,i=>'PinP & KEY '+i),'DSK 1','DSK 2','PGM/A and PST/B'].map(n=>`- LOAD PARAMETER: ${n}|${ONOFF}|OFF leaves this out when you recall a memory.|109`).join('\n')}
- LOAD PARAMETER: VIDEO FADER|INITIALIZE*,ON|INITIALIZE recalls the fader position once the fader has been moved all the way up or down.|109
${['AUX 1 SOURCE','AUX 2 SOURCE','AUX 3 SOURCE','AUDIO INPUT','AUDIO OUTPUT','AUDIO FOLLOW','AUDIO AUTO MIXING'].map(n=>`- LOAD PARAMETER: ${n}|${ONOFF}|OFF leaves this out when you recall a memory.|109`).join('\n')}
= 15|MACRO|110|Runs a recorded series of operations. There are 100 macros.
- EXECUTE|${MAC1}|Runs the chosen macro.|110|!
- INITIALIZE|ALL,${MAC1}|Empties one macro or all of them.|110|!
- LIST EDIT|${MAC1}|Choose a macro and press VALUE to see and change its steps.|110|!
- NAME EDIT|${MAC1}|Gives the macro another name.|110|!
- LOAD FROM USB MEMORY|ENTER|Loads all macros from a file on a USB flash drive.|110
- SAVE TO USB MEMORY|ENTER|Saves all macros in a file on a USB flash drive.|110
- NUMBER OF MACRO SW|10*,30|With 30, the PGM/A and PST/B buttons also start macros while MODE is on MACRO.|110
- SW ASSIGN|ENTER|Which macro each button starts.|110
${[...N(1,10,i=>`MACRO ${i}`),...N(1,10,i=>`PGM/A ${i}`),...N(1,10,i=>`PST/B ${i}`)].map((n,i)=>`+ ${n}|${MAC}|Macro on this button.${i>9?' Needs NUMBER OF MACRO SW set to 30.':''}|110`).join('\n')}
= 16|SEQUENCER|111|Plays a list of memories, macros and switches one step at a time.
- LIST EDIT|ENTER|Makes and changes the list.|111
+ FUNCTION|PGM TAKE,PRESET MEMORY,MACRO|What the step does: switch the final picture, recall a memory or run a macro.|111
+ NAME|INFO:|Name of the step.|111
+ NAME: EDIT|AUTO*,CUSTOM|Names the step for you, or lets you type a name.|111
+ AUTO SEQUENCE|PAUSE,AUTO,${SEC.slice(4)}|What auto sequence does here: stop, go on at once, or go on after a time.|111
+ MOVE THIS FUNCTION|ENTER|Moves the step to another place in the list.|111
+ COPY THIS FUNCTION|ENTER|Copies the step to another place in the list.|111
+ DELETE THIS FUNCTION|ENTER|Removes the step.|111
- REPEAT EXECUTE|${OFFON}|Starts again at the top after the last step.|111
- INITIALIZE|EXEC|Empties the sequencer.|111
- LOAD FROM USB MEMORY|ENTER|Loads a list from a USB flash drive. The present list is replaced.|111
- SAVE TO USB MEMORY|ENTER|Saves the list on a USB flash drive.|111
= 17|STILL IMAGE|112|Sixteen stored pictures you can use like a camera.
- LOAD FROM USB MEMORY|${d(ST,'STILL 1')}|Choose where to store the picture, then pick a file. BMP and JPEG, or PNG with transparency.|112|!
- SAVE TO USB MEMORY|${d(ST,'STILL 1')}|Saves a stored picture on a USB flash drive. Not possible for pictures made while HDCP was on.|112|!
- SAVE TO INTERNAL STORAGE|DISABLE,ENABLE*|ENABLE keeps pictures in the unit. With DISABLE they are gone when you switch off.|112
- DELETE STILL IMAGE|ALL,${d(ST,'STILL 1')}|Deletes one picture or all of them.|112|!
= 18|Roland FILL+KEY|112|Takes titles from Roland's Graphics Presenter app.
- MODE|OFF*,DSK 1,DSK 2|The title layer to use. The mode of that DSK then changes to Roland FILL+KEY by itself.|112
= 19|FREEZE|112|Holds the incoming picture still.
- FREEZE|${OFFON}|Freezes the picture. The USER 1 button does this from the factory.|112
- TYPE|ALL*,SELECT|Freeze every input, or only the ones you choose below.|112
${HS.split(',').map(n=>`- ${n}|DISABLE,ENABLE*|Whether this input freezes.|112|TYPE=SELECT`).join('\n')}
= 20|AUTO SWITCHING|113|Switches by itself.
- AUTO SWITCHING|${OFFON}|Starts or stops it. The USER 2 button does this from the factory.|113
- TYPE|INPUT SCAN*,PRESET MEMORY SCAN,BPM SYNC,PinP & KEY 1 SCAN,PinP & KEY 2 SCAN,PinP & KEY 3 SCAN,PinP & KEY 4 SCAN,DSK 1 SCAN,DSK 2 SCAN|Go through the inputs or the memories, switch on the beat, or change the source of an inset or title.|113
- SCAN SEQUENCE|NORMAL*,REVERSE,RANDOM|The order. Inputs without a picture and empty memories are skipped.|113|TYPE=INPUT SCAN,PRESET MEMORY SCAN,${PSC.slice(5)}
- SCAN TRANSITION TIME|r:0:1:4:.1:sec|Length of each change.|113|TYPE=INPUT SCAN
- SCAN TARGET|PGM/A&PST/B*,PinP & KEY 1,PinP & KEY 2,PinP & KEY 3,PinP & KEY 4,DSK 1,DSK 2|Switch the main picture, an inset or a title layer.|113|TYPE=INPUT SCAN
${L(1,10,i=>`- INPUT ${i} TIME|${SEC}|How long this input stays. OFF skips it.|113|TYPE=INPUT SCAN`)}
${L(1,30,i=>`- MEMORY ${i} TIME|${SEC}|How long this memory stays. OFF skips it.|113|TYPE=PRESET MEMORY SCAN`)}
- BPM|r:20:120:250:1:|Beats per minute.|113|TYPE=BPM SYNC
- MODE|TRANSITION*,CUT|Change with the chosen mix or wipe, or with a cut.|113|TYPE=BPM SYNC
- SPEED|x1/4,x1/2,x1*,x2|Faster or slower than the beat.|113|TYPE=BPM SYNC
${[...HSI,...N(1,8,i=>'STILL '+i)].map(n=>`- ${n} TIME|${SEC}|How long this source stays. OFF skips it.|113|${PSC}`).join('\n')}
= 21|CTL/EXP|114|What a foot switch or pedal does.
> CTL/EXP 1;CTL/EXP 2|114
- CTL/EXP TYPE|OFF*,CTL A & CTL B,EXP|Choose CTL A & CTL B for a foot switch and EXP for an expression pedal.|114
- CTL A: CATEGORY|${d(FN,'N/A')}|Job of foot switch A. The jobs and their values are on pages 114 and 115.|114|CTL/EXP TYPE=CTL A & CTL B
- CTL B: CATEGORY|${d(FN,'N/A')}|Job of foot switch B.|114|CTL/EXP TYPE=CTL A & CTL B
- EXP: CATEGORY|N/A,VIDEO FADER*,STILL OUTPUT,AUDIO INPUT LEVEL,AUDIO OUTPUT LEVEL,VOICE CHANGER MIX,REVERB LEVEL|Job of the pedal. From the factory it works as the video fader.|115|CTL/EXP TYPE=EXP
- EXP CALIBRATE|ENTER|Sets the range of the pedal. Do this the first time you use it.|115|CTL/EXP TYPE=EXP
= 22|RS-232/TALLY/GPO/GPI/KEY|116|Remote control over cables, tally lights and a numeric keypad.
> RS-232|116
- RS-232|${ONOFF}|Sends and receives RS-232 commands.|116
- BAUDRATE|9600,38400,115200*|Speed of the connection.|116
> TALLY/GPO|116
- TEMPLATE|HDMI TALLY*,SDI TALLY,GPO,HDMI TALLY/GPO,SDI TALLY/GPO|A ready-made set for the 16 lines below. Press VALUE to apply it.|116|!
${L(1,16,i=>`- TALLY/GPO ${i}|${d(TAL,(i%2?'PGM':'PST')+' HDMI '+Math.ceil(i/2))}|When this pin sends a signal. PGM is on air, PST is on preview.|116`)}
> TALLY SETTINGS|116
${['AUX 1','AUX 2','AUX 3',...N(1,4,i=>'PinP & KEY '+i),'DSK 1','DSK 2'].map(n=>`- ${n}|DISABLE,ENABLE|Counts this bus or layer in the tally.|116`).join('\n')}
> GPI|116
${L(1,8,i=>`- GPI ${i}: CATEGORY|${d(FN,'N/A')}|What happens when a signal arrives on this input.|116`)}
> NUMERIC KEYPAD|116
${['0',1,2,3,4,5,6,7,8,9,'+','-','*','/','.','ENTER'].map(k=>`- KEYPAD ${k}|${d(FN,'N/A')}|What this key of a USB numeric keypad does.|116`).join('\n')}
= 23|LAN CONTROL|118|Network settings, and control of two other devices.
- CONFIGURE|MANUAL,USING DHCP*|USING DHCP takes the address from the network.|118
- IP ADDRESS|INFO:---.---.---.---|Address of the unit. You can type it when CONFIGURE is MANUAL.|118
- SUBNET MASK|INFO:---.---.---.---|Subnet mask. You can type it when CONFIGURE is MANUAL.|118
- DEFAULT GATEWAY|INFO:---.---.---.---|Gateway. You can type it when CONFIGURE is MANUAL.|118
- NETWORK PASSWORD|ENTER|A password of four characters for devices that connect to the unit.|118
- INFORMATION|ENTER|Shows the connection, the addresses and a QR code for Smart Tally.|118
- VC-100UHD CONTROL|ENTER|Switches the channel of a Roland VC-100UHD on the same network.|118
+ CONTROL|${OFFON}|Turns it on.|118
+ IP ADDRESS|INFO:---.---.---.---|Address of the VC-100UHD.|118
+ PASSWORD|ENTER|Password that is set on the VC-100UHD.|118
+ STATUS|INFO:|State of the connection.|118
- Yamaha MIXER CONTROL|ENTER|Links the sound channels to the faders of a Yamaha DM3 mixer.|119
+ CONTROL|${OFFON}|Turns it on.|119
+ STATUS|INFO:OFF|State of the connection.|119
+ MIXER IP ADDRESS|INFO:|Address of the mixer.|119
${[...AI,...HSI,'MASTER OUTPUT','AUX 1','AUX 2','AUX 3','USB OUT'].map(n=>`+ ${n}|OFF*,${J(1,16,i=>'CH'+i)},${J(1,6,i=>'MIX'+i)}|Mixer fader for this channel.|119`).join('\n')}
= 24|CAMERA CONTROL|120|Controls pan-tilt-zoom cameras over the network.
- CAMERA ID|${J(1,16,i=>'CAMERA '+i+(i==1?'*':''))}|The camera to control.|120
- PROTOCOL|N/A,JVC,Panasonic,Canon PTZ,VISCA over IP,PTZOptics,Avonic|The language the camera speaks.|120
- IP ADDRESS|INFO:192.168.  0.101|Address of the camera.|120
- PORT|r:0:5678:65535:1:|Port number, for PTZOptics and Avonic.|120
- LOGIN NAME|ENTER|Log-in name, for JVC.|120
- PASSWORD|ENTER|Password, for JVC.|120
- CAMERA PRESET RECALL|${J(1,100,i=>'PRESET '+i+(i==1?'*':''))}|Recalls a position stored in the camera.|120|!
- ALL CAMERAS RECALL|${OFFON}|Recalls the preset on all 16 cameras at once.|120
- CAMERA PRESET STORE|${J(1,100,i=>'PRESET '+i+(i==1?'*':''))}|Stores the present position in the camera.|120|!
- PAN|LEFT,RIGHT|Turns the camera sideways while you hold VALUE.|120
- TILT|DOWN,UP|Tilts the camera while you hold VALUE.|120
- SPEED|r:1:12:24:1:|How fast the camera turns.|120
- ZOOM|WIDE (FAST),WIDE (SLOW),TELE (SLOW),TELE (FAST)|Zooms while you hold VALUE.|120
- FOCUS|NEAR,FAR|Focuses while you hold VALUE.|120|AUTO FOCUS=OFF
- AUTO FOCUS|${ONOFF}|Focuses by itself.|120
- AUTO EXPOSURE|${OFFON}|Sets the exposure by itself.|120
- TALLY CH|${d(HS,'HDMI 1')}|The input this camera is on. Its tally light goes on when that input is on air.|120
= 25|USB MEMORY|120|Keeps all settings on a USB flash drive.
- RESTORE ALL SETTINGS|ENTER|Loads all settings from a file. The present ones are replaced.|120
- BACKUP ALL SETTINGS|ENTER|Saves the settings in a file. Test pattern and test tone are not included.|120
- FORMAT|EXEC|Formats the USB flash drive.|120
= 26|SYSTEM|121|Format, operating mode, locks, buttons, monitor and factory reset.
- HDCP|${OFFON}|ON accepts copy-protected pictures. SDI OUT and USB STREAM then send nothing.|121
- FRAME RATE|60Hz,59.94Hz*,50Hz,30Hz,29.97Hz,25Hz,24Hz,23.976Hz|Pictures per second. Takes effect when you press VALUE.|121
- USB OUT: FRAME RATE|60Hz,30Hz,59.94Hz*,29.97Hz,50Hz,25Hz|Frame rate on the USB port. The choice depends on FRAME RATE.|121
- SYSTEM FORMAT|1080p*,720p|Format the unit works in. HDMI OUT 3 is always 1080p.|121
- OUTPUT FORMAT|ENTER|Format of each output.|121
${L(1,3,i=>`+ HDMI OUT ${i}|1080p*,1080i,720p|Format of this output.${i==3?' The manual also says this output is fixed at 1080p.':''}|121`)}
${L(1,3,i=>`+ SDI OUT ${i}|1080p*,1080i,720p|Format of this output.|121`)}
+ USB OUT|1080p*,720p|Format of the USB port.|121
- REFERENCE|INTERNAL*,EXTERNAL,${J(1,8,i=>'SDI '+i)}|The clock the unit follows: its own, the REFERENCE IN connector or an SDI input.|121
- CLOCK ADJUST|r:-1920:0:1920:1:|Shifts the timing sideways, to match other devices on the same clock.|121
- LINE ADJUST|r:-1200:0:1200:1:|Shifts the timing up or down, to match other devices on the same clock.|121
- Bluetooth|ENTER|Turns Bluetooth on and pairs a device.|121
+ Bluetooth|${OFFON}|Turns it on.|121
+ PAIRING|EXEC|Starts pairing.|121
+ STATUS|INFO:OFF|OFF, PAIRING MODE, NOT CONNECTED or CONNECTED.|121
- PANEL OPERATION|A/B,PGM/PST*,DISSOLVE,PGM/PST(20)|How the cross-point buttons and the fader work. The four modes are explained on page 17.|121
- EFFECTS TRANSITION SYNC|${OFFON}|Insets and titles go on or off together with the next change of picture.|121
- EFFECTS SPOT|DISABLE,ENABLE*|Holding PVW or PGM shows only that layer while you hold it.|121
- PANEL LOCK|ENTER|Locks buttons, knobs and the fader against accidents.|122
${LK.map(([n,w])=>`+ ${n}|${OFFON}|${w}|122`).join('\n')}
- AUX LINKED PGM|ENTER|Sends the program picture to the AUX buses too.|122
+ AUX LINKED PGM|OFF*,AUTO LINK,MANUAL LINK|AUTO LINK follows the program. With both links, pressing an AUX button breaks the link for a while.|122
${L(1,3,i=>`+ AUX ${i}|---*,OFF,ON|Whether AUX ${i} takes part.|122`)}
- CUT SW ASSIGN|◀AUTO TAKE,◀AUTO TAKE▶,◀CUT,◀CUT▶*,◀TRANSFORM|Job of the CUT button. An arrow shows the bus it goes to.|123|PANEL OPERATION=A/B
- AUTO SW ASSIGN|AUTO TAKE▶,◀AUTO TAKE▶*,CUT▶,◀CUT▶,TRANSFORM▶|Job of the AUTO button.|123|PANEL OPERATION=A/B
- OUTPUT FADE: VIDEO FADE|N/A,BLACK*,WHITE,AUX 1,AUX 2,AUX 3|What the picture fades to.|123
- OUTPUT FADE: AUDIO FADE|DISABLE,ENABLE*|Fades the sound too.|123
- USER SW ASSIGN|ENTER|Jobs of the four USER buttons.|124
${L(1,4,i=>`+ USER ${i} SW: CATEGORY|${d(UF,['FREEZE','AUTO SWITCHING','REC CONTROL','CAMERA CONTROL'][i-1])}|Job of USER button ${i}. The jobs and their values are on page 124.|124`)}
- MONITOR SW ASSIGN|ENTER|Pictures behind the four MONITOR buttons.|125
${L(1,4,i=>`+ MONITOR ${i} SW|${d('N/A,MULTI-VIEW,16 INPUT-VIEW,16 STILL-VIEW,PROGRAM,SUB PROGRAM,PREVIEW,AUX 1,AUX 2,AUX 3',['MULTI-VIEW','16 INPUT-VIEW','16 STILL-VIEW','PROGRAM'][i-1])}|Picture behind MONITOR ${i}. The factory setting is on page 6.|125`)}
- LED DIMMER|r:1:8:8:1:|Brightness of the buttons and lights.|125
- LCD DIMMER|r:1:8:8:1:|Brightness of the built-in monitor.|125
- ON SCREEN MENU|UPPER LEFT*,UPPER RIGHT,LOWER LEFT,LOWER RIGHT|Corner where the menu appears.|125
- TALLY FRAME|${ONOFF}|Red and green frames on the monitor.|125
- AUX/SOURCE INDICATOR|${ONOFF}|Marks the inputs that feed an AUX bus, inset or title.|125
- REC INDICATOR|${ONOFF}|Shows when a connected camera that supports it is recording.|125
- AUDIO LEVEL METER|${ONOFF}|Level meters on the monitor.|125
- LEVEL METER: MASTER OUTPUT|OFF,LEFT,RIGHT*|Where this meter stands in the multi-view.|125
${L(1,3,i=>`- LEVEL METER: AUX ${i}|OFF,LEFT*,RIGHT|Where this meter stands in the multi-view.|125`)}
- LEVEL METER: USB OUT|OFF,LEFT*,RIGHT|Where this meter stands in the multi-view.|125
- LEVEL METER: AUDIO IN/USB/Bluetooth|OFF*,LOWER,UPPER|Where these meters stand in the multi-view.|125
- MULTI-VIEW LABEL|${ONOFF}|Names in the pictures.|125
- MULTI-VIEW LABEL: AUTO HIDE|${ONOFF}|Hides the names while the menu is open.|125
- MULTI-VIEW LABEL EDIT|${d(ALL,'HDMI 1')},PGM,SUB PGM,PVW,AUX 1,AUX 2,AUX 3,DSK 1,DSK 2|Choose a name and press VALUE to change it.|125|!
- MULTI-VIEW LABEL SIZE|SMALL,NORMAL*|Size of the names.|125
- MULTI-VIEW LAYOUT: LEFT|PROGRAM,SUB PROGRAM,PREVIEW*,AUX 1,AUX 2,AUX 3,DSK 1,DSK 2,BLACK|Large picture on the left.|125
- MULTI-VIEW LAYOUT: RIGHT|PROGRAM*,SUB PROGRAM,PREVIEW,AUX 1,AUX 2,AUX 3,DSK 1,DSK 2,BLACK|Large picture on the right.|125
- 16 INPUT-VIEW LAYOUT|ENTER|Which input stands where in the 16 INPUT-VIEW.|126
${L(1,16,i=>`+ INPUT ${i}|${d('N/A,'+SRC,i<9?'HDMI '+i:'SDI '+(i-8))}|Source in place ${i}.|126`)}
- HDMI OUT 3 OSD|ENTER|What is laid over the picture on HDMI OUT 3.|126
+ ON SCREEN MENU|${ONOFF}|The menu.|126
+ TALLY FRAME|${ONOFF}|The tally frames.|126
+ LABEL/LEVEL METER/INDICATOR|${ONOFF}|Names, meters and marks.|126
- AUTO INPUT DETECT|${OFFON}|Switches to another input when the picture on air is lost.|126
- TEST PATTERN: PATTERN|OFF*,75% COLOR BAR,100% COLOR BAR,RAMP,STEP,HATCH|Sends a test pattern.|126
- TEST PATTERN: MOTION|DISABLE*,SLOW,FAST|Lets the pattern move.|126
- TEST TONE: LEVEL|OFF*,-20dB,-10dB,0dB|Sends a test tone at this level.|126
- TEST TONE: FREQUENCY L|500Hz,1kHz*,2kHz|Pitch of the left channel.|126
- TEST TONE: FREQUENCY R|500Hz,1kHz*,2kHz|Pitch of the right channel.|126
- VIDEO FADER CALIBRATE|ENTER|Adjusts the fader when a change no longer reaches 100%.|126
- FACTORY RESET|EXEC|Returns everything to the factory settings.|126
- VERSION|INFO:|Version of the system program.|126`;
const cats=[];let c,s,last;
for(const l of src.split('\n')){if(!l)continue;const k=l[0],f=l.slice(2).split('|');
 if(k=='='){c={no:+f[0],n:f[1],p:+f[2],what:f[3],subs:[]};cats.push(c);s=null}
 else if(k=='>'){s={names:f[0].split(';'),p:+f[1],items:[]};c.subs.push(s)}
 else{if(!s){s={names:[''],p:c.p,items:[]};c.subs.push(s)}
  const o={n:f[0],raw:f[1],what:f[2],p:+f[3]},w=f[4]||'';if(!(o.p>87))throw Error('menu line '+l);if(w=='!')o.ask=1;else if(w){const i=w.indexOf('=');o.when=[w.slice(0,i),w.slice(i+1).split(',')]}
  if(o.raw=='ENTER'){o.t='enter';o.sub=[]}else if(o.raw=='EXEC')o.t='exec';else if(o.raw.startsWith('INFO:')){o.t='info';o.v=o.raw.slice(5)}
  else if(o.raw.startsWith('r:')){const r=o.raw.split(':'),q=x=>x=='INF'?-80.1:+x;Object.assign(o,{t:'range',inf:r[1]=='INF',min:q(r[1]),def:q(r[2]),max:+r[3],step:+r[4],u:r[5]||''})}
  else{o.t='opt';let a=o.raw.split(',');const i=a.findIndex(x=>x.endsWith('*')&&x!='*');o.nodef=i<0;a=a.map(x=>x.replace(/\*$/,''));o.o=a;o.def=a[Math.max(0,i)]}
  delete o.raw;if(k=='+')last.sub.push(o);else{s.items.push(o);if(o.t=='enter')last=o}}}
/* the manual writes -INF for silence and gives no number below which that starts */
const fmt=(o,v)=>{if(o.t!='range')return v;if(o.inf&&v<=o.min)return '-INFdB';if(o.u=='+')return (v>0?'+':'')+v;if(o.u=='Hz')return v<1000?v+'Hz':(v/1000).toFixed(v<10000?2:1)+'kHz';return (Math.round(v*10)/10).toFixed(o.step<1?1:0)+(o.u||'')};
window.V160MENU={cats,fmt,
 opts:o=>o.t=='opt'?(o.o.length>16?o.o.slice(0,3).join(', ')+' … '+o.o.at(-1):o.o.join(', '))+(o.ask||o.o[0]=='---'&&o.o.length<2?'':o.nodef?'. The manual gives no default.':'. Default: '+o.def):o.t=='range'?`${fmt(o,o.min)} to ${fmt(o,o.max)}. Default: ${fmt(o,o.def)}`:o.t=='exec'?'Press VALUE to run it':''};
}

/* Roland VR-6HD menu, from the Reference Manual (pages 103 to 153). Used by the guide and by the practice panel.
   = number|Category|page|what       > Tile|Name(s) of the tabs, split by ;|page
   - Name|values|what|page|only when Item=a,b&Other=c (! = asks before it runs)     + Name... belongs to the ENTER item above it
   values: a,b*,c (* = default)   ~a (no default printed, this is what the manual's picture shows)   r:min:default:max:step:unit (min INF = silent, default ~x or empty)
   BY:Item:TABLE (the choices depend on that item)   ENTER   EXEC   INFO:text */
{
const N=(a,b,f)=>Array.from({length:b-a+1},(_,i)=>f(a+i)),L=(a,b,f)=>N(a,b,f).join('\n'),J=(a,b,f)=>N(a,b,f).join(','),d=(s,v)=>s.split(',').map(x=>x==v?x+'*':x).join(',');
const OF='OFF*,ON',ON='OFF,ON*',DI='DISABLE*,ENABLE',EN='DISABLE,ENABLE*',C8='WHITE,YELLOW,CYAN,GREEN,MAGENTA,RED,BLUE,BLACK,CUSTOM',VI=J(1,6,i=>'VIDEO '+i),ST=J(1,16,i=>'STILL '+i),VP='V.PLAYER/SRT IN',INP=J(1,6,i=>'INPUT '+i),SRC=`${VI},${ST},${VP},${INP}`,ASN=`${VI},${ST},${VP},N/A`;
const BUS='PROGRAM,SUB PROGRAM,PREVIEW,AUX,DSK SOURCE,MULTI-VIEW,STILL-VIEW',AIn=['AUDIO IN 1','AUDIO IN 2','AUDIO IN 3','AUDIO IN 4','AUDIO IN 5','AUDIO IN 6','AUDIO IN 7/8'],MORE=['USB IN','Bluetooth IN','AUDIO PLAYER'],VIN=N(1,6,i=>'VIDEO IN '+i),AIN=[...AIn,...MORE,...VI.split(','),VP].join(','),B3='MAIN BUS,AUX 1 BUS,AUX 2 BUS',B4=B3+',MONITOR BUS',AO=B3+',USB OUT,STREAM/RECORD,MONITOR BUS';
const RAT='1.00:1,1.12:1,1.25:1,1.40:1,1.60:1,1.80:1,2.00:1,2.50:1*,3.20:1,4.00:1,5.60:1,8.00:1,16.0:1,INF:1',T4='r:0:1:4:.1:sec',PAT='OFF*,COLOR BARS 75%,COLOR BARS100%,RAMP,STEP,HATCH,DIAMOND,CIRCLE,COLOR BARS 75%-SP,COLOR BARS100%-SP,RAMP-SP,STEP-SP,HATCH-SP',SEC='OFF,'+J(1,120,i=>i+'sec'+(i==5?'*':''));
const MEM=(k)=>J(1,32,i=>`${i}: ${i<7?'DEMO ':'MEMORY '}${i}${i==k?'*':''}`),MAC=k=>J(1,100,i=>`${i}: ${i<7?'DEMO ':'MACRO '}${i}${i==k?'*':''}`);
/* ---------- what a foot switch, a GPI, a key or a dashboard button can do ---------- */
const NR='NORMAL,REVERSE',cam='MODE,PAN LEFT,PAN RIGHT,TILT DOWN,TILT UP,ZOOM WIDE (SLOW),ZOOM WIDE (FAST),ZOOM TELE (SLOW),ZOOM TELE (FAST),FOCUS NEAR,FOCUS FAR,AUTO FOCUS,AUTO EXPOSURE',GP='SELECT NEXT CONTENT,'+J(1,124,i=>'SELECT CONTENT '+i)+',HIDE FRONT CONTENTS,HIDE BACKGROUND CONTENTS,ON AIR SWITCH',GPO=J(1,16,i=>'GPO '+i),M32=J(1,32,i=>'MEMORY '+i),M100=J(1,100,i=>'MACRO '+i),BTN='CUT BUTTON,AUTO BUTTON,MIX BUTTON,WIPE BUTTON,SPLIT BUTTON,PinP & KEY 1 PVW BUTTON,PinP & KEY 2 PVW BUTTON,PinP & KEY 1 PGM BUTTON,PinP & KEY 2 PGM BUTTON,DSK PVW BUTTON,DSK PGM BUTTON,'+J(1,3,i=>`AUDIO EFFECT ${i} BUTTON`)+','+J(1,6,i=>`AUDIO PLAYER ${i} PAD`);
const job=(ch,cm)=>({'N/A':'','PGM CH SELECT':ch,'PST CH SELECT':ch,'AUX CH SELECT':ch,...Object.fromEntries(N(1,6,i=>[`INPUT ${i} ASSIGN`,ASN])),'STILL OUTPUT':ST,'VIDEO PLAYER OUTPUT':'','PinP & KEY 1 SOURCE':SRC,'PinP & KEY 2 SOURCE':SRC,'DSK SOURCE':SRC,'BUTTON CONTROL':BTN,'AUDIO INPUT MUTE':AIN,'AUDIO OUTPUT MUTE':AO,'AUDIO INPUT SOLO':AIN,'AUDIO OUTPUT SOLO':B3,'VOICE CHANGER':'AUDIO IN 1,AUDIO IN 2','AUTO MIXING':'','REVERB(MOMENTARY)':'','REVERB(ALTERNATE)':'','OUTPUT FADE':'','LOAD MEMORY':M32,'INPUT SCAN':NR,'SCENE MEMORY SCAN':NR,'PinP & KEY 1 SCAN':NR,'PinP & KEY 2 SCAN':NR,'DSK SCAN':NR,'MACRO EXECUTE':M100,SEQUENCER:'MODE ON/OFF,NEXT,PREVIOUS,AUTO SEQUENCE','GPO (ONE SHOT)':GPO,'GPO (ALTERNATE)':GPO,...(cm?{'CAMERA CONTROL':cam}:{}),'GRAPHICS PRESENTER':GP});
const GPI=job(SRC),CTL=job(INP,1),EXP={'N/A':'','VIDEO FADER':'FADE,CUT','STILL OUTPUT':ST,'VIDEO PLAYER OUTPUT':'','AUDIO INPUT LEVEL':AIN,'AUDIO OUTPUT LEVEL':AO,'VOICE CHANGER':J(1,2,i=>`AUDIO IN ${i} PITCH,AUDIO IN ${i} FORMANT,AUDIO IN ${i} MIX`),'REVERB LEVEL':''};
const USR={'N/A':'',FREEZE:'','AUTO SWITCHING':'AUTO SWITCHING,BEAT SYNC TAP','INPUT ASSIGN':INP,'STILL OUTPUT':ST,'VIDEO PLAYER OUTPUT':'','LOAD MEMORY':M32,'INPUT SCAN':NR,'SCENE MEMORY SCAN':NR,'PinP & KEY 1 SCAN':NR,'PinP & KEY 2 SCAN':NR,'DSK SCAN':NR,'EXTERNAL REC CONTROL':'','MACRO EXECUTE':M100,SEQUENCER:'','STREAM/RECORD':'SETUP,START/STOP,SAFETY IMAGE','VIDEO PLAYER/SRT IN':'SETUP,START/PAUSE/STOP','GPO (ONE SHOT)':GPO,'GPO (ALTERNATE)':GPO,'CAMERA CONTROL':cam,'G.PRESENTER':'SELECT NEXT,'+J(1,124,i=>'SELECT '+i)+',HIDE FRONT,HIDE BACKGROUND,ON AIR SWITCH','BLUETOOTH CONTROL':'',SYSTEM:'EFFECTS TRANSITION SYNC,PANEL OPERATION'};
const EFF={'N/A':'','AUDIO INPUT MUTE':AIN,'AUDIO OUTPUT MUTE':AO,'AUDIO INPUT SOLO':AIN,'AUDIO OUTPUT SOLO':B3,HPF:AIN,'ECHO CANCELLER':'AUDIO IN 1,AUDIO IN 2','ANTI-FEEDBACK':'AUDIO IN 1,AUDIO IN 2','NOISE GATE':AIN,'DE-ESSER':AIn.slice(0,6).join(','),COMPRESSOR:AIN,'AUDIO IN EQ':AIN,'AUDIO OUT EQ':B3+',USB OUT,STREAM/RECORD','AUDIO OUT GEQ':B3,'VOICE CHANGER':'AUDIO IN 1,AUDIO IN 2','AUTO MIXING':'','REVERB(MOMENTARY)':'','REVERB(ALTERNATE)':'','AUDIO OUT COMP/LMT':B3,'LOUDNESS AUTO GAIN CONTROL':'','ADAPTIVE NOISE REDUCTION':''};
const T1=o=>a=>{const l=o[a];return l?l.split(','):['---']},TABLE={GPI:T1(GPI),CTL:T1(CTL),EXP:T1(EXP),USR:T1(USR),EFF:T1(EFF)};
/* ---------- blocks that come back ---------- */
const PIC=(p,a,b,w='')=>[['BRIGHTNESS','How light the picture is.',a,b],['CONTRAST','Difference between light and dark.',a,b],['SATURATION','Strength of the colours.',a,b],['RED','Red level.',-64,63],['GREEN','Green level.',-64,63],['BLUE','Blue level.',-64,63]].map(([n,t,x,y])=>`- ${n}|r:${x}:0:${y}:1:|${t}|${p}${w}`).join('\n');
const BAND=[['Lo','low',100,20,2000],['Lo-Mid','low-middle',500,20,20000],['Hi-Mid','high-middle',2000,20,20000],['Hi','high',10000,1000,20000]];
const EQ=p=>`- EQUALIZER|${OF}|Turns the four-band tone control on.|${p}\n`+BAND.map(([n,t,v,a,b])=>`- EQ ${n} FREQUENCY|r:${a}:${v}:${b}:1:Hz|Centre of the ${t} band.|${p}\n- EQ ${n} GAIN|r:-12:0:12:.1:dB|More or less of the ${t} band.|${p}${n.includes('-')?`\n- EQ ${n} Q|r:.5:1:16:.1:|Width of the ${t} band.|${p}`:''}`).join('\n');
const CMP=(p,x='COMPRESSOR',w='')=>`- ${x} THRESHOLD|r:-50:-8:0:1:dB|Sound above this level is compressed.|${p}${w}
- ${x} RATIO|${RAT}|How strongly it is compressed. 1.00:1 does nothing.|${p}${w}
- ${x} ATTACK|r:0:30:100:1:ms|How soon compression starts.|${p}${w}
- ${x} RELEASE|r:30:250:5000:10:ms|How long it goes on after the sound has dropped.|${p}${w}
- ${x} MAKEUP GAIN|r:-40:0:40:1:dB|Volume after the compressor.|${p}${w}`;
const DLY=p=>`- DELAY|r:0:0:500:.1:msec|Delays the sound, to match late video.|${p}`,LV=(v,t,p,n='INPUT LEVEL')=>`- ${n}|r:INF:${v}:10:.1:dB|${t}|${p}`;
const AUXS=p=>[1,2].map(i=>`- AUX ${i} SEND POINT|DRY,PRE FADER*,POST FADER|Where the sound for AUX ${i} is taken: without effects, with effects before the fader, or after the fader.|${p}
- AUX ${i} SEND LEVEL|r:INF:INF:10:.1:dB|How much goes to the AUX ${i} mix.|${p}`).join('\n')+`\n- MAIN SEND|${ON}|Sends the sound to the main mix.|${p}`;
/* one sound input. k: 1 = AUDIO IN 1/2, 2 = AUDIO IN 3 to 6, 3 = other (mono), e: video input */
const CH=(a,b,c,k,lev,h=a)=>`- SOLO|${OF}|Lets you hear only this sound in the headphones.|${a}
- INPUT MUTE|${OF}|Silences this input.|${a}
${LV(lev,'Volume of this input.'+(k<3?' The fader does the same.':''),a)}
${k<3?`- ANALOG GAIN|r:0:0:68:1:dB|Gain of the microphone or line input.|${a}\n`:''}- DIGITAL GAIN|r:-42:0:42:.1:dB|Gain after the sound has become digital.|${a}
${k<3?`- PHANTOM +48V|${OF}|Power for condenser microphones on the XLR socket. Goes OFF by itself when you change STEREO LINK.|${a}
- PAN|LEFT,CENTER*,RIGHT|Places the sound left or right. The manual does not print the steps in between.|${a}|STEREO LINK=OFF
- STEREO LINK|${OF}|Makes one stereo channel of this input and its neighbour. The settings of the first are copied to the second.|${a}`:`- MONO|OFF*,L ONLY,R ONLY,LR Mix|Makes mono sound of a stereo input.|${a}`}
${DLY(a)}
- REVERB SEND|r:0:0:127:1:|How much goes to the reverb.|${a}
- EFFECT PRESET|DEFAULT*,MEETING,INTERVIEW,AMBIENT MIC,WINDY FIELD|A ready-made setting of the low cut, compressor and equaliser. It overwrites those settings.|${a}
- NOISE GATE|${OF}|Removes sound below a set level, such as hiss in silences.|${a}
- NOISE GATE THRESHOLD|r:-80:-48:0:1:dB|Sound below this level is removed.|${a}
- NOISE GATE RELEASE|r:30:500:5000:10:ms|How long until the sound is fully gone.|${a}
- COMPRESSOR|${OF}|Makes loud and soft parts more alike.|${a}
${CMP(a)}
${EQ(b)}
- HIGH PASS FILTER|${OF}|Cuts rumble and other low sound.|${h>a?h:b}
- HPF FREQUENCY|r:20:80:1000:1:Hz|Where the cut starts.|${h>a?h:b}
${AUXS(c)}${k==1?`
- ECHO CANCELLER|${OF}|Removes the echo of your own voice in a web meeting with a speaker and a microphone.|${c}
- ECHO CANCELLER DEPTH|r:1:5:10:1:|How strongly it works.|${c}
- ANTI-FEEDBACK|${OF}|Suppresses howling.|${c}`:''}${k<3?`
- DE-ESSER|${OF}|Softens sharp s sounds.|${c}
- DE-ESSER SENS|r:0:80:100:1:|How easily an s sound is detected.|${c}
- DE-ESSER DEPTH|r:0:64:100:1:|How strongly it works.|${c}`:''}${k==1?`
- VOICE CHANGER|${OF}|Changes pitch and character of a voice.|${c}
- VOICE CHANGER PITCH|r:-12:12:12:1:|Pitch in semitone steps. 0 is the original pitch.|${c}
- VOICE CHANGER FORMANT|r:-10:4:10:1:|Character of the voice: below 0 more masculine, above 0 more feminine.|${c}
- VOICE CHANGER ROBOT|${OF}|Holds the voice at one pitch, like a robot.|${c}
- VOICE CHANGER MIX|r:0:100:100:1:|Balance between the plain voice (0) and the changed voice (100).|${c}`:''}${k==4?`
- EMBEDDED AUDIO CH|CH 1-2,CH 3-4,CH 5-6,CH 7-8|Which pair of sound channels of the HDMI signal is used.|130`:''}`;
const GEQ=['25 Hz','40Hz','63 Hz','100Hz','160Hz','250Hz','400Hz','630Hz','1kHz','1.6kHz','2.5kHz','4kHz','6.3kHz','10kHz','16kHz'],GQ=p=>`- GEQ|${OF}|Turns the 15-band graphic equaliser on.|${p}
- GEQ SETUP|ENTER|The 15 bands.|${p}
+ ALL FLAT|EXEC|Sets all bands to 0.0 dB.|${p}
${GEQ.map(x=>`+ ${x}|r:-15:0:15:.1:dB|More or less of this band.|${p}`).join('\n')}`;
const CL=p=>`- COMPRESSOR/LIMITER|${OF}|Turns the compressor or limiter on.|${p}
- COMP/LIMITER TYPE|COMPRESSOR*,LIMITER|A compressor evens out the volume. A limiter keeps the sound below a level.|${p}
${CMP(p,'COMPRESSOR','|COMP/LIMITER TYPE=COMPRESSOR')}
- LIMITER THRESHOLD|r:-40:-6:0:1:dB|The sound stays below this level.|${p}|COMP/LIMITER TYPE=LIMITER`;
const SOLO=p=>`- SOLO|${OF}|Lets you hear only this mix in the headphones.|${p}`,MUTE=p=>`- MUTE|${OF}|Silences this output.|${p}`;
const CHR=(p,x,w)=>`- ${x}COLOR|GREEN,BLUE*|The colour that is removed. For another colour use SAMPLING MARKER MODE.|${p}|${w}
- ${x}HUE WIDTH|r:-30:0:30:1:|How wide a range of hue is removed.|${p}|${w}
- ${x}HUE FINE|r:0:240:360:1:|Middle of that hue range.|${p}|${w}
- ${x}SATURATION WIDTH|r:-128:0:127:1:|How wide a range of saturation is removed.|${p}|${w}
- ${x}SATURATION FINE|r:0:0:255:1:|Middle of that range.|${p}|${w}
- ${x}VALUE WIDTH|r:-128:0:127:1:|How wide a range of brightness is removed.|${p}|${w}
- ${x}VALUE FINE|r:0:0:255:1:|Middle of that range.|${p}|${w}
- ${x}DESPILL|${ON}|Removes the coloured glow at the edges.|${p}|${w}`;
const scanT=(l,p,w)=>l.map(x=>`- ${x} TIME|${SEC}|How long ${x} stays. OFF skips it.|${p}|${w}`).join('\n');
const ALLIN=[...AIn,...MORE,VP,...VIN],AIPATH=x=>`AUDIO/${x}`;
const OO='~OFF,ON';
const src=`= 1|VIDEO|103|Inputs, outputs, and what is routed where.
> INPUT|${VIN.join(';')}|103
- INPUT STATUS|INFO:NO SIGNAL|Format and size of the picture that comes in. There is no signal in this practice panel.|103
- TEST PATTERN|${PAT}|Shows a test pattern on this input. INPUT STATUS and the lines from COLOR SPACE to BLUE do nothing meanwhile.|103
- COLOR SPACE|AUTO*,RGB(0-255),RGB(16-235),YPbPr(SD),YPbPr(HD)|How the colours of this input are coded.|103
- FLICKER FILTER|${OF}|Reduces flicker.|103
- FLIP H|${OF}|Swaps left and right.|103
- FLIP V|${OF}|Swaps top and bottom.|103
- EDID|INTERNAL*,SVGA (800 x 600),XGA (1024 x 768),WXGA (1280 x 800),FWXGA (1366 x 768),SXGA (1280 x 1024),SXGA+ (1400 x 1050),UXGA (1600 x 1200),WUXGA (1920 x 1200),720p,1080i,1080p|The format that the switcher asks the source to send. INTERNAL offers all formats it can take.|103
- ZOOM|r:10:100:1000:.1:%|Size of the picture.|103
- SCALING TYPE|FULL*,LETTERBOX,CROP,DOT BY DOT,MANUAL|How the picture fills the screen: stretched, with bars, cut off, unscaled or by hand.|103
- MANUAL SIZE H|r:-2000:0:2000:1:|Width.|103|SCALING TYPE=MANUAL
- MANUAL SIZE V|r:-2000:0:2000:1:|Height.|103|SCALING TYPE=MANUAL
- POSITION H|r:-1920:0:1920:1:|Moves the picture sideways.|103
- POSITION V|r:-1200:0:1200:1:|Moves the picture up or down.|103
${PIC(103,-32,31)}
> INPUT|VIDEO PLAYER|103
- FLIP H|${OF}|Swaps left and right.|103
- FLIP V|${OF}|Swaps top and bottom.|103
> INPUT ASSIGN||104
${L(1,6,i=>`- INPUT ${i}|${d(ASN,'VIDEO '+i)}|Source behind VIDEO SWITCHER button ${i}.|104`)}
> LAYER SETTINGS||104
${['PinP & KEY 1','PinP & KEY 2','DSK'].map(x=>`- PROGRAM: ${x}|DISABLE,ENABLE,ALWAYS ON|Whether the final output shows this layer.|104`).join('\n')}
${['PinP & KEY 1','PinP & KEY 2','DSK'].map(x=>`- SUB PROGRAM: ${x}|${EN}|Whether the SUB PROGRAM output shows this layer.|104`).join('\n')}
${['PinP & KEY 1','PinP & KEY 2','DSK'].map(x=>`- AUX: ${x}|DISABLE,ENABLE,ALWAYS ON|Whether the AUX output shows this layer.|104`).join('\n')}
> OUTPUT ASSIGN||105
- VIDEO OUT 1|${d(BUS,'PROGRAM')}|What VIDEO OUT 1 sends.|105
- VIDEO OUT 2|${d(BUS,'PREVIEW')}|What VIDEO OUT 2 sends.|105
- VIDEO OUT 3|${d(BUS,'MULTI-VIEW')}|What VIDEO OUT 3 sends.|105
- USB OUT|${d(BUS,'PROGRAM')}|What goes to the computer over USB STREAM.|105
- STREAM/RECORD|${d(BUS,'PROGRAM')}|What is streamed over the DIRECT STREAM port and recorded.|105
- LCD MONITOR|${d(BUS+',AUDIO LEVEL','MULTI-VIEW')}|What the display of the switcher shows.|105
- AUX SOURCE|${d(SRC,'INPUT 1')}|Picture on the AUX output. In AUX mode the VIDEO SWITCHER buttons choose it too.|105
> OUTPUT|VIDEO OUT 1;VIDEO OUT 2;VIDEO OUT 3|106
- OUTPUT STATUS|INFO:NOT CONNECTED|Format of the output and whether it carries HDCP copy protection.|106
- COLOR SPACE|~YPbPr(4:4:4),YPbPr(4:2:2),RGB(0-255),RGB(16-235)|How the colours of this output are coded.|106
- DVI-D/HDMI SIGNAL|~HDMI,DVI-D|Kind of signal on this output.|106
- EXTERNAL REC CONTROL|${ON}|Lets the switcher start and stop a recorder that supports it. A USER button on the dashboard needs the record function for this.|106
${PIC(106,-64,63)}
> OUTPUT|USB OUT|106
- OUTPUT STATUS|INFO:NOT CONNECTED|Shows a USB 2.0 (HIGH SPEED) or USB 3.0 (SUPER SPEED) connection. With HDCP on it shows HDCP MASKED and nothing is sent.|106
- OUTPUT FORMAT|~YUY2 & MJPEG,YUY2|Formats that the streaming program on the computer can choose from.|106
- CONNECTION RESET|EXEC|Connects again when the picture is garbled or does not work well.|106
> FREEZE||106
- FREEZE|${OF}|Holds the incoming picture still.|106
- TYPE|ALL,~SELECT|Freezes all inputs, or only the ones you choose below.|106
${L(1,6,i=>`- VIDEO ${i}|${EN}|Whether freeze works on this input.|106|TYPE=SELECT`)}
> CAPTURE IMAGE||106
- TARGET|${ST}|Place in the unit where the still is kept.|106
- SOURCE|${VI},VIDEO PLAYER,PROGRAM,SUB PROGRAM,PREVIEW,AUX|Picture that is captured.|106
= 2|AUDIO|107|Sound inputs, sends, outputs, and automatic mixing.
> INPUT|AUDIO IN 1;AUDIO IN 2|107
${CH(107,108,108,1,'INF')}
> INPUT|AUDIO IN 3;AUDIO IN 4;AUDIO IN 5;AUDIO IN 6|109
${CH(109,110,110,2,'INF')}
> INPUT|AUDIO IN 7/8|111
${CH(111,111,112,3,'INF',112)}
> INPUT|USB IN|113
${CH(113,113,114,3,0)}
> INPUT|Bluetooth IN|115
${CH(115,115,116,3,0)}
> INPUT|AUDIO PLAYER|117
${CH(117,117,118,3,0)}
> INPUT|${VP}|119
${CH(119,119,120,3,0)}
> INPUT|${VIN.join(';')}|121
${CH(121,121,122,4,0)}
> SEND SETTINGS|MAIN BUS|123
${ALLIN.map(x=>`- ${x}: SEND|@${x}/MAIN SEND|Sends this input to the main mix.|123\n- ${x}: INPUT LEVEL|@${x}/INPUT LEVEL|Volume of this input.|123`).join('\n')}
${[1,2].map(i=>`> SEND SETTINGS|AUX ${i} BUS|123
${ALLIN.map(x=>`- ${x}: SEND POINT|@${x}/AUX ${i} SEND POINT|Without effects (DRY), with effects before the fader, or after it.|123\n- ${x}: SEND LEVEL|@${x}/AUX ${i} SEND LEVEL|How much of this input goes to AUX ${i}.|123`).join('\n')}`).join('\n')}
> OUTPUT ASSIGN||123
- AUDIO OUT 1 (XLR)|${d(B4,'MAIN BUS')}|Mix on the XLR outputs.|123
- AUDIO OUT 2 (RCA)|${d(B4,'MAIN BUS')}|Mix on the RCA outputs.|123
- PHONES OUT/MONITOR|MAIN BUS*,AUX 1,AUX 2|Mix in the headphones.|123
- USB OUT|MAIN BUS*,AUX 1,AUX 2|Mix that goes to the computer.|123
- STREAM/RECORD|MAIN BUS*,AUX 1,AUX 2|Mix that is streamed and recorded.|123
- AUDIO RECORD|MAIN BUS*,AUX 1,AUX 2|Mix for the separate sound recording.|123
${L(1,3,i=>`- VIDEO OUT ${i}|${d(B4,'MAIN BUS')}|Mix in the HDMI signal of VIDEO OUT ${i}, channels 1 and 2.|123`)}
> OUTPUT|MAIN BUS|124
${SOLO(124)}
${MUTE(124)}
${LV('INF','Volume of the main mix. The MAIN fader does the same.',124,'LEVEL')}
- REVERB|${OF}|Adds the sound of a room.|124
- REVERB LEVEL|r:0:127:127:1:|Overall depth of the reverb.|124
- REVERB TYPE|ROOM*,HALL|A room or a concert hall.|124
- REVERB SIZE|r:1:10:20:1:|Size of the room. Larger sounds longer.|124
- REVERB RETURN LEVEL|r:INF:-20:10:.1:dB|How much reverb comes back into the mix.|124
${DLY(124)}
- LOUDNESS AUTO GAIN CONTROL|${OF}|Measures the loudness and adjusts the volume to a target.|124
- INTEGRATED GAIN CONTROL|${EN}|Works on the loudness over a long time.|124
- INTEGRATED SENS|r:0:80:127:1:|How quickly the target is approached.|124
- MOMENTARY GAIN CONTROL|${EN}|Works on the loudness of the moment.|124
- MOMENTARY SENS|r:0:80:127:1:|How quickly the target is approached.|124
- TARGET LKFS|r:-34:-24:-10:1:dB|Loudness to aim for.|124
- LOUDNESS FORGET LEARNING|EXEC|Clears what the function has learned.|124
- ADAPTIVE NOISE REDUCTION|${OF}|Listens during silences and removes the steady noise.|124
- NOISE REDUCTION DEPTH|r:0:80:127:1:|How strongly noise is removed.|124
- TALKING DETECTOR|r:0:80:127:1:|How easily speech is recognised in a noisy place.|124
- AUTO LEARN|${EN}|Finds the noise automatically.|124
- MANUAL MEASURE|EXEC|Measures the noise now.|124
- NOISE FORGET LEARNING|EXEC|Clears what the function has learned.|124
- LO FREQUENCY CUT|${OF}|Cuts low sound.|124
${GQ(124)}
${CL(125)}
${EQ(125)}
${[1,2].map(i=>`> OUTPUT|AUX ${i} BUS|${125+i}
${SOLO(125+i)}
${MUTE(125+i)}
${LV(0,`Volume of the AUX ${i} mix. The AUX ${i} knob does the same.`,125+i,'LEVEL')}
- REVERB RETURN LEVEL|r:INF:INF:10:.1:dB|How much reverb comes back into this mix.|${125+i}
${DLY(125+i)}
${GQ(125+i)}
${CL(125+i)}
${EQ(125+i)}`).join('\n')}
${[['USB OUT','USB STREAM'],['STREAM/RECORD','STREAM/RECORD']].map(([a,b])=>`> OUTPUT|${a}|128
${MUTE(128)}
${LV(0,`Volume of this output. The ${b} knob does the same.`,128,'LEVEL')}
${DLY(128)}
${EQ(128)}`).join('\n')}
> OUTPUT|MONITOR/PHONES OUT|128
- MONITOR LEVEL|r:INF::10:.1:dB|Volume of the monitor mix.|128
- PHONES LEVEL|r:INF:INF:10:.1:dB|Volume of the headphones. The PHONES knob does the same.|128
> FADER ASSIGN||129
${AIn.map((x,i)=>`- INPUT FADER ${i<6?i+1:'7/8'}|${d(AIN,x)}|Sound input on this fader, with its SETUP, SOLO and MUTE buttons.|129`).join('\n')}
${[['OUTPUT FADER MAIN','MAIN BUS'],['OUTPUT KNOB AUX 1','AUX 1 BUS'],['OUTPUT KNOB AUX 2','AUX 2 BUS'],['OUTPUT KNOB USB STREAM','USB OUT'],['OUTPUT KNOB STREAM/RECORD','STREAM/RECORD']].map(([a,b])=>`- ${a}|${d(AO,b)}|Output that this ${a.includes('KNOB')?'knob':'fader'} sets.|129`).join('\n')}
> AUDIO FOLLOW||129
- ALL AUDIO FOLLOW|${OF}|Turns audio follow on or off for all video inputs at once.|129
${[...VI.split(','),VP].map(x=>`- ${x}|${OF}|ON: the sound of this source is heard only while its picture is chosen.|129`).join('\n')}
${[...AIn,...MORE].map(x=>`- ${x}|OFF*,${VI},${ST},${VP},${INP}|This sound is heard only while the chosen picture is on air. OFF: always heard.|129`).join('\n')}
- PinP&KEY 1 FOLLOW|${ON}|Whether inset 1 also counts when it is on.|129
- PinP&KEY 2 FOLLOW|${ON}|Whether inset 2 also counts when it is on.|129
- DSK FOLLOW|${ON}|Whether the DSK layer also counts when it is on.|129
> AUTO MIXING||130
- AUDIO AUTO MIXING|${OO}|Adjusts the volume of the microphones by itself, so the one that speaks comes forward.|130
${[...VIN,VP,'A.PLAYER',...AIn,'Bluetooth IN','USB IN'].map(x=>`- ${x}|${/^AUDIO/.test(x)?EN:DI}|Whether auto mixing works on this input.|130\n- ${x} WEIGHT|r:0:100:100:1:%|Priority of this input. 0 means no sound at all.|130`).join('\n')}
> AUDIO EMBEDDED||130
${['CH 3-4','CH 5-6','CH 7-8'].map(x=>`- VIDEO OUT 1-3 SEND: ${x}|~N/A,AUDIO IN 1/2,AUDIO IN 3/4,AUDIO IN 5/6,AUDIO IN 7/8,USB IN,Bluetooth IN,AUDIO PLAYER,${VIN.join(',')},${VP}|Sound input that goes along in these channels of the HDMI outputs.|130`).join('\n')}
${ALLIN.map(x=>`- ${x}|OFF,DRY,~PRE FADER,POST FADER|How this input is sent to HDMI channels 3 to 8.|130`).join('\n')}
= 3|TRANSITION|131|How one picture changes into the next.
> MIX||131
- MIX TYPE|~MIX,FAM,NAM|MIX is a normal fade. FAM keeps the brightness of both pictures. NAM shows the brightest parts first.|131
- MIX TIME|${T4}|How long the change takes.|131
> WIPE||131
- WIPE TYPE|~HORIZONTAL,VERTICAL,H-CENTER,V-CENTER,UPPER LEFT,UPPER RIGHT,LOWER LEFT,LOWER RIGHT|Shape in which the next picture comes in.|131
- WIPE TIME|${T4}|How long the change takes.|131
- DIRECTION|~NORMAL,REVERSE,ROUND TRIP|Direction of the wipe.|131
- BORDER COLOR|~${C8},SOFT EDGE|Colour of the edge. SOFT EDGE makes it blurred.|131
- EDIT|INFO:|Sets the colour of your own.|131|BORDER COLOR=CUSTOM
- BORDER WIDTH|r:0:3:14:1:|Width of the edge.|131
> SPLIT||131
- SPLIT TYPE|~SPLIT V,SPLIT H|SPLIT V puts the two pictures side by side, SPLIT H one above the other.|131
- PGM SOURCE|${d(SRC,'INPUT 1')}|Picture on the left or on top.|131
- PST SOURCE|${d(SRC,'INPUT 2')}|Picture on the right or below.|131
- CENTER POS|r:-50:0:50:.1:%|Place of the line between the two.|131
- PGM CENTER|r:-50:0:50:.1:%|Moves the left or upper picture inside its half.|131
- PST CENTER|r:-50:0:50:.1:%|Moves the right or lower picture inside its half.|131
- BORDER COLOR|~${C8}|Colour of the line.|131
- EDIT|INFO:|Sets the colour of your own.|131|BORDER COLOR=CUSTOM
- BORDER WIDTH|r:0:3:14:1:|Width of the line.|131
= 4|PinP/DSK|132|The two inset pictures and the title layer.
> PinP & KEY 1|PinP & KEY 1;PinP & KEY 2|132
- SOURCE|~${SRC}|Picture in the inset.|132
- TYPE|~PinP,LUMINANCE WHITE KEY,LUMINANCE BLACK KEY,CHROMA KEY|A plain inset, or an inset whose white, black or one colour becomes see-through.|132
- TIME|${T4}|How long the inset takes to appear or go.|132
- SIZE|r:0:35:100:.1:%|Size of the inset.|132
- POSITION H|r:-100:-40:100:.1:%|Moves the inset sideways.|132
- POSITION V|r:-100:-40:100:.1:%|Moves the inset up or down. The list prints -40.0 as factory value, the picture on page 36 shows 0.0.|132
- CROPPING H|r:0:100:100:.1:%|Width of the inset.|132
- CROPPING V|r:0:100:100:.1:%|Height of the inset.|132
- SHAPE|RECTANGLE,CIRCLE,DIAMOND|Shape of the inset.|132|TYPE=PinP
- BORDER COLOR|${C8},SOFT EDGE|Colour of the edge. SOFT EDGE makes it blurred.|132|TYPE=PinP
- EDIT|INFO:|Sets the colour of your own.|132|TYPE=PinP&BORDER COLOR=CUSTOM
- BORDER WIDTH|r:0:3:14:1:|Width of the edge.|132|TYPE=PinP
- ZOOM|r:100::400:1:%|Enlarges the video inside the inset.|132
- VIEW POSITION H|r:-50:0:50:.1:%|Which part of the video you see, sideways.|132
- VIEW POSITION V|r:-50:0:50:.1:%|Which part of the video you see, up or down.|132
- KEY LEVEL|r:0:60:255:1:|How much becomes see-through.|132|TYPE=LUMINANCE WHITE KEY,LUMINANCE BLACK KEY,CHROMA KEY
- KEY GAIN|r:0::255:1:|How soft the edge of the key is.|132|TYPE=LUMINANCE WHITE KEY,LUMINANCE BLACK KEY,CHROMA KEY
- MIX LEVEL|r:0::255:1:|How solid the keyed picture is.|132|TYPE=LUMINANCE WHITE KEY,LUMINANCE BLACK KEY,CHROMA KEY
${CHR(132,'','TYPE=CHROMA KEY').replace(/FINE\|r:0:0:255/g,'FINE|r:0::255')}
- COPY/SWAP|ENTER|Copies the settings of one inset to the other, or exchanges them.|132
- EDIT ON PREVIEW|ENTER|Edits the inset on the preview picture.|132
> DSK||133
- DSK MODE|SELF KEY*,ALPHA KEY,EXTERNAL KEY,Roland FILL+KEY|Cuts out by brightness or colour, by the transparency of a still, or with a separate key picture.|133
- DSK SOURCE|${d(SRC,'STILL 1')}|Title, logo or video that is put on top.|133|DSK MODE=SELF KEY,ALPHA KEY
- KEY SOURCE|${d(SRC,'VIDEO 5')}|Picture that gives the shape to cut out.|133|DSK MODE=EXTERNAL KEY
- FILL SOURCE|${d(SRC,'VIDEO 5')}|Picture that fills the shape.|133|DSK MODE=EXTERNAL KEY
- TIME|${T4}|How long the layer takes to appear or go.|133
- TYPE|LUMINANCE WHITE KEY,LUMINANCE BLACK KEY*,CHROMA|Makes white, black or one colour see-through.|133|DSK MODE=SELF KEY
- LEVEL|r:0:60:255:1:|How much becomes see-through.|133|DSK MODE=SELF KEY
- GAIN|r:0:0:255:1:|How soft the edge is. Not a sound control.|133|DSK MODE=SELF KEY
- MIX LEVEL|r:0:255:255:1:|How solid the layer is.|133
- FILL TYPE|BUS*,MATTE|Fills the shape with the DSK source, or with one colour.|133
- MATTE COLOR|${d(C8,'RED')}|That colour.|133
- MATTE EDIT|INFO:|Sets the colour of your own.|133|MATTE COLOR=CUSTOM
- EDGE TYPE|OFF*,BORDER,DROP,SHADOW,OUTLINE|Edge around the title.|133
- EDGE COLOR|${d(C8,'BLACK')}|Colour of that edge.|133
- EDGE EDIT|INFO:|Sets the colour of your own.|133|EDGE COLOR=CUSTOM
- EDGE WIDTH|r:0:3:7:1:|Width of that edge.|133
${CHR(133,'CHROMA: ','TYPE=CHROMA')}
- SAMPLING MARKER MODE|ENTER|Picks the key colour from the picture with a marker.|41|TYPE=CHROMA
= 5|STREAM/RECORD|134|Streaming and recording without a computer.
- TYPE|~RTMP,SRT OUT|Streams to a platform (RTMP), or sends the video to an SRT receiver.|134
- START/STOP|EXEC|Starts or stops streaming and recording.|134
${[1,2].map(i=>`- SERVICE ${i}|OFF,~CUSTOM,YouTube Live,Facebook Live,Twitch|Platform for stream ${i}.|134|TYPE=RTMP
- SERVICE ${i} URL|INFO:|Address of the streaming server.|134|TYPE=RTMP
- SERVICE ${i} STREAM KEY|INFO:|Key that belongs to your channel.|134|TYPE=RTMP
- SERVICE ${i} USE WEB APPLICATION|ENTER|Shows a code. With it you fill in the address and key on a phone or computer.|134|TYPE=RTMP`).join('\n')}
- MODE|CALLER*,LISTENER|CALLER connects to the receiver. LISTENER waits for a receiver to connect.|134|TYPE=SRT OUT
- REMOTE IP ADDRESS|INFO:0.0.0.0|Address of the receiver.|134|TYPE=SRT OUT&MODE=CALLER
- REMOTE PORT|r:0:2000:65535:1:|Port of the receiver.|134|TYPE=SRT OUT&MODE=CALLER
- LOCAL PORT|r:0:5000:65535:1:|Port on which the switcher waits.|134|TYPE=SRT OUT&MODE=LISTENER
- LATENCY|r:80:80:8000:10:msec|Buffer against lost data. The larger value of the two devices counts.|134|TYPE=SRT OUT
- STREAM ID|INFO:|The same ID as on the receiver.|134|TYPE=SRT OUT&MODE=CALLER
- ENCRYPTION|NONE*,AES-128,AES-192,AES-256|Scrambles the video. Both devices need the same setting.|134|TYPE=SRT OUT
- PASSPHRASE|INFO:---|The same on both devices. Needed with encryption.|134|TYPE=SRT OUT
- USE WEB APPLICATION|ENTER|Shows a code. With it you fill in these settings on a phone or computer.|134|TYPE=SRT OUT
- TARGET VIDEO BITRATE|r:1000:6000:20000:1000:kbps|Data rate of the picture. Higher looks better but needs a faster connection.|134
- TARGET AUDIO BITRATE|32kbps,48kbps,64kbps,96kbps,128kbps*,160kbps,192kbps,224kbps,256kbps|Data rate of the sound.|134
- VIDEO REC|${OF}|Records an MP4 file.|135
- AUDIO REC|${OF}|Records a WAV file.|135
- ENCODE PROFILE|HIGH*,MAIN,BASELINE|Profile of the video coding.|135
- ENCODE MODE|RESOLUTION*,MOTION|RESOLUTION suits presentations, MOTION suits sports and games.|135
- STREAM DELAY|OFF*,${N(1,12,i=>i*5+'sec').join(',')}|Sends the stream later, so you can hide a mistake with a still (safety delay). Page 66 calls it SAFETY DELAY.|135
- IMPORT STILL IMAGE|EXEC|Loads the still for the safety delay.|135
- SAFETY IMAGE FILE NAME|INFO:|Name of that still.|135
= 6|VIDEO PLAYER/SRT IN|136|Plays a video file, or takes in video over the network.
- TYPE|~VIDEO PLAYER,SRT IN|Plays a file from storage, or receives SRT video.|136
- IMPORT|ENTER|Loads a video file.|136|TYPE=VIDEO PLAYER
- NAME|INFO:|Name of the loaded file.|136|TYPE=VIDEO PLAYER
- DURATION|INFO:|Length of the loaded file.|136|TYPE=VIDEO PLAYER
- SKIP BACKWARD TIME|INFO:10 sec|How far one press goes back. The list prints 0.0 to 5.0 sec, the picture on page 30 shows 10 sec.|136|TYPE=VIDEO PLAYER
- SKIP FORWARD TIME|INFO:10 sec|How far one press goes on. The list prints 0.0 to 5.0 sec, the picture on page 30 shows 10 sec.|136|TYPE=VIDEO PLAYER
- LEVEL|r:INF:0:10:.1:dB|Volume of the video.|136|TYPE=VIDEO PLAYER
- REPEAT|OFF,ON|Plays the video again and again.|136|TYPE=VIDEO PLAYER
- START/STOP|~STOPPED,STARTED|Starts or stops the SRT input.|136|TYPE=SRT IN
- MODE|CALLER*,LISTENER|CALLER connects to the sender. LISTENER waits for it.|136|TYPE=SRT IN
- CAPACITY|STANDARD*,HIGH|STANDARD takes up to 10 Mbps, HIGH up to 20 Mbps and 1080p at 50 to 60 frames. HIGH does not work together with streaming or recording.|136|TYPE=SRT IN
- REMOTE IP ADDRESS|INFO:0.0.0.0|Address of the sender.|136|TYPE=SRT IN&MODE=CALLER
- REMOTE PORT|r:0:5000:65535:1:|Port of the sender.|136|TYPE=SRT IN&MODE=CALLER
- LOCAL PORT|r:0:2000:65535:1:|Port on which the switcher waits.|136|TYPE=SRT IN&MODE=LISTENER
- LATENCY|r:80:80:8000:10:msec|Buffer against lost data. The larger value of the two devices counts.|136|TYPE=SRT IN
- STREAM ID|INFO:|The same ID as on the sender.|136|TYPE=SRT IN&MODE=CALLER
- PASSPHRASE|INFO:---|The same as on the sender.|136|TYPE=SRT IN
- USE WEB APPLICATION|ENTER|Shows a code. With it you fill in these settings on a phone or computer.|136|TYPE=SRT IN
- MIXER INPUT|ENTER|Jumps to the sound settings of the video player.|137
- INPUT ASSIGN|ENTER|Jumps to the list that puts sources on the buttons.|137
= 7|Roland FILL+KEY|137|For titles from the Graphics Presenter program.
- MODE|${OF}|Turns the mode on. DSK MODE then changes to Roland FILL+KEY by itself, and VIDEO IN 6 cannot be adjusted.|137
= 8|AUDIO PLAYER|137|Sound files on the six pads.
- AUDIO PLAYER BANK|BANK A*,BANK B|Two sets of six sounds.|137
${L(1,6,i=>`- AUDIO PLAYER ${i}|ENTER|The sound file on pad ${i}.|137
+ IMPORT|EXEC|Loads a sound file.|137
+ NAME|INFO:|Name of the sound.|137
+ DURATION|INFO:00:00:00|Length of the sound.|137
+ OFFSET TIME|INFO:0.0|Where in the sound it starts.|137
+ LEVEL|r:INF:0:10:.1:dB|Volume of this sound.|137
+ FADE IN TIME|r:0:0:10:.1:sec|How long it fades in.|137
+ FADE OUT TIME|r:0:0:10:.1:sec|How long it fades out.|137
+ REPEAT|${OF}|Plays the sound again and again.|137
+ PAD MODE|LATCH*,PAUSE,REPLAY,MOMENTARY|LATCH: press to play, press to stop. PAUSE: goes on where it stopped. REPLAY: starts again at each press. MOMENTARY: plays while you hold the pad.|137
+ PAD COLOR|WHITE*,RED,GREEN,BLUE,YELLOW,MAGENTA,CYAN,DARK ORANGE,TURQUOISE GREEN,PURPLE|Colour of the pad.|137
+ PLAYING MODE|BGM*,SE,SOLO|How the sound plays together with other sounds.|137
+ COPY|EXEC|Copies the settings of this pad to another.|137
+ SWAP|EXEC|Exchanges two pads.|137
+ INITIALIZE|EXEC|Clears the settings of this pad.|137`)}
- MIXER INPUT|ENTER|Jumps to the sound settings of the audio player.|137
= 9|MEMORY/MACRO/SEQ|138|Saved setups, recorded steps and the running order.
> SCENE MEMORY||138
- START UP|LAST MEMORY*,${MEM()}|What is loaded when you turn the switcher on.|138
- PRIORITY|MEMORY*,PANEL|Whether the memory or the position of the controls counts.|138
- MEMORY PROTECT|${OF}|Stops memories from being saved or cleared. A factory reset still erases them.|138
- LOAD FROM STORAGE|ENTER|Loads memories from the SD card or USB drive.|138
- SAVE TO STORAGE|ENTER|Saves memories to the SD card or USB drive.|138
- BUTTON ASSIGN|ENTER|Which memory is on which VIDEO SWITCHER button.|138
${L(1,6,i=>`+ VIDEO SWITCHER ${i} BUTTON|${MEM(i)}|Memory on button ${i} in SCENE MEMORY mode.|138`)}
- FADE TIME|r:0:0:4:.1:sec|How long the change takes when you recall a memory.|138
- FADE: MIX/WIPE|${ON}|Uses the transition effect when you recall a memory.|138
- FADE: PinP & KEY 1|${ON}|Fades inset 1 in.|138
- FADE: PinP & KEY 2|${ON}|Fades inset 2 in.|138
- FADE: DSK|${ON}|Fades the title layer in.|138
- LOAD PARAMETERS|ENTER|Which parts of a memory are recalled. Parts that are OFF stay as they are.|138
${['VIDEO ASSIGN','VIDEO INPUT','VIDEO OUTPUT','TRANSITION ALL','TRANSITION TYPE','MIX','WIPE','SPLIT','PinP & KEY ALL','PinP & KEY 1','PinP & KEY 2','DSK','INPUT SELECT','AUX SOURCE','AUDIO FADER/KNOB ASSIGN','AUDIO INPUT','AUDIO OUTPUT','AUDIO FOLLOW','AUDIO AUTO MIXING'].map((x,i)=>`+ ${x}|${i<14?ON:OF}|Whether this part is recalled.|138`).join('\n')}
> MACRO||139
- LOAD FROM STORAGE|ENTER|Loads macros from the SD card or USB drive.|139
- SAVE TO STORAGE|ENTER|Saves macros to the SD card or USB drive.|139
- BUTTON ASSIGN|ENTER|Which macro is on which VIDEO SWITCHER button.|139
${L(1,6,i=>`+ VIDEO SWITCHER ${i} BUTTON|${MAC(i)}|Macro on button ${i} in MACRO mode.|139`)}
- INITIALIZE|EXEC|Clears the macros.|139|!
> SEQUENCER||139
- LIST EDIT|ENTER|Makes the running order.|86
- SEQUENCER|${OF}|Turns the sequencer on. AUTO then goes to the next step and CUT to the previous one.|139
- REPEAT EXECUTE|${OF}|Starts again after the last step.|139|SEQUENCER=ON
- AUTO SEQUENCE|${OF}|Runs the steps by itself.|139|SEQUENCER=ON
- LOAD FROM STORAGE|ENTER|Loads a running order.|139
- SAVE TO STORAGE|ENTER|Saves the running order.|139
- INITIALIZE|EXEC|Clears the running order.|139|!
= 10|STILL IMAGE|139|Pictures kept in the switcher.
- LOAD: STILL IMAGE|${d(ST,'STILL 1')}|Place in the switcher for the picture you load.|139
- LOAD FROM STORAGE|ENTER|Loads a BMP, PNG or JPEG picture in 24-bit colour. A PNG can have transparency.|139
- SAVE: STILL IMAGE|${d(ST,'STILL 1')}|Picture that you save.|139
- SAVE TO STORAGE|ENTER|Saves a still to the SD card or USB drive. Not possible for stills captured with HDCP on.|139
- SAVE TO INTERNAL STORAGE|ENABLE*,DISABLE|DISABLE: captured stills are gone when you turn the power off.|139
- DELETE STILL IMAGE|EXEC|Deletes one still.|139|!
- DELETE ALL STILL IMAGES|EXEC|Deletes all stills.|139|!
= 11|AUTO SWITCHING|140|Lets the switcher change pictures by itself.
- AUTO SWITCHING|${OF}|Turns automatic switching on.|140
- TYPE|INPUT SCAN*,SCENE MEMORY SCAN,BEAT SYNC,VIDEO FOLLOWS AUDIO,PinP & KEY 1 SCAN,PinP & KEY 2 SCAN,DSK SCAN|By time, to the beat of music, or to the microphone that is speaking.|140
- SCAN SEQUENCE|NORMAL*,REVERSE,RANDOM|Order: up, down or at random. Inputs without a picture and empty memories are skipped.|140|TYPE=INPUT SCAN,SCENE MEMORY SCAN,BEAT SYNC,PinP & KEY 1 SCAN,PinP & KEY 2 SCAN,DSK SCAN
- SYNC SOURCE|${d(AIN,'AUDIO PLAYER')}|Sound whose beat is followed.|140|TYPE=BEAT SYNC
- SCAN TRANSITION TIME|${T4}|How long each change takes.|140|TYPE=INPUT SCAN,BEAT SYNC,VIDEO FOLLOWS AUDIO
- SCAN CYCLE|r:1:4:10:1:|After how many beats the picture changes.|140|TYPE=BEAT SYNC
- SCAN TARGET|VIDEO INPUT*,PinP & KEY 1,PinP & KEY 2,DSK|What changes: the main picture, an inset or the title layer.|140|TYPE=INPUT SCAN,BEAT SYNC
${scanT(N(1,6,i=>'INPUT '+i),140,'TYPE=INPUT SCAN,BEAT SYNC')}
${scanT(N(1,32,i=>'MEMORY '+i),140,'TYPE=SCENE MEMORY SCAN')}
${[...AIn,...MORE,...VIN,'VIDEO PLAYER'].map(x=>`- ${x} TARGET|OFF*,${INP},${J(1,32,i=>'SCENE '+i)},${M100}|What happens when this input has sound.|140|TYPE=VIDEO FOLLOWS AUDIO`).join('\n')}
- THRESHOLD|r:-50:-16:0:1:dB|Sound above this level counts.|140|TYPE=VIDEO FOLLOWS AUDIO
- AUDIO MIX TARGET|OFF*,${VI},${J(1,32,i=>'SCENE '+i)},${M100}|What happens when several microphones have sound.|140|TYPE=VIDEO FOLLOWS AUDIO
- AUDIO SILENT TARGET|OFF*,${VI},${J(1,32,i=>'SCENE '+i)},${M100}|What happens when no microphone has sound.|140|TYPE=VIDEO FOLLOWS AUDIO
- AUDIO REDETECTION TIME|r:0:4:30:.1:sec|How long it waits after a change before it listens again.|140|TYPE=VIDEO FOLLOWS AUDIO
${scanT([...VI.split(','),...ST.split(','),VP],141,'TYPE=PinP & KEY 1 SCAN,PinP & KEY 2 SCAN,DSK SCAN')}
= 12|REMOTE|142|Control from outside: tally, foot switches, cameras.
> RS-232||142
- RS-232|OFF,ON|Lets the RS-232 connector send and receive commands.|142
- BAUDRATE|9600,38400,115200*|Speed of the connection.|142
> TALLY/GPO||142
- TEMPLATE|~TALLY,GPO,TALLY/GPO|Fills in all 16 outputs at once.|142
${L(1,16,i=>`- TALLY/GPO ${i}|${VIN.map(x=>'PGM '+x).join(',')},${J(1,16,j=>'PGM STILL '+j)},PGM VIDEO PLAYER/SRT IN,${J(1,6,j=>'PGM INPUT '+j)},${VIN.map(x=>'PST '+x).join(',')},${J(1,16,j=>'PST STILL '+j)},PST VIDEO PLAYER/SRT IN,${J(1,6,j=>'PST INPUT '+j)},${GPO}`.replace(['PGM VIDEO IN 1','PST VIDEO IN 1','PGM VIDEO IN 2','PST VIDEO IN 2'][i-1]||'\u0000','~$&')+`|When output ${i} of the TALLY/GPIO connector gives a signal.|142`)}
- TALLY SETTINGS: AUX(PGM)|ENABLE,DISABLE*|Also gives a tally for a source on the AUX output.|142
- TALLY SETTINGS: PinP & KEY 1|ENABLE,DISABLE*|Also gives a tally for the source of inset 1.|142
- TALLY SETTINGS: PinP & KEY 2|ENABLE,DISABLE*|Also gives a tally for the source of inset 2.|142
- TALLY SETTINGS: DSK|ENABLE,DISABLE*|Also gives a tally for the source of the title layer.|142
> GPI||142
${L(1,8,i=>`- GPI ${i}: CATEGORY|${Object.keys(GPI).join(',')}|What happens when a signal comes in on GPI ${i}.|142\n- GPI ${i}: VALUE|BY:GPI ${i}: CATEGORY:GPI|Which one.|142`)}
> NUMERIC KEYPAD||142
${[...N(0,9,i=>i),'+','-','*','/','.','Enter'].map(i=>`- KEYPAD ${i}: CATEGORY|${i===0?Object.keys(GPI).map(x=>x=='PGM CH SELECT'?'~'+x:x).join(','):Object.keys(GPI).join(',')}|What this key of a USB number pad does.|142\n- KEYPAD ${i}: VALUE|BY:KEYPAD ${i}: CATEGORY:GPI|Which one.|142`).join('\n')}
> CTL/EXP|CTL/EXP 1;CTL/EXP 2|144
- CTL/EXP TYPE|OFF,CTL A & CTL B,EXP|Foot switch (CTL A & CTL B) or expression pedal (EXP).|144
${['CTL A','CTL B'].map(x=>`- ${x}: CATEGORY|${Object.keys(CTL).join(',')}|What this foot switch does.|144|CTL/EXP TYPE=CTL A & CTL B\n- ${x}: VALUE|BY:${x}: CATEGORY:CTL|Which one.|144|CTL/EXP TYPE=CTL A & CTL B`).join('\n')}
- EXP: CATEGORY|${Object.keys(EXP).join(',')}|What the pedal does.|145|CTL/EXP TYPE=EXP
- EXP: VALUE|BY:EXP: CATEGORY:EXP|Which one.|145|CTL/EXP TYPE=EXP
- CALIBRATION|ENTER|Adjusts the pedal. Do this the first time you use one.|145|CTL/EXP TYPE=EXP
> Bluetooth||146
- Bluetooth|${OF}|Turns Bluetooth on.|146
- PAIRING|EXEC|Makes the switcher ready to be found by your phone or tablet.|146
- STATUS|INFO:OFF|OFF, PAIRING MODE, NOT CONNECTED (waiting) or CONNECTED.|146
> CAMERA CONTROL|CAMERA 1;CAMERA 2;CAMERA 3;CAMERA 4;CAMERA 5;CAMERA 6|146
- PROTOCOL|~N/A,JVC,Panasonic,Canon PTZ,VISCA over IP,PTZOptics,Avonic|Language of the camera.|146
- IP ADDRESS|INFO:192.168.0.101|Network address of the camera.|146
- LOGIN NAME|ENTER|Needed for JVC cameras.|146
- PASSWORD|ENTER|Needed for JVC cameras.|146
- CAMERA PRESET 1 to 6|EXEC|Recalls a preset from the camera.|146
- ALL CAMERAS LOAD|OFF,ON|ON recalls the preset in all cameras at once.|146
- STORE|EXEC|Saves a preset in the camera itself.|146
- TALLY CH|${VI},SRT IN|Input to which this camera is connected, so that its tally light works.|146
= 13|NETWORK|147|Connection to the internet and to cameras.
- NETWORK INFORMATION|INFO:NOT CONNECTED|Connection, IP address, subnet mask, default gateway and DNS server.|147
- PRIORITY|LAN*,TETHERING|What is used for streaming when both are there: the cable or your phone.|147
- CONFIGURE|MANUAL,USING DHCP*|Gets the addresses automatically (DHCP), or you type them.|147
${[['IP ADDRESS','Address of the switcher.'],['SUBNET MASK','Subnet mask of your network.'],['DEFAULT GATEWAY','Gateway of your network.'],['DNS SERVER','DNS server of your network.']].map(([a,b])=>`- ${a}|INFO:|${b}|147|CONFIGURE=MANUAL`).join('\n')}
- TETHERING|START*,STOP|Starts or stops the connection through your phone.|147
- 2D CODE FOR SMART TALLY|ENTER|Shows a code that opens the tally page on a phone.|147
- USER NAME|INFO:user|Name for logging in over the network.|147
- NETWORK PASSWORD|ENTER|Four characters. You need it to reach the switcher from a computer.|147
- MAC ADDRESS|INFO:|Hardware address of the switcher.|147
= 14|SD CARD/USB MEMORY|147|Storage and backup.
${['SD CARD','USB MEMORY'].map(x=>`- ${x}: EJECT|EXEC|Lets you take it out safely.|147\n- ${x}: FORMAT|EXEC|Erases it and makes it ready for use.|147|!\n- ${x}: SPEED TEST|EXEC|Measures how fast it writes.|147`).join('\n')}
- RESTORE ALL SETTINGS|ENTER|Loads all settings from a .VR6 file. The present settings are lost.|147
- BACKUP ALL SETTINGS|ENTER|Saves all settings to a file. Test pattern and test tone are not saved.|147
= 15|DASHBOARD|148|What stands in the two free places of the multi-view.
> LCD ASSIGN||148
${['A','B'].map((x,i)=>`- LCD ASSIGN ${x}|N/A,${i?'CLOCK,STREAM/RECORD STATUS 1*':'CLOCK*,STREAM/RECORD STATUS 1'},STREAM/RECORD STATUS 2,USER BUTTON 1/2,USER BUTTON 3/4|Clock, streaming status or touch buttons on the display of the switcher.|148`).join('\n')}
${L(1,4,i=>`- USER BUTTON ${i}: CATEGORY|${d(Object.keys(USR).join(','),'N/A')}|What this touch button does.|148\n- USER BUTTON ${i}: VALUE|BY:USER BUTTON ${i}: CATEGORY:USR|Which one.|148`)}
> VIDEO OUT ASSIGN||149
${['A','B'].map((x,i)=>`- VIDEO OUT ASSIGN ${x}|N/A,${i?'CLOCK,STREAM/RECORD STATUS 1*':'CLOCK*,STREAM/RECORD STATUS 1'},STREAM/RECORD STATUS 2|The same places in the multi-view on a monitor.|149`).join('\n')}
= 16|SYSTEM|150|Settings of the switcher itself.
- LANGUAGE|ENGLISH*,JAPANESE,CHINESE|Language of the screen.|150
- DATE&TIME|ENTER|Clock of the switcher.|150
+ CONFIGURE|MANUAL*,USING NTP|Set the clock by hand or from the network.|150
+ NTP SERVER|INFO:|Time server.|150
+ DATE|INFO:|Date.|150
+ TIME|INFO:|Time.|150
+ TIME ZONE|INFO:|Time zone.|150
+ DATE FORMAT|Month/Day/Year,Day/Month/Year,Year/Month/Day|Order of day, month and year.|150
+ CLOCK TYPE|ANALOG*,DIGITAL|Clock with hands or with numbers.|150
- Bluetooth|ENTER|Bluetooth settings.|150
+ Bluetooth|${OF}|Turns Bluetooth on.|150
+ PAIRING|EXEC|Makes the switcher ready to be found by your phone or tablet.|150
+ STATUS|INFO:OFF|OFF, PAIRING MODE, NOT CONNECTED (waiting) or CONNECTED.|150
- HDCP|${OF}|ON accepts copy-protected video. The outputs are then protected too and USB STREAM sends nothing.|150
- SYSTEM FORMAT|1080p*,720p|Format in which the switcher works and sends.|150
${L(1,3,i=>`- SYSTEM FORMAT: VIDEO OUT ${i}|1080p*,1080i,720p|Format of VIDEO OUT ${i}.|150`)}
- SYSTEM FORMAT: USB OUT|1080p*,720p|Format of the USB output.|150
- SYSTEM FORMAT: STREAM/RECORD|1080p*,720p|Format of the stream and recording.|150
- FRAME RATE|60Hz,59.94Hz*,50Hz,30Hz,29.97Hz,25Hz,24Hz,23.98Hz|Frames per second.|150
- FRAME RATE: USB OUT|30Hz,60Hz,29.97Hz,59.94Hz*,25Hz,50Hz|Frames per second over USB. The choices depend on FRAME RATE.|150
- FRAME RATE: STREAM/RECORD|30Hz,60Hz,29.97Hz*,59.94Hz,25Hz,50Hz|Frames per second of the stream. The choices depend on FRAME RATE.|150
- PANEL OPERATION|DISSOLVE*,PGM/PST|DISSOLVE: a button puts its picture on air at once. PGM/PST: you first choose the next picture, then press CUT or AUTO.|150
- EFFECTS TRANSITION SYNC|${OF}|Lets insets and titles go on and off together with the change of picture.|150|PANEL OPERATION=PGM/PST
- EFFECTS SPOT|${EN}|Holding PVW or PGM of a layer shows only that layer.|150
- AUDIO FADER/KNOB MODE|CATCH*,DIRECT|CATCH: a fader does nothing until it reaches the present value. DIRECT: the value jumps to the fader.|150
- PANEL LOCK|ENTER|Locks buttons, knobs, faders or the touch screen.|151
${['ALL','TOUCH SCREEN','VIDEO SWITCHER ALL',...N(1,6,i=>`VIDEO SWITCHER ${i} BUTTON`),'CUT BUTTON','AUTO BUTTON','MODE ALL','INPUT SELECT BUTTON','AUX BUTTON','SCENE MEMORY BUTTON','MACRO BUTTON','TRANSITION ALL','MIX BUTTON','WIPE BUTTON','SPLIT BUTTON',...[1,2].flatMap(i=>['ALL','PVW BUTTON','PGM BUTTON','POSITION H KNOB','POSITION V KNOB'].map(x=>`PinP & KEY ${i} ${x}`)),'DSK ALL','DSK PVW BUTTON','DSK PGM BUTTON','MONITOR BUTTON','PANEL SETUP BUTTON','OUTPUT FADE BUTTON',...[1,2,3,4,5,6,'7/8'].flatMap(i=>['ALL','SETUP BUTTON','SOLO BUTTON','MUTE BUTTON','LEVEL FADER'].map(x=>`AUDIO MIXER ${i} ${x}`)),...['ALL','SETUP BUTTON','MUTE BUTTON','LEVEL FADER'].map(x=>'MAIN '+x),'AUX 1 KNOB','AUX 2 KNOB','USB STREAM KNOB','STREAM/RECORD KNOB',...['ALL','SETUP BUTTON','1 BUTTON','2 BUTTON','3 BUTTON'].map(x=>'AUDIO EFFECT '+x),...['ALL','SETUP BUTTON',...N(1,6,i=>i+' PAD'),'KNOB'].map(x=>'AUDIO PLAYER '+x)].map(x=>`+ ${x}|${OO}|${/ALL$/.test(x)?(x=='ALL'?'Locks everything at once.':'Locks this whole section.'):'Locks this control.'}|151`).join('\n')}
- AUX LINKED PGM|OFF*,AUTO LINK,MANUAL LINK|Sends the same picture to AUX as to the final output.|151
- OUTPUT FADE TIME|${T4}|How long the OUTPUT FADE button takes.|151
- OUTPUT FADE ASSIGN VIDEO|N/A,BLACK*,WHITE,AUX|To what the picture fades.|151
- OUTPUT FADE ASSIGN AUDIO|${EN}|Fades the sound too.|151
${[[1,'AUTO MIXING','---'],[2,'ECHO CANCELLER','AUDIO IN 1'],[3,'REVERB(ALTERNATE)','---']].map(([i,a])=>`- AUDIO EFFECT ${i}: CATEGORY|${d(Object.keys(EFF).join(','),a)}|What AUDIO EFFECT button ${i} turns on and off.|152\n- AUDIO EFFECT ${i}: VALUE|BY:AUDIO EFFECT ${i}: CATEGORY:EFF|On which input or output.|152`).join('\n')}
${['MULTI-VIEW','PROGRAM','AUDIO LEVEL','STILL-VIEW'].map((v,i)=>`- MONITOR SELECT ${i+1}|${d('N/A,MULTI-VIEW,STILL-VIEW,PROGRAM,SUB PROGRAM,PREVIEW,AUX,DSK SOURCE,AUDIO LEVEL',v)}|What the display shows at light ${i+1} of the MONITOR button.|152`).join('\n')}
- DASHBOARD|ENTER|Jumps to the dashboard.|152
- LEVEL METER POSITION|ENTER|Where the level meters measure.|152
${[...VIN,VP,...AIn,...MORE,'MAIN BUS','AUX BUS 1','AUX BUS 2','USB OUT','STREAM/RECORD','MONITOR BUS'].map(x=>`+ ${x}|Pre Fader(PFL),Post Fader(AFL)*|Before or after the volume control.|152`).join('\n')}
- MULTI-VIEW SETTINGS|ENTER|What the multi-view and still-view show.|153
${[['TALLY FRAME','Red and green frames',2],['AUX/SOURCE INDICATOR','Yellow, magenta and green marks for insets, DSK and AUX',2],['EXTERNAL REC INDICATOR','Sign that a connected camera is recording',1],['AUDIO LEVEL METER','Level meter',1],['PREVIEW LABEL','Names of the pictures',2]].map(([a,b,n])=>['MULTI-VIEW','STILL-VIEW'].slice(0,n).map(v=>`+ ${a}: ${v}|${ON}|${b} in the ${v.toLowerCase()}.|153`).join('\n')).join('\n')}
+ MULTI-VIEW LAYOUT: LEFT|PROGRAM,SUB PROGRAM,PREVIEW*,AUX,DSK SOURCE,BLACK|Large picture on the left.|153
+ MULTI-VIEW LAYOUT: RIGHT|PROGRAM*,SUB PROGRAM,PREVIEW,AUX,DSK SOURCE,BLACK|Large picture on the right.|153
+ LABEL EDIT|EXEC|Changes the names in the pictures.|153
+ LABEL SIZE|SMALL,NORMAL*|Size of the names.|153
- LED DIMMER|r:1:8:8:1:|Brightness of the buttons and lights.|153
- LCD DIMMER|r:1:8:8:1:|Brightness of the display.|153
- AUTO INPUT DETECT|${OF}|Goes to another input when the picture on air is lost.|153
- AUTO FAN CONTROL|${ON}|Lets the fan follow the temperature inside.|153
- TEST PATTERN|${PAT}|Sends a test pattern.|153
- TEST PATTERN MOTION|DISABLE*,SLOW,FAST|Lets the pattern move.|153
- TEST TONE|OFF*,-20dB,-10dB,0dB|Sends a test tone at this level.|153
- TEST TONE FREQUENCY L|500Hz,1kHz*,2kHz|Pitch of the left channel.|153
- TEST TONE FREQUENCY R|500Hz,1kHz*,2kHz|Pitch of the right channel.|153
- AUTO OFF|OFF,~ON|Turns the power off by itself when nothing is used. The list and page 10 say after 20 minutes, the picture on page 102 says 240.|153
- SHUT DOWN|EXEC|Turns the switcher off.|153
- FACTORY RESET|EXEC|Returns everything to the factory settings. Memories, macros and stills are lost.|153
- SYSTEM INFORMATION|INFO:ver.1.10.148|Version of the system program. The number is the one in the manual's picture.|153`;
const cats=[];let c,sb,last;
for(const l of src.split('\n')){if(!l)continue;const k=l[0],f=l.slice(2).split('|');
 if(k=='='){c={no:+f[0],n:f[1],p:+f[2],what:f[3],subs:[]};cats.push(c);sb=null}
 else if(k=='>'){sb={g:f[0],names:(f[1]||f[0]).split(';'),p:+f[2],items:[]};c.subs.push(sb)}
 else{if(!sb){sb={g:'',names:[''],p:c.p,items:[]};c.subs.push(sb)}
  const o={n:f[0],raw:f[1],what:f[2],p:+f[3]},w=f[4]||'';if(!(o.p>9&&o.p<154)||!o.what||f.length>5)throw Error('menu line '+l);if(w=='!')o.ask=1;else if(w)o.when=w.split('&').reduce((a,x)=>{x.includes('=')?a.push(x):a[a.length-1]+='&'+x;return a},[]).map(x=>{const i=x.indexOf('=');return [x.slice(0,i),x.slice(i+1).split(',')]});
  if(o.raw[0]=='@'){const i=o.raw.lastIndexOf('/'),t=c.subs.findIndex(s=>s.names.includes(o.raw.slice(1,i))&&s.g=='INPUT'),z=c.subs[t].items.findIndex(x=>x.n==o.raw.slice(i+1)),q=c.subs[t].items[z];if(!q)throw Error('alias '+l);Object.assign(o,{...q,n:o.n,what:o.what,p:o.p,at:[t,c.subs[t].names.indexOf(o.raw.slice(1,i)),z]})}
  else if(o.raw=='ENTER'){o.t='enter';o.sub=[]}else if(o.raw=='EXEC')o.t='exec';else if(o.raw.startsWith('INFO:')){o.t='info';o.v=o.raw.slice(5)}
  else if(o.raw.startsWith('BY:')){const i=o.raw.lastIndexOf(':');Object.assign(o,{t:'opt',o:[],nodef:1,def:null,by:[o.raw.slice(3,i)],tab:TABLE[o.raw.slice(i+1)]})}
  else if(o.raw.startsWith('r:')){const r=o.raw.split(':'),q=x=>x=='INF'?-80.1:+x,sn=r[2][0]=='~',v=r[2].replace('~','');Object.assign(o,{t:'range',inf:r[1]=='INF',min:q(r[1]),def:v&&!sn?q(v):null,seen:sn?q(v):undefined,max:+r[3],step:+r[4],u:r.slice(5).join(':')||''})}
  else{o.t='opt';let a=o.raw.split(',');const i=a.findIndex(x=>x.length>1&&x.endsWith('*')),j=a.findIndex(x=>x[0]=='~');a=a.map(x=>x.replace(/^~|(?<=.)\*$/g,''));o.o=a;o.def=i<0?null:a[i];if(j>=0)o.seen=a[j]}
  delete o.raw;if(k=='+')last.sub.push(o);else{if(sb.items.some(x=>x.n==o.n))throw Error('twice: '+l);sb.items.push(o);if(o.t=='enter')last=o}}}
/* the manual writes -INF for silence and gives no number below which that starts */
const fmt=(o,v)=>{if(v==null)return '';if(o.t!='range')return v;if(o.inf&&v<=o.min)return '-INF dB';if(o.u=='Hz')return v<1000?(v<100?v.toFixed(1):Math.round(v))+'Hz':(v/1000).toFixed(v<10000?2:1)+'kHz';if(o.u=='kbps')return v.toLocaleString('en-US')+'kbps';return (Math.round(v*10)/10).toFixed(o.step<1?1:0)+(o.u?' '+o.u:'')};
const tail=o=>o.def!=null?'. Default: '+fmt(o,o.def):'. The manual prints no default'+(o.seen!=null?`; its picture shows ${fmt(o,o.seen)}`:'')+'.';
window.VR6MENU={cats,fmt,start:o=>o.def??o.seen??null,
 opts:o=>o.by?'The choices depend on the line above.':o.t=='opt'?(o.o.length>16?o.o.slice(0,3).join(', ')+' … '+o.o.at(-1):o.o.join(', '))+tail(o):o.t=='range'?`${fmt(o,o.min)} to ${fmt(o,o.max)}${tail(o)}`:o.t=='exec'?'Press VALUE to run it':''};
}
